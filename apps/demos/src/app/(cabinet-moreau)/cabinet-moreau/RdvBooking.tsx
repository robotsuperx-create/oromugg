"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { uid } from "@/kit/useDemoStore";
import { FORMATS, RDV_TYPES, TEAM, addDays, formatById, isWorkingDay, member, nextWorkingDay, rdvSlots, rdvType, BASE, type FormatId, type MemberId, type Rdv, type RdvTypeId } from "./data";
import { Avatar } from "./parts";
import { useDevis, useFx, useRdvs, useToday } from "./ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/;

/** Prise de rendez-vous : objet, format, créneau réel, coordonnées. Gère aussi la modification (?modifier=). */
export function RdvBooking() {
  const sp = useSearchParams();
  const router = useRouter();
  const today = useToday();
  const { t, rtl, fmt, fmtDay, mon, hh, eur, href } = useFx();
  const [rdvs, setRdvs] = useRdvs();
  const [devisList] = useDevis();
  const editRef = sp.get("modifier");
  const editing = editRef ? rdvs.find((r) => r.ref === editRef && r.status === "confirmé") : undefined;
  const devis = sp.get("devis") ? devisList.find((x) => x.ref === sp.get("devis")) : undefined;
  const initialType = RDV_TYPES.some((x) => x.id === sp.get("type")) ? (sp.get("type") as RdvTypeId) : "decouverte";
  const [type, setType] = useState<RdvTypeId>(initialType);
  const [format, setFormat] = useState<FormatId>("cabinet");
  const [who, setWho] = useState<MemberId | "any">("any");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<{ time: string; who: MemberId } | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", note: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!editing) return;
    setType(editing.type); setFormat(editing.format); setDay(editing.date); setSlot({ time: editing.time, who: editing.who });
    setF({ name: editing.name, email: editing.email, phone: editing.phone, company: editing.company, note: editing.note });
  }, [editing]);
  useEffect(() => {
    if (devis && !editing) setF((x) => (x.email ? x : { ...x, name: devis.name, email: devis.email, company: devis.company, note: t({ fr: `Devis ${devis.ref} : ${eur(devis.monthly)} HT par mois.`, en: `Quote ${devis.ref}: ${eur(devis.monthly)} excl. VAT a month.`, ar: `عرض السعر ${devis.ref}: ${eur(devis.monthly)} قبل الضريبة شهريًا.`, da: `الدوفي ${devis.ref}: ${eur(devis.monthly)} بلا ضريبة فالشهر.` }) }));
  }, [devis, editing, t, eur]);

  const rt = rdvType(type);
  const days = useMemo(() => {
    if (!today) return [];
    const out: string[] = [];
    let d = nextWorkingDay(today);
    while (out.length < 15) { if (isWorkingDay(d)) out.push(d); d = addDays(d, 1); }
    return out;
  }, [today]);
  const avail = useMemo(() => { const others = rdvs.filter((r) => r.ref !== editRef); return days.map((d) => ({ d, slots: rdvSlots(d, rt.mins, who, others) })); }, [days, rt.mins, who, rdvs, editRef]);
  const chosen = day ?? avail.find((a) => a.slots.length)?.d ?? null;
  const daySlots = avail.find((a) => a.d === chosen)?.slots ?? [];
  const slotOk = slot && daySlots.some((s) => s.time === slot.time) ? slot : editing && editing.date === chosen && slot?.time === editing.time ? slot : null;
  const optional = t({ fr: "facultatif", en: "optional", ar: "اختياري", da: "ماشي ضروري" });

  function pick(field: "type" | "format" | "who", v: string) {
    if (field === "type") setType(v as RdvTypeId);
    if (field === "format") setFormat(v as FormatId);
    if (field === "who") setWho(v as MemberId | "any");
    setSlot(null);
  }

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!slotOk || !chosen) er.slot = t({ fr: "Choisissez un créneau.", en: "Choose a time slot.", ar: "اختر موعدًا.", da: "ختار شي وقت." });
    if (!f.name.trim()) er.name = t({ fr: "Indiquez votre nom.", en: "Please enter your name.", ar: "يُرجى إدخال اسمك.", da: "عافاك كتب السمية ديالك." });
    if (!EMAIL_RE.test(f.email.trim())) er.email = t({ fr: "Saisissez un e-mail valide, par exemple nom@entreprise.fr.", en: "Enter a valid email, like name@company.com.", ar: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@company.com.", da: "دخّل إيميل صحيح، بحال name@company.com." });
    if (format === "tel" ? !PHONE_RE.test(f.phone.trim()) : f.phone.trim() && !PHONE_RE.test(f.phone.trim())) er.phone = format === "tel"
      ? t({ fr: "Indiquez le numéro auquel nous vous appellerons.", en: "Enter the number we should call (a French number).", ar: "أدخل الرقم الذي سنتصل بك عليه (رقم فرنسي).", da: "كتب النمرة اللي غادي نعيطو ليك فيها (نمرة فرنسية)." })
      : t({ fr: "Ce numéro ne semble pas valide.", en: "This number doesn’t look valid (French format).", ar: "يبدو أن هذا الرقم غير صحيح (الصيغة الفرنسية).", da: "هاد النمرة ما بايناش صحيحة (الصيغة الفرنسية)." });
    setErr(er);
    const first = Object.keys(er)[0];
    if (first) { document.getElementById(`rv-${first}`)?.focus(); return; }
    setBusy(true);
    await new Promise((res) => setTimeout(res, 700));
    const ref = editing?.ref ?? `RV-${uid().slice(0, 5).toUpperCase()}`;
    const r: Rdv = { ref, type, format, date: chosen!, time: slotOk!.time, who: slotOk!.who, name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), company: f.company.trim(), note: f.note.trim(), devis: devis?.ref ?? editing?.devis, status: "confirmé", createdAt: editing?.createdAt ?? Date.now() };
    setRdvs((l) => [r, ...l.filter((x) => x.ref !== ref)]);
    router.push(href(`${BASE}/rendez-vous/${ref}${editing ? "?modifie=1" : ""}`));
  }

  const inp = (k: keyof typeof f) => ({ id: `rv-${k}`, value: f[k], "aria-invalid": err[k] ? true : undefined, "aria-describedby": err[k] ? `rv-${k}-e` : undefined, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: "" }); } });
  const mins = (n: number) => t({ fr: `${n} min`, en: `${n} min`, ar: `${n} دقيقة`, da: `${n} دقيقة` });

  return (
    <form className="cm-book" onSubmit={confirm} noValidate>
      <div className="cm-book-main">
        {editing && <p className="cm-flash">{t({ fr: <>Vous modifiez le rendez-vous <bdi>{editing.ref}</bdi> du {fmtDay(editing.date)} à {hh(editing.time)}.</>, en: <>You are changing meeting <bdi>{editing.ref}</bdi> on {fmtDay(editing.date)} at {hh(editing.time)}.</>, ar: <>أنت تعدّل الموعد <bdi dir="ltr">{editing.ref}</bdi> بتاريخ {fmtDay(editing.date)} على الساعة {hh(editing.time)}.</>, da: <>راك كتبدل الموعد <bdi dir="ltr">{editing.ref}</bdi> ديال {fmtDay(editing.date)} مع {hh(editing.time)}.</> })}</p>}
        <fieldset className="cm-fs">
          <legend className="cm-h3">{t({ fr: "1. Objet du rendez-vous", en: "1. What the meeting is about", ar: "1. موضوع الموعد", da: "1. على شنو الموعد" })}</legend>
          <div className="cm-choices">
            {RDV_TYPES.map((x) => (
              <label key={x.id} className="cm-choice" data-on={type === x.id || undefined}>
                <input type="radio" name="type" value={x.id} checked={type === x.id} onChange={() => pick("type", x.id)} />
                <b>{t(x.label)}</b><span className="cm-choice-meta">{mins(x.mins)} · {t(x.price)}</span><span>{t(x.desc)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="cm-fs">
          <legend className="cm-h3">{t({ fr: "2. Format", en: "2. Format", ar: "2. الصيغة", da: "2. الطريقة" })}</legend>
          <div className="cm-seg">{FORMATS.map((x) => <button type="button" key={x.id} aria-pressed={format === x.id} onClick={() => pick("format", x.id)}>{t(x.label)}</button>)}</div>
          <p className="cm-muted">{t(formatById(format).detail)}</p>
          <label className="cm-fld cm-fld-s"><span>{t({ fr: "Avec", en: "With", ar: "مع", da: "مع" })}</span>
            <select value={who} onChange={(e) => pick("who", e.target.value)}>
              <option value="any">{t({ fr: "Le premier expert disponible", en: "The first available accountant", ar: "أول خبير متاح", da: "أول خبير خاوي" })}</option>
              {TEAM.filter((m) => m.expert).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </label>
        </fieldset>
        <fieldset className="cm-fs">
          <legend className="cm-h3" id="rv-slot" tabIndex={-1}>{t({ fr: "3. Date et heure", en: "3. Date and time", ar: "3. التاريخ والساعة", da: "3. النهار والساعة" })}</legend>
          {!today ? <div className="cm-skel cm-skel-s" aria-hidden="true" /> : (
            <>
              <div className="cm-days" role="radiogroup" aria-label={t({ fr: "Jour", en: "Day", ar: "اليوم", da: "النهار" })}>
                {avail.map((a) => (
                  <button type="button" role="radio" aria-checked={chosen === a.d} key={a.d} disabled={!a.slots.length} onClick={() => { setDay(a.d); setSlot(null); setErr({ ...err, slot: "" }); }}>
                    <small>{fmt(a.d, { weekday: "short" }).replace(".", "")}</small><b>{Number(a.d.slice(8, 10))}</b><small>{mon(a.d)}</small>
                    <i>{a.slots.length ? t({ fr: `${a.slots.length} créneau${a.slots.length > 1 ? "x" : ""}`, en: `${a.slots.length} slot${a.slots.length > 1 ? "s" : ""}`, ar: `${a.slots.length} ${a.slots.length > 2 && a.slots.length <= 10 ? "مواعيد" : "موعد"}`, da: `${a.slots.length} ${a.slots.length > 1 ? "مواعيد" : "موعد"}` }) : t({ fr: "complet", en: "full", ar: "محجوز", da: "عامر" })}</i>
                  </button>
                ))}
              </div>
              {chosen && (
                <div className="cm-times" role="radiogroup" aria-label={t({ fr: `Heures le ${fmtDay(chosen)}`, en: `Times on ${fmtDay(chosen)}`, ar: `الساعات يوم ${fmtDay(chosen)}`, da: `السوايع نهار ${fmtDay(chosen)}` })}>
                  {daySlots.map((s) => <button type="button" role="radio" aria-checked={slotOk?.time === s.time} key={s.time} onClick={() => { setSlot(s); setErr({ ...err, slot: "" }); }}>{hh(s.time)}</button>)}
                </div>
              )}
              {err.slot && <p className="cm-err">{err.slot}</p>}
            </>
          )}
        </fieldset>
        <fieldset className="cm-fs">
          <legend className="cm-h3">{t({ fr: "4. Vos coordonnées", en: "4. Your details", ar: "4. معلوماتك", da: "4. المعلومات ديالك" })}</legend>
          <div className="cm-row2">
            <div><label className="cm-fld"><span>{t({ fr: "Nom et prénom", en: "Full name", ar: "الاسم الكامل", da: "السمية والكنية" })}</span><input {...inp("name")} autoComplete="name" /></label>{err.name && <p className="cm-err" id="rv-name-e">{err.name}</p>}</div>
            <div><label className="cm-fld"><span>{t({ fr: "E-mail", en: "Email", ar: "البريد الإلكتروني", da: "الإيميل" })}</span><input {...inp("email")} type="email" autoComplete="email" /></label>{err.email && <p className="cm-err" id="rv-email-e">{err.email}</p>}</div>
            <div><label className="cm-fld"><span>{t({ fr: "Téléphone", en: "Phone", ar: "الهاتف", da: "التيليفون" })}{format === "tel" ? "" : ` (${optional})`}</span><input {...inp("phone")} type="tel" autoComplete="tel" placeholder="06 12 34 56 78" /></label>{err.phone && <p className="cm-err" id="rv-phone-e">{err.phone}</p>}</div>
            <div><label className="cm-fld"><span>{t({ fr: "Entreprise", en: "Company", ar: "المقاولة", da: "الشركة" })} ({optional})</span><input {...inp("company")} autoComplete="organization" /></label></div>
          </div>
          <label className="cm-fld"><span>{t({ fr: "Ce que vous souhaitez aborder", en: "What you would like to discuss", ar: "ما تود مناقشته", da: "على شنو بغيتي نهضرو" })} ({optional})</span><textarea {...inp("note")} rows={3} /></label>
        </fieldset>
      </div>
      <aside className="cm-book-side" aria-label={t({ fr: "Votre rendez-vous", en: "Your meeting", ar: "موعدك", da: "الموعد ديالك" })}>
        <p className="cm-eyebrow">{t({ fr: "Votre rendez-vous", en: "Your meeting", ar: "موعدك", da: "الموعد ديالك" })}</p>
        <h2>{t(rt.label)}</h2>
        <dl className="cm-facts">
          <div><dt>{t({ fr: "Durée", en: "Length", ar: "المدة", da: "المدة" })}</dt><dd>{t({ fr: `${rt.mins} minutes`, en: `${rt.mins} minutes`, ar: `${rt.mins} دقيقة`, da: `${rt.mins} دقيقة` })} · {t(rt.price)}</dd></div>
          <div><dt>{t({ fr: "Format", en: "Format", ar: "الصيغة", da: "الطريقة" })}</dt><dd>{t(formatById(format).label)}</dd></div>
          <div><dt>{t({ fr: "Quand", en: "When", ar: "متى", da: "إمتى" })}</dt><dd>{slotOk && chosen ? `${fmtDay(chosen)}${rtl ? "،" : ","} ${hh(slotOk.time)}` : t({ fr: "Choisissez un créneau", en: "Choose a slot", ar: "اختر موعدًا", da: "ختار شي وقت" })}</dd></div>
        </dl>
        {slotOk && <div className="cm-ob-mgr"><Avatar m={member(slotOk.who)} size="sm" /><p><small>{t({ fr: "Avec", en: "With", ar: "مع", da: "مع" })}</small><b>{member(slotOk.who).name}</b></p></div>}
        <button className="cm-btn" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ fr: "Réservation…", en: "Booking…", ar: "جارٍ الحجز…", da: "كنحجزو…" }) : editing ? t({ fr: "Enregistrer la modification", en: "Save the change", ar: "حفظ التعديل", da: "سجل التبديل" }) : t({ fr: "Confirmer le rendez-vous", en: "Confirm the meeting", ar: "تأكيد الموعد", da: "أكد الموعد" })}</button>
        <p className="cm-fine">{t({ fr: "Modifiable ou annulable jusqu’à la veille. Vos coordonnées servent uniquement à organiser ce rendez-vous.", en: "You can change or cancel it until the day before. Your details are used only to arrange this meeting.", ar: "يمكن تعديله أو إلغاؤه حتى اليوم السابق. تُستعمل معلوماتك فقط لتنظيم هذا الموعد.", da: "تقدر تبدلو ولا تلغيه حتى للنهار اللي قبلو. المعلومات ديالك غير باش نوجدو هاد الموعد." })}</p>
      </aside>
    </form>
  );
}
