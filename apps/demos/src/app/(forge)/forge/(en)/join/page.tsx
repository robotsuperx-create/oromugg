import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, W } from "../../data";
import { I18N } from "../../i18n";
import { JoinFlow } from "../../JoinFlow";

const TITLE = { en: "Join", fr: "S’inscrire", ar: "الانضمام", da: "التسجيل" };
export const generateMetadata = () => pageMeta(I18N, "/join", {
  title: TITLE,
  description: {
    en: "Start your Forge Fitness membership online in two minutes.",
    fr: "Démarrez votre abonnement Forge Fitness en ligne en deux minutes.",
    ar: "ابدأ اشتراكك في Forge Fitness عبر الإنترنت في دقيقتين.",
    da: "بدا الاشتراك ديالك ف Forge Fitness أونلاين ف جوج دقايق.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/membership`, label: t(W.membership) }, { href: `${BASE}/join`, label: t(TITLE) }]} eyebrow={t({ en: "Takes two minutes", fr: "Deux minutes suffisent", ar: "يستغرق دقيقتين", da: "كياخد جوج دقايق" })} title={t({ en: "JOIN FORGE", fr: "REJOINDRE FORGE", ar: "انضم إلى FORGE", da: "دخل لـFORGE" })} />
      <Suspense fallback={<div className="fg-section"><div className="fg-skeleton" /></div>}><JoinFlow /></Suspense>
    </>
  );
}
