// Workspace seeding shared by demo-login (throwaway demo accounts) and account (real sign-ups).
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.4";
import { chunk, embed, toVector } from "./util.ts";
import { TPL_CONVERSATIONS, TPL_DOCS } from "./supportly-seed.ts";

export const APPS = ["supportly", "clinicflow", "ledgerly"] as const;
export type App = typeof APPS[number];
export const isApp = (v: unknown): v is App => typeof v === "string" && (APPS as readonly string[]).includes(v);

/** Visitor's IANA time zone, so sample schedules line up with their clock. */
export function safeTz(tz: unknown): string {
  if (typeof tz !== "string" || tz.length > 64 || !/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+){0,2}$/.test(tz)) return "America/New_York";
  try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return tz; } catch { return "America/New_York"; }
}

/** Builds template embeddings incrementally (edge CPU budget is small).
 *  Returns true once every template document has its chunks. */
async function warmSupportly(db: SupabaseClient): Promise<boolean> {
  const { data: done } = await db.from("sp_tpl_chunks").select("tpl_document_id");
  const have = new Set((done ?? []).map((r) => r.tpl_document_id));
  const missing = TPL_DOCS.filter((d) => !have.has(d.id));
  if (!missing.length) return true;
  await db.from("sp_tpl_documents").upsert(TPL_DOCS);
  for (const d of missing.slice(0, 1)) {
    const pieces = chunk(d.title, d.content);
    const rows = [];
    for (let i = 0; i < pieces.length; i++) {
      rows.push({ tpl_document_id: d.id, idx: i, content: pieces[i], embedding: toVector(await embed(pieces[i])) });
    }
    const { error } = await db.from("sp_tpl_chunks").insert(rows);
    if (error) throw error;
  }
  return false;
}

async function seedSupportly(db: SupabaseClient, uid: string) {
  const { data: ws, error } = await db.rpc("sp_seed_workspace", { uid });
  if (error) throw error;
  const { data: docs } = await db.from("sp_documents").select("id, title").eq("workspace_id", ws);
  const byTitle = new Map((docs ?? []).map((d) => [d.title, d.id]));
  const now = Date.now();
  for (const c of TPL_CONVERSATIONS) {
    const t0 = now - c.daysAgo * 86_400_000;
    const { data: conv, error: e1 } = await db.from("sp_conversations").insert({
      workspace_id: ws, customer_name: c.name, customer_email: c.email, channel: c.channel,
      status: c.status, csat: c.csat, resolved_by: c.resolved_by,
      created_at: new Date(t0).toISOString(), updated_at: new Date(t0).toISOString(),
    }).select("id").single();
    if (e1) throw e1;
    const msgs = c.msgs.map(([role, content], i) => ({
      conversation_id: conv.id, workspace_id: ws, role, content,
      confidence: role === "bot" ? (c.status === "needs_human" ? 0.71 : 0.84 + (c.name.length % 7) / 100) : null,
      sources: role === "bot" && c.topic && byTitle.has(c.topic)
        ? [{ document_id: byTitle.get(c.topic), title: c.topic, similarity: 0.86 }] : [],
      created_at: new Date(t0 + i * 45_000).toISOString(),
    }));
    const { error: e2 } = await db.from("sp_messages").insert(msgs);
    if (e2) throw e2;
  }
}

/** Seeds the sample clinic. `owner` renames the owner's staff record for real accounts. */
async function seedClinicflow(db: SupabaseClient, uid: string, tz: string, owner?: { name: string; email: string }) {
  const { data: clinic, error } = await db.rpc("cf_seed_clinic", { uid, tz });
  if (error) throw error;
  await db.from("cf_clinics").update({ address: "12 Harbor Street, Suite 4", phone: "(555) 010-2040", email: "hello@harborphysio.example" }).eq("id", clinic);
  if (owner) await db.from("cf_members").update({ name: owner.name, email: owner.email, title: "Clinic owner" }).eq("clinic_id", clinic).eq("user_id", uid);
}

