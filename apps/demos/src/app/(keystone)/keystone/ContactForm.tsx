"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm site="keystone"
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "phone", label: t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }), type: "tel", autoComplete: "tel", half: true },
        { name: "topic", label: t({ en: "About", fr: "Objet", ar: "الموضوع", da: "على شنو" }), type: "select", options: [
          t({ en: "A new project", fr: "Un nouveau projet", ar: "مشروع جديد", da: "مشروع جديد" }),
          t({ en: "A project in progress", fr: "Un chantier en cours", ar: "مشروع قيد التنفيذ", da: "مشروع خدامين فيه" }),
          t({ en: "Warranty", fr: "Garantie", ar: "الضمان", da: "الضمانة" }),
          t({ en: "Working with us", fr: "Travailler avec nous", ar: "العمل معنا", da: "تخدم معانا" }),
          t({ en: "Something else", fr: "Autre chose", ar: "موضوع آخر", da: "شي حاجة أخرى" }),
        ], half: true },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        return t({
          en: <><h3>Thanks, {first}.</h3><p>We&apos;ll get back to you within one working day.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Nous vous répondons sous un jour ouvré.</p></>,
          ar: <><h3>شكرًا يا {first}.</h3><p>سنعود إليك خلال يوم عمل واحد.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>غادي نرجعو ليك ف ظرف نهار خدمة.</p></>,
        });
      }}
    />
  );
}
