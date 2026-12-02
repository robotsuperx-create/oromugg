"use client";
import { csvName, downloadCsv, localeOf, supabase, txAll, useAuth, type AuthCopy, type Lang, type Notice, type PaletteItem, type Plan, type TeamApi, type Tx } from "@orom/saas-kit";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { fmtDay, fmtHours, fmtMoney, plural, t } from "./fmt";
import { N, PROJECT_WORD, STATUS_WORD, W } from "./words";
import { country } from "./sample";

export type Workspace = {
  id: string; name: string; currency: string; default_rate_cents: number; payment_terms_days: number;
  reminders_enabled: boolean; reminder_days: number[]; plan: string; owner_id: string;
  /** Shown under the business name on invoices: address, email, tax number or bank details. */
  invoice_details: string;
};
export type Role = "owner" | "collaborator" | "accountant";
export type Client = { id: string; name: string; contact_name: string | null; email: string | null; country: string | null; created_at: string };
export type Stage = "lead" | "qualified" | "proposal" | "won" | "lost";
export type Deal = { id: string; client_id: string | null; title: string; value_cents: number; stage: Stage; position: number; expected_close: string | null; updated_at: string };
export type Project = { id: string; client_id: string; name: string; status: "active" | "paused" | "done"; hourly_rate_cents: number; budget_hours: number | null; created_at: string };
export type TimeEntry = { id: string; project_id: string; description: string; started_at: string; minutes: number; billable: boolean; invoice_id: string | null };
export type InvoiceStatus = "draft" | "sent" | "paid" | "void";
export type Invoice = {
  id: string; client_id: string; number: string; status: InvoiceStatus; issued_at: string; due_at: string;
  paid_at: string | null; total_cents: number; notes: string | null; created_at: string;
};
export type Line = { id: string; invoice_id: string; description: string; quantity: number; unit_cents: number; position: number };
export type Reminder = { id: string; invoice_id: string; step: number; tone: "gentle" | "firm" | "final"; to_email: string | null; subject: string; body: string; sent_at: string };

export const db = () => supabase("orom-ledgerly");
export const APP = "ledgerly";

/** Wording for the sign-up, sign-in and "no workspace" screens. */
export const AUTH_COPY: AuthCopy = {
  product: "Ledgerly",
  workspaceLabel: { en: "Business name", fr: "Nom de l’entreprise", ar: "اسم النشاط التجاري", da: "سمية الخدمة ديالك" },
  workspacePlaceholder: { en: "e.g. Studio Calder", fr: "ex. Studio Calder", ar: "مثلًا: استوديو كالدر", da: "بحال: Studio Calder" },
  sampleLabel: {
    en: "Start with a small studio’s clients, projects and invoices, so I can look around first",
    fr: "Commencer avec les clients, projets et factures d’un petit studio, pour explorer d’abord",
    ar: "ابدأ بعملاء ومشاريع وفواتير استوديو صغير، لأستكشف أولًا",
    da: "بدا بالكليان والمشاريع والفاكتورات ديال ستوديو صغير، باش نتفرّج الأول",
  },
  planNote: {
    en: "You start on the Free plan, or on Pro if you start with the studio’s records (they have more clients than Free allows).",
    fr: "Vous commencez avec l’offre Gratuite, ou Pro si vous partez des données du studio (elles comptent plus de clients que l’offre Gratuite).",
    ar: "تبدأ بالخطة المجانية، أو بخطة Pro إن بدأت بسجلات الاستوديو (فيها عملاء أكثر مما تسمح به الخطة المجانية).",
    da: "كتبدا بالباقة الفابور، ولا ب Pro إلا بديتي بالمعطيات ديال الستوديو (فيها كليان كثر من اللي كتسمح بيه الباقة الفابور).",
  },
};
export const ROLE_LABEL: Record<Role, Tx> = { owner: W.owner, collaborator: W.collaborator, accountant: W.accountant };
/** Accountants can read and export everything but change nothing. */
export const canWrite = (role: Role | null) => role === "owner" || role === "collaborator";

