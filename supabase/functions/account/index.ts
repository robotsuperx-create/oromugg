// Real accounts for the Studio SaaS apps.
//   signup  – create an account (email + password) with its own workspace, empty or with sample data
//   claim   – turn the signed-in demo workspace into a permanent account
//   invite  – show what an invitation link is for, before joining
//   join    – accept an invitation: create the teammate's sign-in and add them to the workspace
//   create  – give a signed-in account without a workspace a new one
//   delete  – delete the signed-in account and everything it owns
// Public endpoint (verify_jwt off); claim, create and delete check the caller's access token themselves.
// No email is sent from this example product, so addresses are not verified.
import type { SupabaseClient, User } from "npm:@supabase/supabase-js@2.49.4";
import { adminClient, cors, json } from "../_shared/util.ts";
import { createEmpty, isApp, nameSample, rateLimited, recordSignup, safeTz, seed, warm, WORKSPACE_TABLE, type App } from "../_shared/seed.ts";

const EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;
const ROLE_LABEL: Record<string, string> = {
  admin: "Admin", agent: "Teammate", practitioner: "Practitioner", front_desk: "Front desk", collaborator: "Collaborator", accountant: "Accountant",
};
const COLORS = ["#2563eb", "#db2777", "#0891b2", "#65a30d", "#9333ea", "#ea580c"];

type Body = { action?: string; app?: string; email?: string; password?: string; name?: string; tz?: string; token?: string; workspace?: string; sample?: boolean };

const oneLine = (v: unknown) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, 80) : "");

function clean(b: Body) {
  return {
    email: typeof b.email === "string" ? b.email.trim().toLowerCase() : "",
    password: typeof b.password === "string" ? b.password : "",
    name: oneLine(b.name),
  };
}

/** Returns an error code when the details cannot be used for a new sign-in. */
function invalid(v: { email: string; password: string; name: string }, needEmail = true): string | null {
  if (!v.name) return "name_required";
  if (needEmail && (!EMAIL.test(v.email) || v.email.length > 254 || v.email.endsWith(".invalid"))) return "email_invalid";
  if (v.password.length < 8 || v.password.length > 72) return "password_weak";
  return null;
}

async function caller(db: SupabaseClient, req: Request): Promise<User | null> {
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await db.auth.getUser(token);
  return error ? null : data.user;
}

const emailTaken = (e: { message?: string; code?: string } | null) =>
  !!e && (e.code === "email_exists" || /already (been )?registered|already exists/i.test(e.message ?? ""));

/* ---------------------------------------------------------------- invitations */
type Invite = { id: string; ws: string; email: string; role: string; member_id: string | null; expires_at: string; accepted_at: string | null; invited_by: string | null };
const TABLES: Record<App, { invites: string; ws: string; wsKey: string }> = {
  supportly: { invites: "sp_invites", ws: "sp_workspaces", wsKey: "workspace_id" },
  clinicflow: { invites: "cf_invites", ws: "cf_clinics", wsKey: "clinic_id" },
  ledgerly: { invites: "lg_invites", ws: "lg_workspaces", wsKey: "workspace_id" },
};

async function findInvite(db: SupabaseClient, app: App, token: string) {
  if (!/^[0-9a-f-]{36}$/i.test(token)) return null;
  const t = TABLES[app];
  const cols = `id, ${t.wsKey}, email, role, expires_at, accepted_at, invited_by${app === "clinicflow" ? ", member_id" : ""}`;
  const { data } = await db.from(t.invites).select(cols).eq("token", token).maybeSingle();
  if (!data) return null;
  const row = data as unknown as Record<string, string | null>;
  const inv: Invite = { id: row.id!, ws: row[t.wsKey]!, email: row.email!, role: row.role!, member_id: row.member_id ?? null, expires_at: row.expires_at!, accepted_at: row.accepted_at, invited_by: row.invited_by };
  const { data: ws } = await db.from(t.ws).select("name, owner_id").eq("id", inv.ws).maybeSingle();
  if (!ws) return null;
  return { inv, ws: ws as { name: string; owner_id: string | null } };
}

