"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { uid, useDemoStore } from "@/kit/useDemoStore";
import { CADENCES, RESOLUTIONS } from "./data";
import { PREFILL_EVENT, type Prefill } from "./handoff";

/** Select options are stored as codes (`30cm`, `weekly`) and shown in the page's language. */
type Field = { name: string; label: Tx; type?: "text" | "email" | "textarea" | "select"; required?: boolean; options?: [string, Tx][]; placeholder?: Tx; autoComplete?: string; half?: boolean };

const FIELDS: Field[] = [
  { name: "org", label: { en: "Organisation", fr: "Organisation", ar: "المؤسسة", da: "المؤسسة" }, required: true, half: true, autoComplete: "organization" },
  { name: "email", label: { en: "Work email", fr: "E-mail professionnel", ar: "البريد الإلكتروني للعمل", da: "الإيميل ديال الخدمة" }, type: "email", required: true, half: true, autoComplete: "email" },
  { name: "area", label: { en: "Area of interest", fr: "Zone d’intérêt", ar: "منطقة الاهتمام", da: "المنطقة اللي كتهمك" }, required: true, placeholder: { en: "A place name, coordinates or a rough description", fr: "Un nom de lieu, des coordonnées ou une description approximative", ar: "اسم مكان، أو إحداثيات، أو وصف تقريبي", da: "سمية ديال بلاصة، الإحداثيات ولا وصف تقريبي" } },
  { name: "resolution", label: { en: "Resolution", fr: "Résolution", ar: "الدقّة", da: "الدقة" }, type: "select", options: RESOLUTIONS, required: true, half: true },
  { name: "cadence", label: { en: "Cadence", fr: "Cadence", ar: "التواتر", da: "شحال من مرة" }, type: "select", options: CADENCES, required: true, half: true },
  { name: "notes", label: { en: "What are you looking for", fr: "Ce que vous cherchez", ar: "عمّ تبحث", da: "شنو كتقلب عليه" }, type: "textarea", placeholder: { en: "Change alerts, a baseline, a one-off capture, dates that matter", fr: "Alertes de changement, une image de référence, une capture unique, des dates importantes", ar: "تنبيهات بالتغييرات، صورة مرجعية، التقاط لمرة واحدة، تواريخ مهمّة", da: "تنبيهات ديال التغيير، تصويرة مرجعية، تصويرة وحدة، تواريخ مهمين" } },
];

const RES_CODES = RESOLUTIONS.map(([c]) => c), CAD_CODES = CADENCES.map(([c]) => c);
const clean = (p: Prefill): Record<string, string> => {
  const out: Record<string, string> = {};
  if (p.area) out.area = p.area.slice(0, 160);
  if (p.notes) out.notes = p.notes.slice(0, 600);
  if (p.resolution && RES_CODES.includes(p.resolution)) out.resolution = p.resolution;
  if (p.cadence && CAD_CODES.includes(p.cadence)) out.cadence = p.cadence;
  return out;
};

/**
 * The tasking request. Same behaviour as the shared form (inline validation, consent, a reference on
 * success, kept in this browser), plus one thing the shared form cannot do: other parts of the page
 * can hand it an area, a pass or a product, through an event or the query string.
 */
