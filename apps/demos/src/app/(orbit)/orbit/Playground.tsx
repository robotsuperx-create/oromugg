"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { BASE, num } from "./data";
import { METRIC_LABEL, SUGGESTIONS, human, liveEvent, parse, run, segLabel, shortDate, type Parsed, type Result, type Series, type Spec } from "./engine";
import { highlight } from "./parts";
import { CopyButton, useToday } from "./ui";

type Saved = { id: string; question: string; spec: Spec; at: number };
type View = "ask" | "boards" | "live" | "metrics";
const USERS: Tx = { en: "users", fr: "utilisateurs", ar: "مستخدم", da: "مستعمل" };

/** The Orbit app on a sample workspace: ask, save to boards, watch live events, read metric definitions. */
export function Playground() {
  const { t, lang } = useI18n();
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const today = useToday();
  const [view, setView] = useState<View>("ask");
  const [input, setInput] = useState("");
  const [current, setCurrent] = useState<{ question: string; parsed: Parsed } | null>(null);
  const [thinking, setThinking] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [boards, setBoards] = useDemoStore<Saved[]>("orbit-boards", []);
  const [note, setNote] = useState("");
  const started = useRef(false);

  function ask(q: string) {
    const question = q.trim();
    if (!question) return;
    setInput(question);
    setView("ask");
    setThinking(true);
    setTimeout(() => {
      setCurrent({ question, parsed: parse(question, lang) });
      setThinking(false);
      setHistory((h) => [question, ...h.filter((x) => x !== question)].slice(0, 6));
      router.replace(`${pathname}?q=${encodeURIComponent(question)}`, { scroll: false });
    }, 700);
  }
  useEffect(() => {
    if (!today || started.current) return;
    started.current = true;
    const q = sp.get("q");
    ask(q || t(SUGGESTIONS[0]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today]);

  function save(question: string, spec: Spec) {
    if (boards.some((b) => b.question === question)) { setNote(t({ en: "Already on your board.", fr: "Déjà sur votre tableau.", ar: "موجود على لوحتك أصلًا.", da: "ديجا كاين فاللوحة ديالك." })); return; }
    setBoards((l) => [{ id: uid(), question, spec, at: Date.now() }, ...l].slice(0, 12));
    setNote(t({ en: "Saved to your board.", fr: "Enregistré sur votre tableau.", ar: "حُفظ على لوحتك.", da: "تحفظ فاللوحة ديالك." }));
    setTimeout(() => setNote(""), 2400);
  }

  const nav: [View, string, number?][] = [
    ["ask", t({ en: "Ask", fr: "Demander", ar: "اسأل", da: "سوّل" })],
    ["boards", t({ en: "Boards", fr: "Tableaux", ar: "اللوحات", da: "اللوحات" }), boards.length],
    ["live", t({ en: "Live events", fr: "Événements en direct", ar: "الأحداث المباشرة", da: "الأحداث المباشرة" })],
    ["metrics", t({ en: "Metrics", fr: "Métriques", ar: "المقاييس", da: "المقاييس" })],
  ];
  return (
    <div className="pg">
      <aside className="pg-side">
        <div className="pg-ws"><span className="pg-ws-mark" aria-hidden="true">T</span><div><b>Tandem</b><small>{t({ en: "Sample workspace", fr: "Espace d’exemple", ar: "مساحة عمل تجريبية", da: "مساحة ديال التجربة" })}</small></div></div>
        <nav aria-label={t({ en: "Workspace", fr: "Espace de travail", ar: "مساحة العمل", da: "مساحة الخدمة" })}>
          {nav.map(([v, l, n]) => <button type="button" key={v} aria-current={view === v ? "page" : undefined} onClick={() => setView(v)}>{l}{n ? <span>{n}</span> : null}</button>)}
        </nav>
        {history.length > 0 && view === "ask" && (
          <div className="pg-hist"><p>{t({ en: "Recent", fr: "Récent", ar: "الأخيرة", da: "اللخرين" })}</p><ul>{history.map((h) => <li key={h}><button type="button" onClick={() => ask(h)}>{h}</button></li>)}</ul></div>
        )}
        <p className="pg-about">{t({ en: "Tandem is a fictional task app with fourteen months of events: signups, projects, tasks, invites and upgrades.", fr: "Tandem est une application de tâches fictive avec quatorze mois d’événements : inscriptions, projets, tâches, invitations et passages à l’offre payante.", ar: "Tandem تطبيق مهام خيالي فيه أربعة عشر شهرًا من الأحداث: تسجيلات ومشاريع ومهام ودعوات وترقيات.", da: "Tandem تطبيق ديال المهام من الخيال فيه ربعطاش شهر ديال الأحداث: تسجيلات، مشاريع، مهام، دعوات وترقيات." })}</p>
        <Link className="ob-btn ob-btn-sm" href={`${BASE}/signup`}>{t({ en: "Use Orbit on your data", fr: "Utiliser Orbit sur vos données", ar: "استعمل Orbit على بياناتك", da: "ستعمل Orbit على البيانات ديالك" })}</Link>
      </aside>
      <div className="pg-main">
        <p className="ob-sr" role="status" aria-live="polite">{note}</p>
        {note && <p className="pg-toast" aria-hidden="true">{note}</p>}
        {view === "ask" && (
          <>
            <form className="pg-ask" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
              <label htmlFor="pg-q" className="ob-sr">{t({ en: "Ask a question about Tandem", fr: "Posez une question sur Tandem", ar: "اطرح سؤالًا عن Tandem", da: "سوّل سؤال على Tandem" })}</label>
              <span className="ob-mono" aria-hidden="true">{t({ en: "ASK", fr: "DEMANDER", ar: "اسأل", da: "سوّل" })}</span>
              <input id="pg-q" value={input} onChange={(e) => setInput(e.target.value)} placeholder={t({ en: "Ask about signups, activation, retention, upgrades…", fr: "Demandez sur les inscriptions, l’activation, la rétention, les passages payants…", ar: "اسأل عن التسجيلات أو التفعيل أو الاحتفاظ أو الترقيات…", da: "سوّل على التسجيلات، التفعيل، الاحتفاظ، الترقيات…" })} autoComplete="off" dir="auto" />
              <button className="ob-btn ob-btn-sm" type="submit" disabled={thinking || !input.trim()}>{thinking ? t({ en: "Thinking…", fr: "Réflexion…", ar: "يفكّر…", da: "كيفكر…" }) : t({ en: "Ask", fr: "Demander", ar: "اسأل", da: "سوّل" })}</button>
            </form>
            <div className="pg-suggest" aria-label={t({ en: "Suggestions", fr: "Suggestions", ar: "اقتراحات", da: "اقتراحات" })}>{SUGGESTIONS.map((s) => <button type="button" key={s.en} onClick={() => ask(t(s))}>{t(s)}</button>)}</div>
            {thinking && <div className="pg-thinking" aria-hidden="true"><span /><span /><span /></div>}
            {!thinking && current && today && <Answer key={current.question} question={current.question} parsed={current.parsed} today={today} onAsk={ask} onSave={save} />}
          </>
        )}
        {view === "boards" && today && <Boards boards={boards} today={today} onRemove={(id) => setBoards((l) => l.filter((b) => b.id !== id))} onOpen={(q) => ask(q)} />}
        {view === "live" && <Live />}
        {view === "metrics" && <Metrics />}
      </div>
    </div>
  );
}

function Answer({ question, parsed, today, onAsk, onSave }: { question: string; parsed: Parsed; today: string; onAsk: (q: string) => void; onSave: (q: string, s: Spec) => void }) {
  const { t, lang } = useI18n();
  const [tab, setTab] = useState<"chart" | "sql" | "data">("chart");
  if (!parsed.ok) {
    return (
      <section className="pg-card pg-clarify" aria-live="polite">
        <p className="pg-q">“<bdi>{question}</bdi>”</p>
        {parsed.clarify ? (
          <>
            <p className="pg-summary">{parsed.clarify.text}</p>
            <div className="pg-options">{parsed.clarify.options.map(([q, l]) => <button type="button" key={q} className="ob-btn ob-btn-ghost ob-btn-sm" onClick={() => onAsk(q)}>{l}</button>)}</div>
          </>
        ) : (
          <>
            <p className="pg-summary">{parsed.error}</p>
            <p className="ob-muted">{t({ en: "Try one of the suggestions above, or ask about signups, active users, onboarding, retention or upgrades.", fr: "Essayez l’une des suggestions ci-dessus, ou demandez sur les inscriptions, les utilisateurs actifs, l’accueil, la rétention ou les passages payants.", ar: "جرّب أحد الاقتراحات أعلاه، أو اسأل عن التسجيلات أو المستخدمين النشطين أو الإعداد الأولي أو الاحتفاظ أو الترقيات.", da: "جرّب شي اقتراح من الفوق، ولا سوّل على التسجيلات، المستعملين النشيطين، البداية، الاحتفاظ ولا الترقيات." })}</p>
          </>
        )}
      </section>
    );
  }
  const r = run(parsed.spec, today, lang);
  return (
    <section className="pg-card" aria-live="polite">
      <p className="pg-q">“<bdi>{question}</bdi>”</p>
      <p className="pg-read"><span className="ob-mono">{t({ en: "READ AS", fr: "COMPRIS COMME", ar: "فُهم على أنه", da: "تفهم بحال" })}</span> {parsed.read}</p>
      <p className="pg-summary">{r.summary}</p>
      <div className="pg-tabs" role="tablist" aria-label={t({ en: "Answer views", fr: "Vues de la réponse", ar: "طرق عرض الجواب", da: "طرق العرض ديال الجواب" })}>
        {(["chart", "sql", "data"] as const).map((k) => <button type="button" role="tab" key={k} aria-selected={tab === k} onClick={() => setTab(k)}>{k === "sql" ? "SQL" : k === "data" ? t({ en: "Data", fr: "Données", ar: "البيانات", da: "البيانات" }) : t({ en: "Chart", fr: "Graphique", ar: "الرسم البياني", da: "المبيان" })}</button>)}
        <span className="pg-actions">
          <button type="button" className="ob-link" onClick={() => onSave(question, parsed.spec)}>{t({ en: "Save to board", fr: "Enregistrer sur le tableau", ar: "احفظ على اللوحة", da: "حفظ فاللوحة" })}</button>
          <CopyButton text={r.sql} label={t({ en: "Copy SQL", fr: "Copier le SQL", ar: "انسخ SQL", da: "كوبي SQL" })} />
          <CopyButton text={typeof window === "undefined" ? "" : window.location.href} label={t({ en: "Copy link", fr: "Copier le lien", ar: "انسخ الرابط", da: "كوبي الرابط" })} />
        </span>
      </div>
      {tab === "chart" && <Chart result={r.result} metric={t(METRIC_LABEL[parsed.spec.metric])} />}
      {tab === "sql" && <pre className="pg-sql" dir="ltr"><code>{highlight(r.sql, "sql")}</code></pre>}
      {tab === "data" && (
        <div className="ob-table-wrap pg-data" dir="ltr">
          <table className="ob-table"><thead><tr>{r.table.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>{r.table.rows.slice(0, 60).map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}>{typeof c === "number" ? num(c) : c}</td>)}</tr>)}</tbody></table>
        </div>
      )}
    </section>
  );
}

