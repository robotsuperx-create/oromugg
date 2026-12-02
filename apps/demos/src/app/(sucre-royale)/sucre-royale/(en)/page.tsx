import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Art } from "../Art";
import { Cartel } from "../Cartel";
import { ADDRESS, BASE, DAY, FLAVOURS, MAKING, NAME } from "../data";
import { Film } from "../Film";
import { I18N } from "../i18n";
import { OpenNow } from "../ui";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t, money } = await getI18n(I18N);
  const ld = { "@context": "https://schema.org", "@type": "Bakery", name: NAME, url: BASE, address: ADDRESS, servesCuisine: "Pâtisserie", openingHours: "Tu-Su 08:30-19:30" };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="sr-hero" aria-labelledby="hero-title">
        <div className="sr-hero-media">
          <Film alt={t({ en: "La Couronne, a raspberry-glazed entremets, alone on a marble plinth in a red gallery", fr: "La Couronne, un entremets glacé framboise, seul sur un socle de marbre dans une galerie rouge", ar: "La Couronne، أنتروميه بتلبيسة التوت، وحيدة على قاعدة رخامية في قاعة حمراء", da: "La Couronne، أنتروميه بگلاساج الفرامبواز، بوحدها فوق قاعدة ديال الرخام ف صالة حمرا" })} />
        </div>
        <div className="sr-hero-in">
          <h1 id="hero-title" className="sr-h1">
            <span className="sr-ban">{t({ en: "Do not touch the art.", fr: "Ne touchez pas aux œuvres.", ar: "لا تلمس العمل الفني.", da: "ما تقيسش التحفة." })}</span>
            {" "}
            <span className="sr-eat">{t({ en: "Eat it.", fr: "Mangez-les.", ar: "كُلْه.", da: "كولها." })}</span>
          </h1>
          <p className="sr-lead">{t({
            en: "Sucré Royale makes macarons, entremets and croissants upstairs every morning, and shows them downstairs one to a plinth, lit like sculpture. Unlike a museum, everything here leaves with you.",
            fr: "Sucré Royale fait ses macarons, entremets et croissants à l’étage chaque matin, et les montre en bas, un par socle, éclairés comme des sculptures. Contrairement au musée, tout ici repart avec vous.",
            ar: "تصنع Sucré Royale الماكرون والأنتروميه والكرواسون في الطابق العلوي كل صباح، وتعرضها في الأسفل قطعةً على كل قاعدة، مضاءة كالمنحوتات. وعلى خلاف المتحف، كل ما هنا يخرج معك.",
            da: "Sucré Royale كتصاوب الماكرون والأنتروميه والكرواسون الفوق كل صباح، وكتعرضهم لتحت، كل قطعة فوق قاعدة، مضويين بحال المنحوتات. وماشي بحال المتحف، كلشي هنا كيخرج معاك.",
          })}</p>
          <div className="sr-row">
            <Link className="sr-btn" href={`${BASE}/box`}>{t({ en: "Build a box of macarons", fr: "Composer un écrin de macarons", ar: "ركّب علبة ماكرون", da: "ركّب علبة ديال الماكرون" })}</Link>
            <Link className="sr-btn sr-btn-ghost" href={`${BASE}/cakes`}>{t({ en: "Order a celebration cake", fr: "Commander un gâteau de fête", ar: "اطلب كعكة احتفال", da: "طلب گاطو ديال الحفلة" })}</Link>
          </div>
        </div>
        <Cartel code="couronne" className="sr-hero-cartel" />
      </section>

      <section className="sr-day" aria-labelledby="day-title">
        <div className="sr-wrap sr-day-in">
          <h2 id="day-title">{t({ en: "Before the doors open", fr: "Avant l’ouverture", ar: "قبل أن تُفتح الأبواب", da: "قبل ما يتحلّو البيبان" })}</h2>
          <ol className="sr-day-list">
            {DAY.map((d) => <li key={d.at}><time dir="ltr">{d.at}</time><span>{t(d.text)}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="sr-void" id="void" aria-labelledby="void-title">
        <div className="sr-void-track">
        <div className="sr-void-stage">
          <div className="sr-void-pan" dir="ltr">
            <Art id="s02" alt={t({ en: "Macarons in five colours floating in an arc across a black void", fr: "Des macarons de cinq couleurs flottant en arc dans un vide noir", ar: "ماكرون بخمسة ألوان يطفو في قوس عبر فراغ أسود", da: "ماكرون بخمسة د الألوان طايرين ف قوس وسط فراغ كحل" })} sizes="(max-width: 760px) 260vw, 160vw" />
          </div>
          <div className="sr-void-copy">
            <h2 id="void-title">{t({ en: "The Void", fr: "Le Vide", ar: "الفراغ", da: "الفراغ" })}</h2>
            <p>{t({ en: "Five flavours, held in the dark so that nothing else competes with them.", fr: "Cinq parfums, tenus dans le noir pour que rien ne leur fasse concurrence.", ar: "خمس نكهات، معلّقة في العتمة كي لا ينافسها شيء.", da: "خمسة د النكهات، معلّقين ف الظلام باش حتى حاجة ما تنافسهم." })}</p>
          </div>
        </div>
        </div>
        <div className="sr-wrap sr-void-after">
          <ul className="sr-swatches">
            {FLAVOURS.map((f) => (
              <li key={f.code} style={{ ["--shell" as string]: f.shell, ["--fill" as string]: f.fill }}>
                <span className="sr-mac sr-mac-lg" aria-hidden="true" />
                <b>{t(f.name)}</b>
                <span>{t(f.medium)}</span>
              </li>
            ))}
          </ul>
          <div className="sr-void-cta">
            <p>{t({ en: "Boxes of six, twelve or twenty-four, filled in the order you choose.", fr: "Écrins de six, douze ou vingt-quatre, garnis dans l’ordre que vous choisissez.", ar: "علب من ست أو اثنتي عشرة أو أربع وعشرين، تُملأ بالترتيب الذي تختاره.", da: "علب ديال ستة، تناش ولا ربعة وعشرين، معمّرين بالترتيب اللي بغيتي." })}</p>
            <Link className="sr-btn" href={`${BASE}/box`}>{t({ en: "Build a box", fr: "Composer un écrin", ar: "ركّب علبتك", da: "ركّب العلبة ديالك" })}</Link>
          </div>
        </div>
      </section>

      <section className="sr-vitrines" id="vitrines" aria-labelledby="vitrines-title">
        <div className="sr-wrap">
          <div className="sr-sec-head">
            <h2 id="vitrines-title">{t({ en: "The Vitrines", fr: "Les Vitrines", ar: "الواجهات", da: "الڤيترينات" })}</h2>
            <p>{t({ en: "Each piece spends exactly one day behind glass. The labels say what is inside; the button is the part a museum would never allow.", fr: "Chaque pièce passe exactement un jour derrière la vitre. Les cartels disent ce qu’il y a dedans ; le bouton est ce qu’aucun musée ne permettrait.", ar: "تقضي كل قطعة يومًا واحدًا بالضبط خلف الزجاج. تقول البطاقات ما في داخلها، والزرّ هو ما لا يسمح به أي متحف.", da: "كل قطعة كدوز نهار واحد بالضبط ورا الزاج. البطاقات كتقول شنو داخلها، والبوطونة هي الحاجة اللي حتى متحف ما يسمح بيها." })}</p>
          </div>
          <div className="sr-hang">
            <figure className="sr-work sr-work-a">
              <div className="sr-frame sr-r45"><Art id="s03" alt={t({ en: "Strata, a twelve-layer gâteau, cut face forward inside a glass case", fr: "Strata, un gâteau de douze couches, la coupe face à nous dans une vitrine", ar: "Strata، كعكة من اثنتي عشرة طبقة، وجهها المقطوع نحونا داخل واجهة زجاجية", da: "Strata، گاطو ديال تناش الطبقة، الوجه المقطوع ديالو قدامنا وسط ڤيترينة" })} sizes="(max-width: 760px) 92vw, 40vw" /></div>
              <figcaption><Cartel code="strata" also="strata-slice" /></figcaption>
            </figure>
            <figure className="sr-work sr-work-b">
              <div className="sr-frame sr-r34"><Art id="s04" alt={t({ en: "A croissant under a glass bell jar, shown like a relic", fr: "Un croissant sous cloche, montré comme une relique", ar: "كرواسون تحت ناقوس زجاجي، معروض كأنه أثر نفيس", da: "كرواسون تحت قبّة ديال الزاج، معروض بحال شي أثر غالي" })} sizes="(max-width: 760px) 92vw, 30vw" /></div>
              <figcaption><Cartel code="croissant" also="croissants-6" /></figcaption>
            </figure>
            <figure className="sr-work sr-work-c">
              <div className="sr-frame sr-r11"><Art id="s05" alt={t({ en: "Sphère Noire, a mirror-glossed chocolate sphere with a gold band", fr: "Sphère Noire, une sphère de chocolat brillante cerclée d’or", ar: "Sphère Noire، كرة شوكولاتة لامعة كالمرآة بحزام ذهبي", da: "Sphère Noire، كورة ديال الشوكولا لامعة بحال المراية بحزام ذهبي" })} sizes="(max-width: 760px) 92vw, 30vw" /></div>
              <figcaption><Cartel code="sphere" /></figcaption>
            </figure>
          </div>
          <p className="sr-more"><Link className="sr-link" href={`${BASE}/collection`}>{t({ en: "Walk through the whole collection", fr: "Parcourir toute la collection", ar: "تجوّل في المجموعة كاملة", da: "دور ف المجموعة كاملة" })}</Link></p>
        </div>
      </section>

      <section className="sr-atelier" id="atelier" aria-labelledby="atelier-title">
        <div className="sr-wrap sr-atelier-in">
          <div className="sr-atelier-media"><Art id="s06t" alt={t({ en: "A pastry chef's hands laying gold leaf on a glazed entremets with brass tweezers", fr: "Les mains d’un pâtissier posant de la feuille d’or sur un entremets glacé, à la pince en laiton", ar: "يدا حلواني تضعان ورق الذهب على أنتروميه ملبّس بملقط نحاسي", da: "اليدين ديال الحلواني كيحطّو ورقة الذهب فوق أنتروميه بپانس ديال النحاس" })} sizes="(max-width: 860px) 100vw, 40vw" pos="50% 60%" /></div>
          <div className="sr-atelier-text">
          <div className="sr-sec-head">
            <h2 id="atelier-title">{t({ en: "The Atelier", fr: "L’Atelier", ar: "المشغل", da: "الأتولييه" })}</h2>
            <p>{t({ en: "Three days for one dome of La Couronne. This is what happens upstairs while the salon is closed.", fr: "Trois jours pour un dôme de La Couronne. Voici ce qui se passe à l’étage pendant que le salon est fermé.", ar: "ثلاثة أيام لقبّة واحدة من La Couronne. هذا ما يحدث في الطابق العلوي بينما الصالون مغلق.", da: "تلت إيام لقبّة وحدة ديال La Couronne. هادشي اللي كيوقع الفوق ملي الصالون مسدود." })}</p>
          </div>
          <ol className="sr-making">
            {MAKING.map((m) => (
              <li key={m.day.en}>
                <p className="sr-making-day">{t(m.day)}</p>
                <h3>{t(m.title)}</h3>
                <p>{t(m.text)}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      <section className="sr-doors" aria-labelledby="doors-title">
        <div className="sr-wrap">
          <h2 id="doors-title" className="sr-doors-h">{t({ en: "Take one home", fr: "Emportez-en une", ar: "خذ واحدة إلى البيت", da: "دّي وحدة للدار" })}</h2>
          <div className="sr-doors-grid">
            <Link className="sr-door" href={`${BASE}/box`}>
              <span className="sr-door-img sr-r45"><Art id="s07" alt="" sizes="(max-width: 760px) 92vw, 46vw" /></span>
              <span className="sr-door-title">{t({ en: "Build a box", fr: "Composer un écrin", ar: "ركّب علبتك", da: "ركّب العلبة ديالك" })}</span>
              <span className="sr-door-line">{t({ en: `Six, twelve or twenty-four macarons in a lacquered box, from ${money(19, "EUR", { maximumFractionDigits: 0 })}.`, fr: `Six, douze ou vingt-quatre macarons dans un écrin laqué, dès ${money(19, "EUR", { maximumFractionDigits: 0 })}.`, ar: `ست أو اثنتا عشرة أو أربع وعشرون ماكرون في علبة مطليّة، ابتداءً من ${money(19, "EUR", { maximumFractionDigits: 0 })}.`, da: `ستة، تناش ولا ربعة وعشرين ماكرون ف علبة مدهونة، من ${money(19, "EUR", { maximumFractionDigits: 0 })}.` })}</span>
            </Link>
            <Link className="sr-door" href={`${BASE}/cakes`}>
              <span className="sr-door-img sr-r45"><Art id="s08" alt="" sizes="(max-width: 760px) 92vw, 46vw" pos="50% 40%" /></span>
              <span className="sr-door-title">{t({ en: "Order a celebration cake", fr: "Commander un gâteau de fête", ar: "اطلب كعكة احتفال", da: "طلب گاطو ديال الحفلة" })}</span>
              <span className="sr-door-line">{t({ en: "From six servings to eighty, with a chocolate plaque in your own words.", fr: "De six à quatre-vingts parts, avec une plaque en chocolat à vos mots.", ar: "من ست حصص إلى ثمانين، مع لوحة شوكولاتة بكلماتك.", da: "من ستة د الطراف حتى لتمانين، مع لوحة ديال الشوكولا بالكلام ديالك." })}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sr-salon" aria-labelledby="salon-title">
        <div className="sr-salon-media"><Art id="s09" alt={t({ en: "The salon at night: red lacquer, a marble counter and five lit vitrines", fr: "Le salon la nuit : laque rouge, comptoir de marbre et cinq vitrines éclairées", ar: "الصالون ليلًا: طلاء أحمر لامع، ومنضدة رخامية، وخمس واجهات مضاءة", da: "الصالون ف الليل: دهان حمر لامع، كونطوار ديال الرخام، وخمسة د الڤيترينات مضويين" })} sizes="100vw" /></div>
        <div className="sr-wrap sr-salon-in">
          <h2 id="salon-title">{t({ en: "The Salon", fr: "Le Salon", ar: "الصالون", da: "الصالون" })}</h2>
          <p className="sr-salon-addr"><bdi>{ADDRESS}</bdi></p>
          <p>{t({ en: "Tuesday to Sunday, 8:30 to 19:30. Twelve tables for tea, and the counter for everything else.", fr: "Du mardi au dimanche, de 8 h 30 à 19 h 30. Douze tables pour le thé, et le comptoir pour tout le reste.", ar: "من الثلاثاء إلى الأحد، من 8:30 إلى 19:30. اثنتا عشرة طاولة للشاي، والمنضدة لكل ما عدا ذلك.", da: "من الثلاثاء حتى للحد، من 8:30 حتى ل 19:30. تناش طبلة ديال أتاي، والكونطوار لكلشي آخر." })}</p>
          <OpenNow />
          <div className="sr-row">
            <Link className="sr-btn" href={`${BASE}/visit#table`}>{t({ en: "Reserve a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طبلة" })}</Link>
            <Link className="sr-btn sr-btn-ghost" href={`${BASE}/visit`}>{t({ en: "Hours and directions", fr: "Horaires et accès", ar: "المواعيد والاتجاهات", da: "الأوقات وكيفاش تجي" })}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