async function seedLedgerly(db: SupabaseClient, uid: string, tz: string) {
  const { data: ws, error } = await db.rpc("lg_seed_workspace", { uid, tz });
  if (error) throw error;
  await db.from("lg_workspaces").update({ invoice_details: "hello@northlight.example · VAT GB 000 0000 00" }).eq("id", ws);
}

/** First-ever request builds shared template data step by step; callers answer 503 and the client retries. */
export async function warm(db: SupabaseClient, app: App): Promise<boolean> {
  return app === "supportly" ? await warmSupportly(db) : true;
}

export async function seed(db: SupabaseClient, app: App, uid: string, tz: string, owner?: { name: string; email: string }) {
  if (app === "supportly") return await seedSupportly(db, uid);
  if (app === "clinicflow") return await seedClinicflow(db, uid, tz, owner);
  return await seedLedgerly(db, uid, tz);
}

export const WORKSPACE_TABLE: Record<App, string> = { supportly: "sp_workspaces", clinicflow: "cf_clinics", ledgerly: "lg_workspaces" };

/** Renames a freshly seeded sample workspace for a real account. Supportly's sample fits its free plan, so it starts there. */
export async function nameSample(db: SupabaseClient, app: App, uid: string, name: string) {
  const { error } = await db.from(WORKSPACE_TABLE[app]).update({ name, ...(app === "supportly" ? { plan: "starter" } : {}) }).eq("owner_id", uid);
  if (error) throw error;
}

/** A new, empty workspace for a real account. ClinicFlow gets the owner's staff record and two services to edit. */
export async function createEmpty(db: SupabaseClient, app: App, uid: string, tz: string, owner: { name: string; email: string }, name: string) {
  if (app !== "clinicflow") {
    // New workspaces start on the free plan; the owner upgrades when they need more.
    const { error } = await db.from(WORKSPACE_TABLE[app]).insert({ owner_id: uid, name, plan: app === "supportly" ? "starter" : "free" });
    if (error) throw error;
    return;
  }
  const { data: clinic, error } = await db.from("cf_clinics").insert({ owner_id: uid, name, timezone: tz }).select("id").single();
  if (error) throw error;
  const { error: e1 } = await db.from("cf_members").insert({
    clinic_id: clinic.id, user_id: uid, name: owner.name, email: owner.email, title: "Clinic owner", role: "owner", color: "#2f5d50", is_bookable: true,
  });
  if (e1) throw e1;
  const { error: e2 } = await db.from("cf_services").insert([
    { clinic_id: clinic.id, name: "Initial consultation", duration_min: 60, price_cents: 12000, color: "#2563eb" },
    { clinic_id: clinic.id, name: "Follow-up visit", duration_min: 30, price_cents: 8000, color: "#0891b2" },
  ]);
  if (e2) throw e2;
}

const PER_IP_PER_HOUR = 10;
const GLOBAL_PER_HOUR = 300;

const ipOf = (req: Request) => (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();

/** Shared per-IP and global limits on creating accounts (demo or real). */
export async function rateLimited(db: SupabaseClient, req: Request): Promise<boolean> {
  const since = new Date(Date.now() - 3_600_000).toISOString();
  const [{ count: ipCount }, { count: allCount }] = await Promise.all([
    db.from("demo_signups").select("id", { count: "exact", head: true }).eq("ip", ipOf(req)).gte("created_at", since),
    db.from("demo_signups").select("id", { count: "exact", head: true }).gte("created_at", since),
  ]);
  return (ipCount ?? 0) >= PER_IP_PER_HOUR || (allCount ?? 0) >= GLOBAL_PER_HOUR;
}

export async function recordSignup(db: SupabaseClient, req: Request, app: string) {
  await db.from("demo_signups").insert({ ip: ipOf(req), app });
}
