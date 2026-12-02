"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { CARGO, HUB_NAMES, MODE_LABEL, city, type Prefill } from "./data";

type Values = { company: string; email: string; from: string; to: string; cargo: string; weight: string; mode: string; notes: string; consent: string };
const EMPTY: Values = { company: "", email: "", from: "", to: "", cargo: "", weight: "", mode: "", notes: "", consent: "" };
const MODES: Tx[] = [
  { en: "Whatever is fastest", fr: "Le plus rapide", ar: "الأسرع أيًّا كان", da: "اللي أسرع" },
  { en: "Whatever is cheapest", fr: "Le moins cher", ar: "الأرخص أيًّا كان", da: "اللي أرخص" },
  MODE_LABEL.road, MODE_LABEL.rail, MODE_LABEL.air, MODE_LABEL.ocean,
];
const REQUIRED: (keyof Values)[] = ["company", "email", "from", "to", "cargo"];
const PREFILL_KEYS = ["from", "to", "weight", "mode", "cargo", "notes"] as const;

/**
 * The quote request. It can arrive half filled: any link on the page carrying data-prefill
 * (a service row, the lane estimator) writes its lane, weight and mode into the form, and so do
 * the same fields in the address when someone lands from another page.
 */
export function QuoteForm() {
  const { t, num, rtl } = useI18n();
  const [, setInbox] = useDemoStore<{ id: string; at: string; values: Record<string, string> }[]>("meridian-inbox", []);
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ ref: string; values: Values } | null>(null);
  const [carried, setCarried] = useState("");
  const company = useRef<HTMLInputElement>(null);
  const arrow = rtl ? "←" : "→";
  const unit = t({ en: "kg", fr: "kg", ar: "كغ", da: "كيلو" });
  const place = t({ en: "City or port", fr: "Ville ou port", ar: "مدينة أو ميناء", da: "مدينة ولا مرسى" });

  useEffect(() => {
    const apply = (p: Prefill, focus: boolean) => {
      const clean: Partial<Values> = {};
      for (const k of PREFILL_KEYS) if (typeof p[k] === "string" && p[k]) clean[k] = p[k]!.slice(0, 400);
      if (!Object.keys(clean).length) return;
      setDone(null);
      setV((x) => ({ ...x, ...clean }));
      setErrors({});
      const route = clean.from && clean.to ? `${clean.from} ${arrow} ${clean.to}` : clean.from ?? clean.to ?? "";
      const bits = [route, clean.weight ? `${num(Number(clean.weight))} ${unit}` : "", clean.mode ? clean.mode.toLowerCase() : ""].filter(Boolean);
      setCarried(bits.join(" · "));
      if (focus) setTimeout(() => company.current?.focus({ preventScroll: true }), 650);
    };
    const q = new URLSearchParams(location.search);
    const fromUrl: Prefill = {};
    for (const k of PREFILL_KEYS) { const x = q.get(k); if (x) fromUrl[k] = x; }
    apply(fromUrl, false);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.<HTMLElement>("[data-prefill]");
      if (!a?.dataset.prefill) return;
      try { apply(JSON.parse(a.dataset.prefill) as Prefill, true); } catch { /* a malformed attribute fills nothing */ }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const check = (k: keyof Values, val = v[k]) => {
    if (REQUIRED.includes(k) && !val.trim()) return t({ en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هاد الخانة." });
    if (k === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return t({ en: "Enter a valid email, like name@company.com.", fr: "Saisissez un e-mail valide, par exemple nom@entreprise.fr.", ar: `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@company.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@company.com")}.` });
    if (k === "weight" && val && !/^[\d.,\s]+$/.test(val)) return t({ en: "Numbers only, in kilograms.", fr: "Des chiffres uniquement, en kilogrammes.", ar: "أرقام فقط، بالكيلوغرام.", da: "غير الأرقام، بالكيلو." });
    return "";
  };
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: "" }));
  };
  const blur = (k: keyof Values) => () => setErrors((x) => ({ ...x, [k]: check(k) }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs: Partial<Record<keyof Values, string>> = {};
    (Object.keys(EMPTY) as (keyof Values)[]).forEach((k) => { const m = check(k); if (m) errs[k] = m; });
    if (v.consent !== "yes") errs.consent = t({ en: "Please tick this so we may reply.", fr: "Cochez cette case pour que nous puissions répondre.", ar: "يُرجى التأشير هنا حتى نتمكّن من الرد.", da: "عافاك علّم هنا باش نقدرو نجاوبوك." });
    setErrors(errs);
    const firstBad = (Object.keys(EMPTY) as (keyof Values)[]).find((k) => errs[k]);
    if (firstBad) {
      (e.currentTarget.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const ref = `Q-${uid().toUpperCase().slice(0, 6)}`;
    setInbox((x) => [{ id: ref, at: new Date().toISOString(), values: v }, ...x].slice(0, 20));
    setBusy(false);
    setDone({ ref, values: v });
  }

  if (done) {
    return (
      <div className="kit-form-done md-form-done" role="status" data-no-motion>
        <p className="md-mono md-form-k">{t({ en: "Request received", fr: "Demande reçue", ar: "تم استلام الطلب", da: "الطلب وصلنا" })}</p>
        <h3>{t({ en: "Quote on its way", fr: "Votre prix arrive", ar: "عرض السعر في الطريق", da: "الثمن جاي فالطريق" })}</h3>
        <p>{t({
          en: <>Thanks, {done.values.company}. A planner who runs {done.values.from} → {done.values.to} is pricing it now. You will have a firm rate at {done.values.email} within two working hours.</>,
          fr: <>Merci, {done.values.company}. Un planificateur qui gère {done.values.from} → {done.values.to} le chiffre en ce moment. Vous recevrez un prix ferme à {done.values.email} sous deux heures ouvrées.</>,
          ar: <>شكرًا، {done.values.company}. مخطّط يدير خط {done.values.from} ← {done.values.to} يحسب السعر الآن. سيصلك سعر نهائي على <bdi dir="ltr">{done.values.email}</bdi> خلال ساعتي عمل.</>,
          da: <>شكرا، {done.values.company}. پلانيفيكاتور اللي كيخدم الخط {done.values.from} ← {done.values.to} كيحسب الثمن دابا. غادي يوصلك ثمن نهائي ف <bdi dir="ltr">{done.values.email}</bdi> ف جوج سوايع ديال الخدمة.</>,
        })}</p>
        <p className="kit-form-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}: <b dir="ltr">{done.ref}</b></p>
        <button type="button" className="kit-link" onClick={() => { setDone(null); setV(EMPTY); setCarried(""); }}>{t({ en: "Request another quote", fr: "Demander un autre prix", ar: "اطلب عرض سعر آخر", da: "طلب ثمن آخر" })}</button>
      </div>
    );
  }

  const field = (k: keyof Values, label: string, node: (common: Record<string, unknown>) => React.ReactNode, half = true) => {
    const id = `md-q-${k}`;
    const err = errors[k];
    const common = { id, name: k, value: v[k], onChange: set(k), onBlur: blur(k), required: REQUIRED.includes(k) || undefined, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined };
    return (
      <div className="kit-field" data-half={half || undefined}>
        <label htmlFor={id}>{label}{REQUIRED.includes(k) && <span aria-hidden="true"> *</span>}</label>
        {node(common)}
        {err && <p className="kit-err" id={`${id}-err`}>{err}</p>}
      </div>
    );
  };

  return (
    <form className="kit-form md-form" noValidate onSubmit={submit} data-no-motion>
      {carried && <p className="md-form-carried" role="status"><span className="md-mono">{t({ en: "Carried over", fr: "Repris", ar: "تم نقله", da: "تنقل" })}</span>{carried}</p>}
      {field("company", t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" }), (c) => <input ref={company} type="text" autoComplete="organization" {...c} />)}
      {field("email", t({ en: "Work email", fr: "E-mail professionnel", ar: "البريد الإلكتروني للعمل", da: "الإيميل ديال الخدمة" }), (c) => <input type="email" autoComplete="email" {...c} />)}
      {field("from", t({ en: "From", fr: "Départ", ar: "من", da: "من" }), (c) => <input type="text" list="md-hubs" placeholder={place} {...c} />)}
      {field("to", t({ en: "To", fr: "Arrivée", ar: "إلى", da: "حتى ل" }), (c) => <input type="text" list="md-hubs" placeholder={place} {...c} />)}
      {field("cargo", t({ en: "Cargo", fr: "Marchandise", ar: "البضاعة", da: "السلعة" }), (c) => <select {...c}><option value="">{t({ en: "Choose", fr: "Choisir", ar: "اختر", da: "ختار" })}</option>{CARGO.map((o) => <option key={o.en}>{t(o)}</option>)}</select>)}
      {field("weight", t({ en: "Weight (kg)", fr: "Poids (kg)", ar: "الوزن (كغ)", da: "الوزن (كيلو)" }), (c) => <input type="text" inputMode="numeric" dir="ltr" placeholder={t({ en: "e.g. 12,000", fr: "ex. 12 000", ar: "مثلًا 12,000", da: "بحال 12,000" })} {...c} />)}
      {field("mode", t({ en: "Mode", fr: "Mode", ar: "الوسيلة", da: "الوسيلة" }), (c) => <select {...c}><option value="">{t({ en: "No preference", fr: "Sans préférence", ar: "لا تفضيل", da: "كيفما جات" })}</option>{MODES.map((o) => <option key={o.en}>{t(o)}</option>)}</select>, false)}
      {field("notes", t({ en: "Anything we should know", fr: "Ce que nous devrions savoir", ar: "ما ينبغي أن نعرفه", da: "شي حاجة خصنا نعرفوها" }), (c) => <textarea rows={4} placeholder={t({ en: "Pickup dates, hazmat class, delivery window", fr: "Dates d’enlèvement, classe de danger, créneau de livraison", ar: "مواعيد الاستلام، فئة الخطورة، نافذة التسليم", da: "تواريخ الهزّان، الصنف ديال الخطورة، وقت التسليم" })} {...c} />, false)}
      <datalist id="md-hubs">{HUB_NAMES.map((h) => <option key={h} value={t(city(h))} />)}</datalist>
      <div className="kit-field kit-consent">
        <label>
          <input type="checkbox" name="consent" checked={v.consent === "yes"} onChange={(e) => { setV((x) => ({ ...x, consent: e.target.checked ? "yes" : "" })); setErrors((x) => ({ ...x, consent: "" })); }} aria-invalid={errors.consent ? true : undefined} />
          {" "}{t({ en: "I agree to be contacted about this request.", fr: "J’accepte d’être recontacté au sujet de cette demande.", ar: "أوافق على التواصل معي بخصوص هذا الطلب.", da: "موافق يتواصلو معايا على هاد الطلب." })}
        </label>
        {errors.consent && <p className="kit-err">{errors.consent}</p>}
      </div>
      <button className="kit-submit md-btn" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Sending…", fr: "Envoi…", ar: "جارٍ الإرسال…", da: "كنصيفطو…" }) : t({ en: "Request a quote", fr: "Demander un prix", ar: "اطلب عرض سعر", da: "طلب الثمن" })}</button>
      <p className="md-form-note">{t({ en: "Spot rates in two working hours. Contract volumes: a planner calls within a day.", fr: "Prix spot en deux heures ouvrées. Volumes sous contrat : un planificateur vous appelle dans la journée.", ar: "الأسعار الفورية خلال ساعتي عمل. كميات العقود: يتصل بك مخطّط خلال يوم.", da: "الثمن ديال المرة وحدة ف جوج سوايع ديال الخدمة. الكميات ديال العقد: پلانيفيكاتور كيعيّط ليك ف نهار." })}</p>
    </form>
  );
}
