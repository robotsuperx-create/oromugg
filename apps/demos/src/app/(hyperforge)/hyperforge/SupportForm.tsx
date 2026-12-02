"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function SupportForm() {
  const { t } = useI18n();
  return (
    <SmartForm
      site="hyperforge"
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "What it is about", fr: "Sujet", ar: "الموضوع", da: "على شنو" }), type: "select", options: [
          t({ en: "Help choosing a build", fr: "Aide pour une configuration", ar: "مساعدة في اختيار تجميع", da: "عاونوني نختار تركيبة" }),
          t({ en: "An order I placed", fr: "Une commande passée", ar: "طلب قدّمته", da: "كوموند درتها" }),
          t({ en: "Warranty", fr: "Garantie", ar: "الضمان", da: "الضمانة" }),
          t({ en: "Return", fr: "Retour", ar: "إرجاع", da: "رجوع" }),
        ] },
        { name: "order", label: t({ en: "Order reference, if you have one", fr: "Référence de commande, si vous en avez une", ar: "مرجع الطلب إن وُجد", da: "المرجع ديال الكوموند إلا عندك" }), placeholder: "HF-", },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      submitLabel={t({ en: "Send to the bench", fr: "Envoyer à l’atelier", ar: "أرسل إلى الورشة", da: "صيفط للورشة" })}
      success={(ref, v) => (
        <>
          <h3>{t({ en: `Thanks, ${v.name}.`, fr: `Merci, ${v.name}.`, ar: `شكرًا يا ${v.name}.`, da: `شكرا ${v.name}.` })}</h3>
          <p>{t({ en: "Your message is with the bench. Expect a reply by email within one working day.", fr: "Votre message est arrivé à l’atelier. Réponse par e-mail sous un jour ouvré.", ar: "وصلت رسالتك إلى الورشة. انتظر الرد بالبريد خلال يوم عمل واحد.", da: "الميساج ديالك وصل للورشة. غادي يجيك الجواب فالإيميل ف نهار ديال الخدمة." })}</p>
          <p className="kit-form-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })} <b dir="ltr">{ref}</b></p>
        </>
      )}
    />
  );
}
