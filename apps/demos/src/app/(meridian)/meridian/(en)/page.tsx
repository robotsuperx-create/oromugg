import Link from "@/kit/i18n/client";
import { Odometer, Parallax, Shader, Words } from "@/kit/cine";
import { ltr } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, CUSTOMERS, DESK, EMAIL, HERO_BOARD, KM_DRIVEN, NAME, PHONE, PHONE_HREF, SECTORS, SHIPMENTS, STANDARDS, STATS, STATUS_LABEL, city, lane } from "../data";
import { Estimator } from "../Estimator";
import { I18N } from "../i18n";
import { Journey } from "../Journey";
import { EmissionsChart, FleetMix, OnTimeChart } from "../parts";
import { QuoteForm } from "../QuoteForm";
import { ROAD } from "../scene";
import { ServiceIndex } from "../ServiceIndex";
import { HeroTrack, Tracker, TrackLink } from "../Tracker";

export const generateMetadata = () => pageMeta(I18N, "", {});

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="md-mono md-eyebrow"><span className="md-dot" aria-hidden="true" />{children}</p>
);

export default async function Home() {
  const { t, num, lang } = await getI18n(I18N);
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: NAME, url: `${BASE}`, email: EMAIL, telephone: PHONE, address: ADDRESS,
    description: "Road, rail, ocean and air freight across 31 countries.",
  };
  /** The load behind the customer's words: the line-stop part flown Stuttgart to Lyon. */
  const rush = SHIPMENTS[1];
  const moon = Math.round(KM_DRIVEN / (2 * 384_400));
  const odoLocale = lang === "fr" ? "fr-FR" : "en-US";
  const quote = { en: "Get a quote", fr: "Demander un prix", ar: "اطلب عرض سعر", da: "طلب الثمن" };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <Parallax as="section" className="cn-hero cn-grain md-hero" aria-labelledby="hero-title" strength={18}>
        <Shader frag={ROAD} dpr={1.5} still={9} />
        <div className="md-hero-in">
          <p className="md-mono md-eyebrow" data-enter style={{ ["--i" as string]: 0 }}>
            <span className="md-dot" aria-hidden="true" />{t({ en: "Freight forwarders out of Rotterdam · 8 hubs · 31 countries", fr: "Commissionnaires de transport basés à Rotterdam · 8 plateformes · 31 pays", ar: "وكلاء شحن من روتردام · 8 مراكز · 31 دولة", da: "ناقلين ديال السلعة من روتردام · 8 مراكز · 31 بلاد" })}
          </p>
          <h1 id="hero-title" className="md-h1">
            {t({
              en: <><Words text="We move the things" /><br /><Words text="that move the world." accent="move" delay={4} /></>,
              fr: <><Words text="Nous transportons" /><br /><Words text="ce qui fait tourner le monde." accent="tourner" delay={2} /></>,
              ar: <><Words text="ننقل الأشياء" /><br /><Words text="التي تحرّك العالم." accent="تحرّك" delay={2} /></>,
              da: <><Words text="كنهزّو الحوايج" /><br /><Words text="اللي كتحرّك الدنيا." accent="كتحرّك" delay={2} /></>,
            })}
          </h1>
          <div className="md-hero-sub">
            <p className="md-lead" data-enter style={{ ["--i" as string]: 2 }}>
              {t({
                en: "Full loads, part loads, containers and next-flight-out parts across 31 countries. A firm quote in two working hours, a live link for every load.",
                fr: "Complets, groupages, conteneurs et pièces urgentes par le premier vol, dans 31 pays. Un prix ferme en deux heures ouvrées, un lien en direct pour chaque envoi.",
                ar: "حمولات كاملة وجزئية، وحاويات، وقطع عاجلة على أول رحلة، في 31 دولة. عرض سعر نهائي خلال ساعتي عمل، ورابط مباشر لكل شحنة.",
                da: "شارجات كاملة ولا جزء، كونتونيرات، وپياسات مزروبة ف أول طيارة، ف 31 بلاد. ثمن نهائي ف جوج سوايع ديال الخدمة، ولينك مباشر لكل شحنة.",
              })}
            </p>
            <div className="md-row" data-enter style={{ ["--i" as string]: 3 }}>
              <Link className="md-btn" href={`${BASE}#quote`}>{t(quote)}</Link>
              <Link className="md-btn md-btn-ghost" href={`${BASE}#rates`}>{t({ en: "Estimate a lane", fr: "Estimer une ligne", ar: "قدّر خطًّا", da: "قدّر خط" })}</Link>
            </div>
          </div>
        </div>
        <div className="md-board" data-enter="fade" style={{ ["--i" as string]: 5 }}>
          <HeroTrack />
          <div className="md-board-list">
            <p className="md-mono md-board-h">{t({ en: "Tonight from our terminals", fr: "Ce soir depuis nos terminaux", ar: "الليلة من محطاتنا", da: "الليلة من المحطات ديالنا" })}</p>
            <ul>
              {HERO_BOARD.map((r) => (
                <li key={r.time + r.lane.en}>
                  <b>{r.time}</b>
                  <span>{t(r.lane)}</span>
                  <i className="md-mono">{t(r.what)}</i>
                  <em className="md-mono" data-s={r.status}>{t(STATUS_LABEL[r.status])}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Parallax>

      <section className="md-track" id="track" aria-labelledby="track-title">
        <div className="md-wrap">
          <header className="md-head">
            <div>
              <Eyebrow>{t({ en: "01 · Track a load", fr: "01 · Suivre un envoi", ar: "01 · تتبّع شحنة", da: "01 · تبّع شحنة" })}</Eyebrow>
              <h2 id="track-title">{t({ en: <>Where it is, <em>right now.</em></>, fr: <>Où il est, <em>en ce moment.</em></>, ar: <>أين هي، <em>الآن بالضبط.</em></>, da: <>فين كاينة، <em>دابا نيشان.</em></> })}</h2>
            </div>
            <p>{t({
              en: "Every trailer, wagon and container reports its position every five minutes. Type the reference from your booking confirmation: no login, nothing to install.",
              fr: "Chaque remorque, wagon et conteneur transmet sa position toutes les cinq minutes. Saisissez la référence de votre confirmation de réservation : sans identifiant, rien à installer.",
              ar: "كل مقطورة وعربة قطار وحاوية ترسل موقعها كل خمس دقائق. اكتب المرجع الموجود في تأكيد الحجز: دون تسجيل دخول، ولا شيء لتثبيته.",
              da: "كل ريموك، واگون وكونتونير كيصيفط البلاصة ديالو كل خمسة دقايق. كتب المرجع اللي ف التأكيد ديال الحجز: بلا كونيكسيون، وما تحتاج تسطّب والو.",
            })}</p>
          </header>
          <Tracker />
        </div>
      </section>

      <Journey />

      <section className="md-numbers" id="numbers" aria-labelledby="num-title">
        <div className="md-wrap">
          <Eyebrow>{t({ en: "03 · Last twelve months", fr: "03 · Les douze derniers mois", ar: "03 · آخر اثني عشر شهرًا", da: "03 · آخر طناش شهر" })}</Eyebrow>
          <h2 id="num-title" className="md-sr">{t({ en: "Meridian in numbers", fr: "Meridian en chiffres", ar: "Meridian بالأرقام", da: "Meridian بالأرقام" })}</h2>
          <p className="md-giant"><Odometer value={KM_DRIVEN} duration={3200} locale={odoLocale} /></p>
          <p className="md-giant-cap">{t({
            en: `kilometres driven for ${num(CUSTOMERS)} customers. That is the moon and back, ${moon} times.`,
            fr: `kilomètres parcourus pour ${num(CUSTOMERS)} clients. Soit ${moon} allers-retours jusqu’à la Lune.`,
            ar: `كيلومتر قطعناها لـ ${num(CUSTOMERS)} عميل. أي إلى القمر ذهابًا وإيابًا ${moon} مرة.`,
            da: `كيلومتر درناها ل ${num(CUSTOMERS)} كليان. يعني مشينا للقمر ورجعنا ${moon} مرة.`,
          })}</p>
          <div className="md-figs">
            <OnTimeChart />
            <FleetMix />
          </div>
          <dl className="md-stats">
            {STATS.map((s) => (
              <div key={s.label.en}>
                <dt>{t(s.label)}</dt>
                <dd><Odometer value={s.value} suffix={s.suffix} duration={2200} locale={odoLocale} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="md-services" id="services" aria-labelledby="svc-title">
        <div className="md-wrap">
          <header className="md-head">
            <div>
              <Eyebrow>{t({ en: "04 · Services", fr: "04 · Services", ar: "04 · الخدمات", da: "04 · الخدمات" })}</Eyebrow>
              <h2 id="svc-title">{t({ en: <>Every mode. <em>One planner</em> who knows your lanes.</>, fr: <>Tous les modes. <em>Un planificateur</em> qui connaît vos lignes.</>, ar: <>كل الوسائل. <em>مخطّط واحد</em> يعرف خطوطك.</>, da: <>كل الوسائل. <em>پلانيفيكاتور واحد</em> عارف الخطوط ديالك.</> })}</h2>
            </div>
            <p>{t({
              en: "Six ways to move freight, sold by the same desk and followed on the same link. Choose by deadline and weight; we will say so when a slower mode does the job for less.",
              fr: "Six façons de transporter, vendues par le même bureau et suivies sur le même lien. Choisissez selon le délai et le poids ; nous vous dirons quand un mode plus lent fait l’affaire pour moins cher.",
              ar: "ست طرق لنقل البضائع، يبيعها المكتب نفسه وتُتابَع على الرابط نفسه. اختر حسب الموعد والوزن؛ وسنخبرك حين تؤدّي وسيلة أبطأ المهمة بتكلفة أقل.",
              da: "ستة ديال الطرق باش تهز السلعة، كيبيعهم نفس البيرو وكتّبعهم ف نفس اللينك. ختار على حساب الوقت والوزن؛ وغادي نقولو ليك ملي تكون شي وسيلة بطيئة كتقضي الغرض بثمن أقل.",
            })}</p>
          </header>
          <ServiceIndex />
        </div>
      </section>

      <section className="md-rates" id="rates" aria-labelledby="rates-title">
        <div className="md-wrap">
          <header className="md-head">
            <div>
              <Eyebrow>{t({ en: "05 · Lane estimator", fr: "05 · Estimateur de ligne", ar: "05 · مقدّر الخطوط", da: "05 · قدّر الخط" })}</Eyebrow>
              <h2 id="rates-title">{t({ en: <>Size it before <em>you ask.</em></>, fr: <>Évaluez-le avant <em>de demander.</em></>, ar: <>قدّرها قبل <em>أن تسأل.</em></>, da: <>قدّرها قبل <em>ما تسوّل.</em></> })}</h2>
            </div>
            <p>{t({
              en: "Pick two hubs and a weight. You get the range a planner would start from for every mode that runs on that lane, with transit time and emissions side by side.",
              fr: "Choisissez deux plateformes et un poids. Vous obtenez la fourchette dont partirait un planificateur pour chaque mode desservant cette ligne, avec le délai et les émissions côte à côte.",
              ar: "اختر مركزين ووزنًا. ستحصل على النطاق الذي يبدأ منه المخطّط لكل وسيلة تعمل على هذا الخط، مع مدة النقل والانبعاثات جنبًا إلى جنب.",
              da: "ختار جوج مراكز ووزن. غادي تاخد الثمن اللي كيبدا منو الپلانيفيكاتور لكل وسيلة كتخدم ف هاد الخط، مع المدة والتلوث حدا بعضياتهم.",
            })}</p>
          </header>
          <Estimator />
        </div>
      </section>

      <section className="md-sectors" id="sectors" aria-labelledby="sec-title">
        <div className="md-wrap">
          <header className="md-head">
            <div>
              <Eyebrow>{t({ en: "06 · Who ships with us", fr: "06 · Qui expédie avec nous", ar: "06 · من يشحن معنا", da: "06 · شكون كيصيفط معانا" })}</Eyebrow>
              <h2 id="sec-title">{t({ en: <>Four trades, <em>the same lanes</em> every week.</>, fr: <>Quatre métiers, <em>les mêmes lignes</em> chaque semaine.</>, ar: <>أربعة قطاعات، <em>الخطوط نفسها</em> كل أسبوع.</>, da: <>ربعة ديال القطاعات، <em>نفس الخطوط</em> كل سيمانة.</> })}</h2>
            </div>
            <p>{t({
              en: `${num(CUSTOMERS)} customers moved at least one load with us this year. Most of the volume comes from four trades, each with its own way of travelling.`,
              fr: `${num(CUSTOMERS)} clients ont confié au moins un envoi cette année. L’essentiel du volume vient de quatre métiers, chacun avec sa façon de voyager.`,
              ar: `${num(CUSTOMERS)} عميل شحنوا معنا مرة واحدة على الأقل هذه السنة. ويأتي معظم الحجم من أربعة قطاعات، لكلّ منها طريقته في السفر.`,
              da: `${num(CUSTOMERS)} كليان صيفطو معانا شحنة وحدة على الأقل هاد العام. وأغلب الكمية جاية من ربعة ديال القطاعات، كل واحد عندو الطريقة ديالو.`,
            })}</p>
          </header>
          <table className="md-ledger">
            <thead>
              <tr>
                <th scope="col">{t({ en: "Trade", fr: "Métier", ar: "القطاع", da: "القطاع" })}</th>
                <th scope="col">{t({ en: "Main lanes", fr: "Lignes principales", ar: "الخطوط الرئيسية", da: "الخطوط الكبار" })}</th>
                <th scope="col">{t({ en: "How it moves", fr: "Comment il voyage", ar: "كيف ينتقل", da: "كيفاش كيمشي" })}</th>
                <th scope="col">{t({ en: "Volume", fr: "Volume", ar: "الحجم", da: "الكمية" })}</th>
              </tr>
            </thead>
            <tbody>
              {SECTORS.map((s, i) => (
                <tr key={s.key}>
                  <th scope="row"><span className="md-mono" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{t(s.name)}</th>
                  <td className="md-ledger-lanes md-mono">{t(s.lanes)}</td>
                  <td className="md-ledger-how">{t(s.how)}</td>
                  <td className="md-ledger-vol">{t(s.volume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figure className="md-quote">
          <div className="md-wrap md-quote-in">
            <p className="md-mono md-quote-k">{t({ en: "One of those loads", fr: "Un de ces envois", ar: "إحدى هذه الشحنات", da: "وحدة من هاد الشحنات" })} · {t(lane(rush.from, rush.to))} · {t(rush.service)}</p>
            <blockquote>
              <p>{t({
                en: "A gearbox line in Lyon stopped at 06:40. The part was collected in Stuttgart by 07:30 and on the floor in Lyon before lunch.",
                fr: "Une chaîne de boîtes de vitesses s’est arrêtée à Lyon à 06:40. La pièce était enlevée à Stuttgart à 07:30 et dans l’atelier à Lyon avant le déjeuner.",
                ar: "توقّف خط لعُلب التروس في ليون عند 06:40. استُلمت القطعة في شتوتغارت عند 07:30، وكانت في المصنع بليون قبل الغداء.",
                da: "شين ديال البواط ديال الفيتيس وقف ف ليون ف 06:40. الپياسة تهزّات من شتوتغارت ف 07:30، وكانت ف المعمل ف ليون قبل الغدا.",
              })}</p>
            </blockquote>
            <figcaption className="md-mono">{t({ en: "From the duty log, Lyon desk", fr: "Extrait du journal de permanence, bureau de Lyon", ar: "من سجلّ المناوبة، مكتب ليون", da: "من الكارني ديال النوبة، البيرو ديال ليون" })}</figcaption>
            <ol className="md-quote-times" data-no-motion>
              <li><b>06:40</b><span>{t({ en: "Line stops in Lyon", fr: "Arrêt de la chaîne à Lyon", ar: "توقّف الخط في ليون", da: "الشين وقف ف ليون" })}</span></li>
              <li><b>{rush.stages.booked.at?.time}</b><span>{t({ en: "Call answered", fr: "Appel pris", ar: "الرد على الاتصال", da: "جاوبنا على التيليفون" })}</span></li>
              <li><b>{rush.stages.collected.at?.time}</b><span>{t({ en: `Collected, ${city("Stuttgart").en}`, fr: "Enlevée, Stuttgart", ar: "الاستلام، شتوتغارت", da: "تهزّات، شتوتغارت" })}</span></li>
              <li><b>{rush.stages.linehaul.at?.time}</b><span>{t({ en: "Wheels up", fr: "Décollage", ar: "الإقلاع", da: "الطيارة طلعات" })}</span></li>
              <li><b>{rush.stages.delivered.at?.time}</b><span>{t({ en: "On the floor, Lyon", fr: "Dans l’atelier, Lyon", ar: "في المصنع، ليون", da: "ف المعمل، ليون" })}</span></li>
            </ol>
            <TrackLink reference={rush.ref} className="md-quote-link">
              {t({ en: "See this load in the tracker:", fr: "Voir cet envoi dans le suivi :", ar: "شاهد هذه الشحنة في المتتبّع:", da: "شوف هاد الشحنة ف التتبع:" })} <bdi dir="ltr">{rush.ref}</bdi>
              <svg className="md-flip" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </TrackLink>
          </div>
        </figure>
      </section>

      <section className="md-standards" id="standards" aria-labelledby="std-title">
        <div className="md-wrap md-std">
          <div className="md-std-l">
            <Eyebrow>{t({ en: "07 · Standards", fr: "07 · Normes", ar: "07 · المعايير", da: "07 · المعايير" })}</Eyebrow>
            <h2 id="std-title">{t({ en: <>Audited, <em>in writing.</em></>, fr: <>Audités, <em>noir sur blanc.</em></>, ar: <>مُدقَّقة، <em>ومكتوبة.</em></>, da: <>مراقبين، <em>وبالكتابة.</em></> })}</h2>
            <p className="md-std-lead">{t({
              en: "What we are certified for, what we carry and what we will not. The same list goes into every contract we sign.",
              fr: "Nos certifications, ce que nous transportons et ce que nous refusons. La même liste figure dans chaque contrat que nous signons.",
              ar: "ما نحمل شهاداته، وما ننقله وما لا ننقله. والقائمة نفسها تدخل في كل عقد نوقّعه.",
              da: "الشواهد اللي عندنا، شنو كنهزّو وشنو ما كنهزّوش. ونفس اللائحة كتدخل ف كل عقد كنسنيو.",
            })}</p>
            <EmissionsChart />
          </div>
          <dl className="md-spec">
            {STANDARDS.map(([k, v]) => (
              <div key={k.en}>
                <dt className="md-mono">{t(k)}</dt>
                <dd>{t(v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="md-quote-section" id="quote" aria-labelledby="quote-title">
        <div className="md-wrap md-split">
          <div>
            <Eyebrow>{t({ en: "08 · Spot or contract", fr: "08 · Spot ou contrat", ar: "08 · فوري أو بعقد", da: "08 · مرة وحدة ولا بالعقد" })}</Eyebrow>
            <h2 id="quote-title">{t({ en: <>A firm rate in <em>two working hours.</em></>, fr: <>Un prix ferme en <em>deux heures ouvrées.</em></>, ar: <>سعر نهائي خلال <em>ساعتي عمل.</em></>, da: <>ثمن نهائي ف <em>جوج سوايع ديال الخدمة.</em></> })}</h2>
            <p className="md-muted">{t({
              en: "Tell us the lane and the cargo. A planner who runs that corridor prices it, not a form. For contract volumes we call you within a day.",
              fr: "Indiquez-nous la ligne et la marchandise. C’est un planificateur qui gère ce corridor qui fixe le prix, pas un formulaire. Pour les volumes sous contrat, nous vous appelons dans la journée.",
              ar: "أخبرنا بالخط والبضاعة. يسعّرها مخطّط يدير ذلك الممرّ، لا استمارة آلية. وللكميات التعاقدية نتصل بك خلال يوم.",
              da: "قول لينا الخط والسلعة. اللي كيحسب الثمن هو پلانيفيكاتور كيخدم داك الخط، ماشي فورمولير. وللكميات ديال العقد كنعيّطو ليك ف نهار.",
            })}</p>
            <ul className="md-ticks">
              <li>{t({ en: "Fixed price, fuel and tolls included", fr: "Prix fixe, carburant et péages compris", ar: "سعر ثابت، يشمل الوقود ورسوم الطرق", da: "ثمن ثابت، المازوط والطريق السيار داخلين" })}</li>
              <li>{t({ en: "Cover to €100,000 on every shipment", fr: "Assurance jusqu’à 100 000 € sur chaque envoi", ar: `تأمين حتى ${ltr("€100,000")} على كل شحنة`, da: `تأمين حتى ل ${ltr("€100,000")} على كل شحنة` })}</li>
              <li>{t({ en: "Live tracking link with every booking", fr: "Lien de suivi en direct avec chaque réservation", ar: "رابط تتبّع مباشر مع كل حجز", da: "لينك ديال التتبع المباشر مع كل حجز" })}</li>
            </ul>
            <p className="md-quote-desk">
              <span className="md-mono">{t({ en: "Rather talk it through?", fr: "Vous préférez en parler ?", ar: "تفضّل الحديث مباشرة؟", da: "كتفضّل تهضر مباشرة؟" })}</span>
              <a href={PHONE_HREF} dir="ltr">{PHONE}</a>
              <span className="md-muted">{t({ en: "Planning desk", fr: "Bureau de planification", ar: "مكتب التخطيط", da: "بيرو التخطيط" })}{t({ en: ", ", fr: ", ", ar: "، " })}<bdi dir="ltr">{DESK.label}</bdi></span>
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
