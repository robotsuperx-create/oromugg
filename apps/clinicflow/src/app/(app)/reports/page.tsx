"use client";
import { Button, csvName, downloadCsv, Empty, PageHead, Skeleton, useLocalStore, type PluralTx, type TxObj } from "@orom/saas-kit";
import { useEffect, useMemo, useState } from "react";
import { APP, db, laneColor, LANES, useClinic, useClinicFormat } from "@/lib/data";
import { IconDownload, IconLock } from "@/lib/icons";
import { addDays, dayKey, fmtDay, fromKey, weekdayOf } from "@/lib/time";

type RevRow = { day: string; practitioner_id: string | null; service_id: string | null; paid_cents: number; invoices: number };
type ApptRow = { status: string; starts_at: string; ends_at: string; practitioner_id: string };
const RANGES = [4, 8, 12] as const;

const W = {
  title: { en: "Reports", fr: "Rapports", ar: "التقارير", da: "التقارير" },
  ownersOnly: { en: "Reports are for clinic owners", fr: "Les rapports sont réservés au titulaire", ar: "التقارير خاصة بمالك العيادة", da: "التقارير غير لمول العيادة" },
  switchOwner: { en: "Switch the preview role to Owner to see revenue.", fr: "Passez le rôle d’aperçu sur Titulaire pour voir les recettes.", ar: "بدّل دور المعاينة إلى المالك لرؤية الإيرادات.", da: "بدّل الدور ل «مول العيادة» باش تشوف المدخول." },
  refused: { en: "The revenue query is refused by the database for this role.", fr: "La base de données refuse la requête de recettes pour ce rôle.", ar: "ترفض قاعدة البيانات استعلام الإيرادات لهذا الدور.", da: "قاعدة البيانات كترفض تعطي المدخول لهاد الدور." },
  sub: { en: "Paid invoices over the last {n} weeks.", fr: "Factures payées sur les {n} dernières semaines.", ar: "الفواتير المدفوعة خلال آخر {n} أسابيع.", da: "الفاكتورات اللي تخلّصو ف {n} ديال السيمانات اللخرين." },
  period: { en: "Period", fr: "Période", ar: "الفترة", da: "المدة" },
  weeks: { en: "{n} weeks", fr: "{n} semaines", ar: "{n} أسابيع", da: "{n} سيمانات" },
  export: { en: "Export", fr: "Exporter", ar: "تصدير", da: "صدّر" },
  key: { en: "Key figures", fr: "Chiffres clés", ar: "أرقام رئيسية", da: "الأرقام المهمة" },
  collected: { en: "Collected", fr: "Encaissé", ar: "المحصَّل", da: "اللي دخل" },
  avg: { en: "Average per visit", fr: "Moyenne par visite", ar: "المتوسط لكل زيارة", da: "المعدل ف كل زيارة" },
  chair: { en: "Chair time used", fr: "Temps de soin occupé", ar: "وقت العلاج المستغل", da: "الوقت اللي تخدم" },
  chairSub: { en: "Of open hours, all practitioners", fr: "Des heures d’ouverture, tous praticiens", ar: "من ساعات العمل، لكل المعالجين", da: "من الساعات ديال الخدمة، كاع المعالجين" },
  noShow: { en: "No-show rate", fr: "Taux d’absence", ar: "نسبة الغياب", da: "نسبة اللي ما جاوش" },
  noShowSub: { en: "Of finished and missed sessions", fr: "Des séances faites ou manquées", ar: "من الجلسات المنجزة والفائتة", da: "من الحصص اللي سالاو واللي ما جاوش ليهم" },
  perWeek: { en: "Collected per week", fr: "Encaissé par semaine", ar: "المحصَّل أسبوعيًا", da: "اللي دخل كل سيمانة" },
  avgLine: { en: "Average {sum}", fr: "Moyenne {sum}", ar: "المتوسط {sum}", da: "المعدل {sum}" },
  weekOf: { en: "Week of {day}: {sum}", fr: "Semaine du {day} : {sum}", ar: "أسبوع {day}: {sum}", da: "سيمانة {day}: {sum}" },
  chartLabel: { en: "Weekly collected revenue, from {from} to {to}. Highest week {max}.", fr: "Recettes encaissées par semaine, du {from} au {to}. Meilleure semaine {max}.", ar: "الإيرادات المحصلة أسبوعيًا من {from} إلى {to}. أعلى أسبوع {max}.", da: "المدخول ديال كل سيمانة من {from} حتى ل {to}. أحسن سيمانة {max}." },
  thisWeek: { en: "this week", fr: "cette semaine", ar: "هذا الأسبوع", da: "هاد السيمانة" },
  byPrac: { en: "By practitioner", fr: "Par praticien", ar: "حسب المعالج", da: "على حساب المعالج" },
  bySvc: { en: "By service", fr: "Par prestation", ar: "حسب الخدمة", da: "على حساب الخدمة" },
  share: { en: "{p} of the total", fr: "{p} du total", ar: "{p} من المجموع", da: "{p} من المجموع" },
  unknown: { en: "Unknown", fr: "Inconnu", ar: "غير معروف", da: "ما معروفش" },
  nothing: { en: "Nothing collected in this period yet.", fr: "Rien d’encaissé sur cette période pour l’instant.", ar: "لم يُحصَّل شيء في هذه الفترة بعد.", da: "مازال ما دخل والو ف هاد المدة." },
  total: { en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" },
  csvPaid: { en: "Paid on", fr: "Payé le", ar: "تاريخ الدفع", da: "تخلّص نهار" },
  csvPrac: { en: "Practitioner", fr: "Praticien", ar: "المعالج", da: "المعالج" },
  csvSvc: { en: "Service", fr: "Prestation", ar: "الخدمة", da: "الخدمة" },
  csvInv: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" },
  csvSum: { en: "Collected ({cur})", fr: "Encaissé ({cur})", ar: "المحصَّل ({cur})", da: "اللي دخل ({cur})" },
} satisfies Record<string, TxObj>;

const PAID_INVOICES: PluralTx = {
  en: { one: "{n} paid invoice", other: "{n} paid invoices" }, fr: { one: "{n} facture payée", other: "{n} factures payées" },
  ar: { zero: "لا فواتير مدفوعة", one: "فاتورة مدفوعة واحدة", two: "فاتورتان مدفوعتان", few: "{n} فواتير مدفوعة", other: "{n} فاتورة مدفوعة" },
  da: { zero: "حتى فاكتورة ما تخلّصات", one: "فاكتورة وحدة تخلّصات", two: "جوج فاكتورات تخلّصو", few: "{n} فاكتورات تخلّصو", other: "{n} فاكتورة تخلّصو" },
};

export default function Reports() {
  const { clinic, members, services, role } = useClinic();
  const f = useClinicFormat();
  const { tx, plural, cur, firstDay, locale, lang } = f;
  const [rev, setRev] = useState<RevRow[] | null>(null);
  const [appts, setAppts] = useState<ApptRow[] | null>(null);
  const [denied, setDenied] = useState<string | null>(null);
  const [WEEKS, setWeeks] = useLocalStore<(typeof RANGES)[number]>(`${APP}-report-weeks`, 8);

  useEffect(() => {
    if (!clinic) return;
    const to = new Date(), from = new Date(Date.now() - WEEKS * 7 * 86_400_000);
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    setDenied(null);
    db().rpc("cf_revenue", { c: clinic.id, from_date: iso(from), to_date: iso(to) }).then(({ data, error }) => {
      if (error) { setDenied(error.message); setRev([]); } else setRev((data as RevRow[]) ?? []);
    });
    db().from("cf_appointments").select("status, starts_at, ends_at, practitioner_id").gte("starts_at", from.toISOString()).lt("starts_at", to.toISOString())
      .then(({ data }) => setAppts((data as ApptRow[]) ?? []));
  }, [clinic, role, WEEKS]);

  const view = useMemo(() => {
    if (!rev || !appts) return null;
    // weeks start on the viewer's first day of the week (Sunday in the US, Monday in France…)
    const weekOf = (d: string) => { const x = fromKey(d.slice(0, 10)); return dayKey(addDays(x.y, x.m, x.d, -((weekdayOf(x) - firstDay + 7) % 7))); };
    const weeks = new Map<string, number>();
    for (let i = WEEKS - 1; i >= 0; i--) weeks.set(weekOf(new Date(Date.now() - i * 7 * 86_400_000).toISOString()), 0);
    const byPrac = new Map<string, number>(), bySvc = new Map<string, number>();
    let total = 0, count = 0;
    for (const r of rev) {
      const w = weekOf(r.day);
      if (weeks.has(w)) weeks.set(w, (weeks.get(w) ?? 0) + Number(r.paid_cents));
      if (r.practitioner_id) byPrac.set(r.practitioner_id, (byPrac.get(r.practitioner_id) ?? 0) + Number(r.paid_cents));
      if (r.service_id) bySvc.set(r.service_id, (bySvc.get(r.service_id) ?? 0) + Number(r.paid_cents));
      total += Number(r.paid_cents); count += Number(r.invoices);
    }
    const done = appts.filter((a) => a.status === "completed").length;
    const noShow = appts.filter((a) => a.status === "no_show").length;
    const bookedMin = appts.filter((a) => a.status === "completed").reduce((s, a) => s + (new Date(a.ends_at).getTime() - new Date(a.starts_at).getTime()) / 60000, 0);
    const bookable = members.filter((m) => m.is_bookable).length || 1;
    const capacityMin = bookable * WEEKS * 5 * ((clinic?.closes_at ?? 18) - (clinic?.opens_at ?? 8)) * 60;
    const w = [...weeks.entries()];
    return {
      weeks: w, total, count, avg: count ? total / count : 0,
      weekAvg: w.length ? w.reduce((s, x) => s + x[1], 0) / w.length : 0,
      noShowRate: done + noShow ? noShow / (done + noShow) : 0,
      utilization: Math.min(1, bookedMin / capacityMin),
      byPrac: [...byPrac.entries()].sort((a, b) => b[1] - a[1]),
      bySvc: [...bySvc.entries()].sort((a, b) => b[1] - a[1]),
    };
  }, [rev, appts, members, clinic, WEEKS, firstDay]);

  if (denied || role === "front_desk" || role === "practitioner") {
    return (
      <>
        <PageHead title={W.title} />
        <div className="k-panel rep-locked"><span className="locked-icon" aria-hidden><IconLock /></span><Empty title={W.ownersOnly} body={denied ?? tx(W.switchOwner)} action={<p className="locked"><IconLock /> {tx(W.refused)}</p>} /></div>
      </>
    );
  }
  if (!view) return (<><PageHead title={W.title} /><div className="rep-skel"><Skeleton h={96} /><Skeleton h={320} /></div></>);

  const maxW = Math.max(1, ...view.weeks.map((w) => w[1]));
  const name = (id: string) => members.find((m) => m.id === id)?.name ?? tx(W.unknown);
  const svc = (id: string) => services.find((s) => s.id === id);
  const pct = (x: number) => f.num(x, { style: "percent", maximumFractionDigits: 0 });
  const thisWeek = view.weeks[view.weeks.length - 1]?.[0];
  const weekLabel = (w: string) => fmtDay(w, locale, { month: "short", day: "numeric" });

  return (
    <>
      <PageHead
        title={W.title}
        sub={tx(W.sub, { n: WEEKS })}
        actions={<>
          <div className="seg-mini" role="radiogroup" aria-label={tx(W.period)}>
            {RANGES.map((r) => <button key={r} type="button" role="radio" aria-checked={WEEKS === r} onClick={() => setWeeks(r)}>{tx(W.weeks, { n: r })}</button>)}
          </div>
          <Button onClick={() => downloadCsv(csvName(APP, `revenue-${WEEKS}-weeks`), rev ?? [], [
            { label: W.csvPaid, value: (r) => r.day },
            { label: W.csvPrac, value: (r) => (r.practitioner_id ? name(r.practitioner_id) : "") },
            { label: W.csvSvc, value: (r) => (r.service_id ? f.svc(svc(r.service_id)?.name) : "") },
            { label: W.csvInv, value: (r) => Number(r.invoices) },
            { label: { en: W.csvSum.en.replace("{cur}", cur), fr: W.csvSum.fr.replace("{cur}", cur), ar: W.csvSum.ar.replace("{cur}", cur), da: W.csvSum.da.replace("{cur}", cur) }, value: (r) => (Number(r.paid_cents) / 100).toFixed(2) },
          ], lang)}><IconDownload />{tx(W.export)}</Button>
        </>}
      />
      <section className="sum-row" aria-label={tx(W.key)}>
        <div className="sum-tile"><span>{tx(W.collected)}</span><b>{f.cents(view.total)}</b><small>{plural(view.count, PAID_INVOICES)}</small></div>
        <div className="sum-tile"><span>{tx(W.avg)}</span><b>{f.cents(Math.round(view.avg))}</b></div>
        <div className="sum-tile sum-ring-tile">
          <span>{tx(W.chair)}</span><b>{pct(view.utilization)}</b><small>{tx(W.chairSub)}</small>
          <span className="sum-ring" style={{ ["--p" as string]: view.utilization }} aria-hidden />
        </div>
        <div className="sum-tile" data-alert={view.noShowRate > 0.08 || undefined}><span>{tx(W.noShow)}</span><b>{f.num(view.noShowRate, { style: "percent", maximumFractionDigits: 1 })}</b><small>{tx(W.noShowSub)}</small></div>
      </section>
      <div className="rep-grid">
        <section className="k-panel rep-card rep-wide" aria-labelledby="rep-week">
          <header className="rep-head">
            <h2 id="rep-week">{tx(W.perWeek)}</h2>
            <span className="rep-legend"><i className="rep-avg-key" aria-hidden />{tx(W.avgLine, { sum: f.cents(Math.round(view.weekAvg / 100) * 100) })}</span>
          </header>
          <div
            className="wk-chart" role="img" dir="ltr"
            aria-label={tx(W.chartLabel, { from: weekLabel(view.weeks[0][0]), to: weekLabel(view.weeks[view.weeks.length - 1][0]), max: f.cents(maxW) })}
            style={{ ["--n" as string]: view.weeks.length, ["--avg" as string]: view.weekAvg / maxW }} data-dense={view.weeks.length > 8 || undefined}
          >
            <div className="wk-avg" aria-hidden />
            {view.weeks.map(([w, v]) => (
              <div key={w} className="wk" data-now={w === thisWeek || undefined} title={tx(W.weekOf, { day: weekLabel(w), sum: f.cents(v) })}>
                <span className="wk-bar" style={{ height: `${(v / maxW) * 100}%` }}><span className="wk-val">{v ? f.cents(v) : ""}</span></span>
                <span className="wk-lbl">{w === thisWeek ? tx(W.thisWeek) : weekLabel(w)}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="k-panel rep-card" aria-labelledby="rep-prac">
          <h2 id="rep-prac">{tx(W.byPrac)}</h2>
          {view.byPrac.length === 0 ? <p className="muted">{tx(W.nothing)}</p> : (
            <ul className="hbars">
              {view.byPrac.map(([id, v]) => {
                const m = members.find((x) => x.id === id);
                return (
                  <li key={id} style={{ ["--c" as string]: laneColor(m, members) }}>
                    <span className="hbar-who"><i className="lane-dot" aria-hidden />{name(id)}</span>
                    <b>{f.cents(v)}</b>
                    <span className="hbar"><i style={{ width: `${(v / view.byPrac[0][1]) * 100}%` }} /></span>
                    <small>{tx(W.share, { p: pct(v / (view.total || 1)) })}</small>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <section className="k-panel rep-card" aria-labelledby="rep-svc">
          <h2 id="rep-svc">{tx(W.bySvc)}</h2>
          {view.bySvc.length === 0 ? <p className="muted">{tx(W.nothing)}</p> : <Donut items={view.bySvc.map(([id, v], i) => ({ id, label: f.svc(svc(id)?.name) || tx(W.unknown), value: v, color: LANES[(i + 3) % LANES.length] }))} total={view.total} />}
        </section>
      </div>
    </>
  );
}

/** Share of revenue per service: a ring with the total in its middle, and a legend that carries the numbers. */
function Donut({ items, total }: { items: { id: string; label: string; value: number; color: string }[]; total: number }) {
  const f = useClinicFormat();
  const R = 54, C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" width="160" height="160" role="img" aria-label={items.map((x) => `${x.label}: ${f.cents(x.value)}`).join(", ")}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="var(--surface-2)" strokeWidth="18" />
        {items.map((x) => {
          const len = (x.value / (total || 1)) * C;
          const el = <circle key={x.id} cx="70" cy="70" r={R} fill="none" stroke={x.color} strokeWidth="18" strokeDasharray={`${Math.max(0, len - 2)} ${C}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)" />;
          offset += len;
          return el;
        })}
        <text x="70" y="66" textAnchor="middle" className="donut-k">{f.tx(W.total)}</text>
        <text x="70" y="86" textAnchor="middle" className="donut-v">{f.cents(total)}</text>
      </svg>
      <ul className="donut-legend">
        {items.map((x) => (
          <li key={x.id} style={{ ["--c" as string]: x.color }}>
            <i aria-hidden />
            <span>{x.label}</span>
            <b>{f.cents(x.value)}</b>
            <small>{f.num(x.value / (total || 1), { style: "percent", maximumFractionDigits: 0 })}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
