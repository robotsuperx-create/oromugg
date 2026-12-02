import Link from "@/kit/i18n/client";
import { Words } from "@/kit/cine";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Pic } from "../Art";
import { BundleBuilder } from "../Bundle";
import { BASE, COPY, NAME, PRODUCTS } from "../data";
import { FitFinder } from "../Fit";
import { HeroMedia } from "../Hero";
import { I18N } from "../i18n";
import { Orbit } from "../Orbit";
import { SnapToy } from "../Snap";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t, money } = await getI18n(I18N);
  const ld = {
    "@context": "https://schema.org", "@type": "Store", name: NAME, url: BASE,
    description: "Magnetic phone accessories: cases, chargers, power banks, earbuds, mounts, lenses and cables.",
    makesOffer: PRODUCTS.map((p) => ({ "@type": "Offer", price: p.price, priceCurrency: "EUR", itemOffered: { "@type": "Product", name: `Orbix ${p.name}` } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="ox-hero" aria-labelledby="hero-title">
        <HeroMedia alt={t({ en: "A phone in a translucent blue case floats in a blue void, ringed by its charger, power bank, earbuds, cable and lenses", fr: "Un téléphone dans une coque bleue translucide flotte dans un vide bleu, entouré de son chargeur, sa batterie, ses écouteurs, son câble et ses objectifs", ar: "هاتف في غطاء أزرق شفاف يطفو في فراغ أزرق، يدور حوله الشاحن والبطارية والسماعات والكابل والعدسات", da: "تيليفون فكوك زرق شفاف طاير فواحد الفراغ زرق، ودايرين بيه الشارجور، الباور بانك، السماعات، الكابل والعدسات" })} />
        <div className="ox-hero-in">
          <h1 id="hero-title" className="ox-h1">
            {t({
              en: <><Words text="Everything orbits" /> <Words text="your phone" delay={2} /></>,
              fr: <><Words text="Tout gravite" /> <Words text="autour de votre téléphone" delay={2} /></>,
              ar: <><Words text="كل شيء يدور" /> <Words text="حول هاتفك" delay={3} /></>,
              da: <><Words text="كلشي كيدور" /> <Words text="على تيليفونك" delay={2} /></>,
            })}
            <span className="ox-stop" aria-hidden="true"><span /></span>
          </h1>
          <p className="ox-lead" data-enter style={{ ["--i" as string]: 2 }}>
            {t({
              en: "Cases, chargers, power, sound, mounts and lenses that find your phone by magnet. Tell us which phone you have and the whole range says what fits.",
              fr: "Coques, chargeurs, batteries, son, supports et objectifs qui trouvent votre téléphone par aimant. Dites-nous lequel vous avez : toute la gamme vous dit ce qui lui va.",
              ar: "أغطية وشواحن وطاقة وصوت وحوامل وعدسات تجد هاتفك بالمغناطيس. أخبرنا بهاتفك وستخبرك المجموعة كلها بما يناسبه.",
              da: "كوكات، شارجورات، باتري، صوت، حوامل وعدسات كيلقاو تيليفونك بالمغناطيس. قول لينا شنو عندك والحوايج كاملين غادي يقولو ليك شنو كيجي معاه.",
            })}
          </p>
          <div className="ox-row" data-enter style={{ ["--i" as string]: 3 }}>
            <Link className="ox-btn" href={`${BASE}#fit`} data-magnetic>{t(COPY.fit)}</Link>
            <Link className="ox-btn ox-btn-ghost" href={`${BASE}/shop`} data-magnetic>{t({ en: "Shop everything", fr: "Toute la boutique", ar: "تسوّق كل شيء", da: "شوف كلشي" })}</Link>
          </div>
        </div>
      </section>

      <Orbit />

      <section className="ox-snap" id="snap" aria-labelledby="snap-title">
        <div className="ox-snap-banner">
          <Pic id="s02" alt={t({ en: "Macro: a blue charging disc hovering millimetres from the magnet ring on the back of a case, iron dust drawing the field between them", fr: "Macro : un disque de charge bleu à quelques millimètres de l’anneau d’aimants d’une coque, la limaille dessinant le champ entre eux", ar: "صورة مقرّبة: قرص شحن أزرق على بعد ملليمترات من حلقة المغناطيس خلف الغطاء، وبرادة الحديد ترسم المجال بينهما", da: "تصويرة من قريب: بلاكة شارج زرقا قريبة بمليمترات من حلقة المغناطيس فظهر الكوك، والبرادة كترسم المجال بيناتهم" })} sizes="100vw" />
          <div className="ox-snap-copy">
            <h2 id="snap-title">{t({ en: "It lines itself up.", fr: "Il s’aligne tout seul.", ar: "يضبط نفسه بنفسه.", da: "كيصفّ راسو بوحدو." })}</h2>
            <p>{t({
              en: "Thirty-six magnets in a ring pull the coils dead centre. No hunting for the sweet spot at night, no phone sliding off the pad, 15 W the moment it lands.",
              fr: "Trente-six aimants en anneau centrent les bobines au millimètre. Plus besoin de chercher le bon endroit la nuit, plus de téléphone qui glisse : 15 W dès qu’il se pose.",
              ar: "ستة وثلاثون مغناطيسًا في حلقة تشدّ الملفات إلى المنتصف تمامًا. لا بحث عن الموضع الصحيح ليلًا، ولا هاتف ينزلق عن القاعدة، و15 واط لحظة التصاقه.",
              da: "ستة وتلاتين مغناطيس فحلقة كيجبدو البوبينات للوسط نيشان. ما بقيتيش تقلّب على البلاصة فالليل، والتيليفون ما بقاش كيزلق، و15 W غير يتلصق.",
            })}</p>
          </div>
        </div>
        <div className="ox-wrap ox-snap-play">
          <div className="ox-snap-say">
            <h3>{t({ en: "Try it with your thumb.", fr: "Essayez du bout du doigt.", ar: "جرّبه بإبهامك.", da: "جرّبو بصبعك." })}</h3>
            <p>{t({ en: "Drag the Puck towards the coil on the phone. Somewhere around two centimetres away, the magnet takes over.", fr: "Faites glisser le Puck vers la bobine du téléphone. À deux centimètres environ, l’aimant prend le relais.", ar: "اسحب Puck نحو الملف على الهاتف. على بعد سنتيمترين تقريبًا يتولى المغناطيس الأمر.", da: "جرّ Puck للبوبينة اللي فالتيليفون. تقريبًا على جوج سنتيمترات، المغناطيس هو اللي كيكمّل." })}</p>
          </div>
          <SnapToy />
        </div>
      </section>

      <section className="ox-fitsec" id="fit" aria-labelledby="fit-title">
        <div className="ox-wrap">
          <header className="ox-sechead">
            <h2 id="fit-title">{t({ en: "Tell us your phone. Everything else follows.", fr: "Dites-nous votre téléphone. Le reste suit.", ar: "أخبرنا بهاتفك، والباقي يتبع.", da: "قول لينا شنو التيليفون ديالك، والباقي ساهل." })}</h2>
            <p>{t({ en: "Cases are cut per model. Chargers and mounts need magnets, built in or added. Lenses need a camera that fits the clip. We check all of it for you.", fr: "Les coques sont taillées par modèle. Chargeurs et supports demandent des aimants, intégrés ou ajoutés. Les objectifs, un appareil photo à la taille de la pince. Nous vérifions tout pour vous.", ar: "الأغطية تُفصَّل لكل طراز. الشواحن والحوامل تحتاج مغناطيسًا، مدمجًا أو مضافًا. والعدسات تحتاج كاميرا تناسب المشبك. نتحقق من كل ذلك عنك.", da: "الكوكات كيتفصّلو على كل موديل. الشارجورات والحوامل خاصهم المغناطيس، من الأصل ولا مزيود. والعدسات خاصهم كاميرا قدّ الملقاط. حنا كنشوفو هادشي كامل فبلاصتك." })}</p>
          </header>
          <FitFinder />
        </div>
      </section>

      <section className="ox-bundlesec" id="bundle" aria-labelledby="bundle-title">
        <div className="ox-wrap">
          <header className="ox-sechead">
            <h2 id="bundle-title">{t({ en: "Build an orbit.", fr: "Composez votre orbite.", ar: "كوّن مدارك.", da: "دير المدار ديالك." })}</h2>
            <p>{t({ en: "Three different pieces take 10% off the whole bag. Five take 20%. The discount is applied in the bag, automatically.", fr: "Trois pièces différentes : 10 % sur tout le panier. Cinq : 20 %. La remise s’applique d’elle-même dans le panier.", ar: "ثلاث قطع مختلفة تمنحك 10% على السلة كلها، وخمس قطع 20%. يُطبَّق الخصم تلقائيًا في السلة.", da: "تلاتة ديال الحوايج مختالفين كيعطيوك 10% على الباني كامل، وخمسة 20%. التخفيض كيتحسب بوحدو فالباني." })}</p>
          </header>
          <BundleBuilder />
        </div>
      </section>

      <section className="ox-holds" aria-labelledby="holds-title">
        <div className="ox-wrap">
          <h2 id="holds-title" className="ox-holds-title">{t({ en: "Where it holds.", fr: "Là où ça tient.", ar: "حيث يثبت.", da: "فين كيشد." })}</h2>
          <div className="ox-holds-grid">
            <figure className="ox-hold ox-hold-car">
              <Pic id="s07" alt={t(PRODUCTS[4].alt)} sizes="(max-width: 860px) 100vw, 66vw" />
              <figcaption><b>{t({ en: "In the car", fr: "En voiture", ar: "في السيارة", da: "فالطوموبيل" })}</b> {t({ en: "Arm on the vent: the map stays where your eyes already are.", fr: "Arm sur l’aération : la carte reste là où vos yeux sont déjà.", ar: "Arm على فتحة التهوية: تبقى الخريطة حيث عيناك أصلًا.", da: "Arm على الهوا: الخريطة كتبقى فين عينيك ديجا." })}</figcaption>
            </figure>
            <figure className="ox-hold ox-hold-desk">
              <Pic id="s10" alt={t({ en: "A phone on a silver magnetic arm clamped to a wooden desk in morning light, a blue charging disc beside it", fr: "Un téléphone sur un bras magnétique argenté fixé à un bureau en bois, dans la lumière du matin, un disque de charge bleu à côté", ar: "هاتف على ذراع مغناطيسية فضية مثبتة على مكتب خشبي في ضوء الصباح، وبجانبه قرص شحن أزرق", da: "تيليفون على دراع مغناطيسي فضي مشدود فمكتب ديال الخشب مع ضو الصباح، وحداه بلاكة شارج زرقا" })} sizes="(max-width: 860px) 100vw, 33vw" />
              <figcaption><b>{t({ en: "On the desk", fr: "Au bureau", ar: "على المكتب", da: "فالمكتب" })}</b> {t({ en: "Calls at eye height, Puck within reach.", fr: "Les appels à hauteur des yeux, Puck à portée de main.", ar: "المكالمات بمستوى العين، وPuck في المتناول.", da: "العيطات قدّ عينيك، وPuck قريب ليك." })}</figcaption>
            </figure>
            <figure className="ox-hold ox-hold-street">
              <Pic id="s05" alt={t(PRODUCTS[2].alt)} sizes="(max-width: 860px) 100vw, 33vw" />
              <figcaption><b>{t({ en: "Out late", fr: "Tard le soir", ar: "حتى وقت متأخر", da: "حتى لعشية" })}</b> {t({ en: "Brick on the back, two charges in reserve.", fr: "Brick au dos, deux recharges en réserve.", ar: "Brick على الظهر، وشحنتان احتياطيتان.", da: "Brick فالظهر، وجوج شارجات فالاحتياط." })}</figcaption>
            </figure>
            <div className="ox-hold-note">
              <p>{t({ en: "Every Orbix piece is drop-tested, cable-bent and heat-checked in batches before it ships, and covered for two years after.", fr: "Chaque pièce Orbix est testée en chute, en flexion et en chauffe, par lots, avant expédition, puis garantie deux ans.", ar: "كل قطعة من Orbix تُختبر على السقوط والانثناء والحرارة على دفعات قبل الشحن، ومضمونة لسنتين بعدها.", da: "كل حاجة من Orbix كتجرّب على الطيحة، التلويّة والسخانة قبل ما تتصيفط، ومضمونة عامين من بعد." })}</p>
              <Link href={`${BASE}/contact#faq`} className="ox-textlink">{t({ en: "Warranty and returns", fr: "Garantie et retours", ar: "الضمان والإرجاع", da: "الضمانة والرجوع" })}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ox-cord" aria-labelledby="cord-title">
        <Pic id="s09" alt={t(PRODUCTS[6].alt)} sizes="100vw" />
        <div className="ox-cord-copy">
          <h2 id="cord-title">{t({ en: "One cable, 30,000 bends.", fr: "Un câble, 30 000 flexions.", ar: "كابل واحد، 30,000 انثناءة.", da: "كابل واحد، 30,000 تلويّة." })}</h2>
          <p>{t({ en: <>Cord is braided into an aluminium sleeve, so it stops fraying where cables always fray. 1 m or 2 m, from {money(19, "EUR", { maximumFractionDigits: 0 })}.</>, fr: <>Cord est tressé jusque dans un manchon d’aluminium : il ne s’effiloche plus là où tous les câbles cèdent. 1 m ou 2 m, dès {money(19, "EUR", { maximumFractionDigits: 0 })}.</>, ar: <>Cord مضفور حتى غلاف من الألمنيوم، فلا يتمزق حيث تتمزق الكوابل دائمًا. 1 م أو 2 م، ابتداءً من {money(19, "EUR", { maximumFractionDigits: 0 })}.</>, da: <>Cord مضفور حتى لغلاف ديال الألومينيوم، ما بقاش كيتقطع فين ديما كيتقطعو الكابلات. 1 م ولا 2 م، من {money(19, "EUR", { maximumFractionDigits: 0 })}.</> })}</p>
          <Link href={`${BASE}/shop/cord`} className="ox-btn" data-magnetic>{t({ en: "See Cord", fr: "Voir Cord", ar: "شاهد Cord", da: "شوف Cord" })}</Link>
        </div>
      </section>

      <p className="ox-terms-strip">{t(COPY.freeShip)}</p>
    </>
  );
}
