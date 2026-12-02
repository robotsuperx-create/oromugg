"use client";
import { Button, csvName, downloadCsv, Empty, PageHead, Skeleton, txAll, useI18n, useLocalStore, type Tx } from "@orom/saas-kit";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { APP, daysBetween, db, useLedger, type Invoice, type Project, type TimeEntry } from "@/lib/data";
import { t, useFmt } from "@/lib/fmt";
import { IconDownload } from "@/lib/icons";
import { Money, PanelHead, Qty } from "@/lib/ui";
import { W } from "@/lib/words";

const RANGES: { key: "6m" | "12m" | "ytd"; label: Tx; months: number }[] = [
  { key: "6m", label: { en: "6 months", fr: "6 mois", ar: "6 أشهر", da: "6 شهور" }, months: 6 },
  { key: "12m", label: { en: "12 months", fr: "12 mois", ar: "12 شهرًا", da: "12 شهر" }, months: 12 },
  { key: "ytd", label: { en: "This year", fr: "Cette année", ar: "هذه السنة", da: "هاد العام" }, months: 0 },
];
type RangeKey = (typeof RANGES)[number]["key"];

const T = {
  sub: { en: "Billing, payments and time over {range}.", fr: "Facturation, paiements et temps sur {range}.", ar: "الفوترة والدفعات والوقت خلال {range}.", da: "الفوترة، الخلاص والوقت فـ {range}." },
  lastN: { en: "the last {n} months", fr: "les {n} derniers mois", ar: "آخر {n} شهرًا", da: "آخر {n} شهر" },
  last6ar: { en: "the last 6 months", fr: "les 6 derniers mois", ar: "آخر 6 أشهر", da: "آخر 6 شهور" },
  thisYear: { en: "this year", fr: "cette année", ar: "هذه السنة", da: "هاد العام" },
  period: { en: "Period", fr: "Période", ar: "الفترة", da: "المدة" },
  figures: { en: "Key figures", fr: "Chiffres clés", ar: "الأرقام الرئيسية", da: "الأرقام المهمّة" },
  billed: { en: "Billed", fr: "Facturé", ar: "المفوتر", da: "اللي تفاكتورا" },
  billedSub: { en: "Sent and paid invoices", fr: "Factures envoyées et payées", ar: "الفواتير المرسلة والمدفوعة", da: "الفاكتورات المصيفطة والمخلّصة" },
  collected: { en: "Collected", fr: "Encaissé", ar: "المحصَّل", da: "اللي دخل" },
  ofBilled: { en: "{pct} of what you billed", fr: "{pct} du montant facturé", ar: "{pct} مما فوترته", da: "{pct} من اللي فاكتوريتي" },
  nothingBilled: { en: "Nothing billed yet", fr: "Rien de facturé", ar: "لا فوترة بعد", da: "ما زال ما تفاكتورا والو" },
  avg: { en: "Average time to get paid", fr: "Délai moyen de paiement", ar: "متوسط مدة التحصيل", da: "شحال كيطوّلو باش يخلّصو" },
  avgSub: { en: "From invoice date to payment", fr: "De la date de facture au paiement", ar: "من تاريخ الفاتورة حتى الدفع", da: "من نهار الفاكتورة حتى للخلاص" },
  hours: { en: "Hours tracked", fr: "Heures saisies", ar: "الساعات المسجّلة", da: "السوايع المسجّلة" },
  billable: { en: "{pct} billable", fr: "{pct} facturables", ar: "{pct} قابلة للفوترة", da: "{pct} كتتخلّص" },
  noTime: { en: "No time tracked yet", fr: "Aucun temps saisi", ar: "لا وقت مسجّل بعد", da: "ما زال ما تسجّل حتى وقت" },
  revenue: { en: "Revenue by month", fr: "Chiffre d’affaires par mois", ar: "الإيرادات حسب الشهر", da: "المدخول كل شهر" },
  revenueSub: { en: "Billed against what was collected", fr: "Facturé face à l’encaissé", ar: "المفوتر مقابل المحصَّل", da: "اللي تفاكتورا مقابل اللي دخل" },
  chartAria: { en: "Billed and collected per month", fr: "Facturé et encaissé par mois", ar: "المفوتر والمحصَّل حسب الشهر", da: "اللي تفاكتورا واللي دخل كل شهر" },
  byClient: { en: "Hours by client", fr: "Heures par client", ar: "الساعات حسب العميل", da: "السوايع على حساب الكليان" },
  byClientSub: { en: "Where your time went, and what each client was billed and still owes", fr: "Où est passé votre temps, ce que chaque client a été facturé et doit encore", ar: "أين ذهب وقتك، وما فُوتر لكل عميل وما زال عليه", da: "فين مشا الوقت ديالك، شحال تفاكتورا لكل كليان وشحال باقي عليه" },
  noClientData: { en: "No time or invoices in this period", fr: "Ni temps ni factures sur cette période", ar: "لا وقت ولا فواتير في هذه الفترة", da: "لا وقت لا فاكتورات فهاد المدة" },
  outstanding: { en: "Outstanding", fr: "Reste dû", ar: "المستحق", da: "اللي باقي" },
  paysIn: { en: "Pays in", fr: "Paie en", ar: "يدفع خلال", da: "كيخلّص فـ" },
  dShort: { en: "{n} d", fr: "{n} j", ar: "{n} ي", da: "{n} ي" },
  byProject: { en: "Time by project", fr: "Temps par projet", ar: "الوقت حسب المشروع", da: "الوقت على حساب المشروع" },
  byProjectSub: { en: "Tracked hours, their billable value and how much of each budget is used", fr: "Heures saisies, leur valeur facturable et la part de budget consommée", ar: "الساعات المسجّلة وقيمتها القابلة للفوترة ونسبة الميزانية المستهلكة", da: "السوايع المسجّلة، القيمة ديالها، وشحال تكلا من كل ميزانية" },
  noProject: { en: "No time tracked in this period", fr: "Aucun temps saisi sur cette période", ar: "لم يُسجّل وقت في هذه الفترة", da: "ما تسجّل حتى وقت فهاد المدة" },
  tracked: { en: "Tracked", fr: "Saisi", ar: "المسجّل", da: "المسجّل" },
  value: { en: "Billable value", fr: "Valeur facturable", ar: "القيمة القابلة للفوترة", da: "القيمة اللي تتخلّص" },
  budget: { en: "Budget used", fr: "Budget consommé", ar: "الميزانية المستهلكة", da: "الميزانية اللي تكلات" },
  hoursCol: { en: "Hours", fr: "Heures", ar: "الساعات", da: "السوايع" },
  avgDaysCsv: { en: "Average days to pay", fr: "Délai moyen (jours)", ar: "متوسط أيام الدفع", da: "معدّل أيام الخلاص" },
  money: { en: "{what} ({cur})", fr: "{what} ({cur})", ar: "{what} ({cur})", da: "{what} ({cur})" },
  daysUnit: { en: "days", fr: "jours", ar: "يومًا", da: "يوم" },
};

