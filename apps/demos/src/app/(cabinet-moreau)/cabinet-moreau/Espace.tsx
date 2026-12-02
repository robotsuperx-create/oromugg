"use client";
import Link from "@/kit/i18n/client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Tx } from "@/kit/i18n/core";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import {
  ADDRESS, BASE, BONNARD_2025, NAME, PAY_PIECE, PIECES, SAMPLE, TAG_LABEL, TVA_LABEL, TVA_TEXT, addDays, addMonths, daysUntil, deadlines, de, fx, hash, ics, isWorkingDay, iso,
  member, nextWorkingDay, offerById, offerFor, openingPieces, pad, price, profileOf, statutById, tvaFigures, yourContact, ym,
  type Deadline, type Dossier, type Fx, type MemberId, type Slot,
} from "./data";
import { Avatar, TableauDeBord } from "./parts";
import { download, useDossiers, useFx, useSession, useToday } from "./ui";

export type Tab = "accueil" | "pieces" | "echeances" | "messages" | "documents";
type Doc = { id: string; dossier: string; period: string; slot: string; name: string; size: number; at: string; seeded?: boolean };
/** Messages keep their copy in every language, so the conversation follows the page's language. */
type Msg = { id: string; dossier: string; from: "client" | MemberId; text: string | Tx; at: number; file?: { name: string; size: number } };
type Paper = { id: string; title: string; sub: string; date: string; kind: "comptes" | "pv" | "lm" | "tva"; period?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = 20 * 1024 * 1024;
const ACCEPT = ".pdf,.jpg,.jpeg,.png,.heic,.xlsx,.xls,.csv,.zip";
const sizeOf = (f: Fx, b: number) => {
  const mb = b >= 1048576;
  const v = mb ? (b / 1048576).toFixed(1) : String(Math.max(1, Math.round(b / 1024)));
  if (f.l === "fr") return `${v.replace(".", ",")} ${mb ? "Mo" : "Ko"}`;
  return f.rtl ? `⁦${v} ${mb ? "MB" : "KB"}⁩` : `${v} ${mb ? "MB" : "KB"}`;
};
const hm = (f: Fx, ms: number) => { const s = new Date(ms).toLocaleTimeString(f.l === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit" }); return f.rtl ? `⁦${s}⁩` : s; };
const at = (day: string, h: number, m: number) => { const d = new Date(`${day}T00:00:00`); d.setHours(h, m); return d.getTime(); };
/** « de mai » in French, the bare month name elsewhere. */
const ofM = (f: Fx, m: string) => (f.l === "fr" ? de(f.monthName(m)) : f.monthName(m));
const MONTHLY_TX = (f: Fx, s: Slot) => f.t(s.label);

/** Espace client : connexion par code à usage unique, puis tableau de bord du dossier. */
export function Espace({ tab }: { tab: Tab }) {
  const { dossier, setSession } = useSession();
  const today = useToday();
  if (!today) return <div className="cm-espace-wrap"><div className="cm-skel" aria-hidden="true" /></div>;
  if (!dossier) return <Login onIn={(id) => setSession(id)} />;
  return <Dashboard d={dossier} tab={tab} today={today} onOut={() => setSession(null)} />;
}

/* ================= connexion ================= */
function Login({ onIn }: { onIn: (id: string) => void }) {
  const { t } = useFx();
  const [dossiers] = useDossiers();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState(SAMPLE.email);
  const [err, setErr] = useState("");
  const [code, setCode] = useState<{ value: string; exp: number; dossier: string | null } | null>(null);
  const [digits, setDigits] = useState("");
  const [tries, setTries] = useState(0);
  const [notif, setNotif] = useState(false);
  const [wait, setWait] = useState(0);
  const [late, setLate] = useState(false);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { if (wait <= 0) return; const tm = setTimeout(() => setWait((w) => w - 1), 1000); return () => clearTimeout(tm); }, [wait]);
  useEffect(() => { if (step === "code") input.current?.focus(); }, [step, code]);
  const tooMany = t({ fr: "Trop d’essais. Demandez un nouveau code.", en: "Too many attempts. Ask for a new code.", ar: "محاولات كثيرة. اطلب رمزًا جديدًا.", da: "جربتي بزاف. طلب كود جديد." });

  function request(e?: React.FormEvent) {
    e?.preventDefault();
    const v = email.trim().toLowerCase();
    if (!EMAIL_RE.test(v)) { setErr(t({ fr: "Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr.", en: "Enter a valid email address, like name@company.com.", ar: "أدخل عنوان بريد إلكتروني صحيحًا، مثل name@company.com.", da: "دخّل إيميل صحيح، بحال name@company.com." })); return; }
    setErr(""); setBusy(true); setNotif(false); setLate(false);
    setTimeout(() => {
      const match = v === SAMPLE.email ? SAMPLE.id : dossiers.find((d) => d.email.toLowerCase() === v)?.id ?? null;
      setCode({ value: String(100000 + Math.floor(Math.random() * 900000)), exp: Date.now() + 10 * 60000, dossier: match });
      setDigits(""); setTries(0); setStep("code"); setWait(30); setBusy(false);
      if (match) setTimeout(() => setNotif(true), 1500);
      else setTimeout(() => setLate(true), 12000);
    }, 600);
  }

  function verify(v: string) {
    if (!code) return;
    if (Date.now() > code.exp) { setErr(tries >= 5 ? tooMany : t({ fr: "Ce code a expiré. Demandez-en un nouveau.", en: "This code has expired. Ask for a new one.", ar: "انتهت صلاحية هذا الرمز. اطلب رمزًا جديدًا.", da: "هاد الكود سالا. طلب واحد جديد." })); return; }
    if (!code.dossier || v !== code.value) {
      const n = tries + 1;
      const left = 5 - n;
      setTries(n); setDigits("");
      if (n >= 5) { setCode({ ...code, exp: 0 }); setErr(tooMany); }
      else setErr(t({ fr: `Code incorrect. Il vous reste ${left} essai${left > 1 ? "s" : ""}.`, en: `Wrong code. You have ${left} attempt${left > 1 ? "s" : ""} left.`, ar: `رمز غير صحيح. ${left === 1 ? "بقيت لك محاولة واحدة" : left === 2 ? "بقيت لك محاولتان" : `بقيت لك ${left} محاولات`}.`, da: `الكود غالط. بقاو ليك ${left} ${left === 1 ? "محاولة" : "محاولات"}.` }));
      return;
    }
    setErr(""); setBusy(true); setNotif(false);
    setTimeout(() => onIn(code.dossier!), 500);
  }

  return (
    <div className="cm-login-wrap">
      <section className="cm-login-card" aria-labelledby="cm-login-h">
        <p className="cm-eyebrow">{t({ fr: "Espace client", en: "Client area", ar: "فضاء العميل", da: "الفضاء ديال الكليان" })}</p>
        {step === "email" ? (
          <>
            <h1 id="cm-login-h">{t({ fr: "Connexion", en: "Sign in", ar: "تسجيل الدخول", da: "الدخول" })}</h1>
            <p className="cm-muted">{t({ fr: "Pas de mot de passe : nous vous envoyons un code à usage unique par e-mail.", en: "No password: we email you a one-time code.", ar: "لا كلمة مرور: نرسل إليك رمزًا صالحًا لمرة واحدة عبر البريد الإلكتروني.", da: "بلا كلمة السر: كنصيفطو ليك كود ديال مرة وحدة فالإيميل." })}</p>
            <form onSubmit={request} noValidate className="cm-login-form">
              <label htmlFor="cm-login-email">{t({ fr: "Adresse e-mail", en: "Email address", ar: "عنوان البريد الإلكتروني", da: "الإيميل" })}</label>
              <input id="cm-login-email" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} aria-invalid={err ? true : undefined} aria-describedby={err ? "cm-login-err" : undefined} />
              {err && <p className="cm-err" id="cm-login-err" role="alert">{err}</p>}
              <button className="cm-btn" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ fr: "Envoi…", en: "Sending…", ar: "جارٍ الإرسال…", da: "كنصيفطو…" }) : t({ fr: "Recevoir mon code", en: "Send me a code", ar: "أرسلوا لي الرمز", da: "صيفطو ليا الكود" })}</button>
            </form>
          </>
        ) : (
          <>
            <h1 id="cm-login-h">{t({ fr: "Saisissez votre code", en: "Enter your code", ar: "أدخل الرمز", da: "دخّل الكود" })}</h1>
            <p className="cm-muted">{t({
              fr: <>Si un dossier est associé à <b>{email.trim()}</b>, vous allez recevoir un code à six chiffres. Il est valable dix minutes.</>,
              en: <>If a file is linked to <b>{email.trim()}</b>, you will receive a six-digit code. It is valid for ten minutes.</>,
              ar: <>إذا كان هناك ملف مرتبط بـ<b dir="ltr">{email.trim()}</b>، ستتوصل برمز من ستة أرقام صالح لمدة عشر دقائق.</>,
              da: <>إلا كان شي ملف مربوط ب <b dir="ltr">{email.trim()}</b>، غادي يوصلك كود فيه ستة د الأرقام، صالح عشر دقايق.</>,
            })}</p>
            <form className="cm-login-form" onSubmit={(e) => { e.preventDefault(); if (digits.length === 6) verify(digits); }} noValidate>
              <label htmlFor="cm-login-code">{t({ fr: "Code à six chiffres", en: "Six-digit code", ar: "رمز من ستة أرقام", da: "كود ديال ستة د الأرقام" })}</label>
              <input ref={input} id="cm-login-code" className="cm-code" dir="ltr" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={digits} placeholder="••••••"
                aria-invalid={err ? true : undefined} aria-describedby={err ? "cm-login-err" : undefined}
                onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 6); setDigits(v); setErr(""); if (v.length === 6) verify(v); }} />
              {err && <p className="cm-err" id="cm-login-err" role="alert">{err}</p>}
              <button className="cm-btn" type="submit" disabled={busy || digits.length < 6} aria-busy={busy || undefined}>{busy ? t({ fr: "Connexion…", en: "Signing in…", ar: "جارٍ الدخول…", da: "كندخلو…" }) : t({ fr: "Se connecter", en: "Sign in", ar: "دخول", da: "دخل" })}</button>
            </form>
            <p className="cm-login-links">
              <button type="button" className="cm-link" onClick={() => { setStep("email"); setErr(""); setNotif(false); }}>{t({ fr: "Changer d’adresse", en: "Use another address", ar: "تغيير العنوان", da: "بدل الإيميل" })}</button>
              <button type="button" className="cm-link" disabled={wait > 0} onClick={() => request()}>{wait > 0 ? t({ fr: `Renvoyer le code (${wait} s)`, en: `Resend the code (${wait} s)`, ar: `إعادة إرسال الرمز (${wait} ث)`, da: `عاود صيفط الكود (${wait} ث)` }) : t({ fr: "Renvoyer le code", en: "Resend the code", ar: "إعادة إرسال الرمز", da: "عاود صيفط الكود" })}</button>
            </p>
            {late && <p className="cm-login-late">{t({
              fr: <>Toujours rien ? Vérifiez l’adresse saisie et vos courriers indésirables. Pas encore client ? <Link href={`${BASE}/devenir-client`}>Ouvrez votre dossier en ligne</Link>.</>,
              en: <>Still nothing? Check the address you entered and your spam folder. Not a client yet? <Link href={`${BASE}/devenir-client`}>Open your file online</Link>.</>,
              ar: <>لم يصلك شيء؟ تحقق من العنوان الذي أدخلته ومن مجلد الرسائل غير المرغوب فيها. لست عميلًا بعد؟ <Link href={`${BASE}/devenir-client`}>افتح ملفك عبر الإنترنت</Link>.</>,
              da: <>مازال ما وصلك والو؟ شوف الإيميل اللي كتبتي والسبام. مازال ما كليانش؟ <Link href={`${BASE}/devenir-client`}>حل الملف ديالك أونلاين</Link>.</>,
            })}</p>}
          </>
        )}
      </section>
      <aside className="cm-login-side">
        <h2>{t({ fr: "Votre dossier, au même endroit", en: "Your whole file, in one place", ar: "ملفك في مكان واحد", da: "الملف ديالك فبلاصة وحدة" })}</h2>
        <ul className="cm-ticks">
          <li>{t({ fr: "Déposez vos relevés et factures, glissés depuis votre ordinateur ou photographiés sur votre téléphone.", en: "Upload your statements and invoices, dragged from your computer or photographed on your phone.", ar: "أودع كشوفك وفواتيرك، بسحبها من حاسوبك أو بتصويرها بهاتفك.", da: "حط الكشوفات والفاكتورات ديالك، جرهم من البورطابل ولا صورهم بالتيليفون." })}</li>
          <li>{t({ fr: "Voyez vos prochaines échéances et validez vos déclarations de TVA.", en: "See your upcoming deadlines and approve your VAT returns.", ar: "اطّلع على آجالك القادمة وصادق على تصريحاتك الضريبية.", da: "شوف الآجال الجايين وصادق على التصريحات ديال الـTVA." })}</li>
          <li>{t({ fr: "Écrivez à votre interlocutrice et retrouvez tout l’historique.", en: "Write to your contact and find the whole history.", ar: "راسل المسؤولة عن ملفك واطّلع على كل السجل.", da: "كتب للي متبعة الملف ديالك ولقا كاع اللي فات." })}</li>
          <li>{t({ fr: "Consultez vos comptes annuels, procès-verbaux et lettre de mission.", en: "Read your annual accounts, meeting minutes and engagement letter.", ar: "اطّلع على حساباتك السنوية ومحاضرك ورسالة المهمة.", da: "شوف الحسابات السنوية، المحاضر ورسالة المهمة." })}</li>
        </ul>
        <TableauDeBord />
        <p className="cm-login-new">{t({
          fr: <>Pas encore client ? <Link href={`${BASE}/devenir-client`}>Devenir client en ligne</Link> ou <Link href={`${BASE}/rendez-vous`}>prendre rendez-vous</Link>.</>,
          en: <>Not a client yet? <Link href={`${BASE}/devenir-client`}>Become a client online</Link> or <Link href={`${BASE}/rendez-vous`}>book a meeting</Link>.</>,
          ar: <>لست عميلًا بعد؟ <Link href={`${BASE}/devenir-client`}>كن عميلًا عبر الإنترنت</Link> أو <Link href={`${BASE}/rendez-vous`}>احجز موعدًا</Link>.</>,
          da: <>مازال ما كليانش؟ <Link href={`${BASE}/devenir-client`}>ولي كليان أونلاين</Link> ولا <Link href={`${BASE}/rendez-vous`}>خود موعد</Link>.</>,
        })}</p>
      </aside>
      {notif && code && (
        <div className="cm-mailnote" role="status">
          <span className="cm-mailnote-ic" aria-hidden="true">✉</span>
          <div>
            <p className="cm-mailnote-from"><b>{NAME}</b> · {t({ fr: "à l’instant", en: "just now", ar: "الآن", da: "دابا" })}</p>
            <p className="cm-mailnote-sub">{t({ fr: "Votre code de connexion", en: "Your sign-in code", ar: "رمز الدخول الخاص بك", da: "الكود ديال الدخول" })}</p>
            <p>{t({
              fr: <>Saisissez <b className="cm-mailnote-code">{code.value.slice(0, 3)} {code.value.slice(3)}</b> pour accéder à votre espace. Ce code expire dans 10 minutes.</>,
              en: <>Enter <b className="cm-mailnote-code">{code.value.slice(0, 3)} {code.value.slice(3)}</b> to open your client area. This code expires in 10 minutes.</>,
              ar: <>أدخل <b className="cm-mailnote-code" dir="ltr">{code.value.slice(0, 3)} {code.value.slice(3)}</b> للوصول إلى فضائك. تنتهي صلاحية هذا الرمز بعد 10 دقائق.</>,
              da: <>دخّل <b className="cm-mailnote-code" dir="ltr">{code.value.slice(0, 3)} {code.value.slice(3)}</b> باش تدخل للفضاء ديالك. هاد الكود كيسالي من بعد 10 دقايق.</>,
            })}</p>
            <div className="cm-mailnote-row">
              <button type="button" className="cm-btn cm-btn-sm" onClick={() => { setDigits(code.value); verify(code.value); }}>{t({ fr: "Utiliser ce code", en: "Use this code", ar: "استعمل هذا الرمز", da: "خدم بهاد الكود" })}</button>
              <button type="button" className="cm-link" onClick={() => setNotif(false)}>{t({ fr: "Fermer", en: "Close", ar: "إغلاق", da: "سد" })}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= modèle du dossier ================= */
function seedDocs(today: string): Doc[] {
  const f = fx("fr");
  const C = ym(today), P = addMonths(C, -1), day = Number(today.slice(8, 10));
  const cap = (s: string) => (s > today ? today : s);
  const name = (m: string) => f.monthName(m);
  const out: Doc[] = [
    { id: "s-ach", dossier: SAMPLE.id, period: P, slot: "achats", name: `factures-achats-${name(P)}.pdf`, size: 2480000, at: cap(`${C}-04`), seeded: true },
    { id: "s-ven", dossier: SAMPLE.id, period: P, slot: "ventes", name: `factures-ventes-${name(P)}.pdf`, size: 1120000, at: cap(`${C}-04`), seeded: true },
    { id: "s-var-p", dossier: SAMPLE.id, period: P, slot: "variables", name: `variables-paie-${name(P)}.xlsx`, size: 18400, at: `${P}-18`, seeded: true },
  ];
  if (day > SAMPLE.tvaDay) {
    out.push({ id: "s-rel", dossier: SAMPLE.id, period: P, slot: "releves", name: `releves-${name(P)}.pdf`, size: 640000, at: `${C}-09`, seeded: true });
    out.push({ id: "s-frais", dossier: SAMPLE.id, period: P, slot: "frais", name: `notes-de-frais-${name(P)}.pdf`, size: 410000, at: `${C}-09`, seeded: true });
  }
  if (day > 20) out.push({ id: "s-var-c", dossier: SAMPLE.id, period: C, slot: "variables", name: `variables-paie-${name(C)}.xlsx`, size: 17900, at: `${C}-18`, seeded: true });
  return out;
}

/** The firm's messages, in every language at once (built per language, then merged into one Tx). */
function seedMsgs(d: Dossier, today: string): Msg[] {
  const all = (build: (f: Fx) => string): Tx => ({ fr: build(fx("fr")), en: build(fx("en")), ar: build(fx("ar")), da: build(fx("da")) });
  if (d.id !== SAMPLE.id) {
    const signed = new Date(`${d.signedAt}T00:00:00`); signed.setHours(10, 0);
    const m = member(d.manager);
    return [{ id: "w1", dossier: d.id, from: d.manager, at: Math.min(Date.now() - 60000, signed.getTime() + 3600000), text: all((f) => f.t({
      fr: `Bienvenue chez ${NAME}, ${d.first} ! Je suis ${m.first}, ${f.t(yourContact(m, false))}. Je vous appelle d’ici demain pour faire connaissance. En attendant, vous pouvez déposer les premiers documents dans l’onglet Pièces : c’est ce qui nous permet de démarrer.`,
      en: `Welcome to ${NAME}, ${d.first}! I’m ${m.first}, your contact. I’ll call you by tomorrow so we can get to know each other. In the meantime, you can upload your first documents in the Documents to upload tab: that’s what lets us get started.`,
      ar: `مرحبًا بك في ${NAME}، ${d.first}! أنا ${m.first}، ${m.he ? "المسؤول" : "المسؤولة"} عن ملفك. ${m.he ? "سأتصل" : "سأتصل"} بك قبل الغد للتعارف. وفي الأثناء، يمكنك إيداع الوثائق الأولى في تبويب الوثائق: فهي ما يتيح لنا البدء.`,
      da: `مرحبا بيك ف ${NAME}، ${d.first}! أنا ${m.first}، ${m.he ? "المسؤول" : "المسؤولة"} على الملف ديالك. غادي نعيط ليك قبل غدا باش نتعارفو. وحتى لداك الساعة، تقدر تحط الوراق اللولين فالخانة ديال الوراق: هي اللي كتخلينا نبداو.`,
    })) }];
  }
  const C = ym(today), P = addMonths(C, -1), P2 = addMonths(C, -2), day = Number(today.slice(8, 10));
  const tva = tvaFigures(SAMPLE.id, P);
  const past = (m: Msg) => ({ ...m, at: Math.min(m.at, Date.now() - 5 * 60000) });
  return ([
    { id: "s1", dossier: d.id, from: "helene", at: at(addDays(today, -16), 9, 12), text: all((f) => f.t({
      fr: `Bonjour Camille, j’ai regardé vos chiffres ${ofM(f, P2)} : l’activité reste en avance sur l’an dernier. Si l’embauche se confirme, parlons-en avant de signer le contrat : il y a des aides à l’apprentissage à vérifier.`,
      en: `Hello Camille, I’ve looked at your ${ofM(f, P2)} figures: business is still ahead of last year. If the hire goes ahead, let’s talk before you sign the contract: there are apprenticeship grants to check.`,
      ar: `مرحبًا كاميل، اطّلعت على أرقام شهر ${ofM(f, P2)}: النشاط ما زال متقدمًا على السنة الماضية. إذا تأكد التوظيف، لنتحدث قبل توقيع العقد: هناك مساعدات للتكوين بالتدرج يجب التحقق منها.`,
      da: `السلام كاميل، شفت الأرقام ديال ${ofM(f, P2)}: الخدمة مازالة سابقة العام اللي فات. إلا تأكد التشغيل، نهضرو قبل ما تسني العقدة: كاينين مساعدات ديال التدريب خاصنا نشوفوهم.`,
    })) },
    { id: "s2", dossier: d.id, from: "manon", at: at(`${P}-${lastDayNum(P)}`, 16, 5), text: all((f) => f.t({
      fr: `Bonjour Camille, les bulletins ${ofM(f, P)} sont prêts. Vous pouvez lancer le virement des salaires.`,
      en: `Hello Camille, the ${ofM(f, P)} payslips are ready. You can go ahead and pay the salaries.`,
      ar: `مرحبًا كاميل، كشوف أجور شهر ${ofM(f, P)} جاهزة. يمكنك إطلاق تحويل الأجور.`,
      da: `السلام كاميل، الورقات ديال ${ofM(f, P)} واجدين. تقدر تصيفط الخلصة.`,
    })) },
    day <= SAMPLE.tvaDay
      ? { id: "s3", dossier: d.id, from: "lea", at: at(addDays(today, -Math.min(2, day - 1)), 10, 41), text: all((f) => f.t({
        fr: `Bonjour Camille, il nous manque les relevés bancaires et les notes de frais ${ofM(f, P)} pour préparer la TVA (échéance le ${SAMPLE.tvaDay} ${f.monthName(C)}). Pouvez-vous les déposer dans l’onglet Pièces ? Merci !`,
        en: `Hello Camille, we’re missing the ${ofM(f, P)} bank statements and expense claims to prepare the VAT (due on ${SAMPLE.tvaDay} ${f.monthName(C)}). Could you upload them in the Documents to upload tab? Thank you!`,
        ar: `مرحبًا كاميل، تنقصنا الكشوف البنكية وبيانات المصاريف لشهر ${ofM(f, P)} لإعداد التصريح الضريبي (الأجل يوم ${SAMPLE.tvaDay} ${f.monthName(C)}). هل يمكنك إيداعها في تبويب الوثائق؟ شكرًا!`,
        da: `السلام كاميل، خاصنا الكشوفات ديال البنكة والمصاريف ديال ${ofM(f, P)} باش نوجدو الـTVA (الأجل نهار ${SAMPLE.tvaDay} ${f.monthName(C)}). واش تقدر تحطهم فالخانة ديال الوراق؟ شكرا!`,
      })) }
      : { id: "s3", dossier: d.id, from: "lea", at: at(`${C}-${SAMPLE.tvaDay}`, 11, 20), text: all((f) => f.t({
        fr: `Votre TVA ${ofM(f, P)} est partie : ${f.eur(tva.due)} prélevés aujourd’hui. Pensez à déposer vos pièces ${ofM(f, C)} début ${f.monthName(addMonths(C, 1))}.`,
        en: `Your ${ofM(f, P)} VAT has been filed: ${f.eur(tva.due)} debited today. Remember to upload your ${ofM(f, C)} documents at the start of ${f.monthName(addMonths(C, 1))}.`,
        ar: `تم إرسال تصريح ضريبة شهر ${ofM(f, P)}: اقتُطع اليوم ${f.eur(tva.due)}. لا تنس إيداع وثائق شهر ${ofM(f, C)} في بداية ${f.monthName(addMonths(C, 1))}.`,
        da: `الـTVA ديال ${ofM(f, P)} مشات: تقطعو ${f.eur(tva.due)} اليوم. ما تنساش تحط الوراق ديال ${ofM(f, C)} فالأول ديال ${f.monthName(addMonths(C, 1))}.`,
      })) },
  ] as Msg[]).map(past);
}
const lastDayNum = (m: string) => { const [y, mo] = m.split("-").map(Number); return pad(new Date(y, mo, 0).getDate()); };

function papersFor(d: Dossier, today: string, f: Fx): Paper[] {
  const { t, fmt } = f;
  const lm: Paper = { id: "lm", title: t({ fr: "Lettre de mission", en: "Engagement letter", ar: "رسالة المهمة", da: "رسالة المهمة" }), sub: `${t({ fr: `Signée le ${fmt(d.signedAt)}`, en: `Signed ${fmt(d.signedAt)}`, ar: `وُقّعت في ${fmt(d.signedAt)}`, da: `تسنات ف ${fmt(d.signedAt)}` })} · ${d.lm}`, date: d.signedAt, kind: "lm" };
  if (d.id !== SAMPLE.id) return [lm];
  const C = ym(today), P = addMonths(C, -1);
  const filedP = Number(today.slice(8, 10)) > SAMPLE.tvaDay;
  const months = [filedP ? P : null, addMonths(P, -1), addMonths(P, -2), addMonths(P, -3)].filter(Boolean) as string[];
  const list: Paper[] = [
    ...months.map((m): Paper => {
      const on = fmt(`${addMonths(m, 1)}-${SAMPLE.tvaDay}`);
      return { id: `tva-${m}`, title: t({ fr: `Déclaration de TVA ${ofM(f, m)}`, en: `${ofM(f, m)} VAT return`, ar: `تصريح ضريبة شهر ${ofM(f, m)}`, da: `التصريح بالـTVA ديال ${ofM(f, m)}` }), sub: t({ fr: `CA3 télédéclarée le ${on}`, en: `CA3 filed online on ${on}`, ar: `CA3 أُرسل إلكترونيًا في ${on}`, da: `CA3 تصيفطات أونلاين ف ${on}` }), date: `${addMonths(m, 1)}-${SAMPLE.tvaDay}`, kind: "tva", period: m };
    }),
    { id: "pv-2025", title: t({ fr: "Procès-verbal d’approbation des comptes 2025", en: "Minutes approving the 2025 accounts", ar: "محضر المصادقة على حسابات 2025", da: "المحضر ديال المصادقة على حسابات 2025" }), sub: t({ fr: "Assemblée générale ordinaire du 26 juin 2026", en: "Ordinary general meeting of 26 June 2026", ar: "الجمع العام العادي ليوم 26 يونيو 2026", da: "الجمع العام العادي ديال 26 يونيو 2026" }), date: "2026-06-26", kind: "pv" },
    { id: "comptes-2025", title: t({ fr: "Comptes annuels 2025", en: "2025 annual accounts", ar: "الحسابات السنوية 2025", da: "الحسابات السنوية 2025" }), sub: t({ fr: "Bilan, compte de résultat et synthèse commentée", en: "Balance sheet, profit and loss and a commented summary", ar: "الميزانية، وحساب النتائج، وملخص مع تعليق", da: "الميزانية، حساب النتيجة وملخص مع التعليق" }), date: "2026-04-14", kind: "comptes" },
    lm,
  ];
  return list.filter((p) => p.date <= today);
}

type Model = ReturnType<typeof useModel>;
type Group = { period: string; title: string; due: string; slots: Slot[]; open: boolean };
function useModel(d: Dossier, today: string) {
  const f = useFx();
  const { l, t, monthName, monthLabel } = f;
  const [docs, setDocs] = useDemoStore<Doc[]>("cm-docs", []);
  const [nones, setNones] = useDemoStore<string[]>("cm-none", []);
  const [valid, setValid] = useDemoStore<Record<string, number>>("cm-valid", {});
  const sample = d.id === SAMPLE.id;
  const C = ym(today), P = addMonths(C, -1), day = Number(today.slice(8, 10));
  const all = useMemo(() => [...(sample ? seedDocs(today) : []), ...docs.filter((x) => x.dossier === d.id)], [sample, today, docs, d.id]);
  const monthly: Slot[] = [...PIECES, ...(d.salaries > 0 ? [PAY_PIECE] : [])];
  const piecesOf = (m: string) => t({ fr: `Pièces ${de(monthLabel(m))}`, en: `${monthLabel(m)} documents`, ar: `وثائق ${monthLabel(m)}`, da: `الوراق ديال ${monthLabel(m)}` });
  const groups: Group[] = sample
    ? [
        { period: P, title: piecesOf(P), due: day <= 10
          ? t({ fr: `À déposer avant le 10 ${monthName(C)}`, en: `To upload before 10 ${monthName(C)}`, ar: `للإيداع قبل 10 ${monthName(C)}`, da: `خاصهم يتحطو قبل 10 ${monthName(C)}` })
          : day <= SAMPLE.tvaDay ? t({ fr: `Attendues avant la TVA du ${SAMPLE.tvaDay} ${monthName(C)}`, en: `Needed before the VAT due on ${SAMPLE.tvaDay} ${monthName(C)}`, ar: `مطلوبة قبل تصريح ${SAMPLE.tvaDay} ${monthName(C)}`, da: `خاصهم قبل الـTVA ديال ${SAMPLE.tvaDay} ${monthName(C)}` })
          : t({ fr: "Mois clôturé", en: "Month closed", ar: "شهر مُقفل", da: "الشهر تسد" }), slots: monthly, open: false },
        { period: C, title: piecesOf(C), due: t({ fr: `Au fil de l’eau, au plus tard le 10 ${monthName(addMonths(C, 1))}`, en: `As you go, by 10 ${monthName(addMonths(C, 1))} at the latest`, ar: `تباعًا، في أجل أقصاه 10 ${monthName(addMonths(C, 1))}`, da: `شوية بشوية، وآخر أجل 10 ${monthName(addMonths(C, 1))}` }), slots: monthly, open: true },
      ]
    : [{ period: "ouverture", title: t({ fr: "Ouverture du dossier", en: "Opening your file", ar: "فتح الملف", da: "حلان الملف" }), due: t({ fr: "Dès que possible : ces documents nous permettent de démarrer", en: "As soon as possible: these documents let us get started", ar: "في أقرب وقت: هذه الوثائق تتيح لنا البدء", da: "فأقرب وقت: هاد الوراق هوما اللي كيخلينا نبداو" }), slots: openingPieces(d), open: false }];
  const slotState = (period: string, s: Slot) => {
    const list = all.filter((x) => x.period === period && x.slot === s.id);
    const none = nones.includes(`${d.id}:${period}:${s.id}`);
    return { list, none, done: list.length > 0 || none };
  };
  /** À l'ouverture, les pièces facultatives ne bloquent rien ; chaque mois, il faut déposer ou cocher « rien ce mois-ci ». */
  const counts = (period: string, s: Slot) => !(s.optional && period === "ouverture");
  const missing = groups.filter((g) => !g.open).flatMap((g) => g.slots.filter((s) => counts(g.period, s) && !slotState(g.period, s).done).map((s) => ({ g, s })));
  const variablesDue = sample && d.salaries > 0 && day <= 20 && !slotState(C, PAY_PIECE).done;
  const tvaKey = `tva-${P}`;
  const tvaDate = `${C}-${pad(SAMPLE.tvaDay)}`;
  const pComplete = sample && groups[0].slots.every((s) => slotState(P, s).done);
  const tvaState: "attente" | "a-valider" | "validee" | "deposee" | null = !sample ? null : today > tvaDate ? "deposee" : valid[`${d.id}:${tvaKey}`] ? "validee" : pComplete ? "a-valider" : "attente";
  const list = deadlines(profileOf(d), addDays(today, -60), addDays(today, 200), l);

  function addFiles(period: string, slot: string, files: File[]) {
    const ok = files.filter((x) => x.size <= MAX);
    if (ok.length) setDocs((x) => [...x, ...ok.map((file) => ({ id: uid(), dossier: d.id, period, slot, name: file.name, size: file.size, at: iso(new Date()) }))]);
    setNones((x) => x.filter((k) => k !== `${d.id}:${period}:${slot}`));
    return { added: ok.length, refused: files.filter((x) => x.size > MAX).map((x) => x.name) };
  }
  const removeDoc = (id: string) => setDocs((x) => x.filter((y) => y.id !== id));
  const toggleNone = (period: string, slot: string) => { const k = `${d.id}:${period}:${slot}`; setNones((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k])); };
  const validate = () => setValid((v) => ({ ...v, [`${d.id}:${tvaKey}`]: Date.now() }));
  return { sample, C, P, day, all, groups, slotState, counts, missing, variablesDue, tvaKey, tvaDate, tvaState, validAt: valid[`${d.id}:${tvaKey}`], tva: tvaFigures(d.id, P), deadlines: list, addFiles, removeDoc, toggleNone, validate };
}

function useThread(d: Dossier, today: string) {
  const [msgs, setMsgs] = useDemoStore<Msg[]>("cm-msgs", []);
  const [read, setRead] = useDemoStore<Record<string, number>>("cm-read", {});
  const thread = useMemo(() => [...seedMsgs(d, today), ...msgs.filter((m) => m.dossier === d.id)].sort((a, b) => a.at - b.at), [d, today, msgs]);
  const staff = thread.filter((m) => m.from !== "client");
  const readAt = read[d.id] ?? (staff.length > 1 ? staff[staff.length - 2].at : 0);
  const unread = staff.filter((m) => m.at > readAt).length;
  return { thread, unread, markRead: () => setRead((r) => ({ ...r, [d.id]: Date.now() })), add: (m: Msg) => setMsgs((x) => [...x, m]) };
}

/* ================= tableau de bord ================= */
function Dashboard({ d, tab, today, onOut }: { d: Dossier; tab: Tab; today: string; onOut: () => void }) {
  const { t } = useFx();
  const model = useModel(d, today);
  const chat = useThread(d, today);
  const manager = member(d.manager);
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".cm-tabs");
    const cur = nav?.querySelector<HTMLElement>("[aria-current=\"page\"]");
    if (nav && cur) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.clientWidth) / 2;
  }, [tab]);
  const tabs: [Tab, string, string, number?][] = [
    ["accueil", t({ fr: "Tableau de bord", en: "Dashboard", ar: "لوحة القيادة", da: "التابلو" }), "", undefined],
    ["pieces", t({ fr: "Pièces", en: "Documents to upload", ar: "الوثائق", da: "الوراق" }), "/pieces", model.missing.length + (model.variablesDue ? 1 : 0) || undefined],
    ["echeances", t({ fr: "Échéances", en: "Deadlines", ar: "الآجال", da: "الآجال" }), "/echeances", model.tvaState === "a-valider" ? 1 : undefined],
    ["messages", t({ fr: "Messages", en: "Messages", ar: "الرسائل", da: "الميساجات" }), "/messages", chat.unread || undefined],
    ["documents", t({ fr: "Documents", en: "Files", ar: "المستندات", da: "الملفات" }), "/documents", undefined],
  ];
  return (
    <div className="cm-espace-wrap">
      <header className="cm-dash-top">
        <div>
          <p className="cm-eyebrow">{d.company}</p>
          <h1>{t({ fr: `Bonjour ${d.first}`, en: `Hello ${d.first}`, ar: `مرحبًا ${d.first}`, da: `السلام ${d.first}` })}</h1>
        </div>
        <div className="cm-dash-who">
          <Avatar m={manager} size="sm" />
          <p><small>{t(yourContact(manager))}</small><b>{manager.name}</b></p>
          <button type="button" className="cm-link" onClick={onOut}>{t({ fr: "Se déconnecter", en: "Sign out", ar: "تسجيل الخروج", da: "خرج" })}</button>
        </div>
      </header>
      <nav className="cm-tabs" aria-label={t({ fr: "Espace client", en: "Client area", ar: "فضاء العميل", da: "الفضاء ديال الكليان" })}>
        {tabs.map(([id, label, path, badge]) => (
          <Link key={id} href={`${BASE}/espace-client${path}`} aria-current={tab === id ? "page" : undefined}>
            {label}{badge ? <span className="cm-badge" aria-label={t({ fr: `${badge} à traiter`, en: `${badge} to deal with`, ar: `${badge} للمعالجة`, da: `${badge} خاصهم يتقضاو` })}>{badge}</span> : null}
          </Link>
        ))}
      </nav>
      {tab === "accueil" && <Overview d={d} m={model} chat={chat} today={today} />}
      {tab === "pieces" && <Pieces d={d} m={model} />}
      {tab === "echeances" && <Echeances d={d} m={model} today={today} />}
      {tab === "messages" && <Messages d={d} chat={chat} today={today} />}
      {tab === "documents" && <Documents d={d} today={today} />}
    </div>
  );
}

