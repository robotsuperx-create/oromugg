"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, addDays, arrow, sessionsOn } from "./data";
import { SessionCard, useForge, useNow } from "./ui";

const FRIENDLY = ["basics", "engine", "kettle", "unlock"];

export function TrialPicker() {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  const f = useForge();
  if (!now) return <div className="fg-section"><div className="fg-skeleton" /></div>;
  const trial = f.bookings.find((b) => b.kind === "trial" && (b.status === "booked" || b.status === "late"));
  const days = Array.from({ length: 7 }, (_, n) => addDays(now.today, n));
  return (
    <section className="fg-section fg-section-tight fg-trial">
      {trial && <p className="fg-welcome">{t({ en: "You've booked your free class.", fr: "Vous avez réservé votre cours offert.", ar: "حجزت حصتك المجانية.", da: "حجزتي الحصة ديالك اللي بلاش." })} <Link href={`${BASE}/account`}>{t({ en: "See it in My Forge", fr: "La voir dans Mon Forge", ar: "شاهدها في حسابك", da: "شوفها ف Forge ديالي" })} {arrow(i)}</Link></p>}
      <div className="fg-trial-grid">
        <div className="fg-upcoming fg-upcoming-wide">
          {days.flatMap(sessionsOn).filter((s) => FRIENDLY.includes(s.classId) && new Date(`${s.date}T${s.time}:00`).getTime() > now.ms + 36e5).slice(0, 12).map((s) => <SessionCard key={s.id} s={s} showDate />)}
        </div>
        <aside className="fg-panel">
          <p className="fg-label">{t({ en: "What to expect", fr: "À quoi vous attendre", ar: "ماذا تتوقع", da: "شنو تتسنى" })}</p>
          <ul className="fg-ticks">
            <li>{t({ en: "A quick chat about your training and any injuries", fr: "Un court échange sur votre entraînement et vos éventuelles blessures", ar: "حديث قصير عن تدريبك وأي إصابات", da: "هضرة قصيرة على التدريب ديالك وشي إصابات إلا كانو" })}</li>
            <li>{t({ en: "A coached warm-up and the class, scaled to you", fr: "Un échauffement coaché et le cours, adaptés à vous", ar: "إحماء بإشراف مدرّب ثم الحصة، مكيّفان لك", da: "تسخين مع الكوتش والحصة، على قدك" })}</li>
            <li>{t({ en: "A look round: showers, lockers, open gym", fr: "Une visite : douches, casiers, accès libre", ar: "جولة: الحمّامات والخزائن والصالة المفتوحة", da: "دورة: الدوشات، الخزانات والصالة الحرة" })}</li>
            <li>{t({ en: "No sales pitch. Join only if you liked it.", fr: "Aucun discours commercial. Adhérez seulement si ça vous a plu.", ar: "لا عروض بيع. انضم فقط إن أعجبك الأمر.", da: "حتى بيع ما كاين. دخل غير إلا عجبك الحال." })}</li>
          </ul>
          <p className="fg-label">{t({ en: "Bring", fr: "À apporter", ar: "أحضر معك", da: "جيب معاك" })}</p>
          <p>{t({ en: "Trainers or flat shoes, water and a towel.", fr: "Baskets ou chaussures plates, de l’eau et une serviette.", ar: "حذاء رياضيًا أو مسطّحًا، وماءً ومنشفة.", da: "سبرديلة ولا صباط مبسط، الما وفوطة." })}</p>
        </aside>
      </div>
    </section>
  );
}
