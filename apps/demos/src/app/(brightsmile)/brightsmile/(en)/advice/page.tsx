import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C } from "../../data";
import { I18N } from "../../i18n";
import { AdviceList } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/advice", {
  title: C.advice,
  description: { en: "Straight answers from our dentists on children's teeth, whitening and straightening.", fr: "Des réponses franches de nos dentistes sur les dents des enfants, le blanchiment et l’alignement.", ar: "إجابات صريحة من أطبائنا عن أسنان الأطفال والتبييض والتقويم.", da: "أجوبة نيشان من الطبة ديالنا على سنان الدراري، التبييض والتقويم." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/advice`, label: t(C.advice) }]} eyebrow={t({ en: "From our dentists", fr: "Par nos dentistes", ar: "من أطبائنا", da: "من الطبة ديالنا" })} title={t(C.advice)} intro={t({ en: "Short, honest answers to the questions we hear most in the chair.", fr: "Des réponses courtes et honnêtes aux questions que nous entendons le plus au fauteuil.", ar: "إجابات قصيرة وصادقة عن أكثر الأسئلة التي نسمعها على الكرسي.", da: "أجوبة قصيرة وبالمعقول على الأسئلة اللي كنسمعو بزاف ف الكرسي." })} />
      <section className="bs-section" aria-label={t({ en: "Articles", fr: "Articles", ar: "المقالات", da: "المقالات" })}>
        <AdviceList level="h2" />
      </section>
    </>
  );
}
