"use client";
import {
  csvName, downloadCsv, localeOf, supabase, translate, txAll, useAuth, useI18n,
  type AuthCopy, type Lang, type Notice, type PaletteItem, type Plan, type TeamApi, type TeamMember, type Tx, type TxObj,
} from "@orom/saas-kit";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addDays, dayKey, firstDayOf, fmtDate, fmtTime, money, partsIn, zoned } from "./time";
import { jobTitle, NEXT_TX, ROLE_TX, serviceName, STATUS_TX, type ApptStatus, type Role } from "./words";

export type { ApptStatus, Role } from "./words";
export type Clinic = {
  id: string; name: string; currency: string; timezone: string; opens_at: number; closes_at: number;
  plan: string; address: string; phone: string; email: string; payment_terms_days: number;
};
export type Member = { id: string; user_id: string | null; name: string; title: string | null; role: Role; color: string; is_bookable: boolean; email: string };
export type Service = { id: string; name: string; duration_min: number; price_cents: number; color: string; active: boolean };
export type Patient = { id: string; first_name: string; last_name: string; email: string | null; phone: string | null; date_of_birth: string | null; admin_note: string | null; created_at: string };
export type Appointment = {
  id: string; patient_id: string; practitioner_id: string; service_id: string; starts_at: string; ends_at: string;
  status: ApptStatus; note: string | null; cf_patients?: Pick<Patient, "first_name" | "last_name"> | null;
};
export type Invoice = {
  id: string; patient_id: string; appointment_id: string | null; number: string; status: "draft" | "sent" | "paid" | "void";
  issued_at: string; due_at: string; paid_at: string | null; total_cents: number;
};
export type Note = { id: string; patient_id: string; appointment_id: string | null; author_id: string | null; body: string; created_at: string };

export const db = () => supabase("orom-clinicflow");
export const APP = "clinicflow";

/**
 * The practitioners' lane colours: muted and easy to tell apart (sage, dusty blue, ochre, rose,
 * lilac, clay). Lanes follow the order people joined the clinic, so the schedule, the reports and
 * the team list always agree, whatever colour an older record carries.
 */
export const LANES = ["#7d9874", "#6d8bb0", "#c09434", "#c07683", "#8f7bab", "#b5775a"] as const;
export const DESK_COLOR = "#9a8a9c";
export function laneColor(m: Pick<Member, "id" | "is_bookable"> | undefined, members: Pick<Member, "id" | "is_bookable">[]) {
  if (!m) return DESK_COLOR;
  if (!m.is_bookable) return DESK_COLOR;
  const i = members.filter((x) => x.is_bookable).findIndex((x) => x.id === m.id);
  return i < 0 ? DESK_COLOR : LANES[i % LANES.length];
}

/** Wording for the sign-up, sign-in and "no clinic" screens. */
export const AUTH_COPY: AuthCopy = {
  product: "ClinicFlow",
  workspaceLabel: { en: "Clinic name", fr: "Nom du cabinet", ar: "اسم العيادة", da: "سمية العيادة" },
  workspacePlaceholder: { en: "e.g. Riverside Physio", fr: "ex. Cabinet des Quais", ar: "مثال: عيادة النخيل للعلاج الطبيعي", da: "مثلا: كابيني الرياض" },
  sampleLabel: {
    en: "Start with a few patients, appointments and invoices to explore first",
    fr: "Commencer avec quelques patients, rendez-vous et factures pour découvrir",
    ar: "ابدأ ببعض المرضى والمواعيد والفواتير لتستكشف أولًا",
    da: "بدا بشي مرضى ومواعد وفاكتورات باش تكتاشف الأول",
  },
  planNote: {
    en: "New clinics start on the Clinic plan, with no card needed.",
    fr: "Les nouveaux cabinets démarrent sur la formule Cabinet, sans carte bancaire.",
    ar: "تبدأ العيادات الجديدة بباقة «عيادة» دون الحاجة إلى بطاقة.",
    da: "العيادات الجداد كيبداو بالباقة ديال «عيادة»، بلا كارط.",
  },
};

