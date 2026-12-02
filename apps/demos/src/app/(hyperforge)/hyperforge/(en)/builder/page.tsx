import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Builder } from "../../Builder";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "PC builder", fr: "Configurateur PC", ar: "مُجمِّع الحاسوب", da: "ركّب البيسي" };
export const generateMetadata = () => pageMeta(I18N, "/builder", {
  title: TITLE,
  description: { en: "Spec a Monolith part by part with the price, the peak power draw and every compatibility check updated live.", fr: "Configurez une Monolith pièce par pièce, avec le prix, la consommation de pointe et chaque vérification de compatibilité en direct.", ar: "هيّئ Monolith قطعةً قطعة مع السعر وذروة الاستهلاك وكل فحوص التوافق محدّثة فورًا.", da: "وجّد Monolith قطعة بقطعة، والثمن، الذروة ديال الاستهلاك وكل تشييك ديال التوافق كيتبدلو مباشرة." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/builder`, label: t(TITLE) }]}
        title={t({ en: "Build your Monolith.", fr: "Configurez votre Monolith.", ar: "جمّع Monolith الخاص بك.", da: "ركّب Monolith ديالك." })}
        intro={t({ en: "Pick a part in each row. The price, the peak draw and the fit checks change as you go, and nothing that won’t work can reach the cart.", fr: "Choisissez une pièce par ligne. Le prix, la pointe de consommation et les vérifications changent au fil de vos choix, et rien d’incompatible ne peut arriver au panier.", ar: "اختر قطعة في كل صف. يتغيّر السعر وذروة الاستهلاك وفحوص التوافق مع كل اختيار، ولا يصل إلى السلة شيء لا يعمل.", da: "ختار قطعة فكل سطر. الثمن، الذروة والتشييكات كيتبدلو مع كل اختيار، وحتى حاجة ما كتخدمش ما توصل للپانيي." })}
      />
      <div className="hf-wrap">
        <Builder />
      </div>
    </>
  );
}
