"use client";
// The working miniatures on the home and product pages: the ask frame, the cohort heatmap,
// the question-to-SQL lens and the plan picker. Everything here is real UI, not a picture of one.
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr, pick, type Lang, type Tx } from "@/kit/i18n/core";
import { BASE, COMPARE, PER_MONTH, PLANS, compact, num, quote, usd } from "./data";
import { highlight } from "./parts";

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const pctOf = (n: number, l: Lang) => (l === "fr" ? `${n} %` : l === "en" ? `${n}%` : ltr(`${n}%`));

/* ------------------------------------------------------------------ ask frame */

type Ask = { id: string; q: Tx; short: Tx; kind: "bars" | "funnel" | "curve"; finding: Tx; uses: string; ran: Tx; sql: string };
const ASKS: Ask[] = [
  {
    id: "source", kind: "bars", uses: "week_4_retention",
    q: { en: "Which signup source retains best after 4 weeks?", fr: "Quelle source d’inscription retient le mieux après 4 semaines ?", ar: "أي مصدر تسجيل يحقق أفضل احتفاظ بعد 4 أسابيع؟", da: "شمن مصدر ديال التسجيل كيحتافظ حسن من بعد 4 سيمانات؟" },
    short: { en: "Retention by source", fr: "Rétention par source", ar: "الاحتفاظ حسب المصدر", da: "الاحتفاظ على حساب المصدر" },
    finding: { en: "Referral signups keep 49% at week 4, nearly twice paid search.", fr: "Les inscrits par recommandation gardent 49 % en semaine 4, presque deux fois la recherche payante.", ar: `يحتفظ مسجّلو الإحالة بنسبة ${ltr("49%")} في الأسبوع 4، أي نحو ضعف البحث المدفوع.`, da: `المسجلين بالتوصية كيبقاو ب ${ltr("49%")} فالسيمانة 4، تقريبا جوج مرات البحث المخلّص.` },
    ran: { en: "12 cohorts · 14,206 users · 0.8 s", fr: "12 cohortes · 14 206 utilisateurs · 0,8 s", ar: "12 مجموعة · 14,206 مستخدم · 0.8 ث", da: "12 مجموعة · 14,206 مستعمل · 0.8 ث" },
    sql: `-- Week-4 retention by signup source, last 12 weekly cohorts
WITH cohorts AS (
  SELECT user_id,
         properties->>'source' AS source,
         date_trunc('week', min(timestamp)) AS cohort_week
  FROM events
  WHERE event = 'signed_up'
  GROUP BY 1, 2
)
SELECT c.source,
       round(100.0 * count(DISTINCT a.user_id)
             / count(DISTINCT c.user_id)) AS retained_w4
FROM cohorts c
LEFT JOIN weekly_active a
  ON a.user_id = c.user_id
 AND a.week = c.cohort_week + interval '4 weeks'
GROUP BY 1
ORDER BY 2 DESC;`,
  },
  {
    id: "onboarding", kind: "funnel", uses: "activation",
    q: { en: "Where do new users drop off in onboarding?", fr: "Où les nouveaux utilisateurs décrochent-ils pendant l’accueil ?", ar: "أين يتوقف المستخدمون الجدد في الإعداد الأولي؟", da: "فين كيحبسو المستعملين الجداد فالبداية؟" },
    short: { en: "Onboarding funnel", fr: "Entonnoir d’accueil", ar: "مسار الإعداد الأولي", da: "مسار البداية" },
    finding: { en: "The biggest drop is at Invited teammate: 45% of people who created a project stop there.", fr: "La plus forte chute est à « Coéquipier invité » : 45 % des personnes qui ont créé un projet s’arrêtent là.", ar: `أكبر انخفاض عند «دعوة زميل»: ${ltr("45%")} ممن أنشؤوا مشروعًا يتوقفون هناك.`, da: `أكبر طيحة ف «عرض على زميل»: ${ltr("45%")} من اللي دارو مشروع كيحبسو تما.` },
    ran: { en: "7-day window · 4,812 users · 1.1 s", fr: "Fenêtre de 7 jours · 4 812 utilisateurs · 1,1 s", ar: "نافذة 7 أيام · 4,812 مستخدم · 1.1 ث", da: "فترة 7 أيام · 4,812 مستعمل · 1.1 ث" },
    sql: `-- Onboarding funnel, 7-day window, last 30 days
WITH firsts AS (
  SELECT user_id,
    min(timestamp) FILTER (WHERE event = 'signed_up') AS t0,
    min(timestamp) FILTER (WHERE event = 'created_project') AS t1,
    min(timestamp) FILTER (WHERE event = 'invited_teammate') AS t2,
    min(timestamp) FILTER (WHERE event = 'completed_task') AS t3
  FROM events
  WHERE timestamp >= current_date - interval '37 days'
  GROUP BY user_id
)
SELECT count(t0) AS signed_up,
       count(*) FILTER (WHERE t1 < t0 + interval '7 days') AS project,
       count(*) FILTER (WHERE t2 < t0 + interval '7 days') AS teammate,
       count(*) FILTER (WHERE t3 < t0 + interval '7 days') AS first_task
FROM firsts
WHERE t0 >= current_date - interval '30 days';`,
  },
  {
    id: "teams", kind: "curve", uses: "weekly_active_users",
    q: { en: "Do teams stick around longer than solo users?", fr: "Les équipes restent-elles plus longtemps que les utilisateurs seuls ?", ar: "هل تبقى الفرق مدة أطول من المستخدمين الأفراد؟", da: "واش الفرق كيبقاو كثر من اللي خدامين بوحدهم؟" },
    short: { en: "Retention curve", fr: "Courbe de rétention", ar: "منحنى الاحتفاظ", da: "منحنى الاحتفاظ" },
    finding: { en: "Teams keep 46% at week 8; solo users keep 19%. The gap opens in week 1.", fr: "Les équipes gardent 46 % en semaine 8 ; les utilisateurs seuls 19 %. L’écart se creuse dès la semaine 1.", ar: `تحتفظ الفرق بـ${ltr("46%")} في الأسبوع 8، والأفراد بـ${ltr("19%")}. ويبدأ الفرق في الأسبوع 1.`, da: `الفرق كيبقاو ب ${ltr("46%")} فالسيمانة 8؛ واللي بوحدهم ب ${ltr("19%")}. والفرق كيبان من السيمانة 1.` },
    ran: { en: "8 weeks · 9,930 users · 0.9 s", fr: "8 semaines · 9 930 utilisateurs · 0,9 s", ar: "8 أسابيع · 9,930 مستخدم · 0.9 ث", da: "8 سيمانات · 9,930 مستعمل · 0.9 ث" },
    sql: `-- Weekly retention, team workspaces against solo users
SELECT u.is_team,
       r.week_number,
       round(100.0 * count(DISTINCT r.user_id)
             / max(c.size)) AS retained
FROM retention_weeks r
JOIN users u USING (user_id)
JOIN cohort_sizes c USING (cohort_week, is_team)
WHERE r.week_number BETWEEN 0 AND 8
GROUP BY 1, 2
ORDER BY 1, 2;`,
  },
];

