/* Orbit playground: a sample workspace ("Tandem", a task app) and the question engine that turns
   plain language (English, French, Arabic or Darija) into an analysis, the SQL that would run it, and the
   numbers it returns. Pure and deterministic. The SQL and its column names stay in English, like code. */
import { pick, type Lang, type Tx } from "@/kit/i18n/core";
import { hash, num } from "./data";

export type Breakdown = "source" | "country" | "plan" | "device";
export type Kind = "trend" | "breakdown" | "funnel" | "retention" | "top";
export type Metric = "signups" | "active" | "upgrades" | "projects";
export type Spec = { kind: Kind; metric: Metric; days: number; by: Breakdown | null; compare: boolean };
export type Parsed = { ok: true; spec: Spec; read: string } | { ok: false; clarify?: { text: string; options: [string, string][] }; error?: string };

/** Segment codes are the English names; SEG_LABEL shows them in the page's language. */
export const SEGMENTS: Record<Breakdown, [string, number][]> = {
  source: [["Organic search", 0.34], ["Referral", 0.22], ["Paid search", 0.18], ["Direct", 0.15], ["Partner", 0.11]],
  country: [["United States", 0.38], ["United Kingdom", 0.14], ["Germany", 0.12], ["France", 0.09], ["Canada", 0.08], ["Netherlands", 0.06], ["Other", 0.13]],
  plan: [["Free", 0.78], ["Pro", 0.17], ["Business", 0.05]],
  device: [["Desktop", 0.72], ["Mobile", 0.28]],
};
const SEG_LABEL: Record<string, Tx> = {
  "Organic search": { en: "Organic search", fr: "Recherche naturelle", ar: "البحث الطبيعي", da: "البحث الطبيعي" },
  Referral: { en: "Referral", fr: "Recommandation", ar: "الإحالة", da: "التوصية" },
  "Paid search": { en: "Paid search", fr: "Recherche payante", ar: "البحث المدفوع", da: "البحث المخلّص" },
  Direct: { en: "Direct", fr: "Direct", ar: "مباشر", da: "ديريكت" },
  Partner: { en: "Partner", fr: "Partenaire", ar: "شريك", da: "شريك" },
  "United States": { en: "United States", fr: "États-Unis", ar: "الولايات المتحدة", da: "ميريكان" },
  "United Kingdom": { en: "United Kingdom", fr: "Royaume-Uni", ar: "المملكة المتحدة", da: "النجليز" },
  Germany: { en: "Germany", fr: "Allemagne", ar: "ألمانيا", da: "ألمانيا" },
  France: { en: "France", fr: "France", ar: "فرنسا", da: "فرانسا" },
  Canada: { en: "Canada", fr: "Canada", ar: "كندا", da: "كندا" },
  Netherlands: { en: "Netherlands", fr: "Pays-Bas", ar: "هولندا", da: "هولندا" },
  Other: { en: "Other", fr: "Autres", ar: "أخرى", da: "آخرين" },
  Free: { en: "Free", fr: "Gratuit", ar: "مجاني", da: "فابور" },
  Desktop: { en: "Desktop", fr: "Ordinateur", ar: "حاسوب", da: "بيسي" },
  Mobile: { en: "Mobile", fr: "Mobile", ar: "جوال", da: "تيليفون" },
};
export const segLabel = (s: string, l: Lang) => (SEG_LABEL[s] ? pick(l, SEG_LABEL[s]) : s);
const SEG_LIFT: Record<string, number> = { Referral: 1.28, "Organic search": 1.04, Partner: 0.97, Direct: 0.9, "Paid search": 0.74, Business: 1.4, Pro: 1.2, Free: 0.93, Desktop: 1.06, Mobile: 0.84, "United States": 1.03, "United Kingdom": 1.01, Germany: 0.98, France: 0.96, Canada: 1.0, Netherlands: 1.05, Other: 0.9 };
export const METRIC_LABEL: Record<Metric, Tx> = {
  signups: { en: "Signups", fr: "Inscriptions", ar: "التسجيلات", da: "التسجيلات" },
  active: { en: "Daily active users", fr: "Utilisateurs actifs par jour", ar: "المستخدمون النشطون يوميًا", da: "المستعملين النشيطين فالنهار" },
  upgrades: { en: "Upgrades to paid", fr: "Passages à l’offre payante", ar: "الترقيات إلى خطة مدفوعة", da: "الترقيات للباقة المخلّصة" },
  projects: { en: "Projects created", fr: "Projets créés", ar: "المشاريع المُنشأة", da: "المشاريع اللي تدارو" },
};
const BY_LABEL: Record<Breakdown, Tx> = { source: { en: "source", fr: "source", ar: "المصدر", da: "المصدر" }, country: { en: "country", fr: "pays", ar: "البلد", da: "البلاد" }, plan: { en: "plan", fr: "offre", ar: "الخطة", da: "الباقة" }, device: { en: "device", fr: "appareil", ar: "الجهاز", da: "الجهاز" } };
const METRIC_EVENT: Record<Metric, string> = { signups: "signed_up", active: "created_task", upgrades: "upgraded_plan", projects: "created_project" };
export const FUNNEL = ["signed_up", "created_project", "invited_teammate", "completed_first_task", "upgraded_plan"];
const FUNNEL_RATE = [1, 0.74, 0.41, 0.33, 0.061];
/** Events per active user per day, and the share of weekly active users who send each one. */
export const EVENTS: [string, number, number][] = [["page_viewed", 14, 1], ["created_task", 4.2, 0.86], ["commented", 2.6, 0.61], ["created_project", 0.12, 0.27], ["exported_report", 0.05, 0.1], ["invited_teammate", 0.06, 0.12], ["connected_calendar", 0.03, 0.08], ["signed_up", 0.025, 0.05], ["upgraded_plan", 0.0015, 0.004]];
const EVENT_LABEL: Record<string, Tx> = {
  signed_up: { en: "Signed up", fr: "Inscription", ar: "التسجيل", da: "التسجيل" },
  created_project: { en: "Created project", fr: "Projet créé", ar: "إنشاء مشروع", da: "دار مشروع" },
  invited_teammate: { en: "Invited teammate", fr: "Coéquipier invité", ar: "دعوة زميل", da: "عرض على زميل" },
  completed_first_task: { en: "Completed first task", fr: "Première tâche terminée", ar: "إتمام أول مهمة", da: "كمّل أول مهمة" },
  upgraded_plan: { en: "Upgraded plan", fr: "Passage à une offre payante", ar: "الترقية إلى خطة مدفوعة", da: "طلع لباقة مخلّصة" },
};
/** A funnel step's name: « Signed up » from signed_up. */
export const human = (e: string, l: Lang = "en") => { if (EVENT_LABEL[e]) return pick(l, EVENT_LABEL[e]); const t = e.replace(/_/g, " "); return t[0].toUpperCase() + t.slice(1); };
/** Upgrades go to a paid plan, so the plan breakdown of upgrades is Pro versus Business. */
const segmentsFor = (by: Breakdown, metric: Metric): [string, number][] => (metric === "upgrades" && by === "plan" ? [["Pro", 0.81], ["Business", 0.19]] : SEGMENTS[by]);

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (s: string, n: number) => { const d = new Date(`${s}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const dow = (s: string) => new Date(`${s}T12:00:00Z`).getUTCDay();
const WEEK = [0.62, 1.1, 1.15, 1.1, 1.05, 0.95, 0.58]; // Sun..Sat
const LOC: Record<Lang, string> = { en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };
export const shortDate = (s: string, l: Lang = "en") => new Date(`${s}T12:00:00Z`).toLocaleDateString(LOC[l], { month: "short", day: "numeric", timeZone: "UTC" });
const pctL = (n: number, l: Lang) => (l === "fr" ? `${String(n).replace(".", ",")} %` : `${n}%`);
const daysL = (d: number, l: Lang) => pick(l, { en: `${d} days`, fr: `${d} jours`, ar: d <= 10 ? `${d} أيام` : `${d} يومًا`, da: d <= 10 ? `${d} أيام` : `${d} يوم` });

const versus = (change: number, days: number, l: Lang) => {
  const d = daysL(days, l), p = pctL(Math.abs(change), l);
  if (change === 0) return pick(l, { en: `level with the previous ${days} days`, fr: `stable par rapport aux ${d} précédents`, ar: `مستقرّ مقارنة بالـ${d} السابقة`, da: `بحال ${d} اللي قبل` });
  return change > 0
    ? pick(l, { en: `up ${p} on the previous ${days} days`, fr: `en hausse de ${p} par rapport aux ${d} précédents`, ar: `بارتفاع ${p} مقارنة بالـ${d} السابقة`, da: `طالع ب ${p} على ${d} اللي قبل` })
    : pick(l, { en: `down ${p} on the previous ${days} days`, fr: `en baisse de ${p} par rapport aux ${d} précédents`, ar: `بانخفاض ${p} مقارنة بالـ${d} السابقة`, da: `نازل ب ${p} على ${d} اللي قبل` });
};

/** One day's value of a metric, optionally for one segment. */
export function daily(metric: Metric, day: string, seg?: string, by?: Breakdown) {
  const t = (new Date(`${day}T12:00:00Z`).getTime() - Date.UTC(2025, 8, 1)) / 864e5;
  const growth = 1 + Math.max(0, t) * 0.0011;
  const noise = 0.86 + hash(`${metric}${day}${seg ?? ""}`) * 0.28;
  const base = { signups: 44, active: 1740, upgrades: 2.7, projects: 71 }[metric];
  const week = metric === "active" ? (dow(day) % 6 === 0 ? 0.48 : 1) : WEEK[dow(day)];
  let v = base * growth * week * noise;
  if (seg && by) {
    const share = segmentsFor(by, metric).find(([n]) => n === seg)?.[1] ?? 0;
    v *= share * (metric === "upgrades" && by !== "plan" ? SEG_LIFT[seg] ?? 1 : 1);
  }
  return metric === "upgrades" ? Math.round(v * 10) / 10 : Math.round(v);
}

/* ---------- parsing ---------- */
const BY_WORDS: [RegExp, Breakdown][] = [[/source|channel|acquisition|campaign|canal|مصدر|قناة|القنوات/, "source"], [/country|region|geo|market|pays|بلد|دولة|البلاد|بلاد/, "country"], [/plan|tier|pricing|offre|forfait|خطة|الخطط|باقة|الباقات/, "plan"], [/device|platform|mobile|desktop|appareil|جهاز|الأجهزة|تيليفون/, "device"]];
/** Words that ask for a breakdown in French, Arabic or Darija (English uses the word right after "by"). */
const BY_CTX = /\bpar\b|\bselon\b|\bquel(?:le)?s?\b|حسب|لكل|بحسب|على حساب|أي |شمن|اشمن|أشمن/;
const has = (q: string, re: RegExp) => re.test(q);

export function parse(input: string, l: Lang = "en"): Parsed {
  const t = (x: Tx) => pick(l, x);
  const q = input.toLowerCase().replace(/[’']/g, "'").trim();
  if (q.length < 3) return { ok: false, error: t({ en: "Type a question, for example “signups by source last 30 days”.", fr: "Tapez une question, par exemple « inscriptions par source sur les 30 derniers jours ».", ar: "اكتب سؤالًا، مثلًا «التسجيلات حسب المصدر خلال آخر 30 يومًا».", da: "كتب سؤال، مثلا «التسجيلات على حساب المصدر ف 30 يوم اللخرين»." }) };
  let days = 30;
  const n = q.match(/(?:last|past|previous)\s+(\d{1,3})\s*(day|week|month)s?/)
    ?? q.match(/(\d{1,3})\s*(?:derniers?|dernières?)?\s*(jour|semaine|mois)/)
    ?? q.match(/(\d{1,3})\s*(يوم|أيام|يومًا|يوما|أسبوع|أسابيع|سيمانة|سيمانات|شهر|أشهر|شهور)/);
  const unit = (u: string) => (/week|semaine|أسبوع|أسابيع|سيمان/.test(u) ? 7 : /month|mois|شهر|أشهر|شهور/.test(u) ? 30 : 1);
  if (n) days = Number(n[1]) * unit(n[2]);
  else if (/(last|past|this) week|weekly|7 days|semaine dernière|cette semaine|الأسبوع الماضي|هذا الأسبوع|هاد السيمانة|السيمانة اللي فاتت/.test(q)) days = 7;
  else if (/(last|past|this) quarter|90 days|three months|trimestre|الربع|ربع/.test(q)) days = 90;
  else if (/(last|past|this) (half|six months)|180 days|semestre|ستة أشهر|ستة شهور/.test(q)) days = 180;
  else if (/(last|past|this) month|mois dernier|ce mois|الشهر الماضي|هذا الشهر|هاد الشهر|الشهر اللي فات/.test(q)) days = 30;
  days = Math.min(180, Math.max(7, days));
  const byMatch = q.match(/\b(?:by|per|across|split by|broken down by|for each|which)\s+(\w+)/);
  let by: Breakdown | null = null;
  if (byMatch) for (const [re, b] of BY_WORDS) if (re.test(byMatch[1])) by = b;
  if (!by && /which (source|channel)|best (source|channel)/.test(q)) by = "source";
  if (!by && BY_CTX.test(q)) for (const [re, b] of BY_WORDS) if (re.test(q)) by = b;
  const compare = /\b(vs\.?|versus|compared?|compare|previous period|prior period|than last)\b|compar|par rapport|précédente|مقارنة|بالمقارنة|الفترة السابقة|اللي قبل/.test(q);

  if (has(q, /conversion|convert|التحويل|تحويل/) && !has(q, /funnel|onboarding|activation|step|paid|upgrade|plan|revenue|paying|entonnoir|payant|offre|مسار|قمع|التفعيل|مدفوع|الدفع|خطة|باقة|ترقية/)) {
    const bt = by ? ` by ${by}` : "";
    return { ok: false, clarify: { text: t({ en: "“Conversion” can mean two things in this workspace. Which one?", fr: "« Conversion » peut vouloir dire deux choses dans cet espace. Laquelle ?", ar: "«التحويل» قد يعني أمرين في مساحة العمل هذه. أيّهما تقصد؟", da: "«التحويل» يقدر يعني جوج حوايج فهاد المساحة. شمن وحدة؟" }), options: [
      [`onboarding funnel last ${days} days${bt}`, t({ en: "Onboarding funnel, signup to first task", fr: "Entonnoir d’accueil, de l’inscription à la première tâche", ar: "مسار الإعداد الأولي، من التسجيل إلى أول مهمة", da: "مسار البداية، من التسجيل حتى لأول مهمة" })],
      [`upgrades to paid last ${days} days${bt}`, t({ en: "Conversion to a paid plan", fr: "Passage à une offre payante", ar: "التحويل إلى خطة مدفوعة", da: "الطلوع لباقة مخلّصة" })],
    ] } };
  }
  const read = (kind: Kind, metric: Metric) => {
    const what = kind === "funnel" ? t({ en: "Onboarding funnel", fr: "Entonnoir d’accueil", ar: "مسار الإعداد الأولي", da: "مسار البداية" }) : kind === "retention" ? t({ en: "Weekly retention", fr: "Rétention hebdomadaire", ar: "الاحتفاظ الأسبوعي", da: "الاحتفاظ ديال السيمانة" }) : kind === "top" ? t({ en: "Most frequent events", fr: "Événements les plus fréquents", ar: "الأحداث الأكثر تكرارًا", da: "الأحداث اللي كيتعاودو كثر" }) : t(METRIC_LABEL[metric]);
    const b = by ? t({ en: ` by ${BY_LABEL[by].en}`, fr: ` par ${BY_LABEL[by].fr}`, ar: ` حسب ${BY_LABEL[by].ar}`, da: ` على حساب ${BY_LABEL[by].da}` }) : "";
    const d = t({ en: `, last ${days} days`, fr: `, ${days} derniers jours`, ar: `، آخر ${daysL(days, "ar")}`, da: `، ${daysL(days, "da")} اللخرين` });
    const c = compare ? t({ en: ", compared with the previous period", fr: ", comparé à la période précédente", ar: "، مقارنة بالفترة السابقة", da: "، مقارنة مع الفترة اللي قبل" }) : "";
    return `${what}${b}${d}${kind === "trend" ? c : ""}`;
  };
  if (has(q, /funnel|drop[ -]?off|onboarding|activation|activate|steps?\b|where .* (stop|quit|leave)|entonnoir|décroch|abandon|étape|accueil|مسار|قمع|التفعيل|تفعيل|خطوات|الخطوات|يتوقف|يتوقفون|كيحبسو|كيوقفو|الإعداد الأولي|البداية/)) return { ok: true, spec: { kind: "funnel", metric: "signups", days, by, compare: false }, read: read("funnel", "signups") };
  if (has(q, /retention|retain|cohort|come back|coming back|churn|stick|rétention|reviennent|fidél|احتفاظ|الاحتفاظ|يعودون|يحتفظ|كيرجعو|كيبقاو|مجموعات/)) return { ok: true, spec: { kind: "retention", metric: "active", days: Math.max(days, 56), by, compare: false }, read: read("retention", "active") };
  if (has(q, /(top|most|common|frequent|popular).*(event|action|feature)|which (events|features|actions)|(événements|actions) les plus|plus fréquents|الأكثر تكرار|الأحداث الأكثر|أكثر الأحداث|اللي كيتعاودو كثر|كثر حدث/)) return { ok: true, spec: { kind: "top", metric: "active", days, by: null, compare: false }, read: read("top", "active") };
  let metric: Metric | null = null;
  if (has(q, /upgrade|paid|paying|revenue|subscription|conversion|convert|payant|abonnement|ترقية|الترقيات|مدفوع|الدفع|اشتراك|كيخلصو|خلّصو|مخلّص/)) metric = "upgrades";
  else if (has(q, /active|dau|wau|mau|usage|engag|using|actifs?\b|utilisation|نشط|النشطين|النشيطين|نشيط|الاستعمال/)) metric = "active";
  else if (has(q, /project|projet|مشروع|مشاريع|المشاريع/)) metric = "projects";
  else if (has(q, /sign ?-?ups?|signed up|new users|registration|growth|joined|acquisition|inscri|nouveaux utilisateurs|تسجيل|التسجيلات|مستخدمين جدد|المستخدمون الجدد|تسجلو|المسجلين/)) metric = "signups";
  if (!metric) return { ok: false, error: t({ en: "I can’t map that to the events in this workspace. It tracks signups, active usage, projects, onboarding steps and upgrades.", fr: "Je ne parviens pas à relier cela aux événements de cet espace. Il suit les inscriptions, l’usage actif, les projets, les étapes d’accueil et les passages à l’offre payante.", ar: "لا أستطيع ربط ذلك بالأحداث في مساحة العمل هذه. فهي تتتبّع التسجيلات والاستعمال النشط والمشاريع وخطوات الإعداد الأولي والترقيات.", da: "ما قدرتش نربط هادشي بالأحداث ديال هاد المساحة. هي كتتبّع التسجيلات، الاستعمال النشيط، المشاريع، الخطوات ديال البداية والترقيات." }) };
  const kind: Kind = by && !has(q, /over time|trend|daily|per day|each day|week over week|évolution|tendance|par jour|chaque jour|يوميًا|كل يوم|الاتجاه|التطور|كل نهار/) ? "breakdown" : "trend";
  return { ok: true, spec: { kind, metric, days, by, compare: kind === "trend" && compare }, read: read(kind, metric) };
}

/* ---------- results ---------- */
export type Series = { name: string; points: [string, number][]; dashed?: boolean };
export type Result =
  | { kind: "trend"; series: Series[]; total: number; prevTotal: number; best: [string, number]; weekly: boolean }
  | { kind: "breakdown"; rows: [string, number, number][]; total: number }
  | { kind: "funnel"; steps: [string, number][]; bySeg?: [string, number][] }
  | { kind: "retention"; cohorts: { week: string; size: number; cells: number[] }[]; bySeg?: [string, number][] }
  | { kind: "top"; rows: [string, number, number][] };

export function run(spec: Spec, today: string, l: Lang = "en"): { result: Result; summary: string; sql: string; table: { cols: string[]; rows: (string | number)[][] } } {
  const t = (x: Tx) => pick(l, x);
  const N = (v: number) => num(v, l);
  const P = (v: number) => pctL(v, l);
  const S = (s: string) => segLabel(s, l);
  const end = addDays(today, -1);
  const range = (len: number, offset = 0) => Array.from({ length: len }, (_, i) => addDays(end, -(len - 1 - i) - offset));
  const days = range(spec.days);
  const sum = (a: number[]) => a.reduce((acc, v) => acc + v, 0);
  const label = l === "en" || l === "fr" ? t(METRIC_LABEL[spec.metric]).toLowerCase() : t(METRIC_LABEL[spec.metric]);
  const fmtV = (v: number) => N(Math.round(v));
  const D = daysL(spec.days, l);
  if (spec.kind === "trend") {
    const daysCur = days.map((d) => [d, daily(spec.metric, d)] as [string, number]);
    const daysPrev = range(spec.days, spec.days).map((d, i) => [days[i], daily(spec.metric, d)] as [string, number]);
    // longer ranges read better week by week: totals, or the average day for active users
    const weekly = spec.days > 45;
    const bucket = (pts: [string, number][]) => {
      if (!weekly) return pts;
      const out: [string, number][] = [];
      for (let i = pts.length % 7; i < pts.length; i += 7) {
        const chunk = pts.slice(i, i + 7);
        const v = chunk.reduce((acc, p) => acc + p[1], 0);
        out.push([chunk[0][0], spec.metric === "active" ? Math.round(v / chunk.length) : Math.round(v)]);
      }
      return out;
    };
    const cur = bucket(daysCur), prev = bucket(daysPrev);
    const total = sum(daysCur.map((p) => p[1])), prevTotal = sum(daysPrev.map((p) => p[1]));
    const best = [...daysCur].sort((a, b) => b[1] - a[1])[0];
    const change = prevTotal ? Math.round(((total - prevTotal) / prevTotal) * 100) : 0;
    const avg = total / spec.days;
    const wk = weekly ? t({ en: ", by week", fr: ", par semaine", ar: "، حسب الأسبوع", da: "، بالسيمانة" }) : "";
    const series: Series[] = [{ name: t({ en: `Last ${spec.days} days${wk}`, fr: `${spec.days} derniers jours${wk}`, ar: `آخر ${D}${wk}`, da: `${D} اللخرين${wk}` }), points: cur }];
    if (spec.compare) series.push({ name: t({ en: `Previous ${spec.days} days`, fr: `${spec.days} jours précédents`, ar: `الـ${D} السابقة`, da: `${D} اللي قبل` }), points: prev, dashed: true });
    const vs = versus(change, spec.days, l);
    const summary = spec.metric === "active"
      ? t({ en: `About ${N(Math.round(avg))} daily active users on average, ${vs}. Weekends run at roughly half of weekdays.`, fr: `Environ ${N(Math.round(avg))} utilisateurs actifs par jour en moyenne, ${vs}. Le week-end tourne à peu près à la moitié de la semaine.`, ar: `نحو ${N(Math.round(avg))} مستخدم نشط يوميًا في المتوسط، ${vs}. وفي عطلة نهاية الأسبوع ينخفض العدد إلى نحو نصف أيام العمل.`, da: `تقريبا ${N(Math.round(avg))} مستعمل نشيط فالنهار فالمتوسط، ${vs}. فالويكاند كيكونو تقريبا النص ديال أيام الخدمة.` })
      : t({ en: `${fmtV(total)} ${label} in the last ${spec.days} days, ${vs}. Busiest day: ${shortDate(best[0], l)} (${fmtV(best[1])}).`, fr: `${fmtV(total)} ${label} sur les ${spec.days} derniers jours, ${vs}. Jour le plus chargé : ${shortDate(best[0], l)} (${fmtV(best[1])}).`, ar: `${label}: ${fmtV(total)} خلال آخر ${D}، ${vs}. أكثر الأيام نشاطًا: ${shortDate(best[0], l)} (${fmtV(best[1])}).`, da: `${label}: ${fmtV(total)} ف ${D} اللخرين، ${vs}. النهار اللي فيه كثر: ${shortDate(best[0], l)} (${fmtV(best[1])}).` });
    return { result: { kind: "trend", series, total, prevTotal, best, weekly }, summary, sql: sqlTrend(spec), table: { cols: [weekly ? "week" : "day", spec.metric, ...(spec.compare ? [`previous_${spec.metric}`] : [])], rows: cur.map((p, i) => [p[0], p[1], ...(spec.compare ? [prev[i][1]] : [])]) } };
  }
  if (spec.kind === "breakdown" && spec.by) {
    const rows = segmentsFor(spec.by, spec.metric).map(([seg]) => [seg, sum(days.map((d) => daily(spec.metric, d, seg, spec.by!)))] as [string, number]).sort((a, b) => b[1] - a[1]);
    const total = sum(rows.map((r) => r[1]));
    const withShare = rows.map(([s, v]) => [s, Math.round(v), Math.round((v / total) * 1000) / 10] as [string, number, number]);
    const [top, second] = withShare;
    const summary = t({ en: `${S(top[0])} leads with ${N(top[1])} ${label} (${P(top[2])} of ${N(Math.round(total))}), ahead of ${S(second[0])} at ${P(second[2])}.`, fr: `${S(top[0])} arrive en tête avec ${N(top[1])} ${label} (${P(top[2])} sur ${N(Math.round(total))}), devant ${S(second[0])} à ${P(second[2])}.`, ar: `يتصدّر ${S(top[0])} بـ${N(top[1])} (${P(top[2])} من ${N(Math.round(total))})، متقدمًا على ${S(second[0])} بنسبة ${P(second[2])}.`, da: `${S(top[0])} هو اللول ب ${N(top[1])} (${P(top[2])} من ${N(Math.round(total))})، قدّام ${S(second[0])} ب ${P(second[2])}.` });
    return { result: { kind: "breakdown", rows: withShare, total }, summary, sql: sqlBreakdown(spec), table: { cols: [spec.by, spec.metric, "share_pct"], rows: withShare } };
  }
  if (spec.kind === "funnel") {
    const start = sum(days.map((d) => daily("signups", d)));
    const wiggle = (i: number) => (i === 0 ? 1 : 0.96 + hash(`f${spec.days}${i}`) * 0.08);
    const steps = FUNNEL.map((e, i) => [e, Math.round(start * FUNNEL_RATE[i] * wiggle(i))] as [string, number]);
    let worst = 1, drop = 0;
    for (let i = 1; i < steps.length - 1; i++) { const d = 1 - steps[i][1] / steps[i - 1][1]; if (d > drop) { drop = d; worst = i; } }
    const bySeg = spec.by ? SEGMENTS[spec.by].map(([s]) => [s, Math.round(FUNNEL_RATE[3] * (SEG_LIFT[s] ?? 1) * 1000) / 10] as [string, number]).sort((a, b) => b[1] - a[1]) : undefined;
    const overall = Math.round((steps[3][1] / steps[0][1]) * 1000) / 10;
    const a = human(steps[worst - 1][0], l), b = human(steps[worst][0], l), dp = P(Math.round(drop * 100));
    const seg = bySeg ? t({ en: ` ${S(bySeg[0][0])} converts best (${P(bySeg[0][1])}).`, fr: ` ${S(bySeg[0][0])} convertit le mieux (${P(bySeg[0][1])}).`, ar: ` ${S(bySeg[0][0])} هو الأفضل تحويلًا (${P(bySeg[0][1])}).`, da: ` ${S(bySeg[0][0])} هو اللي كيحوّل حسن (${P(bySeg[0][1])}).` }) : "";
    const summary = t({ en: `${P(overall)} of the ${N(start)} people who signed up completed a first task. The biggest drop is between “${a}” and “${b}”: ${dp} stop there.${seg}`, fr: `${P(overall)} des ${N(start)} personnes inscrites ont terminé une première tâche. La plus forte chute se situe entre « ${a} » et « ${b} » : ${dp} s’arrêtent là.${seg}`, ar: `${P(overall)} من أصل ${N(start)} شخص سجّلوا أتمّوا أول مهمة. أكبر انخفاض بين «${a}» و«${b}»: ${dp} يتوقفون هناك.${seg}`, da: `${P(overall)} من ${N(start)} واحد تسجلو كمّلو أول مهمة. أكبر طيحة بين «${a}» و«${b}»: ${dp} كيحبسو تما.${seg}` });
    return { result: { kind: "funnel", steps, bySeg }, summary, sql: sqlFunnel(spec), table: { cols: ["step", "users", "pct_of_first"], rows: steps.map(([s, v]) => [s, v, Math.round((v / steps[0][1]) * 1000) / 10]) } };
  }
  if (spec.kind === "retention") {
    const weeks = 8;
    const curve = [100, 52, 45, 41, 38, 36, 35, 34];
    const cohorts = Array.from({ length: weeks }, (_, i) => {
      const week = addDays(end, -7 * (weeks - i));
      const size = Math.round(sum(Array.from({ length: 7 }, (_, k) => daily("signups", addDays(week, k)))));
      const cells = curve.slice(0, weeks - i).map((c, k) => (k === 0 ? 100 : Math.max(5, Math.round(c * (0.95 + hash(`${week}${k}`) * 0.1) + i * 0.4))));
      return { week, size, cells };
    });
    const bySeg = spec.by ? SEGMENTS[spec.by].map(([s]) => [s, Math.round(38 * (SEG_LIFT[s] ?? 1))] as [string, number]).sort((a, b) => b[1] - a[1]) : undefined;
    const w4 = cohorts.filter((c) => c.cells[4] !== undefined).map((c) => c.cells[4]);
    const avg4 = Math.round(sum(w4) / w4.length);
    const summary = bySeg
      ? t({ en: `${S(bySeg[0][0])} retains best: ${P(bySeg[0][1])} still active in week 4, against ${P(bySeg[bySeg.length - 1][1])} for ${S(bySeg[bySeg.length - 1][0])}.`, fr: `${S(bySeg[0][0])} retient le mieux : ${P(bySeg[0][1])} encore actifs en semaine 4, contre ${P(bySeg[bySeg.length - 1][1])} pour ${S(bySeg[bySeg.length - 1][0])}.`, ar: `${S(bySeg[0][0])} هو الأفضل احتفاظًا: ${P(bySeg[0][1])} ما زالوا نشطين في الأسبوع 4، مقابل ${P(bySeg[bySeg.length - 1][1])} لـ${S(bySeg[bySeg.length - 1][0])}.`, da: `${S(bySeg[0][0])} هو اللي كيحتافظ حسن: ${P(bySeg[0][1])} باقين نشيطين فالسيمانة 4، مقابل ${P(bySeg[bySeg.length - 1][1])} ل ${S(bySeg[bySeg.length - 1][0])}.` })
      : t({ en: `On average ${avg4}% of a weekly cohort is still active in week 4. Most of the drop happens in the first week, then the curve flattens around ${curve[7]}%.`, fr: `En moyenne, ${P(avg4)} d’une cohorte hebdomadaire est encore active en semaine 4. L’essentiel de la baisse a lieu la première semaine, puis la courbe se stabilise autour de ${P(curve[7])}.`, ar: `في المتوسط، ${P(avg4)} من المجموعة الأسبوعية ما زالوا نشطين في الأسبوع 4. يحدث معظم الانخفاض في الأسبوع الأول، ثم يستقر المنحنى حول ${P(curve[7])}.`, da: `فالمتوسط، ${P(avg4)} من المجموعة ديال السيمانة باقين نشيطين فالسيمانة 4. أغلب الطيحة كتكون فالسيمانة اللولة، ومن بعد المنحنى كيتهدن حدا ${P(curve[7])}.` });
    return { result: { kind: "retention", cohorts, bySeg }, summary, sql: sqlRetention(spec), table: { cols: ["cohort_week", "users", ...Array.from({ length: weeks }, (_, k) => `w${k}`)], rows: cohorts.map((c) => [c.week, c.size, ...c.cells.map((v) => `${v}%`)]) } };
  }
  const userDays = sum(days.map((d) => daily("active", d)));
  const reachBase = Math.round((userDays / spec.days) * Math.min(4.2, 1 + spec.days / 9));
  const rows = EVENTS.map(([e, per, reach]) => [e, Math.round(userDays * per * (0.95 + hash(e + spec.days) * 0.1)), Math.round(reachBase * reach)] as [string, number, number]).sort((a, b) => b[1] - a[1]).slice(0, 7);
  const summary = t({ en: `${rows[0][0]} is the most frequent event, with ${N(rows[0][1])} occurrences in the last ${spec.days} days, followed by ${rows[1][0]}.`, fr: `${rows[0][0]} est l’événement le plus fréquent, avec ${N(rows[0][1])} occurrences sur les ${spec.days} derniers jours, suivi de ${rows[1][0]}.`, ar: `‏${rows[0][0]} هو الحدث الأكثر تكرارًا، بـ${N(rows[0][1])} مرة خلال آخر ${D}، يليه ${rows[1][0]}.`, da: `‏${rows[0][0]} هو الحدث اللي كيتعاود كثر، ب ${N(rows[0][1])} مرة ف ${D} اللخرين، ومن موراه ${rows[1][0]}.` });
  return { result: { kind: "top", rows }, summary, sql: sqlTop(spec), table: { cols: ["event", "occurrences", "users"], rows } };
}

/* ---------- SQL ---------- */
const since = (d: number) => `timestamp >= current_date - interval '${d} days'`;
const col = (b: Breakdown) => `properties->>'${b}'`;
function sqlTrend(s: Spec) {
  const agg = s.metric === "active" ? "count(DISTINCT user_id)" : "count(*)";
  const name = METRIC_LABEL[s.metric].en;
  if (s.days > 45) {
    const inner = `SELECT date_trunc('day', timestamp) AS day,\n         ${agg} AS ${s.metric}\n  FROM events\n  WHERE event = '${METRIC_EVENT[s.metric]}'\n    AND timestamp >= current_date - interval '${s.compare ? s.days * 2 : s.days} days'\n  GROUP BY 1`;
    return `-- ${name} by week, last ${s.days} days${s.compare ? ` vs the ${s.days} before` : ""}\nWITH daily AS (\n  ${inner}\n)\nSELECT date_trunc('week', day) AS week,\n       ${s.metric === "active" ? `round(avg(${s.metric}))` : `sum(${s.metric})`} AS ${s.metric}\nFROM daily\nGROUP BY 1\nORDER BY 1;`;
  }
  const base = `SELECT date_trunc('day', timestamp) AS day,\n       ${agg} AS ${s.metric}\nFROM events\nWHERE event = '${METRIC_EVENT[s.metric]}'\n  AND ${since(s.days)}\nGROUP BY 1\nORDER BY 1;`;
  if (!s.compare) return `-- ${name} per day, last ${s.days} days\n${base}`;
  return `-- ${name} per day, last ${s.days} days vs the ${s.days} before\nSELECT date_trunc('day', timestamp) AS day,\n       CASE WHEN ${since(s.days)} THEN 'current' ELSE 'previous' END AS period,\n       ${agg} AS ${s.metric}\nFROM events\nWHERE event = '${METRIC_EVENT[s.metric]}'\n  AND timestamp >= current_date - interval '${s.days * 2} days'\nGROUP BY 1, 2\nORDER BY 1;`;
}
function sqlBreakdown(s: Spec) {
  return `-- ${METRIC_LABEL[s.metric].en} by ${s.by}, last ${s.days} days\nSELECT ${col(s.by!)} AS ${s.by},\n       count(*) AS ${s.metric},\n       round(100.0 * count(*) / sum(count(*)) OVER (), 1) AS share_pct\nFROM events\nWHERE event = '${METRIC_EVENT[s.metric]}'\n  AND ${since(s.days)}\nGROUP BY 1\nORDER BY 2 DESC;`;
}
function sqlFunnel(s: Spec) {
  const firsts = FUNNEL.map((e, i) => `         min(timestamp) FILTER (WHERE event = '${e}') AS t${i}`).join(",\n");
  const counts = FUNNEL.slice(1).map((e, i) => `       count(*) FILTER (WHERE t${i + 1} BETWEEN t0 AND t0 + interval '7 days') AS ${e}`).join(",\n");
  return `-- Onboarding funnel, 7-day window, users who signed up in the last ${s.days} days\nWITH firsts AS (\n  SELECT user_id,${s.by ? `\n         ${col(s.by)} AS ${s.by},` : ""}\n${firsts}\n  FROM events\n  WHERE ${since(s.days + 7)}\n  GROUP BY user_id${s.by ? `, ${col(s.by)}` : ""}\n)\nSELECT${s.by ? ` ${s.by},` : ""}\n       count(t0) AS signed_up,\n${counts}\nFROM firsts\nWHERE t0 >= current_date - interval '${s.days} days'${s.by ? `\nGROUP BY ${s.by}` : ""};`;
}
function sqlRetention(s: Spec) {
  return `-- Weekly retention: share of each signup cohort active in later weeks\nWITH cohorts AS (\n  SELECT user_id,${s.by ? ` ${col(s.by)} AS ${s.by},` : ""}\n         date_trunc('week', min(timestamp)) AS cohort_week\n  FROM events\n  WHERE event = 'signed_up'\n  GROUP BY user_id${s.by ? `, ${col(s.by)}` : ""}\n),\nactivity AS (\n  SELECT DISTINCT user_id, date_trunc('week', timestamp) AS week\n  FROM events\n  WHERE event IN ('created_task', 'commented')\n)\nSELECT c.cohort_week,${s.by ? ` c.${s.by},` : ""}\n       (extract(epoch FROM a.week - c.cohort_week) / 604800)::int AS week_number,\n       count(DISTINCT a.user_id) AS active_users\nFROM cohorts c\nJOIN activity a USING (user_id)\nWHERE c.cohort_week >= current_date - interval '8 weeks'\nGROUP BY 1, 2${s.by ? ", 3" : ""}\nORDER BY 1, 2;`;
}
function sqlTop(s: Spec) {
  return `-- Most frequent events, last ${s.days} days\nSELECT event,\n       count(*) AS occurrences,\n       count(DISTINCT user_id) AS users\nFROM events\nWHERE ${since(s.days)}\nGROUP BY event\nORDER BY occurrences DESC\nLIMIT 7;`;
}

/** Suggested questions, written in the page's language; the engine reads all four. */
export const SUGGESTIONS: Tx[] = [
  { en: "Signups last 30 days compared with the previous period", fr: "Inscriptions des 30 derniers jours comparées à la période précédente", ar: "التسجيلات خلال آخر 30 يومًا مقارنة بالفترة السابقة", da: "التسجيلات ف 30 يوم اللخرين مقارنة مع الفترة اللي قبل" },
  { en: "Which source retains best?", fr: "Quelle source a la meilleure rétention ?", ar: "أي مصدر يحقق أفضل احتفاظ؟", da: "شمن مصدر عندو أحسن احتفاظ؟" },
  { en: "Where do new users drop off in onboarding?", fr: "Où les nouveaux utilisateurs décrochent-ils pendant l’accueil ?", ar: "أين يتوقف المستخدمون الجدد في الإعداد الأولي؟", da: "فين كيحبسو المستعملين الجداد فالبداية؟" },
  { en: "Upgrades to paid by plan last quarter", fr: "Passages à l’offre payante par offre, ce trimestre", ar: "الترقيات إلى خطة مدفوعة حسب الخطة، آخر ربع", da: "الترقيات للمخلّص على حساب الباقة، الربع اللي فات" },
  { en: "Daily active users last 90 days", fr: "Utilisateurs actifs par jour sur les 90 derniers jours", ar: "المستخدمون النشطون يوميًا خلال آخر 90 يومًا", da: "المستعملين النشيطين فالنهار ف 90 يوم اللخرين" },
  { en: "Most common events last week", fr: "Événements les plus fréquents la semaine dernière", ar: "الأحداث الأكثر تكرارًا في الأسبوع الماضي", da: "الأحداث اللي كيتعاودو كثر ف السيمانة اللي فاتت" },
];

/** Live events for the stream view. */
const PEOPLE = ["u_4821", "u_1093", "u_7730", "u_2254", "u_9012", "u_3378", "u_6640", "u_5187", "u_8409", "u_1736"];
export function liveEvent(n: number) {
  const r = hash(`live${n}`);
  let acc = 0, event = "created_task";
  const totalW = EVENTS.reduce((s, [, w]) => s + w, 0);
  for (const [e, w] of EVENTS) { acc += w / totalW; if (r <= acc) { event = e; break; } }
  const seg = (b: Breakdown) => SEGMENTS[b][Math.floor(hash(`${b}${n}`) * SEGMENTS[b].length)][0];
  return { id: n, event, user: PEOPLE[Math.floor(hash(`p${n}`) * PEOPLE.length)], plan: seg("plan"), country: seg("country"), device: seg("device") };
}
