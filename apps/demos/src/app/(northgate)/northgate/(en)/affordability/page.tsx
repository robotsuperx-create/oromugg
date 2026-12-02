import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, HOMES } from "../../data";
import { I18N } from "../../i18n";
import { Mortgage } from "../../Mortgage";

export const generateMetadata = () => pageMeta(I18N, "/affordability", {
  title: { en: "Affordability calculator", fr: "Calculateur de budget", ar: "حاسبة القدرة الشرائية", da: "حاسبة الميزانية" },
  description: { en: "See the real monthly cost of a home in Northgate, including taxes and insurance.", fr: "Voyez le vrai coût mensuel d’un bien à Northgate, taxes et assurance comprises.", ar: "اطّلع على التكلفة الشهرية الحقيقية لمنزل في Northgate، بما فيها الضرائب والتأمين.", da: "شوف التكلفة الحقيقية فالشهر ديال دار ف Northgate، بالضرائب والتأمين." },
});

export default async function Affordability() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/affordability`, label: t({ en: "Affordability", fr: "Budget", ar: "القدرة الشرائية", da: "الميزانية" }) }]} eyebrow={t({ en: "Plan", fr: "Prévoir", ar: "خطّط", da: "خطّط" })} title={t({ en: "What can you afford?", fr: "Quel budget pour vous ?", ar: "ما الذي تستطيع تحمّله؟", da: "شنو تقدر تشري؟" })} />
      <Mortgage prices={HOMES.filter((h) => h.deal === "buy").map((h) => h.price)} />
    </>
  );
}
