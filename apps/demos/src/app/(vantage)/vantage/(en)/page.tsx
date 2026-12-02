import Link from "@/kit/i18n/client";
import { Odometer, Parallax, Shader, Words } from "@/kit/cine";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Api } from "../Api";
import { Bands } from "../Bands";
import { Compare } from "../Compare";
import { BASE, CAPTURES, CHANGES, EVENT, FORMATS, NAME, PHOTOS, PRICE_COLS, PRICING, PRODUCTS, SPECS, STATIONS, STATION_NAME, latLabel, photo } from "../data";
import { TaskLink } from "../handoff";
import { I18N } from "../i18n";
import { Passes } from "../Passes";
import { RequestForm } from "../RequestForm";
import { LIMB } from "../scene";
import { BandFilters, DeltaScene, FieldsScene, PortScene, TownScene } from "../Scenes";
import { Story } from "../Story";
import { Telemetry } from "../Telemetry";

const shot = (name: string, alt: string, w = 1400, h = 1400) => <img key={name} className="vt-scene" src={photo(name)} alt={alt} width={w} height={h} loading="lazy" decoding="async" draggable={false} />;

// what the request form starts with when someone asks for a product from the index
const CADENCE: Record<string, string> = { imagery: "once", change: "change", maritime: "daily", agriculture: "weekly", insurance: "once" };

export const generateMetadata = () => pageMeta(I18N, "", {});

/** Three planes of sixteen, drawn to scale in count if not in distance. Stands in for the night-side photograph. */
function Planes({ label }: { label: string }) {
  const planes = [-58, 0, 58];
  return (
    <svg className="vt-planes" viewBox="0 0 520 520" role="img" aria-label={label}>
      <defs>
        <radialGradient id="vt-globe" cx="36%" cy="32%" r="78%"><stop offset="0" stopColor="#1b4f7c" /><stop offset=".55" stopColor="#0b2038" /><stop offset="1" stopColor="#05070c" /></radialGradient>
        <radialGradient id="vt-halo" cx="50%" cy="50%" r="50%"><stop offset=".72" stopColor="#39d6ff" stopOpacity="0" /><stop offset=".86" stopColor="#39d6ff" stopOpacity=".28" /><stop offset="1" stopColor="#39d6ff" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="260" cy="260" r="150" fill="url(#vt-halo)" />
      <circle cx="260" cy="260" r="112" fill="url(#vt-globe)" stroke="rgba(57,214,255,.5)" />
      <g fill="none" stroke="rgba(230,240,255,.14)">
        <ellipse cx="260" cy="260" rx="112" ry="38" /><ellipse cx="260" cy="260" rx="38" ry="112" /><path d="M148 260H372" /><ellipse cx="260" cy="260" rx="84" ry="112" />
      </g>
      {planes.map((rot, p) => (
        <g key={rot} transform={`rotate(${rot} 260 260)`} className="vt-plane" style={{ ["--p" as string]: p }}>
          <ellipse cx="260" cy="260" rx="232" ry="64" fill="none" stroke="rgba(57,214,255,.42)" strokeDasharray="2 6" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = ((i + p / 3) / 16) * Math.PI * 2;
            const x = 260 + 232 * Math.cos(a), y = 260 + 64 * Math.sin(a);
            // the half of each ring that passes behind the planet is drawn dimmer
            const behind = Math.sin(a) < 0 && Math.abs(x - 260) < 112;
            return <circle key={i} cx={Math.round(x * 10) / 10} cy={Math.round(y * 10) / 10} r={i % 4 === 0 ? 4 : 3} className={behind ? "vt-sat vt-sat-far" : "vt-sat"} style={{ ["--i" as string]: i }} />;
          })}
        </g>
      ))}
    </svg>
  );
}

