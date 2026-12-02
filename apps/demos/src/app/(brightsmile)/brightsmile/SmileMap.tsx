"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { BASE, fromNum, fromText, mins, ppoText, priceText, treatmentById } from "./data";

type Kind = "m3" | "m2" | "m1" | "p2" | "p1" | "c" | "i2" | "i1";
type Arch = "upper" | "lower";
type Tooth = { n: number; arch: Arch; idx: number; kind: Kind; x: number; y: number; rot: number; w: number; d: number };

/** Sixteen teeth per arch, from the patient's right (the viewer's left) round to the patient's left. */
const ORDER: Kind[] = ["m3", "m2", "m1", "p2", "p1", "c", "i2", "i1", "i1", "i2", "c", "p1", "p2", "m1", "m2", "m3"];
const KIND: Record<Kind, Tx> = {
  m3: { en: "wisdom tooth", fr: "dent de sagesse", ar: "ضرس العقل", da: "ضرسة العقل" },
  m2: { en: "second molar", fr: "deuxième molaire", ar: "الضرس الثاني", da: "الضرسة التانية" },
  m1: { en: "first molar", fr: "première molaire", ar: "الضرس الأول", da: "الضرسة اللولة" },
  p2: { en: "second premolar", fr: "deuxième prémolaire", ar: "الضاحك الثاني", da: "الضريسة التانية" },
  p1: { en: "first premolar", fr: "première prémolaire", ar: "الضاحك الأول", da: "الضريسة اللولة" },
  c: { en: "canine", fr: "canine", ar: "الناب", da: "الناب" },
  i2: { en: "lateral incisor", fr: "incisive latérale", ar: "القاطع الجانبي", da: "السنة ديال الجنب" },
  i1: { en: "central incisor", fr: "incisive centrale", ar: "القاطع المركزي", da: "السنة ديال الوسط" },
};
/** Width along the arch and depth across it, in drawing units, for upper and lower teeth. */
const UP: Record<Kind, [number, number]> = { m3: [25, 26], m2: [28, 29], m1: [30, 30], p2: [20, 26], p1: [20, 26], c: [21, 23], i2: [18, 16], i1: [23, 17] };
const LO: Record<Kind, [number, number]> = { m3: [26, 25], m2: [29, 27], m1: [31, 28], p2: [20, 23], p1: [19, 22], c: [18, 20], i2: [15, 15], i1: [14, 14] };
const r = (n: number) => Math.round(n * 100) / 100;

/** A tooth's name as two lines: "Upper right" / "first molar" in English; the kind first in French, Arabic and Darija. */
function toothName(t: (v: Tx) => string, lang: string, x: Tooth): [string, string] {
  const upper = x.arch === "upper", right = x.idx < 8;
  const kind = t(KIND[x.kind]);
  const where = t({
    en: `${upper ? "Upper" : "Lower"} ${right ? "right" : "left"}`,
    fr: `${upper ? "en haut" : "en bas"} à ${right ? "droite" : "gauche"}`,
    ar: `${upper ? "العلوي" : "السفلي"} ${right ? "الأيمن" : "الأيسر"}`,
    da: `${upper ? "الفوق" : "التحت"} على ${right ? "اليمين" : "اليسار"}`,
  });
  if (lang === "en") return [where, kind];
  return [lang === "fr" ? kind.charAt(0).toUpperCase() + kind.slice(1) : kind, where];
}

/** Set the teeth edge to edge along half an ellipse, scaled so the row fills the arch exactly. */
function layout(arch: Arch, cx: number, cy: number, rx: number, ry: number, sizes: Record<Kind, [number, number]>) {
  const N = 240;
  const pts: [number, number, number][] = [];
  let len = 0;
  for (let i = 0; i <= N; i++) {
    const a = Math.PI - (Math.PI * i) / N;
    const x = cx + rx * Math.cos(a);
    const y = arch === "upper" ? cy - ry * Math.sin(a) : cy + ry * Math.sin(a);
    if (i) len += Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]);
    pts.push([x, y, len]);
  }
  const gap = 1.8;
  const k = len / (ORDER.reduce((s, kind) => s + sizes[kind][0], 0) + gap * 15);
  let s = 0;
  const teeth: Tooth[] = ORDER.map((kind, idx) => {
    const w = sizes[kind][0] * k;
    const mid = s + w / 2;
    s += w + gap * k;
    let j = 1;
    while (j < N && pts[j][2] < mid) j++;
    const [x0, y0, l0] = pts[j - 1];
    const [x1, y1, l1] = pts[j];
    const f = (mid - l0) / (l1 - l0 || 1);
    return {
      n: arch === "upper" ? idx + 1 : 32 - idx, arch, idx, kind,
      x: r(x0 + (x1 - x0) * f), y: r(y0 + (y1 - y0) * f), rot: r((Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI), w: r(w), d: r(sizes[kind][1] * k),
    };
  });
  const gum = pts.filter((_, i) => i % 6 === 0).map(([x, y], i) => `${i ? "L" : "M"}${r(x)} ${r(y)}`).join("");
  return { teeth, gum, band: r(34 * k) };
}

