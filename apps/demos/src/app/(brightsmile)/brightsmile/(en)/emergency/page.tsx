import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, PHONE } from "../../data";
import { EmergencySlots } from "../../EmergencySlots";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/emergency", {
  title: { en: "Emergency dentist", fr: "Dentiste d’urgence", ar: "طبيب أسنان للطوارئ", da: "طبيب السنان المستعجل" },
  description: {
    en: "Toothache, a broken or knocked-out tooth, swelling: what to do right now, and same-day emergency appointments in Portland.",
    fr: "Rage de dents, dent cassée ou tombée, gonflement : que faire tout de suite, et des rendez-vous d’urgence le jour même à Portland.",
    ar: "ألم في الأسنان، سنّ مكسورة أو ساقطة، تورّم: ماذا تفعل الآن، ومواعيد طوارئ في اليوم نفسه في بورتلاند.",
    da: "حريق السنان، سنة مهرسة ولا طايحة، نفخة: شنو تدير دابا، ومواعيد مستعجلة ف نفس النهار ف بورتلاند.",
  },
});

const CASES: [Tx, Tx<string[]>][] = [
  [{ en: "A tooth was knocked out", fr: "Une dent est tombée", ar: "سقطت سنّ", da: "طاحت سنة" }, {
    en: ["Pick it up by the white part, not the root.", "If it's dirty, rinse it for a few seconds in milk or water. Don't scrub it.", "Try to push it back into the socket and bite on a clean cloth. If you can't, keep it in milk.", "Come in or call straight away: the best chance of saving it is within 30 minutes.", "Baby teeth shouldn't be put back. Bring your child in to be checked."],
    fr: ["Ramassez-la par la partie blanche, pas par la racine.", "Si elle est sale, rincez-la quelques secondes dans du lait ou de l’eau. Ne la frottez pas.", "Essayez de la remettre dans son alvéole et mordez sur un linge propre. Sinon, gardez-la dans du lait.", "Venez ou appelez tout de suite : les meilleures chances de la sauver sont dans les 30 minutes.", "Il ne faut pas remettre une dent de lait. Amenez votre enfant pour un contrôle."],
    ar: ["التقطها من الجزء الأبيض، لا من الجذر.", "إن كانت متّسخة، فاشطفها لبضع ثوانٍ بالحليب أو الماء. لا تفركها.", "حاول إعادتها إلى مكانها واعضض على قطعة قماش نظيفة. وإن لم تستطع، فاحفظها في الحليب.", "تعالَ أو اتصل فورًا: أفضل فرصة لإنقاذها خلال 30 دقيقة.", "لا تُعاد الأسنان اللبنية إلى مكانها. أحضر طفلك لفحصه."],
    da: ["شدها من الجهة البيضة، ماشي من العرق.", "إلا كانت موسخة، شللها شي ثواني ف الحليب ولا الما. ما تحكّهاش.", "حاول ترجعها لبلاصتها وعض على شي ثوب نقي. إلا ما قدرتيش، خليها ف الحليب.", "جي ولا عيّط دغيا: أحسن فرصة باش تنقذها هي ف 30 دقيقة.", "سنان الحليب ما كيترجعوش. جيب ولدك نشوفوه."],
  }],
  [{ en: "A tooth is chipped or broken", fr: "Une dent est ébréchée ou cassée", ar: "سنّ مثلومة أو مكسورة", da: "سنة مثلومة ولا مهرسة" }, {
    en: ["Rinse your mouth with warm water and keep any pieces.", "Hold a cold compress on your cheek to reduce swelling.", "Book an emergency visit today. Small chips are usually repaired in one visit."],
    fr: ["Rincez-vous la bouche à l’eau tiède et gardez les morceaux.", "Appliquez une compresse froide sur la joue pour limiter le gonflement.", "Réservez une urgence aujourd’hui. Les petits éclats se réparent en général en une seule visite."],
    ar: ["اشطف فمك بماء دافئ واحتفظ بأي قطع.", "ضع كمادة باردة على خدك لتخفيف التورّم.", "احجز زيارة طوارئ اليوم. عادةً ما تُصلَح الثلمات الصغيرة في زيارة واحدة."],
    da: ["شلل فمك بالما الفاتر وخلي الطراف اللي طاحو.", "حط شي حاجة باردة على خدك باش تنقص النفخة.", "حجز زيارة مستعجلة اليوم. الثلمات الصغار غالبا كيتصلحو ف زيارة وحدة."],
  }],
  [{ en: "Toothache", fr: "Rage de dents", ar: "ألم الأسنان", da: "حريق السنان" }, {
    en: ["Rinse with warm water and floss gently to remove any trapped food.", "Take over-the-counter pain relief as directed on the pack.", "Don't put aspirin on the gum; it burns.", "Book an emergency visit. Pain that wakes you at night needs to be seen soon."],
    fr: ["Rincez à l’eau tiède et passez doucement le fil dentaire pour retirer les aliments coincés.", "Prenez un antidouleur en vente libre en suivant la notice.", "Ne mettez pas d’aspirine sur la gencive : elle brûle.", "Réservez une urgence. Une douleur qui vous réveille la nuit doit être vue rapidement."],
    ar: ["اشطف بماء دافئ واستخدم خيط الأسنان برفق لإزالة بقايا الطعام العالقة.", "تناول مسكّنًا متاحًا دون وصفة وفق التعليمات على العلبة.", "لا تضع الأسبرين على اللثة؛ فهو يحرقها.", "احجز زيارة طوارئ. الألم الذي يوقظك ليلًا يحتاج إلى فحص قريب."],
    da: ["شلل بالما الفاتر ودوز الخيط بالشوية باش تحيد الماكلة اللي مزنوقة.", "خود شي دوا ديال الوجع من الفرماسيان كيفما مكتوب ف العلبة.", "ما تحطش الأسبرين على اللثة؛ كيحرق.", "حجز زيارة مستعجلة. الوجع اللي كيفيقك ف الليل خاصو يتشاف دغيا."],
  }],
  [{ en: "Swelling", fr: "Gonflement", ar: "التورّم", da: "النفخة" }, {
    en: ["Hold a cold compress on your cheek, 15 minutes on, 15 off.", "Book or call us today: swelling usually means infection.", "Go to the emergency room if swelling affects your breathing, swallowing or eye, or you have a high fever."],
    fr: ["Appliquez une compresse froide sur la joue, 15 minutes oui, 15 minutes non.", "Réservez ou appelez-nous aujourd’hui : un gonflement signale en général une infection.", "Allez aux urgences si le gonflement gêne la respiration, la déglutition ou l’œil, ou si vous avez une forte fièvre."],
    ar: ["ضع كمادة باردة على خدك، 15 دقيقة ثم استراحة 15 دقيقة.", "احجز أو اتصل بنا اليوم: التورّم يعني عادةً وجود التهاب.", "توجّه إلى الطوارئ إذا أثّر التورّم في تنفسك أو بلعك أو عينك، أو إذا كانت حرارتك مرتفعة."],
    da: ["حط شي حاجة باردة على خدك، 15 دقيقة وتحيدها 15.", "حجز ولا عيّط لينا اليوم: النفخة غالبا معناها كاين التهاب.", "سير للمستعجلات إلا كانت النفخة كتأثر على التنفس، البلع ولا العين، ولا عندك السخانة طالعة بزاف."],
  }],
  [{ en: "A lost filling or crown", fr: "Une obturation ou une couronne perdue", ar: "سقوط حشوة أو تاج", da: "طاحت ليك حشوة ولا كورونة" }, {
    en: ["Keep the crown safe and bring it with you.", "Pharmacy dental cement can cover the gap for a day or two.", "Avoid chewing on that side and book a visit this week."],
    fr: ["Gardez la couronne précieusement et apportez-la.", "Un ciment dentaire de pharmacie peut combler le trou un jour ou deux.", "Évitez de mâcher de ce côté et réservez une visite cette semaine."],
    ar: ["احتفظ بالتاج في مكان آمن وأحضره معك.", "يمكن لإسمنت الأسنان المتوفر في الصيدلية أن يسدّ الفراغ ليوم أو يومين.", "تجنّب المضغ على ذلك الجانب واحجز زيارة هذا الأسبوع."],
    da: ["حضي الكورونة مزيان وجيبها معاك.", "السيمة ديال السنان اللي ف الفرماسيان تقدر تسد الثقبة نهار ولا جوج.", "ما تمضغش من داك الجيهة وحجز زيارة هاد السيمانة."],
  }],
];

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/emergency`, label: t({ en: "Emergency", fr: "Urgences", ar: "الطوارئ", da: "المستعجل" }) }]} eyebrow={t({ en: "Same-day appointments", fr: "Rendez-vous le jour même", ar: "مواعيد في اليوم نفسه", da: "مواعيد ف نفس النهار" })} title={t({ en: "Dental emergency?", fr: "Une urgence dentaire ?", ar: "طارئ في الأسنان؟", da: "عندك شي مستعجل ف السنان؟" })}
        intro={t({ en: "We hold emergency slots every weekday morning and on Saturdays. If you're in severe pain, call us now.", fr: "Nous gardons des créneaux d’urgence chaque matin en semaine et le samedi. Si la douleur est forte, appelez-nous maintenant.", ar: "نحتفظ بمواعيد طوارئ كل صباح في أيام الأسبوع وأيام السبت. إن كان الألم شديدًا، فاتصل بنا الآن.", da: "كنحضيو مواعيد مستعجلة كل صباح ف أيام السيمانة ونهار السبت. إلا كان الوجع قوي، عيّط لينا دابا." })}>
        <div className="bs-cta bs-hero-cta"><a className="bs-btn bs-btn-urgent" href="tel:+15035550142">{t({ en: "Call", fr: "Appeler le", ar: "اتصل على", da: "عيّط لـ" })} <bdi dir="ltr">{PHONE}</bdi></a><Link className="bs-btn bs-btn-ghost" href={`${BASE}/book?treatment=emergency`}>{t({ en: "Book an emergency visit", fr: "Réserver une urgence", ar: "احجز زيارة طوارئ", da: "حجز زيارة مستعجلة" })}</Link></div>
      </PageHero>
      <section className="bs-section bs-er">
        <div className="bs-er-cases">
          <h2 className="bs-h2">{t({ en: "What to do right now", fr: "Que faire tout de suite", ar: "ماذا تفعل الآن", da: "شنو تدير دابا" })}</h2>
          {CASES.map(([h, steps], k) => (
            <details key={h.en} open={k === 0}>
              <summary>{t(h)}</summary>
              <ol>{t(steps).map((s) => <li key={s}>{s}</li>)}</ol>
            </details>
          ))}
          <p className="bs-er-warn">{t({
            en: <><b>Go to the emergency room or call 911</b> for facial swelling that affects breathing or swallowing, a broken jaw, or bleeding that won&apos;t stop after 30 minutes of firm pressure.</>,
            fr: <><b>Allez aux urgences ou appelez le 911</b> en cas de gonflement du visage qui gêne la respiration ou la déglutition, de mâchoire cassée, ou de saignement qui ne s’arrête pas après 30 minutes de pression ferme.</>,
            ar: <><b>توجّه إلى الطوارئ أو اتصل على 911</b> في حال تورّم الوجه بما يؤثّر في التنفس أو البلع، أو كسر الفك، أو نزيف لا يتوقف بعد 30 دقيقة من الضغط القوي.</>,
            da: <><b>سير للمستعجلات ولا عيّط لـ911</b> إلا كانت النفخة ف الوجه كتأثر على التنفس ولا البلع، ولا الفك مهرس، ولا الدم ما بغاش يحبس من بعد 30 دقيقة ديال الضغط مزيان.</>,
          })}</p>
        </div>
        <aside className="bs-panel">
          <h2 className="bs-h3">{t({ en: "Emergency times", fr: "Créneaux d’urgence", ar: "مواعيد الطوارئ", da: "مواعيد المستعجل" })}</h2>
          <EmergencySlots />
          <p className="bs-muted bs-small">{t({ en: "After hours, call our number and follow the prompt for the on-call dentist.", fr: "En dehors des horaires, appelez notre numéro et suivez les instructions pour joindre le dentiste de garde.", ar: "خارج ساعات العمل، اتصل برقمنا واتبع التعليمات للوصول إلى طبيب المناوبة.", da: "برا الأوقات ديال الخدمة، عيّط للنمرة ديالنا وتبع التعليمات باش توصل للطبيب اللي ف البرمانونس." })}</p>
        </aside>
      </section>
    </>
  );
}
