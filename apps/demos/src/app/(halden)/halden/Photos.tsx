import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { BASE, type Cabin } from "./data";
import { I18N } from "./i18n";

const IMG = "/img/halden";

/**
 * The first real photographs on the page, straight after the rendered day: the lake sauna edge to edge,
 * then the inside of a cabin laid over its lower corner.
 */
export async function Seen() {
  const { t } = await getI18n(I18N);
  return (
    <section className="hd-seen" aria-labelledby="seen-title">
      <div className="hd-seen-band">
        <img src={`${IMG}/sauna.webp`} alt={t({
          en: "A small timber sauna on a jetty over a still mountain lake, steam rising from its open door, a ladder into the water and mist under the peaks",
          fr: "Un petit sauna en bois sur un ponton au-dessus d’un lac de montagne immobile, de la vapeur s’échappant de sa porte ouverte, une échelle vers l’eau et de la brume sous les sommets",
          ar: "ساونا خشبية صغيرة على رصيف فوق بحيرة جبلية ساكنة، يتصاعد البخار من بابها المفتوح، وسُلّم ينزل إلى الماء، وضباب تحت القمم",
          da: "صونا صغيرة ديال الخشب فوق بونطون على بحيرة ديال الجبل هادية، البخار طالع من الباب المحلول، سلّوم نازل للما، والضباب تحت القمم",
        })} width={1800} height={1200} loading="lazy" />
        <div className="hd-wrap hd-seen-over">
          <p className="hd-mono">{t({ en: "06:40 · The lake sauna", fr: "06:40 · Le sauna du lac", ar: "06:40 · ساونا البحيرة", da: "06:40 · صونا البحيرة" })}</p>
          <h2 id="seen-title">{t({
            en: <>The sauna is ninety. <em>The lake is two.</em></>,
            fr: <>Le sauna est à quatre-vingt-dix. <em>Le lac, à deux.</em></>,
            ar: <>الساونا تسعون درجة. <em>والبحيرة درجتان.</em></>,
            da: <>الصونا فيها تسعين. <em>والبحيرة فيها جوج.</em></>,
          })}</h2>
          <ul className="hd-seen-facts">
            <li>{t({ en: "Wood-fired, eight on the benches", fr: "Chauffé au bois, huit places sur les bancs", ar: "تُسخَّن بالحطب، وتتّسع لثمانية على المقاعد", da: "كتسخن بالحطب، وكتدّي تمنية فوق البنكات" })}</li>
            <li>{t({ en: "Lit from 06:00 to 23:00", fr: "Allumé de 06:00 à 23:00", ar: "مشتعلة من 06:00 إلى 23:00", da: "شاعلة من 06:00 حتى ل 23:00" })}</li>
            <li>{t({ en: "Adults only after 20:00", fr: "Réservé aux adultes après 20:00", ar: "للبالغين فقط بعد 20:00", da: "غير للكبار من بعد 20:00" })}</li>
          </ul>
        </div>
      </div>
      <div className="hd-wrap hd-seen-in">
        <div className="hd-seen-say">
          <p className="hd-mono hd-eyebrow">{t({ en: "Inside every cabin", fr: "Dans chaque cabane", ar: "داخل كل كوخ", da: "داخل كل كوخ" })}</p>
          <p className="hd-seen-line">{t({
            en: "A stove, a bed made with valley wool, and one window sized to the view.",
            fr: "Un poêle, un lit fait de laine de la vallée, et une fenêtre taillée à la mesure de la vue.",
            ar: "موقد، وسرير مفروش بصوف الوادي، ونافذة واحدة على قدر المنظر.",
            da: "فرناتشي، ناموسية مفروشة بصوف الوادي، وشرجم واحد على قد المنظر.",
          })}</p>
          <Link className="hd-link" href={`${BASE}#cabins`}>{t({ en: "See the three cabins", fr: "Voir les trois cabanes", ar: "شاهد الأكواخ الثلاثة", da: "شوف التلاتة ديال الكوخات" })}</Link>
        </div>
        <figure className="hd-photo">
          <div><img src={`${IMG}/interior.webp`} alt={t({
            en: "Inside a pale timber cabin: a lit wood stove, a low bed under wool blankets and a wall-wide window onto a misty lake",
            fr: "L’intérieur d’une cabane en bois clair : un poêle allumé, un lit bas sous des couvertures de laine et une fenêtre sur tout le mur, ouverte sur un lac dans la brume",
            ar: "داخل كوخ من خشب فاتح: موقد حطب مشتعل، وسرير منخفض تحت أغطية من الصوف، ونافذة بعرض الجدار تطلّ على بحيرة يلفّها الضباب",
            da: "من داخل كوخ ديال الخشب الفاتح: فرناتشي شاعلة، ناموسية قصيرة تحت بطانيات ديال الصوف، وشرجم قد الحيط كيشوف على بحيرة فيها الضباب",
          })} width={1800} height={1200} loading="lazy" /></div>
          <figcaption className="hd-mono"><span>Bjørk</span> {t({ en: "The stove, lit before you arrive", fr: "Le poêle, allumé avant votre arrivée", ar: "الموقد، مشتعل قبل وصولك", da: "الفرناتشي، شاعلة قبل ما توصل" })}</figcaption>
        </figure>
      </div>
    </section>
  );
}

