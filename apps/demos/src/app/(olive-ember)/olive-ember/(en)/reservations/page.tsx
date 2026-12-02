import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Facts, Masthead } from "../../Masthead";
import { Reservations } from "../../Reservations";

export const generateMetadata = () => pageMeta(I18N, "/reservations", {
  title: { en: "Reservations", fr: "Réservations", ar: "الحجوزات", da: "الحجز" },
  description: {
    en: "Book a table at Olive & Ember in Williamsburg, Tuesday to Sunday.",
    fr: "Réservez une table chez Olive & Ember à Williamsburg, du mardi au dimanche.",
    ar: "احجز طاولة في Olive & Ember في ويليامزبرغ، من الثلاثاء إلى الأحد.",
    da: "حجز طابلة ف Olive & Ember ف ويليامزبرغ، من التلات حتى للحد.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Masthead
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/reservations`, label: t({ en: "Reservations", fr: "Réservations", ar: "الحجوزات", da: "الحجز" }) }]}
        hand={t({ en: "tuesday to sunday", fr: "du mardi au dimanche", ar: "من الثلاثاء إلى الأحد", da: "من التلات حتى للحد" })}
        title={t({ en: "Book a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طابلة" })}
        intro={t({
          en: "The book opens 21 days ahead. Parties of nine or more take the wine room.",
          fr: "Les réservations ouvrent 21 jours à l’avance. À partir de neuf personnes, c’est la salle des vins.",
          ar: "يُفتح الحجز قبل 21 يومًا. والمجموعات من تسعة أشخاص فأكثر تحجز قاعة النبيذ.",
          da: "الحجز كيتحلّ 21 يوم قبل. إلا كنتو تسعة ولا كثر، كتاخدو قاعة النبيذ.",
        })}
      >
        <Facts items={[
          [t({ en: "Tables held", fr: "Table gardée", ar: "مدة الاحتفاظ بالطاولة", da: "كنحضيو الطابلة" }), t({ en: "15 minutes", fr: "15 minutes", ar: "15 دقيقة", da: "15 دقيقة" })],
          [t({ en: "Free to cancel", fr: "Annulation gratuite", ar: "الإلغاء مجاني", da: "الإلغاء بلاش" }), t({ en: "Until 24 hours before", fr: "Jusqu’à 24 heures avant", ar: "حتى 24 ساعة قبل الموعد", da: "حتى 24 ساعة قبل" })],
          [t({ en: "Walk-ins", fr: "Sans réservation", ar: "بدون حجز", da: "بلا حجز" }), t({ en: "Six seats, every night", fr: "Six places, chaque soir", ar: "ستة مقاعد، كل ليلة", da: "ستة بلايص، كل ليلة" })],
        ]} />
      </Masthead>
      <Reservations />
    </>
  );
}
