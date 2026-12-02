"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, PLANS, addDays, fmt, iso, planById, usd, type PlanId } from "./data";
import { useForge, useNow } from "./ui";

export function JoinFlow() {
  const i = useI18n();
  const { t } = i;
  const params = useSearchParams();
  const router = useRouter();
  const now = useNow();
  const f = useForge();
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState<PlanId>("core");
  const [d, setD] = useState({ name: "", email: "", phone: "", start: "", ecName: "", ecPhone: "" });
  const [waiver, setWaiver] = useState(false);
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => { const p = planById(params.get("plan") ?? ""); if (p && p.id !== "drop") setPlan(p.id); }, [params]);
  useEffect(() => { if (now && !d.start) setD((x) => ({ ...x, start: now.today, name: f.account?.name ?? "", email: f.account?.email ?? "", phone: f.account?.phone ?? "" })); }, [now]); // eslint-disable-line react-hooks/exhaustive-deps
  const p = planById(plan)!;

  function details() {
    const e: Record<string, string> = {};
    if (!d.name.trim()) e.name = t({ en: "Add your name.", fr: "Indiquez votre nom.", ar: "أضف اسمك.", da: "زيد السمية ديالك." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = t({ en: "Enter a valid email.", fr: "Saisissez un e-mail valide.", ar: "أدخل بريدًا إلكترونيًا صحيحًا.", da: "دخّل إيميل صحيح." });
    if (!/^[\d\s()+.-]{7,}$/.test(d.phone)) e.phone = t({ en: "Add a mobile number.", fr: "Indiquez un numéro de portable.", ar: "أضف رقم جوال.", da: "زيد نمرة البورطابل." });
    if (!waiver) e.waiver = t({ en: "Please read and accept the waiver.", fr: "Merci de lire et d’accepter la décharge.", ar: "يُرجى قراءة إخلاء المسؤولية وقبوله.", da: "عافاك قرا الإبراء ووافق عليه." });
    setErrs(e);
    if (!Object.keys(e).length) setStep(2);
  }
  async function pay(e: React.FormEvent) {
    e.preventDefault();
    if (card.replace(/\s/g, "") !== "4242424242424242") { setErrs({ card: t({ en: "Test mode only accepts the Stripe test card 4242 4242 4242 4242.", fr: "Le mode test n’accepte que la carte de test Stripe 4242 4242 4242 4242.", ar: "وضع الاختبار يقبل فقط بطاقة Stripe التجريبية 4242 4242 4242 4242.", da: "الوضع ديال التجربة كيقبل غير الكارطة التجريبية ديال Stripe 4242 4242 4242 4242." }) }); return; }
    setErrs({}); setBusy(true);
    await new Promise((r) => setTimeout(r, 1100));
    const start = d.start || iso(new Date());
    f.setAccount((a) => ({ name: d.name, email: d.email, phone: d.phone, plan: p.id, since: start, renews: p.recurring ? addDays(start, 30) : null, packLeft: (a?.packLeft ?? 0) + (p.id === "pack" ? 10 : 0), trialUsed: a?.trialUsed ?? false, frozenUntil: null, cancelOn: null }));
    router.push(i.href(`${BASE}/account?welcome=${p.id}`));
  }
  if (!now) return <div className="fg-section"><div className="fg-skeleton" /></div>;

  return (
    <section className="fg-section fg-section-tight fg-join">
      <div className="fg-join-main">
        <ol className="fg-steps" aria-label={t({ en: "Steps", fr: "Étapes", ar: "الخطوات", da: "المراحل" })}>{[t({ en: "Plan", fr: "Formule", ar: "الخطة", da: "الاشتراك" }), t({ en: "Your details", fr: "Vos coordonnées", ar: "بياناتك", da: "المعلومات ديالك" }), t({ en: "Payment", fr: "Paiement", ar: "الدفع", da: "الخلاص" })].map((s, n) => <li key={s} data-on={n === step || undefined} data-done={n < step || undefined}>{n < step ? <button type="button" onClick={() => setStep(n)}>{s}</button> : <span>{s}</span>}</li>)}</ol>
        {step === 0 && (
          <div className="fg-join-step">
            <div className="fg-plan-pick" role="radiogroup" aria-label={t({ en: "Plan", fr: "Formule", ar: "الخطة", da: "الاشتراك" })}>
              {PLANS.filter((x) => x.id !== "drop").map((x) => (
                <button key={x.id} type="button" role="radio" aria-checked={plan === x.id} onClick={() => setPlan(x.id)}>
                  <b>{t(x.name)}</b><span>{usd(i, x.price)}/{t(x.per)}</span><small>{x.lines.map((l) => t(l)).join(" · ")}</small>
                </button>
              ))}
            </div>
            {f.isMember && <p className="fg-note">{t({ en: `You're already on ${f.plan ? t(f.plan.name) : ""}. Choosing a new plan switches you from your next renewal.`, fr: `Vous êtes déjà en formule ${f.plan ? t(f.plan.name) : ""}. Choisir une nouvelle formule vous fait changer au prochain renouvellement.`, ar: `أنت مشترك بالفعل في ${f.plan ? t(f.plan.name) : ""}. اختيار خطة جديدة ينقلك إليها من التجديد القادم.`, da: `راك ديجا ف ${f.plan ? t(f.plan.name) : ""}. إلا ختاريتي اشتراك جديد كتبدل من التجديد الجاي.` })}</p>}
            <button type="button" className="fg-btn" onClick={() => setStep(1)}>{t({ en: "Continue", fr: "Continuer", ar: "متابعة", da: "كمّل" })}</button>
          </div>
        )}
        {step === 1 && (
          <div className="fg-join-step">
            <div className="fg-form-grid">
              {([["name", t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }), "text", "name"], ["email", t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), "email", "email"], ["phone", t({ en: "Mobile", fr: "Portable", ar: "الجوال", da: "البورطابل" }), "tel", "tel"]] as const).map(([k, l, ty, ac]) => (
                <div className="fg-field" key={k}><label htmlFor={`j-${k}`}>{l}</label><input id={`j-${k}`} type={ty} autoComplete={ac} value={d[k]} onChange={(e) => { setD({ ...d, [k]: e.target.value }); setErrs((x) => ({ ...x, [k]: "" })); }} aria-invalid={!!errs[k]} />{errs[k] && <p className="fg-err">{errs[k]}</p>}</div>
              ))}
              <div className="fg-field"><label htmlFor="j-start">{t({ en: "Start date", fr: "Date de début", ar: "تاريخ البدء", da: "تاريخ البداية" })}</label><input id="j-start" type="date" min={now.today} max={addDays(now.today, 30)} value={d.start} onChange={(e) => setD({ ...d, start: e.target.value })} /></div>
              <div className="fg-field"><label htmlFor="j-ecName">{t({ en: "Emergency contact", fr: "Contact d’urgence", ar: "جهة اتصال للطوارئ", da: "شي واحد نعيطو ليه ف الضرورة" })} <small>{t({ en: "(optional)", fr: "(facultatif)", ar: "(اختياري)", da: "(اختياري)" })}</small></label><input id="j-ecName" value={d.ecName} onChange={(e) => setD({ ...d, ecName: e.target.value })} /></div>
              <div className="fg-field"><label htmlFor="j-ecPhone">{t({ en: "Their phone", fr: "Son téléphone", ar: "هاتفه", da: "التيليفون ديالو" })} <small>{t({ en: "(optional)", fr: "(facultatif)", ar: "(اختياري)", da: "(اختياري)" })}</small></label><input id="j-ecPhone" type="tel" value={d.ecPhone} onChange={(e) => setD({ ...d, ecPhone: e.target.value })} /></div>
            </div>
            <label className="fg-check" data-err={errs.waiver ? true : undefined}><input type="checkbox" checked={waiver} onChange={(e) => { setWaiver(e.target.checked); setErrs((x) => ({ ...x, waiver: "" })); }} /> {(() => { const w = <Link href={`${BASE}/terms#waiver`} target="_blank">{t({ en: "waiver", fr: "décharge", ar: "إخلاء المسؤولية", da: "الإبراء" })}</Link>; return t({ en: <>I&apos;ve read the {w}, I&apos;m fit to exercise or have checked with my doctor, and I&apos;ll tell my coach about any injury.</>, fr: <>J’ai lu la {w}, je suis apte à faire du sport ou j’ai consulté mon médecin, et je signalerai toute blessure à mon coach.</>, ar: <>قرأت {w}، وأنا لائق لممارسة الرياضة أو استشرت طبيبي، وسأخبر مدرّبي بأي إصابة.</>, da: <>قريت {w}، وأنا قادر ندير الرياضة ولا شاورت الطبيب ديالي، وغادي نقول للكوتش على أي إصابة.</> }); })()}</label>
            {errs.waiver && <p className="fg-err">{errs.waiver}</p>}
            <button type="button" className="fg-btn" onClick={details}>{t({ en: "Continue to payment", fr: "Passer au paiement", ar: "تابع إلى الدفع", da: "كمّل للخلاص" })}</button>
          </div>
        )}
        {step === 2 && (
          <form className="fg-join-step" onSubmit={pay} noValidate>
            <p className="fg-test">{t({ en: "Stripe test mode: no real charge. Use the test card 4242 4242 4242 4242.", fr: "Mode test Stripe : aucun débit réel. Utilisez la carte de test 4242 4242 4242 4242.", ar: "وضع اختبار Stripe: لا خصم فعلي. استخدم البطاقة التجريبية 4242 4242 4242 4242.", da: "الوضع ديال التجربة ف Stripe: حتى خلاص بصح. خدم بالكارطة التجريبية 4242 4242 4242 4242." })}</p>
            <div className="fg-field"><label htmlFor="j-card">{t({ en: "Card number", fr: "Numéro de carte", ar: "رقم البطاقة", da: "النمرة ديال الكارطة" })}</label><input id="j-card" dir="ltr" inputMode="numeric" autoComplete="off" value={card} onChange={(e) => setCard(e.target.value)} aria-invalid={!!errs.card} />{errs.card && <p className="fg-err">{errs.card}</p>}</div>
            <div className="fg-form-grid">
              <div className="fg-field"><label htmlFor="j-exp">{t({ en: "Expiry", fr: "Expiration", ar: "تاريخ الانتهاء", da: "تاريخ الانتهاء" })}</label><input id="j-exp" dir="ltr" defaultValue="12 / 30" autoComplete="off" /></div>
              <div className="fg-field"><label htmlFor="j-cvc">CVC</label><input id="j-cvc" dir="ltr" defaultValue="123" autoComplete="off" /></div>
            </div>
            <button className="fg-btn fg-btn-lg" type="submit" disabled={busy}>{busy ? t({ en: "Processing…", fr: "Traitement…", ar: "جارٍ المعالجة…", da: "كنعالجو…" }) : p.recurring ? t({ en: `Pay ${usd(i, p.price)} and start`, fr: `Payer ${usd(i, p.price)} et commencer`, ar: `ادفع ${usd(i, p.price)} وابدأ`, da: `خلص ${usd(i, p.price)} وبدا` }) : t({ en: `Pay ${usd(i, p.price)}`, fr: `Payer ${usd(i, p.price)}`, ar: `ادفع ${usd(i, p.price)}`, da: `خلص ${usd(i, p.price)}` })}</button>
          </form>
        )}
      </div>
      <aside className="fg-panel fg-join-sum">
        <p className="fg-label">{t({ en: "Your plan", fr: "Votre formule", ar: "خطتك", da: "الاشتراك ديالك" })}</p>
        <p className="fg-join-plan">{t(p.name)}</p>
        <p className="fg-price"><b>{usd(i, p.price)}</b>/{t(p.per)}</p>
        <ul className="fg-ticks">{p.lines.map((l) => <li key={l.en}>{t(l)}</li>)}</ul>
        {p.recurring && d.start && <p className="fg-muted">{t({ en: `Starts ${fmt(i, d.start, { weekday: "long", month: "long", day: "numeric" })}. Renews monthly; cancel with 30 days' notice from your account.`, fr: `Commence ${fmt(i, d.start, { weekday: "long", month: "long", day: "numeric" })}. Renouvellement mensuel ; résiliable avec 30 jours de préavis depuis votre compte.`, ar: `يبدأ ${fmt(i, d.start, { weekday: "long", month: "long", day: "numeric" })}. يتجدد شهريًا، ويمكن إلغاؤه بإشعار قبل 30 يومًا من حسابك.`, da: `كيبدا ${fmt(i, d.start, { weekday: "long", month: "long", day: "numeric" })}. كيتجدد كل شهر؛ تقدر تلغيه بإشعار قبل 30 يوم من الحساب ديالك.` })}</p>}
        {!p.recurring && <p className="fg-muted">{t({ en: "Ten classes, valid for three months from today.", fr: "Dix cours, valables trois mois à partir d’aujourd’hui.", ar: "عشر حصص، صالحة لثلاثة أشهر من اليوم.", da: "عشرة ديال الحصص، صالحين تلت شهور من اليوم." })}</p>}
      </aside>
    </section>
  );
}
