"use client";
import { csvName, downloadCsv, supabase, translate, txAll, useAuth, type Lang, type Notice, type PaletteItem, type TeamApi } from "@orom/saas-kit";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { C, CHANNEL, STATUS, TYPE } from "./copy";

export { AUTH_COPY, DEFAULT_PLAN, PLANS } from "./copy";

export type Workspace = {
  id: string; name: string; bot_name: string; greeting: string; tone: "friendly" | "concise" | "formal";
  brand_color: string; handoff_threshold: number; plan: string; owner_id: string;
};
export type Role = "owner" | "admin" | "agent";
export type Doc = { id: string; title: string; source_type: "text" | "faq" | "url"; content: string; status: "processing" | "ready" | "error"; chunk_count: number; created_at: string };
export type ConvStatus = "bot" | "needs_human" | "human" | "resolved";
export type Conversation = {
  id: string; customer_name: string; customer_email: string | null; channel: "widget" | "email" | "playground";
  status: ConvStatus; csat: number | null; resolved_by: "bot" | "agent" | null; created_at: string; updated_at: string;
};
export type Source = { document_id: string; title: string; similarity: number };
export type Message = { id: number; conversation_id: string; role: "customer" | "bot" | "agent" | "system"; content: string; sources: Source[]; confidence: number | null; created_at: string };

export const db = () => supabase("orom-supportly");
export const APP = "supportly";

/** Ticks a "get started" step that has no trace in the database (stored in this browser). */
export function markDone(step: "article" | "settings") {
  const key = `${APP}-done-${step}`;
  try { localStorage.setItem(key, "true"); dispatchEvent(new CustomEvent("k-store", { detail: key })); } catch { /* storage blocked */ }
}

/** What the assistant did in the last 7 days, for the sidebar card. */
export type Pulse = { resolved: number; byAi: number; open: number };

type Ctx = {
  ws: Workspace | null; waiting: number; notices: Notice[]; pulse: Pulse | null;
  /** True once the first load finished, so a missing workspace means there really is none. */
  loaded: boolean;
  /** The signed-in person's role here; admins and the owner manage settings, articles, the team and the plan. */
  role: Role | null;
  refreshWs: () => Promise<void>; refreshActivity: () => Promise<void>;
  setPlan: (plan: string) => Promise<string | null>;
};
const WsCtx = createContext<Ctx>({ ws: null, waiting: 0, notices: [], pulse: null, loaded: false, role: null, refreshWs: async () => {}, refreshActivity: async () => {}, setPlan: async () => null });
export const canManage = (role: Role | null) => role === "owner" || role === "admin";
export const useWorkspace = () => useContext(WsCtx);

type ActivityRow = Pick<Conversation, "id" | "customer_name" | "status" | "csat" | "updated_at" | "created_at" | "channel" | "resolved_by"> & { sp_messages: Pick<Message, "role" | "content" | "created_at">[] };

const tr = (key: keyof typeof C, vars?: Record<string, string | number>) => txAll((l) => translate(C[key], l, vars));

