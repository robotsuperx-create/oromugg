import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BoxBuilder } from "../../BoxBuilder";
import { BASE, COPY } from "../../data";
import { I18N } from "../../i18n";
import { CRUMB, Mast } from "../../Mast";

export const generateMetadata = () => pageMeta(I18N, "/box", {
  title: { en: "Build a box of macarons", fr: "Composer un écrin de macarons", ar: "ركّب علبة ماكرون", da: "ركّب علبة ديال الماكرون" },
  description: {
    en: "Choose six, twelve or twenty-four macarons in five flavours and lay them into a lacquered box, with a card in the lid.",
    fr: "Choisissez six, douze ou vingt-quatre macarons parmi cinq parfums et rangez-les dans un écrin laqué, avec une carte dans le couvercle.",
    ar: "اختر ست أو اثنتي عشرة أو أربعًا وعشرين ماكرون من خمس نكهات ورتّبها في علبة مطليّة، مع بطاقة داخل الغطاء.",
    da: "ختار ستة، تناش ولا ربعة وعشرين ماكرون من خمسة د النكهات وصفّفهم ف علبة مدهونة، مع كارطة داخل الغطا.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Mast
        navLabel={t(CRUMB)}
        crumbs={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/box`, label: t(COPY.box) }]}
        title={t({ en: "Fill the Écrin", fr: "Garnissez l’écrin", ar: "املأ العلبة", da: "عمّر العلبة" })}
        lead={t({ en: "Press a flavour to lay a macaron in the next place. Press one in the box to take it out. They are filled the morning you collect them.", fr: "Touchez un parfum pour poser un macaron à la place suivante. Touchez-en un dans l’écrin pour le retirer. Ils sont garnis le matin du retrait.", ar: "اضغط على نكهة لتضع ماكرون في المكان التالي. واضغط على واحدة داخل العلبة لإخراجها. تُحشى صباح يوم الاستلام.", da: "ضغط على نكهة باش تحط ماكرون ف البلاصة اللي جاية. وضغط على وحدة ف العلبة باش تحيّدها. كيتعمّرو الصباح ديال النهار اللي غادي تاخدهم." })}
      />
      <section className="sr-flow" aria-label={t(COPY.box)}>
        <div className="sr-wrap"><BoxBuilder /></div>
      </section>
    </>
  );
}