/** Ticks a "get started" step that leaves no trace in the database (stored in this browser). */
export function markDone(step: string) {
  const key = `${APP}-done-${step}`;
  try { localStorage.setItem(key, "true"); dispatchEvent(new CustomEvent("k-store", { detail: key })); } catch { /* storage blocked */ }
}

type Ctx = {
  clinic: Clinic | null; me: Member | null; members: Member[]; services: Service[]; notices: Notice[];
  /** True once the first load finished, so a missing clinic means there really is none. */
  loaded: boolean;
  role: Role | null; switchRole: (r: Role) => Promise<void>; reload: () => Promise<void>; refreshNotices: () => Promise<void>;
  setPlan: (plan: string) => Promise<string | null>;
};
const C = createContext<Ctx>({
  clinic: null, me: null, members: [], services: [], notices: [], loaded: false, role: null,
  switchRole: async () => {}, reload: async () => {}, refreshNotices: async () => {}, setPlan: async () => null,
});
export const useClinic = () => useContext(C);

/** Today's bounds in the clinic's time zone. */
export function todayRange(tz: string) {
  const p = partsIn(new Date(), tz);
  const next = addDays(p.y, p.m, p.d, 1);
  return { from: zoned(p.y, p.m, p.d, 0, 0, tz), to: zoned(next.y, next.m, next.d, 0, 0, tz), key: dayKey(p), iso: dayKey(p) };
}

const T = {
  checkedIn: { en: "{name} is checked in", fr: "{name} est arrivé·e", ar: "وصل {name} إلى العيادة", da: "{name} وصل للعيادة" },
  checkedInBody: { en: "{what} with {who}, booked for {time}", fr: "{what} avec {who}, prévu à {time}", ar: "{what} مع {who}، موعده الساعة {time}", da: "{what} مع {who}، الموعد ديالو مع {time}" },
  soon: { en: "{name} at {time}", fr: "{name} à {time}", ar: "{name} الساعة {time}", da: "{name} مع {time}" },
  soonBody: { en: "{what} with {who}.", fr: "{what} avec {who}.", ar: "{what} مع {who}.", da: "{what} مع {who}." },
  soonBodyBooked: { en: "{what} with {who}. Not confirmed yet.", fr: "{what} avec {who}. Pas encore confirmé.", ar: "{what} مع {who}. لم يُؤكَّد بعد.", da: "{what} مع {who}. مازال ما تأكدش." },
  noShow: { en: "{name} did not show up", fr: "{name} ne s’est pas présenté·e", ar: "لم يحضر {name}", da: "{name} ما جاش" },
  noShowBody: { en: "{what} at {time}. Consider calling to rebook.", fr: "{what} à {time}. Pensez à appeler pour reprogrammer.", ar: "{what} الساعة {time}. يُستحسن الاتصال لتحديد موعد جديد.", da: "{what} مع {time}. عيّط ليه باش تعطيه موعد جديد." },
  overdueBody: { en: "{sum} waiting to be collected.", fr: "{sum} restent à encaisser.", ar: "{sum} بانتظار التحصيل.", da: "{sum} باقيين ما تخلّصوش." },
  unknownPatient: { en: "Unknown patient", fr: "Patient inconnu", ar: "مريض غير معروف", da: "مريض ما معروفش" },
} satisfies Record<string, TxObj>;

const OVERDUE: Record<Lang, (n: number) => string> = {
  en: (n) => (n === 1 ? "1 invoice is overdue" : `${n} invoices are overdue`),
  fr: (n) => (n === 1 ? "1 facture est en retard" : `${n} factures sont en retard`),
  ar: (n) => (n === 1 ? "فاتورة واحدة متأخرة" : n === 2 ? "فاتورتان متأخرتان" : n <= 10 ? `${n} فواتير متأخرة` : `${n} فاتورة متأخرة`),
  da: (n) => (n === 1 ? "فاكتورة وحدة فايتة الوقت ديالها" : n === 2 ? "جوج فاكتورات فايتين الوقت ديالهم" : `${n} فاكتورات فايتين الوقت ديالهم`),
};