const BARS: [Tx, number][] = [
  [{ en: "Referral", fr: "Recommandation", ar: "الإحالة", da: "التوصية" }, 49],
  [{ en: "Organic search", fr: "Recherche naturelle", ar: "البحث الطبيعي", da: "البحث الطبيعي" }, 40],
  [{ en: "Partner", fr: "Partenaire", ar: "شريك", da: "شريك" }, 37],
  [{ en: "Direct", fr: "Direct", ar: "مباشر", da: "ديريكت" }, 34],
  [{ en: "Paid search", fr: "Recherche payante", ar: "البحث المدفوع", da: "البحث المخلّص" }, 28],
];
const FUNNEL: [Tx, number, number][] = [
  [{ en: "Signed up", fr: "Inscription", ar: "التسجيل", da: "التسجيل" }, 100, 4812],
  [{ en: "Created project", fr: "Projet créé", ar: "إنشاء مشروع", da: "دار مشروع" }, 74, 3561],
  [{ en: "Invited teammate", fr: "Coéquipier invité", ar: "دعوة زميل", da: "عرض على زميل" }, 41, 1973],
  [{ en: "First task", fr: "Première tâche", ar: "أول مهمة", da: "أول مهمة" }, 33, 1588],
];
const TEAMS = [100, 71, 62, 57, 53, 50, 48, 47, 46];
const SOLO = [100, 52, 39, 31, 27, 24, 22, 20, 19];
const W1: Tx = { en: "W", fr: "S", ar: "أ", da: "س" };

/** A retention curve: time runs left to right in every language, like the axes of any chart. */
function Curve() {
  const { t } = useI18n();
  const w = 640, h = 230, L = 34, R = 74, T = 14, B = 26;
  const x = (i: number) => L + (i * (w - L - R)) / 8;
  const y = (v: number) => T + (1 - v / 100) * (h - T - B);
  const d = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="ob-svg" direction="ltr" role="img" aria-label={t({ en: "Retention by week: teams fall from 100% to 46% by week 8, solo users from 100% to 19%.", fr: "Rétention par semaine : les équipes passent de 100 % à 46 % en semaine 8, les utilisateurs seuls de 100 % à 19 %.", ar: "الاحتفاظ حسب الأسبوع: تنخفض الفرق من 100% إلى 46% بحلول الأسبوع 8، والأفراد من 100% إلى 19%.", da: "الاحتفاظ بالسيمانة: الفرق كينزلو من 100% ل 46% فالسيمانة 8، واللي بوحدهم من 100% ل 19%." })}>
      {[0, 25, 50, 75, 100].map((g) => (
        <g key={g}>
          <line x1={L} x2={w - R} y1={y(g)} y2={y(g)} className="ob-grid" />
          <text x={L - 8} y={y(g) + 4} textAnchor="end" className="ob-tick">{g}%</text>
        </g>
      ))}
      {TEAMS.map((_, i) => <text key={i} x={x(i)} y={h - 6} textAnchor="middle" className="ob-tick">{t(W1)}{i}</text>)}
      <path d={`${d(TEAMS)} L${x(8)},${y(0)} L${x(0)},${y(0)}Z`} className="ob-area" />
      <path d={d(SOLO)} className="pg-line-prev" />
      <path d={d(TEAMS)} className="ob-line" />
      {TEAMS.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === 8 ? 5 : 2.5} className={i === 8 ? "ob-dot" : "ob-dot-s"} />)}
      <text x={x(8) + 12} y={y(TEAMS[8]) + 4} className="ob-endl">{t({ en: "Teams", fr: "Équipes", ar: "الفرق", da: "الفرق" })} 46%</text>
      <text x={x(8) + 12} y={y(SOLO[8]) + 4} className="ob-endl ob-endl-dim">{t({ en: "Solo", fr: "Seuls", ar: "الأفراد", da: "بوحدهم" })} 19%</text>
    </svg>
  );
}

