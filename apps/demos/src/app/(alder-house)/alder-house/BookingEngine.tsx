"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import { L } from "./copy";
import {
  ARRIVALS, ARRIVAL_LABEL, BASE, CANCEL_DAYS, EXTRA_INFO, NO_EXTRAS, OFFERS, ROOMS, addDays, dow, freeCancelUntil, guestsTx, minStayProblem, nightList, nightPrice, nightsTx,
  quote, roomById, supperEvenings, unitsLeft,
  type Booking, type Extras, type Guest, type OfferId, type Room,
} from "./data";
import { Photo, RangeCalendar, Stepper, useBookings, useFmt, useHouseNightPrice, useSearch, useToday } from "./ui";

const STEPS: Tx[] = [
  { en: "Dates", fr: "Dates", ar: "التواريخ", da: "التواريخ" },
  { en: "Room", fr: "Chambre", ar: "الغرفة", da: "البيت" },
  { en: "Extras", fr: "Options", ar: "الإضافات", da: "الزيادات" },
  { en: "Details", fr: "Coordonnées", ar: "البيانات", da: "المعلومات" },
];
const EMPTY_GUEST: Guest = { first: "", last: "", email: "", phone: "", arrival: ARRIVALS[1], requests: "", letters: false };

const ERR = {
  first: { en: "Add your first name.", fr: "Indiquez votre prénom.", ar: "أضف اسمك الأول.", da: "زيد السمية ديالك." },
  last: { en: "Add your last name.", fr: "Indiquez votre nom.", ar: "أضف اسم العائلة.", da: "زيد الكنية ديالك." },
  email: { en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.com.", ar: `أدخل بريدًا إلكترونيًا صالحًا، مثل ${ltr("name@example.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.` },
  phone: { en: "Add a phone number in case we need to reach you.", fr: "Indiquez un numéro de téléphone au cas où nous devrions vous joindre.", ar: "أضف رقم هاتف تحسّبًا لحاجتنا إلى التواصل معك.", da: "زيد نمرة التيليفون إلا احتاجينا نتواصلو معاك." },
  agree: { en: "Please accept the booking terms.", fr: "Merci d’accepter les conditions de réservation.", ar: "يُرجى قبول شروط الحجز.", da: "عافاك قبل الشروط ديال الحجز." },
} satisfies Record<string, Tx>;
type ErrKey = keyof typeof ERR;

function nextDow(today: string, d: number, minAhead = 5) {
  let s = addDays(today, minAhead);
  while (dow(s) !== d) s = addDays(s, 1);
  return s;
}

export function BookingEngine() {
  const { t, usd, d: fd, href } = useFmt();
  const params = useSearchParams();
  const router = useRouter();
  const today = useToday();
  const [bookings, setBookings] = useBookings();
  const [search, setSearch] = useSearch();
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [extras, setExtras] = useState<Extras>(NO_EXTRAS);
  const [offer, setOffer] = useState<OfferId | null>(null);
  const [guest, setGuest] = useState<Guest>(EMPTY_GUEST);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ErrKey, boolean>>>({});
  const [busy, setBusy] = useState(false);
  const [modify, setModify] = useState<Booking | null>(null);
  const top = useRef<HTMLDivElement>(null);

  // Read the link once: dates, guests, room, offer, or a booking being changed.
  useEffect(() => {
    if (!today || ready) return;
    const p = (k: string) => params.get(k);
    const mod = p("modify") ? bookings.find((b) => b.ref === p("modify") && b.status === "confirmed") ?? null : null;
    const off = OFFERS.find((o) => o.id === p("offer"))?.id ?? null;
    let f = p("from"), tt = p("to");
    let ad = Number(p("adults") ?? search?.adults ?? 2), ch = Number(p("children") ?? search?.children ?? 0);
    if (mod) { f = f ?? mod.from; tt = tt ?? mod.to; ad = mod.adults; ch = mod.children; setExtras(mod.extras); setGuest(mod.guest); setAgree(true); setModify(mod); }
    if (!f && !tt && search && search.from >= today && !off) { f = search.from; tt = search.to; }
    if (!f && off) {
      if (off === "midweek") { f = nextDow(today, 0); tt = addDays(f, 3); }
      else if (off === "long") { f = addDays(today, 14); tt = addDays(f, 5); }
      else { f = nextDow(today, 4); tt = addDays(f, 2); }
    }
    const datesOk = !!f && !!tt && /^\d{4}-\d{2}-\d{2}$/.test(f) && /^\d{4}-\d{2}-\d{2}$/.test(tt) && f >= today && tt > f && nightList(f, tt).length <= 21;
    if (datesOk) { setFrom(f); setTo(tt); }
    setAdults(Math.min(4, Math.max(1, ad || 2))); setChildren(Math.min(3, Math.max(0, ch || 0)));
    setOffer(off);
    const rm = roomById(p("room") ?? mod?.room ?? "");
    if (rm) setRoomId(rm.id);
    setStep(mod ? 0 : datesOk && !off ? (rm ? 2 : 1) : 0);
    setReady(true);
  }, [today]); // eslint-disable-line react-hooks/exhaustive-deps

  const guests = adults + children;
  const ignore = modify?.ref;
  const housePrice = useHouseNightPrice(guests, ignore);
  const room = roomId ? roomById(roomId) ?? null : null;
  const nights = from && to ? nightList(from, to) : [];

  const roomState = (r: Room) => {
    if (!from || !to) return { ok: false, why: t({ en: "Choose dates first", fr: "Choisissez d’abord vos dates", ar: "اختر التواريخ أولًا", da: "ختار التواريخ هوما اللولين" }), left: 0 };
    if (r.sleeps < guests) return { ok: false, why: t({ en: `Sleeps ${r.sleeps}`, fr: `${r.sleeps} personnes au plus`, ar: `يتسع لـ${r.sleeps} فقط`, da: `كيكفي غير ${r.sleeps}` }), left: 0 };
    const full = nights.find((n) => unitsLeft(r, n, bookings, ignore) === 0);
    if (full) return { ok: false, why: t({ en: `Full on ${fd(full)}`, fr: `Complet le ${fd(full)}`, ar: `محجوز بالكامل يوم ${fd(full)}`, da: `عامر نهار ${fd(full)}` }), left: 0 };
    return { ok: true, why: "", left: Math.min(...nights.map((n) => unitsLeft(r, n, bookings, ignore))) };
  };
  const q = room && from && to ? quote(room, from, to, guests, extras, offer) : null;
  const roomOk = room ? roomState(room).ok : false;

  // If the chosen room stops fitting (guests or dates changed), send the guest back to choose again.
  useEffect(() => {
    if (ready && step >= 2 && room && !roomOk) setStep(1);
  }, [ready, step, room, roomOk]);

  const go = (s: number) => { setStep(s); setErrors({}); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };

  function validateGuest() {
    const e: Partial<Record<ErrKey, boolean>> = {};
    if (!guest.first.trim()) e.first = true;
    if (!guest.last.trim()) e.last = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(guest.email)) e.email = true;
    if (!/^[\d\s()+.-]{7,}$/.test(guest.phone)) e.phone = true;
    if (!agree) e.agree = true;
    return e;
  }

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateGuest();
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`bk-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    if (!room || !from || !to || !q) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    const ref = `AH-${uid().toUpperCase().slice(0, 6)}`;
    const booking: Booking = { ref, room: room.id, from, to, adults, children, extras: room.dogs ? extras : { ...extras, dog: false }, offer: q.offer?.id ?? null, guest, total: q.total, status: "confirmed", createdAt: Date.now(), replaces: modify?.ref };
    setBookings((list) => [...list.map((b) => (modify && b.ref === modify.ref ? { ...b, status: "cancelled" as const, cancelledAt: Date.now(), fee: 0, replacedBy: ref } : b)), booking]);
    setSearch({ from, to, adults, children });
    router.push(href(`${BASE}/stay/${ref}${modify ? "?changed=1" : "?new=1"}`));
  }

  if (!ready || !today) return <div className="ah-section"><div className="ah-cal-skeleton" /></div>;

  const minProblem = from && to ? minStayProblem(from, to) : null;
  const eveningChoices = from && to ? supperEvenings(from, to) : [];
  const set = <K extends keyof Extras>(k: K, v: Extras[K]) => setExtras((x) => ({ ...x, [k]: v }));
  const err = (k: ErrKey) => (errors[k] ? t(ERR[k]) : undefined);
  const N = t(nightsTx(nights.length)), G = t(guestsTx(guests));
  const arrow = t(L.arrow);

  return (
    <div className="ah-book" ref={top}>
      <ol className="ah-steps" aria-label={t({ en: "Booking steps", fr: "Étapes de la réservation", ar: "خطوات الحجز", da: "الخطوات ديال الحجز" })}>
        {STEPS.map((s, n) => (
          <li key={s.en} data-on={n === step || undefined} data-done={n < step || undefined}>
            {n < step ? <button type="button" onClick={() => go(n)}><span>{n + 1}</span>{t(s)}</button> : <span className="ah-step-label" aria-current={n === step ? "step" : undefined}><span>{n + 1}</span>{t(s)}</span>}
          </li>
        ))}
      </ol>

      <div className="ah-book-grid">
        <div className="ah-book-main">
          {modify && <p className="ah-notice">{t({ en: <>You&apos;re changing booking <b>{modify.ref}</b>. Your current booking stays in place until you confirm the new one.</>, fr: <>Vous modifiez la réservation <b>{modify.ref}</b>. Votre réservation actuelle reste valable jusqu’à ce que vous confirmiez la nouvelle.</>, ar: <>أنت تعدّل الحجز <b dir="ltr">{modify.ref}</b>. يبقى حجزك الحالي قائمًا حتى تؤكد الحجز الجديد.</>, da: <>راك كتبدل الحجز <b dir="ltr">{modify.ref}</b>. الحجز ديالك اللي دابا كيبقى حتى تأكد الجديد.</> })}</p>}

          {step === 0 && (
            <section aria-labelledby="bk-h-dates">
              <h2 id="bk-h-dates">{t({ en: "When are you coming?", fr: "Quand venez-vous ?", ar: "متى ستأتي؟", da: "فوقاش جاي؟" })}</h2>
              <div className="ah-guests-row">
                <Stepper label={t(L.adults)} value={adults} min={1} max={4} onChange={setAdults} />
                <Stepper label={t(L.children)} note={t(L.ages)} value={children} min={0} max={3} onChange={setChildren} />
              </div>
              <RangeCalendar from={from} to={to} today={today} nightPriceFor={housePrice} onChange={(f, tt) => { setFrom(f); setTo(tt); }} />
              <p className="ah-muted ah-small">{t({ en: `Lowest room price per night for ${G}. Saturday nights need a two-night stay.`, fr: `Prix de chambre le plus bas par nuit pour ${G}. Une nuit de samedi demande un séjour de deux nuits.`, ar: `أدنى سعر لغرفة في الليلة لـ${G}. ليلة السبت تتطلب إقامة لليلتين.`, da: `أرخص ثمن ديال البيت لليلة ل${G}. ليلة السبت خاصها جوج ليالي.` })}</p>
              <button type="button" className="ah-btn" disabled={!from || !to || !!minProblem} onClick={() => go(roomOk ? 2 : 1)}>
                {from && to ? t({ en: `See rooms for ${N}`, fr: `Voir les chambres pour ${N}`, ar: `اعرض الغرف لـ${N}`, da: `شوف البيوت ل${N}` }) : t(L.chooseDates)}
              </button>
            </section>
          )}

          {step === 1 && from && to && (
            <section aria-labelledby="bk-h-room">
              <h2 id="bk-h-room">{t({ en: "Choose a room", fr: "Choisissez une chambre", ar: "اختر غرفة", da: "ختار بيت" })}</h2>
              <p className="ah-muted">{fd(from)} {arrow} {fd(to)} · {N} · {G} <button type="button" className="ah-link" onClick={() => go(0)}>{t({ en: "Change", fr: "Modifier", ar: "غيّر", da: "بدّل" })}</button></p>
              <ul className="ah-pick">
                {ROOMS.map((r) => {
                  const st = roomState(r);
                  const rq = quote(r, from, to, guests, NO_EXTRAS, offer);
                  return (
                    <li key={r.id} data-off={!st.ok || undefined} data-on={roomId === r.id || undefined}>
                      <div className="ah-pick-img"><Photo r={r} zoom /></div>
                      <div className="ah-pick-body">
                        <p className="ah-eyebrow">{t(r.kind)} · {t({ en: `sleeps ${r.sleeps}`, fr: `${r.sleeps} personnes`, ar: `يتسع لـ${r.sleeps}`, da: `كيكفي ${r.sleeps}` })}</p>
                        <h3><bdi>{r.name}</bdi></h3>
                        <p className="ah-muted">{t(r.bed)} · {t({ en: `${r.sqft} sq ft`, fr: `${Math.round(r.sqft * 0.0929)} m²`, ar: `${Math.round(r.sqft * 0.0929)} م²`, da: `${Math.round(r.sqft * 0.0929)} متر مربع` })} · {t(r.view)}</p>
                        <Link className="ah-link ah-small" href={`${BASE}/rooms/${r.slug}`} target="_blank">{t({ en: "Room details ↗", fr: "Détails de la chambre ↗", ar: "تفاصيل الغرفة ↗", da: "التفاصيل ديال البيت ↗" })}</Link>
                      </div>
                      <div className="ah-pick-buy">
                        {st.ok ? (
                          <>
                            <p className="ah-pick-price">{usd(rq.total)}<small>{t({ en: `${N}, taxes included`, fr: `${N}, taxes comprises`, ar: `${N}، شاملة الضرائب`, da: `${N}، الضرائب داخلين` })}</small></p>
                            {rq.offer && rq.offer.amount > 0 && <p className="ah-save-chip">{t(rq.offer.label)} · −{usd(rq.offer.amount)}</p>}
                            {st.left <= 2 && <p className="ah-left">{st.left === 1 ? t({ en: "Last one left", fr: "Dernière disponible", ar: "آخر غرفة متبقية", da: "باقا غير وحدة" }) : t({ en: "2 left", fr: "Plus que 2", ar: "بقيت غرفتان", da: "باقين جوج" })}</p>}
                            <button type="button" className="ah-btn" onClick={() => { setRoomId(r.id); go(2); }}>{roomId === r.id ? t({ en: "Keep this room", fr: "Garder cette chambre", ar: "احتفظ بهذه الغرفة", da: "خلّي هاد البيت" }) : t({ en: "Choose", fr: "Choisir", ar: "اختر", da: "ختار" })}</button>
                          </>
                        ) : <p className="ah-pick-why">{st.why}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
              {ROOMS.every((r) => !roomState(r).ok) && <p className="ah-notice">{t({ en: <>Nothing fits these dates and guests. Try moving a night, or <Link href={`${BASE}/contact`}>ask us</Link> about a waiting list.</>, fr: <>Rien ne correspond à ces dates et à ce nombre de personnes. Essayez de décaler une nuit, ou <Link href={`${BASE}/contact`}>demandez-nous</Link> une liste d’attente.</>, ar: <>لا شيء يناسب هذه التواريخ وعدد الضيوف. جرّب تحريك ليلة، أو <Link href={`${BASE}/contact`}>اسألنا</Link> عن قائمة الانتظار.</>, da: <>حتى حاجة ما جات مع هاد التواريخ وهاد العدد ديال الضياف. جرّب تبدل شي ليلة، ولا <Link href={`${BASE}/contact`}>سولنا</Link> على لائحة الانتظار.</> })}</p>}
            </section>
          )}

          {step === 2 && room && from && to && (
            <section aria-labelledby="bk-h-extras">
              <h2 id="bk-h-extras">{t({ en: "Make the most of it", fr: "Profitez-en pleinement", ar: "استمتع بإقامتك إلى أقصى حد", da: "استافد مزيان" })}</h2>
              <p className="ah-muted">{t({ en: "All optional, and you can add these later from your booking page too.", fr: "Tout est facultatif, et vous pourrez aussi les ajouter plus tard depuis votre page de réservation.", ar: "كلها اختيارية، ويمكنك إضافتها لاحقًا من صفحة حجزك أيضًا.", da: "كلشي اختياري، وتقدر تزيدهم من بعد من الصفحة ديال الحجز ديالك." })}</p>
              <div className="ah-extras">
                <fieldset className="ah-extra">
                  <legend>{t(EXTRA_INFO.supper.name)} <span>{usd(EXTRA_INFO.supper.price)} {t(EXTRA_INFO.supper.unit)}</span></legend>
                  <p>{t(EXTRA_INFO.supper.blurb)}</p>
                  {eveningChoices.length ? (
                    <div className="ah-chips">
                      {eveningChoices.map((n) => {
                        const on = extras.supper.includes(n);
                        return <button type="button" key={n} aria-pressed={on} onClick={() => set("supper", on ? extras.supper.filter((x) => x !== n) : [...extras.supper, n].sort())}>{fd(n)}</button>;
                      })}
                    </div>
                  ) : <p className="ah-muted ah-small">{t({ en: "Supper runs Thursday to Sunday; your stay doesn't include those evenings.", fr: "Le souper a lieu du jeudi au dimanche ; votre séjour ne comprend pas ces soirs-là.", ar: "يُقدَّم العشاء من الخميس إلى الأحد، وإقامتك لا تشمل تلك الأمسيات.", da: "العشا كيكون من الخميس حتى للحد؛ والإقامة ديالك ما فيهاش داك العشيات." })}</p>}
                  {extras.supper.length > 0 && <p className="ah-small">{t({ en: `For ${G}`, fr: `Pour ${G}`, ar: `لـ${G}`, da: `ل${G}` })}: {usd(EXTRA_INFO.supper.price * guests * extras.supper.length)}</p>}
                </fieldset>
                {(["sauna", "picnic", "bike"] as const).map((k) => (
                  <div className="ah-extra" key={k}>
                    <p className="ah-extra-h">{t(EXTRA_INFO[k].name)} <span>{usd(EXTRA_INFO[k].price)} {t(EXTRA_INFO[k].unit)}</span></p>
                    <p>{t(EXTRA_INFO[k].blurb)}</p>
                    <Stepper label={k === "sauna" ? t({ en: "Hours", fr: "Heures", ar: "الساعات", da: "السوايع" }) : k === "picnic" ? t({ en: "Baskets", fr: "Paniers", ar: "السلال", da: "القفف" }) : t({ en: "Bikes", fr: "Vélos", ar: "الدراجات", da: "البيكالات" })} value={extras[k]} min={0} max={k === "bike" ? guests : 6} onChange={(n) => set(k, n)} />
                  </div>
                ))}
                {(["late", "flowers", "dog"] as const).map((k) => {
                  const blocked = k === "dog" && !room.dogs;
                  return (
                    <label className="ah-extra ah-extra-toggle" key={k} data-off={blocked || undefined}>
                      <input type="checkbox" checked={!blocked && extras[k]} disabled={blocked} onChange={(e) => set(k, e.target.checked)} />
                      <span><span className="ah-extra-h">{t(EXTRA_INFO[k].name)} <span>{usd(EXTRA_INFO[k].price)} {t(EXTRA_INFO[k].unit)}</span></span><span className="ah-extra-p">{blocked ? t({ en: `Dogs stay in the Fern garden rooms. ${room.name} isn't dog-friendly.`, fr: `Les chiens dorment dans les chambres jardin Fern. ${room.name} n’accueille pas les chiens.`, ar: `تبيت الكلاب في غرف حديقة Fern. ولا يُسمح بالكلاب في ${room.name}.`, da: `الكلاب كيباتو ف البيوت ديال الجردة Fern. و${room.name} ما كيقبلش الكلاب.` }) : t(EXTRA_INFO[k].blurb)}</span></span>
                    </label>
                  );
                })}
              </div>
              <button type="button" className="ah-btn" onClick={() => go(3)}>{t({ en: "Continue to your details", fr: "Continuer vers vos coordonnées", ar: "تابع إلى بياناتك", da: "كمّل للمعلومات ديالك" })}</button>
            </section>
          )}

          {step === 3 && room && from && to && q && (
            <form onSubmit={confirm} noValidate aria-labelledby="bk-h-details">
              <h2 id="bk-h-details">{t({ en: "Your details", fr: "Vos coordonnées", ar: "بياناتك", da: "المعلومات ديالك" })}</h2>
              <div className="ah-form-grid">
                <Field id="first" label={t({ en: "First name", fr: "Prénom", ar: "الاسم الأول", da: "السمية" })} err={err("first")}><input id="bk-first" autoComplete="given-name" value={guest.first} onChange={(e) => { setGuest({ ...guest, first: e.target.value }); if (errors.first) setErrors({ ...errors, first: false }); }} aria-invalid={!!errors.first} aria-describedby={errors.first ? "bk-first-err" : undefined} /></Field>
                <Field id="last" label={t({ en: "Last name", fr: "Nom", ar: "اسم العائلة", da: "الكنية" })} err={err("last")}><input id="bk-last" autoComplete="family-name" value={guest.last} onChange={(e) => { setGuest({ ...guest, last: e.target.value }); if (errors.last) setErrors({ ...errors, last: false }); }} aria-invalid={!!errors.last} aria-describedby={errors.last ? "bk-last-err" : undefined} /></Field>
                <Field id="email" label={t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })} err={err("email")}><input id="bk-email" type="email" autoComplete="email" value={guest.email} onChange={(e) => { setGuest({ ...guest, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: false }); }} aria-invalid={!!errors.email} aria-describedby={errors.email ? "bk-email-err" : undefined} /></Field>
                <Field id="phone" label={t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })} err={err("phone")}><input id="bk-phone" type="tel" autoComplete="tel" value={guest.phone} onChange={(e) => { setGuest({ ...guest, phone: e.target.value }); if (errors.phone) setErrors({ ...errors, phone: false }); }} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "bk-phone-err" : undefined} /></Field>
                <Field id="arrival" label={t({ en: "Roughly when will you arrive?", fr: "À quelle heure arriverez-vous, à peu près ?", ar: "متى ستصل تقريبًا؟", da: "تقريبا فوقاش غادي توصل؟" })}><select id="bk-arrival" value={guest.arrival} onChange={(e) => setGuest({ ...guest, arrival: e.target.value })}>{ARRIVALS.map((x) => <option key={x} value={x}>{ARRIVAL_LABEL[x] ? t(ARRIVAL_LABEL[x]) : x}</option>)}</select></Field>
                <Field id="requests" label={t({ en: "Anything we should know? (optional)", fr: "Quelque chose à nous dire ? (facultatif)", ar: "هل هناك ما ينبغي أن نعرفه؟ (اختياري)", da: "شي حاجة خاصنا نعرفوها؟ (إلا بغيتي)" })} wide><textarea id="bk-requests" rows={3} value={guest.requests} onChange={(e) => setGuest({ ...guest, requests: e.target.value })} placeholder={t({ en: "Allergies, a cot, an anniversary…", fr: "Allergies, un lit bébé, un anniversaire…", ar: "حساسية، سرير طفل، ذكرى سنوية…", da: "حساسية، ناموسية ديال البيبي، ذكرى…" })} /></Field>
              </div>
              <label className="ah-check"><input type="checkbox" checked={guest.letters} onChange={(e) => setGuest({ ...guest, letters: e.target.checked })} /> {t({ en: "Send me the seasonal letter, four times a year.", fr: "Envoyez-moi la lettre des saisons, quatre fois par an.", ar: "أرسلوا لي رسالة الفصول، أربع مرات في السنة.", da: "صيفطو ليا الرسالة ديال الفصول، ربعة د المرات ف العام." })}</label>
              <label className="ah-check" data-err={errors.agree ? true : undefined}><input id="bk-agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (errors.agree) setErrors({ ...errors, agree: false }); }} aria-invalid={!!errors.agree} aria-describedby={errors.agree ? "bk-agree-err" : undefined} /> {t({
                en: <>I accept the <Link href={`${BASE}/terms`} target="_blank">booking terms</Link> and the cancellation policy: free until {fd(freeCancelUntil(from))}, then the first night is charged.</>,
                fr: <>J’accepte les <Link href={`${BASE}/terms`} target="_blank">conditions de réservation</Link> et la politique d’annulation : gratuite jusqu’au {fd(freeCancelUntil(from))}, puis la première nuit est facturée.</>,
                ar: <>أقبل <Link href={`${BASE}/terms`} target="_blank">شروط الحجز</Link> وسياسة الإلغاء: مجاني حتى {fd(freeCancelUntil(from))}، ثم تُحتسب الليلة الأولى.</>,
                da: <>قابل <Link href={`${BASE}/terms`} target="_blank">الشروط ديال الحجز</Link> والقاعدة ديال الإلغاء: فابور حتى ل {fd(freeCancelUntil(from))}، ومن بعد كتتحسب الليلة اللولة.</>,
              })}</label>
              {errors.agree && <p className="ah-err" id="bk-agree-err">{err("agree")}</p>}
              <button className="ah-btn ah-btn-lg" type="submit" disabled={busy}>{busy ? t({ en: "Confirming…", fr: "Confirmation…", ar: "جارٍ التأكيد…", da: "كنأكدو…" }) : modify ? t({ en: `Confirm the change · ${usd(q.total)}`, fr: `Confirmer la modification · ${usd(q.total)}`, ar: `أكّد التغيير · ${usd(q.total)}`, da: `أكّد التبديل · ${usd(q.total)}` }) : t({ en: `Confirm booking · ${usd(q.total)}`, fr: `Confirmer la réservation · ${usd(q.total)}`, ar: `أكّد الحجز · ${usd(q.total)}`, da: `أكّد الحجز · ${usd(q.total)}` })}</button>
              <p className="ah-muted ah-small">{t({ en: "No payment now. You settle at the end of your stay.", fr: "Aucun paiement maintenant. Vous réglez à la fin de votre séjour.", ar: "لا دفع الآن. تدفع في نهاية إقامتك.", da: "ما كاين خلاص دابا. كتخلص ف اللخر ديال الإقامة ديالك." })}</p>
            </form>
          )}
        </div>

        <aside className="ah-summary" aria-label={t({ en: "Your stay", fr: "Votre séjour", ar: "إقامتك", da: "الإقامة ديالك" })}>
          <h2>{t({ en: "Your stay", fr: "Votre séjour", ar: "إقامتك", da: "الإقامة ديالك" })}</h2>
          {room ? <div className="ah-summary-room"><Photo r={room} /><div><b><bdi>{room.name}</bdi></b><small>{t(room.kind)}</small></div></div> : <p className="ah-muted">{t({ en: "No room chosen yet.", fr: "Aucune chambre choisie pour l’instant.", ar: "لم تختر غرفة بعد.", da: "مازال ما ختاريتي حتى بيت." })}</p>}
          <p className="ah-summary-dates">{from && to ? <>{fd(from)} {arrow} {fd(to)}<small>{N} · {G}</small></> : t({ en: "Dates to choose", fr: "Dates à choisir", ar: "التواريخ لم تُختر بعد", da: "التواريخ مازال ما تختارو" })}</p>
          {offer && (
            <p className="ah-offer-chip">
              <span>{t({ en: "Offer", fr: "Offre", ar: "العرض", da: "العرض" })}: {t(OFFERS.find((o) => o.id === offer)!.name)}</span>
              <button type="button" onClick={() => setOffer(null)} aria-label={t({ en: "Remove offer", fr: "Retirer l’offre", ar: "أزل العرض", da: "حيّد العرض" })}>×</button>
            </p>
          )}
          {q ? (
            <>
              <details className="ah-nights">
                <summary>{t(L.room)} · {usd(q.room)}</summary>
                <ul>{q.nights.map((n) => <li key={n.date}><span>{fd(n.date)}</span><span>{usd(n.price)}</span></li>)}</ul>
              </details>
              <dl className="ah-lines">
                {q.extras.map((x) => <div key={x.key}><dt>{t(x.label)}</dt><dd>{usd(x.amount)}</dd></div>)}
                {q.offer && q.offer.amount > 0 && <div className="ah-save"><dt>{t(q.offer.label)}</dt><dd>−{usd(q.offer.amount)}</dd></div>}
                {q.offer?.perk && <div className="ah-save"><dt>{t(q.offer.perk)}</dt><dd>{t(L.included)}</dd></div>}
                <div><dt>{t(L.taxes)}</dt><dd>{usd(q.tax)}</dd></div>
                <div className="ah-lines-total"><dt>{t(L.total)}</dt><dd>{usd(q.total)}</dd></div>
              </dl>
              {q.offerNote && <p className="ah-notice ah-small">{t(q.offerNote)} {t({ en: "Pick other dates, or remove the offer.", fr: "Choisissez d’autres dates, ou retirez l’offre.", ar: "اختر تواريخ أخرى، أو أزل العرض.", da: "ختار تواريخ أخرين، ولا حيّد العرض." })}</p>}
              <p className="ah-muted ah-small">{t({ en: `Breakfast included. Pay at the inn, no deposit. Free cancellation until ${fd(freeCancelUntil(from!))}, ${CANCEL_DAYS} days before arrival.`, fr: `Petit-déjeuner compris. Paiement sur place, sans acompte. Annulation gratuite jusqu’au ${fd(freeCancelUntil(from!))}, ${CANCEL_DAYS} jours avant l’arrivée.`, ar: `الفطور مشمول. الدفع في النُّزُل، بلا عربون. إلغاء مجاني حتى ${fd(freeCancelUntil(from!))}، أي قبل الوصول بـ${CANCEL_DAYS} أيام.`, da: `الفطور داخل. كتخلص ف الدار، بلا عربون. الإلغاء فابور حتى ل ${fd(freeCancelUntil(from!))}، ${CANCEL_DAYS} أيام قبل ما توصل.` })}</p>
            </>
          ) : from && to && room === null ? (
            <p className="ah-muted ah-small">{t({ en: `From ${usd(Math.min(...ROOMS.map((r) => nightList(from, to).reduce((a, n) => a + nightPrice(r, n), 0))))} for the room, before tax.`, fr: `À partir de ${usd(Math.min(...ROOMS.map((r) => nightList(from, to).reduce((a, n) => a + nightPrice(r, n), 0))))} pour la chambre, hors taxes.`, ar: `ابتداءً من ${usd(Math.min(...ROOMS.map((r) => nightList(from, to).reduce((a, n) => a + nightPrice(r, n), 0))))} للغرفة، قبل الضرائب.`, da: `من ${usd(Math.min(...ROOMS.map((r) => nightList(from, to).reduce((a, n) => a + nightPrice(r, n), 0))))} للبيت، قبل الضرائب.` })}</p>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function Field({ id, label, err, wide, children }: { id: string; label: string; err?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="ah-field" data-wide={wide || undefined}>
      <label htmlFor={`bk-${id}`}>{label}</label>
      {children}
      {err && <p className="ah-err" id={`bk-${id}-err`}>{err}</p>}
    </div>
  );
}
