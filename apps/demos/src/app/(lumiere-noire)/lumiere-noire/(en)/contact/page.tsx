import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, EMAIL, FAQ, HOURS, PHONE, READINGS, STILLS } from "../../data";
import { BookForm } from "../../BookForm";
import { I18N } from "../../i18n";
import { Still } from "../../media";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "The Salle Noire, Paris", fr: "La Salle Noire, Paris", ar: "سال نوار، باريس", da: "سال نوار، باريس" },
  description: {
    en: "Free skin readings, rouge fittings and refills at the Salle Noire, rue Saint-Gilles, Paris 3e: hours, address and booking.",
    fr: "Lectures de peau gratuites, essayages du rouge et recharges à la Salle Noire, rue Saint-Gilles, Paris 3e : horaires, adresse et réservation.",
    ar: "قراءات مجانية للبشرة، وتجربة الأحمر، والتعبئة في سال نوار، شارع سان جيل، باريس 3: المواعيد والعنوان والحجز.",
    da: "قراية البشرة فابور، تجربة الروج والتعبئة ف سال نوار، زنقة سان جيل، باريس 3: الأوقات، العنوان والحجز.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <section className="ln-room" data-phase="night" aria-labelledby="mast-title">
        <div className="ln-blade" aria-hidden="true" />
        <div className="ln-wrap ln-room-in">
          <nav className="ln-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
            <ol><li><Link href={BASE}>Lumière Noire</Link></li><li aria-current="page">Salle Noire</li></ol>
          </nav>
          <h1 id="mast-title" className="ln-h1 ln-mast-h">{t({ en: "No windows. One blade of light.", fr: "Pas de fenêtre. Une seule lame de lumière.", ar: "بلا نوافذ. وشعاع ضوء واحد.", da: "بلا شراجم. وشعاع ضو واحد." })}</h1>
          <p className="ln-mast-lead">{t({
            en: "The Salle Noire is our only room: a black-walled studio in the Marais where skin is read under raking light, reds are tried, and objects are refilled while you wait.",
            fr: "La Salle Noire est notre seul lieu : un studio aux murs noirs dans le Marais, où l’on lit la peau sous une lumière rasante, où l’on essaie les rouges et où l’on recharge les objets pendant que vous attendez.",
            ar: "سال نوار هي مكاننا الوحيد: استوديو بجدران سوداء في حيّ الماريه، تُقرأ فيه البشرة تحت ضوء مائل، وتُجرَّب الألوان الحمراء، وتُعبّأ القطع وأنت تنتظر.",
            da: "سال نوار هي البلاصة الوحيدة ديالنا: ستوديو بحيوط كحلين ف لوماري، فين كتتقرا البشرة تحت ضو مايل، كتجرّب الحمورية، وكتتعمّر القطع وانت كتسنّى.",
          })}</p>
          <dl className="ln-reach">
            <div><dt>{t({ en: "Address", fr: "Adresse", ar: "العنوان", da: "العنوان" })}</dt><dd><bdi>{ADDRESS}</bdi></dd></div>
            <div><dt>{t({ en: "Telephone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</dt><dd><a href="tel:+33142710830" dir="ltr">{PHONE}</a></dd></div>
            <div><dt>{t({ en: "Email", fr: "E-mail", ar: "البريد", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
            <div><dt>{t({ en: "Hours", fr: "Horaires", ar: "المواعيد", da: "الأوقات" })}</dt><dd>{HOURS.map(([d, h]) => <span key={h + d.en}>{t(d)} <bdi dir="ltr">{h}</bdi></span>)}</dd></div>
          </dl>
        </div>
      </section>

      <section className="ln-visits" data-phase="day" aria-labelledby="visits-title">
        <Still id="s09" alt={t(STILLS.s09.alt)} className="ln-salle-img" />
        <div className="ln-wrap">
          <h2 id="visits-title" className="ln-h2">{t({ en: "Three reasons to come in.", fr: "Trois raisons de venir.", ar: "ثلاثة أسباب للمجيء.", da: "تلاتة ديال الأسباب باش تجي." })}</h2>
          <ul className="ln-visit-list">
            {READINGS.map((r) => (
              <li key={r.id}>
                <h3>{t(r.name)}</h3>
                <p className="ln-visit-mins">{t({ en: `${r.mins} minutes, free`, fr: `${r.mins} minutes, gratuit`, ar: `${r.mins} دقيقة، مجانًا`, da: `${r.mins} دقيقة، فابور` })}</p>
                <p>{t(r.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ln-book" id="book" data-phase="night" aria-labelledby="book-title">
        <div className="ln-wrap ln-book-in">
          <div>
            <h2 id="book-title" className="ln-h2">{t({ en: "Book a time in the dark room.", fr: "Réservez un moment dans la salle noire.", ar: "احجز وقتًا في الغرفة المعتمة.", da: "حجز شي وقت فالبيت المظلمة." })}</h2>
            <p>{t({
              en: "We confirm by email within the day. If you took the diagnostic in this browser, we read it before you arrive.",
              fr: "Nous confirmons par e-mail dans la journée. Si vous avez fait le diagnostic dans ce navigateur, nous le lisons avant votre arrivée.",
              ar: "نؤكّد بالبريد الإلكتروني خلال اليوم. وإن أجريت التشخيص في هذا المتصفّح، نقرؤه قبل وصولك.",
              da: "كنأكدو بالإيميل ف نفس النهار. وإلا درتي التشخيص ف هاد البراوزر، كنقراوه قبل ما توصل.",
            })}</p>
            <Link className="ln-link" href={`${BASE}/diagnostic`}>{t({ en: "Take the diagnostic first", fr: "Faire d’abord le diagnostic", ar: "أجرِ التشخيص أولًا", da: "دير التشخيص هو اللول" })}</Link>
          </div>
          <BookForm />
        </div>
      </section>

      <section className="ln-faq" id="faq" data-phase="day" aria-labelledby="faq-title">
        <div className="ln-wrap ln-faq-in">
          <h2 id="faq-title" className="ln-h2">{t({ en: "Before you come.", fr: "Avant de venir.", ar: "قبل أن تأتي.", da: "قبل ما تجي." })}</h2>
          <div className="ln-faq-list">
            {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