function Chart({ result, metric }: { result: Result; metric: string }) {
  const { t, lang, rtl } = useI18n();
  const N = (v: number) => num(v, lang);
  const P = (v: number) => (rtl ? ltr(`${v}%`) : lang === "fr" ? `${String(v).replace(".", ",")} %` : `${v}%`);
  const S = (s: string) => segLabel(s, lang);
  if (result.kind === "trend") return <LineChart series={result.series} label={metric} weekly={result.weekly} />;
  if (result.kind === "breakdown") return <BarList rows={result.rows.map(([l, v, s]) => [S(l), v, `${N(v)} · ${P(s)}`])} />;
  if (result.kind === "funnel") {
    const first = result.steps[0][1];
    return (
      <>
        <ol className="pg-funnel">
          {result.steps.map(([s, v], i) => (
            <li key={s}>
              <span className="pg-funnel-l"><b>{human(s, lang)}</b><small>{N(v)} {t(USERS)}</small></span>
              <span className="ob-track"><i style={{ width: `${(v / first) * 100}%` }} /></span>
              <span className="pg-funnel-p"><b>{P(Math.round((v / first) * 1000) / 10)}</b>{i > 0 && <small>{t({ en: `${Math.round((v / result.steps[i - 1][1]) * 100)}% from previous`, fr: `${Math.round((v / result.steps[i - 1][1]) * 100)} % de l’étape précédente`, ar: `${P(Math.round((v / result.steps[i - 1][1]) * 100))} من الخطوة السابقة`, da: `${P(Math.round((v / result.steps[i - 1][1]) * 100))} من الخطوة اللي قبل` })}</small>}</span>
            </li>
          ))}
        </ol>
        {result.bySeg && <><h4 className="pg-sub">{t({ en: "Signup to first task, by segment", fr: "De l’inscription à la première tâche, par segment", ar: "من التسجيل إلى أول مهمة، حسب الشريحة", da: "من التسجيل حتى لأول مهمة، على حساب الشريحة" })}</h4><BarList rows={result.bySeg.map(([l, v]) => [S(l), v, P(v)])} /></>}
      </>
    );
  }
  if (result.kind === "retention") {
    return (
      <>
        {result.bySeg && <><h4 className="pg-sub">{t({ en: "Still active in week 4", fr: "Encore actifs en semaine 4", ar: "ما زالوا نشطين في الأسبوع 4", da: "باقين نشيطين فالسيمانة 4" })}</h4><BarList rows={result.bySeg.map(([l, v]) => [S(l), v, P(v)])} /></>}
        <div className="ob-table-wrap">
          <table className="pg-heat">
            <thead><tr><th scope="col">{t({ en: "Cohort", fr: "Cohorte", ar: "المجموعة", da: "المجموعة" })}</th><th scope="col">{t({ en: "Users", fr: "Utilisateurs", ar: "المستخدمون", da: "المستعملين" })}</th>{Array.from({ length: 8 }, (_, k) => <th key={k} scope="col">{t({ en: "W", fr: "S", ar: "أ", da: "س" })}{k}</th>)}</tr></thead>
            <tbody>{result.cohorts.map((c) => (
              <tr key={c.week}><th scope="row">{shortDate(c.week, lang)}</th><td>{N(c.size)}</td>{Array.from({ length: 8 }, (_, k) => <td key={k} style={c.cells[k] !== undefined ? { background: `rgba(255, 179, 107, ${0.08 + (c.cells[k] / 100) * 0.62})`, color: c.cells[k] > 60 ? "#1a0f04" : undefined } : undefined}>{c.cells[k] !== undefined ? P(c.cells[k]) : ""}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      </>
    );
  }
  return <BarList rows={result.rows.map(([e, v, u]) => [e, v, `${N(v)} · ${N(u)} ${t(USERS)}`])} />;
}

function BarList({ rows }: { rows: [string, number, string][] }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <ul className="ob-bars pg-bars">
      {rows.map(([l, v, x], i) => (
        <li key={l}><span>{l}</span><span className="ob-track"><i style={{ width: `${(v / max) * 100}%`, opacity: i === 0 ? 1 : 0.6 }} /></span><b className="ob-mono">{x}</b></li>
      ))}
    </ul>
  );
}

/** Axis scale: four or five round steps, whichever leaves less empty space above the data. */
function scale(v: number) {
  const step = (raw: number) => { const p = 10 ** Math.floor(Math.log10(Math.max(1e-9, raw))); return [1, 2, 2.5, 5, 10].map((m) => m * p).find((c) => c >= raw)!; };
  return [4, 5].map((n) => ({ n, s: step(v / n) })).map((o) => ({ ...o, max: o.n * o.s })).sort((a, b) => a.max - b.max)[0];
}

/** Line chart with axes, a dashed comparison series and a hover readout. Time runs left to right in every language. */
function LineChart({ series, label, height = 260, weekly }: { series: Series[]; label: string; height?: number; weekly?: boolean }) {
  const { t, lang } = useI18n();
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<SVGSVGElement>(null);
  const w = 720, h = height, L = 48, R = 16, T = 16, B = 30;
  const pts = series[0].points;
  const sc = scale(Math.max(...series.flatMap((s) => s.points.map((p) => p[1]))) * 1.04);
  const max = sc.max;
  const x = (i: number) => L + (i * (w - L - R)) / Math.max(1, pts.length - 1);
  const y = (v: number) => T + (1 - v / max) * (h - T - B);
  const path = (s: Series) => s.points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ");
  const every = Math.ceil(pts.length / 6);
  return (
    <div className="pg-chart" dir="ltr">
      <div className="pg-legend" dir="auto">{series.map((s) => <span key={s.name} data-dashed={s.dashed || undefined}><i />{s.name}</span>)}</div>
      <svg ref={box} viewBox={`0 0 ${w} ${h}`} className="ob-svg" role="img" aria-label={t({ en: `${label}${weekly ? " by week" : " by day"}, ${pts.length} points`, fr: `${label}${weekly ? " par semaine" : " par jour"}, ${pts.length} points`, ar: `${label}${weekly ? " حسب الأسبوع" : " حسب اليوم"}، ${pts.length} نقطة`, da: `${label}${weekly ? " بالسيمانة" : " بالنهار"}، ${pts.length} نقطة` })}
        onMouseMove={(e) => { const r = box.current!.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * w; setHover(Math.max(0, Math.min(pts.length - 1, Math.round(((px - L) / (w - L - R)) * (pts.length - 1))))); }}
        onMouseLeave={() => setHover(null)}>
        {Array.from({ length: sc.n + 1 }, (_, g) => { const v = sc.s * g; return <g key={g}><line x1={L} x2={w - R} y1={y(v)} y2={y(v)} className="ob-grid" /><text x={L - 8} y={y(v) + 4} textAnchor="end" className="ob-tick">{v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : +v.toFixed(1)}</text></g>; })}
        {pts.map((p, i) => (i % every === 0 || i === pts.length - 1) && <text key={p[0]} x={x(i)} y={h - 8} textAnchor="middle" className="ob-tick">{shortDate(p[0], lang)}</text>)}
        {!series[0].dashed && <path d={`${path(series[0])} L${x(pts.length - 1)},${y(0)} L${x(0)},${y(0)}Z`} className="ob-area" />}
        {series.map((s) => <path key={s.name} d={path(s)} className={s.dashed ? "pg-line-prev" : "ob-line"} />)}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={T} y2={h - B} className="ob-mark" />
            {series.map((s) => <circle key={s.name} cx={x(hover)} cy={y(s.points[hover][1])} r="4.5" className={s.dashed ? "pg-dot-prev" : "ob-dot"} />)}
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className="pg-tip" dir="auto" style={{ left: `${(x(hover) / w) * 100}%` }}>
          <b>{weekly ? t({ en: `Week of ${shortDate(pts[hover][0], lang)}`, fr: `Semaine du ${shortDate(pts[hover][0], lang)}`, ar: `أسبوع ${shortDate(pts[hover][0], lang)}`, da: `السيمانة ديال ${shortDate(pts[hover][0], lang)}` }) : shortDate(pts[hover][0], lang)}</b>
          {series.map((s) => <span key={s.name}>{s.dashed ? t({ en: "Previous", fr: "Précédente", ar: "السابقة", da: "اللي قبل" }) : t({ en: "This period", fr: "Cette période", ar: "هذه الفترة", da: "هاد الفترة" })}: {num(Math.round(s.points[hover][1]), lang)}</span>)}
        </div>
      )}
    </div>
  );
}

function Boards({ boards, today, onRemove, onOpen }: { boards: Saved[]; today: string; onRemove: (id: string) => void; onOpen: (q: string) => void }) {
  const { t, lang, rtl } = useI18n();
  if (!boards.length) return <div className="pg-empty"><h2>{t({ en: "Your board is empty", fr: "Votre tableau est vide", ar: "لوحتك فارغة", da: "اللوحة ديالك خاوية" })}</h2><p className="ob-muted">{t({ en: "Ask a question, then choose “Save to board” to pin the chart here. Boards stay live: they re-run every time you open them.", fr: "Posez une question, puis choisissez « Enregistrer sur le tableau » pour y épingler le graphique. Les tableaux restent vivants : ils se relancent à chaque ouverture.", ar: "اطرح سؤالًا، ثم اختر «احفظ على اللوحة» لتثبيت الرسم البياني هنا. تبقى اللوحات حية: يُعاد تنفيذها في كل مرة تفتحها.", da: "سوّل سؤال، ومن بعد ختار «حفظ فاللوحة» باش تثبّت المبيان هنا. اللوحات كيبقاو حيين: كيتعاودو كل مرة كتحلهم." })}</p></div>;
  return (
    <div className="pg-boards">
      <h2 className="pg-h">{t({ en: "Your board", fr: "Votre tableau", ar: "لوحتك", da: "اللوحة ديالك" })}</h2>
      <div className="pg-board-grid">
        {boards.map((b) => {
          const r = run(b.spec, today, lang);
          return (
            <article key={b.id} className="pg-card pg-mini">
              <header><h3><bdi>{b.question}</bdi></h3><button type="button" className="ob-x" aria-label={t({ en: `Remove “${b.question}” from the board`, fr: `Retirer « ${b.question} » du tableau`, ar: `إزالة «${b.question}» من اللوحة`, da: `حيّد «${b.question}» من اللوحة` })} onClick={() => onRemove(b.id)}>×</button></header>
              <p className="pg-summary">{r.summary}</p>
              <Chart result={r.result} metric={t(METRIC_LABEL[b.spec.metric])} />
              <button type="button" className="ob-link" onClick={() => onOpen(b.question)}>{t({ en: "Open in Ask", fr: "Ouvrir dans Demander", ar: "افتح في اسأل", da: "حلّ ف سوّل" })} {rtl ? "←" : "→"}</button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Live() {
  const { t, lang } = useI18n();
  const [rows, setRows] = useState<ReturnType<typeof liveEvent>[]>([]);
  const [paused, setPaused] = useState(false);
  const n = useRef(Math.floor(Date.now() / 1000));
  useEffect(() => {
    setRows(Array.from({ length: 10 }, (_, i) => liveEvent(n.current - i)));
  }, []);
  useEffect(() => {
    if (paused) return;
    const iv = setInterval(() => { n.current += 1; setRows((r) => [liveEvent(n.current), ...r].slice(0, 14)); }, 1100);
    return () => clearInterval(iv);
  }, [paused]);
  const counts = rows.reduce<Record<string, number>>((a, r) => ({ ...a, [r.event]: (a[r.event] ?? 0) + 1 }), {});
  return (
    <div className="pg-live">
      <div className="pg-live-head">
        <h2 className="pg-h">{t({ en: "Live events", fr: "Événements en direct", ar: "الأحداث المباشرة", da: "الأحداث المباشرة" })} <span className="pg-live-dot" data-paused={paused || undefined} aria-hidden="true" /></h2>
        <button type="button" className="ob-btn ob-btn-ghost ob-btn-sm" onClick={() => setPaused((p) => !p)}>{paused ? t({ en: "Resume", fr: "Reprendre", ar: "استئناف", da: "كمّل" }) : t({ en: "Pause", fr: "Pause", ar: "إيقاف مؤقت", da: "وقّف شوية" })}</button>
      </div>
      <p className="ob-muted">{t({ en: "Events arrive here within seconds of being sent, before they reach charts.", fr: "Les événements arrivent ici quelques secondes après leur envoi, avant d’atteindre les graphiques.", ar: "تصل الأحداث إلى هنا خلال ثوانٍ من إرسالها، قبل أن تصل إلى الرسوم البيانية.", da: "الأحداث كيوصلو هنا فثواني من بعد ما يتصيفطو، قبل ما يوصلو للمبيانات." })}</p>
      <div className="pg-live-chips" dir="ltr">{Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([e, c]) => <span key={e}>{e} <b>{c}</b></span>)}</div>
      <div className="ob-table-wrap">
        <table className="ob-table pg-live-table">
          <thead><tr><th scope="col">{t({ en: "Event", fr: "Événement", ar: "الحدث", da: "الحدث" })}</th><th scope="col">{t({ en: "User", fr: "Utilisateur", ar: "المستخدم", da: "المستعمل" })}</th><th scope="col">{t({ en: "Plan", fr: "Offre", ar: "الخطة", da: "الباقة" })}</th><th scope="col">{t({ en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" })}</th><th scope="col">{t({ en: "Device", fr: "Appareil", ar: "الجهاز", da: "الجهاز" })}</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.id}><td className="ob-mono" dir="ltr">{r.event}</td><td className="ob-mono" dir="ltr">{r.user}</td><td>{segLabel(r.plan, lang)}</td><td>{segLabel(r.country, lang)}</td><td>{segLabel(r.device, lang)}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

const DEFS: [string, Tx, string][] = [
  ["activation", { en: "Created a project and invited a teammate within 7 days of signing up", fr: "A créé un projet et invité un coéquipier dans les 7 jours suivant l’inscription", ar: "أنشأ مشروعًا ودعا زميلًا خلال 7 أيام من التسجيل", da: "دار مشروع وعرض على زميل ف 7 أيام من التسجيل" }, "steps: [signed_up, created_project, invited_teammate]\nwindow: 7d"],
  ["weekly_active_users", { en: "Users with at least one task or comment in the week", fr: "Utilisateurs avec au moins une tâche ou un commentaire dans la semaine", ar: "المستخدمون الذين لديهم مهمة أو تعليق واحد على الأقل خلال الأسبوع", da: "المستعملين اللي دارو على الأقل مهمة ولا تعليق فالسيمانة" }, "events: [created_task, commented]\nperiod: week"],
  ["retention_w4", { en: "Share of a signup cohort still active in its fourth week", fr: "Part d’une cohorte d’inscrits encore active en quatrième semaine", ar: "نسبة مجموعة التسجيل التي ما زالت نشطة في أسبوعها الرابع", da: "النسبة ديال المجموعة ديال التسجيل اللي باقية نشيطة فالسيمانة الرابعة" }, "cohort: signed_up\nactive: weekly_active_users\nweek: 4"],
  ["paid_conversion", { en: "Signups who upgraded to Pro or Business within 30 days", fr: "Inscrits passés à Pro ou Business dans les 30 jours", ar: "المسجّلون الذين ترقّوا إلى Pro أو Business خلال 30 يومًا", da: "المسجلين اللي طلعو ل Pro ولا Business ف 30 يوم" }, "steps: [signed_up, upgraded_plan]\nwindow: 30d"],
];
function Metrics() {
  const { t } = useI18n();
  return (
    <div className="pg-metrics">
      <h2 className="pg-h">{t({ en: "Metrics", fr: "Métriques", ar: "المقاييس", da: "المقاييس" })}</h2>
      <p className="ob-muted">{t({ en: "Definitions every question in this workspace uses. Owners edit them; everyone else reads them.", fr: "Les définitions qu’utilise chaque question de cet espace. Les responsables les modifient ; les autres les lisent.", ar: "التعريفات التي يستعملها كل سؤال في مساحة العمل هذه. يعدّلها المسؤولون، ويقرؤها الجميع.", da: "التعريفات اللي كيستعمل كل سؤال فهاد المساحة. المسؤولين كيبدلوهم؛ والباقي كيقراهم." })}</p>
      <ul>{DEFS.map(([k, d, y]) => <li key={k} className="pg-card"><p className="ob-mono pg-metric-k" dir="ltr">{k}</p><p>{t(d)}</p><pre className="pg-sql" dir="ltr"><code>{highlight(y, "yaml")}</code></pre><p className="ob-muted ob-small">{t({ en: "Owner: growth team · version 3", fr: "Responsable : équipe croissance · version 3", ar: "المسؤول: فريق النمو · الإصدار 3", da: "المسؤول: فريق النمو · النسخة 3" })}</p></li>)}</ul>
    </div>
  );
}
