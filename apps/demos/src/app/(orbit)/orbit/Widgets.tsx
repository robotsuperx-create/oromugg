"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { SmartForm } from "@/kit/forms";
import Link, { useI18n } from "@/kit/i18n/client";
import { pick } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { BASE, EMAIL, INTEGRATIONS, KIND_PLURAL, PER_MONTH, PLANS, compact, num, quote, usd, type Kind } from "./data";
import { IntegrationCard } from "./parts";
import { useWaitlist } from "./ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Hero form: starts the waitlist with the email, details follow on the signup page. */
export function HeroJoin() {
  const { t, lang, rtl, href } = useI18n();
  const router = useRouter();
  const [joined] = useWaitlist();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  if (joined) {
    const pos = <b>#{num(joined.pos, lang)}</b>, mail = <bdi dir="ltr">{joined.email}</bdi>;
    return (
      <div className="ob-joined">
        <p>{t({ en: <>You&apos;re {pos} on the waitlist. We&apos;ll email {mail} when your invite is ready.</>, fr: <>Vous êtes {pos} sur la liste d’attente. Nous écrirons à {mail} quand votre invitation sera prête.</>, ar: <>أنت رقم {pos} في قائمة الانتظار. سنراسلك على {mail} حين تجهز دعوتك.</>, da: <>نتا نمرة {pos} فلائحة الانتظار. غادي نكتبو ليك ف {mail} ملي توجد الدعوة ديالك.</> })}</p>
        <Link href={`${BASE}/signup`}>{t({ en: "Move up the list", fr: "Remonter dans la liste", ar: "تقدّم في القائمة", da: "طلع فاللائحة" })} {rtl ? "←" : "→"}</Link>
      </div>
    );
  }
  return (
    <form className="ob-join" noValidate onSubmit={(e) => { e.preventDefault(); if (!EMAIL_RE.test(email.trim())) { setErr(t({ en: "Enter your work email, like you@company.com.", fr: "Saisissez votre e-mail professionnel, comme vous@entreprise.com.", ar: "أدخل بريد العمل الإلكتروني، مثل you@company.com.", da: "دخّل الإيميل ديال الخدمة، بحال you@company.com." })); return; } router.push(href(`${BASE}/signup?email=${encodeURIComponent(email.trim())}`)); }}>
      <label htmlFor="ob-email" className="ob-sr">{t({ en: "Work email", fr: "E-mail professionnel", ar: "بريد العمل الإلكتروني", da: "الإيميل ديال الخدمة" })}</label>
      <input id="ob-email" type="email" dir="ltr" placeholder="you@company.com" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} aria-invalid={err ? true : undefined} aria-describedby={err ? "ob-email-err" : undefined} />
      <button className="ob-btn" type="submit">{t({ en: "Join the waitlist", fr: "Rejoindre la liste d’attente", ar: "انضم إلى قائمة الانتظار", da: "دخل للائحة الانتظار" })}</button>
      {err && <p className="ob-err" id="ob-email-err">{err}</p>}
    </form>
  );
}

