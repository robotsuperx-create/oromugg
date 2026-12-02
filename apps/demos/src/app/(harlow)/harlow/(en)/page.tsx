import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../copy";
import { AREAS, BASE, INSIGHTS, LAWYERS, OFFICE, PHOTOS, PHOTO_ALT, fmt, lawyerById } from "../data";
import { I18N } from "../i18n";
import { Journey } from "../Journey";
import { CloseBand, EngagementLetter, FeeSchedule, LawyerProfile, OfficeFacts, PracticeIndex, StreetMap } from "../parts";
import { ReplyLine, ReplySlip } from "../ReplyBy";
import { Triage } from "../Triage";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const loc = lang === "en" ? "en-US" : i.locale;
  const firm = {
    "@context": "https://schema.org", "@type": "LegalService", name: "Harlow & Price LLP", telephone: "+1-617-555-0136", areaServed: "Massachusetts",
    address: { "@type": "PostalAddress", streetAddress: "17 Harbor Lane, Suite 400", addressLocality: "Boston", addressRegion: "MA", postalCode: "02110", addressCountry: "US" },
    openingHours: "Mo-Fr 08:30-18:00", knowsAbout: AREAS.map((a) => t(a.law)),
  };
  const [lead, ...rest] = INSIGHTS;
  const fees = AREAS.reduce((n, a) => n + a.fees.length, 0);
  const arrow = t({ en: "→", fr: "→", ar: "←", da: "←" });
  const mins = (n: number) => `${n} ${t(L.minRead)}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(firm) }} />

      <section className="hp-hero">
        <img className="hp-hero-bg" src="/img/harlow/hero.webp" alt="" width={1680} height={944} fetchPriority="high" />
        <div className="hp-hero-main">
          <p className="hp-eyebrow">{t({ en: "Attorneys at law · Boston, Massachusetts", fr: "Avocats · Boston, Massachusetts", ar: "محامون · بوسطن، ماساتشوستس", da: "محامين · بوسطن، ماساتشوستس" })}</p>
          <h1>{t({
            en: <>Clear advice.<br />A fixed price.<br />An answer by tomorrow.</>,
            fr: <>Un conseil clair.<br />Un prix fixe.<br />Une réponse dès demain.</>,
            ar: <>نصيحة واضحة.<br />سعر ثابت.<br />وجواب بحلول الغد.</>,
            da: <>نصيحة واضحة.<br />ثمن ثابت.<br />وجواب قبل غدا.</>,
          })}</h1>
          <p className="hp-lead">{t({
            en: "Tell us what happened in your own words. The right lawyer reads it and replies within one working day, with what it will cost before any work starts.",
            fr: "Racontez-nous ce qui s’est passé avec vos mots. Le bon avocat vous lit et répond sous un jour ouvré, avec le coût avant tout travail.",
            ar: "أخبرنا بما حدث بكلماتك. يقرؤه المحامي المناسب ويردّ عليك خلال يوم عمل واحد، ويخبرك بالتكلفة قبل بدء أي عمل.",
            da: "عاود لينا شنو وقع بالكلام ديالك. المحامي المناسب كيقراه وكيجاوبك ف ظرف نهار ديال الخدمة، وكيقول ليك شحال غادي تكلف قبل ما نبداو أي خدمة.",
          })}</p>
          <div className="hp-cta"><Link className="hp-btn hp-btn-lg" href={`${BASE}/start`}>{t(L.describe)}</Link><Link className="hp-btn hp-btn-lg hp-btn-light" href={`${BASE}/fees`}>{t({ en: "See our fees", fr: "Voir nos honoraires", ar: "اطّلع على أتعابنا", da: "شوف الأتعاب ديالنا" })}</Link></div>
          <ReplyLine />
          <p className="hp-hero-entry">
            <span>{t({ en: "Most people arrive with one of these", fr: "La plupart des gens arrivent avec l’une de ces questions", ar: "يأتي معظم الناس بإحدى هاتين المسألتين", da: "أغلب الناس كيجيو بوحدة من هادو" })}</span>
            <a href="#ask-property-deposit">{t({ en: "My landlord kept my deposit", fr: "Mon propriétaire a gardé mon dépôt", ar: "احتفظ المالك بمبلغ التأمين", da: "مول الدار شدّ لاكوسيون ديالي" })} <i aria-hidden="true">{arrow}</i></a>
            <a href="#ask-employment-severance">{t({ en: "I've been offered severance", fr: "On m’a proposé une indemnité de départ", ar: "عُرضت عليّ مكافأة نهاية الخدمة", da: "عرضو عليا تعويض على الخروج" })} <i aria-hidden="true">{arrow}</i></a>
          </p>
        </div>
        <aside className="hp-hero-side">
          <svg className="hp-seal" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth=".8" />
            <path id="hp-arc" d="M100 100 m-84 0 a84 84 0 1 1 168 0 a84 84 0 1 1 -168 0" fill="none" />
            <text fontSize="11" letterSpacing="3.2" fill="currentColor"><textPath href="#hp-arc">HARLOW &amp; PRICE · COUNSEL · BOSTON · EST. 2011 ·</textPath></text>
            <path d="M100 58 L100 142 M70 76 L130 76 M70 76 L58 108 L82 108 Z M130 76 L118 108 L142 108 Z M84 142 L116 142" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
          </svg>
          <ReplySlip />
        </aside>
      </section>

      <ul className="hp-run" aria-label={t({ en: "The firm in brief", fr: "Le cabinet en bref", ar: "المكتب باختصار", da: "المكتب باختصار" })}>
        <li>{t({ en: "Established 2011", fr: "Fondé en 2011", ar: "تأسس عام 2011", da: "تأسس ف 2011" })}</li>
        <li>{t({ en: "Three lawyers", fr: "Trois avocats", ar: "ثلاثة محامين", da: "تلاتة د المحامين" })}</li>
        <li>{t({ en: "Four practice areas", fr: "Quatre domaines", ar: "أربعة مجالات ممارسة", da: "ربعة د المجالات" })}</li>
        <li>{t({ en: `${fees} fees, published`, fr: `${fees} honoraires publiés`, ar: `${fees} تسعيرة منشورة`, da: `${fees} ديال الأثمنة منشورين` })}</li>
        <li>{t({ en: "A reply within one working day", fr: "Une réponse sous un jour ouvré", ar: "ردّ خلال يوم عمل واحد", da: "جواب ف ظرف نهار ديال الخدمة" })}</li>
      </ul>

      <section className="hp-ask" id="triage" aria-labelledby="triage-h">
        <div className="hp-ask-head">
          <p className="hp-kicker">{t(L.beforeSpend)}</p>
          <h2 id="triage-h">{t({ en: "Do you need a lawyer?", fr: "Avez-vous besoin d’un avocat ?", ar: "هل تحتاج إلى محامٍ؟", da: "واش محتاج محامي؟" })}</h2>
          <p>{t({
            en: "Often you do not. Choose the line closest to your situation and read the answer we would give you on the phone, including when that answer is no.",
            fr: "Souvent, non. Choisissez la ligne la plus proche de votre situation et lisez la réponse que nous vous donnerions au téléphone, y compris quand cette réponse est non.",
            ar: "غالبًا لا. اختر السطر الأقرب إلى وضعك واقرأ الجواب الذي كنا سنعطيك إياه على الهاتف، حتى حين يكون الجواب لا.",
            da: "بزاف ديال المرات لا. ختار السطر اللي قريب للحالة ديالك وقرا الجواب اللي كنا غادي نعطيوك ف التيليفون، حتى ملي يكون الجواب لا.",
          })}</p>
        </div>
        <Triage />
      </section>

      <section className="hp-section hp-practice" id="practice" aria-labelledby="practice-h">
        <div className="hp-head">
          <h2 id="practice-h">{t({ en: <>Four areas of law, <span>and nothing else.</span></>, fr: <>Quatre domaines du droit, <span>et rien d’autre.</span></>, ar: <>أربعة مجالات قانونية، <span>ولا شيء غيرها.</span></>, da: <>ربعة د المجالات ف القانون، <span>وحتى حاجة من غيرهم.</span></> })}</h2>
          <p>{t({
            en: "We keep to what we know deeply. Under each area: the three matters people bring us most, and what each costs.",
            fr: "Nous nous en tenons à ce que nous connaissons à fond. Sous chaque domaine : les trois dossiers qu’on nous confie le plus, et ce que chacun coûte.",
            ar: "نلتزم بما نعرفه بعمق. تحت كل مجال: القضايا الثلاث التي يأتينا بها الناس أكثر من غيرها، وتكلفة كل منها.",
            da: "كنبقاو ف داكشي اللي كنعرفوه مزيان. تحت كل مجال: التلاتة د الملفات اللي كيجيبوهم لينا الناس كثر، وشحال كيكلف كل واحد.",
          })}</p>
        </div>
        <PracticeIndex />
      </section>

      <Journey />

      <section className="hp-feesec" id="fees" aria-labelledby="fees-h">
        <div className="hp-feesec-main">
          <div className="hp-head hp-head-stack">
            <p className="hp-kicker">{t({ en: "Schedule of fees · in force for 2026", fr: "Barème des honoraires · en vigueur pour 2026", ar: "جدول الأتعاب · ساري المفعول لعام 2026", da: "جدول الأتعاب · خدام ف 2026" })}</p>
            <h2 id="fees-h">{t({ en: "Every fee, published.", fr: "Tous nos honoraires, publiés.", ar: "كل الأتعاب، منشورة.", da: "كاع الأتعاب، منشورين." })}</h2>
            <p>{t({
              en: "Most matters have a fixed fee. Where one cannot be fixed, you get a written estimate first and a bill that shows every entry.",
              fr: "La plupart des dossiers ont un prix forfaitaire. Quand ce n’est pas possible, vous recevez d’abord une estimation écrite, puis une facture qui détaille chaque ligne.",
              ar: "معظم القضايا لها أتعاب ثابتة. وحين يتعذّر تحديدها، تحصل أولًا على تقدير مكتوب، ثم على فاتورة تُظهر كل بند.",
              da: "أغلب الملفات عندهم ثمن ثابت. وملي ما يمكنش، كيوصلك اللول تقدير مكتوب، ومن بعد فاكتورة فيها كل سطر.",
            })}</p>
          </div>
          <FeeSchedule compact />
          <p className="hp-feesec-foot">{t(L.courtFees)} <Link className="hp-link" href={`${BASE}/fees`}>{t({ en: "Hourly rates and how payment works →", fr: "Taux horaires et modalités de paiement →", ar: "الأجور بالساعة وطريقة الدفع ←", da: "الثمن بالساعة وكيفاش كيتخلص ←" })}</Link></p>
        </div>
        <aside className="hp-feesec-side">
          <EngagementLetter />
          <figure className="hp-desk">
            <img src="/img/harlow/desk.webp" alt={t({ en: "A signed engagement letter and fountain pen on a walnut desk", fr: "Une lettre de mission signée et un stylo-plume sur un bureau en noyer", ar: "خطاب تكليف موقّع وقلم حبر على مكتب من خشب الجوز", da: "رسالة تكليف موقّعة وستيلو ديال الحبر فوق مكتب ديال خشب الكركاع" })} width={1200} height={897} loading="lazy" decoding="async" />
            <figcaption>{t({ en: "Signed before work starts. Half the fee then, half when the work is done.", fr: "Signée avant tout travail. La moitié des honoraires à ce moment-là, l’autre moitié une fois le travail terminé.", ar: "يُوقَّع قبل بدء العمل. نصف الأتعاب حينها، والنصف الآخر عند إنجاز العمل.", da: "كتتسينا قبل ما تبدا الخدمة. النص ديال الأتعاب ديك الساعة، والنص الآخر ملي تسالي الخدمة." })}</figcaption>
          </figure>
        </aside>
      </section>

      <section className="hp-section hp-bench" id="lawyers" aria-labelledby="lawyers-h">
        <div className="hp-head">
          <h2 id="lawyers-h">{t({ en: <>Three lawyers. <span>You get one of them, by name.</span></>, fr: <>Trois avocats. <span>Vous en avez un, nommément.</span></>, ar: <>ثلاثة محامين. <span>يتولّى أمرك واحد منهم، باسمه.</span></>, da: <>تلاتة د المحامين. <span>واحد فيهم كيتكلف بيك، بسميتو.</span></> })}</h2>
          <p>{t({
            en: <>The lawyer who reads your first message is the one who signs your closing letter. <Link className="hp-link" href={`${BASE}/attorneys`}>Meet the firm →</Link></>,
            fr: <>L’avocat qui lit votre premier message est celui qui signe votre lettre de clôture. <Link className="hp-link" href={`${BASE}/attorneys`}>Découvrir le cabinet →</Link></>,
            ar: <>المحامي الذي يقرأ رسالتك الأولى هو من يوقّع خطاب الإغلاق. <Link className="hp-link" href={`${BASE}/attorneys`}>تعرّف إلى المكتب ←</Link></>,
            da: <>المحامي اللي كيقرا أول ميساج ديالك هو اللي كيسيني رسالة السدّان. <Link className="hp-link" href={`${BASE}/attorneys`}>تعرّف على المكتب ←</Link></>,
          })}</p>
        </div>
        <div className="hp-bench-grid">
          {LAWYERS.map((l, n) => <LawyerProfile key={l.id} l={l} lead={n === 0} />)}
        </div>
      </section>

      <section className="hp-section hp-read" id="insights" aria-labelledby="insights-h">
        <div className="hp-head">
          <h2 id="insights-h">{t({ en: <>Read this first. <span>It may be all you need.</span></>, fr: <>Lisez d’abord ceci. <span>Cela suffira peut-être.</span></>, ar: <>اقرأ هذا أولًا. <span>قد يكون كل ما تحتاجه.</span></>, da: <>قرا هادي اللولة. <span>يمكن تكون كافية.</span></> })}</h2>
          <p>{t({
            en: <>Short guides to the questions we are asked most, written by the lawyer who answers them. <Link className="hp-link" href={`${BASE}/insights`}>All guides →</Link></>,
            fr: <>De courts guides sur les questions qu’on nous pose le plus, écrits par l’avocat qui y répond. <Link className="hp-link" href={`${BASE}/insights`}>Tous les guides →</Link></>,
            ar: <>أدلة قصيرة عن أكثر الأسئلة التي تُطرح علينا، يكتبها المحامي الذي يجيب عنها. <Link className="hp-link" href={`${BASE}/insights`}>كل الأدلة ←</Link></>,
            da: <>أدلة قصيرين على الأسئلة اللي كيسولونا عليها كثر، كيكتبهم المحامي اللي كيجاوب عليها. <Link className="hp-link" href={`${BASE}/insights`}>كاع الأدلة ←</Link></>,
          })}</p>
        </div>
        <div className="hp-read-grid">
          <div className="hp-read-lead">
            <p className="hp-read-meta"><span>{t(AREAS.find((a) => a.id === lead.area)!.name)}</span><time dateTime={lead.date}>{fmt(lead.date, { month: "long", day: "numeric", year: "numeric" }, loc)}</time><span>{mins(lead.mins)}</span></p>
            <h3><Link href={`${BASE}/insights/${lead.slug}`}>{t(lead.title)}</Link></h3>
            <p className="hp-read-dek">{t(lead.dek)}</p>
            <p className="hp-read-excerpt">{t(lead.body[0][1])}</p>
            <p className="hp-read-by">{t({ en: "By", fr: "Par", ar: "بقلم", da: "كتبها" })} {lawyerById(lead.by)?.name} <Link className="hp-link" href={`${BASE}/insights/${lead.slug}`}>{t(L.readGuide)}</Link></p>
          </div>
          <ol className="hp-read-list">
            {rest.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.date}><b>{fmt(p.date, { day: "numeric" }, loc)}</b>{fmt(p.date, { month: "short", year: "numeric" }, loc)}</time>
                <div>
                  <p className="hp-read-meta"><span>{t(AREAS.find((a) => a.id === p.area)!.name)}</span><span>{mins(p.mins)}</span><span>{lawyerById(p.by)?.short}</span></p>
                  <h3><Link href={`${BASE}/insights/${p.slug}`}>{t(p.title)}</Link></h3>
                  <p>{t(p.dek)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hp-office" id="office" aria-labelledby="office-h" data-photo={PHOTOS.exterior ? "" : undefined}>
        <div className="hp-office-info">
          {PHOTOS.exterior && <img className="hp-office-photo" src="/img/harlow/exterior.webp" alt={t(PHOTO_ALT.exterior)} width={1264} height={848} loading="lazy" decoding="async" />}
          <p className="hp-kicker">{t({ en: "The office", fr: "Le bureau", ar: "المكتب", da: "المكتب" })}</p>
          <h2 id="office-h">{t({ en: "Four minutes from South Station.", fr: "À quatre minutes de South Station.", ar: "على بُعد أربع دقائق من محطة South Station.", da: "ربعة د الدقايق من محطة South Station." })}</h2>
          <address dir="ltr">{OFFICE.street}<br />{OFFICE.city}</address>
          <OfficeFacts />
          <Link className="hp-btn hp-btn-ghost" href={`${BASE}/contact`}>{t({ en: "Contact the office", fr: "Contacter le bureau", ar: "تواصل مع المكتب", da: "تواصل مع المكتب" })}</Link>
        </div>
        <figure className="hp-office-map">
          <StreetMap />
          <figcaption>{t({ en: "From the station concourse: out onto Summer Street, cross the Greenway, second right.", fr: "Depuis le hall de la gare : sortez sur Summer Street, traversez la Greenway, deuxième à droite.", ar: "من بهو المحطة: اخرج إلى شارع Summer Street، واعبر Greenway، ثم الشارع الثاني على اليمين.", da: "من البهو ديال المحطة: خرج لشارع Summer Street، قطع Greenway، والزنقة التانية على اليمين." })}</figcaption>
        </figure>
      </section>

      <CloseBand home />
    </>
  );
}
