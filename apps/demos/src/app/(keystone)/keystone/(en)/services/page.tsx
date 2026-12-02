import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FINISH, KINDS, KIND_LIST, PHOTO_META, ROOM_PLAIN, ROOM_WORD, W, aboutWeeks, arrow, estimate, img, money, range, sqft, typical, usd } from "../../data";
import { I18N } from "../../i18n";
import { RoomGlyph } from "../../Plans";

export const generateMetadata = () => pageMeta(I18N, "/services", {
  title: W.services,
  description: { en: "Kitchen and bathroom remodeling, basement finishing and decks across the Denver metro, with typical price ranges.", fr: "Rénovation de cuisines et de salles de bains, aménagement de sous-sols et terrasses dans l’agglomération de Denver, avec des fourchettes de prix types.", ar: "تجديد المطابخ والحمّامات وتشطيب الأقبية والشرفات الخشبية في منطقة دنفر، مع نطاقات أسعار معتادة.", da: "تجديد الكوزينات والحمّامات، تجهيز الكاڤات والتيراسات ف دنڤر والنواحي، مع الأثمنة العادية." },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/services`, label: t(W.services) }]} eyebrow={t({ en: "Four things, done properly", fr: "Quatre métiers, bien faits", ar: "أربعة أشياء، بإتقان", da: "ربعة ديال الحوايج، مديورين مزيان" })} title={t(W.services)}
        intro={t({ en: "We stick to the rooms we know best. Each service shows what the price covers and the range for a typical Denver job at each finish level; the instant estimate gets you closer for your own space.", fr: "Nous nous en tenons aux pièces que nous connaissons le mieux. Chaque service indique ce que couvre le prix et la fourchette d’un chantier type à Denver pour chaque niveau de finition ; l’estimation immédiate vous rapproche de votre propre espace.", ar: "نلتزم بالغرف التي نعرفها جيدًا. تبيّن كل خدمة ما يغطيه السعر والنطاق لعمل معتاد في دنفر لكل مستوى تشطيب، ويقرّبك التقدير الفوري من مساحتك أنت.", da: "كنبقاو ف البيوت اللي كنعرفو مزيان. كل خدمة كتبين شنو داخل ف الثمن وشحال كتكون خدمة عادية ف دنڤر ف كل مستوى ديال الفينيسيون؛ والتقدير الدغيا كيقربك للبلاصة ديالك." })} />
      <section className="ks-section">
        <ol className="ks-svc-list">
          {KIND_LIST.map((k, n) => {
            const p = KINDS[k];
            const ty = typical(k);
            const ranges = FINISH.map((f) => ({ f, ...estimate(k, ty, f.id, []) }));
            const top = ranges[ranges.length - 1].high;
            const meta = PHOTO_META[p.img];
            return (
              <li key={k} className="ks-svc-row" data-flip={n % 2 === 1 || undefined} data-no-motion>
                <figure className="ks-svc-pic">
                  <img src={img(p.img)} alt={t(meta.alt)} width={meta.w} height={meta.h} loading={n === 0 ? "eager" : "lazy"} decoding="async" />
                  <figcaption className="ks-mono"><RoomGlyph kind={k} />{t({ en: "Sheet", fr: "Planche", ar: "اللوحة", da: "اللوحة" })} S{n + 1} · {t(p.name)}</figcaption>
                </figure>
                <div className="ks-svc-body">
                  <p className="ks-mono ks-svc-tag">{t({ en: `From ${usd(i, p.base)} per sq ft · ${aboutWeeks(i, p.weeks)}`, fr: `Dès ${usd(i, p.base)} le pi² · ${aboutWeeks(i, p.weeks)}`, ar: `ابتداءً من ${usd(i, p.base)} للقدم المربع · ${aboutWeeks(i, p.weeks)}`, da: `من ${usd(i, p.base)} للقدم المربع · ${aboutWeeks(i, p.weeks)}` })}</p>
                  <h2><Link href={`${BASE}/services/${p.slug}`}>{t(p.name)}</Link></h2>
                  <p>{t(p.intro)}</p>
                  <ul className="ks-ticks ks-svc-inc" aria-label={t({ en: `What a ${t(ROOM_PLAIN[k])} price covers`, fr: `Ce que couvre le prix (${t(ROOM_PLAIN[k])})`, ar: `ما يغطيه سعر ${t(ROOM_PLAIN[k])}`, da: `شنو داخل ف الثمن ديال ${t(ROOM_PLAIN[k])}` })}>{p.includes.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
                  <table className="ks-svc-ranges">
                    <caption className="ks-mono">{t({ en: `Typical ${t(ROOM_PLAIN[k])}, ${sqft(i, ty)}`, fr: `${t(ROOM_PLAIN[k])} type, ${sqft(i, ty)}`, ar: `${t(ROOM_PLAIN[k])} معتاد، ${sqft(i, ty)}`, da: `${t(ROOM_PLAIN[k])} عادي، ${sqft(i, ty)}` })}</caption>
                    <tbody>
                      {ranges.map((r) => (
                        <tr key={r.f.id}>
                          <th scope="row">{t(r.f.name)}</th>
                          <td aria-hidden="true"><span className="ks-svc-rbar"><i style={{ insetInlineStart: `${(r.low / top) * 100}%`, width: `${((r.high - r.low) / top) * 100}%` }} /></span></td>
                          <td className="ks-mono">{range(i, money(i, r.low), money(i, r.high))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="ks-cta"><Link className="ks-btn ks-btn-sm" href={`${BASE}/estimate?type=${k}`}>{t({ en: `Estimate my ${t(ROOM_PLAIN[k])}`, fr: `Estimer ${k === "basement" ? "mon" : "ma"} ${t(ROOM_PLAIN[k])}`, ar: `قدّر تكلفة ${t(ROOM_WORD[k])}`, da: `قدّر ${t(ROOM_WORD[k])}` })}</Link><Link className="ks-link" href={`${BASE}/services/${p.slug}`}>{t({ en: "Permits, upgrades, questions", fr: "Permis, options, questions", ar: "التصاريح والإضافات والأسئلة", da: "الرخص، الزيادات والأسئلة" })} {arrow(i)}</Link></div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
