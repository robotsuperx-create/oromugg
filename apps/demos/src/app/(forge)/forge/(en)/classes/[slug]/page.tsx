import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { notFound } from "next/navigation";
import { BASE, CAP, CLASSES, KIND_LABEL, LEVEL, TONE_NAME, TONE_PLATE, W, arrow, classBySlug, mins, ofFive, timesWeek } from "../../../data";
import { I18N } from "../../../i18n";
import { Dots, Minutes, PageTop, PlateFace, coachesOf, perWeek } from "../../../parts";
import { Upcoming } from "../../../Upcoming";

export const dynamicParams = false;
export function generateStaticParams() { return CLASSES.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = classBySlug(slug);
  if (!c) return {};
  const lv = LEVEL[c.level];
  return pageMeta(I18N, `/classes/${slug}`, {
    title: c.name,
    description: {
      en: `${c.short.en} ${c.mins} minutes, ${lv.en.toLowerCase()}.`,
      fr: `${c.short.fr} ${c.mins} minutes, ${lv.fr.toLowerCase()}.`,
      ar: `${c.short.ar} ${c.mins} دقيقة، ${lv.ar}.`,
      da: `${c.short.da} ${c.mins} دقيقة، ${lv.da}.`,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = classBySlug(slug);
  if (!c) notFound();
  const i = await getI18n(I18N);
  const { t } = i;
  const a = arrow(i);
  const coaches = coachesOf(c.id);
  const at = CLASSES.indexOf(c);
  const next = CLASSES[(at + 1) % CLASSES.length];
  const comma = i.lang === "en" || i.lang === "fr" ? ", " : "، ";
  const tone = t(TONE_NAME[c.tone]);
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/classes`, label: t(W.classes) }, { href: `${BASE}/classes/${c.slug}`, label: c.name }]} eyebrow={`${t(KIND_LABEL[c.kind])} · ${t(LEVEL[c.level])} · ${mins(i, c.mins)}`} title={c.name.toUpperCase()} intro={t(c.long)} kind="class"
        aside={
          <figure className="fg-ph-plate" data-tone={c.tone}>
            <PlateFace tone={c.tone} id={`hero-${c.id}`} ring={`Forge Fitness · 410 Mill St · ${c.name} · ${c.mins} min · `} label={t({ en: `A ${TONE_PLATE[c.tone]} bumper plate: ${c.name} is ${tone} on the timetable`, fr: `Un disque de ${TONE_PLATE[c.tone]} : ${c.name} est en ${tone} sur le planning`, ar: `قرص وزنه ${TONE_PLATE[c.tone]}: لون ${c.name} في الجدول هو ${tone}`, da: `ديسك ديال ${TONE_PLATE[c.tone]}: ${c.name} لونها ${tone} ف البرنامج` })} />
            <figcaption>{t({ en: <><b>{tone}</b> on the timetable, like the {TONE_PLATE[c.tone]} plate</>, fr: <><b>{tone}</b> sur le planning, comme le disque de <bdi dir="ltr">{TONE_PLATE[c.tone]}</bdi></>, ar: <>اللون <b>{tone}</b> في الجدول، مثل قرص <bdi dir="ltr">{TONE_PLATE[c.tone]}</bdi></>, da: <>اللون <b>{tone}</b> ف البرنامج، بحال الديسك ديال <bdi dir="ltr">{TONE_PLATE[c.tone]}</bdi></> })}</figcaption>
          </figure>
        } />
      <section className="fg-section fg-section-tight fg-detail" data-tone={c.tone}>
        <div className="fg-detail-main">
          <h2>{t({ en: "The hour, minute by minute", fr: "L’heure, minute par minute", ar: "الساعة، دقيقة بدقيقة", da: "الساعة، دقيقة بدقيقة" })}</h2>
          <Minutes c={c} />
          <ol className="fg-steps-list">{c.expect.map((x, n) => <li key={x.en}><span dir="ltr">{String(n + 1).padStart(2, "0")}</span>{t(x)}</li>)}</ol>
          <div className="fg-detail-pair">
            <div>
              <h2>{t(W.liftsTools)}</h2>
              <ul className="fg-work">{c.work.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
            </div>
            <div>
              <h2>{t({ en: "Bring", fr: "À apporter", ar: "أحضر معك", da: "جيب معاك" })}</h2>
              <ul className="fg-ticks">{c.bring.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
            </div>
          </div>
          <h2>{t({ en: "Next sessions", fr: "Prochaines séances", ar: "الحصص القادمة", da: "الحصص الجايين" })}</h2>
          <Upcoming classId={c.id} />
          <p className="fg-detail-more"><Link className="fg-link" href={`${BASE}/schedule`}>{t({ en: "The whole week", fr: "Toute la semaine", ar: "الأسبوع كاملًا", da: "السيمانة كاملة" })} <span aria-hidden="true">{a}</span></Link></p>
        </div>
        <aside className="fg-panel" data-tone={c.tone} aria-label={t({ en: `${c.name} at a glance`, fr: `${c.name} en bref`, ar: `${c.name} باختصار`, da: `${c.name} باختصار` })}>
          <p className="fg-label">{t({ en: "At a glance", fr: "En bref", ar: "باختصار", da: "باختصار" })}</p>
          <dl className="fg-facts-dl">
            <div><dt>{t({ en: "For", fr: "Pour", ar: "لمن", da: "لمن" })}</dt><dd>{t(c.who)}</dd></div>
            <div><dt>{t(W.intensity)}</dt><dd><Dots n={c.intensity} /> {ofFive(i, c.intensity)}</dd></div>
            <div><dt>{t({ en: "Length", fr: "Durée", ar: "المدة", da: "المدة" })}</dt><dd>{t({ en: `${c.mins} minutes`, fr: `${c.mins} minutes`, ar: `${c.mins} دقيقة`, da: `${c.mins} دقيقة` })}</dd></div>
            <div><dt>{t({ en: "Runs", fr: "Fréquence", ar: "التكرار", da: "شحال من مرة" })}</dt><dd>{timesWeek(i, perWeek(c.id))}</dd></div>
            <div><dt>{t({ en: "Class size", fr: "Taille du groupe", ar: "حجم المجموعة", da: "قد المجموعة" })}</dt><dd>{t({ en: `${CAP} at most`, fr: `${CAP} au maximum`, ar: `${CAP} على الأكثر`, da: `${CAP} ماشي كثر` })}</dd></div>
            <div><dt>{t(W.coachedBy)}</dt><dd>{coaches.map((x, n) => <span key={x.id}>{n > 0 && comma}<Link href={`${BASE}/coaches/${x.slug}`}>{t(x.name)}</Link></span>)}</dd></div>
          </dl>
          <Link className="fg-btn" href={`${BASE}/trial`}>{c.id === "heavy" ? t({ en: "Start with a free class", fr: "Commencer par un cours offert", ar: "ابدأ بحصة مجانية", da: "بدا بحصة بلاش" }) : t({ en: "Try it free", fr: "L’essayer gratuitement", ar: "جرّبها مجانًا", da: "جربها بلاش" })}<span className="fg-arr" aria-hidden="true">{a}</span></Link>
          {c.id === "heavy" && <p className="fg-panel-note">{t({ en: "Heavy Day assumes you know the three lifts. New to them? Your free class and four weeks of Barbell Basics come first.", fr: "Heavy Day suppose que vous maîtrisez les trois mouvements. Vous débutez ? Votre cours offert et quatre semaines de Barbell Basics passent d’abord.", ar: "تفترض Heavy Day أنك تعرف الرفعات الثلاث. جديد عليها؟ تأتي أولًا حصتك المجانية وأربعة أسابيع من Barbell Basics.", da: "Heavy Day كتعتبر بلي كتعرف الرفعات التلاتة. جديد عليهم؟ الحصة اللي بلاش وربع سيمانات ديال Barbell Basics هما اللولين." })}</p>}
        </aside>
      </section>
      <nav className="fg-section fg-nextclass" aria-label={t({ en: "Next class", fr: "Cours suivant", ar: "الحصة التالية", da: "الحصة الجاية" })}>
        <Link href={`${BASE}/classes/${next.slug}`} data-tone={next.tone}>
          <span className="fg-k">{t({ en: "Next on the sheet", fr: "Suivant sur la feuille", ar: "التالي في الورقة", da: "اللي من بعد ف الورقة" })}</span>
          <b>{next.name}</b>
          <span className="fg-nextclass-sub">{t(KIND_LABEL[next.kind])} · {mins(i, next.mins)} · {t(next.short)}</span>
          <span className="fg-nextclass-arr" aria-hidden="true">{a}</span>
        </Link>
      </nav>
    </>
  );
}
