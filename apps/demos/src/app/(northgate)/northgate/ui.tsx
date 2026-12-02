"use client";
import { useId, type ReactNode } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr, pick, type Lang, type Tx } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { AREAS, BASE, DEAL, DESK, HOMES, MAP, PHOTOS, ALL_QUARTERS, TALK, daysTx, metaLine, money, portraitSrc, short, type Agent, type Deal, type Home } from "./data";

/** The area filter stores an area name, or this code for every area. */
export const ALL_AREAS = "All areas";
export type Filters = { deal: "buy" | "rent"; area: string; beds: number; prio: string[] };
export const DEFAULT_FILTERS: Filters = { deal: "buy", area: ALL_AREAS, beds: 0, prio: [] };

/** The language helpers every Northgate component uses: copy, dollars and the reading direction. */
export function useNg() {
  const i = useI18n();
  return { ...i, usd: (n: number, deal?: Deal) => money(n, deal, i.lang), arrow: i.rtl ? "←" : "→" };
}

export function useSaved() {
  const [saved, setSaved] = useDemoStore<string[]>("northgate-saved", []);
  return { saved, has: (id: string) => saved.includes(id), toggle: (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])) };
}
export type Viewing = { id: string; home: string; day: string; time: string; name: string; email: string };
export function useViewings() {
  const [viewings, setViewings] = useDemoStore<Viewing[]>("northgate-viewings2", []);
  return { viewings, setViewings };
}
export function useFilters() {
  return useDemoStore<Filters>("northgate-filters", DEFAULT_FILTERS);
}

export const Arrow = () => (
  <svg className="ng-arr" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" /></svg>
);

/** Numbered section header: the index, the title and an optional note or link, sitting on a heavy rule. */
export function SectionHead({ n, title, note, children, id }: { n: string; title: ReactNode; note?: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <header className="ng-head">
      <span className="ng-head-n" aria-hidden="true">{n}</span>
      <h2 id={id}>{title}</h2>
      {note && <p className="ng-head-note">{note}</p>}
      {children && <div className="ng-head-link">{children}</div>}
    </header>
  );
}

export function Photo({ h, big, crop, sizes }: { h: Home; big?: boolean; crop?: string; sizes?: string }) {
  const { t } = useI18n();
  return (
    <img className={big ? "ng-photo ng-photo-big" : "ng-photo"} src={`/img/northgate/${h.id}.webp`} alt={t(h.title)} sizes={sizes}
      loading={big ? "eager" : "lazy"} decoding="async" width={1200} height={800} style={crop ? { objectPosition: crop, transform: "scale(1.5)" } : undefined} />
  );
}

export function SaveButton({ h }: { h: Home }) {
  const { t } = useI18n();
  const s = useSaved();
  const on = s.has(h.id);
  const title = t(h.title);
  return (
    <button type="button" className="ng-save" aria-pressed={on} aria-label={on ? t({ en: `Remove ${title} from saved`, fr: `Retirer ${title} des favoris`, ar: `إزالة ${title} من المحفوظات`, da: `حيّد ${title} من المحفوظين` }) : t({ en: `Save ${title}`, fr: `Enregistrer ${title}`, ar: `حفظ ${title}`, da: `حفظ ${title}` })} onClick={() => s.toggle(h.id)}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-7-4.4-9.3-9C1 8.4 3.3 5 6.8 5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3C20.7 5 23 8.4 21.3 12 19 16.6 12 21 12 21Z" /></svg>
    </button>
  );
}

/** « New · 3 days » or « 12 days listed ». */
export const listedFor = (h: Home, l: Lang) => {
  const d = pick(l, daysTx(h.days));
  return h.days <= 7
    ? pick(l, { en: `New · ${d}`, fr: `Nouveau · ${d}`, ar: `جديد · ${d}`, da: `جديد · ${d}` })
    : pick(l, { en: `${d} listed`, fr: `En ligne depuis ${d}`, ar: `معروض منذ ${d}`, da: `معروض هادي ${d}` });
};
export const NEW: Tx = { en: "New", fr: "Nouveau", ar: "جديد", da: "جديد" };