async function userName(db: SupabaseClient, id: string | null): Promise<{ name: string; demo: boolean } | null> {
  if (!id) return null;
  const { data } = await db.auth.admin.getUserById(id);
  if (!data?.user) return null;
  const meta = (data.user.user_metadata ?? {}) as { full_name?: string; demo?: boolean };
  return { name: meta.full_name?.trim() || "Your teammate", demo: meta.demo === true };
}

/* ---------------------------------------------------------------- actions */
async function signup(db: SupabaseClient, req: Request, app: App, b: Body) {
  const v = clean(b);
  const bad = invalid(v);
  if (bad) return json({ error: bad }, 400);
  const workspace = oneLine(b.workspace);
  if (!workspace) return json({ error: "workspace_required" }, 400);
  const sample = b.sample === true;
  if (await rateLimited(db, req)) return json({ error: "rate_limited" }, 429);
  if (sample && !(await warm(db, app))) return json({ error: "warming_up", retry: true }, 503);
  await recordSignup(db, req, app);
  const { data, error } = await db.auth.admin.createUser({
    email: v.email, password: v.password, email_confirm: true,
    user_metadata: { app, full_name: v.name, demo: false },
  });
  if (emailTaken(error)) return json({ error: "email_taken" }, 409);
  if (error || !data.user) return json({ error: "create_failed" }, 500);
  const owner = { name: v.name, email: v.email };
  try {
    if (sample) {
      await seed(db, app, data.user.id, safeTz(b.tz), owner);
      await nameSample(db, app, data.user.id, workspace);
    } else {
      await createEmpty(db, app, data.user.id, safeTz(b.tz), owner, workspace);
    }
  } catch (e) {
    console.error("seed failed", e);
    await db.auth.admin.deleteUser(data.user.id);
    return json({ error: "seed_failed" }, 500);
  }
  return json({ ok: true });
}

/** Whether the account already owns or belongs to a workspace in this app. */
async function hasWorkspace(db: SupabaseClient, app: App, uid: string) {
  const count = async (table: string, col: string) => (await db.from(table).select("id", { count: "exact", head: true }).eq(col, uid)).count ?? 0;
  if (app === "clinicflow") return (await count("cf_members", "user_id")) > 0;
  const [owned, joined] = await Promise.all([
    count(WORKSPACE_TABLE[app], "owner_id"),
    count(app === "supportly" ? "sp_members" : "lg_members", "user_id"),
  ]);
  return owned + joined > 0;
}

/** A signed-in account without a workspace (access removed, or workspace deleted) starts a new one. */
async function create(db: SupabaseClient, req: Request, app: App, b: Body) {
  const user = await caller(db, req);
  if (!user) return json({ error: "not_signed_in" }, 401);
  const workspace = oneLine(b.workspace);
  if (!workspace) return json({ error: "workspace_required" }, 400);
  if (await hasWorkspace(db, app, user.id)) return json({ error: "already_has_workspace" }, 409);
  const sample = b.sample === true;
  if (await rateLimited(db, req)) return json({ error: "rate_limited" }, 429);
  if (sample && !(await warm(db, app))) return json({ error: "warming_up", retry: true }, 503);
  await recordSignup(db, req, `${app}:create`);
  const meta = (user.user_metadata ?? {}) as { full_name?: string };
  const owner = { name: meta.full_name?.trim() || "Owner", email: user.email && !user.email.endsWith(".invalid") ? user.email : "" };
  try {
    if (sample) {
      await seed(db, app, user.id, safeTz(b.tz), owner);
      await nameSample(db, app, user.id, workspace);
    } else {
      await createEmpty(db, app, user.id, safeTz(b.tz), owner, workspace);
    }
  } catch (e) {
    console.error("create failed", e);
    await db.from(WORKSPACE_TABLE[app]).delete().eq("owner_id", user.id);
    return json({ error: "seed_failed" }, 500);
  }
  return json({ ok: true });
}

