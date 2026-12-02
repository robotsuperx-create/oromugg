"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

/** Enquiries to a showroom: buying, ownership and service, press. Kept in this browser like every form here. */
export function ContactForm() {
  const { t } = useI18n();
  return (
    <SmartForm
      site="vantor"
      submitLabel={t({ en: "Send to the showroom", fr: "Envoyer au showroom", ar: "أرسل إلى صالة العرض", da: "صيفط للصالة" })}
      fields={[
        { name: "name", label: t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }), required: true, autoComplete: "name" },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "phone", label: t({ en: "Phone (optional)", fr: "Téléphone (facultatif)", ar: "الهاتف (اختياري)", da: "التيليفون (إلا بغيتي)" }), type: "tel", autoComplete: "tel", half: true },
        { name: "showroom", label: t({ en: "Showroom", fr: "Showroom", ar: "صالة العرض", da: "الصالة" }), type: "select", required: true, half: true, options: [t({ en: "Geneva", fr: "Genève", ar: "جنيف", da: "جنيف" }), t({ en: "Munich", fr: "Munich", ar: "ميونخ", da: "ميونيخ" }), t({ en: "Milan", fr: "Milan", ar: "ميلانو", da: "ميلانو" })] },
        { name: "topic", label: t({ en: "About", fr: "Objet", ar: "الموضوع", da: "على شنو" }), type: "select", required: true, half: true, options: [
          t({ en: "Buying a Vantor", fr: "Acheter une Vantor", ar: "شراء سيارة فانتور", da: "نشري Vantor" }),
          t({ en: "Riding along with a driver", fr: "Monter à bord avec un pilote", ar: "الركوب مع سائق", da: "نركب مع سايق" }),
          t({ en: "Service and ownership", fr: "Entretien et propriété", ar: "الصيانة والملكية", da: "الصيانة والملكية" }),
          t({ en: "Press and events", fr: "Presse et événements", ar: "الصحافة والفعاليات", da: "الصحافة والأنشطة" }),
        ] },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" }), type: "textarea", required: true },
      ]}
      success={(_, v) => (
        <>
          <h3>{t({ en: "Sent to the showroom.", fr: "Envoyé au showroom.", ar: "أُرسلت إلى صالة العرض.", da: "تصيفط للصالة." })}</h3>
          <p>{t({ en: `A product specialist in ${v.showroom} replies to ${v.email} within one working day.`, fr: `Un spécialiste produit à ${v.showroom} répond à ${v.email} sous un jour ouvré.`, ar: `يردّ عليك مختصّ في ${v.showroom} على ${"⁦"}${v.email}${"⁩"} خلال يوم عمل واحد.`, da: `واحد المختص ف ${v.showroom} غادي يجاوبك على ${"⁦"}${v.email}${"⁩"} ف نهار خدمة واحد.` })}</p>
        </>
      )}
    />
  );
}
