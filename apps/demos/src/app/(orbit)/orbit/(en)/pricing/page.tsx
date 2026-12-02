import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { pick, type Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, COMPARE, PER_MONTH, PLANS, PRICING_FAQ, START_FREE, usd } from "../../data";
import { I18N } from "../../i18n";
import { Closing } from "../../parts";
import { InvoiceUI } from "../../Vignettes";
import { Pricing } from "../../Widgets";

export const generateMetadata = () => pageMeta(I18N, "/pricing", {
  title: { en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" },
  description: { en: "Start free with 10k events a month. Team is $49 a month with 2M events, Scale is $199 with 20M. Annual billing saves 20%.", fr: "Commencez gratuitement avec 10k événements par mois. Team coûte 49 $ par mois avec 2M d’événements, Scale 199 $ avec 20M. La facturation annuelle fait économiser 20 %.", ar: "ابدأ مجانًا بـ10k حدث شهريًا. خطة Team بـ49 دولارًا شهريًا مع 2M حدث، وScale بـ199 دولارًا مع 20M. والفوترة السنوية توفّر 20%.", da: "بدا فابور ب 10k حدث فالشهر. Team ب 49 دولار فالشهر مع 2M حدث، وScale ب 199 دولار مع 20M. والخلاص بالعام كيوفر 20%." },
});

const RULES: [Tx, Tx][] = [
  [{ en: "What counts", fr: "Ce qui compte", ar: "ما يُحتسب", da: "شنو كيتحسب" }, { en: "One action sent to Orbit, such as signed_up or created_project. Page views count only if you turn on page-view capture.", fr: "Une action envoyée à Orbit, comme signed_up ou created_project. Les pages vues ne comptent que si vous activez leur capture.", ar: "إجراء واحد يُرسَل إلى Orbit، مثل signed_up أو created_project. ولا تُحتسب مشاهدات الصفحات إلا إذا فعّلت التقاطها.", da: "حركة وحدة كتمشي ل Orbit، بحال signed_up ولا created_project. المشاهدات ديال الصفحات ما كيتحسبو غير إلا شعلتي الالتقاط ديالهم." }],
  [{ en: "What never counts", fr: "Ce qui ne compte jamais", ar: "ما لا يُحتسب أبدًا", da: "شنو عمرو ما كيتحسب" }, { en: "Rows read from your warehouse, questions asked, charts, boards, alerts and digests.", fr: "Les lignes lues dans votre entrepôt, les questions posées, les graphiques, tableaux, alertes et résumés.", ar: "الصفوف المقروءة من مستودعك، والأسئلة المطروحة، والرسوم البيانية، واللوحات، والتنبيهات، والملخصات.", da: "السطور اللي كنقراو من المستودع ديالك، الأسئلة، المبيانات، اللوحات، التنبيهات والملخصات." }],
  [{ en: "Going over", fr: "En cas de dépassement", ar: "عند التجاوز", da: "إلا فتّيتي" }, { en: "Nothing stops. Extra volume on Team and Scale is billed per million at the end of the month, at the rate on your plan.", fr: "Rien ne s’arrête. Le volume en plus sur Team et Scale est facturé par million en fin de mois, au tarif de votre offre.", ar: "لا يتوقف شيء. يُفوتر الحجم الإضافي في Team وScale لكل مليون في نهاية الشهر، بسعر خطتك.", da: "حتى حاجة ما كتحبس. الزيادة ف Team وScale كتتخلص على كل مليون فآخر الشهر، بالثمن ديال الباقة ديالك." }],
  [{ en: "On Starter", fr: "Sur Starter", ar: "في Starter", da: "ف Starter" }, { en: "Ingestion pauses at 10k events until the next month, and we email you before it does.", fr: "L’ingestion se met en pause à 10k événements jusqu’au mois suivant, et nous vous prévenons par e-mail avant.", ar: "يتوقف استقبال البيانات عند 10k حدث حتى الشهر التالي، ونراسلك قبل ذلك.", da: "دخول البيانات كيوقف ف 10k حدث حتى للشهر الجاي، وكنصيفطو ليك إيميل قبل." }],
];

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: PRICING_FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  const incl = t({ en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" }), excl = t({ en: "Not included", fr: "Non inclus", ar: "غير مشمول", da: "ماشي داخل" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/pricing`, label: t({ en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }) }]} eyebrow={t({ en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" })} title={t({ en: "Pay for events, not for seats you forgot about.", fr: "Payez les événements, pas les licences oubliées.", ar: "ادفع مقابل الأحداث، لا مقابل مقاعد نسيتها.", da: "خلّص على الأحداث، ماشي على مقاعد نسيتيهم." })} intro={t({ en: "Every plan includes plain-English questions and the SQL behind every chart. Move between plans at any time.", fr: "Chaque offre inclut les questions en langage courant et le SQL derrière chaque graphique. Changez d’offre à tout moment.", ar: "تشمل كل خطة الأسئلة بلغة عادية وSQL وراء كل رسم بياني. انتقل بين الخطط في أي وقت.", da: "كل باقة فيها الأسئلة بالهضرة العادية وSQL اللي ورا كل مبيان. بدّل الباقة فأي وقت." })} />
      <section className="ob-section ob-section-tight"><Pricing /></section>
      <section className="ob-section ob-billsec" aria-labelledby="h-bill">
        <div className="ob-bill-copy">
          <p className="ob-eyebrow">{t({ en: "How the bill is worked out", fr: "Comment la facture est calculée", ar: "كيف تُحسَب الفاتورة", da: "كيفاش كتتحسب الفاكتورة" })}</p>
          <h2 id="h-bill">{t({ en: "One number decides it: the events you send.", fr: "Un seul chiffre la détermine : les événements que vous envoyez.", ar: "رقم واحد يحددها: الأحداث التي ترسلها.", da: "رقم واحد اللي كيحددها: الأحداث اللي كتصيفط." })}</h2>
          <dl className="ob-bill-rules">
            {RULES.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
          </dl>
        </div>
        <div className="ob-frame ob-rise"><InvoiceUI /></div>
      </section>
      <section className="ob-section" aria-labelledby="h-cmp">
        <div className="ob-tail-h"><h2 id="h-cmp" className="ob-h2">{t({ en: "Compare plans", fr: "Comparer les offres", ar: "قارن الخطط", da: "قارن الباقات" })}</h2><p className="ob-muted">{t({ en: "Prices shown monthly. Yearly billing takes 20% off.", fr: "Prix affichés au mois. La facturation annuelle retire 20 %.", ar: "الأسعار المعروضة شهرية. والفوترة السنوية تخصم 20%.", da: "الأثمنة باينين بالشهر. والخلاص بالعام كينقص 20%." })}</p></div>
        <div className="ob-table-wrap">
          <table className="ob-table ob-cmp ob-cmp-full">
            <thead><tr><th scope="col"><span className="ob-sr">{t({ en: "Feature", fr: "Fonctionnalité", ar: "الميزة", da: "الميزة" })}</span></th>{PLANS.map((p) => <th key={p.id} scope="col"><span className="ob-pick-name">{p.name}</span><span className="ob-pick-price">{p.monthly === null ? t({ en: "Custom", fr: "Sur mesure", ar: "حسب الطلب", da: "على المقاس" }) : p.monthly === 0 ? t({ en: "Free", fr: "Gratuit", ar: "مجاني", da: "فابور" }) : `${usd(p.monthly, lang)}${t(PER_MONTH)}`}</span></th>)}</tr></thead>
            <tbody>{COMPARE.map(([k, f, ...v]) => <tr key={k}><th scope="row">{t(f)}</th>{v.map((x, i) => <td key={i} data-yes={x === "✓" || undefined} data-no={x === "—" || undefined}>{x === "✓" ? <span aria-label={incl}>✓</span> : x === "—" ? <span aria-label={excl}>—</span> : pick(lang, x)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="ob-section ob-faq ob-faq-page" aria-labelledby="h-faq">
        <div className="ob-faq-h">
          <h2 id="h-faq">{t({ en: "Pricing questions", fr: "Questions sur les tarifs", ar: "أسئلة عن الأسعار", da: "أسئلة على الأثمنة" })}</h2>
          <p className="ob-muted">{t({ en: "Need procurement documents or a security review?", fr: "Besoin de documents d’achat ou d’une revue de sécurité ?", ar: "تحتاج إلى وثائق شراء أو مراجعة أمنية؟", da: "محتاج وثائق ديال الشرا ولا مراجعة الأمان؟" })} <Link className="ob-link" href={`${BASE}/contact?topic=enterprise`}>{t({ en: "Talk to us", fr: "Parlons-en", ar: "تحدّث إلينا", da: "هضر معانا" })}</Link>.</p>
        </div>
        <div>{PRICING_FAQ.map(([q, a]) => <details key={q.en} name="ob-pfaq"><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
      </section>
      <Closing eyebrow={t({ en: "Free up to 10k events a month", fr: "Gratuit jusqu’à 10k événements par mois", ar: "مجاني حتى 10k حدث شهريًا", da: "فابور حتى ل 10k حدث فالشهر" })} title={t({ en: "Start free.", fr: "Commencez gratuitement.", ar: "ابدأ مجانًا.", da: "بدا فابور." })} glow={t({ en: "Grow into the rest.", fr: "Grandissez ensuite.", ar: "ثم اكبر نحو الباقي.", da: "ومن بعد كبر." })} text={t({ en: "Starter stays free for as long as you like. Move up when your volume does, and back down if it falls.", fr: "Starter reste gratuit aussi longtemps que vous voulez. Montez quand votre volume augmente, et redescendez s’il baisse.", ar: "تبقى Starter مجانية للمدة التي تريدها. ارتقِ حين يزيد حجمك، وعُد إن انخفض.", da: "Starter كتبقى فابور شحال ما بغيتي. طلع ملي الكمية ديالك كتطلع، ورجع إلا نزلات." })}>
        <Link className="ob-btn" href={`${BASE}/signup?plan=starter`}>{t(START_FREE)}</Link>
        <Link className="ob-btn ob-btn-ghost" href={`${BASE}/playground`}>{t({ en: "Open the playground", fr: "Ouvrir le bac à sable", ar: "افتح ساحة التجربة", da: "حلّ بلاصة التجربة" })}</Link>
      </Closing>
    </>
  );
}
