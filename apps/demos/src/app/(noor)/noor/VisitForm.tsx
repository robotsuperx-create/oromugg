"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { uid, useDemoStore } from "@/kit/useDemoStore";
import { SCENT_CHOICES, UNKNOWN_SCENT } from "./data";

type Values = { name: string; email: string; boutique: string; scent: string; message: string; consent: boolean };
const EMPTY: Values = { name: "", email: "", boutique: "", scent: "", message: "", consent: false };
/** Stored as codes; shown in the page's language. */
const BOUTIQUE_CHOICES: [string, Tx][] = [
  ["grasse", { en: "Grasse atelier", fr: "Atelier de Grasse", ar: "مشغل غراس", da: "الأتولييه ديال غراس" }],
  ["paris", { en: "Paris, rue de Castiglione", fr: "Paris, rue de Castiglione", ar: "باريس، شارع كاستيليوني", da: "باريس، زنقة كاستيليوني" }],
];

/**
 * The consultation request. Same behaviour as the shared form (labels, validation on blur and on
 * submit, a busy state, a reference), plus one thing the shared form cannot do: the scent can be
 * chosen elsewhere on the site ("Smell it first", the scent finder) and arrives here already selected.
 */
export function VisitForm({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const FILL = t({ en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هاد الخانة." });
  const [, setInbox] = useDemoStore<{ id: string; at: string; values: Record<string, string> }[]>("noor-inbox", []);
  const [picked, setPicked] = useDemoStore<string>("noor-scent", "");
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ ref: string; v: Values } | null>(null);
  const [flash, setFlash] = useState(false);

  // a scent chosen elsewhere on the page lands in the select and is pointed out once
  useEffect(() => {
    if (!picked || !SCENT_CHOICES.includes(picked)) return;
    setV((x) => (x.scent === picked ? x : { ...x, scent: picked }));
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 2400);
    return () => clearTimeout(t);
  }, [picked]);

  const check = (k: keyof Values, val = v[k]) => {
    if (k === "name" || k === "boutique") return String(val).trim() ? "" : FILL;
    if (k === "email") {
      if (!String(val).trim()) return FILL;
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val)) ? "" : t({ en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.fr.", ar: `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@example.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.` });
    }
    if (k === "consent") return val ? "" : t({ en: "Please tick this so we may write back.", fr: "Cochez cette case pour que nous puissions vous répondre.", ar: "يُرجى التأشير هنا حتى نتمكّن من الرد عليك.", da: "عافاك علّم هنا باش نقدرو نجاوبوك." });
    return "";
  };
  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((x) => ({ ...x, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
    if (k === "scent") setPicked(String(val));
  };
  const blur = (k: keyof Values) => () => setErrors((e) => ({ ...e, [k]: check(k) }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const keys: (keyof Values)[] = ["name", "email", "boutique", "consent"];
    const errs: Partial<Record<keyof Values, string>> = {};
    keys.forEach((k) => { const m = check(k); if (m) errs[k] = m; });
    setErrors(errs);
    const bad = keys.find((k) => errs[k]);
    if (bad) {
      (e.currentTarget.elements.namedItem(bad) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const ref = uid().toUpperCase();
    setInbox((x) => [{ id: ref, at: new Date().toISOString(), values: { name: v.name, email: v.email, boutique: v.boutique, scent: v.scent, message: v.message } }, ...x].slice(0, 20));
    setBusy(false);
    setDone({ ref, v });
  }

  if (done) {
    const grasse = done.v.boutique === "grasse";
    const known = done.v.scent && done.v.scent !== "unknown";
    const email = <bdi dir="ltr">{done.v.email}</bdi>;
    return (
      <div className="kit-form-done" role="status">
        <h3>{t({ en: "We will write to you tomorrow", fr: "Nous vous écrirons demain", ar: "سنكتب إليك غدًا", da: "غادي نكتبو ليك غدا" })}</h3>
        <p>{t({
          en: <>Thank you, {done.v.name}. The {grasse ? "atelier" : "boutique"} will propose three dates at {email}.{known ? ` ${done.v.scent} will be on the table when you arrive, with two others chosen to sit beside it.` : " Bring nothing; the perfumer brings the scents."}</>,
          fr: <>Merci, {done.v.name}. {grasse ? "L’atelier" : "La boutique"} vous proposera trois dates à {email}.{known ? ` ${done.v.scent} sera sur la table à votre arrivée, avec deux autres choisis pour l’accompagner.` : " N’apportez rien ; le parfumeur apporte les parfums."}</>,
          ar: <>شكرًا يا {done.v.name}. سيقترح عليك {grasse ? "المشغل" : "المتجر"} ثلاثة مواعيد على {email}.{known ? ` سيكون ${done.v.scent} على الطاولة حين تصل، ومعه عطران آخران اختيرا ليجاوراه.` : " لا تحضر شيئًا؛ العطّار يُحضر العطور."}</>,
          da: <>شكرا، {done.v.name}. {grasse ? "الأتولييه" : "البوتيك"} غادي يقترح عليك تلاتة ديال المواعيد ف {email}.{known ? ` ${done.v.scent} غادي يكون فوق الطبلة ملي توصل، ومعاه جوج عطور أخرين مختارين يكونو حداه.` : " ما تجيب والو؛ العطّار هو اللي كيجيب العطور."}</>,
        })}</p>
        <p className="kit-form-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}: <b dir="ltr">{done.ref}</b></p>
        <button type="button" className="kit-link" onClick={() => { setDone(null); setV({ ...EMPTY, scent: picked }); }}>{t({ en: "Send another request", fr: "Envoyer une autre demande", ar: "أرسل طلبًا آخر", da: "صيفط طلب آخر" })}</button>
      </div>
    );
  }

  const err = (k: keyof Values) => errors[k] ? <p className="kit-err" id={`noor-${k}-err`}>{errors[k]}</p> : null;
  const aria = (k: keyof Values) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `noor-${k}-err` : undefined } as const);

  return (
    <form className="kit-form nr-form" noValidate onSubmit={submit} data-no-motion>
      <div className="kit-field" data-half>
        <label htmlFor="noor-name">{t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" })}<span aria-hidden="true"> *</span></label>
        <input id="noor-name" name="name" autoComplete="name" required value={v.name} onChange={(e) => set("name", e.target.value)} onBlur={blur("name")} {...aria("name")} />
        {err("name")}
      </div>
      <div className="kit-field" data-half>
        <label htmlFor="noor-email">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}<span aria-hidden="true"> *</span></label>
        <input id="noor-email" name="email" type="email" autoComplete="email" required value={v.email} onChange={(e) => set("email", e.target.value)} onBlur={blur("email")} {...aria("email")} />
        {err("email")}
      </div>
      <div className="kit-field" data-half>
        <label htmlFor="noor-boutique">{t({ en: "Where", fr: "Où", ar: "أين", da: "فين" })}<span aria-hidden="true"> *</span></label>
        <select id="noor-boutique" name="boutique" required value={v.boutique} onChange={(e) => set("boutique", e.target.value)} onBlur={blur("boutique")} {...aria("boutique")}>
          <option value="">{t({ en: "Choose a door", fr: "Choisissez une adresse", ar: "اختر بابًا", da: "ختار باب" })}</option>
          {BOUTIQUE_CHOICES.map(([code, label]) => <option key={code} value={code}>{t(label)}</option>)}
        </select>
        {err("boutique")}
      </div>
      <div className="kit-field" data-half data-flash={flash || undefined}>
        <label htmlFor="noor-scent">{t({ en: "A scent to start with", fr: "Un parfum pour commencer", ar: "عطر نبدأ به", da: "عطر نبداو بيه" })}</label>
        <select id="noor-scent" name="scent" value={v.scent} onChange={(e) => set("scent", e.target.value)}>
          <option value="">{t({ en: "Let the perfumer choose", fr: "Laisser le parfumeur choisir", ar: "اترك الاختيار للعطّار", da: "خلّي العطّار يختار" })}</option>
          {SCENT_CHOICES.map((o) => <option key={o} value={o}>{o === "unknown" ? t(UNKNOWN_SCENT) : o}</option>)}
        </select>
      </div>
      {!compact && (
        <div className="kit-field">
          <label htmlFor="noor-message">{t({ en: "Anything you already know you love or hate", fr: "Ce que vous savez déjà aimer ou détester", ar: "ما تعرف مسبقًا أنك تحبّه أو تكرهه", da: "شي حاجة عارف راسك كتبغيها ولا كتكرهها" })}</label>
          <textarea id="noor-message" name="message" rows={4} value={v.message} onChange={(e) => set("message", e.target.value)} placeholder={t({ en: "A scent you wore for years, a flower you cannot stand, a place you want to smell like", fr: "Un parfum porté pendant des années, une fleur que vous ne supportez pas, un lieu dont vous voudriez avoir l’odeur", ar: "عطر وضعته سنوات، أو زهرة لا تطيقها، أو مكان تودّ أن تفوح برائحته", da: "عطر حطّيتيه سنين، نوارة ما كتحملهاش، ولا بلاصة بغيتي تكون الريحة ديالك بحالها" })} />
        </div>
      )}
      <div className="kit-field kit-consent">
        <label><input type="checkbox" name="consent" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} {...aria("consent")} /> {t({ en: "I agree to be contacted about this request.", fr: "J’accepte d’être recontacté au sujet de cette demande.", ar: "أوافق على التواصل معي بخصوص هذا الطلب.", da: "موافق يتواصلو معايا على هاد الطلب." })}</label>
        {err("consent")}
      </div>
      <button className="kit-submit" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Sending…", fr: "Envoi…", ar: "جارٍ الإرسال…", da: "كنصيفطو…" }) : t({ en: "Request a consultation", fr: "Demander une consultation", ar: "اطلب استشارة", da: "طلب استشارة" })}</button>
      <p className="nr-form-note">{t({ en: "Forty minutes, no charge, nothing for sale in the room. We answer within one working day.", fr: "Quarante minutes, gratuites, rien à vendre dans la pièce. Nous répondons sous un jour ouvré.", ar: "أربعون دقيقة، دون مقابل، ولا شيء معروض للبيع في الغرفة. نردّ خلال يوم عمل واحد.", da: "ربعين دقيقة، فابور، وحتى حاجة ما كتباع ف البيت. كنجاوبو ف نهار ديال الخدمة." })}</p>
    </form>
  );
}
