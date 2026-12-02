import { getI18n, pageMeta } from "@/kit/i18n/server";
import { CakeOrder } from "../../CakeOrder";
import { BASE, COPY } from "../../data";
import { I18N } from "../../i18n";
import { CRUMB, Mast } from "../../Mast";

export const generateMetadata = () => pageMeta(I18N, "/cakes", {
  title: { en: "Celebration cakes", fr: "Gâteaux de fête", ar: "كعكات الاحتفال", da: "گاطوات الحفلات" },
  description: {
    en: "Order La Couronne, Strata or the tiered Grand Cérémonie for six to eighty, with the inside you prefer and a chocolate plaque in your words.",
    fr: "Commandez La Couronne, Strata ou le Grand Cérémonie à étages, de six à quatre-vingts parts, avec l’intérieur de votre choix et une plaque en chocolat à vos mots.",
    ar: "اطلب La Couronne أو Strata أو Grand Cérémonie بطبقاتها، من ست إلى ثمانين حصة، مع الحشوة التي تفضّلها ولوحة شوكولاتة بكلماتك.",
    da: "طلب La Couronne ولا Strata ولا Grand Cérémonie بالطبقات، من ستة حتى لتمانين طرف، مع الحشوة اللي بغيتي ولوحة ديال الشوكولا بالكلام ديالك.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Mast
        navLabel={t(CRUMB)}
        art="s10"
        crumbs={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/cakes`, label: t(COPY.cakes) }]}
        title={t({ en: "A cake for the day that matters", fr: "Un gâteau pour le jour qui compte", ar: "كعكة لليوم الذي يهمّك", da: "گاطو للنهار اللي كيهمّك" })}
        lead={t({ en: "Two days’ notice for La Couronne and Strata, a week for Grand Cérémonie. The price follows your choices; you pay when you collect.", fr: "Deux jours de délai pour La Couronne et Strata, une semaine pour Grand Cérémonie. Le prix suit vos choix ; vous réglez au retrait.", ar: "مهلة يومين لـ La Couronne وStrata، وأسبوع لـ Grand Cérémonie. يتغيّر السعر مع اختياراتك، وتدفع عند الاستلام.", da: "يومين ديال المهلة ل La Couronne و Strata، وسيمانة ل Grand Cérémonie. الثمن كيتبع الاختيارات ديالك، وكتخلّص ملي تاخدو." })}
      />
      <section className="sr-flow" aria-label={t(COPY.cakes)}>
        <div className="sr-wrap"><CakeOrder /></div>
      </section>
    </>
  );
}
