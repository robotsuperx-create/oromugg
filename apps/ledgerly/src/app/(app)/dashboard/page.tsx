"use client";
import { Empty, GettingStarted, PageHead, Skeleton, useAuth, useI18n, useLocalStore, useShell } from "@orom/saas-kit";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { APP, canWrite, db, daysBetween, isOverdue, STAGES, todayIso, useLedger, type Deal, type Invoice, type Reminder, type TimeEntry } from "@/lib/data";
import { useFmt } from "@/lib/fmt";
import { IconArrow } from "@/lib/icons";
import { TimerBar } from "@/lib/timer";
import { Money, PanelHead, Qty, reminderText, ToneTag } from "@/lib/ui";
import { N, W } from "@/lib/words";

type Rem = Reminder & { lg_invoices: Pick<Invoice, "number" | "due_at" | "total_cents" | "client_id"> | null };
type Data = { invoices: Invoice[]; deals: Deal[]; time: TimeEntry[]; reminders: Rem[] };

const T = {
  morning: { en: "Good morning", fr: "Bonjour", ar: "صباح الخير", da: "صباح الخير" },
  afternoon: { en: "Good afternoon", fr: "Bon après-midi", ar: "مساء الخير", da: "مساء الخير" },
  evening: { en: "Good evening", fr: "Bonsoir", ar: "مساء الخير", da: "مساء النور" },
  named: { en: "{greeting}, {name}", fr: "{greeting}, {name}", ar: "{greeting} يا {name}", da: "{greeting} أ {name}" },
  sub: { en: "{ws}, {date}", fr: "{ws}, {date}", ar: "{ws}، {date}", da: "{ws}، {date}" },
  figures: { en: "Key figures", fr: "Chiffres clés", ar: "الأرقام الرئيسية", da: "الأرقام المهمّة" },
  outstanding: { en: "Outstanding", fr: "À encaisser", ar: "مستحقّات", da: "الفلوس اللي برّا" },
  waiting: { en: "{invoices} waiting to be paid", fr: "{invoices} en attente de paiement", ar: "{invoices} بانتظار الدفع", da: "{invoices} كيتسناو الخلاص" },
  nothingOpen: { en: "Nothing waiting to be paid", fr: "Rien en attente de paiement", ar: "لا شيء بانتظار الدفع", da: "حتى حاجة ما كتسنى الخلاص" },
  overdue: { en: "Overdue", fr: "En retard", ar: "متأخّر", da: "متعطّل" },
  oldest: { en: "Oldest is {late}", fr: "La plus ancienne : {late}", ar: "أقدمها {late}", da: "الأقدم فيهم {late}" },
  noneLate: { en: "No client is late", fr: "Aucun client en retard", ar: "لا يوجد عميل متأخّر", da: "حتى كليان ما متعطّل" },
  thisMonth: { en: "Collected in {month}", fr: "Encaissé en {month}", ar: "المحصَّل في {month}", da: "اللي دخل ف {month}" },
  noPayments: { en: "No payments yet this month", fr: "Aucun paiement ce mois-ci", ar: "لا دفعات هذا الشهر بعد", da: "حتى خلاص ما دخل هاد الشهر" },
  hours: { en: "Hours, last 7 days", fr: "Heures, 7 derniers jours", ar: "الساعات، آخر 7 أيام", da: "السوايع، آخر 7 أيام" },
  unbilled: { en: "{h} not invoiced yet", fr: "{h} pas encore facturées", ar: "{h} لم تُفوتر بعد", da: "{h} ما زال ما تفاكتوراو" },
  allBilled: { en: "Everything is invoiced", fr: "Tout est facturé", ar: "كل شيء مفوتر", da: "كلشي تفاكتورا" },
  chart: { en: "Billed and collected", fr: "Facturé et encaissé", ar: "المفوتر والمحصَّل", da: "اللي تفاكتورا واللي دخل" },
  chartSub: { en: "Last six months", fr: "Six derniers mois", ar: "آخر ستة أشهر", da: "آخر ستة شهور" },
  billed: { en: "Billed", fr: "Facturé", ar: "مفوتر", da: "تفاكتورا" },
  collected: { en: "Collected", fr: "Encaissé", ar: "محصَّل", da: "دخل" },
  chartAria: { en: "Billed and collected per month for the last six months", fr: "Facturé et encaissé par mois sur six mois", ar: "المفوتر والمحصَّل شهريًا لآخر ستة أشهر", da: "اللي تفاكتورا واللي دخل كل شهر فآخر ستة شهور" },
  attention: { en: "Needs attention", fr: "À traiter", ar: "يحتاج انتباهك", da: "خاصو شوفة" },
  caught: { en: "All caught up", fr: "Tout est à jour", ar: "كل شيء على ما يرام", da: "كلشي مزيان" },
  caughtBody: { en: "No open invoices right now.", fr: "Aucune facture ouverte pour l’instant.", ar: "لا توجد فواتير مفتوحة حاليًا.", da: "ما كاين حتى فاكتورة مفتوحة دابا." },
  dueOn: { en: "Due {date}", fr: "Échéance {date}", ar: "تستحق {date}", da: "خاصها تتخلّص {date}" },
  pipeline: { en: "Weighted pipeline", fr: "Pipeline pondéré", ar: "الصفقات المرجّحة", da: "الصفقات بالاحتمال" },
  openDeals: { en: "{deals} open, weighted by stage", fr: "{deals} en cours, pondérées par étape", ar: "{deals} مفتوحة، مرجّحة حسب المرحلة", da: "{deals} مفتوحين، محسوبين على حساب المرحلة" },
  avg: { en: "Average time to get paid", fr: "Délai moyen de paiement", ar: "متوسط مدة التحصيل", da: "شحال كيطوّلو باش يخلّصو" },
  avgSub: { en: "From invoice date to payment", fr: "De la date de facture au paiement", ar: "من تاريخ الفاتورة حتى الدفع", da: "من نهار الفاكتورة حتى للخلاص" },
  remSent: { en: "Reminders sent for you", fr: "Relances envoyées pour vous", ar: "تذكيرات أُرسلت نيابةً عنك", da: "تفكيرات تصيفطو فبلاصتك" },
  noRem: { en: "No reminders sent yet.", fr: "Aucune relance envoyée pour l’instant.", ar: "لم يُرسل أي تذكير بعد.", da: "ما زال ما تصيفط حتى تفكير." },
  schedule: { en: "Schedule", fr: "Calendrier", ar: "الجدول", da: "المواعيد" },
  viewAll: { en: "View all", fr: "Tout voir", ar: "عرض الكل", da: "شوف كلشي" },
};