function Funnel() {
  const { t, lang } = useI18n();
  const worst = FUNNEL.reduce((b, s, i) => (i && s[1] / FUNNEL[i - 1][1] < b.r ? { i, r: s[1] / FUNNEL[i - 1][1] } : b), { i: 0, r: 1 }).i;
  return (
    <ol className="ob-fun" aria-label={t({ en: "Onboarding funnel", fr: "Entonnoir d’accueil", ar: "مسار الإعداد الأولي", da: "مسار البداية" })}>
      {FUNNEL.map(([label, pct, users], i) => (
        <li key={label.en} data-worst={i === worst || undefined} style={{ ["--h" as string]: `${pct}%` }}>
          <span className="ob-fun-top"><b>{pctOf(pct, lang)}</b>{i > 0 && <em dir="ltr">−{Math.round((1 - pct / FUNNEL[i - 1][1]) * 100)}%</em>}</span>
          <span className="ob-fun-col" aria-hidden="true"><i /></span>
          <span className="ob-fun-l">{t(label)}<small>{num(users, lang)}</small></span>
        </li>
      ))}
    </ol>
  );
}

function Ranked() {
  const { t, lang } = useI18n();
  return (
    <ul className="ob-bars ob-rank">
      {BARS.map(([label, v], i) => (
        <li key={label.en}>
          <span>{t(label)}</span>
          <span className="ob-track"><i style={{ width: `${(v / 49) * 100}%`, opacity: i ? 0.55 : 1 }} /></span>
          <b className="ob-mono">{pctOf(v, lang)}</b>
        </li>
      ))}
    </ul>
  );
}

