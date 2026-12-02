// Server sections of the home page and a few inner pages. They read the page's language with getI18n().
import Link from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { L } from "./copy";
import { ALMANAC, BASE, DAY, EXTRA_INFO, OFFERS, ROOMS, ROUTES, SUPPER_MENU, WEEKEND_UPLIFT, fmtMins, monthBand, roomById } from "./data";
import { smooth } from "./art";
import { I18N } from "./i18n";
import { Photo } from "./ui";

const usdOf = (i: I18n) => (n: number) => i.money(Math.round(n), "USD", { maximumFractionDigits: 0 });

/* ---------- rooms as an editorial index: hover or focus a row and the photograph changes ---------- */

export async function RoomIndex() {
  const i = await getI18n(I18N);
  const { t } = i;
  const usd = usdOf(i);
  return (
    <div className="ah-ix">
      <div className="ah-ix-frames" aria-hidden="true" data-no-motion>
        {ROOMS.map((r) => (
          <figure key={r.id} className="ah-ix-frame">
            <Photo r={r} at={r.pos ?? r.crops[0]} zoom sizes="(max-width: 900px) 0px, 520px" />
            <figcaption><b><bdi>{r.name}</bdi></b> {t(r.kind)}</figcaption>
          </figure>
        ))}
      </div>
      <ol className="ah-ix-list">
        {ROOMS.map((r, n) => (
          <li key={r.id} className="ah-ix-row">
            <span className="ah-ix-no" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
            <div className="ah-ix-thumb"><Photo r={r} zoom sizes="92vw" /></div>
            <h3 className="ah-ix-name"><Link href={`${BASE}/rooms/${r.slug}`}><bdi>{r.name}</bdi></Link></h3>
            <p className="ah-ix-kind">{t(r.kind)} · {r.units === 1 ? t({ en: "one of a kind", fr: "unique", ar: "فريد من نوعه", da: "واحد ف نوعو" }) : t({ en: `${r.units} alike`, fr: `${r.units} identiques`, ar: `${r.units} متماثلة`, da: `${r.units} بحال بحال` })}</p>
            <p className="ah-ix-rate"><span>{t({ en: "From", fr: "Dès", ar: "ابتداءً من", da: "من" })}</span> {usd(r.rate)}</p>
            <p className="ah-ix-facts">
              <span><small>{t(L.sleeps)}</small> {r.sleeps}</span>
              <span><small>{t({ en: "Bed", fr: "Lit", ar: "السرير", da: "الناموسية" })}</small> {t(r.bed)}</span>
              <span><small>{t({ en: "View", fr: "Vue", ar: "الإطلالة", da: "المنظر" })}</small> {t(r.view)}</span>
            </p>
            <p className="ah-ix-detail">{t(r.detail)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- a day at the house: the sun's arc over four hours ---------- */

/** Where the sun stands at 7:30, 11:00 and 16:00, over the left edge of each column (viewBox units = px in height). */
const SUN = [[14, 104], [326, 34], [637, 70]] as const;

export async function DayLine() {
  const { t } = await getI18n(I18N);
  return (
    <section className="ah-day" aria-labelledby="ah-day-h">
      <div className="ah-day-in">
        <div className="ah-day-head">
          <p className="ah-day-kicker">{t({ en: "A day at the house", fr: "Une journée à la maison", ar: "يوم في البيت", da: "نهار ف الدار" })}</p>
          <h2 id="ah-day-h">{t({ en: <>Nothing to plan. <em>Everything to do.</em></>, fr: <>Rien à prévoir. <em>Tout à faire.</em></>, ar: <>لا شيء لتخطط له. <em>وكل شيء لتفعله.</em></>, da: <>والو ما تخطط ليه. <em>وكلشي تديرو.</em></> })}</h2>
        </div>
        <svg className="ah-day-arc" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">
          <path d={smooth([[0, 150], ...SUN, [800, 136], [1200, 150]])} fill="none" stroke="rgba(245,239,226,.45)" strokeWidth="1.5" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="136" x2="1200" y2="136" stroke="rgba(245,239,226,.3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="ah-day-line">
          {DAY.map((d, n) => (
            <li key={d.time} style={{ ["--alt" as string]: n < 3 ? `${SUN[n][1]}px` : "40px" }} data-night={n === 3 || undefined}>
              <i className="ah-day-orb" aria-hidden="true" />
              <time>{d.time}</time>
              <h3>{t(d.h)}</h3>
              <p>{t(d.p)}</p>
              <small>{t(d.at)}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- the supper menu, printed ---------- */

export async function MenuCard() {
  const i = await getI18n(I18N);
  const { t } = i;
  const usd = usdOf(i);
  return (
    <div className="ah-mc">
      <svg className="ah-mc-mark" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M16 3 L26 17 H20 L27 27 H5 L12 17 H6 Z" fill="currentColor" /><rect x="15" y="27" width="2" height="3" fill="currentColor" /></svg>
      <p className="ah-mc-over" dir="ltr">The Alder House</p>
      <h3 className="ah-mc-title">{t(EXTRA_INFO.supper.name)}</h3>
      <p className="ah-mc-when">{t({ en: "Thursday to Sunday · seatings at 19:00 and 20:30 · in the old parlour", fr: "Du jeudi au dimanche · services à 19:00 et 20:30 · dans l’ancien salon", ar: "من الخميس إلى الأحد · موعدان: 19:00 و20:30 · في الصالون القديم", da: "من الخميس حتى للحد · فوقتين: 19:00 و20:30 · ف الصالون القديم" })}</p>
      <ol className="ah-mc-courses">
        {SUPPER_MENU.map(([course, dish]) => <li key={dish.en}>{course && <span className="ah-mc-course">{t(course)}</span>}<span className="ah-mc-dish">{t(dish)}</span></li>)}
      </ol>
      <p className="ah-mc-price">{t({
        en: <><b>{usd(EXTRA_INFO.supper.price)}</b> a person, five courses · wine from New York State producers, {usd(45)}</>,
        fr: <><b>{usd(EXTRA_INFO.supper.price)}</b> par personne, cinq plats · vins de producteurs de l’État de New York, {usd(45)}</>,
        ar: <><b>{usd(EXTRA_INFO.supper.price)}</b> للشخص، خمسة أطباق · نبيذ من منتجي ولاية نيويورك، {usd(45)}</>,
        da: <><b>{usd(EXTRA_INFO.supper.price)}</b> للواحد، خمسة د الطباسل · النبيذ من المنتجين ديال ولاية نيويورك، {usd(45)}</>,
      })}</p>
      <p className="ah-mc-fine">{t({ en: "Vegetarians and most allergies cooked for with a day's notice. Thursday to Saturday for guests of the house; on Sundays two tables are kept for visitors.", fr: "Végétariens et la plupart des allergies pris en compte avec un jour de préavis. Du jeudi au samedi pour les hôtes de la maison ; le dimanche, deux tables sont gardées pour les visiteurs.", ar: "نطهو للنباتيين ولمعظم حالات الحساسية إن أُبلغنا قبل يوم. من الخميس إلى السبت لنزلاء البيت، وأيام الأحد تُحجز طاولتان للزوار.", da: "كنطيبو للنباتيين ولأغلب الحساسيات إلا علمتونا نهار قبل. من الخميس حتى للسبت للضياف ديال الدار؛ ونهار الحد كنخليو جوج طبلات للزوار." })}</p>
    </div>
  );
}

/* ---------- the year at the house ---------- */

export async function Almanac() {
  const i = await getI18n(I18N);
  const { t } = i;
  const usd = usdOf(i);
  const loc = i.lang === "en" ? "en-US" : i.locale;
  const now = new Date();
  const rows = ALMANAC.map((a, m) => {
    const year = m < now.getMonth() ? now.getFullYear() + 1 : now.getFullYear();
    return { ...a, m, name: new Date(2026, m, 1, 12).toLocaleDateString(loc, { month: i.lang === "en" ? "short" : "long" }), band: monthBand(year, m) };
  });
  const K = {
    garden: t({ en: "Garden", fr: "Jardin", ar: "الحديقة", da: "الجردة" }),
    table: t({ en: "Table", fr: "Table", ar: "المائدة", da: "الطبلة" }),
    walk: t({ en: "Walk", fr: "Balade", ar: "النزهة", da: "التسارية" }),
    rooms: t(L.rooms),
  };
  return (
    <div className="ah-alm-wrap" role="region" aria-label={t({ en: "Month by month", fr: "Mois par mois", ar: "شهرًا بشهر", da: "شهر بشهر" })} tabIndex={0}>
      <table className="ah-alm">
        <thead>
          <tr>
            <th scope="col">{t({ en: "Month", fr: "Mois", ar: "الشهر", da: "الشهر" })}</th>
            <th scope="col">{t({ en: "Average high", fr: "Maximale moyenne", ar: "متوسط الحرارة القصوى", da: "معدل السخانة الكبيرة" })}</th>
            <th scope="col">{t({ en: "In the garden", fr: "Au jardin", ar: "في الحديقة", da: "ف الجردة" })}</th>
            <th scope="col">{t({ en: "On the table", fr: "Sur la table", ar: "على المائدة", da: "فوق الطبلة" })}</th>
            <th scope="col">{t({ en: "Worth the walk", fr: "La balade du mois", ar: "نزهة تستحق", da: "التسارية اللي تستاهل" })}</th>
            <th scope="col">{t({ en: "Rooms a night", fr: "Chambres par nuit", ar: "الغرف في الليلة", da: "البيوت ف الليلة" })}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.m}>
              <th scope="row">{r.name}</th>
              <td className="ah-alm-t"><span className="ah-alm-bar" style={{ ["--t" as string]: ((r.high - 25) / 62).toFixed(2) }} aria-hidden="true" /><span dir="ltr">{i.lang === "en" ? `${r.high}°F` : `${r.high}°F · ${Math.round(((r.high - 32) * 5) / 9)}°C`}</span></td>
              <td data-k={K.garden}>{t(r.garden)}</td>
              <td data-k={K.table}>{t(r.table)}</td>
              <td data-k={K.walk}>{t(r.walk)}</td>
              <td className="ah-alm-rate" data-k={K.rooms}><bdi dir="ltr">{usd(r.band[0])} – {usd(r.band[1])}</bdi></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ah-alm-hint">{t({ en: "Swipe for the other months.", fr: "Faites défiler pour les autres mois.", ar: "اسحب لرؤية بقية الأشهر.", da: "زلّق باش تشوف الشهور الأخرين." })}</p>
    </div>
  );
}

/* ---------- offers, as facts with their conditions and a worked example ---------- */

function example(i: I18n, id: (typeof OFFERS)[number]["id"]) {
  const { t } = i;
  const usd = usdOf(i);
  if (id === "midweek") { const r = roomById("moss")!; return t({ en: <>Three nights in a Moss attic room, Sunday to Wednesday: {usd(r.rate * 3)}, and you pay <b>{usd(r.rate * 2)}</b>.</>, fr: <>Trois nuits dans une chambre mansardée Moss, du dimanche au mercredi : {usd(r.rate * 3)}, et vous payez <b>{usd(r.rate * 2)}</b>.</>, ar: <>ثلاث ليالٍ في غرفة علّية Moss، من الأحد إلى الأربعاء: {usd(r.rate * 3)}، وتدفع <b>{usd(r.rate * 2)}</b>.</>, da: <>تلت ليالي ف بيت السطح Moss، من الحد حتى للربع: {usd(r.rate * 3)}، ونتا كتخلص <b>{usd(r.rate * 2)}</b>.</> }); }
  if (id === "long") { const r = roomById("fern")!; return t({ en: <>Five weeknights in a Fern garden room: {usd(r.rate * 5)}, and you pay <b>{usd(r.rate * 5 * 0.85)}</b>.</>, fr: <>Cinq nuits en semaine dans une chambre jardin Fern : {usd(r.rate * 5)}, et vous payez <b>{usd(r.rate * 5 * 0.85)}</b>.</>, ar: <>خمس ليالٍ وسط الأسبوع في غرفة حديقة Fern: {usd(r.rate * 5)}، وتدفع <b>{usd(r.rate * 5 * 0.85)}</b>.</>, da: <>خمسة د الليالي وسط السيمانة ف بيت الجردة Fern: {usd(r.rate * 5)}، ونتا كتخلص <b>{usd(r.rate * 5 * 0.85)}</b>.</> }); }
  const r = roomById("birch")!;
  return t({ en: <>Friday and Saturday in a Birch suite, {usd(r.rate * (1 + WEEKEND_UPLIFT) * 2)}, with supper for two worth <b>{usd(EXTRA_INFO.supper.price * 2)}</b> on the house.</>, fr: <>Vendredi et samedi dans une suite Birch, {usd(r.rate * (1 + WEEKEND_UPLIFT) * 2)}, avec un souper pour deux d’une valeur de <b>{usd(EXTRA_INFO.supper.price * 2)}</b> offert par la maison.</>, ar: <>الجمعة والسبت في جناح Birch، {usd(r.rate * (1 + WEEKEND_UPLIFT) * 2)}، مع عشاء لشخصين قيمته <b>{usd(EXTRA_INFO.supper.price * 2)}</b> على حساب البيت.</>, da: <>الجمعة والسبت ف جناح Birch، {usd(r.rate * (1 + WEEKEND_UPLIFT) * 2)}، مع العشا لجوج كيسوى <b>{usd(EXTRA_INFO.supper.price * 2)}</b> على حساب الدار.</> });
}

export async function OffersLedger({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className="ah-ledger">
      {OFFERS.map((o, n) => (
        <li key={o.id} className="ah-ledger-row">
          <p className="ah-ledger-no" aria-hidden="true">{String(n + 1).padStart(2, "0")}</p>
          <div className="ah-ledger-name">
            <p className="ah-ledger-when">{t(o.tag)}</p>
            <H>{t(o.name)}</H>
          </div>
          <div className="ah-ledger-terms">
            <p>{t(o.line)}</p>
            <p className="ah-ledger-rule"><b>{t({ en: "Conditions", fr: "Conditions", ar: "الشروط", da: "الشروط" })}</b> {t(o.rule)}</p>
          </div>
          <div className="ah-ledger-eg">
            <p><span>{t({ en: "Worked out", fr: "Exemple chiffré", ar: "مثال محسوب", da: "مثال بالحساب" })}</span> {example(i, o.id)}</p>
            <Link className="ah-link" href={`${BASE}/book?offer=${o.id}`}>{t({ en: "Book with this offer", fr: "Réserver avec cette offre", ar: "احجز بهذا العرض", da: "حجز بهاد العرض" })} {t(L.arrow)}</Link>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- getting here from New York, drawn as lines ---------- */

export async function Routes() {
  const { t } = await getI18n(I18N);
  return (
    <div className="ah-routes">
      {ROUTES.map((rt) => (
        <div key={rt.mode.en} className="ah-rt">
          <p className="ah-rt-mode"><b>{t(rt.mode)}</b><span>{t(rt.total)}</span></p>
          <ol className="ah-rt-line">
            {rt.stops.map((s, n) => {
              const hop = rt.hops[n];
              return (
                <li key={s.en} style={hop ? { ["--w" as string]: hop.mins } : undefined} data-end={!hop || undefined}>
                  <span className="ah-rt-stop">{t(s)}</span>
                  {hop && <span className="ah-rt-hop" data-ours={hop.ours || undefined}>{t(hop.how)}<b>{t(fmtMins(hop.mins))}</b></span>}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

