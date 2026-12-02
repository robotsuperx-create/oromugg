import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CREATION_FEE, CREATION_STEPS, MICRO_LIMITS, fx, member } from "../../data";
import { I18N } from "../../i18n";
import { Faq, Plate } from "../../parts";
import { StatutQuiz } from "../../StatutQuiz";

const TITLE = { fr: "Création d’entreprise", en: "Starting a business", ar: "تأسيس المقاولة", da: "تأسيس الشركة" };
export const generateMetadata = () => pageMeta(I18N, "/creation", {
  title: { fr: "Création d’entreprise à Lyon", en: "Starting a business in Lyon", ar: "تأسيس مقاولة في ليون", da: "تأسيس شركة فليون" },
  description: { fr: "Micro-entreprise, EURL, SASU ou SAS : choisissez votre statut avec un expert-comptable, puis créez votre entreprise pour 490 € HT, statuts et formalités compris.", en: "Micro-enterprise, EURL, SASU or SAS: choose your legal form with a chartered accountant, then set up your business for €490 excl. VAT, articles and formalities included.", ar: "مقاولة ذاتية أو EURL أو SASU أو SAS: اختر شكلك القانوني مع خبير محاسب، ثم أسّس مقاولتك مقابل 490 € قبل الضريبة، بما فيها النظام الأساسي والإجراءات.", da: "مقاول ذاتي، EURL، SASU ولا SAS: ختار الشكل القانوني مع خبير فالمحاسبة، ومن بعد سسّس الشركة ديالك ب 490 € بلا ضريبة، القانون الأساسي والإجراءات داخلين." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

const FAQ: [Tx, Tx][] = [
  [{ fr: "Combien de temps faut-il pour créer une société ?", en: "How long does it take to set up a company?", ar: "كم يستغرق تأسيس شركة؟", da: "شحال كياخد تأسيس شركة؟" }, { fr: "Comptez une à trois semaines entre la signature des statuts et l’extrait Kbis, selon la banque qui reçoit le capital et le délai du greffe.", en: "Allow one to three weeks between signing the articles and receiving the Kbis, depending on the bank holding the capital and the registry’s turnaround.", ar: "احسب من أسبوع إلى ثلاثة أسابيع بين توقيع النظام الأساسي ومستخرج Kbis، حسب البنك الذي يتسلم الرأسمال وآجال كتابة الضبط.", da: "حسب من سيمانة حتى لتلت سيمانات بين التوقيع على القانون الأساسي والـKbis، على حساب البنكة اللي فيها الرأسمال والوقت ديال المحكمة." }],
  [{ fr: "Quel capital social prévoir ?", en: "How much share capital should I plan?", ar: "ما الرأسمال الذي يجب توقعه؟", da: "شحال ديال الرأسمال خاصني نحط؟" }, { fr: "Un euro suffit légalement pour une SARL ou une SAS. Nous conseillons un montant cohérent avec vos premiers besoins : un capital trop faible inquiète les banques et les fournisseurs.", en: "One euro is legally enough for a SARL or an SAS. We advise an amount that matches your first needs: very low capital worries banks and suppliers.", ar: "يكفي قانونيًا يورو واحد لشركة SARL أو SAS. ننصح بمبلغ يتناسب مع احتياجاتك الأولى: فالرأسمال الضعيف جدًا يقلق البنوك والموردين.", da: "قانونيا أورو واحد كافي لـSARL ولا SAS. ولكن كننصحو بمبلغ كيتناسب مع الحاجيات اللولة ديالك: الرأسمال الصغير بزاف كيخلع البنكات والموردين." }],
  [{ fr: "Puis-je créer ma micro-entreprise seul ?", en: "Can I set up my micro-enterprise myself?", ar: "هل يمكنني تأسيس مقاولتي الذاتية بنفسي؟", da: "واش نقدر نسسّس المقاول الذاتي بوحدي؟" }, { fr: "Oui, la déclaration est gratuite sur le guichet unique. Nous la faisons pour vous si vous nous confiez ensuite votre comptabilité, et vérifions surtout que la micro-entreprise est bien le bon choix.", en: "Yes, registering is free on the one-stop portal. We do it for you if you then trust us with your books, and above all we check that a micro-enterprise really is the right choice.", ar: "نعم، التصريح مجاني على الشباك الوحيد. نقوم به نيابة عنك إذا عهدت إلينا بمحاسبتك بعد ذلك، ونتحقق خصوصًا من أن المقاولة الذاتية هي الاختيار الصحيح.", da: "آه، التصريح فابور فالشباك الوحيد. كنديروه ليك إلا خليتي عندنا الحسابات ديالك من بعد، وقبل كلشي كنتأكدو بلي المقاول الذاتي هو الاختيار الصحيح." }],
  [{ fr: "Que comprend le forfait de création ?", en: "What does the set-up package include?", ar: "ماذا تشمل باقة التأسيس؟", da: "شنو داخل فالباقة ديال التأسيس؟" }, { fr: "Le choix du statut, des statuts rédigés pour vous, l’annonce légale, le dossier sur le guichet unique et le suivi jusqu’au Kbis. Les frais de greffe et l’annonce légale sont refacturés au prix coûtant.", en: "Choosing the legal form, articles drafted for you, the legal notice, the one-stop portal file and follow-up until the Kbis. Registry fees and the legal notice are passed on at cost.", ar: "اختيار الشكل القانوني، ونظام أساسي محرَّر لك، والإعلان القانوني، والملف في الشباك الوحيد، والمتابعة حتى Kbis. وتُفوتر رسوم كتابة الضبط والإعلان القانوني بسعر التكلفة.", da: "اختيار الشكل القانوني، القانون الأساسي مكتوب ليك، الإعلان القانوني، الملف فالشباك الوحيد، والتتبع حتى للـKbis. المصاريف ديال المحكمة والإعلان كنحسبوهم بالثمن اللي كلفونا." }],
];

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  const { eur, ht } = fx(lang);
  const k = member("karim");
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/creation`, label: t(TITLE) }]} eyebrow={t({ fr: `Forfait de ${eur(CREATION_FEE)} HT, statuts et formalités compris`, en: `${eur(CREATION_FEE)} excl. VAT package, articles and formalities included`, ar: `باقة بـ${eur(CREATION_FEE)} ${ht}، تشمل النظام الأساسي والإجراءات`, da: `باقة ب ${eur(CREATION_FEE)} ${ht}، القانون الأساسي والإجراءات داخلين` })} title={t({ fr: "Créer votre entreprise, en choisissant bien d’abord.", en: "Start your business, after choosing well.", ar: "أسّس مقاولتك، بعد اختيار جيد أولًا.", da: "سسّس الشركة ديالك، ولكن ختار مزيان الأول." })} intro={t({ fr: "La forme juridique décide de votre protection sociale, de vos impôts et de la façon dont vous vous rémunérerez. On la choisit avec vos chiffres, puis on s’occupe de tout jusqu’au Kbis.", en: "The legal form decides your social cover, your taxes and how you will pay yourself. We choose it using your numbers, then take care of everything until the Kbis.", ar: "يحدد الشكل القانوني حمايتك الاجتماعية وضرائبك وطريقة أجرك. نختاره بأرقامك، ثم نتكفل بكل شيء حتى Kbis.", da: "الشكل القانوني هو اللي كيقرر التغطية الاجتماعية، الضرائب وكيفاش غادي تخلص راسك. كنختاروه بالأرقام ديالك، ومن بعد كنتكلفو بكلشي حتى للـKbis." })}>
        <div className="cm-cta cm-mt-s"><a className="cm-btn" href="#statut">{t({ fr: "Quel statut pour mon projet ?", en: "Which legal form for my project?", ar: "أي شكل قانوني لمشروعي؟", da: "أشمن شكل قانوني للمشروع ديالي؟" })}</a><Link className="cm-btn cm-btn-ghost" href={`${BASE}/rendez-vous?type=creation`}>{t({ fr: "Rendez-vous création, offert", en: "Free start-up meeting", ar: "موعد تأسيس مجاني", da: "موعد ديال التأسيس فابور" })}</Link></div>
      </PageHero>
      <section className="cm-band" id="statut" aria-labelledby="h-quiz">
        <div className="cm-quiz-head">
          <p className="cm-eyebrow">{t({ fr: "Six questions", en: "Six questions", ar: "ستة أسئلة", da: "ستة د السوالات" })}</p>
          <h2 id="h-quiz" className="cm-h2">{t({ fr: "Quel statut pour votre projet ?", en: "Which legal form for your project?", ar: "أي شكل قانوني لمشروعك؟", da: "أشمن شكل قانوني للمشروع ديالك؟" })}</h2>
          <p className="cm-muted">{t({ fr: "Une première orientation, argumentée, en une minute.", en: "A first, reasoned pointer, in one minute.", ar: "توجيه أول معلَّل، في دقيقة واحدة.", da: "أول توجيه، مشروح، ف دقيقة وحدة." })}</p>
        </div>
        <StatutQuiz />
      </section>
      <section className="cm-section" aria-labelledby="h-steps">
        <h2 id="h-steps" className="cm-h2">{t({ fr: "Les étapes, de l’idée au Kbis", en: "The steps, from idea to Kbis", ar: "المراحل، من الفكرة إلى Kbis", da: "المراحل، من الفكرة حتى للـKbis" })}</h2>
        <ol className="cm-how cm-how-6">{CREATION_STEPS.map(([h, p], i) => <li key={h.fr}><span className="cm-how-n">{i + 1}</span><h3>{t(h)}</h3><p>{t(p)}</p></li>)}</ol>
      </section>
      <section className="cm-section cm-split">
        <div className="cm-person">
          <Plate m={k} size="md" />
          <div>
            <p className="cm-eyebrow">{t({ fr: "Votre interlocuteur création", en: "Your start-up contact", ar: "محاورك في التأسيس", da: "اللي غادي يتبعك فالتأسيس" })}</p>
            <h2 className="cm-h3">{k.name}</h2>
            <p className="cm-muted">{t(k.role)}</p>
            <p>{t(k.bio)}</p>
            <Link className="cm-btn cm-mt-s" href={`${BASE}/rendez-vous?type=creation`}>{t({ fr: "Réserver 45 minutes avec Karim", en: "Book 45 minutes with Karim", ar: "احجز 45 دقيقة مع كريم", da: "حجز 45 دقيقة مع كريم" })}</Link>
          </div>
        </div>
        <div className="cm-price-box">
          <p className="cm-eyebrow">{t({ fr: "Forfait création", en: "Set-up package", ar: "باقة التأسيس", da: "الباقة ديال التأسيس" })}</p>
          <p className="cm-sim-price"><b>{eur(CREATION_FEE)}</b><span>{t({ fr: "HT, une fois", en: "excl. VAT, one-off", ar: "قبل الضريبة، مرة واحدة", da: "بلا ضريبة، مرة وحدة" })}</span></p>
          <ul className="cm-ticks">
            <li>{t({ fr: "Choix du statut et de la rémunération", en: "Choosing the legal form and how you’re paid", ar: "اختيار الشكل القانوني والأجر", da: "اختيار الشكل القانوني والخلصة" })}</li>
            <li>{t({ fr: "Statuts rédigés sur mesure", en: "Tailored articles of association", ar: "نظام أساسي محرَّر حسب المقاس", da: "قانون أساسي مكتوب على القياس" })}</li>
            <li>{t({ fr: "Annonce légale rédigée et publiée", en: "Legal notice written and published", ar: "إعلان قانوني محرَّر ومنشور", da: "الإعلان القانوني مكتوب ومنشور" })}</li>
            <li>{t({ fr: "Dossier sur le guichet unique de l’INPI", en: "File on the INPI one-stop portal", ar: "الملف في الشباك الوحيد لـINPI", da: "الملف فالشباك الوحيد ديال INPI" })}</li>
            <li>{t({ fr: "Suivi jusqu’au Kbis et ouverture de votre espace client", en: "Follow-up until the Kbis and opening your client area", ar: "المتابعة حتى Kbis وفتح فضاء العميل", da: "التتبع حتى للـKbis وحلان الفضاء ديالك" })}</li>
          </ul>
          <p className="cm-fine">{t({
            fr: `Frais de greffe et annonce légale refacturés au prix coûtant. Micro-entreprise : déclaration offerte si vous nous confiez votre comptabilité (${eur(MICRO_LIMITS.services)} de seuil pour les services, ${eur(MICRO_LIMITS.vente)} pour la vente).`,
            en: `Registry fees and the legal notice are passed on at cost. Micro-enterprise: registration free if you trust us with your books (${eur(MICRO_LIMITS.services)} threshold for services, ${eur(MICRO_LIMITS.vente)} for sales).`,
            ar: `تُفوتر رسوم كتابة الضبط والإعلان القانوني بسعر التكلفة. المقاولة الذاتية: التصريح مجاني إذا عهدت إلينا بمحاسبتك (سقف ${eur(MICRO_LIMITS.services)} للخدمات، و${eur(MICRO_LIMITS.vente)} للبيع).`,
            da: `المصاريف ديال المحكمة والإعلان القانوني بالثمن اللي كلفونا. المقاول الذاتي: التصريح فابور إلا خليتي عندنا الحسابات (السقف ${eur(MICRO_LIMITS.services)} للخدمات، و${eur(MICRO_LIMITS.vente)} للبيع).`,
          })}</p>
          <Link className="cm-btn" href={`${BASE}/devenir-client?creation=1`}>{t({ fr: "Lancer ma création", en: "Start my business", ar: "أطلق تأسيس مقاولتي", da: "بدا التأسيس ديالي" })}</Link>
        </div>
      </section>
      <section className="cm-section" aria-labelledby="h-faq">
        <h2 id="h-faq" className="cm-h2">{t({ fr: "Questions fréquentes", en: "Common questions", ar: "أسئلة شائعة", da: "السوالات اللي كيتعاودو" })}</h2>
        <Faq items={FAQ} />
        <p className="cm-mt"><Link className="cm-more" href={`${BASE}/actualites/creer-son-entreprise-2026`}>{t({ fr: "Lire : créer son entreprise en 2026, du statut au Kbis →", en: "Read: starting a business in 2026, from legal form to Kbis →", ar: "اقرأ: تأسيس مقاولتك في 2026، من الشكل القانوني إلى Kbis ←", da: "قرا: تسسّس الشركة ديالك ف 2026، من الشكل القانوني حتى للـKbis ←" })}</Link></p>
      </section>
    </>
  );
}
