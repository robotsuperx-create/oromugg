"use client";
import { Badge, Button, Field, Modal, useHotkeys, useLocalStore, useToast, type TxObj } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import {
  APP, db, friendlyError, fullName, initialsOf, invoiceAppointment, laneColor, markDone, NEXT, setApptStatus, STATUS_TONE, useClinic, useClinicFormat,
  type Appointment, type ApptStatus, type Member, type Note, type Patient,
} from "@/lib/data";
import { IconChevron, IconLock, IconPlus, IconX } from "@/lib/icons";
import { addDays, dayKey, fmtMinutes, partsIn, weekdayOf, weekStart, zoned } from "@/lib/time";
import { noteText, STATUS_DONE_TX } from "@/lib/words";

const HOUR_PX = 72;
const SNAP = 15;
type Day = { y: number; m: number; d: number };
type View = "day" | "week";
type Drag = { id: string; pointer: number; x0: number; y0: number; grabDy: number; moved: boolean; day: number; lane: string; min: number };
type Draft = { day: string; minutes: number; practitioner_id: string; patient_id?: string };
type PatientLite = Pick<Patient, "id" | "first_name" | "last_name" | "phone">;

const W = {
  title: { en: "Schedule", fr: "Agenda", ar: "الجدول", da: "الأجندة" },
  view: { en: "View", fr: "Affichage", ar: "طريقة العرض", da: "العرض" },
  day: { en: "Day", fr: "Jour", ar: "يوم", da: "نهار" },
  week: { en: "Week", fr: "Semaine", ar: "أسبوع", da: "سيمانة" },
  prevDay: { en: "Previous day", fr: "Jour précédent", ar: "اليوم السابق", da: "النهار اللي قبل" },
  nextDay: { en: "Next day", fr: "Jour suivant", ar: "اليوم التالي", da: "النهار اللي من بعد" },
  prevWeek: { en: "Previous week", fr: "Semaine précédente", ar: "الأسبوع السابق", da: "السيمانة اللي فاتت" },
  nextWeek: { en: "Next week", fr: "Semaine suivante", ar: "الأسبوع التالي", da: "السيمانة الجاية" },
  today: { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" },
  thisWeek: { en: "This week", fr: "Cette semaine", ar: "هذا الأسبوع", da: "هاد السيمانة" },
  showPrac: { en: "Show practitioners", fr: "Praticiens affichés", ar: "المعالجون المعروضون", da: "المعالجين اللي باينين" },
  newAppt: { en: "New appointment", fr: "Nouveau rendez-vous", ar: "موعد جديد", da: "موعد جديد" },
  dayTabs: { en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" },
  booked: { en: "{n} booked", fr: "{n} réservés", ar: "محجوز: {n}", da: "محجوزين: {n}" },
  bookWith: { en: "Book with {who}", fr: "Réserver avec {who}", ar: "احجز مع {who}", da: "حجز مع {who}" },
  loading: { en: "Loading appointments", fr: "Chargement des rendez-vous", ar: "جارٍ تحميل المواعيد", da: "كنشارجيو المواعد" },
  hint: { en: "Drag an appointment to move it, to another time or another practitioner. Click an empty slot to book. Keys: {c} book, {n} and {p} change dates, {d} day, {w} week.", fr: "Faites glisser un rendez-vous pour le déplacer, vers une autre heure ou un autre praticien. Cliquez sur un créneau libre pour réserver. Touches : {c} réserver, {n} et {p} changer de date, {d} jour, {w} semaine.", ar: "اسحب موعدًا لنقله إلى وقت آخر أو معالج آخر. انقر على وقت فارغ للحجز. المفاتيح: {c} حجز، {n} و{p} لتغيير التاريخ، {d} يوم، {w} أسبوع.", da: "جرّ شي موعد باش تبدّلو لوقت آخر ولا لمعالج آخر. كليكي على وقت خاوي باش تحجز. الأزرار: {c} حجز، {n} و{p} باش تبدّل التاريخ، {d} نهار، {w} سيمانة." },
  ariaAppt: { en: "{who}, {svc}, {time} with {prac}. {status}", fr: "{who}, {svc}, {time} avec {prac}. {status}", ar: "{who}، {svc}، الساعة {time} مع {prac}. {status}", da: "{who}، {svc}، مع {time} عند {prac}. {status}" },
  moved: { en: "Moved to {day} at {time}", fr: "Déplacé au {day} à {time}", ar: "نُقل إلى {day} الساعة {time}", da: "تبدّل ل {day} مع {time}" },
  movedTo: { en: "Moved to {day} at {time}, with {who}", fr: "Déplacé au {day} à {time}, avec {who}", ar: "نُقل إلى {day} الساعة {time}، مع {who}", da: "تبدّل ل {day} مع {time}، عند {who}" },
  gone: { en: "That appointment no longer exists.", fr: "Ce rendez-vous n’existe plus.", ar: "هذا الموعد لم يعد موجودًا.", da: "هاد الموعد ما بقاش كاين." },
  bookedFor: { en: "Booked for {day} at {time}", fr: "Réservé le {day} à {time}", ar: "حُجز يوم {day} الساعة {time}", da: "تحجز نهار {day} مع {time}" },
  now: { en: "Now", fr: "Maintenant", ar: "الآن", da: "دابا" },
  closed: { en: "Closed at weekends", fr: "Fermé le week-end", ar: "مغلق في عطلة نهاية الأسبوع", da: "مسدود ف الويكاند" },
  hkNew: { en: "New appointment", fr: "Nouveau rendez-vous", ar: "موعد جديد", da: "موعد جديد" },
  hkNext: { en: "Next day or week", fr: "Jour ou semaine suivante", ar: "اليوم أو الأسبوع التالي", da: "النهار ولا السيمانة الجاية" },
  hkPrev: { en: "Previous day or week", fr: "Jour ou semaine précédente", ar: "اليوم أو الأسبوع السابق", da: "النهار ولا السيمانة اللي قبل" },
  hkToday: { en: "Back to today", fr: "Revenir à aujourd’hui", ar: "العودة إلى اليوم", da: "رجع لليوم" },
  hkDay: { en: "Day view", fr: "Vue jour", ar: "عرض اليوم", da: "عرض النهار" },
  hkWeek: { en: "Week view", fr: "Vue semaine", ar: "عرض الأسبوع", da: "عرض السيمانة" },
} satisfies Record<string, TxObj>;

export default function SchedulePage() {
  return <Suspense fallback={null}><Schedule /></Suspense>;
}

/** Today, or the next Monday when today is a weekend (the clinic opens Monday to Friday). */
function workingDay(d: Day, step: 1 | -1 = 1): Day {
  let x = d;
  while (weekdayOf(x) > 5) x = addDays(x.y, x.m, x.d, step);
  return x;
}

function Schedule() {
  const { clinic, members, services, role } = useClinic();
  const f = useClinicFormat();
  const { tx, tz, firstDay, locale } = f;
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const [view, setView] = useLocalStore<View>(`${APP}-schedule-view`, "day");
  const [cursor, setCursor] = useState<Day | null>(null);
  const [appts, setAppts] = useState<Appointment[] | null>(null);
  const [patients, setPatients] = useState<PatientLite[]>([]);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!clinic) return;
    setCursor((c) => c ?? workingDay(partsIn(new Date(), tz)));
  }, [clinic, tz]);

  const weekDays = useMemo(() => {
    if (!cursor) return [] as Day[];
    const ws = weekStart(zoned(cursor.y, cursor.m, cursor.d, 12, 0, tz), tz, firstDay);
    return Array.from({ length: 7 }, (_, i) => addDays(ws.y, ws.m, ws.d, i)).filter((d) => weekdayOf(d) <= 5);
  }, [cursor, tz, firstDay]);
  const days = useMemo(() => (!cursor ? [] : view === "day" ? [cursor] : weekDays), [cursor, view, weekDays]);
  const cursorKey = cursor ? dayKey(cursor) : "";
  const bookable = useMemo(() => members.filter((m) => m.is_bookable), [members]);
  const lanes = bookable.filter((m) => !hidden.has(m.id));
  const opens = clinic?.opens_at ?? 8, closes = clinic?.closes_at ?? 18;
  const rangeKey = days.map(dayKey).join(",");

  const load = useCallback(async () => {
    if (!clinic || !days.length) return;
    const first = days[0], lastDay = days[days.length - 1];
    const from = zoned(first.y, first.m, first.d, 0, 0, tz).toISOString();
    const last = addDays(lastDay.y, lastDay.m, lastDay.d, 1);
    const to = zoned(last.y, last.m, last.d, 0, 0, tz).toISOString();
    const { data } = await db().from("cf_appointments").select("*, cf_patients(first_name, last_name)").gte("starts_at", from).lt("starts_at", to).order("starts_at");
    setAppts((data as Appointment[]) ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clinic, rangeKey, tz]);

  const loadPatients = useCallback(async () => {
    const { data } = await db().from("cf_patients").select("id, first_name, last_name, phone").order("last_name");
    setPatients((data as PatientLite[]) ?? []);
  }, []);

  useEffect(() => { setAppts(null); load(); }, [load]);
  useEffect(() => {
    if (!clinic) return;
    loadPatients();
    const ch = db().channel("appts").on("postgres_changes", { event: "*", schema: "public", table: "cf_appointments" }, () => load()).subscribe();
    return () => { db().removeChannel(ch); };
  }, [clinic, load, loadPatients]);

  // Start the day scrolled to an hour before now (or to opening time), once per visit.
  const scrolled = useRef(false);
  useEffect(() => {
    if (scrolled.current || !appts || !scrollRef.current) return;
    scrolled.current = true;
    const n = partsIn(new Date(), tz);
    const target = Math.max(0, (n.h - 1 - opens) * HOUR_PX);
    if (n.h > opens + 1 && n.h < closes) scrollRef.current.scrollTop = target;
  }, [appts, tz, opens, closes]);

  // Deep links: ?new=1[&patient=id] opens the booking form, ?a=id opens one appointment (on its day).
  const handled = useRef("");
  useEffect(() => {
    if (!clinic || !cursor) return;
    const a = params.get("a");
    const isNew = params.get("new") === "1";
    if (!a && !isNew) { handled.current = ""; return; }
    if (handled.current === params.toString()) return;
    handled.current = params.toString();
    router.replace("/schedule");
    if (isNew) {
      const today = partsIn(new Date(), tz);
      const nextSlot = Math.min(closes * 60 - 60, Math.max(opens * 60, Math.ceil((today.h * 60 + today.mi) / 30) * 30 + 30));
      const open = today.wd <= 5;
      setDraft({ day: dayKey(open ? today : workingDay(today)), minutes: open ? nextSlot : 9 * 60, practitioner_id: lanes[0]?.id ?? "", patient_id: params.get("patient") ?? undefined });
    }
    if (a) {
      db().from("cf_appointments").select("starts_at").eq("id", a).maybeSingle().then(({ data }) => {
        if (!data) return toast(W.gone, "bad");
        const p = partsIn(new Date(data.starts_at as string), tz);
        setCursor({ y: p.y, m: p.m, d: p.d });
        setSelected(a);
      });
    }
  }, [params, clinic, cursor, router, tz, opens, closes, lanes, toast]);

  const byDay = useMemo(() => {
    const map = new Map<string, Appointment[]>();
    for (const a of appts ?? []) {
      const k = dayKey(partsIn(new Date(a.starts_at), tz));
      map.set(k, [...(map.get(k) ?? []), a]);
    }
    return map;
  }, [appts, tz]);

  const memberById = useMemo(() => new Map(members.map((m) => [m.id, m])), [members]);
  const serviceById = useMemo(() => new Map(services.map((s) => [s.id, s])), [services]);
  const todayKey = dayKey(partsIn(new Date(), tz));
  const nowParts = partsIn(new Date(), tz);
  const nowMin = nowParts.h * 60 + nowParts.mi;
  const noon = (d: Day) => zoned(d.y, d.m, d.d, 12, 0, tz);

  const label = !cursor ? "" : view === "day"
    ? f.day(noon(cursor), { weekday: "long", month: "long", day: "numeric", year: "numeric" })
    : weekDays.length ? new Intl.DateTimeFormat(locale, { timeZone: tz, month: "short", day: "numeric", year: "numeric" }).formatRange(noon(weekDays[0]), noon(weekDays[weekDays.length - 1])) : "";

  const minutesOf = (iso: string) => { const p = partsIn(new Date(iso), tz); return p.h * 60 + p.mi; };
  const shift = (n: 1 | -1) => {
    if (!cursor) return;
    if (view === "week") return setCursor(addDays(cursor.y, cursor.m, cursor.d, 7 * n));
    const next = addDays(cursor.y, cursor.m, cursor.d, n);
    setCursor(workingDay(next, n));
  };
  const goToday = () => setCursor(workingDay(partsIn(new Date(), tz)));
  const newDraft = () => cursor && setDraft({ day: cursorKey, minutes: 9 * 60, practitioner_id: lanes[0]?.id ?? "" });

  useHotkeys([
    { keys: "c", label: W.hkNew, group: W.title, run: () => newDraft() },
    { keys: "n", label: W.hkNext, group: W.title, run: () => shift(1) },
    { keys: "p", label: W.hkPrev, group: W.title, run: () => shift(-1) },
    { keys: "t", label: W.hkToday, group: W.title, run: goToday },
    { keys: "d", label: W.hkDay, group: W.title, run: () => setView("day") },
    { keys: "w", label: W.hkWeek, group: W.title, run: () => setView("week") },
  ]);

  /* ---------- drag to reschedule: any time, any day of the week, any practitioner ---------- */
  function target(e: { clientX: number; clientY: number }, d: Drag, a: Appointment) {
    const dur = (new Date(a.ends_at).getTime() - new Date(a.starts_at).getTime()) / 60000;
    const grid = gridRef.current!;
    const top = grid.getBoundingClientRect().top;
    let min = Math.round((opens * 60 + ((e.clientY - d.grabDy - top) / HOUR_PX) * 60) / SNAP) * SNAP;
    min = Math.max(opens * 60, Math.min(closes * 60 - dur, min));
    // the lane under the pointer, found by its box, so it works the same left-to-right and right-to-left
    let day = d.day, lane = d.lane;
    for (const el of grid.querySelectorAll<HTMLElement>(".cal-lane")) {
      const r = el.getBoundingClientRect();
      if (r.width && e.clientX >= r.left && e.clientX < r.right) { day = Number(el.dataset.day); lane = el.dataset.lane!; break; }
    }
    return { min, day, lane, dur };
  }
  function onPointerDown(e: RPointerEvent<HTMLButtonElement>, a: Appointment, dayIdx: number) {
    if (e.button !== 0 || !gridRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const top = e.currentTarget.getBoundingClientRect().top;
    setDrag({ id: a.id, pointer: e.pointerId, x0: e.clientX, y0: e.clientY, grabDy: e.clientY - top, moved: false, day: dayIdx, lane: a.practitioner_id, min: minutesOf(a.starts_at) });
  }
  function onPointerMove(e: RPointerEvent<HTMLButtonElement>, a: Appointment) {
    if (!drag || drag.pointer !== e.pointerId) return;
    const moved = drag.moved || Math.abs(e.clientX - drag.x0) > 4 || Math.abs(e.clientY - drag.y0) > 4;
    if (!moved) return;
    const t = target(e, drag, a);
    if (moved !== drag.moved || t.min !== drag.min || t.day !== drag.day || t.lane !== drag.lane) setDrag({ ...drag, moved, min: t.min, day: t.day, lane: t.lane });
  }
  async function onPointerUp(e: RPointerEvent<HTMLButtonElement>, a: Appointment) {
    const d = drag;
    if (!d || d.pointer !== e.pointerId) return;
    setDrag(null);
    if (!d.moved) { setSelected(a.id); return; }
    const dur = (new Date(a.ends_at).getTime() - new Date(a.starts_at).getTime()) / 60000;
    const day = days[d.day];
    const start = zoned(day.y, day.m, day.d, Math.floor(d.min / 60), d.min % 60, tz);
    const lane = d.lane;
    if (start.getTime() === new Date(a.starts_at).getTime() && lane === a.practitioner_id) return;
    const end = new Date(start.getTime() + dur * 60000);
    const before = appts;
    setAppts((xs) => xs?.map((x) => (x.id === a.id ? { ...x, starts_at: start.toISOString(), ends_at: end.toISOString(), practitioner_id: lane } : x)) ?? null);
    const patch = { starts_at: start.toISOString(), ends_at: end.toISOString(), ...(lane !== a.practitioner_id ? { practitioner_id: lane } : {}) };
    const { error } = await db().from("cf_appointments").update(patch).eq("id", a.id);
    if (error) {
      setAppts(before);
      toast(friendlyError(error, { practitioner: memberById.get(lane)?.name }), "bad");
    } else {
      markDone("move");
      const when = { day: f.day(start, { weekday: "long", day: "numeric", month: "long" }), time: f.time(start) };
      toast(lane !== a.practitioner_id ? tx(W.movedTo, { ...when, who: memberById.get(lane)?.name ?? "" }) : tx(W.moved, when), "good");
    }
  }

  function onEmptyClick(e: React.MouseEvent, day: Day, lane: Member) {
    if (role === null) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const min = Math.floor((((e.clientY - rect.top) / HOUR_PX) * 60) / SNAP) * SNAP + opens * 60;
    setDraft({ day: dayKey(day), minutes: Math.min(min, closes * 60 - SNAP), practitioner_id: lane.id });
  }

  const sel = appts?.find((a) => a.id === selected) ?? null;
  const hours = Array.from({ length: closes - opens }, (_, i) => opens + i);
  const dragged = drag?.moved ? appts?.find((x) => x.id === drag.id) : undefined;
  const lw = 100 / Math.max(1, lanes.length);
  const dayView = view === "day";

  return (
    <div className="sched" data-view={view}>
      <header className="sched-bar">
        <div className="sched-title">
          <h1>{tx(W.title)}</h1>
          <p className="sched-label">{label}</p>
        </div>
        <div className="sched-nav">
          <div className="seg-mini" role="radiogroup" aria-label={tx(W.view)}>
            {(["day", "week"] as const).map((v) => <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)}>{tx(W[v])}</button>)}
          </div>
          <div className="date-nav">
            <button className="k-icon-btn" aria-label={tx(dayView ? W.prevDay : W.prevWeek)} title={`${tx(dayView ? W.prevDay : W.prevWeek)} (P)`} onClick={() => shift(-1)}><IconChevron dir="left" /></button>
            <Button size="sm" variant="secondary" onClick={goToday}>{tx(dayView ? W.today : W.thisWeek)}</Button>
            <button className="k-icon-btn" aria-label={tx(dayView ? W.nextDay : W.nextWeek)} title={`${tx(dayView ? W.nextDay : W.nextWeek)} (N)`} onClick={() => shift(1)}><IconChevron /></button>
          </div>
          <Button variant="primary" onClick={newDraft}><IconPlus />{tx(W.newAppt)}</Button>
        </div>
      </header>

      <div className="sched-tools">
        <div className="lane-filter" role="group" aria-label={tx(W.showPrac)}>
          {bookable.map((m) => (
            <label key={m.id} className="lane-chip" style={{ ["--c" as string]: laneColor(m, members) }}>
              <input type="checkbox" checked={!hidden.has(m.id)} onChange={() => setHidden((h) => { const n = new Set(h); if (n.has(m.id)) n.delete(m.id); else if (lanes.length > 1) n.add(m.id); return n; })} />
              <span>{m.name}</span>
            </label>
          ))}
        </div>
        {!dayView && (
          <div className="day-tabs" role="tablist" aria-label={tx(W.dayTabs)}>
            {weekDays.map((d) => (
              <button key={dayKey(d)} role="tab" aria-selected={cursorKey === dayKey(d)} onClick={() => setCursor(d)} data-today={dayKey(d) === todayKey || undefined}>
                {f.day(noon(d), { weekday: "short" })}<b>{f.num(d.d)}</b>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="cal k-panel" data-dragging={drag?.moved || undefined}>
        <div className="cal-scroll" ref={scrollRef}>
          <div className="cal-head" style={{ ["--cols" as string]: dayView ? lanes.length : days.length }}>
            <span className="cal-corner" aria-hidden />
            {dayView
              ? lanes.map((m) => {
                const n = (byDay.get(cursorKey) ?? []).filter((a) => a.practitioner_id === m.id && a.status !== "cancelled").length;
                return (
                  <div key={m.id} className="cal-head-lane" style={{ ["--c" as string]: laneColor(m, members) }}>
                    <span className="lane-av" aria-hidden>{m.name.replace(/^Dr\.?\s+/, "").split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    <span><b>{m.name}</b><small>{tx(W.booked, { n })}</small></span>
                  </div>
                );
              })
              : days.map((d) => (
                <div key={dayKey(d)} className="cal-head-day" data-today={dayKey(d) === todayKey || undefined} data-mobile-hidden={dayKey(d) !== cursorKey || undefined}>
                  <b>{f.num(d.d)}</b>
                  <span>{f.day(noon(d), { weekday: "short" })}</span>
                  <small>{tx(W.booked, { n: (byDay.get(dayKey(d)) ?? []).filter((a) => a.status !== "cancelled" && !hidden.has(a.practitioner_id)).length })}</small>
                </div>
              ))}
          </div>
          <div className="cal-body">
            <div className="cal-gutter" style={{ height: hours.length * HOUR_PX }} aria-hidden>
              {hours.map((h) => <span key={h} style={{ top: (h - opens) * HOUR_PX }}>{fmtMinutes(h * 60, locale)}</span>)}
            </div>
            <div className="cal-grid" ref={gridRef} style={{ height: hours.length * HOUR_PX, ["--cols" as string]: days.length, ["--hour" as string]: `${HOUR_PX}px` }}>
              {days.map((d, di) => {
                const list = (byDay.get(dayKey(d)) ?? []).filter((a) => !hidden.has(a.practitioner_id));
                const isToday = dayKey(d) === todayKey;
                return (
                  <div key={dayKey(d)} className="cal-day" data-today={isToday || undefined} data-mobile-hidden={!dayView && dayKey(d) !== cursorKey || undefined}>
                    {lanes.map((lane) => (
                      <div key={lane.id} className="cal-lane" data-day={di} data-lane={lane.id} style={{ ["--c" as string]: laneColor(lane, members) }} data-target={drag?.moved && drag.day === di && drag.lane === lane.id || undefined}
                        onClick={(e) => onEmptyClick(e, d, lane)} title={tx(W.bookWith, { who: lane.name })} />
                    ))}
                    {isToday && nowMin > opens * 60 && nowMin < closes * 60 && (
                      <div className="now-line" style={{ top: ((nowMin - opens * 60) / 60) * HOUR_PX }} aria-hidden><span>{f.time(new Date())}</span></div>
                    )}
                    {list.map((a) => {
                      const laneIdx = lanes.findIndex((l) => l.id === a.practitioner_id);
                      if (laneIdx < 0) return null;
                      return (
                        <EventBlock
                          key={a.id} a={a} laneIdx={laneIdx} lw={lw} top={((minutesOf(a.starts_at) - opens * 60) / 60) * HOUR_PX}
                          color={laneColor(memberById.get(a.practitioner_id), members)} svc={serviceById.get(a.service_id)?.name} prac={memberById.get(a.practitioner_id)?.name ?? ""}
                          source={drag?.moved && drag.id === a.id} selected={a.id === selected}
                          onPointerDown={(e) => onPointerDown(e, a, di)} onPointerMove={(e) => onPointerMove(e, a)} onPointerUp={(e) => onPointerUp(e, a)} onPointerCancel={() => setDrag(null)}
                          onOpen={() => setSelected(a.id)}
                        />
                      );
                    })}
                    {dragged && drag && drag.day === di && (() => {
                      const li = lanes.findIndex((l) => l.id === drag.lane);
                      if (li < 0) return null;
                      return (
                        <EventBlock
                          ghost a={dragged} laneIdx={li} lw={lw} top={((drag.min - opens * 60) / 60) * HOUR_PX}
                          color={laneColor(memberById.get(drag.lane), members)} svc={serviceById.get(dragged.service_id)?.name} prac={memberById.get(drag.lane)?.name ?? ""}
                          timeOverride={fmtMinutes(drag.min, locale)}
                        />
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {!appts && <div className="cal-loading" aria-label={tx(W.loading)}><span className="k-spin" /></div>}
      </div>
      <p className="hint">{f.rich(W.hint, { c: <kbd>C</kbd>, n: <kbd>N</kbd>, p: <kbd>P</kbd>, d: <kbd>D</kbd>, w: <kbd>W</kbd> })}</p>

      {sel && (
        <ApptDrawer
          key={sel.id} a={sel} onClose={() => setSelected(null)} onChanged={load}
          practitioner={memberById.get(sel.practitioner_id)} serviceName={serviceById.get(sel.service_id)?.name ?? ""}
          price={serviceById.get(sel.service_id)?.price_cents ?? 0}
        />
      )}
      {draft && (
        <NewAppt
          draft={draft} patients={patients} onClose={() => setDraft(null)} onPatientAdded={loadPatients}
          onCreated={(d) => {
            setDraft(null);
            const p = partsIn(d, tz);
            const k = dayKey(p);
            if (days.some((x) => dayKey(x) === k)) load(); else setCursor({ y: p.y, m: p.m, d: p.d });
            toast(tx(W.bookedFor, { day: f.day(d, { weekday: "long", day: "numeric", month: "long" }), time: f.time(d) }), "good");
          }}
        />
      )}
    </div>
  );
}

/* ---------- one appointment on the grid: a paper tab with the practitioner's colour on its start edge ---------- */
function EventBlock({ a, laneIdx, lw, top, color, svc, prac, ghost, source, selected, timeOverride, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onOpen }: {
  a: Appointment; laneIdx: number; lw: number; top: number; color: string; svc?: string; prac: string; ghost?: boolean; source?: boolean; selected?: boolean; timeOverride?: string;
  onPointerDown?: (e: RPointerEvent<HTMLButtonElement>) => void; onPointerMove?: (e: RPointerEvent<HTMLButtonElement>) => void; onPointerUp?: (e: RPointerEvent<HTMLButtonElement>) => void; onPointerCancel?: () => void; onOpen?: () => void;
}) {
  const f = useClinicFormat();
  const h = ((new Date(a.ends_at).getTime() - new Date(a.starts_at).getTime()) / 3_600_000) * HOUR_PX;
  const style: CSSProperties = {
    top, height: Math.max(h - 3, 20), insetInlineStart: `calc(${laneIdx * lw}% + 3px)`, width: `calc(${lw}% - 6px)`,
    ["--c" as string]: color,
  };
  const time = timeOverride ?? f.time(a.starts_at);
  const content = (
    <>
      <span className="ev-time">{time}</span>
      <bdi className="ev-name">{fullName(a.cf_patients)}</bdi>
      {h > 60 && <span className="ev-svc">{f.svc(svc)}</span>}
      {a.status === "completed" && <span className="ev-flag ev-flag-done" aria-hidden />}
      {a.status === "arrived" && <span className="ev-flag ev-flag-here" aria-hidden />}
    </>
  );
  if (ghost) return <span className={`ev ev-${a.status} ev-ghost`} data-short={h < 46 || undefined} style={style} aria-hidden>{content}</span>;
  return (
    <button
      type="button"
      className={`ev ev-${a.status}`}
      data-source={source || undefined}
      data-selected={selected || undefined}
      data-short={h < 46 || undefined}
      style={style}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen?.(); } }}
      aria-label={f.tx(W.ariaAppt, { who: fullName(a.cf_patients), svc: f.svc(svc), time, prac, status: f.status(a.status) })}
    >
      {content}
    </button>
  );
}

/* ---------- appointment drawer ---------- */
const D = {
  details: { en: "Appointment details", fr: "Détails du rendez-vous", ar: "تفاصيل الموعد", da: "التفاصيل ديال الموعد" },
  close: { en: "Close", fr: "Fermer", ar: "إغلاق", da: "سدّ" },
  with: { en: "{svc} with {who}", fr: "{svc} avec {who}", ar: "{svc} مع {who}", da: "{svc} مع {who}" },
  when: { en: "When", fr: "Quand", ar: "الموعد", da: "إمتا" },
  whenValue: { en: "{day}, {from} to {to}", fr: "{day}, de {from} à {to}", ar: "{day}، من {from} إلى {to}", da: "{day}، من {from} حتى ل {to}" },
  status: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  price: { en: "Price", fr: "Tarif", ar: "السعر", da: "الثمن" },
  deskNote: { en: "Front desk note", fr: "Note de l’accueil", ar: "ملاحظة الاستقبال", da: "ملاحظة ديال الاستقبال" },
  noShow: { en: "No-show", fr: "Absent", ar: "لم يحضر", da: "ما جاش" },
  cancel: { en: "Cancel appointment", fr: "Annuler le rendez-vous", ar: "إلغاء الموعد", da: "لغي الموعد" },
  billing: { en: "Billing", fr: "Facturation", ar: "الفوترة", da: "الفاكتورة" },
  invoiced: { en: "Invoiced.", fr: "Facturé.", ar: "صدرت الفاتورة.", da: "تفوترات." },
  openInvoice: { en: "Open the invoice", fr: "Ouvrir la facture", ar: "افتح الفاتورة", da: "حلّ الفاكتورة" },
  createFor: { en: "Create invoice for {sum}", fr: "Facturer {sum}", ar: "إنشاء فاتورة بمبلغ {sum}", da: "صايب فاكتورة ب {sum}" },
  created: { en: "Invoice {n} created", fr: "Facture {n} créée", ar: "أُنشئت الفاتورة {n}", da: "تصايبات الفاكتورة {n}" },
  notCreated: { en: "The invoice was not created.", fr: "La facture n’a pas été créée.", ar: "لم تُنشأ الفاتورة.", da: "الفاكتورة ما تصايباتش." },
  notes: { en: "Clinical notes", fr: "Notes cliniques", ar: "الملاحظات السريرية", da: "الملاحظات الطبية" },
  locked: { en: "Clinical notes are only visible to practitioners and the owner. Your role is front desk.", fr: "Les notes cliniques ne sont visibles que par les praticiens et le titulaire. Votre rôle est accueil.", ar: "الملاحظات السريرية مرئية للمعالجين والمالك فقط، ودورك هو الاستقبال.", da: "الملاحظات الطبية كيشوفوهم غير المعالجين ومول العيادة، والدور ديالك هو الاستقبال." },
  noNotes: { en: "No notes for this session yet.", fr: "Aucune note pour cette séance.", ar: "لا ملاحظات لهذه الجلسة بعد.", da: "مازال ما كاين حتى ملاحظة على هاد الحصة." },
  addNote: { en: "Add a clinical note", fr: "Ajouter une note clinique", ar: "أضف ملاحظة سريرية", da: "زيد ملاحظة طبية" },
  soap: { en: "Subjective, objective, assessment, plan", fr: "Subjectif, objectif, analyse, plan", ar: "الشكوى، الفحص، التقييم، الخطة", da: "الشكوى، الفحص، التقييم، الخطة" },
  save: { en: "Save note", fr: "Enregistrer la note", ar: "حفظ الملاحظة", da: "سجّل الملاحظة" },
  saved: { en: "Note saved", fr: "Note enregistrée", ar: "حُفظت الملاحظة", da: "تسجلات الملاحظة" },
  at: { en: "{day} at {time}", fr: "{day} à {time}", ar: "{day} الساعة {time}", da: "{day} مع {time}" },
  private: { en: "Private: owner and practitioners", fr: "Privé : titulaire et praticiens", ar: "خاص: المالك والمعالجون", da: "خاص: مول العيادة والمعالجين" },
  openRecord: { en: "Open patient file", fr: "Ouvrir le dossier patient", ar: "افتح ملف المريض", da: "حلّ الملف ديال المريض" },
} satisfies Record<string, TxObj>;

function ApptDrawer({ a, onClose, onChanged, practitioner, serviceName, price }: {
  a: Appointment; onClose: () => void; onChanged: () => void; practitioner?: Member; serviceName: string; price: number;
}) {
  const { clinic, role, me, members } = useClinic();
  const f = useClinicFormat();
  const { tx } = f;
  const toast = useToast();
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [note, setNote] = useState("");
  const [invoiceId, setInvoiceId] = useState<string | null | undefined>(undefined);
  const [busy, setBusy] = useState<string | null>(null);
  const clinician = role === "owner" || role === "practitioner";
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    db().from("cf_invoices").select("id").eq("appointment_id", a.id).maybeSingle().then(({ data }) => setInvoiceId(data?.id ?? null));
    if (clinician) db().from("cf_clinical_notes").select("*").eq("appointment_id", a.id).order("created_at").then(({ data }) => setNotes((data as Note[]) ?? []));
  }, [a.id, clinician]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function setStatus(to: ApptStatus) {
    setBusy(to);
    const err = await setApptStatus(a.id, to);
    setBusy(null);
    if (err) return toast(err, "bad");
    toast(`${fullName(a.cf_patients)}: ${tx(STATUS_DONE_TX[to])}`, "good");
    onChanged();
  }
  async function createInvoice() {
    if (!clinic) return;
    setBusy("invoice");
    const { error, invoice } = await invoiceAppointment(a, clinic, { name: serviceName, price_cents: price });
    setBusy(null);
    if (error || !invoice) return toast(error ?? D.notCreated, "bad");
    setInvoiceId(invoice.id);
    toast(tx(D.created, { n: invoice.number }), "good");
  }
  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!clinic || !note.trim()) return;
    setBusy("note");
    const { data, error } = await db().from("cf_clinical_notes").insert({ clinic_id: clinic.id, patient_id: a.patient_id, appointment_id: a.id, author_id: me?.id, body: note.trim() }).select("*").single();
    setBusy(null);
    if (error) return toast(friendlyError(error), "bad");
    setNotes((n) => [...(n ?? []), data as Note]);
    setNote("");
    toast(D.saved, "good");
  }

  const start = new Date(a.starts_at), end = new Date(a.ends_at);
  const color = laneColor(practitioner, members);
  return (
    <>
      <div className="drawer-scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={tx(D.details)} ref={panel} tabIndex={-1} style={{ ["--c" as string]: color }}>
        <header className="drawer-head">
          <span className="drawer-av" aria-hidden>{initialsOf(a.cf_patients)}</span>
          <div>
            <h2>{fullName(a.cf_patients)}</h2>
            <p>{tx(D.with, { svc: f.svc(serviceName), who: practitioner?.name ?? "" })}</p>
          </div>
          <button className="k-icon-btn" onClick={onClose} aria-label={tx(D.close)}><IconX /></button>
        </header>
        <div className="drawer-body">
          <dl className="facts">
            <dt>{tx(D.when)}</dt><dd>{tx(D.whenValue, { day: f.day(start, { weekday: "long", month: "long", day: "numeric" }), from: f.time(start), to: f.time(end) })}</dd>
            <dt>{tx(D.status)}</dt><dd><Badge tone={STATUS_TONE[a.status]}>{f.status(a.status)}</Badge></dd>
            <dt>{tx(D.price)}</dt><dd className="tnum">{f.cents(price)}</dd>
            {a.note && (<><dt>{tx(D.deskNote)}</dt><dd>{a.note}</dd></>)}
          </dl>
          <div className="drawer-actions">
            {(NEXT[a.status] ?? []).map((n) => <Button key={n.to} size="sm" variant={n.to === "completed" ? "primary" : "secondary"} busy={busy === n.to} onClick={() => setStatus(n.to)}>{tx(n.label)}</Button>)}
            {(a.status === "booked" || a.status === "confirmed") && <Button size="sm" variant="ghost" busy={busy === "no_show"} onClick={() => setStatus("no_show")}>{tx(D.noShow)}</Button>}
            {(a.status === "booked" || a.status === "confirmed") && <Button size="sm" variant="danger" busy={busy === "cancelled"} onClick={() => setStatus("cancelled")}>{tx(D.cancel)}</Button>}
          </div>

          {a.status === "completed" && (
            <section className="drawer-sec">
              <h3>{tx(D.billing)}</h3>
              {invoiceId === undefined ? null : invoiceId ? (
                <p>{tx(D.invoiced)} <Link href={`/invoices?i=${invoiceId}`}>{tx(D.openInvoice)}</Link></p>
              ) : (
                <Button size="sm" variant="primary" busy={busy === "invoice"} onClick={createInvoice}>{tx(D.createFor, { sum: f.cents(price) })}</Button>
              )}
            </section>
          )}

          <section className="drawer-sec">
            <h3>{tx(D.notes)}</h3>
            {!clinician ? (
              <p className="locked"><IconLock /> {tx(D.locked)}</p>
            ) : (
              <>
                <p className="private-line"><IconLock />{tx(D.private)}</p>
                {notes?.length ? (
                  <ul className="notes">{notes.map((n) => <li key={n.id}><p>{noteText(n.body, f.lang)}</p><time>{tx(D.at, { day: f.day(n.created_at), time: f.time(n.created_at) })}</time></li>)}</ul>
                ) : notes ? <p className="muted">{tx(D.noNotes)}</p> : null}
                <form onSubmit={addNote} className="note-form">
                  <label className="sr-only" htmlFor="note">{tx(D.addNote)}</label>
                  <textarea id="note" className="k-textarea" rows={3} maxLength={8000} placeholder={tx(D.soap)} value={note} onChange={(e) => setNote(e.target.value)} />
                  <Button size="sm" type="submit" busy={busy === "note"} disabled={!note.trim()}>{tx(D.save)}</Button>
                </form>
              </>
            )}
          </section>
          <p className="drawer-foot"><Link href={`/patients?p=${a.patient_id}`}>{tx(D.openRecord)}</Link></p>
        </div>
      </aside>
    </>
  );
}

/* ---------- patient picker with search and quick add ---------- */
const PP = {
  search: { en: "Search by name or phone", fr: "Chercher par nom ou téléphone", ar: "ابحث بالاسم أو الهاتف", da: "قلّب بالسمية ولا التيليفون" },
  none: { en: "No patient matches “{q}”.", fr: "Aucun patient ne correspond à « {q} ».", ar: "لا يوجد مريض يطابق «{q}».", da: "حتى مريض ما كيتطابق مع «{q}»." },
  addNamed: { en: "Add “{q}” as a new patient", fr: "Ajouter « {q} » comme nouveau patient", ar: "أضف «{q}» كمريض جديد", da: "زيد «{q}» كمريض جديد" },
  add: { en: "Add a new patient", fr: "Ajouter un nouveau patient", ar: "أضف مريضًا جديدًا", da: "زيد مريض جديد" },
} satisfies Record<string, TxObj>;

function PatientPicker({ patients, value, onChange, onNew }: { patients: PatientLite[]; value: string; onChange: (id: string) => void; onNew: (name: string) => void }) {
  const { tx } = useClinicFormat();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const sel = patients.find((p) => p.id === value);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return patients.filter((p) => !s || `${p.first_name} ${p.last_name} ${p.phone ?? ""}`.toLowerCase().includes(s)).slice(0, 8);
  }, [patients, q]);
  const choose = (p: PatientLite) => { onChange(p.id); setOpen(false); setQ(""); };
  const total = list.length + 1;
  return (
    <div className="pp">
      <input
        className="k-input" role="combobox" aria-expanded={open} aria-controls="pp-list" aria-autocomplete="list" autoComplete="off"
        placeholder={tx(PP.search)} value={open ? q : sel ? `${sel.first_name} ${sel.last_name}` : ""}
        onClick={() => { if (!open) { setOpen(true); setQ(""); setHi(0); } }}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setHi(0); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); if (!open) { setOpen(true); setQ(""); setHi(0); } else setHi((h) => Math.min(total - 1, h + 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
          if (e.key === "Enter" && open) { e.preventDefault(); if (hi < list.length) choose(list[hi]); else { onNew(q); setOpen(false); } }
          if (e.key === "Escape" && open) { e.stopPropagation(); e.preventDefault(); setOpen(false); }
        }}
      />
      {open && (
        <ul className="pp-list" id="pp-list" role="listbox">
          {list.map((p, i) => (
            <li key={p.id} role="option" aria-selected={i === hi} onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); choose(p); }}>
              <strong>{p.last_name}, {p.first_name}</strong>{p.phone && <small dir="ltr">{p.phone}</small>}
            </li>
          ))}
          {!list.length && <li className="pp-empty" role="presentation">{tx(PP.none, { q })}</li>}
          <li role="option" aria-selected={hi === list.length} className="pp-new" onMouseEnter={() => setHi(list.length)} onMouseDown={(e) => { e.preventDefault(); onNew(q); setOpen(false); }}>
            <IconPlus /> {q.trim() ? tx(PP.addNamed, { q: q.trim() }) : tx(PP.add)}
          </li>
        </ul>
      )}
    </div>
  );
}

/* ---------- new appointment ---------- */
const N = {
  title: { en: "New appointment", fr: "Nouveau rendez-vous", ar: "موعد جديد", da: "موعد جديد" },
  cancel: { en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "لغي" },
  addAndBook: { en: "Add patient and book", fr: "Ajouter le patient et réserver", ar: "أضف المريض واحجز", da: "زيد المريض وحجز" },
  book: { en: "Book appointment", fr: "Réserver", ar: "احجز الموعد", da: "حجز الموعد" },
  newPatient: { en: "New patient", fr: "Nouveau patient", ar: "مريض جديد", da: "مريض جديد" },
  first: { en: "First name", fr: "Prénom", ar: "الاسم", da: "السمية" },
  last: { en: "Last name", fr: "Nom", ar: "اسم العائلة", da: "الكنية" },
  phone: { en: "Phone (optional)", fr: "Téléphone (facultatif)", ar: "الهاتف (اختياري)", da: "التيليفون (إلا بغيتي)" },
  existing: { en: "Choose an existing patient instead", fr: "Choisir plutôt un patient existant", ar: "اختر مريضًا موجودًا بدلًا من ذلك", da: "ختار شي مريض كاين عوض هادشي" },
  patient: { en: "Patient", fr: "Patient", ar: "المريض", da: "المريض" },
  service: { en: "Service", fr: "Prestation", ar: "الخدمة", da: "الخدمة" },
  with: { en: "With", fr: "Avec", ar: "مع", da: "مع" },
  date: { en: "Date", fr: "Date", ar: "التاريخ", da: "التاريخ" },
  start: { en: "Start time", fr: "Heure de début", ar: "وقت البدء", da: "الوقت ديال البداية" },
  min: { en: "{n} min", fr: "{n} min", ar: "{n} د", da: "{n} د" },
  note: { en: "Note for the front desk (optional)", fr: "Note pour l’accueil (facultatif)", ar: "ملاحظة للاستقبال (اختياري)", da: "ملاحظة للاستقبال (إلا بغيتي)" },
  notePh: { en: "Prefers morning reminders", fr: "Préfère les rappels le matin", ar: "يفضّل التذكير صباحًا", da: "كيبغي يتفكّر ف الصباح" },
  ends: { en: "Ends at {time}. Price {price}.", fr: "Se termine à {time}. Tarif {price}.", ar: "ينتهي الساعة {time}. السعر {price}.", da: "كيسالي مع {time}. الثمن {price}." },
  late: { en: "That session would end after closing time. Pick an earlier slot.", fr: "Cette séance finirait après la fermeture. Choisissez un créneau plus tôt.", ar: "ستنتهي هذه الجلسة بعد وقت الإغلاق. اختر وقتًا أبكر.", da: "هاد الحصة غادي تسالي من بعد ما تسد العيادة. ختار وقت بكري." },
  weekend: { en: "The clinic is closed at weekends. Pick a weekday.", fr: "Le cabinet est fermé le week-end. Choisissez un jour de semaine.", ar: "العيادة مغلقة في عطلة نهاية الأسبوع. اختر يومًا من أيام الأسبوع.", da: "العيادة مسدودة ف الويكاند. ختار نهار من السيمانة." },
} satisfies Record<string, TxObj>;

function NewAppt({ draft, patients, onClose, onCreated, onPatientAdded }: {
  draft: Draft; patients: PatientLite[]; onClose: () => void; onCreated: (start: Date) => void; onPatientAdded: () => void;
}) {
  const { clinic, members, services } = useClinic();
  const f = useClinicFormat();
  const { tx, tz, locale } = f;
  const toast = useToast();
  const bookable = members.filter((m) => m.is_bookable);
  const [patient, setPatient] = useState(draft.patient_id ?? "");
  const [fresh, setFresh] = useState<{ first: string; last: string; phone: string } | null>(null);
  const freshBox = useRef<HTMLFieldSetElement>(null);
  const freshOpen = !!fresh;
  useEffect(() => {
    if (!freshOpen) return;
    const inputs = freshBox.current?.querySelectorAll<HTMLInputElement>("input");
    (inputs?.[0]?.value ? inputs?.[1] : inputs?.[0])?.focus();
  }, [freshOpen]);
  const [service, setService] = useState(services.find((s) => s.active)?.id ?? "");
  const [prac, setPrac] = useState(draft.practitioner_id || bookable[0]?.id || "");
  const [day, setDay] = useState(draft.day);
  const [minutes, setMinutes] = useState(draft.minutes);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const opens = clinic?.opens_at ?? 8, closes = clinic?.closes_at ?? 18;
  const slots = Array.from({ length: ((closes - opens) * 60) / SNAP }, (_, i) => opens * 60 + i * SNAP);
  const svc = services.find((s) => s.id === service);
  const ready = (fresh ? !!fresh.first.trim() && !!fresh.last.trim() : !!patient) && !!service && !!prac;

  async function save() {
    if (!clinic || !svc || !ready) return;
    const [y, m, d] = day.split("-").map(Number);
    const start = zoned(y, m, d, Math.floor(minutes / 60), minutes % 60, tz);
    const end = new Date(start.getTime() + svc.duration_min * 60000);
    if (minutes + svc.duration_min > closes * 60) return toast(N.late, "bad");
    const wd = partsIn(start, tz).wd;
    if (wd > 5) return toast(N.weekend, "bad");
    setBusy(true);
    let patientId = patient;
    if (fresh) {
      const { data, error } = await db().from("cf_patients").insert({ clinic_id: clinic.id, first_name: fresh.first.trim(), last_name: fresh.last.trim(), phone: fresh.phone.trim() || null }).select("id").single();
      if (error || !data) { setBusy(false); return toast(friendlyError(error), "bad"); }
      patientId = data.id as string;
      onPatientAdded();
    }
    const { error } = await db().from("cf_appointments").insert({
      clinic_id: clinic.id, patient_id: patientId, practitioner_id: prac, service_id: service,
      starts_at: start.toISOString(), ends_at: end.toISOString(), status: "booked", note: note.trim() || null,
    });
    setBusy(false);
    if (error) {
      if (fresh) { setFresh(null); setPatient(patientId); }
      return toast(friendlyError(error, { practitioner: members.find((x) => x.id === prac)?.name }), "bad");
    }
    onCreated(start);
  }

  return (
    <Modal open onClose={onClose} title={N.title} footer={<><Button variant="ghost" onClick={onClose}>{tx(N.cancel)}</Button><Button variant="primary" busy={busy} onClick={save} disabled={!ready}>{tx(fresh ? N.addAndBook : N.book)}</Button></>}>
      {fresh ? (
        <fieldset className="pp-fresh" ref={freshBox}>
          <legend className="k-field-label">{tx(N.newPatient)}</legend>
          <div className="form-row">
            <Field label={N.first}><input className="k-input" data-autofocus maxLength={80} value={fresh.first} onChange={(e) => setFresh({ ...fresh, first: e.target.value })} /></Field>
            <Field label={N.last}><input className="k-input" maxLength={80} value={fresh.last} onChange={(e) => setFresh({ ...fresh, last: e.target.value })} /></Field>
          </div>
          <Field label={N.phone}><input className="k-input" type="tel" dir="ltr" value={fresh.phone} onChange={(e) => setFresh({ ...fresh, phone: e.target.value })} /></Field>
          <button type="button" className="k-link" onClick={() => setFresh(null)}>{tx(N.existing)}</button>
        </fieldset>
      ) : (
        <Field label={N.patient}>
          <PatientPicker patients={patients} value={patient} onChange={setPatient} onNew={(name) => { const [first = "", ...rest] = name.trim().split(/\s+/); setFresh({ first, last: rest.join(" "), phone: "" }); }} />
        </Field>
      )}
      <div className="form-row">
        <Field label={N.service}>
          <select className="k-select" value={service} onChange={(e) => setService(e.target.value)}>
            {services.filter((s) => s.active).map((s) => <option key={s.id} value={s.id}>{f.svc(s.name)} ({tx(N.min, { n: s.duration_min })})</option>)}
          </select>
        </Field>
        <Field label={N.with}>
          <select className="k-select" value={prac} onChange={(e) => setPrac(e.target.value)}>
            {bookable.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </Field>
      </div>
      <div className="form-row">
        <Field label={N.date}><input type="date" className="k-input" value={day} onChange={(e) => setDay(e.target.value)} /></Field>
        <Field label={N.start}>
          <select className="k-select" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {slots.map((s) => <option key={s} value={s}>{fmtMinutes(s, locale)}</option>)}
          </select>
        </Field>
      </div>
      <Field label={N.note}><input className="k-input" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder={tx(N.notePh)} /></Field>
      {svc && <p className="muted modal-note">{tx(N.ends, { time: fmtMinutes(minutes + svc.duration_min, locale), price: f.cents(svc.price_cents) })}</p>}
    </Modal>
  );
}
