"use client";
import { Badge, Button, Field, Modal, Section, Skeleton, translate, useI18n, useToast, type Lang, type TxObj } from "@orom/saas-kit";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { db, friendlyText, LANES, useClinic, useClinicFormat, type Clinic, type Service } from "@/lib/data";
import { fmtMinutes } from "@/lib/time";

const CURRENCIES = ["USD", "EUR", "GBP", "CAD"];
const TERMS = [0, 7, 14, 30, 45, 60, 90];
/** Service colours on offer: the clinic's muted palette, then two deeper tones. */
const COLORS = [...LANES, "#7a6a58", "#5d6f8a"];

const W = {
  midnight: { en: "Midnight", fr: "Minuit", ar: "منتصف الليل", da: "نص الليل" },
  onReceipt: { en: "Due on receipt", fr: "À réception", ar: "عند الاستلام", da: "ملي توصل" },
  daysFrom: { en: "{n} days from the session date", fr: "{n} jours après la séance", ar: "{n} يومًا من تاريخ الجلسة", da: "{n} يوم من نهار الحصة" },
  enterName: { en: "Enter the clinic name.", fr: "Saisissez le nom du cabinet.", ar: "أدخل اسم العيادة.", da: "دخّل سمية العيادة." },
  badEmail: { en: "Enter a valid email address, or leave it empty.", fr: "Saisissez une adresse e-mail valide, ou laissez vide.", ar: "أدخل بريدًا إلكترونيًا صالحًا، أو اتركه فارغًا.", da: "دخّل إيميل صحيح، ولا خليه خاوي." },
  closeAfterOpen: { en: "Closing time must be after opening time.", fr: "L’heure de fermeture doit suivre l’heure d’ouverture.", ar: "يجب أن يكون وقت الإغلاق بعد وقت الافتتاح.", da: "خاص وقت السدّان يكون من بعد وقت الحلّان." },
  saved: { en: "Clinic details saved", fr: "Coordonnées du cabinet enregistrées", ar: "حُفظت بيانات العيادة", da: "تسجلو المعلومات ديال العيادة" },
  details: { en: "Clinic details", fr: "Coordonnées du cabinet", ar: "بيانات العيادة", da: "المعلومات ديال العيادة" },
  detailsDesc: { en: "Shown on invoices and used to lay out the schedule.", fr: "Affichées sur les factures et utilisées pour l’agenda.", ar: "تظهر على الفواتير وتُستخدم لتنظيم الجدول.", da: "كيبانو ف الفاكتورات وكيتستعملو ف الأجندة." },
  detailsLocked: { en: "Shown on invoices and used to lay out the schedule. Only the clinic owner can change them.", fr: "Affichées sur les factures et utilisées pour l’agenda. Seul le titulaire peut les modifier.", ar: "تظهر على الفواتير وتُستخدم لتنظيم الجدول. وحده مالك العيادة يمكنه تغييرها.", da: "كيبانو ف الفاكتورات وكيتستعملو ف الأجندة. غير مول العيادة اللي يقدر يبدّلهم." },
  name: { en: "Clinic name", fr: "Nom du cabinet", ar: "اسم العيادة", da: "سمية العيادة" },
  address: { en: "Address on invoices", fr: "Adresse sur les factures", ar: "العنوان على الفواتير", da: "العنوان ف الفاكتورات" },
  addressPh: { en: "Street, city, postcode", fr: "Rue, ville, code postal", ar: "الشارع، المدينة، الرمز البريدي", da: "الزنقة، المدينة، الكود البريدي" },
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" },
  email: { en: "Email for patients", fr: "E-mail pour les patients", ar: "البريد الإلكتروني للمرضى", da: "الإيميل ديال المرضى" },
  opens: { en: "Opens at", fr: "Ouverture", ar: "يفتح الساعة", da: "كتحل مع" },
  closes: { en: "Closes at", fr: "Fermeture", ar: "يغلق الساعة", da: "كتسد مع" },
  tz: { en: "Time zone", fr: "Fuseau horaire", ar: "المنطقة الزمنية", da: "المنطقة الزمنية" },
  tzHint: { en: "The schedule is laid out in this time zone on every device.", fr: "L’agenda suit ce fuseau horaire sur tous les appareils.", ar: "يُعرض الجدول بهذه المنطقة الزمنية على كل الأجهزة.", da: "الأجندة كتمشي بهاد الساعة ف كاع الأجهزة." },
  currency: { en: "Currency", fr: "Devise", ar: "العملة", da: "العملة" },
  terms: { en: "Payment terms", fr: "Délai de paiement", ar: "شروط الدفع", da: "أجل الخلاص" },
  termsHint: { en: "Applies to new invoices. Invoices already issued keep their due date.", fr: "S’applique aux nouvelles factures. Les factures déjà émises gardent leur échéance.", ar: "ينطبق على الفواتير الجديدة. تحتفظ الفواتير الصادرة بتاريخ استحقاقها.", da: "كيتطبّق على الفاكتورات الجداد. اللي خرجو كيبقاو بالأجل ديالهم." },
  discard: { en: "Discard changes", fr: "Annuler les modifications", ar: "تجاهل التغييرات", da: "لغي التبديلات" },
  save: { en: "Save details", fr: "Enregistrer", ar: "حفظ البيانات", da: "سجّل المعلومات" },
  notSet: { en: "Not set", fr: "Non renseigné", ar: "غير محدد", da: "ما محددش" },
  hours: { en: "Opening hours", fr: "Horaires", ar: "ساعات العمل", da: "أوقات الخدمة" },
  hoursValue: { en: "{from} to {to}", fr: "De {from} à {to}", ar: "من {from} إلى {to}", da: "من {from} حتى ل {to}" },
  svcName: { en: "Give the service a name.", fr: "Donnez un nom à la prestation.", ar: "اختر اسمًا للخدمة.", da: "عطي سمية للخدمة." },
  svcLength: { en: "Length must be between 5 and 480 minutes.", fr: "La durée doit être comprise entre 5 et 480 minutes.", ar: "يجب أن تكون المدة بين 5 و480 دقيقة.", da: "خاص المدة تكون بين 5 و480 دقيقة." },
  svcPrice: { en: "Enter a price of 0 or more.", fr: "Saisissez un prix de 0 ou plus.", ar: "أدخل سعرًا يساوي 0 أو أكثر.", da: "دخّل ثمن ديال 0 ولا كثر." },
  svcInUse: { en: "This service is on existing appointments, so it can't be deleted. Hide it from booking instead.", fr: "Cette prestation figure sur des rendez-vous existants : elle ne peut pas être supprimée. Masquez-la plutôt.", ar: "هذه الخدمة مرتبطة بمواعيد قائمة، فلا يمكن حذفها. أخفِها من الحجز بدلًا من ذلك.", da: "هاد الخدمة كاينة ف شي مواعد، ما يمكنش تمسحها. خبّيها من الحجز عوض هادشي." },
  savedSvc: { en: "{name} saved", fr: "{name} enregistrée", ar: "حُفظت {name}", da: "{name} تسجلات" },
  addedSvc: { en: "{name} added", fr: "{name} ajoutée", ar: "أُضيفت {name}", da: "{name} تزادت" },
  deletedSvc: { en: "{name} deleted", fr: "{name} supprimée", ar: "حُذفت {name}", da: "{name} تمسحات" },
  editSvc: { en: "Edit {name}", fr: "Modifier {name}", ar: "تعديل {name}", da: "بدّل {name}" },
  addSvc: { en: "Add a service", fr: "Ajouter une prestation", ar: "إضافة خدمة", da: "زيد خدمة" },
  delete: { en: "Delete", fr: "Supprimer", ar: "حذف", da: "مسح" },
  cancel: { en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "لغي" },
  saveSvc: { en: "Save service", fr: "Enregistrer", ar: "حفظ الخدمة", da: "سجّل الخدمة" },
  addSvcBtn: { en: "Add service", fr: "Ajouter la prestation", ar: "إضافة الخدمة", da: "زيد الخدمة" },
  nameLabel: { en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" },
  namePh: { en: "e.g. Sports massage", fr: "ex. Massage sportif", ar: "مثال: تدليك رياضي", da: "مثلا: ماساج رياضي" },
  length: { en: "Length in minutes", fr: "Durée en minutes", ar: "المدة بالدقائق", da: "المدة بالدقايق" },
  price: { en: "Price ({cur})", fr: "Prix ({cur})", ar: "السعر ({cur})", da: "الثمن ({cur})" },
  color: { en: "Colour of the service", fr: "Couleur de la prestation", ar: "لون الخدمة", da: "اللون ديال الخدمة" },
  bookable: { en: "Patients can be booked for this service", fr: "Les patients peuvent réserver cette prestation", ar: "يمكن حجز هذه الخدمة للمرضى", da: "المرضى يقدرو يتحجزو لهاد الخدمة" },
  services: { en: "Services and prices", fr: "Prestations et tarifs", ar: "الخدمات والأسعار", da: "الخدمات والأثمنة" },
  servicesDesc: { en: "What patients can be booked for, how long it takes and what it costs. New invoices use these prices.", fr: "Ce que les patients peuvent réserver, sa durée et son prix. Les nouvelles factures utilisent ces tarifs.", ar: "ما يمكن حجزه للمرضى ومدته وتكلفته. تستخدم الفواتير الجديدة هذه الأسعار.", da: "شنو يقدرو المرضى يحجزو، شحال كياخد ديال الوقت وشحال كيسوا. الفاكتورات الجداد كتستعمل هاد الأثمنة." },
  servicesLocked: { en: "What patients can be booked for. Only the clinic owner can change services and prices.", fr: "Ce que les patients peuvent réserver. Seul le titulaire peut modifier prestations et tarifs.", ar: "ما يمكن حجزه للمرضى. وحده مالك العيادة يمكنه تغيير الخدمات والأسعار.", da: "شنو يقدرو المرضى يحجزو. غير مول العيادة اللي يقدر يبدّل الخدمات والأثمنة." },
  noServices: { en: "No services yet. Add the first one so appointments can be booked.", fr: "Aucune prestation pour l’instant. Ajoutez-en une pour pouvoir réserver.", ar: "لا خدمات بعد. أضف أول خدمة لتتمكن من حجز المواعيد.", da: "مازال ما كاين حتى خدمة. زيد الأولى باش تقدر تحجز المواعد." },
  thService: { en: "Service", fr: "Prestation", ar: "الخدمة", da: "الخدمة" },
  thLength: { en: "Length", fr: "Durée", ar: "المدة", da: "المدة" },
  thPrice: { en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" },
  thBooked: { en: "Booked, last 30 days", fr: "Réservées, 30 derniers jours", ar: "الحجوزات، آخر 30 يومًا", da: "تحجزات، 30 يوم اللخرين" },
  thStatus: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  thActions: { en: "Actions", fr: "Actions", ar: "إجراءات", da: "إجراءات" },
  min: { en: "{n} min", fr: "{n} min", ar: "{n} د", da: "{n} د" },
  isBookable: { en: "Bookable", fr: "Réservable", ar: "قابلة للحجز", da: "تتحجز" },
  hiddenSvc: { en: "Hidden", fr: "Masquée", ar: "مخفية", da: "مخبّية" },
  edit: { en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" },
  editAria: { en: "Edit {name}", fr: "Modifier {name}", ar: "تعديل {name}", da: "بدّل {name}" },
  colorName: { en: "Colour {n}", fr: "Couleur {n}", ar: "اللون {n}", da: "اللون {n}" },
} satisfies Record<string, TxObj>;

const hour = (h: number, locale: string, lang: Lang) => (h === 24 ? translate(W.midnight, lang) : fmtMinutes(h * 60, locale));
const termsLabel = (d: number, lang: Lang) => (d === 0 ? translate(W.onReceipt, lang) : translate(W.daysFrom, lang, { n: d }));
const currencyName = (code: string, locale: string) => {
  try { const n = new Intl.DisplayNames([locale], { type: "currency" }).of(code); return n ? `${n[0].toLocaleUpperCase(locale)}${n.slice(1)} (${code})` : code; } catch { return code; }
};

function timeZones(current: string) {
  const all = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf?.("timeZone")
    ?? ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Toronto", "Europe/London", "Europe/Paris", "Europe/Berlin", "Africa/Casablanca", "Asia/Dubai", "Australia/Sydney"];
  return all.includes(current) ? all : [current, ...all];
}

type Details = Pick<Clinic, "name" | "address" | "phone" | "email" | "opens_at" | "closes_at" | "timezone" | "currency" | "payment_terms_days">;
const pick = (c: Clinic): Details => ({
  name: c.name, address: c.address, phone: c.phone, email: c.email, opens_at: c.opens_at, closes_at: c.closes_at,
  timezone: c.timezone, currency: c.currency, payment_terms_days: c.payment_terms_days,
});

function ClinicDetails({ clinic, onSaved }: { clinic: Clinic; onSaved: () => Promise<void> }) {
  const toast = useToast();
  const { tx, lang, locale } = useI18n();
  const [f, setF] = useState<Details>(() => pick(clinic));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => setF(pick(clinic)), [clinic]);
  const zones = useMemo(() => timeZones(clinic.timezone), [clinic.timezone]);
  const currencies = useMemo(() => (CURRENCIES.includes(f.currency) ? CURRENCIES : [f.currency, ...CURRENCIES]), [f.currency]);
  const changed = (Object.keys(f) as (keyof Details)[]).filter((k) => f[k] !== pick(clinic)[k]);
  const set = <K extends keyof Details>(k: K, v: Details[K]) => setF((x) => ({ ...x, [k]: v }));

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setError(tx(W.enterName));
    if (f.email.trim() && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(f.email.trim())) return setError(tx(W.badEmail));
    if (f.closes_at <= f.opens_at) return setError(tx(W.closeAfterOpen));
    setBusy(true); setError(null);
    const patch = Object.fromEntries(changed.map((k) => [k, typeof f[k] === "string" ? (f[k] as string).trim() : f[k]]));
    const { error: err } = await db().from("cf_clinics").update(patch).eq("id", clinic.id);
    if (err) { setBusy(false); return setError(friendlyText(err, lang)); }
    await onSaved();
    setBusy(false);
    toast(W.saved, "good");
  }

  return (
    <Section title={W.details} description={tx(W.detailsDesc)}>
      <form className="cf-form" onSubmit={save} noValidate>
        <Field label={W.name}><input className="k-input" value={f.name} maxLength={120} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label={W.address}><input className="k-input" value={f.address} maxLength={200} autoComplete="street-address" placeholder={tx(W.addressPh)} onChange={(e) => set("address", e.target.value)} /></Field>
        <div className="cf-form-row">
          <Field label={W.phone}><input className="k-input" type="tel" dir="ltr" value={f.phone} maxLength={40} autoComplete="tel" onChange={(e) => set("phone", e.target.value)} /></Field>
          <Field label={W.email}><input className="k-input" type="email" dir="ltr" value={f.email} maxLength={254} autoComplete="email" onChange={(e) => set("email", e.target.value)} /></Field>
        </div>
        <div className="cf-form-row">
          <Field label={W.opens}>
            <select className="k-select" value={f.opens_at} onChange={(e) => set("opens_at", Number(e.target.value))}>
              {Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{hour(h, locale, lang)}</option>)}
            </select>
          </Field>
          <Field label={W.closes}>
            <select className="k-select" value={f.closes_at} onChange={(e) => set("closes_at", Number(e.target.value))}>
              {Array.from({ length: 24 }, (_, i) => i + 1).map((h) => <option key={h} value={h} disabled={h <= f.opens_at}>{hour(h, locale, lang)}</option>)}
            </select>
          </Field>
        </div>
        <div className="cf-form-row">
          <Field label={W.tz} hint={tx(W.tzHint)}>
            <select className="k-select" dir="ltr" value={f.timezone} onChange={(e) => set("timezone", e.target.value)}>
              {zones.map((z) => <option key={z} value={z}>{z.replace(/_/g, " ")}</option>)}
            </select>
          </Field>
          <Field label={W.currency}>
            <select className="k-select" value={f.currency} onChange={(e) => set("currency", e.target.value)}>
              {currencies.map((c) => <option key={c} value={c}>{currencyName(c, locale)}</option>)}
            </select>
          </Field>
        </div>
        <Field label={W.terms} hint={tx(W.termsHint)}>
          <select className="k-select" value={f.payment_terms_days} onChange={(e) => set("payment_terms_days", Number(e.target.value))}>
            {[...new Set([...TERMS, f.payment_terms_days])].sort((a, b) => a - b).map((d) => <option key={d} value={d}>{termsLabel(d, lang)}</option>)}
          </select>
        </Field>
        {error && <p className="k-form-error" role="alert">{error}</p>}
        <div className="k-row-end">
          <Button type="button" variant="ghost" disabled={!changed.length || busy} onClick={() => { setF(pick(clinic)); setError(null); }}>{tx(W.discard)}</Button>
          <Button type="submit" variant="primary" busy={busy} disabled={!changed.length}>{tx(W.save)}</Button>
        </div>
      </form>
    </Section>
  );
}