const UPPER = layout("upper", 210, 200, 132, 165, UP);
const LOWER = layout("lower", 210, 262, 120, 150, LO);
const TEETH = [...UPPER.teeth, ...LOWER.teeth].sort((a, b) => a.n - b.n);

const ISSUES: { id: string; book: string; label: Tx; care: Tx; note: Tx }[] = [
  { id: "cold", book: "checkup", label: { en: "It hurts with cold or sweet", fr: "Elle fait mal au froid ou au sucré", ar: "تؤلمني مع البارد أو الحلو", da: "كتضرني مع البارد ولا الحلو" }, care: { en: "A checkup first", fr: "D’abord un bilan", ar: "فحص أولًا", da: "فحص هو اللول" }, note: { en: "Sensitivity has several causes. A checkup finds which one before anyone suggests treatment.", fr: "La sensibilité a plusieurs causes. Un bilan trouve laquelle avant qu’on vous propose un soin.", ar: "للحساسية أسباب عدة، والفحص يحدّد السبب قبل أن يقترح أحد أي علاج.", da: "الحساسية عندها بزاف ديال الأسباب. الفحص كيلقى شكون فيهم قبل ما يقترح عليك شي واحد علاج." } },
  { id: "ache", book: "emergency", label: { en: "It aches or throbs", fr: "Elle lance ou fait mal", ar: "تؤلمني أو تنبض", da: "كتوجعني ولا كتنبض" }, care: { en: "An emergency visit", fr: "Une consultation d’urgence", ar: "زيارة طارئة", da: "زيارة مستعجلة" }, note: { en: "Pain that lingers or wakes you should be seen soon. We hold same-day times every morning.", fr: "Une douleur qui dure ou vous réveille doit être vue rapidement. Nous gardons chaque matin des créneaux pour le jour même.", ar: "الألم الذي يستمر أو يوقظك من النوم يجب فحصه قريبًا. نحتفظ كل صباح بمواعيد في اليوم نفسه.", da: "الوجع اللي كيبقى ولا كيفيّقك خاصو يتشاف دغيا. كنحضيو كل صباح مواعيد لنفس النهار." } },
  { id: "chipped", book: "fillings", label: { en: "It is chipped", fr: "Elle est ébréchée", ar: "مكسور منها جزء", da: "تهرسات منها شقفة" }, care: { en: "Bonding, a tooth-coloured filling", fr: "Un collage, une obturation couleur dent", ar: "ترميم بحشوة بلون السن", da: "ترميم بحشوة بلون السنة" }, note: { en: "Small chips are usually shaped and polished in a single visit.", fr: "Les petits éclats sont en général modelés et polis en une seule visite.", ar: "الكسور الصغيرة تُشكَّل وتُلمَّع عادةً في زيارة واحدة.", da: "التهريسات الصغار غالبا كيتشكلو ويتلمّعو ف زيارة وحدة." } },
  { id: "dark", book: "whitening", label: { en: "It looks darker", fr: "Elle paraît plus foncée", ar: "تبدو أغمق", da: "باينة كحلة شوية" }, care: { en: "Whitening, after a quick check", fr: "Un blanchiment, après un rapide contrôle", ar: "تبييض بعد فحص سريع", da: "تبييض، من بعد تشييك سريع" }, note: { en: "A single dark tooth is checked first. Whitening suits teeth that are healthy underneath.", fr: "Une dent foncée isolée est d’abord vérifiée. Le blanchiment convient aux dents saines en profondeur.", ar: "السن الداكنة وحدها تُفحص أولًا، فالتبييض يناسب الأسنان السليمة من الداخل.", da: "السنة الكحلة بوحدها كتتشاف هي اللولة. التبييض مزيان للسنان اللي صحاح من لداخل." } },
  { id: "gap", book: "aligners", label: { en: "It is crooked or gapped", fr: "Elle est de travers ou espacée", ar: "معوجّة أو بينها فراغ", da: "معوّجة ولا فيها فراغ" }, care: { en: "A clear aligner consultation", fr: "Une consultation pour aligneurs", ar: "استشارة للمقوّمات الشفافة", da: "استشارة ديال التقويم الشفاف" }, note: { en: "A free 3D scan shows what is possible and roughly how long it would take.", fr: "Un scan 3D gratuit montre ce qui est possible et combien de temps cela prendrait environ.", ar: "مسح ثلاثي الأبعاد مجاني يبيّن ما هو ممكن والمدة التقريبية.", da: "سكانير 3D بلاش كيبيّن شنو ممكن وشحال تقريبا غادي ياخد." } },
  { id: "missing", book: "implants", label: { en: "It is missing", fr: "Elle manque", ar: "مفقودة", da: "ناقصة" }, care: { en: "An implant consultation", fr: "Une consultation implant", ar: "استشارة للزراعة", da: "استشارة ديال الزرعة" }, note: { en: "We talk through an implant, a bridge or leaving the space, with a price for each.", fr: "Nous parlons implant, bridge ou laisser l’espace, avec un prix pour chaque option.", ar: "نناقش الزرعة أو الجسر أو ترك الفراغ، مع سعر لكل خيار.", da: "كنهضرو على الزرعة، البونت ولا نخليو الفراغ، مع الثمن ديال كل واحد." } },
];

