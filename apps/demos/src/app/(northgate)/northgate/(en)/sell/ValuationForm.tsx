"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function ValuationForm() {
  const { t } = useI18n();
  return (
    <SmartForm
      site="northgate-valuation"
      submitLabel={t({ en: "Request my valuation", fr: "Demander mon estimation", ar: "اطلب التقييم", da: "طلب التقييم ديالي" })}
      fields={[
        { name: "address", label: t({ en: "Property address", fr: "Adresse du bien", ar: "عنوان العقار", da: "العنوان ديال الدار" }), required: true, autoComplete: "street-address" },
        { name: "type", label: t({ en: "Property type", fr: "Type de bien", ar: "نوع العقار", da: "نوع الدار" }), type: "select", required: true, half: true, options: [
          t({ en: "Condo / apartment", fr: "Appartement", ar: "شقة", da: "أبارطمان" }),
          t({ en: "Townhouse", fr: "Maison de ville", ar: "منزل متلاصق", da: "دار فالصف" }),
          t({ en: "Detached house", fr: "Maison individuelle", ar: "منزل مستقل", da: "دار بوحدها" }),
          t({ en: "Multi-family", fr: "Immeuble de rapport", ar: "مبنى متعدد الوحدات", da: "عمارة فيها بزاف د الشقق" }),
        ] },
        { name: "beds", label: t({ en: "Bedrooms", fr: "Chambres", ar: "غرف النوم", da: "بيوت النعاس" }), type: "select", required: true, options: ["1", "2", "3", "4", "5+"], half: true },
        { name: "timing", label: t({ en: "When are you thinking of selling?", fr: "Quand pensez-vous vendre ?", ar: "متى تفكّر في البيع؟", da: "إمتى ناوي تبيع؟" }), type: "select", options: [
          t({ en: "Within 3 months", fr: "D’ici 3 mois", ar: "خلال 3 أشهر", da: "من هنا ل 3 شهور" }),
          t({ en: "3–6 months", fr: "3 à 6 mois", ar: "من 3 إلى 6 أشهر", da: "من 3 ل 6 شهور" }),
          t({ en: "6–12 months", fr: "6 à 12 mois", ar: "من 6 إلى 12 شهرًا", da: "من 6 ل 12 شهر" }),
          t({ en: "Just curious", fr: "Simple curiosité", ar: "مجرد فضول", da: "غير بغيت نعرف" }),
        ] },
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "phone", label: t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }), type: "tel", required: true, autoComplete: "tel", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email" },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const phone = <bdi dir="ltr">{v.phone}</bdi>;
        const address = <bdi>{v.address}</bdi>;
        return t({
          en: <><h3>Thank you, {first}.</h3><p>We&apos;ll call you on {phone} within one working day to book a visit to {address}. Your written valuation follows within 48 hours of the visit.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Nous vous appelons au {phone} sous un jour ouvré pour convenir d’une visite au {address}. Votre estimation écrite suit dans les 48 heures après la visite.</p></>,
          ar: <><h3>شكرًا، {first}.</h3><p>سنتصل بك على {phone} خلال يوم عمل واحد لتحديد موعد زيارة إلى {address}. ويصلك التقييم المكتوب خلال 48 ساعة من الزيارة.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>غادي نعيطو ليك ف {phone} فنهار ديال الخدمة باش نحددو زيارة ل {address}. والتقييم المكتوب كيوصلك ف 48 ساعة من بعد الزيارة.</p></>,
        });
      }}
    />
  );
}
