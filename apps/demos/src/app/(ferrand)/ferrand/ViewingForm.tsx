"use client";
import { useEffect, useState } from "react";
import { ltr, type Tx } from "@/kit/i18n/core";
import { useI18n } from "@/kit/i18n/client";
import { uid, useDemoStore } from "@/kit/useDemoStore";
import { MODELS, UNSURE, WATCHES } from "./data";

/** Option values are codes (a watch's slug, a place key); the labels follow the page's language. */
type Field = { name: string; label: Tx; type?: "text" | "email" | "textarea" | "select" | "date"; required?: boolean; options?: [string, Tx | string][]; placeholder?: Tx; autoComplete?: string; half?: boolean };

const PLACE: Record<string, Tx> = {
  atelier: { en: "Atelier, Le Sentier", fr: "Atelier, Le Sentier", ar: "الورشة، لو سانتييه", da: "الأتلي، لو سانتييه" },
  boutique: { en: "Boutique, Geneva", fr: "Boutique, Genève", ar: "المتجر، جنيف", da: "البوتيك، جنيف" },
  home: { en: "At my home", fr: "Chez moi", ar: "في منزلي", da: "ف داري" },
};

const FIELDS: Field[] = [
  { name: "name", label: { en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }, required: true, half: true, autoComplete: "name" },
  { name: "email", label: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }, type: "email", required: true, half: true, autoComplete: "email" },
  { name: "city", label: { en: "City", fr: "Ville", ar: "المدينة", da: "المدينة" }, required: true, half: true, autoComplete: "address-level2" },
  { name: "model", label: { en: "Watch", fr: "Montre", ar: "الساعة", da: "الساعة" }, type: "select", options: [...WATCHES.map((w): [string, string] => [w.slug, w.name]), ["unsure", UNSURE]], required: true, half: true },
  { name: "date", label: { en: "Preferred date", fr: "Date souhaitée", ar: "التاريخ المفضّل", da: "النهار اللي بغيتي" }, type: "date", half: true },
  { name: "place", label: { en: "Where", fr: "Où", ar: "المكان", da: "فين" }, type: "select", options: Object.entries(PLACE), half: true },
  { name: "message", label: { en: "Anything we should know", fr: "Ce que nous devrions savoir", ar: "ما ينبغي أن نعرفه", da: "شي حاجة خاصنا نعرفوها" }, type: "textarea", placeholder: { en: "Wrist size, an engraving, a watch you already own", fr: "Tour de poignet, une gravure, une montre que vous possédez déjà", ar: "مقاس المعصم، نقش ما، ساعة تملكها بالفعل", da: "القد ديال يدك، شي نقشة، شي ساعة عندك من قبل" } },
];

