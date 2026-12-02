import { hostUrl } from "@orom/ui";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, KINDS, KIND_LIST, PAPERWORK, PHONE, PHOTOS, PHOTO_META, PROJECTS, STREET, TOWNS_TEXT, W, arrow, estimate, img, money, pct, shortArea, signed, sqft, typical, usd, weeks } from "../data";
import { AreaMap } from "../AreaMap";
import { BeforeAfter } from "../BeforeAfter";
import { I18N } from "../i18n";
import { AtticSection, MudroomElevation, RoomGlyph } from "../Plans";
import { Quote } from "../Quote";
import { Schedule } from "../Schedule";
import { ZipCheck } from "../ZipCheck";
import { CaseRow, CostBar, Head } from "../parts";
import { EstimateProvider, Estimator, HeroQuick } from "../ui";

export const generateMetadata = () => pageMeta(I18N, "", {});

const PERMIT: Record<string, Tx> = {
  kitchen: { en: "Building, electrical, plumbing", fr: "Construction, électricité, plomberie", ar: "البناء والكهرباء والسباكة", da: "البني، الضو، الپلومبري" },
  bath: { en: "Only when fixtures move", fr: "Seulement si les équipements bougent", ar: "فقط عند نقل التجهيزات", da: "غير إلا تبدلات البلاصة ديال اللوازم" },
  basement: { en: "Always, with egress for bedrooms", fr: "Toujours, avec issue de secours pour les chambres", ar: "دائمًا، مع مخرج طوارئ لغرف النوم", da: "ديما، مع منفذ ديال الخروج لبيوت النعاس" },
  deck: { en: "Over 30 in. high, or attached", fr: "Au-delà de 30 po de haut, ou attenante", ar: "فوق 30 بوصة ارتفاعًا، أو متصلة بالبيت", da: "فوق 30 پوس ف العلو، ولا لاصق ف الدار" },
};
const ALSO: [Tx, "mudroom" | "attic", Tx][] = [
  [{ en: "Mudroom built-ins", fr: "Vestiaires d’entrée intégrés", ar: "تجهيزات مدمجة لغرفة المدخل", da: "التجهيزات المبنيين ديال الدخلة" }, "mudroom", { en: "Benches, cubbies and cabinetry built in our shop and fitted in two or three days.", fr: "Bancs, casiers et rangements fabriqués dans notre atelier et posés en deux ou trois jours.", ar: "مقاعد وخانات وخزائن تُصنع في ورشتنا وتُركَّب في يومين أو ثلاثة.", da: "بانكات، خانات ونماليات كيتصاوبو ف الورشة ديالنا وكيتركبو ف جوج ولا تلت أيام." }],
  [{ en: "Attic rooms and home offices", fr: "Combles aménagés et bureaux", ar: "غرف العلّية والمكاتب المنزلية", da: "بيوت السدة والبيروات ديال الدار" }, "attic", { en: "Insulation, skylights, stairs to code and a desk that fits the slope.", fr: "Isolation, fenêtres de toit, escalier aux normes et un bureau qui épouse la pente.", ar: "عزل ونوافذ سقفية ودرج وفق الكود ومكتب يناسب ميل السقف.", da: "العزل، شراجم ف السقف، دروج كيفما كيقول القانون وبيرو على قد الميلة." }],
];

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const jsonLd = {
    "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: "Keystone Renovations", url: `${hostUrl("demos")}${i.href(BASE)}`, telephone: PHONE, inLanguage: i.locale,
    address: { "@type": "PostalAddress", streetAddress: "48 Brickyard Lane", addressLocality: "Denver", addressRegion: "CO", postalCode: "80216", addressCountry: "US" },
    areaServed: ["Denver", "Aurora", "Lakewood", "Englewood", "Littleton", "Arvada", "Wheat Ridge", "Edgewater"],
  };
  const park = PROJECTS[0];
  const rest = PROJECTS.slice(1);
  const k = PHOTO_META.kitchen;
  const a = arrow(i);
  const L = ({ href, children, light }: { href: string; children: React.ReactNode; light?: boolean }) => <Link className={light ? "ks-link ks-link-light" : "ks-link"} href={href}>{children} {a}</Link>;
  const parkSize = sqft(i, park.size);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <EstimateProvider>
        <section className="ks-hero">
          <div className="ks-hero-copy">
            <p className="ks-mono ks-kicker">{t({ en: <>Renovation contractor · Denver metro<span> · Licensed and insured</span></>, fr: <>Entreprise de rénovation · Agglomération de Denver<span> · Agréée et assurée</span></>, ar: <>مقاول ترميم · منطقة دنفر<span> · مرخّص ومؤمَّن</span></>, da: <>مقاول ديال الترميم · دنڤر والنواحي<span> · مرخّص وعندو التأمين</span></> })}</p>
            <h1>{t({ en: "Know the number before the first visit.", fr: "Connaissez le chiffre avant la première visite.", ar: "اعرف الرقم قبل الزيارة الأولى.", da: "عرف الرقم قبل أول زيارة." })}</h1>
            <p className="ks-hero-lead">{t({
              en: <>Kitchens, bathrooms, basements and decks at a fixed, published price. <span>Pick a room and a size. The range you see is the one our estimators start from.</span></>,
              fr: <>Cuisines, salles de bains, sous-sols et terrasses à un prix ferme et publié. <span>Choisissez une pièce et une surface. La fourchette affichée est celle dont partent nos estimateurs.</span></>,
              ar: <>مطابخ وحمّامات وأقبية وشرفات خشبية بسعر ثابت ومُعلَن. <span>اختر غرفة ومساحة. النطاق الذي تراه هو نفسه الذي ينطلق منه مقدّرونا.</span></>,
              da: <>كوزينات، حمّامات، كاڤات وتيراسات بثمن ثابت ومعلن. <span>ختار البيت والمساحة. الثمن اللي كتشوف هو اللي كيبداو منو المقدرين ديالنا.</span></>,
            })}</p>
          </div>
          <figure className="ks-hero-photo">
            <img src={img("kitchen")} alt={t(k.alt)} width={k.w} height={k.h} fetchPriority="high" decoding="async" />
            <span className="ks-hero-dim ks-mono" aria-hidden="true"><i />{t({ en: "26 ft clear, wall removed", fr: "26 pieds libres, mur supprimé", ar: "26 قدمًا بلا عوائق، بعد إزالة الجدار", da: "26 قدم خاوية، الحيط تهدم" })}<i /></span>
            <figcaption>
              <Link href={`${BASE}/projects/${park.slug}`}>
                <span className="ks-mono">{t({ en: `Park Hill kitchen · ${parkSize} · ${weeks(i, park.weeks)}`, fr: `Cuisine à Park Hill · ${parkSize} · ${weeks(i, park.weeks)}`, ar: `مطبخ بارك هيل · ${parkSize} · ${weeks(i, park.weeks)}`, da: `كوزينة بارك هيل · ${parkSize} · ${weeks(i, park.weeks)}` })}</span>
                <b>{t({ en: `Quoted ${usd(i, park.quote)}. Final ${usd(i, park.final)}.`, fr: `Devis ${usd(i, park.quote)}. Final ${usd(i, park.final)}.`, ar: `عرض السعر ${usd(i, park.quote)}. النهائي ${usd(i, park.final)}.`, da: `الدوفي ${usd(i, park.quote)}. الأخير ${usd(i, park.final)}.` })}</b>
                <span className="ks-hero-go">{t({ en: "See the job", fr: "Voir le chantier", ar: "شاهد العمل", da: "شوف الخدمة" })} <i aria-hidden="true">{a}</i></span>
              </Link>
            </figcaption>
          </figure>
          <HeroQuick />
        </section>

        <section className="ks-proof" aria-label={t({ en: "What a Keystone quote commits us to", fr: "Ce à quoi nous engage un devis Keystone", ar: "ما يُلزمنا به عرض سعر Keystone", da: "شنو كيلزمنا الدوفي ديال Keystone" })}>
          <dl>
            <div><dt className="ks-mono">{t({ en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" })}</dt><dd dir="ltr">±5%</dd><p>{t({ en: "The most a fixed quote can move without a change order you sign.", fr: "Le maximum dont un devis ferme peut bouger sans avenant signé par vous.", ar: "أقصى ما يمكن أن يتغيّر به عرض السعر الثابت دون أمر تغيير توقّعه.", da: "أكثر حاجة يقدر يتحرك بيها الدوفي الثابت بلا ورقة تبديل كتسينيها." })}</p></div>
            <div><dt className="ks-mono">{t({ en: "Updates", fr: "Comptes rendus", ar: "التقارير", da: "التقارير" })}</dt><dd>{t({ en: "Weekly", fr: "Chaque semaine", ar: "أسبوعيًا", da: "كل سيمانة" })}</dd><p>{t({ en: "A written update every Friday, with photos and what happens next.", fr: "Un compte rendu écrit chaque vendredi, avec photos et la suite du programme.", ar: "تقرير مكتوب كل جمعة، مع صور وما سيحدث بعد ذلك.", da: "تقرير مكتوب كل جمعة، فيه التصاور وشنو جاي من بعد." })}</p></div>
            <div><dt className="ks-mono">{t({ en: "Held back", fr: "Retenue", ar: "المبلغ المحتجز", da: "المحبوس" })}</dt><dd dir="ltr">10%</dd><p>{t({ en: "Stays with you until the final walkthrough is signed off.", fr: "Reste chez vous jusqu’à la signature de la réception finale.", ar: "يبقى معك حتى التوقيع على جولة الاستلام النهائية.", da: "كيبقى عندك حتى تسيني على التسليم الأخير." })}</p></div>
            <div><dt className="ks-mono">{t({ en: "Warranty", fr: "Garantie", ar: "الضمان", da: "الضمانة" })}</dt><dd>{t({ en: "2 yrs", fr: "2 ans", ar: "سنتان", da: "عامين" })}</dd><p>{t({ en: "On workmanship, on top of every manufacturer's warranty.", fr: "Sur la main-d’œuvre, en plus de chaque garantie fabricant.", ar: "على جودة التنفيذ، إضافة إلى ضمان كل شركة مصنّعة.", da: "على الخدمة، زايد على الضمانة ديال كل مصنع." })}</p></div>
          </dl>
        </section>

        <section className="ks-section ks-est-sec" id="estimate">
          <Head n="01" label={t(W.estimate)} title={t({ en: "Four questions. The same rates our estimators use.", fr: "Quatre questions. Les mêmes tarifs que nos estimateurs.", ar: "أربعة أسئلة. والأسعار نفسها التي يستخدمها مقدّرونا.", da: "ربعة ديال الأسئلة. ونفس الأثمنة اللي كيخدمو بيها المقدرين ديالنا." })}>
            <p>{t({ en: "Change anything and the range, the line items and the weeks on site follow. When it looks right, book the site visit and your answers come with you.", fr: "Changez quoi que ce soit : la fourchette, les lignes et les semaines de chantier suivent. Quand tout vous convient, réservez la visite et vos réponses vous suivent.", ar: "غيّر أي شيء فيتبعه النطاق والبنود وأسابيع العمل. وحين يبدو مناسبًا، احجز الزيارة الميدانية وتنتقل إجاباتك معك.", da: "بدّل أي حاجة والثمن، السطور والسيمانات ديال الشانطي كيتبعو. ملي يبان ليك مزيان، حجز الزيارة والأجوبة ديالك كيمشيو معاك." })}</p>
          </Head>
          <Estimator embedded />
        </section>
      </EstimateProvider>

      <section className="ks-band ks-ba-sec" aria-labelledby="ks-ba-h">
        <div className="ks-band-in">
          <header className="ks-head">
            <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">02</span>{t({ en: `Job 01 · Park Hill · Kitchen, ${parkSize}`, fr: `Chantier 01 · Park Hill · Cuisine, ${parkSize}`, ar: `العمل 01 · بارك هيل · مطبخ، ${parkSize}`, da: `الخدمة 01 · بارك هيل · كوزينة، ${parkSize}` })}</p>
            <h2 className="ks-h2" id="ks-ba-h">{t({ en: "The wall came out. The number held.", fr: "Le mur est tombé. Le chiffre a tenu.", ar: "أُزيل الجدار. وصمد الرقم.", da: "الحيط تهدم. والرقم بقى ثابت." })}</h2>
            <div className="ks-head-side"><p>{t(park.challenge)} {t({ en: "We carried it on a flush beam, put a walnut island where the wall stood and kept the ceiling flat.", fr: "Nous l’avons reporté sur une poutre noyée, installé un îlot en noyer à la place du mur et gardé le plafond plat.", ar: "حملناه على عارضة مدفونة، ووضعنا جزيرة من الجوز مكان الجدار، وأبقينا السقف مستويًا.", da: "هزيناه على پوتر مدفونة، حطينا جزيرة ديال الكركاع ف بلاصة الحيط وخلينا السقف مستوي." })}</p></div>
          </header>
          <div className="ks-ba-grid">
            <BeforeAfter />
            <aside className="ks-ba-facts" data-no-motion>
              <section>
                <h3 className="ks-mono">{t({ en: "Scope", fr: "Travaux", ar: "نطاق العمل", da: "الخدمة" })}</h3>
                <ul className="ks-ticks">{park.did.map((d) => <li key={d.en}>{t(d)}</li>)}</ul>
              </section>
              <section>
                <h3 className="ks-mono">{t({ en: "Schedule", fr: "Calendrier", ar: "الجدول الزمني", da: "الوقت" })}</h3>
                <dl className="ks-pair"><div><dt>{t(W.quoted)}</dt><dd>{weeks(i, park.quotedWeeks)}</dd></div><div><dt>{t(W.onSite)}</dt><dd>{weeks(i, park.weeks)}</dd></div></dl>
              </section>
              <section>
                <h3 className="ks-mono">{t({ en: "Cost", fr: "Coût", ar: "التكلفة", da: "الثمن" })}</h3>
                <dl className="ks-pair"><div><dt>{t(W.quoted)}</dt><dd>{usd(i, park.quote)}</dd></div><div><dt>{t(W.final)}</dt><dd>{usd(i, park.final)}</dd></div></dl>
                <CostBar p={park} legend />
                {park.change && <p className="ks-change"><span className="ks-mono">{t(W.change01)}</span>{t({
                  en: <>{t(park.change[0])}. <b>{signed(i, park.change[1], usd)}</b>, which is {pct(i, park.final, park.quote)} on the quote.</>,
                  fr: <>{t(park.change[0])}. <b>{signed(i, park.change[1], usd)}</b>, soit {pct(i, park.final, park.quote)} sur le devis.</>,
                  ar: <>{t(park.change[0])}. <b>{signed(i, park.change[1], usd)}</b>، أي {pct(i, park.final, park.quote)} على عرض السعر.</>,
                  da: <>{t(park.change[0])}. <b>{signed(i, park.change[1], usd)}</b>، يعني {pct(i, park.final, park.quote)} على الدوفي.</>,
                })}</p>}
              </section>
              <L href={`${BASE}/projects/${park.slug}`}>{t({ en: "The whole job, line by line", fr: "Tout le chantier, ligne par ligne", ar: "العمل كاملًا، بندًا بندًا", da: "الخدمة كاملة، سطر بسطر" })}</L>
            </aside>
          </div>
        </div>
      </section>

      <section className="ks-section ks-quote-sec" aria-labelledby="ks-quote-h">
        <header className="ks-head">
          <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">03</span>{t({ en: "What is in a fixed quote", fr: "Ce que contient un devis ferme", ar: "ما الذي يتضمنه عرض السعر الثابت", da: "شنو كاين ف الدوفي الثابت" })}</p>
          <h2 className="ks-h2" id="ks-quote-h">{t({ en: "One price, and every line that makes it.", fr: "Un prix, et chaque ligne qui le compose.", ar: "سعر واحد، وكل بند يتكوّن منه.", da: "ثمن واحد، وكل سطر اللي داير بيه." })}</h2>
          <div className="ks-head-side"><p>{t({ en: "This is the quote for a typical Denver kitchen: 160 sq ft at Premium finish. Yours arrives within five working days of the site visit and reads the same way.", fr: "Voici le devis d’une cuisine type à Denver : 160 pi² en finition Premium. Le vôtre arrive sous cinq jours ouvrés après la visite et se lit de la même façon.", ar: "هذا عرض السعر لمطبخ معتاد في دنفر: 160 قدمًا مربعًا بتشطيب ممتاز. ويصلك عرضك خلال خمسة أيام عمل من الزيارة الميدانية ويُقرأ بالطريقة نفسها.", da: "هادا هو الدوفي ديال كوزينة عادية ف دنڤر: 160 قدم مربع بفينيسيون پريميوم. الدوفي ديالك كيوصل ف ظرف خمسة أيام ديال الخدمة من بعد الزيارة وكيتقرا بنفس الطريقة." })}</p></div>
        </header>
        <Quote />
      </section>

      <section className="ks-band ks-sched-sec" aria-labelledby="ks-sched-h">
        <div className="ks-band-in">
          <header className="ks-head" data-light>
            <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">04</span>{t({ en: "How a project runs", fr: "Le déroulé d’un projet", ar: "كيف يسير المشروع", da: "كيفاش كيمشي المشروع" })}</p>
            <h2 className="ks-h2" id="ks-sched-h">{t({ en: "Six weeks on site, planned before the first day.", fr: "Six semaines de chantier, planifiées avant le premier jour.", ar: "ستة أسابيع في الموقع، مخطّطة قبل اليوم الأول.", da: "ستة سيمانات ف الشانطي، مخططين قبل أول نهار." })}</h2>
            <div className="ks-head-side"><p>{t({ en: "The same kitchen, as a schedule. Cabinets are ordered during design so they arrive the week the walls are ready for them.", fr: "La même cuisine, sous forme de calendrier. Les meubles sont commandés pendant la conception pour arriver la semaine où les murs sont prêts.", ar: "المطبخ نفسه، في جدول زمني. تُطلب الخزائن أثناء التصميم لتصل في الأسبوع الذي تكون فيه الجدران جاهزة لها.", da: "نفس الكوزينة، ف جدول. النماليات كيتطلبو وقت التصميم باش يوصلو ف السيمانة اللي كيكونو فيها الحيوط واجدين." })}</p><L href={`${BASE}/process`} light>{t({ en: "How we work, step by step", fr: "Notre méthode, étape par étape", ar: "طريقة عملنا، خطوة بخطوة", da: "كيفاش كنخدمو، خطوة بخطوة" })}</L></div>
          </header>
          <Schedule />
        </div>
      </section>

      <section className="ks-section ks-rows-sec" aria-labelledby="ks-rows-h">
        <header className="ks-head">
          <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">05</span>{t({ en: "Recent projects", fr: "Réalisations récentes", ar: "مشاريع حديثة", da: "مشاريع جداد" })}</p>
          <h2 className="ks-h2" id="ks-rows-h">{t({ en: "What was quoted, and what it cost.", fr: "Ce qui était au devis, et ce que cela a coûté.", ar: "ما كان في عرض السعر، وما كلّفه فعلًا.", da: "شنو كان ف الدوفي، وشحال كلف بصح." })}</h2>
          <div className="ks-head-side"><p>{t({ en: "Five more finished jobs.", fr: "Cinq autres chantiers terminés.", ar: "خمسة أعمال منجزة أخرى.", da: "خمسة ديال الخدمات أخرى ساليين." })} {t(W.bandKey)}</p><L href={`${BASE}/projects`}>{t(W.allProjects)}</L></div>
        </header>
        <ol className="ks-rows-list">{rest.map((p, n) => <CaseRow key={p.slug} p={p} n={n + 2} />)}</ol>
      </section>

      <section className="ks-band ks-index-sec" aria-labelledby="ks-index-h">
        <div className="ks-band-in">
          <header className="ks-head">
            <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">06</span>{t({ en: "What we build", fr: "Ce que nous construisons", ar: "ما نبنيه", da: "شنو كنبنيو" })}</p>
            <h2 className="ks-h2" id="ks-index-h">{t({ en: "Four kinds of job, priced by the square foot.", fr: "Quatre types de chantier, chiffrés au pied carré.", ar: "أربعة أنواع من الأعمال، مسعّرة بالقدم المربع.", da: "ربعة ديال الأنواع ديال الخدمة، الثمن بالقدم المربع." })}</h2>
            <div className="ks-head-side"><p>{t({ en: "Each rate is for Standard finish and covers everything on that service's list. Premium multiplies it by 1.45, Luxury by 2.10. These are the numbers the estimator above runs on.", fr: "Chaque tarif s’entend en finition Standard et couvre tout ce que liste le service. Premium le multiplie par 1,45, Luxe par 2,10. Ce sont les chiffres qu’utilise l’estimateur ci-dessus.", ar: "كل سعر هو للتشطيب العادي ويغطي كل ما في قائمة تلك الخدمة. يضربه التشطيب الممتاز في 1.45، والفاخر في 2.10. هذه هي الأرقام التي تعمل بها أداة التقدير أعلاه.", da: "كل ثمن هو ديال الفينيسيون ستاندار وفيه كلشي اللي ف اللائحة ديال داك الخدمة. پريميوم كيضربو ف 1.45، ولوكس ف 2.10. هادو هما الأرقام اللي خدام بيهم التقدير اللي الفوق." })}</p><L href={`${BASE}/services`}>{t({ en: "Every service, in full", fr: "Tous les services, en détail", ar: "كل الخدمات، بالتفصيل", da: "كاع الخدمات، بالتفصيل" })}</L></div>
          </header>
          <div className="ks-index" role="table" aria-label={t({ en: "Services and starting prices", fr: "Services et prix de départ", ar: "الخدمات والأسعار الابتدائية", da: "الخدمات والأثمنة اللولة" })}>
            <div role="row" className="ks-index-head ks-mono"><span role="columnheader">{t({ en: "Service", fr: "Service", ar: "الخدمة", da: "الخدمة" })}</span><span role="columnheader">{t({ en: "From", fr: "Dès", ar: "ابتداءً من", da: "من" })}</span><span role="columnheader">{t({ en: "Typical job", fr: "Chantier type", ar: "عمل معتاد", da: "خدمة عادية" })}</span><span role="columnheader">{t(W.onSite)}</span><span role="columnheader">{t({ en: "Permit", fr: "Permis", ar: "التصريح", da: "الرخصة" })}</span></div>
            {KIND_LIST.map((id) => {
              const s = KINDS[id];
              const ty = typical(id);
              return (
                <div role="row" key={id} className="ks-index-row">
                  <span role="rowheader"><Link className="ks-index-link" href={`${BASE}/services/${s.slug}`}><RoomGlyph kind={id} /><span><strong>{t(s.name)}</strong><small>{t(s.short)}</small></span></Link></span>
                  <span role="cell" data-l={t({ en: "From", fr: "Dès", ar: "ابتداءً من", da: "من" })}><b>{usd(i, s.base)}</b><small className="ks-mono">{t({ en: "per sq ft", fr: "le pi²", ar: "للقدم المربع", da: "للقدم المربع" })}</small></span>
                  <span role="cell" data-l={t({ en: "Typical job", fr: "Chantier type", ar: "عمل معتاد", da: "خدمة عادية" })}><b>{money(i, estimate(id, ty, "pre", []).mid)}</b><small className="ks-mono">{t({ en: `${ty} sq ft, Premium`, fr: `${ty} pi², Premium`, ar: `${ty} قدمًا مربعًا، ممتاز`, da: `${ty} قدم مربع، پريميوم` })}</small></span>
                  <span role="cell" data-l={t(W.onSite)}><b>{weeks(i, s.weeks)}</b></span>
                  <span role="cell" data-l={t({ en: "Permit", fr: "Permis", ar: "التصريح", da: "الرخصة" })}><small>{t(PERMIT[id])}</small></span>
                </div>
              );
            })}
          </div>
          <div className="ks-also">
            <p className="ks-mono">{t({ en: "Also built, priced at the site visit", fr: "Également réalisés, chiffrés lors de la visite", ar: "ننفّذ أيضًا، ويُسعَّر في الزيارة الميدانية", da: "كنديرو حتى هادو، والثمن ف الزيارة" })}</p>
            <ul>
              {ALSO.map(([name, key, text]) => (
                <li key={key}>
                  <div className="ks-also-pic">
                    {PHOTOS[key]
                      ? <img src={img(key)} alt={t(PHOTO_META[key].alt)} width={PHOTO_META[key].w} height={PHOTO_META[key].h} loading="lazy" decoding="async" />
                      : key === "mudroom" ? <MudroomElevation t={t} /> : <AtticSection t={t} />}
                  </div>
                  <strong>{t(name)}</strong><span>{t(text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ks-section ks-crew-sec" aria-labelledby="ks-crew-h">
        <header className="ks-head">
          <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">07</span>{t({ en: "Crew and paperwork", fr: "Équipe et documents", ar: "الفريق والأوراق", da: "الفريق والوراق" })}</p>
          <h2 className="ks-h2" id="ks-crew-h">{t({ en: "Licensed, insured, and written down.", fr: "Agréés, assurés, et tout par écrit.", ar: "مرخّصون، ومؤمَّنون، وكل شيء مكتوب.", da: "مرخّصين، عندنا التأمين، وكلشي مكتوب." })}</h2>
        </header>
        <div className="ks-crew-grid">
          <div className="ks-paper">
            <dl className="ks-ledger">
              {PAPERWORK.map(([term, fact, note]) => <div key={term.en}><dt className="ks-mono">{t(term)}</dt><dd><b>{t(fact)}</b><span>{t(note)}</span></dd></div>)}
            </dl>
            {PHOTOS.crew ? (
              <figure className="ks-crew-photo">
                <img src={img("crew")} alt={t(PHOTO_META.crew.alt)} width={PHOTO_META.crew.w} height={PHOTO_META.crew.h} loading="lazy" decoding="async" />
                <figcaption className="ks-mono">{t({ en: "Scribing a cabinet panel on site. Our carpenters are on our own payroll.", fr: "Traçage d’un panneau de meuble sur le chantier. Nos menuisiers sont nos salariés.", ar: "تعليم لوح خزانة في الموقع. نجّارونا موظفون لدينا.", da: "كنعلمو لوحة ديال نمالية ف الشانطي. النجارة ديالنا خدامين عندنا." })}</figcaption>
              </figure>
            ) : (
              <dl className="ks-roster" data-no-motion>
                <div><dd>2</dd><dt>{t({ en: "Estimators who measure every job themselves", fr: "Estimateurs qui mesurent eux-mêmes chaque chantier", ar: "مقدّران يقيسان كل عمل بنفسيهما", da: "جوج مقدرين كيقيسو كل خدمة براسهم" })}</dt></div>
                <div><dd>1</dd><dt>{t({ en: "Project manager per job, first day to last", fr: "Chef de projet par chantier, du premier au dernier jour", ar: "مدير مشروع لكل عمل، من أول يوم إلى آخره", da: "مسؤول واحد على كل خدمة، من أول نهار حتى للأخير" })}</dt></div>
                <div><dd>11</dd><dt>{t({ en: "Carpenters, tilers and finishers on our payroll", fr: "Menuisiers, carreleurs et finisseurs salariés", ar: "نجّارون ومبلّطون وعمّال تشطيب على رواتبنا", da: "نجارة، زلايجية وصحاب الفينيسيون خدامين عندنا" })}</dt></div>
              </dl>
            )}
          </div>
          <figure className="ks-area">
            <div className="ks-area-sheet">
              <AreaMap />
              <ol className="ks-area-key ks-mono">
                {PROJECTS.map((p, n) => <li key={p.slug}><b>{n + 1}</b><Link href={`${BASE}/projects/${p.slug}`}>{shortArea(i, p)} · {i.lang === "en" ? p.kind : t(KINDS[p.kind].name)}</Link></li>)}
              </ol>
            </div>
            <figcaption>
              <p>{t({
                en: <><strong>Where we work.</strong> {t(TOWNS_TEXT)}, from the yard at {STREET}.</>,
                fr: <><strong>Où nous intervenons.</strong> {t(TOWNS_TEXT)}, depuis notre dépôt au {STREET}.</>,
                ar: <><strong>أين نعمل.</strong> {t(TOWNS_TEXT)}، انطلاقًا من مستودعنا في <bdi dir="ltr">{STREET}</bdi>.</>,
                da: <><strong>فين كنخدمو.</strong> {t(TOWNS_TEXT)}، من الدپو ديالنا ف <bdi dir="ltr">{STREET}</bdi>.</>,
              })}</p>
              <ZipCheck />
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
