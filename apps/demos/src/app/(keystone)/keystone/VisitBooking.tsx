"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { uid } from "@/kit/useDemoStore";
import { BASE, KINDS, WINDOWS, addDays, finishById, fmt, inArea, money, sqft, windowFree, windowText, type Visit } from "./data";
import { useEstimates, useToday, useVisits } from "./ui";

export function VisitBooking() {
  const i = useI18n();
  const { t } = i;
  const params = useSearchParams();
  const router = useRouter();
  const today = useToday();
  const [ests] = useEstimates();
  const [, setVisits] = useVisits();
  const [day, setDay] = useState<string | null>(null);
  const [win, setWin] = useState<string | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "", zip: "", notes: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  if (!today) return <div className="ks-section"><div className="ks-skeleton" /></div>;
  const est = ests.find((e) => e.id === params.get("est")) ?? ests[0];
  if (!est) {
    return (
      <section className="ks-section ks-narrow">
        <p className="ks-lead">{t({ en: "Start with an estimate so the estimator knows what you have in mind.", fr: "Commencez par une estimation pour que l’estimateur sache ce que vous avez en tête.", ar: "ابدأ بتقدير كي يعرف المقدّر ما يدور في ذهنك.", da: "بدا بتقدير باش المقدر يعرف شنو ف بالك." })}</p>
        <Link className="ks-btn" href={`${BASE}/estimate`}>{t({ en: "Get an instant estimate", fr: "Obtenir une estimation immédiate", ar: "احصل على تقدير فوري", da: "خود تقدير دغيا" })}</Link>
      </section>
    );
  }
  const days = Array.from({ length: 16 }, (_, n) => addDays(today, n + 1)).filter((d) => new Date(d + "T12:00:00").getDay() !== 0).slice(0, 12);
  const zipState = f.zip.length === 5 ? (inArea(f.zip) ? "in" : "out") : null;
  const upd = (k: keyof typeof f, v: string) => { setF({ ...f, [k]: v }); if (errs[k]) setErrs({ ...errs, [k]: "" }); };
  const up = (s: string) => (i.lang === "en" ? s.toUpperCase() : s);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!day || !win) x.when = t({ en: "Choose a day and a time window.", fr: "Choisissez un jour et un créneau.", ar: "اختر يومًا وفترة زمنية.", da: "ختار نهار ووقت." });
    if (!f.name.trim()) x.name = t({ en: "Add your name.", fr: "Indiquez votre nom.", ar: "أضف اسمك.", da: "زيد السمية ديالك." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) x.email = t({ en: "Enter a valid email.", fr: "Saisissez un e-mail valide.", ar: "أدخل بريدًا إلكترونيًا صحيحًا.", da: "دخّل إيميل صحيح." });
    if (!/^[\d\s()+.-]{7,}$/.test(f.phone)) x.phone = t({ en: "Add a phone number for the estimator.", fr: "Indiquez un numéro de téléphone pour l’estimateur.", ar: "أضف رقم هاتف للمقدّر.", da: "زيد نمرة التيليفون للمقدر." });
    if (f.address.trim().length < 5) x.address = t({ en: "Add the address of the property.", fr: "Indiquez l’adresse du bien.", ar: "أضف عنوان العقار.", da: "زيد العنوان ديال الدار." });
    if (!/^\d{5}$/.test(f.zip)) x.zip = t({ en: "Add a 5-digit ZIP code.", fr: "Indiquez un code postal à 5 chiffres.", ar: "أضف رمزًا بريديًا من 5 أرقام.", da: "زيد كود بريدي فيه 5 ديال الأرقام." });
    setErrs(x);
    if (Object.keys(x).length) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 800));
    const ref = `KS-${uid().toUpperCase().slice(0, 5)}`;
    const v: Visit = { ref, est, day: day!, window: win!, ...f, status: "booked", createdAt: Date.now() };
    setVisits((l) => [v, ...l]);
    router.push(i.href(`${BASE}/visit/${ref}?new=1`));
  }

  const k = KINDS[est.kind];
  const upgrades = est.extras.length ? t({ en: ` · ${est.extras.length} upgrade${est.extras.length > 1 ? "s" : ""}`, fr: ` · ${est.extras.length} option${est.extras.length > 1 ? "s" : ""}`, ar: ` · ${est.extras.length === 1 ? "إضافة واحدة" : est.extras.length === 2 ? "إضافتان" : `${est.extras.length} إضافات`}`, da: ` · ${est.extras.length === 1 ? "زيادة وحدة" : est.extras.length === 2 ? "جوج زيادات" : `${est.extras.length} زيادات`}` }) : "";
  return (
    <section className="ks-section ks-visit-grid">
      <form onSubmit={submit} noValidate className="ks-visit-form">
        <h2 className="ks-h3">{t({ en: "1. Pick a time", fr: "1. Choisissez un moment", ar: "1. اختر موعدًا", da: "1. ختار الوقت" })}</h2>
        <div className="ks-days" role="radiogroup" aria-label={t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}>
          {days.map((d) => { const n = WINDOWS.filter((w) => windowFree(d, w)).length; return <button key={d} type="button" role="radio" aria-checked={day === d} disabled={!n} onClick={() => { setDay(d); setWin(null); setErrs({ ...errs, when: "" }); }}><small className="ks-mono">{up(fmt(i, d, { weekday: "short" }))}</small><b>{fmt(i, d, { day: "numeric" })}</b><small>{n ? t({ en: `${n} open`, fr: `${n} libres`, ar: `${n} متاحة`, da: `${n} خاويين` }) : t({ en: "Full", fr: "Complet", ar: "ممتلئ", da: "عامر" })}</small></button>; })}
        </div>
        {day && <div className="ks-windows" role="radiogroup" aria-label={t({ en: "Time window", fr: "Créneau", ar: "الفترة الزمنية", da: "الوقت" })}>{WINDOWS.map((w) => <button key={w} type="button" role="radio" aria-checked={win === w} disabled={!windowFree(day, w)} onClick={() => { setWin(w); setErrs({ ...errs, when: "" }); }}>{windowText(i, w)}</button>)}</div>}
        {errs.when && <p className="ks-err">{errs.when}</p>}
        <h2 className="ks-h3">{t({ en: "2. Where and who", fr: "2. Où et qui", ar: "2. المكان والشخص", da: "2. فين وشكون" })}</h2>
        <div className="ks-form-grid">
          <div className="ks-field" data-wide><label htmlFor="v-address">{t({ en: "Property address", fr: "Adresse du bien", ar: "عنوان العقار", da: "العنوان ديال الدار" })}</label><input id="v-address" autoComplete="street-address" value={f.address} onChange={(e) => upd("address", e.target.value)} aria-invalid={!!errs.address} />{errs.address && <p className="ks-err">{errs.address}</p>}</div>
          <div className="ks-field"><label htmlFor="v-zip">{t({ en: "ZIP code", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" })}</label><input id="v-zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={(e) => upd("zip", e.target.value.replace(/\D/g, ""))} aria-invalid={!!errs.zip} />{errs.zip ? <p className="ks-err">{errs.zip}</p> : zipState && <p className={zipState === "in" ? "ks-ok" : "ks-warn"}>{zipState === "in" ? t({ en: "We work in your area.", fr: "Nous intervenons dans votre secteur.", ar: "نعمل في منطقتك.", da: "كنخدمو ف المنطقة ديالك." }) : t({ en: "That's outside our usual area. Book anyway and we'll confirm whether we can help.", fr: "C’est en dehors de notre secteur habituel. Réservez quand même et nous vous confirmerons si nous pouvons aider.", ar: "هذا خارج نطاقنا المعتاد. احجز على أي حال وسنؤكد لك إن كنا نستطيع المساعدة.", da: "هادي برا المنطقة العادية ديالنا. حجز حتى هاكا ونأكدو ليك واش نقدرو نعاونوك." })}</p>}</div>
          <div className="ks-field"><label htmlFor="v-name">{t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" })}</label><input id="v-name" autoComplete="name" value={f.name} onChange={(e) => upd("name", e.target.value)} aria-invalid={!!errs.name} />{errs.name && <p className="ks-err">{errs.name}</p>}</div>
          <div className="ks-field"><label htmlFor="v-email">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label><input id="v-email" type="email" autoComplete="email" value={f.email} onChange={(e) => upd("email", e.target.value)} aria-invalid={!!errs.email} />{errs.email && <p className="ks-err">{errs.email}</p>}</div>
          <div className="ks-field"><label htmlFor="v-phone">{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</label><input id="v-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => upd("phone", e.target.value)} aria-invalid={!!errs.phone} />{errs.phone && <p className="ks-err">{errs.phone}</p>}</div>
          <div className="ks-field" data-wide><label htmlFor="v-notes">{t({ en: "Anything we should know?", fr: "Quelque chose à nous signaler ?", ar: "هل هناك ما يجب أن نعرفه؟", da: "كاين شي حاجة خاصنا نعرفوها؟" })} <small>{t({ en: "(optional)", fr: "(facultatif)", ar: "(اختياري)", da: "(اختياري)" })}</small></label><textarea id="v-notes" rows={3} value={f.notes} onChange={(e) => upd("notes", e.target.value)} placeholder={t({ en: "Parking, pets, the year the house was built, photos you can email us…", fr: "Stationnement, animaux, année de construction de la maison, photos à nous envoyer par e-mail…", ar: "المواقف، الحيوانات الأليفة، سنة بناء البيت، صور يمكنك إرسالها إلينا بالبريد…", da: "الباركينگ، الحيوانات، العام اللي تبنات فيه الدار، تصاور تقدر تصيفطهم لينا ف الإيميل…" })} /></div>
        </div>
        <button className="ks-btn" type="submit" disabled={busy}>{busy ? t({ en: "Booking…", fr: "Réservation…", ar: "جارٍ الحجز…", da: "كنحجزو…" }) : day && win ? t({ en: `Book ${fmt(i, day)}, ${windowText(i, win)}`, fr: `Réserver ${fmt(i, day)}, ${windowText(i, win)}`, ar: `احجز ${fmt(i, day)}، ${windowText(i, win)}`, da: `حجز ${fmt(i, day)}، ${windowText(i, win)}` }) : t({ en: "Book my site visit", fr: "Réserver ma visite", ar: "احجز زيارتي الميدانية", da: "حجز الزيارة ديالي" })}</button>
      </form>
      <aside className="ks-result">
        <p className="ks-mono ks-label">{t({ en: `Your estimate · ${t(k.name)}`, fr: `Votre estimation · ${t(k.name)}`, ar: `تقديرك · ${t(k.name)}`, da: `التقدير ديالك · ${t(k.name)}` })}</p>
        <p className="ks-range">{money(i, est.low)} – {money(i, est.high)}</p>
        <p className="ks-mono ks-sub">{sqft(i, est.size)} · {t(finishById(est.finish).name)}{upgrades}</p>
        <p className="ks-fine">{t({ en: "At the visit we measure, check what's behind the walls where we can, and talk through finishes. Your fixed quote follows within five working days.", fr: "Lors de la visite, nous mesurons, regardons derrière les murs quand c’est possible et parlons des finitions. Votre devis ferme suit sous cinq jours ouvrés.", ar: "في الزيارة نقيس، ونتحقق مما خلف الجدران حيث يمكن، ونتحدث عن التشطيبات. ويصلك عرض السعر الثابت خلال خمسة أيام عمل.", da: "ف الزيارة كنقيسو، كنشوفو شنو مور الحيوط فين نقدرو، وكنهضرو على الفينيسيون. والدوفي الثابت كيوصلك ف ظرف خمسة أيام ديال الخدمة." })}</p>
        <Link className="ks-link ks-link-light" href={`${BASE}/estimate?type=${est.kind}`}>{t({ en: "Change the estimate", fr: "Modifier l’estimation", ar: "غيّر التقدير", da: "بدّل التقدير" })} {i.rtl ? "←" : "→"}</Link>
      </aside>
    </section>
  );
}
