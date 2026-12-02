import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FAQ, PLANS, TERMS, W, arrow, usd } from "../../data";
import { I18N } from "../../i18n";
import { PageTop } from "../../parts";
import { PlanMaths } from "../../PlanMaths";

export const generateMetadata = () => pageMeta(I18N, "/membership", {
  title: { en: "Membership", fr: "Abonnements", ar: "الاشتراك", da: "الاشتراك" },
  description: {
    en: "Drop-in, a 10-class pack, Core at $129 a month or Unlimited at $189. No joining fee, no contract.",
    fr: "Séance à l’unité, carnet de 10 cours, Core à 129 $ par mois ou Illimité à 189 $. Sans frais d’inscription, sans engagement.",
    ar: "حصة منفردة، أو باقة 10 حصص، أو Core بـ129 دولارًا شهريًا، أو غير محدود بـ189 دولارًا. دون رسوم انضمام ودون عقد.",
    da: "حصة بوحدها، باقة ديال 10 حصص، Core بـ129 دولار ف الشهر ولا بلا حدود بـ189 دولار. بلا خلاص التسجيل، بلا عقد.",
  },
});

const L = (en: string, fr: string, ar: string, da: string): Tx => ({ en, fr, ar, da });
/** What each plan includes. A value of true or false is drawn as a mark; text is shown as it is. */
const ROWS: [Tx, (id: string) => Tx | boolean][] = [
  [L("Classes", "Cours", "الحصص", "الحصص"), (id) => ({
    drop: L("1", "1", "1", "1"),
    pack: L("10, valid 3 months", "10, valables 3 mois", "10، صالحة 3 أشهر", "10، صالحين 3 شهور"),
    core: L("8 a month", "8 par mois", "8 شهريًا", "8 ف الشهر"),
    unl: L("Every class", "Tous les cours", "كل الحصص", "كاع الحصص"),
  })[id]!],
  [L("Open gym, 5am to 11pm", "Accès libre, 5 h – 23 h", "الصالة المفتوحة، 5:00 – 23:00", "الصالة الحرة، 5:00 – 23:00"), (id) => id === "core" || id === "unl"],
  [L("Book ahead", "Réservation à l’avance", "الحجز المسبق", "الحجز من قبل"), (id) => (id === "core" || id === "unl" ? L("7 days", "7 jours", "7 أيام", "7 أيام") : L("3 days", "3 jours", "3 أيام", "3 أيام"))],
  [L("Body composition scan", "Analyse de composition corporelle", "فحص تكوين الجسم", "سكان ديال تكوين الجسم"), (id) => (id === "core" ? L("Free, once", "Offerte, une fois", "مجانًا، مرة واحدة", "بلاش، مرة وحدة") : id === "unl" ? L("Free, every quarter", "Offerte, chaque trimestre", "مجانًا، كل ثلاثة أشهر", "بلاش، كل تلت شهور") : L("$35", "35 $", "35 دولارًا", "35 دولار"))],
  [L("Personal program in the app", "Programme personnel dans l’appli", "برنامج شخصي في التطبيق", "برنامج خاص بيك ف الأپليكاسيون"), (id) => id === "unl"],
  [L("Freeze up to 3 months", "Suspension jusqu’à 3 mois", "تجميد حتى 3 أشهر", "تجميد حتى لـ3 شهور"), (id) => id === "core" || id === "unl"],
  [L("Share with a friend", "Partage avec un ami", "المشاركة مع صديق", "تقسمها مع صاحبك"), (id) => id === "pack"],
];
/** On this page the student rate says how to claim it. */
const MEMBER_TERMS: [Tx, Tx][] = TERMS.map(([n, d], k) => (k === TERMS.length - 1 ? [n, L(
  "Core and Unlimited for students, teachers, nurses and first responders, with ID at the desk.",
  "Sur Core et Illimité pour étudiants, enseignants, infirmiers et secouristes, sur justificatif à l’accueil.",
  "على Core وغير المحدود للطلاب والمعلمين والممرضين وفرق الإسعاف، مع إبراز البطاقة عند الاستقبال.",
  "على Core وبلا حدود للطلبة، الأساتذة، الفرملية وفرق الإسعاف، بالبطاقة ف الاستقبال.",
)] : [n, d]));
const MONEY_Q = FAQ.filter(([q]) => /contract|pause|cancellation|free trial/i.test(q.en));

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/membership`, label: t(W.membership) }]} eyebrow={t({ en: "No joining fee, no contract", fr: "Sans frais d’inscription, sans engagement", ar: "دون رسوم انضمام ودون عقد", da: "بلا خلاص التسجيل، بلا عقد" })} title={t({ en: "MEMBERSHIP", fr: "ABONNEMENTS", ar: "الاشتراك", da: "الاشتراك" })} kind="plans"
        intro={t({ en: "Tell us how often you will train and every plan is priced for that month, down to the cost of one class. Monthly plans stop with 30 days’ notice, from your account.", fr: "Dites-nous à quelle fréquence vous vous entraînerez : chaque formule est chiffrée pour ce mois, jusqu’au prix d’un cours. Les formules mensuelles s’arrêtent avec 30 jours de préavis, depuis votre compte.", ar: "أخبرنا كم مرة ستتدرّب، فنحسب لك سعر كل خطة لذلك الشهر، حتى تكلفة الحصة الواحدة. تتوقف الخطط الشهرية بإشعار قبل 30 يومًا، من حسابك.", da: "قول لينا شحال غادي تدرب، ونحسبو ليك كل اشتراك ف داك الشهر، حتى لثمن الحصة الوحدة. الاشتراكات الشهرية كيتوقفو بإشعار ديال 30 يوم، من الحساب ديالك." })}
        aside={
          <div className="fg-free">
            <p className="fg-free-top"><span>{t({ en: "Start here", fr: "Commencez ici", ar: "ابدأ من هنا", da: "بدا من هنا" })}</span><span>{t({ en: "No card", fr: "Sans carte", ar: "دون بطاقة", da: "بلا كارطة" })}</span></p>
            <p className="fg-free-n" dir="ltr">{usd(i, 0)}</p>
            <p className="fg-free-t">{t({ en: "Your first class", fr: "Votre premier cours", ar: "حصتك الأولى", da: "أول حصة ديالك" })}</p>
            <p className="fg-free-d">{t({ en: "Any Barbell Basics, Engine 30, Kettlebell Flow or Unlock class. Arrive ten minutes early; a coach sets you up. Join afterwards only if you liked it.", fr: "N’importe quel cours Barbell Basics, Engine 30, Kettlebell Flow ou Unlock. Arrivez dix minutes en avance ; un coach vous installe. Inscrivez-vous ensuite seulement si cela vous a plu.", ar: "أي حصة Barbell Basics أو Engine 30 أو Kettlebell Flow أو Unlock. احضر قبل عشر دقائق؛ وسيجهّزك مدرّب. ولا تنضم بعدها إلا إن أعجبتك.", da: "أي حصة Barbell Basics، Engine 30، Kettlebell Flow ولا Unlock. جي عشر دقايق قبل؛ الكوتش يوجدك. ومن بعد دخل غير إلا عجباتك." })}</p>
            <Link className="fg-btn fg-btn-dark" href={`${BASE}/trial`}>{t({ en: "Book it free", fr: "Le réserver gratuitement", ar: "احجزها مجانًا", da: "حجزها بلاش" })}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></Link>
          </div>
        } />
      <section className="fg-plans fg-plans-page" aria-label={t({ en: "Plans compared", fr: "Formules comparées", ar: "مقارنة الخطط", da: "مقارنة الاشتراكات" })}>
        <PlanMaths />
        <ul className="fg-terms">{MEMBER_TERMS.map(([n, d]) => <li key={n.en}><b>{t(n)}</b><span>{t(d)}</span></li>)}</ul>
      </section>
      <section className="fg-section" aria-labelledby="h-incl">
        <h2 id="h-incl" className="fg-h2">{t({ en: "What each plan includes", fr: "Ce que comprend chaque formule", ar: "ما تتضمنه كل خطة", da: "شنو فيه كل اشتراك" })}</h2>
        <div className="fg-table-wrap" tabIndex={0} role="region" aria-label={t({ en: "What each plan includes", fr: "Ce que comprend chaque formule", ar: "ما تتضمنه كل خطة", da: "شنو فيه كل اشتراك" })}>
          <table className="fg-table fg-incl">
            <thead><tr><th scope="col"><span className="fg-sr">{t({ en: "Feature", fr: "Caractéristique", ar: "الميزة", da: "الميزة" })}</span></th>{PLANS.map((p) => <th key={p.id} scope="col" data-pop={p.pop || undefined}>{t(p.name)}<small><bdi dir="ltr">{usd(i, p.price)}</bdi> / {t(p.per)}</small></th>)}</tr></thead>
            <tbody>{ROWS.map(([label, get]) => (
              <tr key={label.en}><th scope="row">{t(label)}</th>{PLANS.map((p) => { const v = get(p.id); return (
                <td key={p.id} data-pop={p.pop || undefined} data-v={typeof v === "boolean" ? String(v) : undefined}>{typeof v === "boolean" ? <><i aria-hidden="true" /><span className={v ? "" : "fg-sr"}>{v ? t({ en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" }) : t({ en: "Not included", fr: "Non inclus", ar: "غير مشمول", da: "ماشي داخل" })}</span></> : t(v)}</td>
              ); })}</tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      <section className="fg-section fg-faq" id="faq" aria-labelledby="h-faq">
        <h2 id="h-faq" className="fg-h2">{t({ en: "Money and terms, answered", fr: "Argent et conditions : les réponses", ar: "أسئلة المال والشروط", da: "الفلوس والشروط: الأجوبة" })}</h2>
        {MONEY_Q.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        <p className="fg-faq-more">{t({ en: <>Showers, parking and first-timer questions are on the <Link href={`${BASE}/visit#faq`}>Visit page</Link>.</>, fr: <>Douches, parking et questions de première visite : voir la <Link href={`${BASE}/visit#faq`}>page Venir</Link>.</>, ar: <>أسئلة الحمّامات والمواقف والزيارة الأولى في <Link href={`${BASE}/visit#faq`}>صفحة الزيارة</Link>.</>, da: <>الأسئلة على الدوش، الباركينگ والزيارة اللولة كاينين ف <Link href={`${BASE}/visit#faq`}>صفحة الزيارة</Link>.</> })}</p>
      </section>
    </>
  );
}
