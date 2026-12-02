import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FEES_FAQ, OPTIONS, CREATION_FEE, fx } from "../../data";
import { I18N } from "../../i18n";
import { Faq, OfferLedger } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/offres", {
  title: { fr: "Offres et tarifs", en: "Packages and prices", ar: "العروض والأسعار", da: "العروض والأثمنة" },
  description: { fr: "Trois offres d’expertise comptable à prix fixe : Indépendant dès 39 € HT, TPE dès 190 € HT, TPE + Paie dès 220 € HT par mois. Comparatif détaillé.", en: "Three fixed-price accounting packages: Independent from €39, Small Business from €190, Small Business + Payroll from €220 excl. VAT a month. Detailed comparison.", ar: "ثلاثة عروض محاسبية بثمن ثابت: المستقل ابتداءً من 39 €، والمقاولة الصغيرة من 190 €، والمقاولة الصغيرة + الأجور من 220 € قبل الضريبة شهريًا. مقارنة مفصلة.", da: "تلاتة د العروض ديال المحاسبة بثمن ثابت: المستقل من 39 €، الشركة الصغيرة من 190 €، الشركة الصغيرة + الخلاص من 220 € بلا ضريبة فالشهر. مقارنة مفصلة." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t, lang, rtl } = await getI18n(I18N);
  const { eur, ht } = fx(lang);
  const month = t({ fr: "mois", en: "month", ar: "شهر", da: "شهر" });
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FEES_FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/offres`, label: t({ fr: "Offres", en: "Packages", ar: "العروض", da: "العروض" }) }]} eyebrow={t({ fr: "Prix fixes, hors taxes, par mois", en: "Fixed prices, excluding VAT, per month", ar: "أسعار ثابتة، قبل الضريبة، شهريًا", da: "أثمنة ثابتة، بلا ضريبة، فالشهر" })} title={t({ fr: "Trois offres, un prix écrit d’avance.", en: "Three packages, a price written in advance.", ar: "ثلاثة عروض، وثمن مكتوب مسبقًا.", da: "تلاتة د العروض، وثمن مكتوب من الأول." })} intro={t({ fr: "Choisissez selon votre forme juridique et vos salariés. Le prix exact dépend de votre volume : le simulateur vous le donne en trente secondes.", en: "Choose by your legal form and your staff. The exact price depends on your volume: the calculator gives it to you in thirty seconds.", ar: "اختر حسب شكلك القانوني وعدد أجرائك. يتوقف الثمن الدقيق على حجم نشاطك: يعطيك المحاكي إياه في ثلاثين ثانية.", da: "ختار على حساب الشكل القانوني والخدامة ديالك. الثمن بالضبط كيتبدل على حساب الحجم: الحاسبة كتعطيهولك ف تلاتين ثانية." })} />
      <section className="cm-section cm-section-tight cm-ledger" aria-labelledby="h-cmp">
        <h2 id="h-cmp" className="cm-sr">{t({ fr: "Comparatif des trois offres", en: "The three packages compared", ar: "مقارنة العروض الثلاثة", da: "مقارنة التلاتة د العروض" })}</h2>
        <OfferLedger labelledBy="h-cmp" />
        <p className="cm-fine cm-ledger-fine">{t({ fr: "Lettre de mission signée avant tout démarrage. Sans engagement au-delà de l’exercice en cours. Le prix exact dépend de votre volume :", en: "Engagement letter signed before any work starts. No commitment beyond the current year. The exact price depends on your volume:", ar: "توقيع رسالة المهمة قبل أي انطلاق. دون التزام بعد السنة المالية الجارية. يتوقف الثمن الدقيق على حجم نشاطك:", da: "رسالة المهمة كتتسنى قبل ما نبداو. بلا التزام من بعد هاد العام. الثمن بالضبط كيتبدل على حساب الحجم:" })} <Link className="cm-more" href={`${BASE}/honoraires`}>{t({ fr: "le simulateur vous le donne", en: "the calculator tells you", ar: "يعطيك المحاكي إياه", da: "الحاسبة كتعطيهولك" })} <span aria-hidden="true">{rtl ? "←" : "→"}</span></Link></p>
      </section>
      <section className="cm-section cm-split" aria-labelledby="h-opt">
        <div>
          <h2 id="h-opt" className="cm-h2">{t({ fr: "Options", en: "Options", ar: "الخيارات", da: "الخيارات" })}</h2>
          <p className="cm-muted">{t({ fr: "À ajouter à n’importe quelle offre, et à retirer quand vous n’en avez plus besoin.", en: "Add them to any package, and remove them when you no longer need them.", ar: "تضاف إلى أي عرض، وتُزال حين لا تحتاج إليها.", da: "تقدر تزيدهم لأي عرض، وتحيدهم ملي ما بقيتيش محتاجهم." })}</p>
        </div>
        <ul className="cm-opts">
          {OPTIONS.map((o) => <li key={o.id}><b>{t(o.label)}</b><span>{t(o.hint)}</span><em>{eur(o.per)} {ht}{o.unit ? ` ${t(o.unit)}` : ""} / {month}</em></li>)}
          <li><b>{t({ fr: "Création d’entreprise", en: "Starting a business", ar: "تأسيس المقاولة", da: "تأسيس الشركة" })}</b><span>{t({ fr: "Statuts, annonce légale, immatriculation sur le guichet unique.", en: "Articles, legal notice, registration on the one-stop portal.", ar: "النظام الأساسي، والإعلان القانوني، والتسجيل في الشباك الوحيد.", da: "القانون الأساسي، الإعلان القانوني، والتسجيل فالشباك الوحيد." })}</span><em>{eur(CREATION_FEE)} {ht}{t({ fr: ", une fois", en: ", once", ar: "، مرة واحدة", da: "، مرة وحدة" })}</em></li>
        </ul>
      </section>
      <section className="cm-section" aria-labelledby="h-faq">
        <h2 id="h-faq" className="cm-h2">{t({ fr: "Questions sur nos honoraires", en: "Questions about our fees", ar: "أسئلة حول أتعابنا", da: "سوالات على الأتعاب ديالنا" })}</h2>
        <Faq items={FEES_FAQ} />
        <div className="cm-cta cm-mt"><Link className="cm-btn" href={`${BASE}/honoraires`}>{t({ fr: "Calculer mon forfait", en: "Work out my fee", ar: "احسب باقتي", da: "حسب الباقة ديالي" })}</Link><Link className="cm-btn cm-btn-ghost" href={`${BASE}/rendez-vous`}>{t({ fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" })}</Link></div>
      </section>
    </>
  );
}
