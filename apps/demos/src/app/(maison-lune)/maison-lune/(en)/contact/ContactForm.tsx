"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t, lang } = useI18n();
  return (
    <SmartForm
      site="maison-lune"
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "Topic", fr: "Sujet", ar: "الموضوع", da: "الموضوع" }), type: "select", required: true, options: [
          t({ en: "An order", fr: "Une commande", ar: "طلب", da: "طلبية" }),
          t({ en: "Returns & exchanges", fr: "Retours et échanges", ar: "الإرجاع والاستبدال", da: "الرجوع والتبديل" }),
          t({ en: "Sizing advice", fr: "Conseil de taille", ar: "نصيحة حول المقاس", da: "نصيحة على القياس" }),
          t({ en: "Book a fitting", fr: "Réserver un essayage", ar: "حجز موعد للقياس", da: "حجز موعد للقياس" }),
          t({ en: "Repairs", fr: "Réparations", ar: "الإصلاحات", da: "الترقاع" }),
          t({ en: "Something else", fr: "Autre chose", ar: "موضوع آخر", da: "شي حاجة أخرى" }),
        ] },
        { name: "order", label: t({ en: "Order number (if you have one)", fr: "Numéro de commande (si vous en avez un)", ar: "رقم الطلب (إن وُجد)", da: "رقم الطلبية (إلا كان عندك)" }), placeholder: t({ en: "e.g. 7KQ2M9", fr: "ex. 7KQ2M9", ar: "مثلًا 7KQ2M9", da: "مثلا 7KQ2M9" }) },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const topic = lang === "en" || lang === "fr" ? v.topic?.toLowerCase() : v.topic;
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h2>Thank you, {first}.</h2><p>We&apos;ve got your message about <b>{topic}</b> and will reply to {email} within one working day.</p></>,
          fr: <><h2>Merci, {first}.</h2><p>Nous avons bien reçu votre message au sujet de <b>{topic}</b> et répondrons à {email} sous un jour ouvré.</p></>,
          ar: <><h2>شكرًا، {first}.</h2><p>وصلتنا رسالتك بخصوص <b>{topic}</b>، وسنرد على {email} خلال يوم عمل واحد.</p></>,
          da: <><h2>شكرا، {first}.</h2><p>وصلنا الميساج ديالك على <b>{topic}</b>، وغادي نجاوبوك ف {email} ف نهار ديال الخدمة.</p></>,
        });
      }}
    />
  );
}
