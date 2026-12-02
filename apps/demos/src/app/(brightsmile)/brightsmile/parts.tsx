import type { CSSProperties } from "react";
import Link from "@/kit/i18n/client";
import type { I18n, Tx } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import {
  ARTICLES, BASE, CARE_PLAN, DAY_LETTERS, PHOTOS, PHOTO_SIZE, PROFILE, fmt, fromNum, insuranceEstimate, personById, photoSrc, shortName, treatmentById, usd,
  type Person,
} from "./data";
import { I18N } from "./i18n";
import { Face, Portrait } from "./Portrait";

const DAY_NAMES: Tx<string[]> = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  da: ["الحد", "التنين", "التلات", "لاربع", "الخميس", "الجمعة", "السبت"],
};
/** "Monday to Friday" for a run of days, otherwise the days listed. */
export function daysText(i: I18n, days: number[]) {
  const names = i.t(DAY_NAMES);
  const run = days.every((d, k) => k === 0 || d === days[k - 1] + 1);
  const a = names[days[0]], b = names[days.at(-1)!];
  if (run && days.length > 2) return i.t({ en: `${a} to ${b}`, fr: `du ${a} au ${b}`, ar: `من ${a} إلى ${b}`, da: `من ${a} حتى ${b}` });
  const and = i.t({ en: " and ", fr: " et ", ar: " و", da: " و" });
  const comma = i.rtl ? "، " : ", ";
  const list = days.map((d) => names[d]);
  return `${list.slice(0, -1).join(comma)}${and}${list.at(-1)}`;
}

/** Mon to Sat as six small marks, filled on the days someone is in. */
export async function DayMarks({ days }: { days: number[] }) {
  const i = await getI18n(I18N);
  const letters = i.t(DAY_LETTERS);
  return (
    <p className="bs-days">
      <span className="bs-sr">{i.t({ en: `In clinic ${daysText(i, days)}.`, fr: `Au cabinet ${daysText(i, days)}.`, ar: `في العيادة: ${daysText(i, days)}.`, da: `ف العيادة: ${daysText(i, days)}.` })}</span>
      {[1, 2, 3, 4, 5, 6].map((d) => <i key={d} aria-hidden="true" data-on={days.includes(d) || undefined}>{letters[d]}</i>)}
    </p>
  );
}

/** An editorial profile: portrait, credentials, a line in their own voice, the days they are in, and a way to book. */
export async function TeamCard({ p, level = "h3" }: { p: Person; level?: "h2" | "h3" }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const look = PROFILE[p.id];
  const H = level;
  const href = `${BASE}/dentists/${p.slug}`;
  return (
    <article className="bs-prof" style={{ "--tint": look.tint, "--deep": look.deep } as CSSProperties}>
      <Link className="bs-prof-pic" href={href} tabIndex={-1} aria-hidden="true"><Portrait p={p} /></Link>
      <div className="bs-prof-body">
        <p className="bs-prof-role">{t(p.role)}</p>
        <H className="bs-prof-name"><Link href={href}>{t(p.name)}</Link></H>
        <p className="bs-prof-creds">{t(look.creds)}</p>
        <p className="bs-prof-voice">{t(look.voice)}</p>
        <DayMarks days={p.days} />
        <div className="bs-prof-go">
          <Link className="bs-btn bs-btn-sm" href={`${BASE}/book?person=${p.id}`}>{t({ en: `Book with ${shortName(i, p)}`, fr: `Réserver avec ${shortName(i, p)}`, ar: `احجز مع ${shortName(i, p)}`, da: `خود موعد مع ${shortName(i, p)}` })}</Link>
          <Link className="bs-link" href={href}>{t({ en: "Profile", fr: "Profil", ar: "الملف", da: "البروفيل" })}</Link>
        </div>
      </div>
    </article>
  );
}

