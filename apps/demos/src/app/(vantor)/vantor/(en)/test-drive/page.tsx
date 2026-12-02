import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Booking } from "../../Booking";
import { FAQ } from "../../data";
import { I18N } from "../../i18n";
import { Photo } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/test-drive", {
  title: { en: "Book a night drive", fr: "Réserver un essai de nuit", ar: "احجز قيادة ليلية", da: "حجز تجربة ف الليل" },
  description: {
    en: "Drive a Vantor after dark from Geneva, Munich or Milan: choose the car, the route and a slot at 19:30, 21:00 or 22:30. Free, with a Vantor driver beside you.",
    fr: "Conduisez une Vantor de nuit au départ de Genève, Munich ou Milan : choisissez la voiture, le parcours et un créneau à 19 h 30, 21 h ou 22 h 30. Gratuit, avec un pilote Vantor à vos côtés.",
    ar: "قُد سيارة فانتور بعد حلول الظلام انطلاقًا من جنيف أو ميونخ أو ميلانو: اختر السيارة والمسار وموعدًا في 19:30 أو 21:00 أو 22:30. مجانًا، وبجانبك سائق من فانتور.",
    da: "سوق Vantor ف الليل من جنيف، ميونيخ ولا ميلانو: ختار الطوموبيل، الطريق والوقت ف 19:30، 21:00 ولا 22:30. فابور، وحداك سايق من Vantor.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <div className="vm-tunnel">
      <header className="vm-tunnel-head">
        <Photo id="s10" alt="" eager className="vm-tunnel-photo" />
        <div className="vm-tunnel-copy">
          <h1>{t({ en: "Book a night drive", fr: "Réserver un essai de nuit", ar: "احجز قيادة ليلية", da: "حجز تجربة ف الليل" })}</h1>
          <p>{t({
            en: "Five choices, about a minute. You drive; a Vantor driver sits beside you and the showroom stays open until you are back.",
            fr: "Cinq choix, environ une minute. Vous conduisez ; un pilote Vantor vous accompagne et le showroom reste ouvert jusqu’à votre retour.",
            ar: "خمسة اختيارات، نحو دقيقة. أنت تقود، وبجانبك سائق من فانتور، وتبقى صالة العرض مفتوحة حتى عودتك.",
            da: "خمسة الاختيارات، تقريبا دقيقة. نتا اللي كتسوق، حداك سايق من Vantor، والصالة كتبقى محلولة حتى ترجع.",
          })}</p>
        </div>
      </header>
      <div className="vm-tunnel-body">
        <Booking />
        <aside className="vm-faq" aria-labelledby="vm-faq-title">
          <h2 id="vm-faq-title">{t({ en: "Before you book", fr: "Avant de réserver", ar: "قبل أن تحجز", da: "قبل ما تحجز" })}</h2>
          {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        </aside>
      </div>
    </div>
  );
}
