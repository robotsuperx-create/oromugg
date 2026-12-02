"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { BASE, MODELS, PAINTS, ROUTES, SHOWROOMS, SLOTS, modelById, taken, type Booking as B, type Build, type ModelId, type RouteId, type ShowroomId } from "./data";
import { STORE } from "./ui";

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** Geneva and Munich drive Tuesday to Saturday, Milan Tuesday to Sunday. */
const openOn = (room: ShowroomId, day: number) => day >= 2 && day <= 6 || (room === "milan" && day === 0);
/** The mountain pass takes almost two hours, so it does not start at 22:30. */
const slotFits = (route: RouteId, slot: string) => !(route === "pass" && slot === "22:30");

function ics(b: B, title: string, where: string) {
  const [h, m] = b.slot.split(":").map(Number);
  const mins = ROUTES.find((r) => r.id === b.route)!.mins;
  const start = `${b.date.replace(/-/g, "")}T${String(h).padStart(2, "0")}${String(m).padStart(2, "0")}00`;
  const endD = new Date(`${b.date}T${b.slot}:00`); endD.setMinutes(endD.getMinutes() + mins + 30);
  const end = `${iso(endD).replace(/-/g, "")}T${String(endD.getHours()).padStart(2, "0")}${String(endD.getMinutes()).padStart(2, "0")}00`;
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vantor Motors//Night drive//EN", "BEGIN:VEVENT", `UID:${b.id}@vantor.example`, `DTSTART:${start}`, `DTEND:${end}`, `SUMMARY:${title}`, `LOCATION:${where}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

export function Booking() {
  const { t, date } = useI18n();
  const [, setBookings] = useDemoStore<B[]>(STORE.bookings, []);
  const [build, setBuild] = useState<Build | null>(null);
  const [model, setModel] = useState<ModelId>("kestrel");
  const [room, setRoom] = useState<ShowroomId>("geneva");
  const [route, setRoute] = useState<RouteId>("city");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [days, setDays] = useState<Date[]>([]);
  const [f, setF] = useState({ name: "", email: "", phone: "", licence: "", consent: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<B | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    try {
      const saved = (JSON.parse(localStorage.getItem(`demo:${STORE.builds}`) ?? "null")?.value as Build[] | undefined)?.find((b) => b.id === q.get("build"));
      if (saved) { setBuild(saved); setModel(saved.model); }
    } catch {}
    const m = modelById(q.get("model") ?? "");
    if (m) setModel(m.id);
    const today = new Date(); today.setHours(12, 0, 0, 0);
    setDays(Array.from({ length: 21 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i + 1); return d; }));
  }, []);

  const open = useMemo(() => days.filter((d) => openOn(room, d.getDay())).slice(0, 12), [days, room]);
  const showroom = SHOWROOMS.find((s) => s.id === room)!;
  const routeOk = (r: RouteId) => showroom.routes.includes(r);

  // keep choices valid when an earlier one changes
  useEffect(() => { if (!routeOk(route)) setRoute("city"); }, [room]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (day && !open.some((d) => iso(d) === day)) { setDay(""); setSlot(""); } }, [open, day]);
  useEffect(() => { if (slot && (!slotFits(route, slot) || taken(day, slot, room))) setSlot(""); }, [route, room, day, slot]);

  const req = t({ en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هاد الخانة." });
  function validate() {
    const e: Record<string, string> = {};
    if (!day || !slot) e.when = t({ en: "Choose a night and a time.", fr: "Choisissez une nuit et une heure.", ar: "اختر ليلة وساعة.", da: "ختار ليلة ووقت." });
    if (!f.name.trim()) e.name = req;
    if (!f.email.trim()) e.email = req;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = t({ en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.fr.", ar: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.", da: "دخّل إيميل صحيح، بحال name@example.com." });
    if (!f.phone.trim()) e.phone = req;
    if (!f.licence) e.licence = req;
    else if (f.licence === "lt3") e.licence = t({ en: "Drives need a licence held for three years or more. You are welcome to ride along with a Vantor driver instead: say so on the contact page.", fr: "Les essais exigent un permis de plus de trois ans. Vous pouvez en revanche monter à bord avec un pilote Vantor : indiquez-le sur la page contact.", ar: "تتطلّب التجارب رخصة مضى عليها ثلاث سنوات أو أكثر. يمكنك بدلًا من ذلك الركوب مع سائق من فانتور: اذكر ذلك في صفحة الاتصال.", da: "التجارب خاصها پيرمي عندو تلت سنين ولا كثر. تقدر بلاصتها تركب مع سايق من Vantor: قولها ف صفحة التواصل." });
    if (!f.consent) e.consent = req;
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) {
      const first = ["when", "name", "email", "phone", "licence", "consent"].find((k) => e[k])!;
      (document.getElementById(`vm-bk-${first}`) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 650));
    const b: B = { id: uid().toUpperCase(), model, build: build?.id, showroom: room, route, date: day, slot, name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), at: new Date().toISOString() };
    setBookings((xs) => [b, ...xs].slice(0, 12));
    setBusy(false);
    setDone(b);
    requestAnimationFrame(() => doneRef.current?.focus());
  }

  const m = modelById(model)!;
  const longDate = (d: string) => date(d, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

  if (done) {
    const r = ROUTES.find((x) => x.id === done.route)!;
    const title = `Vantor ${m.name}: ${t(r.name)}`;
    const where = `Vantor Motors, ${showroom.lines.join(", ")}`;
    return (
      <div className="vm-done" ref={doneRef} tabIndex={-1} role="status">
        <h2>{t({ en: "Your night drive is booked.", fr: "Votre essai de nuit est réservé.", ar: "حُجزت قيادتك الليلية.", da: "التجربة ديالك ف الليل تحجزات." })}</h2>
        <dl className="vm-done-list">
          <div><dt>{t({ en: "Car", fr: "Voiture", ar: "السيارة", da: "الطوموبيل" })}</dt><dd dir="ltr">{m.name}</dd></div>
          <div><dt>{t({ en: "When", fr: "Quand", ar: "متى", da: "إمتى" })}</dt><dd>{longDate(done.date)}, <bdi dir="ltr">{done.slot}</bdi></dd></div>
          <div><dt>{t({ en: "Where", fr: "Où", ar: "أين", da: "فين" })}</dt><dd><bdi>{showroom.lines.join(", ")}</bdi></dd></div>
          <div><dt>{t({ en: "Route", fr: "Parcours", ar: "المسار", da: "الطريق" })}</dt><dd>{t(r.name)}, <bdi dir="ltr">{r.mins}</bdi> {t({ en: "min", fr: "min", ar: "دقيقة", da: "دقيقة" })}</dd></div>
          <div><dt>{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}</dt><dd dir="ltr"><b>{done.id}</b></dd></div>
        </dl>
        <p className="vm-muted">{t({
          en: `Arrive fifteen minutes early with your driving licence. The showroom will call ${done.phone} the day before to confirm.`,
          fr: `Arrivez quinze minutes en avance avec votre permis. Le showroom appellera le ${done.phone} la veille pour confirmer.`,
          ar: `احضر قبل الموعد بخمس عشرة دقيقة ومعك رخصة القيادة. ستتصل بك صالة العرض على ${"⁦"}${done.phone}${"⁩"} قبل يوم للتأكيد.`,
          da: `جي قبل بربع ساعة ومعاك البيرمي. الصالة غادي تعيّط ليك ف ${"⁦"}${done.phone}${"⁩"} نهار قبل باش تأكّد.`,
        })}</p>
        <div className="vm-actions">
          <a className="vm-btn" href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics(done, title, where))}`} download={`vantor-${done.id}.ics`}>{t({ en: "Add to calendar", fr: "Ajouter au calendrier", ar: "أضف إلى التقويم", da: "زيد للأجندة" })}</a>
          <Link className="vm-btn vm-btn-ghost" href={`${BASE}/garage`}>{t({ en: "See it in your garage", fr: "La voir dans votre garage", ar: "شاهدها في مرآبك", da: "شوفها ف الگاراج ديالك" })}</Link>
        </div>
      </div>
    );
  }

  const paint = build && PAINTS.find((p) => p.id === build.paint);
  return (
    <form className="vm-bk" noValidate onSubmit={submit}>
      <fieldset className="vm-step">
        <legend><span className="vm-step-n">1</span>{t({ en: "Car", fr: "Voiture", ar: "السيارة", da: "الطوموبيل" })}</legend>
        {build && paint ? (
          <div className="vm-bk-build">
            <p><b dir="ltr">{modelById(build.model)!.name}</b>, {t(paint.name)}</p>
            <p className="vm-muted vm-small">{t({ en: "Your paint and interior samples will be on the table when you arrive.", fr: "Vos échantillons de peinture et d’intérieur vous attendront sur la table.", ar: "ستكون عيّنات الطلاء والمقصورة التي اخترتها على الطاولة عند وصولك.", da: "العينات ديال الصباغة والداخل غادي يكونو فوق الطبلة ملي توصل." })}</p>
            <button type="button" className="vm-link" onClick={() => setBuild(null)}>{t({ en: "Drive a different car", fr: "Essayer une autre voiture", ar: "جرّب سيارة أخرى", da: "جرّب طوموبيل أخرى" })}</button>
          </div>
        ) : (
          <div className="vm-seg">
            {MODELS.map((x) => (
              <label key={x.id}><input type="radio" name="model" checked={model === x.id} onChange={() => setModel(x.id)} /><span dir="ltr">{x.name}</span></label>
            ))}
          </div>
        )}
      </fieldset>

      <fieldset className="vm-step">
        <legend><span className="vm-step-n">2</span>{t({ en: "Showroom", fr: "Showroom", ar: "صالة العرض", da: "الصالة" })}</legend>
        <div className="vm-seg">
          {SHOWROOMS.map((s) => (
            <label key={s.id}><input type="radio" name="room" checked={room === s.id} onChange={() => setRoom(s.id)} /><span>{t(s.city)}</span></label>
          ))}
        </div>
      </fieldset>

      <fieldset className="vm-step">
        <legend><span className="vm-step-n">3</span>{t({ en: "Route", fr: "Parcours", ar: "المسار", da: "الطريق" })}</legend>
        <div className="vm-opts">
          {ROUTES.map((r) => {
            const ok = routeOk(r.id);
            return (
              <label key={r.id} className="vm-opt" data-off={ok ? undefined : ""}>
                <input type="radio" name="route" checked={route === r.id} disabled={!ok} onChange={() => setRoute(r.id)} />
                <span className="vm-opt-text"><b>{t(r.name)}</b><small>{ok ? t(r.note) : t({ en: `Not from ${showroom.city.en}: no pass within reach of the city.`, fr: `Pas depuis ${showroom.city.fr} : aucun col à portée de la ville.`, ar: `غير متاح من ${showroom.city.ar}: لا ممرّ جبلي قريب من المدينة.`, da: `ما كاينش من ${showroom.city.da}: حتى ممر ديال الجبل ما قريب من المدينة.` })}</small></span>
                <span className="vm-opt-price"><bdi dir="ltr">{r.mins}</bdi> {t({ en: "min", fr: "min", ar: "دقيقة", da: "دقيقة" })}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="vm-step" aria-describedby={err.when ? "vm-bk-when-err" : undefined}>
        <legend><span className="vm-step-n">4</span>{t({ en: "Night", fr: "Nuit", ar: "الليلة", da: "الليلة" })}</legend>
        <div className="vm-days" id="vm-bk-when" tabIndex={-1}>
          {open.map((d) => {
            const v = iso(d);
            return (
              <label key={v} className="vm-day">
                <input type="radio" name="day" checked={day === v} onChange={() => { setDay(v); setErr((x) => ({ ...x, when: "" })); }} />
                <span><small>{date(d, { weekday: "short" })}</small><b dir="ltr">{d.getDate()}</b><small>{date(d, { month: "short" })}</small></span>
              </label>
            );
          })}
        </div>
        <div className="vm-slots" aria-label={t({ en: "Start time", fr: "Heure de départ", ar: "وقت الانطلاق", da: "وقت الخروج" })} role="radiogroup">
          {SLOTS.map((s) => {
            const full = !!day && taken(day, s, room);
            const fits = slotFits(route, s);
            const off = !day || full || !fits;
            return (
              <label key={s} className="vm-slot" data-off={off ? "" : undefined} data-gone={day && off ? "" : undefined}>
                <input type="radio" name="slot" checked={slot === s} disabled={off} onChange={() => { setSlot(s); setErr((x) => ({ ...x, when: "" })); }} />
                <span><b dir="ltr">{s}</b><small>{!day ? t({ en: "Pick a night", fr: "Choisissez une nuit", ar: "اختر ليلة", da: "ختار ليلة" }) : full ? t({ en: "Booked", fr: "Complet", ar: "محجوز", da: "محجوز" }) : !fits ? t({ en: "Too late for the pass", fr: "Trop tard pour le col", ar: "متأخّر على الممرّ", da: "معطّل على الجبل" }) : t({ en: "Free", fr: "Libre", ar: "متاح", da: "خاوي" })}</small></span>
              </label>
            );
          })}
        </div>
        {err.when && <p className="kit-err" id="vm-bk-when-err">{err.when}</p>}
      </fieldset>

      <fieldset className="vm-step vm-bk-you">
        <legend><span className="vm-step-n">5</span>{t({ en: "You", fr: "Vous", ar: "بياناتك", da: "نتا" })}</legend>
        <div className="kit-form">
          {([
            ["name", t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }), "text", "name"],
            ["email", t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), "email", "email"],
            ["phone", t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }), "tel", "tel"],
          ] as const).map(([k, label, type, ac]) => (
            <div className="kit-field" data-half={k !== "name" || undefined} key={k}>
              <label htmlFor={`vm-bk-${k}`}>{label}<span aria-hidden="true"> *</span></label>
              <input id={`vm-bk-${k}`} type={type} autoComplete={ac} value={f[k]} aria-invalid={err[k] ? true : undefined} aria-describedby={err[k] ? `vm-bk-${k}-err` : undefined}
                onChange={(e) => { setF((x) => ({ ...x, [k]: e.target.value })); if (err[k]) setErr((x) => ({ ...x, [k]: "" })); }} />
              {err[k] && <p className="kit-err" id={`vm-bk-${k}-err`}>{err[k]}</p>}
            </div>
          ))}
          <div className="kit-field">
            <label htmlFor="vm-bk-licence">{t({ en: "Driving licence held for", fr: "Permis obtenu depuis", ar: "مدة حيازة رخصة القيادة", da: "شحال عندك البيرمي" })}<span aria-hidden="true"> *</span></label>
            <select id="vm-bk-licence" value={f.licence} aria-invalid={err.licence ? true : undefined} aria-describedby={err.licence ? "vm-bk-licence-err" : undefined} onChange={(e) => { setF((x) => ({ ...x, licence: e.target.value })); setErr((x) => ({ ...x, licence: "" })); }}>
              <option value="">—</option>
              <option value="lt3">{t({ en: "Less than 3 years", fr: "Moins de 3 ans", ar: "أقل من 3 سنوات", da: "قل من 3 سنين" })}</option>
              <option value="3-10">{t({ en: "3 to 10 years", fr: "3 à 10 ans", ar: "من 3 إلى 10 سنوات", da: "من 3 حتى 10 سنين" })}</option>
              <option value="10+">{t({ en: "More than 10 years", fr: "Plus de 10 ans", ar: "أكثر من 10 سنوات", da: "كثر من 10 سنين" })}</option>
            </select>
            {err.licence && <p className="kit-err" id="vm-bk-licence-err">{err.licence}</p>}
          </div>
          <div className="kit-field kit-consent">
            <label><input id="vm-bk-consent" type="checkbox" checked={f.consent} aria-invalid={err.consent ? true : undefined} onChange={(e) => { setF((x) => ({ ...x, consent: e.target.checked })); setErr((x) => ({ ...x, consent: "" })); }} /> {t({ en: "I agree to be contacted about this drive.", fr: "J’accepte d’être contacté au sujet de cet essai.", ar: "أوافق على التواصل معي بخصوص هذه التجربة.", da: "موافق يتواصلو معايا على هاد التجربة." })}</label>
            {err.consent && <p className="kit-err">{err.consent}</p>}
          </div>
        </div>
      </fieldset>

      <div className="vm-bk-submit">
        <p className="vm-muted">{day && slot ? <>{t({ en: "Night drive", fr: "Essai de nuit", ar: "قيادة ليلية", da: "تجربة ف الليل" })}: <b dir="ltr">{m.name}</b>, {longDate(day)}, <bdi dir="ltr">{slot}</bdi>, {t(showroom.city)}</> : t({ en: "Drives are free and last as long as the route.", fr: "Les essais sont gratuits et durent le temps du parcours.", ar: "التجارب مجانية وتدوم بطول المسار.", da: "التجارب فابور وكتدوم قد الطريق." })}</p>
        <button className="vm-btn" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Booking…", fr: "Réservation…", ar: "جارٍ الحجز…", da: "كنحجزو…" }) : t({ en: "Book the drive", fr: "Réserver l’essai", ar: "احجز التجربة", da: "حجز التجربة" })}</button>
      </div>
    </form>
  );
}
