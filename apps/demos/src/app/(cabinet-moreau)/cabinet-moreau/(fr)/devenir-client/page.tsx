import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Onboarding } from "../../Onboarding";

const TITLE = { fr: "Devenir client en ligne", en: "Become a client online", ar: "كن عميلًا عبر الإنترنت", da: "ولي كليان أونلاين" };
export const generateMetadata = () => pageMeta(I18N, "/devenir-client", {
  title: TITLE,
  description: { fr: "Choisissez votre formule, renseignez votre entreprise et signez votre lettre de mission en ligne. Votre espace client est ouvert immédiatement.", en: "Choose your plan, tell us about your business and sign your engagement letter online. Your client area opens straight away.", ar: "اختر صيغتك، وأدخل معلومات مقاولتك، ووقّع رسالة المهمة عبر الإنترنت. يُفتح فضاء العميل فورًا.", da: "ختار الصيغة ديالك، عمر المعلومات ديال الشركة وسني رسالة المهمة أونلاين. الفضاء ديالك كيتحل دغيا." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/devenir-client`, label: t({ fr: "Devenir client", en: "Become a client", ar: "كن عميلًا", da: "ولي كليان" }) }]} eyebrow={t({ fr: "Dix minutes, sans papier", en: "Ten minutes, no paper", ar: "عشر دقائق، دون ورق", da: "عشر دقايق، بلا كاغيط" })} title={t(TITLE)} intro={t({ fr: "Votre formule, votre entreprise, vos coordonnées, puis la signature de la lettre de mission. Votre espace client est ouvert dans la foulée.", en: "Your plan, your business, your details, then you sign the engagement letter. Your client area opens right after.", ar: "صيغتك، ومقاولتك، ومعلوماتك، ثم توقيع رسالة المهمة. ويُفتح فضاء العميل مباشرة بعد ذلك.", da: "الصيغة ديالك، الشركة، المعلومات ديالك، ومن بعد التوقيع على رسالة المهمة. الفضاء ديالك كيتحل نيشان من بعد." })} />
      <section className="cm-section cm-section-tight"><Suspense fallback={<div className="cm-skel" aria-hidden="true" />}><Onboarding /></Suspense></section>
    </>
  );
}
