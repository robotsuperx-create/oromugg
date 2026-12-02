import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { AREAS, BASE, LAWYERS } from "../../data";
import { I18N } from "../../i18n";
import { CloseBand, EngagementLetter, FeeSchedule } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/fees", {
  title: L.fees,
  description: { en: "Harlow & Price publishes its fees: fixed fees for most employment, property, family and business matters, and hourly rates for the rest.", fr: "Harlow & Price publie ses honoraires : des forfaits pour la plupart des dossiers de droit du travail, d’immobilier, de famille et d’entreprise, et des taux horaires pour le reste.", ar: "ينشر Harlow & Price أتعابه: أتعاب ثابتة لمعظم قضايا العمل والعقارات والأسرة والشركات، وأجور بالساعة لما عداها.", da: "Harlow & Price كينشر الأتعاب ديالو: أثمنة ثابتة لأغلب الملفات ديال الشغل، العقار، العائلة والمقاولات، والثمن بالساعة للباقي." },
});

export default async function Page() {
  const { t, money } = await getI18n(I18N);
  const usd = (n: number, cents = false) => money(n, "USD", cents ? {} : { maximumFractionDigits: 0 });
  const hour = t({ en: " an hour", fr: " de l’heure", ar: " في الساعة", da: " ف الساعة" });
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/fees`, label: t(L.fees) }]}
        eyebrow={t({ en: "Schedule of fees · in force for 2026", fr: "Barème des honoraires · en vigueur pour 2026", ar: "جدول الأتعاب · ساري المفعول لعام 2026", da: "جدول الأتعاب · خدام ف 2026" })}
        title={t({ en: "Every fee, published", fr: "Tous nos honoraires, publiés", ar: "كل الأتعاب، منشورة", da: "كاع الأتعاب، منشورين" })}
        intro={t({ en: "Most of what we do has a fixed fee, agreed in writing before any work starts. Where a matter cannot be priced up front, you get an estimate first and we tell you before it changes.", fr: "L’essentiel de notre travail a un prix forfaitaire, convenu par écrit avant tout travail. Quand un dossier ne peut pas être chiffré d’avance, vous recevez d’abord une estimation, et nous vous prévenons avant qu’elle ne change.", ar: "معظم ما نقوم به له أتعاب ثابتة يُتفق عليها كتابيًا قبل بدء أي عمل. وحين يتعذّر تسعير القضية مسبقًا، تحصل أولًا على تقدير، ونخبرك قبل أن يتغيّر.", da: "أغلب داكشي اللي كنديرو عندو ثمن ثابت، متافقين عليه بالكتابة قبل ما تبدا أي خدمة. وملي ما يمكنش نعرفو الثمن من اللول، كيوصلك تقدير، وكنقولو ليك قبل ما يتبدل." })} />
      <section className="hp-feesec hp-feesec-page">
        <div className="hp-feesec-main">
          <nav className="hp-jump" aria-label={t({ en: "Jump to a practice area", fr: "Aller à un domaine", ar: "انتقل إلى مجال ممارسة", da: "دوز لشي مجال" })}>
            {AREAS.map((a) => <a key={a.id} href={`#fees-${a.id}`}><i aria-hidden="true">{a.numeral}</i>{t(a.name)}</a>)}
          </nav>
          <FeeSchedule />
          <p className="hp-feesec-foot">{t({ en: "Not on the schedule?", fr: "Pas dans le barème ?", ar: "غير موجود في الجدول؟", da: "ما كاينش ف الجدول؟" })} <Link className="hp-link" href={`${BASE}/start`}>{t({ en: "Describe it and we quote a fixed fee in writing →", fr: "Décrivez-le et nous vous proposons un forfait par écrit →", ar: "صِفه ونحدد لك أتعابًا ثابتة كتابيًا ←", da: "شرحو لينا ونعطيوك ثمن ثابت بالكتابة ←" })}</Link></p>
        </div>
        <aside className="hp-feesec-side">
          <EngagementLetter />
          <div className="hp-bill" data-no-motion>
            <p className="hp-bill-h"><span>{t({ en: "The whole bill", fr: "La facture complète", ar: "الفاتورة كاملة", da: "الفاكتورة كاملة" })}</span><span>{t({ en: "Matter", fr: "Dossier", ar: "القضية", da: "الملف" })} <bdi>HP-4K7Q2M</bdi></span></p>
            <p className="hp-bill-row"><span>{t({ en: "Security deposit demand letter, fixed fee", fr: "Mise en demeure pour le dépôt de garantie, forfait", ar: "خطاب إنذار لاسترداد مبلغ التأمين، أتعاب ثابتة", da: "رسالة إنذار على لاكوسيون، ثمن ثابت" })}</span><b>{usd(350, true)}</b></p>
            <p className="hp-bill-row"><span>{t({ en: "Certified mail, at cost", fr: "Courrier recommandé, à prix coûtant", ar: "بريد مسجّل، بتكلفته الفعلية", da: "البريد المضمون، بالثمن ديالو" })}</span><b>{usd(9.35, true)}</b></p>
            <p className="hp-bill-row"><span>{t({ en: "Calls, emails, questions", fr: "Appels, e-mails, questions", ar: "المكالمات والرسائل والأسئلة", da: "المكالمات، الإيميلات، الأسئلة" })}</span><b>{usd(0, true)}</b></p>
            <p className="hp-bill-row hp-bill-total"><span>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</span><b>{usd(359.35, true)}</b></p>
            <p className="hp-bill-note">{t({ en: "Every bill lists each charge on its own line. On a fixed fee there are only ever two kinds: the fee, and costs passed on at cost.", fr: "Chaque facture présente chaque frais sur sa propre ligne. Avec un forfait, il n’y en a jamais que deux sortes : les honoraires, et les frais refacturés à prix coûtant.", ar: "تُدرج كل فاتورة كل رسم في سطر مستقل. وفي الأتعاب الثابتة لا يوجد إلا نوعان: الأتعاب، والمصاريف المحمّلة بتكلفتها الفعلية.", da: "كل فاكتورة فيها كل مصروف ف سطر بوحدو. وف الثمن الثابت ما كاينين غير جوج أنواع: الأتعاب، والمصاريف بالثمن ديالهم." })}</p>
          </div>
        </aside>
      </section>
      <section className="hp-section hp-fee-notes">
        <div>
          <h2>{t({ en: "Hourly work", fr: "Travail à l’heure", ar: "العمل بالساعة", da: "الخدمة بالساعة" })}</h2>
          <p className="hp-muted">{t({ en: "Court cases and anything we cannot scope in advance are billed by the hour, in six-minute units, with a written estimate first and a monthly bill that shows every entry.", fr: "Les procès et tout ce que nous ne pouvons pas cadrer à l’avance sont facturés à l’heure, par tranches de six minutes, avec d’abord une estimation écrite, puis une facture mensuelle qui détaille chaque ligne.", ar: "القضايا أمام المحاكم وكل ما لا يمكننا تحديد نطاقه مسبقًا يُحتسب بالساعة، بوحدات من ست دقائق، مع تقدير مكتوب أولًا وفاتورة شهرية تُظهر كل بند.", da: "القضايا ف المحكمة وأي حاجة ما نقدروش نحددوها من اللول كتتحسب بالساعة، بوحدات ديال ست دقايق، مع تقدير مكتوب اللول وفاكتورة كل شهر فيها كل سطر." })}</p>
          <dl className="hp-rates">{LAWYERS.map((l) => <div key={l.id}><dt><Link href={`${BASE}/attorneys/${l.slug}`}>{l.name}</Link><small>{t(l.role)}</small></dt><dd>{usd(l.rate)}<small>{hour}</small></dd></div>)}<div><dt>{t({ en: "Paralegal time", fr: "Temps de l’assistante juridique", ar: "وقت المساعدة القانونية", da: "الوقت ديال المساعدة القانونية" })}<small>{t({ en: "Filings and paperwork", fr: "Actes et formalités", ar: "المستندات والأوراق", da: "الوراق والملفات" })}</small></dt><dd>{usd(160)}<small>{hour}</small></dd></div></dl>
        </div>
        <div>
          <h2>{t({ en: "How payment works", fr: "Modalités de paiement", ar: "طريقة الدفع", da: "كيفاش كيتخلص" })}</h2>
          <ul className="hp-ticks">
            <li>{t({ en: "Fixed fees: half when you sign the engagement letter, half when the work is done.", fr: "Forfaits : la moitié à la signature de la lettre de mission, l’autre moitié une fois le travail terminé.", ar: "الأتعاب الثابتة: النصف عند توقيع خطاب التكليف، والنصف عند إنجاز العمل.", da: "الثمن الثابت: النص ملي تسيني رسالة التكليف، والنص ملي تسالي الخدمة." })}</li>
            <li>{t({ en: "Court filing fees and government fees are passed on at cost, never marked up.", fr: "Les frais de dépôt au tribunal et les taxes officielles sont refacturés à prix coûtant, jamais majorés.", ar: "رسوم المحاكم والرسوم الحكومية تُحمَّل بتكلفتها الفعلية، دون أي زيادة.", da: "رسوم المحكمة ورسوم الدولة كتخلصهم بالثمن ديالهم، عمرنا ما كنزيدو فيهم." })}</li>
            <li>{t({ en: "Contingency matters: nothing up front. Our share comes from what we recover.", fr: "Dossiers au résultat : rien d’avance. Notre part provient de ce que nous obtenons.", ar: "القضايا بأتعاب مشروطة بالنتيجة: لا شيء مقدّمًا. حصتنا تأتي مما نستردّه.", da: "الملفات على حساب النتيجة: والو من اللول. النصيب ديالنا كيجي من داكشي اللي رجعنا." })}</li>
            <li>{t({ en: `Card, bank transfer or check. Payment plans for fees over ${usd(1500)}.`, fr: `Carte, virement ou chèque. Paiement échelonné pour les honoraires de plus de ${usd(1500)}.`, ar: `بالبطاقة أو التحويل المصرفي أو الشيك. خطط تقسيط للأتعاب التي تتجاوز ${usd(1500)}.`, da: `بالكارط، بالفيرمة البنكية ولا بالشيك. الخلاص بالتقسيط للأتعاب اللي كتفوت ${usd(1500)}.` })}</li>
            <li>{t({ en: "If the scope changes, the price changes only after you agree to it in writing.", fr: "Si le périmètre change, le prix ne change qu’après votre accord écrit.", ar: "إن تغيّر نطاق العمل، لا يتغيّر السعر إلا بعد موافقتك الكتابية.", da: "إلا تبدلات الخدمة، الثمن ما كيتبدل غير من بعد ما توافق بالكتابة." })}</li>
          </ul>
        </div>
      </section>
      <CloseBand />
    </>
  );
}