export default function Dashboard() {
  const { ws, clients, role } = useLedger();
  const { profile } = useAuth();
  const { tx, plural, lang, date } = useI18n();
  const f = useFmt();
  const cur = ws?.currency ?? "USD";
  const [d, setD] = useState<Data | null>(null);

  useEffect(() => {
    if (!ws) return;
    const since = new Date(Date.now() - 14 * 86_400_000).toISOString();
    Promise.all([
      db().from("lg_invoices").select("*").order("issued_at"),
      db().from("lg_deals").select("*"),
      db().from("lg_time_entries").select("*").gte("started_at", since),
      db().from("lg_reminders").select("*, lg_invoices(number, due_at, total_cents, client_id)").order("sent_at", { ascending: false }).limit(5),
    ]).then(([i, de, t, r]) => setD({
      invoices: (i.data as Invoice[]) ?? [], deals: (de.data as Deal[]) ?? [],
      time: (t.data as TimeEntry[]) ?? [], reminders: (r.data as Rem[]) ?? [],
    }));
  }, [ws]);

  const v = useMemo(() => {
    if (!d) return null;
    const today = todayIso();
    const open = d.invoices.filter((i) => i.status === "sent");
    const overdue = open.filter(isOverdue).sort((a, b) => a.due_at.localeCompare(b.due_at));
    const weekAgo = Date.now() - 7 * 86_400_000;
    const weekMin = d.time.filter((t) => new Date(t.started_at).getTime() >= weekAgo && new Date(t.started_at).getTime() <= Date.now()).reduce((s, t) => s + t.minutes, 0);
    const unbilledMin = d.time.filter((t) => t.billable && !t.invoice_id).reduce((s, t) => s + t.minutes, 0);
    const odds = Object.fromEntries(STAGES.map((s) => [s.key, s.odds]));
    const openDeals = d.deals.filter((x) => x.stage !== "won" && x.stage !== "lost");
    const weighted = openDeals.reduce((s, x) => s + x.value_cents * odds[x.stage], 0);
    const now = new Date();
    const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const paidThisMonth = d.invoices.filter((i) => i.status === "paid" && i.paid_at?.slice(0, 7) === thisMonth);
    const months: { key: string; d: Date; paid: number; billed: number }[] = [];
    for (let k = 5; k >= 0; k--) {
      const m = new Date(now.getFullYear(), now.getMonth() - k, 1);
      months.push({ key: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`, d: m, paid: 0, billed: 0 });
    }
    for (const i of d.invoices) {
      if (i.status === "void" || i.status === "draft") continue;
      const b = months.find((m) => m.key === i.issued_at.slice(0, 7));
      if (b) b.billed += i.total_cents;
      if (i.status === "paid" && i.paid_at) { const p = months.find((m) => m.key === i.paid_at!.slice(0, 7)); if (p) p.paid += i.total_cents; }
    }
    const paidWithDays = d.invoices.filter((i) => i.status === "paid" && i.paid_at);
    const avgDays = paidWithDays.length ? paidWithDays.reduce((s, i) => s + daysBetween(i.issued_at, i.paid_at!.slice(0, 10)), 0) / paidWithDays.length : 0;
    const dueSoon = open.filter((i) => !isOverdue(i)).sort((a, b) => a.due_at.localeCompare(b.due_at)).slice(0, 4);
    return {
      openSum: open.reduce((s, i) => s + i.total_cents, 0), openN: open.length,
      overdueSum: overdue.reduce((s, i) => s + i.total_cents, 0), overdueN: overdue.length, oldest: overdue[0] ? daysBetween(overdue[0].due_at, today) : 0,
      paidMonth: paidThisMonth.reduce((s, i) => s + i.total_cents, 0), paidMonthN: paidThisMonth.length,
      weekMin, unbilledMin, weighted, openDeals: openDeals.length, months, avgDays, dueSoon, overdueList: overdue.slice(0, 4), today,
    };
  }, [d]);

  const client = (id: string) => clients.find((c) => c.id === id);
  const hour = new Date().getHours();
  const greeting = tx(hour < 12 ? T.morning : hour < 18 ? T.afternoon : T.evening);
  const first = profile && !["Demo User", "You"].includes(profile.name) ? profile.name.split(" ")[0] : "";
  const title = first ? tx(T.named, { greeting, name: first }) : greeting;
  if (!v || !d) return (<><PageHead title={title} /><div className="stack"><Skeleton h={120} /><Skeleton h={300} /></div></>);
  const max = Math.max(1, ...v.months.map((m) => Math.max(m.paid, m.billed)));
  const monthName = date(new Date(), { month: "long" });

  return (
    <>
      <PageHead title={title} sub={tx(T.sub, { ws: ws?.name ?? "", date: date(new Date(), { weekday: "long", month: "long", day: "numeric" }) })} />
      {canWrite(role) && <TimerBar />}

      <section className="kpis" aria-label={tx(T.figures)}>
        <Link href="/invoices?f=open" className="kpi">
          <span className="kpi-label">{tx(T.outstanding)}</span>
          <span className="kpi-num"><Money cents={v.openSum} cur={cur} /></span>
          <small>{v.openN ? tx(T.waiting, { invoices: plural(v.openN, N.invoices) }) : tx(T.nothingOpen)}</small>
        </Link>
        <Link href="/invoices?f=overdue" className="kpi" data-alert={v.overdueN > 0 || undefined}>
          <span className="kpi-label">{tx(T.overdue)}</span>
          <span className="kpi-num"><Money cents={v.overdueSum} cur={cur} /></span>
          <small>{v.overdueN ? `${plural(v.overdueN, N.invoices)}. ${tx(T.oldest, { late: plural(v.oldest, N.daysLate) })}` : tx(T.noneLate)}</small>
        </Link>
        <Link href="/reports" className="kpi">
          <span className="kpi-label">{tx(T.thisMonth, { month: monthName })}</span>
          <span className="kpi-num"><Money cents={v.paidMonth} cur={cur} /></span>
          <small>{v.paidMonthN ? plural(v.paidMonthN, N.payments) : tx(T.noPayments)}</small>
        </Link>
        <Link href="/projects" className="kpi">
          <span className="kpi-label">{tx(T.hours)}</span>
          <span className="kpi-num"><Qty value={f.hourValue(v.weekMin)} unit={f.hourUnit} label={f.hours(v.weekMin)} /></span>
          <small>{v.unbilledMin ? tx(T.unbilled, { h: f.hours(v.unbilledMin) }) : tx(T.allBilled)}</small>
        </Link>
      </section>

      <Checklist />

      <div className="dash-grid">
        <section className="panel dash-chart" aria-labelledby="chart-h">
          <PanelHead id="chart-h" title={tx(T.chart)} sub={tx(T.chartSub)}>
            <ul className="legend"><li><i className="sw sw-billed" />{tx(T.billed)}</li><li><i className="sw sw-paid" />{tx(T.collected)}</li></ul>
          </PanelHead>
          <div className="bars" role="img" aria-label={tx(T.chartAria)} style={{ ["--n" as string]: v.months.length }}>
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
        </section>

        <section className="panel" aria-labelledby="attn-h">
          <PanelHead id="attn-h" title={tx(T.attention)}>
            <Link href="/invoices?f=open" className="ph-link">{tx(T.viewAll)}<IconArrow /></Link>
          </PanelHead>
          {v.overdueList.length === 0 && v.dueSoon.length === 0 ? <Empty title={T.caught} body={tx(T.caughtBody)} /> : (
            <ul className="attn">
              {v.overdueList.map((i) => (
                <li key={i.id}><Link href={`/invoices?i=${i.id}`}>
                  <span className="attn-who"><span className="mono">{i.number}</span><strong><bdi>{client(i.client_id)?.name}</bdi></strong></span>
                  <span className="attn-meta"><span className="tag tag-overdue">{plural(daysBetween(i.due_at, v.today), N.daysLate)}</span><b className="num">{f.money(i.total_cents, cur)}</b></span>
                </Link></li>
              ))}
              {v.dueSoon.map((i) => (
                <li key={i.id}><Link href={`/invoices?i=${i.id}`}>
                  <span className="attn-who"><span className="mono">{i.number}</span><strong><bdi>{client(i.client_id)?.name}</bdi></strong></span>
                  <span className="attn-meta"><span className="tag tag-sent">{tx(T.dueOn, { date: f.day(i.due_at) })}</span><b className="num">{f.money(i.total_cents, cur)}</b></span>
                </Link></li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="dash-grid dash-grid-b">
        <section className="panel dash-pair" aria-label={tx(T.pipeline)}>
          <Link href="/pipeline" className="stat">
            <span className="kpi-label">{tx(T.pipeline)}</span>
            <span className="stat-num"><Money cents={v.weighted} cur={cur} compact /></span>
            <small>{tx(T.openDeals, { deals: plural(v.openDeals, N.deals) })}</small>
          </Link>
          <div className="stat">
            <span className="kpi-label">{tx(T.avg)}</span>
            <span className="stat-num"><Qty value={f.num(Math.round(v.avgDays))} unit={tx({ en: "days", fr: "jours", ar: "يومًا", da: "يوم" })} label={plural(Math.round(v.avgDays), N.days)} /></span>
            <small>{tx(T.avgSub)}</small>
          </div>
        </section>
        <section className="panel" aria-labelledby="rem-h">
          <PanelHead id="rem-h" title={tx(T.remSent)}>
            <Link href="/settings" className="ph-link">{tx(T.schedule)}<IconArrow /></Link>
          </PanelHead>
          {d.reminders.length === 0 ? <p className="pad muted">{tx(T.noRem)}</p> : (
            <ul className="feed">
              {d.reminders.map((r) => (
                <li key={r.id}>
                  <ToneTag tone={r.tone} />
                  <Link href={`/invoices?i=${r.invoice_id}`} className="feed-sub">{reminderText(r, r.lg_invoices, r.lg_invoices ? client(r.lg_invoices.client_id) : null, ws, lang).subject}</Link>
                  <time dateTime={r.sent_at}>{f.day(r.sent_at)}</time>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

const STEPS = {
  time: { label: { en: "Track some time", fr: "Saisir du temps", ar: "سجّل بعض الوقت", da: "سجّل شوية ديال الوقت" }, detail: { en: "Start the timer above, or log hours on a project.", fr: "Lancez le chrono ci-dessus, ou saisissez des heures sur un projet.", ar: "شغّل المؤقّت أعلاه، أو سجّل ساعات على مشروع.", da: "شعّل الكرونو اللي لفوق، ولا سجّل سوايع على شي مشروع." }, cta: { en: "Open projects", fr: "Ouvrir les projets", ar: "فتح المشاريع", da: "حلّ المشاريع" } },
  deal: { label: { en: "Move a deal", fr: "Faire avancer une affaire", ar: "حرّك صفقة", da: "حرّك شي صفقة" }, detail: { en: "Drag a card to the next stage of your pipeline.", fr: "Glissez une carte vers l’étape suivante du pipeline.", ar: "اسحب بطاقة إلى المرحلة التالية.", da: "جرّ شي كارطة للمرحلة اللي من بعد." }, cta: { en: "Open the pipeline", fr: "Ouvrir le pipeline", ar: "فتح الصفقات", da: "حلّ الصفقات" } },
  sent: { label: { en: "Send an invoice", fr: "Envoyer une facture", ar: "أرسل فاتورة", da: "صيفط فاكتورة" }, detail: { en: "Finish the draft and send it to the client.", fr: "Terminez le brouillon et envoyez-le au client.", ar: "أكمل المسودة وأرسلها إلى العميل.", da: "كمّل المسودة وصيفطها للكليان." }, cta: { en: "Open drafts", fr: "Ouvrir les brouillons", ar: "فتح المسودات", da: "حلّ المسودات" } },
  remind: { label: { en: "Chase late payments", fr: "Relancer les retards", ar: "تابِع المدفوعات المتأخرة", da: "تبّع الخلاص المتعطّل" }, detail: { en: "Run the reminder check on overdue invoices.", fr: "Lancez la vérification des relances sur les factures en retard.", ar: "شغّل فحص التذكيرات على الفواتير المتأخرة.", da: "دوّز الفحص ديال التفكيرات على الفاكتورات المتعطّلة." }, cta: { en: "Open overdue", fr: "Voir les retards", ar: "فتح المتأخرة", da: "حلّ المتعطّلين" } },
  search: { label: { en: "Search everything", fr: "Tout rechercher", ar: "ابحث في كل شيء", da: "قلّب فكلشي" }, detail: { en: "Press ⌘K or Ctrl K to find clients, invoices and deals.", fr: "Appuyez sur ⌘K ou Ctrl K pour trouver clients, factures et affaires.", ar: "اضغط ⌘K أو Ctrl K للعثور على العملاء والفواتير والصفقات.", da: "ورك ⌘K ولا Ctrl K باش تلقى الكليان والفاكتورات والصفقات." }, cta: { en: "Open search", fr: "Ouvrir la recherche", ar: "فتح البحث", da: "حلّ البحث" } },
};

function Checklist() {
  const { openPalette } = useShell();
  const [time] = useLocalStore<boolean>(`${APP}-done-time`, false);
  const [deal] = useLocalStore<boolean>(`${APP}-done-deal`, false);
  const [sent] = useLocalStore<boolean>(`${APP}-done-sent`, false);
  const [remind] = useLocalStore<boolean>(`${APP}-done-remind`, false);
  const [palette] = useLocalStore<boolean>(`${APP}-palette-used`, false);
  return (
    <GettingStarted
      app={APP}
      steps={[
        { id: "time", ...STEPS.time, done: time, href: "/projects" },
        { id: "deal", ...STEPS.deal, done: deal, href: "/pipeline" },
        { id: "sent", ...STEPS.sent, done: sent, href: "/invoices?f=draft" },
        { id: "remind", ...STEPS.remind, done: remind, href: "/invoices?f=overdue" },
        { id: "search", ...STEPS.search, done: palette, action: openPalette },
      ]}
    />
  );
}
