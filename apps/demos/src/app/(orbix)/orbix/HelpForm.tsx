"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";
import { MODELS } from "./data";

/** Questions, fit requests and warranty claims. Kept in this browser for the example site. */
export function HelpForm() {
  const { t } = useI18n();
  const topics = [
    t({ en: "Will it fit my phone?", fr: "Est-ce que ça va à mon téléphone ?", ar: "هل يناسب هاتفي؟", da: "واش كيجي مع تيليفوني؟" }),
    t({ en: "An order", fr: "Une commande", ar: "طلب", da: "طلب" }),
    t({ en: "A return", fr: "Un retour", ar: "إرجاع", da: "رجوع" }),
    t({ en: "Warranty", fr: "Garantie", ar: "الضمان", da: "الضمانة" }),
    t({ en: "Something else", fr: "Autre chose", ar: "شيء آخر", da: "شي حاجة أخرى" }),
  ];
  return (
    <SmartForm
      site="orbix"
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "سميتك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "About", fr: "Sujet", ar: "الموضوع", da: "على شنو" }), type: "select", options: topics, required: true, half: true },
        { name: "phone", label: t({ en: "Your phone", fr: "Votre téléphone", ar: "هاتفك", da: "التيليفون ديالك" }), type: "select", options: [...MODELS.map((m) => m.name), t({ en: "Not listed", fr: "Pas dans la liste", ar: "غير موجود في القائمة", da: "ما كاينش فاللائحة" })], half: true },
        { name: "order", label: t({ en: "Order number, if you have one", fr: "Numéro de commande, si vous l’avez", ar: "رقم الطلب إن وُجد", da: "رقم الطلب إلا كان عندك" }), placeholder: "OX-…" },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الرسالة" }), type: "textarea", required: true },
      ]}
      submitLabel={t({ en: "Send to the help desk", fr: "Envoyer au service client", ar: "أرسل إلى فريق المساعدة", da: "صيفط لفريق المساعدة" })}
      success={(_, v) => (
        <>
          <h3>{t({ en: `Thanks, ${v.name?.split(" ")[0] ?? ""}.`, fr: `Merci, ${v.name?.split(" ")[0] ?? ""}.`, ar: `شكرًا، ${v.name?.split(" ")[0] ?? ""}.`, da: `شكرًا، ${v.name?.split(" ")[0] ?? ""}.` })}</h3>
          <p>{t({ en: "A person on the help desk will answer within one working day, Monday to Saturday.", fr: "Une personne du service client vous répond sous un jour ouvré, du lundi au samedi.", ar: "سيرد عليك أحد أفراد فريق المساعدة خلال يوم عمل واحد، من الاثنين إلى السبت.", da: "واحد من فريق المساعدة غادي يجاوبك فنهار ديال الخدمة، من الاثنين حتى للسبت." })}</p>
        </>
      )}
    />
  );
}