/** What needs attention: hand-offs, poor ratings and articles that failed to index. */
function buildNotices(convs: ActivityRow[], failed: Pick<Doc, "id" | "title" | "created_at">[]): Notice[] {
  const out: Notice[] = [];
  const lastCustomer = (c: ActivityRow) => [...c.sp_messages].filter((m) => m.role === "customer").sort((a, b) => b.created_at.localeCompare(a.created_at))[0]?.content;
  for (const c of convs) {
    if (c.channel === "playground") continue;
    const name = c.customer_name;
    if (c.status === "needs_human") out.push({ id: `wait:${c.id}`, title: tr("nWaiting", { name }), body: lastCustomer(c), href: `/inbox?c=${c.id}`, at: c.updated_at, tone: "warn" });
    if (c.csat != null && c.csat <= 2) out.push({ id: `csat:${c.id}`, title: tr("nLowRating", { name, n: c.csat }), body: C.nLowRatingBody, href: `/inbox?c=${c.id}`, at: c.updated_at, tone: "bad" });
    if (c.csat === 5 && Date.now() - new Date(c.updated_at).getTime() < 3 * 86_400_000) out.push({ id: `top:${c.id}`, title: tr("nTopRating", { name }), body: lastCustomer(c), href: `/inbox?c=${c.id}`, at: c.updated_at, tone: "good" });
  }
  for (const d of failed) out.push({ id: `doc:${d.id}`, title: tr("nFailed", { title: d.title }), body: C.nFailedBody, href: `/knowledge?d=${d.id}`, at: d.created_at, tone: "bad" });
  return out;
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [ws, setWs] = useState<Workspace | null>(null);
  const [waiting, setWaiting] = useState(0);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [pulse, setPulse] = useState<Pulse | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const uid = useAuth().session?.user.id;

  const refreshWs = useCallback(async () => {
    const { data, error } = await db().from("sp_workspaces").select("*").limit(1).maybeSingle();
    if (error) return; // keep what is on screen; the next refresh tries again
    const w = data as Workspace | null;
    let r: Role | null = null;
    if (w && w.owner_id === uid) r = "owner";
    else if (w) {
      const { data: m } = await db().from("sp_members").select("role").eq("workspace_id", w.id).eq("user_id", uid ?? "").maybeSingle();
      r = ((m as { role: Role } | null)?.role) ?? "agent";
    }
    setWs(w);
    setRole(r);
    setLoaded(true);
  }, [uid]);

  const setPlan = useCallback(async (plan: string) => {
    if (!ws) return translate(C.wsLoading, "en");
    const { error } = await db().rpc("sp_set_plan", { ws: ws.id, p_plan: plan });
    if (error) return error.message;
    await refreshWs();
    return null;
  }, [ws, refreshWs]);
  const refreshActivity = useCallback(async () => {
    const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
    const [{ data: convs }, { data: failed }] = await Promise.all([
      db().from("sp_conversations").select("id, customer_name, status, csat, updated_at, created_at, channel, resolved_by, sp_messages(role, content, created_at)").gte("updated_at", since).order("updated_at", { ascending: false }).limit(200),
      db().from("sp_documents").select("id, title, created_at").eq("status", "error"),
    ]);
    const rows = (convs as ActivityRow[]) ?? [];
    setWaiting(rows.filter((c) => c.status === "needs_human").length);
    setNotices(buildNotices(rows, (failed as Doc[]) ?? []));
    const week = Date.now() - 7 * 86_400_000;
    const recent = rows.filter((r) => r.channel !== "playground" && new Date(r.created_at ?? r.updated_at).getTime() >= week);
    setPulse({ resolved: recent.filter((r) => r.status === "resolved").length, byAi: recent.filter((r) => r.status === "resolved" && r.resolved_by === "bot").length, open: recent.filter((r) => r.status !== "resolved").length });
  }, []);

  useEffect(() => {
    if (!uid) return;
    refreshWs();
    refreshActivity();
    const ch = db().channel("ws-counts")
      .on("postgres_changes", { event: "*", schema: "public", table: "sp_conversations" }, () => refreshActivity())
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "sp_documents" }, () => refreshActivity())
      .subscribe();
    return () => { db().removeChannel(ch); };
  }, [uid, refreshWs, refreshActivity]);

  return <WsCtx.Provider value={{ ws, waiting, notices, pulse, loaded, role, refreshWs, refreshActivity, setPlan }}>{children}</WsCtx.Provider>;
}

/* ---------- team: the owner, everyone who joined, and open invitations ---------- */
type TeamRow = { user_id: string; name: string; email: string; role: Role; joined_at: string };
type InviteRow = { id: string; email: string; role: string; token: string; created_at: string; expires_at: string };

export function supportlyTeam(wsId: string, uid: string, me: Role | null, lang: Lang): TeamApi {
  return {
    async load() {
      const [{ data: t, error }, inv] = await Promise.all([
        db().rpc("sp_team", { ws: wsId }),
        canManage(me) ? db().from("sp_invites").select("id, email, role, token, created_at, expires_at").eq("workspace_id", wsId).is("accepted_at", null).order("created_at") : Promise.resolve({ data: [] }),
      ]);
      if (error) throw error;
      return {
        members: ((t as TeamRow[]) ?? []).map((m) => ({
          id: m.user_id, name: m.name, email: m.email || undefined, role: m.role, you: m.user_id === uid, status: "active" as const,
          canChangeRole: m.role !== "owner" && m.user_id !== uid, canRemove: m.role !== "owner" && m.user_id !== uid,
        })),
        invites: ((inv.data as InviteRow[]) ?? []).map((i) => ({ id: i.id, email: i.email, role: i.role, token: i.token, createdAt: i.created_at, expiresAt: i.expires_at })),
      };
    },
    async invite(email, role) {
      const { data, error } = await db().rpc("sp_invite", { ws: wsId, p_email: email, p_role: role });
      return error ? { error: error.message } : { token: data as string };
    },
    async revoke(id) {
      const { error } = await db().from("sp_invites").delete().eq("id", id);
      return error ? translate(C.errRevoke, lang) : null;
    },
    async setRole(userId, role) {
      const { error } = await db().from("sp_members").update({ role }).eq("workspace_id", wsId).eq("user_id", userId);
      return error ? translate(C.errRole, lang) : null;
    },
    async remove(userId) {
      const { error } = await db().from("sp_members").delete().eq("workspace_id", wsId).eq("user_id", userId);
      return error ? translate(C.errRemove, lang) : null;
    },
    removeLabel: C.removeFromTeam,
    removeNote: (m) => tr("removeNote", { name: m.name }),
  };
}

