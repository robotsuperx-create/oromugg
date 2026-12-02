"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

/** A table in the tea salon: the kit's form, with the salon's own fields and a confirmation in its voice. */
export function TableForm() {
  const { t, date } = useI18n();
  return (
    <SmartForm
      site="sucre-royale-table"
      submitLabel={t({ en: "Ask for the table", fr: "Demander la table", ar: "اطلب الطاولة", da: "طلب الطبلة" })}
      fields={[
        { name: "date", type: "date", required: true, half: true, label: t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" }) },
        { name: "time", type: "select", required: true, half: true, label: t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الوقت" }), options: ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"] },
        { name: "guests", type: "select", required: true, half: true, label: t({ en: "Guests", fr: "Personnes", ar: "عدد الضيوف", da: "شحال من واحد" }), options: ["1", "2", "3", "4", "5", "6"] },
        { name: "phone", type: "tel", required: true, half: true, autoComplete: "tel", label: t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }) },
        { name: "name", required: true, autoComplete: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }) },
        { name: "email", type: "email", required: true, autoComplete: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }) },
        { name: "note", type: "textarea", label: t({ en: "Anything we should know (an allergy, a birthday)", fr: "Ce que nous devons savoir (une allergie, un anniversaire)", ar: "ما يجب أن نعرفه (حساسية، عيد ميلاد)", da: "شي حاجة خصنا نعرفوها (حساسية، عيد ميلاد)" }) },
      ]}
      success={(_, v) => (
        <>
          <h3>{t({ en: "Your table is held.", fr: "Votre table est retenue.", ar: "طاولتك محجوزة.", da: "الطبلة ديالك محجوزة." })}</h3>
          <p>{t({
            en: `${v.guests} at ${v.time} on ${v.date ? date(v.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""}. We keep it for fifteen minutes and ring the day before to confirm.`,
            fr: `${v.guests} à ${v.time}, le ${v.date ? date(v.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""}. Nous la gardons quinze minutes et appelons la veille pour confirmer.`,
            ar: `${v.guests} في ${v.time} يوم ${v.date ? date(v.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""}. نحتفظ بها خمس عشرة دقيقة، ونتصل في اليوم السابق للتأكيد.`,
            da: `${v.guests} مع ${v.time} نهار ${v.date ? date(v.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""}. كنخلّيوها ربع ساعة، وكنعيّطو النهار اللي قبل باش نأكدو.`,
          })}</p>
        </>
      )}
    />
  );
}
