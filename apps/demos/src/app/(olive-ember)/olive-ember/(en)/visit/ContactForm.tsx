"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm
      site="olive-ember"
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "About", fr: "Objet", ar: "الموضوع", da: "على شنو" }), type: "select", required: true, options: [
          t({ en: "A reservation", fr: "Une réservation", ar: "حجز", da: "حجز" }),
          t({ en: "An order", fr: "Une commande", ar: "طلب", da: "طلبية" }),
          t({ en: "Gift cards", fr: "Cartes cadeaux", ar: "بطاقات الهدايا", da: "كارطات الكادو" }),
          t({ en: "Press", fr: "Presse", ar: "الصحافة", da: "الصحافة" }),
          t({ en: "Jobs", fr: "Emplois", ar: "الوظائف", da: "الخدمة عندنا" }),
          t({ en: "Something else", fr: "Autre chose", ar: "موضوع آخر", da: "شي حاجة أخرى" }),
        ] },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Thanks, {first}.</h3><p>We&apos;ll reply to {email} before service tomorrow.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Nous répondrons à {email} avant le service de demain.</p></>,
          ar: <><h3>شكرًا يا {first}.</h3><p>سنردّ على {email} قبل خدمة الغد.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>غادي نجاوبوك ف {email} قبل الخدمة ديال غدا.</p></>,
        });
      }}
    />
  );
}