/** Ticks a "get started" step that leaves no trace in the database (stored in this browser). */
export function markDone(step: string) {
  const key = `${APP}-done-${step}`;
  try { localStorage.setItem(key, "true"); dispatchEvent(new CustomEvent("k-store", { detail: key })); } catch { /* storage blocked */ }
}

type Ctx = {
  ws: Workspace | null; clients: Client[]; notices: Notice[];
  /** True once the first load finished, so a missing workspace means there really is none. */
  loaded: boolean;
  role: Role | null;
  reloadWs: () => Promise<void>; reloadClients: () => Promise<void>; refreshNotices: () => Promise<void>;
  setPlan: (plan: string) => Promise<string | null>;
};
const C = createContext<Ctx>({ ws: null, clients: [], notices: [], loaded: false, role: null, reloadWs: async () => {}, reloadClients: async () => {}, refreshNotices: async () => {}, setPlan: async () => null });
export const useLedger = () => useContext(C);

/* notification wording */
const NT = {
  late: { en: "{number} from {client} is {late}", fr: "{number} de {client} : {late}", ar: "الفاتورة {number} من {client} {late}", da: "الفاكتورة {number} ديال {client} {late}" },
  outstanding: { en: "{amount} outstanding.", fr: "{amount} restent dus.", ar: "{amount} غير مدفوعة.", da: "{amount} باقية ما تخلّصاتش." },
  dueToday: { en: "{number} is due today", fr: "{number} arrive à échéance aujourd’hui", ar: "الفاتورة {number} مستحقة اليوم", da: "الفاكتورة {number} خاصها تتخلّص اليوم" },
  dueOn: { en: "{number} is due on {date}", fr: "{number} arrive à échéance le {date}", ar: "الفاتورة {number} مستحقة في {date}", da: "الفاكتورة {number} خاصها تتخلّص نهار {date}" },
  fromClient: { en: "{amount} from {client}.", fr: "{amount} de {client}.", ar: "{amount} من {client}.", da: "{amount} من عند {client}." },
  draftIdle: { en: "Draft {number} has not been sent", fr: "Le brouillon {number} n’a pas été envoyé", ar: "المسودة {number} لم تُرسل بعد", da: "المسودة {number} ما زال ما تصيفطاتش" },
  draftStarted: { en: "Started for {client} {ago}.", fr: "Commencé pour {client} {ago}.", ar: "بدأت لـ{client} {ago}.", da: "تبدات ل {client} {ago}." },
  reminderSent: { en: "Reminder sent for {number}", fr: "Relance envoyée pour {number}", ar: "أُرسل تذكير بالفاتورة {number}", da: "تصيفط تفكير على الفاكتورة {number}" },
  reminderStep: { en: "The {tone} step of your reminder sequence.", fr: "L’étape « {tone} » de vos relances.", ar: "خطوة «{tone}» من سلسلة التذكيرات.", da: "المرحلة «{tone}» من التفكيرات ديالك." },
  over: { en: "{name} is over budget", fr: "{name} dépasse son budget", ar: "تجاوز {name} ميزانيته", da: "{name} فات الميزانية ديالو" },
  near: { en: "{name} has used {pct} of its budget", fr: "{name} a consommé {pct} de son budget", ar: "استهلك {name} {pct} من ميزانيته", da: "{name} كلا {pct} من الميزانية ديالو" },
  tracked: { en: "{used} of {budget} tracked.", fr: "{used} sur {budget} saisies.", ar: "سُجّلت {used} من أصل {budget}.", da: "تسجّلو {used} من {budget}." },
  dealLate: { en: "{title} was expected to close on {date}", fr: "{title} devait être conclu le {date}", ar: "كان متوقعًا إغلاق «{title}» في {date}", da: "«{title}» كان خاصها تتسدّ نهار {date}" },
  dealFix: { en: "Update the stage or move the date.", fr: "Mettez l’étape à jour ou décalez la date.", ar: "حدّث المرحلة أو غيّر التاريخ.", da: "بدّل المرحلة ولا أخّر التاريخ." },
} satisfies Record<string, Tx>;
const AGO_DAYS = { en: { one: "{n} day ago", other: "{n} days ago" }, fr: { one: "il y a {n} jour", other: "il y a {n} jours" }, ar: { one: "منذ يوم", two: "منذ يومين", few: "منذ {n} أيام", other: "منذ {n} يومًا" }, da: { one: "هادي نهار", two: "هادي يومين", few: "هادي {n} أيام", other: "هادي {n} يوم" } };