function TvaCard({ m, today }: { m: Model; today: string }) {
  const f = useFx();
  const { t, eur, dayMonth, relDays } = f;
  if (!m.tvaState) return null;
  const left = daysUntil(today, m.tvaDate);
  const per = ofM(f, m.P);
  const missingList = m.missing.filter((x) => x.g.period === m.P).map((x) => (f.l === "fr" || f.l === "en" ? MONTHLY_TX(f, x.s).toLowerCase() : MONTHLY_TX(f, x.s)));
  const and = t({ fr: " et ", en: " and ", ar: " و", da: " و" });
  return (
    <section className="cm-tva" data-state={m.tvaState} aria-labelledby="cm-tva-h">
      <div className="cm-tva-head">
        <p className="cm-eyebrow">{t({ fr: `TVA ${per} · CA3`, en: `${per} VAT · CA3`, ar: `ضريبة شهر ${per} · CA3`, da: `TVA ديال ${per} · CA3` })}</p>
        <h2 id="cm-tva-h">{m.tvaState === "attente" ? t({ fr: "En attente de vos pièces", en: "Waiting for your documents", ar: "في انتظار وثائقك", da: "كنتسناو الوراق ديالك" })
          : m.tvaState === "a-valider" ? t({ fr: "Prête à valider", en: "Ready to approve", ar: "جاهزة للمصادقة", da: "واجدة باش تصادق عليها" })
          : m.tvaState === "validee" ? t({ fr: "Validée, merci", en: "Approved, thank you", ar: "تمت المصادقة، شكرًا", da: "تصادقات، شكرا" })
          : t({ fr: "Télédéclarée", en: "Filed online", ar: "أُرسلت إلكترونيًا", da: "تصيفطات أونلاين" })}</h2>
        <p className="cm-tva-when">{t({ fr: `Échéance le ${dayMonth(m.tvaDate)}`, en: `Due on ${dayMonth(m.tvaDate)}`, ar: `الأجل يوم ${dayMonth(m.tvaDate)}`, da: `الأجل نهار ${dayMonth(m.tvaDate)}` })} · {m.tvaState === "deposee" ? t({ fr: "faite", en: "done", ar: "تمت", da: "تقضات" }) : relDays(left)}</p>
      </div>
      {m.tvaState === "attente" && (
        <>
          <p>{t({
            fr: `Il nous manque ${missingList.join(and)} ${per}. Dès réception, Léa prépare la déclaration et vous la soumet ici.`,
            en: `We’re missing your ${per} ${missingList.join(and)}. As soon as they arrive, Léa prepares the return and sends it to you here.`,
            ar: `تنقصنا ${missingList.join(and)} لشهر ${per}. فور توصلنا بها، تُعدّ ليا التصريح وتعرضه عليك هنا.`,
            da: `خاصنا ${missingList.join(and)} ديال ${per}. غير يوصلونا، ليا كتوجد التصريح وكتعرضو عليك هنا.`,
          })}</p>
          <Link className="cm-btn" href={`${BASE}/espace-client/pieces`}>{t({ fr: "Déposer les pièces", en: "Upload the documents", ar: "إيداع الوثائق", da: "حط الوراق" })}</Link>
        </>
      )}
      {m.tvaState !== "attente" && (
        <dl className="cm-tva-fig">
          <div><dt>{t({ fr: "TVA collectée", en: "VAT collected", ar: "الضريبة المحصّلة", da: "الـTVA اللي جمعتي" })}</dt><dd>{eur(m.tva.collectee)}</dd></div>
          <div><dt>{t({ fr: "TVA déductible", en: "Deductible VAT", ar: "الضريبة القابلة للخصم", da: "الـTVA اللي كتنقص" })}</dt><dd><bdi dir="ltr">− {eur(m.tva.deductible)}</bdi></dd></div>
          <div><dt>{m.tvaState === "deposee" ? t({ fr: "Payée", en: "Paid", ar: "المؤداة", da: "تخلصات" }) : t({ fr: "À payer", en: "To pay", ar: "للأداء", da: "خاصها تتخلص" })}</dt><dd><b>{eur(m.tva.due)}</b></dd></div>
        </dl>
      )}
      {m.tvaState === "a-valider" && (
        <>
          <p className="cm-muted">{t({
            fr: `En validant, vous confirmez que toutes vos opérations ${per} nous ont été transmises. Le cabinet télédéclare et le montant est prélevé à l’échéance sur votre compte professionnel.`,
            en: `By approving, you confirm that all your ${per} transactions have been sent to us. The firm files the return online and the amount is debited from your business account on the due date.`,
            ar: `بالمصادقة، تؤكد أن جميع عمليات شهر ${per} قد أُرسلت إلينا. يرسل المكتب التصريح إلكترونيًا ويُقتطع المبلغ من حسابك المهني عند حلول الأجل.`,
            da: `ملي كتصادق، كتأكد بلي كاع العمليات ديال ${per} وصلونا. المكتب كيصيفط التصريح أونلاين والمبلغ كيتقطع من الحساب المهني ديالك نهار الأجل.`,
          })}</p>
          <button type="button" className="cm-btn" onClick={m.validate}>{t({ fr: "Valider la déclaration", en: "Approve the return", ar: "المصادقة على التصريح", da: "صادق على التصريح" })}</button>
        </>
      )}
      {m.tvaState === "validee" && <p className="cm-ok">{t({
        fr: `Validée le ${dayMonth(iso(new Date(m.validAt)))} à ${hm(f, m.validAt)}. Nous la télédéclarons avant le ${dayMonth(m.tvaDate)}.`,
        en: `Approved on ${dayMonth(iso(new Date(m.validAt)))} at ${hm(f, m.validAt)}. We’ll file it online before ${dayMonth(m.tvaDate)}.`,
        ar: `تمت المصادقة في ${dayMonth(iso(new Date(m.validAt)))} على الساعة ${hm(f, m.validAt)}. سنرسلها إلكترونيًا قبل ${dayMonth(m.tvaDate)}.`,
        da: `تصادقات ف ${dayMonth(iso(new Date(m.validAt)))} مع ${hm(f, m.validAt)}. غادي نصيفطوها أونلاين قبل ${dayMonth(m.tvaDate)}.`,
      })}</p>}
      {m.tvaState === "deposee" && <p className="cm-muted">{t({
        fr: `Déclaration déposée le ${dayMonth(m.tvaDate)}. Le justificatif est dans vos documents.`,
        en: `Return filed on ${dayMonth(m.tvaDate)}. The receipt is in your files.`,
        ar: `أُودع التصريح في ${dayMonth(m.tvaDate)}. الوصل موجود في مستنداتك.`,
        da: `التصريح تحط ف ${dayMonth(m.tvaDate)}. الوصل كاين فالملفات ديالك.`,
      })}</p>}
    </section>
  );
}

