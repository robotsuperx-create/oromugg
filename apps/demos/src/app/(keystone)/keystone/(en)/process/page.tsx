import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FAQ, PROCESS, QUOTE, W, usd } from "../../data";
import { I18N } from "../../i18n";
import { Schedule } from "../../Schedule";

export const generateMetadata = () => pageMeta(I18N, "/process", {
  title: W.process,
  description: { en: "From the free site visit to the two-year warranty: how a Keystone renovation runs, how payments work and what we guarantee.", fr: "De la visite gratuite à la garantie de deux ans : le déroulé d’une rénovation Keystone, le fonctionnement des paiements et nos garanties.", ar: "من الزيارة الميدانية المجانية إلى ضمان السنتين: كيف يسير ترميم Keystone، وكيف تتم الدفعات، وما الذي نضمنه.", da: "من الزيارة بلاش حتى للضمانة ديال عامين: كيفاش كيمشي الترميم مع Keystone، كيفاش كيتخلص، وشنو كنضمنو." },
});

const PROMISES: [Tx, Tx[]][] = [
  [{ en: "Payments", fr: "Paiements", ar: "الدفعات", da: "الخلصات" }, [
    { en: "10% deposit when you sign the contract", fr: "10 % d’acompte à la signature du contrat", ar: "عربون 10% عند توقيع العقد", da: "10% تسبيق ملي كتسيني العقد" },
    { en: "Progress payments at milestones written into the contract, never ahead of the work", fr: "Des paiements aux étapes inscrites au contrat, jamais en avance sur le travail", ar: "دفعات عند المراحل المكتوبة في العقد، لا تسبق العمل أبدًا", da: "خلصات مع المراحل المكتوبين ف العقد، عمرها ما كتسبق الخدمة" },
    { en: "Final 10% only after you sign off the walkthrough", fr: "Les derniers 10 % seulement après la signature de la réception", ar: "آخر 10% فقط بعد توقيعك على جولة الاستلام", da: "آخر 10% غير من بعد ما تسيني على التسليم" },
  ]],
  [{ en: "On site", fr: "Sur le chantier", ar: "في الموقع", da: "ف الشانطي" }, [
    { en: "Dust barriers and floor protection from day one", fr: "Protections anti-poussière et protection des sols dès le premier jour", ar: "حواجز للغبار وحماية للأرضيات منذ اليوم الأول", da: "حواجز ديال الغبرة والحماية ديال الأرضية من أول نهار" },
    { en: "Work hours 7:30am to 5pm, weekdays", fr: "Horaires de travail de 7 h 30 à 17 h, en semaine", ar: "ساعات العمل من 7:30 صباحًا إلى 5 مساءً، أيام الأسبوع", da: "الخدمة من 7:30 ديال الصباح حتى 5 ديال العشية، أيام السيمانة" },
    { en: "Site cleaned and swept every evening", fr: "Chantier nettoyé et balayé chaque soir", ar: "تنظيف الموقع وكنسه كل مساء", da: "الشانطي كيتنقى ويتشطب كل عشية" },
    { en: "A written update with photos every Friday", fr: "Un compte rendu écrit avec photos chaque vendredi", ar: "تقرير مكتوب بالصور كل جمعة", da: "تقرير مكتوب بالتصاور كل جمعة" },
  ]],
  [{ en: "Changes", fr: "Modifications", ar: "التغييرات", da: "التبديلات" }, [
    { en: "Every change has a written price before we do it", fr: "Chaque modification a un prix écrit avant d’être réalisée", ar: "لكل تغيير سعر مكتوب قبل أن ننفّذه", da: "كل تبديل عندو ثمن مكتوب قبل ما نديروه" },
    { en: "Nothing extra is billed without your signature", fr: "Rien de plus n’est facturé sans votre signature", ar: "لا يُفوتَر أي شيء إضافي دون توقيعك", da: "حتى حاجة زايدة ما كتتفاكترا بلا السينياتور ديالك" },
    { en: "The quote moves no more than 5% otherwise", fr: "Sinon, le devis ne bouge pas de plus de 5 %", ar: "وفيما عدا ذلك لا يتغيّر عرض السعر بأكثر من 5%", da: "وإلا، الدوفي ما كيتحركش كثر من 5%" },
  ]],
];

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/process`, label: t(W.process) }]} eyebrow={t({ en: "No surprises", fr: "Pas de surprise", ar: "بلا مفاجآت", da: "بلا مفاجآت" })} title={t(W.process)}
        intro={t({ en: "Renovations go wrong when nobody knows what happens next. Here's exactly what does, and what we promise at each step.", fr: "Une rénovation déraille quand personne ne sait ce qui vient ensuite. Voici précisément ce qui se passe, et ce que nous promettons à chaque étape.", ar: "يتعثّر الترميم حين لا يعرف أحد ما الذي سيحدث بعد ذلك. إليك بالضبط ما يحدث، وما نعد به في كل خطوة.", da: "الترميم كيخسر ملي حتى واحد ما عارف شنو جاي. هادا بالضبط شنو كيوقع، وشنو كنوعدو بيه ف كل خطوة." })} />
      <section className="ks-section ks-steps-sec">
        <ol className="ks-process ks-process-light">{PROCESS.map(([h, p, d], n) => <li key={h.en}><span className="ks-mono">{String(n + 1).padStart(2, "0")}</span><h3>{t(h)}</h3><p>{t(p)}</p><p className="ks-mono">{t(d)}</p></li>)}</ol>
      </section>
      <section className="ks-band ks-sched-sec" aria-labelledby="ks-sched-h">
        <div className="ks-band-in">
          <header className="ks-head" data-light>
            <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">A</span>{t({ en: "A six-week kitchen, week by week", fr: "Une cuisine en six semaines, semaine par semaine", ar: "مطبخ في ستة أسابيع، أسبوعًا بأسبوع", da: "كوزينة ف ستة سيمانات، سيمانة بسيمانة" })}</p>
            <h2 className="ks-h2" id="ks-sched-h">{t({ en: "The build, as a schedule.", fr: "Le chantier, en calendrier.", ar: "التنفيذ، في جدول زمني.", da: "الخدمة، ف جدول." })}</h2>
            <div className="ks-head-side"><p>{t({ en: "Every job gets one of these with the quote. Cabinets are ordered during design so they arrive the week the walls are ready for them.", fr: "Chaque chantier reçoit ce calendrier avec le devis. Les meubles sont commandés pendant la conception pour arriver la semaine où les murs sont prêts.", ar: "يحصل كل عمل على جدول كهذا مع عرض السعر. تُطلب الخزائن أثناء التصميم لتصل في الأسبوع الذي تكون فيه الجدران جاهزة لها.", da: "كل خدمة كتاخد جدول بحال هادا مع الدوفي. النماليات كيتطلبو وقت التصميم باش يوصلو ف السيمانة اللي كيكونو فيها الحيوط واجدين." })}</p></div>
          </header>
          <Schedule />
        </div>
      </section>
      <section className="ks-section ks-payline" aria-labelledby="ks-pay-h">
        <header className="ks-head">
          <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">B</span>{t({ en: "Payments", fr: "Paiements", ar: "الدفعات", da: "الخلصات" })}</p>
          <h2 className="ks-h2" id="ks-pay-h">{t({ en: "You pay for work that is finished.", fr: "Vous payez un travail terminé.", ar: "تدفع مقابل عمل منجز.", da: "كتخلص على خدمة سالات." })}</h2>
          <div className="ks-head-side"><p>{t({ en: `The same kitchen at ${usd(i, QUOTE.total)}. Each payment falls due when a stage is complete and inspected, never ahead of it.`, fr: `La même cuisine, à ${usd(i, QUOTE.total)}. Chaque paiement est dû quand une étape est terminée et inspectée, jamais avant.`, ar: `المطبخ نفسه بـ${usd(i, QUOTE.total)}. تستحق كل دفعة حين تكتمل مرحلة وتُفحص، لا قبل ذلك أبدًا.`, da: `نفس الكوزينة بـ${usd(i, QUOTE.total)}. كل خلصة كتجي ملي كتسالا شي مرحلة وتتراقب، عمرها ما كتجي قبل.` })}</p></div>
        </header>
        <ol className="ks-pay">
          {QUOTE.payments.map(([share, when], n) => (
            <li key={when.en} style={{ flexGrow: share }} data-held={n === QUOTE.payments.length - 1 || undefined}>
              <b dir="ltr">{share}%</b><span className="ks-mono">{usd(i, (QUOTE.total * share) / 100)}</span><span>{t(when)}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="ks-section ks-promises">
        {PROMISES.map(([h, items]) => <div key={h.en}><h2 className="ks-h3">{t(h)}</h2><ul className="ks-ticks">{items.map((x) => <li key={x.en}>{t(x)}</li>)}</ul></div>)}
      </section>
      <section className="ks-section ks-faq">
        <h2 className="ks-h2">{t(W.questions)}</h2>
        {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        <div className="ks-cta"><Link className="ks-btn" href={`${BASE}/estimate`}>{t({ en: "Start with an estimate", fr: "Commencer par une estimation", ar: "ابدأ بتقدير", da: "بدا بتقدير" })}</Link></div>
      </section>
    </>
  );
}
