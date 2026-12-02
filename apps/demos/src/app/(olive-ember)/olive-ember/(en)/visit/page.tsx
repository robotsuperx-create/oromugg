import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, CLOSED, HOURS, PHONE, TRANSIT } from "../../data";
import { I18N } from "../../i18n";
import { Masthead } from "../../Masthead";
import { StreetMap } from "../../StreetMap";
import { ContactForm } from "./ContactForm";

export const generateMetadata = () => pageMeta(I18N, "/visit", {
  title: { en: "Hours & directions", fr: "Horaires & accès", ar: "المواعيد والوصول", da: "الأوقات وكيفاش توصل" },
  description: {
    en: `Olive & Ember, ${ADDRESS}. Opening hours, getting here, accessibility and FAQ.`,
    fr: `Olive & Ember, ${ADDRESS}. Horaires, accès, accessibilité et questions fréquentes.`,
    ar: `Olive & Ember، ${ADDRESS}. مواعيد العمل وطريق الوصول وتسهيلاته والأسئلة الشائعة.`,
    da: `Olive & Ember، ${ADDRESS}. الأوقات، كيفاش توصل، الولوجية والأسئلة.`,
  },
});

const FAQ: [Tx, Tx][] = [
  [{ en: "Do you take walk-ins?", fr: "Acceptez-vous les clients sans réservation ?", ar: "هل تستقبلون الزبائن دون حجز؟", da: "واش كتقبلو اللي جا بلا حجز؟" },
    { en: "Yes. The six counter seats by the oven and the bar are kept for walk-ins every night.", fr: "Oui. Les six places au comptoir face au four et le bar leur sont gardés chaque soir.", ar: "نعم. مقاعد الكونتوار الستة قرب الفرن والبار محفوظة كل ليلة لمن يأتي دون حجز.", da: "إيه. البلايص الستة ف الكونتوار حدا الفران والبار محضيين ليهم كل ليلة." }],
  [{ en: "Can you cater for allergies?", fr: "Pouvez-vous tenir compte des allergies ?", ar: "هل تراعون الحساسية الغذائية؟", da: "واش كتراعيو الحساسية؟" },
    { en: "Tell us when you book and tell your server. Our kitchen handles nuts, sesame and gluten, so we can’t guarantee a trace-free dish.", fr: "Dites-le-nous à la réservation et prévenez votre serveur. Notre cuisine travaille les fruits à coque, le sésame et le gluten : nous ne pouvons pas garantir un plat sans traces.", ar: "أخبرنا عند الحجز وأبلغ النادل. يتعامل مطبخنا مع المكسرات والسمسم والغلوتين، لذا لا يمكننا ضمان طبق خالٍ تمامًا من آثارها.", da: "قولها لينا ملي تحجز وقولها للسرباي. الكوزينة ديالنا كتخدم بالفواكه الجافة والجلجلان والغلوتين، داكشي علاش ما نقدروش نضمنو طبسيل خاوي منهم مية ف المية." }],
  [{ en: "Is there a dress code?", fr: "Y a-t-il un code vestimentaire ?", ar: "هل هناك قواعد للّباس؟", da: "واش كاين شي لبسة معينة؟" },
    { en: "No. Come as you are.", fr: "Non. Venez comme vous êtes.", ar: "لا. تعالَ كما أنت.", da: "لا. أجي كيف ما بغيتي." }],
  [{ en: "Do you have vegan dishes?", fr: "Avez-vous des plats végétaliens ?", ar: "هل لديكم أطباق نباتية صرفة؟", da: "واش عندكم ماكلة ڤيغان؟" },
    { en: "Yes, several, marked VG on the menu. The kitchen can adapt most vegetable plates.", fr: "Oui, plusieurs, marqués VG sur la carte. La cuisine peut adapter la plupart des assiettes de légumes.", ar: "نعم، عدة أطباق مُعلَّمة بالرمز VG في القائمة. ويمكن للمطبخ تعديل معظم أطباق الخضار.", da: "إيه، بزاف، مكتوب عليهم VG ف المنيو. والكوزينة تقدر تبدّل أغلب الطباسل ديال الخضرة." }],
  [{ en: "Are children welcome?", fr: "Les enfants sont-ils les bienvenus ?", ar: "هل الأطفال مرحَّب بهم؟", da: "واش الدراري مرحبا بيهم؟" },
    { en: "Always. We have high chairs and a short kids’ menu until 19:30.", fr: "Toujours. Nous avons des chaises hautes et un petit menu enfant jusqu’à 19:30.", ar: "دائمًا. لدينا كراسٍ عالية للأطفال وقائمة قصيرة لهم حتى 19:30.", da: "ديما. عندنا كراسا ديال الدراري ومنيو صغير ليهم حتى 19:30." }],
];