/** Listing row: the whole row links to the listing page; the heart saves it. Used in search results and shortlists. */
export function HomeCard({ h, score, active, onHover }: { h: Home; score?: number | null; active?: boolean; onHover?: (id: string | null) => void }) {
  const { t, lang, usd } = useNg();
  return (
    <article className="ng-card" data-no-motion data-on={active || undefined} onMouseEnter={() => onHover?.(h.id)} onMouseLeave={() => onHover?.(null)}>
      <Link className="ng-card-hit" href={`${BASE}/homes/${h.slug}`} aria-label={`${t(h.title)}, ${usd(h.price, h.deal)}`} />
      <div className="ng-card-photo"><Photo h={h} /></div>
      <div className="ng-card-body">
        <p className="ng-card-area">{h.area} · {t(DEAL[h.deal])}</p>
        <div className="ng-row">
          <strong className="ng-price">{usd(h.price, h.deal)}</strong>
          {score != null && <span className="ng-match">{t({ en: `${score}% match`, fr: `${score} % de correspondance`, ar: `تطابق ${ltr(`${score}%`)}`, da: `كيتوافق ${ltr(`${score}%`)}` })}</span>}
          {h.days <= 7 && <span className="ng-new">{t(NEW)}</span>}
        </div>
        <h3>{t(h.title)}</h3>
        <p>{metaLine(h, lang)}</p>
      </div>
      <SaveButton h={h} />
    </article>
  );
}

/** Listing tile: photograph on top, the register line underneath. Used where homes are shown side by side. */
export function HomeTile({ h, n }: { h: Home; n?: string }) {
  const { t, lang, usd } = useNg();
  return (
    <article className="ng-tile" data-no-motion>
      <Link className="ng-card-hit" href={`${BASE}/homes/${h.slug}`} aria-label={`${t(h.title)}, ${usd(h.price, h.deal)}`} />
      <div className="ng-tile-photo">
        <Photo h={h} />
        {n && <span className="ng-tile-n" aria-hidden="true">{n}</span>}
        <span className="ng-tile-days">{listedFor(h, lang)}</span>
      </div>
      <div className="ng-tile-body">
        <p className="ng-card-area">{h.area} · {t(DEAL[h.deal])}</p>
        <strong className="ng-price">{usd(h.price, h.deal)}</strong>
        <h3>{t(h.title)}</h3>
        <p>{metaLine(h, lang)}</p>
      </div>
      <SaveButton h={h} />
    </article>
  );
}

const pts = (p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(" ");
const SPACING = { grid: 3.6, blocks: 5.6, fine: 2.3, towers: 7.4 } as const;
/** Street hairlines across a quarter's bounding box; the quarter's outline clips them. */
function streetLines(poly: [number, number][], step: number) {
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
  const out: [number, number, number, number][] = [];
  for (let x = Math.min(...xs) + step; x < Math.max(...xs); x += step) out.push([x, Math.min(...ys), x, Math.max(...ys)]);
  for (let y = Math.min(...ys) + step * 1.15; y < Math.max(...ys); y += step * 1.15) out.push([Math.min(...xs), y, Math.max(...xs), y]);
  return out;
}

/** The Northgate map: four quarters either side of the canal, with price pins that link to listing pages. A map keeps west on the left, so it stays left to right. */
export function NeighbourhoodMap({ homes, active, onHover, focus }: { homes: Home[]; active?: string | null; onHover?: (id: string | null) => void; focus?: string }) {
  const { t, usd } = useNg();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className="ng-map" role="region" aria-label={t({ en: "Map of Northgate", fr: "Carte de Northgate", ar: "خريطة Northgate", da: "الخريطة ديال Northgate" })} dir="ltr">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>{AREAS.map((a) => <clipPath key={a.slug} id={`${uid}-${a.slug}`}><polygon points={pts(a.poly)} /></clipPath>)}</defs>
        <path d={MAP.river} className="ng-river" />
        <line x1={MAP.canal[0][0]} y1={MAP.canal[0][1]} x2={MAP.canal[1][0]} y2={MAP.canal[1][1]} className="ng-canal" />
        {AREAS.map((a) => (
          <g key={a.slug} data-focus={focus === a.name || undefined} className="ng-quarter-g">
            <polygon points={pts(a.poly)} className="ng-quarter-fill" />
            <g clipPath={`url(#${uid}-${a.slug})`} className="ng-streets">{streetLines(a.poly, SPACING[a.fabric]).map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}</g>
            <polygon points={pts(a.poly)} className="ng-quarter" />
          </g>
        ))}
        <rect x={MAP.park.x} y={MAP.park.y} width={MAP.park.w} height={MAP.park.h} className="ng-park" />
        <line x1={MAP.rail[0][0]} y1={MAP.rail[0][1]} x2={MAP.rail[1][0]} y2={MAP.rail[1][1]} className="ng-rail" />
      </svg>
      {MAP.stations.map((s) => <span key={s.name} className="ng-stop" style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-hidden="true" />)}
      {AREAS.map((a) => (
        <Link key={a.slug} href={`${BASE}/areas/${a.slug}`} className="ng-area" data-focus={focus === a.name || undefined} style={{ left: `${a.x}%`, top: `${a.y}%` }}><b>{a.no}</b><span>{a.name}</span></Link>
      ))}
      {homes.map((h) => (
        <Link key={h.id} href={`${BASE}/homes/${h.slug}`} className="ng-pin" data-on={active === h.id || undefined} style={{ left: `${h.x}%`, top: `${h.y}%` }}
          onMouseEnter={() => onHover?.(h.id)} onMouseLeave={() => onHover?.(null)} aria-label={`${t(h.title)}, ${usd(h.price, h.deal)}`}>
          {short(h)}
        </Link>
      ))}
      <span className="ng-map-key" aria-hidden="true" dir="auto">{t({ en: "The canal runs west to east · river to the south", fr: "Le canal va d’ouest en est · le fleuve au sud", ar: "القناة تمتد من الغرب إلى الشرق · النهر في الجنوب", da: "القناة كتمشي من الغرب للشرق · الواد فالجنوب" })}</span>
    </div>
  );
}

