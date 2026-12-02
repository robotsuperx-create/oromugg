import Link from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, ALL, BASE, CARTE, CLOSED, DIETS, DIET_MARK, DRINKS, HOURS, PHONE, PRODUCERS, TRANSIT, dish, type Diet, type Dish } from "../data";
import { I18N } from "../i18n";
import { RoomFacts } from "../Masthead";
import { OvenDay } from "../OvenDay";
import { QuickBook } from "../QuickBook";
import { ServiceBar, TonightDate } from "../ServiceBar";
import { StreetMap } from "../StreetMap";
import { QtyControl } from "../ui";

export const generateMetadata = () => pageMeta(I18N, "", {});

/** A dish name with its dietary marks glued to the last word, so the marks never wrap alone. */
function Name({ d, t }: { d: Dish; t: I18n["t"] }) {
  const name = t(d.name);
  if (!d.diet.length) return <>{name}</>;
  const cut = name.lastIndexOf(" ") + 1;
  return <>{name.slice(0, cut)}<span className="oe-nowrap">{name.slice(cut)}<span className="oe-marks">{d.diet.map((x) => <abbr key={x} title={t(DIETS[x])}>{t(DIET_MARK[x])}</abbr>)}</span></span></>;
}

const WINES = DRINKS[0].items;
const COCKTAILS = DRINKS[1].items;
const POPULAR = ALL.filter((d) => d.popular);
const FAR = Math.log(Math.max(...PRODUCERS.map((p) => p.miles)));

