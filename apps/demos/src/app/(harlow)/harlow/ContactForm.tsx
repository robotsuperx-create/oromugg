"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm site="harlow"
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "About", fr: "Objet", ar: "الموضوع", da: "على شنو" }), type: "select", options: [
          t({ en: "An existing matter", fr: "Un dossier en cours", ar: "قضية قائمة", da: "ملف كاين" }),
          t({ en: "Billing", fr: "Facturation", ar: "الفواتير", da: "الفاكتورات" }),
          t({ en: "Press or speaking", fr: "Presse ou intervention", ar: "الصحافة أو المحاضرات", da: "الصحافة ولا المحاضرات" }),
          t({ en: "Something else", fr: "Autre chose", ar: "موضوع آخر", da: "شي حاجة أخرى" }),
        ], half: true },
        { name: "ref", label: t({ en: "Matter reference (optional)", fr: "Référence du dossier (facultatif)", ar: "مرجع القضية (اختياري)", da: "المرجع ديال الملف (إلا بغيتي)" }), placeholder: "HP-…", half: true },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true, placeholder: t({ en: "Please don't include confidential details about a new legal problem here.", fr: "Merci de ne pas indiquer ici de détails confidentiels sur un nouveau problème juridique.", ar: "يُرجى عدم تضمين تفاصيل سرية عن مشكلة قانونية جديدة هنا.", da: "عافاك ما تكتبش هنا تفاصيل سرية على شي مشكل قانوني جديد." }) },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Thank you, {first}.</h3><p>We&apos;ll reply to {email} within one working day.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Nous répondrons à {email} sous un jour ouvré.</p></>,
          ar: <><h3>شكرًا لك يا {first}.</h3><p>سنردّ على {email} خلال يوم عمل واحد.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>غادي نجاوبوك ف {email} ف ظرف نهار ديال الخدمة.</p></>,
        });
      }}
    />
  );
}
