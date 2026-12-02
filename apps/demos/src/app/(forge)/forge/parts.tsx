import Link from "@/kit/i18n/client";
import { getI18n } from "@/kit/i18n/server";
import { BASE, CLASSES, COACHES, IMG, LEVEL, PHOTOS, TIMETABLE, TONE_PLATE, W, aWeek, classById, mins, ofFive, type ClassType, type Coach, type Tone } from "./data";
import { I18N } from "./i18n";

type Crumb = { href: string; label: string };

/** Inner-page header: breadcrumb, eyebrow, the title set to fit its column, an intro and an optional right-hand piece. */
export async function PageTop({ crumbs, eyebrow, title, intro, aside, kind }: { crumbs: Crumb[]; eyebrow?: string; title: string; intro?: React.ReactNode; aside?: React.ReactNode; kind?: string }) {
  const { t } = await getI18n(I18N);
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length));
  return (
    <header className="kit-pagehero fg-ph" data-aside={aside ? true : undefined} data-kind={kind}>
      <div className="fg-ph-text" style={{ ["--fit" as string]: (longest * 0.74 + 0.2).toFixed(2) }}>
        <ol className="kit-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين نتا" })}>
          {crumbs.map((c, i) => <li key={c.href}>{i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
        </ol>
        {eyebrow && <p className="kit-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {intro && <p className="kit-intro">{intro}</p>}
      </div>
      {aside && <div className="fg-ph-aside">{aside}</div>}
    </header>
  );
}

/** Bumper plates as printed: deep colours, the weight stamped above and below the hub. */
const PLATE_INK: Record<Tone, [fill: string, ink: string]> = { red: ["#d5271e", "#fff"], blue: ["#1d54c8", "#fff"], yellow: ["#f6c915", "#161300"], green: ["#1f8a48", "#fff"], white: ["#f1efe9", "#161300"] };

/** A bumper plate seen face on, drawn to the proportions of a 450 mm plate with a 50 mm hole. */
export function PlateFace({ tone, id, ring, label }: { tone: Tone; id: string; ring?: string; label?: string }) {
  const [fill, ink] = PLATE_INK[tone];
  const kg = TONE_PLATE[tone].split(" ")[0];
  return (
    <svg className="fg-plate" viewBox="-100 -100 200 200" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <defs>
        <linearGradient id={`${id}-sh`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".24" /><stop offset=".42" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".34" /></linearGradient>
        <radialGradient id={`${id}-hub`} cx=".38" cy=".32" r=".8"><stop offset="0" stopColor="#f4f4f4" /><stop offset=".55" stopColor="#a9adb2" /><stop offset="1" stopColor="#5d6064" /></radialGradient>
        {ring && <path id={`${id}-ring`} d="M 0,-76 a 76,76 0 1,1 -0.01,0" />}
      </defs>
      <circle r="99" fill={fill} />
      <circle r="99" fill={`url(#${id}-sh)`} />
      <circle r="96" fill="none" stroke="#000" strokeOpacity=".28" strokeWidth="1.4" />
      <circle r="88" fill="none" stroke={ink} strokeOpacity=".2" strokeWidth=".9" />
      <circle r="63" fill="#000" fillOpacity=".13" />
      <circle r="63" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1" />
      {ring && <text className="fg-plate-ring" fill={ink} fillOpacity=".78"><textPath href={`#${id}-ring`} textLength="466" lengthAdjust="spacing">{ring.toUpperCase()}</textPath></text>}
      <text className="fg-plate-kg" x="0" y="-41" fill={ink} textAnchor="middle" dominantBaseline="central">{kg}</text>
      <text className="fg-plate-u" x="0" y="44" fill={ink} textAnchor="middle" dominantBaseline="central">KG</text>
      <circle r="25" fill={`url(#${id}-hub)`} />
      <circle r="25" fill="none" stroke="#4d5054" strokeWidth="1.5" />
      <circle r="18.5" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1" />
      <circle r="11.5" fill="#0b0b0b" />
      <circle r="11.5" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".8" />
    </svg>
  );
}

/** The colour key: heavier plate, harder hour. */
export async function PlateKey() {
  const i = await getI18n(I18N);
  const { t } = i;
  const order = [...CLASSES].sort((a, b) => b.intensity - a.intensity);
  return (
    <div className="fg-pkey">
      <p className="fg-k">{t({ en: "The key", fr: "La légende", ar: "المفتاح", da: "المفتاح" })} <span className="fg-pkey-h">{t({ en: "Heavier plate, harder hour", fr: "Disque plus lourd, heure plus dure", ar: "قرص أثقل، ساعة أصعب", da: "صيكة تقيلة، ساعة صعيبة" })}</span></p>
      <ol>
        {order.map((c) => (
          <li key={c.id}>
            <Link href={`${BASE}/classes/${c.slug}`}>
              <PlateFace tone={c.tone} id={`pk-${c.id}`} />
              <span className="fg-pkey-n"><b>{c.name}</b><small>{mins(i, c.mins)} · {aWeek(i, perWeek(c.id))}</small></span>
              <Dots n={c.intensity} label={t({ en: `Intensity ${c.intensity} of 5`, fr: `Intensité ${c.intensity} sur 5`, ar: `الشدّة ${c.intensity} من 5`, da: `الشدة ${c.intensity} من 5` })} />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The block, drawn as a site plan: where the door, the racks, the parking and the bus stop are. */
const BLOCKS: [number, number, number, number][] = [
  [0, 0, 118, 92], [146, 0, 156, 92], [330, 0, 90, 92],
  [0, 124, 118, 122], [146, 124, 156, 122], [330, 124, 90, 122],
  [0, 282, 118, 18], [146, 282, 156, 18], [330, 282, 90, 18],
];
const PINS: [n: number, x: number, y: number, label: { en: string; fr: string; ar: string; da: string }][] = [
  [1, 210, 108, { en: "Front door, on Mill Street", fr: "Entrée, sur Mill Street", ar: "المدخل الأمامي، في شارع Mill Street", da: "الباب اللول، ف زنقة Mill Street" }], [2, 252, 108, { en: "Bike racks at the door", fr: "Arceaux à vélos à l’entrée", ar: "حوامل الدراجات عند الباب", da: "بلايص البشكليطات حدا الباب" }], [3, 224, 212, { en: "Free parking behind the building, in from the side street", fr: "Parking gratuit derrière le bâtiment, accès par la rue latérale", ar: "موقف مجاني خلف المبنى، مدخله من الشارع الجانبي", da: "باركينگ بلاش مور البني، الدخلة من الزنقة اللي ف الجنب" }], [4, 186, 264, { en: "Bus stop on East 7th", fr: "Arrêt de bus sur East 7th", ar: "موقف الحافلات في East 7th", da: "محطة الطوبيس ف East 7th" }],
];
export async function BlockMap() {
  const { t } = await getI18n(I18N);
  return (
    <figure className="fg-map">
      <svg viewBox="0 0 420 300" direction="ltr" role="img" aria-label={t({ en: "Site plan of the block: Forge at 410 Mill Street with its front door and bike racks on Mill Street, free parking behind the building and a bus stop on East 7th Street.", fr: "Plan du pâté de maisons : Forge au 410 Mill Street, avec l’entrée et les arceaux à vélos sur Mill Street, le parking gratuit derrière le bâtiment et un arrêt de bus sur East 7th Street.", ar: "مخطط الحي: Forge في 410 Mill Street، ومدخله وحوامل الدراجات على Mill Street، وموقف مجاني خلف المبنى، وموقف حافلات في East 7th Street.", da: "بلان ديال الحومة: Forge ف 410 Mill Street، الباب وبلايص البشكليطات ف Mill Street، الباركينگ بلاش مور البني ومحطة الطوبيس ف East 7th Street." })} focusable="false">
        <defs><pattern id="fg-map-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" className="fg-map-hl" /></pattern></defs>
        {BLOCKS.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="3" className="fg-map-block" />)}
        {BLOCKS.filter(([x, y, , h]) => h > 40 && !(x === 146 && y === 124) && !(x === 330 && y === 0)).flatMap(([x, y, w, h]) => [
          <rect key={`a${x}-${y}`} x={x + 7} y={y + 7} width={Math.round(w * 0.46) - 9} height={h - 14} rx="1.5" className="fg-map-foot" />,
          <rect key={`b${x}-${y}`} x={x + Math.round(w * 0.46) + 3} y={y + 7} width={w - Math.round(w * 0.46) - 10} height={Math.round(h * 0.55)} rx="1.5" className="fg-map-foot" />,
        ])}
        <rect x="290" y="198" width="40" height="18" className="fg-map-road" />
        <rect x="158" y="182" width="132" height="54" rx="2" fill="url(#fg-map-hatch)" className="fg-map-park" />
        <text x="270" y="226" className="fg-map-p" textAnchor="middle">P</text>
        <rect x="158" y="132" width="132" height="42" rx="2" className="fg-map-forge" />
        <text x="170" y="159" className="fg-map-name">FORGE</text>
        <text x="278" y="158" className="fg-map-no" textAnchor="end">410</text>
        <text x="14" y="112" className="fg-map-st">MILL ST</text>
        <text x="14" y="268" className="fg-map-st">E 7TH ST</text>
        <path d="M398 44V14m-6 9 6-9 6 9" className="fg-map-n" /><text x="398" y="60" className="fg-map-st" textAnchor="middle">N</text>
        {PINS.map(([n, x, y]) => <g key={n} className="fg-map-pin"><rect x={x - 9} y={y - 9} width="18" height="18" rx="2" /><text x={x} y={y + .5} textAnchor="middle" dominantBaseline="central">{n}</text></g>)}
      </svg>
      <figcaption>
        <ol className="fg-map-key">{PINS.map(([n, , , label]) => <li key={n}><b>{n}</b>{t(label)}</li>)}</ol>
        <span>{t({ en: "Site plan, not to scale", fr: "Plan de situation, sans échelle", ar: "مخطط الموقع، ليس بمقياس رسم", da: "بلان ديال البلاصة، ماشي بالقياس" })}</span>
      </figcaption>
    </figure>
  );
}

/** Section heading: a small numbered label, the statement and an optional aside. */
export function SectionHead({ no, label, children, aside, id }: { no?: string; label: string; children: React.ReactNode; aside?: React.ReactNode; id?: string }) {
  return (
    <header className="fg-sh">
      <p className="fg-k">{no && <span>{no}</span>} {label}</p>
      <h2 id={id}>{children}</h2>
      {aside && <div className="fg-sh-side">{aside}</div>}
    </header>
  );
}

export function Dots({ n, label }: { n: number; label?: string }) {
  return <span className="fg-intensity" role="img" aria-label={label ?? `Intensity ${n} of 5`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} data-on={i <= n || undefined} />)}</span>;
}

export const perWeek = (id: string) => Object.values(TIMETABLE).reduce((n, d) => n + d.filter((x) => x[1] === id).length, 0);
export const coachesOf = (id: string) => COACHES.filter((x) => x.teaches.includes(id));
/** How many classes a coach leads in a normal week. */
export const coachLoad = (id: string) => Object.values(TIMETABLE).reduce((n, d) => n + d.filter((x) => x[2] === id).length, 0);

/** How a class spends its minutes, to scale: a full-width bar is one hour. */
export async function Minutes({ c }: { c: ClassType }) {
  const { t } = await getI18n(I18N);
  return (
    <div className="fg-mins">
      <div className="fg-mins-bar" role="img" aria-label={c.blocks.map(([l, m]) => t({ en: `${l.en}, ${m} minutes`, fr: `${l.fr}, ${m} minutes`, ar: `${l.ar}، ${m} دقيقة`, da: `${l.da ?? l.ar}، ${m} دقيقة` })).join("; ")} style={{ width: `${(c.mins / 60) * 100}%` }}>
        {c.blocks.map(([l, m], i) => <i key={l.en} data-i={i} style={{ flexGrow: m }}>{m >= 8 && <b>{m}</b>}</i>)}
      </div>
      <ol className="fg-mins-key">{c.blocks.map(([l, m], i) => <li key={l.en} data-i={i}><b>{m}</b>{t(l)}</li>)}</ol>
    </div>
  );
}

/** The five classes as one dense sheet: what you lift, how the session is spent, who it is for. */
export async function ProgrammeSheet() {
  const i = await getI18n(I18N);
  const { t } = i;
  const comma = i.rtl ? "، " : ", ";
  return (
    <table className="fg-sheet">
      <caption className="fg-sr">{t({ en: "The five classes at Forge: lifts, session structure, who each is for, intensity and coaches", fr: "Les cinq cours de Forge : mouvements, déroulé, public, intensité et coachs", ar: "الحصص الخمس في Forge: الرفعات، وبنية الحصة، ولمن هي، والشدّة، والمدرّبون", da: "الخمسة ديال الحصص ف Forge: الرفعات، كيفاش كتمشي الحصة، لمن، الشدة والكوتشات" })}</caption>
      <thead>
        <tr><th scope="col">{t({ en: "Class", fr: "Cours", ar: "الحصة", da: "الحصة" })}</th><th scope="col">{t(W.liftsTools)}</th><th scope="col">{t({ en: "The session, minute by minute", fr: "La séance, minute par minute", ar: "الحصة، دقيقة بدقيقة", da: "الحصة، دقيقة بدقيقة" })}</th><th scope="col">{t({ en: "For", fr: "Pour", ar: "لمن", da: "لمن" })}</th><th scope="col">{t(W.intensity)}</th><th scope="col">{t(W.coachedBy)}</th></tr>
      </thead>
      <tbody>
        {CLASSES.map((c, n) => (
          <tr key={c.id} data-tone={c.tone}>
            <th scope="row">
              <span className="fg-sheet-no" dir="ltr">{String(n + 1).padStart(2, "0")}</span>
              <Link href={`${BASE}/classes/${c.slug}`}>{c.name}</Link>
              <span className="fg-sheet-sub">{t(LEVEL[c.level])} · {mins(i, c.mins)} · {aWeek(i, perWeek(c.id))}</span>
            </th>
            <td data-l={t(W.liftsTools)}><ul className="fg-sheet-work">{c.work.map((w) => <li key={w.en}>{t(w)}</li>)}</ul></td>
            <td data-l={t({ en: "Minute by minute", fr: "Minute par minute", ar: "دقيقة بدقيقة", da: "دقيقة بدقيقة" })}><Minutes c={c} /></td>
            <td data-l={t({ en: "For", fr: "Pour", ar: "لمن", da: "لمن" })}>{t(c.who)}</td>
            <td data-l={t(W.intensity)}><Dots n={c.intensity} label={`${t(W.intensity)} ${ofFive(i, c.intensity)}`} /><span className="fg-sheet-int">{ofFive(i, c.intensity)}</span></td>
            <td data-l={t(W.coachedBy)}>{coachesOf(c.id).map((x) => t(x.first)).join(comma)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The poster face: the portrait when its photo is switched on, otherwise a typographic tile built from the coach's number. */
export async function PosterFace({ c, no, eager, bare }: { c: Coach; no?: string; eager?: boolean; bare?: boolean }) {
  const { t, lang } = await getI18n(I18N);
  const photo = PHOTOS[c.id];
  const role = t(c.role).replace(" · ", lang === "ar" || lang === "da" ? "، " : ", ");
  return (
    <span className="fg-poster-face" data-photo={photo || undefined} data-len={c.num.length} data-bare={bare || undefined}>
      {photo
        ? <img src={`${IMG}/${c.id}.webp`} alt={`${t(c.name)}${lang === "ar" || lang === "da" ? "، " : ", "}${lang === "en" || lang === "fr" ? role.toLowerCase() : role}`} width={928} height={1152} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
        : <span className="fg-poster-art" aria-hidden="true"><i /><b>{c.num}{c.unit && <em>{c.unit}</em>}</b></span>}
      <span className="fg-poster-top">{no && <b>{no}</b>}<span>{t({ en: `Since ${c.since}`, fr: `Depuis ${c.since}`, ar: `منذ ${c.since}`, da: `من ${c.since}` })}</span></span>
      <span className="fg-poster-num"><b dir="ltr">{c.num}{c.unit && <i>{c.unit}</i>}</b><small>{t(c.numLabel)}</small></span>
      {!bare && <span className="fg-poster-name">{t(c.first)}<br />{t(c.rest)}</span>}
    </span>
  );
}

export async function CoachPoster({ c, i: n }: { c: Coach; i: number }) {
  const { t, lang } = await getI18n(I18N);
  const sep = lang === "ar" || lang === "da" ? "، " : ", ";
  return (
    <article className="fg-poster">
      <Link href={`${BASE}/coaches/${c.slug}`} className="fg-poster-link" aria-label={`${t(c.name)}${sep}${t(c.role).replace(" · ", sep)}`}><PosterFace c={c} no={String(n + 1).padStart(2, "0")} /></Link>
      <div className="fg-poster-body">
        <p className="fg-poster-role">{t(c.role)}</p>
        <dl>
          <div><dt>{t({ en: "Fixes first", fr: "Corrige d’abord", ar: "يصلح أولًا", da: "كيصلح هو اللول" })}</dt><dd>{t(c.fixes)}</dd></div>
          <div><dt>{t({ en: "Certified", fr: "Diplômes", ar: "الشهادات", da: "الشواهد" })}</dt><dd>{c.certs.map((x) => t(x)).join(" · ")}</dd></div>
          <div><dt>{t({ en: "Teaches", fr: "Enseigne", ar: "يدرّس", da: "كيقري" })}</dt><dd className="fg-chips">{c.teaches.map((t) => { const k = classById(t)!; return <Link key={t} href={`${BASE}/classes/${k.slug}`} data-tone={k.tone}><i aria-hidden="true" />{k.name}</Link>; })}</dd></div>
        </dl>
      </div>
    </article>
  );
}
