"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function EventForm() {
  const { t } = useI18n();
  return (
    <SmartForm
      site="olive-ember-events"
      submitLabel={t({ en: "Send enquiry", fr: "Envoyer la demande", ar: "أرسل الطلب", da: "صيفط الطلب" })}
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "date", label: t({ en: "Preferred date", fr: "Date souhaitée", ar: "التاريخ المفضّل", da: "النهار اللي بغيتي" }), type: "date", required: true, half: true },
        { name: "guests", label: t({ en: "Guests", fr: "Invités", ar: "عدد الضيوف", da: "شحال من ضيف" }), type: "select", required: true, options: ["10–14", "15–24", "25–40", t({ en: "41–60 (standing)", fr: "41–60 (debout)", ar: "41–60 (وقوفًا)", da: "41–60 (واقفين)" })], half: true },
        { name: "occasion", label: t({ en: "Occasion", fr: "Occasion", ar: "المناسبة", da: "المناسبة" }), type: "select", options: [
          t({ en: "Birthday", fr: "Anniversaire", ar: "عيد ميلاد", da: "عيد ميلاد" }),
          t({ en: "Team dinner", fr: "Dîner d’équipe", ar: "عشاء فريق العمل", da: "عشا ديال الخدمة" }),
          t({ en: "Rehearsal dinner", fr: "Dîner de veille de mariage", ar: "عشاء ما قبل الزفاف", da: "عشا قبل العرس" }),
          t({ en: "Product launch", fr: "Lancement de produit", ar: "إطلاق منتج", da: "إطلاق منتوج" }),
          t({ en: "Other", fr: "Autre", ar: "أخرى", da: "شي حاجة أخرى" }),
        ] },
        { name: "message", label: t({ en: "Anything else we should know?", fr: "Autre chose à nous dire ?", ar: "هل هناك ما يجب أن نعرفه؟", da: "كاين شي حاجة خاصنا نعرفوها؟" }), type: "textarea" },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        const n = <bdi dir="ltr">{v.guests}</bdi>;
        return t({
          en: <><h3>Thank you, {first}.</h3><p>Our events manager will email {email} within one working day with availability and menus for {n} guests.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Notre responsable des événements écrira à {email} sous un jour ouvré avec les disponibilités et les menus pour {n} personnes.</p></>,
          ar: <><h3>شكرًا يا {first}.</h3><p>سيراسل مسؤول الفعاليات {email} خلال يوم عمل واحد بالمواعيد المتاحة والقوائم لـ{n} ضيفًا.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>المسؤول على الحفلات غادي يكتب ليك ف {email} ف ظرف نهار خدمة بالتواريخ اللي خاوية والمنيوات ديال {n} ضيف.</p></>,
        });
      }}
    />
  );
}