export function LedgerProvider({ children }: { children: ReactNode }) {
  const uid = useAuth().session?.user.id;
  const [ws, setWs] = useState<Workspace | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const reloadWs = useCallback(async () => {
    const { data, error } = await db().from("lg_workspaces").select("*").limit(1).maybeSingle();
    if (error) return; // keep what is on screen; the next reload tries again
    const w = data as Workspace | null;
    let r: Role | null = null;
    if (w && w.owner_id === uid) r = "owner";
    else if (w) {
      const { data: m } = await db().from("lg_members").select("role").eq("workspace_id", w.id).eq("user_id", uid ?? "").maybeSingle();
      r = ((m as { role: Role } | null)?.role) ?? "accountant";
    }
    setWs(w);
    setRole(r);
    setLoaded(true);
  }, [uid]);
  const reloadClients = useCallback(async () => {
    const { data } = await db().from("lg_clients").select("*").order("name");
    setClients((data as Client[]) ?? []);
  }, []);

  /** What needs attention: late and soon-due invoices, reminders sent, budgets running out, stale drafts and deals. */
  const refreshNotices = useCallback(async () => {
    if (!ws) return;
    const weekAgo = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const [inv, rem, proj, time, deals] = await Promise.all([
      db().from("lg_invoices").select("id, number, status, due_at, total_cents, created_at, client_id").in("status", ["sent", "draft"]),
      db().from("lg_reminders").select("id, subject, tone, sent_at, invoice_id, lg_invoices(number)").gte("sent_at", weekAgo).order("sent_at", { ascending: false }).limit(10),
      db().from("lg_projects").select("id, name, budget_hours, status").eq("status", "active"),
      db().from("lg_time_entries").select("project_id, minutes"),
      db().from("lg_deals").select("id, title, stage, expected_close").in("stage", ["lead", "qualified", "proposal"]),
    ]);
    const cname = (id: string, l: Lang) => clients.find((c) => c.id === id)?.name ?? t(W.aClient, l);
    const cur = ws.currency;
    const today = todayIso();
    const out: Notice[] = [];
    for (const i of (inv.data ?? []) as Invoice[]) {
      const late = daysBetween(i.due_at, today);
      if (i.status === "sent" && i.due_at < today) out.push({
        id: `late:${i.id}:${late >= 14 ? 2 : 1}`,
        title: txAll((l) => t(NT.late, l, { number: i.number, client: cname(i.client_id, l), late: plural(late, N.daysLate, l) })),
        body: txAll((l) => t(NT.outstanding, l, { amount: fmtMoney(i.total_cents, cur, l) })),
        href: `/invoices?i=${i.id}`, at: new Date(i.due_at + "T09:00:00").toISOString(), tone: "bad",
      });
      else if (i.status === "sent" && daysBetween(today, i.due_at) <= 3) out.push({
        id: `due:${i.id}`,
        title: txAll((l) => (i.due_at === today ? t(NT.dueToday, l, { number: i.number }) : t(NT.dueOn, l, { number: i.number, date: fmtDay(i.due_at, l) }))),
        body: txAll((l) => t(NT.fromClient, l, { amount: fmtMoney(i.total_cents, cur, l), client: cname(i.client_id, l) })),
        href: `/invoices?i=${i.id}`, at: new Date(Date.now() - 3_600_000).toISOString(), tone: "warn",
      });
      else if (i.status === "draft" && Date.now() - new Date(i.created_at).getTime() > 2 * 86_400_000) {
        const age = Math.round((Date.now() - new Date(i.created_at).getTime()) / 86_400_000);
        out.push({
          id: `draft:${i.id}`,
          title: txAll((l) => t(NT.draftIdle, l, { number: i.number })),
          body: txAll((l) => t(NT.draftStarted, l, { client: cname(i.client_id, l), ago: plural(age, AGO_DAYS, l) })),
          href: `/invoices?i=${i.id}`, at: i.created_at, tone: "neutral",
        });
      }
    }
    for (const r of (rem.data ?? []) as unknown as (Reminder & { lg_invoices: { number: string } | null })[]) {
      const number = r.lg_invoices?.number ?? "";
      out.push({
        id: `rem:${r.id}`,
        title: number ? txAll((l) => t(NT.reminderSent, l, { number })) : r.subject,
        body: txAll((l) => t(NT.reminderStep, l, { tone: t(W[r.tone], l).toLowerCase() })),
        href: `/invoices?i=${r.invoice_id}`, at: r.sent_at, tone: r.tone === "final" ? "bad" : "neutral",
      });
    }
    const used = new Map<string, number>();
    for (const x of (time.data ?? []) as Pick<TimeEntry, "project_id" | "minutes">[]) used.set(x.project_id, (used.get(x.project_id) ?? 0) + x.minutes);
    for (const p of (proj.data ?? []) as Project[]) {
      if (!p.budget_hours) continue;
      const u = used.get(p.id) ?? 0;
      const pct = u / 60 / p.budget_hours;
      if (pct >= 0.85) out.push({
        id: `budget:${p.id}:${pct >= 1 ? "over" : "near"}`,
        title: txAll((l) => (pct >= 1 ? t(NT.over, l, { name: p.name }) : t(NT.near, l, { name: p.name, pct: new Intl.NumberFormat(localeOf(l), { style: "percent" }).format(Math.floor(pct * 100) / 100) }))),
        body: txAll((l) => t(NT.tracked, l, { used: fmtHours(u, l), budget: fmtHours(p.budget_hours! * 60, l) })),
        href: `/projects?p=${p.id}`, at: new Date(Date.now() - 2 * 3_600_000).toISOString(), tone: "warn",
      });
    }
    for (const d of (deals.data ?? []) as Deal[]) {
      if (d.expected_close && d.expected_close < today) out.push({
        id: `deal:${d.id}`,
        title: txAll((l) => t(NT.dealLate, l, { title: d.title, date: fmtDay(d.expected_close!, l) })),
        body: NT.dealFix, href: `/pipeline?d=${d.id}`, at: new Date(d.expected_close + "T09:00:00").toISOString(), tone: "warn",
      });
    }
    setNotices(out);
  }, [ws, clients]);

  useEffect(() => { if (uid) { reloadWs(); reloadClients(); } }, [uid, reloadWs, reloadClients]);
  useEffect(() => {
    if (!ws) return;
    refreshNotices();
    const f = () => refreshNotices();
    addEventListener("ledgerly:changed", f);
    addEventListener("ledgerly:time", f);
    return () => { removeEventListener("ledgerly:changed", f); removeEventListener("ledgerly:time", f); };
  }, [ws, refreshNotices]);
  const setPlan = useCallback(async (plan: string) => {
    if (!ws) return "The workspace is still loading. Try again.";
    const { error } = await db().rpc("lg_set_plan", { ws: ws.id, p_plan: plan });
    if (error) return error.message ?? "Something went wrong. Try again.";
    await reloadWs();
    return null;
  }, [ws, reloadWs]);

  return <C.Provider value={{ ws, clients, notices, loaded, role, reloadWs, reloadClients, refreshNotices, setPlan }}>{children}</C.Provider>;
}

