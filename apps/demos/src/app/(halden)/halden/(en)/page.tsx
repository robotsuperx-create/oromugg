import Link from "@/kit/i18n/client";
import { Odometer, Parallax, Shader, Words } from "@/kit/cine";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ALTITUDE, BASE, CABINS, EXTRAS, HERE, INCLUDED, LEDGER, NAME, NOT_HERE, PHONE, RATES, SEASONS } from "../data";
import { CabinScene } from "../CabinScene";
import { I18N } from "../i18n";
import { Journey } from "../Journey";
import { CabinShot, Seen, Supper } from "../Photos";
import { Seasons } from "../Seasons";
import { Story } from "../Story";
import { StayForm } from "../StayForm";
import { RIDGES } from "../scene";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const { t, lang, num, money } = await getI18n(I18N);
  const euro = (n: number) => money(n, "EUR", { maximumFractionDigits: 0 });
  const ld = { "@context": "https://schema.org", "@type": "LodgingBusiness", name: NAME, url: BASE, description: "Twelve timber cabins at 2,140 metres with a lake sauna, shared suppers and no cars.", address: { "@type": "PostalAddress", addressLocality: "Lom", addressCountry: "NO" }, priceRange: "€540 to €1,480 per night" };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <Parallax as="section" className="cn-hero hd-hero" aria-labelledby="hero-title" strength={16}>
        <Shader frag={RIDGES} params={[0.12, 0, 0, 0]} dpr={1.5} scale={0.8} still={20} />
        <div className="hd-hero-in">
          <p className="hd-mono hd-eyebrow" data-enter style={{ ["--i" as string]: 0 }}>{t({ en: "2,140 m · Four seasons · No cars", fr: "2 140 m · Quatre saisons · Pas de voitures", ar: "2,140 م · أربعة فصول · بلا سيارات", da: "2,140 م · ربعة الفصول · بلا طوموبيلات" })}</p>
          <h1 id="hero-title" className="hd-h1">
            {t({
              en: <><Words text="Where the air" /><br /><Words text="does the healing." accent="healing" delay={3} /></>,
              fr: <><Words text="Ici, c’est l’air" /><br /><Words text="qui vous soigne." accent="soigne" delay={3} /></>,
              ar: <><Words text="هنا، الهواء" /><br /><Words text="هو الذي يشفي." accent="يشفي" delay={2} /></>,
              da: <><Words text="هنا، الهوا" /><br /><Words text="هو اللي كيداوي." accent="كيداوي" delay={2} /></>,
            })}
          </h1>
          <p className="hd-lead" data-enter style={{ ["--i" as string]: 2 }}>
            {t({
              en: "Twelve timber cabins on a high lake in the Norwegian mountains. A sauna on the water, one long table at night, and nothing with an engine beyond the valley gate.",
              fr: "Douze cabanes en bois au bord d’un lac d’altitude, dans les montagnes norvégiennes. Un sauna sur l’eau, une grande table le soir, et rien qui ait un moteur au-delà de la porte de la vallée.",
              ar: "اثنا عشر كوخًا خشبيًا على بحيرة عالية في جبال النرويج. ساونا على الماء، ومائدة طويلة واحدة في المساء، ولا شيء بمحرّك بعد بوابة الوادي.",
              da: "طناشن كوخ ديال الخشب حدا بحيرة عالية ف جبال النرويج. صونا فوق الما، طبلة طويلة وحدة فالليل، وحتى حاجة بموطور ما كتدوز من بعد باب الوادي.",
            })}
          </p>
          <div className="hd-row" data-enter style={{ ["--i" as string]: 3 }}>
            <Link className="hd-btn" href={`${BASE}#stay`}>{t({ en: "Plan a stay", fr: "Préparer un séjour", ar: "خطّط لإقامتك", da: "وجّد الإقامة ديالك" })}</Link>
            <Link className="hd-btn hd-btn-ghost" href={`${BASE}#day`}>{t({ en: "A day at Halden", fr: "Une journée à Halden", ar: "يوم في Halden", da: "نهار ف Halden" })}</Link>
          </div>
        </div>
        <dl className="hd-hero-foot" data-enter="fade" style={{ ["--i" as string]: 5 }}>
          <div><dt>{t({ en: "Where", fr: "Où", ar: "أين", da: "فين" })}</dt><dd><bdi dir="ltr">61°50′ N, 8°34′ E</bdi></dd></div>
          <div><dt>{t({ en: "The way up", fr: "La montée", ar: "الصعود", da: "الطلعة" })}</dt><dd>{t({ en: "Lift from Lom, 11 min", fr: "Téléphérique depuis Lom, 11 min", ar: "مصعد من Lom، 11 دقيقة", da: "التيليفيريك من Lom، 11 دقيقة" })}</dd></div>
          <div><dt>{t({ en: "Open", fr: "Ouvert", ar: "مفتوح", da: "محلول" })}</dt><dd>{t({ en: "All year", fr: "Toute l’année", ar: "طوال السنة", da: "العام كامل" })}</dd></div>
          <div><dt>{t({ en: "From", fr: "À partir de", ar: "ابتداءً من", da: "من" })}</dt><dd>{t({ en: `${euro(540)} a night, all in`, fr: `${euro(540)} la nuit, tout compris`, ar: `${euro(540)} لليلة، شاملًا كل شيء`, da: `${euro(540)} لليلة، كلشي داخل` })}</dd></div>
        </dl>
      </Parallax>

      <section className="hd-place" id="place" aria-labelledby="place-title">
        <div className="hd-wrap hd-place-in">
          <div className="hd-place-say">
            <p className="hd-mono hd-eyebrow">{t({ en: "The place", fr: "Le lieu", ar: "المكان", da: "البلاصة" })}</p>
            <h2 id="place-title" className="hd-sr">{t({ en: "The place", fr: "Le lieu", ar: "المكان", da: "البلاصة" })}</h2>
            <p className="hd-statement">
              {t({
                en: <>Halden is twelve cabins on a lake that was a glacier until the century before last. <em>The road ends 1,758 metres below.</em> What comes up on the lift is you, your bags and tonight&apos;s supper.</>,
                fr: <>Halden, ce sont douze cabanes au bord d’un lac qui était encore un glacier il y a deux siècles. <em>La route s’arrête 1 758 mètres plus bas.</em> Ce qui monte par le téléphérique, c’est vous, vos bagages et le dîner du soir.</>,
                ar: <>Halden اثنا عشر كوخًا على بحيرة كانت نهرًا جليديًا حتى القرن قبل الماضي. <em>تنتهي الطريق على بُعد 1,758 مترًا في الأسفل.</em> وما يصعد في المصعد هو أنت، وأمتعتك، وعشاء الليلة.</>,
                da: <>Halden هي طناشن كوخ حدا بحيرة كانت جليد حتى للقرن اللي قبل اللي فات. <em>الطريق كتسالي 1,758 متر لتحت.</em> اللي كيطلع ف التيليفيريك هو نتا، الباليزات ديالك والعشا ديال الليلة.</>,
              })}
            </p>
            <p className="hd-place-by">{t({
              en: "Marit and Ingrid Halden have kept the place since 2009. One of them will meet your lift.",
              fr: "Marit et Ingrid Halden tiennent le lieu depuis 2009. L’une d’elles vous attendra à l’arrivée du téléphérique.",
              ar: "تدير ماريت وإنغريد هالدن المكان منذ 2009. وستستقبلك إحداهما عند وصول المصعد.",
              da: "ماريت وإنغريد هالدن كيسيرو البلاصة من 2009. وحدة فيهم غادي تستقبلك ملي يوصل التيليفيريك.",
            })}</p>
          </div>
          <dl className="hd-ledger">
            {LEDGER.map((l) => (
              <div key={l.key}>
                <dt className="hd-mono">{t(l.label)}</dt>
                <dd><b>{t(l.value)}</b><span>{t(l.note)}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="hd-creed" id="creed" aria-labelledby="creed-title">
        <div className="hd-wrap">
          <h2 id="creed-title" className="hd-sr">{t({ en: "What is here and what is not", fr: "Ce qu’il y a ici, et ce qu’il n’y a pas", ar: "ما يوجد هنا وما لا يوجد", da: "شنو كاين هنا وشنو ما كاينش" })}</h2>
          <div className="hd-creed-cols">
            <div>
              <p className="hd-mono hd-creed-h">{t({ en: "Here", fr: "Ici", ar: "هنا", da: "كاين" })}</p>
              <ul className="hd-creed-list">{HERE.map((h) => <li key={h.en}>{t(h)}</li>)}</ul>
            </div>
            <div data-not>
              <p className="hd-mono hd-creed-h">{t({ en: "Not here", fr: "Pas ici", ar: "ليس هنا", da: "ما كاينش" })}</p>
              <ul className="hd-creed-list">{NOT_HERE.map((h) => <li key={h.en}><span>{t(h)}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Story />

      <Seen />

      <section className="hd-cabins" id="cabins" aria-labelledby="cab-title">
        <div className="hd-wrap">
          <div className="hd-head">
            <div>
              <p className="hd-mono hd-eyebrow">{t({ en: "Cabins", fr: "Cabanes", ar: "الأكواخ", da: "الكوخات" })}</p>
              <h2 id="cab-title">{t({ en: "Three ways to sleep at two thousand metres.", fr: "Trois façons de dormir à deux mille mètres.", ar: "ثلاث طرق للنوم على ارتفاع ألفي متر.", da: "تلاتة ديال الطرق باش تنعس فوق جوج آلاف متر." })}</h2>
            </div>
            <p className="hd-muted">{t({
              en: "Every cabin is timber from the valley, wool from the farm below and a stove you light yourself. Rates are per night for the whole cabin and include breakfast, supper, the sauna and the lift.",
              fr: "Chaque cabane, c’est du bois de la vallée, de la laine de la ferme d’en bas et un poêle que l’on allume soi-même. Les tarifs s’entendent par nuit pour toute la cabane et comprennent le petit-déjeuner, le dîner, le sauna et le téléphérique.",
              ar: "كل كوخ مبنيّ من خشب الوادي وصوف المزرعة في الأسفل، وفيه موقد تشعله بنفسك. الأسعار لليلة الواحدة للكوخ كاملًا، وتشمل الفطور والعشاء والساونا والمصعد.",
              da: "كل كوخ فيه خشب من الوادي، صوف من الفيرمة اللي لتحت وفرناتشي كتشعلو بيدك. الثمن لليلة على الكوخ كامل، وداخل فيه الفطور، العشا، الصونا والتيليفيريك.",
            })}</p>
          </div>
          <div className="hd-cabin-rows">
            {CABINS.map((c, i) => (
              <div key={c.slug} className="hd-cabin" id={`cabin-${c.slug}`} data-flip={i % 2 === 1 || undefined} role="group" aria-labelledby={`cabin-${c.slug}-name`}>
                <div className="hd-cabin-art">
                  <CabinShot slug={c.slug} name={c.name} />
                  <figure className="hd-plate" data-at={c.slug === "furu" ? "bl" : "br"}>
                    <div className="hd-scene cn-grain"><CabinScene slug={c.slug} /></div>
                    <figcaption className="hd-mono">{t({ en: `Drawn at ${t(c.hour)}`, fr: `Dessinée à ${t(c.hour)}`, ar: `مرسوم عند ${t(c.hour)}`, da: `مرسوم مع ${t(c.hour)}` })}</figcaption>
                  </figure>
                </div>
                <div className="hd-cabin-body">
                  <p className="hd-mono hd-cabin-kind"><span>{String(i + 1).padStart(2, "0")}</span> {t(c.kind)} · {t({ en: `${c.count} of 12`, fr: `${c.count} sur 12`, ar: `${c.count} من 12`, da: `${c.count} من 12` })}</p>
                  <h3 id={`cabin-${c.slug}-name`}>{c.name} <small>{t(c.meaning)}</small></h3>
                  <p className="hd-cabin-text">{t(c.text)}</p>
                  <dl className="hd-spec">
                    <div><dt>{t({ en: "Size", fr: "Surface", ar: "المساحة", da: "المساحة" })}</dt><dd>{t({ en: `${c.m2} m²`, fr: `${c.m2} m²`, ar: `${c.m2} م²`, da: `${c.m2} م²` })}</dd></div>
                    <div><dt>{t({ en: "Sleeps", fr: "Couchages", ar: "عدد الأشخاص", da: "شحال من واحد" })}</dt><dd>{c.sleeps}</dd></div>
                    <div><dt>{t({ en: "Beds", fr: "Lits", ar: "الأسرّة", da: "النواميس" })}</dt><dd>{t(c.beds)}</dd></div>
                    <div><dt>{t({ en: "Fire", fr: "Feu", ar: "النار", da: "العافية" })}</dt><dd>{t(c.stove)}</dd></div>
                    <div><dt>{t({ en: "Water", fr: "Eau", ar: "الماء", da: "الما" })}</dt><dd>{t(c.bath)}</dd></div>
                    <div><dt>{t({ en: "Faces", fr: "Orientation", ar: "الاتجاه", da: "كيشوف" })}</dt><dd>{t(c.view)}</dd></div>
                  </dl>
                  <div className="hd-cabin-foot">
                    <p className="hd-cabin-rate">{t({
                      en: <><span>from</span> <b>{euro(c.rate)}</b> <span>a night, for the cabin</span></>,
                      fr: <><span>à partir de</span> <b>{euro(c.rate)}</b> <span>la nuit, pour la cabane</span></>,
                      ar: <><span>ابتداءً من</span> <b>{euro(c.rate)}</b> <span>لليلة، للكوخ كاملًا</span></>,
                      da: <><span>من</span> <b>{euro(c.rate)}</b> <span>لليلة، على الكوخ كامل</span></>,
                    })}</p>
                    <Link className="hd-link" href={`${BASE}#stay`}>{t({ en: `Plan a stay in ${c.name}`, fr: `Séjourner à ${c.name}`, ar: `خطّط لإقامة في ${c.name}`, da: `وجّد إقامة ف ${c.name}` })}</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Seasons />

      <Supper />

      <section className="hd-way" id="journey" aria-labelledby="way-title">
        <div className="hd-wrap">
          <div className="hd-head">
            <div>
              <p className="hd-mono hd-eyebrow">{t({ en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" })}</p>
              <h2 id="way-title">{t({
                en: <>Five hours of valley. <em>Eleven minutes of sky.</em></>,
                fr: <>Cinq heures de vallée. <em>Onze minutes de ciel.</em></>,
                ar: <>خمس ساعات من الوادي. <em>وإحدى عشرة دقيقة من السماء.</em></>,
                da: <>خمسة السوايع ديال الوادي. <em>وحداش دقيقة ديال السما.</em></>,
              })}</h2>
            </div>
            <p className="hd-way-alt" aria-label={t({ en: `${num(ALTITUDE)} metres`, fr: `${num(ALTITUDE)} mètres`, ar: `${num(ALTITUDE)} متر`, da: `${num(ALTITUDE)} متر` })}>
              <Odometer value={ALTITUDE} duration={2400} locale={lang === "fr" ? "fr-FR" : "en-US"} /><span>{t({ en: " m", fr: " m", ar: " م", da: " م" })}</span>
            </p>
          </div>
          <Journey />
        </div>
      </section>

      <section className="hd-rates" id="rates" aria-labelledby="rates-title">
        <div className="hd-wrap hd-rates-in">
          <div className="hd-rates-side">
            <p className="hd-mono hd-eyebrow">{t({ en: "Rates", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" })}</p>
            <h2 id="rates-title">{t({ en: "One price, and nothing to sign for at supper.", fr: "Un seul prix, et rien à signer au dîner.", ar: "سعر واحد، ولا شيء توقّع عليه عند العشاء.", da: "ثمن واحد، وحتى حاجة ما كتسني عليها ف العشا." })}</h2>
            <div className="hd-incl">
              <div>
                <p className="hd-mono">{t({ en: "In every rate", fr: "Dans chaque tarif", ar: "في كل سعر", da: "داخل ف كل ثمن" })}</p>
                <ul className="hd-ticks">{INCLUDED.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
              </div>
              <div>
                <p className="hd-mono">{t({ en: "Settled when you leave", fr: "Réglé au départ", ar: "يُدفع عند المغادرة", da: "كيتخلص ملي تمشي" })}</p>
                <ul className="hd-plain">{EXTRAS.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
              </div>
            </div>
          </div>
          <div className="hd-rates-table">
            <table>
              <caption className="hd-sr">{t({ en: "Nightly rate for the whole cabin, by season, in euros", fr: "Tarif par nuit pour toute la cabane, par saison, en euros", ar: "سعر الليلة للكوخ كاملًا، حسب الفصل، باليورو", da: "الثمن ديال الليلة على الكوخ كامل، على حساب الفصل، باليورو" })}</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="hd-sr">{t({ en: "Cabin", fr: "Cabane", ar: "الكوخ", da: "الكوخ" })}</span></th>
                  {SEASONS.map((s) => <th key={s.slug} scope="col">{t(s.name)}<small>{t(s.months)}</small></th>)}
                </tr>
              </thead>
              <tbody>
                {CABINS.map((c) => (
                  <tr key={c.slug}>
                    <th scope="row">{c.name}<small>{t(c.kind)} · {t({ en: `sleeps ${c.sleeps}`, fr: `${c.sleeps} couchages`, ar: `يتّسع لـ ${c.sleeps}`, da: `كيدّي ${c.sleeps}` })}</small></th>
                    {SEASONS.map((s) => <td key={s.slug} data-label={t(s.name)} data-low={RATES[c.slug][s.slug] === c.rate || undefined}>{euro(RATES[c.slug][s.slug])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="hd-rates-note">{t({
              en: "Per night for the whole cabin, in euros, taxes included. Two nights at least. Free cancellation until 14 days before you arrive.",
              fr: "Par nuit pour toute la cabane, en euros, taxes comprises. Deux nuits minimum. Annulation gratuite jusqu’à 14 jours avant votre arrivée.",
              ar: "لليلة الواحدة للكوخ كاملًا، باليورو، شاملًا الضرائب. ليلتان على الأقل. الإلغاء مجاني حتى 14 يومًا قبل وصولك.",
              da: "لليلة على الكوخ كامل، باليورو، والضريبة داخلة. جوج ليالي على الأقل. الإلغاء فابور حتى ل 14 يوم قبل ما توصل.",
            })}</p>
          </div>
        </div>
      </section>

      <section className="hd-stay" id="stay" aria-labelledby="stay-title">
        <div className="hd-wrap hd-split">
          <div>
            <p className="hd-mono hd-eyebrow">{t({ en: "Plan a stay", fr: "Préparer un séjour", ar: "خطّط لإقامتك", da: "وجّد الإقامة ديالك" })}</p>
            <h2 id="stay-title">{t({ en: "Tell us when. We will tell you what to pack.", fr: "Dites-nous quand. Nous vous dirons quoi emporter.", ar: "أخبرنا متى، ونخبرك بما تحمله معك.", da: "قول لينا إمتى، وحنا نقولو ليك شنو تجيب معاك." })}</h2>
            <p className="hd-muted">{t({
              en: "Marit answers every request herself, usually the same day. If your dates are full she will suggest the closest ones, and she is honest about the weather.",
              fr: "Marit répond elle-même à chaque demande, en général le jour même. Si vos dates sont complètes, elle vous proposera les plus proches, et elle ne vous cachera rien de la météo.",
              ar: "تردّ ماريت على كل طلب بنفسها، وغالبًا في اليوم نفسه. وإن كانت تواريخك محجوزة اقترحت عليك أقرب تواريخ متاحة، وهي صريحة بشأن الطقس.",
              da: "ماريت كتجاوب على كل طلب بيدها، غالبا ف نفس النهار. إلا كانو التواريخ ديالك عامرين غادي تقترح عليك أقرب تواريخ، وكتقول ليك الصراحة على الجو.",
            })}</p>
            <dl className="hd-desk">
              <div><dt className="hd-mono">{t({ en: "The desk", fr: "La réception", ar: "الاستقبال", da: "الاستقبال" })}</dt><dd>{t({ en: "07:00 to 22:00, every day", fr: "De 07:00 à 22:00, tous les jours", ar: "من 07:00 إلى 22:00، كل يوم", da: "من 07:00 حتى ل 22:00، كل نهار" })}</dd></div>
              <div><dt className="hd-mono">{t({ en: "By phone", fr: "Par téléphone", ar: "بالهاتف", da: "فالتيليفون" })}</dt><dd><a href="tel:+4761550142" dir="ltr">{PHONE}</a></dd></div>
              <div><dt className="hd-mono">{t({ en: "Before you ask", fr: "Avant de demander", ar: "قبل أن تسأل", da: "قبل ما تسول" })}</dt><dd><Link href={`${BASE}/contact#faq`}>{t({ en: "Five things guests want to know", fr: "Cinq choses que les hôtes veulent savoir", ar: "خمسة أشياء يريد الضيوف معرفتها", da: "خمسة ديال الحوايج اللي بغاو الضياف يعرفو" })}</Link></dd></div>
            </dl>
          </div>
          <StayForm />
        </div>
      </section>
    </>
  );
}