function Overview({ d, m, chat, today }: { d: Dossier; m: Model; chat: ReturnType<typeof useThread>; today: string }) {
  const f = useFx();
  const { l, t, eur, fmt, dayMonth, monthName, relDays, ht, arrow, pct } = f;
  const r = price(d.q, l);
  const offer = offerById(offerFor(d.q));
  const next = m.deadlines.filter((x) => x.date >= today).slice(0, 3);
  const last = chat.thread[chat.thread.length - 1];
  const todo = [
    ...m.missing.map((x) => ({ key: x.g.period + x.s.id, text: `${t(x.s.label)}${x.g.period === "ouverture" ? "" : ` — ${monthName(x.g.period)}`}`, href: "/pieces" })),
    ...(m.variablesDue ? [{ key: "var", text: t({ fr: `Éléments variables de paie ${ofM(f, m.C)}, avant le 20`, en: `${ofM(f, m.C)} payroll variables, before the 20th`, ar: `العناصر المتغيرة لأجور شهر ${ofM(f, m.C)}، قبل يوم 20`, da: `المتغيرات ديال الخلصة ديال ${ofM(f, m.C)}، قبل 20` }), href: "/pieces" }] : []),
    ...(m.tvaState === "a-valider" ? [{ key: "tva", text: t({ fr: `Valider la TVA ${ofM(f, m.P)} (${eur(m.tva.due)})`, en: `Approve the ${ofM(f, m.P)} VAT (${eur(m.tva.due)})`, ar: `المصادقة على ضريبة شهر ${ofM(f, m.P)} (${eur(m.tva.due)})`, da: `صادق على الـTVA ديال ${ofM(f, m.P)} (${eur(m.tva.due)})` }), href: "/echeances" }] : []),
    ...(chat.unread ? [{ key: "msg", text: t({ fr: `${chat.unread} nouveau${chat.unread > 1 ? "x" : ""} message${chat.unread > 1 ? "s" : ""}`, en: `${chat.unread} new message${chat.unread > 1 ? "s" : ""}`, ar: chat.unread === 1 ? "رسالة جديدة" : chat.unread === 2 ? "رسالتان جديدتان" : `${chat.unread} رسائل جديدة`, da: chat.unread === 1 ? "ميساج جديد" : `${chat.unread} ميساجات جداد` }), href: "/messages" }] : []),
  ];
  const lastText = last ? t(last.text) : "";
  return (
    <div className="cm-over">
      <TvaCard m={m} today={today} />
      <section className="cm-card">
        <h2>{t({ fr: "À faire", en: "To do", ar: "المهام", da: "شنو خاصك تدير" })}</h2>
        {todo.length ? <ul className="cm-todo">{todo.map((x) => <li key={x.key}><Link href={`${BASE}/espace-client${x.href}`}>{x.text}</Link></li>)}</ul> : <p className="cm-ok">{t({ fr: "Tout est à jour. Rien ne vous est demandé pour le moment.", en: "Everything is up to date. Nothing is needed from you for now.", ar: "كل شيء محيَّن. لا شيء مطلوب منك حاليًا.", da: "كلشي محيّن. حتى حاجة ما مطلوبة منك دابا." })}</p>}
      </section>
      <section className="cm-card">
        <h2>{t({ fr: "Prochaines échéances", en: "Upcoming deadlines", ar: "الآجال القادمة", da: "الآجال الجايين" })}</h2>
        <ul className="cm-mini-dl">{next.map((x) => <li key={x.key}><DateBox s={x.date} /><span>{x.label}<small>{relDays(daysUntil(today, x.date))}</small></span></li>)}</ul>
        <Link className="cm-more" href={`${BASE}/espace-client/echeances`}>{t({ fr: "Tout le calendrier", en: "The full calendar", ar: "الرزنامة كاملة", da: "الأجندة كاملة" })} {arrow}</Link>
      </section>
      <section className="cm-card">
        <h2>{t({ fr: "Messages", en: "Messages", ar: "الرسائل", da: "الميساجات" })} {chat.unread ? <span className="cm-badge">{chat.unread}</span> : null}</h2>
        {last && <blockquote className="cm-last"><p>{lastText}</p><footer>{last.from === "client" ? t({ fr: "Vous", en: "You", ar: "أنت", da: "نتا" }) : member(last.from).name} · {fmt(iso(new Date(last.at)), { day: "numeric", month: "short" })}</footer></blockquote>}
        <Link className="cm-more" href={`${BASE}/espace-client/messages`}>{t({ fr: "Ouvrir la conversation", en: "Open the conversation", ar: "فتح المحادثة", da: "حل المحادثة" })} {arrow}</Link>
      </section>
      <section className="cm-card">
        <h2>{t({ fr: "Votre mission", en: "Your engagement", ar: "مهمتك", da: "المهمة ديالك" })}</h2>
        <dl className="cm-facts">
          <div><dt>{t({ fr: "Offre", en: "Package", ar: "العرض", da: "العرض" })}</dt><dd>{t(offer.name)} · {t(statutById(d.statut).short)}</dd></div>
          <div><dt>{t({ fr: "Forfait", en: "Fee", ar: "الباقة", da: "الباقة" })}</dt><dd>{t({ fr: `${eur(r.monthly)} HT / mois, prélevé le 5`, en: `${eur(r.monthly)} excl. VAT / month, debited on the 5th`, ar: `${eur(r.monthly)} ${ht} / شهر، يُقتطع يوم 5`, da: `${eur(r.monthly)} ${ht} / شهر، كيتقطع نهار 5` })}</dd></div>
          <div><dt>{t({ fr: "TVA", en: "VAT", ar: "الضريبة", da: "TVA" })}</dt><dd>{t(TVA_LABEL[d.tva])}</dd></div>
          <div><dt>{t({ fr: "Clôture", en: "Year-end", ar: "الإقفال", da: "الإغلاق" })}</dt><dd>{dayMonth(`2026-${d.closing}`)}</dd></div>
          <div><dt>{d.start > today ? t({ fr: "Début de mission", en: "Engagement starts", ar: "بداية المهمة", da: "البداية ديال المهمة" }) : t({ fr: "Client depuis", en: "Client since", ar: "عميل منذ", da: "كليان من" })}</dt><dd>{d.start > today ? fmt(d.start) : fmt(d.start, { month: "long", year: "numeric" })}</dd></div>
        </dl>
        <Link className="cm-more" href={`${BASE}/espace-client/documents`}>{t({ fr: "Lettre de mission", en: "Engagement letter", ar: "رسالة المهمة", da: "رسالة المهمة" })} {arrow}</Link>
      </section>
      {m.sample && (
        <section className="cm-card cm-card-wide">
          <h2>{t({ fr: "Comptes 2025 en bref", en: "2025 accounts at a glance", ar: "حسابات 2025 باختصار", da: "حسابات 2025 باختصار" })}</h2>
          <dl className="cm-kpis">
            <div><dt>{t({ fr: "Chiffre d’affaires", en: "Revenue", ar: "رقم المعاملات", da: "رقم المعاملات" })}</dt><dd>{eur(BONNARD_2025.ca)}</dd><small>{t({ fr: "+8 % sur 2024", en: "+8% on 2024", ar: "+8% مقارنة بـ2024", da: "+8% على 2024" })}</small></div>
            <div><dt>{t({ fr: "Résultat net", en: "Net profit", ar: "النتيجة الصافية", da: "النتيجة الصافية" })}</dt><dd>{eur(BONNARD_2025.net)}</dd><small>{t({ fr: `${pct(10.2, 1)} du chiffre d’affaires`, en: `${pct(10.2, 1)} of revenue`, ar: `${pct(10.2, 1)} من رقم المعاملات`, da: `${pct(10.2, 1)} من رقم المعاملات` })}</small></div>
            <div><dt>{t({ fr: "Trésorerie au 31/12", en: "Cash at 31/12", ar: "الخزينة في 31/12", da: "الصندوق ف 31/12" })}</dt><dd>{eur(41300)}</dd><small>{t({ fr: "près de 3 mois de charges", en: "nearly 3 months of costs", ar: "قرابة 3 أشهر من التكاليف", da: "تقريبا 3 شهور ديال المصاريف" })}</small></div>
          </dl>
          <Link className="cm-more" href={`${BASE}/espace-client/documents`}>{t({ fr: "Synthèse commentée", en: "Commented summary", ar: "الملخص مع التعليق", da: "الملخص مع التعليق" })} {arrow}</Link>
        </section>
      )}
    </div>
  );
}

