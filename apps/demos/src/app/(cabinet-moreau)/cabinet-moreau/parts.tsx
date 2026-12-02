"use client";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { ADDRESS, BASE, CAT_LABEL, OFFERS, OFFER_ROWS, PHONE, PHONE_HREF, TABLEAU, TEAM_PHOTOS, de, initials, member, type Article, type Block, type Member } from "./data";
import { useFx } from "./ui";

/** Monogramme rond, pour les petits formats (messagerie, signatures). */
export function Avatar({ m, size = "md" }: { m: Member; size?: "sm" | "md" | "lg" }) {
  return <span className="cm-av" data-size={size} data-who={m.id} aria-hidden="true">{initials(m.name)}</span>;
}

/**
 * Portrait d'un membre du cabinet. Tant que la photo n'existe pas, une plaque gravée à ses initiales
 * occupe exactement le même cadre : le portrait la remplace sans toucher à la mise en page.
 */
export function Plate({ m, size = "md", lazy = true }: { m: Member; size?: "sm" | "md" | "lg"; lazy?: boolean }) {
  const { t } = useFx();
  const photo = TEAM_PHOTOS[m.id];
  return (
    <span className="cm-plate" data-who={m.id} data-size={size} data-photo={photo ? "" : undefined}>
      {photo ? (
        <img src={`/img/cabinet-moreau/${m.id}.webp`} alt={t(photo.alt)} width={photo.w} height={photo.h} loading={lazy ? "lazy" : undefined} decoding="async" />
      ) : (
        <span className="cm-plate-in" aria-hidden="true">
          <b>{initials(m.name)}</b>
          <i>❦</i>
          <small>Lyon · {m.since}</small>
        </span>
      )}
    </span>
  );
}

function Mark({ v }: { v: boolean | Tx }) {
  const { t } = useFx();
  if (v === true) return <span className="cm-lg-yes"><span className="cm-sr">{t({ fr: "Inclus", en: "Included", ar: "مشمول", da: "داخل" })}</span></span>;
  if (v === false) return <span className="cm-lg-no"><span className="cm-sr">{t({ fr: "Non inclus", en: "Not included", ar: "غير مشمول", da: "ماشي داخل" })}</span></span>;
  return <span className="cm-lg-part">{t(v)}</span>;
}

/** Place une ligne du grand livre : `--r` sur grand écran, `--ra` (libellé) et `--rb` (cellules) quand le libellé passe au-dessus. */
const rowAt = (n: number) => ({ ["--r" as string]: n, ["--ra" as string]: 2 * n - 1, ["--rb" as string]: 2 * n });