export function ClinicProvider({ children }: { children: ReactNode }) {
  const uid = useAuth().session?.user.id;
  const { lang } = useI18n();
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(async () => {
    const [{ data: c, error }, { data: m }, { data: s }] = await Promise.all([
      db().from("cf_clinics").select("*").limit(1).maybeSingle(),
      db().from("cf_members").select("*").order("created_at"),
      db().from("cf_services").select("*").order("price_cents", { ascending: false }),
    ]);
    if (error) return; // keep what is on screen; the next reload tries again
    setClinic(c as Clinic | null);
    setMembers((m as Member[]) ?? []);
    setServices((s as Service[]) ?? []);
    setLoaded(true);
  }, []);

  const refreshNotices = useCallback(async () => {
    if (!clinic) return;
    const tz = clinic.timezone;
    const { from, to, iso } = todayRange(tz);
    const [{ data: appts }, { data: unpaid }] = await Promise.all([
      db().from("cf_appointments").select("id, patient_id, starts_at, status, practitioner_id, service_id, cf_patients(first_name, last_name)").gte("starts_at", from.toISOString()).lt("starts_at", to.toISOString()).order("starts_at"),
      db().from("cf_invoices").select("id, total_cents, due_at").eq("status", "sent").lt("due_at", iso),
    ]);
    const out: Notice[] = [];
    const now = Date.now();
    type A = Appointment & { cf_patients: { first_name: string; last_name: string } | null };
    for (const a of (appts ?? []) as unknown as A[]) {
      const start = new Date(a.starts_at);
      const who = members.find((m) => m.id === a.practitioner_id)?.name ?? "";
      const svc = services.find((s) => s.id === a.service_id)?.name ?? "";
      const name = fullName(a.cf_patients);
      const vars = (l: Lang) => ({ name, who, what: serviceName(svc, l), time: fmtTime(start, tz, localeOf(l)) });
      const t = (s: TxObj) => txAll((l) => translate(s, l, vars(l)));
      if (a.status === "arrived") out.push({ id: `arrived:${a.id}`, title: t(T.checkedIn), body: t(T.checkedInBody), href: `/schedule?a=${a.id}`, at: a.starts_at, tone: "accent" });
      else if ((a.status === "booked" || a.status === "confirmed") && start.getTime() > now && start.getTime() - now < 2 * 3_600_000) out.push({ id: `soon:${a.id}`, title: t(T.soon), body: t(a.status === "booked" ? T.soonBodyBooked : T.soonBody), href: `/schedule?a=${a.id}`, at: a.starts_at, tone: a.status === "booked" ? "warn" : "neutral" });
      else if (a.status === "no_show") out.push({ id: `noshow:${a.id}`, title: t(T.noShow), body: t(T.noShowBody), href: `/patients?p=${a.patient_id ?? ""}`, at: a.starts_at, tone: "bad" });
    }
    const overdue = (unpaid ?? []) as Pick<Invoice, "id" | "total_cents" | "due_at">[];
    if (overdue.length) {
      const sum = overdue.reduce((s, i) => s + i.total_cents, 0);
      const oldest = overdue.map((i) => i.due_at).sort()[0];
      out.push({
        id: `overdue:${overdue.length}:${sum}`, title: txAll((l) => OVERDUE[l](overdue.length)),
        body: txAll((l) => translate(T.overdueBody, l, { sum: money(sum, clinic.currency, localeOf(l)) })),
        href: "/invoices?f=overdue", at: new Date(oldest + "T09:00:00").toISOString(), tone: "bad",
      });
    }
    setNotices(out);
  }, [clinic, members, services]);

  useEffect(() => { if (uid) reload(); }, [uid, reload]);
  useEffect(() => {
    if (!clinic) return;
    refreshNotices();
    const t = setInterval(refreshNotices, 60_000);
    const ch = db().channel("cf-notices").on("postgres_changes", { event: "*", schema: "public", table: "cf_appointments" }, () => refreshNotices()).subscribe();
    return () => { clearInterval(t); db().removeChannel(ch); };
  }, [clinic, refreshNotices]);

  const me = members.find((m) => m.user_id === uid) ?? null;
  const switchRole = useCallback(async (r: Role) => {
    if (!clinic) return;
    const { error } = await db().rpc("cf_demo_switch_role", { c: clinic.id, new_role: r });
    if (error) throw error;
    await reload();
  }, [clinic, reload]);

  const setPlan = useCallback(async (plan: string) => {
    if (!clinic) return translate(ERR.loading, lang);
    const { error } = await db().rpc("cf_set_plan", { c: clinic.id, p_plan: plan });
    if (error) return friendlyText(error, lang);
    await reload();
    return null;
  }, [clinic, reload, lang]);

  return <C.Provider value={{ clinic, me, members, services, notices, loaded, role: me?.role ?? null, switchRole, reload, refreshNotices, setPlan }}>{children}</C.Provider>;
}

