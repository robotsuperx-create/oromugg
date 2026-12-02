import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, JOIN, TEAM } from "../../data";
import { I18N } from "../../i18n";
import { Mono } from "../../parts";

const TITLE = { en: "About", fr: "À propos", ar: "من نحن", da: "شكون حنا" };
export const generateMetadata = () => pageMeta(I18N, "/about", {
  title: TITLE,
  description: { en: "Orbit is a small team building product analytics that answers questions in plain English and shows its work.", fr: "Orbit est une petite équipe qui construit une solution d’analyse produit répondant aux questions en langage courant et montrant son travail.", ar: "Orbit فريق صغير يبني تحليلات منتج تجيب عن الأسئلة بلغة عادية وتعرض طريقة عملها.", da: "Orbit فريق صغير كيبني تحليلات ديال المنتوج كتجاوب على الأسئلة بالهضرة العادية وكتوري الخدمة ديالها." },
});

const PRINCIPLES: [Tx, Tx][] = [
  [{ en: "Show the work", fr: "Montrer le travail", ar: "أظهِر طريقة العمل", da: "وري الخدمة" }, { en: "Every answer comes with the query behind it. If we can’t explain a number, we don’t show it.", fr: "Chaque réponse vient avec la requête qui la produit. Si nous ne pouvons pas expliquer un chiffre, nous ne l’affichons pas.", ar: "يأتي كل جواب مع الاستعلام الذي يقف وراءه. وإن لم نستطع شرح رقم، لا نعرضه.", da: "كل جواب كيجي مع الاستعلام اللي موراه. إلا ما قدرناش نشرحو شي رقم، ما كنوريوهش." }],
  [{ en: "Say “I don’t know”", fr: "Dire « je ne sais pas »", ar: "قل «لا أعرف»", da: "قول «ما عرفتش»" }, { en: "A tool that guesses confidently is worse than one that admits a gap. Orbit tells you when it can’t answer.", fr: "Un outil qui devine avec assurance est pire qu’un outil qui admet une lacune. Orbit vous dit quand il ne peut pas répondre.", ar: "الأداة التي تخمّن بثقة أسوأ من أداة تعترف بالنقص. ويخبرك Orbit حين لا يستطيع الإجابة.", da: "الأداة اللي كتخمّن وهي واثقة خيب من اللي كتعترف بلي ناقصها شي حاجة. Orbit كيقول ليك ملي ما يقدرش يجاوب." }],
  [{ en: "Your data is not our training set", fr: "Vos données ne sont pas nos données d’entraînement", ar: "بياناتك ليست مادة تدريب لنا", da: "البيانات ديالك ماشي باش ندرّبو بيها" }, { en: "We never train models on customer events. Questions and results stay in your workspace.", fr: "Nous n’entraînons jamais de modèles sur les événements de nos clients. Questions et résultats restent dans votre espace.", ar: "لا ندرّب أبدًا نماذج على أحداث العملاء. وتبقى الأسئلة والنتائج في مساحة عملك.", da: "عمرنا ما كندرّبو نماذج على الأحداث ديال الكليان. الأسئلة والنتائج كيبقاو فالمساحة ديالك." }],
  [{ en: "Small, on purpose", fr: "Petits, volontairement", ar: "صغار عن قصد", da: "صغار بالقصد" }, { en: "We would rather do five analyses brilliantly than fifty adequately.", fr: "Nous préférons réussir brillamment cinq analyses plutôt que cinquante correctement.", ar: "نفضّل أن نتقن خمسة تحليلات على أن نؤدي خمسين بشكل مقبول.", da: "كنفضلو نديرو خمسة د التحليلات مزيان بزاف على خمسين غير هاكا." }],
];

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/about`, label: t(TITLE) }]} eyebrow={t(TITLE)} title={t({ en: "We got tired of rebuilding the same dashboard.", fr: "Nous en avions assez de refaire le même tableau de bord.", ar: "سئمنا إعادة بناء اللوحة نفسها.", da: "عيينا من إعادة بني نفس اللوحة." })} intro={t({ en: "Orbit started with a simple observation: product teams don’t want more charts, they want answers they can trust. So we built a tool that starts from the question.", fr: "Orbit est parti d’un constat simple : les équipes produit ne veulent pas plus de graphiques, elles veulent des réponses fiables. Nous avons donc construit un outil qui part de la question.", ar: "بدأ Orbit بملاحظة بسيطة: فرق المنتج لا تريد مزيدًا من الرسوم البيانية، بل أجوبة تثق بها. لذلك بنينا أداة تبدأ من السؤال.", da: "Orbit بدا بملاحظة ساهلة: فرق المنتوج ما بغاوش مبيانات كثر، بغاو أجوبة يتيقو فيها. داكشي علاش بنينا أداة كتبدا من السؤال." })} />
      <section className="ob-section ob-section-tight" aria-labelledby="h-pr">
        <h2 id="h-pr" className="ob-h2">{t({ en: "What we believe", fr: "Ce en quoi nous croyons", ar: "ما نؤمن به", da: "شنو اللي كنآمنو بيه" })}</h2>
        <ul className="ob-principles">{PRINCIPLES.map(([h, d]) => <li key={h.en}><h3>{t(h)}</h3><p className="ob-muted">{t(d)}</p></li>)}</ul>
      </section>
      <section className="ob-section" aria-labelledby="h-team">
        <h2 id="h-team" className="ob-h2">{t({ en: "The team", fr: "L’équipe", ar: "الفريق", da: "الفريق" })}</h2>
        <ul className="ob-team">{TEAM.map((p) => <li key={p.id}><Mono name={p.name} size={56} /><h3>{p.name}</h3><p className="ob-mono">{t(p.role)}</p><p className="ob-muted">{t(p.bio)}</p></li>)}</ul>
      </section>
      <section className="ob-cta-band" aria-labelledby="h-cta">
        <h2 id="h-cta">{t({ en: "Want to help shape Orbit?", fr: "Envie d’aider à façonner Orbit ?", ar: "هل تريد المساهمة في تشكيل Orbit؟", da: "بغيتي تعاون فبناء Orbit؟" })}</h2>
        <p>{t({ en: "Beta teams talk to us every week. Your questions decide what we build next.", fr: "Les équipes en bêta nous parlent chaque semaine. Vos questions décident de ce que nous construisons ensuite.", ar: "تتحدث إلينا فرق النسخة التجريبية كل أسبوع. وأسئلتك تحدد ما نبنيه بعد ذلك.", da: "الفرق ديال البيطا كيهضرو معانا كل سيمانة. والأسئلة ديالك هي اللي كتحدد شنو نبنيو من بعد." })}</p>
        <div className="ob-cta-row"><Link className="ob-btn" href={`${BASE}/signup`}>{t(JOIN)}</Link><Link className="ob-btn ob-btn-ghost" href={`${BASE}/contact`}>{t({ en: "Get in touch", fr: "Nous contacter", ar: "تواصل معنا", da: "تواصل معانا" })}</Link></div>
      </section>
    </>
  );
}
