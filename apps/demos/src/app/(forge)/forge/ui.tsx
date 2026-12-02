"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { splitPath } from "@/kit/i18n/core";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import {
  ADDRESS, BASE, CAP, CLASSES, EMAIL, HOURS, HOUR_GROUP, KIND_LABEL, LATE_CANCEL_HOURS, PHONE, W, arrow, classById, clock, coachById, fmt, iso, leftN, leftOf, planById, spotsLeft, startsAt, usd,
  type Account, type Booking, type HourGroup, type PR, type Session,
} from "./data";
import { I18N } from "./i18n";

export function useNow() {
  const [now, setNow] = useState<{ today: string; ms: number } | null>(null);
  useEffect(() => { setNow({ today: iso(new Date()), ms: Date.now() }); }, []);
  return now;
}

/** Membership, bookings and the rules that connect them. Notes come back in the page's language. */
export function useForge() {
  const { t } = useI18n();
  const [account, setAccount] = useDemoStore<Account | null>("fg-account", null);
  const [bookings, setBookings] = useDemoStore<Booking[]>("fg-bookings", []);
  const [prs, setPrs] = useDemoStore<PR[]>("fg-prs", []);
  const month = iso(new Date()).slice(0, 7);
  const plan = account?.plan ? planById(account.plan) : null;
  const memberUsed = bookings.filter((b) => b.kind === "member" && (b.status === "booked" || b.status === "late") && b.session.slice(0, 7) === month).length;
  const isMember = !!plan?.recurring;

  function kindFor(s: Session): { kind: Booking["kind"]; note: string } {
    if (isMember && account && !(account.frozenUntil && s.date < account.frozenUntil)) {
      if (plan?.classes && memberUsed >= plan.classes) return { kind: "dropin", note: t({ en: `You've used your ${plan.classes} classes this month, so this one is a $25 drop-in, paid at the desk.`, fr: `Vous avez utilisé vos ${plan.classes} cours du mois : celui-ci est une séance à l’unité de 25 $, à régler à l’accueil.`, ar: `استخدمت حصصك الـ${plan.classes} هذا الشهر، لذا تُحتسب هذه حصة منفردة بـ25 دولارًا تُدفع عند الاستقبال.`, da: `ستعملتي ${plan.classes} ديال الحصص ديالك هاد الشهر، داكشي علاش هادي حصة بوحدها بـ25 دولار، تخلصها ف الاستقبال.` }) };
      return { kind: "member", note: "" };
    }
    if (account && account.packLeft > 0) return { kind: "pack", note: t({ en: `Uses one class from your pack (${account.packLeft} left).`, fr: `Utilise un cours de votre carnet (${account.packLeft} restants).`, ar: `تستهلك حصة من باقتك (متبقٍّ ${account.packLeft}).`, da: `كتاخد حصة من الباقة ديالك (باقي ${account.packLeft}).` }) };
    if (!account || !account.trialUsed) return { kind: "trial", note: t({ en: "Your first class is free.", fr: "Votre premier cours est offert.", ar: "حصتك الأولى مجانية.", da: "أول حصة ديالك بلاش." }) };
    return { kind: "dropin", note: t({ en: "Drop-in: $25, paid at the desk.", fr: "Séance à l’unité : 25 $, à régler à l’accueil.", ar: "حصة منفردة: 25 دولارًا تُدفع عند الاستقبال.", da: "حصة بوحدها: 25 دولار، تخلصها ف الاستقبال." }) };
  }

  function book(s: Session, details?: { name: string; email: string; phone?: string }) {
    if (bookings.some((b) => b.session === s.id && (b.status === "booked" || b.status === "waitlist"))) return null;
    const { kind } = kindFor(s);
    if (!account && details) setAccount({ name: details.name, email: details.email, phone: details.phone ?? "", plan: null, since: iso(new Date()), renews: null, packLeft: 0, trialUsed: false, frozenUntil: null, cancelOn: null });
    const full = spotsLeft(s, bookings) <= 0;
    const position = full ? 1 + Math.floor((s.taken * 7) % 3) + bookings.filter((b) => b.session === s.id && b.status === "waitlist").length : undefined;
    const b: Booking = { id: uid(), session: s.id, status: full ? "waitlist" : "booked", kind, createdAt: Date.now(), position };
    setBookings((l) => [...l, b]);
    if (!full) {
      if (kind === "trial") setAccount((a) => (a ? { ...a, trialUsed: true } : { name: details?.name ?? "", email: details?.email ?? "", phone: details?.phone ?? "", plan: null, since: iso(new Date()), renews: null, packLeft: 0, trialUsed: true, frozenUntil: null, cancelOn: null }));
      if (kind === "pack") setAccount((a) => (a ? { ...a, packLeft: a.packLeft - 1 } : a));
    }
    return b;
  }

  function cancel(b: Booking) {
    const s = { date: b.session.split("_")[0], time: b.session.split("_")[1] };
    const late = b.status === "booked" && startsAt(s) - Date.now() < LATE_CANCEL_HOURS * 36e5;
    setBookings((l) => l.map((x) => (x.id === b.id ? { ...x, status: b.status === "waitlist" ? "cancelled" : late ? "late" : "cancelled" } : x)));
    if (!late && b.status === "booked") {
      if (b.kind === "trial") setAccount((a) => (a ? { ...a, trialUsed: false } : a));
      if (b.kind === "pack") setAccount((a) => (a ? { ...a, packLeft: a.packLeft + 1 } : a));
    }
    return late;
  }

  return { account, setAccount, bookings, setBookings, prs, setPrs, plan, isMember, memberUsed, kindFor, book, cancel };
}