/* ---------- the first visit, minute by minute ---------- */
const JULES: Tx = { en: "With Jules", fr: "Avec Jules", ar: "مع جول", da: "مع جول" };
const DENTIST: Tx = { en: "With your dentist", fr: "Avec votre dentiste", ar: "مع طبيبك", da: "مع الطبيب ديالك" };
const HOUR: { from: number; to: number; title: Tx; who: Tx; tone: string; text: Tx }[] = [
  { from: 0, to: 5, tone: "var(--peach)", title: { en: "Welcome", fr: "Accueil", ar: "الاستقبال", da: "مرحبا بيك" }, who: { en: "At the front desk", fr: "À l’accueil", ar: "عند مكتب الاستقبال", da: "ف الاستقبال" },
    text: { en: "We check your details and your insurance card. No clipboard: the short form was done at home.", fr: "Nous vérifions vos informations et votre carte d’assurance. Pas de formulaire papier : le court questionnaire a été rempli à la maison.", ar: "نتحقق من بياناتك وبطاقة تأمينك. بلا أوراق: فقد ملأت الاستمارة القصيرة في البيت.", da: "كنتأكدو من المعلومات ديالك والكارطة ديال التأمين. بلا وراق: الفورمولير القصير عمّرتيه ف الدار." } },
  { from: 5, to: 15, tone: "var(--lemon)", title: { en: "X-rays", fr: "Radios", ar: "الأشعة", da: "الراديو" }, who: JULES,
    text: { en: "Small digital images, only if you are due. They come up on the screen in front of you.", fr: "De petites images numériques, seulement si c’est le moment. Elles s’affichent sur l’écran devant vous.", ar: "صور رقمية صغيرة، فقط إن حان موعدها. تظهر على الشاشة أمامك.", da: "تصاور رقمية صغار، غير إلا جا الوقت ديالهم. كيبانو ف الشاشة قدامك." } },
  { from: 15, to: 40, tone: "var(--minty)", title: { en: "Cleaning", fr: "Détartrage", ar: "التنظيف", da: "التنظيف" }, who: JULES,
    text: { en: "Scale, polish and floss at your pace. Tender spots get numbing gel first.", fr: "Détartrage, polissage et fil, à votre rythme. Les zones sensibles reçoivent d’abord un gel anesthésiant.", ar: "إزالة الجير والتلميع والخيط، على مهلك. والمواضع الحساسة تحصل على هلام مخدّر أولًا.", da: "الجير، التلميع والخيط، على راحتك. البلايص الحساسة كياخدو جيل كيبنّج هو اللول." } },
  { from: 40, to: 50, tone: "var(--lilac)", title: { en: "Exam", fr: "Examen", ar: "الفحص", da: "الفحص" }, who: DENTIST,
    text: { en: "Teeth, gums and bite, explained tooth by tooth on the screen.", fr: "Dents, gencives et occlusion, expliquées dent par dent à l’écran.", ar: "الأسنان واللثة والإطباق، مشروحة سنًّا سنًّا على الشاشة.", da: "السنان، اللثة والسدّة، مشروحين سنة بسنة ف الشاشة." } },
  { from: 50, to: 60, tone: "#f6d4e6", title: { en: "Plan and prices", fr: "Plan et prix", ar: "الخطة والأسعار", da: "الخطة والأثمنة" }, who: DENTIST,
    text: { en: "If anything needs doing, you get the options in writing with a price for each, before any treatment.", fr: "S’il y a quelque chose à faire, vous recevez les options par écrit avec un prix pour chacune, avant tout soin.", ar: "إن احتاج شيء إلى علاج، تحصل على الخيارات مكتوبة مع سعر لكل منها، قبل أي علاج.", da: "إلا كانت شي حاجة خاصها تدار، كتاخد الاختيارات مكتوبين وثمن كل واحد، قبل أي علاج." } },
];

