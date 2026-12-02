import Link from "@/kit/i18n/client";
import { Parallax, Shader, Words } from "@/kit/cine";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, ESSAY, HOUSE, MATERIALS, NAME, PERFUMES, REFILL, photo } from "../data";
import { Consult, Doors } from "../Blocks";
import { Bottle } from "../Bottle";
import { Finder } from "../Finder";
import { I18N } from "../i18n";
import { Plate } from "../Plates";
import { Story } from "../Story";
import { SmellFirst } from "../ui";
import { VisitForm } from "../VisitForm";
import { SILK } from "../scene";

const v = (o: Record<string, string | number>) => o as React.CSSProperties;

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t, money } = await getI18n(I18N);
  const euro = (n: number) => money(n, "EUR", { maximumFractionDigits: 0 });
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: NAME, url: BASE, description: "A perfume house in Grasse and Paris since 1931: four perfumers, refillable bottles, scent consultations by appointment." };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <Parallax as="section" className="cn-hero cn-grain nr-hero" aria-labelledby="hero-title" strength={14}>
        <Shader frag={SILK} params={[0, 1, 0, 0]} dpr={1.5} still={30} />
        <div className="nr-hero-in">
          <p className="nr-mono nr-eyebrow" data-enter style={v({ "--i": 0 })}>{t({ en: "Grasse · Paris · Since 1931", fr: "Grasse · Paris · Depuis 1931", ar: "غراس · باريس · منذ 1931", da: "غراس · باريس · من 1931" })}</p>
          <h1 id="hero-title" className="nr-h1">
            {t({
              en: <><Words text="A scent is a place" /><br /><Words text="you can return to." accent="return" delay={4} /></>,
              fr: <><Words text="Un parfum est un lieu" /><br /><Words text="où l’on peut revenir." accent="revenir" delay={4} /></>,
              ar: <><Words text="العطر مكان" /><br /><Words text="يمكنك أن تعود إليه." accent="تعود" delay={2} /></>,
              da: <><Words text="العطر بلاصة" /><br /><Words text="تقدر ترجع ليها." accent="ترجع" delay={2} /></>,
            })}
          </h1>
          <p className="nr-lead" data-enter style={v({ "--i": 2 })}>
            {t({
              en: "Four perfumers, one scent each a year, made from flowers that grow within sight of the atelier. Smelled in person, by appointment, before anything is bought.",
              fr: "Quatre parfumeurs, un parfum chacun par an, composé de fleurs qui poussent à portée de vue de l’atelier. Senti en personne, sur rendez-vous, avant tout achat.",
              ar: "أربعة عطّارين، لكلّ منهم عطر واحد في السنة، من أزهار تنمو على مرمى البصر من المشغل. تشمّه بنفسك، بموعد، قبل أن تشتري أي شيء.",
              da: "ربعة ديال العطّارين، كل واحد عطر واحد ف العام، مصاوب من نوار كينبت قدام عين الأتولييه. كتشمّو بنفسك، بالموعد، قبل ما تشري أي حاجة.",
            })}
          </p>
          <div className="nr-row" data-enter style={v({ "--i": 3 })}>
            <Link className="nr-btn" href={`${BASE}#collection`}>{t({ en: "Discover the collection", fr: "Découvrir la collection", ar: "اكتشف المجموعة", da: "اكتاشف الكوليكسيون" })}</Link>
            <Link className="nr-btn nr-btn-ghost" href={`${BASE}#finder`}>{t({ en: "Find your scent", fr: "Trouver votre parfum", ar: "اعثر على عطرك", da: "لقا العطر ديالك" })}</Link>
          </div>
        </div>
        <div className="nr-hero-foot" data-enter="fade" style={v({ "--i": 5 })}>
          <ul className="nr-hero-facts nr-mono">
            <li>{t({ en: "Rose de Mai, cut at four", fr: "Rose de mai, coupée à quatre heures", ar: "ورد مايو، يُقطف في الرابعة", da: "ورد ماي، كيتقطف مع الربعة" })}</li>
            <li>{t({ en: "In the copper by seven", fr: "Dans le cuivre à sept heures", ar: "في النحاس قبل السابعة", da: "ف النحاس مع السبعة" })}</li>
            <li>{t({ en: "Thirty-six months to a bottle", fr: "Trente-six mois pour un flacon", ar: "ستة وثلاثون شهرًا حتى القارورة", da: "ستة وتلاتين شهر حتى للقرعة" })}</li>
          </ul>
          <p className="nr-mono nr-scroll"><span aria-hidden="true">↓</span> {t({ en: "Scroll", fr: "Défiler", ar: "مرّر", da: "نزل" })}</p>
        </div>
      </Parallax>

      <section className="nr-house" id="house" aria-labelledby="house-title">
        <div className="nr-wrap nr-house-in">
          <div className="nr-credo">
            <p className="nr-mono nr-eyebrow">{t({ en: "The house", fr: "La maison", ar: "الدار", da: "الدار" })}</p>
            <h2 id="house-title">{t({ en: <>Four people, one copper still, <em>and no hurry at all.</em></>, fr: <>Quatre personnes, un alambic de cuivre, <em>et aucune hâte.</em></>, ar: <>أربعة أشخاص، وجهاز تقطير نحاسي واحد، <em>ولا عجلة على الإطلاق.</em></>, da: <>ربعة ديال الناس، قطّارة وحدة ديال النحاس، <em>وبلا حتى شي زربة.</em></> })}</h2>
            <p className="nr-credo-text">{t({
              en: "Noor has made perfume in the same building in Grasse since 1931. Each perfumer finishes one scent a year, alone, with no brief from anyone. It is sold in two rooms, to people who have smelled it first.",
              fr: "Noor fabrique du parfum dans le même bâtiment à Grasse depuis 1931. Chaque parfumeur termine un parfum par an, seul, sans brief de personne. Il est vendu dans deux lieux, à des personnes qui l’ont senti d’abord.",
              ar: "تصنع Noor العطور في المبنى نفسه في غراس منذ 1931. يُنهي كل عطّار عطرًا واحدًا في السنة، وحده، دون توجيه من أحد. ويُباع في مكانين فقط، لأناس شمّوه أولًا.",
              da: "Noor كتصاوب العطر ف نفس البني ف غراس من 1931. كل عطّار كيكمّل عطر واحد ف العام، بوحدو، بلا ما يقول ليه شي حد شنو يدير. وكيتباع ف جوج بلايص، لناس شمّوه هوما اللولين.",
            })}</p>
          </div>
          <ul className="nr-book" aria-label={t({ en: "The house, in five lines", fr: "La maison, en cinq lignes", ar: "الدار في خمسة أسطر", da: "الدار ف خمسة ديال السطور" })}>
            {HOUSE.map((h) => <li key={h.num}><b>{h.num}{h.unit && <small> {t(h.unit)}</small>}</b><span>{t(h.text)}</span></li>)}
          </ul>
        </div>
      </section>

      <Story />

      <section className="nr-collection" id="collection" aria-labelledby="col-title">
        <div className="nr-wrap nr-col-head">
          <div>
            <p className="nr-mono nr-eyebrow">{t({ en: "The collection", fr: "La collection", ar: "المجموعة", da: "الكوليكسيون" })}</p>
            <h2 id="col-title">{t({ en: <>Four scents. Each one a <em>year</em> of someone&apos;s life.</>, fr: <>Quatre parfums. Chacun, une <em>année</em> de la vie de quelqu’un.</>, ar: <>أربعة عطور. كلّ منها <em>سنة</em> من حياة أحدهم.</>, da: <>ربعة ديال العطور. كل واحد فيهم <em>عام</em> من الحياة ديال شي واحد.</> })}</h2>
          </div>
          <nav className="nr-index" aria-label={t({ en: "The four scents", fr: "Les quatre parfums", ar: "العطور الأربعة", da: "الربعة ديال العطور" })}>
            <ol>
              {PERFUMES.map((p) => (
                <li key={p.slug}>
                  <Link href={`${BASE}#${p.slug}`} style={v({ "--liq": p.liquid[0] })}>
                    <span className="nr-mono"><bdi dir="ltr">N° {p.no}</bdi></span>
                    <span className="nr-index-name">{p.name}</span>
                    <span className="nr-index-family">{t(p.family)}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {PERFUMES.map((p, i) => {
          const src = photo(p.photo);
          return (
            <section key={p.slug} className="nr-spread" id={p.slug} data-flip={i % 2 === 1 || undefined} aria-labelledby={`${p.slug}-name`} style={v({ "--liq": p.liquid[0], "--deep": p.liquid[1] })}>
              <figure className="nr-spread-stage" data-photo={src ? "" : undefined}>
                <span className="nr-spread-no" aria-hidden="true">{p.no}</span>
                {src
                  ? <img src={src} alt={t(p.alt)} width={1200} height={1500} loading="lazy" decoding="async" />
                  : <Bottle p={p} uid="spread" className="nr-bottle" />}
                <figcaption className="nr-mono"><span><bdi dir="ltr">N° {p.no}</bdi></span><span>{src ? t(p.ground) : `${p.name}, 100 ml`}</span></figcaption>
              </figure>
              <div className="nr-spread-copy">
                <p className="nr-mono nr-spread-kicker"><span><bdi dir="ltr">N° {p.no}</bdi></span>{t(p.family)}</p>
                <h3 id={`${p.slug}-name`}>{p.name}</h3>
                <p className="nr-spread-story">{t(p.story)}</p>
                <p className="nr-spread-long">{t(p.long)}</p>
                <dl className="nr-pyramid">
                  <div><dt>{t({ en: "Top", fr: "Tête", ar: "العليا", da: "اللولة" })}</dt><dd>{t(p.pyramid.top).join(" · ")}</dd></div>
                  <div><dt>{t({ en: "Heart", fr: "Cœur", ar: "القلب", da: "القلب" })}</dt><dd>{t(p.pyramid.heart).join(" · ")}</dd></div>
                  <div><dt>{t({ en: "Base", fr: "Fond", ar: "القاعدة", da: "اللخرة" })}</dt><dd>{t(p.pyramid.base).join(" · ")}</dd></div>
                </dl>
                <ul className="nr-spread-facts">
                  <li><span className="nr-mono">{t({ en: "Concentration", fr: "Concentration", ar: "التركيز", da: "التركيز" })}</span>{t(p.strength)}</li>
                  <li><span className="nr-mono">{t({ en: "Composed by", fr: "Composé par", ar: "من تركيب", da: "ركّبو" })}</span>{t(p.perfumer)}{t({ en: ", ", fr: ", ", ar: "، " })}{p.year}</li>
                </ul>
                <table className="nr-sizes">
                  <caption className="nr-sr">{t({ en: `Sizes and prices for ${p.name}`, fr: `Formats et prix de ${p.name}`, ar: `الأحجام والأسعار لـ ${p.name}`, da: `القياسات والأثمنة ديال ${p.name}` })}</caption>
                  <tbody>
                    <tr><th scope="row">{t({ en: "30 ml", fr: "30 ml", ar: "30 مل", da: "30 مل" })}</th><td>{t({ en: "Travel flacon", fr: "Flacon de voyage", ar: "قارورة السفر", da: "قرعة السفر" })}</td><td>{euro(p.small)}</td></tr>
                    <tr><th scope="row">{t({ en: "100 ml", fr: "100 ml", ar: "100 مل", da: "100 مل" })}</th><td>{t({ en: "The house bottle", fr: "Le flacon de la maison", ar: "قارورة الدار", da: "القرعة ديال الدار" })}</td><td>{euro(p.price)}</td></tr>
                    <tr><th scope="row">{t({ en: "Refill", fr: "Recharge", ar: "إعادة تعبئة", da: "التعبئة" })}</th><td>{t({ en: "100 ml, into your own glass", fr: "100 ml, dans votre propre flacon", ar: "100 مل، في قارورتك أنت", da: "100 مل، ف القرعة ديالك" })}</td><td>{euro(p.refill)}</td></tr>
                  </tbody>
                </table>
                <div className="nr-row nr-spread-cta">
                  <SmellFirst scent={p.name} className="nr-btn">{t({ en: "Smell it first", fr: "Le sentir d’abord", ar: "اشتمّه أولًا", da: "شمّو هو اللول" })}</SmellFirst>
                  <span className="nr-mono">{t({ en: "Two samples, a week at home", fr: "Deux échantillons, une semaine chez vous", ar: "عيّنتان، وأسبوع في البيت", da: "جوج عينات، وسيمانة ف الدار" })}</span>
                </div>
              </div>
            </section>
          );
        })}
      </section>

      <Finder />

      <section className="nr-atelier" id="atelier" aria-labelledby="atelier-title">
        <div className="nr-wrap">
          <div className="nr-atelier-head">
            <div>
              <p className="nr-mono nr-eyebrow">{t({ en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولييه" })}</p>
              <h2 id="atelier-title">{t({ en: <>Flowers cut at four. <em>Distilled by seven.</em></>, fr: <>Fleurs coupées à quatre heures. <em>Distillées à sept.</em></>, ar: <>أزهار تُقطف في الرابعة. <em>وتُقطَّر قبل السابعة.</em></>, da: <>النوار كيتقطف مع الربعة. <em>وكيتقطّر مع السبعة.</em></> })}</h2>
            </div>
            <p>{t({
              en: "The still sits forty metres from the rose field, and between May and June the whole house works the harvest. The rest of the year is slower: macerations turn in the cellar, iris roots age in the dark, and four perfumers argue about one formula at a time.",
              fr: "L’alambic est à quarante mètres du champ de roses, et de mai à juin toute la maison participe à la récolte. Le reste de l’année est plus lent : les macérations reposent à la cave, les racines d’iris vieillissent dans l’obscurité, et quatre parfumeurs débattent d’une formule à la fois.",
              ar: "يقع جهاز التقطير على بُعد أربعين مترًا من حقل الورد، وبين مايو ويونيو يعمل البيت كلّه في القطاف. وبقية السنة أهدأ: النقائع تتخمّر في القبو، وجذور السوسن تتعتّق في العتمة، وأربعة عطّارين يتجادلون حول تركيبة واحدة في كل مرة.",
              da: "القطّارة بعيدة ب ربعين متر على الفدّان ديال الورد، وبين ماي ويونيو الدار كاملة كتخدم ف القطفة. والباقي ديال العام كيكون هادي: النقائع كيتخمرو ف الكاڤ، الجدور ديال السوسن كيتعتّقو ف الظلمة، وربعة ديال العطّارين كيتناقشو على تركيبة وحدة ف المرة.",
            })}</p>
          </div>
          <div className="nr-essay">
            {ESSAY.map((e, i) => {
              const src = photo(e.key);
              return (
                <figure key={e.key} className="nr-plate" data-n={i + 1}>
                  <div className="nr-plate-media" data-photo={src ? "" : undefined}>
                    {src
                      ? <img src={src} alt={t(e.alt)} width={1800} height={1200} loading="lazy" decoding="async" />
                      : <Plate kind={e.key} />}
                    <span className="nr-mono nr-plate-tag" aria-hidden="true"><bdi dir="ltr">Pl. {e.plate}</bdi></span>
                  </div>
                  <figcaption>
                    <p className="nr-mono nr-plate-hour"><span>{t({ en: `Plate ${e.plate}`, fr: `Planche ${e.plate}`, ar: `اللوحة ${e.plate}`, da: `اللوحة ${e.plate}` })}</span>{t(e.hour)}</p>
                    <h3>{t(e.title)}</h3>
                    <p>{t(e.text)}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        <div className="nr-wrap nr-organ" id="materials">
          <div className="nr-organ-head">
            <p className="nr-mono nr-eyebrow">{t({ en: "Raw materials", fr: "Matières premières", ar: "المواد الخام", da: "المواد الخام" })}</p>
            <h3>{t({ en: <>Twelve of the 214, <em>as the organ lists them.</em></>, fr: <>Douze des 214, <em>telles que l’orgue les liste.</em></>, ar: <>اثنتا عشرة من 214، <em>كما يدرجها الأرغن.</em></>, da: <>طناش من 214، <em>كيف مكتوبين ف الأورغ.</em></> })}</h3>
            <p>{t({ en: "These twelve do most of the work in the four scents.", fr: "Ces douze font l’essentiel du travail dans les quatre parfums.", ar: "هذه الاثنتا عشرة تؤدّي معظم العمل في العطور الأربعة.", da: "هاد الطناش هوما اللي كيديرو أغلب الخدمة ف الربعة ديال العطور." })} <span className="nr-own-key">{t({ en: "Grown or made by the house", fr: "Cultivé ou fabriqué par la maison", ar: "مزروعة أو مصنوعة في الدار", da: "مزروعة ولا مصاوبة ف الدار" })}</span></p>
          </div>
          <table className="nr-mat">
            <caption className="nr-sr">{t({ en: "Twelve raw materials: where each comes from, the part used and a note from the organ book", fr: "Douze matières premières : leur provenance, la partie utilisée et une note du registre de l’orgue", ar: "اثنتا عشرة مادة خام: مصدر كلّ منها، والجزء المستخدم، وملاحظة من سجلّ الأرغن", da: "طناشن مادة خام: منين جات كل وحدة، الجزء اللي كيتستعمل، وملاحظة من الكارني ديال الأورغ" })}</caption>
            <thead>
              <tr>
                <th scope="col">{t({ en: "Material", fr: "Matière", ar: "المادة", da: "المادة" })}</th>
                <th scope="col">{t({ en: "From", fr: "Provenance", ar: "المصدر", da: "منين" })}</th>
                <th scope="col">{t({ en: "Part used", fr: "Partie utilisée", ar: "الجزء المستخدم", da: "الجزء المستعمل" })}</th>
                <th scope="col">{t({ en: "In the book", fr: "Dans le registre", ar: "في السجلّ", da: "ف الكارني" })}</th>
              </tr>
            </thead>
            <tbody>
              {MATERIALS.map((m, i) => (
                <tr key={m.key} data-own={m.own || undefined}>
                  <th scope="row"><span className="nr-mono" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{t(m.name)}{m.own && <span className="nr-sr">{t({ en: " (grown or made by the house)", fr: " (cultivé ou fabriqué par la maison)", ar: " (مزروعة أو مصنوعة في الدار)", da: " (مزروعة ولا مصاوبة ف الدار)" })}</span>}</th>
                  <td>{t(m.from)}</td>
                  <td>{t(m.part)}</td>
                  <td>{t(m.note)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nr-voice" aria-label={t({ en: "The house rule", fr: "La règle de la maison", ar: "قاعدة الدار", da: "القاعدة ديال الدار" })}>
        <div className="nr-quote">
          <p>{t({
            en: "One formula for each perfume, never reworked to save a cost. A bottle of Iris Blanc bought today smells the way it did the year it was made.",
            fr: "Une formule par parfum, jamais retravaillée pour faire des économies. Un flacon d’Iris Blanc acheté aujourd’hui sent comme l’année où il a été créé.",
            ar: "تركيبة واحدة لكل عطر، لا تُعدَّل أبدًا لتوفير التكلفة. قارورة Iris Blanc التي تُشترى اليوم تفوح كما فاحت في سنة صنعها.",
            da: "تركيبة وحدة لكل عطر، عمرها ما كتتبدّل باش نوفرو شي فلوس. قرعة ديال Iris Blanc اللي تشرات اليوم ريحتها بحال العام اللي تصاوبات فيه.",
          })}</p>
          <footer className="nr-mono"><span>{t({ en: "The house rule", fr: "La règle de la maison", ar: "قاعدة الدار", da: "القاعدة ديال الدار" })}</span><span>{t({ en: "Iris Blanc, unchanged since 2014", fr: "Iris Blanc, inchangé depuis 2014", ar: "Iris Blanc، دون تغيير منذ 2014", da: "Iris Blanc، ما تبدّل من 2014" })}</span></footer>
        </div>
      </section>

      <section className="nr-refill" id="refill" aria-labelledby="refill-title">
        <div className="nr-wrap">
          <div className="nr-refill-top">
            <div className="nr-refill-head">
              <p className="nr-mono nr-eyebrow">{t({ en: "The refill", fr: "La recharge", ar: "إعادة التعبئة", da: "التعبئة" })}</p>
              <h2 id="refill-title">{t({ en: <>Since 1998, every bottle <em>comes back.</em></>, fr: <>Depuis 1998, chaque flacon <em>revient.</em></>, ar: <>منذ 1998، كل قارورة <em>تعود.</em></>, da: <>من 1998، كل قرعة <em>كترجع.</em></> })}</h2>
              <p>{t({
                en: "The glass is made once and kept for life. A refill costs sixty per cent of a new bottle, takes ten minutes across the counter or nine days by post, and adds a year to the base.",
                fr: "Le verre est fabriqué une fois et gardé pour la vie. Une recharge coûte soixante pour cent d’un flacon neuf, prend dix minutes au comptoir ou neuf jours par la poste, et ajoute une année sur la base.",
                ar: "يُصنع الزجاج مرة واحدة ويبقى مدى الحياة. تكلّف التعبئة ستين في المئة من قارورة جديدة، وتستغرق عشر دقائق عند الكاونتر أو تسعة أيام بالبريد، وتضيف سنة على القاعدة.",
                da: "الزاج كيتصاوب مرة وحدة وكيبقى معاك العمر كامل. التعبئة كتسوى ستين ف المية من قرعة جديدة، كتاخد عشر دقايق ف الكونطوار ولا تسعة أيام فالبوسطة، وكتزيد عام ف القاعدة.",
              })}</p>
            </div>
            <ol className="nr-refill-steps">
              {REFILL.map((s) => (
                <li key={s.n}>
                  <span className="nr-refill-n" aria-hidden="true">{s.n}</span>
                  <div>
                    <h3>{t(s.title)}</h3>
                    <p>{t(s.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <table className="nr-ledger">
            <caption><span className="nr-mono">{t({ en: "What a refill costs", fr: "Ce que coûte une recharge", ar: "كم تكلّف إعادة التعبئة", da: "شحال كتسوى التعبئة" })}</span><span className="nr-mono">{t({ en: "100 ml · either boutique, or by post", fr: "100 ml · dans les deux boutiques, ou par la poste", ar: "100 مل · في أيّ من المتجرين، أو بالبريد", da: "100 مل · ف جوج البوتيكات، ولا فالبوسطة" })}</span></caption>
            <thead>
              <tr>
                <th scope="col">{t({ en: "Scent", fr: "Parfum", ar: "العطر", da: "العطر" })}</th>
                <th scope="col">{t({ en: "New bottle", fr: "Flacon neuf", ar: "قارورة جديدة", da: "قرعة جديدة" })}</th>
                <th scope="col">{t({ en: "Refill", fr: "Recharge", ar: "إعادة التعبئة", da: "التعبئة" })}</th>
                <th scope="col">{t({ en: "Stays with you", fr: "Reste chez vous", ar: "يبقى معك", da: "كيبقى عندك" })}</th>
              </tr>
            </thead>
            <tbody>
              {PERFUMES.map((p) => (
                <tr key={p.slug} style={v({ "--liq": p.liquid[0] })}>
                  <th scope="row"><i aria-hidden="true" />{p.name}</th>
                  <td>{euro(p.price)}</td>
                  <td>{euro(p.refill)}</td>
                  <td>{euro(p.price - p.refill)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td colSpan={4}>{t({
                en: `By post we send a padded case with the return label on it, insured both ways: ${euro(18)} within Europe. Engraving the year is always included.`,
                fr: `Par la poste, nous envoyons un étui rembourré avec l’étiquette de retour, assuré dans les deux sens : ${euro(18)} en Europe. La gravure de l’année est toujours comprise.`,
                ar: `بالبريد نرسل علبة مبطّنة عليها ملصق الإرجاع، مؤمَّنة ذهابًا وإيابًا: ${euro(18)} داخل أوروبا. ونقش السنة مشمول دائمًا.`,
                da: `فالبوسطة كنصيفطو علبة مبطّنة فيها الإتيكيت ديال الرجوع، مأمنة فالمشية والجية: ${euro(18)} داخل أوروبا. والنقش ديال العام ديما داخل.`,
              })}</td></tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="nr-doors" id="boutiques" aria-labelledby="doors-title">
        <div className="nr-wrap">
          <div className="nr-doors-head">
            <p className="nr-mono nr-eyebrow">{t({ en: "Two doors", fr: "Deux adresses", ar: "بابان", da: "جوج بيبان" })}</p>
            <h2 id="doors-title">{t({ en: <>Grasse makes it. <em>Paris</em> lets you smell it.</>, fr: <>Grasse le fabrique. <em>Paris</em> vous le fait sentir.</>, ar: <>غراس تصنعه. <em>وباريس</em> تتيح لك أن تشمّه.</>, da: <>غراس كتصاوبو. <em>وباريس</em> كتخليك تشمّو.</> })}</h2>
          </div>
          <Doors />
        </div>
      </section>

      <section className="nr-visit" id="visit" aria-labelledby="visit-title">
        <div className="nr-wrap nr-split">
          <div className="nr-visit-copy">
            <p className="nr-mono nr-eyebrow">{t({ en: "By appointment", fr: "Sur rendez-vous", ar: "بموعد", da: "بالموعد" })}</p>
            <h2 id="visit-title">{t({ en: <>Smell it <em>before</em> you buy it.</>, fr: <>Sentez-le <em>avant</em> de l’acheter.</>, ar: <>اشتمّه <em>قبل</em> أن تشتريه.</>, da: <>شمّو <em>قبل</em> ما تشريه.</> })}</h2>
            <p className="nr-visit-lead">{t({
              en: "Forty minutes with a perfumer, in Grasse or in Paris. There is no charge and no obligation; most people come back a week later, when they know.",
              fr: "Quarante minutes avec un parfumeur, à Grasse ou à Paris. C’est gratuit et sans engagement ; la plupart reviennent une semaine plus tard, quand ils savent.",
              ar: "أربعون دقيقة مع عطّار، في غراس أو في باريس. دون مقابل ودون أي التزام؛ ومعظم الناس يعودون بعد أسبوع، حين يعرفون ما يريدون.",
              da: "ربعين دقيقة مع عطّار، ف غراس ولا ف باريس. فابور وبلا حتى التزام؛ وأغلب الناس كيرجعو من بعد سيمانة، ملي كيعرفو شنو بغاو.",
            })}</p>
            <Consult />
          </div>
          <VisitForm />
        </div>
      </section>

      <section className="nr-signoff" aria-label={t({ en: "Until then", fr: "D’ici là", ar: "إلى ذلك الحين", da: "حتى لداك الوقت" })}>
        <p className="nr-signoff-line">{t({ en: <>The door is behind the cathedral. <em>Ring twice.</em></>, fr: <>La porte est derrière la cathédrale. <em>Sonnez deux fois.</em></>, ar: <>الباب خلف الكاتدرائية. <em>اقرع الجرس مرّتين.</em></>, da: <>الباب مور الكاتدرائية. <em>صوني جوج مرات.</em></> })}</p>
        <p className="nr-mono"><bdi>14 rue de la Fontette, Grasse</bdi> · {t({ en: "since 1931", fr: "depuis 1931", ar: "منذ 1931", da: "من 1931" })}</p>
      </section>
    </>
  );
}
