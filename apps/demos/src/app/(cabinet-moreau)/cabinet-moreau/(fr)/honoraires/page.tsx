import Link from "@/kit/i18n/client";
import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CREATION_FEE, FEES_FAQ, MICRO_FAQ, fx } from "../../data";
import { I18N } from "../../i18n";
import { Faq } from "../../parts";
import { SimFromParams, Simulateur } from "../../Simulateur";

export const generateMetadata = () => pageMeta(I18N, "/honoraires", {
  title: { fr: "Simulateur d’honoraires", en: "Fee calculator", ar: "محاكي الأتعاب", da: "حاسبة الأتعاب" },
  description: { fr: "Calculez le prix de votre expert-comptable à Lyon selon votre statut, votre chiffre d’affaires et vos options, puis recevez un devis détaillé.", en: "Work out what your accountant in Lyon will cost based on your legal form, revenue and options, then get a detailed quote.", ar: "احسب ثمن خبيرك المحاسب في ليون حسب شكلك القانوني ورقم معاملاتك وخياراتك، ثم استلم عرض سعر مفصلًا.", da: "حسب شحال غادي يكلفك المحاسب فليون على حساب الشكل القانوني، رقم المعاملات والخيارات ديالك، ومن بعد خود دوفي مفصل." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t, lang, rtl } = await getI18n(I18N);
  const f = fx(lang);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/honoraires`, label: t({ fr: "Honoraires", en: "Fees", ar: "الأتعاب", da: "الأتعاب" }) }]} eyebrow={t({ fr: "Simulateur d’honoraires", en: "Fee calculator", ar: "محاكي الأتعاب", da: "حاسبة الأتعاب" })} title={t({ fr: "Votre forfait, avant le premier rendez-vous.", en: "Your fee, before the first meeting.", ar: "باقتك، قبل الموعد الأول.", da: "الباقة ديالك، قبل أول موعد." })} intro={t({ fr: "Le prix dépend de trois choses : votre forme juridique, votre volume de factures et les options choisies. Il est fixé pour l’année dans la lettre de mission.", en: "The price depends on three things: your legal form, your volume of invoices and the options you choose. It is fixed for the year in the engagement letter.", ar: "يتوقف الثمن على ثلاثة أشياء: شكلك القانوني، وحجم فواتيرك، والخيارات المختارة. ويُحدَّد للسنة في رسالة المهمة.", da: "الثمن كيتبدل على حساب تلاتة د الحوايج: الشكل القانوني ديالك، شحال من فاكتورة، والخيارات اللي ختاريتي. وكيتحدد للعام فرسالة المهمة." })} />
      <Suspense fallback={<Simulateur head={false} />}><SimFromParams /></Suspense>
      <section className="cm-section cm-split" aria-labelledby="h-var">
        <div>
          <h2 id="h-var" className="cm-h2">{t({ fr: "Ce qui fait varier le prix", en: "What changes the price", ar: "ما الذي يغيّر الثمن", da: "شنو اللي كيبدل الثمن" })}</h2>
          <p className="cm-muted">{t({ fr: "Nous facturons le temps réellement passé sur votre dossier, lissé sur douze mois.", en: "We charge for the time actually spent on your file, spread over twelve months.", ar: "نفوتر الوقت المستغرق فعليًا في ملفك، موزعًا على اثني عشر شهرًا.", da: "كنحسبو الوقت اللي دوزنا بصح فالملف ديالك، مقسوم على 12 شهر." })}</p>
        </div>
        <ul className="cm-opts">
          <li><b>{t({ fr: "La forme juridique", en: "The legal form", ar: "الشكل القانوني", da: "الشكل القانوني" })}</b><span>{t({ fr: "Une société demande un bilan, une liasse et des formalités annuelles ; une micro-entreprise, non.", en: "A company needs annual accounts, a tax return and yearly formalities; a micro-enterprise doesn’t.", ar: "تتطلب الشركة حصيلة وإقرارًا ضريبيًا وإجراءات سنوية، أما المقاولة الذاتية فلا.", da: "الشركة خاصها حصيلة، تصريح ضريبي وإجراءات كل عام؛ المقاول الذاتي لا." })}</span></li>
          <li><b>{t({ fr: "Le volume", en: "The volume", ar: "الحجم", da: "الحجم" })}</b><span>{t({ fr: `Au-delà de 30 factures par mois et de ${f.eur(150000)} de chiffre d’affaires, le forfait augmente progressivement.`, en: `Above 30 invoices a month and ${f.eur(150000)} of revenue, the fee rises gradually.`, ar: `فوق 30 فاتورة شهريًا و${f.eur(150000)} من رقم المعاملات، ترتفع الباقة تدريجيًا.`, da: `من فوق 30 فاكتورة فالشهر و${f.eur(150000)} ديال رقم المعاملات، الباقة كتطلع شوية بشوية.` })}</span></li>
          <li><b>{t({ fr: "Les options", en: "The options", ar: "الخيارات", da: "الخيارات" })}</b><span>{t({ fr: "Paie, TVA mensuelle, tableau de bord : vous ne payez que ce que vous utilisez.", en: "Payroll, monthly VAT, dashboard: you only pay for what you use.", ar: "الأجور، والضريبة الشهرية، ولوحة القيادة: لا تدفع إلا ما تستعمله.", da: "الخلاص، الـTVA كل شهر، التابلو: ما كتخلص غير داكشي اللي كتخدم بيه." })}</span></li>
          <li><b>{t({ fr: "La création", en: "Setting up", ar: "التأسيس", da: "التأسيس" })}</b><span>{t({ fr: `${f.eur(CREATION_FEE)} HT une fois, frais de greffe et d’annonce légale refacturés au prix coûtant.`, en: `${f.eur(CREATION_FEE)} excl. VAT, once; registry and legal notice fees passed on at cost.`, ar: `${f.eur(CREATION_FEE)} ${f.ht} مرة واحدة، وتُفوتر رسوم كتابة الضبط والإعلان القانوني بسعر التكلفة.`, da: `${f.eur(CREATION_FEE)} ${f.ht} مرة وحدة، والمصاريف ديال المحكمة والإعلان بالثمن اللي كلفونا.` })}</span></li>
        </ul>
      </section>
      <section className="cm-section" aria-labelledby="h-faq">
        <h2 id="h-faq" className="cm-h2">{t({ fr: "Questions fréquentes", en: "Common questions", ar: "أسئلة شائعة", da: "السوالات اللي كيتعاودو" })}</h2>
        <Faq items={[...FEES_FAQ, MICRO_FAQ(f)]} />
        <p className="cm-mt"><Link className="cm-more" href={`${BASE}/offres`}>{t({ fr: "Comparer les offres en détail", en: "Compare the packages in detail", ar: "قارن العروض بالتفصيل", da: "قارن العروض بالتفصيل" })} {rtl ? "←" : "→"}</Link></p>
      </section>
    </>
  );
}