export function Header() {
  const { t } = useI18n();
  const { account, plan } = useForge();
  const nav = [
    { href: `${BASE}/schedule`, label: t(W.schedule) },
    { href: `${BASE}/classes`, label: t(W.classes) },
    { href: `${BASE}/coaches`, label: t(W.coaches) },
    { href: `${BASE}/membership`, label: t(W.membership) },
    { href: `${BASE}/visit`, label: t(W.visit) },
  ];
  return (
    <header className="fg-top">
      <Link href={BASE} className="fg-logo" dir="ltr" aria-label={t({ en: "Forge Fitness, home", fr: "Forge Fitness, accueil", ar: "Forge Fitness، الرئيسية", da: "Forge Fitness، الرئيسية" })}>FORGE<span>/</span>FITNESS</Link>
      <NavLinks links={nav} className="fg-nav" />
      {account ? (
        <Link className="fg-member" href={`${BASE}/account`}>{plan ? t(plan.name) : t(W.myForge)}</Link>
      ) : (
        <Link className="fg-btn fg-btn-sm fg-top-cta" href={`${BASE}/trial`}>{t(W.firstFree)}</Link>
      )}
      <MobileMenu links={[{ href: BASE, label: t(W.home) }, ...nav, { href: `${BASE}/trial`, label: t(W.trial) }, { href: `${BASE}/account`, label: t(W.myForge) }]} cta={<Link className="fg-btn" href={`${BASE}/membership`}>{t(W.join)}</Link>} />
    </header>
  );
}

/** Pages that already end on a booking step, or are about the paperwork, skip the closing band. */
const NO_BAND = ["", "/trial", "/join", "/account", "/privacy", "/terms"];

