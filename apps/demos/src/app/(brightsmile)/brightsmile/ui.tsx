"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { ADDRESS, BASE, C, EMAIL, FAQ, GROUP_WORD, PHONE, TREATMENTS, hoursText, iso, mins, usd, type Appt, type Person, type Treatment } from "./data";
import { Face } from "./Portrait";

export function useAppts() { return useDemoStore<Appt[]>("bs-appts", []); }

/** Today's date and the minute of the day, known only after mount. */
export function useNow() {
  const [now, setNow] = useState<{ today: string; min: number } | null>(null);
  useEffect(() => { const d = new Date(); setNow({ today: iso(d), min: d.getHours() * 60 + d.getMinutes() }); }, []);
  return now;
}

export function Logo() {
  return (
    <Link className="bs-logo" href={BASE} dir="ltr">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path d="M9 6c-3 0-5 2.6-5 6.4 0 5 2.2 13.6 5 13.6 2.2 0 2.4-6 7-6s4.8 6 7 6c2.8 0 5-8.6 5-13.6C28 8.6 26 6 23 6c-2.6 0-4.4 1.4-7 1.4S11.6 6 9 6Z" fill="var(--sky)" />
        <path d="M10 13c2 2 10 2 12 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      Brightsmile <span>Dental</span>
    </Link>
  );
}

const NAV: [string, Tx][] = [
  ["/treatments", { en: "Treatments", fr: "Soins", ar: "العلاجات", da: "العلاجات" }],
  ["/dentists", { en: "Dentists", fr: "Dentistes", ar: "الأطباء", da: "الطبة" }],
  ["/new-patients", { en: "New patients", fr: "Nouveaux patients", ar: "المرضى الجدد", da: "المرضى الجداد" }],
  ["/insurance", { en: "Insurance & prices", fr: "Assurance & prix", ar: "التأمين والأسعار", da: "التأمين والأثمنة" }],
  ["/visit", { en: "Visit", fr: "Venir", ar: "زورونا", da: "زورونا" }],
];