const ERR = {
  required: { en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هادي." },
  email: { en: "Enter a valid email, like name@domain.com.", fr: "Saisissez une adresse e-mail valide, comme nom@domaine.com.", ar: `أدخل بريدًا إلكترونيًا صالحًا، مثل ${ltr("name@domain.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@domain.com")}.` },
  consent: { en: "Please tick this box so we may reply.", fr: "Merci de cocher cette case pour que nous puissions vous répondre.", ar: "يُرجى تحديد هذا المربع لنتمكن من الرد عليك.", da: "عافاك علّم على هاد الخانة باش نقدرو نجاوبوك." },
} satisfies Record<string, Tx>;

const check = (f: Field, v = "") => {
  if (f.required && !v.trim()) return "required" as const;
  if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "email" as const;
  return "";
};

/**
 * The viewing request. Any link on the page that carries data-model="<watch name>" fills in the watch
 * before the visitor arrives at the form, and so does ?model=<slug> in the address.
 */
export function ViewingForm() {
  const { t } = useI18n();
  const [, setInbox] = useDemoStore<{ id: string; at: string; values: Record<string, string> }[]>("ferrand-inbox", []);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ ref: string; values: Record<string, string> } | null>(null);
  const [picked, setPicked] = useState("");

  useEffect(() => {
    const choose = (model: string) => {
      setDone(null);
      setValues((v) => ({ ...v, model }));
      setErrors((x) => ({ ...x, model: "" }));
      setPicked(model);
    };
    const slug = new URLSearchParams(window.location.search).get("model");
    const fromUrl = WATCHES.find((w) => w.slug === slug);
    if (fromUrl) choose(fromUrl.slug);
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-model]") : null;
      if (el?.dataset.model && MODELS.includes(el.dataset.model)) choose(el.dataset.model);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs: Record<string, string> = {};
    FIELDS.forEach((f) => { const m = check(f, values[f.name]); if (m) errs[f.name] = m; });
    if (values.__consent !== "yes") errs.__consent = "consent";
    setErrors(errs);
    if (Object.keys(errs).length) {
      const firstBad = FIELDS.find((f) => errs[f.name])?.name ?? "__consent";
      (form.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const ref = uid().toUpperCase();
    setInbox((x) => [{ id: ref, at: new Date().toISOString(), values }, ...x].slice(0, 20));
    setBusy(false);
    setDone({ ref, values });
  }

  const watchName = (code?: string) => WATCHES.find((w) => w.slug === code)?.name;

  if (done) {
    const v = done.values;
    const name = watchName(v.model);
    const email = <bdi dir="ltr">{v.email}</bdi>;
    const what = name
      ? t({ en: <>the {name}</>, fr: <>la {name}</>, ar: <>ساعة <bdi>{name}</bdi></>, da: <>ساعة <bdi>{name}</bdi></> })
      : t({ en: "the collection", fr: "la collection", ar: "المجموعة", da: "المجموعة" });
    const where = v.place === "home"
      ? t({ en: ", at your home", fr: ", chez vous", ar: "، في منزلك", da: "، ف دارك" })
      : v.place === "atelier" ? t({ en: ", at the atelier", fr: ", à l’atelier", ar: "، في الورشة", da: "، ف الأتلي" })
        : v.place === "boutique" ? t({ en: ", at the boutique", fr: ", à la boutique", ar: "، في المتجر", da: "، ف البوتيك" }) : "";
    return (
      <div className="kit-form-done fr-form-done" role="status">
        <p className="fr-mono">{t({ en: "Request received", fr: "Demande reçue", ar: "تم استلام الطلب", da: "الطلب وصلنا" })}</p>
        <h3>{t({ en: "We look forward to meeting you", fr: "Au plaisir de vous rencontrer", ar: "نتطلع إلى لقائك", da: "نتسناوك على خير" })}</h3>
        <p>{t({
          en: <>Thank you, {v.name}. A member of the atelier will write to {email} within two working days to confirm a time to see {what}{where}.</>,
          fr: <>Merci, {v.name}. Un membre de l’atelier écrira à {email} sous deux jours ouvrés pour convenir d’un moment pour voir {what}{where}.</>,
          ar: <>شكرًا لك يا {v.name}. سيراسلك أحد أعضاء الورشة على {email} خلال يومَي عمل لتأكيد موعد لمعاينة {what}{where}.</>,
          da: <>شكرا، {v.name}. واحد من الأتلي غادي يكتب ليك ف {email} ف ظرف جوج أيام ديال الخدمة باش تتفاهمو على وقت تشوف فيه {what}{where}.</>,
        })}</p>
        <p className="kit-form-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}: <b dir="ltr">{done.ref}</b></p>
        <button type="button" className="kit-link" onClick={() => { setDone(null); setValues({}); setPicked(""); }}>{t({ en: "Send another request", fr: "Envoyer une autre demande", ar: "أرسل طلبًا آخر", da: "صيفط طلب آخر" })}</button>
      </div>
    );
  }

  const pickedName = picked === "unsure" ? "" : watchName(picked);
  return (
    <form className="kit-form fr-form" noValidate onSubmit={submit} aria-label={t({ en: "Request a private viewing", fr: "Demander une présentation privée", ar: "اطلب عرضًا خاصًا", da: "طلب عرض خاص" })}>
      {FIELDS.map((f) => {
        const id = `ferrand-${f.name}`;
        const err = errors[f.name];
        const common = {
          id, name: f.name, value: values[f.name] ?? "", required: f.required, placeholder: f.placeholder && t(f.placeholder), autoComplete: f.autoComplete,
          "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setValues((v) => ({ ...v, [f.name]: e.target.value })); if (err) setErrors((x) => ({ ...x, [f.name]: "" })); if (f.name === "model") setPicked(""); },
          onBlur: () => setErrors((x) => ({ ...x, [f.name]: check(f, values[f.name]) })),
        };
        return (
          <div key={f.name} className="kit-field" data-half={f.half || undefined} data-picked={f.name === "model" && picked ? "" : undefined}>
            <label htmlFor={id}>{t(f.label)}{f.required && <span aria-hidden="true"> *</span>}</label>
            {f.type === "textarea" ? <textarea rows={4} {...common} />
              : f.type === "select" ? <select {...common}><option value="">{t({ en: "Choose", fr: "Choisir", ar: "اختر", da: "ختار" })}</option>{f.options?.map(([code, label]) => <option key={code} value={code}>{t(label)}</option>)}</select>
              : <input type={f.type ?? "text"} {...common} />}
            {err && <p className="kit-err" id={`${id}-err`}>{t(ERR[err as keyof typeof ERR])}</p>}
          </div>
        );
      })}
      <div className="kit-field kit-consent">
        <label><input type="checkbox" name="__consent" checked={values.__consent === "yes"} onChange={(e) => { setValues((v) => ({ ...v, __consent: e.target.checked ? "yes" : "" })); setErrors((x) => ({ ...x, __consent: "" })); }} aria-invalid={errors.__consent ? true : undefined} /> {t({ en: "I agree to be contacted about this request.", fr: "J’accepte d’être contacté au sujet de cette demande.", ar: "أوافق على أن يُتواصل معي بشأن هذا الطلب.", da: "موافق تتواصلو معايا على هاد الطلب." })}</label>
        {errors.__consent && <p className="kit-err">{t(ERR.consent)}</p>}
      </div>
      <button className="kit-submit" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Sending", fr: "Envoi", ar: "جارٍ الإرسال", da: "كنصيفطو" }) : t({ en: "Request a private viewing", fr: "Demander une présentation privée", ar: "اطلب عرضًا خاصًا", da: "طلب عرض خاص" })}</button>
      <p className="fr-form-note" aria-live="polite">{pickedName
        ? t({ en: <>{pickedName} is noted. It will be on the bench when you arrive.</>, fr: <>La {pickedName} est notée. Elle sera sur l’établi à votre arrivée.</>, ar: <>سجّلنا ساعة <bdi>{pickedName}</bdi>. ستكون على طاولة العمل عند وصولك.</>, da: <>سجّلنا ساعة <bdi>{pickedName}</bdi>. غادي تلقاها فوق الطبلة ملي توصل.</> })
        : t({ en: "A person replies within two working days.", fr: "Une personne vous répond sous deux jours ouvrés.", ar: "يردّ عليك إنسانٌ خلال يومَي عمل.", da: "غادي يجاوبك بنادم ف ظرف جوج أيام ديال الخدمة." })}</p>
    </form>
  );
}
