"use client";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { useAnswers } from "./store";
import { READINGS, routine } from "./data";

const TIMES = ["11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

/** Booking for the Salle Noire. If the diagnostic was taken in this browser, the booking says so. */
export function BookForm() {
  const { t, date } = useI18n();
  const [answers] = useAnswers();
  const visits = READINGS.map((r) => `${t(r.name)} (${r.mins} min)`);
  const profile = answers ? routine(answers).profile.map((x) => t(x)).join(", ") : null;
  return (
    <div className="ln-book-form">
      {profile && (
        <p className="ln-book-known">{t({ en: "Your diagnostic will come with the booking", fr: "Votre diagnostic accompagnera la réservation", ar: "سيُرفق تشخيصك بالحجز", da: "التشخيص ديالك غادي يمشي مع الحجز" })}: <b>{profile}</b></p>
      )}
      <SmartForm
        site="lumiere-noire-book"
        submitLabel={t({ en: "Book the visit", fr: "Réserver la visite", ar: "احجز الزيارة", da: "حجز الزيارة" })}
        fields={[
          { name: "visit", label: t({ en: "Visit", fr: "Visite", ar: "الزيارة", da: "الزيارة" }), type: "select", options: visits, required: true },
          { name: "day", label: t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" }), type: "date", required: true, half: true },
          { name: "time", label: t({ en: "Time", fr: "Heure", ar: "الساعة", da: "الساعة" }), type: "select", options: TIMES, required: true, half: true },
          { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name" },
          { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
          { name: "phone", label: t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }), type: "tel", autoComplete: "tel", half: true },
          { name: "note", label: t({ en: "Anything we should know about your skin", fr: "Ce que nous devrions savoir de votre peau", ar: "ما ينبغي أن نعرفه عن بشرتك", da: "شي حاجة خاصنا نعرفوها على البشرة ديالك" }), type: "textarea" },
        ]}
        success={(_, v) => (
          <>
            <p className="ln-done-h">{t({ en: "Booked.", fr: "C’est réservé.", ar: "تمّ الحجز.", da: "تحجز." })}</p>
            <p>{t({
              en: `${v.visit}, ${v.day ? date(v.day, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""} at ${v.time}. Come without make-up if you can; the door is the black one, ring once.`,
              fr: `${v.visit}, ${v.day ? date(v.day, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""} à ${v.time}. Venez sans maquillage si possible ; la porte est la noire, sonnez une fois.`,
              ar: `${v.visit}، ${v.day ? date(v.day, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""} الساعة ${ltr(v.time)}. تعالَ دون مكياج إن استطعت؛ الباب هو الأسود، اقرع الجرس مرة واحدة.`,
              da: `${v.visit}، ${v.day ? date(v.day, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : ""} مع ${ltr(v.time)}. أجي بلا ماكياج إلا قدرتي؛ الباب هو الكحل، صوني مرة وحدة.`,
            })}</p>
          </>
        )}
      />
    </div>
  );
}