export function Header() {
  const { t } = useI18n();
  const [appts] = useAppts();
  const now = useNow();
  const upcoming = now ? appts.filter((a) => a.status === "booked" && a.date >= now.today).length : 0;
  const nav = NAV.map(([p, l]) => ({ href: `${BASE}${p}`, label: t(l) }));
  return (
    <header className="bs-top">
      <Logo />
      <NavLinks links={nav} className="bs-nav" />
      <Link className="bs-urgent" href={`${BASE}/emergency`}>{t({ en: "Emergency?", fr: "Urgence ?", ar: "حالة طارئة؟", da: "مستعجل؟" })}</Link>
      <Link className="bs-mine-link" href={`${BASE}/appointments`} aria-label={upcoming ? t({ en: `My appointments, ${upcoming} upcoming`, fr: `Mes rendez-vous, ${upcoming} à venir`, ar: `مواعيدي، ${upcoming} قادمة`, da: `المواعيد ديالي، ${upcoming} جايين` }) : t(C.mine)}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M8 3v4M16 3v4M3.5 10h17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        {upcoming > 0 && <b>{upcoming}</b>}
      </Link>
      <Link className="bs-btn bs-top-book" href={`${BASE}/book`}>{t(C.book)}</Link>
      <MobileMenu
        links={[{ href: BASE, label: t(C.home) }, ...nav, { href: `${BASE}/emergency`, label: t(C.emergencyHelp) }, { href: `${BASE}/appointments`, label: t(C.mine) }, { href: `${BASE}/advice`, label: t(C.advice) }]}
        cta={<Link className="bs-btn" href={`${BASE}/book`}>{t(C.book)}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const i = useI18n();
  const { t } = i;
  const path = usePathname();
  const quiet = /\/(book|appointment|appointments)(\/|$)/.test(path);
  return (
    <>
      {!quiet && (
        <aside className="bs-prefoot" aria-labelledby="prefoot-h">
          <div className="bs-prefoot-in">
            <div>
              <h2 id="prefoot-h">{t({ en: "Ready when you are.", fr: "Prêts quand vous l’êtes.", ar: "نحن جاهزون متى شئت.", da: "حنا واجدين إمتى ما بغيتي." })}</h2>
              <p>{t({ en: "Under a minute online. No payment now, and free to move or cancel up to 24 hours before.", fr: "Moins d’une minute en ligne. Rien à payer maintenant, et vous pouvez déplacer ou annuler gratuitement jusqu’à 24 heures avant.", ar: "أقل من دقيقة أونلاين. لا دفع الآن، ويمكنك التغيير أو الإلغاء مجانًا حتى 24 ساعة قبل الموعد.", da: "أقل من دقيقة أونلاين. ما كتخلص والو دابا، وتقدر تبدل ولا تلغي بلاش حتى 24 ساعة قبل." })}</p>
              <div className="bs-cta"><Link className="bs-btn bs-btn-lg" href={`${BASE}/book`}>{t(C.book)}</Link><a className="bs-prefoot-tel" href="tel:+15035550142">{t({ en: "or call", fr: "ou appelez le", ar: "أو اتصل على", da: "ولا عيّط لـ" })} <bdi dir="ltr">{PHONE}</bdi></a></div>
            </div>
            <dl>{hoursText(i).map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
          </div>
        </aside>
      )}
      <SiteFooter
        brand={<span dir="ltr">Brightsmile <span style={{ color: "#b9a8ff" }}>Dental</span></span>}
        tagline={t({ en: "Gentle family dentistry in Northwest Portland since 2012. Open Saturdays, same-day emergencies, six PPO plans in network.", fr: "Une dentisterie familiale tout en douceur dans le nord-ouest de Portland depuis 2012. Ouvert le samedi, urgences le jour même, six assurances PPO conventionnées.", ar: "طب أسنان عائلي لطيف في شمال غرب بورتلاند منذ 2012. مفتوح أيام السبت، وطوارئ في اليوم نفسه، وست خطط PPO ضمن الشبكة.", da: "طب السنان ديال العائلة بالشوية ف الشمال الغربي ديال بورتلاند من 2012. حالّين نهار السبت، المستعجل ف نفس النهار، وستة ديال التأمينات PPO ف الشبكة." })}
        contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+15035550142" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
        columns={[
          { title: t({ en: "Treatments", fr: "Soins", ar: "العلاجات", da: "العلاجات" }), links: TREATMENTS.slice(0, 5).map((x) => ({ href: `${BASE}/treatments/${x.slug}`, label: t(x.name) })).concat([{ href: `${BASE}/treatments`, label: t({ en: "All treatments and prices", fr: "Tous les soins et les prix", ar: "كل العلاجات والأسعار", da: "كاع العلاجات والأثمنة" }) }]) },
          { title: t({ en: "Patients", fr: "Patients", ar: "المرضى", da: "المرضى" }), links: [
            { href: `${BASE}/new-patients`, label: t({ en: "Your first visit", fr: "Votre première visite", ar: "زيارتك الأولى", da: "أول زيارة ديالك" }) },
            { href: `${BASE}/insurance`, label: t({ en: "Insurance and prices", fr: "Assurance et prix", ar: "التأمين والأسعار", da: "التأمين والأثمنة" }) },
            { href: `${BASE}/insurance#care-plan`, label: t({ en: "The Care plan", fr: "Le forfait Care", ar: "اشتراك Care", da: "الاشتراك ديال Care" }) },
            { href: `${BASE}/appointments`, label: t(C.mine) },
            { href: `${BASE}/advice`, label: t(C.advice) },
          ] },
          { title: t({ en: "Clinic", fr: "Cabinet", ar: "العيادة", da: "العيادة" }), links: [
            { href: `${BASE}/dentists`, label: t({ en: "Our dentists", fr: "Nos dentistes", ar: "أطباؤنا", da: "الطبة ديالنا" }) },
            { href: `${BASE}/emergency`, label: t(C.emergencyHelp) },
            { href: `${BASE}/visit`, label: t({ en: "Visit and contact", fr: "Accès et contact", ar: "الزيارة والتواصل", da: "الزيارة والتواصل" }) },
            { href: `${BASE}/book`, label: t(C.book) },
          ] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
        note="Brightsmile Dental"
      />
    </>
  );
}

/** Kept for older call sites: a small face, photograph or initials mark. */
export function Avatar({ p, size = 72 }: { p: Person; size?: number }) {
  return <Face p={p} size={size} />;
}

export function TreatmentCard({ t: x }: { t: Treatment }) {
  const i = useI18n();
  const { t } = i;
  return (
    <article className="bs-tcard" style={{ "--dot": x.color } as CSSProperties}>
      <Link className="bs-card-hit" href={`${BASE}/treatments/${x.slug}`} aria-label={t(x.name)} />
      <p className="bs-tcard-group">{t(GROUP_WORD[x.group])}</p>
      <h3>{t(x.name)}</h3>
      <p>{t(x.short)}</p>
      <p className="bs-tcard-price"><b>{t({ en: `From ${usd(i, x.from)}`, fr: `Dès ${usd(i, x.from)}`, ar: `ابتداءً من ${usd(i, x.from)}`, da: `من ${usd(i, x.from)}` })}</b><span>{t({ en: `${mins(i, x.visit.mins)} visit`, fr: `visite de ${mins(i, x.visit.mins)}`, ar: `زيارة مدتها ${mins(i, x.visit.mins)}`, da: `زيارة ديال ${mins(i, x.visit.mins)}` })}</span></p>
    </article>
  );
}

type Rule = [RegExp, number | Tx, { href: string; label: Tx }?];
/** Keywords in English, French, Arabic and Darija, mapped to an FAQ answer or a short reply with a link. */
const RULES: Rule[] = [
  [/insur|ppo|delta|aetna|cigna|metlife|guardian|concordia|cover|assur|mutuelle|rembours|تأمين|التامين|لاسورونس/i, 0, { href: `${BASE}/insurance`, label: { en: "Insurance & prices", fr: "Assurance & prix", ar: "التأمين والأسعار", da: "التأمين والأثمنة" } }],
  [/price|cost|how much|\$|cheap|clean|prix|coût|combien|tarif|détartr|سعر|تكلفة|كم|ثمن|شحال|بشحال|تنظيف/i, 1, { href: `${BASE}/insurance#estimate`, label: { en: "Estimate your cost", fr: "Estimer votre coût", ar: "قدّر تكلفتك", da: "حسب شحال غادي تخلص" } }],
  [/hour|open|saturday|weekend|when|sunday|heure|ouvert|samedi|dimanche|quand|horaire|مواعيد|ساعة|مفتوح|السبت|الأحد|متى|وقت|حالين|حالّين|الحد|إمتى/i, 2],
  [/nerv|anxi|scared|afraid|fear|phobia|peur|stress|angoiss|خوف|أخاف|قلق|توتر|كنخاف|خايف/i, 3, { href: `${BASE}/dentists/dr-sofia-reyes`, label: { en: "Meet Dr. Reyes", fr: "Rencontrer le Dr Reyes", ar: "تعرّف إلى د. رييس", da: "تعرّف على د. رييس" } }],
  [/cancel|resched|move|change|annul|déplac|report|إلغاء|ألغي|تغيير|تأجيل|نلغي|لغي|نبدل|بدل/i, 4, { href: `${BASE}/appointments`, label: C.mine }],
  [/park|where|address|locat|bus|streetcar|garer|parking|stationn|adresse|où|tram|موقف|أركن|أين|عنوان|حافلة|ترام|باركينگ|باركينغ|فين|طوبيس/i, 5, { href: `${BASE}/visit`, label: { en: "Directions", fr: "Accès", ar: "الاتجاهات", da: "الطريق" } }],
  [/emergenc|pain|broke|chipped|knock|swell|bleed|abscess|toothache|urgen|douleur|mal|cass|ébréch|gonfl|saign|abcès|طوارئ|ألم|وجع|مكسور|كسر|تورم|نزيف|خراج|مستعجل|كيضر|تهرس|مهرسة|نفخة|دمالة/i,
    { en: "We hold same-day emergency slots every morning. If you're in severe pain, call (503) 555-0142 now.", fr: "Nous gardons chaque matin des créneaux d’urgence pour le jour même. Si la douleur est forte, appelez tout de suite le (503) 555-0142.", ar: "نحتفظ كل صباح بمواعيد طوارئ في اليوم نفسه. إن كان الألم شديدًا، فاتصل الآن على ⁦(503) 555-0142⁩.", da: "كنحضيو كل صباح مواعيد ديال المستعجل لنفس النهار. إلا كان الوجع قوي، عيّط دابا لـ⁦(503) 555-0142⁩." },
    { href: `${BASE}/emergency`, label: { en: "What to do now", fr: "Que faire maintenant", ar: "ماذا تفعل الآن", da: "شنو تدير دابا" } }],
  [/kid|child|son|daughter|baby|toddler|enfant|fils|fille|bébé|طفل|أطفال|ابني|ابنتي|رضيع|ولدي|بنتي|الدراري/i,
    { en: "Dr. Reyes sees children from their first tooth. First visits are short and playful.", fr: "La docteure Reyes reçoit les enfants dès leur première dent. Les premières visites sont courtes et ludiques.", ar: "تستقبل د. رييس الأطفال منذ سنّهم الأولى. والزيارات الأولى قصيرة ومرحة.", da: "د. رييس كتشوف الدراري من أول سنة. أول الزيارات قصار وفيهم اللعب." },
    { href: `${BASE}/treatments/childrens-dentistry`, label: { en: "Children's dentistry", fr: "Soins des enfants", ar: "طب أسنان الأطفال", da: "سنان الدراري" } }],
  [/whit|blanch|تبييض|أبيض|بيض/i,
    { en: "In-chair whitening is $450 in one 90-minute visit; take-home trays are $295.", fr: "Le blanchiment au fauteuil coûte 450 $ en une visite de 90 minutes ; les gouttières à domicile, 295 $.", ar: "يكلّف التبييض في العيادة ⁦$450⁩ في زيارة واحدة مدتها 90 دقيقة، والقوالب المنزلية ⁦$295⁩.", da: "التبييض ف الكرسي بـ⁦$450⁩ ف زيارة وحدة ديال 90 دقيقة؛ والقوالب ديال الدار بـ⁦$295⁩." },
    { href: `${BASE}/treatments/teeth-whitening`, label: { en: "Teeth whitening", fr: "Blanchiment dentaire", ar: "تبييض الأسنان", da: "تبييض السنان" } }],
  [/align|invis|straight|brace|redress|bague|appareil|تقويم|مقوم|الحدايد/i,
    { en: "Clear aligner consultations are free and include a 3D scan.", fr: "Les consultations pour aligneurs sont gratuites et incluent un scan 3D.", ar: "استشارات المقوّمات الشفافة مجانية وتشمل مسحًا ثلاثي الأبعاد.", da: "الاستشارة ديال التقويم الشفاف بلاش وفيها سكانير 3D." },
    { href: `${BASE}/treatments/clear-aligners`, label: { en: "Clear aligners", fr: "Aligneurs transparents", ar: "المقوّمات الشفافة", da: "التقويم الشفاف" } }],
];

/** The clinic assistant: answers from the FAQ, hands over to booking or the phone. */
export function Assistant() {
  const { t, rtl } = useI18n();
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<{ me: boolean; text: string; link?: { href: string; label: string } }[]>([]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [log]);
  const hello = t({ en: "Hi! I answer from the clinic's FAQ: prices, insurance, hours, emergencies. What can I help with?", fr: "Bonjour ! Je réponds à partir de la FAQ du cabinet : prix, assurance, horaires, urgences. Que puis-je pour vous ?", ar: "مرحبًا! أجيب من الأسئلة الشائعة للعيادة: الأسعار والتأمين والمواعيد والطوارئ. كيف أساعدك؟", da: "السلام! كنجاوب من الأسئلة ديال العيادة: الأثمنة، التأمين، الأوقات والمستعجل. فاش نقدر نعاونك؟" });
  function ask(q: string) {
    if (!q.trim()) return;
    const hit = RULES.find(([re]) => re.test(q));
    const text = hit ? (typeof hit[1] === "number" ? t(FAQ[hit[1]][1]) : t(hit[1])) : t({ en: "I don't have that in our FAQ. Send us a message and the front desk will reply today.", fr: "Je n’ai pas cette réponse dans notre FAQ. Écrivez-nous et l’accueil vous répondra aujourd’hui.", ar: "ليست لديّ إجابة عن ذلك في أسئلتنا الشائعة. أرسل لنا رسالة وسيردّ عليك الاستقبال اليوم.", da: "ما عنديش هادي ف الأسئلة ديالنا. صيفط لينا ميساج والاستقبال غادي يجاوبك اليوم." });
    const link = hit ? hit[2] : { href: `${BASE}/visit#contact`, label: { en: "Send a message", fr: "Envoyer un message", ar: "أرسل رسالة", da: "صيفط ميساج" } };
    setLog((l) => [...l, { me: true, text: q }, { me: false, text, link: link && { href: link.href, label: t(link.label) } }]);
  }
  const chips = t({
    en: ["Do you take Delta Dental?", "How much is a cleaning?", "I chipped a tooth"],
    fr: ["Acceptez-vous Delta Dental ?", "Combien coûte un détartrage ?", "Je me suis ébréché une dent"],
    ar: ["هل تقبلون تأمين Delta Dental؟", "كم يكلّف التنظيف؟", "انكسر جزء من سنّي"],
    da: ["واش كتقبلو Delta Dental؟", "شحال كيسوا التنظيف؟", "تهرسات ليا شي شقفة من السنة"],
  });
  return (
    <div className="bs-chat" data-open={open}>
      {open && (
        <div className="bs-chat-panel" role="dialog" aria-label={t({ en: "Clinic assistant", fr: "Assistant du cabinet", ar: "مساعد العيادة", da: "المساعد ديال العيادة" })}>
          <div className="bs-chat-head">
            <strong>{t({ en: "Clinic assistant", fr: "Assistant du cabinet", ar: "مساعد العيادة", da: "المساعد ديال العيادة" })}</strong>
            <small>{t({ en: "Answers from our FAQ", fr: "Répond à partir de notre FAQ", ar: "يجيب من أسئلتنا الشائعة", da: "كيجاوب من الأسئلة ديالنا" })}</small>
            <button aria-label={t({ en: "Close assistant", fr: "Fermer l’assistant", ar: "أغلق المساعد", da: "سدّ المساعد" })} onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="bs-chat-log" aria-live="polite">
            {[{ me: false, text: hello } as (typeof log)[number], ...log].map((m, i) => <p key={i} data-me={m.me}>{m.text}{m.link && <Link href={m.link.href} onClick={() => setOpen(false)}>{m.link.label} {rtl ? "←" : "→"}</Link>}</p>)}
            <div ref={end} />
          </div>
          <div className="bs-chat-chips">
            {chips.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); const el = e.currentTarget.elements.namedItem("q") as HTMLInputElement; ask(el.value); el.value = ""; }}>
            <label htmlFor="bs-q" className="bs-sr">{t({ en: "Ask a question", fr: "Poser une question", ar: "اطرح سؤالًا", da: "سوّل شي سؤال" })}</label>
            <input id="bs-q" name="q" placeholder={t({ en: "Ask about prices, hours…", fr: "Prix, horaires…", ar: "اسأل عن الأسعار والمواعيد…", da: "سوّل على الأثمنة، الأوقات…" })} autoComplete="off" />
            <button type="submit">{t({ en: "Send", fr: "Envoyer", ar: "إرسال", da: "صيفط" })}</button>
          </form>
        </div>
      )}
      <button className="bs-chat-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open}>{open ? t({ en: "Close", fr: "Fermer", ar: "إغلاق", da: "سدّ" }) : t({ en: "Questions? Ask us", fr: "Une question ? Demandez", ar: "لديك سؤال؟ اسألنا", da: "عندك سؤال؟ سوّلنا" })}</button>
    </div>
  );
}
