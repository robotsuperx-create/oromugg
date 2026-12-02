"use client";
/** The product drawings on the landing page: the pipeline board, the week of time, a printed invoice, the reminder emails and the role matrix. */
import { useI18n, type Tx } from "@orom/saas-kit";
import type { ReactNode } from "react";
import { fmtMoney, useFmt } from "@/lib/fmt";
import { IconCheck } from "@/lib/icons";
import { mail, phrase, type Tone } from "@/lib/sample";
import { Money, Qty } from "@/lib/ui";
import { C } from "./copy";

/** A numbered section: number and name in the first columns, the headline, the paragraph, then the drawing. */
export function Section({ id, n, label, title, body, children, wide }: { id: string; n: number; label: Tx; title: Tx; body: ReactNode; children: ReactNode; wide?: boolean }) {
  const { tx } = useI18n();
  return (
    <section id={id} className="lg-sec" aria-labelledby={`${id}-h`} data-wide={wide || undefined}>
      <div className="lg-grid lg-sec-head">
        <p className="lg-sec-label"><span className="lg-sec-n">{n}</span>{tx(label)}</p>
        <h2 id={`${id}-h`}>{tx(title)}</h2>
        <div className="lg-sec-body">{body}</div>
      </div>
      <div className="lg-sec-visual">{children}</div>
    </section>
  );
}

/* ---------- 1. pipeline ---------- */
const DEALS: { stage: Tx; odds: number; cards: { title: Tx; client: string; value: number; close?: string; moving?: boolean }[] }[] = [
  { stage: { en: "Lead", fr: "Piste", ar: "فرصة", da: "فرصة" }, odds: 0.1, cards: [
    { title: { en: "Wholesale ordering portal", fr: "Portail de commande pro", ar: "بوابة طلبات الجملة", da: "بوابة ديال الكوموندات بالجملة" }, client: "Sundial Coffee Roasters", value: 1400000, close: "2027-01-04" },
    { title: { en: "Museum exhibition site", fr: "Site d’exposition pour un musée", ar: "موقع معرض لمتحف", da: "سيت ديال معرض لمتحف" }, client: "—", value: 1200000 },
    { title: { en: "Law firm intranet", fr: "Intranet de cabinet d’avocats", ar: "شبكة داخلية لمكتب محاماة", da: "إنترانت لمكتب ديال المحامين" }, client: "—", value: 900000 },
  ] },
  { stage: { en: "Qualified", fr: "Qualifié", ar: "مؤهَّلة", da: "جدّية" }, odds: 0.3, cards: [
    { title: { en: "Portfolio site and CMS", fr: "Site portfolio et CMS", ar: "موقع أعمال مع نظام إدارة محتوى", da: "سيت بورتفوليو مع CMS" }, client: "Quarry Lane Architects", value: 950000, close: "2026-12-15" },
    { title: { en: "Online booking widget", fr: "Module de réservation en ligne", ar: "أداة حجز إلكتروني", da: "أداة ديال الحجز أونلاين" }, client: "Tidewater Dental Group", value: 650000, close: "2026-12-08" },
  ] },
  { stage: { en: "Proposal sent", fr: "Devis envoyé", ar: "أُرسل العرض", da: "تصيفط الدوفي" }, odds: 0.6, cards: [
    { title: { en: "Dashboard phase 2", fr: "Tableau de bord, phase 2", ar: "لوحة المتابعة، المرحلة 2", da: "لوحة القيادة، المرحلة 2" }, client: "Kestrel Analytics", value: 2200000, close: "2026-11-29" },
    { title: { en: "Member app MVP", fr: "Appli membres, première version", ar: "تطبيق الأعضاء، النسخة الأولى", da: "تطبيق الأعضاء، النسخة الأولى" }, client: "Orbit Fitness", value: 1800000, close: "2026-12-02", moving: true },
  ] },
  { stage: { en: "Won", fr: "Gagné", ar: "رابحة", da: "ربحناها" }, odds: 1, cards: [
    { title: { en: "E-commerce launch", fr: "Lancement e-commerce", ar: "إطلاق متجر إلكتروني", da: "إطلاق الحانوت الإلكتروني" }, client: "Maison Corail", value: 1600000 },
    { title: { en: "Retainer: monthly updates", fr: "Forfait : mises à jour mensuelles", ar: "اشتراك: تحديثات شهرية", da: "اشتراك: تحديثات كل شهر" }, client: "Fernwood Outdoor Co.", value: 480000 },
  ] },
];

