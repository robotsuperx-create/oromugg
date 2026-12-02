"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import {
  BASE, COVER, GROUPS, INSURERS, LATE_CANCEL_FEE, PHONE, STREET, TEAM, TODAY, TREATMENTS, addDays, clock, dow, fmt, fmtLong, mins, personById, priceText, slotsFor, toMin, treatmentById, usd,
  type Appt, type Person,
} from "./data";
import { Avatar, useAppts, useNow } from "./ui";

const STEPS: Tx[] = [
  { en: "Treatment", fr: "Soin", ar: "العلاج", da: "العلاج" },
  { en: "Dentist", fr: "Dentiste", ar: "الطبيب", da: "الطبيب" },
  { en: "Time", fr: "Créneau", ar: "الموعد", da: "الوقت" },
  { en: "Details", fr: "Coordonnées", ar: "بياناتك", da: "المعلومات" },
];
const GROUP_HEAD: Record<string, Tx> = {
  Urgent: { en: "Something's wrong", fr: "Quelque chose ne va pas", ar: "هناك مشكلة", da: "كاين شي مشكل" },
  Prevent: { en: "Checkups", fr: "Bilans", ar: "الفحوص", da: "الفحوصات" },
  Repair: { en: "Fix a problem", fr: "Réparer", ar: "إصلاح مشكلة", da: "نصلحو شي مشكل" },
  Smile: { en: "Cosmetic", fr: "Esthétique", ar: "التجميل", da: "التجميل" },
};
/** Insurance choices stored by these values, shown in the page's language. */
export const OTHER_PLAN = "Other plan";
export const CARE = "Brightsmile Care plan";
export const insurerLabel: Record<string, Tx> = {
  [OTHER_PLAN]: { en: "Other plan", fr: "Autre assurance", ar: "تأمين آخر", da: "تأمين آخر" },
  [CARE]: { en: "Brightsmile Care plan", fr: "Forfait Brightsmile Care", ar: "اشتراك Brightsmile Care", da: "الاشتراك ديال Brightsmile Care" },
};
type Slot = { time: string; person: string };
type Patient = Appt["patient"];
const EMPTY: Patient = { first: "", last: "", email: "", phone: "", forWhom: "me", childName: "", isNew: true, insurer: "", notes: "", sms: true };

