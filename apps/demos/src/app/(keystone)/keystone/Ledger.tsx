import { ltr } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { ADDRESS, KINDS, PHONE, QUOTE, W, finishById, jobLines, pct, signed, sqft, usd, weeks, type Project } from "./data";
import { I18N } from "./i18n";

/** A finished job's fixed quote, set as the signed document: every line, the signed change, the final invoice and how it was paid. */
export async function JobLedger({ p, n }: { p: Project; n: number }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const lines = jobLines(p);
  const k = KINDS[p.kind];
  const shares = QUOTE.payments.map(([s]) => s);
  const paid = shares.slice(0, -1).map((s) => Math.round((p.quote * s) / 100));
  paid.push(p.final - paid.reduce((a, b) => a + b, 0));
  const comma = i.rtl ? "، " : ", ";
  return (
    <section className="ks-doc ks-job-doc" aria-label={t({ en: `Fixed quote for ${t(p.title)}, line by line`, fr: `Devis ferme pour ${t(p.title)}, ligne par ligne`, ar: `عرض السعر الثابت لـ${t(p.title)}، بندًا بندًا`, da: `الدوفي الثابت ديال ${t(p.title)}، سطر بسطر` })}>
      <header className="ks-doc-head">
        <p className="ks-doc-brand" dir="ltr"><span className="ks-mark" aria-hidden="true" />KEYSTONE <span>RENOVATIONS</span></p>
        <p className="ks-doc-title">{t({ en: "Job", fr: "Chantier", ar: "العمل", da: "الخدمة" })} {String(n).padStart(2, "0")}</p>
        <dl className="ks-doc-meta ks-mono">
          <div><dt>{t(W.area)}</dt><dd>{t(p.area)}</dd></div>
          <div><dt>{t(W.room)}</dt><dd>{t(k.name)}{comma}{sqft(i, p.size)}</dd></div>
          <div><dt>{t(W.finish)}</dt><dd>{t(finishById(p.finish).name)}</dd></div>
          <div><dt>{t(W.onSite)}</dt><dd>{weeks(i, p.weeks)}</dd></div>
        </dl>
      </header>

      <table className="ks-doc-lines">
        <caption className="ks-sr">{t({ en: "Quote lines", fr: "Lignes du devis", ar: "بنود عرض السعر", da: "السطور ديال الدوفي" })}</caption>
        <thead><tr><th scope="col" className="ks-mono">{t({ en: "No.", fr: "N°", ar: "رقم", da: "رقم" })}</th><th scope="col" className="ks-mono">{t({ en: "Item", fr: "Poste", ar: "البند", da: "البند" })}</th><th scope="col" className="ks-mono">{t({ en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" })}</th></tr></thead>
        <tbody>
          {lines.map((l, n2) => (
            <tr key={l.label.en} data-allowance={l.allow || undefined} data-own={l.own || undefined}>
              <td className="ks-mono">{String(n2 + 1).padStart(2, "0")}</td>
              <th scope="row">{t(l.label)}{l.own && <span className="ks-own ks-mono">{t({ en: "This job", fr: "Ce chantier", ar: "هذا العمل", da: "هاد الخدمة" })}</span>}{l.note && <small>{t(l.note)}</small>}</th>
              <td className="ks-mono">{usd(i, l.amount)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot><tr><td /><th scope="row">{t(W.fixedQuote)}</th><td>{usd(i, p.quote)}</td></tr></tfoot>
      </table>

      <dl className="ks-doc-close">
        {p.change
          ? <div><dt className="ks-mono">{t(W.change01)}</dt><dd><span>{t(p.change[0])}</span><b>{signed(i, p.change[1], usd)}</b></dd></div>
          : <div><dt className="ks-mono">{t(W.changeOrders)}</dt><dd><span>{t({ en: "None signed", fr: "Aucun signé", ar: "لم يُوقَّع أي أمر", da: "حتى وحدة ما تسينات" })}</span><b>{usd(i, 0)}</b></dd></div>}
        <div data-final><dt className="ks-mono">{t(W.finalInvoice)}</dt><dd><span>{p.final === p.quote ? t({ en: "To the dollar", fr: "Au dollar près", ar: "بالدولار نفسه", da: "بالدولار" }) : t({ en: `${pct(i, p.final, p.quote)} on the quote`, fr: `${pct(i, p.final, p.quote)} sur le devis`, ar: `${pct(i, p.final, p.quote)} على عرض السعر`, da: `${pct(i, p.final, p.quote)} على الدوفي` })}</span><b>{usd(i, p.final)}</b></dd></div>
      </dl>

      <section className="ks-doc-pay">
        <h3 className="ks-mono">{t({ en: "Payments, as invoiced", fr: "Paiements, tels que facturés", ar: "الدفعات كما فُوترت", da: "الخلصات كيفما تفاكتراو" })}</h3>
        <ol>
          {QUOTE.payments.map(([share, when], n2) => {
            const last = n2 === shares.length - 1;
            return (
              <li key={when.en} style={{ flex: `${share} 1 64px` }} data-held={last || undefined}>
                <b dir="ltr">{share}%</b><span className="ks-mono">{usd(i, paid[n2])}</span><span>{t(when)}</span>
              </li>
            );
          })}
        </ol>
        {p.change && <p className="ks-doc-note">{t({ en: "The last payment carried the signed change order, so it is more than ten percent of the quote.", fr: "Le dernier paiement intégrait l’avenant signé : il dépasse donc dix pour cent du devis.", ar: "تضمّنت الدفعة الأخيرة أمر التغيير الموقَّع، لذا تزيد على عشرة بالمئة من عرض السعر.", da: "الخلصة الأخيرة فيها ورقة التبديل المسينية، داكشي علاش كتفوت عشرة ف المية من الدوفي." })}</p>}
      </section>

      <footer className="ks-doc-foot ks-mono">
        <p><span>{t({ en: "Walkthrough signed", fr: "Réception signée", ar: "توقيع جولة الاستلام", da: "التسليم مسيني" })}</span><i /></p>
        <p><span>{t({ en: "For Keystone", fr: "Pour Keystone", ar: "عن Keystone", da: "على Keystone" })}</span><i /></p>
        <p className="ks-doc-addr">{i.rtl ? ltr(`${ADDRESS} · ${PHONE}`) : `${ADDRESS} · ${PHONE}`}</p>
      </footer>
    </section>
  );
}
