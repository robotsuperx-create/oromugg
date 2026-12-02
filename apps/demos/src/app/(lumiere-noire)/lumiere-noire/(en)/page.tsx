import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, BOOK, DIAG, NAME, PRODUCTS, QUESTIONS, SHADES, STILLS, type Code } from "../data";
import { Eclipse, HeroPlay } from "../Eclipse";
import { I18N } from "../i18n";
import { Lineup } from "../Elevation";
import { HeroVideo, Still } from "../media";
import { Plate } from "../Objects";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t } = await getI18n(I18N);
  const names = Object.fromEntries(PRODUCTS.map((p) => [p.code, p.name])) as Record<Code, string>;
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: NAME, url: BASE, description: "A Paris skincare and beauty house: four objects for skin and lips, in vessels drawn like architecture." };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="ln-hero" data-phase="night" aria-labelledby="hero-title">
        <HeroVideo alt={t(STILLS.s01.alt)} />
        <HeroPlay />
        <div className="ln-hero-in">
          <h1 id="hero-title" className="ln-h1">
            {t({
              en: <><span>Light is</span> <span>the first</span> <span>ingredient.</span></>,
              fr: <><span>La lumière</span> <span>est le premier</span> <span>ingrédient.</span></>,
              ar: <><span>الضوء</span> <span>هو المكوّن</span> <span>الأول.</span></>,
              da: <><span>الضو</span> <span>هو أول</span> <span>مكوّن.</span></>,
            })}
          </h1>
          <div className="ln-hero-foot">
            <p className="ln-lead">{t({
              en: "Four objects for skin and lips: a cleanser, a cream, a night serum and a red. Each vessel was drawn like a building before it was filled.",
              fr: "Quatre objets pour la peau et les lèvres : un nettoyant, une crème, un sérum de nuit et un rouge. Chaque flacon a été dessiné comme un bâtiment avant d’être rempli.",
              ar: "أربع قطع للبشرة والشفاه: منظّف، وكريم، وسيروم ليلي، وأحمر. رُسمت كل عبوة كما يُرسم مبنى قبل أن تُملأ.",
              da: "ربعة ديال القطع للبشرة والشفايف: منظّف، كريمة، سيروم ديال الليل وحمر. كل قرعة ترسمات بحال شي بني قبل ما تعمّر.",
            })}</p>
            <div className="ln-row">
              <Link className="ln-btn" href={`${BASE}/diagnostic`}>{t(DIAG)}</Link>
              <Link className="ln-btn ln-btn-line" href={`${BASE}#objects`}>{t({ en: "See the four objects", fr: "Voir les quatre objets", ar: "شاهد القطع الأربع", da: "شوف الربعة ديال القطع" })}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ln-drawn" data-phase="night" aria-labelledby="drawn-title">
        <div className="ln-wrap ln-drawn-in">
          <h2 id="drawn-title" className="ln-h2">{t({ en: "Drawn at one scale, before anything was filled.", fr: "Dessinés à la même échelle, avant d’être remplis.", ar: "رُسمت بمقياس واحد، قبل أن يُملأ أيّ شيء.", da: "مرسومين بنفس السلّم، قبل ما يتعمّر حتى شي حاجة." })}</h2>
          <p className="ln-drawn-text">{t({
            en: "The four vessels began as elevations on one sheet, so that they would stand together on a shelf like a small city. Glass, fluted ceramic and lacquer, each one made to be opened and refilled rather than thrown away.",
            fr: "Les quatre flacons sont nés en élévation sur une même feuille, pour se tenir ensemble sur une étagère comme une petite ville. Verre, céramique cannelée et laque, chacun fait pour être ouvert et rechargé plutôt que jeté.",
            ar: "بدأت العبوات الأربع كواجهات على ورقة واحدة، كي تقف معًا على الرفّ كمدينة صغيرة. زجاج وخزف مضلّع ولكّ، وكلّ منها مصنوع ليُفتح ويُعاد ملؤه لا ليُرمى.",
            da: "الربعة ديال القراعي بداو بحال واجهات ف ورقة وحدة، باش يوقفو مجموعين فوق الرفّ بحال شي مدينة صغيورة. زاج، فخار مضلّع ولاك، وكل وحدة مصاوبة باش تتحل وتتعاود تتعمّر ماشي باش تتلاح.",
          })}</p>
          <Lineup names={names} title={t({ en: "Front elevations of the four vessels on one ground line, at true relative size", fr: "Élévations des quatre flacons sur une même ligne de sol, à taille relative réelle", ar: "واجهات العبوات الأربع على خطّ أرضي واحد، بأحجامها النسبية الحقيقية", da: "الواجهات ديال الربعة ديال القراعي فوق خط واحد، بالقياس الحقيقي ديالهم" })} />
        </div>
      </section>

      <Eclipse />

      <section className="ln-objects" id="objects" data-phase="day" aria-labelledby="objects-title">
        <div className="ln-wrap">
          <h2 id="objects-title" className="ln-h2 ln-objects-title">{t({ en: "Four objects. No fifth.", fr: "Quatre objets. Pas de cinquième.", ar: "أربع قطع. ولا خامسة.", da: "ربعة ديال القطع. وحتى خامسة." })}</h2>
          <p className="ln-objects-lead">{t({
            en: "Switch any of them to its elevation to see it the way it was designed. Everything here ships from Paris in two working days.",
            fr: "Passez chacun en élévation pour le voir tel qu’il a été dessiné. Tout est expédié de Paris en deux jours ouvrés.",
            ar: "حوّل أيًّا منها إلى واجهته لتراه كما صُمّم. كل ما هنا يُشحن من باريس خلال يومَي عمل.",
            da: "بدّل أي وحدة للواجهة ديالها باش تشوفها كيف ترسمات. كلشي هنا كيتصيفط من باريس ف جوج أيام ديال الخدمة.",
          })}</p>
          <div className="ln-plates">
            {PRODUCTS.map((p, i) => <Plate key={p.code} code={p.code} flip={i % 2 === 1} />)}
          </div>
        </div>
      </section>

      <section className="ln-land" data-phase="day" aria-labelledby="land-title">
        <Still id="s02" alt={t(STILLS.s02.alt)} className="ln-land-img" />
        <div className="ln-land-head">
          <h2 id="land-title" className="ln-h2">{t({ en: "A cream with the patience of a landscape.", fr: "Une crème qui a la patience d’un paysage.", ar: "كريم بصبر المشهد الطبيعي.", da: "كريمة عندها الصبر ديال شي منظر طبيعي." })}</h2>
        </div>
        <div className="ln-wrap ln-land-copy">
          <p>{t({
            en: "Crème Architecte is whipped for an hour and set overnight. Lift it and it stands; press it and it gives way at thirty-two degrees, the temperature of a cheek.",
            fr: "La Crème Architecte est fouettée une heure et prend toute une nuit. Soulevez-la, elle tient ; pressez-la, elle cède à trente-deux degrés, la température d’une joue.",
            ar: "يُخفق كريم أركيتكت ساعة ويتماسك طوال الليل. ارفعه فيقف؛ اضغطه فيلين عند اثنتين وثلاثين درجة، حرارة الخدّ.",
            da: "كريم أركيتكت كتتخفق ساعة وكتجمد الليل كامل. هزّها كتوقف؛ ضغط عليها كتلين ف تنين وتلاتين درجة، السخانة ديال الخد.",
          })}</p>
        </div>
      </section>

      <section className="ln-tex" data-phase="night" aria-labelledby="tex-title">
        <div className="ln-wrap ln-tex-in">
          <figure className="ln-tex-big"><Still id="s08" alt={t(STILLS.s08.alt)} sizes="(min-width: 900px) 55vw, 100vw" /></figure>
          <div className="ln-tex-copy">
            <h2 id="tex-title" className="ln-h2">{t({ en: "Three textures, nothing else on the marble.", fr: "Trois textures, rien d’autre sur le marbre.", ar: "ثلاثة قوامات، ولا شيء آخر على الرخام.", da: "تلاتة ديال القوامات، وحتى حاجة أخرى فوق الرخام." })}</h2>
            <dl className="ln-tex-list">
              <div><dt dir="ltr">Crème Architecte</dt><dd>{t({ en: "Whipped balm. Holds a ridge, melts at skin heat, leaves a satin finish with no shine.", fr: "Baume fouetté. Garde une arête, fond à la chaleur de la peau, laisse un fini satiné sans brillance.", ar: "بلسم مخفوق. يحافظ على حافّته، ويذوب بحرارة البشرة، ويترك لمسة ساتان بلا لمعان.", da: "بلسم مخفوق. كيحافظ على الحرف ديالو، كيدوب بسخانة البشرة، وكيخلي لمسة ساتان بلا لمعان." })}</dd></div>
              <div><dt dir="ltr">Sérum Monolithe</dt><dd>{t({ en: "Amber oil-serum. Domes on the fingertip, sinks in within a minute, never sticky on the pillow.", fr: "Sérum-huile ambré. Bombe sur le bout du doigt, pénètre en une minute, jamais collant sur l’oreiller.", ar: "سيروم زيتي كهرماني. يتكوّر على طرف الإصبع، ويتغلغل خلال دقيقة، ولا يلتصق بالوسادة أبدًا.", da: "سيروم زيتي بلون العنبر. كيتكوّر فوق راس الصبع، كيدخل ف دقيقة، وعمرو ما كيلصق فالمخدة." })}</dd></div>
              <div><dt dir="ltr">Rouge Interdit</dt><dd>{t({ en: "Satin lacquer. A clean edge from the bevel, colour that fades evenly instead of breaking.", fr: "Laque satinée. Un bord net grâce au biseau, une couleur qui s’estompe uniformément au lieu de craqueler.", ar: "لكّ ساتاني. حافّة نظيفة بفضل الشطفة، ولون يبهت بالتساوي بدل أن يتشقّق.", da: "لاك ساتان. حافة نقية من الشطفة، ولون كيخفّ بالتساوي بلا ما يتشقق." })}</dd></div>
            </dl>
            <figure className="ln-tex-drop"><Still id="s05" alt={t(STILLS.s05.alt)} sizes="(min-width: 900px) 22vw, 50vw" /></figure>
          </div>
        </div>
      </section>

      <section className="ln-red" data-phase="night" aria-labelledby="red-title">
        <figure className="ln-red-face"><Still id="s06" alt={t(STILLS.s06.alt)} sizes="(min-width: 900px) 45vw, 100vw" /></figure>
        <div className="ln-red-copy">
          <h2 id="red-title" className="ln-h2">{t({ en: "Six reds. Carved, not poured.", fr: "Six rouges. Taillés, pas coulés.", ar: "ستّة ألوان حمراء. منحوتة، لا مصبوبة.", da: "ستة ديال الحمورية. منحوتين، ماشي مصبوبين." })}</h2>
          <p>{t({
            en: "Each bullet is cut by hand to a single bevel. Choose by name below, or come and try all six under the blade of light in the Salle Noire.",
            fr: "Chaque raisin est taillé à la main en un seul biseau. Choisissez par son nom ci-dessous, ou venez essayer les six sous la lame de lumière de la Salle Noire.",
            ar: "يُنحت كل إصبع يدويًا بحافّة مائلة واحدة. اختر بالاسم أدناه، أو تعال وجرّب الستّة تحت شعاع الضوء في سال نوار.",
            da: "كل راس كيتنحت باليد بحافة مايلة وحدة. ختار بالسمية لتحت، ولا أجي جرّب الستة تحت شعاع الضو ف سال نوار.",
          })}</p>
          <ul className="ln-pillars" aria-label={t({ en: "The six reds", fr: "Les six rouges", ar: "الألوان الحمراء الستّة", da: "الستة ديال الحمورية" })}>
            {SHADES.map((s) => (
              <li key={s.id} style={{ "--c": s.hex } as React.CSSProperties}>
                <Link href={`${BASE}/collection#interdit`}><i aria-hidden="true" /><span dir="ltr">{s.name}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ln-salle" data-phase="day" aria-labelledby="salle-title">
        <Still id="s09" alt={t(STILLS.s09.alt)} className="ln-salle-img" />
        <div className="ln-wrap ln-salle-in">
          <h2 id="salle-title" className="ln-h2">{t({ en: "The Salle Noire: a room in Paris with one blade of light.", fr: "La Salle Noire : une pièce à Paris et une seule lame de lumière.", ar: "سال نوار: غرفة في باريس وشعاع ضوء واحد.", da: "سال نوار: بيت ف باريس وشعاع ضو واحد." })}</h2>
          <div className="ln-salle-cols">
            <p>{t({
              en: "There are no windows, so nothing flatters. A single raking light shows your skin's texture the way a low sun shows a wall. Forty-five minutes, a routine written down for you, samples of everything in it. Free, and nothing to buy at the end.",
              fr: "Il n’y a pas de fenêtre, donc rien ne flatte. Une seule lumière rasante révèle le grain de la peau comme un soleil bas révèle un mur. Quarante-cinq minutes, une routine écrite pour vous, des échantillons de tout ce qu’elle contient. Gratuit, et rien à acheter à la fin.",
              ar: "لا نوافذ فيها، فلا شيء يُجمّل. ضوء مائل واحد يُظهر ملمس بشرتك كما تُظهر شمس منخفضة جدارًا. خمس وأربعون دقيقة، وروتين مكتوب لك، وعيّنات من كل ما فيه. مجانًا، ولا شيء عليك شراؤه في النهاية.",
              da: "ما فيهاش شراجم، داكشي علاش حتى حاجة ما كتزوّق. ضو مايل واحد كيبيّن الملمس ديال البشرة ديالك بحال الشمس الهابطة ملي كتبيّن الحيط. خمسة وربعين دقيقة، روتين مكتوب ليك، وعينات من كلشي فيه. فابور، وما خاصك تشري والو فاللخر.",
            })}</p>
            <div className="ln-row">
              <Link className="ln-btn" href={`${BASE}/contact#book`}>{t(BOOK)}</Link>
              <Link className="ln-link" href={`${BASE}/contact`}>{t({ en: "Address and hours", fr: "Adresse et horaires", ar: "العنوان والمواعيد", da: "العنوان والأوقات" })}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ln-ask" data-phase="night" aria-labelledby="ask-title">
        <div className="ln-wrap ln-ask-in">
          <h2 id="ask-title" className="ln-h2">{t({ en: "Five questions, one routine, about two minutes.", fr: "Cinq questions, une routine, environ deux minutes.", ar: "خمسة أسئلة، وروتين واحد، في دقيقتين تقريبًا.", da: "خمسة ديال الأسئلة، روتين واحد، تقريبا جوج دقايق." })}</h2>
          <p>{t({
            en: "Tell us how your skin behaves and where your days happen. You get a morning and a night, with the dose for each step, and you can put the whole routine in your bag at once.",
            fr: "Dites-nous comment se comporte votre peau et où se passent vos journées. Vous obtenez un matin et un soir, avec la dose de chaque geste, et vous pouvez mettre toute la routine dans votre panier d’un coup.",
            ar: "أخبرنا كيف تتصرّف بشرتك وأين تمضي أيامك. تحصل على روتين للصباح وآخر لليل، مع مقدار كل خطوة، ويمكنك وضع الروتين كلّه في سلّتك دفعة واحدة.",
            da: "قول لينا كيفاش كتصرّف البشرة ديالك وفين كدوّز النهار. غادي تاخد روتين للصباح وروتين لليل، مع القدر ديال كل خطوة، وتقدر تحط الروتين كامل فالسلة مرة وحدة.",
          })}</p>
          <Link className="ln-btn" href={`${BASE}/diagnostic`}>{t(DIAG)}</Link>
          <ol className="ln-ask-q" aria-label={t({ en: "The five questions", fr: "Les cinq questions", ar: "الأسئلة الخمسة", da: "الخمسة ديال الأسئلة" })}>
            {QUESTIONS.map((q) => <li key={q.id}>{t(q.ask)}</li>)}
          </ol>
        </div>
      </section>
    </>
  );
}