/** Teammates who joined a demo workspace are demo accounts too; once its owner keeps it, they stay as well. */
async function keepTeam(db: SupabaseClient, uid: string) {
  const ids = new Set<string>();
  const add = (rows: { user_id: string | null }[] | null) => rows?.forEach((r) => { if (r.user_id && r.user_id !== uid) ids.add(r.user_id); });
  const [{ data: sw }, { data: lw }, { data: cc }] = await Promise.all([
    db.from("sp_workspaces").select("id").eq("owner_id", uid),
    db.from("lg_workspaces").select("id").eq("owner_id", uid),
    db.from("cf_clinics").select("id").eq("owner_id", uid),
  ]);
  if (sw?.length) add((await db.from("sp_members").select("user_id").in("workspace_id", sw.map((w) => w.id))).data);
  if (lw?.length) add((await db.from("lg_members").select("user_id").in("workspace_id", lw.map((w) => w.id))).data);
  if (cc?.length) add((await db.from("cf_members").select("user_id").in("clinic_id", cc.map((c) => c.id))).data);
  for (const id of ids) {
    const { data } = await db.auth.admin.getUserById(id);
    const meta = (data?.user?.user_metadata ?? {}) as Record<string, unknown>;
    if (meta.demo === true) await db.auth.admin.updateUserById(id, { user_metadata: { ...meta, demo: false } });
  }
}

async function claim(db: SupabaseClient, req: Request, b: Body) {
  const user = await caller(db, req);
  if (!user) return json({ error: "not_signed_in" }, 401);
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  if (meta.demo !== true) return json({ error: "already_saved" }, 400);
  const v = clean(b);
  const bad = invalid(v);
  if (bad) return json({ error: bad }, 400);
  const { error } = await db.auth.admin.updateUserById(user.id, {
    email: v.email, password: v.password, email_confirm: true,
    user_metadata: { ...meta, demo: false, full_name: v.name },
  });
  if (emailTaken(error)) return json({ error: "email_taken" }, 409);
  if (error) return json({ error: "update_failed" }, 500);
  // Keep the name and address on staff and team records in step with the account.
  await Promise.all([
    db.from("cf_members").update({ name: v.name, email: v.email }).eq("user_id", user.id),
    db.from("sp_members").update({ name: v.name, email: v.email }).eq("user_id", user.id),
    db.from("lg_members").update({ name: v.name, email: v.email }).eq("user_id", user.id),
  ]);
  await keepTeam(db, user.id);
  return json({ ok: true });
}

async function preview(db: SupabaseClient, app: App, b: Body) {
  const found = await findInvite(db, app, String(b.token ?? ""));
  if (!found) return json({ error: "invite_not_found" }, 404);
  const { inv, ws } = found;
  const inviter = await userName(db, inv.invited_by);
  let member: string | null = null;
  if (inv.member_id) {
    const { data } = await db.from("cf_members").select("name").eq("id", inv.member_id).maybeSingle();
    member = (data as { name: string } | null)?.name ?? null;
  }
  return json({
    workspace: ws.name, role: inv.role, roleLabel: ROLE_LABEL[inv.role] ?? inv.role, email: inv.email,
    inviter: inviter?.name ?? null, member,
    status: inv.accepted_at ? "used" : new Date(inv.expires_at) < new Date() ? "expired" : "open",
  });
}