export function PipelineDrawing() {
  const { tx, num } = useI18n();
  const f = useFmt();
  const open = DEALS.slice(0, 3).reduce((s, c) => s + c.cards.reduce((x, d) => x + d.value, 0), 0);
  const weighted = DEALS.slice(0, 3).reduce((s, c) => s + c.cards.reduce((x, d) => x + d.value, 0) * c.odds, 0);
  return (
    <div className="ui ui-board" aria-hidden>
      <div className="ui-board-sum">
        <div><span>{tx(C.s1.open)}</span><Money cents={open} /></div>
        <div><span>{tx(C.s1.weighted)}</span><Money cents={weighted} /></div>
      </div>
      <div className="ui-cols">
        {DEALS.map((c, i) => {
          const sum = c.cards.reduce((x, d) => x + d.value, 0);
          return (
            <div key={i} className="ui-col" data-won={c.odds === 1 || undefined}>
              <div className="ui-col-head">
                <p><b>{tx(c.stage)}</b><span>{num(c.cards.length)}</span></p>
                <Money cents={sum} compact />
                {c.odds < 1 && <small>{tx(C.s1.likely, { pct: f.num(c.odds, { style: "percent" }) })}</small>}
              </div>
              {c.cards.map((d, k) => (
                <div key={k} className="ui-card" data-moving={d.moving || undefined}>
                  <strong>{tx(d.title)}</strong>
                  <span><bdi>{d.client}</bdi></span>
                  <p><b className="num">{f.money(d.value)}</b>{d.close && <em>{f.day(d.close)}</em>}</p>
                  {d.moving && <i className="ui-card-flag">{tx(C.s1.moving)}</i>}
                </div>
              ))}
              {c.odds === 1 && <div className="ui-drop" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 2. time ---------- */
const WEEK = [[390, 45], [420, 15], [300, 0], [450, 30], [255, 30]]; // billable, not billable minutes
const BUDGETS = [
  { name: "Fernwood website refresh", used: 92, budget: 120 },
  { name: "Online ordering", used: 71, budget: 80 },
  { name: "Client dashboard", used: 48, budget: 160 },
];

export function TimeDrawing() {
  const { tx, lang } = useI18n();
  const f = useFmt();
  const max = Math.max(...WEEK.map(([a, b]) => a + b));
  const total = WEEK.reduce((s, [a, b]) => s + a + b, 0);
  const billable = WEEK.reduce((s, [a]) => s + a, 0);
  return (
    <div className="ui ui-time" aria-hidden>
      <div className="ui-timer">
        <p className="ui-timer-top"><i />{tx(C.flow.recording)}</p>
        <p className="ui-timer-clock" dir="ltr">0:42:18</p>
        <p className="ui-timer-task"><strong>{phrase("Component library", lang)}</strong><span>Fernwood website refresh</span></p>
        <p className="ui-timer-worth">{tx(C.s2.worth, { amount: fmtMoney(Math.round((42.3 / 60) * 9500), "USD", lang, { cents: true }) })}</p>
      </div>
      <div className="ui-week">
        <p className="ui-h"><b>{tx(C.s2.week)}</b><Qty value={f.hourValue(total)} unit={f.hourUnit} /></p>
        <div className="ui-week-bars">
          {WEEK.map(([a, b], i) => (
            <div key={i} className="ui-wk">
              <span className="ui-wk-v num">{f.hourValue(a + b)}</span>
              <span className="ui-wk-bar" style={{ height: `${((a + b) / max) * 100}%` }}><i style={{ height: `${(b / (a + b)) * 100}%` }} /></span>
              <span className="ui-wk-d">{tx(C.s2.days[i])}</span>
            </div>
          ))}
        </div>
        <p className="ui-foot">{tx(C.s2.billable, { h: f.hours(billable) })}</p>
      </div>
      <div className="ui-budgets">
        <p className="ui-h"><b>{tx(C.s2.budgets)}</b></p>
        {BUDGETS.map((b) => {
          const pct = b.used / b.budget;
          return (
            <div key={b.name} className="ui-bud" data-warn={pct > 0.85 || undefined}>
              <p><strong>{b.name}</strong><span className="num">{f.num(pct, { style: "percent" })}</span></p>
              <span className="ui-bud-track"><i style={{ width: `${pct * 100}%` }} /></span>
              <small>{tx(C.s2.of, { used: f.hours(b.used * 60), budget: f.hours(b.budget * 60) })}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 3. invoice ---------- */
const LINES: { desc: string | Tx; qty: number; rate: number; time?: boolean }[] = [
  { desc: "Client dashboard: October work", qty: 18.5, rate: 11000, time: true },
  { desc: "API endpoints", qty: 6, rate: 11000, time: true },
  { desc: "Dashboard charts", qty: 9.25, rate: 11000, time: true },
  { desc: { en: "Hosting setup, fixed fee", fr: "Mise en place de l’hébergement, forfait", ar: "إعداد الاستضافة، مبلغ ثابت", da: "تركيب الهيبرجمون، مبلغ ثابت" }, qty: 1, rate: 45000 },
];

export function InvoiceDrawing() {
  const { tx, lang } = useI18n();
  const f = useFmt();
  const total = LINES.reduce((s, l) => s + Math.round(l.qty * l.rate), 0);
  return (
    <div className="ui ui-paper" aria-hidden>
      <div className="ui-paper-top">
        <div>
          <p className="ui-biz">{C.s3.from}</p>
          <p className="ui-biz-d" dir="ltr">{C.s3.details}</p>
        </div>
        <div className="ui-paper-id">
          <span>{tx(C.s3.invoice)}</span>
          <b className="mono" dir="ltr">NL-0141</b>
          <span className="tag tag-sent">{tx({ en: "Awaiting payment", fr: "En attente de paiement", ar: "بانتظار الدفع", da: "كتسنى الخلاص" })}</span>
        </div>
      </div>
      <dl className="ui-paper-facts">
        <div><dt>{tx(C.s3.billedTo)}</dt><dd><strong>Kestrel Analytics</strong><span>Priya Raman</span></dd></div>
        <div><dt>{tx(C.s3.issued)}</dt><dd>{f.date("2026-11-03", { dateStyle: "long" })}</dd></div>
        <div><dt>{tx(C.s3.due)}</dt><dd>{f.date("2026-11-17", { dateStyle: "long" })}</dd></div>
      </dl>
      <table className="ui-paper-lines">
        <thead><tr><th>{tx(C.s3.desc)}</th><th className="num">{tx(C.s3.qty)}</th><th className="num">{tx(C.s3.rate)}</th><th className="num">{tx(C.s3.amount)}</th></tr></thead>
        <tbody>
          {LINES.map((l, i) => (
            <tr key={i}>
              <td>{typeof l.desc === "string" ? phrase(l.desc, lang) : tx(l.desc)}{l.time && <small className="ui-from">{tx(C.s3.fromTime)}</small>}</td>
              <td className="num">{f.num(l.qty, { maximumFractionDigits: 2 })}</td>
              <td className="num">{f.money(l.rate)}</td>
              <td className="num">{f.money(Math.round(l.qty * l.rate), "USD", { cents: true })}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ui-paper-total"><span>{tx(C.s3.total)}</span><Money cents={total} /></div>
      <p className="ui-paper-foot">{tx(C.s3.foot)}</p>
    </div>
  );
}

/* ---------- 4. reminder emails ---------- */
const SEQ: { tone: Tone; after: number; sent: boolean }[] = [
  { tone: "gentle", after: 3, sent: true },
  { tone: "firm", after: 10, sent: true },
  { tone: "final", after: 21, sent: false },
];

export function RemindersDrawing() {
  const { tx, lang } = useI18n();
  const f = useFmt();
  return (
    <ol className="ui-mails">
      {SEQ.map((s, i) => {
        const m = mail(s.tone, { name: "Ben", number: "NL-0138", amount: fmtMoney(328000, "USD", lang), due: f.date("2026-10-20", { month: "long", day: "numeric" }), days: s.after, business: "Northlight Studio" }, lang);
        return (
          <li key={s.tone} className="ui-mail" data-sent={s.sent || undefined}>
            <p className="ui-mail-top">
              <span className={`tone tone-${s.tone}`}>{tx(C.s4.tones[i])}</span>
              <span className="ui-mail-when">{tx(s.after < 11 && (lang === "ar" || lang === "da") ? C.s4.afterFew : C.s4.after, { n: s.after })}</span>
            </p>
            <p className="ui-mail-subject">{m.subject}</p>
            <p className="ui-mail-body">{m.body}</p>
            <p className="ui-mail-state">{s.sent ? <><IconCheck />{tx(C.s4.sentOn)}</> : tx(C.s4.cancelled)}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- 5. roles ---------- */
export function RolesMatrix() {
  const { tx } = useI18n();
  return (
    <table className="ui-roles">
      <thead>
        <tr><th scope="col"><span className="sr-only">{tx(C.s5.can)}</span></th>{C.s5.roles.map((r, i) => <th key={i} scope="col">{tx(r)}</th>)}</tr>
      </thead>
      <tbody>
        {C.s5.rows.map((r, i) => (
          <tr key={i}>
            <th scope="row">{tx(r)}</th>
            {C.s5.grid[i].map((ok, k) => (
              <td key={k} data-ok={ok || undefined}>
                {ok ? <span className="ui-yes"><IconCheck /><span className="sr-only">{tx(C.s5.yes)}</span></span> : <span className="ui-no"><span className="sr-only">{tx(C.s5.no)}</span></span>}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