export function RequestForm({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const fields = compact ? FIELDS.filter((f) => f.name !== "notes") : FIELDS;
  const [, setInbox] = useDemoStore<{ id: string; at: string; values: Record<string, string> }[]>("vantage-inbox", []);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [filled, setFilled] = useState<string | null>(null);
  const [done, setDone] = useState<{ ref: string; values: Record<string, string> } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const apply = (p: Prefill, focus: boolean) => {
      const v = clean(p);
      if (!Object.keys(v).length) return;
      setDone(null);
      setValues((old) => ({ ...old, ...v }));
      setErrors((old) => Object.fromEntries(Object.entries(old).filter(([k]) => !(k in v))));
      setFilled(v.area ? t({ en: `Filled in for ${v.area}.`, fr: `Prérempli pour ${v.area}.`, ar: `مُلئ مسبقًا لـ ${v.area}.`, da: `تعمّر ل ${v.area}.` }) : t({ en: "Filled in from your selection.", fr: "Prérempli d’après votre sélection.", ar: "مُلئ مسبقًا حسب اختيارك.", da: "تعمّر على حساب داكشي اللي ختاريتي." }));
      if (focus) setTimeout(() => (form.current?.elements.namedItem("org") as HTMLElement | null)?.focus({ preventScroll: true }), 700);
    };
    const q = new URLSearchParams(location.search);
    apply({ area: q.get("area") ?? undefined, notes: q.get("notes") ?? undefined, resolution: q.get("resolution") ?? undefined, cadence: q.get("cadence") ?? undefined }, false);
    const on = (e: Event) => apply((e as CustomEvent<Prefill>).detail ?? {}, true);
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const check = (f: Field, v = values[f.name] ?? "") => {
    if (f.required && !v.trim()) return t({ en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هاد الخانة." });
    if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t({ en: "Enter a valid email, like name@company.com.", fr: "Saisissez un e-mail valide, par exemple nom@entreprise.fr.", ar: `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@company.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@company.com")}.` });
    return "";
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    fields.forEach((f) => { const m = check(f); if (m) errs[f.name] = m; });
    if (values.__consent !== "yes") errs.__consent = t({ en: "Please tick the box so a planner can reply.", fr: "Cochez la case pour qu’un planificateur puisse vous répondre.", ar: "يُرجى التأشير على المربع حتى يتمكّن مخطّط من الرد.", da: "عافاك علّم على الخانة باش يقدر يجاوبك پلانيفيكاتور." });
    setErrors(errs);
    if (Object.keys(errs).length) {
      const firstBad = fields.find((f) => errs[f.name])?.name ?? "__consent";
      (e.currentTarget.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const ref = uid().toUpperCase();
    setInbox((x) => [{ id: ref, at: new Date().toISOString(), values }, ...x].slice(0, 20));
    setBusy(false);
    setFilled(null);
    setDone({ ref, values });
  }

  if (done) {
    const v = done.values;
    const res = t(RESOLUTIONS.find(([c]) => c === v.resolution)?.[1] ?? { en: v.resolution ?? "", fr: v.resolution ?? "", ar: v.resolution ?? "" });
    const email = <bdi dir="ltr">{v.email}</bdi>;
    return (
      <div className="kit-form-done" role="status">
        <h3>{t({ en: "Tasking request received", fr: "Demande de programmation reçue", ar: "تم استلام طلب التكليف", da: "طلب البرمجة وصلنا" })}</h3>
        <p>{t({
          en: <>Thanks, {v.org}. A mission planner is checking the next passes over {v.area} at {res}. You will have a quote and the first capture window at {email} within the hour.</>,
          fr: <>Merci, {v.org}. Un planificateur de mission vérifie les prochains passages au-dessus de {v.area} à {res}. Vous recevrez un devis et la première fenêtre de capture à {email} dans l’heure.</>,
          ar: <>شكرًا، {v.org}. يتحقّق مخطّط المهام من المرورات التالية فوق {v.area} بدقّة {res}. سيصلك عرض السعر وأول نافذة التقاط على {email} خلال ساعة.</>,
          da: <>شكرا، {v.org}. پلانيفيكاتور ديال المهام كيشوف الدوزات الجايين فوق {v.area} ب {res}. غادي يوصلك الثمن وأول وقت ديال التصويرة ف {email} ف ساعة.</>,
        })}</p>
        <p className="kit-form-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}: <b dir="ltr">{done.ref}</b></p>
        <button type="button" className="kit-link" onClick={() => { setDone(null); setValues({}); }}>{t({ en: "Send another request", fr: "Envoyer une autre demande", ar: "أرسل طلبًا آخر", da: "صيفط طلب آخر" })}</button>
      </div>
    );
  }

  return (
    <form ref={form} className="kit-form" noValidate onSubmit={submit}>
      {filled && <p className="vt-filled vt-mono" role="status"><span aria-hidden="true" />{filled}</p>}
      {fields.map((f) => {
        const id = `vantage-${f.name}`;
        const err = errors[f.name];
        const common = {
          id, name: f.name, value: values[f.name] ?? "", required: f.required, placeholder: f.placeholder && t(f.placeholder), autoComplete: f.autoComplete,
          "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setValues((v) => ({ ...v, [f.name]: e.target.value })); if (err) setErrors((x) => ({ ...x, [f.name]: "" })); },
          onBlur: () => { const m = check(f); setErrors((x) => ({ ...x, [f.name]: m })); },
        };
        return (
          <div key={f.name} className="kit-field" data-half={f.half || undefined}>
            <label htmlFor={id}>{t(f.label)}{f.required && <span aria-hidden="true"> *</span>}</label>
            {f.type === "textarea" ? <textarea rows={4} {...common} />
              : f.type === "select" ? <select {...common}><option value="">{t({ en: "Choose", fr: "Choisir", ar: "اختر", da: "ختار" })}</option>{f.options?.map(([code, label]) => <option key={code} value={code}>{t(label)}</option>)}</select>
              : <input type={f.type ?? "text"} {...common} />}
            {err && <p className="kit-err" id={`${id}-err`}>{err}</p>}
          </div>
        );
      })}
      <div className="kit-field kit-consent">
        <label><input type="checkbox" name="__consent" checked={values.__consent === "yes"} onChange={(e) => { setValues((v) => ({ ...v, __consent: e.target.checked ? "yes" : "" })); setErrors((x) => ({ ...x, __consent: "" })); }} aria-invalid={errors.__consent ? true : undefined} /> {t({ en: "I agree to be contacted about this request.", fr: "J’accepte d’être recontacté au sujet de cette demande.", ar: "أوافق على التواصل معي بخصوص هذا الطلب.", da: "موافق يتواصلو معايا على هاد الطلب." })}</label>
        {errors.__consent && <p className="kit-err">{errors.__consent}</p>}
      </div>
      <button className="kit-submit" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Sending…", fr: "Envoi…", ar: "جارٍ الإرسال…", da: "كنصيفطو…" }) : t({ en: "Request imagery", fr: "Demander des images", ar: "اطلب صورًا", da: "طلب التصاور" })}</button>
    </form>
  );
}
