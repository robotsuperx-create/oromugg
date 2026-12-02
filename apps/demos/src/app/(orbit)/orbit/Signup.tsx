"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { pick, type Lang } from "@/kit/i18n/core";
import { BASE, FREE_MAIL, JOIN, NOT_SURE, ROLES, SIZES, STACK, hash, num, planById, queuePlace, roleLabel, type PlanId } from "./data";
import { CopyButton, useToday, useWaitlist } from "./ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PER_WEEK = 40;
const LOC: Record<Lang, string> = { en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };
const stackLabel = (s: string, l: Lang) => (s === "Not sure yet" ? pick(l, NOT_SURE) : s);

/** Where the queue is today: invites move about forty places a week. */
function inviting(today: string) {
  const days = Math.max(0, (new Date(`${today}T12:00:00Z`).getTime() - Date.UTC(2026, 9, 1)) / 864e5);
  return 960 + Math.floor(days * (PER_WEEK / 7));
}
function etaWeek(today: string, pos: number, l: Lang) {
  const weeks = Math.max(1, Math.ceil((pos - inviting(today)) / PER_WEEK));
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + weeks * 7 - ((d.getUTCDay() + 6) % 7));
  return { weeks, label: d.toLocaleDateString(LOC[l], { month: "long", day: "numeric", timeZone: "UTC" }) };
}