export async function FirstHour() {
  const { t } = await getI18n(I18N);
  return (
    <div className="bs-hour">
      <div className="bs-hour-rule" aria-hidden="true">
        {HOUR.map((h) => <span key={h.from} style={{ flexGrow: h.to - h.from, background: h.tone }}><b>{h.from}</b></span>)}
        <em>{t({ en: "60 min", fr: "60 min", ar: "60 دقيقة", da: "60 دقيقة" })}</em>
      </div>
      <ol className="bs-hour-steps">
        {HOUR.map((h) => (
          <li key={h.from} style={{ "--tone": h.tone } as CSSProperties}>
            <p className="bs-hour-time"><i aria-hidden="true" />{t({ en: `${h.from} to ${h.to} min`, fr: `de ${h.from} à ${h.to} min`, ar: `من ${h.from} إلى ${h.to} دقيقة`, da: `من ${h.from} حتى ${h.to} دقيقة` })}</p>
            <h3>{t(h.title)}</h3>
            <p className="bs-hour-who">{t(h.who)}</p>
            <p>{t(h.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const FREE: Tx = { en: "Free", fr: "Gratuit", ar: "مجانًا", da: "بلاش" };
const COMFORT: [Tx, Tx, Tx | string][] = [
  [{ en: "Headphones", fr: "Un casque", ar: "سماعات", da: "كاسك" }, { en: "Bring a playlist, or borrow ours.", fr: "Apportez votre playlist, ou empruntez le nôtre.", ar: "أحضر قائمة أغانيك، أو استعر سماعاتنا.", da: "جيب البلاي ليست ديالك، ولا خود ديالنا." }, FREE],
  [{ en: "A warm blanket", fr: "Une couverture chaude", ar: "بطانية دافئة", da: "غطا سخون" }, { en: "The rooms are kept cool for the equipment.", fr: "Les salles restent fraîches pour le matériel.", ar: "تُبقى الغرف باردة من أجل المعدّات.", da: "البيوت كيبقاو باردين على قبل الماتيريال." }, FREE],
  [{ en: "Numbing gel first", fr: "D’abord un gel anesthésiant", ar: "هلام مخدّر أولًا", da: "جيل كيبنّج هو اللول" }, { en: "On the gum before any injection, every time.", fr: "Sur la gencive avant toute piqûre, à chaque fois.", ar: "على اللثة قبل أي حقنة، في كل مرة.", da: "فوق اللثة قبل أي إبرة، كل مرة." }, FREE],
  [{ en: "A stop signal", fr: "Un signal d’arrêt", ar: "إشارة للتوقف", da: "إشارة باش نوقفو" }, { en: "Raise your left hand and we stop. Agreed before we begin.", fr: "Levez la main gauche et nous arrêtons. Convenu avant de commencer.", ar: "ارفع يدك اليسرى فنتوقف. نتفق عليها قبل أن نبدأ.", da: "هزّ يدك اليسرى ونوقفو. كنتفاهمو عليها قبل ما نبداو." }, { en: "Always", fr: "Toujours", ar: "دائمًا", da: "ديما" }],
  [{ en: "Tinted glasses", fr: "Des lunettes teintées", ar: "نظارات ملوّنة", da: "ندادر ملوّنين" }, { en: "The lamp is bright. These help.", fr: "La lampe est forte. Elles aident.", ar: "المصباح ساطع، وهذه تساعد.", da: "الضو قوي. هادو كيعاونو." }, FREE],
  [{ en: "Nitrous oxide", fr: "Protoxyde d’azote", ar: "أكسيد النيتروز", da: "الغاز اللي كيضحّك" }, { en: "Laughing gas, if you would like it. Ask when you book.", fr: "Le gaz hilarant, si vous le souhaitez. Demandez-le à la réservation.", ar: "الغاز المضحك إن رغبت. اطلبه عند الحجز.", da: "إلا بغيتيه. طلبو ملي تحجز." }, "$75"],
];

export async function ComfortMenu() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <div className="bs-comfort">
      <p className="bs-comfort-k">{t({ en: "Comfort menu", fr: "Le menu confort", ar: "قائمة الراحة", da: "المنيو ديال الراحة" })}</p>
      <h3>{t({ en: "Ask for any of these. Nobody will mind.", fr: "Demandez ce que vous voulez. Personne ne s’en offusquera.", ar: "اطلب أيًّا منها، ولن يمانع أحد.", da: "طلب أي حاجة من هادو. حتى واحد ما غادي يتقلق." })}</h3>
      <ul>
        {COMFORT.map(([name, line, price]) => (
          <li key={name.en}><p><b>{t(name)}</b><i aria-hidden="true" /><em>{typeof price === "string" ? usd(i, 75) : t(price)}</em></p><span>{t(line)}</span></li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- the Care plan as a membership card with the year added up ---------- */
export async function CareCard({ join = `${BASE}/insurance#care-plan` }: { join?: string }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const checkup = treatmentById("checkup")!;
  const er = treatmentById("emergency")!;
  const list = checkup.visit.price * 2 + er.visit.price;
  const $ = (n: number) => usd(i, n);
  return (
    <div className="bs-plan">
      <div className="bs-plan-card">
        <p className="bs-plan-brand" dir="ltr">Brightsmile <i>Care</i></p>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M14 8c4-2 6 1 10 1s6-3 10-1c6 3 6 11 4 17-1 4-2 14-6 14-3 0-2-9-8-9s-5 9-8 9c-4 0-5-10-6-14C8 19 8 11 14 8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        <p className="bs-plan-price"><b>{$(CARE_PLAN.monthly)}</b><span>{t({ en: "a month", fr: "par mois", ar: "شهريًا", da: "ف الشهر" })}</span></p>
        <p className="bs-plan-alt">{t({ en: `or ${$(CARE_PLAN.yearly)} paid once a year`, fr: `ou ${$(CARE_PLAN.yearly)} payés une fois par an`, ar: `أو ${$(CARE_PLAN.yearly)} تُدفع مرة في السنة`, da: `ولا ${$(CARE_PLAN.yearly)} مرة ف العام` })}</p>
        <p className="bs-plan-rule">{t({ en: "One adult or child per plan", fr: "Un adulte ou un enfant par forfait", ar: "بالغ واحد أو طفل واحد لكل اشتراك", da: "كبير واحد ولا درّي واحد ف كل اشتراك" })}<br />{t({ en: "No waiting period · no annual maximum", fr: "Sans délai de carence · sans plafond annuel", ar: "بلا فترة انتظار · بلا سقف سنوي", da: "بلا تسناية · بلا سقف ديال العام" })}</p>
      </div>
      <div className="bs-plan-cover">
        <h3>{t({ en: "What the plan covers", fr: "Ce que couvre le forfait", ar: "ما يغطيه الاشتراك", da: "شنو كيغطي الاشتراك" })}</h3>
        <ul className="bs-ticks">{CARE_PLAN.includes.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
        <Link className="bs-btn" href={join}>{t({ en: "Join the Care plan", fr: "Adhérer au forfait Care", ar: "اشترك في Care", da: "دخل ف الاشتراك ديال Care" })}</Link>
      </div>
      <div className="bs-plan-maths">
        <h3>{t({ en: "A year, added up", fr: "Une année, au total", ar: "سنة كاملة بالأرقام", da: "عام كامل، محسوب" })}</h3>
        <dl>
          <div><dt>{t({ en: "Two checkups and cleanings", fr: "Deux bilans et détartrages", ar: "فحصان وتنظيفان", da: "جوج فحوصات وتنظيفات" })}<small>{t({ en: `2 × ${$(checkup.visit.price)}, X-rays included`, fr: `2 × ${$(checkup.visit.price)}, radios comprises`, ar: `2 × ${$(checkup.visit.price)}، الأشعة مشمولة`, da: `2 × ${$(checkup.visit.price)}، الراديو داخل` })}</small></dt><dd>{$(checkup.visit.price * 2)}</dd></div>
          <div><dt>{t({ en: "One emergency exam", fr: "Un examen d’urgence", ar: "فحص طارئ واحد", da: "فحص مستعجل واحد" })}</dt><dd>{$(er.visit.price)}</dd></div>
          <div className="bs-plan-sum"><dt>{t({ en: "At our list prices", fr: "À nos tarifs", ar: "بأسعارنا المعتادة", da: "بالأثمنة العادية ديالنا" })}</dt><dd>{$(list)}</dd></div>
          <div><dt>{t({ en: "Care plan, paid yearly", fr: "Forfait Care, payé à l’année", ar: "اشتراك Care، يُدفع سنويًا", da: "الاشتراك ديال Care، بالعام" })}</dt><dd>{$(CARE_PLAN.yearly)}</dd></div>
          <div className="bs-plan-keep"><dt>{t({ en: "You keep", fr: "Vous économisez", ar: "توفّر", da: "كتوفّر" })}</dt><dd>{$(list - CARE_PLAN.yearly)}</dd></div>
        </dl>
        <p>{t({ en: `If you use all three visits. Anything else you need is 15% off. Paid monthly, the year comes to ${$(CARE_PLAN.monthly * 12)}.`, fr: `Si vous utilisez les trois visites. Tout autre soin bénéficie de 15 % de remise. Payé au mois, l’année revient à ${$(CARE_PLAN.monthly * 12)}.`, ar: `إذا استخدمت الزيارات الثلاث. وأي علاج آخر تحتاجه بخصم 15%. وبالدفع الشهري تبلغ تكلفة السنة ${$(CARE_PLAN.monthly * 12)}.`, da: `إلا استعملتي التلت زيارات. وأي حاجة أخرى فيها 15% ناقصة. وإلا خلصتي بالشهر، العام كيجي ${$(CARE_PLAN.monthly * 12)}.` })}</p>
      </div>
    </div>
  );
}

/* ---------- what you will pay, in three examples ---------- */
export async function PayExplainer() {
  const i = await getI18n(I18N);
  const { t } = i;
  const $ = (n: number) => usd(i, n);
  const rows = ([
    ["checkup", { en: "A checkup and clean", fr: "Un bilan et détartrage", ar: "فحص وتنظيف", da: "فحص وتنظيف" }, 0],
    ["fillings", { en: "One filling", fr: "Une obturation", ar: "حشوة واحدة", da: "حشوة وحدة" }, 1],
    ["crowns", { en: "A crown", fr: "Une couronne", ar: "تاج", da: "كورونة" }, 1],
  ] as const).map(([id, label, useFrom]) => {
    const x = treatmentById(id)!;
    const price = useFrom ? fromNum(x) : x.visit.price;
    return { id, label, price, cover: x.cover, from: !!useFrom, ...insuranceEstimate(price, x.cover, "ppo") };
  });
  return (
    <div className="bs-pay">
      <ol className="bs-pay-rows">
        {rows.map((r) => (
          <li key={r.id}>
            <p className="bs-pay-name"><b>{t(r.label)}</b><span>{r.from
              ? t({ en: `from ${$(r.price)} without insurance`, fr: `dès ${$(r.price)} sans assurance`, ar: `ابتداءً من ${$(r.price)} بدون تأمين`, da: `من ${$(r.price)} بلا تأمين` })
              : t({ en: `${$(r.price)} without insurance`, fr: `${$(r.price)} sans assurance`, ar: `${$(r.price)} بدون تأمين`, da: `${$(r.price)} بلا تأمين` })}</span></p>
            <div className="bs-pay-bar" aria-hidden="true">
              {r.plan > 0 && <span className="bs-pay-plan" style={{ flexGrow: r.plan }} />}
              {r.you > 0 && <span className="bs-pay-you" style={{ flexGrow: r.you }} />}
            </div>
            <p className="bs-pay-split"><span><i className="bs-pay-plan" aria-hidden="true" />{t({ en: "Plan pays about", fr: "L’assurance paie environ", ar: "يدفع التأمين نحو", da: "التأمين كيخلص تقريبا" })} <b>{$(r.plan)}</b></span><span><i className="bs-pay-you" aria-hidden="true" />{t({ en: "You pay about", fr: "Vous payez environ", ar: "تدفع أنت نحو", da: "نتا كتخلص تقريبا" })} <b>{$(r.you)}</b></span></p>
          </li>
        ))}
      </ol>
      <dl className="bs-pay-words">
        <div><dt>{t({ en: "Deductible", fr: "Franchise", ar: "مبلغ التحمّل", da: "الفرانشيز" })}</dt><dd>{t({ en: "The first part of each year's bills that you pay yourself, often $50. Checkups and cleanings do not touch it.", fr: "La première part des factures de l’année, que vous payez vous-même, souvent 50 $. Bilans et détartrages n’y touchent pas.", ar: "الجزء الأول من فواتير كل سنة الذي تدفعه بنفسك، غالبًا ⁦$50⁩. ولا تمسّه الفحوص والتنظيف.", da: "اللول من الفاتورات ديال كل عام اللي كتخلصو من جيبك، غالبا ⁦$50⁩. الفحص والتنظيف ما كيقربوش ليه." })}</dd></div>
        <div><dt>{t({ en: "Your share", fr: "Votre part", ar: "حصتك", da: "الحصة ديالك" })}</dt><dd>{t({ en: "What is left after the plan pays its percentage: usually nothing for prevention, about 20% for fillings and 50% for crowns.", fr: "Ce qui reste une fois que l’assurance a payé son pourcentage : en général rien pour la prévention, environ 20 % pour les obturations et 50 % pour les couronnes.", ar: "ما يتبقى بعد أن يدفع التأمين نسبته: لا شيء عادةً للوقاية، ونحو 20% للحشوات و50% للتيجان.", da: "شنو كيبقى من بعد ما يخلص التأمين النسبة ديالو: غالبا والو ف الوقاية، تقريبا 20% ف الحشوات و50% ف الكورونات." })}</dd></div>
        <div><dt>{t({ en: "Annual maximum", fr: "Plafond annuel", ar: "السقف السنوي", da: "السقف ديال العام" })}</dt><dd>{t({ en: "The most a plan pays in a year, often between $1,000 and $2,000. We tell you when you are getting close.", fr: "Le maximum qu’une assurance paie dans l’année, souvent entre 1 000 $ et 2 000 $. Nous vous prévenons quand vous en approchez.", ar: "أقصى ما يدفعه التأمين في السنة، غالبًا بين ⁦$1,000⁩ و⁦$2,000⁩. ونخبرك حين تقترب منه.", da: "الكثر اللي كيخلص التأمين ف العام، غالبا بين ⁦$1,000⁩ و⁦$2,000⁩. كنقولو ليك ملي تقرّب ليه." })}</dd></div>
      </dl>
    </div>
  );
}

/* ---------- advice as an editorial list ---------- */
export async function AdviceList({ skip, level = "h3" }: { skip?: string; level?: "h2" | "h3" }) {
  const i = await getI18n(I18N);
  const { t } = i;
  const H = level;
  return (
    <ol className="bs-advice">
      {ARTICLES.filter((a) => a.slug !== skip).map((a) => {
        const p = personById(a.by)!;
        return (
          <li key={a.slug}>
            <p className="bs-advice-meta"><time dateTime={a.date}>{fmt(i, a.date, { month: "long", day: "numeric", year: "numeric" })}</time><span>{t({ en: `${a.mins} min read`, fr: `${a.mins} min de lecture`, ar: `قراءة ${a.mins} دقائق`, da: `${a.mins} دقايق ديال القراية` })}</span></p>
            <div>
              <H><Link href={`${BASE}/advice/${a.slug}`}>{t(a.title)}</Link></H>
              <p>{t(a.dek)}</p>
            </div>
            <p className="bs-advice-by"><Face p={p} size={44} /><span><b>{t(p.name)}</b><small>{t(p.role)}</small></span></p>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- pictures with a drawn stand-in ---------- */
/** Children: the photograph when it exists, otherwise all twenty baby teeth, counted out loud. */
export async function KidsPicture() {
  const { t } = await getI18n(I18N);
  if (PHOTOS.kids) { const [w, h] = PHOTO_SIZE.kids; return <img className="bs-pic" src={photoSrc("kids")} width={w} height={h} alt={t({ en: "A child giving the dentist a high five from the chair", fr: "Un enfant tape dans la main de la dentiste depuis le fauteuil", ar: "طفل يصفّق بكفّه لكفّ الطبيبة من على الكرسي", da: "درّي كيضرب الكف مع الطبيبة من فوق الكرسي" })} loading="lazy" decoding="async" />; }
  const row = (y: number, start: number, flip: boolean) => Array.from({ length: 10 }, (_, k) => {
    const x = 46 + k * 52;
    const lift = Math.round(Math.pow(Math.abs(k - 4.5) / 4.5, 2) * 26) * (flip ? -1 : 1);
    const done = start + k <= 8;
    return (
      <g key={k} transform={`translate(${x} ${y + lift})`}>
        <rect x="-19" y="-24" width="38" height="48" rx="15" fill={done ? "#fff" : "#fffaf0"} stroke={done ? "#12705a" : "#e3d3a4"} strokeWidth="2" />
        <text y="6" textAnchor="middle" fontSize="17" fontWeight="600" fill={done ? "#12705a" : "#b39a55"} style={{ fontFamily: "var(--sans)" }}>{start + k}</text>
      </g>
    );
  });
  return (
    <svg className="bs-pic bs-pic-draw" viewBox="0 0 560 373" direction="ltr" role="img" aria-label={t({ en: "Twenty baby teeth numbered one to twenty, the first eight already counted", fr: "Vingt dents de lait numérotées de un à vingt, les huit premières déjà comptées", ar: "عشرون سنًّا لبنية مرقّمة من واحد إلى عشرين، والثماني الأولى معدودة", da: "عشرين سنة ديال الحليب مرقّمين من واحد حتى لعشرين، التمنية اللولين محسوبين" })}>
      <rect width="560" height="373" fill="var(--lemon)" />
      <circle cx="486" cy="70" r="92" fill="#fff" opacity=".55" />
      {row(128, 1, false)}
      {row(250, 11, true)}
      <text x="46" y="52" fontSize="15" fontWeight="600" letterSpacing="1.6" fill="#7a5a00" style={{ fontFamily: "var(--sans)" }}>{t({ en: "COUNTED SO FAR: 8 OF 20", fr: "DÉJÀ COMPTÉES : 8 SUR 20", ar: "عددنا حتى الآن: 8 من 20", da: "حسبنا حتى لدابا: 8 من 20" })}</text>
      <g transform="translate(486 318) rotate(-12)"><path d="M0-26l7.6 15.6 17.2 2.4-12.5 12 3 17L0 13l-15.3 8 3-17-12.5-12 17.2-2.4z" fill="#ffc94d" stroke="#7a5a00" strokeWidth="2" strokeLinejoin="round" /></g>
    </svg>
  );
}

/** Nervous patients: the tray photograph when it exists, otherwise the tray drawn with every instrument named. */
export async function TrayPicture() {
  const { t } = await getI18n(I18N);
  if (PHOTOS.tools) { const [w, h] = PHOTO_SIZE.tools; return <img className="bs-pic" src={photoSrc("tools")} width={w} height={h} alt={t({ en: "A mirror, a probe and a polisher laid out on a mint tray", fr: "Un miroir, une sonde et une brossette posés sur un plateau vert menthe", ar: "مرآة ومسبار وأداة تلميع على صينية بلون النعناع", da: "مراية، مسبار وأداة ديال التلميع فوق صينية بلون النعناع" })} loading="lazy" decoding="async" />; }
  const label = (x: number, text: string) => <text x={x} y="318" textAnchor="middle" fontSize="15" fontWeight="600" fill="#4b30c8" style={{ fontFamily: "var(--sans)" }}>{text}</text>;
  return (
    <svg className="bs-pic bs-pic-draw" viewBox="0 0 560 373" direction="ltr" role="img" aria-label={t({ en: "A tray with four instruments, each one named: mirror, explorer, polisher and suction", fr: "Un plateau avec quatre instruments, chacun nommé : miroir, sonde, brossette et aspiration", ar: "صينية عليها أربع أدوات مسمّاة: مرآة ومسبار وأداة تلميع وشفّاط", da: "صينية فيها ربع أدوات، كل وحدة بسميتها: مراية، مسبار، أداة التلميع والشفّاط" })}>
      <rect width="560" height="373" fill="var(--lilac)" />
      <rect x="52" y="52" width="456" height="222" rx="34" fill="var(--minty)" stroke="#9fdcc8" strokeWidth="2" />
      <rect x="70" y="70" width="420" height="186" rx="22" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
      <g fill="none" stroke="#23174a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M124 236V136" /><circle cx="124" cy="112" r="24" fill="#fff" />
        <path d="M228 236V118c0-18 10-26 22-28" />
        <path d="M332 236V130" /><path d="M318 130h28l-5-34h-18z" fill="#fff" />
        <path d="M436 236V140c0-20-4-34-22-44" /><path d="M404 88l16 14" />
      </g>
      {label(124, t({ en: "Mirror", fr: "Miroir", ar: "مرآة", da: "مراية" }))}{label(232, t({ en: "Explorer", fr: "Sonde", ar: "مسبار", da: "مسبار" }))}{label(332, t({ en: "Polisher", fr: "Brossette", ar: "أداة التلميع", da: "التلميع" }))}{label(432, t({ en: "Suction", fr: "Aspiration", ar: "شفّاط", da: "الشفّاط" }))}
      <path d="M52 340h456" stroke="#4b30c8" strokeOpacity=".25" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- the block around 214 Larch Street ---------- */
export async function StreetMap({ id = "bs-street" }: { id?: string }) {
  const { t } = await getI18n(I18N);
  const ink = "#23174a";
  const street = { fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600, letterSpacing: 1.2, fill: "#8a7fa6" } as const;
  return (
    <svg className="bs-street" viewBox="0 0 520 400" direction="ltr" role="img" aria-labelledby={`${id}-t`}>
      <title id={`${id}-t`}>{t({
        en: "Map: Brightsmile Dental is on Larch Street between 14th and 15th Avenue. The car park is behind the building, entered from 15th Avenue. The Streetcar stops on 14th Avenue, two minutes away.",
        fr: "Plan : Brightsmile Dental se trouve sur Larch Street, entre la 14e et la 15e Avenue. Le parking est derrière le bâtiment, accès par la 15e Avenue. Le Streetcar s’arrête sur la 14e Avenue, à deux minutes.",
        ar: "خريطة: تقع Brightsmile Dental في شارع لارش بين الجادتين الرابعة عشرة والخامسة عشرة. الموقف خلف المبنى ومدخله من الجادة الخامسة عشرة. ويتوقف الترام في الجادة الرابعة عشرة، على بُعد دقيقتين.",
        da: "خريطة: Brightsmile Dental جات ف شارع لارش بين الشارع 14 والشارع 15. الباركينگ مور البني والدخلة ديالو من الشارع 15. الترامواي كيوقف ف الشارع 14، جوج دقايق من هنا.",
      })}</title>
      <rect width="520" height="400" fill="#fffdfb" />
      {/* blocks */}
      <g fill="#f9e6da">
        <rect x="-20" y="-20" width="140" height="130" rx="14" /><rect x="170" y="-20" width="200" height="130" rx="14" /><rect x="420" y="-20" width="130" height="130" rx="14" />
        <rect x="-20" y="160" width="140" height="120" rx="14" /><rect x="420" y="160" width="130" height="120" rx="14" />
        <rect x="170" y="330" width="200" height="90" rx="14" /><rect x="420" y="330" width="130" height="90" rx="14" />
      </g>
      {/* the small park */}
      <rect x="-20" y="330" width="140" height="90" rx="14" fill="#d7f5ea" />
      {[[22, 356], [56, 372], [88, 352], [40, 388]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill="#a8e3cf" />)}
      {/* our block: car park behind, clinic on Larch */}
      <rect x="170" y="160" width="200" height="120" rx="14" fill="#f9e6da" />
      <rect x="182" y="170" width="176" height="46" rx="10" fill="#d7f5ea" stroke="#9fdcc8" strokeWidth="1.5" />
      <path d="M204 176v34M228 176v34M252 176v34M276 176v34M300 176v34M324 176v34" stroke="#9fdcc8" strokeWidth="1.5" />
      <text x="194" y="200" fontSize="17" fontWeight="700" fill="#12705a" style={{ fontFamily: "var(--sans)" }}>P</text>
      <rect x="206" y="224" width="128" height="50" rx="12" fill="#6a4cf0" />
      <text x="270" y="246" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#fff" style={{ fontFamily: "var(--sans)" }}>Brightsmile</text>
      <text x="270" y="263" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#e9e1ff" style={{ fontFamily: "var(--sans)" }}>214 Larch St</text>
      {/* way in to the car park from 15th */}
      <path d="M395 193H366" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" markerEnd={`url(#${id}-a)`} />
      <defs><marker id={`${id}-a`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1l7 4-7 4" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></marker></defs>
      {/* streetcar on 14th */}
      <path d="M145 -10V410" stroke="#c9bfe6" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="145" cy="262" r="9" fill="#fff" stroke={ink} strokeWidth="2.2" /><circle cx="145" cy="262" r="3" fill={ink} />
      <text x="20" y="252" fontSize="12.5" fontWeight="600" fill={ink} style={{ fontFamily: "var(--sans)" }}>{t({ en: "Streetcar stop", fr: "Arrêt du Streetcar", ar: "محطة الترام", da: "محطة الترامواي" })}</text>
      <text x="20" y="268" fontSize="11.5" fill="#62577f" style={{ fontFamily: "var(--sans)" }}>{t({ en: "2 minutes on foot", fr: "2 minutes à pied", ar: "دقيقتان سيرًا", da: "جوج دقايق على رجليك" })}</text>
      {/* bike racks by the door */}
      <g transform="translate(346 290)" fill="none" stroke={ink} strokeWidth="1.8"><circle cx="-7" cy="6" r="5" /><circle cx="9" cy="6" r="5" /><path d="M-7 6l5-9h7l4 9M-2-3l4 9" /></g>
      {/* names */}
      <text x="270" y="310" textAnchor="middle" style={street}>LARCH STREET</text>
      <text x="270" y="140" textAnchor="middle" style={street}>MAPLE STREET</text>
      <text transform="translate(149 96) rotate(-90)" textAnchor="middle" style={street}>14TH AVE</text>
      <text transform="translate(399 96) rotate(-90)" textAnchor="middle" style={street}>15TH AVE</text>
      <text x="408" y="182" fontSize="11.5" fontWeight="600" fill={ink} style={{ fontFamily: "var(--sans)" }}>{t({ en: "Car park", fr: "Parking", ar: "الموقف", da: "الباركينگ" })}</text>
      <text x="408" y="212" fontSize="11.5" fill="#62577f" style={{ fontFamily: "var(--sans)" }}>{t({ en: "way in", fr: "entrée", ar: "المدخل", da: "الدخلة" })}</text>
      {/* north */}
      <g transform="translate(484 364)"><circle r="17" fill="#fff" stroke="#e3d6cd" /><path d="M0 9V-9M-5-3l5-6 5 6" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  );
}