export default async function Home() {
  const { t, num, lang } = await getI18n(I18N);
  const lower = (s: string) => (lang === "en" || lang === "fr" ? s.toLowerCase() : s);
  const ld = {
    "@context": "https://schema.org", "@type": "Restaurant", name: "Olive & Ember", servesCuisine: ["Mediterranean", "Greek", "Sicilian"], priceRange: "$$$",
    address: { "@type": "PostalAddress", streetAddress: "214 Wythe Ave", addressLocality: "Brooklyn", addressRegion: "NY", postalCode: "11249", addressCountry: "US" },
    telephone: "+1-718-555-0123", acceptsReservations: true,
    openingHours: ["Tu-Th 17:30-22:30", "Fr-Sa 17:30-23:30", "Su 12:00-15:00", "Su 17:30-22:00"],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="oe-hero" aria-labelledby="oe-hero-title">
        <img className="oe-hero-bg" src="/img/olive-ember/hero.webp" alt="" width={1680} height={944} fetchPriority="high" />
        <div className="oe-hero-in">
          <p className="oe-script">{t({ en: "cooked over oak, every night", fr: "cuit au feu de chêne, chaque soir", ar: "على خشب البلوط، كل ليلة", da: "على حطب البلوط، كل ليلة" })}</p>
          <h1 id="oe-hero-title">{t({ en: <>Mediterranean food, done over <em>fire.</em></>, fr: <>La cuisine méditerranéenne, <em>au feu de bois.</em></>, ar: <>مطبخ متوسطي، على <em>النار.</em></>, da: <>ماكلة متوسطية، طايبة على <em>العافية.</em></> })}</h1>
          <p className="oe-lead">{t({
            en: "Wood-fired small plates and whole dishes to share, from one brick oven in Williamsburg. Book a table, or have it sent to yours.",
            fr: "Petites assiettes et plats entiers à partager, cuits dans un seul four de brique à Williamsburg. Réservez une table, ou faites-vous livrer à la vôtre.",
            ar: "أطباق صغيرة وأطباق كاملة للمشاركة، تُطهى بالحطب في فرن واحد من الطوب في ويليامزبرغ. احجز طاولة، أو اطلب أن نوصلها إلى مائدتك.",
            da: "طباسل صغار وماكلة كاملة باش تقسموها، طايبة بالحطب ف فران واحد ديال الياجور ف ويليامزبرغ. حجز طابلة، ولا خلّينا نوصلوها لطابلتك.",
          })}</p>
          <div className="oe-cta">
            <Link className="oe-btn" href={`${BASE}/reservations`}>{t({ en: "Book a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طابلة" })}</Link>
            <Link className="oe-btn oe-btn-ghost" href={`${BASE}/order`}>{t({ en: "Order for pickup", fr: "Commander à emporter", ar: "اطلب للاستلام", da: "طلب وجي خوذها" })}</Link>
          </div>
        </div>
        <p className="oe-hero-side" aria-hidden="true">{t({ en: "214 Wythe Ave · Williamsburg · since 2019", fr: "214 Wythe Ave · Williamsburg · depuis 2019", ar: "\u2066214 Wythe Ave\u2069 · ويليامزبرغ · منذ 2019", da: "\u2066214 Wythe Ave\u2069 · ويليامزبرغ · من 2019" })}</p>
        <ServiceBar />
      </section>

      <section className="oe-carte" id="carte" aria-labelledby="oe-carte-title">
        <div className="oe-carte-in">
          <div className="oe-carte-sheet">
            <header className="oe-carte-head">
              <p className="oe-carte-kicker">{t({ en: <>Olive &amp; Ember · the carte</>, fr: <>Olive &amp; Ember · la carte</>, ar: <><bdi>Olive &amp; Ember</bdi> · قائمة الطعام</>, da: <><bdi>Olive &amp; Ember</bdi> · المنيو</> })}</p>
              <h2 id="oe-carte-title">{t({ en: "Tonight’s menu", fr: "La carte de ce soir", ar: "قائمة الليلة", da: "المنيو ديال الليلة" })}</h2>
              <svg className="oe-carte-swash" viewBox="0 0 220 14" aria-hidden="true"><path d="M3 9 C40 2 70 12 108 6 S178 3 217 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
              <p className="oe-carte-date"><TonightDate /> · {t({ en: "eleven plates over oak", fr: "onze assiettes au feu de chêne", ar: "أحد عشر طبقًا على البلوط", da: "حداش طبسيل على البلوط" })}</p>
            </header>
            <div className="oe-carte-cols">
              {CARTE.map((c) => (
                <section key={c.id} className="oe-course" aria-labelledby={`oe-course-${c.id}`}>
                  <h3 id={`oe-course-${c.id}`}>{t(c.title)}</h3>
                  <p className="oe-course-note">{t(c.note)}</p>
                  <ul>
                    {c.ids.map(dish).map((d) => (
                      <li key={d.id}>
                        <span className="oe-carte-name"><Name d={d} t={t} /></span>
                        <span className="oe-leader" aria-hidden="true" />
                        <span className="oe-carte-price"><span className="oe-sr">$</span>{d.price}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <section className="oe-carte-wine" aria-labelledby="oe-course-wine">
              <h3 id="oe-course-wine">{t({ en: "By the glass", fr: "Au verre", ar: "بالكأس", da: "بالكاس" })}</h3>
              <ul>
                {WINES.map(([name, note, price]) => (
                  <li key={t(name)}><span className="oe-carte-name">{t(name)}<small>{t(note)}</small></span><span className="oe-leader" aria-hidden="true" /><span className="oe-carte-price"><span className="oe-sr">$</span>{price}</span></li>
                ))}
              </ul>
            </section>
            <footer className="oe-carte-foot">
              <p>{(Object.keys(DIETS) as Diet[]).map((k) => <span key={k}><abbr title={t(DIETS[k])}>{t(DIET_MARK[k])}</abbr> {lower(t(DIETS[k]))}</span>)}<span>{t({ en: "Tell your server about any allergy.", fr: "Signalez toute allergie à votre serveur.", ar: "أبلغ النادل بأي حساسية.", da: "قول للسرباي إلا عندك شي حساسية." })}</span></p>
              <p className="oe-carte-links">
                <Link className="oe-arrow" href={`${BASE}/menu`}>{t({ en: "The full menu and wine list", fr: "La carte complète et les vins", ar: "القائمة الكاملة وقائمة النبيذ", da: "المنيو كامل وليستة النبيذ" })}</Link>
                <Link className="oe-arrow" href={`${BASE}/order`}>{t({ en: "Order for pickup or delivery", fr: "Commander à emporter ou en livraison", ar: "اطلب للاستلام أو التوصيل", da: "طلب تجي تاخدها ولا نوصلوها ليك" })}</Link>
              </p>
            </footer>
          </div>

          <div className="oe-carte-side">
          <figure className="oe-carte-plate">
            <span className="oe-plate-img"><img src="/img/olive-ember/octopus.webp" alt={t({ en: "Charred octopus with chickpea purée and preserved lemon on a dark stoneware plate", fr: "Poulpe grillé, purée de pois chiches et citron confit dans une assiette en grès sombre", ar: "أخطبوط مشوي مع هريس الحمّص والليمون المخلّل في طبق فخاري داكن", da: "قرنيط مشوي مع بيري الحمص والحامض المرقد ف طبسيل ديال الفخار كحل" })} width={1200} height={1200} loading="lazy" decoding="async" /></span>
            <figcaption><span className="oe-script">{t({ en: "charred at the mouth of the oven", fr: "saisi à la gueule du four", ar: "يُشوى عند فوهة الفرن", da: "مشوي ف فم الفران" })}</span>{t({ en: "Octopus, chickpea, lemon", fr: "Poulpe, pois chiches, citron", ar: "أخطبوط، حمّص، ليمون", da: "قرنيط، حمص، حامض" })}</figcaption>
          </figure>
          <figure className="oe-carte-print">
            <img src="/img/olive-ember/table.webp" alt={t({ en: "A table seen from above: octopus, flatbread and burrata in the middle, two hands reaching in, glasses of red wine and a candle", fr: "Une table vue d’en haut : poulpe, galette et burrata au centre, deux mains qui se servent, des verres de vin rouge et une bougie", ar: "طاولة من الأعلى: أخطبوط وخبز وبوراتا في الوسط، ويدان تمتدّان إليها، وكؤوس نبيذ أحمر وشمعة", da: "طابلة من الفوق: قرنيط وخبز وبوراتا ف الوسط، جوج يدين كيمدّو، كيسان ديال النبيذ الحمر وشمعة" })} width={1264} height={848} loading="lazy" decoding="async" />
            <figcaption className="oe-script">{t({ en: "everything lands in the middle", fr: "tout arrive au milieu de la table", ar: "كل شيء يوضع في الوسط", da: "كلشي كيتحط ف الوسط" })}</figcaption>
          </figure>
          </div>
        </div>
      </section>

      <section className="oe-day" id="oven" aria-labelledby="oe-day-title">
        <div className="oe-day-head">
          <div>
            <p className="oe-script">{t({ en: "the oven", fr: "le four", ar: "الفرن", da: "الفران" })}</p>
            <h2 id="oe-day-title">{t({ en: "Two tonnes of brick, lit at noon every day.", fr: "Deux tonnes de brique, allumées chaque jour à midi.", ar: "طنّان من الطوب، تُشعل ناره كل يوم عند الظهر.", da: "جوج طونات ديال الياجور، كنشعلوه كل نهار مع الطناش." })}</h2>
            <p>{t({
              en: "It was built by hand from Neapolitan brick, and everything on the menu passes through it: bread, fish, vegetables, even dessert. One fire does all of it, so the day is planned around the heat. This is how it runs.",
              fr: "Il a été construit à la main en brique napolitaine, et tout ce qui est à la carte y passe : le pain, le poisson, les légumes, même le dessert. Un seul feu fait tout, alors la journée s’organise autour de la chaleur. Voici comment elle se déroule.",
              ar: "بُني يدويًا من طوب نابولي، وكل ما في القائمة يمرّ عبره: الخبز والسمك والخضار، وحتى الحلوى. نار واحدة تنجز ذلك كله، لذا يُنظَّم اليوم حول الحرارة. وهكذا يمضي.",
              da: "تبنى باليد بالياجور ديال نابولي، وكلشي اللي ف المنيو كيدوز منو: الخبز، الحوت، الخضرة، حتى الحلو. عافية وحدة كدير كلشي، داكشي علاش النهار كيتنظم على حساب السخانة. ها كيفاش كيدوز.",
            })}</p>
          </div>
          <figure className="oe-day-photo">
            <img src="/img/olive-ember/bread.webp" alt={t({ en: "Two flatbreads coming out of the brick oven on a wooden peel, embers glowing behind and flour on the bench", fr: "Deux galettes sortant du four en brique sur une pelle en bois, les braises rougeoyant derrière et de la farine sur le plan de travail", ar: "رغيفان يخرجان من فرن الطوب على مجرفة خشبية، والجمر يتوهّج خلفهما والدقيق على طاولة العمل", da: "جوج خبيزات خارجين من فران الياجور فوق پالة ديال الخشب، الجمر شاعل اللور والدقيق فوق الطبلة" })} width={1800} height={1200} loading="lazy" decoding="async" />
            <figcaption>{t({ en: "15:00 · the first flatbreads test the floor", fr: "15:00 · les premières galettes testent la sole", ar: "15:00 · أول الأرغفة تختبر أرضية الفرن", da: "15:00 · أول خبيزات كيجرّبو الأرضية" })}</figcaption>
          </figure>
        </div>
        <OvenDay />
      </section>

      <section className="oe-out" aria-labelledby="oe-out-title">
        <figure className="oe-out-photo">
          <img src="/img/olive-ember/ribeye.webp" alt={t({ en: "Sliced dry-aged ribeye with salsa verde and charred leeks in a cast-iron pan", fr: "Entrecôte maturée tranchée, salsa verde et poireaux grillés dans une poêle en fonte", ar: "شرائح ريب آي معتّق مع صلصة خضراء وكرّاث مشوي في مقلاة من الحديد الزهر", da: "ريب آي معتّق مقطّع مع صلصة خضرا وبوارو مشوي ف مقلة ديال الحديد" })} width={1200} height={1200} loading="lazy" decoding="async" />
          <figcaption>{t({ en: "Dry-aged ribeye, leeks from the embers", fr: "Entrecôte maturée, poireaux de la braise", ar: "ريب آي معتّق، وكرّاث من الجمر", da: "ريب آي معتّق، وبوارو من الجمر" })}</figcaption>
        </figure>
        <div className="oe-out-body">
          <p className="oe-script">{t({ en: "or at yours", fr: "ou chez vous", ar: "أو في بيتك", da: "ولا ف دارك" })}</p>
          <h2 id="oe-out-title">{t({ en: "The same fire, twenty-five minutes from your door.", fr: "Le même feu, à vingt-cinq minutes de chez vous.", ar: "النار نفسها، على بُعد خمس وعشرين دقيقة من بابك.", da: "نفس العافية، خمسة وعشرين دقيقة من باب دارك." })}</h2>
          <p className="oe-out-lead">{t({
            en: "Packed at the pass in the order it should be eaten, bread last so it arrives warm. Order from 17:30, Tuesday to Sunday.",
            fr: "Emballé au passe dans l’ordre où il se mange, le pain en dernier pour qu’il arrive chaud. Commandes dès 17:30, du mardi au dimanche.",
            ar: "نغلّف الطلب عند منصة التقديم بالترتيب الذي يُؤكل به، والخبز في الأخير ليصل ساخنًا. اطلب ابتداءً من 17:30، من الثلاثاء إلى الأحد.",
            da: "كنلفّوها ف الكونتوار بالترتيب اللي غادي تتّاكل بيه، والخبز ف اللخر باش يوصل سخون. طلب من 17:30، من التلات حتى للحد.",
          })}</p>
          <ul className="oe-out-list" aria-label={t({ en: "Most ordered", fr: "Les plus commandés", ar: "الأكثر طلبًا", da: "اللي كيتطلب بزاف" })}>
            {POPULAR.map((d) => (
              <li key={d.id}>
                <span className="oe-out-name">{t(d.name)}<small>{t(d.desc)}</small></span>
                <span className="oe-out-price">${d.price}</span>
                <QtyControl id={d.id} name={t(d.name)} />
              </li>
            ))}
          </ul>
          <dl className="oe-out-facts">
            <div><dt>{t({ en: "Pickup", fr: "À emporter", ar: "الاستلام", da: "تجي تاخدها" })}</dt><dd>{t({ en: "Ready in about 25 minutes, at the counter by the oven", fr: "Prête en 25 minutes environ, au comptoir près du four", ar: "جاهز خلال 25 دقيقة تقريبًا، عند الكونتوار قرب الفرن", da: "كتوجد ف 25 دقيقة تقريبا، ف الكونتوار حدا الفران" })}</dd></div>
            <div><dt>{t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" })}</dt><dd>{t({ en: "Within two miles, $4.99, from $30", fr: "Dans un rayon de deux miles, 4,99 $, dès 30 $", ar: "ضمن ميلين، ⁦$4.99⁩، ابتداءً من ⁦$30⁩", da: "حتى لجوج ميل، ⁦$4.99⁩، من ⁦$30⁩ وفوق" })}</dd></div>
          </dl>
          <Link className="oe-btn" href={`${BASE}/order`}>{t({ en: "Start an order", fr: "Commencer une commande", ar: "ابدأ طلبًا", da: "بدا طلبية" })}</Link>
        </div>
      </section>

      <section className="oe-room" aria-labelledby="oe-room-title">
        <img className="oe-room-bg" src="/img/olive-ember/private.webp" alt={t({ en: "The wine room: one long oak table set with candles and olive branches under a brick arch, shelves of bottles along the wall", fr: "La salle des vins : une longue table en chêne dressée de bougies et de branches d’olivier sous une voûte en brique, des étagères de bouteilles le long du mur", ar: "قاعة النبيذ: طاولة بلوط طويلة مزيّنة بالشموع وأغصان الزيتون تحت قوس من الطوب، ورفوف القوارير على طول الجدار", da: "قاعة النبيذ: طابلة طويلة ديال البلوط فيها الشموع وغصون الزيتون تحت قوس ديال الياجور، والرفوف ديال القراعي على طول الحيط" })} width={1264} height={848} loading="lazy" decoding="async" />
        <div className="oe-room-in">
          <div className="oe-room-copy">
            <p className="oe-script">{t({ en: "the wine room", fr: "la salle des vins", ar: "قاعة النبيذ", da: "قاعة النبيذ" })}</p>
            <h2 id="oe-room-title">{t({ en: "One long table. Fourteen chairs.", fr: "Une longue table. Quatorze chaises.", ar: "طاولة طويلة واحدة. أربعة عشر كرسيًا.", da: "طابلة طويلة وحدة. ربعطاش د الكراسا." })}</h2>
            <p>{t({
              en: "An oak table lined with the cellar, a set menu sent out on boards, and a sommelier who stays with you. On Sundays and Mondays the whole restaurant is yours.",
              fr: "Une table en chêne bordée par la cave, un menu servi sur des planches, et un sommelier qui reste avec vous. Les dimanches et lundis, tout le restaurant est à vous.",
              ar: "طاولة من البلوط تحفّ بها رفوف القبو، وقائمة ثابتة تُقدَّم على ألواح خشبية، وساقٍ يبقى معكم. أيام الأحد والاثنين يصبح المطعم كله لكم.",
              da: "طابلة ديال البلوط حداها الكاڤ، منيو ثابت كيتقدّم فوق لوحات ديال الخشب، وسوميليي كيبقى معاكم. نهار الحد والتنين الريسطو كامل ديالكم.",
            })}</p>
            <Link className="oe-btn" href={`${BASE}/private-dining`}>{t({ en: "Plan an evening", fr: "Organiser une soirée", ar: "خطّط لسهرة", da: "نظّم سهرة" })}</Link>
          </div>
          <dl className="oe-room-facts">
            <RoomFacts t={t} />
          </dl>
        </div>
      </section>

      <section className="oe-counter" aria-labelledby="oe-counter-title">
        <div className="oe-counter-copy">
          <p className="oe-script">{t({ en: "no booking", fr: "sans réservation", ar: "بدون حجز", da: "بلا حجز" })}</p>
          <h2 id="oe-counter-title">{t({ en: "Six stools at the counter, kept for whoever walks in.", fr: "Six tabourets au comptoir, gardés pour qui passe la porte.", ar: "ستة مقاعد على الكونتوار، محفوظة لكل من يدخل.", da: "ستة د الطابوريات ف الكونتوار، محضيين لأي واحد دخل." })}</h2>
          <p>{t({
            en: "They face the oven and they are never booked. Come at 17:30 or after 21:00 and one is usually free. The whole menu is served there, one plate at a time.",
            fr: "Ils font face au four et ne se réservent jamais. Venez à 17:30 ou après 21:00, il y en a généralement un de libre. Toute la carte y est servie, une assiette à la fois.",
            ar: "تواجه الفرن ولا تُحجز أبدًا. تعالَ عند 17:30 أو بعد 21:00 وغالبًا ستجد واحدًا شاغرًا. تُقدَّم هناك القائمة كاملة، طبقًا بعد طبق.",
            da: "قابلين الفران وعمرهم ما كيتحجزو. أجي مع 17:30 ولا من بعد 21:00 وغالبا تلقى واحد خاوي. المنيو كامل كيتقدّم تما، طبسيل بطبسيل.",
          })}</p>
        </div>
        <div className="oe-counter-list">
          <h3>{t({ en: "While you wait", fr: "En attendant", ar: "ريثما تنتظر", da: "وانت كتسنّى" })}</h3>
          <ul>
            {COCKTAILS.map(([name, note, price]) => (
              <li key={t(name)}><span>{t(name)}<small>{t(note)}</small></span><b><span className="oe-sr">$</span>{price}</b></li>
            ))}
          </ul>
          <Link className="oe-arrow" href={`${BASE}/menu#drinks`}>{t({ en: "The wine list", fr: "La carte des vins", ar: "قائمة النبيذ", da: "ليستة النبيذ" })}</Link>
        </div>
        <figure className="oe-counter-photo">
          <img src="/img/olive-ember/bar.webp" alt={t({ en: "Red wine being poured at the bar, shelves of bottles on an olive-green wall and a brass rail along the counter", fr: "Du vin rouge servi au bar, des étagères de bouteilles sur un mur vert olive et une rampe en laiton le long du comptoir", ar: "نبيذ أحمر يُسكب عند البار، ورفوف قوارير على جدار بلون الزيتون، ودرابزين نحاسي على طول الكونتوار", da: "نبيذ حمر كيتصب ف البار، رفوف ديال القراعي على حيط زيتوني، وحديدة ديال النحاس على طول الكونتوار" })} width={928} height={1152} loading="lazy" decoding="async" />
        </figure>
      </section>

      <section className="oe-source" aria-labelledby="oe-source-title">
        <div className="oe-source-head">
          <p className="oe-script">{t({ en: "the larder", fr: "le garde-manger", ar: "المؤونة", da: "الخزين" })}</p>
          <h2 id="oe-source-title">{t({ en: "Six suppliers. We can name the road each one is on.", fr: "Six fournisseurs. Nous pouvons nommer la route de chacun.", ar: "ستة موردين. ونعرف اسم الطريق الذي يقع عليه كل واحد منهم.", da: "ستة د الفورنيسورات. ونقدرو نقولو ليك سمية الطريق فين كاين كل واحد." })}</h2>
          <p>{t({
            en: "A wood oven hides nothing, so the shopping matters more than the cooking. Five of the six are a morning's drive away. The sixth is an olive grove we walk every November.",
            fr: "Un four à bois ne cache rien : les courses comptent plus que la cuisson. Cinq des six sont à une matinée de route. Le sixième est une oliveraie que nous parcourons chaque novembre.",
            ar: "فرن الحطب لا يُخفي شيئًا، لذا يهمّ التسوّق أكثر من الطهو. خمسة من الستة على بُعد صباحٍ واحد بالسيارة. والسادس بستان زيتون نتجوّل فيه كل نوفمبر.",
            da: "فران الحطب ما كيخبّي والو، داكشي علاش التقدية مهمة كثر من الطياب. خمسة من الستة بيناتنا وبيناهم صباح ديال الطريق. والسادس جنان ديال الزيتون كنتمشاو فيه كل نونبر.",
          })}</p>
          <figure className="oe-source-photo">
            <img src="/img/olive-ember/dessert.webp" alt={t({ en: "Olive oil cake with roasted figs and crème fraîche by candlelight", fr: "Gâteau à l’huile d’olive, figues rôties et crème fraîche à la lueur d’une bougie", ar: "كعكة زيت الزيتون مع التين المحمّص والقشدة على ضوء الشموع", da: "كيكة زيت الزيتون مع الكرموس المشوي والكريمة على ضو الشمعة" })} width={1200} height={1200} loading="lazy" decoding="async" />
            <figcaption className="oe-script">{t({ en: "the oil in the cake is the oil on the table", fr: "l’huile du gâteau est celle de la table", ar: "الزيت في الكعكة هو الزيت على المائدة", da: "الزيت اللي ف الكيكة هو اللي فوق الطابلة" })}</figcaption>
          </figure>
        </div>
        <table className="oe-ledger">
          <caption className="oe-sr">{t({ en: "Where the ingredients come from, with the distance from the restaurant", fr: "La provenance des ingrédients, avec la distance jusqu’au restaurant", ar: "مصدر المكوّنات، مع المسافة إلى المطعم", da: "منين كيجيو المكونات، مع المسافة حتى للريسطو" })}</caption>
          <thead><tr><th scope="col">{t({ en: "What", fr: "Quoi", ar: "ماذا", da: "شنو" })}</th><th scope="col">{t({ en: "From", fr: "Provenance", ar: "من أين", da: "منين" })}</th><th scope="col" className="oe-num">{t({ en: "Miles", fr: "Miles", ar: "ميل", da: "ميل" })}</th><th scope="col">{t({ en: "When", fr: "Quand", ar: "متى", da: "إمتى" })}</th></tr></thead>
          <tbody>
            {PRODUCERS.map((p) => (
              <tr key={p.what.en} style={{ ["--far" as string]: (Math.log(p.miles) / FAR).toFixed(3) }}>
                <th scope="row">{t(p.what)}</th>
                <td>{t(p.who)}<small>{t(p.where)}</small></td>
                <td className="oe-num">{num(p.miles)}</td>
                <td>{t(p.when)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan={4}>{t({ en: "The orange rule under each row is how far it travels to the kitchen.", fr: "Le trait orange sous chaque ligne indique la distance parcourue jusqu’à la cuisine.", ar: "يدلّ الخط البرتقالي تحت كل سطر على المسافة التي يقطعها حتى المطبخ.", da: "الخط البرتقالي اللي تحت كل سطر كيبيّن شحال كيقطع حتى للكوزينة." })}</td></tr></tfoot>
        </table>
      </section>

      <section className="oe-book" id="book" aria-labelledby="oe-book-title">
        <div className="oe-book-in">
          <div className="oe-book-copy">
            <p className="oe-script">{t({ en: "tuesday to sunday", fr: "du mardi au dimanche", ar: "من الثلاثاء إلى الأحد", da: "من التلات حتى للحد" })}</p>
            <h2 id="oe-book-title">{t({ en: "Hold a table.", fr: "Réservez une table.", ar: "احجز طاولتك.", da: "حجز طابلتك." })}</h2>
            <p>{t({
              en: <>For nine or more, <Link href={`${BASE}/private-dining`}>take the wine room</Link>.</>,
              fr: <>À partir de neuf, <Link href={`${BASE}/private-dining`}>prenez la salle des vins</Link>.</>,
              ar: <>لتسعة أشخاص أو أكثر، <Link href={`${BASE}/private-dining`}>احجزوا قاعة النبيذ</Link>.</>,
              da: <>إلا كنتو تسعة ولا كثر، <Link href={`${BASE}/private-dining`}>خوذو قاعة النبيذ</Link>.</>,
            })}</p>
          </div>
          <QuickBook />
        </div>
      </section>

      <section className="oe-find" id="find" aria-labelledby="oe-find-title">
        <div className="oe-find-info">
          <p className="oe-script">{t({ en: "find us", fr: "nous trouver", ar: "موقعنا", da: "فين كاينين" })}</p>
          <h2 id="oe-find-title">{t({ en: <>On the corner of Wythe Avenue and North 3rd.</>, fr: <>À l’angle de Wythe Avenue et de North 3rd.</>, ar: <>عند تقاطع جادة وايث والشارع الثالث الشمالي.</>, da: <>ف الكوان ديال شارع وايث ونورث ثيرد.</> })}</h2>
          <address>
            <bdi>{ADDRESS}</bdi><br />
            <a href={PHONE.href} dir="ltr">{PHONE.label}</a>
          </address>
          <h3>{t({ en: "Hours", fr: "Horaires", ar: "المواعيد", da: "الأوقات" })}</h3>
          <dl className="oe-hours-list">{HOURS.map(([d, h]) => <div key={d.en}><dt>{t(d)}</dt><dd>{h === "closed" ? t(CLOSED) : <span dir="ltr">{h}</span>}</dd></div>)}</dl>
          <h3>{t({ en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" })}</h3>
          <ul className="oe-transit">
            {TRANSIT.map((x) => <li key={x.stop}><b>{t(x.line)}</b><span>{x.stop}</span><small>{t(x.walk)}</small></li>)}
          </ul>
          <p className="oe-find-note">{t({ en: <>Step-free from the street. Citi Bike dock on the corner. Street parking only.</>, fr: <>Accès de plain-pied depuis la rue. Station Citi Bike au coin. Stationnement dans la rue uniquement.</>, ar: <>دخول بلا درج من الشارع. محطة <bdi>Citi Bike</bdi> عند الزاوية. الوقوف في الشارع فقط.</>, da: <>الدخلة بلا دروج من الزنقة. محطة <bdi>Citi Bike</bdi> ف الكوان. الباركينگ غير ف الزنقة.</> })}</p>
          <Link className="oe-arrow" href={`${BASE}/visit`}>{t({ en: "Directions, accessibility and questions", fr: "Accès, accessibilité et questions", ar: "الاتجاهات وتسهيلات الوصول والأسئلة", da: "الطريق، الولوجية والأسئلة" })}</Link>
        </div>
        <div className="oe-find-visual">
          <figure className="oe-find-photo">
            <img src="/img/olive-ember/exterior.webp" alt={t({ en: "The restaurant at dusk: a brick corner building with dark awnings, warm light and full tables behind the windows, wet pavement outside", fr: "Le restaurant au crépuscule : un immeuble d’angle en brique aux stores sombres, une lumière chaude et des tables pleines derrière les vitres, le trottoir mouillé devant", ar: "المطعم عند الغسق: مبنى زاوية من الطوب بمظلات داكنة، وضوء دافئ وطاولات ممتلئة خلف النوافذ، ورصيف مبلّل في الخارج", da: "الريسطو مع المغرب: بني ديال الياجور ف الكوان بستورات كحلين، ضو دافي وطوابل عامرين مور الشراجم، والطروطوار فازگ برا" })} width={1264} height={848} loading="lazy" decoding="async" />
            <figcaption>{t({ en: "The corner, a little after six", fr: "Le coin de rue, un peu après six heures", ar: "الزاوية، بعد السادسة بقليل", da: "الكوان، شوية من بعد الستة" })}</figcaption>
          </figure>
          <StreetMap />
        </div>
      </section>
    </>
  );
}
