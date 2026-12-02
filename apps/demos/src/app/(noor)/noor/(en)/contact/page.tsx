import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, EMAIL, FAQ, PHONE } from "../../data";
import { Consult, Doors } from "../../Blocks";
import { I18N } from "../../i18n";
import { VisitForm } from "../../VisitForm";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "Boutiques & contact", fr: "Boutiques & contact", ar: "المتاجر والتواصل", da: "البوتيكات والتواصل" },
  description: {
    en: "The Noor atelier in Grasse and the boutique on rue de Castiglione in Paris: hours, addresses, and how to book a scent consultation.",
    fr: "L’atelier Noor à Grasse et la boutique de la rue de Castiglione à Paris : horaires, adresses et réservation d’une consultation olfactive.",
    ar: "مشغل Noor في غراس ومتجره في شارع كاستيليوني بباريس: المواعيد والعناوين وطريقة حجز استشارة عطرية.",
    da: "الأتولييه ديال Noor ف غراس والبوتيك ف زنقة كاستيليوني ف باريس: الأوقات، العناوين، وكيفاش تحجز استشارة ديال العطر.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <section className="nr-mast" aria-labelledby="mast-title">
        <div className="nr-wrap">
          <nav className="nr-crumbs nr-mono" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
            <ol>
              <li><Link href={BASE}>Noor</Link></li>
              <li aria-current="page">{t({ en: "Boutiques", fr: "Boutiques", ar: "المتاجر", da: "البوتيكات" })}</li>
            </ol>
          </nav>
          <p className="nr-mono nr-eyebrow">{t({ en: "Two doors, one atelier", fr: "Deux adresses, un atelier", ar: "بابان، ومشغل واحد", da: "جوج بيبان، وأتولييه واحد" })}</p>
          <h1 id="mast-title">{t({ en: <>Come and <em>smell it.</em></>, fr: <>Venez <em>le sentir.</em></>, ar: <>تعال <em>واشتمّه.</em></>, da: <>أجي <em>وشمّو.</em></> })}</h1>
          <p className="nr-mast-lead">{t({
            en: "Grasse is where the scents are made and where the field is. Paris is where most people first smell them. Walk in to smell the collection; book the forty minutes with a perfumer below.",
            fr: "C’est à Grasse que les parfums sont créés et que se trouve le champ. C’est à Paris que la plupart les sentent pour la première fois. Entrez librement pour sentir la collection ; réservez ci-dessous les quarante minutes avec un parfumeur.",
            ar: "في غراس تُصنع العطور وفيها الحقل. وفي باريس يشمّها معظم الناس أوّل مرة. ادخل لتشمّ المجموعة بحرّية، واحجز أدناه الدقائق الأربعين مع عطّار.",
            da: "ف غراس كيتصاوبو العطور وتما كاين الفدّان. وف باريس فين كيشمّوهم أغلب الناس أول مرة. دخل تشمّ الكوليكسيون بلا موعد؛ وحجز لتحت الربعين دقيقة مع عطّار.",
          })}</p>
          <ul className="nr-reach">
            <li><span className="nr-mono">{t({ en: "Telephone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</span><a href="tel:+33493550131" dir="ltr">{PHONE}</a></li>
            <li><span className="nr-mono">{t({ en: "Write to the atelier", fr: "Écrire à l’atelier", ar: "راسل المشغل", da: "كتب للأتولييه" })}</span><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></li>
            <li><span className="nr-mono">{t({ en: "We answer", fr: "Nous répondons", ar: "نردّ", da: "كنجاوبو" })}</span><span>{t({ en: "Within one working day", fr: "Sous un jour ouvré", ar: "خلال يوم عمل واحد", da: "ف نهار ديال الخدمة" })}</span></li>
          </ul>
        </div>
      </section>

      <section className="nr-doors nr-doors-page" aria-labelledby="doors-title">
        <div className="nr-wrap">
          <h2 id="doors-title" className="nr-sr">{t({ en: "The two boutiques", fr: "Les deux boutiques", ar: "المتجران", da: "جوج البوتيكات" })}</h2>
          <Doors level={3} book={`${BASE}/contact#visit`} />
        </div>
      </section>

      <section className="nr-visit" id="visit" aria-labelledby="visit-title">
        <div className="nr-wrap nr-split">
          <div className="nr-visit-copy">
            <p className="nr-mono nr-eyebrow">{t({ en: "By appointment", fr: "Sur rendez-vous", ar: "بموعد", da: "بالموعد" })}</p>
            <h2 id="visit-title">{t({ en: <>Forty minutes, <em>nothing for sale.</em></>, fr: <>Quarante minutes, <em>rien à vendre.</em></>, ar: <>أربعون دقيقة، <em>ولا شيء للبيع.</em></>, da: <>ربعين دقيقة، <em>وحتى حاجة ما كتباع.</em></> })}</h2>
            <p className="nr-visit-lead">{t({
              en: "A perfumer, a table and eight blotters with no names on them. You leave with two samples and a week to decide.",
              fr: "Un parfumeur, une table et huit mouillettes sans nom. Vous repartez avec deux échantillons et une semaine pour décider.",
              ar: "عطّار، وطاولة، وثمانية شرائط اختبار بلا أسماء. تغادر ومعك عيّنتان وأسبوع لتقرّر.",
              da: "عطّار، طبلة وتمنية ديال الورقات بلا سميات. كتخرج بجوج عينات وسيمانة باش تقرر.",
            })}</p>
            <Consult />
          </div>
          <VisitForm />
        </div>
      </section>

      <section className="nr-faq" id="faq" aria-labelledby="faq-title">
        <div className="nr-wrap nr-faq-in">
          <div className="nr-faq-head">
            <p className="nr-mono nr-eyebrow">{t({ en: "Before you come", fr: "Avant de venir", ar: "قبل أن تأتي", da: "قبل ما تجي" })}</p>
            <h2 id="faq-title">{t({ en: <>Questions we are asked <em>most weeks.</em></>, fr: <>Les questions qu’on nous pose <em>presque chaque semaine.</em></>, ar: <>أسئلة تُطرح علينا <em>كل أسبوع تقريبًا.</em></>, da: <>أسئلة كيسولونا عليها <em>تقريبا كل سيمانة.</em></> })}</h2>
            <p>{t({ en: "Anything else, ring the atelier. A person answers, usually Hélène.", fr: "Pour toute autre question, appelez l’atelier. Une personne répond, souvent Hélène.", ar: "لأيّ شيء آخر، اتصل بالمشغل. يردّ عليك إنسان، وغالبًا هيلين.", da: "على أي حاجة أخرى، عيّط للأتولييه. كيجاوبك بنادم، غالبا هيلين." })}</p>
          </div>
          <div className="nr-faq-list">
            {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
