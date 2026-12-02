import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, KINDS, PROJECTS, ROOM_PLAIN, ROOM_WORD, W, arrow, finishById, money, pad, pct, projectBySlug, projectImage, range, signed, sqft, usd, weeks } from "../../../data";
import { BeforeAfter } from "../../../BeforeAfter";
import { I18N } from "../../../i18n";
import { JobLedger } from "../../../Ledger";
import { CaseRow, CostBar, Head } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return PROJECTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  return p ? pageMeta(I18N, `/projects/${slug}`, { title: p.title, description: p.summary }) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const i = await getI18n(I18N);
  const { t } = i;
  const ix = PROJECTS.indexOf(p);
  const n = ix + 1;
  const k = KINDS[p.kind];
  const room = t(ROOM_PLAIN[p.kind]);
  const im = projectImage(p);
  const prev = PROJECTS[(ix + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(ix + 1) % PROJECTS.length];
  const more = PROJECTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const own = p.own ?? [];
  const a = arrow(i);
  const job = t({ en: "Job", fr: "Chantier", ar: "العمل", da: "الخدمة" });
  const thisJob = t({ en: "This job", fr: "Ce chantier", ar: "هذا العمل", da: "هاد الخدمة" });
  const changeText = p.change ? t({
    en: <>{t(p.change[0])}. <b>{signed(i, p.change[1], usd)}</b>, which is {pct(i, p.final, p.quote)} on the quote.</>,
    fr: <>{t(p.change[0])}. <b>{signed(i, p.change[1], usd)}</b>, soit {pct(i, p.final, p.quote)} sur le devis.</>,
    ar: <>{t(p.change[0])}. <b>{signed(i, p.change[1], usd)}</b>، أي {pct(i, p.final, p.quote)} على عرض السعر.</>,
    da: <>{t(p.change[0])}. <b>{signed(i, p.change[1], usd)}</b>، يعني {pct(i, p.final, p.quote)} على الدوفي.</>,
  }) : null;
  const ownCount = [
    { en: "One line", fr: "Une ligne", ar: "بند واحد", da: "سطر واحد" },
    { en: "Two lines", fr: "Deux lignes", ar: "بندان", da: "جوج سطور" },
    { en: "Three lines", fr: "Trois lignes", ar: "ثلاثة بنود", da: "تلاتة ديال السطور" },
  ][own.length - 1];
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/projects`, label: t(W.projects) }, { href: `${BASE}/projects/${p.slug}`, label: t(p.title) }]} eyebrow={`${job} ${pad(n)} · ${t(k.name)} · ${t(p.area)}`} title={t(p.title)} intro={t(p.summary)} />
      <section className="ks-section ks-case">
        {p.slug === "park-hill-kitchen"
          ? <div className="ks-case-img ks-case-ba"><BeforeAfter /></div>
          : <figure className="ks-case-img"><img src={im.src} alt={`${t(p.title)}, ${t(W.finished)}`} width={im.w} height={im.h} fetchPriority="high" style={{ objectPosition: im.crop, ...(im.zoom ? { transform: `scale(${im.zoom})`, transformOrigin: im.crop } : {}) }} /></figure>}
        <div className="ks-case-side" data-no-motion>
          <dl className="ks-case-facts">
            <div><dt className="ks-mono">{t(W.size)}</dt><dd>{sqft(i, p.size)}</dd></div>
            <div><dt className="ks-mono">{t(W.finish)}</dt><dd>{t(finishById(p.finish).name)}</dd></div>
            <div><dt className="ks-mono">{t({ en: "Quoted time", fr: "Durée au devis", ar: "المدة في عرض السعر", da: "الوقت ف الدوفي" })}</dt><dd>{weeks(i, p.quotedWeeks)}</dd></div>
            <div><dt className="ks-mono">{t(W.onSite)}</dt><dd>{weeks(i, p.weeks)}</dd></div>
            <div><dt className="ks-mono">{t(W.fixedQuote)}</dt><dd>{usd(i, p.quote)}</dd></div>
            <div><dt className="ks-mono">{t(W.finalInvoice)}</dt><dd>{usd(i, p.final)}</dd></div>
          </dl>
          <div className="ks-case-cost">
            <p className="ks-mono">{t({ en: "How the number ran", fr: "L’évolution du chiffre", ar: "كيف سار الرقم", da: "كيفاش مشى الرقم" })}</p>
            <CostBar p={p} legend />
            {p.change
              ? <p className="ks-change"><span className="ks-mono">{t(W.change01)}</span>{changeText}</p>
              : <p className="ks-change"><span className="ks-mono">{t(W.changeOrders)}</span>{t({ en: "None. The final invoice matched the quote to the dollar.", fr: "Aucun. La facture finale correspondait au devis, au dollar près.", ar: "لا شيء. طابقت الفاتورة النهائية عرض السعر بالدولار نفسه.", da: "والو. الفاتورة الأخيرة جات بحال الدوفي بالدولار." })}</p>}
            {p.weeks !== p.quotedWeeks && <p className="ks-hint">{t({ en: "One week longer than quoted: the city rebooked the egress inspection. No charge for the wait.", fr: "Une semaine de plus que prévu : la ville a reporté l’inspection de la fenêtre d’évacuation. L’attente n’a rien coûté.", ar: "أسبوع أطول مما في عرض السعر: أعادت البلدية جدولة فحص نافذة الطوارئ. دون أي رسوم على الانتظار.", da: "سيمانة كثر من اللي ف الدوفي: البلدية بدلات الموعد ديال المراقبة ديال الشرجم. والتسناية ما تخلصاتش." })}</p>}
          </div>
        </div>
        <div className="ks-case-body">
          <h2 className="ks-h3">{t({ en: "The challenge", fr: "La difficulté", ar: "التحدّي", da: "الصعوبة" })}</h2>
          <p>{t(p.challenge)}</p>
          <h2 className="ks-h3">{t({ en: "What we did", fr: "Ce que nous avons fait", ar: "ما الذي فعلناه", da: "شنو درنا" })}</h2>
          <ul className="ks-ticks">{p.did.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          <h2 className="ks-h3">{t({ en: "Materials", fr: "Matériaux", ar: "المواد", da: "الماطيريال" })}</h2>
          <ul className="ks-tags">{p.materials.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          <p className="ks-hint ks-case-est">{t({ en: `The online estimate for this job was ${range(i, money(i, p.budget[0]), money(i, p.budget[1]))}.`, fr: `L’estimation en ligne pour ce chantier allait de ${range(i, money(i, p.budget[0]), money(i, p.budget[1]))}.`, ar: `كان التقدير على الإنترنت لهذا العمل ${range(i, money(i, p.budget[0]), money(i, p.budget[1]))}.`, da: `التقدير ديال الأنترنيت لهاد الخدمة كان ${range(i, money(i, p.budget[0]), money(i, p.budget[1]))}.` })}</p>
          <div className="ks-cta"><Link className="ks-btn" href={`${BASE}/estimate?type=${p.kind}`}>{t({ en: "Estimate a project like this", fr: "Estimer un projet similaire", ar: "قدّر مشروعًا مشابهًا", da: "قدّر مشروع بحال هادا" })}</Link><Link className="ks-link" href={`${BASE}/process`}>{t({ en: "How a job runs", fr: "Le déroulé d’un chantier", ar: "كيف يسير العمل", da: "كيفاش كتمشي الخدمة" })} {a}</Link></div>
        </div>
      </section>

      <section className="ks-band ks-job-sec" aria-labelledby="ks-job-h">
        <div className="ks-band-in">
          <Head n="A" label={t({ en: "The quote, line by line", fr: "Le devis, ligne par ligne", ar: "عرض السعر، بندًا بندًا", da: "الدوفي، سطر بسطر" })} id="ks-job-h" title={t({ en: "Every line, as it was signed.", fr: "Chaque ligne, telle qu’elle a été signée.", ar: "كل بند، كما وُقِّع.", da: "كل سطر، كيفما تسينا." })}>
            <p>{t({ en: `The fixed quote for this job, written within five working days of the site visit. Lines marked This job are particular to the house. The rest is how a ${room} of this size always splits.`, fr: `Le devis ferme de ce chantier, rédigé sous cinq jours ouvrés après la visite. Les lignes marquées « ${thisJob} » sont propres à la maison. Le reste correspond à la répartition habituelle pour cette surface.`, ar: `عرض السعر الثابت لهذا العمل، كُتب خلال خمسة أيام عمل من الزيارة الميدانية. البنود المعلَّمة بـ«${thisJob}» خاصة بهذا البيت، والباقي هو التقسيم المعتاد لـ${room} بهذا الحجم.`, da: `الدوفي الثابت ديال هاد الخدمة، تكتب ف ظرف خمسة أيام ديال الخدمة من بعد الزيارة. السطور اللي عليهم «${thisJob}» خاصين بهاد الدار. والباقي هو التقسيم العادي ديال ${room} قد هادا.` })}</p>
          </Head>
          <div className="ks-quote">
            <JobLedger p={p} n={n} />
            <ul className="ks-quote-notes ks-job-notes">
              <li><p className="ks-mono">{t({ en: "Particular to this house", fr: "Propre à cette maison", ar: "خاص بهذا البيت", da: "خاص بهاد الدار" })}</p><h3>{own.length ? t({ en: `${t(ownCount)} of its own`, fr: `${t(ownCount)} en propre`, ar: `${t(ownCount)} خاص به`, da: `${t(ownCount)} ديالها بوحدها` }) : t({ en: "Nothing out of the usual", fr: "Rien d’inhabituel", ar: "لا شيء خارج المألوف", da: "والو خارج العادة" })}</h3><p>{t(p.challenge)} {own.length
                ? t({ en: `The work it took is priced on the ${own.length === 1 ? "line" : "lines"} marked This job, agreed at the site visit and signed before we started.`, fr: `Le travail nécessaire est chiffré sur ${own.length === 1 ? "la ligne marquée" : "les lignes marquées"} « ${thisJob} », convenu${own.length === 1 ? "e" : "es"} lors de la visite et signé${own.length === 1 ? "e" : "es"} avant de commencer.`, ar: `الأعمال التي تطلّبها ذلك مسعّرة في ${own.length === 1 ? "البند المعلَّم" : "البنود المعلَّمة"} بـ«${thisJob}»، واتُّفق عليها في الزيارة الميدانية ووُقّعت قبل أن نبدأ.`, da: `الخدمة اللي تطلبات محسوبة ف ${own.length === 1 ? "السطر اللي عليه" : "السطور اللي عليهم"} «${thisJob}»، تفاهمنا عليها ف الزيارة وتسينات قبل ما نبداو.` })
                : t({ en: `It ran on the standard lines for a ${room} this size.`, fr: "Le chantier a suivi les lignes habituelles pour cette surface.", ar: `سار العمل على البنود المعتادة لـ${room} بهذا الحجم.`, da: `الخدمة مشات على السطور العاديين ديال ${room} قد هادا.` })}</p></li>
              <li><p className="ks-mono">{t({ en: "What changed", fr: "Ce qui a changé", ar: "ما الذي تغيّر", da: "شنو تبدل" })}</p><h3>{p.change ? t({ en: `One change order, ${signed(i, p.change[1], usd)}`, fr: `Un avenant, ${signed(i, p.change[1], usd)}`, ar: `أمر تغيير واحد، ${signed(i, p.change[1], usd)}`, da: `ورقة تبديل وحدة، ${signed(i, p.change[1], usd)}` }) : t({ en: "No change orders", fr: "Aucun avenant", ar: "لا أوامر تغيير", da: "حتى ورقة تبديل" })}</h3><p>{p.change
                ? t({ en: `${t(p.change[0])}. Priced in writing and signed before the work, then paid with the final invoice: ${pct(i, p.final, p.quote)} on the quote, inside the 5% rule.`, fr: `${t(p.change[0])}. Chiffré par écrit et signé avant les travaux, puis réglé avec la facture finale : ${pct(i, p.final, p.quote)} sur le devis, dans la règle des 5 %.`, ar: `${t(p.change[0])}. سُعّر كتابيًا ووُقّع قبل العمل، ثم دُفع مع الفاتورة النهائية: ${pct(i, p.final, p.quote)} على عرض السعر، ضمن قاعدة الـ5%.`, da: `${t(p.change[0])}. تحسب مكتوب وتسينا قبل الخدمة، ومن بعد تخلص مع الفاتورة الأخيرة: ${pct(i, p.final, p.quote)} على الدوفي، داخل القاعدة ديال 5%.` })
                : t({ en: "The final invoice matched the fixed quote to the dollar.", fr: "La facture finale correspondait au devis ferme, au dollar près.", ar: "طابقت الفاتورة النهائية عرض السعر الثابت بالدولار نفسه.", da: "الفاتورة الأخيرة جات بحال الدوفي الثابت بالدولار." })}</p></li>
              <li><p className="ks-mono">{t({ en: "Time on site", fr: "Durée du chantier", ar: "المدة في الموقع", da: "الوقت ف الشانطي" })}</p><h3>{p.weeks === p.quotedWeeks ? t({ en: `${weeks(i, p.weeks)}, as quoted`, fr: `${weeks(i, p.weeks)}, comme prévu`, ar: `${weeks(i, p.weeks)}، كما في عرض السعر`, da: `${weeks(i, p.weeks)}، كيفما ف الدوفي` }) : t({ en: `${weeks(i, p.weeks)}, quoted ${p.quotedWeeks}`, fr: `${weeks(i, p.weeks)}, ${p.quotedWeeks} au devis`, ar: `${weeks(i, p.weeks)}، وعرض السعر ${weeks(i, p.quotedWeeks)}`, da: `${weeks(i, p.weeks)}، والدوفي ${weeks(i, p.quotedWeeks)}` })}</h3><p>{p.weeks === p.quotedWeeks
                ? t({ en: `Quoted at ${p.quotedWeeks} weeks on site and finished on the Friday it was planned for.`, fr: `Prévu pour ${p.quotedWeeks} semaines de chantier et terminé le vendredi annoncé.`, ar: `قُدّر بـ${weeks(i, p.quotedWeeks)} في الموقع وانتهى يوم الجمعة المخطط له.`, da: `تحسب ب${weeks(i, p.quotedWeeks)} ف الشانطي وسالا نهار الجمعة اللي كان مخطط.` })
                : t({ en: "One week over: the city rebooked the egress inspection. We said so in that Friday's update, and there was no charge for the wait.", fr: "Une semaine de plus : la ville a reporté l’inspection de la fenêtre d’évacuation. Nous l’avons dit dans le compte rendu de ce vendredi-là, et l’attente n’a rien coûté.", ar: "أسبوع إضافي: أعادت البلدية جدولة فحص نافذة الطوارئ. قلنا ذلك في تقرير تلك الجمعة، ولم تُفرض أي رسوم على الانتظار.", da: "سيمانة زايدة: البلدية بدلات الموعد ديال المراقبة ديال الشرجم. قلناها ف التقرير ديال داك الجمعة، والتسناية ما تخلصاتش." })}</p></li>
              <li className="ks-quote-go"><Link className="ks-btn ks-btn-ghost" href={`${BASE}/estimate?type=${p.kind}`}>{t({ en: `Price your own ${room}`, fr: "Chiffrer votre propre projet", ar: `قدّر تكلفة ${t(ROOM_WORD[p.kind])}`, da: `حسب الثمن ديال ${t(ROOM_WORD[p.kind])}` })}</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ks-section ks-rows-sec" aria-labelledby="ks-more-h">
        <Head n="B" label={t({ en: "More finished jobs", fr: "Autres chantiers terminés", ar: "أعمال منجزة أخرى", da: "خدمات أخرى ساليين" })} id="ks-more-h" title={t({ en: "Quoted, then built.", fr: "Chiffré, puis construit.", ar: "سُعّر، ثم بُني.", da: "تحسب، ومن بعد تبنى." })}>
          <p>{t(W.bandKey)}</p>
          <Link className="ks-link" href={`${BASE}/projects`}>{t(W.allProjects)} {a}</Link>
        </Head>
        <ol className="ks-rows-list">{more.map((x) => <CaseRow key={x.slug} p={x} n={PROJECTS.indexOf(x) + 1} />)}</ol>
        <nav className="ks-pn" aria-label={t({ en: "Previous and next job", fr: "Chantier précédent et suivant", ar: "العمل السابق والتالي", da: "الخدمة اللي قبل واللي من بعد" })}>
          <Link href={`${BASE}/projects/${prev.slug}`} rel="prev"><span className="ks-mono">{i.rtl ? "→" : "←"} {job} {pad(PROJECTS.indexOf(prev) + 1)}</span><strong>{t(prev.title)}</strong></Link>
          <Link href={`${BASE}/projects/${next.slug}`} rel="next"><span className="ks-mono">{job} {pad(PROJECTS.indexOf(next) + 1)} {a}</span><strong>{t(next.title)}</strong></Link>
        </nav>
      </section>
    </>
  );
}