/** Le grand livre des offres : un seul tableau, trois colonnes, une ligne par prestation. */
export function OfferLedger({ labelledBy }: { labelledBy: string }) {
  const { t, eur, ht, arrow } = useFx();
  const popular = t({ fr: "La plus choisie", en: "Most chosen", ar: "الأكثر اختيارًا", da: "اللي كيختارو بزاف" });
  return (
    <div className="cm-lg" role="table" aria-labelledby={labelledBy} data-no-motion style={{ ["--rows" as string]: OFFER_ROWS.length + 2 }}>
      <div className="cm-lg-row cm-lg-head" role="row" style={rowAt(1)}>
        <div className="cm-lg-corner" role="columnheader">
          <span className="cm-lg-folio">{t({ fr: "Grand livre · exercice 2026", en: "Ledger · financial year 2026", ar: "دفتر الأستاذ · السنة المالية 2026", da: "الدفتر الكبير · العام المالي 2026" })}</span>
          <span className="cm-lg-unit">{t({ fr: "Honoraires fixes, hors taxes, par mois", en: "Fixed fees, excluding VAT, per month", ar: "أتعاب ثابتة، قبل الضريبة، شهريًا", da: "أتعاب ثابتة، بلا ضريبة، فالشهر" })}</span>
        </div>
        {OFFERS.map((o) => (
          <div key={o.id} className="cm-lg-offer" role="columnheader" data-pop={o.pop || undefined}>
            {o.pop && <span className="cm-stamp" aria-hidden="true"><span>{popular}</span></span>}
            <Link className="cm-lg-name" href={`${BASE}/offres/${o.slug}`}>{t(o.name)}{o.pop && <span className="cm-sr"> ({popular})</span>}</Link>
            <span className="cm-lg-for">{t(o.tagline)}</span>
            <span className="cm-lg-price"><small>{t({ fr: "dès", en: "from", ar: "ابتداءً من", da: "من" })}</small> <b>{eur(o.from)}</b> <small>{ht} / {t({ fr: "mois", en: "month", ar: "شهر", da: "شهر" })}</small></span>
          </div>
        ))}
      </div>
      {OFFER_ROWS.map(([label, ...cells], i) => (
        <div key={label.fr} className="cm-lg-row" role="row" style={rowAt(i + 2)}>
          <div className="cm-lg-label" role="rowheader"><span className="cm-lg-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{t(label)}</div>
          {cells.map((v, j) => <div key={j} className="cm-lg-cell" role="cell" data-pop={OFFERS[j].pop || undefined}><Mark v={v} /></div>)}
        </div>
      ))}
      <div className="cm-lg-row cm-lg-foot" role="row" style={rowAt(OFFER_ROWS.length + 2)}>
        <div className="cm-lg-label" role="rowheader"><span className="cm-lg-n" aria-hidden="true">{arrow}</span>{t({ fr: "Votre interlocuteur", en: "Your contact", ar: "محاورك", da: "اللي متبع الملف ديالك" })}</div>
        {OFFERS.map((o) => (
          <div key={o.id} className="cm-lg-cell cm-lg-who" role="cell" data-pop={o.pop || undefined}>
            <span>{member(o.manager).name}{o.also ? <><br />{t({ fr: "et", en: "and", ar: "و", da: "و" })} {member(o.also).name}</> : null}</span>
            <Link className="cm-lg-link" href={`${BASE}/offres/${o.slug}`} aria-label={t({ fr: `Détail de l’offre ${t(o.name)}`, en: `${t(o.name)} package in detail`, ar: `تفاصيل عرض ${t(o.name)}`, da: `التفاصيل ديال العرض ${t(o.name)}` })}>{t({ fr: "Détail", en: "Details", ar: "التفاصيل", da: "التفاصيل" })} <span aria-hidden="true">{arrow}</span></Link>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Sommaire éditorial des actualités : date, rubrique, titre, temps de lecture. */
export function NewsIndex({ items, lead = false }: { items: Article[]; lead?: boolean }) {
  const { t, mon, arrow } = useFx();
  return (
    <ol className="cm-idx" data-lead={lead || undefined}>
      {items.map((a) => (
        <li key={a.slug}>
          <Link href={`${BASE}/actualites/${a.slug}`}>
            <time dateTime={a.date}><b>{Number(a.date.slice(8, 10))}</b>{mon(a.date)} {a.date.slice(0, 4)}</time>
            <span className="cm-idx-cat">{t(CAT_LABEL[a.cat])}</span>
            <span className="cm-idx-t"><span className="cm-idx-h">{t(a.title)}</span><span className="cm-idx-x">{t(a.excerpt)}</span></span>
            <span className="cm-idx-m">{t({ fr: `${a.mins} min`, en: `${a.mins} min`, ar: `${a.mins} دقائق`, da: `${a.mins} دقايق` })}<span>{t({ fr: "par", en: "by", ar: "بقلم", da: "كتبها" })} {member(a.by).first}</span></span>
            <span className="cm-idx-go" aria-hidden="true">{arrow}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Le tableau de bord mensuel, tel qu'il arrive dans l'espace client : une page, quatre chiffres, un commentaire. */
export function TableauDeBord() {
  const f = useFx();
  const { t, eur, pct, monthName, dayMonth } = f;
  const tb = TABLEAU;
  const by = member(tb.by);
  const max = Math.max(...tb.rolling);
  const low = Math.min(...tb.rolling);
  const monthAt = (i: number) => monthName(`${addM(tb.rollingFrom, i)}`);
  const at = (v: number) => monthAt(tb.rolling.indexOf(v));
  const growth = Math.round(((tb.ca - tb.caPrev) / tb.caPrev) * 1000) / 10;
  const period = `${monthName(tb.period)} ${tb.period.slice(0, 4)}`;
  const ofPeriod = t({ fr: de(monthName(tb.period)), en: monthName(tb.period), ar: monthName(tb.period), da: monthName(tb.period) });
  return (
    <figure className="cm-tb" aria-label={t({ fr: `Exemple de tableau de bord mensuel : ${period}`, en: `A monthly dashboard: ${period}`, ar: `لوحة قيادة شهرية: ${period}`, da: `تابلو ديال الشهر: ${period}` })}>
      <div className="cm-tb-sheet" data-no-motion>
        <header className="cm-tb-head">
          <p className="cm-paper-logo">Cabinet <em>Moreau</em></p>
          <p className="cm-tb-ref">{t({ fr: "Tableau de bord", en: "Dashboard", ar: "لوحة القيادة", da: "التابلو" })}<br /><bdi>Atelier Bonnard SARL</bdi></p>
          <p className="cm-tb-title">{monthName(tb.period)} <span>{tb.period.slice(0, 4)}</span></p>
        </header>
        <dl className="cm-tb-kpis">
          <div><dt>{t({ fr: "Chiffre d’affaires", en: "Revenue", ar: "رقم المعاملات", da: "رقم المعاملات" })}</dt><dd>{eur(tb.ca)}</dd><dd className="cm-tb-delta" data-up>{t({ fr: `+${pct(growth, 1)} sur un an`, en: `+${pct(growth, 1)} year on year`, ar: `${pct(growth, 1)}+ على سنة`, da: `${pct(growth, 1)}+ على عام` })}</dd></div>
          <div><dt>{t({ fr: "Marge", en: "Margin", ar: "الهامش", da: "الربح" })}</dt><dd>{pct(tb.marge)}</dd><dd className="cm-tb-delta">{t({ fr: "stable", en: "steady", ar: "مستقر", da: "ثابت" })}</dd></div>
          <div><dt>{t({ fr: "Trésorerie", en: "Cash", ar: "الخزينة", da: "الصندوق" })}</dt><dd>{eur(tb.treso)}</dd><dd className="cm-tb-delta">{t({ fr: `${String(tb.tresoMonths).replace(".", ",")} mois de charges`, en: `${tb.tresoMonths} months of costs`, ar: `${tb.tresoMonths} أشهر من التكاليف`, da: `${tb.tresoMonths} شهور ديال المصاريف` })}</dd></div>
          <div data-due><dt>{t({ fr: "TVA à payer", en: "VAT to pay", ar: "الضريبة المستحقة", da: "TVA اللي خاصها تتخلص" })}</dt><dd>{eur(tb.tva)}</dd><dd className="cm-tb-delta">{t({ fr: `avant le ${dayMonth(tb.tvaDue)}`, en: `by ${dayMonth(tb.tvaDue)}`, ar: `قبل ${dayMonth(tb.tvaDue)}`, da: `قبل ${dayMonth(tb.tvaDue)}` })}</dd></div>
        </dl>
        <div className="cm-tb-chart" role="img" aria-label={t({
          fr: `Chiffre d’affaires des douze derniers mois : au plus bas en ${at(low)} (${eur(low)}), au plus haut en ${at(max)} (${eur(max)}).`,
          en: `Revenue over the last twelve months: lowest in ${at(low)} (${eur(low)}), highest in ${at(max)} (${eur(max)}).`,
          ar: `رقم المعاملات خلال الأشهر الاثني عشر الأخيرة: أدناه في ${at(low)} (${eur(low)})، وأعلاه في ${at(max)} (${eur(max)}).`,
          da: `رقم المعاملات ديال 12 شهر اللخرين: أقل حاجة ف ${at(low)} (${eur(low)})، وأكثر حاجة ف ${at(max)} (${eur(max)}).`,
        })}>
          <p>{t({ fr: "Chiffre d’affaires, douze mois glissants", en: "Revenue, rolling twelve months", ar: "رقم المعاملات، آخر اثني عشر شهرًا", da: "رقم المعاملات، 12 شهر اللخرين" })}</p>
          <div className="cm-tb-bars" aria-hidden="true">
            {tb.rolling.map((v, i) => <span key={i} data-now={i === tb.rolling.length - 1 || undefined} style={{ ["--h" as string]: `${Math.round((v / max) * 100)}%` }}><i>{initial(monthAt(i))}</i></span>)}
          </div>
        </div>
        <blockquote className="cm-tb-note">
          <p>{t(tb.note)}</p>
          <footer>{by.name}, {dayMonth(tb.sentOn)}</footer>
        </blockquote>
      </div>
      <div className="cm-tb-mock" aria-hidden="true" data-no-motion>
        <div className="cm-mock-top"><span>{t({ fr: "Espace client", en: "Client area", ar: "فضاء العميل", da: "الفضاء ديال الكليان" })}</span><b>{t({ fr: "Bonjour Camille", en: "Hello Camille", ar: "مرحبًا كاميل", da: "السلام كاميل" })}</b></div>
        <div className="cm-mock-row" data-tone="warn"><span>{t({ fr: `TVA ${ofPeriod}`, en: `${ofPeriod} VAT`, ar: `ضريبة ${ofPeriod}`, da: `TVA ديال ${ofPeriod}` })}</span><b>{eur(tb.tva)} · {t({ fr: "à valider", en: "to approve", ar: "للمصادقة", da: "خاصها تصادق" })}</b></div>
        <div className="cm-mock-row"><span>{t({ fr: `Pièces ${ofPeriod}`, en: `${ofPeriod} documents`, ar: `وثائق ${ofPeriod}`, da: `الوراق ديال ${ofPeriod}` })}</span><b>{t({ fr: "3 sur 5", en: "3 of 5", ar: "3 من 5", da: "3 من 5" })}</b><i style={{ ["--w" as string]: "60%" }} /></div>
        <div className="cm-mock-msg"><span className="cm-av" data-size="sm" data-who="lea">LF</span><p>{t({ fr: "Il nous manque deux relevés pour préparer la TVA. Merci !", en: "We’re missing two statements to prepare the VAT. Thank you!", ar: "ينقصنا كشفان لإعداد التصريح الضريبي. شكرًا!", da: "خاصنا جوج كشوفات باش نوجدو الـTVA. شكرا!" })}</p></div>
      </div>
    </figure>
  );
}
const addM = (m: string, n: number) => { const [y, mo] = m.split("-").map(Number); const d = new Date(y, mo - 1 + n, 1, 12); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
/** First letter of a month name, upper-case in Latin script. */
const initial = (s: string) => s.slice(0, 1).toUpperCase();

/** La carte de visite du cabinet : adresse, téléphone, horaires, métro. */
export function CarteVisite() {
  const { t } = useFx();
  return (
    <address className="cm-card-visite">
      <p className="cm-paper-logo">Cabinet <em>Moreau</em></p>
      <p className="cm-cv-kind">{t({ fr: "Expertise comptable", en: "Chartered accountants", ar: "خبرة محاسبية", da: "خبرة فالمحاسبة" })}</p>
      <p><bdi>{ADDRESS}</bdi></p>
      <p><a href={`tel:${PHONE_HREF}`} dir="ltr">{PHONE}</a></p>
      <p>{t({ fr: <>Du lundi au vendredi<br />8&nbsp;h&nbsp;30 – 12&nbsp;h&nbsp;30 · 14&nbsp;h – 18&nbsp;h&nbsp;30</>, en: <>Monday to Friday<br />8:30 am – 12:30 pm · 2 pm – 6:30 pm</>, ar: <>من الاثنين إلى الجمعة<br /><bdi dir="ltr">8:30 – 12:30 · 14:00 – 18:30</bdi></>, da: <>من الاثنين حتى للجمعة<br /><bdi dir="ltr">8:30 – 12:30 · 14:00 – 18:30</bdi></> })}</p>
      <p className="cm-cv-metro">{t({ fr: "Métro A · Foch ou Masséna", en: "Metro line A · Foch or Masséna", ar: "الميترو A · محطة Foch أو Masséna", da: "الميترو A · Foch ولا Masséna" })}</p>
    </address>
  );
}

export function Body({ blocks }: { blocks: Block[] }) {
  const { t } = useFx();
  return (
    <>
      {blocks.map((b, i) => {
        if (b[0] === "h2") return <h2 key={i}>{t(b[1])}</h2>;
        if (b[0] === "ul") return <ul key={i}>{b[1].map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>;
        if (b[0] === "note") return <aside key={i} className="cm-note"><span aria-hidden="true">❦</span><p>{t(b[1])}</p></aside>;
        return <p key={i}>{t(b[1])}</p>;
      })}
    </>
  );
}

export function Faq({ items, id }: { items: ([Tx, Tx] | [string, string])[]; id?: string }) {
  const { t } = useFx();
  return (
    <div className="cm-faq" id={id}>
      {items.map(([q, a], i) => (
        <details key={i}>
          <summary>{t(q)}</summary>
          <p>{t(a)}</p>
        </details>
      ))}
    </div>
  );
}
