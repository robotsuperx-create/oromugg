"use client";
import { useMemo, useState } from "react";
import Link from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { BASE, addDays, dow, guestsTx, roomById } from "./data";
import { Stepper, useBookings, useFmt, useToday } from "./ui";

type Supper = { id: string; date: string; sitting: string; guests: number; name: string; email: string; ref?: string; notes: string };
const SITTINGS = ["19:00", "20:30"];
const TABLES = 8;

function tablesTaken(date: string, sitting: string) {
  const n = (date.charCodeAt(9) * 11 + date.charCodeAt(8) * 5 + sitting.charCodeAt(1) * 3) % 9;
  return Math.min(TABLES, n);
}

export function SupperForm() {
  const { t, d: fd } = useFmt();
  const today = useToday();
  const [bookings] = useBookings();
  const [list, setList] = useDemoStore<Supper[]>("ah-suppers", []);
  const [date, setDate] = useState<string | null>(null);
  const [sitting, setSitting] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [form, setForm] = useState({ name: "", email: "", ref: "", notes: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Supper | null>(null);

  const days = useMemo(() => {
    if (!today) return [];
    return Array.from({ length: 21 }, (_, i) => addDays(today, i)).filter((d) => [0, 4, 5, 6].includes(dow(d)));
  }, [today]);
  const left = (d: string, s: string) => TABLES - tablesTaken(d, s) - list.filter((x) => x.date === d && x.sitting === s).length;
  const fail = (m: string) => { setErr(m); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!date) return fail(t({ en: "Choose an evening.", fr: "Choisissez un soir.", ar: "اختر أمسية.", da: "ختار عشية." }));
    if (left(date, sitting) <= 0) return fail(t({ en: "That sitting is full. Try the other one, or another evening.", fr: "Ce service est complet. Essayez l’autre, ou un autre soir.", ar: "هذا الموعد محجوز بالكامل. جرّب الموعد الآخر، أو أمسية أخرى.", da: "هاد الوقت عامر. جرّب الآخر، ولا شي عشية أخرى." }));
    if (!form.name.trim()) return fail(t({ en: "Add the name for the table.", fr: "Indiquez le nom pour la table.", ar: "أضف الاسم الذي تُحجز به الطاولة.", da: "زيد السمية اللي غادي تكون على الطبلة." }));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) return fail(t({ en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.com.", ar: `أدخل بريدًا إلكترونيًا صالحًا، مثل ${ltr("name@example.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.` }));
    const stay = form.ref.trim() ? bookings.find((b) => b.ref.toUpperCase() === form.ref.trim().toUpperCase() && b.status === "confirmed") : undefined;
    if (form.ref.trim() && !stay) return fail(t({ en: "We couldn't find that booking reference. Check your confirmation email.", fr: "Nous n’avons pas trouvé cette référence de réservation. Vérifiez votre e-mail de confirmation.", ar: "لم نعثر على مرجع الحجز هذا. راجع رسالة التأكيد.", da: "ما لقيناش هاد المرجع ديال الحجز. شوف الإيميل ديال التأكيد." }));
    if (dow(date) !== 0 && !(stay && stay.from <= date && date < stay.to)) {
      return fail(t({ en: "Thursday to Saturday, supper is for guests staying that night. Add your booking reference, or choose a Sunday.", fr: "Du jeudi au samedi, le souper est réservé aux hôtes qui dorment sur place ce soir-là. Ajoutez votre référence de réservation, ou choisissez un dimanche.", ar: "من الخميس إلى السبت، العشاء للنزلاء المقيمين تلك الليلة. أضف مرجع حجزك، أو اختر يوم أحد.", da: "من الخميس حتى للسبت، العشا غير للضياف اللي باتين ديك الليلة. زيد المرجع ديال الحجز ديالك، ولا ختار نهار الحد." }));
    }
    const s: Supper = { id: uid().toUpperCase(), date, sitting, guests, name: form.name, email: form.email, ref: stay?.ref, notes: form.notes };
    setList((x) => [...x, s]);
    setDone(s); setErr("");
  }

  if (!today) return <div className="ah-cal-skeleton" />;
  if (done) {
    const stay = done.ref ? bookings.find((b) => b.ref === done.ref) : undefined;
    const roomName = stay ? roomById(stay.room)?.name : undefined;
    const email = <bdi dir="ltr">{done.email}</bdi>;
    return (
      <div className="ah-supper-form ah-supper-done" role="status">
        <p className="ah-eyebrow">{t({ en: "Table reserved", fr: "Table réservée", ar: "تم حجز الطاولة", da: "الطبلة تحجزات" })} · <bdi dir="ltr">{done.id}</bdi></p>
        <h3>{t({ en: `${fd(done.date, { weekday: "long", month: "long", day: "numeric" })} at ${done.sitting}`, fr: `${fd(done.date, { weekday: "long", month: "long", day: "numeric" })} à ${done.sitting}`, ar: `${fd(done.date, { weekday: "long", month: "long", day: "numeric" })} الساعة ${done.sitting}`, da: `${fd(done.date, { weekday: "long", month: "long", day: "numeric" })} مع ${done.sitting}` })}</h3>
        <p>{t({
          en: <>A table for {done.guests} in the parlour.{roomName ? ` We've added it to your stay in ${roomName}.` : ""} We&apos;ll email {email} the menu a few days before.</>,
          fr: <>Une table pour {done.guests} dans le salon.{roomName ? ` Nous l’avons ajoutée à votre séjour en ${roomName}.` : ""} Nous enverrons le menu à {email} quelques jours avant.</>,
          ar: <>طاولة لـ{done.guests} في الصالون.{roomName ? ` أضفناها إلى إقامتك في ${roomName}.` : ""} سنرسل القائمة إلى {email} قبل بضعة أيام.</>,
          da: <>طبلة ل{done.guests} ف الصالون.{roomName ? ` زدناها للإقامة ديالك ف ${roomName}.` : ""} غادي نصيفطو المنيو ل {email} شي أيام قبل.</>,
        })}</p>
        <button type="button" className="ah-btn ah-btn-ghost" onClick={() => { setDone(null); setDate(null); }}>{t({ en: "Reserve another evening", fr: "Réserver un autre soir", ar: "احجز أمسية أخرى", da: "حجز عشية أخرى" })}</button>
      </div>
    );
  }
  const mine = list.filter((x) => x.date >= today).sort((a, b) => (a.date + a.sitting).localeCompare(b.date + b.sitting));
  const evening = t({ en: "Evening", fr: "Soir", ar: "الأمسية", da: "العشية" });
  const sittingL = t({ en: "Sitting", fr: "Service", ar: "الموعد", da: "الوقت" });
  const fullL = t({ en: "Full", fr: "Complet", ar: "محجوز", da: "عامر" });
  return (
    <form className="ah-supper-form" onSubmit={submit} noValidate>
      <h3>{t({ en: "Reserve supper", fr: "Réserver le souper", ar: "احجز العشاء", da: "حجز العشا" })}</h3>
      <p className="ah-label">{evening}</p>
      <div className="ah-chips ah-chips-days" role="radiogroup" aria-label={evening}>
        {days.map((d) => {
          const full = SITTINGS.every((s) => left(d, s) <= 0);
          return <button type="button" role="radio" key={d} aria-checked={date === d} disabled={full} onClick={() => { setDate(d); setErr(""); }}>{fd(d)}{dow(d) === 0 && <small>{t({ en: "Open to visitors", fr: "Ouvert aux visiteurs", ar: "مفتوح للزوار", da: "محلول للزوار" })}</small>}{full && <small>{fullL}</small>}</button>;
        })}
      </div>
      <p className="ah-label">{sittingL}</p>
      <div className="ah-chips" role="radiogroup" aria-label={sittingL}>
        {SITTINGS.map((s) => {
          const l = date ? left(date, s) : TABLES;
          return <button type="button" role="radio" key={s} aria-checked={sitting === s} disabled={l <= 0} onClick={() => setSitting(s)}>{s}{date && <small>{l <= 0 ? fullL : l <= 2 ? t({ en: `${l} table${l > 1 ? "s" : ""} left`, fr: `${l} table${l > 1 ? "s" : ""} restante${l > 1 ? "s" : ""}`, ar: l === 1 ? "بقيت طاولة واحدة" : "بقيت طاولتان", da: l === 1 ? "باقا طبلة وحدة" : "باقين جوج طبلات" }) : t({ en: "Available", fr: "Disponible", ar: "متاح", da: "كاين" })}</small>}</button>;
        })}
      </div>
      <Stepper label={t({ en: "Guests", fr: "Convives", ar: "الضيوف", da: "الضياف" })} value={guests} min={1} max={8} onChange={setGuests} />
      <div className="ah-form-grid">
        <div className="ah-field"><label htmlFor="sp-name">{t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" })}</label><input id="sp-name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div className="ah-field"><label htmlFor="sp-email">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label><input id="sp-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div className="ah-field"><label htmlFor="sp-ref">{t({ en: <>Booking reference <small>(if you&apos;re staying)</small></>, fr: <>Référence de réservation <small>(si vous séjournez chez nous)</small></>, ar: <>مرجع الحجز <small>(إن كنت مقيمًا)</small></>, da: <>المرجع ديال الحجز <small>(إلا كنتي باقي عندنا)</small></> })}</label><input id="sp-ref" dir="ltr" value={form.ref} onChange={(e) => setForm({ ...form, ref: e.target.value })} placeholder="AH-…" /></div>
        <div className="ah-field"><label htmlFor="sp-notes">{t({ en: "Dietary needs", fr: "Régime alimentaire", ar: "الاحتياجات الغذائية", da: "الماكلة اللي ما كتاكلش" })}</label><input id="sp-notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder={t({ en: "Vegetarian, no nuts…", fr: "Végétarien, sans fruits à coque…", ar: "نباتي، بلا مكسرات…", da: "نباتي، بلا فواكه جافة…" })} /></div>
      </div>
      {err && <p className="ah-err" role="alert">{err}</p>}
      <button className="ah-btn" type="submit">{t({ en: "Reserve a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طبلة" })}</button>
      {mine.length > 0 && (
        <div className="ah-mine">
          <p className="ah-label">{t({ en: "Your supper reservations", fr: "Vos réservations de souper", ar: "حجوزات العشاء الخاصة بك", da: "الحجوزات ديال العشا ديالك" })}</p>
          <ul>{mine.map((x) => <li key={x.id}><span>{fd(x.date)} · {x.sitting} · {t(guestsTx(x.guests))}</span><button type="button" className="ah-link" onClick={() => setList((l) => l.filter((y) => y.id !== x.id))}>{t({ en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "لغي" })}</button></li>)}</ul>
        </div>
      )}
      <p className="ah-muted ah-small">{t({ en: "Not booked yet?", fr: "Pas encore réservé ?", ar: "لم تحجز بعد؟", da: "مازال ما حجزتي؟" })} <Link href={`${BASE}/book?offer=supper`}>{t({ en: "Stay two nights and supper for two is included.", fr: "Restez deux nuits et le souper pour deux est compris.", ar: "أقم ليلتين ويكون العشاء لشخصين مشمولًا.", da: "بات جوج ليالي والعشا لجوج داخل." })}</Link></p>
    </form>
  );
}
