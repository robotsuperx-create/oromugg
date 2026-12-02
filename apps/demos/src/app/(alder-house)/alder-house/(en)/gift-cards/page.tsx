import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE } from "../../data";
import { GiftCardBuilder } from "../../GiftCardBuilder";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/gift-cards", {
  title: L.giftCards,
  description: { en: "Give a stay at The Alder House: a gift card for any amount or a night in one of our rooms, emailed on the day you choose.", fr: "Offrez un séjour à The Alder House : une carte cadeau du montant de votre choix ou une nuit dans l’une de nos chambres, envoyée par e-mail le jour choisi.", ar: "أهدِ إقامة في The Alder House: بطاقة هدية بأي مبلغ أو ليلة في إحدى غرفنا، تُرسل بالبريد الإلكتروني في اليوم الذي تختاره.", da: "هدي إقامة ف The Alder House: كارط ديال الكادو بأي مبلغ ولا ليلة ف شي بيت من البيوت ديالنا، كتوصل ف الإيميل النهار اللي ختاريتي." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/gift-cards`, label: t(L.giftCards) }]} eyebrow={t({ en: "Valid for three years", fr: "Valable trois ans", ar: "صالحة ثلاث سنوات", da: "صالحة تلت سنين" })} title={t({ en: "Give a stay", fr: "Offrir un séjour", ar: "أهدِ إقامة", da: "هدي إقامة" })}
        intro={t({ en: "Choose an amount or a night in one of our rooms, write a message and pick the day it arrives. Gift cards can be used for rooms, supper, the sauna and anything else at the house.", fr: "Choisissez un montant ou une nuit dans l’une de nos chambres, écrivez un message et choisissez le jour d’arrivée. Les cartes cadeaux s’utilisent pour les chambres, le souper, le sauna et tout le reste à la maison.", ar: "اختر مبلغًا أو ليلة في إحدى غرفنا، واكتب رسالة، واختر يوم وصولها. يمكن استخدام بطاقات الهدايا للغرف والعشاء والساونا وأي شيء آخر في البيت.", da: "ختار مبلغ ولا ليلة ف شي بيت من البيوت ديالنا، كتب ميساج، وختار النهار اللي توصل فيه. الكارطات ديال الكادو كيخدمو للبيوت، العشا، الساونا، وأي حاجة أخرى ف الدار." })} />
      <GiftCardBuilder />
    </>
  );
}
