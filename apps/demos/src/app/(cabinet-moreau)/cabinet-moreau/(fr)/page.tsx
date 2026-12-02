import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ARTICLES, BASE, EMAIL, FIRST_DAYS, FIRST_DAYS_MARKS, TEAM, fx } from "../data";
import { I18N } from "../i18n";
import { CarteVisite, NewsIndex, OfferLedger, Plate, TableauDeBord } from "../parts";
import { Simulateur } from "../Simulateur";
import { NextStamp } from "../NextStamp";
import { CalendarStrip } from "../CalendarStrip";

export const generateMetadata = () => pageMeta(I18N, "", {});

const TRUST: [string, Tx, Tx][] = [
  ["I", { fr: "Prix fixe", en: "Fixed price", ar: "ثمن ثابت", da: "ثمن ثابت" }, { fr: "pour l’exercice, écrit dans la lettre de mission", en: "for the year, written into the engagement letter", ar: "للسنة المالية، مكتوب في رسالة المهمة", da: "للعام كامل، مكتوب فرسالة المهمة" }],
  ["II", { fr: "Un interlocuteur", en: "One contact", ar: "محاور واحد", da: "واحد كيتبعك" }, { fr: "qui connaît votre dossier, du premier jour au bilan", en: "who knows your file, from day one to the year-end", ar: "يعرف ملفك، من اليوم الأول إلى الحصيلة", da: "كيعرف الملف ديالك، من النهار اللول حتى للحصيلة" }],
  ["III", { fr: "24 h ouvrées", en: "One working day", ar: "24 ساعة عمل", da: "24 ساعة ديال الخدمة" }, { fr: "pour répondre à vos questions", en: "to answer your questions", ar: "للإجابة عن أسئلتك", da: "باش نجاوبو على السوالات ديالك" }],
  ["IV", { fr: "Alertes", en: "Alerts", ar: "تنبيهات", da: "تنبيهات" }, { fr: "avant chaque échéance, dans votre espace et par e-mail", en: "before every deadline, in your client area and by email", ar: "قبل كل أجل، في فضائك وعبر البريد الإلكتروني", da: "قبل كل أجل، فالفضاء ديالك وفالإيميل" }],
];

