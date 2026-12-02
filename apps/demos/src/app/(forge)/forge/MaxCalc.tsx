"use client";
import { useId, useMemo, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { BASE, arrow, iso, liftName } from "./data";
import { useForge } from "./ui";

type Unit = "kg" | "lb";
/** A plate, with its real diameter and thickness in millimetres so the bar can be drawn to scale. */
type Plate = { w: number; d: number; t: number; fill: string; ink: string };

const RED = "#d5271e", BLUE = "#1d54c8", YELLOW = "#f6c915", GREEN = "#1f8a48", WHITE = "#f1efe9", STEEL = "#aeb2b7";
const KIT: Record<Unit, { bar: number; step: number; min: number; max: number; plates: Plate[] }> = {
  kg: { bar: 20, step: 2.5, min: 20, max: 300, plates: [
    { w: 25, d: 450, t: 62, fill: RED, ink: "#fff" }, { w: 20, d: 450, t: 53, fill: BLUE, ink: "#fff" }, { w: 15, d: 450, t: 41, fill: YELLOW, ink: "#161300" }, { w: 10, d: 450, t: 31, fill: GREEN, ink: "#fff" },
    { w: 5, d: 230, t: 26, fill: WHITE, ink: "#161300" }, { w: 2.5, d: 210, t: 19, fill: RED, ink: "#fff" }, { w: 1.25, d: 160, t: 14, fill: STEEL, ink: "#161300" },
  ] },
  lb: { bar: 45, step: 5, min: 45, max: 660, plates: [
    { w: 45, d: 450, t: 54, fill: BLUE, ink: "#fff" }, { w: 35, d: 450, t: 44, fill: YELLOW, ink: "#161300" }, { w: 25, d: 450, t: 34, fill: GREEN, ink: "#fff" }, { w: 10, d: 450, t: 22, fill: WHITE, ink: "#161300" },
    { w: 5, d: 200, t: 20, fill: STEEL, ink: "#161300" }, { w: 2.5, d: 160, t: 14, fill: STEEL, ink: "#161300" },
  ] },
};
const LIFTS = ["Back squat", "Bench press", "Deadlift"] as const;
/** Sets and reps a coach would usually write next to a percentage. */
const SCHEME: [min: number, sets: string, note: Tx][] = [
  [100, "1 × 1", { en: "Test day", fr: "Jour de test", ar: "يوم الاختبار", da: "نهار الاختبار" }], [95, "3 × 1", { en: "Heavy singles", fr: "Simples lourds", ar: "تكرارات فردية ثقيلة", da: "مرة وحدة تقيلة" }], [90, "4 × 2", { en: "Doubles", fr: "Doublés", ar: "تكراران", da: "جوج مرات" }], [85, "5 × 3", { en: "Triples", fr: "Triplés", ar: "ثلاثة تكرارات", da: "تلت مرات" }],
  [80, "4 × 4", { en: "Fours", fr: "Séries de quatre", ar: "أربعة تكرارات", da: "ربع مرات" }], [75, "5 × 5", { en: "Fives", fr: "Séries de cinq", ar: "خمسة تكرارات", da: "خمس مرات" }], [65, "4 × 6", { en: "Volume", fr: "Volume", ar: "حجم تدريبي", da: "الحجم" }], [0, "3 × 8", { en: "Technique", fr: "Technique", ar: "التقنية", da: "التقنية" }],
];
const RAMP: [pct: number, reps: number][] = [[40, 5], [60, 3], [75, 2], [85, 1]];

const snap = (n: number, step: number) => Math.round(n / step) * step;
function loadFor(total: number, unit: Unit) {
  const k = KIT[unit];
  let side = Math.max(0, (total - k.bar) / 2);
  const out: Plate[] = [];
  for (const p of k.plates) while (side >= p.w - 1e-9) { out.push(p); side -= p.w; }
  return out;
}
const perSide = (plates: Plate[], empty: string) => (plates.length ? plates.map((p) => p.w).join(" + ") : empty);

/** Estimated one-rep max (Epley), the working weight for a chosen percentage, the warm-up ladder to get there and the bar loaded to scale. */
export function MaxCalc() {
  const i = useI18n();
  const { t } = i;
  const uid = useId().replace(/:/g, "");
  const [lift, setLift] = useState<(typeof LIFTS)[number]>("Back squat");
  const [unit, setUnit] = useState<Unit>("kg");
  const [weight, setWeight] = useState(100);
  const [reps, setReps] = useState(5);
  const [pct, setPct] = useState(85);
  const [pick, setPick] = useState<number | null>(null);
  const { prs, setPrs } = useForge();
  const [saved, setSaved] = useState(false);
  const k = KIT[unit];

  const r = useMemo(() => {
    const oneRm = reps === 1 ? weight : weight * (1 + reps / 30);
    const target = Math.max(k.bar, snap((oneRm * pct) / 100, k.step));
    const scheme = SCHEME.find((s) => pct >= s[0])!;
    const rungs: { label: string; w: number; reps: string; plates: Plate[]; work?: boolean }[] = [];
    const add = (label: string, w: number, n: number) => { if (w < target && !rungs.some((x) => x.w === w)) rungs.push({ label, w, reps: `1 × ${n}`, plates: loadFor(w, unit) }); };
    add(t({ en: "Bar", fr: "Barre", ar: "البار", da: "البار" }), k.bar, 10);
    for (const [p, n] of RAMP) add(`${p}%`, Math.max(k.bar, snap((target * p) / 100, k.step)), n);
    rungs.push({ label: t({ en: "Work", fr: "Travail", ar: "العمل", da: "الخدمة" }), w: target, reps: scheme[1], plates: loadFor(target, unit), work: true });
    return { oneRm: Math.round(oneRm), target, scheme, rungs };
  }, [weight, reps, pct, unit, k, t]);

  const shown = r.rungs[pick ?? r.rungs.length - 1] ?? r.rungs[r.rungs.length - 1];
  const empty = t({ en: "empty bar", fr: "barre à vide", ar: "البار فارغ", da: "البار خاوي" });
  const less = t({ en: "Less", fr: "Moins", ar: "أقل", da: "قل" });
  const more = t({ en: "More", fr: "Plus", ar: "أكثر", da: "كثر" });
  const touch = () => { setPick(null); setSaved(false); };
  function switchUnit(u: Unit) {
    if (u === unit) return;
    const next = KIT[u];
    setWeight(Math.min(next.max, Math.max(next.min, snap(u === "lb" ? weight * 2.2046 : weight / 2.2046, next.step))));
    setUnit(u); touch();
  }
  function save() {
    const today = iso(new Date());
    setPrs([...prs.filter((x) => !(x.lift === lift && x.date === today)), { lift, oneRm: r.oneRm, date: today, unit }]);
    setSaved(true);
  }

  return (
    <section className="fg-max" id="max" aria-labelledby="fg-max-h">
      <header className="fg-max-head">
        <p className="fg-k"><span>02</span> {t({ en: "The calculator", fr: "Le calculateur", ar: "الحاسبة", da: "الحاسبة" })}</p>
        <h2 id="fg-max-h">{t({ en: <>KNOW YOUR <span>MAX</span></>, fr: <>CONNAISSEZ VOTRE <span>MAX</span></>, ar: <>اعرف <span>أقصى رفعة</span> لك</>, da: <>عرف <span>الماكس</span> ديالك</> })}</h2>
        <p className="fg-max-lead">{t({ en: "Enter a set you did recently. You get an estimated one-rep max, today's working weight, the warm-up sets that lead to it and the bar loaded plate by plate.", fr: "Saisissez une série faite récemment. Vous obtenez une estimation de votre maximum sur une répétition, la charge de travail du jour, les séries d’échauffement pour y arriver et la barre chargée disque par disque.", ar: "أدخل مجموعة أدّيتها مؤخرًا. ستحصل على تقدير لأقصى رفعة لمرة واحدة، ووزن عمل اليوم، ومجموعات الإحماء التي توصلك إليه، والبار محمّلًا قرصًا بقرص.", da: "دخّل سيري درتيها قريب. غادي تاخد تقدير ديال الماكس ديالك ف مرة وحدة، الوزن ديال الخدمة ديال اليوم، السيريات ديال التسخين اللي كيوصلوك ليه، والبار معمّر صيكة بصيكة." })}</p>
      </header>

      <div className="fg-max-body">
        <div className="fg-stage" role="img" aria-label={t({ en: `${shown.w} ${unit} on the bar. Each side: ${perSide(shown.plates, empty)}.`, fr: `${shown.w} ${unit} sur la barre. De chaque côté : ${perSide(shown.plates, empty)}.`, ar: `${shown.w} ${unit} على البار. على كل جانب: ${perSide(shown.plates, empty)}.`, da: `${shown.w} ${unit} ف البار. ف كل جهة: ${perSide(shown.plates, empty)}.` })}>
          <p className="fg-stage-now"><span>{t({ en: "On the bar", fr: "Sur la barre", ar: "على البار", da: "ف البار" })}</span><b dir="ltr">{shown.w}<i>{unit}</i></b><span>{shown.work ? t({ en: `Working sets, ${r.scheme[1]}`, fr: `Séries de travail, ${r.scheme[1]}`, ar: `مجموعات العمل، ${r.scheme[1]}`, da: `سيريات الخدمة، ${r.scheme[1]}` }) : t({ en: `Warm-up, ${shown.reps}`, fr: `Échauffement, ${shown.reps}`, ar: `إحماء، ${shown.reps}`, da: `تسخين، ${shown.reps}` })}</span></p>
          <Barbell plates={shown.plates} uid={`${uid}f`} />
          <Barbell plates={shown.plates} uid={`${uid}h`} half />
          <p className="fg-stage-dim"><span>{t({ en: `${unit === "kg" ? "20 kg bar" : "45 lb bar"} · 2,200 mm · drawn to scale`, fr: `Barre de ${unit === "kg" ? "20 kg" : "45 lb"} · 2 200 mm · à l’échelle`, ar: `بار ${unit === "kg" ? "20 kg" : "45 lb"} · 2,200 مم · مرسوم بمقياس`, da: `بار ديال ${unit === "kg" ? "20 kg" : "45 lb"} · 2200 ملم · مرسوم بالقياس` })}</span><span className="fg-stage-half">{t({ en: "One side shown", fr: "Un seul côté représenté", ar: "يظهر جانب واحد", da: "باينة غير جهة وحدة" })}</span><span>{t({ en: "Per side:", fr: "Par côté :", ar: "لكل جانب:", da: "ف كل جهة:" })} {perSide(shown.plates, empty)}{shown.plates.length ? ` ${unit}` : ""}</span></p>
        </div>

        <form className="fg-max-form" onSubmit={(e) => e.preventDefault()}>
          <fieldset className="fg-seg">
            <legend>{t({ en: "Lift", fr: "Mouvement", ar: "الرفعة", da: "الرفعة" })}</legend>
            {LIFTS.map((l) => <label key={l}><input type="radio" name={`${uid}-lift`} checked={lift === l} onChange={() => { setLift(l); setSaved(false); }} /><span>{liftName(i, l)}</span></label>)}
          </fieldset>
          <div className="fg-max-row">
            <Num id={`${uid}-w`} label={t({ en: "Weight lifted", fr: "Charge soulevée", ar: "الوزن المرفوع", da: "الوزن اللي هزيتي" })} less={less} more={more} unit={unit} value={weight} step={k.step} min={k.min} max={k.max} set={(n) => { setWeight(n); touch(); }} />
            <Num id={`${uid}-r`} label={t({ en: "Reps", fr: "Répétitions", ar: "التكرارات", da: "المرات" })} less={less} more={more} value={reps} step={1} min={1} max={12} set={(n) => { setReps(n); touch(); }} />
          </div>
          <fieldset className="fg-seg fg-seg-unit">
            <legend>{t({ en: "Units", fr: "Unités", ar: "الوحدات", da: "الوحدات" })}</legend>
            {(["kg", "lb"] as const).map((u) => <label key={u}><input type="radio" name={`${uid}-unit`} checked={unit === u} onChange={() => switchUnit(u)} /><span>{u}</span></label>)}
          </fieldset>
          <label className="fg-max-pct" htmlFor={`${uid}-p`}>
            <span>{t({ en: "Working sets at", fr: "Séries de travail à", ar: "مجموعات العمل عند", da: "سيريات الخدمة ب" })} <b dir="ltr">{pct}%</b><em>{t(r.scheme[2])} · {r.scheme[1]}</em></span>
            <input id={`${uid}-p`} type="range" min={50} max={100} step={5} value={pct} onChange={(e) => { setPct(Number(e.target.value)); touch(); }} style={{ ["--v" as string]: `${((pct - 50) / 50) * 100}%` }} />
            <span className="fg-max-ticks" aria-hidden="true">{[50, 60, 70, 80, 90, 100].map((t) => <i key={t}>{t}</i>)}</span>
          </label>
        </form>

        <div className="fg-max-out">
          <p className="fg-max-num"><small>{t({ en: "Estimated one-rep max", fr: "Maximum estimé sur une répétition", ar: "أقصى رفعة تقديرية لمرة واحدة", da: "الماكس التقريبي ف مرة وحدة" })} · {liftName(i, lift)}</small><b className="fg-hz" dir="ltr">{r.oneRm}<i>{unit}</i></b></p>
          <p className="fg-max-num"><small>{t({ en: "Working weight at", fr: "Charge de travail à", ar: "وزن العمل عند", da: "وزن الخدمة ب" })} <span dir="ltr">{pct}%</span></small><b dir="ltr">{r.target}<i>{unit}</i></b></p>
          <p className="fg-max-how">{t({ en: `Epley formula: weight × (1 + reps ÷ 30), rounded to what you can load with ${unit === "kg" ? "2.5 kg" : "5 lb"} jumps. Good to about ten reps; past that, test it with a coach.`, fr: `Formule d’Epley : charge × (1 + répétitions ÷ 30), arrondie à ce que l’on peut charger par paliers de ${unit === "kg" ? "2,5 kg" : "5 lb"}. Fiable jusqu’à une dizaine de répétitions ; au-delà, testez avec un coach.`, ar: `معادلة إبلي: الوزن × (1 + التكرارات ÷ 30)، مقرّبة إلى ما يمكن تحميله بزيادات ${unit === "kg" ? "2.5 kg" : "5 lb"}. دقيقة حتى نحو عشرة تكرارات؛ وبعد ذلك اختبرها مع مدرّب.`, da: `المعادلة ديال Epley: الوزن × (1 + المرات ÷ 30)، مقرّبة لداكشي اللي تقدر تعمّر بزيادة ${unit === "kg" ? "2.5 kg" : "5 lb"}. مزيانة حتى لشي عشرة د المرات؛ من بعد، جربها مع الكوتش.` })}</p>
          <div className="fg-max-save">
            <button type="button" className="fg-btn fg-btn-sm" onClick={save}>{t({ en: "Save to my log", fr: "Enregistrer dans mon carnet", ar: "احفظ في سجلّي", da: "حفظ ف السجل ديالي" })}</button>
            <span role="status">{saved && <>{t({ en: "Saved.", fr: "Enregistré.", ar: "تم الحفظ.", da: "تحفظ." })} <Link href={`${BASE}/account#log`}>{t({ en: "See your log", fr: "Voir votre carnet", ar: "اعرض سجلّك", da: "شوف السجل ديالك" })} <span aria-hidden="true">{arrow(i)}</span></Link></>}</span>
          </div>
          <p className="fg-sr" aria-live="polite">{t({ en: `Estimated one-rep max ${r.oneRm} ${unit}. Working weight ${r.target} ${unit} at ${pct} percent.`, fr: `Maximum estimé ${r.oneRm} ${unit}. Charge de travail ${r.target} ${unit} à ${pct} %.`, ar: `أقصى رفعة تقديرية ${r.oneRm} ${unit}. وزن العمل ${r.target} ${unit} عند ${pct}٪.`, da: `الماكس التقريبي ${r.oneRm} ${unit}. وزن الخدمة ${r.target} ${unit} ب${pct}٪.` })}</p>
        </div>

        <fieldset className="fg-ladder">
          <legend>{t({ en: "Warm-up ladder", fr: "Échelle d’échauffement", ar: "سلّم الإحماء", da: "الدروج ديال التسخين" })} <span>{t({ en: "Pick a set to load it on the bar", fr: "Choisissez une série pour la charger sur la barre", ar: "اختر مجموعة لتحمّلها على البار", da: "ختار سيري باش تعمّرها ف البار" })}</span></legend>
          <div className="fg-ladder-head" aria-hidden="true"><span>{t({ en: "Set", fr: "Série", ar: "المجموعة", da: "السيري" })}</span><span>{t({ en: "Load", fr: "Charge", ar: "الحمل", da: "الوزن" })}</span><span>{t({ en: "Reps", fr: "Rép.", ar: "التكرارات", da: "المرات" })}</span><span>{t({ en: "Per side", fr: "Par côté", ar: "لكل جانب", da: "ف كل جهة" })}</span></div>
          {r.rungs.map((g, i) => (
            <label key={`${g.label}-${g.w}`} className="fg-rung" data-work={g.work || undefined}>
              <input type="radio" name={`${uid}-rung`} checked={(pick ?? r.rungs.length - 1) === i} onChange={() => setPick(i)} />
              <span className="fg-rung-k">{g.label}</span>
              <span className="fg-rung-w" dir="ltr">{g.w}<i>{unit}</i></span>
              <span className="fg-rung-r" dir="ltr">{g.reps}</span>
              <span className="fg-rung-p">{g.plates.length ? g.plates.map((p, j) => <i key={j} style={{ background: p.fill, color: p.ink }}>{p.w}</i>) : <em>{t({ en: "Empty bar", fr: "Barre à vide", ar: "البار فارغ", da: "البار خاوي" })}</em>}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );
}

/** A number field with step buttons. Arrow keys, typing and the buttons all work; the value is clamped and snapped on blur. */
function Num({ id, label, unit, value, step, min, max, set, less, more }: { id: string; label: string; unit?: string; value: number; step: number; min: number; max: number; set: (n: number) => void; less: string; more: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, snap(n, step)));
  return (
    <div className="fg-num">
      <label htmlFor={id}>{label}{unit && <i> · {unit}</i>}</label>
      <div>
        <button type="button" aria-label={`${less}: ${label}`} onClick={() => set(clamp(value - step))} disabled={value <= min}>−</button>
        <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={draft ?? value}
          onChange={(e) => { setDraft(e.target.value); const n = Number(e.target.value); if (e.target.value !== "" && Number.isFinite(n) && n >= min && n <= max) set(n); }}
          onBlur={() => { if (draft !== null) { const n = Number(draft); set(clamp(Number.isFinite(n) && draft !== "" ? n : value)); setDraft(null); } }} />
        <button type="button" aria-label={`${more}: ${label}`} onClick={() => set(clamp(value + step))} disabled={value >= max}>+</button>
      </div>
    </div>
  );
}

/* Bar geometry in millimetres: 2,200 long, 415 sleeves, 30 collars, 28 shaft, 50 sleeve. */
const L = 2200, SLEEVE = 415, COLLAR = 30;
function Barbell({ plates, uid, half }: { plates: Plate[]; uid: string; half?: boolean }) {
  const total = plates.reduce((n, p) => n + p.t + 3, 0);
  const squeeze = Math.min(1, (SLEEVE - 12) / Math.max(1, total));
  let off = 0;
  const placed = plates.map((p, i) => { const t = p.t * squeeze; const x = off; off += t + 3 * squeeze; return { p, t, x, i }; });
  const side = (dir: 1 | -1) => placed.map(({ p, t, x, i }) => {
    const left = dir === 1 ? L - SLEEVE + x : SLEEVE - x - t;
    return (
      <g key={`${dir}-${i}-${p.w}`} className="fg-pl" style={{ ["--i" as string]: i, ["--dir" as string]: dir }}>
        <rect x={left} y={-p.d / 2} width={t} height={p.d} rx={Math.min(9, t / 3)} fill={p.fill} />
        <rect x={left} y={-p.d / 2} width={t} height={p.d} rx={Math.min(9, t / 3)} fill={`url(#${uid}-round)`} />
        {p.d > 300 && <rect x={left + t / 2 - 1} y={-p.d / 2 + 10} width={2} height={p.d - 20} fill="rgba(0,0,0,.22)" />}
      </g>
    );
  });
  return (
    <svg className={half ? "fg-barbell fg-barbell-half" : "fg-barbell"} viewBox={half ? "1060 -240 1170 480" : "-30 -240 2260 480"} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f4f4" /><stop offset=".45" stopColor="#b9bcc0" /><stop offset="1" stopColor="#6c6f73" /></linearGradient>
        <linearGradient id={`${uid}-round`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset=".16" stopColor="#fff" stopOpacity="0" /><stop offset=".6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".42" /></linearGradient>
        <pattern id={`${uid}-knurl`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#8e9195" /><path d="M0 0h9M0 0v9" stroke="#5c5f63" strokeWidth="2.4" /></pattern>
      </defs>
      <line x1="-30" x2={L + 30} y1="232" y2="232" stroke="rgba(242,240,234,.16)" strokeWidth="2" />
      <rect x={SLEEVE + COLLAR} y="-14" width={L - 2 * (SLEEVE + COLLAR)} height="28" fill={`url(#${uid}-steel)`} />
      {[[520, 330], [1040, 120], [1350, 330]].map(([x, w]) => <rect key={x} x={x} y="-14" width={w} height="28" fill={`url(#${uid}-knurl)`} opacity=".9" />)}
      {[695, 1505].map((x) => <rect key={x} x={x - 4} y="-14" width="8" height="28" fill="#d9dbde" />)}
      <rect x={SLEEVE + COLLAR} y="-14" width={L - 2 * (SLEEVE + COLLAR)} height="28" fill={`url(#${uid}-round)`} />
      {[0, L - SLEEVE].map((x) => <g key={x}><rect x={x} y="-25" width={SLEEVE} height="50" rx="4" fill={`url(#${uid}-steel)`} /><rect x={x === 0 ? 0 : L - 14} y="-25" width="14" height="50" rx="4" fill="#6c6f73" /></g>)}
      {[SLEEVE, L - SLEEVE - COLLAR].map((x) => <rect key={x} x={x} y="-40" width={COLLAR} height="80" rx="5" fill={`url(#${uid}-steel)`} stroke="#55585c" strokeWidth="2" />)}
      {side(-1)}{side(1)}
    </svg>
  );
}
