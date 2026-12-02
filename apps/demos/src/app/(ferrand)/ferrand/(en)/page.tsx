import { Parallax, Shader, Words } from "@/kit/cine";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, COMMISSION, GLOSSARY, HISTORY, L, NAME, PHOTOS, PLACES, REGISTER, WATCHES, mm, photoSrc, watchLabel } from "../data";
import { I18N } from "../i18n";
import { LiveDial } from "../LiveDial";
import { CraftDetail, Plate } from "../Plates";
import { Story } from "../Story";
import { ViewingForm } from "../ViewingForm";
import { BEZEL } from "../scene";
import { WatchArt } from "../watch";

export const generateMetadata = () => pageMeta(I18N, "", {});

const ROMAN = ["i", "ii", "iii", "iv", "v"];
/** The backdrop each watch is shown against until its photograph exists. */
const BACKDROP = { time: "#1b2740", calendar: "#6a4a30", tourbillon: "#2c2c33", chrono: "#4a4334" };

export default async function Home() {
  const { t, money } = await getI18n(I18N);
  const months = (m: number) => t({ en: `${m} months`, fr: `${m} mois`, ar: `${m} أشهر`, da: `${m} شهور` });
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: NAME, url: BASE, foundingDate: "1884", description: t({ en: "Haute horlogerie from the Vallée de Joux: four hundred hand-finished watches a year.", fr: "Haute horlogerie de la Vallée de Joux : quatre cents montres finies à la main chaque année.", ar: "ساعات فاخرة من وادي جو: أربعمئة ساعة مشطّبة باليد كل عام.", da: "ساعات راقية من وادي جو: ربعمية ساعة مشطّبة باليد كل عام." }) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <Parallax as="section" className="cn-hero cn-grain fr-hero" aria-labelledby="hero-title" strength={14}>
        <Shader frag={BEZEL} dpr={1.5} scale={0.75} still={7} />
        <div className="fr-hero-in">
          <p className="fr-mono fr-eyebrow" data-enter style={{ ["--i" as string]: 0 }}>{t({ en: "Vallée de Joux · Since 1884", fr: "Vallée de Joux · Depuis 1884", ar: "وادي جو · منذ 1884", da: "وادي جو · من 1884" })}</p>
          <h1 id="hero-title" className="fr-h1">
            <Words text={t({ en: "Time, made", fr: "Le temps,", ar: "وقتٌ يُصنع", da: "الوقت مصنوع" })} />
            <br />
            <Words text={t({ en: "by hand.", fr: "fait main.", ar: "باليد.", da: "باليد." })} accent={t({ en: "hand", fr: "main", ar: "باليد", da: "باليد" })} delay={2} />
          </h1>
          <p className="fr-lead" data-enter style={{ ["--i" as string]: 2 }}>
            {t({
              en: "Four hundred watches a year. A 312-part movement designed, decorated and regulated under one roof, and one watchmaker who signs the piece before it leaves the valley.",
              fr: "Quatre cents montres par an. Un mouvement de 312 composants conçu, décoré et réglé sous un même toit, et un horloger qui signe la pièce avant qu’elle ne quitte la vallée.",
              ar: "أربعمئة ساعة في السنة. حركة من 312 قطعة تُصمَّم وتُزخرف وتُضبط تحت سقف واحد، وصانع ساعات واحد يوقّع القطعة قبل أن تغادر الوادي.",
              da: "ربعمية ساعة ف العام. حركة فيها 312 قطعة، كتترسم وكتتزوّق وكتتضبط تحت سقف واحد، وصانع واحد كيوقّع الساعة قبل ما تخرج من الوادي.",
            })}
          </p>
          <div className="fr-row" data-enter style={{ ["--i" as string]: 3 }}>
            <Link className="fr-btn fr-btn-solid" href={`${BASE}#collection`}>{t(L.theCollection)}</Link>
            <Link className="fr-btn" href={`${BASE}#visit`}>{t({ en: "Visit the atelier", fr: "Visiter l’atelier", ar: "زُر الورشة", da: "زور الأتلي" })}</Link>
          </div>
        </div>
        <div className="fr-hero-foot" data-enter="fade" style={{ ["--i" as string]: 5 }}>
          <p className="fr-mono">{t({ en: <>Calibre F-312 · 72 h · 4 Hz · Hand-finished</>, fr: <>Calibre F-312 · 72 h · 4 Hz · Fini main</>, ar: <>العيار <bdi>F-312</bdi> · 72 ساعة · 4 هرتز · تشطيب يدوي</>, da: <>العيار <bdi>F-312</bdi> · 72 ساعة · 4 هرتز · مشطّب باليد</> })}</p>
          <p className="fr-mono fr-scroll"><span aria-hidden="true">↓</span> {t({ en: "Scroll", fr: "Défiler", ar: "مرّر", da: "نزل" })}</p>
        </div>
      </Parallax>

      <section className="fr-bench" id="bench" aria-labelledby="bench-title">
        <div className="fr-wrap fr-bench-in">
          <div className="fr-bench-head">
            <p className="fr-mono fr-eyebrow">{t({ en: "The bench dial", fr: "Le cadran de l’établi", ar: "ساعة طاولة العمل", da: "الساعة ديال الطبلة" })}</p>
            <h2 id="bench-title">{t({
              en: <>Every Ferrand spends its last three weeks <em>under this dial.</em></>,
              fr: <>Chaque Ferrand passe ses trois dernières semaines <em>sous ce cadran.</em></>,
              ar: <>تقضي كل ساعة <bdi>Ferrand</bdi> أسابيعها الثلاثة الأخيرة <em>تحت هذا الميناء.</em></>,
              da: <>كل ساعة <bdi>Ferrand</bdi> كتدوز تلت سيمانات اللخرين ديالها <em>تحت هاد الكادران.</em></>,
            })}</h2>
            <p className="fr-intro">{t({
              en: "It hangs above the regulating bench in Le Sentier and it is the only clock in the room. This one is set to the time where you are. Watch the small seconds: it advances eight times a second, exactly as the balance does.",
              fr: "Il est accroché au-dessus de l’établi de réglage du Sentier, et c’est la seule horloge de la pièce. Celui-ci est réglé sur l’heure de l’endroit où vous êtes. Regardez la petite seconde : elle avance huit fois par seconde, exactement comme le balancier.",
              ar: "تتدلّى فوق طاولة الضبط في لو سانتييه، وهي الساعة الوحيدة في الغرفة. وهذه مضبوطة على الوقت حيث أنت. راقب عقرب الثواني الصغير: يتقدّم ثماني مرات في الثانية، تمامًا كما تفعل عجلة التوازن.",
              da: "معلّقة فوق الطبلة ديال الضبط ف لو سانتييه، وهي الساعة الوحيدة اللي ف البيت. وهادي مضبوطة على الوقت ديال البلاصة اللي نتا فيها. شوف الثواني الصغار: كيتحركو تمن مرات ف الثانية، بحال الرقّاص نيشان.",
            })}</p>
          </div>
          <LiveDial />
        </div>
      </section>

      <Story />

      <section className="fr-collection" id="collection" aria-labelledby="col-title">
        <div className="fr-wrap">
          <div className="fr-col-head">
            <div>
              <p className="fr-mono fr-eyebrow">{t(L.theCollection)}</p>
              <h2 id="col-title">{t({ en: <>Four watches, <em>one calibre.</em></>, fr: <>Quatre montres, <em>un seul calibre.</em></>, ar: <>أربع ساعات، <em>وعيار واحد.</em></>, da: <>ربعة د الساعات، <em>وعيار واحد.</em></> })}</h2>
            </div>
            <p className="fr-intro">{t({
              en: "No variations and no limited editions. Each watch is made to order by a single watchmaker and signed on the movement. Prices are in Swiss francs and include the service at year four.",
              fr: "Ni variantes ni éditions limitées. Chaque montre est fabriquée sur commande par un seul horloger et signée sur le mouvement. Les prix sont en francs suisses et comprennent la révision de la quatrième année.",
              ar: "لا تنويعات ولا إصدارات محدودة. تُصنع كل ساعة حسب الطلب على يد صانع واحد وتُوقَّع على الحركة. الأسعار بالفرنك السويسري وتشمل الصيانة في السنة الرابعة.",
              da: "لا نسخ مختالفة لا إصدارات محدودة. كل ساعة كتتصنع على حساب الطلب عند صانع واحد وكيتوقّع على الحركة. الأثمنة بالفرنك السويسري وداخل فيها الريفيزيون ديال العام الرابع.",
            })}</p>
          </div>
          <ol className="fr-spreads">
            {WATCHES.map((w, i) => (
              <li key={w.slug} id={w.slug} className="fr-spread" style={{ ["--tone" as string]: BACKDROP[w.kind] }}>
                <div className="fr-spread-art" data-photo={PHOTOS[w.photo] || undefined}>
                  <span className="fr-mono fr-spread-n">{t({ en: "N°", fr: "N°", ar: "رقم", da: "نمرة" })} {String(i + 1).padStart(2, "0")}</span>
                  {PHOTOS[w.photo]
                    ? <img src={photoSrc(w.photo)} alt={t(watchLabel(w))} width={1200} height={1500} loading="lazy" decoding="async" />
                    : <WatchArt w={w} label={t(watchLabel(w))} />}
                  <span className="fr-mono fr-spread-cap">{t(w.metal)} · {t(mm(w.size))}</span>
                </div>
                <div className="fr-spread-body">
                  <p className="fr-mono fr-spread-line">{t(w.line)}</p>
                  <h3><bdi>{w.name}</bdi></h3>
                  <p className="fr-spread-text">{t(w.text)}</p>
                  <p className="fr-spread-note">{t(w.note)}</p>
                  <dl className="fr-sheet" data-no-motion>
                    {w.specs.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
                    <div className="fr-sheet-price"><dt>{t({ en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" })}</dt><dd>{money(w.price, "CHF", { maximumFractionDigits: 0 })}</dd></div>
                  </dl>
                  <div className="fr-spread-foot">
                    <a className="fr-btn" href="#visit" data-model={w.slug}>{t({ en: "Request a viewing", fr: "Demander à la voir", ar: "اطلب معاينتها", da: "طلب تشوفها" })}<span className="fr-sr"> {t({ en: `of the ${w.name}`, fr: `de la ${w.name}`, ar: `: ${w.name}`, da: `: ${w.name}` })}</span></a>
                    <p className="fr-mono">{t({ en: "Made to order", fr: "Sur commande", ar: "حسب الطلب", da: "على حساب الطلب" })} · {months(w.months)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fr-craft" id="craft" aria-labelledby="craft-title">
        <div className="fr-wrap">
          <div className="fr-craft-head">
            <div>
              <p className="fr-mono fr-eyebrow">{t(L.finishing)}</p>
              <h2 id="craft-title">{t({ en: <>Five words you will hear <em>at the bench.</em></>, fr: <>Cinq mots que vous entendrez <em>à l’établi.</em></>, ar: <>خمس كلمات ستسمعها <em>عند طاولة العمل.</em></>, da: <>خمسة د الكلمات غادي تسمعهم <em>ف الطبلة.</em></> })}</h2>
            </div>
            <p className="fr-intro">{t({
              en: "Forty hours of every movement go into surfaces most owners will never see. This is what the watchmakers are talking about when they hold a bridge up to the window.",
              fr: "Quarante heures de chaque mouvement sont consacrées à des surfaces que la plupart des propriétaires ne verront jamais. Voici de quoi parlent les horlogers quand ils lèvent un pont vers la fenêtre.",
              ar: "أربعون ساعة من عمر كل حركة تذهب إلى أسطح لن يراها معظم المالكين أبدًا. هذا ما يتحدث عنه صانعو الساعات حين يرفعون جسرًا نحو النافذة.",
              da: "ربعين ساعة من كل حركة كتمشي ف وجوه أغلب اللي شراوها عمرهم ما غادي يشوفوها. هادشي اللي كيهضرو عليه الصنايعية ملي كيهزّو قنطرة قدام الشرجم.",
            })}</p>
          </div>
          <div className="fr-craft-grid">
            <Plate
              k="movement"
              className="fr-craft-plate"
              tag={t({ en: "Calibre F-312, bridge side", fr: "Calibre F-312, côté ponts", ar: "العيار F-312، من جهة الجسور", da: "العيار F-312، من جيهة القناطر" })}
              caption={t({ en: "German silver bridges, 27 jewels in gold chatons, every screw blued by hand.", fr: "Ponts en maillechort, 27 rubis sertis dans des chatons en or, chaque vis bleuie à la main.", ar: "جسور من الفضة الألمانية، و27 حجرًا في أطواق من الذهب، وكل برغي مزرّق باليد.", da: "قناطر ديال الفضة الألمانية، 27 ياقوتة ف حلقات ديال الذهب، وكل فيسة مزرّقة باليد." })}
              alt={t({ en: "The calibre F-312 seen from the bridge side: striped bridges with polished bevels, jewels set in gold, blued screws and the balance wheel", fr: "Le calibre F-312 vu côté ponts : ponts à côtes aux anglages polis, rubis sertis d’or, vis bleuies et balancier", ar: "العيار F-312 من جهة الجسور: جسور مخطّطة بحواف مصقولة، وأحجار مرصّعة بالذهب، وبراغٍ مزرّقة، وعجلة التوازن", da: "العيار F-312 من جيهة القناطر: قناطر مخططين بحواشي مصقولين، ياقوت مركّب ف الذهب، لفيس مزرّقين، والرقّاص" })}
            />
            <ol className="fr-gloss">
              {GLOSSARY.map((g, i) => (
                <li key={g.key}>
                  <CraftDetail k={g.key} />
                  <div className="fr-gloss-term">
                    <span className="fr-mono">{ROMAN[i]}.</span>
                    <h3 lang="fr"><bdi>{g.term}</bdi></h3>
                    <p className="fr-gloss-say">{t(g.say)}</p>
                  </div>
                  <div className="fr-gloss-def">
                    <p>{t(g.text)}</p>
                    <p className="fr-mono">{t(g.fact)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="fr-quote-band" aria-label={t({ en: "A visit to Le Sentier", fr: "Une visite au Sentier", ar: "زيارة إلى لو سانتييه", da: "زيارة للو سانتييه" })}>
        <figure className="fr-quote">
          <blockquote>
            <p>{t({
              en: <>Every bridge is polished on its underside too, the side nobody sees once the movement is cased. Ask why, and the watchmaker turns the movement to the window: <em>I will see it.</em></>,
              fr: <>Chaque pont est aussi poli sur sa face cachée, celle que personne ne voit une fois le mouvement emboîté. Demandez pourquoi, et l’horloger tourne le mouvement vers la fenêtre : <em>moi, je la verrai.</em></>,
              ar: <>يُصقل كل جسر من جهته السفلى أيضًا، الجهة التي لا يراها أحد بعد تعليب الحركة. اسأل عن السبب، فيدير صانع الساعات الحركة نحو النافذة: <em>أنا سأراها.</em></>,
              da: <>كل قنطرة كتتصقل حتى من التحت، الجيهة اللي حتى واحد ما كيشوفها ملي كتدخل الحركة للبواطة. سولو علاش، والصانع كيدوّر الحركة للشرجم: <em>أنا غادي نشوفها.</em></>,
            })}</p>
          </blockquote>
          <figcaption className="fr-mono">{t({ en: "Shown on every visit to Le Sentier", fr: "Montré à chaque visite au Sentier", ar: "نعرضه في كل زيارة إلى لو سانتييه", da: "كنوريوه ف كل زيارة للو سانتييه" })}</figcaption>
        </figure>
      </section>

      <section className="fr-house" id="house" aria-labelledby="house-title">
        <div className="fr-wrap">
          <div className="fr-house-head">
            <div>
              <p className="fr-mono fr-eyebrow">{t(L.house)}</p>
              <h2 id="house-title">{t({ en: <>One room above the farm, <em>five generations on.</em></>, fr: <>Une pièce au-dessus de la ferme, <em>cinq générations plus tard.</em></>, ar: <>غرفة واحدة فوق المزرعة، <em>بعد خمسة أجيال.</em></>, da: <>بيت وحدة فوق الفيرمة، <em>من بعد خمسة د الأجيال.</em></> })}</h2>
            </div>
            <p className="fr-intro">{t({
              en: "The atelier has moved twice since 1884, both times within the same street. The benches still face north and the order book is still kept by hand.",
              fr: "L’atelier a déménagé deux fois depuis 1884, à chaque fois dans la même rue. Les établis font toujours face au nord et le registre des commandes est toujours tenu à la main.",
              ar: "انتقلت الورشة مرتين منذ 1884، وفي المرتين داخل الشارع نفسه. ولا تزال طاولات العمل تواجه الشمال، ولا يزال سجل الطلبات يُكتب باليد.",
              da: "الأتلي تبدّل جوج مرات من 1884، وف الجوج بقا ف نفس الزنقة. الطبلات مازال قابلين الشمال، وكناش الطلبيات مازال كيتكتب باليد.",
            })}</p>
          </div>
          <Plate
            k="atelier"
            className="fr-house-wide"
            tag={t({ en: "Le Sentier, February", fr: "Le Sentier, février", ar: "لو سانتييه، فبراير", da: "لو سانتييه، فبراير" })}
            caption={t({ en: "Three bench windows, all facing north. Watchmakers want daylight without sun.", fr: "Trois fenêtres d’établi, toutes orientées au nord. Les horlogers veulent la lumière du jour sans le soleil.", ar: "ثلاث نوافذ لطاولات العمل، كلها نحو الشمال. يريد صانعو الساعات ضوء النهار دون الشمس.", da: "تلاتة د الشراجم ديال الطبلات، كاملين قابلين الشمال. الصنايعية بغاو ضو النهار بلا شمس." })}
            alt={t({ en: "The Ferrand atelier at dusk in winter: a stone and timber house under deep snow, its three bench windows lit, a path dug to the door and firs on the slope behind", fr: "L’atelier Ferrand au crépuscule, en hiver : une maison de pierre et de bois sous une neige épaisse, ses trois fenêtres d’établi éclairées, un chemin creusé jusqu’à la porte et des sapins sur la pente derrière", ar: "ورشة Ferrand عند الغسق في الشتاء: بيت من الحجر والخشب تحت ثلج كثيف، نوافذ طاولات العمل الثلاث مضاءة، وممرّ محفور حتى الباب، وأشجار التنوب على المنحدر خلفه", da: "الأتلي ديال Ferrand مع المغرب ف الشتا: دار ديال الحجر والخشب تحت تلج كثير، التلاتة د الشراجم ديال الطبلات شاعلين، طريق محفورة حتى للباب، والصنوبر ف الطلعة اللي موراها" })}
          />
          <ol className="fr-years">
            {HISTORY.map((h) => (
              <li key={h.title.en}>
                <p className="fr-year">{t(h.year)}</p>
                <h3>{t(h.title)}</h3>
                <p>{t(h.text)}</p>
              </li>
            ))}
          </ol>
          <div className="fr-house-end">
            <Plate
              k="bench"
              tag={t({ en: "Bench four", fr: "Établi numéro quatre", ar: "طاولة العمل الرابعة", da: "الطبلة الرابعة" })}
              caption={t({ en: "Five screwdrivers, a loupe older than its owner, and one movement at a time.", fr: "Cinq tournevis, une loupe plus vieille que son propriétaire, et un seul mouvement à la fois.", ar: "خمسة مفكات، وعدسة مكبّرة أقدم من صاحبها، وحركة واحدة في كل مرة.", da: "خمسة د التورنوفيسات، لوبة قدم من مولاها، وحركة وحدة ف كل مرة." })}
              alt={t({ en: "A watchmaker at his bench with a loupe in his eye, holding a small wheel in tweezers over a movement in its holder, screwdrivers in a pot and snow outside the window", fr: "Un horloger à son établi, la loupe à l’œil, tient une petite roue à la brucelle au-dessus d’un mouvement sur son support ; des tournevis dans un pot et de la neige derrière la fenêtre", ar: "صانع ساعات عند طاولته وعدسة مكبّرة على عينه، يمسك عجلة صغيرة بملقط فوق حركة مثبتة في حاملها، والمفكات في وعاء، والثلج خارج النافذة", da: "صانع ف الطبلة ديالو واللوبة ف عينو، شادّ رويدة صغيرة بالملقاط فوق حركة ف الحامل ديالها، التورنوفيسات ف قلوشة، والتلج برا الشرجم" })}
            />
            <div className="fr-ledger">
              <p className="fr-mono fr-eyebrow">{t({ en: "The order book, in short", fr: "Le registre, en bref", ar: "سجل الطلبات باختصار", da: "كناش الطلبيات باختصار" })}</p>
              <table data-no-motion>
                <tbody>
                  {REGISTER.map(([label, value, note]) => (
                    <tr key={label.en}><th scope="row">{t(label)}</th><td>{t(value)}</td><td>{t(note)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="fr-commission" id="commission" aria-labelledby="com-title">
        <div className="fr-wrap fr-com-grid">
          <div className="fr-com-head">
            <p className="fr-mono fr-eyebrow">{t({ en: "The commission", fr: "La commande", ar: "مراحل الطلب", da: "مراحل الطلبية" })}</p>
            <h2 id="com-title">{t({ en: <>From the first screw to your wrist, <em>nine months.</em></>, fr: <>De la première vis à votre poignet, <em>neuf mois.</em></>, ar: <>من أول برغي إلى معصمك، <em>تسعة أشهر.</em></>, da: <>من أول فيسة حتى ليدك، <em>تسعة د الشهور.</em></> })}</h2>
            <p className="fr-intro">{t({
              en: "Nothing is built for stock. From the day you order, the watch has a number, a bench and a watchmaker, and you hear from that bench at every stage.",
              fr: "Rien n’est fabriqué pour le stock. Dès le jour de votre commande, la montre a un numéro, un établi et un horloger, et cet établi vous donne des nouvelles à chaque étape.",
              ar: "لا شيء يُصنع للمخزون. منذ يوم طلبك، يصبح للساعة رقم وطاولة عمل وصانع، وتصلك أخبار تلك الطاولة في كل مرحلة.",
              da: "والو ما كيتصنع للستوك. من النهار اللي طلبتي فيه، الساعة كتولي عندها نمرة وطبلة وصانع، وكتوصلك الأخبار من ديك الطبلة ف كل مرحلة.",
            })}</p>
            <dl className="fr-waits" data-no-motion>
              {WATCHES.map((w) => (
                <div key={w.slug} style={{ ["--m" as string]: w.months }}>
                  <dt><bdi>{w.name}</bdi></dt>
                  <dd><i aria-hidden="true" />{months(w.months)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="fr-com-steps">
            {COMMISSION.map((c) => (
              <li key={c.title.en}>
                <p className="fr-mono fr-com-when">{t(c.when)}</p>
                <h3>{t(c.title)}</h3>
                <p>{t(c.text)}</p>
                <p className="fr-com-get"><span className="fr-mono">{t({ en: "You receive", fr: "Vous recevez", ar: "تتسلّم", da: "كيوصلك" })}</span>{t(c.receive)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fr-visit" id="visit" aria-labelledby="visit-title">
        <div className="fr-wrap fr-split">
          <div className="fr-visit-copy">
            <p className="fr-mono fr-eyebrow">{t(L.viewing)}</p>
            <h2 id="visit-title">{t({ en: <>Two hours, one bench, <em>no glass between you and the watch.</em></>, fr: <>Deux heures, un établi, <em>pas de vitre entre vous et la montre.</em></>, ar: <>ساعتان، وطاولة عمل واحدة، <em>ولا زجاج بينك وبين الساعة.</em></>, da: <>جوج سوايع، طبلة وحدة، <em>وحتى جاج ما بينك وبين الساعة.</em></> })}</h2>
            <p className="fr-intro">{t({
              en: "Viewings take place at the atelier in Le Sentier or the boutique in Geneva, by appointment only. Bring a watch you love; we will tell you what it has in common with ours.",
              fr: "Les présentations ont lieu à l’atelier du Sentier ou à la boutique de Genève, uniquement sur rendez-vous. Apportez une montre que vous aimez ; nous vous dirons ce qu’elle a en commun avec les nôtres.",
              ar: "تُقام العروض في الورشة في لو سانتييه أو في المتجر في جنيف، بموعد مسبق فقط. أحضر ساعة تحبها، وسنخبرك بما تشترك فيه مع ساعاتنا.",
              da: "العروض كيكونو ف الأتلي ف لو سانتييه ولا ف البوتيك ف جنيف، غير بالموعد. جيب معاك شي ساعة كتبغيها، وغادي نقولو ليك شنو كيجمعها مع الساعات ديالنا.",
            })}</p>
            <div className="fr-places">
              {PLACES.map((p) => (
                <div key={p.key}>
                  <h3>{t(p.name)}</h3>
                  <p className="fr-place-addr">{p.lines.map((line, i) => <span key={i}><bdi>{t(line)}</bdi></span>)}</p>
                  <dl data-no-motion>{p.hours.map(([d, h]) => <div key={d.en}><dt>{t(d)}</dt><dd>{t(h)}</dd></div>)}</dl>
                </div>
              ))}
            </div>
          </div>
          <ViewingForm />
        </div>
      </section>
    </>
  );
}
