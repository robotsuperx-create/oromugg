"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm
      site="northgate"
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "phone", label: t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }), type: "tel", autoComplete: "tel", half: true },
        { name: "topic", label: t({ en: "I'm looking to", fr: "Je souhaite", ar: "أرغب في", da: "بغيت" }), type: "select", required: true, half: true, options: [
          t({ en: "Buy", fr: "Acheter", ar: "الشراء", da: "نشري" }),
          t({ en: "Rent", fr: "Louer", ar: "الاستئجار", da: "نكري" }),
          t({ en: "Sell", fr: "Vendre", ar: "البيع", da: "نبيع" }),
          t({ en: "Let my property", fr: "Mettre mon bien en location", ar: "تأجير عقاري", da: "نكري الدار ديالي" }),
          t({ en: "Something else", fr: "Autre chose", ar: "أمر آخر", da: "شي حاجة أخرى" }),
        ] },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Thanks, {first}.</h3><p>The right agent will get back to you at {email} today.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>L’agent qu’il vous faut vous répondra à {email} aujourd’hui.</p></>,
          ar: <><h3>شكرًا، {first}.</h3><p>سيردّ عليك الوكيل المناسب على {email} اليوم.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>الوكيل المناسب غادي يجاوبك على {email} اليوم.</p></>,
        });
      }}
    />
  );
}