/** An agent set as a poster: the initials carry the tile, the facts sit on a strict table underneath. */
export function AgentTile({ a, as: Tag = "h3" }: { a: Agent; as?: "h2" | "h3" }) {
  const { t, lang } = useI18n();
  const listed = HOMES.filter((h) => h.agent === a.id).length;
  const desk = t(DESK[a.desk]);
  const sep = lang === "ar" || lang === "da" ? "، " : ", ";
  return (
    <article className="ng-agent-tile" data-no-motion data-photo={PHOTOS.portraits || undefined}>
      {PHOTOS.portraits ? (
        <div className="ng-agent-face">
          <img src={portraitSrc(a)} alt={t({ en: `${a.name}, ${desk.toLowerCase()} desk`, fr: `${a.name}, pôle ${desk.toLowerCase()}`, ar: `${a.name}، قسم ${desk}`, da: `${a.name}، قسم ${desk}` })} width={960} height={1200} loading="lazy" decoding="async" />
          <span className="ng-agent-mark" aria-hidden="true" dir="ltr">{a.initials}</span>
        </div>
      ) : <span className="ng-agent-mark" aria-hidden="true" dir="ltr">{a.initials}</span>}
      <p className="ng-agent-desk">{t({ en: `${desk} desk · ${a.years} years in Northgate`, fr: `Pôle ${desk.toLowerCase()} · ${a.years} ans à Northgate`, ar: `قسم ${desk} · ${a.years} سنة في Northgate`, da: `قسم ${desk} · ${a.years} عام ف Northgate` })}</p>
      <Tag>{a.name}</Tag>
      <p className="ng-agent-line">{t(a.line)}</p>
      <dl>
        <div><dt>{t({ en: "Covers", fr: "Secteur", ar: "يغطي", da: "كيغطي" })}</dt><dd>{a.quarters[0] === "*" ? t(ALL_QUARTERS) : a.quarters.join(sep)}</dd></div>
        <div><dt>{t({ en: "Speaks", fr: "Langues", ar: "اللغات", da: "اللغات" })}</dt><dd>{a.languages.map((x) => t(x)).join(sep)}</dd></div>
        <div><dt>{a.desk === "Lettings" ? t({ en: "Homes let", fr: "Biens loués", ar: "منازل مؤجَّرة", da: "ديور تكراو" }) : t({ en: "Homes sold", fr: "Biens vendus", ar: "منازل مَبيعة", da: "ديور تباعو" })}</dt><dd>{a.sold}</dd></div>
        <div><dt>{t({ en: "Listed now", fr: "En vente", ar: "المعروض حاليًا", da: "معروضين دابا" })}</dt><dd>{listed}</dd></div>
      </dl>
      <p className="ng-agent-contact">
        <a href={`tel:+1${a.phone.replace(/\D/g, "")}`} dir="ltr">{a.phone}</a>
        <a href={`mailto:${a.email}`} dir="ltr">{a.email}</a>
      </p>
    </article>
  );
}