async function join(db: SupabaseClient, req: Request, app: App, b: Body) {
  const found = await findInvite(db, app, String(b.token ?? ""));
  if (!found) return json({ error: "invite_not_found" }, 404);
  const { inv, ws } = found;
  if (inv.accepted_at) return json({ error: "invite_used" }, 410);
  if (new Date(inv.expires_at) < new Date()) return json({ error: "invite_expired" }, 410);
  const v = { ...clean(b), email: inv.email };
  const bad = invalid(v, false);
  if (bad) return json({ error: bad }, 400);
  if (await rateLimited(db, req)) return json({ error: "rate_limited" }, 429);
  await recordSignup(db, req, `${app}:join`);

  // A teammate of a demo workspace is a demo account too, so both go away together.
  const owner = await userName(db, ws.owner_id);
  const demo = owner?.demo ?? true;
  const { data, error } = await db.auth.admin.createUser({
    email: v.email, password: v.password, email_confirm: true,
    user_metadata: { app, full_name: v.name, demo },
  });
  if (emailTaken(error)) return json({ error: "email_taken" }, 409);
  if (error || !data.user) return json({ error: "create_failed" }, 500);
  const uid = data.user.id;

  let res: { error: { message: string } | null };
  if (app === "supportly") {
    res = await db.from("sp_members").insert({ workspace_id: inv.ws, user_id: uid, name: v.name, email: v.email, role: inv.role });
  } else if (app === "ledgerly") {
    res = await db.from("lg_members").insert({ workspace_id: inv.ws, user_id: uid, name: v.name, email: v.email, role: inv.role });
  } else if (inv.member_id) {
    const { data: upd, error: e } = await db.from("cf_members").update({ user_id: uid, name: v.name, email: v.email, role: inv.role })
      .eq("id", inv.member_id).is("user_id", null).select("id");
    res = { error: e ?? (upd?.length ? null : { message: "member already has a sign-in" }) };
  } else {
    const { count } = await db.from("cf_members").select("id", { count: "exact", head: true }).eq("clinic_id", inv.ws);
    res = await db.from("cf_members").insert({
      clinic_id: inv.ws, user_id: uid, name: v.name, email: v.email, role: inv.role,
      title: ROLE_LABEL[inv.role], color: COLORS[(count ?? 0) % COLORS.length], is_bookable: inv.role === "practitioner",
    });
  }
  if (res.error) {
    console.error("join failed", res.error);
    await db.auth.admin.deleteUser(uid);
    return json({ error: "join_failed" }, 500);
  }
  await db.from(TABLES[app].invites).update({ accepted_at: new Date().toISOString(), accepted_by: uid }).eq("id", inv.id);
  return json({ ok: true, email: v.email });
}

async function remove(db: SupabaseClient, req: Request) {
  const user = await caller(db, req);
  if (!user) return json({ error: "not_signed_in" }, 401);
  // Staff records of clinics this person works at (but does not own) stay, with their appointments; only the sign-in goes.
  await db.from("cf_members").update({ user_id: null, email: "" }).eq("user_id", user.id).neq("role", "owner");
  // Workspaces and clinics the account owns cascade with it (owner_id foreign keys).
  const { error } = await db.auth.admin.deleteUser(user.id);
  if (error) return json({ error: "delete_failed" }, 500);
  return json({ ok: true });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  let b: Body;
  try {
    const text = await req.text();
    if (text.length > 4000) return json({ error: "bad_request" }, 400);
    b = JSON.parse(text) as Body;
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  const db = adminClient();
  try {
    if (b.action === "claim") return await claim(db, req, b);
    if (b.action === "delete") return await remove(db, req);
    if (!isApp(b.app)) return json({ error: "unknown_app" }, 400);
    if (b.action === "signup") return await signup(db, req, b.app, b);
    if (b.action === "create") return await create(db, req, b.app, b);
    if (b.action === "invite") return await preview(db, b.app, b);
    if (b.action === "join") return await join(db, req, b.app, b);
    return json({ error: "unknown_action" }, 400);
  } catch (e) {
    console.error("account error", e);
    return json({ error: "server_error" }, 500);
  }
});
