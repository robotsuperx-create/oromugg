"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm site="alder-house"
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "What's it about?", fr: "À quel sujet ?", ar: "ما الموضوع؟", da: "على شنو؟" }), type: "select", options: [
          t({ en: "A booking", fr: "Une réservation", ar: "حجز", da: "حجز" }),
          t({ en: "Dining", fr: "La table", ar: "المائدة", da: "الماكلة" }),
          t({ en: "Gatherings", fr: "Réceptions", ar: "التجمعات", da: "اللمّات" }),
          t({ en: "Gift cards", fr: "Cartes cadeaux", ar: "بطاقات الهدايا", da: "كارطات الكادو" }),
          t({ en: "Something else", fr: "Autre chose", ar: "شيء آخر", da: "شي حاجة أخرى" }),
        ], half: true },
        { name: "ref", label: t({ en: "Booking reference (optional)", fr: "Référence de réservation (facultatif)", ar: "مرجع الحجز (اختياري)", da: "المرجع ديال الحجز (إلا بغيتي)" }), placeholder: "AH-…", half: true },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Thanks, {first}.</h3><p>We&apos;ll reply to {email} within a day. If it&apos;s urgent, call the desk.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Nous répondrons à {email} dans la journée. Si c’est urgent, appelez la réception.</p></>,
          ar: <><h3>شكرًا يا {first}.</h3><p>سنردّ على {email} خلال يوم. وإن كان الأمر عاجلًا، فاتصل بالاستقبال.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>غادي نجاوبوك ف {email} ف ظرف نهار. إلا كان مستعجل، عيط للاستقبال.</p></>,
        });
      }}
    />
  );
}
