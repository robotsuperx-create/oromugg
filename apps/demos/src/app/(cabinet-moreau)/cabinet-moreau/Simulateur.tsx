"use client";
import Link from "@/kit/i18n/client";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { uid } from "@/kit/useDemoStore";
import { BASE, DEFAULT_QUOTE, MICRO_LIMITS, OPTIONS, STATUTS, iso, offerById, offerFor, price, type Quote, type StatutId } from "./data";
import { useDevis, useFx } from "./ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Simulateur d'honoraires : un prix clair avant le premier rendez-vous, et un devis en un clic. */
export function Simulateur({ initial, head = true }: { initial?: Partial<Quote>; head?: boolean }) {
  const router = useRouter();
  const { l, t, eur, keur, href, arrow } = useFx();
  const [, setDevis] = useDevis();
  const [q, setQ] = useState<Quote>({ ...DEFAULT_QUOTE, ...initial });
  const [ask, setAsk] = useState(false);
  const [f, setF] = useState({ name: "", email: "", company: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const r = useMemo(() => price(q, l), [q, l]);
  const set = (p: Partial<Quote>) => setQ((x) => ({ ...x, ...p }));
  const offer = offerById(offerFor(q));
  const month = t({ fr: "mois", en: "month", ar: "شهر", da: "شهر" });

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er.name = t({ fr: "Indiquez votre nom.", en: "Please enter your name.", ar: "يُرجى إدخال اسمك.", da: "عافاك كتب السمية ديالك." });
    if (!EMAIL_RE.test(f.email.trim())) er.email = t({ fr: "Saisissez un e-mail valide, par exemple nom@exemple.fr.", en: "Enter a valid email, like name@example.com.", ar: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.", da: "دخّل إيميل صحيح، بحال name@example.com." });
    setErr(er);
    if (Object.keys(er).length) { document.getElementById(`cm-dv-${Object.keys(er)[0]}`)?.focus(); return; }
    setBusy(true);
    await new Promise((res) => setTimeout(res, 650));
    const today = iso(new Date());
    const ref = `DV-${today.slice(0, 7).replace("-", "")}-${uid().slice(0, 4).toUpperCase()}`;
    setDevis((list) => [{ ref, at: today, name: f.name.trim(), email: f.email.trim(), company: f.company.trim(), q, monthly: r.monthly }, ...list].slice(0, 20));
    router.push(href(`${BASE}/devis/${ref}`));
  }

  return (
    <section className="cm-sim" id="simulateur" aria-labelledby="cm-sim-h">
      {head ? (
        <header className="cm-sim-head">
          <p className="cm-eyebrow">{t({ fr: "Simulateur d’honoraires", en: "Fee calculator", ar: "محاكي الأتعاب", da: "حاسبة الأتعاب" })}</p>
          <h2 id="cm-sim-h">{t({ fr: <>Votre forfait, calculé <em>en trente secondes</em>.</>, en: <>Your package, worked out <em>in thirty seconds</em>.</>, ar: <>باقتك، محسوبة <em>في ثلاثين ثانية</em>.</>, da: <>الباقة ديالك، محسوبة <em>ف تلاتين ثانية</em>.</> })}</h2>
          <p>{t({ fr: "Trois réglages, pas de devis à rallonge : le prix dépend de votre statut, de votre volume et des options. Il est fixé pour l’exercice dans la lettre de mission.", en: "Three settings, no endless quote: the price depends on your legal form, your volume and your options. It is fixed for the year in the engagement letter.", ar: "ثلاثة اختيارات، دون عرض سعر طويل: يتوقف الثمن على شكلك القانوني وحجم نشاطك والخيارات. ويُحدَّد للسنة المالية في رسالة المهمة.", da: "تلاتة د الاختيارات، بلا دوفي طويل: الثمن كيتبدل على حساب الشكل القانوني ديالك، الحجم والخيارات. وكيتحدد للعام كامل فرسالة المهمة." })}</p>
        </header>
      ) : <h2 id="cm-sim-h" className="cm-sr">{t({ fr: "Simulateur d’honoraires", en: "Fee calculator", ar: "محاكي الأتعاب", da: "حاسبة الأتعاب" })}</h2>}
      <div className="cm-sim-grid" data-no-motion>
        <div className="cm-sim-form">
          <fieldset>
            <legend><span aria-hidden="true">1</span>{t({ fr: "Votre statut", en: "Your legal form", ar: "شكلك القانوني", da: "الشكل القانوني ديالك" })}</legend>
            <div className="cm-sim-statuts">
              {STATUTS.map((s) => <button type="button" key={s.id} aria-pressed={q.statut === s.id} onClick={() => set({ statut: s.id })}><b>{t(s.short)}</b><small>{t({ fr: "dès", en: "from", ar: "ابتداءً من", da: "من" })} {eur(s.base)}</small></button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend><span aria-hidden="true">2</span>{t({ fr: "Votre volume", en: "Your volume", ar: "حجم نشاطك", da: "الحجم ديالك" })}</legend>
            <Range label={t({ fr: "Chiffre d’affaires annuel", en: "Annual revenue", ar: "رقم المعاملات السنوي", da: "رقم المعاملات ديال العام" })} value={q.ca} min={20} max={1500} step={10} set={(ca) => set({ ca })} out={keur(q.ca)} scale={l === "fr" ? ["20 k€", "500", "1 000", "1 500 k€"] : ["€20k", "500", "1,000", "€1,500k"]} />
            <Range label={t({ fr: "Factures par mois, achats et ventes", en: "Invoices a month, purchases and sales", ar: "الفواتير شهريًا، شراءً وبيعًا", da: "الفاكتورات فالشهر، شرا وبيع" })} value={q.factures} min={5} max={300} step={5} set={(factures) => set({ factures })} out={String(q.factures)} scale={["5", "100", "200", "300"]} />
          </fieldset>
          <fieldset>
            <legend><span aria-hidden="true">3</span>{t({ fr: "Vos options", en: "Your options", ar: "خياراتك", da: "الخيارات ديالك" })}</legend>
            <div className="cm-sim-opts">
              {OPTIONS.map((o) => (
                <div key={o.id} className="cm-sim-optrow" data-on={q.opts.includes(o.id) || undefined}>
                  <label className="cm-sim-opt">
                    <input type="checkbox" checked={q.opts.includes(o.id)} onChange={() => set({ opts: q.opts.includes(o.id) ? q.opts.filter((y) => y !== o.id) : [...q.opts, o.id] })} />
                    <span>{t(o.label)}<small>{t(o.hint)}</small></span><em>{eur(o.per)}{o.unit ? ` ${t(o.unit)}` : ""} / {month}</em>
                  </label>
                  {o.id === "paie" && q.opts.includes("paie") && (
                    <div className="cm-sim-step" role="group" aria-label={t({ fr: "Nombre de salariés", en: "Number of employees", ar: "عدد الأجراء", da: "شحال من خدام" })}>
                      <span>{t({ fr: "Salariés", en: "Employees", ar: "الأجراء", da: "الخدامة" })}</span>
                      <button type="button" aria-label={t({ fr: "Un salarié de moins", en: "One employee fewer", ar: "أجير أقل", da: "نقّص خدام" })} disabled={q.salaries <= 1} onClick={() => set({ salaries: Math.max(1, q.salaries - 1) })}>−</button>
                      <output aria-live="polite">{q.salaries}</output>
                      <button type="button" aria-label={t({ fr: "Un salarié de plus", en: "One more employee", ar: "أجير إضافي", da: "زيد خدام" })} disabled={q.salaries >= 10} onClick={() => set({ salaries: Math.min(10, q.salaries + 1) })}>+</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="cm-dv" aria-label={t({ fr: "Votre devis estimatif", en: "Your estimate", ar: "عرض السعر التقديري", da: "الدوفي التقديري ديالك" })}>
          <header className="cm-dv-head">
            <p className="cm-dv-logo">Cabinet <em>Moreau</em></p>
            <p className="cm-dv-kind">{t({ fr: "Devis estimatif", en: "Estimate", ar: "عرض سعر تقديري", da: "دوفي تقديري" })}</p>
          </header>
          <p className="cm-dv-for">{t({ fr: "Offre", en: "Package", ar: "عرض", da: "العرض" })} <Link href={`${BASE}/offres/${offer.slug}`}>{t(offer.name)}</Link> · {t(r.s.label)}</p>
          <div aria-live="polite">
            <ul className="cm-dv-lines">
              {r.lines.map((x) => <li key={x.label}><span>{x.label}</span><i aria-hidden="true" /><b>{eur(x.amount)}</b></li>)}
            </ul>
            <p className="cm-dv-total"><span>{t({ fr: "Total hors taxes, par mois", en: "Total excluding VAT, per month", ar: "المجموع قبل الضريبة، شهريًا", da: "المجموع بلا ضريبة، فالشهر" })}</span><b>{eur(r.monthly)}</b></p>
            <ul className="cm-dv-sub">
              <li><span>{t({ fr: "TVA à 20 %", en: "VAT at 20%", ar: "الضريبة على القيمة المضافة 20%", da: "TVA ب 20%" })}</span><b>{eur(r.monthly * 0.2, 2)}</b></li>
              <li><span>{t({ fr: "Toutes taxes comprises, par mois", en: "Including VAT, per month", ar: "شاملة الضريبة، شهريًا", da: "بالضريبة، فالشهر" })}</span><b>{eur(r.ttc, 2)}</b></li>
              <li data-strong><span>{t({ fr: "Pour un exercice de douze mois, HT", en: "For a twelve-month year, excl. VAT", ar: "لسنة مالية من اثني عشر شهرًا، قبل الضريبة", da: "لعام ديال 12 شهر، بلا ضريبة" })}</span><b>{eur(r.yearly)}</b></li>
            </ul>
          </div>
          <p className="cm-dv-note">{t(r.s.note)}</p>
          {r.microOver && <p className="cm-dv-warn">{t({
            fr: `Au-delà de ${eur(MICRO_LIMITS.services)} de chiffre d’affaires en prestations de services (${eur(MICRO_LIMITS.vente)} en vente), le régime de la micro-entreprise ne s’applique plus. Regardez plutôt l’entreprise individuelle au réel ou une société.`,
            en: `Above ${eur(MICRO_LIMITS.services)} of revenue from services (${eur(MICRO_LIMITS.vente)} from sales), the micro-enterprise scheme no longer applies. Look at a sole trader on the actual-profit basis or a company instead.`,
            ar: `فوق ${eur(MICRO_LIMITS.services)} من رقم المعاملات في الخدمات (${eur(MICRO_LIMITS.vente)} في البيع)، لا يعود نظام المقاولة الذاتية مطبقًا. انظر بالأحرى إلى المقاولة الفردية بالنظام الحقيقي أو إلى شركة.`,
            da: `إلا فات رقم المعاملات ${eur(MICRO_LIMITS.services)} فالخدمات (${eur(MICRO_LIMITS.vente)} فالبيع)، نظام المقاول الذاتي ما بقاش كيتطبق. شوف الشركة الفردية فالنظام الحقيقي ولا شي شركة.`,
          })}</p>}
          <span className="cm-stamp cm-dv-stamp" aria-hidden="true"><span>{t({ fr: "Prix fixe pour l’exercice", en: "Fixed price for the year", ar: "ثمن ثابت للسنة المالية", da: "ثمن ثابت للعام" })}</span></span>
          {!ask ? (
            <div className="cm-dv-cta">
              <button type="button" className="cm-btn" onClick={() => setAsk(true)}>{t({ fr: "Recevoir ce devis", en: "Get this quote", ar: "استلم عرض السعر هذا", da: "خود هاد الدوفي" })}</button>
              <Link className="cm-link" href={`${BASE}/rendez-vous?type=decouverte`}>{t({ fr: "Ou en parler avec un expert", en: "Or talk it over with an accountant", ar: "أو ناقشه مع خبير", da: "ولا هضر عليه مع خبير" })} <span aria-hidden="true">{arrow}</span></Link>
            </div>
          ) : (
            <form className="cm-dv-ask" onSubmit={send} noValidate>
              <p>{t({ fr: "Votre devis détaillé et numéroté, à imprimer ou à accepter en ligne.", en: "Your detailed, numbered quote, to print or accept online.", ar: "عرض سعرك المفصل والمرقّم، للطباعة أو للقبول عبر الإنترنت.", da: "الدوفي ديالك مفصل وبالرقم، تطبعو ولا تقبلو أونلاين." })}</p>
              <label htmlFor="cm-dv-name">{t({ fr: "Nom et prénom", en: "Full name", ar: "الاسم الكامل", da: "السمية والكنية" })}</label>
              <input id="cm-dv-name" autoComplete="name" autoFocus value={f.name} onChange={(e) => { setF({ ...f, name: e.target.value }); setErr({ ...err, name: "" }); }} aria-invalid={err.name ? true : undefined} aria-describedby={err.name ? "cm-dv-name-e" : undefined} />
              {err.name && <p className="cm-err" id="cm-dv-name-e">{err.name}</p>}
              <label htmlFor="cm-dv-email">{t({ fr: "E-mail", en: "Email", ar: "البريد الإلكتروني", da: "الإيميل" })}</label>
              <input id="cm-dv-email" type="email" autoComplete="email" value={f.email} onChange={(e) => { setF({ ...f, email: e.target.value }); setErr({ ...err, email: "" }); }} aria-invalid={err.email ? true : undefined} aria-describedby={err.email ? "cm-dv-email-e" : undefined} />
              {err.email && <p className="cm-err" id="cm-dv-email-e">{err.email}</p>}
              <label htmlFor="cm-dv-company">{t({ fr: "Entreprise", en: "Company", ar: "المقاولة", da: "الشركة" })} <small>({t({ fr: "facultatif", en: "optional", ar: "اختياري", da: "ماشي ضروري" })})</small></label>
              <input id="cm-dv-company" autoComplete="organization" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
              <div className="cm-dv-ask-row">
                <button className="cm-btn" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ fr: "Préparation…", en: "Preparing…", ar: "جارٍ الإعداد…", da: "كنوجدوه…" }) : t({ fr: "Voir mon devis", en: "See my quote", ar: "اطّلع على عرض السعر", da: "شوف الدوفي ديالي" })}</button>
                <button type="button" className="cm-link" onClick={() => setAsk(false)}>{t({ fr: "Annuler", en: "Cancel", ar: "إلغاء", da: "إلغاء" })}</button>
              </div>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}

/** Version de la page Honoraires : reprend un devis existant (?devis=) ou un statut conseillé (?statut=). */
export function SimFromParams() {
  const sp = useSearchParams();
  const [list] = useDevis();
  const ref = sp.get("devis");
  const statut = sp.get("statut") as StatutId | null;
  const d = ref ? list.find((x) => x.ref === ref) : undefined;
  let initial: Partial<Quote> | undefined;
  if (d) initial = d.q;
  else if (statut === "micro") initial = { statut, ca: 50, factures: 15, salaries: 1, opts: [] };
  else if (statut === "ei") initial = { statut, ca: 90, factures: 20, salaries: 1, opts: [] };
  else if (statut === "eurl" || statut === "sas") initial = { statut, ca: 150, factures: 30, salaries: 1, opts: [] };
  return <Simulateur key={d?.ref ?? statut ?? "default"} initial={initial} head={false} />;
}

function Range({ label, value, min, max, step, set, out, scale }: { label: string; value: number; min: number; max: number; step: number; set: (n: number) => void; out: string; scale: string[] }) {
  return (
    <label className="cm-sim-range">
      <span>{label}<output>{out}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} style={{ ["--p" as string]: `${((value - min) / (max - min)) * 100}%` }} />
      <span className="cm-sim-scale" aria-hidden="true">{scale.map((x) => <i key={x}>{x}</i>)}</span>
    </label>
  );
}
