import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BookingFlow } from "../../BookingFlow";
import { BASE, C } from "../../data";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/book", {
  title: { en: "Book online", fr: "Prendre rendez-vous en ligne", ar: "احجز أونلاين", da: "حجز أونلاين" },
  description: {
    en: "Book a checkup, emergency visit, whitening or a free aligner consultation at Brightsmile Dental in under a minute.",
    fr: "Réservez un bilan, une urgence, un blanchiment ou une consultation gratuite pour aligneurs chez Brightsmile Dental en moins d’une minute.",
    ar: "احجز فحصًا أو زيارة طوارئ أو تبييضًا أو استشارة مجانية للمقوّمات الشفافة في Brightsmile Dental في أقل من دقيقة.",
    da: "حجز فحص، زيارة مستعجلة، تبييض ولا استشارة بلاش على التقويم الشفاف ف Brightsmile Dental ف أقل من دقيقة.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const book = t({ en: "Book online", fr: "Prendre rendez-vous", ar: "احجز أونلاين", da: "حجز أونلاين" });
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/book`, label: book }]} eyebrow={t({ en: "Takes under a minute", fr: "Moins d’une minute", ar: "يستغرق أقل من دقيقة", da: "كياخد أقل من دقيقة" })} title={t({ en: "Book an appointment", fr: "Prendre rendez-vous", ar: "احجز موعدًا", da: "حجز موعد" })} />
      <Suspense fallback={<div className="bs-wrap"><div className="bs-skeleton" /></div>}><BookingFlow /></Suspense>
    </>
  );
}
