"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm site="brightsmile"
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "Topic", fr: "Sujet", ar: "الموضوع", da: "الموضوع" }), type: "select", options: [t({ en: "Appointments", fr: "Rendez-vous", ar: "المواعيد", da: "المواعيد" }), t({ en: "Insurance or billing", fr: "Assurance ou facturation", ar: "التأمين أو الفواتير", da: "التأمين ولا الفاتورات" }), t({ en: "The Care plan", fr: "Le forfait Care", ar: "اشتراك Care", da: "الاشتراك ديال Care" }), t({ en: "Something else", fr: "Autre chose", ar: "موضوع آخر", da: "شي حاجة أخرى" })], half: true },
        { name: "phone", label: t({ en: "Phone (optional)", fr: "Téléphone (facultatif)", ar: "الهاتف (اختياري)", da: "التيليفون (اختياري)" }), type: "tel", autoComplete: "tel", half: true },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Thanks, {first}.</h3><p>We&apos;ll reply to {email} within a working day.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Nous répondrons à {email} sous un jour ouvré.</p></>,
          ar: <><h3>شكرًا يا {first}.</h3><p>سنردّ على {email} خلال يوم عمل.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>غادي نجاوبوك ف {email} ف ظرف نهار خدمة.</p></>,
        });
      }}
    />
  );
}
