import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Anatomy, PulseBuy } from "../Blocks";
import { BASE, CUSTOM_FEE, MEDIA, MODELS, NAME } from "../data";
import { I18N } from "../i18n";
import { Photo } from "../media";
import { HeroVideo, Loupe, Scrub } from "../Motion";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t, money, num } = await getI18n(I18N);
  const usd = (n: number) => money(n, "USD", { maximumFractionDigits: 0 });
  const halo = MODELS[0];
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: NAME, url: BASE, description: "A footwear company making three shoes in one hall in Rotterdam: a road runner, a court classic and a basketball shoe." };
  const shotAlt: Record<string, string> = {
    halo: t({ en: "A runner’s feet leaving a salt flat at dawn in the white and ice-blue Halo", fr: "Les pieds d’un coureur quittant un lac salé à l’aube, en Halo blanche et bleu glace", ar: "قدما عدّاء تغادران سهلًا ملحيًا عند الفجر بحذاء Halo الأبيض والأزرق الجليدي", da: "رجلين ديال واحد كيجري كيطلعو من أرض ديال الملحة مع الفجر، لابس Halo البيضا والزرقا" }),
    origin: t({ en: "The Origin 77 in off-white leather on a plaster plinth in a limestone gallery", fr: "L’Origin 77 en cuir blanc cassé sur un socle de plâtre, dans une galerie de pierre", ar: "حذاء Origin 77 بجلد أبيض مكسور على قاعدة من الجص في رواق حجري", da: "Origin 77 بالجلد البيض المكسور فوق قاعدة ديال الجبس ف رواق ديال الحجر" }),
    pulse: t({ en: "The black Pulse with its orange cage, balanced on a steel cube under an orange light", fr: "La Pulse noire et sa cage orange, en équilibre sur un cube d’acier sous une lumière orange", ar: "حذاء Pulse الأسود بقفصه البرتقالي، متوازن على مكعب فولاذي تحت ضوء برتقالي", da: "Pulse الكحلة بالقفص البرتقالي ديالها، واقفة فوق مكعب ديال الحديد تحت ضو برتقالي" }),
  };
  const cta: Record<string, { href: string; label: string }> = {
    halo: { href: `${BASE}/customize#halo`, label: t({ en: "Build your Halo", fr: "Créer votre Halo", ar: "صمّم Halo الخاص بك", da: "صاوب Halo ديالك" }) },
    origin: { href: `${BASE}/customize#origin`, label: t({ en: "Build your Origin 77", fr: "Créer votre Origin 77", ar: "صمّم Origin 77 الخاص بك", da: "صاوب Origin 77 ديالك" }) },
    pulse: { href: `${BASE}#night`, label: t({ en: "Choose your size", fr: "Choisir votre taille", ar: "اختر مقاسك", da: "ختار القياس ديالك" }) },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* 1. lift-off: the loop plays while the headline splits apart as you scroll */}
      <Scrub className="ns-hero" labelledBy="hero-title">
        <div className="ns-hero-stage">
          <div className="ns-hero-media">
            <HeroVideo label={{ play: t({ en: "Play the film", fr: "Lire le film", ar: "شغّل الفيلم", da: "شغّل الفيلم" }), pause: t({ en: "Pause the film", fr: "Mettre le film en pause", ar: "أوقف الفيلم مؤقتًا", da: "وقّف الفيلم" }) }} />
          </div>
          <div className="ns-hero-in">
            <h1 id="hero-title" className="ns-h1">
              <span className="ns-h1-a">{t({ en: "Leave", fr: "Quittez", ar: "اترك", da: "خلّي الأرض" })}</span>
              <span className="ns-h1-b">{t({ en: "the ground.", fr: "le sol.", ar: "الأرض.", da: "موراك." })}</span>
            </h1>
            <div className="ns-hero-foot">
              <p className="ns-hero-lead">{t({
                en: "The Halo weighs 198 grams and carries a carbon plate one millimetre thick. Most of what it does happens in the air.",
                fr: "La Halo pèse 198 grammes et cache une plaque carbone d’un millimètre. L’essentiel de son travail se fait en l’air.",
                ar: "يزن Halo ‏198 غرامًا ويحمل صفيحة كربون بسماكة ملّيمتر واحد. معظم ما يفعله يحدث في الهواء.",
                da: "Halo كتوزن 198 غرام وفيها بلاكة ديال الكاربون فيها مليمتر واحد. أغلب الخدمة ديالها كتكون فالهوا.",
              })}</p>
              <div className="ns-actions">
                <Link className="ns-btn ns-btn-hot" href={`${BASE}/customize#halo`}>{cta.halo.label}</Link>
                <Link className="ns-btn ns-btn-ghost" href={`${BASE}/fit`}>{t({ en: "Find your size", fr: "Trouver votre taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" })}</Link>
              </div>
              <dl className="ns-figs ns-hero-figs">
                {halo.figures.map((f) => <div key={f.label.en}><dt>{t(f.label)}</dt><dd dir="ltr">{f.v}<small>{f.unit}</small></dd></div>)}
              </dl>
            </div>
          </div>
        </div>
      </Scrub>

      {/* 2. the line: three shoes run past sideways while you scroll down */}
      <Scrub className="ns-line" id="line" labelledBy="line-title">
        <div className="ns-line-stage">
          <div className="ns-line-track">
            <div className="ns-line-intro">
              <h2 id="line-title">{t({ en: "Three shoes. Nothing else.", fr: "Trois chaussures. Rien d’autre.", ar: "ثلاثة أحذية. لا شيء غيرها.", da: "تلاتة د السبرديلات. والو من غيرهم." })}</h2>
              <p>{t({
                en: "We make a road runner, a court classic and a basketball shoe, each in one hall, each until it is right. When one improves, the old version stops.",
                fr: "Nous faisons une chaussure de route, un classique de court et une chaussure de basket, chacune dans le même hall, chacune jusqu’à ce qu’elle soit juste. Quand l’une progresse, l’ancienne version s’arrête.",
                ar: "نصنع حذاءً للطريق، وكلاسيكيًا للملاعب، وحذاءً لكرة السلة، كلّها في قاعة واحدة، وكلّ منها حتى يصبح كما يجب. حين يتحسّن أحدها، تتوقف النسخة القديمة.",
                da: "كنصاوبو وحدة للطريق، كلاسيك ديال التيران، ووحدة ديال الباسكيط، كلهم ف نفس الهال، وكل وحدة حتى تجي مضبوطة. ملي كتتحسن وحدة، النسخة القديمة كتوقف.",
              })}</p>
            </div>
            {MODELS.map((m, i) => (
              <article key={m.id} className="ns-panel" data-model={m.id} aria-labelledby={`m-${m.id}`} style={{ ["--i" as string]: i + 1 }}>
                <span className="ns-ghost" aria-hidden="true" dir="ltr">{m.name}</span>
                <Photo id={m.shot} alt={shotAlt[m.id]} sizes="(max-width: 860px) 100vw, 56vw" className="ns-panel-img" />
                <div className="ns-panel-copy">
                  <p className="ns-kind">{t(m.kind)}</p>
                  <h3 id={`m-${m.id}`} className="ns-panel-name" dir="ltr">{m.name}</h3>
                  <p className="ns-panel-line">{t(m.line)}</p>
                  <dl className="ns-figs">
                    {m.figures.map((f) => <div key={f.label.en}><dt>{t(f.label)}</dt><dd dir="ltr">{f.v}<small>{f.unit}</small></dd></div>)}
                  </dl>
                  <p className="ns-panel-buy">
                    <b>{usd(m.price)}</b>
                    <Link className="ns-btn" href={cta[m.id].href}>{cta[m.id].label}</Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Scrub>

      {/* 3. the knit under a loupe */}
      <section className="ns-knit" id="knit" aria-labelledby="knit-title">
        <Loupe
          alt={t({ en: "Macro photograph of the Halo’s knit, white loops fading to ice blue with light coming through the mesh", fr: "Macro de la maille de la Halo, boucles blanches virant au bleu glace, la lumière passant à travers", ar: "صورة مقرّبة لحياكة Halo، حلقات بيضاء تتدرّج إلى الأزرق الجليدي والضوء يعبر الشبكة", da: "تصويرة قريبة بزاف للتريكو ديال Halo، حلقات بيضا كتولّي زرقا والضو داز منها" })}
          hint={t({ en: "Hover or touch the knit to look closer", fr: "Survolez ou touchez la maille pour regarder de plus près", ar: "مرّر أو المس الحياكة لترى عن قرب", da: "دوّز ولا قيس التريكو باش تشوف من قريب" })}
        />
        <div className="ns-wrap ns-knit-copy">
          <h2 id="knit-title">{t({ en: "Hold it up to the light.", fr: "Regardez-la à contre-jour.", ar: "ارفعه نحو الضوء.", da: "هزّها قدام الضو." })}</h2>
          <p>{t({
            en: "The Halo’s upper is knitted in one piece from one recycled yarn, with no glue and no seams. Where your foot heats up, the loops open; where it needs holding, they close. It weighs 31 grams.",
            fr: "La tige de la Halo est tricotée d’une seule pièce dans un seul fil recyclé, sans colle ni couture. Là où le pied chauffe, les boucles s’ouvrent ; là où il faut le tenir, elles se resserrent. Elle pèse 31 grammes.",
            ar: "يُحاك الجزء العلوي من Halo قطعةً واحدة من خيط مُعاد تدويره واحد، بلا غراء ولا درزات. حيث تسخن قدمك تنفتح الحلقات، وحيث تحتاج إلى التثبيت تنغلق. وزنه 31 غرامًا.",
            da: "الفوق ديال Halo متريكي قطعة وحدة من خيط واحد معاود التدوير، بلا لصاق وبلا خياطة. فين كتسخن رجلك الحلقات كيتحلّو، وفين خاصها تتشدّ كيتزيّرو. كيوزن 31 غرام.",
          })}</p>
        </div>
      </section>

      {/* 4. inside the Halo, layer by layer */}
      <Anatomy />

      {/* 5. how the Origin 77 is made */}
      <section className="ns-craft" id="craft" aria-labelledby="craft-title">
        <div className="ns-craft-media">
          <Photo id="s09" alt={t({ en: "A half-made Origin 77 on a wooden last in the workshop, beside leather offcuts and waxed thread", fr: "Une Origin 77 à moitié faite sur une forme en bois à l’atelier, près de chutes de cuir et de fil ciré", ar: "حذاء Origin 77 نصف مصنوع على قالب خشبي في المشغل، بجانب قصاصات جلد وخيط مشمّع", da: "Origin 77 مصاوبة غير النص فوق قالب ديال الخشب فالأتولييه، حدا بقايا ديال الجلد والخيط المشمّع" })} sizes="(max-width: 860px) 100vw, 66vw" className="ns-craft-wide" />
          <Photo id="s04" alt={t({ en: "Macro of white waxed stitches joining the leather to the ivory cupsole", fr: "Macro de points cirés blancs reliant le cuir à la semelle ivoire", ar: "صورة مقرّبة لغرز بيضاء مشمّعة تربط الجلد بالنعل العاجي", da: "تصويرة قريبة ديال غرز بيضا مشمّعين كيربطو الجلد بالسميلة العاجية" })} sizes="(max-width: 860px) 60vw, 26vw" className="ns-craft-inset" />
        </div>
        <div className="ns-wrap ns-craft-copy">
          <h2 id="craft-title">{t({ en: "Eleven stitches to the centimetre.", fr: "Onze points au centimètre.", ar: "إحدى عشرة غرزة في السنتيمتر.", da: "حداش غرزة فالسنتيمتر." })}</h2>
          <p>{t({
            en: "The Origin 77 is lasted on beech, then its cupsole is stitched on by hand with waxed thread. Glue would be faster. Stitches can be unpicked, which is why we can resole your pair once for free when it wears through.",
            fr: "L’Origin 77 est montée sur une forme en hêtre, puis sa semelle est cousue à la main au fil ciré. La colle irait plus vite. Les points, eux, se décousent : c’est pour cela que nous pouvons ressemeler votre paire une fois gratuitement.",
            ar: "يُشدّ Origin 77 على قالب من خشب الزان، ثم يُخاط نعله يدويًا بخيط مشمّع. الغراء أسرع. لكن الغرز يمكن فكّها، ولهذا نستطيع تغيير نعل زوجك مرة واحدة مجانًا حين يهترئ.",
            da: "Origin 77 كتتركب على قالب ديال خشب الزان، ومن بعد السميلة كتتخيّط باليد بخيط مشمّع. اللصاق أسرع. ولكن الخياطة كتتفك، وعلى هادشي نقدرو نبدلو السميلة ديالك مرة وحدة فابور ملي تتقطع.",
          })}</p>
          <ul className="ns-facts">
            <li><b dir="ltr">{num(47)}</b> {t({ en: "steps from cut leather to boxed pair", fr: "étapes du cuir coupé à la paire en boîte", ar: "خطوة من الجلد المقصوص إلى الزوج في علبته", da: "مرحلة من الجلد المقطوع حتى للجوج فالكارطونة" })}</li>
            <li><b dir="ltr">{num(3)}</b> {t({ en: "hours of hand stitching per pair", fr: "heures de couture main par paire", ar: "ساعات من الخياطة اليدوية لكل زوج", da: "سوايع ديال الخياطة باليد لكل جوج" })}</li>
            <li><b dir="ltr">1977</b> {t({ en: "the year the last was first cut", fr: "l’année où la forme a été taillée", ar: "سنة قصّ القالب أول مرة", da: "العام اللي تقطع فيه القالب أول مرة" })}</li>
          </ul>
          <Link className="ns-btn" href={`${BASE}/customize#origin`}>{cta.origin.label}</Link>
        </div>
      </section>

      {/* 6. the court after dark */}
      <section className="ns-night" id="night" aria-labelledby="night-title">
        <div className="ns-night-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ns-photo ns-night-img" src={`${MEDIA}/a06.webp`} width={900} height={1600} loading="lazy" decoding="async"
            alt={t({ en: "The black Pulse with its orange cage alone on a rain-wet court at night, reflected in a puddle under the floodlights", fr: "La Pulse noire et sa cage orange, seule sur un terrain mouillé la nuit, reflétée dans une flaque sous les projecteurs", ar: "حذاء Pulse الأسود بقفصه البرتقالي وحيدًا على ملعب مبلّل ليلًا، منعكسًا في بركة تحت الكشّافات", da: "Pulse الكحلة بالقفص البرتقالي بوحدها فتيران مفزّگ فالليل، باينة فالما تحت الضو" })} />
        </div>
        <div className="ns-wrap ns-night-copy">
          <h2 id="night-title">{t({ en: "The court is yours after dark.", fr: "La nuit, le terrain est à vous.", ar: "بعد الغروب، الملعب لك.", da: "فالليل، التيران ديالك." })}</h2>
          <p>{t({
            en: "The Pulse comes in one colour, because it was designed under one light: the sodium orange of an outdoor court at eleven at night. The cage locks your midfoot at three points; the heel window shows the foam doing its work.",
            fr: "La Pulse n’existe qu’en une couleur, parce qu’elle a été dessinée sous une seule lumière : l’orange sodium d’un terrain extérieur à vingt-trois heures. La cage verrouille le médio-pied en trois points ; la fenêtre du talon montre la mousse au travail.",
            ar: "يأتي Pulse بلون واحد، لأنه صُمّم تحت ضوء واحد: برتقالي الصوديوم في ملعب خارجي عند الحادية عشرة ليلًا. يثبّت القفص منتصف قدمك في ثلاث نقاط، وتُظهر نافذة الكعب الرغوة وهي تعمل.",
            da: "Pulse كاينة غير بلون واحد، حيت تصاوبات تحت ضو واحد: البرتقالي ديال الصوديوم ف تيران برّاني مع الحداش ديال الليل. القفص كيشدّ وسط رجلك ف تلاتة د النقط؛ والشرجم ديال الكعب كيبيّن الفوم وهو خدام.",
          })}</p>
          <PulseBuy />
        </div>
      </section>

      {/* 7. two ways in */}
      <section className="ns-doors" aria-labelledby="doors-title">
        <Photo id="s08" alt="" sizes="100vw" className="ns-doors-img" />
        <div className="ns-wrap ns-doors-in">
          <h2 id="doors-title">{t({ en: "Start with your foot.", fr: "Commencez par votre pied.", ar: "ابدأ بقدمك.", da: "بدا برجلك." })}</h2>
          <Link className="ns-door" href={`${BASE}/fit`}>
            <span className="ns-door-big">{t({ en: "Find your size", fr: "Trouver votre taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" })}</span>
            <span>{t({ en: "A sheet of paper, a pencil and a minute. We tell you the size for each shoe, not just one number.", fr: "Une feuille, un crayon et une minute. Nous vous donnons la taille pour chaque chaussure, pas un seul chiffre.", ar: "ورقة وقلم ودقيقة. نخبرك بالمقاس لكل حذاء، لا برقم واحد.", da: "ورقة، قلم ودقيقة. كنقولو ليك القياس ديال كل سبرديلة، ماشي نمرة وحدة." })}</span>
          </Link>
          <Link className="ns-door" href={`${BASE}/customize`}>
            <span className="ns-door-big">{t({ en: "Build your pair", fr: "Créer votre paire", ar: "صمّم زوجك", da: "صاوب الجوج ديالك" })}</span>
            <span>{t({ en: `Six parts, your colours, your initials on the heel. Made to order in three weeks, from ${usd(MODELS[1].price + CUSTOM_FEE)}.`, fr: `Six pièces, vos couleurs, vos initiales au talon. Fabriquée en trois semaines, à partir de ${usd(MODELS[1].price + CUSTOM_FEE)}.`, ar: `ستّ قطع، بألوانك، وحروفك الأولى على الكعب. يُصنع عند الطلب في ثلاثة أسابيع، ابتداءً من ${usd(MODELS[1].price + CUSTOM_FEE)}.`, da: `ستة د الطراف، بالألوان ديالك، والحروف ديالك فالكعب. كتصاوب على الطلب ف تلاتة د السيمانات، من ${usd(MODELS[1].price + CUSTOM_FEE)}.` })}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
