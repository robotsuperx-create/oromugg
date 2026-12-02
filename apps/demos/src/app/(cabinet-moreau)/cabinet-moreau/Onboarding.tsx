"use client";
import Link from "@/kit/i18n/client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Tx } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import {
  BASE, CLOSINGS, CREATION_FEE, OPTIONS, SAMPLE, STATUTS, TVA_DAYS, TVA_LABEL, addMonths, hash, member, offerById, offerFor, price,
  sirenFormat, sirenValid, yourContact, ym, type Dossier, type Quote, type TvaRegime,
} from "./data";
import { Avatar } from "./parts";
import { useDevis, useDossiers, useFx, useSession, useToday } from "./ui";

const STEPS: Tx[] = [
  { fr: "Formule", en: "Plan", ar: "الصيغة", da: "الصيغة" },
  { fr: "Entreprise", en: "Business", ar: "المقاولة", da: "الشركة" },
  { fr: "Vous", en: "You", ar: "أنت", da: "نتا" },
  { fr: "Signature", en: "Signature", ar: "التوقيع", da: "التوقيع" },
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/;
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim().toLowerCase();

/** Devenir client en ligne : formule, entreprise, coordonnées, puis signature de la lettre de mission. */
export function Onboarding() {
  const sp = useSearchParams();
  const today = useToday();
  const { l, t, eur, keur, fmt, dayMonth, ht, ttc } = useFx();
  const [devisList] = useDevis();
  const [dossiers, setDossiers] = useDossiers();
  const { setSession } = useSession();
  const devisRef = sp.get("devis");
  const devis = devisRef ? devisList.find((x) => x.ref === devisRef) : undefined;
  const [step, setStep] = useState(0);
  const [q, setQ] = useState<Quote>({ statut: "eurl", ca: 150, factures: 30, salaries: 1, opts: [] });
  const [co, setCo] = useState({ creating: sp.get("creation") === "1", siren: "", company: "", activity: "", closing: "12-31", tva: "mensuelle" as TvaRegime, tvaDay: 19, previous: "" });
  const [me, setMe] = useState({ first: "", last: "", email: "", phone: "" });
  const [accept, setAccept] = useState(false);
  const [sig, setSig] = useState("");
  const [err, setErr] = useState<Record<string, string>>({});
  const [exists, setExists] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Dossier | null>(null);

  useEffect(() => {
    if (!devis) return;
    setQ(devis.q);
    const [first, ...rest] = devis.name.split(" ");
    setMe((m) => ({ ...m, email: devis.email, first: first ?? "", last: rest.join(" ") }));
    setCo((c) => ({ ...c, company: devis.company, tva: devis.q.statut === "micro" ? "franchise" : devis.q.opts.includes("tva") ? "mensuelle" : c.tva }));
  }, [devis]);

  const r = price(q, l);
  const offer = offerById(offerFor(q));
  const manager = member(co.creating ? "karim" : offer.manager);
  const individual = q.statut === "micro" || q.statut === "ei";
  const setQ2 = (p: Partial<Quote>) => setQ((x) => ({ ...x, ...p }));
  const field = (k: string) => ({ "aria-invalid": err[k] ? true : undefined, "aria-describedby": err[k] ? `ob-${k}-e` : undefined, id: `ob-${k}` });
  const E = ({ k }: { k: string }) => (err[k] ? <p className="cm-err" id={`ob-${k}-e`}>{err[k]}</p> : null);
  const optional = ` (${t({ fr: "facultatif", en: "optional", ar: "اختياري", da: "ماشي ضروري" })})`;
  const month = t({ fr: "mois", en: "month", ar: "شهر", da: "شهر" });
  const tvaDayLabel = (n: number) => t({ fr: `le ${n} du mois`, en: `the ${n}${n === 21 ? "st" : n === 22 ? "nd" : n === 23 ? "rd" : "th"} of the month`, ar: `يوم ${n} من الشهر`, da: `نهار ${n} فالشهر` });

  function check(s: number) {
    const e: Record<string, string> = {};
    let ex = false;
    if (s === 1) {
      if (!co.creating) {
        if (!sirenValid(co.siren)) e.siren = co.siren.replace(/\s/g, "").length === 9
          ? t({ fr: "Ce numéro SIREN n’est pas valide : vérifiez les neuf chiffres.", en: "This SIREN number isn’t valid: check the nine digits.", ar: "رقم SIREN هذا غير صحيح: تحقق من الأرقام التسعة.", da: "هاد الرقم SIREN ماشي صحيح: شوف التسعة د الأرقام." })
          : t({ fr: "Le SIREN compte neuf chiffres. Il figure sur votre extrait Kbis ou votre avis de situation INSEE.", en: "A SIREN has nine digits. It is on your Kbis extract or your INSEE registration notice.", ar: "يتكون رقم SIREN من تسعة أرقام، وتجده في مستخرج Kbis أو إشعار الوضعية من INSEE.", da: "الـSIREN فيه تسعة د الأرقام. كتلقاه فالـKbis ولا فالإشعار ديال INSEE." });
        if (!co.company.trim() && !individual) e.company = t({ fr: "Indiquez la dénomination de la société.", en: "Enter the company name.", ar: "أدخل اسم الشركة.", da: "كتب السمية ديال الشركة." });
      }
      if (!co.activity.trim()) e.activity = t({ fr: "Décrivez votre activité en quelques mots.", en: "Describe your business in a few words.", ar: "صف نشاطك في كلمات قليلة.", da: "وصف الخدمة ديالك فشي كلمات." });
    }
    if (s === 2) {
      if (!me.first.trim()) e.first = t({ fr: "Indiquez votre prénom.", en: "Enter your first name.", ar: "أدخل اسمك الشخصي.", da: "كتب السمية ديالك." });
      if (!me.last.trim()) e.last = t({ fr: "Indiquez votre nom.", en: "Enter your last name.", ar: "أدخل اسمك العائلي.", da: "كتب الكنية ديالك." });
      const mail = me.email.trim().toLowerCase();
      if (!EMAIL_RE.test(mail)) e.email = t({ fr: "Saisissez un e-mail valide, par exemple nom@entreprise.fr.", en: "Enter a valid email, like name@company.com.", ar: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@company.com.", da: "دخّل إيميل صحيح، بحال name@company.com." });
      else if (mail === SAMPLE.email || dossiers.some((d) => d.email.toLowerCase() === mail)) { ex = true; e.email = t({ fr: "Un espace client existe déjà pour cette adresse.", en: "A client area already exists for this address.", ar: "يوجد فضاء عميل لهذا العنوان من قبل.", da: "كاين فضاء ديال الكليان بهاد الإيميل من قبل." }); }
      if (!PHONE_RE.test(me.phone.trim())) e.phone = t({ fr: "Saisissez un numéro français, par exemple 06 12 34 56 78.", en: "Enter a French number, like 06 12 34 56 78.", ar: "أدخل رقمًا فرنسيًا، مثل 06 12 34 56 78.", da: "دخّل نمرة فرنسية، بحال 06 12 34 56 78." });
    }
    if (s === 3) {
      if (!accept) e.accept = t({ fr: "Cochez la case pour accepter la lettre de mission.", en: "Tick the box to accept the engagement letter.", ar: "ضع علامة في الخانة لقبول رسالة المهمة.", da: "علّم على الخانة باش تقبل رسالة المهمة." });
      const full = `${me.first.trim()} ${me.last.trim()}`;
      if (norm(sig) !== norm(`${me.first} ${me.last}`)) e.sig = t({ fr: `Tapez exactement « ${full} » pour signer.`, en: `Type exactly “${full}” to sign.`, ar: `اكتب «${full}» بالضبط للتوقيع.`, da: `كتب «${full}» بالضبط باش تسني.` });
    }
    setErr(e);
    setExists(ex);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`ob-${first}`)?.focus();
    return !first;
  }

  function next() { if (check(step)) { setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: "smooth" }); } }

  async function sign() {
    if (!check(3) || !today) return;
    setBusy(true);
    await new Promise((res) => setTimeout(res, 900));
    const id = uid();
    const name = co.company.trim() || (individual ? `${me.first.trim()} ${me.last.trim()} EI` : `${me.last.trim()} Conseil`);
    const d: Dossier = {
      id, company: name, statut: q.statut, activity: co.activity.trim(), siren: co.creating ? "" : sirenFormat(co.siren), creating: co.creating,
      first: me.first.trim(), last: me.last.trim(), email: me.email.trim(), phone: me.phone.trim(),
      closing: individual ? "12-31" : co.closing, tva: co.tva, tvaDay: co.tvaDay, salaries: q.opts.includes("paie") ? q.salaries : 0, microPeriod: "trimestrielle",
      q, monthly: r.monthly, start: `${addMonths(ym(today), 1)}-01`, signedAt: today, manager: manager.id, lm: `LM-${today.slice(0, 4)}-${Math.floor(1000 + hash(id) * 9000)}`, previous: co.previous.trim(),
    };
    setDossiers((list) => [...list, d]);
    setSession(id);
    setBusy(false);
    setDone(d);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (done) {
    const mgr = member(done.manager);
    const steps: [string, string][] = [
      [t({ fr: "Aujourd’hui", en: "Today", ar: "اليوم", da: "اليوم" }), t({ fr: "Votre espace client est ouvert. Vous pouvez y déposer vos premiers documents.", en: "Your client area is open. You can upload your first documents there.", ar: "فضاء العميل الخاص بك مفتوح. يمكنك إيداع وثائقك الأولى فيه.", da: "الفضاء ديالك تحل. تقدر تحط فيه الوراق اللولين." })],
      [t({ fr: "Demain", en: "Tomorrow", ar: "غدًا", da: "غدا" }), t({ fr: `${mgr.name} vous appelle pour faire connaissance et répondre à vos questions.`, en: `${mgr.name} will call you to get to know you and answer your questions.`, ar: `${mgr.name} ${mgr.he ? "سيتصل" : "ستتصل"} بك للتعارف والإجابة عن أسئلتك.`, da: `${mgr.name} ${mgr.he ? "غادي يعيط" : "غادي تعيط"} ليك باش تتعارفو وتجاوبك على السوالات ديالك.` })],
      [t({ fr: "Sous cinq jours ouvrés", en: "Within five working days", ar: "خلال خمسة أيام عمل", da: "ف خمسة د الأيام ديال الخدمة" }), done.creating
        ? t({ fr: "Projet de statuts et liste des formalités, à relire ensemble.", en: "Draft articles and a list of formalities, to go through together.", ar: "مشروع النظام الأساسي ولائحة الإجراءات، لمراجعتها معًا.", da: "مشروع القانون الأساسي واللائحة ديال الإجراءات، نقراوهم جميع." })
        : done.previous ? t({ fr: `Nous écrivons à ${done.previous} pour reprendre votre dossier, comme le prévoit notre déontologie.`, en: `We write to ${done.previous} to take over your file, as our professional rules require.`, ar: `نراسل ${done.previous} لتسلّم ملفك، كما تقتضي أخلاقيات مهنتنا.`, da: `كنكتبو ل ${done.previous} باش نشدو الملف ديالك، كيف كتقول أخلاقيات المهنة.` })
        : t({ fr: "Reprise de la comptabilité depuis l’ouverture de l’exercice en cours.", en: "We take over the books from the start of the current financial year.", ar: "استئناف المحاسبة منذ افتتاح السنة المالية الجارية.", da: "كنشدو الحسابات من الأول ديال العام المالي اللي دايز." })],
      [fmt(done.start), t({ fr: "Début de la mission et premier prélèvement le 5.", en: "Start of the engagement and first direct debit on the 5th.", ar: "بداية المهمة وأول اقتطاع يوم 5.", da: "البداية ديال المهمة وأول اقتطاع نهار 5." })],
    ];
    return (
      <div className="cm-ob-done">
        <p className="cm-eyebrow">{t({ fr: "Lettre de mission", en: "Engagement letter", ar: "رسالة المهمة", da: "رسالة المهمة" })} <bdi dir="ltr">{done.lm}</bdi></p>
        <h2>{t({ fr: `Bienvenue, ${done.first} !`, en: `Welcome, ${done.first}!`, ar: `مرحبًا بك، ${done.first}!`, da: `مرحبا بيك، ${done.first}!` })}</h2>
        <p className="cm-lead">{t({ fr: "Votre lettre de mission est signée. Elle est disponible dans votre espace client, avec la liste des documents à nous transmettre.", en: "Your engagement letter is signed. It is in your client area, along with the list of documents to send us.", ar: "تم توقيع رسالة المهمة. وهي متاحة في فضاء العميل، مع لائحة الوثائق التي يجب إرسالها إلينا.", da: "رسالة المهمة تسنات. كتلقاها فالفضاء ديالك، مع اللائحة ديال الوراق اللي خاصك تصيفط لينا." })}</p>
        <ol className="cm-timeline">{steps.map(([w, x]) => <li key={w}><b>{w}</b><span>{x}</span></li>)}</ol>
        <div className="cm-cta">
          <Link className="cm-btn" href={`${BASE}/espace-client/pieces`}>{t({ fr: "Déposer mes premiers documents", en: "Upload my first documents", ar: "إيداع وثائقي الأولى", da: "نحط الوراق اللولين" })}</Link>
          <Link className="cm-btn cm-btn-ghost" href={`${BASE}/espace-client`}>{t({ fr: "Ouvrir mon espace client", en: "Open my client area", ar: "فتح فضائي", da: "حل الفضاء ديالي" })}</Link>
        </div>
      </div>
    );
  }

  const st = STATUTS.find((s) => s.id === q.statut)!;
  return (
    <div className="cm-ob" data-no-motion>
      <ol className="cm-steps" aria-label={t({ fr: "Étapes", en: "Steps", ar: "المراحل", da: "المراحل" })}>
        {STEPS.map((s, i) => <li key={s.fr} aria-current={i === step ? "step" : undefined} data-done={i < step || undefined}><span>{i + 1}</span>{t(s)}</li>)}
      </ol>
      <div className="cm-ob-grid">
        <div className="cm-ob-main">
          {devis && step === 0 && <p className="cm-flash">{t({ fr: <>Formule reprise de votre devis <bdi>{devis.ref}</bdi>. Vous pouvez encore l’ajuster.</>, en: <>Plan taken from your quote <bdi>{devis.ref}</bdi>. You can still adjust it.</>, ar: <>الصيغة مأخوذة من عرض السعر <bdi dir="ltr">{devis.ref}</bdi>. يمكنك تعديلها.</>, da: <>الصيغة جات من الدوفي ديالك <bdi dir="ltr">{devis.ref}</bdi>. مازال تقدر تبدلها.</> })}</p>}
          {step === 0 && (
            <section aria-labelledby="ob-h0">
              <h2 id="ob-h0" className="cm-h3">{t({ fr: "Votre formule", en: "Your plan", ar: "صيغتك", da: "الصيغة ديالك" })}</h2>
              <fieldset className="cm-fs">
                <legend>{t({ fr: "Statut de l’entreprise", en: "Legal form", ar: "الشكل القانوني للمقاولة", da: "الشكل القانوني ديال الشركة" })}</legend>
                <div className="cm-seg cm-seg-4">{STATUTS.map((s) => <button type="button" key={s.id} aria-pressed={q.statut === s.id} onClick={() => { setQ2({ statut: s.id }); setCo((c) => ({ ...c, tva: s.id === "micro" ? "franchise" : c.tva === "franchise" ? "mensuelle" : c.tva })); }}>{t(s.short)}</button>)}</div>
              </fieldset>
              <div className="cm-row2">
                <label className="cm-fld"><span>{t({ fr: "Chiffre d’affaires annuel (k€)", en: "Annual revenue (€k)", ar: "رقم المعاملات السنوي (بآلاف اليوروهات)", da: "رقم المعاملات ديال العام (بالألف أورو)" })}</span><input type="number" min={0} max={5000} value={q.ca} onChange={(e) => setQ2({ ca: Math.max(0, Number(e.target.value) || 0) })} /></label>
                <label className="cm-fld"><span>{t({ fr: "Factures par mois", en: "Invoices a month", ar: "الفواتير شهريًا", da: "الفاكتورات فالشهر" })}</span><input type="number" min={0} max={1000} value={q.factures} onChange={(e) => setQ2({ factures: Math.max(0, Number(e.target.value) || 0) })} /></label>
              </div>
              <fieldset className="cm-fs">
                <legend>{t({ fr: "Options", en: "Options", ar: "الخيارات", da: "الخيارات" })}</legend>
                {OPTIONS.map((o) => (
                  <label key={o.id} className="cm-check">
                    <input type="checkbox" checked={q.opts.includes(o.id)} onChange={() => setQ2({ opts: q.opts.includes(o.id) ? q.opts.filter((x) => x !== o.id) : [...q.opts, o.id] })} />
                    <span><b>{t(o.label)}</b> — {eur(o.per)}{o.unit ? ` ${t(o.unit)}` : ""} {ht} / {month}<small>{t(o.hint)}</small></span>
                  </label>
                ))}
                {q.opts.includes("paie") && <label className="cm-fld cm-fld-s"><span>{t({ fr: "Nombre de salariés", en: "Number of employees", ar: "عدد الأجراء", da: "شحال من خدام" })}</span><input type="number" min={1} max={10} value={q.salaries} onChange={(e) => setQ2({ salaries: Math.min(10, Math.max(1, Number(e.target.value) || 1)) })} /></label>}
              </fieldset>
            </section>
          )}
          {step === 1 && (
            <section aria-labelledby="ob-h1">
              <h2 id="ob-h1" className="cm-h3">{t({ fr: "Votre entreprise", en: "Your business", ar: "مقاولتك", da: "الشركة ديالك" })}</h2>
              <div className="cm-seg">
                <button type="button" aria-pressed={!co.creating} onClick={() => setCo({ ...co, creating: false })}>{t({ fr: "Mon entreprise existe", en: "My business already exists", ar: "مقاولتي موجودة", da: "الشركة ديالي كاينة" })}</button>
                <button type="button" aria-pressed={co.creating} onClick={() => setCo({ ...co, creating: true })}>{t({ fr: "Elle est à créer", en: "It still needs setting up", ar: "لم تؤسَّس بعد", da: "مازال غادي نديرها" })}</button>
              </div>
              {co.creating && <p className="cm-muted">{t({ fr: `Nous commençons par la création : statuts, annonce légale et immatriculation, pour ${eur(CREATION_FEE)} HT. ${manager.name} suivra votre dossier.`, en: `We start with setting up the business: articles, legal notice and registration, for ${eur(CREATION_FEE)} excl. VAT. ${manager.name} will look after your file.`, ar: `نبدأ بالتأسيس: النظام الأساسي، والإعلان القانوني، والتسجيل، مقابل ${eur(CREATION_FEE)} قبل الضريبة. ${manager.name} ${manager.he ? "سيتابع" : "ستتابع"} ملفك.`, da: `كنبداو بالتأسيس: القانون الأساسي، الإعلان القانوني والتسجيل، ب ${eur(CREATION_FEE)} بلا ضريبة. ${manager.name} ${manager.he ? "غادي يتبع" : "غادي تتبع"} الملف ديالك.` })}</p>}
              {!co.creating && (
                <>
                  <label className="cm-fld"><span>{t({ fr: "Numéro SIREN", en: "SIREN number", ar: "رقم SIREN", da: "الرقم SIREN" })}</span><input {...field("siren")} dir="ltr" inputMode="numeric" autoComplete="off" placeholder="123 456 782" value={co.siren} onChange={(e) => { setCo({ ...co, siren: sirenFormat(e.target.value) }); setErr({ ...err, siren: "" }); }} /></label>
                  <E k="siren" />
                </>
              )}
              <label className="cm-fld"><span>{co.creating ? t({ fr: "Nom envisagé", en: "Proposed name", ar: "الاسم المقترح", da: "السمية اللي فبالك" }) : t({ fr: "Dénomination", en: "Company name", ar: "التسمية", da: "السمية ديال الشركة" })}{individual || co.creating ? optional : ""}</span><input {...field("company")} autoComplete="organization" value={co.company} onChange={(e) => { setCo({ ...co, company: e.target.value }); setErr({ ...err, company: "" }); }} /></label>
              <E k="company" />
              <label className="cm-fld"><span>{t({ fr: "Activité", en: "Activity", ar: "النشاط", da: "الخدمة" })}</span><input {...field("activity")} placeholder={t({ fr: "Par exemple : studio de design graphique", en: "For example: graphic design studio", ar: "مثلًا: استوديو للتصميم الجرافيكي", da: "مثلا: ستوديو ديال الديزاين" })} value={co.activity} onChange={(e) => { setCo({ ...co, activity: e.target.value }); setErr({ ...err, activity: "" }); }} /></label>
              <E k="activity" />
              <div className="cm-row2">
                {!individual && (
                  <label className="cm-fld"><span>{t({ fr: "Date de clôture", en: "Year-end date", ar: "تاريخ الإقفال", da: "تاريخ الإغلاق" })}</span><select value={co.closing} onChange={(e) => setCo({ ...co, closing: e.target.value })}>{CLOSINGS.map((v) => <option key={v} value={v}>{dayMonth(`2026-${v}`)}</option>)}</select></label>
                )}
                <label className="cm-fld"><span>{t({ fr: "Régime de TVA", en: "VAT scheme", ar: "نظام الضريبة على القيمة المضافة", da: "النظام ديال الـTVA" })}</span><select value={co.tva} onChange={(e) => setCo({ ...co, tva: e.target.value as TvaRegime })}>{(Object.keys(TVA_LABEL) as TvaRegime[]).map((x) => <option key={x} value={x}>{t(TVA_LABEL[x])}</option>)}</select></label>
                {co.tva !== "franchise" && !co.creating && (
                  <label className="cm-fld"><span>{t({ fr: "Votre date limite de TVA", en: "Your VAT deadline", ar: "آخر أجل لضريبتك", da: "آخر أجل ديال الـTVA ديالك" })}</span><select value={co.tvaDay} onChange={(e) => setCo({ ...co, tvaDay: Number(e.target.value) })}>{TVA_DAYS.map((n) => <option key={n} value={n}>{tvaDayLabel(n)}</option>)}</select></label>
                )}
              </div>
              {!co.creating && (
                <label className="cm-fld"><span>{t({ fr: "Votre expert-comptable actuel", en: "Your current accountant", ar: "خبيرك المحاسب الحالي", da: "المحاسب اللي عندك دابا" })}{optional}</span><input id="ob-previous" value={co.previous} placeholder={t({ fr: "Nom du cabinet", en: "Firm name", ar: "اسم المكتب", da: "السمية ديال المكتب" })} onChange={(e) => setCo({ ...co, previous: e.target.value })} /><small>{t({ fr: "Nous le contactons pour reprendre votre dossier : vous n’avez rien à faire.", en: "We contact them to take over your file: you don’t have to do anything.", ar: "نتواصل معه لتسلّم ملفك: لا شيء عليك فعله.", da: "حنا كنتصلو بيه باش نشدو الملف ديالك: ما عندك ما تدير." })}</small></label>
              )}
            </section>
          )}
          {step === 2 && (
            <section aria-labelledby="ob-h2">
              <h2 id="ob-h2" className="cm-h3">{t({ fr: "Vous", en: "About you", ar: "معلوماتك", da: "المعلومات ديالك" })}</h2>
              <div className="cm-row2">
                <div><label className="cm-fld"><span>{t({ fr: "Prénom", en: "First name", ar: "الاسم الشخصي", da: "السمية" })}</span><input {...field("first")} autoComplete="given-name" value={me.first} onChange={(e) => { setMe({ ...me, first: e.target.value }); setErr({ ...err, first: "" }); }} /></label><E k="first" /></div>
                <div><label className="cm-fld"><span>{t({ fr: "Nom", en: "Last name", ar: "الاسم العائلي", da: "الكنية" })}</span><input {...field("last")} autoComplete="family-name" value={me.last} onChange={(e) => { setMe({ ...me, last: e.target.value }); setErr({ ...err, last: "" }); }} /></label><E k="last" /></div>
              </div>
              <label className="cm-fld"><span>{t({ fr: "E-mail", en: "Email", ar: "البريد الإلكتروني", da: "الإيميل" })}</span><input {...field("email")} type="email" autoComplete="email" value={me.email} onChange={(e) => { setMe({ ...me, email: e.target.value }); setErr({ ...err, email: "" }); setExists(false); }} /><small>{t({ fr: "Il vous servira à vous connecter à votre espace client.", en: "You will use it to sign in to your client area.", ar: "ستستعمله للدخول إلى فضاء العميل.", da: "غادي تدخل بيه للفضاء ديالك." })}</small></label>
              {exists && err.email ? <p className="cm-err" id="ob-email-e">{err.email} <Link href={`${BASE}/espace-client`}>{t({ fr: "Se connecter", en: "Sign in", ar: "تسجيل الدخول", da: "دخل" })}</Link></p> : <E k="email" />}
              <label className="cm-fld"><span>{t({ fr: "Téléphone", en: "Phone", ar: "الهاتف", da: "التيليفون" })}</span><input {...field("phone")} type="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={me.phone} onChange={(e) => { setMe({ ...me, phone: e.target.value }); setErr({ ...err, phone: "" }); }} /></label>
              <E k="phone" />
            </section>
          )}
          {step === 3 && (
            <section aria-labelledby="ob-h3">
              <h2 id="ob-h3" className="cm-h3">{t({ fr: "Votre lettre de mission", en: "Your engagement letter", ar: "رسالة المهمة الخاصة بك", da: "رسالة المهمة ديالك" })}</h2>
              <div className="cm-lm-preview">
                <p><b>{t({ fr: "Client :", en: "Client:", ar: "العميل:", da: "الكليان:" })}</b> {co.company.trim() || (individual ? `${me.first} ${me.last} EI` : t({ fr: "société en cours de dénomination", en: "company name to be confirmed", ar: "شركة قيد التسمية", da: "شركة مازال ما عندهاش سمية" }))} · {t(st.label)}{co.siren ? <> · SIREN <bdi dir="ltr">{co.siren}</bdi></> : ""}</p>
                <div><b>{t({ fr: "Mission :", en: "Engagement:", ar: "المهمة:", da: "المهمة:" })}</b> {t({ fr: `offre ${t(offer.name)}${co.creating ? ", avec la création de l’entreprise" : ""}`, en: `${t(offer.name)} package${co.creating ? ", including setting up the business" : ""}`, ar: `عرض ${t(offer.name)}${co.creating ? "، مع تأسيس المقاولة" : ""}`, da: `العرض ${t(offer.name)}${co.creating ? "، مع تأسيس الشركة" : ""}` })}<ul className="cm-ticks cm-lm-list">{offer.includes.slice(0, 5).map((x) => <li key={x.fr}>{t(x)}</li>)}</ul></div>
                <p><b>{t({ fr: "Honoraires :", en: "Fees:", ar: "الأتعاب:", da: "الأتعاب:" })}</b> {t({
                  fr: `${eur(r.monthly)} HT par mois (${eur(r.ttc, 2)} TTC), prélevés le 5${co.creating ? `, plus ${eur(CREATION_FEE)} HT pour la création` : ""}.`,
                  en: `${eur(r.monthly)} excl. VAT a month (${eur(r.ttc, 2)} incl. VAT), debited on the 5th${co.creating ? `, plus ${eur(CREATION_FEE)} excl. VAT for setting up` : ""}.`,
                  ar: `${eur(r.monthly)} قبل الضريبة شهريًا (${eur(r.ttc, 2)} ${ttc})، تُقتطع يوم 5${co.creating ? `، مع ${eur(CREATION_FEE)} قبل الضريبة للتأسيس` : ""}.`,
                  da: `${eur(r.monthly)} بلا ضريبة فالشهر (${eur(r.ttc, 2)} ${ttc})، كيتقطعو نهار 5${co.creating ? `، وزيد ${eur(CREATION_FEE)} بلا ضريبة ديال التأسيس` : ""}.`,
                })}</p>
                <p><b>{t({ fr: "Durée :", en: "Term:", ar: "المدة:", da: "المدة:" })}</b> {t({
                  fr: `à partir du ${today ? fmt(`${addMonths(ym(today), 1)}-01`) : "1er du mois prochain"}, pour l’exercice en cours, renouvelable chaque année. Résiliable trois mois avant la clôture.`,
                  en: `from ${today ? fmt(`${addMonths(ym(today), 1)}-01`) : "the 1st of next month"}, for the current financial year, renewable each year. Can be ended three months before the year-end.`,
                  ar: `ابتداءً من ${today ? fmt(`${addMonths(ym(today), 1)}-01`) : "فاتح الشهر المقبل"}، للسنة المالية الجارية، قابلة للتجديد كل سنة. يمكن فسخها قبل الإقفال بثلاثة أشهر.`,
                  da: `من ${today ? fmt(`${addMonths(ym(today), 1)}-01`) : "فاتح الشهر الجاي"}، لهاد العام المالي، وكتجدد كل عام. تقدر توقفها تلت شهور قبل الإغلاق.`,
                })}</p>
                <p><b>{t({ fr: "Interlocuteur :", en: "Contact:", ar: "المحاور:", da: "اللي متبع الملف:" })}</b> {manager.name}, {l === "fr" || l === "en" ? t(manager.role).toLowerCase() : t(manager.role)}.</p>
              </div>
              <label className="cm-check"><input {...field("accept")} type="checkbox" checked={accept} onChange={(e) => { setAccept(e.target.checked); setErr({ ...err, accept: "" }); }} /><span>{t({
                fr: <>J’ai lu la lettre de mission et j’en accepte les termes, ainsi que les <Link href={`${BASE}/mentions-legales`}>conditions générales</Link>.</>,
                en: <>I have read the engagement letter and accept its terms, as well as the <Link href={`${BASE}/mentions-legales`}>general terms</Link>.</>,
                ar: <>قرأت رسالة المهمة وأقبل بنودها، وكذا <Link href={`${BASE}/mentions-legales`}>الشروط العامة</Link>.</>,
                da: <>قريت رسالة المهمة وموافق على الشروط ديالها، ومع <Link href={`${BASE}/mentions-legales`}>الشروط العامة</Link>.</>,
              })}</span></label>
              <E k="accept" />
              <label className="cm-fld"><span>{t({ fr: "Signature : tapez votre prénom et votre nom", en: "Signature: type your first and last name", ar: "التوقيع: اكتب اسمك الشخصي والعائلي", da: "التوقيع: كتب السمية والكنية ديالك" })}</span><input {...field("sig")} className="cm-sig" autoComplete="off" value={sig} placeholder={`${me.first} ${me.last}`.trim()} onChange={(e) => { setSig(e.target.value); setErr({ ...err, sig: "" }); }} /></label>
              <E k="sig" />
            </section>
          )}
          <div className="cm-ob-nav">
            {step > 0 && <button type="button" className="cm-btn cm-btn-ghost" onClick={() => { setStep((s) => s - 1); setErr({}); }}>{t({ fr: "Retour", en: "Back", ar: "رجوع", da: "رجع" })}</button>}
            {step < 3 ? <button type="button" className="cm-btn" onClick={next}>{t({ fr: "Continuer", en: "Continue", ar: "متابعة", da: "كمّل" })}</button> : <button type="button" className="cm-btn" disabled={busy} aria-busy={busy || undefined} onClick={sign}>{busy ? t({ fr: "Signature…", en: "Signing…", ar: "جارٍ التوقيع…", da: "كنسنيو…" }) : t({ fr: "Signer la lettre de mission", en: "Sign the engagement letter", ar: "توقيع رسالة المهمة", da: "سني رسالة المهمة" })}</button>}
          </div>
        </div>
        <aside className="cm-ob-side" aria-label={t({ fr: "Récapitulatif", en: "Summary", ar: "ملخص", da: "الملخص" })}>
          <p className="cm-eyebrow">{t({ fr: "Offre", en: "Package", ar: "عرض", da: "العرض" })} {t(offer.name)}</p>
          <p className="cm-sim-price"><b>{eur(r.monthly)}</b><span>{ht} / {month}</span></p>
          <p className="cm-muted">{t({ fr: `soit ${eur(r.yearly)} HT par an${co.creating ? `, plus ${eur(CREATION_FEE)} HT de création` : ""}`, en: `that is ${eur(r.yearly)} excl. VAT a year${co.creating ? `, plus ${eur(CREATION_FEE)} excl. VAT for setting up` : ""}`, ar: `أي ${eur(r.yearly)} قبل الضريبة سنويًا${co.creating ? `، مع ${eur(CREATION_FEE)} قبل الضريبة للتأسيس` : ""}`, da: `يعني ${eur(r.yearly)} بلا ضريبة فالعام${co.creating ? `، وزيد ${eur(CREATION_FEE)} بلا ضريبة ديال التأسيس` : ""}` })}</p>
          <ul className="cm-ticks">{offer.includes.slice(0, 5).map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>
          <div className="cm-ob-mgr"><Avatar m={manager} size="sm" /><p><small>{t(yourContact(manager))}</small><b>{manager.name}</b></p></div>
          {r.microOver && <p className="cm-warn">{t({ fr: `Avec ${keur(q.ca)} de chiffre d’affaires, la micro-entreprise ne s’applique plus aux prestations de services.`, en: `With ${keur(q.ca)} of revenue, the micro-enterprise scheme no longer applies to services.`, ar: `برقم معاملات ${keur(q.ca)}، لا يعود نظام المقاولة الذاتية مطبقًا على الخدمات.`, da: `برقم معاملات ${keur(q.ca)}، نظام المقاول الذاتي ما بقاش كيتطبق على الخدمات.` })}</p>}
        </aside>
      </div>
    </div>
  );
}