/* ---------- team: the owner, everyone who joined, and open invitations ---------- */
type TeamRow = { user_id: string; name: string; email: string; role: Role; joined_at: string };
type InviteRow = { id: string; email: string; role: string; token: string; created_at: string; expires_at: string };

const TEAM = {
  notRevoked: { en: "The invitation was not revoked. Try again.", fr: "L’invitation n’a pas été révoquée. Réessayez.", ar: "لم تُلغَ الدعوة. حاول مرة أخرى.", da: "الدعوة ما تلغاتش. عاود جرّب." },
  notChanged: { en: "The role was not changed. Try again.", fr: "Le rôle n’a pas été modifié. Réessayez.", ar: "لم يتغيّر الدور. حاول مرة أخرى.", da: "الدور ما تبدّلش. عاود جرّب." },
  notRemoved: { en: "This person was not removed. Try again.", fr: "Cette personne n’a pas été retirée. Réessayez.", ar: "لم يُحذف هذا الشخص. حاول مرة أخرى.", da: "هاد الشخص ما تحيّدش. عاود جرّب." },
  removeLabel: { en: "Remove from team", fr: "Retirer de l’équipe", ar: "إزالة من الفريق", da: "حيّدو من الفرقة" },
  removeNote: {
    en: "{name} loses access to your clients, time and invoices right away. Time they tracked stays in your projects.",
    fr: "{name} perd immédiatement l’accès à vos clients, à votre temps et à vos factures. Le temps saisi reste dans vos projets.",
    ar: "يفقد {name} فورًا الوصول إلى عملائك ووقتك وفواتيرك. يبقى الوقت الذي سجّله في مشاريعك.",
    da: "{name} غادي يتحيّد ليه الدخول للكليان والوقت والفاكتورات ديالك دغيا. الوقت اللي سجّل كيبقى فالمشاريع ديالك.",
  },
} satisfies Record<string, Tx>;

