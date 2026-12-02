import Link from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { BASE, KINDS, W, money, pct, plusPct, projectImage, range, sqft, usd, weeks, type Project } from "./data";
import { I18N } from "./i18n";

/** Section heading in the drawing-set manner: a detail bubble, a mono label, then the title. */
export function Head({ n, label, title, children, light, id }: { n: string; label: string; title: React.ReactNode; children?: React.ReactNode; light?: boolean; id?: string }) {
  return (
    <header className="ks-head" data-light={light || undefined}>
      <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">{n}</span>{label}</p>
      <h2 className="ks-h2" id={id}>{title}</h2>
      {children && <div className="ks-head-side">{children}</div>}
    </header>
  );
}

/** How a job's money ran: the online estimate as a band, the fixed quote with its 5% tolerance, and where the final landed. */
export async function CostBar({ p, legend }: { p: Project; legend?: boolean }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const lo = Math.min(p.budget[0], p.quote * 0.95), hi = Math.max(p.budget[1], p.quote * 1.05, p.final);
  const pad = (hi - lo) * 0.1, a = lo - pad, span = hi + pad - a;
  const x = (n: number) => `${(((n - a) / span) * 100).toFixed(2)}%`;
  const w = (m: number, n: number) => `${(((n - m) / span) * 100).toFixed(2)}%`;
  const over = p.final - p.quote;
  const est = range(i, money(i, p.budget[0]), money(i, p.budget[1]));
  return (
    <div className="ks-cost-wrap">
      <div className="ks-cost" role="img" aria-label={t({ en: `Online estimate ${est}. Fixed quote ${usd(i, p.quote)}. Final cost ${usd(i, p.final)}.`, fr: `Estimation en ligne de ${est}. Devis ferme ${usd(i, p.quote)}. Coût final ${usd(i, p.final)}.`, ar: `التقدير على الإنترنت ${est}. عرض السعر الثابت ${usd(i, p.quote)}. التكلفة النهائية ${usd(i, p.final)}.`, da: `التقدير ديال الأنترنيت ${est}. الدوفي الثابت ${usd(i, p.quote)}. الثمن الأخير ${usd(i, p.final)}.` })}>
        <span className="ks-cost-est" style={{ insetInlineStart: x(p.budget[0]), width: w(p.budget[0], p.budget[1]) }} />
        <span className="ks-cost-tol" style={{ insetInlineStart: x(p.quote * 0.95), width: w(p.quote * 0.95, p.quote * 1.05) }} />
        <span className="ks-cost-quote" style={{ insetInlineStart: x(p.quote) }} />
        <span className="ks-cost-final" style={{ insetInlineStart: x(p.final) }} />
      </div>
      {legend && (
        <ul className="ks-cost-legend ks-mono">
          <li><i className="ks-cost-est" />{t({ en: "Online estimate", fr: "Estimation en ligne", ar: "التقدير على الإنترنت", da: "التقدير ديال الأنترنيت" })} <b>{range(i, money(i, p.budget[0]), money(i, p.budget[1]))}</b></li>
          <li><i className="ks-cost-quote" />{t(W.fixedQuote)} <b>{usd(i, p.quote)}</b></li>
          <li><i className="ks-cost-tol" />{t({ en: "5% either side", fr: "5 % de part et d’autre", ar: "5% في كل اتجاه", da: "5% من كل جهة" })} <b>{range(i, usd(i, p.quote * 0.95), usd(i, p.quote * 1.05))}</b></li>
          <li><i className="ks-cost-final" />{t(W.final)} <b>{usd(i, p.final)}</b> {over ? `(${plusPct(i, p.final, p.quote)})` : t({ en: "(to the dollar)", fr: "(au dollar près)", ar: "(بالدولار نفسه)", da: "(بالدولار)" })}</li>
        </ul>
      )}
    </div>
  );
}

export const landed = (i: I18n, p: Project) => (p.final === p.quote
  ? i.t({ en: "Final matched the quote to the dollar", fr: "Facture finale identique au devis, au dollar près", ar: "طابقت الفاتورة النهائية عرض السعر بالدولار نفسه", da: "الفاتورة الأخيرة جات بحال الدوفي بالدولار" })
  : i.t({ en: `Final +${pct(i, p.final, p.quote)} on the quote, one signed change order`, fr: `Final : ${plusPct(i, p.final, p.quote)} sur le devis, un avenant signé`, ar: `النهائي ${plusPct(i, p.final, p.quote)} على عرض السعر، بأمر تغيير واحد موقَّع`, da: `الأخير ${plusPct(i, p.final, p.quote)} على الدوفي، ورقة تبديل وحدة مسينية` }));

/** One finished job as a ledger row: photo, what it was, and how the numbers ran. */
export async function CaseRow({ p, n }: { p: Project; n: number }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const k = KINDS[p.kind];
  const im = projectImage(p);
  return (
    <li className="ks-row">
      <Link className="ks-card-hit" href={`${BASE}/projects/${p.slug}`} aria-label={t({ en: `${t(p.title)}: the full job`, fr: `${t(p.title)} : le chantier complet`, ar: `${t(p.title)}: العمل كاملًا`, da: `${t(p.title)}: الخدمة كاملة` })} />
      <span className="ks-row-n ks-mono" aria-hidden="true">{String(n).padStart(2, "0")}</span>
      <div className="ks-row-img"><img src={im.src} alt={`${t(p.title)}, ${t(W.finished)}`} width={im.w} height={im.h} loading="lazy" decoding="async" style={{ objectPosition: im.crop, ...(im.zoom ? { transform: `scale(${im.zoom})`, transformOrigin: im.crop } : {}) }} /></div>
      <div className="ks-row-main">
        <p className="ks-mono ks-proj-meta">{t(k.name)} · {t(p.area)}</p>
        <h3>{t(p.title)}</h3>
        <p>{t(p.summary)}</p>
      </div>
      <dl className="ks-row-facts" data-no-motion>
        <div><dt className="ks-mono">{t(W.size)}</dt><dd>{sqft(i, p.size)}</dd></div>
        <div><dt className="ks-mono">{t(W.onSite)}</dt><dd>{weeks(i, p.weeks)}</dd></div>
        <div><dt className="ks-mono">{t(W.quoted)}</dt><dd>{usd(i, p.quote)}</dd></div>
        <div><dt className="ks-mono">{t(W.final)}</dt><dd>{usd(i, p.final)}</dd></div>
      </dl>
      <div className="ks-row-cost">
        <CostBar p={p} />
        <p className="ks-mono">{landed(i, p)}</p>
      </div>
      <span className="ks-row-go" aria-hidden="true">{i.rtl ? "←" : "→"}</span>
    </li>
  );
}
