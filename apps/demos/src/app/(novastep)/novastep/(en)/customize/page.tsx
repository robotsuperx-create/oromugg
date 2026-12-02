import { getI18n, pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../i18n";
import { Mast } from "../../Mast";
import { Studio } from "../../Studio";

const TITLE = { en: "The studio", fr: "Le studio", ar: "الاستوديو", da: "الستوديو" };
export const generateMetadata = () => pageMeta(I18N, "/customize", {
  title: TITLE,
  description: {
    en: "Build your Halo or Origin 77: colour each of six parts, add initials to the heel and choose your size. Made to order in Rotterdam in three weeks.",
    fr: "Créez votre Halo ou votre Origin 77 : six pièces à colorer, vos initiales au talon et votre taille. Fabriquée à Rotterdam en trois semaines.",
    ar: "صمّم Halo أو Origin 77: لوّن كل واحدة من القطع الست، وأضف حروفك الأولى على الكعب، واختر مقاسك. يُصنع عند الطلب في روتردام خلال ثلاثة أسابيع.",
    da: "صاوب Halo ولا Origin 77 ديالك: لوّن ستة د الطراف، زيد الحروف ديالك فالكعب وختار القياس. كتصاوب ف روتردام ف تلاتة د السيمانات.",
  },
});

export default async function Page() {
  const i = await getI18n(I18N);
  return (
    <>
      <Mast i={i} here={i.t(TITLE)}
        title={i.t({ en: "Your colours. Our hall.", fr: "Vos couleurs. Notre atelier.", ar: "ألوانك. قاعتنا.", da: "الألوان ديالك. الهال ديالنا." })}
        lead={i.t({ en: "Pick a shoe, then a part, then its colour. The drawing follows every choice; the pair is made to order once you place it.", fr: "Choisissez une chaussure, puis une pièce, puis sa couleur. Le dessin suit chaque choix ; la paire est fabriquée dès votre commande.", ar: "اختر حذاءً، ثم قطعة، ثم لونها. يتبع الرسم كل اختيار، ويُصنع الزوج حين تطلبه.", da: "ختار السبرديلة، من بعد الطرف، من بعد اللون ديالو. الرسمة كتبع كل اختيار؛ والجوج كيتصاوب ملي تدير الكوموند." })} />
      <section className="ns-wrap ns-page" aria-label={i.t(TITLE)}>
        <Studio />
      </section>
    </>
  );
}