type Draft = { id?: string; name: string; duration: string; price: string; color: string; active: boolean };

function ServiceDialog({ draft, currency, clinicId, onClose, onSaved }: { draft: Draft | null; currency: string; clinicId: string; onClose: () => void; onSaved: (msg: string) => Promise<void> }) {
  const { tx, lang } = useI18n();
  const [f, setF] = useState<Draft | null>(draft);
  const [busy, setBusy] = useState<"save" | "delete" | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { setF(draft); setError(null); }, [draft]);

  async function save(e?: FormEvent) {
    e?.preventDefault();
    if (!f) return;
    const minutes = Number(f.duration), price = Number(f.price.replace(",", "."));
    if (!f.name.trim()) return setError(tx(W.svcName));
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 480) return setError(tx(W.svcLength));
    if (!Number.isFinite(price) || price < 0 || price > 100000) return setError(tx(W.svcPrice));
    setBusy("save"); setError(null);
    const row = { name: f.name.trim(), duration_min: minutes, price_cents: Math.round(price * 100), color: f.color, active: f.active };
    const { error: err } = f.id
      ? await db().from("cf_services").update(row).eq("id", f.id)
      : await db().from("cf_services").insert({ ...row, clinic_id: clinicId });
    setBusy(null);
    if (err) return setError(friendlyText(err, lang));
    await onSaved(tx(f.id ? W.savedSvc : W.addedSvc, { name: row.name }));
  }

  async function remove() {
    if (!f?.id) return;
    setBusy("delete"); setError(null);
    const { error: err } = await db().from("cf_services").delete().eq("id", f.id);
    setBusy(null);
    if (err) return setError(err.code === "23503" ? tx(W.svcInUse) : friendlyText(err, lang));
    await onSaved(tx(W.deletedSvc, { name: f.name }));
  }

  return (
    <Modal open={!!draft} onClose={onClose} title={draft?.id ? tx(W.editSvc, { name: draft.name }) : W.addSvc}
      footer={<>
        {f?.id && <Button variant="danger" className="cf-modal-left" busy={busy === "delete"} onClick={remove}>{tx(W.delete)}</Button>}
        <Button variant="ghost" onClick={onClose}>{tx(W.cancel)}</Button>
        <Button variant="primary" busy={busy === "save"} onClick={() => save()}>{tx(f?.id ? W.saveSvc : W.addSvcBtn)}</Button>
      </>}>
      {f && (
        <form className="k-stack" onSubmit={save} noValidate>
          <Field label={W.nameLabel}><input className="k-input" value={f.name} maxLength={80} placeholder={tx(W.namePh)} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
          <div className="cf-form-row">
            <Field label={W.length}><input className="k-input" type="number" inputMode="numeric" min={5} max={480} step={5} value={f.duration} onChange={(e) => setF({ ...f, duration: e.target.value })} /></Field>
            <Field label={tx(W.price, { cur: currency })}><input className="k-input" type="number" inputMode="decimal" min={0} step="0.01" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} /></Field>
          </div>
          <fieldset className="cf-swatches">
            <legend className="k-field-label">{tx(W.color)}</legend>
            {[...new Set([...COLORS, f.color])].map((c, i) => (
              <label key={c} className="cf-swatch" style={{ background: c }}>
                <input type="radio" name="svc-color" value={c} checked={f.color === c} onChange={() => setF({ ...f, color: c })} />
                <span className="k-sr">{tx(W.colorName, { n: i + 1 })}</span>
              </label>
            ))}
          </fieldset>
          <label className="k-check-line"><input type="checkbox" checked={f.active} onChange={(e) => setF({ ...f, active: e.target.checked })} /><span>{tx(W.bookable)}</span></label>
          {error && <p className="k-form-error" role="alert">{error}</p>}
        </form>
      )}
    </Modal>
  );
}

