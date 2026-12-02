"use client";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import {
  ADDRESS, BASE, EMAIL, FINISH, KINDS, KIND_LIST, KIND_SHORT, PARTS, PHONE, W, aboutWeeks, arrow, estimate, finishById, finishWord, iso, money, projectImage, signed, sqft, typical, usd, weeks,
  type Est, type FinishId, type Kind, type Project, type Visit,
} from "./data";
import { RoomGlyph, SizePlan, roomFeet } from "./Plans";

export function useEstimates() { return useDemoStore<Est[]>("ks-estimates", []); }
export function useVisits() { return useDemoStore<Visit[]>("ks-visits", []); }
export function useToday() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => { setT(iso(new Date())); }, []);
  return t;
}

export function Header() {
  const { t } = useI18n();
  const [visits] = useVisits();
  const [ests] = useEstimates();
  const n = visits.filter((v) => v.status === "booked").length + ests.length;
  const nav = [
    { href: `${BASE}/services`, label: t(W.services) },
    { href: `${BASE}/projects`, label: t(W.projects) },
    { href: `${BASE}/process`, label: t(W.process) },
    { href: `${BASE}/about`, label: t(W.about) },
    { href: `${BASE}/contact`, label: t(W.contact) },
  ];
  return (
    <header className="ks-top">
      <Link href={BASE} className="ks-logo"><span className="ks-mark" aria-hidden="true" />KEYSTONE</Link>
      <NavLinks links={nav} className="ks-nav" />
      <a className="ks-top-tel ks-mono" href="tel:+17205550117" dir="ltr">{PHONE}</a>
      {n > 0 && <Link className="ks-mine" href={`${BASE}/my-projects`}>{t(W.mine)} <b>{n}</b></Link>}
      <Link className="ks-btn ks-btn-sm ks-top-cta" href={`${BASE}/estimate`}>{t(W.getEstimate)}</Link>
      <MobileMenu links={[{ href: BASE, label: t(W.home) }, ...nav, { href: `${BASE}/estimate`, label: t(W.estimate) }, { href: `${BASE}/my-projects`, label: t(W.mine) }]} cta={<Link className="ks-btn" href={`${BASE}/estimate`}>{t(W.getEstimate)}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  const path = usePathname();
  const quiet = /\/(estimate|visit|my-projects|privacy|terms)(\/|$)/.test(path);
  return (
    <>
      {!quiet && (
        <section className="ks-close" aria-labelledby="ks-close-h">
          <div className="ks-close-in">
            <p className="ks-mono">{t({ en: "Two minutes online. Forty-five on site. Five working days to a fixed quote.", fr: "Deux minutes en ligne. Quarante-cinq sur place. Cinq jours ouvrés jusqu’au devis ferme.", ar: "دقيقتان على الإنترنت. خمس وأربعون دقيقة في الموقع. خمسة أيام عمل حتى عرض السعر الثابت.", da: "جوج دقايق ف الأنترنيت. خمسة وربعين ف الدار. خمسة أيام ديال الخدمة حتى للدوفي الثابت." })}</p>
            <h2 id="ks-close-h">{t({ en: <>Get the number.<br />Then decide.</>, fr: <>Obtenez le chiffre.<br />Puis décidez.</>, ar: <>اعرف الرقم.<br />ثم قرّر.</>, da: <>عرف الرقم.<br />ومن بعد قرر.</> })}</h2>
            <div className="ks-cta">
              <Link className="ks-btn ks-btn-ink" href={`${BASE}/estimate`}>{t({ en: "Start an estimate", fr: "Commencer une estimation", ar: "ابدأ تقديرًا", da: "بدا تقدير" })}</Link>
              <a className="ks-close-tel" href="tel:+17205550117"><span className="ks-mono">{t({ en: "or call the office", fr: "ou appelez le bureau", ar: "أو اتصل بالمكتب", da: "ولا عيّط للبيرو" })}</span><span dir="ltr">{PHONE}</span></a>
            </div>
          </div>
          <dl className="ks-close-facts ks-mono">
            <div><dt>{t({ en: "Site visits", fr: "Visites techniques", ar: "الزيارات الميدانية", da: "الزيارات" })}</dt><dd>{t({ en: "Monday to Saturday, 8am to 5pm", fr: "Du lundi au samedi, de 8 h à 17 h", ar: "من الاثنين إلى السبت، من 8 صباحًا إلى 5 مساءً", da: "من التنين حتى للسبت، من 8 ديال الصباح حتى 5 ديال العشية" })}</dd></div>
            <div><dt>{t({ en: "Office", fr: "Bureau", ar: "المكتب", da: "البيرو" })}</dt><dd><bdi dir="ltr">{ADDRESS}</bdi></dd></div>
            <div><dt>{t({ en: "Booking now for", fr: "Réservations actuelles", ar: "نحجز حاليًا", da: "دابا كنحجزو" })}</dt><dd>{t({ en: "Starts six to eight weeks out", fr: "Démarrage dans six à huit semaines", ar: "لبدء العمل بعد ستة إلى ثمانية أسابيع", da: "باش نبداو من بعد ستة حتى لتمنية سيمانات" })}</dd></div>
          </dl>
        </section>
      )}
      <SiteFooter
        brand={<span className="ks-foot-logo" dir="ltr"><span className="ks-mark" aria-hidden="true" />KEYSTONE <span>RENOVATIONS</span></span>}
        tagline={t({ en: "Kitchens, bathrooms, basements and decks across the Denver metro. Fixed quotes, one project manager, two-year workmanship warranty.", fr: "Cuisines, salles de bains, sous-sols et terrasses dans toute l’agglomération de Denver. Devis fermes, un seul chef de projet, garantie de deux ans sur la main-d’œuvre.", ar: "مطابخ وحمّامات وأقبية وشرفات خشبية في أنحاء منطقة دنفر. عروض أسعار ثابتة، ومدير مشروع واحد، وضمان سنتين على التنفيذ.", da: "كوزينات، حمّامات، كاڤات وتيراسات ف دنڤر والنواحي. دوفيات ثابتين، مسؤول واحد على المشروع وضمانة عامين على الخدمة." })}
        contact={<><bdi dir="ltr">{ADDRESS}</bdi><br /><a href="tel:+17205550117" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
        columns={[
          { title: t(W.services), links: KIND_LIST.map((k) => ({ href: `${BASE}/services/${KINDS[k].slug}`, label: t(KINDS[k].name) })) },
          { title: t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" }), links: [{ href: `${BASE}/projects`, label: t(W.projects) }, { href: `${BASE}/process`, label: t(W.process) }, { href: `${BASE}/about`, label: t(W.about) }, { href: `${BASE}/contact`, label: t(W.contact) }] },
          { title: t({ en: "Start", fr: "Démarrer", ar: "ابدأ", da: "بدا" }), links: [{ href: `${BASE}/estimate`, label: t(W.estimate) }, { href: `${BASE}/estimate#visit`, label: t({ en: "Book a site visit", fr: "Réserver une visite", ar: "احجز زيارة ميدانية", da: "حجز زيارة" }) }, { href: `${BASE}/my-projects`, label: t(W.mine) }] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
        note={t({ en: "Keystone Renovations · Licensed general contractor, Denver", fr: "Keystone Renovations · Entrepreneur général agréé, Denver", ar: "Keystone Renovations · مقاول عام مرخّص، دنفر", da: "Keystone Renovations · مقاول عام مرخّص، دنڤر" })}
      />
    </>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const i = useI18n();
  const { t } = i;
  const k = KINDS[p.kind];
  const im = projectImage(p);
  const up = (s: string) => (i.lang === "en" ? s.toUpperCase() : s);
  return (
    <article className="ks-proj" data-no-motion>
      <Link className="ks-card-hit" href={`${BASE}/projects/${p.slug}`} aria-label={t(p.title)} />
      <div className="ks-proj-img"><img src={im.src} alt={`${t(p.title)}, ${t(W.finished)}`} width={im.w} height={im.h} loading="lazy" decoding="async" style={{ objectPosition: im.crop, ...(im.zoom ? { transform: `scale(${im.zoom})`, transformOrigin: im.crop } : {}) }} /></div>
      <div className="ks-proj-body">
        <p className="ks-mono ks-proj-meta">{up(t(k.name))} · {up(t(p.area))}</p>
        <h3>{t(p.title)}</h3>
        <p className="ks-mono">{sqft(i, p.size)} · {t({ en: `${weeks(i, p.weeks)} on site`, fr: `${weeks(i, p.weeks)} de chantier`, ar: `${weeks(i, p.weeks)} في الموقع`, da: `${weeks(i, p.weeks)} ف الشانطي` })}</p>
        <p className="ks-mono ks-proj-nums"><span>{t(W.quoted)} <b>{usd(i, p.quote)}</b></span><span>{t(W.final)} <b>{usd(i, p.final)}</b></span></p>
      </div>
    </article>
  );
}

/* ---------- the estimate, shared between the first screen and the full estimator ---------- */
type EstState = { kind: Kind; size: number; finish: FinishId; extras: string[]; step: number };
type EstCtx = [EstState, Dispatch<SetStateAction<EstState>>];
const Ctx = createContext<EstCtx | null>(null);
const begin = (k?: Kind): EstState => ({ kind: k ?? "kitchen", size: typical(k ?? "kitchen"), finish: "pre", extras: [], step: k ? 1 : 0 });

/** Holds one estimate for the page, so a choice made in the hero is already made in the estimator below it. */
export function EstimateProvider({ children }: { children: ReactNode }) {
  const state = useState<EstState>(() => begin());
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

const SQFT_UNIT = { en: " sq ft", fr: " pi²", ar: " قدم²", da: " قدم²" };
const TO = { en: " to ", fr: " à ", ar: " إلى ", da: " حتى " };

/** First screen: pick a room, pick a size, read the range. The rest of the questions continue below. */
export function HeroQuick() {
  const i = useI18n();
  const { t } = i;
  const ctx = useContext(Ctx);
  const local = useState<EstState>(() => begin());
  const [s, set] = ctx ?? local;
  const p = KINDS[s.kind];
  const e = estimate(s.kind, s.size, s.finish, s.extras);
  return (
    <div className="ks-quick" data-no-motion>
      <div className="ks-quick-rooms" role="group" aria-labelledby="ks-q-room">
        <p className="ks-mono ks-quick-label" id="ks-q-room"><b>1</b>{t({ en: "Pick a room", fr: "Choisissez une pièce", ar: "اختر غرفة", da: "ختار البيت" })}</p>
        <div>
          {KIND_LIST.map((k) => (
            <button key={k} type="button" aria-pressed={s.kind === k} onClick={() => set((x) => ({ ...x, kind: k, size: typical(k), extras: [], step: Math.max(x.step, 1) }))}>
              <RoomGlyph kind={k} /><strong>{t(KIND_SHORT[k])}</strong>
            </button>
          ))}
        </div>
      </div>
      <div className="ks-quick-size">
        <label className="ks-mono ks-quick-label" htmlFor="ks-q-size"><b>2</b>{t({ en: "Pick a size", fr: "Choisissez une surface", ar: "اختر المساحة", da: "ختار المساحة" })}</label>
        <output htmlFor="ks-q-size">{s.size}<small>{t(SQFT_UNIT)}</small></output>
        <input id="ks-q-size" type="range" min={p.min} max={p.max} step={5} value={s.size} onChange={(ev) => set((x) => ({ ...x, size: Number(ev.target.value) }))} />
        <div className="ks-scale ks-mono"><span>{p.min}</span><span className="ks-scale-typ" style={{ insetInlineStart: `${((typical(s.kind) - p.min) / (p.max - p.min)) * 100}%` }}>{t({ en: "typical", fr: "courant", ar: "المعتاد", da: "العادي" })} {typical(s.kind)}</span><span>{p.max}</span></div>
      </div>
      <div className="ks-quick-out" aria-live="polite">
        <p className="ks-mono ks-label">{t({ en: `Your range · ${t(finishById(s.finish).name)} finish`, fr: `Votre fourchette · finition ${t(finishById(s.finish).name)}`, ar: `نطاقك · تشطيب ${t(finishById(s.finish).name)}`, da: `الثمن ديالك · فينيسيون ${t(finishById(s.finish).name)}` })}</p>
        <p className="ks-quick-range">{money(i, e.low)}<i aria-hidden="true">{t(TO)}</i><span className="ks-sr">{t(TO)}</span>{money(i, e.high)}</p>
        <p className="ks-mono ks-sub">{aboutWeeks(i, e.weeks)}</p>
        <a className="ks-btn" href="#estimate" onClick={() => set((x) => ({ ...x, step: 2 }))}>{t({ en: "Set finish and extras", fr: "Finition et options", ar: "حدّد التشطيب والإضافات", da: "ختار الفينيسيون والزيادات" })}</a>
      </div>
    </div>
  );
}

const STEPS = [
  { en: "Room", fr: "Pièce", ar: "الغرفة", da: "البيت" },
  { en: "Size", fr: "Surface", ar: "المساحة", da: "المساحة" },
  { en: "Finish", fr: "Finition", ar: "التشطيب", da: "الفينيسيون" },
  { en: "Extras", fr: "Options", ar: "الإضافات", da: "الزيادات" },
];
const SIZE_STEP: Record<Kind, number> = { kitchen: 20, bath: 10, basement: 100, deck: 40 };

/** The four-question estimator: room, size, finish, extras. Saves the result and hands it to the site-visit booking. */
export function Estimator({ initialKind, embedded }: { initialKind?: Kind; embedded?: boolean }) {
  const i = useI18n();
  const { t, lang } = i;
  const lower = (s: string) => (lang === "en" || lang === "fr" ? s.toLowerCase() : s);
  const router = useRouter();
  const [, setEsts] = useEstimates();
  const ctx = useContext(Ctx);
  const local = useState<EstState>(() => begin(initialKind));
  const [s, set] = ctx ?? local;
  const [saved, setSaved] = useState<string | null>(null);
  const { kind, size, finish, extras, step } = s;
  const key = `${kind}|${size}|${finish}|${extras.join()}`;
  useEffect(() => { setSaved(null); }, [key]);
  const patch = (x: Partial<EstState>) => set((y) => ({ ...y, ...x }));
  const p = KINDS[kind];
  const e = estimate(kind, size, finish, extras);
  const f = finishById(finish);
  const feet = roomFeet(kind, size);
  const chosen = p.extras.filter(([id]) => extras.includes(id));
  const toggle = (id: string) => patch({ extras: extras.includes(id) ? extras.filter((y) => y !== id) : [...extras, id] });

  function save(thenVisit: boolean) {
    const go = (id: string) => router.push(i.href(`${BASE}/estimate/visit?est=${id}`));
    if (saved) { if (thenVisit) go(saved); return; }
    const est: Est = { id: uid(), kind, size, finish, extras, low: e.low, high: e.high, createdAt: Date.now() };
    setEsts((l) => [est, ...l].slice(0, 12));
    setSaved(est.id);
    if (thenVisit) go(est.id);
  }

  const base = e.mid - e.extraCost;
  const lines: [string, number, boolean][] = [...PARTS.map(([label, share]) => [t(label), base * share, false] as [string, number, boolean]), ...chosen.map(([, label, cost]) => [t(label), cost, true] as [string, number, boolean])];
  const top = Math.max(...lines.map((l) => l[1]));
  const st = SIZE_STEP[kind];
  const moves = [
    ...FINISH.filter((x) => x.id !== finish).map((x) => ({ id: x.id, label: finishWord(i, x.id), d: estimate(kind, size, x.id, extras).mid - e.mid, go: () => patch({ finish: x.id }) })),
    ...(size + st <= p.max ? [{ id: "up", label: t({ en: `${st} sq ft more`, fr: `${st} pi² de plus`, ar: `${st} قدمًا مربعًا إضافية`, da: `${st} قدم مربع كثر` }), d: estimate(kind, size + st, finish, extras).mid - e.mid, go: () => patch({ size: size + st }) }] : []),
    ...(size - st >= p.min ? [{ id: "down", label: t({ en: `${st} sq ft less`, fr: `${st} pi² de moins`, ar: `${st} قدمًا مربعًا أقل`, da: `${st} قدم مربع قل` }), d: estimate(kind, size - st, finish, extras).mid - e.mid, go: () => patch({ size: size - st }) }] : []),
    ...p.extras.map(([id, label, cost]) => ({ id, label: extras.includes(id) ? t({ en: `Without: ${lower(t(label))}`, fr: `Sans : ${lower(t(label))}`, ar: `من دون: ${t(label)}`, da: `بلا: ${t(label)}` }) : t(label), d: extras.includes(id) ? -cost : cost, go: () => toggle(id) })),
  ].sort((a, b) => a.d - b.d);
  const reach = Math.max(...moves.map((m) => Math.abs(m.d)));
  const comma = i.rtl ? "، " : ", ";
  const answers = [t(p.name), sqft(i, size), t(f.name), chosen.length ? chosen.map(([, l]) => t(l)).join(comma) : t({ en: "None yet", fr: "Aucune pour l’instant", ar: "لا شيء بعد", da: "والو باقي" })];
  const book = t(W.bookVisit);

  return (
    <div className="ks-est" data-embedded={embedded || undefined} data-no-motion>
      <div className="ks-readout" aria-live="polite">
        <div>
          <p className="ks-mono ks-label">{t({ en: `Estimated range · ${t(p.name)}`, fr: `Fourchette estimée · ${t(p.name)}`, ar: `النطاق التقديري · ${t(p.name)}`, da: `الثمن التقريبي · ${t(p.name)}` })}</p>
          <p className="ks-range">{money(i, e.low)}<i aria-hidden="true">{t(TO)}</i><span className="ks-sr">{t(TO)}</span>{money(i, e.high)}</p>
        </div>
        <p className="ks-mono ks-sub"><span>{sqft(i, size)}</span><span>{finishWord(i, finish)}</span><span>{aboutWeeks(i, e.weeks)}</span></p>
        <button className="ks-btn" type="button" onClick={() => save(true)}>{book}</button>
      </div>

      <div className="ks-est-grid">
        <div className="ks-est-main">
        <ol className="ks-stepper">
          {STEPS.map((name, n) => (
            <li key={name.en} data-open={step === n || undefined}>
              <button className="ks-step-head" type="button" aria-expanded={step === n} aria-controls={`ks-step-${n}`} onClick={() => patch({ step: n })}>
                <span className="ks-step-n ks-mono" aria-hidden="true">{n + 1}</span>
                <span className="ks-step-name">{t(name)}</span>
                <span className="ks-step-val">{answers[n]}</span>
                <span className="ks-step-edit ks-mono" aria-hidden="true">{step === n ? t({ en: "Open", fr: "Ouvert", ar: "مفتوح", da: "محلول" }) : t({ en: "Change", fr: "Modifier", ar: "تغيير", da: "بدّل" })}</span>
              </button>
              <div className="ks-step-body" id={`ks-step-${n}`} hidden={step !== n}>
                {n === 0 && (
                  <div className="ks-rooms">
                    {KIND_LIST.map((k) => (
                      <button key={k} type="button" aria-pressed={kind === k} onClick={() => patch(k === kind ? { step: 1 } : { kind: k, size: typical(k), extras: [], step: 1 })}>
                        <RoomGlyph kind={k} /><strong>{t(KINDS[k].name)}</strong>
                        <span className="ks-mono">{t({ en: `from $${KINDS[k].base}/sq ft`, fr: `dès ${usd(i, KINDS[k].base)}/pi²`, ar: `ابتداءً من ${usd(i, KINDS[k].base)} للقدم المربع`, da: `من ${usd(i, KINDS[k].base)} للقدم المربع` })}</span><span className="ks-mono">{t({ en: `about ${weeks(i, KINDS[k].weeks)}`, fr: `environ ${weeks(i, KINDS[k].weeks)}`, ar: `نحو ${weeks(i, KINDS[k].weeks)}`, da: `تقريبا ${weeks(i, KINDS[k].weeks)}` })}</span>
                      </button>
                    ))}
                  </div>
                )}
                {n === 1 && (
                  <div className="ks-size">
                    <SizePlan kind={kind} size={size} max={p.max} t={t} />
                    <div>
                      <label htmlFor="ks-size">{t({ en: "How big is the space?", fr: "Quelle est la surface ?", ar: "ما مساحة المكان؟", da: "شحال كبيرة البلاصة؟" })}</label>
                      <output htmlFor="ks-size" className="ks-big">{size}<small>{t(SQFT_UNIT)}</small></output>
                      <p className="ks-mono ks-size-ft">{t({ en: `about ${Math.round(feet.long)} ft by ${Math.round(feet.short)} ft`, fr: `environ ${Math.round(feet.long)} × ${Math.round(feet.short)} pieds`, ar: `نحو ${Math.round(feet.long)} × ${Math.round(feet.short)} قدمًا`, da: `تقريبا ${Math.round(feet.long)} على ${Math.round(feet.short)} قدم` })}</p>
                      <input id="ks-size" type="range" min={p.min} max={p.max} step={5} value={size} onChange={(ev) => patch({ size: Number(ev.target.value) })} />
                      <div className="ks-scale ks-mono"><span>{p.min}</span><span>{sqft(i, p.max)}</span></div>
                      <div className="ks-chips">
                        {([[{ en: "Small", fr: "Petite", ar: "صغيرة", da: "صغيرة" }, Math.round((p.min + (p.max - p.min) * 0.1) / 5) * 5], [{ en: "Typical", fr: "Courante", ar: "معتادة", da: "عادية" }, typical(kind)], [{ en: "Large", fr: "Grande", ar: "كبيرة", da: "كبيرة" }, Math.round((p.min + (p.max - p.min) * 0.6) / 5) * 5]] as [{ en: string; fr: string; ar: string; da: string }, number][]).map(([label, v]) => (
                          <button key={label.en} type="button" aria-pressed={size === v} onClick={() => patch({ size: v })}>{t(label)}<span className="ks-mono">{v}</span></button>
                        ))}
                      </div>
                      <p className="ks-hint">{t({ en: "A guess is fine. We measure to the inch at the site visit.", fr: "Une approximation suffit. Nous mesurons au centimètre près lors de la visite.", ar: "التخمين يكفي. سنقيس بدقة في الزيارة الميدانية.", da: "التخمين كافي. غادي نقيسو بالضبط ف الزيارة." })}</p>
                    </div>
                  </div>
                )}
                {n === 2 && (
                  <div className="ks-finishes">
                    {FINISH.map((x) => (
                      <button key={x.id} type="button" aria-pressed={finish === x.id} onClick={() => patch({ finish: x.id, step: 3 })}>
                        <strong>{t(x.name)}</strong><span className="ks-mono" dir="ltr">× {x.mult.toFixed(2)}</span>
                        <span className="ks-finish-note">{t(x.note)}</span>
                        <span className="ks-finish-bar" aria-hidden="true"><i style={{ width: `${(x.mult / 2.1) * 100}%` }} /></span>
                        <span className="ks-mono ks-finish-mid">{t({ en: "around", fr: "environ", ar: "نحو", da: "تقريبا" })} {money(i, estimate(kind, size, x.id, extras).mid)}</span>
                      </button>
                    ))}
                  </div>
                )}
                {n === 3 && (
                  <div className="ks-extras">
                    {p.extras.map(([id, label, cost]) => (
                      <label key={id} className="ks-extra">
                        <input type="checkbox" checked={extras.includes(id)} onChange={() => toggle(id)} />
                        <span>{t(label)}</span><span className="ks-mono">{signed(i, cost)}</span>
                      </label>
                    ))}
                    <p className="ks-hint">{t({ en: "Something else in mind? Say so at the site visit and it goes on the quote as its own line.", fr: "Autre chose en tête ? Dites-le lors de la visite et cela figurera au devis sur une ligne à part.", ar: "تفكّر في شيء آخر؟ قل ذلك في الزيارة الميدانية وسيُضاف إلى عرض السعر كبند مستقل.", da: "عندك شي حاجة أخرى ف بالك؟ قولها ف الزيارة وتدخل ف الدوفي ف سطر بوحدها." })}</p>
                  </div>
                )}
                {n < 3 && n > 0 && <button className="ks-btn ks-btn-ghost ks-btn-sm ks-step-next" type="button" onClick={() => patch({ step: n + 1 })}>{t({ en: `Next: ${t(STEPS[n + 1]).toLowerCase()}`, fr: `Suivant : ${t(STEPS[n + 1]).toLowerCase()}`, ar: `التالي: ${t(STEPS[n + 1])}`, da: `من بعد: ${t(STEPS[n + 1])}` })}</button>}
              </div>
            </li>
          ))}
        </ol>
          <div className="ks-est-actions">
            <button className="ks-btn" type="button" onClick={() => save(true)}>{book}</button>
            <button className="ks-btn ks-btn-ghost" type="button" onClick={() => save(false)} disabled={!!saved}>{saved ? t({ en: "Saved to My projects", fr: "Enregistrée dans Mes projets", ar: "حُفظ في مشاريعي", da: "تحفظ ف المشاريع ديالي" }) : t({ en: "Save this estimate", fr: "Enregistrer cette estimation", ar: "احفظ هذا التقدير", da: "حفظ هاد التقدير" })}</button>
          </div>
          {saved && <p className="ks-hint"><Link href={`${BASE}/my-projects`}>{t({ en: "Compare your saved estimates", fr: "Comparer vos estimations enregistrées", ar: "قارن تقديراتك المحفوظة", da: "قارن التقديرات اللي حفظتي" })}</Link></p>}
          <p className="ks-fine">{t({
            en: `Your choices travel with you to the booking. Denver metro pricing, updated quarterly. The fixed quote follows the site visit and never moves more than 5% without a change order you sign. For this job that is ${usd(i, e.mid * 0.05)}.`,
            fr: `Vos choix vous suivent jusqu’à la réservation. Tarifs de l’agglomération de Denver, mis à jour chaque trimestre. Le devis ferme suit la visite et ne bouge jamais de plus de 5 % sans un avenant que vous signez. Pour ce chantier, cela fait ${usd(i, e.mid * 0.05)}.`,
            ar: `تنتقل اختياراتك معك إلى الحجز. أسعار منطقة دنفر، تُحدَّث كل ثلاثة أشهر. يأتي عرض السعر الثابت بعد الزيارة الميدانية ولا يتغيّر أبدًا بأكثر من 5% دون أمر تغيير توقّعه. وفي هذا العمل يساوي ذلك ${usd(i, e.mid * 0.05)}.`,
            da: `الاختيارات ديالك كيمشيو معاك للحجز. أثمنة دنڤر والنواحي، كيتجددو كل تلت شهور. الدوفي الثابت كيجي من بعد الزيارة وعمرو ما كيتحرك كثر من 5% بلا ورقة تبديل كتسينيها. ف هاد الخدمة هادشي هو ${usd(i, e.mid * 0.05)}.`,
          })}</p>
        </div>

        <div className="ks-breakdown">
          <section aria-labelledby="ks-lines-h">
            <p className="ks-mono ks-break-h" id="ks-lines-h">{t({ en: "Where the money goes", fr: "Où va l’argent", ar: "أين يذهب المال", da: "فين كيمشيو الفلوس" })}</p>
            <ul className="ks-lines">
              {lines.map(([label, amount, extra]) => (
                <li key={label} data-extra={extra || undefined}><span>{label}</span><span className="ks-bar" aria-hidden="true"><i style={{ width: `${(amount / top) * 100}%` }} /></span><span className="ks-mono">{money(i, amount)}</span></li>
              ))}
              <li className="ks-lines-total"><span>{t({ en: "Midpoint", fr: "Valeur médiane", ar: "القيمة الوسطى", da: "الوسط" })}</span><span /><span className="ks-mono">{money(i, e.mid)}</span></li>
            </ul>
          </section>
          <section aria-labelledby="ks-moves-h">
            <p className="ks-mono ks-break-h" id="ks-moves-h">{t({ en: "What moves the number", fr: "Ce qui fait bouger le chiffre", ar: "ما الذي يغيّر الرقم", da: "شنو كيحرك الرقم" })} <span>{t({ en: "tap a row to apply it", fr: "touchez une ligne pour l’appliquer", ar: "اضغط على سطر لتطبيقه", da: "كليكي على سطر باش تطبقو" })}</span></p>
            <ul className="ks-moves">
              {moves.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={m.go} aria-label={t({ en: `${m.label}: ${m.d < 0 ? "saves" : "adds"} ${money(i, Math.abs(m.d))}. Apply.`, fr: `${m.label} : ${m.d < 0 ? "économise" : "ajoute"} ${money(i, Math.abs(m.d))}. Appliquer.`, ar: `${m.label}: ${m.d < 0 ? "يوفّر" : "يضيف"} ${money(i, Math.abs(m.d))}. طبّق.`, da: `${m.label}: ${m.d < 0 ? "كيوفر" : "كيزيد"} ${money(i, Math.abs(m.d))}. طبّق.` })}>
                    <span>{m.label}</span>
                    <span className="ks-move-bar" data-dir={m.d < 0 ? "down" : "up"} aria-hidden="true"><i style={{ width: `${(Math.abs(m.d) / reach) * 50}%` }} /></span>
                    <span className="ks-mono">{signed(i, m.d)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

/** "→" in English, "←" in Arabic: for links that lead on. */
export function Arrow() {
  const i = useI18n();
  return <>{arrow(i)}</>;
}
