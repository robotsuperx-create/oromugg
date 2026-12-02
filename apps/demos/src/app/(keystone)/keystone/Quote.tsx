import Link from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { ADDRESS, BASE, KINDS, PHONE, QUOTE, W, finishById, sqft, usd, weeks } from "./data";
import { I18N } from "./i18n";

/** A fixed quote, set as the document a homeowner signs: every line, the allowances, what is left out, the 5% rule and the payments. */
export async function Quote() {
  const i = await getI18n(I18N);
  const { t } = i;
  const q = QUOTE;
  const tol = q.total * 0.05;
  const room = t(KINDS[q.kind].name);
  const finish = t(finishById(q.finish).name);
  const comma = i.rtl ? "، " : ", ";
  return (
    <div className="ks-quote" data-no-motion>
      <section className="ks-doc" aria-label={t({ en: `Fixed quote ${q.no}: ${room}, ${q.size} square feet, ${finish} finish`, fr: `Devis ferme ${q.no} : ${room}, ${q.size} pieds carrés, finition ${finish}`, ar: `عرض السعر الثابت ${q.no}: ${room}، ${q.size} قدمًا مربعًا، تشطيب ${finish}`, da: `الدوفي الثابت ${q.no}: ${room}، ${q.size} قدم مربع، فينيسيون ${finish}` })}>
        <header className="ks-doc-head">
          <p className="ks-doc-brand" dir="ltr"><span className="ks-mark" aria-hidden="true" />KEYSTONE <span>RENOVATIONS</span></p>
          <p className="ks-doc-title">{t(W.fixedQuote)}</p>
          <dl className="ks-doc-meta ks-mono">
            <div><dt>{t({ en: "Quote", fr: "Devis", ar: "عرض السعر", da: "الدوفي" })}</dt><dd dir="ltr">{q.no}</dd></div>
            <div><dt>{t(W.room)}</dt><dd>{room}{comma}{sqft(i, q.size)}</dd></div>
            <div><dt>{t(W.finish)}</dt><dd>{finish}</dd></div>
            <div><dt>{t(W.onSite)}</dt><dd>{weeks(i, q.weeks)}</dd></div>
          </dl>
        </header>

        <table className="ks-doc-lines">
          <caption className="ks-sr">{t({ en: "Line items", fr: "Lignes du devis", ar: "بنود عرض السعر", da: "السطور ديال الدوفي" })}</caption>
          <thead><tr><th scope="col" className="ks-mono">{t({ en: "No.", fr: "N°", ar: "رقم", da: "رقم" })}</th><th scope="col" className="ks-mono">{t({ en: "Item", fr: "Poste", ar: "البند", da: "البند" })} <span className="ks-ref" aria-hidden="true">1</span></th><th scope="col" className="ks-mono">{t({ en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" })}</th></tr></thead>
          <tbody>
            {q.lines.map((l, n) => (
              <tr key={l.item.en} data-allowance={l.allow || undefined}>
                <td className="ks-mono">{String(n + 1).padStart(2, "0")}</td>
                <th scope="row">{t(l.item)}{l.allow && <span className="ks-ref" aria-hidden="true">2</span>}{l.note && <small>{t(l.note)}</small>}</th>
                <td className="ks-mono">{usd(i, l.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td /><th scope="row">{t({ en: "Fixed price", fr: "Prix ferme", ar: "السعر الثابت", da: "الثمن الثابت" })}</th><td>{usd(i, q.total)}</td></tr></tfoot>
        </table>

        <div className="ks-doc-cols">
          <section>
            <h3 className="ks-mono">{t({ en: "Not included", fr: "Non compris", ar: "غير مشمول", da: "ما داخلش" })} <span className="ks-ref" aria-hidden="true">3</span></h3>
            <ul>{q.excluded.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          </section>
          <section className="ks-doc-rule">
            <h3 className="ks-mono">{t({ en: "The 5% rule", fr: "La règle des 5 %", ar: "قاعدة الـ5%", da: "القاعدة ديال 5%" })} <span className="ks-ref" aria-hidden="true">4</span></h3>
            <p>{t({
              en: <>This price does not move by more than <b>{usd(i, tol)}</b> either way unless you sign a change order before the work it covers.</>,
              fr: <>Ce prix ne bouge pas de plus de <b>{usd(i, tol)}</b> dans un sens ou dans l’autre, sauf avenant signé par vous avant les travaux concernés.</>,
              ar: <>لا يتغيّر هذا السعر بأكثر من <b>{usd(i, tol)}</b> صعودًا أو نزولًا ما لم توقّع أمر تغيير قبل العمل الذي يشمله.</>,
              da: <>هاد الثمن ما كيطلع ما كيهبط كثر من <b>{usd(i, tol)}</b> إلا إلا سينيتي ورقة تبديل قبل الخدمة اللي كتخصها.</>,
            })}</p>
            <p className="ks-mono" dir="ltr">{usd(i, q.total - tol)} <i aria-hidden="true" /> {usd(i, q.total + tol)}</p>
          </section>
        </div>

        <section className="ks-doc-pay">
          <h3 className="ks-mono">{t({ en: "Payment schedule", fr: "Échéancier des paiements", ar: "جدول الدفعات", da: "الجدول ديال الخلصات" })} <span className="ks-ref" aria-hidden="true">5</span></h3>
          <ol>
            {q.payments.map(([share, when], n) => (
              <li key={when.en} style={{ flex: `${share} 1 64px` }} data-held={n === q.payments.length - 1 || undefined}>
                <b dir="ltr">{share}%</b><span className="ks-mono">{usd(i, (q.total * share) / 100)}</span><span>{t(when)}</span>
              </li>
            ))}
          </ol>
        </section>

        <footer className="ks-doc-foot ks-mono">
          <p><span>{t({ en: "Accepted by", fr: "Accepté par", ar: "قَبِله", da: "قبلو" })}</span><i /></p>
          <p><span>{t({ en: "For Keystone", fr: "Pour Keystone", ar: "عن Keystone", da: "على Keystone" })}</span><i /></p>
          <p className="ks-doc-addr">{i.rtl ? ltr(`${ADDRESS} · ${PHONE}`) : `${ADDRESS} · ${PHONE}`}</p>
        </footer>
      </section>

      <ol className="ks-quote-notes">
        <li><span className="ks-ref" aria-hidden="true">1</span><h3>{t({ en: "Every line has a price", fr: "Chaque ligne a son prix", ar: "لكل بند سعره", da: "كل سطر عندو الثمن ديالو" })}</h3><p>{t({ en: "Thirteen lines on a kitchen this size. No line called miscellaneous, and no contingency padded in where you cannot see it.", fr: "Treize lignes pour une cuisine de cette taille. Aucune ligne « divers », et aucune marge de sécurité cachée là où vous ne la voyez pas.", ar: "ثلاثة عشر بندًا لمطبخ بهذا الحجم. لا بند اسمه «متفرقات»، ولا احتياطي مدسوس حيث لا تراه.", da: "تلطاش السطر لكوزينة قد هادي. حتى سطر سميتو «حوايج أخرى»، وحتى زيادة مخبية فين ما كتشوفهاش." })}</p></li>
        <li><span className="ks-ref" aria-hidden="true">2</span><h3>{t({ en: "Allowances are yours to spend", fr: "Les provisions sont à vous", ar: "المبالغ المخصّصة لك تنفقها كما تشاء", da: "الميزانيات المحددة ديالك تصرفهم كيف بغيتي" })}</h3><p>{t({ en: "Cabinets, counters and tile are priced as allowances until the showroom day. Choose under and the difference comes off. Choose over and you see the new figure before anything is ordered.", fr: "Meubles, plans et carrelage sont chiffrés en provisions jusqu’à la journée en showroom. Choisissez en dessous et la différence est déduite. Au-dessus, vous voyez le nouveau chiffre avant toute commande.", ar: "تُسعَّر الخزائن وأسطح العمل والبلاط كمبالغ مخصّصة حتى يوم صالة العرض. اختر أقل فيُخصم الفرق. واختر أكثر فترى الرقم الجديد قبل طلب أي شيء.", da: "النماليات، الكونطوار والزليج كيتحسبو كميزانية محددة حتى للنهار ديال الشوروم. إلا ختاريتي أقل، الفرق كيتنقص. إلا ختاريتي كثر، كتشوف الرقم الجديد قبل ما يتطلب والو." })}</p></li>
        <li><span className="ks-ref" aria-hidden="true">3</span><h3>{t({ en: "What is left out is written down", fr: "Ce qui est exclu est écrit", ar: "ما هو مستثنى مكتوب", da: "اللي ما داخلش مكتوب" })}</h3><p>{t({ en: "If we are not doing it, the quote says so. Anything found behind a wall is priced and signed before we touch it.", fr: "Si nous ne le faisons pas, le devis le dit. Tout ce qu’on découvre derrière un mur est chiffré et signé avant d’y toucher.", ar: "إن لم نكن سننفّذه، فعرض السعر يقول ذلك. وكل ما يُكتشف خلف جدار يُسعَّر ويُوقَّع قبل أن نلمسه.", da: "إلا ما غاديش نديروها، الدوفي كيقولها. وأي حاجة لقيناها مور شي حيط كتتحسب وتتسينا قبل ما نقيسوها." })}</p></li>
        <li><span className="ks-ref" aria-hidden="true">4</span><h3>{t({ en: "Five percent, either way", fr: "Cinq pour cent, dans un sens ou dans l’autre", ar: "خمسة بالمئة، صعودًا أو نزولًا", da: "خمسة ف المية، طلوع ولا هبوط" })}</h3><p>{t({ en: `On this job that is ${usd(i, tol)}. Past it, the price changes only on a change order with your signature and a date.`, fr: `Sur ce chantier, cela fait ${usd(i, tol)}. Au-delà, le prix ne change que par un avenant portant votre signature et une date.`, ar: `في هذا العمل يساوي ذلك ${usd(i, tol)}. وبعده لا يتغيّر السعر إلا بأمر تغيير يحمل توقيعك وتاريخًا.`, da: `ف هاد الخدمة هادشي هو ${usd(i, tol)}. من بعدو، الثمن ما كيتبدل غير بورقة تبديل فيها السينياتور ديالك والتاريخ.` })}</p></li>
        <li><span className="ks-ref" aria-hidden="true">5</span><h3>{t({ en: "Payments follow the work", fr: "Les paiements suivent le travail", ar: "الدفعات تتبع العمل", da: "الخلصات كيتبعو الخدمة" })}</h3><p>{t({ en: "Ten percent to book the start. Each stage is paid when it is finished and inspected. The last ten percent stays with you until the walkthrough is signed.", fr: "Dix pour cent pour réserver le démarrage. Chaque étape est payée une fois terminée et inspectée. Les derniers dix pour cent restent chez vous jusqu’à la signature de la réception.", ar: "عشرة بالمئة لحجز موعد البدء. تُدفع كل مرحلة حين تكتمل وتُفحص. وتبقى العشرة بالمئة الأخيرة معك حتى توقيع جولة الاستلام.", da: "عشرة ف المية باش تحجز البداية. كل مرحلة كتتخلص ملي كتسالا وتتراقب. وآخر عشرة ف المية كتبقى عندك حتى تسيني على التسليم." })}</p></li>
        <li className="ks-quote-go"><Link className="ks-btn ks-btn-ghost" href={`${BASE}/estimate`}>{t({ en: "Price your own room", fr: "Chiffrer votre propre pièce", ar: "قدّر سعر غرفتك", da: "حسب الثمن ديال البيت ديالك" })}</Link></li>
      </ol>
    </div>
  );
}