export default async function Home() {
  const { t, money, num, lang } = await getI18n(I18N);
  const usd = (v: number) => money(v, "USD");
  const arrow = t({ en: " →", fr: " →", ar: " ←" });
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: NAME, url: BASE, description: "Earth-observation imagery from a constellation of 48 satellites: any point on Earth every 90 minutes at 30 cm." };
  const townPhotos = PHOTOS.townBefore && PHOTOS.townAfter;
  const scenes = [
    PHOTOS.delta ? shot("delta", t(CAPTURES[0].alt)) : <DeltaScene key="delta" uid="vt-dl" />,
    PHOTOS.fields ? shot("fields", t(CAPTURES[1].alt)) : <FieldsScene key="fields" uid="vt-fd" />,
    PHOTOS.port ? shot("port", t(CAPTURES[2].alt)) : <PortScene key="port" uid="vt-pt" />,
  ];
  const place = t(EVENT.place);
  const NOTES: [Tx, Tx][] = [
    [{ en: "Clouds are our problem.", fr: "Les nuages, c’est notre affaire.", ar: "الغيوم مشكلتنا نحن.", da: "السحاب مشكلتنا حنا." }, { en: "If more than 20% of your area is obscured, the next pass retasks at no charge.", fr: "Si plus de 20 % de votre zone est masquée, le passage suivant est reprogrammé sans frais.", ar: "إذا حُجب أكثر من 20% من منطقتك، يُعاد التكليف في المرور التالي دون مقابل.", da: "إلا تغطّى كثر من 20% من المنطقة ديالك، الدوزة الجاية كتعاود البرمجة فابور." }],
    [{ en: "Three captures free.", fr: "Trois captures offertes.", ar: "ثلاثة التقاطات مجانًا.", da: "تلاتة ديال التصاور فابور." }, { en: "New accounts get three captures of up to 25 km² each, delivered to the console.", fr: "Les nouveaux comptes reçoivent trois captures de 25 km² maximum chacune, livrées sur la console.", ar: "تحصل الحسابات الجديدة على ثلاثة التقاطات حتى 25 كم² لكلّ منها، تُسلَّم إلى لوحة التحكم.", da: "الحسابات الجداد كياخدو تلاتة ديال التصاور حتى ل 25 كم² لكل وحدة، كيوصلو للكونسول." }],
    [{ en: "Emergencies are free.", fr: "Les urgences sont gratuites.", ar: "الطوارئ مجانية.", da: "حالات الطوارئ فابور." }, { en: "Priority tasking costs responders nothing during a declared emergency.", fr: "La programmation prioritaire ne coûte rien aux secours pendant une urgence déclarée.", ar: "التكليف بالأولوية لا يكلّف فرق الإغاثة شيئًا خلال حالة طوارئ معلنة.", da: "البرمجة بالأولوية ما كتكلّف والو للي كيتدخلو ف حالة طوارئ معلنة." }],
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <Parallax as="section" className="cn-hero cn-grain vt-hero" aria-labelledby="hero-title" strength={16}>
        <Shader frag={LIMB} params={[0.35, 0, 0, 0]} dpr={1.25} still={6} />
        <div className="vt-hero-in">
          <p className="vt-mono vt-eyebrow" data-enter style={{ ["--i" as string]: 0 }}>
            <span className="vt-dot" aria-hidden="true" />{t({ en: "48 satellites · 30 cm resolution · Any point on Earth every 90 min", fr: "48 satellites · résolution de 30 cm · N’importe quel point du globe toutes les 90 min", ar: "48 قمرًا صناعيًا · دقّة 30 سم · أي نقطة على الأرض كل 90 دقيقة", da: "48 ساتل · دقة 30 سم · أي بلاصة ف الأرض كل 90 دقيقة" })}
          </p>
          <h1 id="hero-title" className="vt-h1">
            {t({
              en: <><Words text="See the whole planet." /><br /><Words text="Every ninety minutes." accent="ninety" delay={4} /></>,
              fr: <><Words text="Voir toute la planète." /><br /><Words text="Toutes les quatre-vingt-dix minutes." accent="quatre-vingt-dix" delay={4} /></>,
              ar: <><Words text="شاهد الكوكب كلّه." /><br /><Words text="كل تسعين دقيقة." accent="تسعين" delay={3} /></>,
              da: <><Words text="شوف الأرض كاملة." /><br /><Words text="كل تسعين دقيقة." accent="تسعين" delay={3} /></>,
            })}
          </h1>
          <p className="vt-lead" data-enter style={{ ["--i" as string]: 2 }}>
            {t({
              en: "Task a satellite from your laptop, get 30 cm imagery of anywhere on Earth within the hour, and an alert the moment something on the ground changes.",
              fr: "Programmez un satellite depuis votre ordinateur, recevez des images à 30 cm de n’importe quel point du globe dans l’heure, et une alerte dès que quelque chose change au sol.",
              ar: "كلّف قمرًا صناعيًا من حاسوبك المحمول، واحصل على صور بدقّة 30 سم لأي مكان على الأرض خلال ساعة، وعلى تنبيه لحظة يتغيّر شيء على الأرض.",
              da: "برمج ساتل من البيسي ديالك، خود تصاور ب 30 سم لأي بلاصة ف الأرض ف ساعة، وتنبيه غير تتبدّل شي حاجة ف الأرض.",
            })}
          </p>
          <div className="vt-row" data-enter style={{ ["--i" as string]: 3 }}>
            <Link className="vt-btn" href={`${BASE}#request`}>{t({ en: "Request imagery", fr: "Demander des images", ar: "اطلب صورًا", da: "طلب التصاور" })}</Link>
            <Link className="vt-btn vt-btn-ghost" href={`${BASE}#passes`}>{t({ en: "Find your next pass", fr: "Trouver votre prochain passage", ar: "اعثر على المرور التالي", da: "لقا الدوزة الجاية ديالك" })}</Link>
          </div>
        </div>
        <div className="vt-hero-foot" data-enter="fade" style={{ ["--i" as string]: 5 }}>
          <Telemetry />
          <p className="vt-mono vt-scroll"><span aria-hidden="true">↓</span> {t({ en: "A flood, four days apart", fr: "Une crue, à quatre jours d’écart", ar: "فيضان، بفارق أربعة أيام", da: "فيضان، بفرق ربعة أيام" })}</p>
        </div>
      </Parallax>

      <section className="vt-change" id="change" aria-labelledby="change-title">
        <div className="vt-wrap">
          <div className="vt-section-head vt-head-split">
            <div>
              <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Change detection", fr: "Détection des changements", ar: "رصد التغييرات", da: "كشف التغييرات" })}</p>
              <h2 id="change-title">{t({ en: "Same frame, four days apart.", fr: "Même cadre, quatre jours d’écart.", ar: "الإطار نفسه، بفارق أربعة أيام.", da: "نفس الإطار، بفرق ربعة أيام." })}</h2>
            </div>
            <p className="vt-muted">{t({
              en: `${place}, ${t(EVENT.frame)}. Left of the divider is a routine pass. Right of it is the first daylight pass after the river broke its banks. Drag the divider across and the change layer fills in behind it.`,
              fr: `${place}, ${t(EVENT.frame)}. À gauche du séparateur, un passage de routine. À droite, le premier passage de jour après que la rivière est sortie de son lit. Faites glisser le séparateur et la couche des changements se remplit derrière lui.`,
              ar: `${place}، ${t(EVENT.frame)}. على يسار الفاصل مرور اعتيادي، وعلى يمينه أول مرور نهاري بعد أن فاض النهر عن ضفّتيه. اسحب الفاصل فتمتلئ طبقة التغييرات خلفه.`,
              da: `${place}، ${t(EVENT.frame)}. على اليسر ديال الفاصل كاينة دوزة عادية. وعلى اليمين أول دوزة بالنهار من بعد ما فاض الواد. جرّ الفاصل وطبقة التغييرات كتعمر موراه.`,
            })}</p>
          </div>

          <div className="vt-change-grid">
            <Compare
              before={townPhotos ? shot("town-before", t({ en: "A riverside town from above: fields, roads, one bridge and the river inside its banks", fr: "Une ville au bord d’une rivière vue du ciel : des champs, des routes, un pont et la rivière dans son lit", ar: "بلدة على ضفّة نهر من الأعلى: حقول وطرق وجسر واحد، والنهر داخل ضفّتيه", da: "مدينة حدا واد من الفوق: فدادن، طرقان، قنطرة وحدة، والواد ف بلاصتو" })) : <TownScene uid="vt-tb" />}
              after={townPhotos ? shot("town-after", t({ en: "The same town four days later: brown floodwater over the river meadows, the fields and the streets between the houses, the bridge still above it", fr: "La même ville quatre jours plus tard : une eau de crue brune sur les prairies, les champs et les rues entre les maisons, le pont toujours au-dessus", ar: "البلدة نفسها بعد أربعة أيام: مياه فيضان بنّية تغمر مروج النهر والحقول والشوارع بين البيوت، والجسر ما زال فوقها", da: "نفس المدينة من بعد ربعة أيام: ما الفيضان قهوي فوق المروج، الفدادن والزناقي بين الديور، والقنطرة باقة فوقو" })) : <TownScene uid="vt-ta" flooded />}
              tags={townPhotos ? CHANGES.photo : CHANGES.scene}
              stamps={{ before: EVENT.before, after: EVENT.after }}
            />
            <aside className="vt-sheet" aria-labelledby="sheet-title">
              <p className="vt-mono vt-sheet-kicker">{t({ en: `Change report · pass ${EVENT.before.pass} against ${EVENT.after.pass}`, fr: `Rapport de changement · passage ${EVENT.before.pass} contre ${EVENT.after.pass}`, ar: `تقرير التغيير · المرور ${EVENT.before.pass} مقابل ${EVENT.after.pass}`, da: `تقرير التغيير · الدوزة ${EVENT.before.pass} مقابل ${EVENT.after.pass}` })}</p>
              <h3 id="sheet-title">{place}</h3>
              <dl className="vt-sheet-figs">
                {EVENT.report.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
              </dl>
              <ul className="vt-legend vt-mono" aria-label={t({ en: "How to read the tags on the picture", fr: "Comment lire les étiquettes sur l’image", ar: "كيف تقرأ العلامات على الصورة", da: "كيفاش تقرا العلامات ف التصويرة" })}>
                <li><i aria-hidden="true" />{t({ en: "Changed since the last pass", fr: "Changé depuis le dernier passage", ar: "تغيّر منذ المرور الأخير", da: "تبدّل من آخر دوزة" })}</li>
                <li data-ok><i aria-hidden="true" />{t({ en: "Checked, still passable", fr: "Vérifié, toujours praticable", ar: "تم التحقّق، ما زال صالحًا للعبور", da: "تشاف، باقي كيتداز" })}</li>
              </ul>
              <dl className="vt-sheet-method">
                {EVENT.method.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
              </dl>
              <p className="vt-mono vt-sheet-kicker">{t({ en: "Written to your bucket", fr: "Écrit dans votre bucket", ar: "كُتب في حاويتك", da: "تكتب ف الباكيت ديالك" })}</p>
              <ul className="vt-files vt-mono" dir="ltr">
                {EVENT.files.map(([f, time]) => <li key={f}><span>{f}</span><time>{time}</time></li>)}
              </ul>
              <TaskLink className="vt-textlink" prefill={{ cadence: "change", notes: t({ en: "Change detection: alert me when the area changes.", fr: "Détection des changements : prévenez-moi quand la zone change.", ar: "رصد التغييرات: نبّهني حين تتغيّر المنطقة.", da: "كشف التغييرات: نبّهوني ملي تتبدّل المنطقة." }) }}>{t({ en: "Watch an area of your own", fr: "Surveiller votre propre zone", ar: "راقب منطقة خاصة بك", da: "راقب المنطقة ديالك" })}<span aria-hidden="true">{arrow}</span></TaskLink>
            </aside>
          </div>

          <ol className="vt-timeline" aria-label={t({ en: "The night of 13 October, local time", fr: "La nuit du 13 octobre, heure locale", ar: "ليلة 13 أكتوبر، بالتوقيت المحلي", da: "ليلة 13 أكتوبر، بالساعة المحلية" })}>
            {EVENT.timeline.map(([time, label, text]) => (
              <li key={time}><time className="vt-mono">{time}</time><b>{t(label)}</b><span>{t(text)}</span></li>
            ))}
          </ol>

          <figure className="vt-quote">
            <blockquote><p>{t({
              en: "The river broke its banks at 02:10. By 05:00 the district had a 30 cm mosaic of every road, the flooded ones already flagged, in time to route the first trucks on it.",
              fr: "La rivière est sortie de son lit à 02:10. À 05:00, le district disposait d’une mosaïque à 30 cm de toutes ses routes, les inondées déjà signalées, à temps pour y faire passer les premiers camions.",
              ar: "فاض النهر عن ضفّتيه عند 02:10. وبحلول 05:00 كانت لدى المقاطعة فسيفساء بدقّة 30 سم لكل طرقها، والمغمور منها معلَّم، في الوقت المناسب لتوجيه أولى الشاحنات عليها.",
              da: "الواد فاض ف 02:10. ومع 05:00 كانت عند العمالة تصويرة ب 30 سم ديال كل الطرقان، واللي غرقو معلّمين، فالوقت باش يوجهو عليها أول الكاميوات.",
            })}</p></blockquote>
            <figcaption className="vt-mono">{t({ en: "From the tasking log, night of 13 October", fr: "Extrait du journal de programmation, nuit du 13 octobre", ar: "من سجلّ التكليف، ليلة 13 أكتوبر", da: "من الكارني ديال البرمجة، ليلة 13 أكتوبر" })}</figcaption>
          </figure>
        </div>
      </section>

      <Story />

      <section className="vt-imagery" id="imagery" aria-labelledby="img-title">
        <BandFilters />
        <div className="vt-wrap">
          <div className="vt-section-head vt-head-split">
            <div>
              <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Imagery", fr: "Imagerie", ar: "الصور", da: "التصاور" })}</p>
              <h2 id="img-title">{t({ en: "One frame, three readings.", fr: "Une image, trois lectures.", ar: "إطار واحد، ثلاث قراءات.", da: "إطار واحد، تلاتة ديال القرايات." })}</h2>
            </div>
            <p className="vt-muted">{t({
              en: "Every capture carries eight bands. Change the combination and the same pixels answer a different question: what it looks like, what is growing, and how well.",
              fr: "Chaque capture porte huit bandes. Changez la combinaison et les mêmes pixels répondent à une autre question : à quoi ça ressemble, ce qui pousse, et à quel point.",
              ar: "كل التقاط يحمل ثمانية نطاقات. غيّر التوليفة فتجيب البكسلات نفسها عن سؤال آخر: كيف يبدو المكان، وما الذي ينمو، وبأيّ قوة.",
              da: "كل تصويرة فيها تمنية ديال البوندات. بدّل التركيبة ونفس البيكسلات كيجاوبو على سؤال آخر: كيفاش داير، شنو كينبت، وشحال مزيان.",
            })}</p>
          </div>
          <Bands scenes={scenes} />
        </div>
      </section>

      <section className="vt-passes" id="passes" aria-labelledby="pass-title">
        <div className="vt-wrap">
          <div className="vt-section-head vt-head-split">
            <div>
              <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Next pass", fr: "Prochain passage", ar: "المرور التالي", da: "الدوزة الجاية" })}</p>
              <h2 id="pass-title">{t({ en: "When are we next over you?", fr: "Quand passons-nous au-dessus de vous ?", ar: "متى نمرّ فوقك في المرة القادمة؟", da: "إمتى غادي ندوزو فوقك؟" })}</h2>
            </div>
            <p className="vt-muted">{t({
              en: "One of the forty-eight crosses every point on Earth once every ninety minutes. Pick a city and read the next three passes in that city's own time, then hand the one you want to a planner.",
              fr: "L’un des quarante-huit survole chaque point du globe une fois toutes les quatre-vingt-dix minutes. Choisissez une ville, lisez les trois prochains passages à l’heure locale, puis confiez celui que vous voulez à un planificateur.",
              ar: "يمرّ أحد الأقمار الثمانية والأربعين فوق كل نقطة على الأرض مرة كل تسعين دقيقة. اختر مدينة واقرأ المرورات الثلاثة التالية بتوقيتها المحلي، ثم سلّم المرور الذي تريده إلى مخطّط.",
              da: "واحد من التمنية وربعين كيدوز فوق كل بلاصة ف الأرض مرة كل تسعين دقيقة. ختار مدينة وقرا التلاتة ديال الدوزات الجايين بالساعة ديالها، ومن بعد عطي اللي بغيتي لپلانيفيكاتور.",
            })}</p>
          </div>
          <Passes />
        </div>
      </section>

      <section className="vt-products" id="products" aria-labelledby="prod-title">
        <div className="vt-wrap">
          <div className="vt-section-head">
            <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Products", fr: "Produits", ar: "المنتجات", da: "المنتوجات" })}</p>
            <h2 id="prod-title">{t({ en: "Pixels are the raw material. Answers are the product.", fr: "Les pixels sont la matière première. Les réponses sont le produit.", ar: "البكسلات هي المادة الخام. والأجوبة هي المنتج.", da: "البيكسلات هوما المادة الخام. والأجوبة هوما المنتوج." })}</h2>
          </div>
          <ol className="vt-index">
            {PRODUCTS.map((p, i) => (
              <li key={p.slug}>
                <span className="vt-index-n vt-mono" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t(p.title)}</h3>
                <p className="vt-index-q">{t(p.question)}</p>
                <p className="vt-index-t">{t(p.text)}</p>
                <span className="vt-index-lead vt-mono">{t(p.lead)}</span>
                <TaskLink className="vt-index-go" prefill={{ notes: t({ en: `Product: ${p.title.en}. ${p.question.en}`, fr: `Produit : ${p.title.fr}. ${p.question.fr}`, ar: `المنتج: ${p.title.ar}. ${p.question.ar}`, da: `المنتوج: ${p.title.da ?? p.title.ar}. ${p.question.da ?? p.question.ar}` }), cadence: CADENCE[p.slug] }} aria-label={t({ en: `Request ${p.title.en}`, fr: `Demander : ${p.title.fr}`, ar: `اطلب: ${p.title.ar}`, da: `طلب: ${p.title.da ?? p.title.ar}` })}>
                  {t({ en: "Request", fr: "Demander", ar: "اطلب", da: "طلب" })}<span aria-hidden="true">{arrow}</span>
                </TaskLink>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="vt-dev" id="api" aria-labelledby="api-title">
        <div className="vt-wrap">
          <div className="vt-section-head vt-head-split">
            <div>
              <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "For developers", fr: "Pour les développeurs", ar: "للمطوّرين", da: "للمطوّرين" })}</p>
              <h2 id="api-title">{t({ en: "One request tasks a satellite.", fr: "Une requête suffit à programmer un satellite.", ar: "طلب واحد يكلّف قمرًا صناعيًا.", da: "طلب واحد كيبرمج ساتل." })}</h2>
            </div>
            <p className="vt-muted">{t({
              en: "The console is a client of the same API. Post a polygon and you get a capture window and a price back, then a webhook when the files land in your bucket.",
              fr: "La console est un client de la même API. Envoyez un polygone et vous recevez une fenêtre de capture et un prix, puis un webhook quand les fichiers arrivent dans votre bucket.",
              ar: "لوحة التحكم عميل لواجهة API نفسها. أرسل مضلّعًا فتعود إليك نافذة التقاط وسعر، ثم webhook حين تصل الملفات إلى حاويتك.",
              da: "الكونسول خدام بنفس الـ API. صيفط مضلّع وكيرجع ليك وقت التصويرة والثمن، ومن بعد webhook ملي يوصلو الملفات للباكيت ديالك.",
            })}</p>
          </div>
          <Api />
          <dl className="vt-formats">
            {FORMATS.map(([k, v]) => <div key={k.en}><dt className="vt-mono">{t(k)}</dt><dd>{t(v)}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="vt-pricing" id="pricing" aria-labelledby="price-title">
        <div className="vt-wrap">
          <div className="vt-section-head vt-head-split">
            <div>
              <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" })}</p>
              <h2 id="price-title">{t({ en: "Priced by the square kilometre.", fr: "Facturé au kilomètre carré.", ar: "السعر بالكيلومتر المربع.", da: "الثمن بالكيلومتر مربع." })}</h2>
            </div>
            <p className="vt-muted">{t({
              en: `No seats and no platform fee. You pay for the area you order at the resolution you order it, and the request above comes to ${usd(18 * 91.6)}: 91.6 km² of new tasking at 30 cm.`,
              fr: `Pas de licence par utilisateur, pas de frais de plateforme. Vous payez la surface commandée à la résolution choisie, et la requête ci-dessus revient à ${usd(18 * 91.6)} : 91,6 km² de nouvelle programmation à 30 cm.`,
              ar: `لا اشتراكات بعدد المستخدمين ولا رسوم منصّة. تدفع ثمن المساحة التي تطلبها بالدقّة التي تختارها، والطلب أعلاه يبلغ ${usd(18 * 91.6)}: ‏91.6 كم² من التكليف الجديد بدقّة 30 سم.`,
              da: `بلا اشتراك على كل مستعمل وبلا مصاريف ديال المنصة. كتخلّص المساحة اللي طلبتي بالدقة اللي ختاريتي، والطلب اللي فوق كيجي ${usd(18 * 91.6)}: ‏91.6 كم² ديال برمجة جديدة ب 30 سم.`,
            })}</p>
          </div>
          <div className="vt-table-wrap">
            <table className="vt-table">
              <caption className="vt-sr">{t({ en: "Price in US dollars per square kilometre, by product and resolution", fr: "Prix en dollars américains par kilomètre carré, par produit et par résolution", ar: "السعر بالدولار الأمريكي لكل كيلومتر مربع، حسب المنتج والدقّة", da: "الثمن بالدولار الأمريكي على كل كيلومتر مربع، على حساب المنتوج والدقة" })}</caption>
              <thead>
                <tr>
                  <th scope="col">{t({ en: "Per km², US dollars", fr: "Par km², en dollars US", ar: "لكل كم²، بالدولار الأمريكي", da: "على كل كم²، بالدولار" })}</th>
                  {PRICE_COLS.map((c) => <th key={c.en} scope="col" className="vt-num">{t(c)}</th>)}
                  <th scope="col">{t({ en: "Minimum order", fr: "Commande minimale", ar: "الحد الأدنى للطلب", da: "أقل طلب" })}</th>
                  <th scope="col">{t({ en: "Delivery", fr: "Livraison", ar: "التسليم", da: "التسليم" })}</th>
                </tr>
              </thead>
              <tbody>
                {PRICING.map((r) => (
                  <tr key={r.tier.en}>
                    <th scope="row">{t(r.tier)}<small>{t(r.note)}</small></th>
                    {r.prices.map((v, i) => (
                      <td key={PRICE_COLS[i].en} className="vt-num" data-label={t(PRICE_COLS[i])}>{v === null ? <span className="vt-na" aria-label={t({ en: "Not offered", fr: "Non proposé", ar: "غير متاح", da: "ما كايناش" })}>{t({ en: "n/a", fr: "n.d.", ar: "—" })}</span> : usd(v)}</td>
                    ))}
                    <td data-label={t({ en: "Minimum order", fr: "Commande minimale", ar: "الحد الأدنى للطلب", da: "أقل طلب" })}>{t(r.minimum)}</td>
                    <td data-label={t({ en: "Delivery", fr: "Livraison", ar: "التسليم", da: "التسليم" })}>{t(r.delivery)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="vt-notes">
            {NOTES.map(([b, text]) => <li key={b.en}><b>{t(b)}</b> {t(text)}</li>)}
            <li><b>{t({ en: "Large areas.", fr: "Grandes surfaces.", ar: "المساحات الكبيرة.", da: "المساحات الكبيرة." })}</b> {t({ en: `Above ${num(10000)} km² a month a planner quotes a rate for the programme.`, fr: `Au-delà de ${num(10000)} km² par mois, un planificateur établit un tarif pour le programme.`, ar: `فوق ${num(10000)} كم² شهريًا، يحدّد مخطّط سعرًا للبرنامج كاملًا.`, da: `فوق ${num(10000)} كم² ف الشهر، پلانيفيكاتور كيعطيك ثمن للبرنامج كامل.` })} <Link href={`${BASE}/contact`}>{t({ en: "Talk to a planner", fr: "Parler à un planificateur", ar: "تحدّث إلى مخطّط", da: "هضر مع پلانيفيكاتور" })}<span aria-hidden="true">{arrow}</span></Link></li>
          </ul>
        </div>
      </section>

      <section className="vt-con" id="constellation" aria-labelledby="con-title">
        <div className="vt-wrap">
          <div className="vt-con-top">
            <div className="vt-con-copy">
              <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "The constellation", fr: "La constellation", ar: "الكوكبة", da: "الساتلات" })}</p>
              <h2 id="con-title">{t({ en: "Forty-eight satellites, three planes, one clock.", fr: "Quarante-huit satellites, trois plans, une seule horloge.", ar: "ثمانية وأربعون قمرًا، ثلاثة مستويات، وساعة واحدة.", da: "تمنية وربعين ساتل، تلاتة ديال المستويات، وساعة وحدة." })}</h2>
              <p className="vt-con-fig" aria-label={t({ en: "1,400,000 square kilometres imaged every day", fr: "1 400 000 kilomètres carrés imagés chaque jour", ar: "1,400,000 كيلومتر مربع تُصوَّر كل يوم", da: "1,400,000 كيلومتر مربع كتصوّر كل نهار" })}><Odometer value={1_400_000} duration={2600} locale={lang === "fr" ? "fr-FR" : "en-US"} /> <span>{t({ en: "km² a day", fr: "km² par jour", ar: "كم² يوميًا", da: "كم² ف النهار" })}</span></p>
              <p className="vt-muted">{t({
                en: "That is the area of France every nine and a half hours, each frame cloud-masked and in the archive before the satellite comes round again.",
                fr: "C’est la superficie de la France toutes les neuf heures et demie, chaque image masquée des nuages et archivée avant que le satellite ne repasse.",
                ar: "أي مساحة فرنسا كل تسع ساعات ونصف، وكل إطار مقنّع الغيوم ومحفوظ في الأرشيف قبل أن يعود القمر الصناعي.",
                da: "يعني المساحة ديال فرنسا كل تسعة السوايع ونص، وكل تصويرة منقية من السحاب وف الأرشيف قبل ما يرجع الساتل.",
              })}</p>
            </div>
            <figure className="vt-con-fig-wrap">
              {PHOTOS.night
                ? <img className="vt-con-photo" src={photo("night")} alt={t({ en: "The night side of the Earth from orbit, city lights under a thin blue line of atmosphere", fr: "La face nocturne de la Terre vue d’orbite, les lumières des villes sous une fine ligne bleue d’atmosphère", ar: "الجانب الليلي من الأرض من المدار، أضواء المدن تحت خط أزرق رفيع من الغلاف الجوي", da: "الجيهة ديال الليل ف الأرض من المدار، الضواو ديال المدن تحت خيط زرق رقيق ديال الغلاف الجوي" })} width={1500} height={1000} loading="lazy" decoding="async" />
                : <Planes label={t({ en: "Diagram of the constellation: three orbital planes, sixteen satellites in each, around the Earth", fr: "Schéma de la constellation : trois plans orbitaux de seize satellites chacun autour de la Terre", ar: "رسم للكوكبة: ثلاثة مستويات مدارية، في كلّ منها ستة عشر قمرًا، حول الأرض", da: "رسم ديال الساتلات: تلاتة ديال المستويات، ف كل واحد ستاش ساتل، دايرين بالأرض" })} />}
              <figcaption className="vt-mono">{PHOTOS.night
                ? t({ en: "Night side from VO-22, 512 km", fr: "Face nocturne depuis VO-22, 512 km", ar: "الجانب الليلي من VO-22، على 512 كم", da: "الجيهة ديال الليل من VO-22، على 512 كم" })
                : t({ en: "Three planes of sixteen · 512 km · 97.4°", fr: "Trois plans de seize · 512 km · 97,4°", ar: "ثلاثة مستويات من ستة عشر · 512 كم · ⁦97.4°⁩", da: "تلاتة ديال المستويات ديال ستاش · 512 كم · ⁦97.4°⁩" })}</figcaption>
            </figure>
          </div>

          <dl className="vt-specs">
            {SPECS.map(([k, v, note]) => <div key={k.en}><dt className="vt-mono">{t(k)}</dt><dd>{t(v)}</dd><dd className="vt-spec-note">{t(note)}</dd></div>)}
          </dl>

          <div className="vt-ground" data-photo={PHOTOS.dish || undefined}>
            <div className="vt-ground-copy">
              <h3>{t({ en: "Eleven ground stations", fr: "Onze stations au sol", ar: "إحدى عشرة محطة أرضية", da: "حداشن محطة أرضية" })}</h3>
              <p className="vt-muted">{t({
                en: "Spread from 78° north to 53° south, so a satellite is never more than one orbit from a dish. Every station takes X-band at 1.2 Gbit/s.",
                fr: "Réparties de 78° nord à 53° sud, pour qu’un satellite ne soit jamais à plus d’une orbite d’une antenne. Chaque station reçoit la bande X à 1,2 Gbit/s.",
                ar: "موزّعة من ⁦78°⁩ شمالًا إلى ⁦53°⁩ جنوبًا، فلا يبعد أي قمر أكثر من مدار واحد عن طبق استقبال. وتستقبل كل محطة النطاق X بسرعة 1.2 غيغابت/ث.",
                da: "مفرقين من ⁦78°⁩ شمال حتى ل ⁦53°⁩ جنوب، باش حتى ساتل ما يبعد كثر من مدار واحد على شي پارابول. وكل محطة كتستقبل البوند X ب 1.2 جيگابيت ف الثانية.",
              })}</p>
              <ul className="vt-stations vt-mono">
                {STATIONS.map(([name, lat]) => <li key={name}><span>{t(STATION_NAME[name])}</span><i aria-hidden="true" /><span>{t(latLabel(lat))}</span></li>)}
              </ul>
            </div>
            {PHOTOS.dish && (
              <figure className="vt-ground-photo">
                <img src={photo("dish")} alt={t({ en: "A ground-station dish under the Milky Way in dry scrubland, two smaller dishes and the station building behind it", fr: "L’antenne d’une station au sol sous la Voie lactée dans une brousse sèche, deux antennes plus petites et le bâtiment de la station derrière", ar: "طبق محطة أرضية تحت درب التبّانة في أرض شجيرات جافّة، وخلفه طبقان أصغر ومبنى المحطة", da: "پارابول ديال محطة أرضية تحت درب التبانة ف أرض ناشفة فيها الشجيرات، ومورها جوج پارابولات صغار والبني ديال المحطة" })} width={1500} height={1000} loading="lazy" decoding="async" />
                <figcaption className="vt-mono">{t({ en: "Hartebeesthoek, 26° S", fr: "Hartebeesthoek, 26° S", ar: "هارتبيستهوك، ⁦26°⁩ ج", da: "هارتبيستهوك، ⁦26°⁩ ج" })}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="vt-request" id="request" aria-labelledby="req-title">
        <div className="vt-wrap vt-split">
          <div>
            <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Request imagery", fr: "Demander des images", ar: "اطلب صورًا", da: "طلب التصاور" })}</p>
            <h2 id="req-title">{t({ en: "A capture window within the hour.", fr: "Une fenêtre de capture dans l’heure.", ar: "نافذة التقاط خلال ساعة.", da: "وقت ديال التصويرة ف ساعة." })}</h2>
            <p className="vt-muted">{t({
              en: "Tell us where and how often. A mission planner confirms the next pass, the price and the delivery format, and your first three captures are free.",
              fr: "Dites-nous où et à quelle fréquence. Un planificateur de mission confirme le prochain passage, le prix et le format de livraison, et vos trois premières captures sont offertes.",
              ar: "أخبرنا أين وكم مرة. يؤكّد مخطّط المهام المرور التالي والسعر وصيغة التسليم، والتقاطاتك الثلاثة الأولى مجانية.",
              da: "قول لينا فين وشحال من مرة. پلانيفيكاتور ديال المهام كيأكد الدوزة الجاية، الثمن والفورما ديال التسليم، وأول تلاتة ديال التصاور فابور.",
            })}</p>
            <ul className="vt-ticks">
              <li>{t({ en: "Fixed price per km², no minimum on standard tasking", fr: "Prix fixe au km², sans minimum en programmation standard", ar: "سعر ثابت لكل كم²، بلا حدّ أدنى في التكليف العادي", da: "ثمن ثابت على كل كم²، بلا حد أدنى ف البرمجة العادية" })}</li>
              <li>{t({ en: "Automatic retasking when clouds get in the way", fr: "Reprogrammation automatique quand les nuages gênent", ar: "إعادة تكليف تلقائية حين تعترض الغيوم", da: "البرمجة كتعاود بوحدها ملي يحبس السحاب" })}</li>
              <li>{t({ en: "Delivered to S3, GCS or the console as analysis-ready rasters", fr: "Livré sur S3, GCS ou la console en rasters prêts à l’analyse", ar: "تُسلَّم إلى S3 أو GCS أو لوحة التحكم صورًا جاهزة للتحليل", da: "كيوصلو ل S3، GCS ولا الكونسول واجدين للتحليل" })}</li>
            </ul>
            <p className="vt-mono vt-request-foot">{t({ en: "Planners on duty 24 / 7 · a person replies within the hour", fr: "Planificateurs de permanence 24 h/24 · une personne répond dans l’heure", ar: "المخطّطون في الخدمة على مدار الساعة · يردّ عليك إنسان خلال ساعة", da: "الپلانيفيكاتورات خدامين 24 / 7 · بنادم كيجاوبك ف ساعة" })}</p>
          </div>
          <RequestForm />
        </div>
      </section>
    </>
  );
}
