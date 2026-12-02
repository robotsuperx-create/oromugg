"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";

export function BeforeForm() {
  const { t } = useI18n();
  const veryNervous = t({ en: "Very nervous", fr: "Très anxieux", ar: "قلق جدًا", da: "خايف بزاف" });
  return (
    <SmartForm site="brightsmile-intake" submitLabel={t({ en: "Send to the clinic", fr: "Envoyer au cabinet", ar: "أرسل إلى العيادة", da: "صيفط للعيادة" })}
      fields={[
        { name: "name", label: t({ en: "Patient's name", fr: "Nom du patient", ar: "اسم المريض", da: "السمية ديال المريض" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "feel", label: t({ en: "How do you feel about dental visits?", fr: "Comment vivez-vous les visites chez le dentiste ?", ar: "ما شعورك تجاه زيارة طبيب الأسنان؟", da: "كيفاش كتحس ملي كتمشي عند طبيب السنان؟" }), type: "select", required: true, options: [t({ en: "Relaxed", fr: "Détendu", ar: "مرتاح", da: "مرتاح" }), t({ en: "A bit nervous", fr: "Un peu anxieux", ar: "قلق قليلًا", da: "خايف شوية" }), veryNervous], half: true },
        { name: "last", label: t({ en: "When was your last dental visit?", fr: "À quand remonte votre dernière visite ?", ar: "متى كانت آخر زيارة لطبيب الأسنان؟", da: "إمتى كانت آخر مرة مشيتي عند طبيب السنان؟" }), type: "select", options: [t({ en: "In the last year", fr: "Dans l’année", ar: "خلال السنة الماضية", da: "ف هاد العام" }), t({ en: "1 to 3 years ago", fr: "Il y a 1 à 3 ans", ar: "قبل سنة إلى ثلاث سنوات", da: "هادي عام حتى لتلت سنين" }), t({ en: "More than 3 years ago", fr: "Il y a plus de 3 ans", ar: "قبل أكثر من ثلاث سنوات", da: "هادي كثر من تلت سنين" }), t({ en: "I've never been", fr: "Jamais", ar: "لم أزره من قبل", da: "عمري ما مشيت" })], half: true },
        { name: "contact", label: t({ en: "How should we contact you?", fr: "Comment vous contacter ?", ar: "كيف نتواصل معك؟", da: "كيفاش نتاصلو بيك؟" }), type: "select", options: [t({ en: "Text message", fr: "SMS", ar: "رسالة نصية", da: "ميساج" }), t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), t({ en: "Phone call", fr: "Appel", ar: "مكالمة هاتفية", da: "تعييطة" })], half: true },
        { name: "access", label: t({ en: "Access needs (optional)", fr: "Besoins d’accessibilité (facultatif)", ar: "احتياجات الوصول (اختياري)", da: "شي حاجة ف الولوجية (اختياري)" }), placeholder: t({ en: "Step-free access, a longer appointment…", fr: "Accès de plain-pied, rendez-vous plus long…", ar: "دخول بلا درج، موعد أطول…", da: "دخلة بلا دروج، موعد طويل شوية…" }), half: true },
        { name: "notes", label: t({ en: "Anything you'd like your dentist to know?", fr: "Quelque chose à dire à votre dentiste ?", ar: "هل تريد أن يعرف طبيبك شيئًا؟", da: "كاين شي حاجة بغيتي يعرفها الطبيب ديالك؟" }), type: "textarea", placeholder: t({ en: "A tooth that's bothering you, a bad experience before, what helps you relax", fr: "Une dent qui vous gêne, une mauvaise expérience passée, ce qui vous aide à vous détendre", ar: "سنّ تزعجك، تجربة سيئة سابقة، ما يساعدك على الاسترخاء", da: "سنة مقلقاك، تجربة خايبة من قبل، شنو كيعاونك ترتاح" }) },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const very = v.feel === veryNervous;
        return t({
          en: <><h3>Thank you, {first}.</h3><p>Your dentist will read this before your visit. {very ? "We'll plan extra time and agree a stop signal with you before we start." : "See you soon."}</p></>,
          fr: <><h3>Merci, {first}.</h3><p>Votre dentiste lira ceci avant votre visite. {very ? "Nous prévoirons du temps en plus et conviendrons avec vous d’un signal d’arrêt avant de commencer." : "À bientôt."}</p></>,
          ar: <><h3>شكرًا يا {first}.</h3><p>سيقرأ طبيبك هذا قبل زيارتك. {very ? "سنخصّص وقتًا إضافيًا ونتفق معك على إشارة للتوقف قبل أن نبدأ." : "نراك قريبًا."}</p></>,
          da: <><h3>شكرا، {first}.</h3><p>الطبيب ديالك غادي يقرا هادشي قبل الزيارة. {very ? "غادي نخليو وقت زايد ونتفاهمو معاك على إشارة باش نوقفو قبل ما نبداو." : "نشوفوك قريب."}</p></>,
        });
      }}
    />
  );
}
