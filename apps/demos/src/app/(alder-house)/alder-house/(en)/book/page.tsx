import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BookingEngine } from "../../BookingEngine";
import { L } from "../../copy";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/book", {
  title: L.book,
  description: { en: "Check availability and book any room at The Alder House directly. Best rate, no deposit, free cancellation up to seven days before arrival.", fr: "Vérifiez les disponibilités et réservez directement n’importe quelle chambre de The Alder House. Meilleur tarif, sans acompte, annulation gratuite jusqu’à sept jours avant l’arrivée.", ar: "تحقّق من التوفر واحجز أي غرفة في The Alder House مباشرة. أفضل سعر، بلا عربون، وإلغاء مجاني حتى سبعة أيام قبل الوصول.", da: "شوف واش كاين البلاصة وحجز أي بيت ف The Alder House نيشان. أحسن ثمن، بلا عربون، والإلغاء فابور حتى لسبعة د الأيام قبل ما توصل." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/book`, label: t(L.book) }]} eyebrow={t({ en: "Best rate when you book direct", fr: "Meilleur tarif en réservant en direct", ar: "أفضل سعر عند الحجز المباشر", da: "أحسن ثمن ملي كتحجز نيشان عندنا" })} title={t(L.book)} />
      <Suspense fallback={<div className="ah-section"><div className="ah-cal-skeleton" /></div>}>
        <BookingEngine />
      </Suspense>
    </>
  );
}
