import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CAP, CLASSES_PER_WEEK, LATE_CANCEL_HOURS, W } from "../../data";
import { I18N } from "../../i18n";
import { NextClass } from "../../NextClass";
import { PageTop } from "../../parts";
import { Timetable } from "../../Timetable";

export const generateMetadata = () => pageMeta(I18N, "/schedule", {
  title: { en: "Schedule", fr: "Planning", ar: "الجدول", da: "البرنامج" },
  description: {
    en: "This week's and next week's classes at Forge Fitness. Book a spot, join a waitlist or take your first class free.",
    fr: "Les cours de cette semaine et de la suivante chez Forge Fitness. Réservez une place, rejoignez une liste d’attente ou prenez votre premier cours gratuitement.",
    ar: "حصص هذا الأسبوع والأسبوع القادم في Forge Fitness. احجز مكانًا، أو انضم إلى قائمة الانتظار، أو خذ حصتك الأولى مجانًا.",
    da: "الحصص ديال هاد السيمانة والجاية ف Forge Fitness. حجز بلاصة، دخل لليستة ديال الانتظار ولا خود أول حصة ديالك بلاش.",
  },
});

const L = (en: string, fr: string, ar: string, da: string): Tx => ({ en, fr, ar, da });
const RULES: [Tx, Tx][] = [
  [L(`${CAP} spots`, `${CAP} places`, `${CAP} مكانًا`, `${CAP} بلاصة`), L("In every class. When one fills, the waitlist opens and we email you if a spot frees up.", "Dans chaque cours. Quand il est complet, la liste d’attente s’ouvre et nous vous écrivons si une place se libère.", "في كل حصة. عندما تمتلئ، تُفتح قائمة الانتظار ونراسلك إن شغر مكان.", "ف كل حصة. ملي كتعمر، كتحل ليستة الانتظار ونصيفطو ليك إيميل إلا تخوات شي بلاصة.")],
  [L("7 days", "7 jours", "7 أيام", "7 أيام"), L("How far ahead members on Core and Unlimited can book.", "L’avance avec laquelle les membres Core et Illimité peuvent réserver.", "المدة التي يمكن لأعضاء Core وغير المحدود الحجز خلالها مسبقًا.", "شحال من قبل يقدرو الأعضاء ف Core وبلا حدود يحجزو.")],
  [L("3 days", "3 jours", "3 أيام", "3 أيام"), L("The booking window for drop-ins and class packs.", "La fenêtre de réservation pour les séances à l’unité et les carnets.", "مهلة الحجز للحصص المنفردة وباقات الحصص.", "المدة ديال الحجز للحصص بوحدهم وللباقات.")],
  [L(`${LATE_CANCEL_HOURS} hours`, `${LATE_CANCEL_HOURS} heures`, "ساعتان", "جوج سوايع"), L("Cancel this far ahead and the class does not count.", "Annulez au moins aussi tôt et le cours n’est pas décompté.", "ألغِ قبل الموعد بهذه المدة ولن تُحتسب الحصة.", "لغي قبل هاد المدة والحصة ما كتتحسبش.")],
  [L("$0", "0 $", "0 دولار", "0 دولار"), L("Your first class. No card, and you book it right here.", "Votre premier cours. Sans carte, et vous le réservez ici même.", "حصتك الأولى. دون بطاقة، وتحجزها من هنا مباشرة.", "أول حصة ديالك. بلا كارطة، وكتحجزها هنا نيشان.")],
];

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/schedule`, label: t(W.schedule) }]} eyebrow={t({ en: `${CLASSES_PER_WEEK} classes a week · ${CAP} spots in each`, fr: `${CLASSES_PER_WEEK} cours par semaine · ${CAP} places dans chacun`, ar: `${CLASSES_PER_WEEK} حصة أسبوعيًا · ${CAP} مكانًا في كل حصة`, da: `${CLASSES_PER_WEEK} حصة ف السيمانة · ${CAP} بلاصة ف كل وحدة` })} title={t({ en: "SCHEDULE", fr: "PLANNING", ar: "الجدول", da: "البرنامج" })} kind="schedule"
        intro={t({
          en: <>Two weeks ahead, every class and every spot. Pick a block to book it; cancel up to {LATE_CANCEL_HOURS} hours before and it does not count. New here? <Link href={`${BASE}/trial`}>Your first class is free.</Link></>,
          fr: <>Deux semaines à l’avance, chaque cours et chaque place. Choisissez un bloc pour le réserver ; annulez jusqu’à {LATE_CANCEL_HOURS} heures avant et il n’est pas décompté. Nouveau ici ? <Link href={`${BASE}/trial`}>Votre premier cours est offert.</Link></>,
          ar: <>أسبوعان مقدمًا، كل حصة وكل مكان. اختر كتلة لتحجزها؛ ألغِ حتى ساعتين قبل موعدها ولن تُحتسب. جديد هنا؟ <Link href={`${BASE}/trial`}>حصتك الأولى مجانية.</Link></>,
          da: <>جوج سيمانات من قبل، كل حصة وكل بلاصة. ختار بلوك باش تحجزو؛ لغي حتى لجوج سوايع قبل وما كيتحسبش. جديد هنا؟ <Link href={`${BASE}/trial`}>أول حصة ديالك بلاش.</Link></>,
        })}
        aside={<NextClass />} />
      <section className="fg-week fg-week-page" id="schedule" aria-label={t({ en: "Timetable", fr: "Planning", ar: "الجدول", da: "البرنامج" })}><Timetable full /></section>
      <section className="fg-rules" aria-labelledby="h-rules">
        <h2 id="h-rules" className="fg-k">{t({ en: "How booking works", fr: "Comment réserver", ar: "كيف يعمل الحجز", da: "كيفاش خدام الحجز" })}</h2>
        <ul className="fg-terms">{RULES.map(([n, d]) => <li key={n.en}><b>{t(n)}</b><span>{t(d)}</span></li>)}</ul>
      </section>
    </>
  );
}
