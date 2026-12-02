import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, EXPERIENCES, NEARBY, PHOTO_META } from "../../data";
import { GroundsMap } from "../../GroundsMap";
import { I18N } from "../../i18n";
import { PhotoSlot } from "../../Stand";
import { AddToStay } from "../../AddToStay";

export const generateMetadata = () => pageMeta(I18N, "/experiences", {
  title: L.experiences,
  description: { en: "A cedar sauna by the creek, trails through twelve acres, e-bikes on the rail trail and supper by the fire.", fr: "Un sauna en cèdre au bord du ruisseau, des sentiers sur cinq hectares, des vélos électriques sur la voie verte et un souper au coin du feu.", ar: "ساونا من خشب الأرز بجانب الجدول، ودروب عبر خمسة هكتارات، ودراجات كهربائية على درب السكة القديمة، وعشاء بجانب النار.", da: "ساونا ديال الأرز حدا الساقية، ثنيات ف خمسة هكتارات، بيكالات كهربائية ف الثنية ديال التران القديم، والعشا حدا العافية." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/experiences`, label: t(L.experiences) }]} eyebrow={t({ en: "At the house and nearby", fr: "À la maison et aux alentours", ar: "في البيت وما حوله", da: "ف الدار وف الدوار" })} title={t({ en: "Nothing to plan. Everything to do.", fr: "Rien à prévoir. Tout à faire.", ar: "لا شيء لتخطّط له. وكل شيء لتفعله.", da: "والو باش تخطط. وكلشي باش دير." })}
        intro={t({ en: "Everything here can be booked with your stay, or added later from your booking page.", fr: "Tout ici peut être réservé avec votre séjour, ou ajouté plus tard depuis votre page de réservation.", ar: "يمكن حجز كل ما هنا مع إقامتك، أو إضافته لاحقًا من صفحة حجزك.", da: "كلشي هنا تقدر تحجزو مع الإقامة ديالك، ولا تزيدو من بعد من الصفحة ديال الحجز ديالك." })} />
      <section className="ah-section">
        <div className="ah-exp-grid">
          {EXPERIENCES.map((x) => (
            <article key={x.id} className="ah-exp">
              <h2>{t(x.name)}</h2>
              <p className="ah-exp-meta">{[t(x.when), x.length ? t(x.length) : null, t(x.price)].filter(Boolean).join(" · ")}</p>
              <p>{t(x.text)}</p>
              {x.extra && <AddToStay extra={x.extra} name={t(x.name)} />}
            </article>
          ))}
        </div>
      </section>
      <section className="ah-grounds" aria-labelledby="ah-exp-map-h">
        <div className="ah-grounds-in">
          <div className="ah-head ah-head-wide">
            <p className="ah-eyebrow">{t({ en: "The grounds", fr: "Le domaine", ar: "الأراضي", da: "الأرض ديال الدار" })}</p>
            <h2 id="ah-exp-map-h">{t({ en: "Where everything is, and how far on foot", fr: "Où se trouve chaque chose, et à quelle distance à pied", ar: "أين يقع كل شيء، وكم يبعد سيرًا على الأقدام", da: "فين كاينة كل حاجة، وشحال بعيدة على رجليك" })}</h2>
          </div>
          <GroundsMap />
        </div>
      </section>
      <section className="ah-section ah-exp-plates" aria-label={t({ en: "The sauna and the trail", fr: "Le sauna et le sentier", ar: "الساونا والدرب", da: "الساونا والثنية" })}>
        <figure><PhotoSlot k="sauna" className="ah-plate-img" /><figcaption>{t(PHOTO_META.sauna.caption)}</figcaption></figure>
        <figure><PhotoSlot k="trail" className="ah-plate-img" /><figcaption>{t(PHOTO_META.trail.caption)}</figcaption></figure>
      </section>
      <section className="ah-section ah-nearby">
        <h2 className="ah-h2">{t({ en: "Nearby", fr: "Aux alentours", ar: "في الجوار", da: "قريب" })}</h2>
        <ul>{NEARBY.map(([name, line, dist]) => <li key={name}><b><bdi>{name}</bdi></b><span>{t(line)}</span><small>{t(dist)}</small></li>)}</ul>
        <p className="ah-muted">{t({ en: "Ask at the desk for maps, trail conditions and a table at the places we like.", fr: "Demandez à la réception des cartes, l’état des sentiers et une table dans les adresses que nous aimons.", ar: "اطلب من الاستقبال الخرائط وأحوال الدروب وحجز طاولة في الأماكن التي نحبها.", da: "طلب من الاستقبال الخرايط، الحالة ديال الثنيات، وطبلة ف البلايص اللي كنبغيو." })}</p>
      </section>
    </>
  );
}