/* ---------- search for the command palette ---------- */
const clean = (q: string) => q.replace(/[%*,()"'\\:]/g, " ").replace(/\s+/g, " ").trim();
export async function searchWorkspace(q: string): Promise<PaletteItem[]> {
  const s = clean(q);
  if (s.length < 2) return [];
  const pat = `*${s}*`;
  const [c, m, d] = await Promise.all([
    db().from("sp_conversations").select("id, customer_name, customer_email, status").or(`customer_name.ilike.${pat},customer_email.ilike.${pat}`).order("updated_at", { ascending: false }).limit(5),
    db().from("sp_messages").select("conversation_id, content, role, sp_conversations(customer_name)").ilike("content", pat).in("role", ["customer", "agent"]).order("created_at", { ascending: false }).limit(8),
    db().from("sp_documents").select("id, title, source_type").ilike("title", pat).limit(5),
  ]);
  const items: PaletteItem[] = [];
  for (const x of (c.data ?? []) as Pick<Conversation, "id" | "customer_name" | "customer_email" | "status">[]) {
    items.push({ id: `conv:${x.id}`, label: x.customer_name, hint: txAll((l) => [x.customer_email, translate(STATUS[x.status], l)].filter(Boolean).join(" · ")), group: C.gCustomers, href: `/inbox?c=${x.id}` });
  }
  const seen = new Set(items.map((i) => i.id.slice(5)));
  for (const x of (m.data ?? []) as unknown as { conversation_id: string; content: string; sp_conversations: { customer_name: string } | null }[]) {
    if (seen.has(x.conversation_id)) continue;
    seen.add(x.conversation_id);
    const i = x.content.toLowerCase().indexOf(s.toLowerCase());
    const snip = i > 30 ? `…${x.content.slice(i - 24, i + 70)}` : x.content.slice(0, 90);
    items.push({ id: `msg:${x.conversation_id}`, label: `“${snip.trim()}${x.content.length > snip.length ? "…" : ""}”`, hint: x.sp_conversations?.customer_name ?? C.conversation, group: C.gInConversations, href: `/inbox?c=${x.conversation_id}` });
  }
  for (const x of (d.data ?? []) as Pick<Doc, "id" | "title" | "source_type">[]) {
    items.push({ id: `doc:${x.id}`, label: x.title, hint: TYPE[x.source_type], group: C.gArticles, href: `/knowledge?d=${x.id}` });
  }
  return items;
}

/* ---------- CSV export ---------- */
type ExportRow = Conversation & { sp_messages: Pick<Message, "role" | "content" | "created_at">[] };
export async function exportConversations(lang: Lang, sinceDays?: number) {
  let q = db().from("sp_conversations").select("*, sp_messages(role, content, created_at)").neq("channel", "playground").order("created_at", { ascending: false }).limit(1000);
  if (sinceDays) q = q.gte("created_at", new Date(Date.now() - sinceDays * 86_400_000).toISOString());
  const { data, error } = await q;
  if (error) return false;
  const rows = (data as ExportRow[]) ?? [];
  const first = (r: ExportRow) => [...r.sp_messages].sort((a, b) => a.created_at.localeCompare(b.created_at)).find((m) => m.role === "customer")?.content ?? "";
  downloadCsv(csvName(APP, "conversations"), rows, [
    { label: C.csvStarted, value: (r) => r.created_at.slice(0, 16).replace("T", " ") },
    { label: C.csvCustomer, value: (r) => r.customer_name },
    { label: C.csvEmail, value: (r) => r.customer_email },
    { label: C.csvChannel, value: (r) => translate(CHANNEL[r.channel], lang) },
    { label: C.csvStatus, value: (r) => translate(STATUS[r.status], lang) },
    { label: C.csvResolvedBy, value: (r) => (r.resolved_by === "bot" ? translate(C.csvAssistant, lang) : r.resolved_by === "agent" ? translate(C.csvTeammate, lang) : "") },
    { label: C.csvRating, value: (r) => r.csat },
    { label: C.csvMessages, value: (r) => r.sp_messages.length },
    { label: C.csvFirst, value: first },
  ], lang);
  return true;
}
