"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr, type Tx } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import { priceText } from "./copy";
import { AREAS, BASE, CURRENT_CLIENTS, VERDICTS, areaById, lawyerById, routeStory, situationBy, type Matter } from "./data";
import { ReplyNote } from "./ReplyBy";
import { useMatters } from "./ui";

const EXAMPLES: Tx[] = [
  { en: "I was fired two weeks after I complained to HR about unpaid overtime.", fr: "J’ai été licencié deux semaines après m’être plaint aux RH d’heures supplémentaires impayées.", ar: "فُصلت بعد أسبوعين من شكواي للموارد البشرية بشأن ساعات إضافية غير مدفوعة.", da: "طردوني جوج سيمانات من بعد ما شكيت للموارد البشرية على السوايع الزايدين اللي ما تخلصوش." },
  { en: "My landlord served me an eviction notice and the court date is this week.", fr: "Mon propriétaire m’a signifié un avis d’expulsion et l’audience est cette semaine.", ar: "سلّمني المالك إشعارًا بالإخلاء، وموعد الجلسة في المحكمة هذا الأسبوع.", da: "مول الدار عطاني إشعار بالإفراغ والجلسة ف المحكمة هاد السيمانة." },
  { en: "My business partner wants to leave our LLC and we never signed an operating agreement.", fr: "Mon associé veut quitter notre LLC et nous n’avons jamais signé de statuts de fonctionnement.", ar: "يريد شريكي الخروج من شركتنا LLC، ولم نوقّع قط اتفاقية تشغيل.", da: "الشريك ديالي بغا يخرج من الشركة LLC ديالنا وعمرنا ما سينينا اتفاق التسيير." },
  { en: "My landlord is keeping my $2,400 deposit and says I damaged the floors.", fr: "Mon propriétaire garde mon dépôt de 2 400 $ et prétend que j’ai abîmé les sols.", ar: "يحتفظ المالك بمبلغ التأمين البالغ 2,400 دولار ويقول إنني أتلفت الأرضيات.", da: "مول الدار شادّ لاكوسيون ديالي ديال 2,400 دولار وكيقول بلي خسّرت الزليج." },
];

/** Contact preferences are stored as codes; these are their labels. */
const PREF: Record<string, Tx> = {
  Email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
  Phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" },
  Either: { en: "Either", fr: "Les deux", ar: "أيٌّ منهما", da: "بجوج" },
};
export const prefLabel = PREF;