/** 21:00, the long table: the one evening photograph, with the facts of supper set beside it. */
export async function Supper() {
  const { t } = await getI18n(I18N);
  return (
    <section className="hd-supper" aria-labelledby="supper-title">
      <div className="hd-wrap hd-supper-in">
        <figure className="hd-supper-pic">
          <img src={`${IMG}/supper.webp`} alt={t({
            en: "A long wooden table in a timber hall lit by candles, simple ceramic plates and bread, blue dusk in the window behind",
            fr: "Une longue table en bois dans une salle en bois éclairée à la bougie, des assiettes en céramique simples et du pain, le crépuscule bleu à la fenêtre",
            ar: "مائدة خشبية طويلة في قاعة من الخشب مضاءة بالشموع، أطباق خزفية بسيطة وخبز، وغسق أزرق في النافذة خلفها",
            da: "طبلة طويلة ديال الخشب ف صالة ديال الخشب مضوية بالشمع، طباسل ديال الفخار بسيطين وخبز، والمغرب زرق ف الشرجم اللي مورها",
          })} width={1800} height={1200} loading="lazy" />
          <figcaption className="hd-mono"><span>21:00</span> {t({ en: "The long table, every night", fr: "La grande table, chaque soir", ar: "المائدة الطويلة، كل ليلة", da: "الطبلة الطويلة، كل ليلة" })}</figcaption>
        </figure>
        <div className="hd-supper-say">
          <p className="hd-mono hd-eyebrow">{t({ en: "Fire and supper", fr: "Le feu et le dîner", ar: "النار والعشاء", da: "العافية والعشا" })}</p>
          <h2 id="supper-title">{t({
            en: <>One table, one fire, <em>one menu written that morning.</em></>,
            fr: <>Une table, un feu, <em>un menu écrit le matin même.</em></>,
            ar: <>مائدة واحدة، ونار واحدة، <em>وقائمة كُتبت ذلك الصباح.</em></>,
            da: <>طبلة وحدة، عافية وحدة، <em>ومنيو تكتب ديك الصباح.</em></>,
          })}</h2>
          <p className="hd-muted">{t({
            en: "Whatever the valley farms sent up on the lift: trout from the lake below, lamb from Bøverdalen, lingonberries in autumn. Supper ends when the last candle does.",
            fr: "Ce que les fermes de la vallée ont fait monter par le téléphérique : la truite du lac d’en bas, l’agneau de Bøverdalen, les airelles à l’automne. Le dîner s’achève avec la dernière bougie.",
            ar: "كل ما أرسلته مزارع الوادي في المصعد: سلمون مرقّط من البحيرة في الأسفل، ولحم خروف من Bøverdalen، وعنب الثور في الخريف. ينتهي العشاء حين تنطفئ آخر شمعة.",
            da: "داكشي اللي صيفطو الفيرمات ديال الوادي ف التيليفيريك: التروتة من البحيرة اللي لتحت، لحم الخروف من Bøverdalen، وعنب الثور ف الخريف. العشا كيسالي ملي كتطفى آخر شمعة.",
          })}</p>
          <dl className="hd-supper-facts">
            <div><dt className="hd-mono">{t({ en: "Seated", fr: "À table", ar: "الجلوس", da: "الجلسة" })}</dt><dd>21:00</dd></div>
            <div><dt className="hd-mono">{t({ en: "Courses", fr: "Plats", ar: "الأطباق", da: "الطباسل" })}</dt><dd>{t({ en: "Four, shared", fr: "Quatre, à partager", ar: "أربعة، للمشاركة", da: "ربعة، مشتركين" })}</dd></div>
            <div><dt className="hd-mono">{t({ en: "In the rate", fr: "Dans le tarif", ar: "ضمن السعر", da: "داخل ف الثمن" })}</dt><dd>{t({ en: "Yes, wine aside", fr: "Oui, hors vin", ar: "نعم، ما عدا النبيذ", da: "إيه، من غير الشراب" })}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

const SHOT: Record<Cabin["slug"], { alt: Tx; when: Tx }> = {
  bjork: {
    alt: {
      en: "Bjørk: a black timber cabin with a turf roof on the rocky shore of a still mountain lake at dawn, a rowing boat at its jetty, birches and mist",
      fr: "Bjørk : une cabane en bois noir au toit d’herbe sur la rive rocheuse d’un lac de montagne immobile à l’aube, une barque à son ponton, des bouleaux et de la brume",
      ar: "Bjørk: كوخ من الخشب الأسود بسقف من العشب على الشاطئ الصخري لبحيرة جبلية ساكنة عند الفجر، وقارب تجديف عند رصيفه، وأشجار بتولا وضباب",
      da: "Bjørk: كوخ ديال الخشب الكحل بسقف ديال الربيع على الشط ديال الحجر ف بحيرة ديال الجبل هادية مع الفجر، فلوكة ديال المجاديف حدا البونطون، شجر البتولا والضباب",
    },
    when: { en: "May, 05:40", fr: "Mai, 05:40", ar: "مايو، 05:40", da: "ماي، 05:40" },
  },
  furu: {
    alt: {
      en: "Furu: a timber cabin with a glass-fronted living room and a lit stove, on a ridge among pines at dusk, the valley in haze far below",
      fr: "Furu : une cabane en bois au séjour vitré et au poêle allumé, sur une crête parmi les pins au crépuscule, la vallée dans la brume tout en bas",
      ar: "Furu: كوخ خشبي بغرفة جلوس واجهتها زجاجية وموقد مشتعل، على قمّة بين أشجار الصنوبر عند الغسق، والوادي في الضباب بعيدًا في الأسفل",
      da: "Furu: كوخ ديال الخشب بصالون الواجهة ديالو زاج وفرناتشي شاعلة، فوق القمة بين الصنوبر مع المغرب، والوادي ف الضباب بعيد لتحت",
    },
    when: { en: "October, 21:10", fr: "Octobre, 21:10", ar: "أكتوبر، 21:10", da: "أكتوبر، 21:10" },
  },
  einer: {
    alt: {
      en: "Einer: the old herder's house in dark timber and stone under deep snow at blue hour, windows lit, its small sauna hut beside it and juniper in the foreground",
      fr: "Einer : la maison du vieux berger, en bois sombre et en pierre, sous une neige épaisse à l’heure bleue, fenêtres éclairées, sa petite cabane de sauna à côté et des genévriers au premier plan",
      ar: "Einer: بيت الراعي القديم من الخشب الداكن والحجر تحت ثلج كثيف في الساعة الزرقاء، نوافذه مضاءة، وبجانبه كوخ الساونا الصغير، وشجيرات العرعر في المقدّمة",
      da: "Einer: الدار القديمة ديال السارح ديال الخشب الغامق والحجر تحت تلج كثير ف الساعة الزرقة، الشراجم مضويين، حداها البيت الصغير ديال الصونا، والعرعار قدام",
    },
    when: { en: "January, 16:20", fr: "Janvier, 16:20", ar: "يناير، 16:20", da: "يناير، 16:20" },
  },
};

/** The cabin as it stands. Its drawing sits over one corner as a small plate (see page.tsx). */
export async function CabinShot({ slug, name }: { slug: Cabin["slug"]; name: string }) {
  const { t } = await getI18n(I18N);
  return (
    <figure className="hd-shot" data-slug={slug}>
      <img src={`${IMG}/${slug}.webp`} alt={t(SHOT[slug].alt)} width={1800} height={1200} loading="lazy" />
      <figcaption className="hd-mono"><span>{name}</span> {t(SHOT[slug].when)}</figcaption>
    </figure>
  );
}
