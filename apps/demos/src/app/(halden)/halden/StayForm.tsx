"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";
import { CABINS, NIGHTS } from "./data";

export function StayForm() {
  const { t, date } = useI18n();
  const choose = t({ en: "Let Halden choose", fr: "Laisser Halden choisir", ar: "اترك الاختيار لـ Halden", da: "خلّي Halden يختار" });
  const sleeps = (n: number) => t({ en: `sleeps ${n}`, fr: `${n} couchages`, ar: `يتّسع لـ ${n}`, da: `كيدّي ${n}` });
  return (
    <SmartForm
      site="halden"
      submitLabel={t({ en: "Send the request", fr: "Envoyer la demande", ar: "أرسل الطلب", da: "صيفط الطلب" })}
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, half: true, autoComplete: "name" },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, half: true, autoComplete: "email" },
        { name: "arrival", label: t({ en: "Arrival", fr: "Arrivée", ar: "الوصول", da: "نهار الوصول" }), type: "date", required: true, half: true },
        { name: "nights", label: t({ en: "Nights", fr: "Nuits", ar: "الليالي", da: "الليالي" }), type: "select", options: NIGHTS.map((n) => t(n)), required: true, half: true },
        { name: "cabin", label: t({ en: "Cabin", fr: "Cabane", ar: "الكوخ", da: "الكوخ" }), type: "select", options: [...CABINS.map((c) => `${c.name}, ${sleeps(c.sleeps)}`), choose], required: true },
        { name: "notes", label: t({ en: "Anything we should know", fr: "Ce que nous devrions savoir", ar: "ما ينبغي أن نعرفه", da: "شي حاجة خصنا نعرفوها" }), type: "textarea", placeholder: t({
          en: "Who is coming, what you hope to do, anything you cannot eat…",
          fr: "Qui vient, ce que vous aimeriez faire, ce que vous ne pouvez pas manger…",
          ar: "من سيأتي، وما تودّ فعله، وأيّ طعام لا يمكنك تناوله…",
          da: "شكون جاي، شنو بغيتي دير، شي ماكلة ما كتاكلهاش…",
        }) },
      ]}
      success={(_, v) => {
        const cabin = v.cabin === choose ? t({ en: "a cabin", fr: "une cabane", ar: "كوخ مناسب", da: "شي كوخ" }) : v.cabin?.split(",")[0];
        const arrival = v.arrival ? date(v.arrival, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
        return t({
          en: <><h3>We have your dates</h3><p>Thank you, {v.name}. Marit will confirm {cabin} for {v.nights} from {arrival} within a day, with the lift times and what to pack.</p></>,
          fr: <><h3>Nous avons vos dates</h3><p>Merci, {v.name}. Marit confirmera {cabin} pour {v.nights} à partir du {arrival} dans la journée, avec les horaires du téléphérique et ce qu’il faut emporter.</p></>,
          ar: <><h3>وصلتنا تواريخك</h3><p>شكرًا يا {v.name}. ستؤكّد ماريت حجز {cabin}، {v.nights}، ابتداءً من {arrival} خلال يوم واحد، مع مواعيد المصعد وما تحمله معك.</p></>,
          da: <><h3>التواريخ ديالك وصلونا</h3><p>شكرا، {v.name}. ماريت غادي تأكد ليك {cabin} لمدة {v.nights} من {arrival} ف نهار، مع الأوقات ديال التيليفيريك وشنو تجيب معاك.</p></>,
        });
      }}
    />
  );
}
