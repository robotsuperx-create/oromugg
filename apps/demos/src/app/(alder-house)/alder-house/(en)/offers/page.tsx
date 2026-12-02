import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { OffersLedger } from "../../sections";

export const generateMetadata = () => pageMeta(I18N, "/offers", {
  title: L.offers,
  description: { en: "Midweek nights, longer stays and supper included: offers you only get by booking The Alder House directly.", fr: "Nuits en semaine, longs séjours et souper offert : des offres réservées à ceux qui réservent The Alder House en direct.", ar: "ليالٍ وسط الأسبوع، وإقامات أطول، وعشاء مشمول: عروض لا تحصل عليها إلا بالحجز المباشر في The Alder House.", da: "ليالي وسط السيمانة، إقامات طوال، والعشا داخل: عروض ما كتلقاهمش غير إلا حجزتي نيشان ف The Alder House." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/offers`, label: t(L.offers) }]} eyebrow={t({ en: "Only when you book direct", fr: "Uniquement en réservant en direct", ar: "عند الحجز المباشر فقط", da: "غير ملي كتحجز نيشان عندنا" })} title={t(L.offers)}
        intro={t({ en: "Our best rates are always on this site. The booking page applies the best of the midweek and long-stay offers for you automatically.", fr: "Nos meilleurs tarifs sont toujours sur ce site. La page de réservation applique automatiquement la meilleure des offres en semaine et long séjour.", ar: "أفضل أسعارنا دائمًا على هذا الموقع. وتطبّق صفحة الحجز تلقائيًا الأفضل بين عرضَي وسط الأسبوع والإقامة الطويلة.", da: "أحسن الأثمنة ديالنا ديما ف هاد الموقع. والصفحة ديال الحجز كتطبّق بوحدها الأحسن بين العرض ديال وسط السيمانة والعرض ديال الإقامة الطويلة." })} />
      <section className="ah-section">
        <OffersLedger headingLevel={2} />
        <p className="ah-muted ah-small ah-mt">{t({ en: "One offer per booking. Offers apply to the room rate before tax, depend on availability and can't be used for whole-house bookings. Gift cards can be used to pay for any offer.", fr: "Une offre par réservation. Les offres s’appliquent au prix de la chambre hors taxes, dans la limite des disponibilités, et ne valent pas pour la location de toute la maison. Les cartes cadeaux peuvent régler n’importe quelle offre.", ar: "عرض واحد لكل حجز. تُطبَّق العروض على سعر الغرفة قبل الضرائب، وتخضع للتوفر، ولا تسري على حجز البيت كاملًا. ويمكن استخدام بطاقات الهدايا للدفع في أي عرض.", da: "عرض واحد ف كل حجز. العروض كيتطبّقو على الثمن ديال البيت قبل الضرائب، على حساب البلاصة الخاوية، وما كيخدموش ف الحجز ديال الدار كاملة. والكارطات ديال الكادو تقدر تخلص بيهم أي عرض." })}</p>
      </section>
    </>
  );
}
