import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Masthead } from "../../Masthead";

export const generateMetadata = () => pageMeta(I18N, "/about", {
  title: { en: "Our story", fr: "Notre histoire", ar: "قصتنا", da: "الحكاية ديالنا" },
  description: {
    en: "A Greek-Sicilian kitchen built around a wood oven in Williamsburg since 2019.",
    fr: "Une cuisine gréco-sicilienne construite autour d’un four à bois, à Williamsburg depuis 2019.",
    ar: "مطبخ يوناني صقلي بُني حول فرن الحطب في ويليامزبرغ منذ 2019.",
    da: "كوزينة يونانية صقلية مبنية على فران الحطب ف ويليامزبرغ من 2019.",
  },
});

const RULES: { n: string; title: Tx; text: Tx }[] = [
  { n: "I", title: { en: "The fire", fr: "Le feu", ar: "النار", da: "العافية" }, text: {
    en: "We burn about a tonne of seasoned oak and cherry every month, from one wood lot in the Catskills. The oven is lit at noon and is never allowed to go out during service.",
    fr: "Nous brûlons environ une tonne de chêne et de cerisier séchés chaque mois, venus d’une seule parcelle des Catskills. Le four est allumé à midi et ne doit jamais s’éteindre pendant le service.",
    ar: "نحرق كل شهر نحو طنّ من خشب البلوط والكرز المجفّف، من غابة واحدة في جبال كاتسكيل. يُشعل الفرن عند الظهر ولا يُسمح له أبدًا بأن ينطفئ أثناء الخدمة.",
    da: "كنحرقو تقريبا طن ديال حطب البلوط وحب الملوك الناشف كل شهر، من غابة وحدة ف جبال كاتسكيل. الفران كيتشعل مع الطناش وممنوع يطفا وقت الخدمة.",
  } },
  { n: "II", title: { en: "The produce", fr: "Les produits", ar: "المنتجات", da: "السلعة" }, text: {
    en: "Vegetables come from two farms in the Hudson Valley, fish from Montauk day boats twice a week, and olive oil from one grove in Messinia that we walk every November.",
    fr: "Les légumes viennent de deux fermes de la Hudson Valley, le poisson des bateaux de Montauk deux fois par semaine, et l’huile d’olive d’une oliveraie de Messénie que nous parcourons chaque novembre.",
    ar: "تأتي الخضار من مزرعتين في وادي هدسون، والسمك من قوارب مونتوك مرتين في الأسبوع، وزيت الزيتون من بستان واحد في ميسينيا نتجوّل فيه كل نوفمبر.",
    da: "الخضرة كتجي من جوج فيرمات ف وادي هدسون، الحوت من الفلايك ديال مونتوك جوج مرات ف السيمانة، وزيت الزيتون من جنان واحد ف ميسينيا كنتمشاو فيه كل نونبر.",
  } },
  { n: "III", title: { en: "The people", fr: "L’équipe", ar: "الفريق", da: "الناس" }, text: {
    en: "Twenty-two people work here, most of them for more than three years. Everyone is paid above the city’s living wage, and tips are shared between the kitchen and the floor.",
    fr: "Vingt-deux personnes travaillent ici, la plupart depuis plus de trois ans. Chacun est payé au-dessus du salaire minimum vital de la ville, et les pourboires sont partagés entre la cuisine et la salle.",
    ar: "يعمل هنا اثنان وعشرون شخصًا، معظمهم منذ أكثر من ثلاث سنوات. يتقاضى الجميع أجرًا أعلى من الحد الأدنى للمعيشة في المدينة، وتُقسَّم الإكراميات بين المطبخ والصالة.",
    da: "كيخدمو هنا تنين وعشرين واحد، أغلبهم من كثر من تلت سنين. كلشي كيتخلّص كثر من الحد الأدنى ديال المعيشة ف المدينة، والبوربوار كيتقسم بين الكوزينة والصالة.",
  } },
];

