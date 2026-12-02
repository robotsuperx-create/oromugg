import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, MODELS, NAME, PAINTS, SHOWROOMS, W } from "../data";
import { HeroFilm, Wordmark } from "../Hero";
import { I18N } from "../i18n";
import { Lines } from "../Lines";
import { Figure, Photo } from "../parts";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t, money } = await getI18n(I18N);
  const eur = (v: number) => money(v, "EUR", { maximumFractionDigits: 0 });
  const ld = { "@context": "https://schema.org", "@type": "AutoDealer", name: NAME, url: BASE, address: SHOWROOMS.map((s) => s.lines.join(", ")) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* 1. the film: light travelling along the Kestrel */}
      <section className="vm-hero" aria-labelledby="vm-hero-title">
        <HeroFilm label={t({ en: "A Kestrel GT in a dark showroom as a single strip of light travels along its shoulder", fr: "Une Kestrel GT dans un showroom sombre, une bande de lumière glissant le long de son épaule", ar: "كيستريل GT في صالة عرض مظلمة وشريط ضوء واحد ينساب على طول كتفها", da: "Kestrel GT ف صالة مضلمة، وخيط ديال الضو كيدوز على طول الكتف ديالها" })} />
        <div className="vm-hero-copy">
          <h1 id="vm-hero-title">{t({ en: "Three cars, drawn in light.", fr: "Trois voitures, dessinées par la lumière.", ar: "ثلاث سيارات، مرسومة بالضوء.", da: "تلاتة ديال الطوموبيلات، مرسومين بالضو." })}</h1>
          <div className="vm-hero-side">
          <p>{t({
            en: "The Kestrel GT, the Strata and the all-electric Nocturne. Configure yours here, then drive it after dark from Geneva, Munich or Milan.",
            fr: "La Kestrel GT, la Strata et la Nocturne 100 % électrique. Configurez la vôtre ici, puis conduisez-la de nuit au départ de Genève, Munich ou Milan.",
            ar: "كيستريل GT وستراتا ونوكتورن الكهربائية بالكامل. هيّئ سيارتك هنا، ثم قُدها بعد حلول الظلام انطلاقًا من جنيف أو ميونخ أو ميلانو.",
            da: "Kestrel GT، Strata وNocturne الكهربائية. ركّب ديالك هنا، ومن بعد سوقها ف الليل من جنيف، ميونيخ ولا ميلانو.",
          })}</p>
          <div className="vm-actions">
            <Link className="vm-btn" href={`${BASE}/configure`}>{t(W.configureCar)}</Link>
            <Link className="vm-btn vm-btn-ghost" href={`${BASE}/test-drive`}>{t(W.bookDrive)}</Link>
          </div>
          </div>
        </div>
      </section>

      {/* 2. the line, drawn by the scroll */}
      <Lines />

      {/* 3. the three cars */}
      <section className="vm-range" aria-labelledby="vm-range-title">
        <h2 id="vm-range-title" className="vm-sr">{t({ en: "The range", fr: "La gamme", ar: "التشكيلة", da: "الموديلات" })}</h2>
        {MODELS.map((m) => (
          <article key={m.id} className="vm-plate" data-model={m.id}>
            <Link href={`${BASE}/models/${m.id}`} className="vm-plate-media" tabIndex={-1} aria-hidden="true">
              <Photo id={m.hero} alt="" sizes="(max-width: 860px) 100vw, 64vw" />
            </Link>
            <div className="vm-plate-body">
              <p className="vm-plate-kind">{t(m.kind)}</p>
              <h3 className="vm-plate-name" dir="ltr"><Link href={`${BASE}/models/${m.id}`}>{m.name}</Link></h3>
              <p className="vm-plate-line">{t(m.line)}</p>
              <dl className="vm-figs">
                {m.figures.map((f) => <Figure key={f.unit + f.v} v={f.v} unit={f.unit} label={t(f.label)} />)}
              </dl>
              <p className="vm-plate-price">{t(W.from)} <b>{eur(m.price)}</b></p>
              <div className="vm-actions">
                <Link className="vm-btn vm-btn-sm" href={`${BASE}/configure?model=${m.id}`}>{t({ en: `Configure the ${m.short}`, fr: `Configurer la ${m.short}`, ar: `هيّئ ${m.short}`, da: `ركّب ${m.short}` })}</Link>
                <Link className="vm-link" href={`${BASE}/models/${m.id}`}>{t({ en: "See the car", fr: "Voir la voiture", ar: "شاهد السيارة", da: "شوف الطوموبيل" })}</Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* 4. cinemascope: the letterbox closes as the lineup scrolls past */}
      <section className="vm-scope" aria-labelledby="vm-scope-title">
        <div className="vm-scope-frame">
          <Photo id="s08" alt={t({ en: "The Kestrel GT, Strata and Nocturne side by side, each under its own light bar", fr: "La Kestrel GT, la Strata et la Nocturne côte à côte, chacune sous sa propre barre de lumière", ar: "كيستريل GT وستراتا ونوكتورن جنبًا إلى جنب، كل منها تحت قضيب ضوء خاص بها", da: "Kestrel GT، Strata وNocturne حدا بعضياتهم، كل وحدة تحت البارة ديال الضو ديالها" })} />
        </div>
        <div className="vm-scope-copy">
          <h2 id="vm-scope-title">{t({ en: "One light above each car. Nothing else in the room.", fr: "Une lumière au-dessus de chaque voiture. Rien d’autre dans la pièce.", ar: "ضوء واحد فوق كل سيارة. ولا شيء آخر في القاعة.", da: "ضو واحد فوق كل طوموبيل. والو آخر ف الصالة." })}</h2>
          <p>{t({
            en: "Our showrooms have black walls and a mirror floor. Each car stands under a single bar of light, the same way it was shaped in the studio, so you see its line before its badge or its price.",
            fr: "Nos showrooms ont des murs noirs et un sol miroir. Chaque voiture se tient sous une seule barre de lumière, comme dans le studio où elle a été façonnée : vous voyez sa ligne avant son prix.",
            ar: "صالات عرضنا جدرانها سوداء وأرضيتها مرآة. تقف كل سيارة تحت قضيب ضوء واحد، كما في الاستوديو الذي تشكّلت فيه، فترى خطّها قبل سعرها.",
            da: "الصالات ديالنا الحيوط ديالهم كحلين والأرض مراية. كل طوموبيل واقفة تحت بارة وحدة ديال الضو، بحال ف الستوديو فين تصاوبات، باش تشوف الخط ديالها قبل الثمن.",
          })}</p>
        </div>
      </section>

      {/* 5. paint: the studio side of the brand */}
      <section className="vm-paint" aria-labelledby="vm-paint-title">
        <div className="vm-paint-photo">
          <Photo id="s07" alt={t({ en: "Three curved paint samples in blue-black, copper and pearl grey under a raking strip light", fr: "Trois échantillons de peinture galbés, bleu-noir, cuivre et gris nacré, sous une lumière rasante", ar: "ثلاث عيّنات طلاء منحنية بالأزرق الداكن والنحاسي والرمادي اللؤلؤي تحت ضوء مائل", da: "تلاتة ديال العينات ديال الصباغة، زرق كحل، نحاسي ورمادي لؤلؤي، تحت ضو مايل" })} sizes="(max-width: 860px) 100vw, 46vw" />
        </div>
        <div className="vm-paint-copy">
          <h2 id="vm-paint-title">{t({ en: "Five paints, each judged under one strip of light.", fr: "Cinq teintes, chacune jugée sous une seule bande de lumière.", ar: "خمسة ألوان، يُحكم على كل منها تحت شريط ضوء واحد.", da: "خمسة ديال الصباغات، كل وحدة كتتحكم تحت خيط واحد ديال الضو." })}</h2>
          <p>{t({
            en: "A colour that looks good under a hundred lights can hide a ripple. Ours are sprayed, then checked with a single raking light; any panel where the reflection bends goes back.",
            fr: "Une teinte flatteuse sous cent lampes peut cacher une ondulation. Les nôtres sont appliquées puis contrôlées sous une seule lumière rasante : tout panneau où le reflet se tord repart en cabine.",
            ar: "اللون الذي يبدو جميلًا تحت مئة ضوء قد يُخفي تموّجًا. تُرشّ ألواننا ثم تُفحص بضوء مائل واحد؛ وكل لوح ينثني فيه الانعكاس يُعاد.",
            da: "الصباغة اللي كتبان زوينة تحت مية ضو تقدر تخبي شي تموّج. ديالنا كتترش ومن بعد كتتشاف بضو مايل واحد؛ وأي لوحة الانعكاس فيها كيتعوج كترجع.",
          })}</p>
          <ul className="vm-swatches">
            {PAINTS.map((p) => (
              <li key={p.id}>
                <Link href={`${BASE}/configure?paint=${p.id}`} className="vm-swatch">
                  <span className="vm-chip" style={{ ["--c" as string]: p.base, ["--hi" as string]: p.hi, ["--lo" as string]: p.lo }} aria-hidden="true" />
                  <span><b>{t(p.name)}</b><small>{t(p.note)}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. inside */}
      <section className="vm-inside" aria-labelledby="vm-inside-title">
        <div className="vm-inside-tall">
          <Photo id="s04" alt={t({ en: "The Nocturne’s cabin at night, cognac leather and a long slim display", fr: "L’habitacle de la Nocturne la nuit, cuir cognac et un long écran fin", ar: "مقصورة نوكتورن ليلًا، جلد بلون الكونياك وشاشة طويلة رفيعة", da: "الكابينة ديال Nocturne بالليل، جلد كونياك وشاشة طويلة رقيقة" })} sizes="(max-width: 860px) 100vw, 40vw" />
        </div>
        <div className="vm-inside-copy">
          <h2 id="vm-inside-title">{t({ en: "Inside, one warm line instead of a hundred lights.", fr: "À l’intérieur, une ligne chaude au lieu de cent voyants.", ar: "في الداخل، خطّ دافئ واحد بدل مئة ضوء.", da: "لداخل، خط واحد سخون بلاصة مية ضو." })}</h2>
          <p>{t({
            en: "The ambient light runs as a single 2,800 K line across the dashboard and doors. Controls you use while driving are physical: a titanium selector, two stalks, real buttons for the climate.",
            fr: "L’éclairage d’ambiance court en une seule ligne de 2 800 K sur la planche de bord et les portes. Les commandes utilisées en roulant sont physiques : un sélecteur en titane, deux commodos, de vrais boutons pour la climatisation.",
            ar: "تمتدّ الإضاءة المحيطة خطًّا واحدًا بدرجة 2,800 كلفن عبر لوحة القيادة والأبواب. وأدوات التحكّم التي تستعملها أثناء القيادة مادّية: محدّد من التيتانيوم، وذراعان، وأزرار حقيقية للتكييف.",
            da: "الضو ديال الجو كيدوز خط واحد ديال 2,800 K على الطابلو والبيبان. والحوايج اللي كتستعمل وانت كتسوق حقيقيين: سيليكتور من التيتان، جوج ديال الكوموندات، وبوطونات حقيقيين للكليما.",
          })}</p>
          <div className="vm-inside-detail">
            <dl className="vm-facts">
              <div><dt>{t({ en: "Selector", fr: "Sélecteur", ar: "المحدّد", da: "السيليكتور" })}</dt><dd>{t({ en: "Machined from one titanium billet, 214 g", fr: "Usiné dans un seul bloc de titane, 214 g", ar: "مشغول من قطعة تيتانيوم واحدة، 214 غ", da: "مخدوم من قطعة وحدة ديال التيتان، 214 غرام" })}</dd></div>
              <div><dt>{t({ en: "Leather", fr: "Cuir", ar: "الجلد", da: "الجلد" })}</dt><dd>{t({ en: "Semi-aniline, tanned without chromium", fr: "Semi-aniline, tanné sans chrome", ar: "شبه أنيلين، مدبوغ دون كروم", da: "سيمي أنيلين، مدبوغ بلا كروم" })}</dd></div>
              <div><dt>{t({ en: "Screens", fr: "Écrans", ar: "الشاشات", da: "الشاشات" })}</dt><dd>{t({ en: "One strip, dimmed to black at night", fr: "Une seule bande, éteinte au noir la nuit", ar: "شريط واحد، يخفت حتى الأسود ليلًا", da: "شريط واحد، كيطفا حتى للكحل ف الليل" })}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* 7. the night drive */}
      <section className="vm-night" aria-labelledby="vm-night-title">
        <Photo id="s02" alt={t({ en: "A Strata on a wet coastal mountain road at blue hour", fr: "Une Strata sur une route de montagne côtière mouillée à l’heure bleue", ar: "ستراتا على طريق جبلي ساحلي مبتلّ في الساعة الزرقاء", da: "Strata ف طريق ديال الجبل حدا البحر، مفزگة، ف الوقت الزرق" })} className="vm-night-photo" />
        <div className="vm-night-copy">
          <h2 id="vm-night-title">{t({ en: "Test drives start after dark.", fr: "Les essais commencent à la nuit tombée.", ar: "تبدأ تجارب القيادة بعد حلول الظلام.", da: "التجارب كيبداو ملي كيطيح الليل." })}</h2>
          <p>{t({
            en: "Empty roads, the lamps doing their work, a cabin you can hear yourself think in. Choose a showroom, a route and a slot at 19:30, 21:00 or 22:30.",
            fr: "Des routes vides, les phares au travail, un habitacle où l’on s’entend penser. Choisissez un showroom, un parcours et un créneau à 19 h 30, 21 h ou 22 h 30.",
            ar: "طرق خالية، ومصابيح تؤدّي عملها، ومقصورة تسمع فيها أفكارك. اختر صالة عرض ومسارًا وموعدًا في 19:30 أو 21:00 أو 22:30.",
            da: "طرقان خاويين، الضو خدام، وكابينة كتسمع فيها راسك كتفكر. ختار صالة، طريق ووقت: 19:30، 21:00 ولا 22:30.",
          })}</p>
          <Link className="vm-btn" href={`${BASE}/test-drive`}>{t(W.bookDrive)}</Link>
        </div>
      </section>

      {/* 8. showrooms */}
      <section className="vm-rooms" aria-labelledby="vm-rooms-title">
        <h2 id="vm-rooms-title">{t({ en: "Three showrooms, open late.", fr: "Trois showrooms, ouverts tard.", ar: "ثلاث صالات عرض، مفتوحة حتى وقت متأخر.", da: "تلاتة ديال الصالات، محلولين حتى للعشية المتأخرة." })}</h2>
        <ul>
          {SHOWROOMS.map((s) => (
            <li key={s.id}>
              <h3><Link href={`${BASE}/contact#${s.id}`}>{t(s.city)}</Link></h3>
              <p><bdi>{s.lines.join(", ")}</bdi></p>
              <p className="vm-muted">{t(s.hours)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. the sign on the showroom floor: it widens with the speed of the scroll */}
      <Wordmark />
    </>
  );
}