/** Plans with a monthly/annual switch and a volume calculator. */
export function Pricing({ compact: small }: { compact?: boolean }) {
  const { t, lang } = useI18n();
  const [annual, setAnnual] = useState(true);
  const [step, setStep] = useState(9); // index on the volume scale
  const SCALE = [10_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000, 20_000_000, 30_000_000, 50_000_000, 80_000_000, 120_000_000, 200_000_000];
  const events = SCALE[step];
  const q = useMemo(() => quote(events, annual), [events, annual]);
  const $ = (n: number) => usd(n, lang);
  const mo = t(PER_MONTH);
  const yearly = t({ en: "Billed yearly.", fr: "Facturé à l’année.", ar: "فوترة سنوية.", da: "الخلاص بالعام." });
  return (
    <div className="ob-pricing-wrap">
      <div className="ob-ph">
        <div className="ob-toggle" role="group" aria-label={t({ en: "Billing period", fr: "Période de facturation", ar: "فترة الفوترة", da: "المدة ديال الخلاص" })}>
          <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>{t({ en: "Monthly", fr: "Mensuel", ar: "شهري", da: "بالشهر" })}</button>
          <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>{t({ en: "Annual", fr: "Annuel", ar: "سنوي", da: "بالعام" })} <small dir="ltr">−20%</small></button>
        </div>
      </div>
      <div className="ob-plans" data-compact={small || undefined}>
        {PLANS.filter((p) => !small || p.id !== "enterprise").map((p) => {
          const price = p.monthly === null ? null : annual ? Math.round(p.monthly * 0.8) : p.monthly;
          return (
            <article key={p.id} className="ob-plan" data-pop={p.pop || undefined} data-match={!small && q.plan.id === p.id ? true : undefined}>
              <h3>{p.name}</h3>
              <p className="ob-plan-blurb">{t(p.blurb)}</p>
              <p className="ob-price">{price === null ? <b>{t({ en: "Custom", fr: "Sur mesure", ar: "حسب الطلب", da: "على المقاس" })}</b> : <><b>{$(price)}</b><span>{mo}{price > 0 && annual ? t({ en: ", billed yearly", fr: ", facturé à l’année", ar: "، بفوترة سنوية", da: "، بالخلاص ديال العام" }) : ""}</span></>}</p>
              <ul>{p.lines.map((l) => <li key={l.en}>{t(l)}</li>)}</ul>
              <Link className={p.pop ? "ob-btn" : "ob-btn ob-btn-ghost"} href={p.id === "enterprise" ? `${BASE}/contact?topic=enterprise` : `${BASE}/signup?plan=${p.id}`}>{t(p.cta)}</Link>
            </article>
          );
        })}
      </div>
      {!small && (
        <section className="ob-calc" aria-labelledby="ob-calc-h">
          <div>
            <h3 id="ob-calc-h">{t({ en: "Estimate your bill", fr: "Estimez votre facture", ar: "قدّر فاتورتك", da: "قدّر الفاكتورة ديالك" })}</h3>
            <label className="ob-calc-range">
              <span>{t({ en: "Events per month", fr: "Événements par mois", ar: "الأحداث شهريًا", da: "الأحداث فالشهر" })} <output dir="ltr">{compact(events)}</output></span>
              <input type="range" min={0} max={SCALE.length - 1} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} aria-valuetext={t({ en: `${num(events)} events per month`, fr: `${num(events, "fr")} événements par mois`, ar: `${num(events, "ar")} حدث شهريًا`, da: `${num(events, "da")} حدث فالشهر` })} style={{ ["--p" as string]: `${(step / (SCALE.length - 1)) * 100}%` }} />
            </label>
            <p className="ob-muted">{t({ en: "Count only the events you send to Orbit. Rows read from your warehouse are free.", fr: "Ne comptez que les événements envoyés à Orbit. Les lignes lues dans votre entrepôt sont gratuites.", ar: "احسب فقط الأحداث التي ترسلها إلى Orbit. الصفوف المقروءة من مستودعك مجانية.", da: "حسب غير الأحداث اللي كتصيفط ل Orbit. السطور اللي كنقراو من المستودع ديالك فابور." })}</p>
          </div>
          <div className="ob-calc-out" aria-live="polite">
            {q.tooBig ? (
              <><p className="ob-calc-plan">Enterprise</p><p className="ob-calc-price">{t({ en: "Volume pricing", fr: "Tarif au volume", ar: "أسعار حسب الحجم", da: "الثمن على حساب الكمية" })}</p><p className="ob-muted">{t({ en: `At ${compact(events)} events a month, a volume contract costs less than metered usage.`, fr: `À ${compact(events)} événements par mois, un contrat au volume coûte moins cher que l’usage mesuré.`, ar: `عند ${compact(events)} حدث شهريًا، يكلّف عقد الحجم أقل من الدفع حسب الاستعمال.`, da: `ب ${compact(events)} حدث فالشهر، عقد على حساب الكمية كيكلف أقل من الخلاص على قد الاستعمال.` })}</p><Link className="ob-btn" href={`${BASE}/contact?topic=enterprise`}>{t({ en: "Talk to us", fr: "Parlons-en", ar: "تحدّث إلينا", da: "هضر معانا" })}</Link></>
            ) : (
              <><p className="ob-calc-plan">{q.plan.name}</p><p className="ob-calc-price"><b>{$(q.monthly)}</b>{mo}</p><p className="ob-muted">{q.plan.id === "starter"
                ? t({ en: "Free up to 10k events a month.", fr: "Gratuit jusqu’à 10k événements par mois.", ar: "مجاني حتى 10k حدث شهريًا.", da: "فابور حتى ل 10k حدث فالشهر." })
                : `${t({ en: `${q.plan.name} includes ${compact(q.plan.events)} events${q.extra ? `, plus ${$(annual ? Math.round(q.extra * 0.8) : q.extra)} for the extra ${compact(events - q.plan.events)}` : ""}.`, fr: `${q.plan.name} comprend ${compact(q.plan.events)} événements${q.extra ? `, plus ${$(annual ? Math.round(q.extra * 0.8) : q.extra)} pour les ${compact(events - q.plan.events)} supplémentaires` : ""}.`, ar: `تشمل ${q.plan.name} ‏${compact(q.plan.events)} حدث${q.extra ? `، إضافة إلى ${$(annual ? Math.round(q.extra * 0.8) : q.extra)} مقابل ${compact(events - q.plan.events)} الإضافية` : ""}.`, da: `${q.plan.name} فيها ${compact(q.plan.events)} حدث${q.extra ? `، وزايد ${$(annual ? Math.round(q.extra * 0.8) : q.extra)} على ${compact(events - q.plan.events)} الزايدين` : ""}.` })}${annual ? ` ${yearly}` : ""}`}</p><Link className="ob-btn" href={`${BASE}/signup?plan=${q.plan.id}`}>{t(q.plan.cta)}</Link></>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

/** Searchable, filterable integrations directory. */
export function IntegrationsDirectory() {
  const { t, lang, rtl } = useI18n();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"All" | Kind>("All");
  const ql = query.toLowerCase().trim();
  const list = INTEGRATIONS.filter((i) => (kind === "All" || i.kind === kind) && (i.name + i.desc.en + pick(lang, i.desc)).toLowerCase().includes(ql));
  return (
    <div className="ob-dir">
      <div className="ob-dir-bar">
        <label className="ob-search"><span className="ob-sr">{t({ en: "Search integrations", fr: "Rechercher une intégration", ar: "ابحث في التكاملات", da: "قلّب فالربط" })}</span><input type="search" placeholder={t({ en: "Search integrations", fr: "Rechercher une intégration", ar: "ابحث في التكاملات", da: "قلّب فالربط" })} value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <div className="ob-toggle" role="group" aria-label={t({ en: "Integration type", fr: "Type d’intégration", ar: "نوع التكامل", da: "النوع ديال الربط" })}>
          {(["All", "Source", "Warehouse", "Destination"] as const).map((k) => <button type="button" key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{k === "All" ? t({ en: "All", fr: "Toutes", ar: "الكل", da: "كلشي" }) : t(KIND_PLURAL[k])}</button>)}
        </div>
      </div>
      <p className="ob-sr" aria-live="polite">{t({ en: `${list.length} integrations`, fr: `${list.length} intégrations`, ar: `${list.length} تكاملات`, da: `${list.length} ديال الربط` })}</p>
      {list.length ? <div className="ob-int-grid">{list.map((i) => <IntegrationCard key={i.slug} i={i} lang={lang} />)}</div> : <p className="ob-muted ob-empty">{t({ en: `No integration matches “${query}”.`, fr: `Aucune intégration ne correspond à « ${query} ».`, ar: `لا يوجد تكامل يطابق «${query}».`, da: `حتى ربط ما كيتوافق مع «${query}».` })} <Link href={`${BASE}/contact?topic=integration`}>{t({ en: "Ask us for one", fr: "Demandez-la-nous", ar: "اطلبه منا", da: "طلبو منا" })} {rtl ? "←" : "→"}</Link></p>}
    </div>
  );
}

export function ContactForm({ topic }: { topic?: string }) {
  const { t } = useI18n();
  return (
    <SmartForm
      site="orbit"
      fields={[
        { name: "name", label: t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Work email", fr: "E-mail professionnel", ar: "بريد العمل الإلكتروني", da: "الإيميل ديال الخدمة" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "company", label: t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" }), autoComplete: "organization", half: true },
        { name: "volume", label: t({ en: "Events per month", fr: "Événements par mois", ar: "الأحداث شهريًا", da: "الأحداث فالشهر" }), type: "select", options: [t({ en: "Under 1M", fr: "Moins de 1M", ar: "أقل من 1M", da: "أقل من 1M" }), "1M – 20M", "20M – 100M", t({ en: "Over 100M", fr: "Plus de 100M", ar: "أكثر من 100M", da: "كثر من 100M" }), t({ en: "Not sure", fr: "Je ne sais pas", ar: "لست متأكدًا", da: "ما متأكدش" })], half: true },
        { name: "topic", label: t({ en: "Topic", fr: "Sujet", ar: "الموضوع", da: "الموضوع" }), type: "select", required: true, options: [t({ en: "Enterprise plan", fr: "Offre Enterprise", ar: "خطة Enterprise", da: "باقة Enterprise" }), t({ en: "Security review", fr: "Revue de sécurité", ar: "مراجعة أمنية", da: "مراجعة الأمان" }), t({ en: "An integration we need", fr: "Une intégration dont nous avons besoin", ar: "تكامل نحتاج إليه", da: "ربط محتاجينو" }), t({ en: "Partnership", fr: "Partenariat", ar: "شراكة", da: "شراكة" }), t({ en: "Something else", fr: "Autre chose", ar: "أمر آخر", da: "شي حاجة أخرى" })], placeholder: topic },
        { name: "message", label: t({ en: "How can we help?", fr: "Comment pouvons-nous vous aider ?", ar: "كيف يمكننا مساعدتك؟", da: "كيفاش نقدرو نعاونوك؟" }), type: "textarea", required: true },
      ]}
      submitLabel={t({ en: "Send message", fr: "Envoyer le message", ar: "أرسل الرسالة", da: "صيفط الميساج" })}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const mail = <bdi dir="ltr">{v.email}</bdi>;
        const docs = (l: string) => <Link href={`${BASE}/docs`}>{l}</Link>;
        const play = (l: string) => <Link href={`${BASE}/playground`}>{l}</Link>;
        return t({
          en: <><h3>Thanks, {first}. We reply within one business day.</h3><p>A reply will go to {mail}. In the meantime, the {docs("docs")} and the {play("playground")} are open to everyone.</p></>,
          fr: <><h3>Merci, {first}. Nous répondons sous un jour ouvré.</h3><p>La réponse arrivera à {mail}. En attendant, la {docs("documentation")} et le {play("bac à sable")} sont ouverts à tous.</p></>,
          ar: <><h3>شكرًا، {first}. نردّ خلال يوم عمل واحد.</h3><p>سيصلك الرد على {mail}. وفي الأثناء، {docs("الوثائق")} و{play("ساحة التجربة")} متاحتان للجميع.</p></>,
          da: <><h3>شكرا، {first}. كنجاوبو فنهار ديال الخدمة.</h3><p>الجواب غادي يوصلك ف {mail}. وفهاد الوقت، {docs("الوثائق")} و{play("بلاصة التجربة")} محلولين للكل.</p></>,
        });
      }}
    />
  );
}

/** “Was this page helpful?” with a short follow-up, kept in this browser. */
export function Helpful({ page }: { page: string }) {
  const { t } = useI18n();
  const [votes, setVotes] = useDemoStore<Record<string, "yes" | "no">>("orbit-helpful", {});
  const v = votes[page];
  const mail = <bdi dir="ltr">{EMAIL}</bdi>;
  return (
    <div className="ob-helpful" aria-live="polite">
      {v ? <p>{v === "yes" ? t({ en: "Thanks for letting us know.", fr: "Merci de nous l’avoir dit.", ar: "شكرًا لإخبارنا.", da: "شكرا حيت قلتيها لينا." }) : t({ en: <>Thanks. Tell us what was missing at {mail} and we’ll fix this page.</>, fr: <>Merci. Dites-nous ce qui manquait à {mail} et nous corrigerons cette page.</>, ar: <>شكرًا. أخبرنا بما كان ناقصًا على {mail} وسنصلح هذه الصفحة.</>, da: <>شكرا. قول لينا شنو كان ناقص ف {mail} ونصلحو هاد الصفحة.</> })}</p> : (
        <>
          <p>{t({ en: "Was this page helpful?", fr: "Cette page vous a-t-elle aidé ?", ar: "هل كانت هذه الصفحة مفيدة؟", da: "واش هاد الصفحة عاونتك؟" })}</p>
          <button type="button" onClick={() => setVotes({ ...votes, [page]: "yes" })}>{t({ en: "Yes", fr: "Oui", ar: "نعم", da: "إيه" })}</button>
          <button type="button" onClick={() => setVotes({ ...votes, [page]: "no" })}>{t({ en: "No", fr: "Non", ar: "لا", da: "لا" })}</button>
        </>
      )}
    </div>
  );
}