export default async function Visit() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Masthead
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/visit`, label: t({ en: "Visit", fr: "Venir", ar: "زورونا", da: "زورونا" }) }]}
        hand={t({ en: "williamsburg, brooklyn", fr: "williamsburg, brooklyn", ar: "ويليامزبرغ، بروكلين", da: "ويليامزبرغ، بروكلين" })}
        title={t({ en: "Hours & directions", fr: "Horaires & accès", ar: "المواعيد والوصول", da: "الأوقات وكيفاش توصل" })}
        intro={t({
          en: <>On the corner of Wythe Avenue and North 3rd Street, one block up from the river.</>,
          fr: <>À l’angle de Wythe Avenue et de North 3rd Street, à une rue du fleuve.</>,
          ar: <>عند تقاطع جادة وايث والشارع الثالث الشمالي، على بُعد شارع واحد من النهر.</>,
          da: <>ف الكوان ديال شارع وايث ونورث ثيرد، زنقة وحدة من الواد.</>,
        })}
        photo={{ src: "/img/olive-ember/exterior.webp", alt: t({ en: "The restaurant at dusk: a brick corner building with dark awnings, warm light and full tables behind the windows", fr: "Le restaurant au crépuscule : un immeuble d’angle en brique aux stores sombres, une lumière chaude et des tables pleines derrière les vitres", ar: "المطعم عند الغسق: مبنى زاوية من الطوب بمظلات داكنة، وضوء دافئ وطاولات ممتلئة خلف النوافذ", da: "الريسطو مع المغرب: بني ديال الياجور ف الكوان بستورات كحلين، ضو دافي وطوابل عامرين مور الشراجم" }), width: 1264, height: 848, position: "50% 45%", caption: t({ en: "The corner of Wythe and North 3rd", fr: "L’angle de Wythe et North 3rd", ar: "زاوية جادة وايث والشارع الثالث الشمالي", da: "الكوان ديال شارع وايث ونورث ثيرد" }) }}
      />
      <section className="oe-section oe-visit">
        <div className="oe-visit-info">
          <address><bdi>{ADDRESS}</bdi><br /><a href={PHONE.href} dir="ltr">{PHONE.label}</a></address>
          <h2>{t({ en: "Opening hours", fr: "Horaires d’ouverture", ar: "مواعيد العمل", da: "أوقات الخدمة" })}</h2>
          <dl className="oe-hours-list">{HOURS.map(([d, h]) => <div key={d.en}><dt>{t(d)}</dt><dd>{h === "closed" ? t(CLOSED) : <span dir="ltr">{h}</span>}</dd></div>)}</dl>
          <h2>{t({ en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" })}</h2>
          <ul className="oe-transit">{TRANSIT.map((x) => <li key={x.stop}><b>{t(x.line)}</b><span>{x.stop}</span><small>{t(x.walk)}</small></li>)}</ul>
          <p className="oe-muted oe-visit-note">{t({ en: <>Citi Bike dock on Wythe and North 3rd. Street parking only.</>, fr: <>Station Citi Bike à l’angle de Wythe et North 3rd. Stationnement dans la rue uniquement.</>, ar: <>محطة <bdi>Citi Bike</bdi> عند زاوية جادة وايث والشارع الثالث الشمالي. الوقوف في الشارع فقط.</>, da: <>محطة <bdi>Citi Bike</bdi> ف الكوان ديال شارع وايث ونورث ثيرد. الباركينگ غير ف الزنقة.</> })}</p>
          <h2>{t({ en: "Accessibility", fr: "Accessibilité", ar: "تسهيلات الوصول", da: "الولوجية" })}</h2>
          <p className="oe-muted oe-visit-note">{t({ en: <>Step-free entrance on Wythe Avenue, an accessible restroom and tables at wheelchair height in the dining room.</>, fr: <>Entrée de plain-pied sur Wythe Avenue, toilettes accessibles et tables à hauteur de fauteuil roulant en salle.</>, ar: <>مدخل بلا درج على جادة وايث، ودورة مياه مهيّأة، وطاولات بارتفاع مناسب للكراسي المتحركة في قاعة الطعام.</>, da: <>دخلة بلا دروج من شارع وايث، طواليط مجهّزة، وطوابل على قد الكرسي المتحرك ف الصالة.</> })}</p>
        </div>
        <StreetMap />
      </section>
      <section className="oe-section oe-faq" id="faq">
        <h2>{t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" })}</h2>
        <div>{FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
      </section>
      <section className="oe-section oe-contact" id="contact">
        <div>
          <h2>{t({ en: "Write to us", fr: "Écrivez-nous", ar: "راسلنا", da: "كتب لينا" })}</h2>
          <p className="oe-muted">{t({ en: "We read everything before service and reply by the next afternoon.", fr: "Nous lisons tout avant le service et répondons au plus tard le lendemain après-midi.", ar: "نقرأ كل الرسائل قبل الخدمة ونردّ قبل عصر اليوم التالي.", da: "كنقراو كلشي قبل الخدمة وكنجاوبو قبل العشية ديال غدا." })}</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