export function ledgerlyTeam(wsId: string, uid: string, me: Role | null, lang: Lang): TeamApi {
  const owner = me === "owner";
  return {
    async load() {
      const [{ data, error }, inv] = await Promise.all([
        db().rpc("lg_team", { ws: wsId }),
        owner ? db().from("lg_invites").select("id, email, role, token, created_at, expires_at").eq("workspace_id", wsId).is("accepted_at", null).order("created_at") : Promise.resolve({ data: [] }),
      ]);
      if (error) throw error;
      return {
        members: ((data as TeamRow[]) ?? []).map((m) => ({
          id: m.user_id, name: m.name, email: m.email || undefined, role: m.role, you: m.user_id === uid, status: "active" as const,
          canChangeRole: m.role !== "owner", canRemove: m.role !== "owner",
        })),
        invites: ((inv.data as InviteRow[]) ?? []).map((i) => ({ id: i.id, email: i.email, role: i.role, token: i.token, createdAt: i.created_at, expiresAt: i.expires_at })),
      };
    },
    async invite(email, role) {
      const { data, error } = await db().rpc("lg_invite", { ws: wsId, p_email: email, p_role: role });
      return error ? { error: t(friendlyError(error), lang) } : { token: data as string };
    },
    async revoke(id) {
      const { error } = await db().from("lg_invites").delete().eq("id", id);
      return error ? t(TEAM.notRevoked, lang) : null;
    },
    async setRole(userId, role) {
      const { error } = await db().from("lg_members").update({ role }).eq("workspace_id", wsId).eq("user_id", userId);
      return error ? t(TEAM.notChanged, lang) : null;
    },
    async remove(userId) {
      const { error } = await db().from("lg_members").delete().eq("workspace_id", wsId).eq("user_id", userId);
      return error ? t(TEAM.notRemoved, lang) : null;
    },
    removeLabel: TEAM.removeLabel,
    removeNote: (m) => txAll((l) => t(TEAM.removeNote, l, { name: m.name })),
  };
}

/** Tells other parts of the app (notifications, dashboard) that records changed. */
export const changed = () => dispatchEvent(new Event("ledgerly:changed"));

/* ---------- dates ---------- */
export const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const isOverdue = (i: Pick<Invoice, "status" | "due_at">) => i.status === "sent" && i.due_at < todayIso();
export const daysBetween = (a: string, b: string) => Math.round((new Date(b + "T12:00:00").getTime() - new Date(a + "T12:00:00").getTime()) / 86_400_000);

