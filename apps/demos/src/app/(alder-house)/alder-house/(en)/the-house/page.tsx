import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, PHOTO_META } from "../../data";
import { I18N } from "../../i18n";
import { Almanac } from "../../sections";
import { PhotoSlot } from "../../Stand";

export const generateMetadata = () => pageMeta(I18N, "/the-house", {
  title: L.theHouse,
  description: { en: "An 1840s farmhouse in Accord, New York, restored slowly into a twelve-room inn.", fr: "Une ferme des années 1840 à Accord, dans l’État de New York, restaurée patiemment en auberge de douze chambres.", ar: "بيت مزرعة من أربعينيات القرن التاسع عشر في أكورد، نيويورك، رُمّم على مهل ليصبح نُزُلًا من اثنتي عشرة غرفة.", da: "دار ديال الفيرمة من سنوات 1840 ف أكورد، نيويورك، ترمّمات على خاطرها حتى ولات دار ضيافة فيها طناش ديال البيوت." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/the-house`, label: t(L.theHouse) }]} eyebrow={t({ en: "Since 1843", fr: "Depuis 1843", ar: "منذ 1843", da: "من 1843" })} title={t({ en: "A farmhouse, slowly restored", fr: "Une ferme, restaurée patiemment", ar: "بيت مزرعة، رُمّم على مهل", da: "دار ديال الفيرمة، ترمّمات على خاطرها" })}
        intro={t({ en: "The Alder House was built in 1843 for a family who farmed apples and kept dairy cows on these twelve acres. It became an inn in 2016, after four years of careful work.", fr: "The Alder House a été construite en 1843 pour une famille qui cultivait des pommes et élevait des vaches laitières sur ces cinq hectares. Elle est devenue une auberge en 2016, après quatre ans de travaux minutieux.", ar: "بُني The Alder House عام 1843 لعائلة كانت تزرع التفاح وتربي أبقار الحليب على هذه الهكتارات الخمسة. وصار نُزُلًا عام 2016، بعد أربع سنوات من العمل الدقيق.", da: "The Alder House تبنات ف 1843 لعائلة كانت كتزرع التفاح وكتربي البقر ديال الحليب ف هاد الخمسة هكتارات. وولات دار ضيافة ف 2016، من بعد ربع سنين ديال الخدمة بالعقل." })} />
      <section className="ah-section ah-house">
        <img src="/img/alder-house/hero.webp" alt={t({ en: "The white farmhouse with its wraparound porch among autumn trees", fr: "La ferme blanche et sa véranda qui fait le tour de la maison, parmi les arbres d’automne", ar: "بيت المزرعة الأبيض وشرفته الملتفّة حوله بين أشجار الخريف", da: "دار الفيرمة البيضا والبورش اللي دايرة بيها وسط شجر الخريف" })} width={1680} height={944} loading="lazy" />
        <div className="ah-house-cols">
          <div>
            <h2>{t({ en: "What we kept", fr: "Ce que nous avons gardé", ar: "ما احتفظنا به", da: "شنو خلّينا" })}</h2>
            <p>{t({ en: "The wide pine floors, the fieldstone fireplace in the parlour, the porch that wraps around three sides of the house and most of the orchard. Where we had to replace something, we used wood from the property.", fr: "Les larges planchers de pin, la cheminée en pierre des champs du salon, la véranda qui longe trois côtés de la maison et la plus grande partie du verger. Quand il a fallu remplacer quelque chose, nous avons utilisé du bois du domaine.", ar: "الأرضيات العريضة من خشب الصنوبر، والمدفأة الحجرية في الصالون، والشرفة الملتفّة حول ثلاثة جوانب من البيت، ومعظم البستان. وحيث اضطررنا إلى استبدال شيء، استعملنا خشبًا من أرض البيت نفسها.", da: "الأرضية العريضة ديال خشب الصنوبر، المدفأة ديال الحجر ف الصالون، البورش اللي دايرة بتلت جهات ديال الدار، وأغلب البستان. وفين ما اضطرينا نبدلو شي حاجة، خدمنا بالخشب ديال الأرض ديالنا." })}</p>
          </div>
          <div>
            <h2>{t({ en: "What we changed", fr: "Ce que nous avons changé", ar: "ما غيّرناه", da: "شنو بدّلنا" })}</h2>
            <p>{t({ en: "Geothermal heating and cooling, so the house uses no oil or gas. Solar panels on the barn roof. A bathroom in every room, and one ground-floor room that is fully accessible.", fr: "Chauffage et climatisation par géothermie, pour que la maison n’utilise ni fioul ni gaz. Des panneaux solaires sur le toit de la grange. Une salle de bains dans chaque chambre, et une chambre au rez-de-chaussée entièrement accessible.", ar: "تدفئة وتبريد بالطاقة الحرارية الأرضية، فلا يستهلك البيت نفطًا ولا غازًا. وألواح شمسية على سقف الحظيرة. وحمّام في كل غرفة، وغرفة في الطابق الأرضي مهيّأة بالكامل لذوي الإعاقة.", da: "التسخين والتبريد بالحرارة ديال الأرض، باش الدار ما تستهلك لا مازوط لا غاز. البلاكات الشمسية فوق السقف ديال الكوري. حمّام ف كل بيت، وبيت وحدة ف الطابق الأرضي مجهزة كاملة لذوي الإعاقة." })}</p>
          </div>
          <div>
            <h2>{t({ en: "How we run it", fr: "Comment nous la tenons", ar: "كيف ندير البيت", da: "كيفاش كنسيّرو الدار" })}</h2>
            <p>{t({ en: "Most of what we cook comes from within twenty miles. We pay everyone who works here a living wage, close for two weeks every March to rest, and keep the rooms free of TVs on purpose.", fr: "L’essentiel de ce que nous cuisinons vient d’une trentaine de kilomètres à la ronde. Nous versons à toute l’équipe un salaire décent, fermons deux semaines chaque mois de mars pour nous reposer et gardons les chambres sans télévision, volontairement.", ar: "معظم ما نطبخه يأتي من مسافة لا تتجاوز نحو ثلاثين كيلومترًا. ندفع لكل من يعمل هنا أجرًا يكفي للعيش الكريم، ونغلق أسبوعين كل مارس لنرتاح، ونُبقي الغرف بلا تلفزيون عن قصد.", da: "أغلب داكشي اللي كنطيبو كيجي من شي تلاتين كيلومتر دايرين بينا. كنخلصو كل واحد خدام هنا خلصة كتعيّشو مزيان، كنسدّو جوج سيمانات كل مارس باش نرتاحو، وكنخليو البيوت بلا تلفازة بالقصد." })}</p>
          </div>
        </div>
      </section>
      <section className="ah-section ah-numbers" aria-label={t({ en: "The house in numbers", fr: "La maison en chiffres", ar: "البيت بالأرقام", da: "الدار بالأرقام" })}>
        <dl>
          <div><dt>{t({ en: "Built", fr: "Construite en", ar: "سنة البناء", da: "تبنات ف" })}</dt><dd>1843</dd></div>
          <div><dt>{t({ en: "Rooms", fr: "Chambres", ar: "الغرف", da: "البيوت" })}</dt><dd>12</dd></div>
          <div><dt>{t({ en: "Apple trees", fr: "Pommiers", ar: "أشجار التفاح", da: "شجر التفاح" })}</dt><dd>140</dd></div>
          <div>{t({
            en: <><dt>Miles to our farthest supplier</dt><dd>20</dd></>,
            fr: <><dt>Kilomètres jusqu’à notre fournisseur le plus éloigné</dt><dd>32</dd></>,
            ar: <><dt>كيلومترات إلى أبعد مورّد لدينا</dt><dd>32</dd></>,
            da: <><dt>الكيلومترات حتى لأبعد مورّد عندنا</dt><dd>32</dd></>,
          })}</div>
        </dl>
      </section>
      <figure className="ah-plate-band">
        <PhotoSlot k="parlour" className="ah-plate-img" />
        <figcaption>{t(PHOTO_META.parlour.caption)}.</figcaption>
      </figure>
      <section className="ah-section ah-year" aria-labelledby="ah-house-year-h">
        <div className="ah-head">
          <p className="ah-eyebrow">{t({ en: "The year at the house", fr: "L’année à la maison", ar: "العام في البيت", da: "العام ف الدار" })}</p>
          <h2 id="ah-house-year-h">{t({ en: "Month by month", fr: "Mois par mois", ar: "شهرًا بشهر", da: "شهر ب شهر" })}</h2>
        </div>
        <Almanac />
      </section>
      <section className="ah-section ah-access" id="accessibility">
        <h2 className="ah-h2">{t({ en: "Accessibility", fr: "Accessibilité", ar: "إمكانية الوصول", da: "التجهيز لذوي الإعاقة" })}</h2>
        <p>{t({ en: "One Fern room has a step-free entrance, a roll-in shower with a seat and grab rails, and a lower bed. The dining room, library and porch are step-free from the car park. The Moss rooms are on the top floor and reached by stairs only. Tell us what you need when you book and we will set things up before you arrive.", fr: "Une chambre Fern dispose d’une entrée sans marche, d’une douche de plain-pied avec siège et barres d’appui, et d’un lit plus bas. La salle à manger, la bibliothèque et la véranda sont accessibles sans marche depuis le parking. Les chambres Moss sont au dernier étage et accessibles uniquement par l’escalier. Dites-nous ce dont vous avez besoin en réservant et nous préparerons tout avant votre arrivée.", ar: "في إحدى غرف Fern مدخل بلا درجات، ودُش بلا عتبة مع مقعد ومقابض، وسرير أكثر انخفاضًا. وغرفة الطعام والمكتبة والشرفة بلا درجات من موقف السيارات. أما غرف Moss ففي الطابق الأخير ولا يُوصل إليها إلا بالدرج. أخبرنا بما تحتاجه عند الحجز وسنجهّز كل شيء قبل وصولك.", da: "بيت وحدة ديال Fern فيها دخلة بلا دروج، دوش بلا عتبة فيه كرسي ومقابض، ونموسية حدرة شوية. بيت الماكلة، المكتبة والبورش بلا دروج من الباركينغ. والبيوت ديال Moss ف الطابق اللخر وما كيتوصلش ليهم غير بالدروج. قول لينا شنو محتاج ملي تحجز ونوجدو كلشي قبل ما توصل." })}</p>
        <Link className="ah-link" href={`${BASE}/contact`}>{t({ en: "Ask us anything", fr: "Posez-nous vos questions", ar: "اسألنا عن أي شيء", da: "سولنا على أي حاجة" })} {t(L.arrow)}</Link>
      </section>
    </>
  );
}
