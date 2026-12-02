import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Facts, Masthead } from "../../Masthead";
import { OrderView } from "../../OrderView";

export const generateMetadata = () => pageMeta(I18N, "/order", {
  title: { en: "Order online", fr: "Commander en ligne", ar: "اطلب أونلاين", da: "طلب أونلاين" },
  description: {
    en: "Order Olive & Ember for pickup or delivery in Williamsburg.",
    fr: "Commandez Olive & Ember à emporter ou en livraison à Williamsburg.",
    ar: "اطلب من Olive & Ember للاستلام أو التوصيل في ويليامزبرغ.",
    da: "طلب من Olive & Ember تجي تاخدها ولا نوصلوها ليك ف ويليامزبرغ.",
  },
});

export default async function Order() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Masthead
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/order`, label: t({ en: "Order online", fr: "Commander", ar: "اطلب أونلاين", da: "طلب أونلاين" }) }]}
        hand={t({ en: "pickup and delivery", fr: "à emporter et en livraison", ar: "استلام وتوصيل", da: "تجي تاخدها ولا نوصلوها" })}
        title={t({ en: "Order online", fr: "Commander en ligne", ar: "اطلب أونلاين", da: "طلب أونلاين" })}
        intro={t({
          en: "Tuesday to Sunday from 17:30. Packed at the pass in the order it should be eaten, bread last so it arrives warm.",
          fr: "Du mardi au dimanche dès 17:30. Emballé au passe dans l’ordre où il se mange, le pain en dernier pour qu’il arrive chaud.",
          ar: "من الثلاثاء إلى الأحد ابتداءً من 17:30. نغلّف الطلب عند منصة التقديم بالترتيب الذي يُؤكل به، والخبز في الأخير ليصل ساخنًا.",
          da: "من التلات حتى للحد من 17:30. كنلفّوها ف الكونتوار بالترتيب اللي غادي تتّاكل بيه، والخبز ف اللخر باش يوصل سخون.",
        })}
      >
        <Facts items={[
          [t({ en: "Pickup", fr: "À emporter", ar: "الاستلام", da: "تجي تاخدها" }), t({ en: "About 25 minutes", fr: "Environ 25 minutes", ar: "نحو 25 دقيقة", da: "تقريبا 25 دقيقة" })],
          [t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" }), t({ en: "Within two miles, $4.99", fr: "Dans un rayon de deux miles, 4,99 $", ar: "ضمن ميلين، ⁦$4.99⁩", da: "حتى لجوج ميل، ⁦$4.99⁩" })],
          [t({ en: "Pay", fr: "Paiement", ar: "الدفع", da: "الخلاص" }), t({ en: "At the door", fr: "À la porte", ar: "عند الباب", da: "ف الباب" })],
        ]} />
      </Masthead>
      <OrderView />
    </>
  );
}