export const STAGES: { key: Stage; label: Tx; odds: number }[] = [
  { key: "lead", label: W.lead, odds: 0.1 },
  { key: "qualified", label: W.qualified, odds: 0.3 },
  { key: "proposal", label: W.proposal, odds: 0.6 },
  { key: "won", label: W.won, odds: 1 },
  { key: "lost", label: W.lost, odds: 0 },
];

const ERR = {
  generic: { en: "Something went wrong. Try again.", fr: "Une erreur s’est produite. Réessayez.", ar: "حدث خطأ ما. حاول مرة أخرى.", da: "وقع شي مشكل. عاود جرّب." },
  invalid: { en: "Some values are not valid. Check the form and try again.", fr: "Certaines valeurs ne sont pas valides. Vérifiez le formulaire et réessayez.", ar: "بعض القيم غير صالحة. راجع النموذج وحاول مرة أخرى.", da: "شي معلومات ماشي صحيحة. راجع الفورميلير وعاود جرّب." },
  notAllowed: { en: "That is not allowed.", fr: "Ce n’est pas autorisé.", ar: "هذا غير مسموح.", da: "هادشي ما مسموحش." },
  freeClients: {
    en: "The Free plan allows 3 clients. Upgrade to Pro for unlimited clients.",
    fr: "L’offre Gratuite permet 3 clients. Passez à Pro pour des clients illimités.",
    ar: "تسمح الخطة المجانية بثلاثة عملاء. رقِّ إلى Pro لعدد غير محدود من العملاء.",
    da: "الباقة الفابور كتسمح غير ب 3 ديال الكليان. دوز ل Pro باش يكونو عندك الكليان بلا حدود.",
  },
} satisfies Record<string, Tx>;

/** Postgres errors → sentences a freelancer would understand, in every language. */
export function friendlyError(e: { code?: string; message?: string } | null): Tx {
  if (!e) return ERR.generic;
  if (e.code === "23514") return ERR.invalid;
  if (e.message && /^The Free plan allows 3 clients/.test(e.message)) return { ...ERR.freeClients, en: e.message };
  if (e.code === "P0001" || e.code === "P0002" || e.code === "42501") return e.message ?? ERR.notAllowed;
  return e.message ?? ERR.generic;
}