export function BookingFlow() {
  const i = useI18n();
  const { t } = i;
  const params = useSearchParams();
  const router = useRouter();
  const now = useNow();
  const [appts, setAppts] = useAppts();
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [tid, setTid] = useState<string | null>(null);
  const [pid, setPid] = useState<string>("any");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [pt, setPt] = useState<Patient>(EMPTY);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [resched, setResched] = useState<Appt | null>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!now || ready) return;
    const r = params.get("reschedule") ? appts.find((a) => a.ref === params.get("reschedule") && a.status === "booked") ?? null : null;
    const x = treatmentById(params.get("treatment") ?? r?.treatment ?? "");
    const p = personById(params.get("person") ?? r?.person ?? "");
    if (x) setTid(x.id);
    if (p && (!x || p.does.includes(x.id))) setPid(p.id);
    if (r) { setResched(r); setPt(r.patient); setAgree(true); }
    // a time chosen on another page arrives as ?date=&time= and is held if it is still free
    const d = params.get("date") ?? "";
    const tm = params.get("time") ?? "";
    let held = false;
    if (!r && x && /^\d{4}-\d{2}-\d{2}$/.test(d) && /^\d{2}:\d{2}$/.test(tm)) {
      const who = p && p.does.includes(x.id) ? [p] : TEAM.filter((y) => y.does.includes(x.id));
      const hit = who.find((y) => slotsFor(y, d, x.visit.mins, appts, now.today, now.min).includes(tm));
      if (hit) { setPid(hit.id); setDay(d); setSlot({ time: tm, person: hit.id }); held = true; }
    }
    // the tooth picker leaves a short note for the dentist
    try {
      const note = sessionStorage.getItem("bs-note");
      if (note && !r) { setPt((y) => ({ ...y, notes: note.slice(0, 200) })); sessionStorage.removeItem("bs-note"); }
    } catch { /* storage unavailable: nothing to carry */ }
    setStep(r ? 2 : held ? 3 : x ? (p ? 2 : 1) : 0);
    setReady(true);
  }, [now]); // eslint-disable-line react-hooks/exhaustive-deps

  const tr = tid ? treatmentById(tid) ?? null : null;
  const providers = tr ? TEAM.filter((p) => p.does.includes(tr.id)) : [];
  const chosen = pid === "any" ? providers : providers.filter((p) => p.id === pid);
  const days = useMemo(() => (now ? Array.from({ length: 21 }, (_, k) => addDays(now.today, k)) : []), [now]);

  const slotsOn = (d: string): Slot[] => {
    if (!tr || !now) return [];
    const all = chosen.flatMap((p) => slotsFor(p, d, tr.visit.mins, appts, now.today, now.min, resched?.ref).map((time) => ({ time, person: p.id })));
    const byTime = new Map<string, Slot>();
    all.sort((a, b) => a.time.localeCompare(b.time)).forEach((s) => { if (!byTime.has(s.time)) byTime.set(s.time, s); });
    return [...byTime.values()];
  };
  const nextFree = (p: Person) => {
    if (!tr || !now) return null;
    return days.find((d) => slotsFor(p, d, tr.visit.mins, appts, now.today, now.min).length > 0) ?? null;
  };

  // Pick the first day with free times whenever the treatment or dentist changes.
  useEffect(() => {
    if (!ready || step !== 2 || !tr) return;
    if (day && slotsOn(day).length) return;
    setDay(days.find((d) => slotsOn(d).length > 0) ?? null);
    setSlot(null);
  }, [ready, step, tid, pid]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (s: number) => { setStep(s); setErrors({}); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  const upd = (k: keyof Patient, v: string | boolean) => { setPt((x) => ({ ...x, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: "" })); };
  /** "Dr. Okafor" for dentists, "Jules, hygienist" for the hygienist. */
  const who = (p?: Person) => (!p ? "" : p.title === "RDH" ? t({ en: `${t(p.short)}, hygienist`, fr: `${t(p.short)}, hygiéniste`, ar: `${t(p.short)}، أخصائي صحة الفم`, da: `${t(p.short)}، الأخصائي` }) : t(p.short));

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!pt.first.trim()) er.first = t({ en: "Add your first name.", fr: "Indiquez votre prénom.", ar: "أضف اسمك الأول.", da: "زيد السمية ديالك." });
    if (!pt.last.trim()) er.last = t({ en: "Add your last name.", fr: "Indiquez votre nom.", ar: "أضف اسم العائلة.", da: "زيد الكنية ديالك." });
    if (pt.forWhom === "child" && !pt.childName?.trim()) er.childName = t({ en: "Add your child's name.", fr: "Indiquez le prénom de votre enfant.", ar: "أضف اسم طفلك.", da: "زيد السمية ديال ولدك." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(pt.email)) er.email = t({ en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.fr.", ar: `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@example.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.` });
    if (!/^[\d\s()+.-]{7,}$/.test(pt.phone)) er.phone = t({ en: "Add a mobile number for your reminder.", fr: "Indiquez un numéro de portable pour le rappel.", ar: "أضف رقم جوال لتلقّي التذكير.", da: "زيد نمرة البورطابل باش يوصلك التذكير." });
    if (!agree) er.agree = t({ en: "Please accept the appointment policy.", fr: "Merci d’accepter les conditions du rendez-vous.", ar: "يُرجى قبول سياسة المواعيد.", da: "عافاك وافق على الشروط ديال الموعد." });
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) { document.getElementById(`bf-${first}`)?.focus(); return; }
    if (!tr || !slot || !day) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 800));
    const ref = `BS-${uid().toUpperCase().slice(0, 6)}`;
    const a: Appt = { ref, treatment: tr.id, person: slot.person, date: day, time: slot.time, mins: tr.visit.mins, price: tr.visit.price, patient: pt, status: "booked", createdAt: Date.now(), replaces: resched?.ref };
    setAppts((list) => [...list.map((x) => (resched && x.ref === resched.ref ? { ...x, status: "cancelled" as const, cancelledAt: Date.now(), fee: 0, replacedBy: ref } : x)), a]);
    router.push(i.href(`${BASE}/appointment/${ref}?${resched ? "moved" : "new"}=1`));
  }

  if (!ready || !now) return <div className="bs-wrap"><div className="bs-skeleton" /></div>;
  const daySlots = day ? slotsOn(day) : [];
  const morning = daySlots.filter((s) => toMin(s.time) < 12 * 60);
  const afternoon = daySlots.filter((s) => toMin(s.time) >= 12 * 60);
  const sp = slot ? personById(slot.person) : null;
  const tel = <a href="tel:+15035550142" dir="ltr">{PHONE}</a>;

  return (
    <div className="bs-wrap bs-book" ref={top}>
      <ol className="bs-steps" aria-label={t({ en: "Booking steps", fr: "Étapes de la réservation", ar: "خطوات الحجز", da: "المراحل ديال الحجز" })}>
        {STEPS.map((s, k) => (
          <li key={s.en} data-on={k === step || undefined} data-done={k < step || undefined}>
            {k < step ? <button type="button" onClick={() => go(k)}>{t(s)}</button> : <span aria-current={k === step ? "step" : undefined}>{t(s)}</span>}
          </li>
        ))}
      </ol>
      <div className="bs-book-grid">
        <div className="bs-book-main">
          {resched && <p className="bs-notice">{t({
            en: <>Moving appointment <b dir="ltr">{resched.ref}</b> ({fmt(i, resched.date)} at {clock(i, resched.time)}). It stays booked until you confirm the new time.</>,
            fr: <>Déplacement du rendez-vous <b dir="ltr">{resched.ref}</b> ({fmt(i, resched.date)} à {clock(i, resched.time)}). Il reste réservé jusqu’à ce que vous confirmiez le nouveau créneau.</>,
            ar: <>نقل الموعد <b dir="ltr">{resched.ref}</b> ({fmt(i, resched.date)} الساعة {clock(i, resched.time)}). يبقى محجوزًا حتى تؤكد الموعد الجديد.</>,
            da: <>كتبدل الموعد <b dir="ltr">{resched.ref}</b> ({fmt(i, resched.date)} مع {clock(i, resched.time)}). كيبقى محجوز حتى تأكد الوقت الجديد.</>,
          })}</p>}

          {step === 0 && (
            <section aria-labelledby="bf-h0">
              <h2 id="bf-h0">{t({ en: "What would you like to book?", fr: "Que souhaitez-vous réserver ?", ar: "ماذا تريد أن تحجز؟", da: "شنو بغيتي تحجز؟" })}</h2>
              {GROUPS.map((g) => (
                <div key={g} className="bs-optgroup">
                  <p className="bs-optgroup-h">{t(GROUP_HEAD[g])}</p>
                  {TREATMENTS.filter((x) => x.group === g).map((x) => (
                    <button key={x.id} type="button" className="bs-opt" data-on={tid === x.id || undefined} onClick={() => { setTid(x.id); if (pid !== "any" && !personById(pid)?.does.includes(x.id)) setPid("any"); go(1); }}>
                      <span><strong>{t(x.visit.name)}</strong><small>{t(x.short)} · {mins(i, x.visit.mins)}</small></span>
                      <em>{priceText(i, x)}</em>
                    </button>
                  ))}
                </div>
              ))}
              <p className="bs-muted bs-small">{t({
                en: <>Not sure? Book a checkup, or <Link href={`${BASE}/#smile`}>tap the tooth that bothers you</Link>.</>,
                fr: <>Vous hésitez ? Réservez un bilan, ou <Link href={`${BASE}/#smile`}>touchez la dent qui vous gêne</Link>.</>,
                ar: <>لست متأكدًا؟ احجز فحصًا، أو <Link href={`${BASE}/#smile`}>اضغط على السن التي تزعجك</Link>.</>,
                da: <>ما متأكدش؟ حجز فحص، ولا <Link href={`${BASE}/#smile`}>كليكي على السنة اللي مقلقاك</Link>.</>,
              })}</p>
            </section>
          )}

          {step === 1 && tr && (
            <section aria-labelledby="bf-h1">
              <h2 id="bf-h1">{t({ en: "Who would you like to see?", fr: "Qui souhaitez-vous voir ?", ar: "من تريد أن ترى؟", da: "شكون بغيتي تشوف؟" })}</h2>
              <button type="button" className="bs-opt" data-on={pid === "any" || undefined} onClick={() => { setPid("any"); go(2); }}>
                <span className="bs-doc"><i className="bs-any" aria-hidden="true">★</i><span><strong>{t({ en: "First available", fr: "Premier disponible", ar: "أول موعد متاح", da: "اللي خاوي هو اللول" })}</strong><small>{tr.id === "checkup"
                  ? t({ en: "The soonest time with any of our team who do this", fr: "Le premier créneau avec l’un des membres de l’équipe qui pratiquent ce soin", ar: "أقرب موعد مع أيٍّ من فريقنا ممن يقدّمون هذا العلاج", da: "أقرب وقت مع أي واحد من الفريق ديالنا اللي كيدير هادشي" })
                  : t({ en: "The soonest time with any of our dentists who do this", fr: "Le premier créneau avec l’un de nos dentistes qui pratiquent ce soin", ar: "أقرب موعد مع أيٍّ من أطبائنا ممن يقدّمون هذا العلاج", da: "أقرب وقت مع أي واحد من الطبة ديالنا اللي كيديرو هادشي" })}</small></span></span>
              </button>
              {providers.map((p) => {
                const nf = nextFree(p);
                return (
                  <button key={p.id} type="button" className="bs-opt" data-on={pid === p.id || undefined} onClick={() => { setPid(p.id); go(2); }}>
                    <span className="bs-doc"><Avatar p={p} size={44} /><span><strong>{t(p.name)}{p.title ? <>, <span dir="ltr">{p.title}</span></> : ""}</strong><small>{t(p.role)}</small></span></span>
                    <em className="bs-next">{nf ? t({ en: `Next: ${fmt(i, nf)}`, fr: `Prochain : ${fmt(i, nf)}`, ar: `الأقرب: ${fmt(i, nf)}`, da: `اللي جاي: ${fmt(i, nf)}` }) : t({ en: "No times in 3 weeks", fr: "Aucun créneau sous 3 semaines", ar: "لا مواعيد خلال 3 أسابيع", da: "ما كاين حتى وقت ف 3 سيمانات" })}</em>
                  </button>
                );
              })}
            </section>
          )}

          {step === 2 && tr && (
            <section aria-labelledby="bf-h2">
              <h2 id="bf-h2">{t({ en: "Pick a time", fr: "Choisissez un créneau", ar: "اختر موعدًا", da: "ختار وقت" })}</h2>
              {tr.id === "emergency" && <p className="bs-notice">{t({
                en: <>Emergency slots are held every morning. Nothing today? Call {tel} and we&apos;ll fit you in.</>,
                fr: <>Des créneaux d’urgence sont gardés chaque matin. Rien aujourd’hui ? Appelez le {tel} et nous vous trouverons une place.</>,
                ar: <>نحتفظ بمواعيد الطوارئ كل صباح. لا شيء اليوم؟ اتصل على {tel} وسنجد لك مكانًا.</>,
                da: <>مواعيد المستعجل محضيين كل صباح. والو اليوم؟ عيّط لـ{tel} ونلقاو ليك بلاصة.</>,
              })}</p>}
              <div className="bs-dates" role="radiogroup" aria-label={t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}>
                {days.map((d) => {
                  const n = slotsOn(d).length;
                  return (
                    <button key={d} type="button" role="radio" aria-checked={day === d} disabled={!n} onClick={() => { setDay(d); setSlot(null); }}>
                      <small>{d === now.today ? t(TODAY) : fmt(i, d, { weekday: "short" })}</small>
                      <b>{fmt(i, d, { day: "numeric" })}</b>
                      <small>{dow(d) === 0 ? t({ en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" }) : n ? t({ en: `${n} free`, fr: `${n} libres`, ar: `${n} متاح`, da: `${n} خاويين` }) : t({ en: "Full", fr: "Complet", ar: "ممتلئ", da: "عامر" })}</small>
                    </button>
                  );
                })}
              </div>
              {day && (
                <div className="bs-slots">
                  <p className="bs-slots-day">{fmtLong(i, day)}</p>
                  {([[t({ en: "Morning", fr: "Matin", ar: "الصباح", da: "الصباح" }), morning], [t({ en: "Afternoon", fr: "Après-midi", ar: "بعد الظهر", da: "العشية" }), afternoon]] as const).map(([label, list]) => list.length > 0 && (
                    <div key={label}>
                      <p className="bs-slots-h">{label}</p>
                      <div className="bs-times" role="radiogroup" aria-label={label}>
                        {list.map((s) => (
                          <button key={s.time} type="button" role="radio" aria-checked={slot?.time === s.time} onClick={() => { setSlot(s); }}>
                            {clock(i, s.time)}{pid === "any" && <small>{who(personById(s.person))}</small>}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <button type="button" className="bs-btn" disabled={!slot} onClick={() => go(3)}>{slot ? t({ en: `Continue with ${clock(i, slot.time)}`, fr: `Continuer avec ${clock(i, slot.time)}`, ar: `تابع مع ${clock(i, slot.time)}`, da: `كمّل مع ${clock(i, slot.time)}` }) : t({ en: "Choose a time", fr: "Choisissez un créneau", ar: "اختر موعدًا", da: "ختار وقت" })}</button>
            </section>
          )}

          {step === 3 && tr && slot && day && (
            <form onSubmit={confirm} noValidate aria-labelledby="bf-h3">
              <h2 id="bf-h3">{t({ en: "Your details", fr: "Vos coordonnées", ar: "بياناتك", da: "المعلومات ديالك" })}</h2>
              <div className="bs-seg" role="radiogroup" aria-label={t({ en: "Who is the appointment for?", fr: "Pour qui est ce rendez-vous ?", ar: "لمن هذا الموعد؟", da: "لمن هاد الموعد؟" })}>
                {([["me", { en: "For me", fr: "Pour moi", ar: "لي", da: "ليا أنا" }], ["child", { en: "For my child", fr: "Pour mon enfant", ar: "لطفلي", da: "لولدي" }], ["other", { en: "For someone else", fr: "Pour quelqu’un d’autre", ar: "لشخص آخر", da: "لشي واحد آخر" }]] as const).map(([k, l]) => (
                  <button key={k} type="button" role="radio" aria-checked={pt.forWhom === k} onClick={() => upd("forWhom", k)}>{t(l)}</button>
                ))}
              </div>
              <div className="bs-form-grid">
                {pt.forWhom === "child" && <F id="childName" label={t({ en: "Child's name", fr: "Prénom de l’enfant", ar: "اسم الطفل", da: "السمية ديال الدرّي" })} err={errors.childName} wide><input id="bf-childName" value={pt.childName} onChange={(e) => upd("childName", e.target.value)} aria-invalid={!!errors.childName} aria-describedby={errors.childName ? "bf-childName-err" : undefined} /></F>}
                <F id="first" label={pt.forWhom === "me" ? t({ en: "First name", fr: "Prénom", ar: "الاسم الأول", da: "السمية" }) : t({ en: "Your first name", fr: "Votre prénom", ar: "اسمك الأول", da: "السمية ديالك" })} err={errors.first}><input id="bf-first" autoComplete="given-name" value={pt.first} onChange={(e) => upd("first", e.target.value)} aria-invalid={!!errors.first} aria-describedby={errors.first ? "bf-first-err" : undefined} /></F>
                <F id="last" label={pt.forWhom === "me" ? t({ en: "Last name", fr: "Nom", ar: "اسم العائلة", da: "الكنية" }) : t({ en: "Your last name", fr: "Votre nom", ar: "اسم عائلتك", da: "الكنية ديالك" })} err={errors.last}><input id="bf-last" autoComplete="family-name" value={pt.last} onChange={(e) => upd("last", e.target.value)} aria-invalid={!!errors.last} aria-describedby={errors.last ? "bf-last-err" : undefined} /></F>
                <F id="email" label={t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })} err={errors.email}><input id="bf-email" type="email" autoComplete="email" value={pt.email} onChange={(e) => upd("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "bf-email-err" : undefined} /></F>
                <F id="phone" label={t({ en: "Mobile", fr: "Portable", ar: "الجوال", da: "البورطابل" })} err={errors.phone}><input id="bf-phone" type="tel" autoComplete="tel" value={pt.phone} onChange={(e) => upd("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "bf-phone-err" : undefined} /></F>
                <F id="isNew" label={t({ en: "Have you been to Brightsmile before?", fr: "Êtes-vous déjà venu chez Brightsmile ?", ar: "هل سبق أن زرت Brightsmile؟", da: "واش سبق ليك جيتي لـBrightsmile؟" })}>
                  <select id="bf-isNew" value={pt.isNew ? "new" : "back"} onChange={(e) => upd("isNew", e.target.value === "new")}><option value="new">{t({ en: "No, this is the first visit", fr: "Non, c’est ma première visite", ar: "لا، هذه أول زيارة", da: "لا، هادي أول مرة" })}</option><option value="back">{t({ en: "Yes, I've been before", fr: "Oui, je suis déjà venu", ar: "نعم، زرتكم من قبل", da: "إيه، جيت من قبل" })}</option></select>
                </F>
                <F id="insurer" label={t({ en: "Dental insurance", fr: "Assurance dentaire", ar: "تأمين الأسنان", da: "تأمين السنان" })}>
                  <select id="bf-insurer" value={pt.insurer} onChange={(e) => upd("insurer", e.target.value)}><option value="">{t({ en: "No insurance / paying myself", fr: "Pas d’assurance / je paie moi-même", ar: "بدون تأمين / أدفع بنفسي", da: "بلا تأمين / كنخلص من جيبي" })}</option>{INSURERS.map((x) => <option key={x}>{x}</option>)}<option value={OTHER_PLAN}>{t(insurerLabel[OTHER_PLAN])}</option><option value={CARE}>{t(insurerLabel[CARE])}</option></select>
                </F>
                <F id="notes" label={t({ en: "Anything we should know? (optional)", fr: "Quelque chose à nous signaler ? (facultatif)", ar: "هل هناك ما يجب أن نعرفه؟ (اختياري)", da: "كاين شي حاجة خاصنا نعرفوها؟ (اختياري)" })} wide><textarea id="bf-notes" rows={3} value={pt.notes} onChange={(e) => upd("notes", e.target.value)} placeholder={t({ en: "Nervous about the dentist, a specific tooth, accessibility needs…", fr: "Peur du dentiste, une dent en particulier, besoins d’accessibilité…", ar: "قلق من طبيب الأسنان، سنّ بعينها، احتياجات الوصول…", da: "خايف من طبيب السنان، شي سنة بالضبط، الولوجية…" })} /></F>
              </div>
              <label className="bs-check"><input type="checkbox" checked={pt.sms} onChange={(e) => upd("sms", e.target.checked)} /> {t({ en: "Text me a reminder the day before.", fr: "Envoyez-moi un SMS de rappel la veille.", ar: "أرسلوا لي تذكيرًا برسالة نصية في اليوم السابق.", da: "صيفطو ليا ميساج يفكّرني نهار قبل." })}</label>
              <label className="bs-check" data-err={errors.agree ? true : undefined}><input id="bf-agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); if (errors.agree) setErrors((x) => ({ ...x, agree: "" })); }} /> {t({
                en: `I understand I can cancel or move this appointment for free up to 24 hours before. After that there's a $${LATE_CANCEL_FEE} fee.`,
                fr: `Je comprends que je peux annuler ou déplacer ce rendez-vous gratuitement jusqu’à 24 heures avant. Au-delà, ${usd(i, LATE_CANCEL_FEE)} sont facturés.`,
                ar: `أفهم أنه يمكنني إلغاء هذا الموعد أو نقله مجانًا حتى 24 ساعة قبله، وبعد ذلك تُفرض رسوم قدرها ${usd(i, LATE_CANCEL_FEE)}.`,
                da: `فاهم بلي نقدر نلغي ولا نبدل هاد الموعد بلاش حتى 24 ساعة قبل. من بعد كاين ${usd(i, LATE_CANCEL_FEE)} ديال الخلاص.`,
              })}</label>
              {errors.agree && <p className="bs-err" id="bf-agree-err">{errors.agree}</p>}
              <button className="bs-btn bs-btn-lg" type="submit" disabled={busy}>{busy ? t({ en: "Booking…", fr: "Réservation…", ar: "جارٍ الحجز…", da: "كنحجزو…" }) : resched ? t({ en: "Confirm new time", fr: "Confirmer le nouveau créneau", ar: "أكّد الموعد الجديد", da: "أكّد الوقت الجديد" }) : t({ en: "Confirm appointment", fr: "Confirmer le rendez-vous", ar: "أكّد الموعد", da: "أكّد الموعد" })}</button>
            </form>
          )}
        </div>

        <aside className="bs-summary" aria-label={t({ en: "Your appointment", fr: "Votre rendez-vous", ar: "موعدك", da: "الموعد ديالك" })}>
          <h2>{t({ en: "Your appointment", fr: "Votre rendez-vous", ar: "موعدك", da: "الموعد ديالك" })}</h2>
          <dl>
            <div><dt>{t({ en: "Treatment", fr: "Soin", ar: "العلاج", da: "العلاج" })}</dt><dd>{tr ? t(tr.visit.name) : "—"}{tr && <small>{t({ en: `${tr.visit.mins} minutes`, fr: `${tr.visit.mins} minutes`, ar: `${tr.visit.mins} دقيقة`, da: `${tr.visit.mins} دقيقة` })}</small>}</dd></div>
            <div><dt>{t({ en: "With", fr: "Avec", ar: "مع", da: "مع" })}</dt><dd>{sp ? <span className="bs-sum-who"><Avatar p={sp} size={40} />{t(sp.name)}</span> : pid !== "any" && personById(pid) ? <span className="bs-sum-who"><Avatar p={personById(pid)!} size={40} />{t(personById(pid)!.name)}</span> : tr ? t({ en: "First available", fr: "Premier disponible", ar: "أول موعد متاح", da: "اللي خاوي هو اللول" }) : "—"}</dd></div>
            <div><dt>{t({ en: "When", fr: "Quand", ar: "متى", da: "إمتى" })}</dt><dd>{slot && day ? <>{fmtLong(i, day)}<small>{clock(i, slot.time)}</small></> : "—"}</dd></div>
            <div><dt>{t({ en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" })}</dt><dd>{tr ? priceText(i, tr) : "—"}{tr && <small>{t({
              en: `${t(COVER[tr.cover].label)} care · ${tr.cover === "cosmetic" ? "not covered by insurance" : tr.cover === "preventive" ? "usually fully covered" : "partly covered by most plans"}`,
              fr: `${t(COVER[tr.cover].label)} · ${tr.cover === "cosmetic" ? "non pris en charge par l’assurance" : tr.cover === "preventive" ? "en général pris en charge à 100 %" : "en partie pris en charge par la plupart des assurances"}`,
              ar: `${t(COVER[tr.cover].label)} · ${tr.cover === "cosmetic" ? "لا يغطيه التأمين" : tr.cover === "preventive" ? "يُغطّى بالكامل عادةً" : "تغطيه معظم الخطط جزئيًا"}`,
              da: `${t(COVER[tr.cover].label)} · ${tr.cover === "cosmetic" ? "التأمين ما كيخلصوش" : tr.cover === "preventive" ? "غالبا مغطّي كامل" : "أغلب التأمينات كيخلصو جزء منو"}`,
            })}</small>}</dd></div>
          </dl>
          <p className="bs-muted bs-small">{t({ en: "No payment now. We check your insurance before the visit and give you a written estimate before any treatment.", fr: "Rien à payer maintenant. Nous vérifions votre assurance avant la visite et vous remettons un devis écrit avant tout soin.", ar: "لا دفع الآن. نتحقق من تأمينك قبل الزيارة ونعطيك تقديرًا مكتوبًا قبل أي علاج.", da: "ما كتخلص والو دابا. كنشوفو التأمين ديالك قبل الزيارة وكنعطيوك تقدير مكتوب قبل أي علاج." })}</p>
          <p className="bs-muted bs-small"><bdi>{STREET}</bdi> · {t({ en: "Free parking behind the building.", fr: "Parking gratuit derrière le bâtiment.", ar: "موقف مجاني خلف المبنى.", da: "باركينگ بلاش مور البني." })}</p>
        </aside>
      </div>
    </div>
  );
}

function F({ id, label, err, wide, children }: { id: string; label: string; err?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="bs-field" data-wide={wide || undefined}>
      <label htmlFor={`bf-${id}`}>{label}</label>
      {children}
      {err && <p className="bs-err" id={`bf-${id}-err`}>{err}</p>}
    </div>
  );
}