export default function ClinicSettings() {
  const { clinic, services, role, reload } = useClinic();
  const fmt = useClinicFormat();
  const { tx, lang, locale } = fmt;
  const toast = useToast();
  const [booked, setBooked] = useState<Map<string, number> | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const owner = role === "owner";

  useEffect(() => {
    if (!clinic) return;
    db().from("cf_appointments").select("service_id").gte("starts_at", new Date(Date.now() - 30 * 86_400_000).toISOString()).neq("status", "cancelled")
      .then(({ data }) => {
        const m = new Map<string, number>();
        for (const r of (data ?? []) as { service_id: string }[]) m.set(r.service_id, (m.get(r.service_id) ?? 0) + 1);
        setBooked(m);
      });
  }, [clinic]);

  if (!clinic) return <Skeleton h={320} />;
  const edit = (s: Service) => setDraft({ id: s.id, name: s.name, duration: String(s.duration_min), price: (s.price_cents / 100).toFixed(2), color: s.color, active: s.active });
  const notSet = tx(W.notSet);

  return (
    <>
      {owner ? <ClinicDetails clinic={clinic} onSaved={reload} /> : (
        <Section title={W.details} description={tx(W.detailsLocked)}>
          <dl className="k-facts">
            <div><dt>{tx(W.name)}</dt><dd>{clinic.name}</dd></div>
            <div><dt>{tx(W.address)}</dt><dd>{clinic.address || notSet}</dd></div>
            <div><dt>{tx(W.phone)}</dt><dd>{clinic.phone ? <bdi dir="ltr">{clinic.phone}</bdi> : notSet}</dd></div>
            <div><dt>{tx(W.hours)}</dt><dd>{tx(W.hoursValue, { from: hour(clinic.opens_at, locale, lang), to: hour(clinic.closes_at, locale, lang) })}</dd></div>
            <div><dt>{tx(W.tz)}</dt><dd><bdi dir="ltr">{clinic.timezone.replace(/_/g, " ")}</bdi></dd></div>
            <div><dt>{tx(W.currency)}</dt><dd>{currencyName(clinic.currency, locale)}</dd></div>
            <div><dt>{tx(W.terms)}</dt><dd>{termsLabel(clinic.payment_terms_days, lang)}</dd></div>
          </dl>
        </Section>
      )}
      <Section
        title={W.services}
        description={tx(owner ? W.servicesDesc : W.servicesLocked)}
        aside={owner ? <Button variant="primary" onClick={() => setDraft({ name: "", duration: "30", price: "", color: COLORS[services.length % COLORS.length], active: true })}>{tx(W.addSvcBtn)}</Button> : undefined}
      >
        {services.length === 0 ? <p className="k-note-line">{tx(W.noServices)}</p> : (
          <div className="table-scroll">
            <table className="svc-table">
              <thead><tr><th>{tx(W.thService)}</th><th className="num">{tx(W.thLength)}</th><th className="num">{tx(W.thPrice)}</th><th className="num">{tx(W.thBooked)}</th><th>{tx(W.thStatus)}</th>{owner && <th><span className="k-sr">{tx(W.thActions)}</span></th>}</tr></thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.id}>
                    <td><span className="svc-dot" style={{ ["--s" as string]: s.color }} aria-hidden />{fmt.svc(s.name)}</td>
                    <td className="num">{tx(W.min, { n: s.duration_min })}</td>
                    <td className="num">{fmt.cents(s.price_cents)}</td>
                    <td className="num">{booked ? fmt.num(booked.get(s.id) ?? 0) : "–"}</td>
                    <td>{s.active ? <Badge tone="good">{tx(W.isBookable)}</Badge> : <Badge>{tx(W.hiddenSvc)}</Badge>}</td>
                    {owner && <td className="svc-act"><button type="button" className="k-link" onClick={() => edit(s)} aria-label={tx(W.editAria, { name: fmt.svc(s.name) })}>{tx(W.edit)}</button></td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
      <ServiceDialog draft={draft} currency={clinic.currency} clinicId={clinic.id} onClose={() => setDraft(null)}
        onSaved={async (msg) => { await reload(); setDraft(null); toast(msg, "good"); }} />
    </>
  );
}
