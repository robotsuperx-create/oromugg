"use client";
import { Badge, Button, Empty, GettingStarted, PageHead, Skeleton, useAuth, useLocalStore, useShell, useToast, type PluralTx, type TxObj } from "@orom/saas-kit";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  APP, db, fullName, initialsOf, invoiceAppointment, laneColor, NEXT, setApptStatus, STATUS_TONE, todayRange, useClinic, useClinicFormat,
  type Appointment, type ApptStatus, type Invoice, type Member, type Patient,
} from "@/lib/data";
import { IconArrow, IconCake, IconCoins, IconPlus, IconReceipt, IconWaiting } from "@/lib/icons";
import { InvoiceBadge } from "@/lib/InvoiceBadge";
import { addDays, dayKey, fromKey, partsIn, weekStart, zoned } from "@/lib/time";
import { STATUS_DONE_TX } from "@/lib/words";

type Row = Appointment & { cf_patients: Pick<Patient, "first_name" | "last_name"> | null };
type Unpaid = Invoice & { cf_patients: Pick<Patient, "first_name" | "last_name"> | null };

const W = {
  morning: { en: "Good morning", fr: "Bonjour", ar: "صباح الخير", da: "صباح الخير" },
  afternoon: { en: "Good afternoon", fr: "Bon après-midi", ar: "مساء الخير", da: "مساء الخير" },
  evening: { en: "Good evening", fr: "Bonsoir", ar: "مساء الخير", da: "مسا الخير" },
  hello: { en: "{greeting}, {name}", fr: "{greeting}, {name}", ar: "{greeting} يا {name}", da: "{greeting} أ {name}" },
  book: { en: "Book appointment", fr: "Nouveau rendez-vous", ar: "حجز موعد", da: "حجز موعد" },
  inNumbers: { en: "Today in numbers", fr: "La journée en chiffres", ar: "اليوم بالأرقام", da: "اليوم بالأرقام" },
  apptsToday: { en: "Appointments today", fr: "Rendez-vous du jour", ar: "مواعيد اليوم", da: "مواعد اليوم" },
  nothingBooked: { en: "Nothing booked", fr: "Aucun rendez-vous", ar: "لا حجوزات", da: "ما كاين حتى موعد" },
  waitingRoom: { en: "Waiting room", fr: "Salle d’attente", ar: "قاعة الانتظار", da: "قاعة الانتظار" },
  nobodyWaiting: { en: "Nobody waiting", fr: "Personne n’attend", ar: "لا أحد ينتظر", da: "حتى واحد ما كيتسنى" },
  collected: { en: "Collected this week", fr: "Encaissé cette semaine", ar: "المحصَّل هذا الأسبوع", da: "اللي دخل هاد السيمانة" },
  collectedSince: { en: "Paid invoices since {day}", fr: "Factures payées depuis {day}", ar: "الفواتير المدفوعة منذ {day}", da: "الفاكتورات اللي تخلّصو من {day}" },
  overdue: { en: "Overdue", fr: "En retard", ar: "متأخرة", da: "فاتها الوقت" },
  arrivals: { en: "Arrivals", fr: "Arrivées", ar: "الوصول", da: "الوصول" },
  comingUp: { en: "Coming up {day}", fr: "À venir {day}", ar: "القادم يوم {day}", da: "الجاي نهار {day}" },
  whose: { en: "Whose appointments", fr: "Rendez-vous de qui", ar: "مواعيد من", da: "المواعد ديال شكون" },
  everyone: { en: "Everyone", fr: "Tout le monde", ar: "الجميع", da: "كلشي" },
  mine: { en: "Only mine", fr: "Les miens", ar: "مواعيدي فقط", da: "غير ديالي" },
  nothingYet: { en: "Nothing booked yet", fr: "Rien de prévu pour l’instant", ar: "لا شيء محجوز بعد", da: "مازال ما تحجز والو" },
  noneNext: { en: "No one is booked for the next working day either.", fr: "Personne n’est prévu le prochain jour ouvré non plus.", ar: "لا أحد محجوز في يوم العمل التالي أيضًا.", da: "حتى النهار الجاي ديال الخدمة ما فيه حتى واحد." },
  noneToday: { en: "No appointments today", fr: "Aucun rendez-vous aujourd’hui", ar: "لا مواعيد اليوم", da: "ما كاين حتى موعد اليوم" },
  noneTodayBody: { en: "The clinic has no sessions booked for today.", fr: "Aucune séance n’est prévue au cabinet aujourd’hui.", ar: "لا توجد جلسات محجوزة في العيادة اليوم.", da: "العيادة ما عندها حتى حصة اليوم." },
  bookOne: { en: "Book an appointment", fr: "Prendre un rendez-vous", ar: "احجز موعدًا", da: "حجز موعد" },
  noShow: { en: "No-show", fr: "Absent", ar: "لم يحضر", da: "ما جاش" },
  createInvoice: { en: "Create invoice", fr: "Facturer", ar: "إنشاء فاتورة", da: "صايب فاكتورة" },
  invoiced: { en: "Invoiced", fr: "Facturé", ar: "صدرت الفاتورة", da: "تفوترات" },
  now: { en: "Now · {time}", fr: "Maintenant · {time}", ar: "الآن · {time}", da: "دابا · {time}" },
  min: { en: "{n} min", fr: "{n} min", ar: "{n} د", da: "{n} د" },
  withWho: { en: "{svc} · with {who}", fr: "{svc} · avec {who}", ar: "{svc} · مع {who}", da: "{svc} · مع {who}" },
  invoiceCreated: { en: "Invoice {n} created for {sum}", fr: "Facture {n} créée pour {sum}", ar: "أُنشئت الفاتورة {n} بمبلغ {sum}", da: "تصايبات الفاكتورة {n} ب {sum}" },
  invoiceFailed: { en: "The invoice was not created.", fr: "La facture n’a pas été créée.", ar: "لم تُنشأ الفاتورة.", da: "الفاكتورة ما تصايباتش." },
  waitingSince: { en: "Booked {time} with {who}", fr: "Prévu à {time} avec {who}", ar: "موعده {time} مع {who}", da: "الموعد ديالو {time} مع {who}" },
  waitingFor: { en: "waiting {n} min", fr: "attend depuis {n} min", ar: "ينتظر منذ {n} د", da: "كيتسنى هادي {n} د" },
  early: { en: "early", fr: "en avance", ar: "مبكّر", da: "جا بكري" },
  emptyWait: { en: "Checked-in patients appear here until their session starts.", fr: "Les patients arrivés s’affichent ici jusqu’au début de leur séance.", ar: "يظهر هنا المرضى الذين سجّلوا وصولهم حتى تبدأ جلستهم.", da: "المرضى اللي وصلو كيبانو هنا حتى تبدا الحصة ديالهم." },
  unpaid: { en: "Unpaid invoices", fr: "Factures impayées", ar: "فواتير غير مدفوعة", da: "فاكتورات ما تخلّصاتش" },
  allPaid: { en: "Every invoice is paid. Nothing to chase today.", fr: "Toutes les factures sont réglées. Rien à relancer aujourd’hui.", ar: "كل الفواتير مدفوعة. لا شيء للمتابعة اليوم.", da: "كاع الفاكتورات تخلّصو. ما كاين ما تتبع اليوم." },
  allInvoices: { en: "All invoices", fr: "Toutes les factures", ar: "كل الفواتير", da: "كاع الفاكتورات" },
  pracToday: { en: "Practitioners today", fr: "Praticiens du jour", ar: "المعالجون اليوم", da: "المعالجين اليوم" },
  booked: { en: "{p}% of open hours booked", fr: "{p} % des heures d’ouverture réservées", ar: "{p}% من ساعات العمل محجوزة", da: "{p}% من الساعات محجوزين" },
  nextAt: { en: "next at {time}", fr: "prochain à {time}", ar: "التالي الساعة {time}", da: "الجاي مع {time}" },
  birthdays: { en: "Birthdays this week", fr: "Anniversaires de la semaine", ar: "أعياد ميلاد هذا الأسبوع", da: "عيد الميلاد هاد السيمانة" },
  noBirthdays: { en: "No patient birthdays in the next seven days.", fr: "Aucun anniversaire de patient dans les sept prochains jours.", ar: "لا أعياد ميلاد للمرضى في الأيام السبعة القادمة.", da: "ما كاين حتى عيد ميلاد ديال شي مريض ف 7 أيام الجايين." },
  todayBadge: { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" },
  turns: { en: "turns {n}", fr: "fête ses {n} ans", ar: "يُتم {n} عامًا", da: "غادي يكمّل {n} عام" },
} satisfies Record<string, TxObj>;

const SESSIONS: PluralTx = {
  en: { one: "{n} session", other: "{n} sessions" },
  fr: { one: "{n} séance", other: "{n} séances" },
  ar: { zero: "لا جلسات", one: "جلسة واحدة", two: "جلستان", few: "{n} جلسات", other: "{n} جلسة" },
  da: { zero: "حتى حصة", one: "حصة وحدة", two: "جوج حصص", few: "{n} حصص", other: "{n} حصة" },
};
const FINISHED: PluralTx = {
  en: { other: "{n} finished" }, fr: { one: "{n} terminée", other: "{n} terminées" },
  ar: { zero: "لم تنتهِ أي جلسة", one: "انتهت جلسة واحدة", two: "انتهت جلستان", few: "انتهت {n} جلسات", other: "انتهت {n} جلسة" },
  da: { zero: "حتى وحدة ما سالات", one: "وحدة سالات", two: "جوج سالاو", few: "{n} سالاو", other: "{n} سالاو" },
};
const INVOICES: PluralTx = {
  en: { one: "{n} invoice", other: "{n} invoices" }, fr: { one: "{n} facture", other: "{n} factures" },
  ar: { zero: "لا فواتير", one: "فاتورة واحدة", two: "فاتورتان", few: "{n} فواتير", other: "{n} فاتورة" },
  da: { zero: "حتى فاكتورة", one: "فاكتورة وحدة", two: "جوج فاكتورات", few: "{n} فاكتورات", other: "{n} فاكتورة" },
};

export default function Today() {
  const { clinic, members, services, me, role } = useClinic();
  const f = useClinicFormat();
  const { tx, plural, tz, firstDay } = f;
  const toast = useToast();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [invoiced, setInvoiced] = useState<Set<string>>(new Set());
  const [cash, setCash] = useState<{ paidWeek: number; overdue: number; overdueN: number } | null>(null);
  const [unpaid, setUnpaid] = useState<Unpaid[] | null>(null);
  const [birthdays, setBirthdays] = useState<{ p: Pick<Patient, "id" | "first_name" | "last_name" | "date_of_birth">; on: Date; age: number }[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [mine, setMine] = useLocalStore<boolean>(`${APP}-today-mine`, false);
  const [, tick] = useState(0);

  const load = useCallback(async () => {
    if (!clinic) return;
    const { from, iso } = todayRange(tz);
    const p = partsIn(new Date(), tz);
    const end = addDays(p.y, p.m, p.d, 8);
    const ws = weekStart(new Date(), tz, firstDay);
    const [{ data: a }, { data: late }, { data: paid }, { data: open }] = await Promise.all([
      db().from("cf_appointments").select("*, cf_patients(first_name, last_name)").gte("starts_at", from.toISOString()).lt("starts_at", zoned(end.y, end.m, end.d, 0, 0, tz).toISOString()).neq("status", "cancelled").order("starts_at"),
      db().from("cf_invoices").select("total_cents, due_at").eq("status", "sent").lt("due_at", iso),
      db().from("cf_invoices").select("total_cents").eq("status", "paid").gte("paid_at", zoned(ws.y, ws.m, ws.d, 0, 0, tz).toISOString()),
      db().from("cf_invoices").select("*, cf_patients(first_name, last_name)").eq("status", "sent").order("due_at").limit(5),
    ]);
    const list = (a as Row[]) ?? [];
    setRows(list);
    setUnpaid((open as Unpaid[]) ?? []);
    const ids = list.filter((x) => x.status === "completed").map((x) => x.id);
    if (ids.length) {
      const { data: inv } = await db().from("cf_invoices").select("appointment_id").in("appointment_id", ids);
      setInvoiced(new Set(((inv ?? []) as Pick<Invoice, "appointment_id">[]).map((i) => i.appointment_id!)));
    } else setInvoiced(new Set());
    const od = (late ?? []) as Pick<Invoice, "total_cents">[];
    setCash({ paidWeek: ((paid ?? []) as Pick<Invoice, "total_cents">[]).reduce((s, i) => s + i.total_cents, 0), overdue: od.reduce((s, i) => s + i.total_cents, 0), overdueN: od.length });
  }, [clinic, tz, firstDay]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!clinic) return;
    const ch = db().channel("today").on("postgres_changes", { event: "*", schema: "public", table: "cf_appointments" }, () => load()).subscribe();
    const t = setInterval(() => tick((x) => x + 1), 60_000); // keeps the "now" line moving
    return () => { db().removeChannel(ch); clearInterval(t); };
  }, [clinic, load]);
  useEffect(() => {
    if (!clinic) return;
    db().from("cf_patients").select("id, first_name, last_name, date_of_birth").not("date_of_birth", "is", null).limit(1000).then(({ data }) => {
      const today = partsIn(new Date(), tz);
      const out: typeof birthdays = [];
      for (const p of (data ?? []) as Pick<Patient, "id" | "first_name" | "last_name" | "date_of_birth">[]) {
        const [y, m, d] = p.date_of_birth!.split("-").map(Number);
        for (let k = 0; k < 7; k++) {
          const day = addDays(today.y, today.m, today.d, k);
          if (day.m === m && day.d === d) { out.push({ p, on: zoned(day.y, day.m, day.d, 12, 0, tz), age: day.y - y }); break; }
        }
      }
      setBirthdays(out.sort((a, b) => a.on.getTime() - b.on.getTime()));
    });
  }, [clinic, tz]);

  const todayKey = dayKey(partsIn(new Date(), tz));
  const view = useMemo(() => {
    if (!rows) return null;
    const byDay = new Map<string, Row[]>();
    for (const r of rows) {
      const k = dayKey(partsIn(new Date(r.starts_at), tz));
      byDay.set(k, [...(byDay.get(k) ?? []), r]);
    }
    const today = byDay.get(todayKey) ?? [];
    const nextKey = [...byDay.keys()].filter((k) => k > todayKey).sort()[0];
    return { today, next: today.length ? null : nextKey ? { key: nextKey, list: byDay.get(nextKey)! } : null };
  }, [rows, tz, todayKey]);

  const showMineToggle = !!me?.is_bookable;
  const filterMine = (list: Row[]) => (mine && me ? list.filter((r) => r.practitioner_id === me.id) : list);
  const member = (id: string) => members.find((m) => m.id === id);
  const service = (id: string) => services.find((s) => s.id === id);

  async function move(r: Row, to: ApptStatus) {
    setBusy(r.id + to);
    const err = await setApptStatus(r.id, to);
    setBusy(null);
    if (err) return toast(err, "bad");
    toast(`${fullName(r.cf_patients)}: ${tx(STATUS_DONE_TX[to])}`, "good");
    load();
  }
  async function bill(r: Row) {
    const svc = service(r.service_id);
    if (!clinic || !svc) return;
    setBusy(r.id + "bill");
    const { error, invoice } = await invoiceAppointment(r, clinic, svc);
    setBusy(null);
    if (error || !invoice) return toast(error ?? W.invoiceFailed, "bad");
    toast(tx(W.invoiceCreated, { n: invoice.number, sum: f.cents(svc.price_cents) }), "good");
    load();
  }

  const now = Date.now();
  const h = partsIn(new Date(), tz).h;
  const greeting = tx(h < 12 ? W.morning : h < 18 ? W.afternoon : W.evening);
  const firstName = (me?.name ?? "").replace(/^Dr\.?\s+/, "").split(" ")[0];
  const todayList = view ? filterMine(view.today) : [];
  const done = todayList.filter((r) => r.status === "completed").length;
  const arrived = (view?.today ?? []).filter((r) => r.status === "arrived");
  const openMin = ((clinic?.closes_at ?? 18) - (clinic?.opens_at ?? 8)) * 60;
  const ws = weekStart(new Date(), tz, firstDay);
  const weekStartLabel = f.day(zoned(ws.y, ws.m, ws.d, 12, 0, tz), { weekday: "long" });

  return (
    <>
      <PageHead
        title={firstName ? tx(W.hello, { greeting, name: firstName }) : greeting}
        sub={<>{f.day(new Date(), { weekday: "long", month: "long", day: "numeric" })} · {clinic?.name ?? ""}</>}
        actions={<Link href="/schedule?new=1" className="k-btn k-btn-primary k-btn-md"><IconPlus />{tx(W.book)}</Link>}
      />
      <Checklist role={role} />
      <section className="sum-row board-sum" aria-label={tx(W.inNumbers)}>
        <div className="sum-tile">
          <span>{tx(W.apptsToday)}</span>
          <b>{view ? f.num(todayList.length) : "–"}</b>
          <small>{view ? (todayList.length ? plural(done, FINISHED) : tx(W.nothingBooked)) : ""}</small>
          {view && todayList.length > 0 && <span className="sum-meter" aria-hidden><i style={{ width: `${(done / todayList.length) * 100}%` }} /></span>}
        </div>
        <div className="sum-tile" data-good={arrived.length > 0 || undefined}>
          <span><IconWaiting />{tx(W.waitingRoom)}</span>
          <b>{view ? f.num(arrived.length) : "–"}</b>
          <small>{arrived.length ? arrived.map((a) => a.cf_patients?.first_name).join(", ") : tx(W.nobodyWaiting)}</small>
        </div>
        <div className="sum-tile">
          <span><IconCoins />{tx(W.collected)}</span>
          <b>{cash ? f.cents(cash.paidWeek) : "–"}</b>
          <small>{tx(W.collectedSince, { day: weekStartLabel })}</small>
        </div>
        <Link href="/invoices?f=overdue" className="sum-tile sum-link" data-alert={(cash?.overdueN ?? 0) > 0 || undefined}>
          <span><IconReceipt />{tx(W.overdue)}</span>
          <b>{cash ? f.cents(cash.overdue) : "–"}</b>
          <small>{cash ? plural(cash.overdueN, INVOICES) : ""}</small>
        </Link>
      </section>

      <div className="today-grid">
        <section className="k-panel agenda" aria-labelledby="agenda-title">
          <header className="agenda-head">
            <h2 id="agenda-title">{view?.next ? tx(W.comingUp, { day: f.day(zoned(...(Object.values(fromKey(view.next.key)) as [number, number, number]), 12, 0, tz), { weekday: "long" }) }) : tx(W.arrivals)}</h2>
            {showMineToggle && (
              <div className="seg-mini" role="radiogroup" aria-label={tx(W.whose)}>
                <button type="button" role="radio" aria-checked={!mine} onClick={() => setMine(false)}>{tx(W.everyone)}</button>
                <button type="button" role="radio" aria-checked={mine} onClick={() => setMine(true)}>{tx(W.mine)}</button>
              </div>
            )}
          </header>
          {!view ? <div className="pad stack"><Skeleton h={56} /><Skeleton h={56} /><Skeleton h={56} /></div> : (() => {
            const list = filterMine(view.next ? view.next.list : view.today);
            if (!list.length) return <Empty title={view.next ? W.nothingYet : W.noneToday} body={tx(view.next ? W.noneNext : W.noneTodayBody)} action={<Link href="/schedule?new=1" className="k-btn k-btn-secondary k-btn-sm">{tx(W.bookOne)}</Link>} />;
            if (view.next) {
              return <ol className="ag-list">{list.map((r) => <AgendaRow key={r.id} r={r} member={member(r.practitioner_id)} members={members} svc={service(r.service_id)?.name} />)}</ol>;
            }
            const nowIdx = list.findIndex((r) => new Date(r.starts_at).getTime() > now);
            return (
              <ol className="ag-list">
                {list.map((r, i) => (
                  <AgendaRow
                    key={r.id} r={r} member={member(r.practitioner_id)} members={members} svc={service(r.service_id)?.name} nowBefore={i === nowIdx}
                    actions={<>
                      {(NEXT[r.status] ?? []).slice(0, 1).map((n) => <Button key={n.to} size="sm" variant={n.to === "completed" ? "primary" : "secondary"} busy={busy === r.id + n.to} onClick={() => move(r, n.to)}>{tx(n.label)}</Button>)}
                      {(r.status === "booked" || r.status === "confirmed") && new Date(r.starts_at).getTime() < now && <Button size="sm" variant="ghost" busy={busy === r.id + "no_show"} onClick={() => move(r, "no_show")}>{tx(W.noShow)}</Button>}
                      {r.status === "completed" && !invoiced.has(r.id) && <Button size="sm" busy={busy === r.id + "bill"} onClick={() => bill(r)}>{tx(W.createInvoice)}</Button>}
                      {r.status === "completed" && invoiced.has(r.id) && <span className="ag-done">{tx(W.invoiced)}</span>}
                    </>}
                  />
                ))}
                {nowIdx === -1 && list.length > 0 && <NowMark />}
              </ol>
            );
          })()}
        </section>

        <aside className="today-side">
          <section className="k-panel side-card wait-card" aria-labelledby="wait-title">
            <h2 id="wait-title"><IconWaiting />{tx(W.waitingRoom)}{arrived.length > 0 && <span className="side-count">{f.num(arrived.length)}</span>}</h2>
            {arrived.length === 0 ? <p className="muted side-empty">{tx(W.emptyWait)}</p> : (
              <ul className="wait-list">
                {arrived.map((r) => {
                  const m = member(r.practitioner_id);
                  const late = Math.round((now - new Date(r.starts_at).getTime()) / 60000);
                  return (
                    <li key={r.id} style={{ ["--c" as string]: laneColor(m, members) }}>
                      <span className="wait-av" aria-hidden>{initialsOf(r.cf_patients)}</span>
                      <span className="wait-main">
                        <Link href={`/schedule?a=${r.id}`}>{fullName(r.cf_patients)}</Link>
                        <small>{tx(W.waitingSince, { time: f.time(r.starts_at), who: m?.name ?? "" })}</small>
                      </span>
                      <span className="wait-time" data-late={late > 10 || undefined}>{late > 0 ? tx(W.waitingFor, { n: late }) : tx(W.early)}</span>
                      <Button size="sm" variant="primary" busy={busy === r.id + "completed"} onClick={() => move(r, "completed")}>{tx(NEXT.arrived![0].label)}</Button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="k-panel side-card" aria-labelledby="unpaid-title">
            <h2 id="unpaid-title"><IconReceipt />{tx(W.unpaid)}</h2>
            {!unpaid ? <Skeleton h={80} /> : unpaid.length === 0 ? <p className="muted side-empty">{tx(W.allPaid)}</p> : (
              <ul className="unpaid-list">
                {unpaid.map((i) => (
                  <li key={i.id}>
                    <Link href={`/invoices?i=${i.id}`} className="unpaid-row">
                      <span className="unpaid-who"><strong>{fullName(i.cf_patients)}</strong><small><bdi dir="ltr">{i.number}</bdi></small></span>
                      <span className="unpaid-amt">{f.cents(i.total_cents)}</span>
                      <InvoiceBadge i={i} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/invoices?f=open" className="side-more">{tx(W.allInvoices)}<IconArrow /></Link>
          </section>

          <section className="k-panel side-card" aria-labelledby="prac-title">
            <h2 id="prac-title">{tx(W.pracToday)}</h2>
            <ul className="load-list">
              {members.filter((m) => m.is_bookable).map((m) => {
                const list = (view?.today ?? []).filter((r) => r.practitioner_id === m.id);
                const minutes = list.reduce((s, r) => s + (new Date(r.ends_at).getTime() - new Date(r.starts_at).getTime()) / 60000, 0);
                const next = list.find((r) => new Date(r.starts_at).getTime() > now);
                const pct = Math.round((minutes / openMin) * 100);
                return (
                  <li key={m.id} style={{ ["--c" as string]: laneColor(m, members) }}>
                    <span className="load-top"><strong><i className="lane-dot" aria-hidden />{m.name}</strong><span>{plural(list.length, SESSIONS)}</span></span>
                    <span className="load-bar" role="img" aria-label={tx(W.booked, { p: pct })}><i style={{ width: `${Math.min(100, pct)}%` }} /></span>
                    <small>{tx(W.booked, { p: pct })}{next ? ` · ${tx(W.nextAt, { time: f.time(next.starts_at) })}` : ""}</small>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="k-panel side-card" aria-labelledby="bday-title">
            <h2 id="bday-title"><IconCake />{tx(W.birthdays)}</h2>
            {birthdays.length === 0 ? <p className="muted side-empty">{tx(W.noBirthdays)}</p> : (
              <ul className="bday-list">
                {birthdays.slice(0, 6).map(({ p, on, age }) => (
                  <li key={p.id}>
                    <Link href={`/patients?p=${p.id}`}>{p.first_name} {p.last_name}</Link>
                    <span>{dayKey(partsIn(on, tz)) === todayKey ? <Badge tone="good">{tx(W.todayBadge)}</Badge> : f.day(on, { weekday: "short", month: "short", day: "numeric" })} · {tx(W.turns, { n: age })}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}

function NowMark() {
  const f = useClinicFormat();
  return <li className="ag-now" aria-hidden><span>{f.tx(W.now, { time: f.time(new Date()) })}</span></li>;
}

function AgendaRow({ r, member, members, svc, actions, nowBefore }: {
  r: Row; member?: Member; members: Member[]; svc?: string; actions?: ReactNode; nowBefore?: boolean;
}) {
  const f = useClinicFormat();
  const start = new Date(r.starts_at);
  const mins = Math.round((new Date(r.ends_at).getTime() - start.getTime()) / 60000);
  const past = new Date(r.ends_at).getTime() < Date.now();
  return (
    <>
      {nowBefore && <NowMark />}
      <li className="ag-row" data-status={r.status} data-past={past && r.status === "completed" ? "" : undefined} style={{ ["--c" as string]: laneColor(member, members) }}>
        <span className="ag-time"><b>{f.time(start)}</b><small>{f.tx(W.min, { n: mins })}</small></span>
        <span className="ag-main">
          <Link href={`/schedule?a=${r.id}`} className="ag-name">{fullName(r.cf_patients)}</Link>
          <small>{f.tx(W.withWho, { svc: f.svc(svc), who: member?.name ?? "" })}</small>
        </span>
        <Badge tone={STATUS_TONE[r.status]}>{f.status(r.status)}</Badge>
        {actions && <span className="ag-actions">{actions}</span>}
      </li>
    </>
  );
}

const STEPS = {
  move: { label: { en: "Move an appointment", fr: "Déplacer un rendez-vous", ar: "انقل موعدًا", da: "بدّل شي موعد" }, detail: { en: "Drag it to another time on the schedule.", fr: "Faites-le glisser vers une autre heure dans l’agenda.", ar: "اسحبه إلى وقت آخر في الجدول.", da: "جرّو لوقت آخر ف الأجندة." }, cta: { en: "Open the schedule", fr: "Ouvrir l’agenda", ar: "افتح الجدول", da: "حلّ الأجندة" } },
  checkin: { label: { en: "Check a patient in", fr: "Enregistrer une arrivée", ar: "سجّل وصول مريض", da: "سجّل الوصول ديال شي مريض" }, detail: { en: "Use the buttons in today’s list below.", fr: "Utilisez les boutons de la liste du jour ci-dessous.", ar: "استخدم الأزرار في قائمة اليوم أدناه.", da: "استعمل البوطونات ف اللائحة ديال اليوم لتحت." } },
  invoice: { label: { en: "Turn a session into an invoice", fr: "Transformer une séance en facture", ar: "حوّل جلسة إلى فاتورة", da: "ردّ شي حصة فاكتورة" }, detail: { en: "Finished sessions bill in one click.", fr: "Les séances terminées se facturent en un clic.", ar: "تُفوتَر الجلسات المنتهية بنقرة واحدة.", da: "الحصص اللي سالاو كيتفوترو بكليكة." } },
  role: { label: { en: "Preview the front desk", fr: "Voir côté accueil", ar: "عاين واجهة الاستقبال", da: "شوف من جهة الاستقبال" }, detail: { en: "Switch roles in the sidebar and watch notes lock.", fr: "Changez de rôle dans la barre latérale et regardez les notes se verrouiller.", ar: "بدّل الدور من الشريط الجانبي وشاهد الملاحظات تُقفل.", da: "بدّل الدور من الجنب وشوف الملاحظات كيتسدّو." } },
  search: { label: { en: "Find a patient fast", fr: "Trouver vite un patient", ar: "اعثر على مريض بسرعة", da: "لقى شي مريض بالزربة" }, detail: { en: "Press ⌘K or Ctrl K and type a name.", fr: "Appuyez sur ⌘K ou Ctrl K et tapez un nom.", ar: "اضغط ⌘K أو Ctrl K واكتب اسمًا.", da: "ورك على ⌘K ولا Ctrl K وكتب سمية." }, cta: { en: "Open search", fr: "Ouvrir la recherche", ar: "افتح البحث", da: "حلّ البحث" } },
} satisfies Record<string, Record<string, TxObj>>;

function Checklist({ role }: { role: string | null }) {
  const { openPalette } = useShell();
  const { profile } = useAuth();
  const [moved] = useLocalStore<boolean>(`${APP}-done-move`, false);
  const [checkin] = useLocalStore<boolean>(`${APP}-done-checkin`, false);
  const [invoice] = useLocalStore<boolean>(`${APP}-done-invoice`, false);
  const [roleSwitched] = useLocalStore<boolean>(`${APP}-done-role`, false);
  const [palette] = useLocalStore<boolean>(`${APP}-palette-used`, false);
  if (!profile || !role) return null;
  return (
    <GettingStarted
      app={APP}
      steps={[
        { id: "move", ...STEPS.move, done: moved, href: "/schedule" },
        { id: "checkin", ...STEPS.checkin, done: checkin },
        { id: "invoice", ...STEPS.invoice, done: invoice },
        { id: "role", ...STEPS.role, done: roleSwitched },
        { id: "search", ...STEPS.search, done: palette, action: openPalette },
      ]}
    />
  );
}
