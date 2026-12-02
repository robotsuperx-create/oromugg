import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, W } from "../../../data";
import { I18N } from "../../../i18n";
import { VisitBooking } from "../../../VisitBooking";

const TITLE = { en: "Book a site visit", fr: "Réserver une visite", ar: "احجز زيارة ميدانية", da: "حجز زيارة" };
export const generateMetadata = () => pageMeta(I18N, "/estimate/visit", {
  title: TITLE,
  description: { en: "Book a free 45–60 minute site visit with a Keystone estimator.", fr: "Réservez une visite gratuite de 45 à 60 minutes avec un estimateur Keystone.", ar: "احجز زيارة ميدانية مجانية من 45 إلى 60 دقيقة مع أحد مقدّري Keystone.", da: "حجز زيارة بلاش ديال 45 حتى 60 دقيقة مع مقدر ديال Keystone." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/estimate`, label: t(W.estimate) }, { href: `${BASE}/estimate/visit`, label: t(W.siteVisit) }]} eyebrow={t({ en: "Free · 45–60 minutes · no obligation", fr: "Gratuite · 45 à 60 minutes · sans engagement", ar: "مجانية · من 45 إلى 60 دقيقة · دون أي التزام", da: "بلاش · من 45 حتى 60 دقيقة · بلا حتى التزام" })} title={t(TITLE)} />
      <Suspense fallback={<div className="ks-section"><div className="ks-skeleton" /></div>}><VisitBooking /></Suspense>
    </>
  );
}