const ERR = {
  story: { en: "Tell us a little more: two or three sentences is plenty.", fr: "Dites-nous-en un peu plus : deux ou trois phrases suffisent.", ar: "أخبرنا بالمزيد قليلًا: جملتان أو ثلاث تكفي.", da: "زيد شوية: جوج ولا تلت جمل كافيين." },
  deadline: { en: "Let us know whether there's a deadline.", fr: "Indiquez-nous s’il y a un délai.", ar: "أخبرنا إن كانت هناك مهلة.", da: "قول لينا واش كاين شي أجل." },
  other: { en: "Add the name of the other side, so we can check for conflicts.", fr: "Indiquez le nom de la partie adverse, pour que nous vérifiions les conflits.", ar: "أضف اسم الطرف الآخر لنتحقق من تعارض المصالح.", da: "زيد السمية ديال الطرف الآخر باش نتحققو من التعارض." },
  name: { en: "Add your name.", fr: "Indiquez votre nom.", ar: "أضف اسمك.", da: "زيد السمية ديالك." },
  email: { en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.com.", ar: `أدخل بريدًا إلكترونيًا صالحًا، مثل ${ltr("name@example.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.` },
  phone: { en: "Add a phone number so we can call you.", fr: "Indiquez un numéro de téléphone pour que nous puissions vous appeler.", ar: "أضف رقم هاتف لنتمكن من الاتصال بك.", da: "زيد شي نمرة ديال التيليفون باش نعيطو ليك." },
  ack: { en: "Please confirm you've read this.", fr: "Merci de confirmer que vous avez lu ceci.", ar: "يُرجى تأكيد أنك قرأت هذا.", da: "عافاك أكّد بلي قريتي هادشي." },
} satisfies Record<string, Tx>;
type ErrKey = keyof typeof ERR;

export function Intake() {
  const i = useI18n();
  const { t } = i;
  const params = useSearchParams();
  const router = useRouter();
  const [, setMatters] = useMatters();
  const [step, setStep] = useState(0);
  const [story, setStory] = useState("");
  const [area, setArea] = useState("");
  const [hasDeadline, setHasDeadline] = useState<"no" | "yes" | "">("");
  const [deadline, setDeadline] = useState("");
  const [other, setOther] = useState("");
  const [c, setC] = useState({ name: "", email: "", phone: "", pref: "Email" });
  const [ack, setAck] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ErrKey, string>>>({});
  const [busy, setBusy] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const carried = situationBy(params.get("area") ?? "", params.get("situation") ?? "");
  const asked = lawyerById(params.get("to") ?? "");
  useEffect(() => {
    const a = areaById(params.get("area") ?? "");
    if (a) setArea(a.id);
    const sit = situationBy(params.get("area") ?? "", params.get("situation") ?? "");
    if (sit) setStory((cur) => cur || t(sit.starter));
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps
  const route = routeStory(story);
  const chosen = areaById(area) ?? route.area;
  const lawyer = asked && (!chosen || asked.areas.includes(chosen.id)) ? asked : chosen ? lawyerById(chosen.lead) : null;
  const urgent = route.urgent || hasDeadline === "yes";
  const go = (s: number) => { setStep(s); setErrors({}); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  const err = (k: ErrKey) => (errors[k] ? t(ERR[k]) : "");

  function next1() {
    if (story.trim().length < 30) { setErrors({ story: "1" }); document.getElementById("in-story")?.focus(); return; }
    go(1);
  }
  function next2() {
    const e: Partial<Record<ErrKey, string>> = {};
    if (!hasDeadline) e.deadline = "1";
    if (!other.trim()) e.other = "1";
    setErrors(e);
    if (Object.keys(e).length) return;
    go(2);
  }
  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Partial<Record<ErrKey, string>> = {};
    if (!c.name.trim()) e.name = "1";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email)) e.email = "1";
    if (c.pref !== "Email" && !/^[\d\s()+.-]{7,}$/.test(c.phone)) e.phone = "1";
    if (!ack) e.ack = "1";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { document.getElementById(`in-${first}`)?.focus(); return; }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    const ref = `HP-${uid().toUpperCase().slice(0, 6)}`;
    const conflict = CURRENT_CLIENTS.some((n) => other.toLowerCase().includes(n.toLowerCase().split(" ")[0]));
    const m: Matter = { ref, area: chosen?.id ?? "general", lawyer: lawyer?.id ?? "harlow", urgent, story, otherParty: other, deadline: hasDeadline === "yes" ? deadline : "", name: c.name, email: c.email, phone: c.phone, contactPref: c.pref, createdAt: Date.now(), conflict, notes: [], status: "open" };
    setMatters((l) => [m, ...l]);
    router.push(i.href(`${BASE}/matter/${ref}?new=1`));
  }

  const STEPS: Tx[] = [
    { en: "What happened", fr: "Ce qui s’est passé", ar: "ما الذي حدث", da: "شنو وقع" },
    { en: "Details", fr: "Détails", ar: "التفاصيل", da: "التفاصيل" },
    { en: "Contact", fr: "Contact", ar: "التواصل", da: "التواصل" },
  ];
  const words = story.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="hp-wrap hp-intake" ref={top}>
      <ol className="hp-steps" aria-label={t({ en: "Steps", fr: "Étapes", ar: "الخطوات", da: "الخطوات" })}>
        {STEPS.map((s, n) => <li key={s.en} data-on={n === step || undefined} data-done={n < step || undefined}>{n < step ? <button type="button" onClick={() => go(n)}>{t(s)}</button> : <span aria-current={n === step ? "step" : undefined}>{t(s)}</span>}</li>)}
      </ol>
      <div className="hp-intake-grid">
        <div className="hp-intake-main">
          {step === 0 && (
            <section aria-labelledby="in-h0">
              <h2 id="in-h0">{t({ en: "What happened?", fr: "Que s’est-il passé ?", ar: "ما الذي حدث؟", da: "شنو وقع؟" })}</h2>
              {carried && chosen && (
                <div className="hp-carried">
                  <p className="hp-route-label">{t({ en: "Carried over from your answer", fr: "Repris de votre réponse", ar: "منقول من إجابتك", da: "جاي من الجواب ديالك" })}</p>
                  <p className="hp-carried-t">{t(chosen.name)}: {t(carried.label)}</p>
                  <p className="hp-carried-m"><span data-v={carried.verdict}>{t(VERDICTS[carried.verdict].tag)}</span>{t(carried.cost)}</p>
                  <Link className="hp-link" href={`${BASE}/#ask-${chosen.id}-${carried.key}`}>{t({ en: "Change this", fr: "Modifier", ar: "غيّر هذا", da: "بدّل هادي" })}</Link>
                </div>
              )}
              {!carried && asked && <p className="hp-carried hp-carried-to"><span className="hp-route-label">{t({ en: "Going straight to", fr: "Directement à", ar: "يُرسل مباشرة إلى", da: "كيمشي نيشان ل" })}</span>{asked.name}, {t(asked.role).toLowerCase()}</p>}
              <p className="hp-muted">{t({ en: "Write it the way you'd tell a friend. Dates and names help. Don't include anything you'd want kept from the other side until we've confirmed we can act for you.", fr: "Écrivez-le comme vous le raconteriez à un ami. Les dates et les noms aident. N’indiquez rien que vous voudriez cacher à la partie adverse tant que nous n’avons pas confirmé pouvoir vous représenter.", ar: "اكتبه كما لو كنت تحكيه لصديق. التواريخ والأسماء تساعد. ولا تذكر شيئًا تريد إخفاءه عن الطرف الآخر حتى نؤكد أنه يمكننا تمثيلك.", da: "كتبها بحال إلا كتعاودها لشي صاحبك. التواريخ والسميات كيعاونو. وما تكتب حتى حاجة بغيتي تخبيها على الطرف الآخر حتى نأكدو ليك بلي نقدرو نوقفو معاك." })}</p>
              <label htmlFor="in-story" className="hp-sr">{t({ en: "Describe your situation", fr: "Décrivez votre situation", ar: "صِف وضعك", da: "شرح الحالة ديالك" })}</label>
              <textarea id="in-story" rows={8} value={story} onChange={(e) => { setStory(e.target.value); if (errors.story) setErrors({}); }} placeholder={t({ en: "e.g. My landlord is keeping my $2,400 deposit and says I damaged the floors. I moved out on August 31.", fr: "ex. Mon propriétaire garde mon dépôt de 2 400 $ et prétend que j’ai abîmé les sols. J’ai quitté le logement le 31 août.", ar: "مثلًا: يحتفظ المالك بمبلغ التأمين البالغ 2,400 دولار ويقول إنني أتلفت الأرضيات. غادرت المسكن في 31 أغسطس.", da: "مثلا: مول الدار شادّ لاكوسيون ديالي ديال 2,400 دولار وكيقول بلي خسّرت الزليج. خرجت من الدار نهار 31 غشت." })} aria-invalid={!!errors.story} aria-describedby={errors.story ? "in-story-err" : "in-story-count"} />
              <p className="hp-count" id="in-story-count">{t({ en: `${words} words`, fr: `${words} mots`, ar: `${words} كلمة`, da: `${words} كلمة` })}</p>
              {errors.story && <p className="hp-err" id="in-story-err">{err("story")}</p>}
              <div className="hp-examples"><span>{t({ en: "Examples:", fr: "Exemples :", ar: "أمثلة:", da: "أمثلة:" })}</span>{EXAMPLES.map((ex) => <button type="button" key={ex.en} onClick={() => { setStory(t(ex)); setErrors({}); }}>{t(ex)}</button>)}</div>
              <button type="button" className="hp-btn" onClick={next1}>{t({ en: "Continue", fr: "Continuer", ar: "متابعة", da: "كمّل" })}</button>
            </section>
          )}
          {step === 1 && (
            <section aria-labelledby="in-h1">
              <h2 id="in-h1">{t({ en: "A few details", fr: "Quelques détails", ar: "بعض التفاصيل", da: "شي تفاصيل" })}</h2>
              <div className="hp-field"><label htmlFor="in-area">{t({ en: "Area of law", fr: "Domaine du droit", ar: "مجال القانون", da: "المجال ديال القانون" })}</label>
                <select id="in-area" value={area} onChange={(e) => setArea(e.target.value)}><option value="">{route.area ? t({ en: `${route.area.name.en} (suggested)`, fr: `${route.area.name.fr} (suggéré)`, ar: `${route.area.name.ar} (مقترح)`, da: `${route.area.name.da} (مقترح)` }) : t({ en: "Not sure, let a partner decide", fr: "Je ne sais pas, un associé décidera", ar: "لست متأكدًا، ليقرر أحد الشركاء", da: "ما عرفتش، خلّي شي شريك يقرر" })}</option>{AREAS.map((a) => <option key={a.id} value={a.id}>{t(a.name)}</option>)}</select>
              </div>
              <fieldset className="hp-field">
                <legend>{t({ en: "Is there a deadline, court date or hearing?", fr: "Y a-t-il un délai, une date d’audience ou une comparution ?", ar: "هل هناك مهلة أو موعد محكمة أو جلسة؟", da: "واش كاين شي أجل، ولا موعد ف المحكمة، ولا جلسة؟" })}</legend>
                <div className="hp-seg" role="radiogroup" aria-label={t({ en: "Deadline", fr: "Délai", ar: "المهلة", da: "الأجل" })}>
                  {(["no", "yes"] as const).map((k) => <button key={k} type="button" role="radio" aria-checked={hasDeadline === k} onClick={() => { setHasDeadline(k); setErrors((x) => ({ ...x, deadline: "" })); }}>{k === "no" ? t({ en: "No, or I don't know", fr: "Non, ou je ne sais pas", ar: "لا، أو لا أعرف", da: "لا، ولا ما عرفتش" }) : t({ en: "Yes", fr: "Oui", ar: "نعم", da: "إيه" })}</button>)}
                </div>
                {hasDeadline === "yes" && <><label htmlFor="in-date">{t({ en: "Date", fr: "Date", ar: "التاريخ", da: "التاريخ" })}</label><input id="in-date" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} /></>}
                {errors.deadline && <p className="hp-err">{err("deadline")}</p>}
              </fieldset>
              <div className="hp-field"><label htmlFor="in-other">{t({ en: "Who is the other side?", fr: "Qui est la partie adverse ?", ar: "من هو الطرف الآخر؟", da: "شكون هو الطرف الآخر؟" })}</label>
                <input id="in-other" value={other} onChange={(e) => { setOther(e.target.value); setErrors((x) => ({ ...x, other: "" })); }} placeholder={t({ en: "Your employer, landlord, spouse or the company", fr: "Votre employeur, propriétaire, conjoint ou la société", ar: "صاحب العمل أو المالك أو الزوج أو الشركة", da: "المشغّل، مول الدار، الزوج ولا الشركة" })} aria-invalid={!!errors.other} aria-describedby="in-other-help" />
                <p className="hp-help" id="in-other-help">{t({ en: "We check this name against our clients before a lawyer reads your story, so we never act on both sides.", fr: "Nous vérifions ce nom dans notre liste de clients avant qu’un avocat ne lise votre récit, pour ne jamais représenter les deux parties.", ar: "نتحقق من هذا الاسم في قائمة موكّلينا قبل أن يقرأ محامٍ قصتك، حتى لا نمثّل الطرفين أبدًا.", da: "كنشوفو هاد السمية ف اللائحة ديال الكليان ديالنا قبل ما يقرا المحامي الحكاية ديالك، باش عمرنا ما نوقفو مع الجيهتين." })}</p>
                {errors.other && <p className="hp-err">{err("other")}</p>}
              </div>
              <button type="button" className="hp-btn" onClick={next2}>{t({ en: "Continue", fr: "Continuer", ar: "متابعة", da: "كمّل" })}</button>
            </section>
          )}
          {step === 2 && (
            <form onSubmit={submit} noValidate aria-labelledby="in-h2">
              <h2 id="in-h2">{t({ en: "How can we reach you?", fr: "Comment vous joindre ?", ar: "كيف نتواصل معك؟", da: "كيفاش نتواصلو معاك؟" })}</h2>
              <div className="hp-form-grid">
                <div className="hp-field"><label htmlFor="in-name">{t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" })}</label><input id="in-name" autoComplete="name" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} aria-invalid={!!errors.name} />{errors.name && <p className="hp-err">{err("name")}</p>}</div>
                <div className="hp-field"><label htmlFor="in-email">{t(PREF.Email)}</label><input id="in-email" type="email" autoComplete="email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} aria-invalid={!!errors.email} />{errors.email && <p className="hp-err">{err("email")}</p>}</div>
                <div className="hp-field"><label htmlFor="in-phone">{t(PREF.Phone)} {c.pref === "Email" && <small>{t({ en: "(optional)", fr: "(facultatif)", ar: "(اختياري)", da: "(إلا بغيتي)" })}</small>}</label><input id="in-phone" type="tel" autoComplete="tel" value={c.phone} onChange={(e) => setC({ ...c, phone: e.target.value })} aria-invalid={!!errors.phone} />{errors.phone && <p className="hp-err">{err("phone")}</p>}</div>
                <div className="hp-field"><label htmlFor="in-pref">{t({ en: "Best way to reach you", fr: "Le meilleur moyen de vous joindre", ar: "أفضل وسيلة للتواصل معك", da: "أحسن طريقة نتواصلو بيها معاك" })}</label><select id="in-pref" value={c.pref} onChange={(e) => setC({ ...c, pref: e.target.value })}>{Object.entries(PREF).map(([k, v]) => <option key={k} value={k}>{t(v)}</option>)}</select></div>
              </div>
              <label className="hp-check" data-err={errors.ack ? true : undefined}><input id="in-ack" type="checkbox" checked={ack} onChange={(e) => { setAck(e.target.checked); setErrors((x) => ({ ...x, ack: "" })); }} /> {t({
                en: "I understand that sending this doesn't make Harlow & Price my lawyers yet. That happens only when we both sign an engagement letter.",
                fr: "Je comprends que cet envoi ne fait pas encore de Harlow & Price mes avocats. Cela n’a lieu que lorsque nous signons tous deux une lettre de mission.",
                ar: "أفهم أن إرسال هذا لا يجعل Harlow & Price محاميَّ بعد. فذلك لا يحدث إلا حين نوقّع كلانا خطاب تكليف.",
                da: "فاهم بلي ملي نصيفط هادشي ما كيوليوش Harlow & Price المحامين ديالي مازال. هادشي كيوقع غير ملي كنسينيو بجوج رسالة التكليف.",
              })}</label>
              {errors.ack && <p className="hp-err">{err("ack")}</p>}
              <button className="hp-btn hp-btn-lg" type="submit" disabled={busy}>{busy ? t({ en: "Sending…", fr: "Envoi…", ar: "جارٍ الإرسال…", da: "كنصيفطو…" }) : t({ en: "Send to Harlow & Price", fr: "Envoyer à Harlow & Price", ar: "أرسل إلى Harlow & Price", da: "صيفط ل Harlow & Price" })}</button>
              <p className="hp-muted hp-small"><ReplyNote urgent={urgent} /> <Link href={`${BASE}/privacy`}>{t({ en: "How we handle your information", fr: "Comment nous traitons vos informations", ar: "كيف نتعامل مع معلوماتك", da: "كيفاش كنتعاملو مع المعلومات ديالك" })}</Link>.</p>
            </form>
          )}
        </div>
        <aside className="hp-route" aria-live="polite">
          <p className="hp-route-label">{t({ en: "Where this goes", fr: "Où cela va", ar: "إلى أين يذهب هذا", da: "فين غادي يمشي هادشي" })}</p>
          <dl>
            <div><dt>{t({ en: "Team", fr: "Équipe", ar: "الفريق", da: "الفريق" })}</dt><dd>{chosen ? t(chosen.name) : story.length > 20 ? t({ en: "General intake", fr: "Accueil général", ar: "استقبال عام", da: "استقبال عام" }) : t({ en: "Decided by your story", fr: "Selon votre récit", ar: "يُحدَّد حسب قصتك", da: "على حساب الحكاية ديالك" })}</dd></div>
            <div><dt>{t({ en: "Lawyer", fr: "Avocat", ar: "المحامي", da: "المحامي" })}</dt><dd>{lawyer ? lawyer.name : story.length > 20 ? t({ en: "The duty partner triages it", fr: "L’associé de permanence l’oriente", ar: "يتولى الشريك المناوب توجيهه", da: "الشريك اللي ف النوبة كيوجّهو" }) : t({ en: "Chosen once we know the area", fr: "Choisi dès que nous connaissons le domaine", ar: "يُختار بعد أن نعرف المجال", da: "كنختارو ملي نعرفو المجال" })}</dd></div>
            <div><dt>{t({ en: "Priority", fr: "Priorité", ar: "الأولوية", da: "الأولوية" })}</dt><dd>{story.length < 10 && !hasDeadline ? t({ en: "Standard", fr: "Normale", ar: "عادية", da: "عادي" }) : urgent ? <span className="hp-urgent">{t({ en: "Urgent · same-day call back", fr: "Urgent · rappel le jour même", ar: "عاجل · اتصال في اليوم نفسه", da: "مستعجل · نعيطو ليك ف نفس النهار" })}</span> : t({ en: "Standard", fr: "Normale", ar: "عادية", da: "عادي" })}</dd></div>
            {chosen && <div><dt>{carried ? t({ en: "What it costs here", fr: "Ce que cela coûte ici", ar: "التكلفة لدينا", da: "شحال كيكلف عندنا" }) : t({ en: "First step costs", fr: "Coût de la première étape", ar: "تكلفة الخطوة الأولى", da: "شحال كتكلف الخطوة اللولة" })}</dt><dd>{carried ? t(carried.cost) : `${t(chosen.fees[0].name)}: ${priceText(i, chosen.fees[0].price)}`}</dd></div>}
            <div><dt>{t({ en: "Reply", fr: "Réponse", ar: "الرد", da: "الجواب" })}</dt><dd className="hp-route-reply"><ReplyNote urgent={urgent} /></dd></div>
          </dl>
          <p className="hp-route-note">{t({ en: "Before anyone reads your story, we run a conflict check on the other side's name.", fr: "Avant que quiconque ne lise votre récit, nous vérifions les conflits d’intérêts sur le nom de la partie adverse.", ar: "قبل أن يقرأ أي أحد قصتك، نفحص تعارض المصالح باسم الطرف الآخر.", da: "قبل ما يقرا حتى واحد الحكاية ديالك، كنديرو التحقق من التعارض بالسمية ديال الطرف الآخر." })}</p>
        </aside>
      </div>
    </div>
  );
}