export function Signup() {
  const { t, lang, rtl } = useI18n();
  const sp = useSearchParams();
  const today = useToday();
  const [joined, setJoined, reset] = useWaitlist();
  const plan = sp.get("plan") as PlanId | null;
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ email: "", company: "", role: "", size: "", stack: [] as string[], question: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const arrow = rtl ? "←" : "→";

  useEffect(() => {
    const e = sp.get("email");
    if (e && EMAIL_RE.test(e)) { setF((x) => ({ ...x, email: e })); setStep(2); }
  }, [sp]);

  if (!today) return <div className="ob-skel" aria-hidden="true" />;

  if (joined) {
    const eta = etaWeek(today, joined.pos, lang);
    const ahead = Math.max(0, joined.pos - inviting(today));
    const share = Math.round((1 - ahead / joined.pos) * 100);
    const mail = <bdi dir="ltr">{joined.email}</bdi>;
    const now = `#${num(inviting(today), lang)}`;
    return (
      <div className="ob-status">
        <section className="ob-status-card" aria-labelledby="ob-status-h">
          <p className="ob-eyebrow">{t({ en: "You're on the list", fr: "Vous êtes sur la liste", ar: "أنت في القائمة", da: "راك فاللائحة" })}</p>
          <h2 id="ob-status-h" dir="ltr"><span>#</span>{num(joined.pos)}</h2>
          <p className="ob-status-lead">{t({ en: <>{num(ahead)} teams ahead of you. At about {PER_WEEK} invites a week, expect yours around the week of <b>{eta.label}</b>.</>, fr: <>{num(ahead, "fr")} équipes devant vous. À environ {PER_WEEK} invitations par semaine, attendez la vôtre vers la semaine du <b>{eta.label}</b>.</>, ar: <>أمامك {num(ahead, "ar")} فريقًا. بمعدل نحو {PER_WEEK} دعوة في الأسبوع، توقّع دعوتك في أسبوع <b>{eta.label}</b> تقريبًا.</>, da: <>قدّامك {num(ahead, "da")} فريق. ب تقريبا {PER_WEEK} دعوة فالسيمانة، تسنّى الدعوة ديالك فالسيمانة ديال <b>{eta.label}</b>.</> })}</p>
          <div className="ob-progress" role="img" aria-label={t({ en: `${share}% of the way to your invite`, fr: `${share} % du chemin jusqu’à votre invitation`, ar: `قطعت ${share}% من الطريق إلى دعوتك`, da: `قطعتي ${share}% من الطريق للدعوة ديالك` })}><i style={{ width: `${Math.max(4, share)}%` }} /></div>
          <p className="ob-muted">{t({ en: <>We&apos;ll email {mail} with your invite link. Now inviting {now}.</>, fr: <>Nous enverrons votre lien d’invitation à {mail}. Invitations en cours : {now}.</>, ar: <>سنرسل رابط دعوتك إلى {mail}. ندعو الآن الرقم {now}.</>, da: <>غادي نصيفطو الرابط ديال الدعوة ل {mail}. دابا كنعرضو على نمرة {now}.</> })}</p>
        </section>
        <section className="ob-status-side">
          <h3>{t({ en: "Move up the list", fr: "Remonter dans la liste", ar: "تقدّم في القائمة", da: "طلع فاللائحة" })}</h3>
          <p className="ob-muted">{t({ en: "Each team that joins with your link moves you up 25 places.", fr: "Chaque équipe qui s’inscrit avec votre lien vous fait gagner 25 places.", ar: "كل فريق ينضم برابطك يقدّمك 25 مركزًا.", da: "كل فريق دخل بالرابط ديالك كيطلعك 25 بلاصة." })}</p>
          <div className="ob-ref" dir="ltr"><code>orbit.example/r/{joined.code}</code><CopyButton text={`https://orbit.example/r/${joined.code}`} label={t({ en: "Copy link", fr: "Copier le lien", ar: "انسخ الرابط", da: "كوبي الرابط" })} /></div>
          <p className="ob-muted">{t({ en: "Referrals so far: 0", fr: "Parrainages pour l’instant : 0", ar: "الإحالات حتى الآن: 0", da: "التوصيات حتى لدابا: 0" })}</p>
          <h3>{t({ en: "What you told us", fr: "Ce que vous nous avez dit", ar: "ما أخبرتنا به", da: "اللي قلتي لينا" })}</h3>
          <dl className="ob-dl">
            <div><dt>{t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" })}</dt><dd>{joined.company || "—"}</dd></div>
            <div><dt>{t({ en: "Role", fr: "Rôle", ar: "الدور", da: "الدور" })}</dt><dd>{joined.role ? roleLabel(joined.role, lang) : "—"}</dd></div>
            <div><dt>{t({ en: "Team size", fr: "Taille de l’équipe", ar: "حجم الفريق", da: "الحجم ديال الفريق" })}</dt><dd dir="ltr">{joined.size || "—"}</dd></div>
            <div><dt>{t({ en: "Data stack", fr: "Stack data", ar: "أدوات البيانات", da: "الأدوات ديال البيانات" })}</dt><dd>{joined.stack.length ? joined.stack.map((s) => stackLabel(s, lang)).join(rtl ? "، " : ", ") : "—"}</dd></div>
          </dl>
          <p><Link className="ob-link" href={`${BASE}/playground`}>{t({ en: "Explore the playground while you wait", fr: "Explorez le bac à sable en attendant", ar: "استكشف ساحة التجربة أثناء الانتظار", da: "جرّب بلاصة التجربة وانت كتسنى" })} {arrow}</Link></p>
          <button type="button" className="ob-link ob-quiet" onClick={() => { reset(); setStep(1); }}>{t({ en: "Leave the waitlist", fr: "Quitter la liste d’attente", ar: "غادر قائمة الانتظار", da: "خرج من لائحة الانتظار" })}</button>
        </section>
      </div>
    );
  }

  const domain = f.email.split("@")[1]?.toLowerCase() ?? "";
  const personal = FREE_MAIL.includes(domain);
  function next(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(f.email.trim())) { setErr({ email: t({ en: "Enter a valid email, like you@company.com.", fr: "Saisissez un e-mail valide, comme vous@entreprise.com.", ar: "أدخل بريدًا إلكترونيًا صحيحًا، مثل you@company.com.", da: "دخّل إيميل صحيح، بحال you@company.com." }) }); document.getElementById("su-email")?.focus(); return; }
    setErr({}); setStep(2);
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.company.trim()) er.company = t({ en: "Tell us where you work.", fr: "Dites-nous où vous travaillez.", ar: "أخبرنا أين تعمل.", da: "قول لينا فين خدام." });
    if (!f.role) er.role = t({ en: "Choose the closest role.", fr: "Choisissez le rôle le plus proche.", ar: "اختر أقرب دور.", da: "ختار أقرب دور." });
    if (!f.size) er.size = t({ en: "Choose a team size.", fr: "Choisissez une taille d’équipe.", ar: "اختر حجم الفريق.", da: "ختار الحجم ديال الفريق." });
    setErr(er);
    const first = Object.keys(er)[0];
    if (first) { document.getElementById(`su-${first}`)?.focus(); return; }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const email = f.email.trim();
    setJoined({ ...f, email, company: f.company.trim(), question: f.question.trim(), pos: queuePlace(email), code: Math.floor(hash(email) * 36 ** 6).toString(36).padStart(6, "0"), at: today! });
    setBusy(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const optional = <span className="ob-muted">{t({ en: "Optional", fr: "Facultatif", ar: "اختياري", da: "اختياري" })}</span>;
  return (
    <div className="ob-signup">
      <ol className="ob-steps" aria-label={t({ en: "Steps", fr: "Étapes", ar: "الخطوات", da: "الخطوات" })}>
        <li aria-current={step === 1 ? "step" : undefined} data-done={step > 1 || undefined}>{t({ en: "Your email", fr: "Votre e-mail", ar: "بريدك الإلكتروني", da: "الإيميل ديالك" })}</li>
        <li aria-current={step === 2 ? "step" : undefined}>{t({ en: "Your team", fr: "Votre équipe", ar: "فريقك", da: "الفريق ديالك" })}</li>
      </ol>
      {plan && planById(plan) && <p className="ob-flash">{t({ en: `You're joining for the ${planById(plan).name} plan. You can change plans any time after your invite.`, fr: `Vous vous inscrivez pour l’offre ${planById(plan).name}. Vous pourrez changer d’offre à tout moment après votre invitation.`, ar: `أنت تنضم لخطة ${planById(plan).name}. يمكنك تغيير الخطة في أي وقت بعد دعوتك.`, da: `راك داخل للباقة ${planById(plan).name}. تقدر تبدل الباقة فأي وقت من بعد الدعوة ديالك.` })}</p>}
      {step === 1 ? (
        <form className="ob-form" onSubmit={next} noValidate>
          <label htmlFor="su-email">{t({ en: "Work email", fr: "E-mail professionnel", ar: "بريد العمل الإلكتروني", da: "الإيميل ديال الخدمة" })}</label>
          <input id="su-email" type="email" dir="ltr" autoComplete="email" placeholder="you@company.com" value={f.email} onChange={(e) => { setF({ ...f, email: e.target.value }); setErr({}); }} aria-invalid={err.email ? true : undefined} aria-describedby="su-email-hint" />
          {err.email ? <p className="ob-err" id="su-email-hint">{err.email}</p> : personal ? <p className="ob-warn" id="su-email-hint">{t({ en: "Personal addresses join the queue too, but we invite work addresses first.", fr: "Les adresses personnelles entrent aussi dans la file, mais nous invitons d’abord les adresses professionnelles.", ar: "العناوين الشخصية تدخل قائمة الانتظار أيضًا، لكننا ندعو عناوين العمل أولًا.", da: "العناوين الشخصية حتى هي كتدخل للصف، ولكن كنعرضو على العناوين ديال الخدمة هوما اللولين." })}</p> : <p className="ob-muted" id="su-email-hint">{t({ en: "We only use it to send your invite.", fr: "Nous l’utilisons seulement pour envoyer votre invitation.", ar: "نستعمله فقط لإرسال دعوتك.", da: "كنستعملوه غير باش نصيفطو ليك الدعوة." })}</p>}
          <button className="ob-btn" type="submit">{t({ en: "Continue", fr: "Continuer", ar: "متابعة", da: "كمّل" })}</button>
        </form>
      ) : (
        <form className="ob-form" onSubmit={submit} noValidate>
          <p className="ob-muted">{t({ en: "Joining as", fr: "Inscription en tant que", ar: "تنضم باسم", da: "داخل ب" })} <b dir="ltr">{f.email}</b> · <button type="button" className="ob-link" onClick={() => setStep(1)}>{t({ en: "change", fr: "modifier", ar: "تغيير", da: "بدّل" })}</button></p>
          <div className="ob-row2">
            <div>
              <label htmlFor="su-company">{t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" })}</label>
              <input id="su-company" autoComplete="organization" value={f.company} onChange={(e) => { setF({ ...f, company: e.target.value }); setErr({ ...err, company: "" }); }} aria-invalid={err.company ? true : undefined} />
              {err.company && <p className="ob-err">{err.company}</p>}
            </div>
            <div>
              <label htmlFor="su-role">{t({ en: "Your role", fr: "Votre rôle", ar: "دورك", da: "الدور ديالك" })}</label>
              <select id="su-role" value={f.role} onChange={(e) => { setF({ ...f, role: e.target.value }); setErr({ ...err, role: "" }); }} aria-invalid={err.role ? true : undefined}>
                <option value="">{t({ en: "Choose…", fr: "Choisir…", ar: "اختر…", da: "ختار…" })}</option>{ROLES.map(([code, label]) => <option key={code} value={code}>{t(label)}</option>)}
              </select>
              {err.role && <p className="ob-err">{err.role}</p>}
            </div>
          </div>
          <fieldset>
            <legend id="su-size" tabIndex={-1}>{t({ en: "Team size", fr: "Taille de l’équipe", ar: "حجم الفريق", da: "الحجم ديال الفريق" })}</legend>
            <div className="ob-toggle ob-toggle-wrap">{SIZES.map((s) => <button type="button" key={s} dir="ltr" aria-pressed={f.size === s} onClick={() => { setF({ ...f, size: s }); setErr({ ...err, size: "" }); }}>{s}</button>)}</div>
            {err.size && <p className="ob-err">{err.size}</p>}
          </fieldset>
          <fieldset>
            <legend>{t({ en: "Where do your events live today?", fr: "Où vivent vos événements aujourd’hui ?", ar: "أين توجد أحداثك اليوم؟", da: "فين كاينين الأحداث ديالك اليوم؟" })} <span className="ob-muted">{t({ en: "Pick any", fr: "Plusieurs choix possibles", ar: "اختر ما يناسبك", da: "ختار اللي بغيتي" })}</span></legend>
            <div className="ob-chips">{STACK.map((s) => <button type="button" key={s} aria-pressed={f.stack.includes(s)} onClick={() => setF({ ...f, stack: f.stack.includes(s) ? f.stack.filter((x) => x !== s) : [...f.stack, s] })}>{stackLabel(s, lang)}</button>)}</div>
          </fieldset>
          <label htmlFor="su-q">{t({ en: "What would you ask Orbit first?", fr: "Que demanderiez-vous d’abord à Orbit ?", ar: "ما أول سؤال ستطرحه على Orbit؟", da: "شنو أول سؤال غادي تسوّل Orbit؟" })} {optional}</label>
          <textarea id="su-q" rows={3} dir="auto" placeholder={t({ en: "Why did activation drop last week?", fr: "Pourquoi l’activation a-t-elle baissé la semaine dernière ?", ar: "لماذا انخفض التفعيل الأسبوع الماضي؟", da: "علاش التفعيل نزل السيمانة اللي فاتت؟" })} value={f.question} onChange={(e) => setF({ ...f, question: e.target.value })} />
          <button className="ob-btn" type="submit" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Saving your place…", fr: "Enregistrement de votre place…", ar: "نحفظ مكانك…", da: "كنحفظو البلاصة ديالك…" }) : t(JOIN)}</button>
          <p className="ob-muted ob-small">{t({
            en: <>By joining you agree to our <Link href={`${BASE}/terms`}>terms</Link> and <Link href={`${BASE}/privacy`}>privacy policy</Link>. No spam, one email when your invite is ready.</>,
            fr: <>En vous inscrivant, vous acceptez nos <Link href={`${BASE}/terms`}>conditions</Link> et notre <Link href={`${BASE}/privacy`}>politique de confidentialité</Link>. Pas de spam, un seul e-mail quand votre invitation est prête.</>,
            ar: <>بانضمامك، توافق على <Link href={`${BASE}/terms`}>الشروط</Link> و<Link href={`${BASE}/privacy`}>سياسة الخصوصية</Link>. لا رسائل مزعجة، رسالة واحدة حين تجهز دعوتك.</>,
            da: <>ملي كتدخل، راك موافق على <Link href={`${BASE}/terms`}>الشروط</Link> و<Link href={`${BASE}/privacy`}>سياسة الخصوصية</Link>. بلا سبام، غير إيميل واحد ملي توجد الدعوة ديالك.</>,
          })}</p>
        </form>
      )}
    </div>
  );
}