/* ---------- search for the command palette ---------- */
const clean = (q: string) => q.replace(/[%*,()"'\\:]/g, " ").replace(/\s+/g, " ").trim();
export async function searchLedger(q: string): Promise<PaletteItem[]> {
  const s = clean(q);
  if (s.length < 2) return [];
  const pat = `*${s}*`;
  const [c, i, p, d] = await Promise.all([
    db().from("lg_clients").select("id, name, contact_name, email").or(`name.ilike.${pat},contact_name.ilike.${pat},email.ilike.${pat}`).limit(5),
    db().from("lg_invoices").select("id, number, total_cents, status, due_at, client_id").ilike("number", pat).limit(5),
    db().from("lg_projects").select("id, name, status").ilike("name", pat).limit(5),
    db().from("lg_deals").select("id, title, stage, value_cents").ilike("title", pat).limit(5),
  ]);
  const items: PaletteItem[] = [];
  for (const x of (c.data ?? []) as Client[]) items.push({ id: `client:${x.id}`, label: x.name, hint: [x.contact_name, x.email].filter(Boolean).join(", "), group: W.clients, href: `/clients?c=${x.id}` });
  for (const x of (i.data ?? []) as Invoice[]) items.push({
    id: `inv:${x.id}`, label: txAll((l) => `${t(W.invoice, l)} ${x.number}`),
    hint: txAll((l) => `${fmtMoney(x.total_cents, "USD", l)}, ${t(isOverdue(x) ? W.overdue : STATUS_WORD[x.status], l).toLowerCase()}`),
    group: W.invoices, href: `/invoices?i=${x.id}`,
  });
  for (const x of (p.data ?? []) as Project[]) items.push({ id: `proj:${x.id}`, label: x.name, hint: PROJECT_WORD[x.status], group: W.projects, href: `/projects?p=${x.id}` });
  for (const x of (d.data ?? []) as Deal[]) items.push({
    id: `deal:${x.id}`, label: x.title,
    hint: txAll((l) => `${t(STAGES.find((st) => st.key === x.stage)!.label, l)}, ${fmtMoney(x.value_cents, "USD", l)}`),
    group: { en: "Deals", fr: "Affaires", ar: "الصفقات", da: "الصفقات" }, href: `/pipeline?d=${x.id}`,
  });
  return items;
}

/* ---------- CSV exports (headers in the reader's language, values as data) ---------- */
const H = {
  number: { en: "Number", fr: "Numéro", ar: "الرقم", da: "الرقم" },
  issued: { en: "Issued", fr: "Émise le", ar: "تاريخ الإصدار", da: "تاريخ الإصدار" },
  due: { en: "Due", fr: "Échéance", ar: "الاستحقاق", da: "آخر أجل" },
  status: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  paidOn: { en: "Paid on", fr: "Payée le", ar: "تاريخ الدفع", da: "تخلّصات نهار" },
  total: { en: "Total ({cur})", fr: "Total ({cur})", ar: "المجموع ({cur})", da: "المجموع ({cur})" },
  date: { en: "Date", fr: "Date", ar: "التاريخ", da: "التاريخ" },
  description: { en: "Description", fr: "Description", ar: "الوصف", da: "الوصف" },
  hours: { en: "Hours", fr: "Heures", ar: "الساعات", da: "السوايع" },
  billable: { en: "Billable", fr: "Facturable", ar: "قابل للفوترة", da: "كيتفاكتورا" },
  invoiced: { en: "Invoiced", fr: "Facturé", ar: "مفوتر", da: "تفاكتورا" },
  yes: { en: "Yes", fr: "Oui", ar: "نعم", da: "إيه" },
  no: { en: "No", fr: "Non", ar: "لا", da: "لا" },
  company: { en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" },
  contact: { en: "Contact", fr: "Contact", ar: "جهة الاتصال", da: "الشخص" },
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
  country: { en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" },
  since: { en: "Client since", fr: "Client depuis", ar: "عميل منذ", da: "كليان من" },
} satisfies Record<string, Tx>;

export async function exportInvoices(cur: string, clients: Client[], lang: Lang) {
  const { data, error } = await db().from("lg_invoices").select("*").order("issued_at", { ascending: false });
  if (error) return false;
  const cname = (id: string) => clients.find((c) => c.id === id)?.name ?? "";
  downloadCsv(csvName(APP, "invoices"), (data as Invoice[]) ?? [], [
    { label: H.number, value: (i) => i.number },
    { label: W.client, value: (i) => cname(i.client_id) },
    { label: H.issued, value: (i) => i.issued_at },
    { label: H.due, value: (i) => i.due_at },
    { label: H.status, value: (i) => t(isOverdue(i) ? W.overdue : STATUS_WORD[i.status], lang) },
    { label: H.paidOn, value: (i) => i.paid_at?.slice(0, 10) },
    { label: txAll((l) => t(H.total, l, { cur })), value: (i) => (i.total_cents / 100).toFixed(2) },
  ], lang);
  return true;
}
export async function exportTime(clients: Client[], lang: Lang) {
  const [{ data: rows, error }, { data: p }] = await Promise.all([
    db().from("lg_time_entries").select("*").order("started_at", { ascending: false }),
    db().from("lg_projects").select("id, name, client_id, hourly_rate_cents"),
  ]);
  if (error) return false;
  const projects = new Map(((p ?? []) as Project[]).map((x) => [x.id, x]));
  downloadCsv(csvName(APP, "time"), (rows as TimeEntry[]) ?? [], [
    { label: H.date, value: (e) => e.started_at.slice(0, 10) },
    { label: W.project, value: (e) => projects.get(e.project_id)?.name },
    { label: W.client, value: (e) => clients.find((c) => c.id === projects.get(e.project_id)?.client_id)?.name },
    { label: H.description, value: (e) => e.description },
    { label: H.hours, value: (e) => (e.minutes / 60).toFixed(2) },
    { label: H.billable, value: (e) => t(e.billable ? H.yes : H.no, lang) },
    { label: H.invoiced, value: (e) => t(e.invoice_id ? H.yes : H.no, lang) },
  ], lang);
  return true;
}
export function exportClients(clients: Client[], lang: Lang) {
  downloadCsv(csvName(APP, "clients"), clients, [
    { label: H.company, value: (c) => c.name },
    { label: H.contact, value: (c) => c.contact_name },
    { label: H.email, value: (c) => c.email },
    { label: H.country, value: (c) => country(c.country, lang) },
    { label: H.since, value: (c) => c.created_at.slice(0, 10) },
  ], lang);
}

/* ---------- plans ---------- */
export const PLANS: Plan[] = [
  {
    id: "free", name: { en: "Free", fr: "Gratuit", ar: "مجانية", da: "فابور" }, price: 0,
    blurb: { en: "For your first few clients.", fr: "Pour vos premiers clients.", ar: "لعملائك الأوائل.", da: "للكليان الأولين ديالك." },
    features: [
      { en: "Up to 3 clients", fr: "Jusqu’à 3 clients", ar: "حتى 3 عملاء", da: "حتى ل 3 ديال الكليان" },
      { en: "Unlimited invoices", fr: "Factures illimitées", ar: "فواتير بلا حدود", da: "فاكتورات بلا حدود" },
      { en: "Time tracking", fr: "Suivi du temps", ar: "تتبّع الوقت", da: "تسجيل الوقت" },
      { en: "One reminder per invoice", fr: "Une relance par facture", ar: "تذكير واحد لكل فاتورة", da: "تفكير واحد لكل فاكتورة" },
    ],
    limits: { clients: 3, seats: 1 },
  },
  {
    id: "pro", name: "Pro", price: 15, popular: true,
    blurb: { en: "For full-time freelancers.", fr: "Pour les freelances à temps plein.", ar: "للمستقلين بدوام كامل.", da: "للفريلانسرز اللي خدّامين فول تايم." },
    features: [
      { en: "Unlimited clients", fr: "Clients illimités", ar: "عملاء بلا حدود", da: "كليان بلا حدود" },
      { en: "Automatic reminder sequences", fr: "Relances automatiques", ar: "سلاسل تذكير تلقائية", da: "تفكيرات أوتوماتيكية" },
      { en: "Pipeline and projects", fr: "Pipeline et projets", ar: "الصفقات والمشاريع", da: "الصفقات والمشاريع" },
      { en: "Reports and CSV exports", fr: "Rapports et exports CSV", ar: "تقارير وتصدير CSV", da: "تقارير وتصدير CSV" },
    ],
    limits: { clients: null, seats: 1 },
  },
  {
    id: "studio", name: "Studio", price: 39,
    blurb: { en: "For small studios that share the work.", fr: "Pour les petits studios qui partagent le travail.", ar: "للاستوديوهات الصغيرة التي تتقاسم العمل.", da: "للستوديوهات الصغار اللي كيتقاسمو الخدمة." },
    features: [
      { en: "Everything in Pro", fr: "Tout ce qu’offre Pro", ar: "كل ما في Pro", da: "كلشي اللي ف Pro" },
      { en: "Up to 5 team members", fr: "Jusqu’à 5 membres", ar: "حتى 5 أعضاء في الفريق", da: "حتى ل 5 ديال الناس فالفرقة" },
      { en: "Shared pipeline and time", fr: "Pipeline et temps partagés", ar: "صفقات ووقت مشتركان", da: "الصفقات والوقت مشتركين" },
      { en: "Priority support", fr: "Support prioritaire", ar: "دعم ذو أولوية", da: "دعم بالأولوية" },
    ],
    limits: { clients: null, seats: 5 },
  },
];
export const DEFAULT_PLAN = "pro";