/** The product, answering three questions with three kinds of chart. Tabs follow the ARIA tabs pattern. */
export function AskFrame() {
  const { t, rtl } = useI18n();
  const [qi, setQi] = useState(0);
  const [view, setView] = useState<"chart" | "sql">("chart");
  const [typed, setTyped] = useState(t(ASKS[0].q));
  const first = useRef(true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const a = ASKS[qi];
  const q = t(a.q);

  useEffect(() => {
    if (first.current) { first.current = false; return; } // the first question is already on the page
    if (reduced()) { setTyped(q); return; }
    let i = 0;
    setTyped("");
    const iv = setInterval(() => { i += 2; setTyped(q.slice(0, i)); if (i >= q.length) clearInterval(iv); }, 18);
    return () => clearInterval(iv);
  }, [q]);

  const done = typed.length >= q.length;
  const onKey = (e: KeyboardEvent) => {
    const next = rtl ? "ArrowLeft" : "ArrowRight", prev = rtl ? "ArrowRight" : "ArrowLeft";
    const d = e.key === next || e.key === "ArrowDown" ? 1 : e.key === prev || e.key === "ArrowUp" ? -1 : e.key === "Home" ? -qi : e.key === "End" ? ASKS.length - 1 - qi : 0;
    if (!d) return;
    e.preventDefault();
    const n = (qi + d + ASKS.length) % ASKS.length;
    setQi(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="ob-frame">
      <div className="ob-app">
        <div className="ob-app-bar" aria-hidden="true"><i /><i /><i /><span className="ob-mono" dir="ltr">app.orbit.example / tandem / ask</span><em className="ob-mono"><b />{t({ en: "EU · live", fr: "UE · en direct", ar: "أوروبا · مباشر", da: "أوروبا · مباشر" })}</em></div>
        <div className="ob-app-grid">
          <aside className="ob-app-side" aria-hidden="true">
            <p className="ob-app-ws"><span>T</span>Tandem</p>
            <ul>
              <li data-on>{t({ en: "Ask", fr: "Demander", ar: "اسأل", da: "سوّل" })}</li>
              <li>{t({ en: "Boards", fr: "Tableaux", ar: "اللوحات", da: "اللوحات" })} <b>3</b></li>
              <li>{t({ en: "Metrics", fr: "Métriques", ar: "المقاييس", da: "المقاييس" })} <b>12</b></li>
              <li>{t({ en: "Alerts", fr: "Alertes", ar: "التنبيهات", da: "التنبيهات" })} <b>2</b></li>
              <li>{t({ en: "Live events", fr: "Événements en direct", ar: "الأحداث المباشرة", da: "الأحداث المباشرة" })}</li>
            </ul>
            <p className="ob-app-h">{t({ en: "Recent", fr: "Récent", ar: "الأخيرة", da: "اللخرين" })}</p>
            <ul className="ob-app-recent">
              <li>{t({ en: "Upgrades by plan, this quarter", fr: "Passages payants par offre, ce trimestre", ar: "الترقيات حسب الخطة، هذا الربع", da: "الترقيات على حساب الباقة، هاد الربع" })}</li>
              <li>{t({ en: "Activation, last 8 weeks", fr: "Activation, 8 dernières semaines", ar: "التفعيل، آخر 8 أسابيع", da: "التفعيل، 8 سيمانات اللخرين" })}</li>
              <li>{t({ en: "Who invited a teammate on day 1?", fr: "Qui a invité un coéquipier le premier jour ?", ar: "من دعا زميلًا في اليوم الأول؟", da: "شكون عرض على زميل فالنهار اللول؟" })}</li>
            </ul>
          </aside>
          <div className="ob-app-main" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${qi}`}>
            <div className="ob-ask"><span className="ob-mono">{t({ en: "ASK", fr: "DEMANDER", ar: "اسأل", da: "سوّل" })}</span><p>{typed}<span className="ob-caret" aria-hidden="true" /></p></div>
            <div className="ob-ans" data-ready={done}>
              <p className="ob-answer">{t(a.finding)}</p>
              <div className="ob-ans-bar">
                <p className="ob-ans-meta"><span>{t({ en: "Uses", fr: "Utilise", ar: "يستعمل", da: "كيستعمل" })} <code>{a.uses}</code></span><span>{t(a.ran)}</span></p>
                <div className="ob-seg" role="group" aria-label={t({ en: "Answer view", fr: "Vue de la réponse", ar: "عرض الجواب", da: "العرض ديال الجواب" })}>
                  <button type="button" aria-pressed={view === "chart"} onClick={() => setView("chart")}>{t({ en: "Chart", fr: "Graphique", ar: "الرسم البياني", da: "المبيان" })}</button>
                  <button type="button" aria-pressed={view === "sql"} onClick={() => setView("sql")}>{t({ en: "View SQL", fr: "Voir le SQL", ar: "اعرض SQL", da: "شوف SQL" })}</button>
                </div>
              </div>
              <div className="ob-ans-stage" data-view={view}>
                {view === "sql" ? (
                  <pre className="ob-ans-sql" dir="ltr" tabIndex={0} aria-label={t({ en: "The query Orbit ran", fr: "La requête lancée par Orbit", ar: "الاستعلام الذي نفّذه Orbit", da: "الاستعلام اللي دار Orbit" })}><code>{highlight(a.sql, "sql")}</code></pre>
                ) : a.kind === "bars" ? <Ranked /> : a.kind === "funnel" ? <Funnel /> : <Curve />}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ob-tabs" role="tablist" aria-label={t({ en: "Example questions", fr: "Questions d’exemple", ar: "أسئلة نموذجية", da: "أسئلة كمثال" })} onKeyDown={onKey}>
        {ASKS.map((x, i) => (
          <button key={x.id} ref={(el) => { tabs.current[i] = el; }} id={`${uid}-tab-${i}`} role="tab" type="button" aria-selected={qi === i} aria-controls={`${uid}-panel`} tabIndex={qi === i ? 0 : -1} onClick={() => setQi(i)}>
            <span className="ob-mono">{t(x.short)}</span>
            {t(x.q)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ cohort heatmap */

type Cohort = { label: string; size: number; cells: number[] };
/** Cohort start dates: weekly cohorts by their Monday, monthly by their month. */
const WEEKS = ["2026-08-31", "2026-09-07", "2026-09-14", "2026-09-21", "2026-09-28", "2026-10-05", "2026-10-12", "2026-10-19"];
const MONTHS = ["2026-05-01", "2026-06-01", "2026-07-01", "2026-08-01", "2026-09-01", "2026-10-01"];
const LOC: Record<Lang, string> = { en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };
function cohorts(mode: "weekly" | "monthly", l: Lang): Cohort[] {
  const fmt = (s: string) => new Date(`${s}T12:00:00Z`).toLocaleDateString(LOC[l], mode === "weekly" ? { month: "short", day: "numeric", timeZone: "UTC" } : { month: "short", timeZone: "UTC" });
  const labels = (mode === "weekly" ? WEEKS : MONTHS).map(fmt);
  const base = mode === "weekly" ? [100, 62, 51, 45, 41, 38, 36, 35, 34] : [100, 58, 47, 41, 37, 35];
  const sizes = mode === "weekly" ? [1148, 1212, 1187, 1263, 1305, 1284, 1342, 1391] : [4380, 4612, 4795, 5021, 5104, 5466];
  const periods = base.length;
  return labels.map((label, i) => {
    const lift = Math.round((i / (labels.length - 1)) * 5); // newer cohorts retain a little better
    const n = Math.min(periods, labels.length - i + (mode === "weekly" ? 1 : 0));
    const cells: number[] = [];
    for (let k = 0; k < n; k++) cells.push(k === 0 ? 100 : Math.min(cells[k - 1] - 1, base[k] + lift + (((i * 7 + k * 3) % 5) - 2))); // never rises from one period to the next
    return { label, size: sizes[i], cells };
  });
}

/** Signature piece: a retention heatmap you can read cell by cell with the pointer or the arrow keys. */
export function Heatmap() {
  const { t, lang, rtl } = useI18n();
  const [mode, setMode] = useState<"weekly" | "monthly">("weekly");
  const rows = useMemo(() => cohorts(mode, lang), [mode, lang]);
  const cols = mode === "weekly" ? 9 : 6;
  const [at, setAt] = useState<[number, number]>([3, 4]);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [r, c] = [Math.min(at[0], rows.length - 1), Math.min(at[1], rows[Math.min(at[0], rows.length - 1)].cells.length - 1)];
  const row = rows[r];
  const v = row.cells[c];
  const unitN = (k: number) => (mode === "weekly"
    ? t({ en: `week ${k}`, fr: `semaine ${k}`, ar: `الأسبوع ${k}`, da: `السيمانة ${k}` })
    : t({ en: `month ${k}`, fr: `mois ${k}`, ar: `الشهر ${k}`, da: `الشهر ${k}` }));
  const short = mode === "weekly" ? t(W1) : t({ en: "M", fr: "M", ar: "ش", da: "ش" });

  const move = (e: KeyboardEvent, ri: number, ci: number) => {
    let [nr, nc] = [ri, ci];
    const fwd = rtl ? "ArrowLeft" : "ArrowRight", back = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === fwd) nc++;
    else if (e.key === back) nc--;
    else if (e.key === "ArrowDown") nr++;
    else if (e.key === "ArrowUp") nr--;
    else if (e.key === "Home") nc = 0;
    else if (e.key === "End") nc = rows[ri].cells.length - 1;
    else return;
    e.preventDefault();
    nr = Math.max(0, Math.min(rows.length - 1, nr));
    nc = Math.max(0, Math.min(rows[nr].cells.length - 1, nc));
    setAt([nr, nc]);
    refs.current[`${nr}-${nc}`]?.focus();
  };
  const people = num(Math.round((row.size * v) / 100), lang), size = num(row.size, lang);

  return (
    <div className="ob-heat">
      <div className="ob-heat-head">
        <p className="ob-ui-title"><span className="ob-mono">{t({ en: "RETENTION", fr: "RÉTENTION", ar: "الاحتفاظ", da: "الاحتفاظ" })}</span>{t({ en: "Signup cohorts, still active", fr: "Cohortes d’inscrits encore actives", ar: "مجموعات التسجيل التي ما زالت نشطة", da: "المجموعات ديال التسجيل اللي باقية نشيطة" })}</p>
        <div className="ob-seg" role="group" aria-label={t({ en: "Cohort size", fr: "Taille des cohortes", ar: "حجم المجموعة", da: "الحجم ديال المجموعة" })}>
          <button type="button" aria-pressed={mode === "weekly"} onClick={() => { setMode("weekly"); setAt([3, 4]); }}>{t({ en: "Weekly", fr: "Hebdomadaire", ar: "أسبوعية", da: "بالسيمانة" })}</button>
          <button type="button" aria-pressed={mode === "monthly"} onClick={() => { setMode("monthly"); setAt([2, 3]); }}>{t({ en: "Monthly", fr: "Mensuelle", ar: "شهرية", da: "بالشهر" })}</button>
        </div>
      </div>
      <p className="ob-heat-read" aria-live="polite">
        <b>{pctOf(v, lang)}</b>
        <span>{t({
          en: <>of the <strong>{row.label}</strong> cohort ({size} signups) {c === 0 ? `signed up in ${unitN(0)}` : `were still active in ${unitN(c)}`}: <strong>{people} people</strong>.</>,
          fr: <>de la cohorte du <strong>{row.label}</strong> ({size} inscrits) {c === 0 ? `se sont inscrits en ${unitN(0)}` : `étaient encore actifs en ${unitN(c)}`} : <strong>{people} personnes</strong>.</>,
          ar: <>من مجموعة <strong>{row.label}</strong> ({size} تسجيلًا) {c === 0 ? `سجّلوا في ${unitN(0)}` : `ما زالوا نشطين في ${unitN(c)}`}: <strong>{people} شخصًا</strong>.</>,
          da: <>من المجموعة ديال <strong>{row.label}</strong> ({size} تسجيل) {c === 0 ? `تسجلو ف ${unitN(0)}` : `كانو باقين نشيطين ف ${unitN(c)}`}: <strong>{people} واحد</strong>.</>,
        })}</span>
      </p>
      <div className="ob-heat-scroll">
        <table className="ob-heat-grid" role="grid" aria-label={mode === "weekly" ? t({ en: "Weekly retention by signup cohort. Use the arrow keys to move between cells.", fr: "Rétention hebdomadaire par cohorte d’inscription. Utilisez les flèches pour passer d’une case à l’autre.", ar: "الاحتفاظ الأسبوعي حسب مجموعة التسجيل. استعمل مفاتيح الأسهم للتنقل بين الخانات.", da: "الاحتفاظ ديال السيمانة على حساب المجموعة ديال التسجيل. ستعمل الفليشات باش تتنقل بين الخانات." }) : t({ en: "Monthly retention by signup cohort. Use the arrow keys to move between cells.", fr: "Rétention mensuelle par cohorte d’inscription. Utilisez les flèches pour passer d’une case à l’autre.", ar: "الاحتفاظ الشهري حسب مجموعة التسجيل. استعمل مفاتيح الأسهم للتنقل بين الخانات.", da: "الاحتفاظ ديال الشهر على حساب المجموعة ديال التسجيل. ستعمل الفليشات باش تتنقل بين الخانات." })}>
          <thead>
            <tr><th scope="col">{t({ en: "Cohort", fr: "Cohorte", ar: "المجموعة", da: "المجموعة" })}</th>{Array.from({ length: cols }, (_, k) => <th key={k} scope="col">{short}{k}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((co, ri) => (
              <tr key={co.label}>
                <th scope="row">{co.label}</th>
                {Array.from({ length: cols }, (_, ci) => {
                  const val = co.cells[ci];
                  if (val === undefined) return <td key={ci} role="gridcell" className="ob-heat-na" aria-hidden="true" />;
                  const alpha = 0.07 + (val / 100) ** 1.5 * 0.9;
                  const on = ri === r && ci === c;
                  return (
                    <td key={ci} role="gridcell">
                      <button
                        type="button"
                        ref={(el) => { refs.current[`${ri}-${ci}`] = el; }}
                        tabIndex={on ? 0 : -1}
                        data-on={on || undefined}
                        data-dark={alpha > 0.5 || undefined}
                        style={{ background: `rgba(255, 179, 107, ${alpha.toFixed(3)})` }}
                        aria-label={t({ en: `${co.label} cohort, ${unitN(ci)}: ${val}%`, fr: `Cohorte du ${co.label}, ${unitN(ci)} : ${val} %`, ar: `مجموعة ${co.label}، ${unitN(ci)}: ${val}%`, da: `المجموعة ديال ${co.label}، ${unitN(ci)}: ${val}%` })}
                        onMouseEnter={() => setAt([ri, ci])}
                        onFocus={() => setAt([ri, ci])}
                        onClick={() => setAt([ri, ci])}
                        onKeyDown={(e) => move(e, ri, ci)}
                      >{val}</button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="ob-heat-key" aria-hidden="true"><span>0%</span><i /><span>100%</span><em>{mode === "weekly" ? t({ en: "Newer cohorts have fewer weeks to show.", fr: "Les cohortes récentes ont moins de semaines à montrer.", ar: "المجموعات الأحدث لديها أسابيع أقل لعرضها.", da: "المجموعات الجداد عندهم سيمانات قلال باش يوريو." }) : t({ en: "Newer cohorts have fewer months to show.", fr: "Les cohortes récentes ont moins de mois à montrer.", ar: "المجموعات الأحدث لديها أشهر أقل لعرضها.", da: "المجموعات الجداد عندهم شهور قلال باش يوريو." })}</em></p>
    </div>
  );
}

/* ------------------------------------------------------------------ question to SQL lens */

type Part = { id: string; text: string } | string;
/** The question, phrase by phrase; each phrase id links to the SQL lines it became. Word order follows each language. */
const SENTENCE: Tx<Part[]> = {
  en: ["What share of ", { id: "who", text: "new signups" }, " ", { id: "when", text: "in the last 30 days" }, " ", { id: "p", text: "created a project" }, " and ", { id: "t", text: "invited a teammate" }, " ", { id: "win", text: "within a week" }, "?"],
  fr: ["Quelle part des ", { id: "who", text: "nouveaux inscrits" }, " ", { id: "when", text: "des 30 derniers jours" }, " a ", { id: "p", text: "créé un projet" }, " et ", { id: "t", text: "invité un coéquipier" }, " ", { id: "win", text: "en moins d’une semaine" }, " ?"],
  ar: ["ما نسبة ", { id: "who", text: "المسجّلين الجدد" }, " ", { id: "when", text: "خلال آخر 30 يومًا" }, " الذين ", { id: "p", text: "أنشؤوا مشروعًا" }, " و", { id: "t", text: "دعوا زميلًا" }, " ", { id: "win", text: "في غضون أسبوع" }, "؟"],
  da: ["شحال من واحد من ", { id: "who", text: "المسجلين الجداد" }, " ", { id: "when", text: "ف 30 يوم اللخرين" }, " ", { id: "p", text: "دار مشروع" }, " و", { id: "t", text: "عرض على زميل" }, " ", { id: "win", text: "فأقل من سيمانة" }, "؟"],
};
const LINES: [string, string[]][] = [
  ["-- Onboarding funnel, 7-day window, last 30 days", []],
  ["WITH firsts AS (", []],
  ["  SELECT user_id,", []],
  ["    min(timestamp) FILTER (WHERE event = 'signed_up') AS t0,", ["who"]],
  ["    min(timestamp) FILTER (WHERE event = 'created_project') AS t1,", ["p"]],
  ["    min(timestamp) FILTER (WHERE event = 'invited_teammate') AS t2", ["t"]],
  ["  FROM events", []],
  ["  GROUP BY user_id", []],
  [")", []],
  ["SELECT count(t0) AS signed_up,", ["who"]],
  ["       count(*) FILTER (WHERE t1 < t0 + interval '7 days') AS project,", ["p", "win"]],
  ["       count(*) FILTER (WHERE t2 < t0 + interval '7 days') AS teammate", ["t", "win"]],
  ["FROM firsts", []],
  ["WHERE t0 >= current_date - interval '30 days';", ["when"]],
];
const NOTES: Record<string, Tx> = {
  who: { en: "New signups: each user's first signed_up event.", fr: "Nouveaux inscrits : le premier événement signed_up de chaque utilisateur.", ar: "المسجّلون الجدد: أول حدث signed_up لكل مستخدم.", da: "المسجلين الجداد: أول حدث signed_up لكل مستعمل." },
  when: { en: "In the last 30 days: applied to the signup date, not to every event.", fr: "Des 30 derniers jours : appliqué à la date d’inscription, pas à chaque événement.", ar: "خلال آخر 30 يومًا: يُطبَّق على تاريخ التسجيل، لا على كل حدث.", da: "ف 30 يوم اللخرين: كيتطبق على تاريخ التسجيل، ماشي على كل حدث." },
  p: { en: "Created a project: the first created_project event per user.", fr: "A créé un projet : le premier événement created_project par utilisateur.", ar: "أنشؤوا مشروعًا: أول حدث created_project لكل مستخدم.", da: "دار مشروع: أول حدث created_project لكل مستعمل." },
  t: { en: "Invited a teammate: the first invited_teammate event per user.", fr: "A invité un coéquipier : le premier événement invited_teammate par utilisateur.", ar: "دعوا زميلًا: أول حدث invited_teammate لكل مستخدم.", da: "عرض على زميل: أول حدث invited_teammate لكل مستعمل." },
  win: { en: "Within a week: a 7-day window counted from signup, for every step.", fr: "En moins d’une semaine : une fenêtre de 7 jours comptée depuis l’inscription, pour chaque étape.", ar: "في غضون أسبوع: نافذة من 7 أيام تُحتسب من التسجيل، لكل خطوة.", da: "فأقل من سيمانة: فترة ديال 7 أيام كتتحسب من التسجيل، لكل خطوة." },
};

/** Highlight a phrase of the question to see the clause it became, or a clause to see where it came from. */
export function SqlLens() {
  const { t } = useI18n();
  const [on, setOn] = useState<string | null>("win");
  const [pinned, setPinned] = useState<string | null>("win");
  const lit = on ?? pinned;
  const n = lit ? LINES.filter((l) => l[1].includes(lit)).length : 0;
  return (
    <div className="ob-lens" data-lit={lit ? true : undefined}>
      <div className="ob-lens-q">
        <p className="ob-mono">{t({ en: "THE QUESTION", fr: "LA QUESTION", ar: "السؤال", da: "السؤال" })}</p>
        <p className="ob-lens-s">
          {t(SENTENCE).map((p, i) => typeof p === "string" ? <span key={i}>{p}</span> : (
            <button key={p.id} type="button" aria-pressed={pinned === p.id} data-on={lit === p.id || undefined}
              onMouseEnter={() => setOn(p.id)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(p.id)} onBlur={() => setOn(null)}
              onClick={() => setPinned(pinned === p.id ? null : p.id)}>{p.text}</button>
          ))}
        </p>
        <p className="ob-lens-note" aria-live="polite">{lit ? t(NOTES[lit]) : t({ en: "Point at a phrase, or at a line of the query.", fr: "Pointez une expression, ou une ligne de la requête.", ar: "أشِر إلى عبارة، أو إلى سطر من الاستعلام.", da: "حط الفأرة على شي عبارة، ولا على شي سطر من الاستعلام." })}</p>
      </div>
      <figure className="ob-code ob-lens-code" dir="ltr">
        <figcaption><span>{t({ en: "sql · what Orbit ran", fr: "sql · ce qu’Orbit a lancé", ar: "sql · ما نفّذه Orbit", da: "sql · اللي دار Orbit" })}</span><span className="ob-lens-count">{lit ? t({ en: `${n} matching lines`, fr: `${n} lignes correspondantes`, ar: `${n} أسطر مطابقة`, da: `${n} سطور كيتوافقو` }) : t({ en: "14 lines", fr: "14 lignes", ar: "14 سطرًا", da: "14 سطر" })}</span></figcaption>
        <pre>
          <code>
            {LINES.map(([text, ids], i) => (
              <span key={i} className="ob-lens-line" data-on={(lit && ids.includes(lit)) || undefined} data-link={ids.length ? true : undefined}
                onMouseEnter={ids.length ? () => setOn(ids[ids.length - 1]) : undefined} onMouseLeave={ids.length ? () => setOn(null) : undefined}>
                <i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>{highlight(text, "sql")}{"\n"}
              </span>
            ))}
          </code>
        </pre>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------ plan picker */

const VOLUMES = [10_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000, 20_000_000, 30_000_000, 50_000_000, 80_000_000, 120_000_000, 200_000_000];
const COMPARE_ROWS = ["events", "seats", "questions", "sync", "sso", "history", "support"];

/** Home-page pricing: move the slider, see the plan that fits and what it costs monthly and yearly. */
export function PlanPicker() {
  const { t, lang, rtl } = useI18n();
  const [step, setStep] = useState(8);
  const events = VOLUMES[step];
  const m = useMemo(() => quote(events, false), [events]);
  const y = useMemo(() => quote(events, true), [events]);
  const plans = PLANS.filter((p) => p.id !== "enterprise");
  const rows = COMPARE.filter((r) => COMPARE_ROWS.includes(r[0]));
  // On a phone the table narrows to one plan: the one that fits, or the largest when volume is above it.
  const shown = m.tooBig ? plans[plans.length - 1].id : m.plan.id;
  const $ = (n: number) => usd(n, lang);
  const mo = t(PER_MONTH);
  return (
    <div className="ob-pick">
      <div className="ob-pick-top">
        <label className="ob-pick-range">
          <span className="ob-mono">{t({ en: "EVENTS PER MONTH", fr: "ÉVÉNEMENTS PAR MOIS", ar: "الأحداث شهريًا", da: "الأحداث فالشهر" })}</span>
          <output dir="ltr">{compact(events)}</output>
          <input type="range" min={0} max={VOLUMES.length - 1} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} aria-valuetext={t({ en: `${num(events)} events per month`, fr: `${num(events, "fr")} événements par mois`, ar: `${num(events, "ar")} حدث شهريًا`, da: `${num(events, "da")} حدث فالشهر` })} style={{ ["--p" as string]: `${(step / (VOLUMES.length - 1)) * 100}%` }} />
          <span className="ob-pick-scale" aria-hidden="true">{[0, 5, 8, 12, 16].map((i) => <i key={i} style={{ ["--x" as string]: i / (VOLUMES.length - 1) }}>{compact(VOLUMES[i])}</i>)}</span>
        </label>
        <div className="ob-pick-out" aria-live="polite">
          <p className="ob-mono">{m.tooBig ? t({ en: "AT THIS VOLUME", fr: "À CE VOLUME", ar: "بهذا الحجم", da: "بهاد الكمية" }) : t({ en: "THE PLAN THAT FITS", fr: "L’OFFRE QUI CONVIENT", ar: "الخطة المناسبة", da: "الباقة اللي كتناسب" })}</p>
          {m.tooBig ? (
            <>
              <p className="ob-pick-plan">Enterprise</p>
              <p className="ob-pick-note">{t({ en: "Above 150M events a month, a volume contract costs less than metered usage.", fr: "Au-delà de 150M d’événements par mois, un contrat au volume coûte moins cher que l’usage mesuré.", ar: "فوق 150M حدث شهريًا، يكلّف عقد الحجم أقل من الدفع حسب الاستعمال.", da: "فوق 150M حدث فالشهر، عقد على حساب الكمية كيكلف أقل من الخلاص على قد الاستعمال." })}</p>
              <Link className="ob-btn ob-btn-sm" href={`${BASE}/contact?topic=enterprise`}>{t({ en: "Talk to us", fr: "Parlons-en", ar: "تحدّث إلينا", da: "هضر معانا" })}</Link>
            </>
          ) : (
            <>
              <p className="ob-pick-plan">{m.plan.name}</p>
              <dl className="ob-pick-prices">
                <div><dt>{t({ en: "Billed monthly", fr: "Facturé au mois", ar: "فوترة شهرية", da: "الخلاص بالشهر" })}</dt><dd><b>{$(m.monthly)}</b>{mo}</dd></div>
                <div><dt>{t({ en: "Billed yearly", fr: "Facturé à l’année", ar: "فوترة سنوية", da: "الخلاص بالعام" })}</dt><dd><b>{$(y.monthly)}</b>{mo}{m.monthly > 0 && <em>{t({ en: `save ${$((m.monthly - y.monthly) * 12)} a year`, fr: `économisez ${$((m.monthly - y.monthly) * 12)} par an`, ar: `وفّر ${$((m.monthly - y.monthly) * 12)} سنويًا`, da: `وفّر ${$((m.monthly - y.monthly) * 12)} فالعام` })}</em>}</dd></div>
              </dl>
              <p className="ob-pick-note">{m.plan.id === "starter"
                ? t({ en: "Free up to 10k events a month, for as long as you like.", fr: "Gratuit jusqu’à 10k événements par mois, aussi longtemps que vous voulez.", ar: "مجاني حتى 10k حدث شهريًا، للمدة التي تريدها.", da: "فابور حتى ل 10k حدث فالشهر، شحال ما بغيتي." })
                : t({ en: `Includes ${compact(m.plan.events)} events${m.extra ? `, plus ${compact(events - m.plan.events)} extra at $${m.plan.per1M} per million` : ""}.`, fr: `Comprend ${compact(m.plan.events)} événements${m.extra ? `, plus ${compact(events - m.plan.events)} supplémentaires à ${$(m.plan.per1M ?? 0)} le million` : ""}.`, ar: `يشمل ${compact(m.plan.events)} حدث${m.extra ? `، إضافة إلى ${compact(events - m.plan.events)} إضافية بسعر ${$(m.plan.per1M ?? 0)} لكل مليون` : ""}.`, da: `فيه ${compact(m.plan.events)} حدث${m.extra ? `، وزايد ${compact(events - m.plan.events)} ب ${$(m.plan.per1M ?? 0)} على كل مليون` : ""}.` })}</p>
            </>
          )}
        </div>
      </div>
      <div className="ob-table-wrap ob-pick-table">
        <table className="ob-table ob-cmp">
          <thead>
            <tr>
              <th scope="col"><span className="ob-sr">{t({ en: "Feature", fr: "Fonctionnalité", ar: "الميزة", da: "الميزة" })}</span><span className="ob-cmp-m" aria-hidden="true">{t({ en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" })}</span></th>
              {plans.map((p) => (
                <th key={p.id} scope="col" data-m={shown === p.id || undefined} data-fit={!m.tooBig && m.plan.id === p.id ? true : undefined}>
                  <span className="ob-pick-name">{p.name}{!m.tooBig && m.plan.id === p.id && <em>{t({ en: "fits", fr: "convient", ar: "مناسبة", da: "مناسبة" })}</em>}</span>
                  <span className="ob-pick-price">{p.monthly === 0 ? t({ en: "Free", fr: "Gratuit", ar: "مجاني", da: "فابور" }) : `${$(p.monthly ?? 0)}${mo}`}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, f, ...vals]) => (
              <tr key={k}>
                <th scope="row">{t(f)}</th>
                {vals.slice(0, 3).map((x, i) => (
                  <td key={i} data-m={shown === plans[i].id || undefined} data-fit={!m.tooBig && m.plan.id === plans[i].id ? true : undefined} data-yes={x === "✓" || undefined} data-no={x === "—" || undefined}>
                    {x === "✓" ? <span aria-label={t({ en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" })}>✓</span> : x === "—" ? <span aria-label={t({ en: "Not included", fr: "Non inclus", ar: "غير مشمول", da: "ماشي داخل" })}>—</span> : pick(lang, x)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="ob-pick-foot">
        <p>{t({ en: "Every plan includes the SQL behind every chart. Rows read from your warehouse are not billed.", fr: "Chaque offre inclut le SQL derrière chaque graphique. Les lignes lues dans votre entrepôt ne sont pas facturées.", ar: "تتضمن كل خطة SQL وراء كل رسم بياني. ولا تُفوتر الصفوف المقروءة من مستودعك.", da: "كل باقة فيها SQL اللي ورا كل مبيان. والسطور اللي كنقراو من المستودع ديالك ما كتتخلصش." })}</p>
        <div className="ob-cta-row">
          <Link className="ob-btn" href={`${BASE}/signup?plan=${m.tooBig ? "scale" : m.plan.id}`}>{m.tooBig || m.plan.id !== "starter" ? t({ en: "Join the waitlist", fr: "Rejoindre la liste d’attente", ar: "انضم إلى قائمة الانتظار", da: "دخل للائحة الانتظار" }) : t({ en: "Start free", fr: "Commencer gratuitement", ar: "ابدأ مجانًا", da: "بدا فابور" })}</Link>
          <Link className="ob-link" href={`${BASE}/pricing`}>{t({ en: "Compare every feature", fr: "Comparer toutes les fonctionnalités", ar: "قارن كل الميزات", da: "قارن كاع الميزات" })} {rtl ? "←" : "→"}</Link>
        </div>
      </div>
    </div>
  );
}