export default async function Home() {
  const { t, lang, rtl } = await getI18n(I18N);
  const { eur, ht } = fx(lang);
  const arrow = rtl ? "←" : "→";
  const biz = {
    "@context": "https://schema.org", "@type": "AccountingService", name: "Cabinet Moreau", telephone: "+33 4 65 71 20 14", email: EMAIL, priceRange: "39 € – 320 € HT par mois", areaServed: "Lyon",
    address: { "@type": "PostalAddress", streetAddress: "14 rue Vauban", postalCode: "69006", addressLocality: "Lyon", addressCountry: "FR" },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "18:30" }],
  };
  const span = FIRST_DAYS.find((s) => s.to !== undefined)!;
  const dayN = (d: number) => t({ fr: `Jour ${d}`, en: `Day ${d}`, ar: `اليوم ${d}`, da: `النهار ${d}` });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(biz) }} />

      {/* I. Ouverture : deux lignes, la photo du bureau, le cachet de la prochaine échéance */}
      <section className="cm-hero" aria-labelledby="h-hero">
        <div className="cm-hero-top">
          <p className="cm-eyebrow">{t({ fr: "Expert-comptable · Lyon 6ᵉ", en: "Chartered accountants · Lyon 6th", ar: "خبير محاسب · ليون 6", da: "خبير فالمحاسبة · ليون 6" })}</p>
          <p className="cm-hero-ordre">{t({ fr: "Inscrit à l’Ordre des experts-comptables · depuis 2011", en: "Registered with the Ordre des experts-comptables · since 2011", ar: "مسجّل في هيئة الخبراء المحاسبين · منذ 2011", da: "مسجل فهيئة الخبراء المحاسبين · من 2011" })}</p>
        </div>
        <h1 id="h-hero">{t({
          fr: <><span>Vos comptes, <em>tenus</em>.</span> <span>Vos échéances, <em>tenues</em>.</span></>,
          en: <><span>Your books, <em>kept</em>.</span> <span>Your deadlines, <em>met</em>.</span></>,
          ar: <><span>حساباتك، <em>مضبوطة</em>.</span> <span>آجالك، <em>محترمة</em>.</span></>,
          da: <><span>الحسابات ديالك، <em>مضبوطة</em>.</span> <span>الآجال ديالك، <em>محترمة</em>.</span></>,
        })}</h1>
        <div className="cm-hero-body">
          <div className="cm-hero-copy">
            <p className="cm-lead">{t({
              fr: "Pour les indépendants et les TPE : nous tenons la comptabilité, préparons le bilan et déclarons la TVA. Vous déposez vos pièces en ligne, nous vous prévenons avant chaque échéance.",
              en: "For freelancers and small businesses: we keep the books, prepare the annual accounts and file your VAT. You upload your documents online, and we warn you before every deadline.",
              ar: "للمستقلين والمقاولات الصغيرة: نمسك المحاسبة، ونُعدّ الحصيلة، ونصرّح بضريبة القيمة المضافة. تودع وثائقك عبر الإنترنت، ونُنبّهك قبل كل أجل.",
              da: "للمستقلين والشركات الصغيرة: كنمسكو الحسابات، كنوجدو الحصيلة وكنصرحو بالـTVA. نتا كتحط الوراق ديالك أونلاين، وحنا كنفكروك قبل كل أجل.",
            })}</p>
            <div className="cm-cta"><a className="cm-btn" href="#simulateur">{t({ fr: "Calculer mes honoraires", en: "Work out my fees", ar: "احسب أتعابي", da: "حسب الأتعاب ديالي" })}</a><Link className="cm-btn cm-btn-ghost" href={`${BASE}/rendez-vous`}>{t({ fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" })}</Link></div>
            <p className="cm-hero-client">{t({ fr: "Déjà client ?", en: "Already a client?", ar: "عميل بالفعل؟", da: "ديجا كليان؟" })} <Link href={`${BASE}/espace-client`}>{t({ fr: "Ouvrir l’espace client", en: "Open the client area", ar: "افتح فضاء العميل", da: "حل الفضاء ديال الكليان" })}</Link></p>
          </div>
          <div className="cm-hero-fig">
            <img src="/img/cabinet-moreau/hero.webp" alt={t({ fr: "Le bureau du cabinet rue Vauban : parquet, moulures et fenêtres sur cour", en: "The firm’s office on rue Vauban: parquet floor, mouldings and windows onto the courtyard", ar: "مكتب الشركة في شارع فوبان: أرضية خشبية، وزخارف جصية، ونوافذ تطل على الفناء", da: "المكتب فزنقة فوبان: الباركي، الزواق فالسقف، والسراجم على الفناء" })} width={1680} height={944} fetchPriority="high" />
            <NextStamp />
          </div>
        </div>
      </section>

      <section className="cm-trust" aria-label={t({ fr: "Nos engagements", en: "Our commitments", ar: "التزاماتنا", da: "الالتزامات ديالنا" })}>
        <ul>{TRUST.map(([n, b, x]) => <li key={n}><i aria-hidden="true">{n}</i><b>{t(b)}</b><span>{t(x)}</span></li>)}</ul>
      </section>

      {/* II. Le grand livre des offres */}
      <section className="cm-section cm-ledger" aria-labelledby="h-offres">
        <div className="cm-section-head">
          <div>
            <p className="cm-eyebrow">{t({ fr: "Nos offres", en: "Our packages", ar: "عروضنا", da: "العروض ديالنا" })}</p>
            <h2 id="h-offres" className="cm-h2">{t({ fr: <>Trois offres, <em>un prix écrit d’avance</em>.</>, en: <>Three packages, <em>a price written in advance</em>.</>, ar: <>ثلاثة عروض، <em>وثمن مكتوب مسبقًا</em>.</>, da: <>تلاتة د العروض، <em>وثمن مكتوب من الأول</em>.</> })}</h2>
          </div>
          <p className="cm-section-aside">{t({ fr: "Choisissez selon votre forme juridique et vos salariés. Tout ce que comprend chaque forfait tient dans ce tableau, ligne par ligne.", en: "Choose by your legal form and your staff. Everything each package includes is in this table, line by line.", ar: "اختر حسب شكلك القانوني وعدد أجرائك. كل ما تتضمنه كل باقة موجود في هذا الجدول، سطرًا بسطر.", da: "ختار على حساب الشكل القانوني ديالك والخدامة. كلشي اللي فكل باقة كاين فهاد الجدول، سطر بسطر." })}</p>
        </div>
        <OfferLedger labelledBy="h-offres" />
        <p className="cm-fine cm-ledger-fine">{t({
          fr: `Lettre de mission signée avant tout démarrage. Sans engagement au-delà de l’exercice en cours. Création d’entreprise : forfait de ${eur(490)} HT.`,
          en: `Engagement letter signed before any work starts. No commitment beyond the current year. Starting a business: ${eur(490)} excl. VAT package.`,
          ar: `توقيع رسالة المهمة قبل أي انطلاق. دون التزام بعد السنة المالية الجارية. تأسيس المقاولة: باقة بـ${eur(490)} ${ht}.`,
          da: `رسالة المهمة كتتسنى قبل ما نبداو. بلا التزام من بعد هاد العام. تأسيس الشركة: باقة ب ${eur(490)} ${ht}.`,
        })} <Link className="cm-more" href={`${BASE}/offres`}>{t({ fr: "Options et questions fréquentes", en: "Options and common questions", ar: "الخيارات والأسئلة الشائعة", da: "الخيارات والسوالات اللي كيتعاودو" })} <span aria-hidden="true">{arrow}</span></Link></p>
      </section>

      {/* III. L'instrument : le simulateur et son devis */}
      <Simulateur />

      {/* IV. Les quatre-vingt-dix premiers jours */}
      <section className="cm-section cm-first" aria-labelledby="h-how">
        <div className="cm-section-head">
          <div>
            <p className="cm-eyebrow">{t({ fr: "Comment ça se passe", en: "How it works", ar: "كيف يجري الأمر", da: "كيفاش كتدوز" })}</p>
            <h2 id="h-how" className="cm-h2">{t({ fr: <>Vos quatre-vingt-dix <em>premiers jours</em>.</>, en: <>Your first <em>ninety days</em>.</>, ar: <>أيامك التسعون <em>الأولى</em>.</>, da: <>التسعين يوم <em>اللولين ديالك</em>.</> })}</h2>
          </div>
          <p className="cm-section-aside">{t({ fr: "Changer d’expert-comptable ne demande ni préavis compliqué ni ressaisie. Voici le calendrier d’une reprise de dossier, jour par jour.", en: "Changing accountant needs no complicated notice and no re-entering. Here is how a takeover works, day by day.", ar: "تغيير الخبير المحاسب لا يتطلب إشعارًا معقدًا ولا إعادة إدخال. إليك رزنامة تسلّم الملف، يومًا بيوم.", da: "تبدال المحاسب ما فيه لا إشعار معقد لا تعاود تكتب والو. ها كيفاش كنشدو الملف، نهار بنهار." })}</p>
        </div>
        <div className="cm-rule" aria-hidden="true">
          {Array.from({ length: 91 }, (_, d) => <span key={d} className="cm-rule-tick" data-five={d % 5 === 0 || undefined} style={{ ["--d" as string]: d }} />)}
          <span className="cm-rule-span" style={{ ["--a" as string]: span.from, ["--b" as string]: span.to }} />
          {[0, 30, 60, 90].map((d) => <span key={d} className="cm-rule-major" style={{ ["--d" as string]: d }}><i>{d === 0 ? dayN(1) : t({ fr: `J + ${d}`, en: `D + ${d}`, ar: `اليوم ${d}`, da: `النهار ${d}` })}</i></span>)}
          {FIRST_DAYS.map((s, i) => <span key={s.title.fr} className="cm-rule-pin" style={{ ["--d" as string]: s.to ?? s.from }}>{i + 1}</span>)}
          {FIRST_DAYS_MARKS.map(([d, x]) => <span key={d} className="cm-rule-mark" style={{ ["--d" as string]: d }}><i>{t(x)}</i></span>)}
        </div>
        <ol className="cm-j90">
          {FIRST_DAYS.map((s, i) => (
            <li key={s.title.fr}>
              <p className="cm-j90-when"><span aria-hidden="true">{i + 1}</span>{t(s.when)}</p>
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
              <p className="cm-j90-proof">{t(s.proof)}</p>
            </li>
          ))}
        </ol>
        <ul className="cm-j90-marks">
          {FIRST_DAYS_MARKS.map(([d, x]) => <li key={d}><b>{dayN(d)}</b>{t(x)}</li>)}
        </ul>
      </section>

      {/* V. Ce que vous recevez chaque mois */}
      <section className="cm-band cm-monthly" aria-labelledby="h-espace">
        <div className="cm-monthly-copy">
          <p className="cm-eyebrow">{t({ fr: "Chaque mois, dans votre espace client", en: "Every month, in your client area", ar: "كل شهر، في فضاء العميل", da: "كل شهر، فالفضاء ديالك" })}</p>
          <h2 id="h-espace" className="cm-h2">{t({ fr: <>Une page de chiffres. <em>Pas un classeur.</em></>, en: <>One page of figures. <em>Not a binder.</em></>, ar: <>صفحة واحدة من الأرقام. <em>لا مجلد كامل.</em></>, da: <>صفحة وحدة ديال الأرقام. <em>ماشي كلاسور.</em></> })}</h2>
          <p className="cm-lead">{t({ fr: "Le 10 du mois, votre tableau de bord vous attend : quatre chiffres, une courbe, et trois lignes écrites par la personne qui tient vos comptes.", en: "On the 10th of each month, your dashboard is waiting: four figures, a chart, and three lines written by the person who keeps your books.", ar: "يوم 10 من كل شهر، تنتظرك لوحة القيادة: أربعة أرقام، ومنحنى، وثلاثة أسطر يكتبها من يمسك حساباتك.", da: "نهار 10 فكل شهر، التابلو ديالك كيتسناك: ربعة د الأرقام، منحنى، وتلاتة د السطور كيكتبهم اللي ماسك الحسابات ديالك." })}</p>
          <ul className="cm-ticks">
            <li>{t({ fr: "Chiffre d’affaires, marge et trésorerie du mois, comparés à l’an dernier.", en: "The month’s revenue, margin and cash, compared with last year.", ar: "رقم معاملات الشهر وهامشه وخزينته، مقارنة بالسنة الماضية.", da: "رقم المعاملات، الربح والصندوق ديال الشهر، مقارنين مع العام اللي فات." })}</li>
            <li>{t({ fr: "La TVA à payer, avec sa date, avant qu’elle ne tombe.", en: "The VAT to pay, with its date, before it falls due.", ar: "الضريبة المستحقة مع تاريخها، قبل حلول أجلها.", da: "الـTVA اللي خاصها تتخلص، بالتاريخ ديالها، قبل ما يطيح الأجل." })}</li>
            <li>{t({ fr: "Vos déclarations à valider et vos pièces à déposer, au même endroit.", en: "Returns to approve and documents to upload, in the same place.", ar: "التصريحات التي يجب المصادقة عليها والوثائق التي يجب إيداعها، في المكان نفسه.", da: "التصريحات اللي خاصك تصادق عليهم والوراق اللي خاصك تحط، فنفس البلاصة." })}</li>
            <li>{t({ fr: "Bilans, procès-verbaux et lettre de mission, classés par exercice.", en: "Annual accounts, minutes and the engagement letter, filed by year.", ar: "الحصائل، والمحاضر، ورسالة المهمة، مرتبة حسب السنة المالية.", da: "الحصائل، المحاضر ورسالة المهمة، مرتبين على حساب العام." })}</li>
          </ul>
          <p className="cm-fine">{t({ fr: `L’espace client est compris dans toutes les offres. Le tableau de bord mensuel est une option à ${eur(45)} HT par mois.`, en: `The client area is included in every package. The monthly dashboard is an option at ${eur(45)} excl. VAT a month.`, ar: `فضاء العميل مشمول في كل العروض. لوحة القيادة الشهرية خيار بـ${eur(45)} ${ht} شهريًا.`, da: `الفضاء ديال الكليان داخل فكاع العروض. التابلو ديال كل شهر خيار ب ${eur(45)} ${ht} فالشهر.` })}</p>
          <div className="cm-cta"><Link className="cm-btn" href={`${BASE}/espace-client`}>{t({ fr: "Ouvrir l’espace client", en: "Open the client area", ar: "افتح فضاء العميل", da: "حل الفضاء ديال الكليان" })}</Link><Link className="cm-btn cm-btn-ghost" href={`${BASE}/devenir-client`}>{t({ fr: "Devenir client en ligne", en: "Become a client online", ar: "كن عميلًا عبر الإنترنت", da: "ولي كليان أونلاين" })}</Link></div>
        </div>
        <TableauDeBord />
      </section>

      {/* VI. La frise fiscale des quatre-vingt-dix prochains jours */}
      <section className="cm-section cm-cal90" aria-labelledby="h-dl">
        <div className="cm-section-head">
          <div>
            <p className="cm-eyebrow">{t({ fr: "Calendrier fiscal", en: "Tax calendar", ar: "الرزنامة الضريبية", da: "الأجندة ديال الضرائب" })}</p>
            <h2 id="h-dl" className="cm-h2">{t({ fr: <>Les quatre-vingt-dix <em>prochains jours</em>.</>, en: <>The next <em>ninety days</em>.</>, ar: <>الأيام التسعون <em>القادمة</em>.</>, da: <>التسعين يوم <em>الجايين</em>.</> })}</h2>
          </div>
          <p className="cm-section-aside">{t({ fr: "Choisissez votre statut : la frise pose vos échéances fiscales et sociales sur leurs dates. Nous préparons chacune d’elles et vous prévenons avant.", en: "Choose your legal form: the timeline places your tax and payroll deadlines on their dates. We prepare each one and warn you beforehand.", ar: "اختر شكلك القانوني: يضع الشريط آجالك الضريبية والاجتماعية على تواريخها. نُعدّ كل واحد منها ونُنبّهك قبله.", da: "ختار الشكل القانوني ديالك: الشريط كيحط الآجال ديال الضرائب والاجتماعي فالتواريخ ديالهم. كنوجدو كل واحد وكنفكروك قبل." })}</p>
        </div>
        <CalendarStrip />
      </section>

      {/* VII. L'équipe */}
      <section className="cm-team-band" aria-labelledby="h-team">
        <div className="cm-team-in">
          <div className="cm-section-head">
            <div>
              <p className="cm-eyebrow">{t({ fr: "Le cabinet", en: "The firm", ar: "المكتب", da: "المكتب" })}</p>
              <h2 id="h-team" className="cm-h2">{t({ fr: <>Quatre personnes, <em>un seul dossier</em>&nbsp;: le vôtre.</>, en: <>Four people, <em>one file</em>: yours.</>, ar: <>أربعة أشخاص، <em>وملف واحد</em>: ملفك.</>, da: <>ربعة د الناس، <em>وملف واحد</em>: ديالك.</> })}</h2>
            </div>
            <p className="cm-section-aside">{t({ fr: "Environ quarante-cinq dossiers par personne, pas davantage. Un expert-comptable relit chaque bilan avant signature.", en: "About forty-five clients per person, no more. A chartered accountant reviews every set of accounts before it is signed.", ar: "نحو خمسة وأربعين ملفًا لكل شخص، لا أكثر. ويراجع خبير محاسب كل حصيلة قبل توقيعها.", da: "تقريبا خمسة وربعين ملف لكل واحد، ماشي كثر. وخبير فالمحاسبة كيراجع كل حصيلة قبل ما تتسنى." })} <Link className="cm-more" href={`${BASE}/cabinet`}>{t({ fr: "Le cabinet", en: "About the firm", ar: "عن المكتب", da: "على المكتب" })} <span aria-hidden="true">{arrow}</span></Link></p>
          </div>
          <ul className="cm-trombi">
            {TEAM.map((m) => (
              <li key={m.id}>
                <Link href={`${BASE}/cabinet#${m.id}`} aria-label={`${m.name}, ${t(m.role)}`}><Plate m={m} size="lg" /></Link>
                <h3>{m.name}</h3>
                <p className="cm-trombi-role">{t(m.role)}</p>
                <p className="cm-trombi-focus">{m.focus.map((x) => t(x)).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VIII. Actualités : un sommaire, pas des cartes */}
      <section className="cm-section" aria-labelledby="h-news">
        <div className="cm-section-head">
          <div>
            <p className="cm-eyebrow">{t({ fr: "Actualités", en: "News", ar: "المستجدات", da: "الجديد" })}</p>
            <h2 id="h-news" className="cm-h2">{t({ fr: <>Ce qui change, <em>expliqué simplement</em>.</>, en: <>What’s changing, <em>explained simply</em>.</>, ar: <>ما الذي يتغيّر، <em>بشرح بسيط</em>.</>, da: <>شنو اللي كيتبدل، <em>مشروح بالساهل</em>.</> })}</h2>
          </div>
          <Link className="cm-more" href={`${BASE}/actualites`}>{t({ fr: "Toutes les actualités", en: "All news", ar: "كل المستجدات", da: "كاع الجديد" })} <span aria-hidden="true">{arrow}</span></Link>
        </div>
        <NewsIndex items={ARTICLES} />
      </section>

      {/* IX. Fin de page : le premier rendez-vous et la carte du cabinet */}
      <section className="cm-end" aria-labelledby="h-rdv">
        <img src="/img/cabinet-moreau/lyon.webp" alt={t({ fr: "Les quais de Saône et la colline de Fourvière au coucher du soleil", en: "The banks of the Saône and Fourvière hill at sunset", ar: "ضفاف نهر الساون وتلة فورفيير عند الغروب", da: "الضفاف ديال واد الساون والكدية ديال فورفيير مع الغروب" })} width={1200} height={897} loading="lazy" decoding="async" />
        <div className="cm-end-in">
          <p className="cm-eyebrow">{t({ fr: "Premier rendez-vous", en: "First meeting", ar: "الموعد الأول", da: "أول موعد" })}</p>
          <h2 id="h-rdv" className="cm-h2">{t({ fr: <>Trente minutes pour faire connaissance. <em>C’est offert.</em></>, en: <>Thirty minutes to get to know each other. <em>On us.</em></>, ar: <>ثلاثون دقيقة للتعارف. <em>مجانًا.</em></>, da: <>تلاتين دقيقة باش نتعارفو. <em>فابور.</em></> })}</h2>
          <p>{t({ fr: "Au cabinet, rue Vauban, en visio ou par téléphone. Vous repartez avec un prix et un calendrier, que vous travailliez avec nous ou non.", en: "At the office on rue Vauban, by video or by phone. You leave with a price and a timetable, whether or not you work with us.", ar: "في المكتب بشارع فوبان، أو بالفيديو، أو بالهاتف. تغادر بثمن ورزنامة، سواء عملت معنا أم لا.", da: "فالمكتب فزنقة فوبان، بالفيديو ولا فالتيليفون. كتخرج بثمن وأجندة، سواء خدمتي معانا ولا لا." })}</p>
          <div className="cm-cta"><Link className="cm-btn" href={`${BASE}/rendez-vous`}>{t({ fr: "Choisir un créneau", en: "Choose a slot", ar: "اختر موعدًا", da: "ختار وقت" })}</Link><Link className="cm-btn cm-btn-ghost" href={`${BASE}/contact`}>{t({ fr: "Nous écrire", en: "Write to us", ar: "راسلنا", da: "كتب لينا" })}</Link></div>
        </div>
        <CarteVisite />
      </section>
    </>
  );
}
