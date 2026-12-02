import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, EMAIL, FAQ, HOURS, HOUR_GROUP, PHONE, W, arrow } from "../../data";
import { ContactForm } from "../../ContactForm";
import { I18N } from "../../i18n";
import { OpenNow } from "../../NextClass";
import { BlockMap, PageTop } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/visit", {
  title: { en: "Hours & directions", fr: "Horaires et accès", ar: "المواعيد والطريق", da: "الأوقات والطريق" },
  description: {
    en: "Forge Fitness, 410 Mill Street, East Austin: hours, parking, showers and contact.",
    fr: "Forge Fitness, 410 Mill Street, East Austin : horaires, parking, douches et contact.",
    ar: "Forge Fitness، 410 Mill Street، شرق أوستن: المواعيد والمواقف والحمّامات والتواصل.",
    da: "Forge Fitness، 410 Mill Street، شرق أوستن: الأوقات، الباركينگ، الدوش والتواصل.",
  },
});

const L = (en: string, fr: string, ar: string, da: string): Tx => ({ en, fr, ar, da });
const FIRST_VISIT: [Tx, Tx][] = [
  [L("10 min before", "10 min avant", "قبل 10 دقائق", "10 دقايق قبل"), L("Front desk. Sign the waiver on the tablet, take a locker key and a towel.", "Accueil. Signez la décharge sur la tablette, prenez une clé de casier et une serviette.", "الاستقبال. وقّع إقرار المسؤولية على الجهاز اللوحي، وخذ مفتاح خزانة ومنشفة.", "الاستقبال. سني إبراء الذمة ف التابليت، خود ساروت ديال الخزانة وفوطة.")],
  [L("Warm-up", "Échauffement", "الإحماء", "التسخين"), L("Your coach asks about injuries and how you train now, then warms up with the group.", "Votre coach vous interroge sur vos blessures et votre entraînement actuel, puis s’échauffe avec le groupe.", "يسألك مدرّبك عن الإصابات وطريقة تدرّبك حاليًا، ثم يبدأ الإحماء مع المجموعة.", "الكوتش كيسولك على الإصابات وكيفاش كتدرب دابا، ومن بعد كيسخن مع المجموعة.")],
  [L("The class", "Le cours", "الحصة", "الحصة"), L("Scaled to you. Two lifters to a rack, the coach close enough to fix your bar path.", "Adapté à vous. Deux pratiquants par rack, le coach assez près pour corriger la trajectoire de votre barre.", "مكيّفة على مستواك. رافعان في كل قفص، والمدرّب قريب بما يكفي لتصحيح مسار البار.", "مقادة على قدك. جوج ف كل راك، والكوتش قريب باش يصلح ليك الطريق ديال البار.")],
  [L("After", "Après", "بعد الحصة", "من بعد"), L("A look round: showers, lockers, open gym. No sales pitch, and no card on file.", "Un tour des lieux : douches, casiers, accès libre. Aucun discours commercial, aucune carte enregistrée.", "جولة في المكان: الحمّامات والخزائن والصالة المفتوحة. دون عروض بيع، ودون تسجيل أي بطاقة.", "دورة ف البلاصة: الدوش، الخزانات، الصالة الحرة. بلا بيع، وبلا كارطة مسجلة.")],
];
const VISIT_Q = FAQ.filter(([q]) => !/contract|pause|cancellation/i.test(q.en));

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/visit`, label: t(W.visit) }]} eyebrow={t({ en: "East Austin · 78702", fr: "East Austin · 78702", ar: "شرق أوستن · 78702", da: "شرق أوستن · 78702" })} title={t({ en: "VISIT", fr: "VENIR", ar: "الزيارة", da: "الزيارة" })} kind="visit"
        intro={t({ en: <>{ADDRESS}. Free parking behind the building, bike racks at the door and a bus stop on East 7th.</>, fr: <>{ADDRESS}. Parking gratuit derrière le bâtiment, arceaux à vélos devant la porte et un arrêt de bus sur East 7th.</>, ar: <><bdi dir="ltr">{ADDRESS}</bdi>. موقف مجاني خلف المبنى، وحوامل للدراجات عند الباب، ومحطة حافلات في East 7th.</>, da: <><bdi dir="ltr">{ADDRESS}</bdi>. باركينگ بلاش مور البني، بلاصة للبشكليطات حدا الباب وموقف ديال الطوبيس ف East 7th.</> })}
        aside={<><OpenNow /><BlockMap /></>} />
      <section className="fg-section fg-section-tight fg-visit">
        <div>
          <h2 className="fg-h2">{t({ en: "Hours", fr: "Horaires", ar: "المواعيد", da: "الأوقات" })}</h2>
          <dl className="fg-hours">
            {HOURS.map(([what, days, time], n) => { const label = t(HOUR_GROUP[what]); return <div key={what + days.en}><dt>{n === 0 || HOURS[n - 1][0] !== what ? label : <span className="fg-sr">{label}</span>}</dt><dd>{t(days)}</dd><dd><bdi dir="ltr">{t(time)}</bdi></dd></div>; })}
          </dl>
          <p className="fg-visit-note">{t({ en: "Open gym is for members on Core and Unlimited. Two showers, lockers, towels and a filtered water station.", fr: "L’accès libre est réservé aux membres Core et Illimité. Deux douches, des casiers, des serviettes et une fontaine d’eau filtrée.", ar: "الصالة المفتوحة لأعضاء Core وغير المحدود. حمّامان، وخزائن، ومناشف، ونقطة مياه مفلترة.", da: "الصالة الحرة غير للأعضاء ف Core وبلا حدود. جوج دوشات، خزانات، فوطات وبلاصة ديال الما المفلتر." })}</p>
          <p className="fg-contact-lines"><a href="tel:+15125550177" dir="ltr">{PHONE}</a><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></p>
        </div>
        <div>
          <h2 className="fg-h2">{t({ en: "Ask us", fr: "Posez-nous vos questions", ar: "اسألنا", da: "سولنا" })}</h2>
          <p className="fg-visit-note">{t({ en: "A coach answers, usually the same day.", fr: "Un coach répond, généralement le jour même.", ar: "يجيبك مدرّب، عادةً في اليوم نفسه.", da: "كيجاوبك شي كوتش، غالبًا ف نفس النهار." })}</p>
          <ContactForm />
        </div>
      </section>
      <section className="fg-section fg-firstvisit" aria-labelledby="h-firstvisit">
        <h2 id="h-firstvisit" className="fg-h2">{t({ en: "Your first visit", fr: "Votre première visite", ar: "زيارتك الأولى", da: "الزيارة اللولة ديالك" })}</h2>
        <ol>{FIRST_VISIT.map(([s, d], n) => <li key={s.en}><span className="fg-firstvisit-n" dir="ltr">{String(n + 1).padStart(2, "0")}</span><b>{t(s)}</b><p>{t(d)}</p></li>)}</ol>
        <Link className="fg-btn" href={`${BASE}/trial`}>{t(W.pickFree)}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></Link>
      </section>
      <section className="fg-section fg-faq" id="faq" aria-labelledby="h-faq">
        <h2 id="h-faq" className="fg-h2">{t({ en: "First-timer questions", fr: "Questions de première visite", ar: "أسئلة الزيارة الأولى", da: "أسئلة ديال أول مرة" })}</h2>
        {VISIT_Q.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        <p className="fg-faq-more">{t({ en: <>Contracts, freezes and cancelling are answered on the <Link href={`${BASE}/membership#faq`}>Membership page</Link>.</>, fr: <>Engagement, suspension et résiliation : réponses sur la <Link href={`${BASE}/membership#faq`}>page Abonnements</Link>.</>, ar: <>أسئلة العقود والتجميد والإلغاء في <Link href={`${BASE}/membership#faq`}>صفحة الاشتراك</Link>.</>, da: <>الأسئلة على العقد، التجميد والإلغاء كاينين ف <Link href={`${BASE}/membership#faq`}>صفحة الاشتراك</Link>.</> })}</p>
      </section>
    </>
  );
}
