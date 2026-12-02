"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import { BASE, PARTY_MAX, SERVICE, SLOTS, slotFree, type Res } from "./data";
import { guests } from "./QuickBook";
import { addDays, nyClock, slotPassed, type Clock } from "./service";
import { useReservations } from "./ui";

/** Seating choices, stored by key so a booking reads correctly in every language. */
const SEATING: Record<string, Tx> = {
  room: { en: "Dining room", fr: "Salle", ar: "قاعة الطعام", da: "الصالة" },
  window: { en: "By the window", fr: "Près de la fenêtre", ar: "بجانب النافذة", da: "حدا الشرجم" },
  terrace: { en: "Terrace (weather permitting)", fr: "Terrasse (si le temps le permet)", ar: "الشرفة (حسب الطقس)", da: "التيراس (إلا كان الجو مزيان)" },
};
const SEATS = Object.keys(SEATING);

export function Reservations() {
  const { t, date: fmt } = useI18n();
  const day = (s: string, o: Intl.DateTimeFormatOptions) => fmt(s, { ...o, timeZone: "UTC" });
  const nice = (s: string) => day(s, { weekday: "long", month: "long", day: "numeric" });
  const seat = (s: string) => (SEATING[s] ? t(SEATING[s]) : s);
  const [list, setList] = useReservations();
  const [clock, setClock] = useState<Clock | null>(null);
  const [party, setParty] = useState(2);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [seating, setSeating] = useState(SEATS[0]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Res | null>(null);

  // The book runs on the restaurant's clock. A choice made on the home page arrives in the query string.
  useEffect(() => {
    const c = nyClock();
    setClock(c);
    const q = new URLSearchParams(window.location.search);
    const p = Number(q.get("party"));
    const size = p >= 1 && p <= PARTY_MAX ? p : 2;
    setParty(size);
    const d = q.get("date") ?? "";
    const within = Array.from({ length: 21 }, (_, i) => addDays(c.date, i)).find((x) => x.date === d);
    if (!within || !SERVICE[within.day].length) return;
    setDate(d);
    const tm = q.get("time") ?? "";
    if (SLOTS.includes(tm) && slotFree(d, tm, size) && !slotPassed(c, d, tm)) setTime(tm);
  }, []);

  const cal = clock ? Array.from({ length: 21 }, (_, i) => addDays(clock.date, i)) : [];
  const open = (d: string, tm: string) => slotFree(d, tm, party) && !(clock && slotPassed(clock, d, tm));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !time) return setErr(t({ en: "Choose a date and a time.", fr: "Choisissez une date et une heure.", ar: "اختر تاريخًا ووقتًا.", da: "ختار النهار والساعة." }));
    if (!form.name.trim()) return setErr(t({ en: "Add the name for the booking.", fr: "Indiquez le nom de la réservation.", ar: "أضف الاسم الخاص بالحجز.", da: "زيد السمية ديال الحجز." }));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) return setErr(t({ en: "Add a valid email for the confirmation.", fr: "Indiquez un e-mail valide pour la confirmation.", ar: "أضف بريدًا إلكترونيًا صحيحًا لتلقّي التأكيد.", da: "زيد إيميل صحيح باش يوصلك التأكيد." }));
    if (!/^[\d\s()+-]{7,}$/.test(form.phone)) return setErr(t({ en: "Add a phone number in case we need to reach you.", fr: "Indiquez un numéro de téléphone au cas où nous devrions vous joindre.", ar: "أضف رقم هاتف في حال احتجنا إلى التواصل معك.", da: "زيد نمرة التيليفون إلا احتاجينا نتاصلو بيك." }));
    const r: Res = { id: uid().toUpperCase(), party, date, time, seating, ...form };
    setList((x) => [...x, r]);
    setDone(r); setErr("");
  }

  if (done) {
    const first = done.name.split(" ")[0];
    const email = <bdi dir="ltr">{done.email}</bdi>;
    const ref = <b dir="ltr">{done.id}</b>;
    return (
      <section className="oe-section oe-res-done" role="status">
        <p className="oe-script">{t({ en: `see you soon, ${first}`, fr: `à bientôt, ${first}`, ar: `نراك قريبًا يا ${first}`, da: `نشوفوك قريب، ${first}` })}</p>
        <h2>{nice(done.date)}<br />{t({ en: "at", fr: "à", ar: "الساعة", da: "مع" })} {done.time}</h2>
        <p className="oe-lead">{t({
          en: <>Table for {done.party} · {seat(done.seating)}. A confirmation is on its way to {email}. Booking reference {ref}.</>,
          fr: <>Table pour {done.party} · {seat(done.seating)}. Une confirmation part vers {email}. Référence de réservation {ref}.</>,
          ar: <>عدد الأشخاص: {done.party} · {seat(done.seating)}. التأكيد في طريقه إلى {email}. مرجع الحجز {ref}.</>,
          da: <>طابلة ديال {done.party} · {seat(done.seating)}. التأكيد غادي يوصلك ف {email}. المرجع ديال الحجز {ref}.</>,
        })}</p>
        <div className="oe-cta"><button className="oe-btn" onClick={() => { setDone(null); setDate(null); setTime(null); }}>{t({ en: "Make another booking", fr: "Faire une autre réservation", ar: "احجز مرة أخرى", da: "دير حجز آخر" })}</button><Link className="oe-btn oe-btn-ghost" href={`${BASE}/menu`}>{t({ en: "Browse the menu", fr: "Voir la carte", ar: "تصفّح القائمة", da: "شوف المنيو" })}</Link></div>
      </section>
    );
  }

  const upcoming = [...list].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const full = date !== null && SLOTS.every((tm) => !open(date, tm));
  return (
    <section className="oe-section oe-res">
      <form className="oe-res-form" onSubmit={submit} noValidate>
        <div className="oe-step">
          <h2><span>1</span> {t({ en: "Party", fr: "Couverts", ar: "عدد الأشخاص", da: "شحال من واحد" })}</h2>
          <div className="oe-party" role="radiogroup" aria-label={t({ en: "Guests", fr: "Personnes", ar: "الأشخاص", da: "الناس" })}>{Array.from({ length: PARTY_MAX }, (_, i) => i + 1).map((n) => <button type="button" role="radio" key={n} aria-checked={party === n} onClick={() => { setParty(n); if (date && time && !slotFree(date, time, n)) setTime(null); }}>{n}</button>)}</div>
          <p className="oe-muted oe-small">{t({
            en: <>Nine or more? <Link href={`${BASE}/private-dining`}>Take the wine room</Link>.</>,
            fr: <>Neuf ou plus ? <Link href={`${BASE}/private-dining`}>Prenez la salle des vins</Link>.</>,
            ar: <>تسعة أشخاص أو أكثر؟ <Link href={`${BASE}/private-dining`}>احجزوا قاعة النبيذ</Link>.</>,
            da: <>تسعة ولا كثر؟ <Link href={`${BASE}/private-dining`}>خوذو قاعة النبيذ</Link>.</>,
          })}</p>
        </div>
        <div className="oe-step">
          <h2><span>2</span> {t({ en: "Date", fr: "Date", ar: "التاريخ", da: "النهار" })}</h2>
          <div className="oe-cal" role="radiogroup" aria-label={t({ en: "Date", fr: "Date", ar: "التاريخ", da: "النهار" })} aria-busy={!clock}>
            {cal.map((d, i) => { const closed = !SERVICE[d.day].length; return (
              <button type="button" role="radio" key={d.date} aria-checked={date === d.date} disabled={closed} onClick={() => { setDate(d.date); setErr(""); if (time && !open(d.date, time)) setTime(null); }}>
                <small>{i === 0 ? t({ en: "Today", fr: "Auj.", ar: "اليوم", da: "اليوم" }) : day(d.date, { weekday: "short" })}</small><b>{day(d.date, { day: "numeric" })}</b><small>{closed ? t({ en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" }) : day(d.date, { month: "short" })}</small>
              </button>
            ); })}
            {!clock && Array.from({ length: 21 }, (_, i) => <span key={i} className="oe-cal-ghost" aria-hidden="true" />)}
          </div>
        </div>
        {date && (
          <div className="oe-step">
            <h2><span>3</span> {t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الساعة" })}</h2>
            {full && <p className="oe-muted">{t({
              en: `That evening is full for ${party === 1 ? "one" : `a party of ${party}`}. Try another date, or come early for a counter seat.`,
              fr: `Cette soirée est complète pour ${guests(t, party)}. Essayez une autre date, ou venez tôt pour une place au comptoir.`,
              ar: `هذا المساء محجوز بالكامل لهذا العدد (${guests(t, party)}). جرّب تاريخًا آخر، أو تعال مبكرًا لتحظى بمقعد على الكونتوار.`,
              da: `هاد العشية عامرة لـ${guests(t, party)}. جرّب نهار آخر، ولا أجي بكري باش تلقى بلاصة ف الكونتوار.`,
            })}</p>}
            <div className="oe-times" role="radiogroup" aria-label={t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الساعة" })}>{SLOTS.map((tm) => { const ok = open(date, tm); return <button type="button" role="radio" key={tm} aria-checked={time === tm} disabled={!ok} onClick={() => { setTime(tm); setErr(""); }}>{tm}{!ok && <span className="oe-sr">{t({ en: " (not available)", fr: " (complet)", ar: " (غير متاح)", da: " (ما كايناش)" })}</span>}</button>; })}</div>
            <label htmlFor="oe-seat">{t({ en: "Seating", fr: "Placement", ar: "مكان الجلوس", da: "فين تجلس" })}</label>
            <select id="oe-seat" value={seating} onChange={(e) => setSeating(e.target.value)}>{SEATS.map((s) => <option key={s} value={s}>{t(SEATING[s])}</option>)}</select>
          </div>
        )}
        {date && time && (
          <div className="oe-step">
            <h2><span>4</span> {t({ en: "Your details", fr: "Vos coordonnées", ar: "بياناتك", da: "المعلومات ديالك" })}</h2>
            <div className="oe-two">
              <div><label htmlFor="r-n">{t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" })}</label><input id="r-n" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></div>
              <div><label htmlFor="r-p">{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</label><input id="r-p" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" /></div>
            </div>
            <label htmlFor="r-e">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label><input id="r-e" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
            <label htmlFor="r-note">{t({ en: "Occasion or requests (optional)", fr: "Occasion ou demandes (facultatif)", ar: "المناسبة أو الطلبات (اختياري)", da: "المناسبة ولا شي طلب (اختياري)" })}</label><input id="r-note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder={t({ en: "Birthday, high chair, allergies…", fr: "Anniversaire, chaise haute, allergies…", ar: "عيد ميلاد، كرسي أطفال، حساسية…", da: "عيد ميلاد، كرسي ديال الدراري، حساسية…" })} />
          </div>
        )}
        {err && <p className="oe-err" role="alert">{err}</p>}
        <button className="oe-btn" type="submit" disabled={!date || !time}>{date && time
          ? t({ en: `Reserve · ${day(date, { weekday: "short", month: "short", day: "numeric" })} at ${time}`, fr: `Réserver · ${day(date, { weekday: "short", month: "short", day: "numeric" })} à ${time}`, ar: `احجز · ${day(date, { weekday: "short", month: "short", day: "numeric" })} الساعة ${time}`, da: `حجز · ${day(date, { weekday: "short", month: "short", day: "numeric" })} مع ${time}` })
          : t({ en: "Choose a date and time", fr: "Choisissez une date et une heure", ar: "اختر التاريخ والوقت", da: "ختار النهار والساعة" })}</button>
      </form>
      <aside className="oe-res-side">
        <img src="/img/olive-ember/bar.webp" alt={t({ en: "Red wine being poured at the bar, shelves of bottles on an olive-green wall", fr: "Du vin rouge servi au bar, des étagères de bouteilles sur un mur vert olive", ar: "نبيذ أحمر يُسكب عند البار، ورفوف قوارير على جدار بلون الزيتون", da: "نبيذ حمر كيتصب ف البار، ورفوف ديال القراعي على حيط لونو زيتوني" })} width={928} height={1152} loading="lazy" decoding="async" />
        <h2>{t({ en: "Your reservations", fr: "Vos réservations", ar: "حجوزاتك", da: "الحجوزات ديالك" })}</h2>
        {upcoming.length === 0 ? <p className="oe-muted">{t({ en: "Nothing booked from this browser yet.", fr: "Aucune réservation depuis ce navigateur pour l’instant.", ar: "لا توجد حجوزات من هذا المتصفح بعد.", da: "مازال ما حجزتي والو من هاد البراوزر." })}</p> : (
          <ul className="oe-res-list">{upcoming.map((r) => (
            <li key={r.id}><span><b>{nice(r.date)}</b><small>{r.time} · {guests(t, r.party)} · {seat(r.seating)}</small></span><button type="button" className="oe-link" onClick={() => setList((x) => x.filter((y) => y.id !== r.id))}>{t({ en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "ألغي" })}</button></li>
          ))}</ul>
        )}
        <p className="oe-muted oe-small">{t({ en: "The six counter seats by the oven are never booked: they are kept for walk-ins every night.", fr: "Les six places au comptoir, face au four, ne se réservent jamais : elles sont gardées chaque soir pour les clients de passage.", ar: "مقاعد الكونتوار الستة قرب الفرن لا تُحجز أبدًا: نتركها كل ليلة لمن يأتي دون حجز.", da: "البلايص الستة ف الكونتوار حدا الفران عمرهم ما كيتحجزو: كنخليوهم كل ليلة للي جا بلا حجز." })}</p>
      </aside>
    </section>
  );
}