/** Outline and biting-surface detail for one tooth, drawn around its own centre. */
function shape(t: Tooth) {
  const { w, d, kind } = t;
  const m = Math.min(w, d);
  const molar = kind[0] === "m";
  const rx = r(m * (molar ? 0.3 : kind[0] === "p" || kind === "c" ? 0.46 : 0.4));
  // molars carry two curved fissures, premolars one shallow groove; front teeth are left smooth
  const groove = molar
    ? `M${r(-w * 0.24)} ${r(-d * 0.2)}Q0 ${r(d * 0.05)} ${r(w * 0.24)} ${r(-d * 0.2)}M${r(-w * 0.24)} ${r(d * 0.2)}Q0 ${r(-d * 0.05)} ${r(w * 0.24)} ${r(d * 0.2)}`
    : kind[0] === "p" ? `M${r(-w * 0.2)} ${r(-d * 0.05)}Q0 ${r(d * 0.13)} ${r(w * 0.2)} ${r(-d * 0.05)}` : "";
  return { rx, groove };
}

/**
 * The mouth chart: tap or arrow through both arches, say what you notice, and see the likely visit with its price.
 * The chart is anatomical, so it is never mirrored; in Arabic and Darija the arrow keys still follow the drawing.
 */
export function SmileMap() {
  const i18n = useI18n();
  const { t, lang } = i18n;
  const lower = (v: string) => (lang === "en" || lang === "fr" ? v.toLowerCase() : v);
  const [n, setN] = useState(8);
  const [issue, setIssue] = useState<string>("chipped");
  const refs = useRef<Record<number, SVGGElement | null>>({});
  const tooth = TEETH[n - 1];
  const picked = ISSUES.find((q) => q.id === issue)!;
  const wisdom = tooth.kind === "m3";
  const spare = wisdom && issue === "missing";
  const x = treatmentById(spare ? "checkup" : picked.book)!;
  const care = spare ? t({ en: "Probably nothing at all", fr: "Sans doute rien du tout", ar: "على الأرجح لا شيء", da: "غالبا حتى حاجة" }) : t(picked.care);
  const note = spare ? t({ en: "Many adults never grow all four wisdom teeth. Mention it at your next checkup and we will look at the X-ray together.", fr: "Beaucoup d’adultes n’ont jamais leurs quatre dents de sagesse. Parlez-en à votre prochain bilan et nous regarderons la radio ensemble.", ar: "كثير من البالغين لا تنبت لديهم أضراس العقل الأربعة. اذكر ذلك في فحصك القادم وسننظر في الأشعة معًا.", da: "بزاف ديال الكبار عمرهم ما كيطلعو ليهم ربعة ديال ضراس العقل. قولها ف الفحص الجاي ونشوفو الراديو مع بعض." }) : t(picked.note);
  const [line1, line2] = toothName(t, lang, tooth);
  const full = `${line1} ${line2}`;

  const move = (to: number, focus = true) => {
    const next = Math.min(32, Math.max(1, to));
    setN(next);
    if (focus) requestAnimationFrame(() => refs.current[next]?.focus());
  };
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const upper = tooth.arch === "upper";
    // numbers run left to right on the upper arch and right to left on the lower one
    const step = (dir: 1 | -1) => (upper ? n + dir : n - dir);
    let to: number | null = null;
    if (e.key === "ArrowRight") to = step(1);
    else if (e.key === "ArrowLeft") to = step(-1);
    else if (e.key === "ArrowDown" && upper) to = 33 - n;
    else if (e.key === "ArrowUp" && !upper) to = 33 - n;
    else if (e.key === "Home") to = upper ? 1 : 32;
    else if (e.key === "End") to = upper ? 16 : 17;
    if (to === null || to < 1 || to > 32) return;
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && (to <= 16) !== upper) return;
    e.preventDefault();
    move(to);
  };
  const carry = () => {
    const label = lower(t(picked.label));
    try { sessionStorage.setItem("bs-note", t({ en: `${full} (tooth ${tooth.n}): ${label}.`, fr: `${full} (dent ${tooth.n}) : ${label}.`, ar: `${full} (السن ${tooth.n}): ${label}.`, da: `${full} (السنة ${tooth.n}): ${label}.` })); } catch { /* private mode: the note is simply not carried */ }
  };

  const draw = (set: typeof UPPER) => (
    <>
      <path d={set.gum} fill="none" stroke="var(--peach)" strokeWidth={set.band} strokeLinecap="round" strokeLinejoin="round" />
      <path d={set.gum} fill="none" stroke="#ffe9de" strokeWidth={r(set.band * 0.62)} strokeLinecap="round" strokeLinejoin="round" />
      {set.teeth.map((th) => {
        const s = shape(th);
        const on = th.n === n;
        const nm = toothName(t, lang, th).join(" ");
        return (
          <g key={th.n} ref={(el) => { refs.current[th.n] = el; }} className="bs-tooth" role="radio" aria-checked={on} aria-label={t({ en: `Tooth ${th.n}, ${nm.toLowerCase()}`, fr: `Dent ${th.n}, ${nm.toLowerCase()}`, ar: `السن ${th.n}، ${nm}`, da: `السنة ${th.n}، ${nm}` })} tabIndex={on ? 0 : -1}
            transform={`translate(${th.x} ${th.y}) rotate(${th.rot})`} onClick={() => move(th.n, false)} onKeyDown={onKey}>
            <rect className="bs-tooth-hit" x={r(-th.w / 2 - 1)} y={r(-th.d / 2 - 7)} width={r(th.w + 2)} height={r(th.d + 14)} />
            <rect className="bs-tooth-body" x={r(-th.w / 2)} y={r(-th.d / 2)} width={th.w} height={th.d} rx={s.rx} />
            {s.groove && <path className="bs-tooth-groove" d={s.groove} />}
          </g>
        );
      })}
    </>
  );

  return (
    <div className="bs-mouth">
      <div className="bs-mouth-chart">
        <svg viewBox="22 8 376 432" direction="ltr" role="radiogroup" aria-label={t({ en: "Choose a tooth. Arrow keys move along the arch, up and down switch between upper and lower teeth.", fr: "Choisissez une dent. Les flèches gauche et droite parcourent l’arcade, haut et bas passent d’une mâchoire à l’autre.", ar: "اختر سنًّا. تتنقّل الأسهم الجانبية على طول القوس، ويبدّل السهمان العلوي والسفلي بين الفكّين.", da: "ختار سنة. الفليشات ديال الجنب كيمشيو على طول الفك، والفوق والتحت كيبدلو بين الفك الفوقاني والتحتاني." })}>
          {draw(UPPER)}
          {draw(LOWER)}
          <g className="bs-mouth-sides" aria-hidden="true">
            <text x="60" y="235" textAnchor="middle">{t({ en: "Your right", fr: "Votre droite", ar: "يمينك", da: "اليمين ديالك" })}</text>
            <text x="360" y="235" textAnchor="middle">{t({ en: "Your left", fr: "Votre gauche", ar: "يسارك", da: "اليسار ديالك" })}</text>
          </g>
          <g className="bs-mouth-centre" aria-hidden="true">
            <text className="bs-mouth-no" x="210" y="206" textAnchor="middle">{t({ en: `Tooth ${tooth.n}`, fr: `Dent ${tooth.n}`, ar: `السن ${tooth.n}`, da: `السنة ${tooth.n}` })}</text>
            <text className="bs-mouth-name" x="210" y="234" textAnchor="middle">{line1}</text>
            <text className="bs-mouth-name" x="210" y="258" textAnchor="middle">{line2}</text>
          </g>
        </svg>
        <div className="bs-mouth-step">
          <button type="button" onClick={() => move(n === 1 ? 32 : n - 1, false)} aria-label={t({ en: "Previous tooth", fr: "Dent précédente", ar: "السن السابقة", da: "السنة اللي قبل" })}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <p aria-live="polite"><b>{full}</b><span>{t({ en: `Tooth ${tooth.n} of 32`, fr: `Dent ${tooth.n} sur 32`, ar: `السن ${tooth.n} من 32`, da: `السنة ${tooth.n} من 32` })}{wisdom ? t({ en: " · a wisdom tooth", fr: " · une dent de sagesse", ar: " · ضرس عقل", da: " · ضرسة العقل" }) : ""}</span></p>
          <button type="button" onClick={() => move(n === 32 ? 1 : n + 1, false)} aria-label={t({ en: "Next tooth", fr: "Dent suivante", ar: "السن التالية", da: "السنة اللي من بعد" })}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        </div>
      </div>

      <div className="bs-mouth-panel">
        <fieldset className="bs-notice-set">
          <legend>{t({ en: "What do you notice?", fr: "Que remarquez-vous ?", ar: "ماذا تلاحظ؟", da: "شنو كتلاحظ؟" })}</legend>
          {ISSUES.map((q) => (
            <label key={q.id}>
              <input type="radio" name="bs-notice" value={q.id} checked={issue === q.id} onChange={() => setIssue(q.id)} />
              <span>{t(q.label)}</span>
            </label>
          ))}
        </fieldset>
        <div className="bs-likely" aria-live="polite">
          <p className="bs-likely-k">{t({ en: "Most likely visit", fr: "La visite la plus probable", ar: "الزيارة الأرجح", da: "الزيارة اللي غالبا خاصك" })}</p>
          <h3>{care}</h3>
          <p className="bs-likely-note">{note}</p>
          <dl>
            <div><dt>{t({ en: "Chair time", fr: "Au fauteuil", ar: "مدة الجلسة", da: "الوقت ف الكرسي" })}</dt><dd>{mins(i18n, x.visit.mins)}</dd></div>
            <div><dt>{t({ en: "No insurance", fr: "Sans assurance", ar: "بدون تأمين", da: "بلا تأمين" })}</dt><dd>{priceText(i18n, x)}</dd></div>
            <div><dt>{t({ en: "With a PPO plan", fr: "Avec une assurance PPO", ar: "مع تأمين PPO", da: "مع تأمين PPO" })}</dt><dd>{ppoText(i18n, x)}</dd></div>
          </dl>
          {fromNum(x) > x.visit.price && !spare && <p className="bs-likely-from">{t({ en: `That is the ${lower(t(x.visit.name))}. Treatment itself starts ${fromText(i18n, x)} and is always quoted in writing first.`, fr: `C’est le prix de la première visite (${lower(t(x.visit.name))}). Le soin lui-même commence ${fromText(i18n, x)} et fait toujours l’objet d’un devis écrit d’abord.`, ar: `هذا سعر ${t(x.visit.name)}. أما العلاج نفسه فيبدأ ${fromText(i18n, x)}، ونقدّم عنه دائمًا عرضًا مكتوبًا أولًا.`, da: `هادا هو الثمن ديال ${t(x.visit.name)}. العلاج براسو كيبدا ${fromText(i18n, x)}، وديما كنعطيوك الثمن مكتوب هو اللول.` })}</p>}
          <div className="bs-likely-go">
            <Link className="bs-btn" href={`${BASE}/book?treatment=${x.id}`} onClick={carry}>{t({ en: "Book this visit", fr: "Réserver cette visite", ar: "احجز هذه الزيارة", da: "حجز هاد الزيارة" })}</Link>
            <span>{t({ en: "Your dentist confirms what is needed once they have looked.", fr: "Votre dentiste confirme ce qu’il faut faire après avoir regardé.", ar: "يؤكد طبيبك ما يلزم بعد أن يفحص.", da: "الطبيب ديالك كيأكد شنو خاص ملي يشوف." })}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