/**
 * The clinic's formatters in the viewer's language: times and days in the clinic's time zone, money
 * in the clinic's currency, the week starting on the locale's first day.
 */
export function useClinicFormat() {
  const { clinic } = useClinic();
  const i18n = useI18n();
  const tz = clinic?.timezone ?? "UTC";
  const cur = clinic?.currency ?? "USD";
  return useMemo(() => {
    const { locale, lang } = i18n;
    return {
      ...i18n, tz, cur,
      firstDay: firstDayOf(locale),
      time: (d: Date | string) => fmtTime(new Date(d), tz, locale),
      day: (d: Date | string, opts?: Intl.DateTimeFormatOptions) => fmtDate(new Date(d), tz, opts, locale),
      cents: (c: number) => money(c, cur, locale),
      svc: (name: string | null | undefined) => serviceName(name, lang),
      title: (t: string | null | undefined) => jobTitle(t, lang),
      status: (s: ApptStatus) => i18n.tx(STATUS_TX[s]),
      role: (r: Role) => i18n.tx(ROLE_TX[r]),
    };
  }, [i18n, tz, cur]);
}

/* ---------- team: staff records, sign-ins and invitations ---------- */
type InviteRow = { id: string; email: string; role: string; token: string; created_at: string; expires_at: string; accepted_at: string | null; member_id: string | null };

const REMOVE_NOTE: TxObj = {
  en: "{name} can no longer sign in. Their staff record, appointments and notes stay in the clinic, and you can give them a sign-in again later.",
  fr: "{name} ne pourra plus se connecter. Sa fiche, ses rendez-vous et ses notes restent dans le cabinet, et vous pourrez lui redonner un accès plus tard.",
  ar: "لن يتمكن {name} من تسجيل الدخول بعد الآن. يبقى سجلّه ومواعيده وملاحظاته في العيادة، ويمكنك منحه حساب دخول من جديد لاحقًا.",
  da: "{name} ما بقاش يقدر يدخل. الملف ديالو والمواعد والملاحظات ديالو كيبقاو ف العيادة، وتقدر تعطيه الدخول من جديد من بعد.",
};
const GENERIC_TITLES = new Set(["Practitioner", "Front desk"]);

