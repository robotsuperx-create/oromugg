import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, COPY, EMAIL, FAQ, PHONE, PHONE_HREF } from "../../data";
import { I18N } from "../../i18n";
import { CRUMB, Mast } from "../../Mast";
import { TableForm } from "../../TableForm";
import { OpenNow } from "../../ui";

export const generateMetadata = () => pageMeta(I18N, "/visit", {
  title: { en: "The salon: hours, address and tables", fr: "Le salon : horaires, adresse et tables", ar: "الصالون: المواعيد والعنوان والطاولات", da: "الصالون: الأوقات، العنوان والطبالي" },
  description: {
    en: "Sucré Royale, 27 rue Cambon, Paris 1er. Open Tuesday to Sunday, 8:30 to 19:30. Reserve one of twelve tables in the tea salon.",
    fr: "Sucré Royale, 27 rue Cambon, Paris 1er. Ouvert du mardi au dimanche, de 8 h 30 à 19 h 30. Réservez l’une des douze tables du salon de thé.",
    ar: "Sucré Royale، 27 rue Cambon، باريس. مفتوح من الثلاثاء إلى الأحد من 8:30 إلى 19:30. احجز إحدى الطاولات الاثنتي عشرة في صالون الشاي.",
    da: "Sucré Royale، 27 rue Cambon، باريس. محلول من الثلاثاء حتى للحد من 8:30 حتى ل 19:30. حجز وحدة من التناش طبلة ف صالون أتاي.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  const days = [
    [{ en: "Monday", fr: "Lundi", ar: "الاثنين", da: "الاثنين" }, { en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" }],
    [{ en: "Tuesday to Saturday", fr: "Du mardi au samedi", ar: "من الثلاثاء إلى السبت", da: "من الثلاثاء حتى للسبت" }, "8:30 – 19:30"],
    [{ en: "Sunday", fr: "Dimanche", ar: "الأحد", da: "الحد" }, "8:30 – 18:00"],
    [{ en: "Tea salon", fr: "Salon de thé", ar: "صالون الشاي", da: "صالون أتاي" }, "9:00 – 18:30"],
  ] as const;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Mast
        navLabel={t(CRUMB)}
        art="s09"
        artAlt={t({ en: "The salon at night: red lacquer, a marble counter and lit vitrines", fr: "Le salon la nuit : laque rouge, comptoir de marbre et vitrines éclairées", ar: "الصالون ليلًا: طلاء أحمر لامع ومنضدة رخامية وواجهات مضاءة", da: "الصالون ف الليل: دهان حمر لامع، كونطوار ديال الرخام، وڤيترينات مضويين" })}
        crumbs={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/visit`, label: t(COPY.salon) }]}
        title={t({ en: "Come in and break the rule", fr: "Entrez et enfreignez la règle", ar: "ادخل واكسر القاعدة", da: "دخل وخرق القاعدة" })}
        lead={t({ en: "One long red room off the rue de Rivoli, a marble counter and twelve tables. Walk in for the counter; reserve for the tables.", fr: "Une longue salle rouge à deux pas de la rue de Rivoli, un comptoir de marbre et douze tables. Entrez librement pour le comptoir ; réservez pour les tables.", ar: "قاعة حمراء طويلة قرب شارع ريفولي، ومنضدة رخامية، واثنتا عشرة طاولة. ادخل بلا موعد للمنضدة، واحجز للطاولات.", da: "صالة حمرا طويلة حدا زنقة ريڤولي، كونطوار ديال الرخام وتناش طبلة. دخل بلا موعد للكونطوار، وحجز للطبالي." })}
      />

      <section className="sr-visit" aria-labelledby="hours-title">
        <div className="sr-wrap sr-visit-in">
          <div className="sr-visit-col">
            <h2 id="hours-title" className="sr-step-h">{t({ en: "Hours", fr: "Horaires", ar: "المواعيد", da: "الأوقات" })}</h2>
            <OpenNow />
            <dl className="sr-hours">
              {days.map(([d, h]) => <div key={d.en}><dt>{t(d)}</dt><dd dir="ltr">{typeof h === "string" ? h : t(h)}</dd></div>)}
            </dl>
          </div>
          <div className="sr-visit-col">
            <h2 className="sr-step-h">{t({ en: "Address", fr: "Adresse", ar: "العنوان", da: "العنوان" })}</h2>
            <p><bdi>{ADDRESS}</bdi></p>
            <p>{t({ en: "Métro Concorde or Madeleine, five minutes on foot.", fr: "Métro Concorde ou Madeleine, à cinq minutes à pied.", ar: "مترو كونكورد أو مادلين، خمس دقائق سيرًا.", da: "الميترو ديال كونكورد ولا مادلين، خمسة د الدقايق على رجليك." })}</p>
            <p><a href={PHONE_HREF} dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></p>
          </div>
        </div>
      </section>

      <section className="sr-table" id="table" aria-labelledby="table-title">
        <div className="sr-wrap sr-table-in">
          <div>
            <h2 id="table-title">{t({ en: "Reserve a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طبلة" })}</h2>
            <p>{t({ en: "Tea, a slice of Strata or a whole Couronne for the table. We hold it fifteen minutes and ring the day before.", fr: "Du thé, une part de Strata ou une Couronne entière pour la table. Nous la gardons quinze minutes et appelons la veille.", ar: "شاي، أو شريحة من Strata، أو Couronne كاملة للطاولة. نحتفظ بها خمس عشرة دقيقة، ونتصل بك في اليوم السابق.", da: "أتاي، طرف ديال Strata ولا Couronne كاملة للطبلة. كنخلّيوها ربع ساعة، وكنعيّطو ليك النهار اللي قبل." })}</p>
          </div>
          <TableForm />
        </div>
      </section>

      <section className="sr-faq" id="faq" aria-labelledby="faq-title">
        <div className="sr-wrap sr-faq-in">
          <h2 id="faq-title">{t({ en: "Before you come", fr: "Avant de venir", ar: "قبل أن تأتي", da: "قبل ما تجي" })}</h2>
          <div className="sr-faq-list">
            {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
