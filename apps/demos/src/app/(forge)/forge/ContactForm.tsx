"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm site="forge"
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "About", fr: "Objet", ar: "الموضوع", da: "على شنو" }), type: "select", options: [
          t({ en: "Membership", fr: "Abonnement", ar: "الاشتراك", da: "الاشتراك" }),
          t({ en: "Personal training", fr: "Coaching individuel", ar: "تدريب شخصي", da: "تدريب خاص" }),
          t({ en: "Corporate wellness", fr: "Bien-être en entreprise", ar: "برامج الشركات", da: "برامج الشركات" }),
          t({ en: "Something else", fr: "Autre chose", ar: "موضوع آخر", da: "شي حاجة أخرى" }),
        ], half: true },
        { name: "phone", label: t({ en: "Phone (optional)", fr: "Téléphone (facultatif)", ar: "الهاتف (اختياري)", da: "التيليفون (اختياري)" }), type: "tel", autoComplete: "tel", half: true },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Got it, {first}.</h3><p>A coach will reply to {v.email} today.</p></>,
          fr: <><h3>C’est noté, {first}.</h3><p>Un coach répondra à {email} aujourd’hui.</p></>,
          ar: <><h3>وصلتنا رسالتك يا {first}.</h3><p>سيردّ مدرّب على {email} اليوم.</p></>,
          da: <><h3>وصلات، {first}.</h3><p>شي كوتش غادي يجاوبك ف {email} اليوم.</p></>,
        });
      }}
    />
  );
}