export function clinicTeam(clinicId: string, uid: string, lang: Lang): TeamApi {
  const err = (e: Parameters<typeof friendlyText>[0]) => friendlyText(e, lang);
  return {
    async load() {
      const [{ data: m, error }, { data: inv }] = await Promise.all([
        db().from("cf_members").select("*").eq("clinic_id", clinicId).order("created_at"),
        db().from("cf_invites").select("id, email, role, token, created_at, expires_at, accepted_at, member_id").eq("clinic_id", clinicId).is("accepted_at", null).order("created_at"),
      ]);
      if (error) throw error;
      const rows = (m as Member[]) ?? [];
      const list: TeamMember[] = rows.map((x) => ({
        id: x.id, name: x.name, email: x.email || undefined, detail: jobTitle(x.title, lang) || undefined, role: x.role, color: laneColor(x, rows),
        you: x.user_id === uid, status: x.user_id ? "active" : "no-login",
        canChangeRole: x.role !== "owner", canRemove: x.role !== "owner" && !!x.user_id, canInvite: !x.user_id,
      }));
      const invites = ((inv as InviteRow[]) ?? []).map((i) => ({ id: i.id, email: i.email, role: i.role, token: i.token, createdAt: i.created_at, expiresAt: i.expires_at, memberId: i.member_id }));
      return { members: list, invites };
    },
    async invite(email, role, memberId) {
      const { data, error } = await db().rpc("cf_invite", { c: clinicId, p_email: email, p_role: role, p_member: memberId ?? null });
      return error ? { error: err(error) } : { token: data as string };
    },
    async revoke(id) {
      const { error } = await db().from("cf_invites").delete().eq("id", id);
      return error ? err(error) : null;
    },
    async setRole(id, role) {
      // Practitioners take bookings; a job title someone typed in stays, a generic one follows the role.
      const { data: cur } = await db().from("cf_members").select("title").eq("id", id).maybeSingle();
      const title = (cur as { title: string | null } | null)?.title;
      const generic = !title || GENERIC_TITLES.has(title);
      const patch = { role, is_bookable: role === "practitioner", ...(generic ? { title: role === "practitioner" ? "Practitioner" : "Front desk" } : {}) };
      const { error } = await db().from("cf_members").update(patch).eq("id", id);
      return error ? err(error) : null;
    },
    async remove(id) {
      const { error } = await db().rpc("cf_revoke_access", { m: id });
      return error ? err(error) : null;
    },
    removeLabel: { en: "Remove sign-in", fr: "Retirer l’accès", ar: "إزالة حساب الدخول", da: "حيّد الدخول" },
    removeNote: (m) => txAll((l) => translate(REMOVE_NOTE, l, { name: m.name })),
  };
}

export const STATUS_TONE: Record<ApptStatus, "neutral" | "accent" | "warn" | "good" | "bad"> = {
  booked: "neutral", confirmed: "accent", arrived: "warn", completed: "good", no_show: "bad", cancelled: "bad",
};
/** Next steps an appointment can take from each status. */
export const NEXT = NEXT_TX;
export const fullName = (p?: { first_name: string; last_name: string } | null) => (p ? `${p.first_name} ${p.last_name}` : translate(T.unknownPatient, "en"));
export const initialsOf = (p?: { first_name: string; last_name: string } | null) => (p ? `${p.first_name[0] ?? ""}${p.last_name[0] ?? ""}`.toUpperCase() : "?");

/** Moves an appointment to a new status. Returns a readable error, or null. */
export async function setApptStatus(id: string, to: ApptStatus): Promise<Tx | null> {
  const { error } = await db().from("cf_appointments").update({ status: to }).eq("id", id);
  if (error) return friendlyError(error);
  if (to === "arrived") markDone("checkin");
  return null;
}

/** Bills a finished session: one invoice with the service as its line, dated on the session day. */
export async function invoiceAppointment(a: Pick<Appointment, "id" | "patient_id" | "starts_at">, clinic: Clinic, service: Pick<Service, "name" | "price_cents">) {
  const local = partsIn(new Date(a.starts_at), clinic.timezone);
  const issued = `${local.y}-${String(local.m).padStart(2, "0")}-${String(local.d).padStart(2, "0")}`;
  const { data, error } = await db().from("cf_invoices").insert({
    clinic_id: clinic.id, patient_id: a.patient_id, appointment_id: a.id, number: "", status: "sent", issued_at: issued,
  }).select("id, number").single();
  if (error || !data) return { error: friendlyError(error), invoice: null };
  const { error: e2 } = await db().from("cf_invoice_items").insert({ invoice_id: data.id, clinic_id: clinic.id, description: service.name, quantity: 1, unit_cents: service.price_cents });
  if (e2) return { error: friendlyError(e2), invoice: null };
  markDone("invoice");
  return { error: null, invoice: data as { id: string; number: string } };
}