function DateBox({ s }: { s: string }) {
  const { mon } = useFx();
  return <span className="cm-date"><b>{Number(s.slice(8, 10))}</b>{mon(s)}</span>;
}

/* ================= pièces ================= */
function Pieces({ d, m }: { d: Dossier; m: Model }) {
  const f = useFx();
  const { t, dayMonth, fmt, monthLabel } = f;
  const [note, setNote] = useState("");
  const [over, setOver] = useState<string | null>(null);
  const handle = (period: string, slot: Slot, files: File[]) => {
    if (!files.length) return;
    const r = m.addFiles(period, slot.id, files);
    const label = t(slot.label);
    const n = r.added;
    setNote([
      n ? t({ fr: `${n} fichier${n > 1 ? "s" : ""} ajouté${n > 1 ? "s" : ""} à « ${label} »`, en: `${n} file${n > 1 ? "s" : ""} added to “${label}”`, ar: `${n === 1 ? "أُضيف ملف واحد" : n === 2 ? "أُضيف ملفان" : `أُضيفت ${n} ملفات`} إلى «${label}»`, da: `${n === 1 ? "تزاد ملف واحد" : `تزادو ${n} ملفات`} ل «${label}»` }) : "",
      r.refused.length ? t({ fr: `${r.refused.join(", ")} dépasse 20 Mo`, en: `${r.refused.join(", ")} is over 20 MB`, ar: `${r.refused.join("، ")} يتجاوز 20 ميغابايت`, da: `${r.refused.join("، ")} فايت 20 ميغا` }) : "",
    ].filter(Boolean).join(". ") + ".");
  };
  const history = m.sample ? [2, 3, 4, 5].map((n) => addMonths(m.C, -n)) : [];
  const complete = t({ fr: "Complet", en: "Complete", ar: "مكتمل", da: "كامل" });
  const nothing = t({ fr: "Rien ce mois-ci", en: "Nothing this month", ar: "لا شيء هذا الشهر", da: "والو هاد الشهر" });
  return (
    <div className="cm-pieces">
      <p className="cm-muted cm-pieces-intro">{t({
        fr: <>Glissez vos fichiers sur une ligne ou utilisez le bouton « Déposer ». PDF, photos, tableurs ou archives, 20 Mo maximum par fichier. Vous pouvez aussi transférer vos factures par e-mail à <b>pieces+{d.id}@cabinet-moreau.example</b>.</>,
        en: <>Drag your files onto a row or use the “Upload” button. PDFs, photos, spreadsheets or archives, up to 20 MB per file. You can also forward your invoices by email to <b>pieces+{d.id}@cabinet-moreau.example</b>.</>,
        ar: <>اسحب ملفاتك إلى أحد الأسطر أو استعمل زر «إيداع». ملفات PDF أو صور أو جداول أو أرشيفات، بحد أقصى 20 ميغابايت للملف. يمكنك أيضًا تحويل فواتيرك بالبريد الإلكتروني إلى <b dir="ltr">pieces+{d.id}@cabinet-moreau.example</b>.</>,
        da: <>جر الملفات ديالك لشي سطر ولا ورك على «حط». PDF، تصاور، جداول ولا أرشيف، 20 ميغا هي الكثر لكل ملف. وتقدر حتى تصيفط الفاكتورات فالإيميل ل <b dir="ltr">pieces+{d.id}@cabinet-moreau.example</b>.</>,
      })}</p>
      <p className="cm-sr" role="status" aria-live="polite">{note}</p>
      {note && <p className="cm-flash" aria-hidden="true">{note}</p>}
      {m.groups.map((g) => {
        const req = g.slots.filter((s) => m.counts(g.period, s));
        const done = req.filter((s) => m.slotState(g.period, s).done).length;
        return (
          <section key={g.period} className="cm-pgroup" aria-labelledby={`pg-${g.period}`}>
            <header>
              <h2 id={`pg-${g.period}`}>{g.title}</h2>
              <span className="cm-pill" data-ok={done === req.length || undefined}>{done === req.length ? complete : t({ fr: `${done} sur ${req.length}`, en: `${done} of ${req.length}`, ar: `${done} من ${req.length}`, da: `${done} من ${req.length}` })}</span>
              <p>{g.due}</p>
            </header>
            <ul className="cm-slots">
              {g.slots.map((s) => {
                const st = m.slotState(g.period, s);
                const key = `${g.period}:${s.id}`;
                return (
                  <li key={s.id} data-done={st.done || undefined} data-over={over === key || undefined}
                    onDragOver={(e) => { e.preventDefault(); setOver(key); }} onDragLeave={() => setOver(null)}
                    onDrop={(e) => { e.preventDefault(); setOver(null); handle(g.period, s, Array.from(e.dataTransfer.files)); }}>
                    <div className="cm-slot-main">
                      <p className="cm-slot-h"><b>{t(s.label)}</b>{s.optional && <small> · {t({ fr: "facultatif", en: "optional", ar: "اختياري", da: "ماشي ضروري" })}</small>}</p>
                      <p className="cm-slot-hint">{t(s.hint)}</p>
                      {st.list.length > 0 && (
                        <ul className="cm-files">
                          {st.list.map((file) => (
                            <li key={file.id}>
                              <span className="cm-file-ic" aria-hidden="true">{file.name.split(".").pop()?.slice(0, 4).toUpperCase()}</span>
                              <span className="cm-file-n"><bdi>{file.name}</bdi><small>{sizeOf(f, file.size)} · {t({ fr: `déposé le ${fmt(file.at, { day: "numeric", month: "short" })}`, en: `uploaded ${fmt(file.at, { day: "numeric", month: "short" })}`, ar: `أُودع في ${fmt(file.at, { day: "numeric", month: "short" })}`, da: `تحط ف ${fmt(file.at, { day: "numeric", month: "short" })}` })}</small></span>
                              <span className="cm-pill" data-ok={file.seeded || undefined}>{file.seeded ? t({ fr: "Traité", en: "Processed", ar: "تمت المعالجة", da: "تقضى" }) : t({ fr: "Reçu", en: "Received", ar: "تم الاستلام", da: "وصل" })}</span>
                              {!file.seeded && <button type="button" className="cm-x" aria-label={t({ fr: `Retirer ${file.name}`, en: `Remove ${file.name}`, ar: `إزالة ${file.name}`, da: `حيد ${file.name}` })} onClick={() => m.removeDoc(file.id)}>×</button>}
                            </li>
                          ))}
                        </ul>
                      )}
                      {st.none && <p className="cm-slot-none">{nothing}</p>}
                    </div>
                    <div className="cm-slot-act">
                      <label className="cm-upload">
                        {st.list.length ? t({ fr: "Ajouter", en: "Add", ar: "إضافة", da: "زيد" }) : t({ fr: "Déposer", en: "Upload", ar: "إيداع", da: "حط" })}
                        <input type="file" multiple accept={ACCEPT} onChange={(e) => { handle(g.period, s, Array.from(e.target.files ?? [])); e.target.value = ""; }} />
                      </label>
                      {s.optional && !st.list.length && g.period !== "ouverture" && (
                        <label className="cm-none"><input type="checkbox" checked={st.none} onChange={() => m.toggleNone(g.period, s.id)} /> {nothing}</label>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {!m.sample && <p className="cm-muted">{t({
        fr: `Vos pièces mensuelles vous seront demandées à partir ${de(monthLabel(ym(d.start)))}, premier mois de la mission.`,
        en: `Your monthly documents will be requested from ${monthLabel(ym(d.start))}, the first month of the engagement.`,
        ar: `ستُطلب منك وثائقك الشهرية ابتداءً من ${monthLabel(ym(d.start))}، أول شهر في المهمة.`,
        da: `الوراق ديال كل شهر غادي نطلبوهم منك من ${monthLabel(ym(d.start))}، أول شهر فالمهمة.`,
      })}</p>}
      {history.length > 0 && (
        <section className="cm-pgroup cm-history">
          <h2>{t({ fr: "Mois précédents", en: "Previous months", ar: "الأشهر السابقة", da: "الشهور اللي فاتو" })}</h2>
          <ul>{history.map((h) => { const on = dayMonth(`${addMonths(h, 1)}-${pad(10 + Math.floor(hash(h) * 8))}`); return <li key={h}><span>{monthLabel(h)}</span><span className="cm-pill" data-ok>{complete}</span><small>{t({ fr: `traité le ${on}`, en: `processed on ${on}`, ar: `عولج في ${on}`, da: `تقضى ف ${on}` })}</small></li>; })}</ul>
        </section>
      )}
    </div>
  );
}

/* ================= échéances ================= */
function status(x: Deadline, d: Dossier, m: Model, today: string, f: Fx) {
  const { t, eur } = f;
  if (x.key === m.tvaKey && m.tvaState) return m.tvaState === "deposee" ? t({ fr: "Télédéclarée", en: "Filed online", ar: "أُرسلت إلكترونيًا", da: "تصيفطات" }) : m.tvaState === "validee" ? t({ fr: "Validée", en: "Approved", ar: "تمت المصادقة", da: "تصادقات" }) : m.tvaState === "a-valider" ? t({ fr: "À valider", en: "To approve", ar: "للمصادقة", da: "خاصها تصادق" }) : t({ fr: "En attente de pièces", en: "Waiting for documents", ar: "في انتظار الوثائق", da: "كتسنى الوراق" });
  if (x.date < today) return x.tag === "Réforme" ? t({ fr: "En vigueur", en: "In force", ar: "سارٍ", da: "خدام" }) : t({ fr: "Faite", en: "Done", ar: "تمت", da: "تقضات" });
  if (x.tag === "Social") return t({ fr: "Préparée par Manon", en: "Prepared by Manon", ar: "تُعدّها مانون", da: "كتوجدها مانون" });
  if (x.tag === "TVA") return t({ fr: "À préparer", en: "To prepare", ar: "قيد الإعداد", da: "خاصها توجد" });
  if (x.key.startsWith("is-") && !x.key.startsWith("is-solde")) { const a = eur(Math.round(600 + hash(x.key + d.id) * 900)); return t({ fr: `Acompte calculé : ${a}`, en: `Instalment worked out: ${a}`, ar: `الدفعة المحسوبة: ${a}`, da: `التسبيق محسوب: ${a}` }); }
  if (x.tag === "Réforme") return t({ fr: "Nous préparons le passage", en: "We are preparing the switch", ar: "نُعدّ للانتقال", da: "كنوجدو الانتقال" });
  return t({ fr: "Préparée par le cabinet", en: "Prepared by the firm", ar: "يُعدّها المكتب", da: "كيوجدها المكتب" });
}
function Echeances({ d, m, today }: { d: Dossier; m: Model; today: string }) {
  const f = useFx();
  const { t, dayMonth, relDays } = f;
  const [past, setPast] = useState(false);
  const soon = m.deadlines.filter((x) => x.date >= today && daysUntil(today, x.date) <= 31);
  const later = m.deadlines.filter((x) => daysUntil(today, x.date) > 31);
  const done = m.deadlines.filter((x) => x.date < today).reverse();
  const exportIcs = () => download(`echeances-${d.id}.ics`, ics(m.deadlines.filter((x) => x.date >= today).map((x) => ({ uid: `${d.id}-${x.key}`, date: x.date, title: x.label, detail: `${x.detail} — ${d.company}` }))));
  const row = (x: Deadline) => (
    <li key={x.key} data-tag={x.tag} data-past={x.date < today || undefined}>
      <DateBox s={x.date} />
      <div><p className="cm-dl-h"><span className="cm-tag">{t(TAG_LABEL[x.tag])}</span>{x.label}</p><p className="cm-dl-d">{x.detail}</p></div>
      <p className="cm-dl-s"><span>{status(x, d, m, today, f)}</span>{x.date >= today && <small>{relDays(daysUntil(today, x.date))}</small>}</p>
    </li>
  );
  const n = d.salaries;
  const staff = n ? t({ fr: `, ${n} salarié${n > 1 ? "s" : ""}`, en: `, ${n} employee${n > 1 ? "s" : ""}`, ar: `، ${n} ${n === 1 ? "أجير" : "أجراء"}`, da: `، ${n} ${n === 1 ? "خدام" : "خدامة"}` }) : "";
  return (
    <div className="cm-ech">
      <TvaCard m={m} today={today} />
      <div className="cm-ech-bar">
        <p className="cm-muted">{t({
          fr: `Calendrier calculé pour votre dossier : ${t(TVA_TEXT[d.tva])}, clôture au ${dayMonth(`2026-${d.closing}`)}${staff}.`,
          en: `Calendar worked out for your file: ${t(TVA_TEXT[d.tva])}, year-end on ${dayMonth(`2026-${d.closing}`)}${staff}.`,
          ar: `رزنامة محسوبة لملفك: ${t(TVA_TEXT[d.tva])}، الإقفال في ${dayMonth(`2026-${d.closing}`)}${staff}.`,
          da: `أجندة محسوبة للملف ديالك: ${t(TVA_TEXT[d.tva])}، الإغلاق ف ${dayMonth(`2026-${d.closing}`)}${staff}.`,
        })}</p>
        <button type="button" className="cm-btn cm-btn-ghost cm-btn-sm" onClick={exportIcs}>{t({ fr: "Ajouter à mon agenda (.ics)", en: "Add to my calendar (.ics)", ar: "أضف إلى رزنامتي (.ics)", da: "زيد للأجندة ديالي (.ics)" })}</button>
      </div>
      <h2 className="cm-h3">{t({ fr: "Dans les 30 prochains jours", en: "In the next 30 days", ar: "خلال الثلاثين يومًا القادمة", da: "ف 30 يوم الجايين" })}</h2>
      {soon.length ? <ul className="cm-dl">{soon.map(row)}</ul> : <p className="cm-muted">{t({ fr: "Aucune échéance dans les 30 prochains jours.", en: "No deadlines in the next 30 days.", ar: "لا آجال خلال الثلاثين يومًا القادمة.", da: "حتى أجل ف 30 يوم الجايين." })}</p>}
      <h2 className="cm-h3">{t({ fr: "Ensuite", en: "After that", ar: "بعد ذلك", da: "من بعد" })}</h2>
      <ul className="cm-dl">{later.map(row)}</ul>
      {done.length > 0 && (
        <>
          <button type="button" className="cm-link cm-ech-past" aria-expanded={past} onClick={() => setPast((p) => !p)}>{past
            ? t({ fr: `Masquer les échéances passées (${done.length})`, en: `Hide past deadlines (${done.length})`, ar: `إخفاء الآجال السابقة (${done.length})`, da: `خبي الآجال اللي فاتو (${done.length})` })
            : t({ fr: `Afficher les échéances passées (${done.length})`, en: `Show past deadlines (${done.length})`, ar: `عرض الآجال السابقة (${done.length})`, da: `بين الآجال اللي فاتو (${done.length})` })}</button>
          {past && <ul className="cm-dl">{done.map(row)}</ul>}
        </>
      )}
    </div>
  );
}

/* ================= messages ================= */
function Messages({ d, chat, today }: { d: Dossier; chat: ReturnType<typeof useThread>; today: string }) {
  const f = useFx();
  const { t, fmt } = f;
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const manager = member(d.manager);
  const { unread, markRead } = chat;
  useEffect(() => { if (unread) markRead(); }, [unread, markRead]);
  useEffect(() => { const el = log.current; if (el) el.scrollTop = el.scrollHeight; }, [chat.thread.length, typing]);

  function send(e?: React.FormEvent) {
    e?.preventDefault();
    if (!text.trim() && !file) return;
    chat.add({ id: uid(), dossier: d.id, from: "client", text: text.trim(), at: Date.now(), file: file ? { name: file.name, size: file.size } : undefined });
    const hadFile = !!file;
    setText(""); setFile(null);
    setTyping(true);
    setTimeout(() => {
      const now = new Date();
      const h = now.getHours() + now.getMinutes() / 60;
      const open = isWorkingDay(iso(now)) && h >= 8.5 && h < 18.5;
      const n = nextWorkingDay(iso(now));
      const when = (g: Fx) => (h < 8.5 && isWorkingDay(iso(now)) ? g.t({ fr: "ce matin", en: "this morning", ar: "هذا الصباح", da: "هاد الصباح" }) : n === addDays(iso(now), 1) ? g.t({ fr: "demain matin", en: "tomorrow morning", ar: "صباح الغد", da: "غدا فالصباح" }) : g.t({ fr: `${g.fmt(n, { weekday: "long" })} matin`, en: `on ${g.fmt(n, { weekday: "long" })} morning`, ar: `صباح ${g.fmt(n, { weekday: "long" })}`, da: `نهار ${g.fmt(n, { weekday: "long" })} فالصباح` }));
      const build = (g: Fx) => !open
        ? g.t({ fr: `Merci pour votre message, ${d.first}. Le cabinet est fermé pour le moment : je vous réponds ${when(g)}.`, en: `Thank you for your message, ${d.first}. The office is closed right now: I’ll reply ${when(g)}.`, ar: `شكرًا على رسالتك يا ${d.first}. المكتب مغلق حاليًا: سأرد عليك ${when(g)}.`, da: `شكرا على الميساج ديالك، ${d.first}. المكتب مسدود دابا: غادي نجاوبك ${when(g)}.` })
        : hadFile ? g.t({ fr: `Bien reçu, merci ${d.first} ! Je classe le document dans votre dossier.`, en: `Got it, thank you ${d.first}! I’m filing the document in your folder.`, ar: `وصلني، شكرًا ${d.first}! سأضع الوثيقة في ملفك.`, da: `وصلني، شكرا ${d.first}! غادي نحط الوثيقة فالملف ديالك.` })
        : g.t({ fr: `Bien reçu, merci ${d.first}. Je regarde et je reviens vers vous dans la journée.`, en: `Got it, thank you ${d.first}. I’ll take a look and get back to you today.`, ar: `وصلني، شكرًا ${d.first}. سأطّلع عليها وأعود إليك خلال اليوم.`, da: `وصلني، شكرا ${d.first}. غادي نشوف ونرجع ليك اليوم.` });
      chat.add({ id: uid(), dossier: d.id, from: d.manager, text: { fr: build(fx("fr")), en: build(fx("en")), ar: build(fx("ar")), da: build(fx("da")) }, at: Date.now() });
      setTyping(false);
      markRead();
    }, 1700);
  }

  let lastDay = "";
  return (
    <div className="cm-chat">
      <div ref={log} className="cm-chat-log" role="log" aria-live="polite" aria-label={t({ fr: `Conversation avec ${manager.name}`, en: `Conversation with ${manager.name}`, ar: `محادثة مع ${manager.name}`, da: `المحادثة مع ${manager.name}` })}>
        {chat.thread.map((msg) => {
          const day = iso(new Date(msg.at));
          const sep = day !== lastDay ? (lastDay = day) : null;
          const who = msg.from === "client" ? null : member(msg.from);
          const body = t(msg.text);
          return (
            <div key={msg.id}>
              {sep && <p className="cm-chat-day">{day === today ? t({ fr: "Aujourd’hui", en: "Today", ar: "اليوم", da: "اليوم" }) : day === addDays(today, -1) ? t({ fr: "Hier", en: "Yesterday", ar: "أمس", da: "البارح" }) : fmt(day, { weekday: "long", day: "numeric", month: "long" })}</p>}
              <div className="cm-msg" data-me={!who || undefined}>
                {who && <Avatar m={who} size="sm" />}
                <div className="cm-bubble">
                  {who && <p className="cm-msg-who">{who.name}</p>}
                  {body && <p>{body}</p>}
                  {msg.file && <p className="cm-msg-file"><span aria-hidden="true">📎</span> <bdi>{msg.file.name}</bdi> <small>{sizeOf(f, msg.file.size)}</small></p>}
                  <p className="cm-msg-at">{hm(f, msg.at)}</p>
                </div>
              </div>
            </div>
          );
        })}
        {typing && <div className="cm-msg"><Avatar m={manager} size="sm" /><div className="cm-bubble cm-typing" aria-label={t({ fr: `${manager.first} écrit…`, en: `${manager.first} is typing…`, ar: `${manager.first} ${manager.he ? "يكتب" : "تكتب"}…`, da: `${manager.first} ${manager.he ? "كيكتب" : "كتكتب"}…` })}><span /><span /><span /></div></div>}
      </div>
      <form className="cm-composer" onSubmit={send}>
        {file && <p className="cm-composer-file">📎 <bdi>{file.name}</bdi> <button type="button" className="cm-x" aria-label={t({ fr: "Retirer la pièce jointe", en: "Remove the attachment", ar: "إزالة المرفق", da: "حيد الملف المرفق" })} onClick={() => setFile(null)}>×</button></p>}
        <label htmlFor="cm-msg-in" className="cm-sr">{t({ fr: `Votre message à ${manager.name}`, en: `Your message to ${manager.name}`, ar: `رسالتك إلى ${manager.name}`, da: `الميساج ديالك ل ${manager.name}` })}</label>
        <textarea id="cm-msg-in" rows={2} placeholder={t({ fr: `Écrire à ${manager.first}…`, en: `Write to ${manager.first}…`, ar: `اكتب إلى ${manager.first}…`, da: `كتب ل ${manager.first}…` })} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
        <div className="cm-composer-row">
          <button type="button" className="cm-link" onClick={() => fileInput.current?.click()}>{t({ fr: "Joindre un fichier", en: "Attach a file", ar: "إرفاق ملف", da: "زيد ملف" })}</button>
          <input ref={fileInput} type="file" hidden accept={ACCEPT} onChange={(e) => { setFile(e.target.files?.[0] ?? null); e.target.value = ""; }} />
          <small className="cm-muted">{t({ fr: "Entrée pour envoyer · Maj + Entrée pour aller à la ligne", en: "Enter to send · Shift + Enter for a new line", ar: "Enter للإرسال · Shift + Enter لسطر جديد", da: "Enter باش تصيفط · Shift + Enter لسطر جديد" })}</small>
          <button type="submit" className="cm-btn cm-btn-sm" disabled={!text.trim() && !file}>{t({ fr: "Envoyer", en: "Send", ar: "إرسال", da: "صيفط" })}</button>
        </div>
      </form>
    </div>
  );
}

/* ================= documents ================= */
function Documents({ d, today }: { d: Dossier; today: string }) {
  const f = useFx();
  const { t } = f;
  const papers = papersFor(d, today, f);
  const [open, setOpen] = useState<Paper | null>(null);
  return (
    <div className="cm-docs-tab">
      <ul className="cm-papers">
        {papers.map((p) => (
          <li key={p.id}>
            <span className="cm-paper-ic" data-kind={p.kind} aria-hidden="true">{p.kind === "tva" ? "TVA" : p.kind === "comptes" ? "€" : p.kind === "pv" ? "PV" : "LM"}</span>
            <span className="cm-paper-t"><b>{p.title}</b><small>{p.sub}</small></span>
            <button type="button" className="cm-btn cm-btn-ghost cm-btn-sm" onClick={() => setOpen(p)}>{t({ fr: "Consulter", en: "View", ar: "اطّلاع", da: "شوف" })}</button>
          </li>
        ))}
      </ul>
      {!papers.some((p) => p.kind === "comptes") && <p className="cm-muted">{t({ fr: "Vos premiers comptes annuels apparaîtront ici après la clôture de l’exercice.", en: "Your first annual accounts will appear here after the year-end.", ar: "ستظهر حساباتك السنوية الأولى هنا بعد إقفال السنة المالية.", da: "الحسابات السنوية اللولة ديالك غادي يبانو هنا من بعد الإغلاق ديال العام." })}</p>}
      {open && <Viewer p={open} d={d} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Viewer({ p, d, onClose }: { p: Paper; d: Dossier; onClose: () => void }) {
  const { t } = useFx();
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", onKey);
    document.body.classList.add("cm-printing-doc");
    return () => { document.body.style.overflow = prev; removeEventListener("keydown", onKey); document.body.classList.remove("cm-printing-doc"); };
  }, [onClose]);
  return (
    <div className="cm-viewer" role="dialog" aria-modal="true" aria-labelledby="cm-viewer-h">
      <div className="cm-viewer-bar">
        <p id="cm-viewer-h">{p.title}</p>
        <button type="button" className="cm-btn cm-btn-sm cm-btn-ghost" onClick={() => window.print()}>{t({ fr: "Imprimer ou PDF", en: "Print or PDF", ar: "طباعة أو PDF", da: "طبع ولا PDF" })}</button>
        <button ref={close} type="button" className="cm-x cm-x-lg" aria-label={t({ fr: "Fermer le document", en: "Close the document", ar: "إغلاق المستند", da: "سد الوثيقة" })} onClick={onClose}>×</button>
      </div>
      <div className="cm-viewer-scroll">
        <article className="cm-paper">
          <PaperHead d={d} title={p.title} date={p.date} />
          {p.kind === "comptes" && <Comptes />}
          {p.kind === "pv" && <Pv />}
          {p.kind === "lm" && <Lm d={d} />}
          {p.kind === "tva" && p.period && <TvaDoc d={d} period={p.period} />}
          <footer className="cm-paper-foot">{NAME} · {t({ fr: "Expertise comptable", en: "Chartered accountants", ar: "خبرة محاسبية", da: "خبرة فالمحاسبة" })} · <bdi>{ADDRESS}</bdi></footer>
        </article>
      </div>
    </div>
  );
}

function PaperHead({ d, title, date }: { d: Dossier; title: string; date: string }) {
  const { t, fmt } = useFx();
  return (
    <header className="cm-paper-head">
      <div><p className="cm-paper-logo">Cabinet <em>Moreau</em></p><p>{t({ fr: "Expertise comptable · Lyon", en: "Chartered accountants · Lyon", ar: "خبرة محاسبية · ليون", da: "خبرة فالمحاسبة · ليون" })}</p></div>
      <div className="cm-paper-ref"><p><b>{d.company}</b></p><p>{fmt(date)}</p></div>
      <h2>{title}</h2>
    </header>
  );
}

function Comptes() {
  const f = useFx();
  const { t, eur, pct, monthName } = f;
  const b = BONNARD_2025;
  const max = Math.max(...b.months);
  const marge = b.ca - b.achats;
  const rows: [Tx, number, boolean?][] = [
    [{ fr: "Chiffre d’affaires", en: "Revenue", ar: "رقم المعاملات", da: "رقم المعاملات" }, b.ca, true],
    [{ fr: "Achats consommés", en: "Purchases used", ar: "المشتريات المستهلكة", da: "الشريات المستهلكة" }, -b.achats],
    [{ fr: "Marge brute", en: "Gross margin", ar: "الهامش الإجمالي", da: "الربح الخام" }, marge, true],
    [{ fr: "Charges externes", en: "External costs", ar: "التكاليف الخارجية", da: "المصاريف الخارجية" }, -b.externes],
    [{ fr: "Impôts et taxes", en: "Taxes and duties", ar: "الضرائب والرسوم", da: "الضرائب والرسوم" }, -b.impots],
    [{ fr: "Salaires", en: "Salaries", ar: "الأجور", da: "الخلصات" }, -b.salaires],
    [{ fr: "Charges sociales", en: "Social charges", ar: "التكاليف الاجتماعية", da: "التكاليف الاجتماعية" }, -b.sociales],
    [{ fr: "Dotations aux amortissements", en: "Depreciation", ar: "مخصصات الاهتلاكات", da: "الاهتلاكات" }, -b.dotations],
    [{ fr: "Résultat d’exploitation", en: "Operating profit", ar: "نتيجة الاستغلال", da: "نتيجة الاستغلال" }, b.exploitation, true],
    [{ fr: "Résultat financier", en: "Financial result", ar: "النتيجة المالية", da: "النتيجة المالية" }, b.financier],
    [{ fr: "Impôt sur les sociétés", en: "Corporation tax", ar: "الضريبة على الشركات", da: "الضريبة على الشركات" }, -b.is],
    [{ fr: "Résultat net", en: "Net profit", ar: "النتيجة الصافية", da: "النتيجة الصافية" }, b.net, true],
  ];
  const low = b.months.indexOf(Math.min(...b.months)), high = b.months.indexOf(max);
  const mn = (i: number) => monthName(`2025-${pad(i + 1)}`);
  const total = { fr: "Total", en: "Total", ar: "المجموع", da: "المجموع" };
  return (
    <>
      <dl className="cm-kpis">
        <div><dt>{t(rows[0][0])}</dt><dd>{eur(b.ca)}</dd><small>{t({ fr: `+${pct((b.ca / b.caPrev - 1) * 100, 1)} sur 2024`, en: `+${pct((b.ca / b.caPrev - 1) * 100, 1)} on 2024`, ar: `${pct((b.ca / b.caPrev - 1) * 100, 1)}+ مقارنة بـ2024`, da: `${pct((b.ca / b.caPrev - 1) * 100, 1)}+ على 2024` })}</small></div>
        <div><dt>{t(rows[2][0])}</dt><dd>{pct(Math.round((marge / b.ca) * 100))}</dd><small>{eur(marge)}</small></div>
        <div><dt>{t(rows[11][0])}</dt><dd>{eur(b.net)}</dd><small>{t({ fr: `après ${eur(b.is)} d’impôt`, en: `after ${eur(b.is)} of tax`, ar: `بعد ${eur(b.is)} من الضريبة`, da: `من بعد ${eur(b.is)} ديال الضريبة` })}</small></div>
        <div><dt>{t({ fr: "Trésorerie", en: "Cash", ar: "الخزينة", da: "الصندوق" })}</dt><dd>{eur(41300)}</dd><small>{t({ fr: "au 31 décembre 2025", en: "at 31 December 2025", ar: "في 31 دجنبر 2025", da: "ف 31 دجنبر 2025" })}</small></div>
      </dl>
      <h3>{t({ fr: "Chiffre d’affaires mensuel 2025", en: "Monthly revenue 2025", ar: "رقم المعاملات الشهري 2025", da: "رقم المعاملات ديال كل شهر 2025" })}</h3>
      <div className="cm-bars" role="img" aria-label={t({
        fr: `Chiffre d’affaires mensuel 2025, de ${eur(b.months[low])} en ${mn(low)} à ${eur(max)} en ${mn(high)}`,
        en: `Monthly revenue 2025, from ${eur(b.months[low])} in ${mn(low)} to ${eur(max)} in ${mn(high)}`,
        ar: `رقم المعاملات الشهري 2025، من ${eur(b.months[low])} في ${mn(low)} إلى ${eur(max)} في ${mn(high)}`,
        da: `رقم المعاملات ديال كل شهر 2025، من ${eur(b.months[low])} ف ${mn(low)} حتى ل ${eur(max)} ف ${mn(high)}`,
      })}>
        {b.months.map((v, i) => <div key={i} className="cm-bar"><span style={{ height: `${(v / max) * 100}%` }} title={eur(v)} /><small>{mn(i).slice(0, 1).toUpperCase()}</small></div>)}
      </div>
      <h3>{t({ fr: "Ce que nous retenons", en: "What we take from it", ar: "ما نستخلصه", da: "شنو كنستخلصو" })}</h3>
      <ul>{b.notes.map((n) => <li key={n.fr}>{t(n)}</li>)}</ul>
      <h3>{t({ fr: "Compte de résultat simplifié", en: "Simplified profit and loss", ar: "حساب النتائج المبسط", da: "حساب النتيجة المبسط" })}</h3>
      <table className="cm-table"><tbody>{rows.map(([lab, v, strong]) => <tr key={lab.fr} data-strong={strong || undefined}><th scope="row">{t(lab)}</th><td>{eur(v)}</td></tr>)}</tbody></table>
      <h3>{t({ fr: "Bilan simplifié au 31 décembre 2025", en: "Simplified balance sheet at 31 December 2025", ar: "الميزانية المبسطة في 31 دجنبر 2025", da: "الميزانية المبسطة ف 31 دجنبر 2025" })}</h3>
      <div className="cm-bilan">
        <table className="cm-table"><caption>{t({ fr: "Actif", en: "Assets", ar: "الأصول", da: "الأصول" })}</caption><tbody>{b.actif.map(([lab, v]) => <tr key={lab.fr}><th scope="row">{t(lab)}</th><td>{eur(v)}</td></tr>)}<tr data-strong><th scope="row">{t(total)}</th><td>{eur(b.actif.reduce((s, [, v]) => s + v, 0))}</td></tr></tbody></table>
        <table className="cm-table"><caption>{t({ fr: "Passif", en: "Liabilities and equity", ar: "الخصوم", da: "الخصوم" })}</caption><tbody>{b.passif.map(([lab, v]) => <tr key={lab.fr}><th scope="row">{t(lab)}</th><td>{eur(v)}</td></tr>)}<tr data-strong><th scope="row">{t(total)}</th><td>{eur(b.passif.reduce((s, [, v]) => s + v, 0))}</td></tr></tbody></table>
      </div>
    </>
  );
}

function Pv() {
  const { t, eur } = useFx();
  const cap = eur(10000);
  const profit = eur(BONNARD_2025.net);
  return (
    <>
      <p>{t({ fr: `Les associés de la société Atelier Bonnard SARL, au capital de ${cap}, se sont réunis en assemblée générale ordinaire le 26 juin 2026 au siège social, sous la présidence de Camille Bonnard, gérante.`, en: `The partners of Atelier Bonnard SARL, with share capital of ${cap}, met in an ordinary general meeting on 26 June 2026 at the registered office, chaired by Camille Bonnard, manager.`, ar: `اجتمع شركاء شركة Atelier Bonnard SARL، ذات رأسمال قدره ${cap}، في جمع عام عادي يوم 26 يونيو 2026 بالمقر الاجتماعي، برئاسة المسيّرة كاميل بونار.`, da: `الشركاء ديال الشركة Atelier Bonnard SARL، اللي الرأسمال ديالها ${cap}، تجمعو فجمع عام عادي نهار 26 يونيو 2026 فالمقر، برئاسة المسيّرة كاميل بونار.` })}</p>
      <h3>{t({ fr: "Première résolution", en: "First resolution", ar: "القرار الأول", da: "القرار اللول" })}</h3>
      <p>{t({ fr: `L’assemblée approuve les comptes de l’exercice clos le 31 décembre 2025, tels qu’ils lui ont été présentés, faisant apparaître un bénéfice de ${profit}. Elle donne quitus à la gérante pour sa gestion.`, en: `The meeting approves the accounts for the year ended 31 December 2025, as presented, showing a profit of ${profit}. It discharges the manager for her management.`, ar: `يصادق الجمع على حسابات السنة المالية المختتمة في 31 دجنبر 2025 كما عُرضت عليه، والتي تُظهر ربحًا قدره ${profit}. ويمنح المسيّرة إبراء الذمة عن تسييرها.`, da: `الجمع كيصادق على الحسابات ديال العام اللي تسد ف 31 دجنبر 2025 كيف تعرضو عليه، واللي فيهم ربح ديال ${profit}. وكيعطي للمسيّرة البراءة على التسيير ديالها.` })}</p>
      <h3>{t({ fr: "Deuxième résolution", en: "Second resolution", ar: "القرار الثاني", da: "القرار التاني" })}</h3>
      <p>{t({ fr: "L’assemblée décide d’affecter la totalité du bénéfice au compte « report à nouveau », la réserve légale ayant atteint le dixième du capital social.", en: "The meeting decides to allocate the whole profit to retained earnings, the legal reserve having reached one tenth of the share capital.", ar: "يقرر الجمع تخصيص كامل الربح لحساب «المرحَّل من جديد»، بعد أن بلغ الاحتياطي القانوني عُشر الرأسمال.", da: "الجمع قرر يحط الربح كامل فالحساب ديال «المرحّل من جديد»، حيت الاحتياطي القانوني وصل للعشر ديال الرأسمال." })}</p>
      <h3>{t({ fr: "Troisième résolution", en: "Third resolution", ar: "القرار الثالث", da: "القرار التالت" })}</h3>
      <p>{t({ fr: "Tous pouvoirs sont donnés au porteur d’une copie du présent procès-verbal pour accomplir les formalités de dépôt au greffe.", en: "Full powers are given to the bearer of a copy of these minutes to complete the filing formalities at the registry.", ar: "تُمنح كامل الصلاحيات لحامل نسخة من هذا المحضر للقيام بإجراءات الإيداع لدى كتابة الضبط.", da: "كاع الصلاحيات كتعطى للي عندو نسخة من هاد المحضر باش يدير الإجراءات ديال الإيداع فالمحكمة." })}</p>
      <p className="cm-paper-sign">{t({ fr: "Adoptées à l’unanimité. Comptes déposés au greffe du tribunal de commerce de Lyon le 21 juillet 2026.", en: "Adopted unanimously. Accounts filed at the Lyon commercial court registry on 21 July 2026.", ar: "اعتُمدت بالإجماع. أُودعت الحسابات لدى كتابة ضبط المحكمة التجارية بليون في 21 يوليوز 2026.", da: "تقبلات بالإجماع. الحسابات تحطو فالمحكمة التجارية ديال ليون ف 21 يوليوز 2026." })}</p>
    </>
  );
}

function Lm({ d }: { d: Dossier }) {
  const { l, t, eur, fmt, dayMonth } = useFx();
  const r = price(d.q, l);
  const st = statutById(d.statut);
  const mgr = member(d.manager);
  const societe = d.statut === "eurl" || d.statut === "sas";
  const n = d.q.salaries;
  const role = l === "fr" || l === "en" ? t(mgr.role).toLowerCase() : t(mgr.role);
  const tasks = [
    d.statut === "micro" ? t({ fr: "Tenue du livre des recettes et du registre des achats", en: "Keeping the sales ledger and purchase register", ar: "مسك سجل المداخيل وسجل المشتريات", da: "مسك كناش المداخيل وكناش الشريات" }) : t({ fr: "Tenue de la comptabilité et rapprochements bancaires", en: "Bookkeeping and bank reconciliations", ar: "مسك المحاسبة ومطابقة الحسابات البنكية", da: "مسك الحسابات والمطابقة مع البنكة" }),
    d.statut === "micro" ? t({ fr: "Déclarations de chiffre d’affaires auprès de l’URSSAF", en: "Revenue returns to URSSAF", ar: "التصريح برقم المعاملات لدى URSSAF", da: "التصريح برقم المعاملات عند URSSAF" }) : t({ fr: `Établissement des comptes annuels de l’exercice clos le ${dayMonth(`2026-${d.closing}`)}`, en: `Preparing the annual accounts for the year ending ${dayMonth(`2026-${d.closing}`)}`, ar: `إعداد الحسابات السنوية للسنة المالية المختتمة في ${dayMonth(`2026-${d.closing}`)}`, da: `توجاد الحسابات السنوية ديال العام اللي كيتسد ف ${dayMonth(`2026-${d.closing}`)}` }),
    t({ fr: `Déclarations fiscales : ${t(TVA_TEXT[d.tva])}${d.statut === "micro" ? "" : societe ? ", liasse fiscale et impôt sur les sociétés" : ", déclaration de résultat"}`, en: `Tax returns: ${t(TVA_TEXT[d.tva])}${d.statut === "micro" ? "" : societe ? ", company tax return and corporation tax" : ", profit return"}`, ar: `التصريحات الضريبية: ${t(TVA_TEXT[d.tva])}${d.statut === "micro" ? "" : societe ? "، والإقرار الضريبي والضريبة على الشركات" : "، والتصريح بالنتيجة"}`, da: `التصريحات الضريبية: ${t(TVA_TEXT[d.tva])}${d.statut === "micro" ? "" : societe ? "، التصريح الضريبي والضريبة على الشركات" : "، التصريح بالنتيجة"}` }),
    ...(societe ? [t({ fr: "Approbation des comptes et dépôt au greffe", en: "Approval of the accounts and registry filing", ar: "المصادقة على الحسابات وإيداعها لدى كتابة الضبط", da: "المصادقة على الحسابات وإيداعها فالمحكمة" })] : []),
    ...(d.q.opts.includes("paie") ? [t({ fr: `Paie : bulletins, DSN et formalités pour ${n} salarié${n > 1 ? "s" : ""}`, en: `Payroll: payslips, payroll filings and formalities for ${n} employee${n > 1 ? "s" : ""}`, ar: `الأجور: الكشوف والتصريح الاجتماعي والإجراءات لـ${n} ${n === 1 ? "أجير" : "أجراء"}`, da: `الخلاص: الورقات، التصريح الاجتماعي والإجراءات ديال ${n} ${n === 1 ? "خدام" : "خدامة"}` })] : []),
    ...(d.q.opts.includes("pilotage") ? [t({ fr: "Tableau de bord mensuel", en: "Monthly dashboard", ar: "لوحة القيادة الشهرية", da: "التابلو ديال كل شهر" })] : []),
    ...(d.creating ? [t({ fr: `Création de l’entreprise : statuts, annonce légale et immatriculation (forfait de ${eur(490)} HT)`, en: `Setting up the business: articles, legal notice and registration (${eur(490)} excl. VAT package)`, ar: `تأسيس المقاولة: النظام الأساسي والإعلان القانوني والتسجيل (باقة ${eur(490)} قبل الضريبة)`, da: `تأسيس الشركة: القانون الأساسي، الإعلان القانوني والتسجيل (باقة ${eur(490)} بلا ضريبة)` })] : []),
  ];
  const sirenPart = d.siren ? `, SIREN ${d.siren}` : d.creating ? t({ fr: ", en cours de création", en: ", being set up", ar: "، قيد التأسيس", da: "، فطور التأسيس" }) : "";
  return (
    <>
      <p>{t({
        fr: <><b>Entre</b> {NAME}, société d’expertise comptable inscrite au tableau de l’Ordre des experts-comptables, {ADDRESS}, représentée par Hélène Moreau, expert-comptable, ci-après « le cabinet »,</>,
        en: <><b>Between</b> {NAME}, a chartered accountancy firm registered with the Ordre des experts-comptables, {ADDRESS}, represented by Hélène Moreau, chartered accountant, hereinafter “the firm”,</>,
        ar: <><b>بين</b> {NAME}، شركة خبرة محاسبية مسجلة في جدول هيئة الخبراء المحاسبين، <bdi>{ADDRESS}</bdi>، تمثلها هيلين مورو، خبيرة محاسبة، ويُشار إليها فيما يلي بـ«المكتب»،</>,
        da: <><b>بين</b> {NAME}، شركة ديال الخبرة فالمحاسبة مسجلة فجدول هيئة الخبراء المحاسبين، <bdi>{ADDRESS}</bdi>، كتمثلها هيلين مورو، خبيرة فالمحاسبة، واللي غادي نسميوها من هنا «المكتب»،</>,
      })}</p>
      <p>{t({
        fr: <><b>et</b> {d.company} ({t(st.label)}){sirenPart}, représentée par {d.first} {d.last}, ci-après « le client ».</>,
        en: <><b>and</b> {d.company} ({t(st.label)}){sirenPart}, represented by {d.first} {d.last}, hereinafter “the client”.</>,
        ar: <><b>و</b><bdi>{d.company}</bdi> ({t(st.label)}){sirenPart}، ويمثلها {d.first} {d.last}، ويُشار إليها فيما يلي بـ«العميل».</>,
        da: <><b>و</b><bdi>{d.company}</bdi> ({t(st.label)}){sirenPart}، كيمثلها {d.first} {d.last}، واللي غادي نسميوها من هنا «الكليان».</>,
      })}</p>
      <h3>{t({ fr: "1. Nature de la mission", en: "1. Scope of the engagement", ar: "1. طبيعة المهمة", da: "1. النوع ديال المهمة" })}</h3>
      <ul>{tasks.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3>{t({ fr: "2. Durée", en: "2. Term", ar: "2. المدة", da: "2. المدة" })}</h3>
      <p>{t({ fr: `La mission prend effet le ${fmt(d.start)}. Elle couvre l’exercice en cours et se renouvelle chaque année par tacite reconduction. Chaque partie peut y mettre fin par lettre recommandée, trois mois avant la date de clôture.`, en: `The engagement starts on ${fmt(d.start)}. It covers the current financial year and renews automatically each year. Either party may end it by registered letter, three months before the year-end.`, ar: `تسري المهمة ابتداءً من ${fmt(d.start)}. وتشمل السنة المالية الجارية وتتجدد كل سنة ضمنيًا. ويمكن لكل طرف إنهاؤها برسالة مضمونة قبل تاريخ الإقفال بثلاثة أشهر.`, da: `المهمة كتبدا من ${fmt(d.start)}. كتغطي العام المالي اللي دايز وكتجدد بوحدها كل عام. وكل طرف يقدر يوقفها برسالة مضمونة، تلت شهور قبل الإغلاق.` })}</p>
      <h3>{t({ fr: "3. Honoraires", en: "3. Fees", ar: "3. الأتعاب", da: "3. الأتعاب" })}</h3>
      <p>{t({ fr: `Forfait de ${eur(r.monthly)} HT par mois, soit ${eur(r.yearly)} HT par an, prélevé le 5 de chaque mois. Le forfait n’est révisé qu’en cas de changement important d’activité, avec l’accord écrit du client.`, en: `A fee of ${eur(r.monthly)} excl. VAT a month, i.e. ${eur(r.yearly)} excl. VAT a year, debited on the 5th of each month. The fee is only reviewed if the business changes significantly, with the client’s written agreement.`, ar: `باقة بمبلغ ${eur(r.monthly)} قبل الضريبة شهريًا، أي ${eur(r.yearly)} قبل الضريبة سنويًا، تُقتطع يوم 5 من كل شهر. ولا تُراجع إلا عند تغيّر مهم في النشاط وبموافقة العميل الكتابية.`, da: `باقة ديال ${eur(r.monthly)} بلا ضريبة فالشهر، يعني ${eur(r.yearly)} بلا ضريبة فالعام، كتقطع نهار 5 فكل شهر. وما كتتبدلش غير إلا تبدلات الخدمة بزاف، وبالموافقة ديال الكليان بالكتابة.` })}</p>
      <h3>{t({ fr: "4. Engagements du client", en: "4. The client’s commitments", ar: "4. التزامات العميل", da: "4. الالتزامات ديال الكليان" })}</h3>
      <p>{t({ fr: "Transmettre ses pièces au plus tard le 10 du mois suivant, informer le cabinet de tout événement important (embauche, investissement, litige) et valider les déclarations qui lui sont soumises.", en: "To send documents by the 10th of the following month at the latest, tell the firm about any significant event (hiring, investment, dispute) and approve the returns submitted to them.", ar: "إرسال الوثائق في أجل أقصاه يوم 10 من الشهر الموالي، وإخبار المكتب بكل حدث مهم (توظيف، استثمار، نزاع)، والمصادقة على التصريحات المعروضة عليه.", da: "يصيفط الوراق ديالو قبل 10 فالشهر اللي من بعد، يعلم المكتب بأي حاجة مهمة (تشغيل، استثمار، نزاع)، ويصادق على التصريحات اللي كتعرض عليه." })}</p>
      <h3>{t({ fr: "5. Interlocuteur", en: "5. Contact", ar: "5. المحاور", da: "5. اللي متبع الملف" })}</h3>
      <p>{t({ fr: `${mgr.name}, ${role}, suit le dossier au quotidien sous la responsabilité d’Hélène Moreau.`, en: `${mgr.name}, ${role}, looks after the file day to day under the responsibility of Hélène Moreau.`, ar: `${mgr.name}، ${role}، ${mgr.he ? "يتابع" : "تتابع"} الملف يوميًا تحت مسؤولية هيلين مورو.`, da: `${mgr.name}، ${role}، ${mgr.he ? "كيتبع" : "كتتبع"} الملف كل نهار تحت المسؤولية ديال هيلين مورو.` })}</p>
      <p className="cm-paper-sign">{t({ fr: `Signée électroniquement le ${fmt(d.signedAt)} par ${d.first} ${d.last}. Pour le cabinet : Hélène Moreau. Référence ${d.lm}.`, en: `Signed electronically on ${fmt(d.signedAt)} by ${d.first} ${d.last}. For the firm: Hélène Moreau. Reference ${d.lm}.`, ar: `وُقّعت إلكترونيًا في ${fmt(d.signedAt)} من طرف ${d.first} ${d.last}. عن المكتب: هيلين مورو. المرجع ${d.lm}.`, da: `تسنات إلكترونيا ف ${fmt(d.signedAt)} من طرف ${d.first} ${d.last}. على المكتب: هيلين مورو. المرجع ${d.lm}.` })}</p>
    </>
  );
}

function TvaDoc({ d, period }: { d: Dossier; period: string }) {
  const f = useFx();
  const { t, eur, fmt, monthLabel } = f;
  const x = tvaFigures(d.id, period);
  const base = Math.round(x.collectee / 0.2);
  const ack = Math.floor(hash(d.id + period) * 9e8 + 1e8);
  const on = fmt(`${addMonths(period, 1)}-${pad(d.tvaDay)}`);
  return (
    <>
      <p>{t({ fr: `Déclaration de chiffre d’affaires CA3 pour la période ${de(monthLabel(period))}, télédéclarée par le cabinet pour le compte de ${d.company}.`, en: `CA3 VAT return for ${monthLabel(period)}, filed online by the firm on behalf of ${d.company}.`, ar: `تصريح رقم المعاملات CA3 عن فترة ${monthLabel(period)}، أرسله المكتب إلكترونيًا لحساب ${d.company}.`, da: `التصريح CA3 ديال ${monthLabel(period)}، المكتب صيفطو أونلاين على قبل ${d.company}.` })}</p>
      <table className="cm-table"><tbody>
        <tr><th scope="row">{t({ fr: "Opérations imposables (hors taxe)", en: "Taxable sales (excl. VAT)", ar: "العمليات الخاضعة للضريبة (قبل الضريبة)", da: "العمليات اللي فيها الضريبة (بلا ضريبة)" })}</th><td>{eur(base)}</td></tr>
        <tr><th scope="row">{t({ fr: "TVA collectée à 20 %", en: "VAT collected at 20%", ar: "الضريبة المحصّلة بنسبة 20%", da: "الـTVA اللي تجمعات ب 20%" })}</th><td>{eur(x.collectee)}</td></tr>
        <tr><th scope="row">{t({ fr: "TVA déductible sur biens et services", en: "Deductible VAT on goods and services", ar: "الضريبة القابلة للخصم على السلع والخدمات", da: "الـTVA اللي كتنقص على السلعة والخدمات" })}</th><td>{eur(x.deductible)}</td></tr>
        <tr data-strong><th scope="row">{t({ fr: "TVA nette due", en: "Net VAT due", ar: "صافي الضريبة المستحقة", da: "الـTVA الصافية اللي خاصها تتخلص" })}</th><td>{eur(x.due)}</td></tr>
      </tbody></table>
      <p className="cm-paper-sign">{t({ fr: `Déposée le ${on} · paiement par prélèvement à l’échéance · accusé de réception n° ${ack}.`, en: `Filed on ${on} · paid by direct debit on the due date · acknowledgement no. ${ack}.`, ar: `أُودعت في ${on} · الأداء بالاقتطاع عند الأجل · إشعار بالتوصل رقم ${ack}.`, da: `تحطات ف ${on} · الخلاص بالاقتطاع نهار الأجل · وصل الاستلام رقم ${ack}.` })}</p>
    </>
  );
}