export function Footer() {
  const i = useI18n();
  const { t } = i;
  const groups: HourGroup[] = ["Classes", "Open gym", "Front desk"];
  const path = splitPath(I18N, usePathname() ?? BASE).path.replace(BASE, "").replace(/\/$/, "");
  const onVisit = path === "/visit";
  const a = arrow(i);
  return (
    <>
      {!NO_BAND.includes(path) && (
        <section className="fg-close fg-band" aria-labelledby="h-band">
          <h2 id="h-band">{t({ en: <>FIRST CLASS<br />IS ON US.</>, fr: <>LE PREMIER COURS<br />EST OFFERT.</>, ar: <>الحصة الأولى<br />علينا.</>, da: <>أول حصة<br />علينا.</> })}</h2>
          <div className="fg-close-side">
            <p>{t({ en: "Any Barbell Basics, Engine 30, Kettlebell Flow or Unlock class this week. No card, and a coach sets you up.", fr: "N’importe quel cours Barbell Basics, Engine 30, Kettlebell Flow ou Unlock cette semaine. Sans carte, et un coach vous installe.", ar: "أي حصة Barbell Basics أو Engine 30 أو Kettlebell Flow أو Unlock هذا الأسبوع. دون بطاقة، ويجهّزك مدرّب.", da: "أي حصة Barbell Basics، Engine 30، Kettlebell Flow ولا Unlock هاد السيمانة. بلا كارطة، والكوتش كيوجدك." })}</p>
            <div className="fg-cta">
              <Link className="fg-btn fg-btn-dark" href={`${BASE}/trial`}>{t(W.pickFree)}<span className="fg-arr" aria-hidden="true">{a}</span></Link>
              {!onVisit && <Link className="fg-btn fg-btn-line" href={`${BASE}/visit`}>{t(W.hours)}</Link>}
            </div>
          </div>
        </section>
      )}
      <section className="fg-prefoot" aria-label={onVisit ? undefined : t({ en: "Hours and address", fr: "Horaires et adresse", ar: "المواعيد والعنوان", da: "الأوقات والعنوان" })} data-short={onVisit || undefined}>
        {!onVisit && (
          <div className="fg-prefoot-in">
            <div className="fg-prefoot-where">
              <p className="fg-k">{t({ en: "Find us", fr: "Nous trouver", ar: "أين تجدنا", da: "فين تلقانا" })}</p>
              <p className="fg-prefoot-addr" dir="ltr">410 Mill Street<br />East Austin, TX 78702</p>
              <p className="fg-prefoot-note">{t({ en: "Free parking behind the building. Bike racks at the door. Bus stop on East 7th.", fr: "Parking gratuit derrière le bâtiment. Arceaux à vélos à l’entrée. Arrêt de bus sur East 7th.", ar: "موقف مجاني خلف المبنى. حوامل للدراجات عند الباب. موقف الحافلات في شارع East 7th.", da: "باركينگ بلاش مور البني. بلايص البشكليطات حدا الباب. محطة الطوبيس ف East 7th." })}</p>
              <Link className="fg-link" href={`${BASE}/visit`}>{t(W.hours)} <span aria-hidden="true">{a}</span></Link>
            </div>
            {groups.map((g) => (
              <dl key={g} className="fg-prefoot-hours">
                <dt className="fg-k">{t(HOUR_GROUP[g])}</dt>
                {HOURS.filter((h) => h[0] === g).map((h) => <dd key={h[1].en}><span>{t(h[1])}</span><b>{t(h[2])}</b></dd>)}
              </dl>
            ))}
          </div>
        )}
        <p className="fg-wordmark" aria-hidden="true" dir="ltr">FORGE<span>/</span>FITNESS</p>
      </section>
      <SiteFooter
        brand={<span dir="ltr">FORGE<span style={{ color: "var(--hazard)" }}>/</span>FITNESS</span>}
        tagline={t({ en: "Coached small-group strength and conditioning in East Austin. Twelve people per class, four coaches, open gym from 5am.", fr: "Force et conditionnement coachés en petits groupes à East Austin. Douze personnes par cours, quatre coachs, accès libre dès 5 h.", ar: "تدريب القوة واللياقة في مجموعات صغيرة بإشراف مدرّبين في شرق أوستن. اثنا عشر شخصًا في كل حصة، وأربعة مدرّبين، وصالة مفتوحة من الخامسة صباحًا.", da: "تدريب القوة واللياقة ف مجموعات صغار مع كوتش ف شرق أوستن. تناش واحد ف كل حصة، ربعة ديال الكوتشات، والصالة حرة من 5 ديال الصباح." })}
        contact={<><bdi dir="ltr">{ADDRESS}</bdi><br /><a href="tel:+15125550177" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
        columns={[
          { title: t({ en: "Train", fr: "S’entraîner", ar: "تدرّب", da: "تدرب" }), links: [{ href: `${BASE}/schedule`, label: t(W.schedule) }, ...CLASSES.map((c) => ({ href: `${BASE}/classes/${c.slug}`, label: c.name }))] },
          { title: t({ en: "Join", fr: "Adhérer", ar: "انضم", da: "دخل" }), links: [{ href: `${BASE}/trial`, label: t(W.trial) }, { href: `${BASE}/membership`, label: t(W.membership) }, { href: `${BASE}/join`, label: t({ en: "Join online", fr: "Adhérer en ligne", ar: "انضم أونلاين", da: "تسجل أونلاين" }) }, { href: `${BASE}/account`, label: t(W.myForge) }, { href: `${BASE}/account#log`, label: t({ en: "Lift log", fr: "Carnet de charges", ar: "سجل الرفعات", da: "السجل ديال الرفعات" }) }] },
          { title: t({ en: "Gym", fr: "Salle", ar: "الصالة", da: "الصالة" }), links: [{ href: `${BASE}/coaches`, label: t(W.coaches) }, { href: `${BASE}/visit`, label: t({ en: "Hours & directions", fr: "Horaires et accès", ar: "المواعيد والطريق", da: "الأوقات والطريق" }) }, { href: `${BASE}/visit#faq`, label: t({ en: "FAQ", fr: "FAQ", ar: "الأسئلة الشائعة", da: "الأسئلة" }) }, { href: `${BASE}/#max`, label: t({ en: "Max calculator", fr: "Calculateur de max", ar: "حاسبة الحد الأقصى", da: "الحاسبة ديال الماكس" }) }] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms & waiver", fr: "Conditions et décharge", ar: "الشروط وإخلاء المسؤولية", da: "الشروط والإبراء" }) }]}
        note="Forge Fitness"
      />
    </>
  );
}

export function Intensity({ n }: { n: number }) {
  const { t } = useI18n();
  return <span className="fg-intensity" role="img" aria-label={t({ en: `Intensity ${n} of 5`, fr: `Intensité ${n} sur 5`, ar: `الشدّة ${n} من 5`, da: `الشدة ${n} من 5` })}>{[1, 2, 3, 4, 5].map((k) => <i key={k} data-on={k <= n || undefined} />)}</span>;
}

/** Twelve ticks, one per spot. Filled ticks are taken. */
export function Cap({ taken }: { taken: number }) {
  return <span className="fg-cap" style={{ ["--n" as string]: Math.max(0, Math.min(CAP, taken)) }} aria-hidden="true" />;
}

/** Booking state for one session: who has it, how many spots are left and the first-class-free details step. */
export function useSessionBooking(s: Session) {
  const i = useI18n();
  const { t } = i;
  const f = useForge();
  const now = useNow();
  const [ask, setAsk] = useState(false);
  const [d, setD] = useState({ name: "", email: "" });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const c = classById(s.classId)!;
  const coach = coachById(s.coach)!;
  const mine = f.bookings.find((b) => b.session === s.id && (b.status === "booked" || b.status === "waitlist"));
  const left = spotsLeft(s, f.bookings);
  const past = now ? startsAt(s) < now.ms : false;
  const { note } = f.kindFor(s);

  function go() {
    if (!f.account && !ask) { setAsk(true); return; }
    if (!f.account) {
      if (!d.name.trim()) return setErr(t({ en: "Add your name.", fr: "Indiquez votre nom.", ar: "أضف اسمك.", da: "زيد السمية ديالك." }));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return setErr(t({ en: "Add a valid email.", fr: "Indiquez un e-mail valide.", ar: "أضف بريدًا إلكترونيًا صحيحًا.", da: "زيد إيميل صحيح." }));
    }
    const b = f.book(s, f.account ? undefined : d);
    if (b) setMsg(b.status === "waitlist" ? t({ en: `You're #${b.position} on the waitlist. We'll email you if a spot opens.`, fr: `Vous êtes n° ${b.position} sur la liste d’attente. Nous vous écrirons si une place se libère.`, ar: `ترتيبك ${b.position} في قائمة الانتظار. سنراسلك إن تحرّر مكان.`, da: `نتا رقم ${b.position} ف لائحة الانتظار. غادي نصيفطو ليك إيميل إلا تخوات شي بلاصة.` })
      : b.kind === "trial" ? t({ en: "Booked: your free class. Arrive ten minutes early.", fr: "Réservé : votre cours offert. Arrivez dix minutes en avance.", ar: "تم الحجز: حصتك المجانية. احضر قبل عشر دقائق.", da: "تحجزات: الحصة ديالك اللي بلاش. جي عشر دقايق قبل." })
      : b.kind === "dropin" ? t({ en: "Booked. Pay $25 at the desk.", fr: "Réservé. Réglez 25 $ à l’accueil.", ar: "تم الحجز. ادفع 25 دولارًا عند الاستقبال.", da: "تحجزات. خلص 25 دولار ف الاستقبال." })
      : t({ en: "Booked. See you there.", fr: "Réservé. À bientôt.", ar: "تم الحجز. نراك هناك.", da: "تحجزات. نتشافو تما." }));
    setAsk(false); setErr("");
  }
  function cancel() {
    if (!mine) return;
    const late = f.cancel(mine);
    setMsg(late ? t({ en: `Cancelled within ${LATE_CANCEL_HOURS} hours, so this one counts as used.`, fr: `Annulé moins de ${LATE_CANCEL_HOURS} heures avant : ce cours est décompté.`, ar: "أُلغيت قبل أقل من ساعتين، لذا تُحتسب مستخدمة.", da: "تلغات قبل أقل من جوج سوايع، داكشي علاش كتتحسب." })
      : mine.status === "waitlist" ? t({ en: "Left the waitlist.", fr: "Vous avez quitté la liste d’attente.", ar: "غادرت قائمة الانتظار.", da: "خرجتي من لائحة الانتظار." })
      : t({ en: "Cancelled. No charge.", fr: "Annulé. Sans frais.", ar: "أُلغيت. دون رسوم.", da: "تلغات. بلا خلاص." }));
  }
  const cta = left <= 0 ? t({ en: "Join waitlist", fr: "Liste d’attente", ar: "انضم إلى قائمة الانتظار", da: "دخل للائحة الانتظار" }) : f.account ? t(W.book) : t(W.bookFree);
  const spots = past ? t(W.finished) : left <= 0 ? t(W.full) : leftOf(i, left);
  return { c, coach, mine, left, past, note, ask, setAsk, d, setD, err, msg, go, cancel, cta, spots, hasAccount: !!f.account };
}

/** One class as a row or card, with booking, waitlist and the first-class-free details form. */
export function SessionCard({ s, showDate }: { s: Session; showDate?: boolean }) {
  const i = useI18n();
  const { t } = i;
  const b = useSessionBooking(s);
  const { c, coach, mine, left, past } = b;
  return (
    <article className="fg-class" data-tone={c.tone} data-on={mine?.status === "booked" || undefined} data-past={past || undefined}>
      <p className="fg-time">{showDate && <span>{fmt(i, s.date)} </span>}{clock(i, s.time)}</p>
      <div className="fg-class-what">
        <p className="fg-name"><Link href={`${BASE}/classes/${c.slug}`}>{c.name}</Link></p>
        <p className="fg-meta"><Link href={`${BASE}/coaches/${coach.slug}`}>{t(coach.first)}</Link> · {t({ en: `${c.mins} min`, fr: `${c.mins} min`, ar: `${c.mins} دقيقة`, da: `${c.mins} دقيقة` })} · <span className="fg-sr">{t(KIND_LABEL[c.kind])} · </span>{past ? t(W.finished) : left <= 0 ? t(W.full) : left <= 3 ? <b className="fg-low">{leftN(i, left)}</b> : leftOf(i, left)}</p>
        {!past && <Cap taken={CAP - left} />}
      </div>
      {!past && (
        mine ? (
          <div className="fg-mine-row">
            <span className="fg-booked">{mine.status === "waitlist" ? t({ en: `Waitlist #${mine.position}`, fr: `Attente n° ${mine.position}`, ar: `الانتظار رقم ${mine.position}`, da: `الانتظار رقم ${mine.position}` }) : t(W.booked)}</span>
            <button type="button" onClick={b.cancel}>{mine.status === "waitlist" ? t(W.leave) : t(W.cancel)}</button>
          </div>
        ) : b.ask ? (
          <div className="fg-ask">
            <p>{t(W.firstFreeLine)}</p>
            <label className="fg-sr" htmlFor={`n-${s.id}`}>{t(W.name)}</label><input id={`n-${s.id}`} placeholder={t(W.name)} autoComplete="name" value={b.d.name} onChange={(e) => b.setD({ ...b.d, name: e.target.value })} />
            <label className="fg-sr" htmlFor={`e-${s.id}`}>{t(W.email)}</label><input id={`e-${s.id}`} placeholder={t(W.email)} type="email" autoComplete="email" value={b.d.email} onChange={(e) => b.setD({ ...b.d, email: e.target.value })} />
            {b.err && <p className="fg-err">{b.err}</p>}
            <div className="fg-ask-row"><button type="button" className="fg-go" onClick={b.go}>{t(W.bookFreeClass)}</button><button type="button" onClick={() => b.setAsk(false)}>{t(W.cancel)}</button></div>
          </div>
        ) : (
          <button type="button" className="fg-book" onClick={b.go} title={b.note || undefined}>{b.cta}</button>
        )
      )}
      {b.msg && <p className="fg-msg" role="status">{b.msg}</p>}
    </article>
  );
}