const ERR = {
  loading: { en: "The clinic is still loading. Try again.", fr: "Le cabinet est encore en cours de chargement. Réessayez.", ar: "ما زالت العيادة قيد التحميل. حاول مرة أخرى.", da: "العيادة مازال كتشارجا. عاود جرّب." },
  generic: { en: "Something went wrong. Try again.", fr: "Un problème est survenu. Réessayez.", ar: "حدث خطأ ما. حاول مرة أخرى.", da: "وقع شي مشكل. عاود جرّب." },
  overlap: { en: "{who} already has an appointment at that time.", fr: "{who} a déjà un rendez-vous à cette heure-là.", ar: "لدى {who} موعد آخر في هذا الوقت.", da: "{who} عندو موعد آخر ف هاد الوقت." },
  thisPractitioner: { en: "This practitioner", fr: "Ce praticien", ar: "هذا المعالج", da: "هاد المعالج" },
  role: { en: "Your role does not allow this.", fr: "Votre rôle ne le permet pas.", ar: "دورك لا يسمح بهذا.", da: "الدور ديالك ما كيسمحش بهادشي." },
  invalid: { en: "Some values are not valid. Check them and try again.", fr: "Certaines valeurs ne sont pas valides. Vérifiez-les puis réessayez.", ar: "بعض القيم غير صالحة. تحقق منها وحاول مجددًا.", da: "كاين شي معلومات ماشي صحاح. راجعهم وعاود جرّب." },
  gone: { en: "That record no longer exists. Reload the page.", fr: "Cet élément n’existe plus. Rechargez la page.", ar: "هذا السجل لم يعد موجودًا. أعد تحميل الصفحة.", da: "هاد الشي ما بقاش كاين. عاود شارجي الصفحة." },
} satisfies Record<string, TxObj>;

/** Turns Postgres errors into sentences a receptionist would understand, in every language. */
export function friendlyError(e: { code?: string; message?: string } | null, ctx?: { practitioner?: string }): Tx {
  if (!e) return ERR.generic;
  if (e.code === "23P01") return txAll((l) => translate(ERR.overlap, l, { who: ctx?.practitioner ?? translate(ERR.thisPractitioner, l) }));
  if (e.code === "42501") return e.message && !e.message.startsWith("permission denied") ? e.message : ERR.role;
  if (e.code === "23514") return ERR.invalid;
  if (e.code === "PGRST116") return ERR.gone;
  return e.message ?? ERR.generic;
}
export const friendlyText = (e: { code?: string; message?: string } | null, lang: Lang, ctx?: { practitioner?: string }) => translate(friendlyError(e, ctx), lang);

