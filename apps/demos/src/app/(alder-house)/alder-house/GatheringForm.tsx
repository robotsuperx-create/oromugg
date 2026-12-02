"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function GatheringForm() {
  const { t } = useI18n();
  return (
    <SmartForm site="alder-house-gatherings" submitLabel={t({ en: "Send my enquiry", fr: "Envoyer ma demande", ar: "أرسل استفساري", da: "صيفط الطلب ديالي" })}
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "phone", label: t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }), type: "tel", autoComplete: "tel", half: true },
        { name: "type", label: t({ en: "What are you planning?", fr: "Que préparez-vous ?", ar: "ما الذي تخطط له؟", da: "شنو كتوجد؟" }), type: "select", required: true, options: [
          t({ en: "Wedding", fr: "Mariage", ar: "عرس", da: "عرس" }),
          t({ en: "Whole-house weekend", fr: "Week-end dans toute la maison", ar: "عطلة نهاية أسبوع للبيت كله", da: "ويكاند ف الدار كاملة" }),
          t({ en: "Team retreat", fr: "Séminaire d’équipe", ar: "خلوة لفريق عمل", da: "خلوة ديال الفريق" }),
          t({ en: "Something else", fr: "Autre chose", ar: "شيء آخر", da: "شي حاجة أخرى" }),
        ], half: true },
        { name: "date", label: t({ en: "Preferred date", fr: "Date souhaitée", ar: "التاريخ المفضّل", da: "التاريخ اللي بغيتي" }), type: "date", half: true },
        { name: "guests", label: t({ en: "Number of guests", fr: "Nombre d’invités", ar: "عدد الضيوف", da: "شحال ديال الضياف" }), type: "select", options: [t({ en: "Up to 12", fr: "Jusqu’à 12", ar: "حتى 12", da: "حتى ل 12" }), "13 – 26", "27 – 40", "41 – 60"], half: true },
        { name: "message", label: t({ en: "Tell us about it", fr: "Racontez-nous", ar: "حدّثنا عنه", da: "عاود لينا" }), type: "textarea", placeholder: t({ en: "Flexible dates, the feel you're after, anything we should know", fr: "Dates flexibles, l’ambiance recherchée, tout ce que nous devrions savoir", ar: "تواريخ مرنة، والأجواء التي تريدها، وأي شيء ينبغي أن نعرفه", da: "تواريخ مرنة، الجو اللي بغيتي، وأي حاجة خاصنا نعرفوها" }) },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Thank you, {first}.</h3><p>Our events team will reply to {email} within two working days with dates, a sample menu and a full price.</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Notre équipe événements répondra à {email} sous deux jours ouvrés, avec des dates, un exemple de menu et un prix complet.</p></>,
          ar: <><h3>شكرًا لك يا {first}.</h3><p>سيردّ فريق المناسبات على {email} خلال يومَي عمل بالتواريخ ونموذج للقائمة والسعر الكامل.</p></>,
          da: <><h3>شكرا، {first}.</h3><p>الفريق ديال المناسبات غادي يجاوبك ف {email} ف ظرف جوج أيام ديال الخدمة بالتواريخ، مثال ديال المنيو، والثمن كامل.</p></>,
        });
      }}
    />
  );
}