export default async function About() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Masthead
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/about`, label: t({ en: "Our story", fr: "Notre histoire", ar: "قصتنا", da: "الحكاية ديالنا" }) }]}
        hand={t({ en: "since 2019", fr: "depuis 2019", ar: "منذ 2019", da: "من 2019" })}
        title={t({ en: "A kitchen built around a fire", fr: "Une cuisine construite autour d’un feu", ar: "مطبخ بُني حول النار", da: "كوزينة مبنية على العافية" })}
        intro={t({
          en: <>Olive & Ember started with an oven, a Greek grandmother’s notebook and a Sicilian sous-chef who refused to cook on gas.</>,
          fr: <>Olive & Ember est né d’un four, du carnet d’une grand-mère grecque et d’un second de cuisine sicilien qui refusait de cuisiner au gaz.</>,
          ar: <>بدأ <bdi>Olive &amp; Ember</bdi> بفرن، ودفتر جدّة يونانية، ومساعد طاهٍ صقلي رفض الطهو على الغاز.</>,
          da: <><bdi>Olive &amp; Ember</bdi> بدا بفران، وكنّاش ديال جدّة يونانية، ومساعد شاف صقلي رفض يطيب على البوطة.</>,
        })}
        photo={{ src: "/img/olive-ember/hero.webp", alt: t({ en: "A flatbread going into the wood oven at full heat", fr: "Une galette qui entre dans le four à bois en pleine chauffe", ar: "رغيف يدخل فرن الحطب في ذروة حرارته", da: "خبزة داخلة لفران الحطب وهو ف القمة ديال السخانة" }), width: 1680, height: 944, position: "64% 40%", caption: t({ en: "Two tonnes of Neapolitan brick, built by hand", fr: "Deux tonnes de brique napolitaine, montées à la main", ar: "طنّان من طوب نابولي، بُنيا يدويًا", da: "جوج طونات ديال الياجور ديال نابولي، مبنيين باليد" }) }}
      />
      <section className="oe-section oe-about">
        <div className="oe-about-motto">
          <p className="oe-script">{t({ en: "the one rule on the wall", fr: "la seule règle au mur", ar: "القاعدة الوحيدة على الجدار", da: "القاعدة الوحيدة اللي ف الحيط" })}</p>
          <p className="oe-about-rule">{t({ en: "If it can’t go in the oven, it doesn’t go on the menu.", fr: "Si ça ne peut pas passer au four, ça ne va pas à la carte.", ar: "ما لا يدخل الفرن لا يدخل القائمة.", da: "اللي ما يدخلش للفران ما يدخلش للمنيو." })}</p>
          <dl className="oe-about-nums">
            <div><dt>{t({ en: "Opened", fr: "Ouverture", ar: "الافتتاح", da: "تحلّينا" })}</dt><dd>2019</dd></div>
            <div><dt>{t({ en: "At the back", fr: "Au fond", ar: "في العمق", da: "اللور" })}</dt><dd>480°C</dd></div>
            <div><dt>{t({ en: "On the team", fr: "Dans l’équipe", ar: "في الفريق", da: "ف الفريق" })}</dt><dd>22</dd></div>
            <div><dt>{t({ en: "Suppliers", fr: "Fournisseurs", ar: "الموردون", da: "الفورنيسورات" })}</dt><dd>6</dd></div>
          </dl>
        </div>
        <ol className="oe-about-rules">
          {RULES.map((r) => (
            <li key={r.n}>
              <span className="oe-about-n" aria-hidden="true">{r.n}</span>
              <h2>{t(r.title)}</h2>
              <p>{t(r.text)}</p>
            </li>
          ))}
        </ol>
      </section>
      <figure className="oe-about-pass">
        <img src="/img/olive-ember/chef.webp" alt={t({ en: "A cook plating grilled sea bream at the steel pass with tweezers, the oven burning behind", fr: "Un cuisinier dresse une dorade grillée à la pince sur le passe en inox, le four allumé derrière", ar: "طاهٍ يرتّب سمكة دنيس مشوية بالملقط عند منصة التقديم الفولاذية، والفرن مشتعل خلفه", da: "طبّاخ كيصاوب دوراد مشوية بالملقاط ف الكونتوار ديال الإينوكس، والفران شاعل موراه" })} width={1800} height={1200} loading="lazy" decoding="async" />
        <figcaption><span className="oe-script">{t({ en: "the pass, half past six", fr: "le passe, six heures et demie", ar: "منصة التقديم، السادسة والنصف", da: "الكونتوار، الستة ونص" })}</span>{t({ en: "Every plate crosses this counter, and the oven is never more than four steps away.", fr: "Chaque assiette passe par ce comptoir, et le four n’est jamais à plus de quatre pas.", ar: "كل طبق يعبر هذه المنصة، والفرن لا يبعد أكثر من أربع خطوات.", da: "كل طبسيل كيدوز من هاد الكونتوار، والفران عمرو ما كيبعد كثر من ربع خطوات." })}</figcaption>
      </figure>
      <section className="oe-about-end">
        <p className="oe-script">{t({ en: "come and see it lit", fr: "venez le voir allumé", ar: "تعال وشاهده مشتعلًا", da: "أجي شوفو شاعل" })}</p>
        <h2>{t({ en: "The fire is lit at noon. Doors at half past five.", fr: "Le feu est allumé à midi. Ouverture à dix-sept heures trente.", ar: "تُشعل النار عند الظهر، وتُفتح الأبواب في الخامسة والنصف.", da: "العافية كتشعل مع الطناش. والباب كيتحلّ مع الخمسة ونص." })}</h2>
        <div className="oe-cta">
          <Link className="oe-btn" href={`${BASE}/reservations`}>{t({ en: "Book a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طابلة" })}</Link>
          <Link className="oe-btn oe-btn-ghost" href={`${BASE}#oven`}>{t({ en: "A day of the oven", fr: "Une journée du four", ar: "يوم في حياة الفرن", da: "نهار ف الفران" })}</Link>
        </div>
      </section>
    </>
  );
}
