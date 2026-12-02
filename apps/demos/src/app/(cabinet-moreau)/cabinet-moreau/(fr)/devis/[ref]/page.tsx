import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../../data";
import { I18N } from "../../../i18n";
import { DevisView } from "../../../DevisView";

const TITLE = { fr: "Votre devis", en: "Your quote", ar: "عرض السعر الخاص بك", da: "الدوفي ديالك" };
export async function generateMetadata({ params }: { params: Promise<{ ref: string }> }) {
  return pageMeta(I18N, `/devis/${(await params).ref}`, { title: TITLE, robots: { index: false } });
}
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  const { t } = await getI18n(I18N);
  return (
    <>
      <div className="no-print"><PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/honoraires`, label: t({ fr: "Honoraires", en: "Fees", ar: "الأتعاب", da: "الأتعاب" }) }, { href: `${BASE}/devis/${ref}`, label: t({ fr: "Devis", en: "Quote", ar: "عرض السعر", da: "الدوفي" }) }]} title={t(TITLE)} intro={t({ fr: "Conservez-le en l’imprimant ou en l’enregistrant en PDF, ou acceptez-le en ligne.", en: "Keep it by printing it or saving it as a PDF, or accept it online.", ar: "احتفظ به بطباعته أو حفظه بصيغة PDF، أو اقبله عبر الإنترنت.", da: "خليه عندك، طبعو ولا سجلو ب PDF، ولا قبلو أونلاين." })} /></div>
      <Suspense><DevisView refId={decodeURIComponent(ref)} /></Suspense>
    </>
  );
}
