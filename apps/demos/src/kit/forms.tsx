"use client";
import { useState, type ReactNode } from "react";
import { useHasI18n, useI18n } from "./i18n/client";
import { ltr, type Lang } from "./i18n/core";
import { useDemoStore, uid } from "./useDemoStore";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select" | "date"; required?: boolean; options?: string[]; placeholder?: string; autoComplete?: string; half?: boolean };

const T = {
  en: { required: "Please fill this in.", email: "Enter a valid email, like name@example.com.", consent: "I agree to be contacted about this request.", send: "Send message", sending: "Sending", ref: "Reference", again: "Send another message" },
  fr: { required: "Merci de remplir ce champ.", email: "Saisissez un e-mail valide, par exemple nom@exemple.fr.", consent: "J’accepte d’être recontacté au sujet de cette demande.", send: "Envoyer", sending: "Envoi", ref: "Référence", again: "Envoyer un autre message" },
  ar: { required: "يُرجى ملء هذا الحقل.", email: `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@example.com")}.`, consent: "أوافق على التواصل معي بخصوص هذا الطلب.", send: "إرسال الرسالة", sending: "جارٍ الإرسال", ref: "المرجع", again: "إرسال رسالة أخرى" },
  da: { required: "عافاك عمّر هاد الخانة.", email: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.`, consent: "موافق يتواصلو معايا على هاد الطلب.", send: "صيفط الرسالة", sending: "كنصيفطو", ref: "المرجع", again: "صيفط رسالة أخرى" },
};

/**
 * A real form: labelled fields, inline validation on blur and submit, a consent box,
 * a busy state and a confirmation with a reference number. Messages are kept in the
 * visitor's browser for this example site.
 */
export function SmartForm({ site, fields, submitLabel, success, lang = "en", consent = true }: {
  site: string; fields: Field[]; submitLabel?: string; success: (ref: string, values: Record<string, string>) => ReactNode; lang?: Lang; consent?: boolean;
}) {
  const i18n = useI18n();
  const t = T[useHasI18n() ? i18n.lang : lang];
  const [, setInbox] = useDemoStore<{ id: string; at: string; values: Record<string, string> }[]>(`${site}-inbox`, []);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ ref: string; values: Record<string, string> } | null>(null);

  const check = (f: Field, v = values[f.name] ?? "") => {
    if (f.required && !v.trim()) return t.required;
    if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t.email;
    return "";
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    fields.forEach((f) => { const m = check(f); if (m) errs[f.name] = m; });
    if (consent && values.__consent !== "yes") errs.__consent = t.required;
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
    setDone({ ref, values });
  }

  if (done) {
    return (
      <div className="kit-form-done" role="status">
        {success(done.ref, done.values)}
        <p className="kit-form-ref">{t.ref}: <b dir="ltr">{done.ref}</b></p>
        <button type="button" className="kit-link" onClick={() => { setDone(null); setValues({}); }}>{t.again}</button>
      </div>
    );
  }

  return (
    <form className="kit-form" noValidate onSubmit={submit}>
      {fields.map((f) => {
        const id = `${site}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id, name: f.name, value: values[f.name] ?? "", required: f.required, placeholder: f.placeholder, autoComplete: f.autoComplete,
          "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setValues((v) => ({ ...v, [f.name]: e.target.value })); if (err) setErrors((x) => ({ ...x, [f.name]: "" })); },
          onBlur: () => { const m = check(f); setErrors((x) => ({ ...x, [f.name]: m })); },
        };
        return (
          <div key={f.name} className="kit-field" data-half={f.half || undefined}>
            <label htmlFor={id}>{f.label}{f.required && <span aria-hidden="true"> *</span>}</label>
            {f.type === "textarea" ? <textarea rows={5} {...common} />
              : f.type === "select" ? <select {...common}><option value="">—</option>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
              : <input type={f.type ?? "text"} {...common} />}
            {err && <p className="kit-err" id={`${id}-err`}>{err}</p>}
          </div>
        );
      })}
      {consent && (
        <div className="kit-field kit-consent">
          <label><input type="checkbox" name="__consent" checked={values.__consent === "yes"} onChange={(e) => { setValues((v) => ({ ...v, __consent: e.target.checked ? "yes" : "" })); setErrors((x) => ({ ...x, __consent: "" })); }} aria-invalid={errors.__consent ? true : undefined} /> {t.consent}</label>
          {errors.__consent && <p className="kit-err">{errors.__consent}</p>}
        </div>
      )}
      <button className="kit-submit" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? `${t.sending}…` : submitLabel ?? t.send}</button>
    </form>
  );
}