const NAV_TX: [string, Tx][] = [
  [`${BASE}/homes`, { en: "Homes", fr: "Biens", ar: "المنازل", da: "الديور" }],
  [`${BASE}/areas`, { en: "Neighbourhoods", fr: "Quartiers", ar: "الأحياء", da: "الحومات" }],
  [`${BASE}/sell`, { en: "Sell", fr: "Vendre", ar: "البيع", da: "بيع" }],
  [`${BASE}/affordability`, { en: "Affordability", fr: "Budget", ar: "القدرة الشرائية", da: "الميزانية" }],
  [`${BASE}/agents`, { en: "Agents", fr: "Agents", ar: "الوكلاء", da: "الوكلاء" }],
];
export const CONTACT: Tx = { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" };

export function Header() {
  const { t } = useI18n();
  const s = useSaved();
  const nav = NAV_TX.map(([href, label]) => ({ href, label: t(label) }));
  const n = s.saved.length;
  return (
    <header className="ng-top">
      <Link href={BASE} className="ng-logo" dir="ltr" aria-label={t({ en: "Northgate Realty, home", fr: "Northgate Realty, accueil", ar: "Northgate Realty، الرئيسية", da: "Northgate Realty، الرئيسية" })}><span className="ng-logo-mark" aria-hidden="true">N</span>Northgate <em>Realty</em></Link>
      <NavLinks links={nav} className="ng-nav" />
      <Link href={`${BASE}/saved`} className="ng-saved-link" aria-label={t({ en: `Saved homes: ${n}`, fr: `Biens enregistrés : ${n}`, ar: `المنازل المحفوظة: ${n}`, da: `الديور المحفوظين: ${n}` })}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 21s-7-4.4-9.3-9C1 8.4 3.3 5 6.8 5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3C20.7 5 23 8.4 21.3 12 19 16.6 12 21 12 21Z" fill={n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" /></svg>
        <span>{n}</span>
      </Link>
      <Link href={`${BASE}/contact`} className="ng-btn ng-btn-sm ng-top-cta">{t(TALK)}</Link>
      <MobileMenu links={[...nav, { href: `${BASE}/saved`, label: t({ en: `Saved (${n})`, fr: `Enregistrés (${n})`, ar: `المحفوظات (${n})`, da: `المحفوظين (${n})` }) }, { href: `${BASE}/contact`, label: t(CONTACT) }]} cta={<Link className="ng-btn" href={`${BASE}/sell`}>{t({ en: "Free valuation", fr: "Estimation gratuite", ar: "تقييم مجاني", da: "تقييم فابور" })}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span dir="ltr">Northgate <span className="ng-foot-red">Realty</span></span>}
      tagline={t({ en: "Homes in Canal Quarter, Elm Park, Riverside and Station Hill. We publish our fee and every sale we make.", fr: "Des biens à Canal Quarter, Elm Park, Riverside et Station Hill. Nous publions nos honoraires et chacune de nos ventes.", ar: "منازل في Canal Quarter وElm Park وRiverside وStation Hill. ننشر عمولتنا وكل عملية بيع نُتمّها.", da: "ديور ف Canal Quarter وElm Park وRiverside وStation Hill. كنَنشرو العمولة ديالنا وكل بيعة كنديرو." })}
      contact={<><span dir="ltr">480 Canal Street, Northgate, IL 60614</span><br /><a href="tel:+13125550100" dir="ltr">(312) 555-0100</a> · <a href="mailto:hello@northgate.example" dir="ltr">hello@northgate.example</a><br />{t({ en: "Mon to Fri 9:00–19:00 · Sat 10:00–16:00", fr: "Du lundi au vendredi 9 h – 19 h · samedi 10 h – 16 h", ar: `من الاثنين إلى الجمعة ${ltr("9:00–19:00")} · السبت ${ltr("10:00–16:00")}`, da: `من الاثنين للجمعة ${ltr("9:00–19:00")} · السبت ${ltr("10:00–16:00")}` })}</>}
      columns={[
        { title: t({ en: "Find", fr: "Chercher", ar: "ابحث", da: "قلّب" }), links: [
          { href: `${BASE}/homes`, label: t({ en: "Homes for sale and rent", fr: "Biens à vendre et à louer", ar: "منازل للبيع وللإيجار", da: "ديور للبيع وللكرا" }) },
          { href: `${BASE}/saved`, label: t({ en: "Saved homes", fr: "Biens enregistrés", ar: "المنازل المحفوظة", da: "الديور المحفوظين" }) },
          { href: `${BASE}/affordability`, label: t({ en: "Affordability", fr: "Calculer son budget", ar: "القدرة الشرائية", da: "الميزانية" }) },
          { href: `${BASE}/areas`, label: t({ en: "Compare neighbourhoods", fr: "Comparer les quartiers", ar: "قارن الأحياء", da: "قارن الحومات" }) },
        ] },
        { title: t({ en: "Neighbourhoods", fr: "Quartiers", ar: "الأحياء", da: "الحومات" }), links: AREAS.map((a) => ({ href: `${BASE}/areas/${a.slug}`, label: a.name })) },
        { title: t({ en: "Company", fr: "L’agence", ar: "الوكالة", da: "الوكالة" }), links: [
          { href: `${BASE}/sell`, label: t({ en: "Sell with us", fr: "Vendre avec nous", ar: "بِع معنا", da: "بيع معانا" }) },
          { href: `${BASE}/agents`, label: t({ en: "Our agents", fr: "Nos agents", ar: "وكلاؤنا", da: "الوكلاء ديالنا" }) },
          { href: `${BASE}/contact`, label: t(CONTACT) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note={t({ en: "Northgate Realty · Equal housing opportunity", fr: "Northgate Realty · Égalité d’accès au logement", ar: "Northgate Realty · تكافؤ الفرص في السكن", da: "Northgate Realty · نفس الفرصة فالسكن للجميع" })}
    />
  );
}