/* ---------- search for the command palette ---------- */
const clean = (q: string) => q.replace(/[%*,()"'\\:]/g, " ").replace(/\s+/g, " ").trim();
const G_PATIENTS: TxObj = { en: "Patients", fr: "Patients", ar: "المرضى", da: "المرضى" };
const G_INVOICES: TxObj = { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" };
const INVOICE_N: TxObj = { en: "Invoice {n}", fr: "Facture {n}", ar: "الفاتورة {n}", da: "الفاكتورة {n}" };
const AWAITING: TxObj = { en: "awaiting payment", fr: "en attente de paiement", ar: "بانتظار الدفع", da: "كتسنى الخلاص" };
const INV_STATUS: Record<Invoice["status"], TxObj> = {
  draft: { en: "Draft", fr: "Brouillon", ar: "مسودة", da: "مسودة" },
  sent: { en: "Awaiting payment", fr: "En attente", ar: "بانتظار الدفع", da: "كتسنى الخلاص" },
  paid: { en: "Paid", fr: "Payée", ar: "مدفوعة", da: "تخلّصات" },
  void: { en: "Void", fr: "Annulée", ar: "ملغاة", da: "ملغية" },
};
export const INVOICE_STATUS_TX = INV_STATUS;
export const OVERDUE_TX: TxObj = { en: "Overdue", fr: "En retard", ar: "متأخرة", da: "فاتها الوقت" };

export async function searchClinic(q: string): Promise<PaletteItem[]> {
  const s = clean(q);
  if (s.length < 2) return [];
  const pat = `*${s}*`;
  const parts = s.split(" ");
  const pq = parts.length > 1
    ? db().from("cf_patients").select("id, first_name, last_name, phone, email").ilike("first_name", `*${parts[0]}*`).ilike("last_name", `*${parts.slice(1).join(" ")}*`).limit(6)
    : db().from("cf_patients").select("id, first_name, last_name, phone, email").or(`first_name.ilike.${pat},last_name.ilike.${pat},email.ilike.${pat},phone.ilike.${pat}`).order("last_name").limit(6);
  const [p, i] = await Promise.all([
    pq,
    /\d/.test(s) ? db().from("cf_invoices").select("id, number, total_cents, status, cf_patients(first_name, last_name)").ilike("number", pat).limit(5) : Promise.resolve({ data: [] }),
  ]);
  const items: PaletteItem[] = [];
  for (const x of (p.data ?? []) as Pick<Patient, "id" | "first_name" | "last_name" | "phone" | "email">[]) {
    items.push({ id: `pat:${x.id}`, label: `${x.first_name} ${x.last_name}`, hint: x.phone ?? x.email ?? undefined, group: G_PATIENTS, href: `/patients?p=${x.id}` });
  }
  for (const x of (i.data ?? []) as unknown as (Pick<Invoice, "id" | "number" | "total_cents" | "status"> & { cf_patients: { first_name: string; last_name: string } | null })[]) {
    items.push({
      id: `inv:${x.id}`, label: txAll((l) => translate(INVOICE_N, l, { n: x.number })),
      hint: txAll((l) => `${fullName(x.cf_patients)} · ${translate(x.status === "sent" ? AWAITING : INV_STATUS[x.status], l)}`),
      group: G_INVOICES, href: `/invoices?i=${x.id}`,
    });
  }
  return items;
}

/* ---------- CSV exports ---------- */
const COL = {
  last: { en: "Last name", fr: "Nom", ar: "اسم العائلة", da: "الكنية" },
  first: { en: "First name", fr: "Prénom", ar: "الاسم", da: "السمية" },
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" },
  dob: { en: "Date of birth", fr: "Date de naissance", ar: "تاريخ الميلاد", da: "تاريخ الزيادة" },
  since: { en: "On file since", fr: "Dossier ouvert le", ar: "في السجل منذ", da: "ف الملفات من" },
  number: { en: "Number", fr: "Numéro", ar: "الرقم", da: "النمرة" },
  patient: { en: "Patient", fr: "Patient", ar: "المريض", da: "المريض" },
  issued: { en: "Issued", fr: "Émise le", ar: "تاريخ الإصدار", da: "تاريخ الإصدار" },
  due: { en: "Due", fr: "Échéance", ar: "تاريخ الاستحقاق", da: "آخر أجل" },
  status: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  paidOn: { en: "Paid on", fr: "Payée le", ar: "تاريخ الدفع", da: "تخلّصات نهار" },
  amount: { en: "Amount ({cur})", fr: "Montant ({cur})", ar: "المبلغ ({cur})", da: "المبلغ ({cur})" },
} satisfies Record<string, TxObj>;

export async function exportPatients(lang: Lang) {
  const { data, error } = await db().from("cf_patients").select("*").order("last_name");
  if (error) return false;
  downloadCsv(csvName(APP, "patients"), (data as Patient[]) ?? [], [
    { label: COL.last, value: (p) => p.last_name },
    { label: COL.first, value: (p) => p.first_name },
    { label: COL.email, value: (p) => p.email },
    { label: COL.phone, value: (p) => p.phone },
    { label: COL.dob, value: (p) => p.date_of_birth },
    { label: COL.since, value: (p) => p.created_at.slice(0, 10) },
  ], lang);
  return true;
}
export async function exportInvoices(currency: string, lang: Lang) {
  const { data, error } = await db().from("cf_invoices").select("*, cf_patients(first_name, last_name, email)").order("issued_at", { ascending: false }).limit(2000);
  if (error) return false;
  type R = Invoice & { cf_patients: { first_name: string; last_name: string; email: string | null } | null };
  const today = new Date().toISOString().slice(0, 10);
  downloadCsv(csvName(APP, "invoices"), (data as R[]) ?? [], [
    { label: COL.number, value: (i) => i.number },
    { label: COL.patient, value: (i) => fullName(i.cf_patients) },
    { label: COL.email, value: (i) => i.cf_patients?.email },
    { label: COL.issued, value: (i) => i.issued_at },
    { label: COL.due, value: (i) => i.due_at },
    { label: COL.status, value: (i) => translate(i.status === "sent" && i.due_at < today ? OVERDUE_TX : INV_STATUS[i.status], lang) },
    { label: COL.paidOn, value: (i) => i.paid_at?.slice(0, 10) },
    { label: txAll((l) => translate(COL.amount, l, { cur: currency })), value: (i) => (i.total_cents / 100).toFixed(2) },
  ], lang);
  return true;
}

/* ---------- plans ---------- */
export const PLANS: Plan[] = [
  {
    id: "solo", name: { en: "Solo", fr: "Solo", ar: "فردي", da: "سولو" }, price: 29,
    blurb: { en: "For a practitioner working alone.", fr: "Pour un praticien qui exerce seul.", ar: "لمعالج يعمل بمفرده.", da: "لمعالج خدام بوحدو." },
    features: [
      { en: "1 bookable practitioner", fr: "1 praticien réservable", ar: "معالج واحد قابل للحجز", da: "معالج واحد يتحجز عندو" },
      { en: "Schedule, patients and invoices", fr: "Agenda, patients et factures", ar: "الجدول والمرضى والفواتير", da: "الأجندة والمرضى والفاكتورات" },
      { en: "Clinical notes", fr: "Notes cliniques", ar: "الملاحظات السريرية", da: "الملاحظات الطبية" },
      { en: "Printable invoices", fr: "Factures imprimables", ar: "فواتير قابلة للطباعة", da: "فاكتورات تقدر تطبعهم" },
    ],
    limits: { practitioners: 1, staff: 2 },
  },
  {
    id: "clinic", name: { en: "Clinic", fr: "Cabinet", ar: "عيادة", da: "عيادة" }, price: 79, popular: true,
    blurb: { en: "For a small team with a front desk.", fr: "Pour une petite équipe avec un accueil.", ar: "لفريق صغير مع موظف استقبال.", da: "لفرقة صغيرة فيها الاستقبال." },
    features: [
      { en: "Up to 5 bookable practitioners", fr: "Jusqu’à 5 praticiens réservables", ar: "حتى 5 معالجين قابلين للحجز", da: "حتى ل 5 ديال المعالجين" },
      { en: "Owner, practitioner and front desk roles", fr: "Rôles titulaire, praticien et accueil", ar: "أدوار المالك والمعالج والاستقبال", da: "الأدوار: مول العيادة، المعالج والاستقبال" },
      { en: "Revenue reports", fr: "Rapports de chiffre d’affaires", ar: "تقارير الإيرادات", da: "تقارير ديال المدخول" },
      { en: "CSV exports", fr: "Exports CSV", ar: "تصدير بصيغة CSV", da: "تصدير ب CSV" },
    ],
    limits: { practitioners: 5, staff: 10 },
  },
  {
    id: "group", name: { en: "Group", fr: "Groupe", ar: "مجموعة", da: "مجموعة" }, price: 189,
    blurb: { en: "For busy clinics with a large team.", fr: "Pour les cabinets très actifs avec une grande équipe.", ar: "للعيادات المزدحمة ذات الفريق الكبير.", da: "للعيادات اللي فيهم الخدمة بزاف وفرقة كبيرة." },
    features: [
      { en: "Up to 20 bookable practitioners", fr: "Jusqu’à 20 praticiens réservables", ar: "حتى 20 معالجًا قابلًا للحجز", da: "حتى ل 20 ديال المعالجين" },
      { en: "Everything in Clinic", fr: "Tout le contenu de Cabinet", ar: "كل ما في باقة «عيادة»", da: "كلشي اللي ف «عيادة»" },
      { en: "Priority support", fr: "Assistance prioritaire", ar: "دعم بأولوية", da: "الدعم عندك الأولوية" },
      { en: "Onboarding call", fr: "Appel de prise en main", ar: "مكالمة للبدء", da: "مكالمة باش تبدا" },
    ],
    limits: { practitioners: 20, staff: null },
  },
];
export const DEFAULT_PLAN = "clinic";