export default function Reports() {
  const { ws, clients } = useLedger();
  const { tx, lang } = useI18n();
  const f = useFmt();
  const cur = ws?.currency ?? "USD";
  const [range, setRange] = useLocalStore<RangeKey>(`${APP}-report-range`, "6m");
  const [data, setData] = useState<{ invoices: Invoice[]; time: TimeEntry[]; projects: Project[] } | null>(null);

  useEffect(() => {
    if (!ws) return;
    Promise.all([
      db().from("lg_invoices").select("*").order("issued_at"),
      db().from("lg_time_entries").select("*"),
      db().from("lg_projects").select("*"),
    ]).then(([i, tm, p]) => setData({ invoices: (i.data as Invoice[]) ?? [], time: (tm.data as TimeEntry[]) ?? [], projects: (p.data as Project[]) ?? [] }));
  }, [ws]);

  const v = useMemo(() => {
    if (!data) return null;
    const now = new Date();
    const r = RANGES.find((x) => x.key === range) ?? RANGES[0];
    const n = r.months || now.getMonth() + 1;
    const months: { key: string; d: Date; paid: number; billed: number }[] = [];
    for (let k = n - 1; k >= 0; k--) {
      const m = new Date(now.getFullYear(), now.getMonth() - k, 1);
      months.push({ key: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`, d: m, paid: 0, billed: 0 });
    }
    const from = months[0].key;
    const real = data.invoices.filter((i) => i.status === "sent" || i.status === "paid");
    for (const i of real) {
      const b = months.find((m) => m.key === i.issued_at.slice(0, 7));
      if (b) b.billed += i.total_cents;
      if (i.status === "paid" && i.paid_at) { const p = months.find((m) => m.key === i.paid_at!.slice(0, 7)); if (p) p.paid += i.total_cents; }
    }
    const inRange = real.filter((i) => i.issued_at.slice(0, 7) >= from);
    const billed = months.reduce((s, m) => s + m.billed, 0);
    const paid = months.reduce((s, m) => s + m.paid, 0);
    const paidList = inRange.filter((i) => i.status === "paid" && i.paid_at);
    const avgDays = paidList.length ? paidList.reduce((s, i) => s + daysBetween(i.issued_at, i.paid_at!.slice(0, 10)), 0) / paidList.length : null;
    const fromDate = `${from}-01`;
    const tracked = data.time.filter((e) => e.started_at.slice(0, 10) >= fromDate);
    const minutes = tracked.reduce((s, e) => s + e.minutes, 0);
    const billableMin = tracked.filter((e) => e.billable).reduce((s, e) => s + e.minutes, 0);
    const projClient = new Map(data.projects.map((p) => [p.id, p.client_id]));

    const byClient = clients.map((c) => {
      const mine = inRange.filter((i) => i.client_id === c.id);
      const cp = mine.filter((i) => i.status === "paid" && i.paid_at);
      return {
        c, billed: mine.reduce((s, i) => s + i.total_cents, 0),
        min: tracked.filter((e) => projClient.get(e.project_id) === c.id).reduce((s, e) => s + e.minutes, 0),
        open: mine.filter((i) => i.status === "sent").reduce((s, i) => s + i.total_cents, 0),
        days: cp.length ? Math.round(cp.reduce((s, i) => s + daysBetween(i.issued_at, i.paid_at!.slice(0, 10)), 0) / cp.length) : null,
      };
    }).filter((x) => x.billed > 0 || x.min > 0).sort((a, b) => b.min - a.min || b.billed - a.billed);

    const byProject = data.projects.map((p) => {
      const ts = data.time.filter((e) => e.project_id === p.id && e.started_at.slice(0, 10) >= fromDate);
      const min = ts.reduce((s, e) => s + e.minutes, 0);
      const billable = ts.filter((e) => e.billable).reduce((s, e) => s + e.minutes, 0);
      const all = data.time.filter((e) => e.project_id === p.id).reduce((s, e) => s + e.minutes, 0);
      return { p, min, billable, value: Math.round((billable / 60) * p.hourly_rate_cents), budget: p.budget_hours ? all / 60 / p.budget_hours : null };
    }).filter((x) => x.min > 0).sort((a, b) => b.min - a.min);

    return { months, billed, paid, avgDays, minutes, billableMin, byClient, byProject, label: r.months === 6 ? T.last6ar : r.months ? txAll((l) => t(T.lastN, l, { n: r.months })) : T.thisYear };
  }, [data, range, clients]);

  if (!v) return (<><PageHead title={W.reports} /><div className="stack"><Skeleton h={120} /><Skeleton h={300} /></div></>);
  const top = Math.max(1, ...v.months.map((m) => Math.max(m.paid, m.billed)));
  // round the scale up to a readable number (1, 2, 2.5 or 5 times a power of ten) so the grid lines read cleanly
  const pow = 10 ** Math.floor(Math.log10(top));
  const max = ([1, 2, 2.5, 5, 10].find((k) => k * pow >= top) ?? 10) * pow;
  const maxMin = Math.max(1, ...v.byClient.map((x) => x.min));
  const maxProj = Math.max(1, ...v.byProject.map((x) => x.min));
  const ticks = [1, 0.75, 0.5, 0.25];

  return (
    <>
      <PageHead
        title={W.reports}
        sub={tx(T.sub, { range: tx(v.label) })}
        actions={<>
          <div className="seg-mini" role="radiogroup" aria-label={tx(T.period)}>
            {RANGES.map((r) => <button key={r.key} type="button" role="radio" aria-checked={range === r.key} onClick={() => setRange(r.key)}>{tx(r.label)}</button>)}
          </div>
          <Button onClick={() => downloadCsv(csvName(APP, `clients-report-${range}`), v.byClient, [
            { label: W.client, value: (x) => x.c.name },
            { label: T.hoursCol, value: (x) => (x.min / 60).toFixed(2) },
            { label: txAll((l) => t(T.money, l, { what: t(T.billed, l), cur })), value: (x) => (x.billed / 100).toFixed(2) },
            { label: txAll((l) => t(T.money, l, { what: t(T.outstanding, l), cur })), value: (x) => (x.open / 100).toFixed(2) },
            { label: T.avgDaysCsv, value: (x) => x.days },
          ], lang)}><IconDownload />{tx(W.export)}</Button>
        </>}
      />
      <section className="kpis" aria-label={tx(T.figures)}>
        <div className="kpi"><span className="kpi-label">{tx(T.billed)}</span><span className="kpi-num"><Money cents={v.billed} cur={cur} /></span><small>{tx(T.billedSub)}</small></div>
        <div className="kpi"><span className="kpi-label">{tx(T.collected)}</span><span className="kpi-num"><Money cents={v.paid} cur={cur} /></span><small>{v.billed ? tx(T.ofBilled, { pct: f.num(v.paid / v.billed, { style: "percent" }) }) : tx(T.nothingBilled)}</small></div>
        <div className="kpi"><span className="kpi-label">{tx(T.avg)}</span><span className="kpi-num">{v.avgDays == null ? "–" : <Qty value={f.num(Math.round(v.avgDays))} unit={tx(T.daysUnit)} />}</span><small>{tx(T.avgSub)}</small></div>
        <div className="kpi"><span className="kpi-label">{tx(T.hours)}</span><span className="kpi-num"><Qty value={f.hourValue(v.minutes, 0)} unit={f.hourUnit} label={f.hours(v.minutes, 0)} /></span><small>{v.minutes ? tx(T.billable, { pct: f.num(v.billableMin / v.minutes, { style: "percent" }) }) : tx(T.noTime)}</small></div>
      </section>

      <section className="panel" aria-labelledby="rev-h">
        <PanelHead id="rev-h" title={tx(T.revenue)} sub={tx(T.revenueSub)}>
          <ul className="legend"><li><i className="sw sw-billed" />{tx(T.billed)}</li><li><i className="sw sw-paid" />{tx(T.collected)}</li></ul>
        </PanelHead>
        <div className="chart-frame">
          <div className="chart-grid" aria-hidden>
            {ticks.map((k) => <span key={k} style={{ bottom: `${k * 100}%` }}><em>{f.money(max * k, cur, { compact: true })}</em></span>)}
          </div>
          <div className="bars bars-tall" role="img" aria-label={tx(T.chartAria)} style={{ ["--n" as string]: v.months.length }}>
            {v.months.map((m, i) => (
              <div key={m.key} className="bar-col" data-now={i === v.months.length - 1 || undefined}>
                <span className="bar-val">{m.paid ? f.money(m.paid, cur, { compact: true }) : "–"}</span>
                <div className="bar-pair">
                  <span className="bar bar-billed" style={{ height: `${(m.billed / max) * 100}%` }} title={`${tx(T.billed)} ${f.money(m.billed, cur)}`} />
                  <span className="bar bar-paid" style={{ height: `${(m.paid / max) * 100}%` }} title={`${tx(T.collected)} ${f.money(m.paid, cur)}`} />
                </div>
                <span className="bar-lbl">{f.month(m.d)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="rep-cols">
        <section className="panel" aria-labelledby="cl-h">
          <PanelHead id="cl-h" title={tx(T.byClient)} sub={tx(T.byClientSub)} />
          {v.byClient.length === 0 ? <Empty title={T.noClientData} /> : (
            <table className="hbar-table">
              <thead><tr><th>{tx(W.client)}</th><th className="num">{tx(T.hoursCol)}</th><th className="num">{tx(T.billed)}</th><th className="num">{tx(T.outstanding)}</th><th className="num">{tx(T.paysIn)}</th></tr></thead>
              <tbody>
                {v.byClient.map((x) => (
                  <tr key={x.c.id}>
                    <td>
                      <Link href={`/clients?c=${x.c.id}`}><bdi>{x.c.name}</bdi></Link>
                      <span className="hbar"><i style={{ width: `${(x.min / maxMin) * 100}%` }} /></span>
                    </td>
                    <td className="num">{f.hours(x.min, 0)}</td>
                    <td className="num">{f.money(x.billed, cur, { compact: true })}</td>
                    <td className="num" data-alert={x.open > 0 || undefined}>{x.open ? f.money(x.open, cur, { compact: true }) : "–"}</td>
                    <td className="num">{x.days == null ? "–" : tx(T.dShort, { n: x.days })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section className="panel" aria-labelledby="pr-h">
          <PanelHead id="pr-h" title={tx(T.byProject)} sub={tx(T.byProjectSub)} />
          {v.byProject.length === 0 ? <Empty title={T.noProject} /> : (
            <ul className="proj-bars">
              {v.byProject.map((x) => (
                <li key={x.p.id} data-warn={x.budget != null && x.budget > 0.85 || undefined} data-over={x.budget != null && x.budget > 1 || undefined}>
                  <div className="pb-top">
                    <span><Link href={`/projects?p=${x.p.id}`}>{x.p.name}</Link><small><bdi>{clients.find((c) => c.id === x.p.client_id)?.name}</bdi></small></span>
                    <b className="num">{f.hours(x.min, 0)}</b>
                  </div>
                  <span className="pb-track"><i style={{ width: `${(x.min / maxProj) * 100}%` }} /></span>
                  <div className="pb-meta">
                    <span>{tx(T.value)} <b className="num">{f.money(x.value, cur)}</b></span>
                    <span>{tx(T.budget)} <b className="num">{x.budget == null ? "–" : f.num(x.budget, { style: "percent" })}</b></span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
