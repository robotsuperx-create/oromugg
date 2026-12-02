import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { Catalog } from "../../Gear";
import { I18N } from "../../i18n";

const TITLE = { en: "Gear", fr: "Matériel", ar: "العتاد", da: "العتاد" };
export const generateMetadata = () => pageMeta(I18N, "/gear", {
  title: TITLE,
  description: { en: "Keyboards, mice, headsets, monitor arms, phone stands and desk light from Hyperforge, plus the Monolith PC.", fr: "Claviers, souris, casques, bras d’écran, supports de téléphone et éclairage Hyperforge, et la tour Monolith.", ar: "لوحات مفاتيح وفئران وسماعات وأذرع شاشات وحوامل هواتف وإضاءة من Hyperforge، مع حاسوب Monolith.", da: "كلافيات، فيران، كاسكات، دراعات ديال الشاشة، حاملات التيليفون وضو من Hyperforge، والبيسي Monolith." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/gear`, label: t(TITLE) }]}
        title={t({ en: "Everything on the bench.", fr: "Tout ce qui est sur l’établi.", ar: "كل ما على الطاولة.", da: "كلشي اللي فوق الطابلة." })}
        intro={t({ en: "Seven things, each made one way. Prices are in US dollars, and shipping is free over $150.", fr: "Sept objets, chacun fait d’une seule façon. Prix en dollars américains, livraison offerte dès 150 $.", ar: "سبعة أشياء، كلٌّ منها يُصنع بطريقة واحدة. الأسعار بالدولار الأمريكي، والشحن مجاني فوق 150 دولارًا.", da: "سبعة ديال الحوايج، كل وحدة كتتصنع بطريقة وحدة. الأثمنة بالدولار الميريكاني، والتوصيل فابور من 150 دولار." })}
      />
      <div className="hf-wrap hf-catalog">
        <Catalog />
      </div>
    </>
  );
}
