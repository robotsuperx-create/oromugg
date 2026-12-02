"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { MobileMenu, NavLinks } from "@/kit/chrome";
import { KIT, type Tx } from "@/kit/i18n/core";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import {
  ADDRESS, BASE, EMAIL, HOUSE_HOURS, IMG_SIZE, PHONE, POLICIES, ROOMS, addDays, adultsTx, childrenTx, fmt, iso, minStayProblem, nightList, nightPrice, nightsTx, parse, unitsLeft,
  type Booking, type Room,
} from "./data";
import { L } from "./copy";

export type Search = { from: string; to: string; adults: number; children: number };

export function useBookings() { return useDemoStore<Booking[]>("ah-bookings", []); }
export function useSearch() { return useDemoStore<Search | null>("ah-search", null); }

/** Today's date, known only after mount so server and client render the same markup. */
export function useToday() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => { setT(iso(new Date())); }, []);
  return t;
}

/** Copy, dollars and dates in the page's language, with Western digits. */
export function useFmt() {
  const i = useI18n();
  const loc = i.lang === "en" ? "en-US" : i.locale;
  return {
    ...i,
    usd: (n: number) => i.money(Math.round(n), "USD", { maximumFractionDigits: 0 }),
    d: (s: string, o?: Intl.DateTimeFormatOptions) => fmt(s, o, loc),
    loc,
  };
}

export function Logo() {
  return (
    <Link href={BASE} className="ah-logo" dir="ltr">
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M16 3 L26 17 H20 L27 27 H5 L12 17 H6 Z" fill="currentColor" /><rect x="15" y="27" width="2" height="3" fill="currentColor" /></svg>
      The Alder House
    </Link>
  );
}

const NAV: [string, Tx][] = [
  [`${BASE}/rooms`, L.rooms],
  [`${BASE}/dining`, L.dining],
  [`${BASE}/experiences`, L.experiences],
  [`${BASE}/offers`, L.offers],
  [`${BASE}/gatherings`, L.gatherings],
  [`${BASE}/the-house`, L.theHouse],
];

export function Header() {
  const { t } = useI18n();
  const [bookings] = useBookings();
  const today = useToday();
  const upcoming = today ? bookings.filter((b) => b.status === "confirmed" && b.to >= today).length : 0;
  const nav = NAV.map(([href, label]) => ({ href, label: t(label) }));
  return (
    <header className="ah-top">
      <Logo />
      <NavLinks links={nav} className="ah-nav" />
      <Link href={`${BASE}/my-stays`} className="ah-mystays" aria-label={upcoming ? t({ en: `My stays, ${upcoming} upcoming`, fr: `Mes séjours, ${upcoming} à venir`, ar: `إقاماتي، ${upcoming} قادمة`, da: `الإقامات ديالي، ${upcoming} جايين` }) : t(L.myStays)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20V9l8-5 8 5v11h-5v-6H9v6Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
        <span>{t(L.myStays)}</span>{upcoming > 0 && <b>{upcoming}</b>}
      </Link>
      <Link href={`${BASE}/book`} className="ah-btn ah-btn-sm ah-top-book">{t(L.book)}</Link>
      <MobileMenu
        links={[{ href: BASE, label: t(L.home) }, ...nav, { href: `${BASE}/my-stays`, label: t(L.myStays) }, { href: `${BASE}/getting-here`, label: t(L.gettingHere) }, { href: `${BASE}/gift-cards`, label: t(L.giftCards) }, { href: `${BASE}/contact`, label: t(L.contact) }]}
        cta={<Link className="ah-btn" href={`${BASE}/book`}>{t(L.book)}</Link>}
      />
    </header>
  );
}

const FOOT_COLS: { title: Tx; links: [string, Tx][] }[] = [
  { title: { en: "Stay", fr: "Séjourner", ar: "الإقامة", da: "الإقامة" }, links: [[`${BASE}/rooms`, { en: "Rooms & suites", fr: "Chambres et suites", ar: "الغرف والأجنحة", da: "البيوت والأجنحة" }], [`${BASE}/book`, L.book], [`${BASE}/offers`, L.offers], [`${BASE}/my-stays`, { en: "Manage a booking", fr: "Gérer une réservation", ar: "إدارة حجز", da: "تسيير الحجز" }], [`${BASE}/gift-cards`, L.giftCards]] },
  { title: L.theHouse, links: [[`${BASE}/dining`, L.dining], [`${BASE}/experiences`, L.experiences], [`${BASE}/gatherings`, { en: "Weddings & gatherings", fr: "Mariages et réceptions", ar: "الأعراس والتجمعات", da: "العراسات واللمّات" }], [`${BASE}/the-house`, { en: "Our story", fr: "Notre histoire", ar: "قصتنا", da: "الحكاية ديالنا" }], [`${BASE}/the-house#accessibility`, { en: "Accessibility", fr: "Accessibilité", ar: "تسهيلات الوصول", da: "الولوجية" }]] },
  { title: { en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }, links: [[`${BASE}/getting-here`, L.gettingHere], [`${BASE}/contact#faq`, { en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" }], [`${BASE}/contact`, { en: "Contact the desk", fr: "Contacter la réception", ar: "تواصل مع الاستقبال", da: "تواصل مع الاستقبال" }]] },
];

/** The house's own footer: where it is, the hours it keeps and the few rules it has. */
export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="ah-foot">
      <div className="ah-foot-top">
        <div className="ah-foot-brand">
          <p className="ah-foot-logo" dir="ltr">
            <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M16 3 L26 17 H20 L27 27 H5 L12 17 H6 Z" fill="currentColor" /><rect x="15" y="27" width="2" height="3" fill="currentColor" /></svg>
            The Alder House
          </p>
          <p>{t({ en: "A twelve-room inn on twelve acres at the foot of the Shawangunk Ridge. Breakfast included, no TVs, plenty of books.", fr: "Une auberge de douze chambres sur cinq hectares, au pied de la crête des Shawangunk. Petit-déjeuner compris, pas de télévision, beaucoup de livres.", ar: "نُزُل من اثنتي عشرة غرفة على اثني عشر فدانًا عند سفح سلسلة شاوانغانك. الفطور مشمول، بلا تلفزيونات، وكتب كثيرة.", da: "دار ضيافة فيها طناش ديال البيوت ف طناش ديال الفدان تحت الجبل ديال شاوانغانك. الفطور داخل، بلا تلفازة، والكتب بزاف." })}</p>
          <address>
            <bdi>{ADDRESS}</bdi><br />
            <a href="tel:+18455550148" dir="ltr">{PHONE}</a><br />
            <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
          </address>
        </div>
        <div className="ah-foot-hours">
          <p className="ah-foot-h">{t({ en: "Hours we keep", fr: "Nos horaires", ar: "مواعيدنا", da: "الأوقات ديالنا" })}</p>
          <dl>{HOUSE_HOURS.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl>
        </div>
        <div className="ah-foot-rules">
          <p className="ah-foot-h">{t({ en: "House rules, all of them", fr: "Le règlement, en entier", ar: "قواعد البيت، كلها", da: "القوانين ديال الدار، كاملين" })}</p>
          <ul>{POLICIES.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>
        </div>
        <nav className="ah-foot-cols" aria-label={t({ en: "Footer", fr: "Pied de page", ar: "تذييل الصفحة", da: "التحت ديال الصفحة" })}>
          {FOOT_COLS.map((c) => (
            <div key={c.title.en}>
              <p className="ah-foot-h">{t(c.title)}</p>
              <ul>{c.links.map(([href, label]) => <li key={href + label.en}><Link href={href}>{t(label)}</Link></li>)}</ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="ah-foot-bottom">
        <span>© {year} <bdi>The Alder House</bdi> · {t({ en: "Accord, Ulster County, New York", fr: "Accord, comté d’Ulster, New York", ar: "أكورد، مقاطعة ألستر، نيويورك", da: "أكورد، إقليم ألستر، نيويورك" })}</span>
        <ul><li><Link href={`${BASE}/privacy`}>{t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" })}</Link></li><li><Link href={`${BASE}/terms`}>{t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" })}</Link></li></ul>
        <span>{t(KIT.label)}</span>
      </div>
    </footer>
  );
}

/** A room photograph, optionally cropped to show a detail of the same room. */
export function Photo({ r, crop, at, zoom, eager, className = "ah-photo", sizes = "(max-width: 760px) 92vw, 640px" }: {
  r: Room; crop?: string; at?: string; /** the frame clips its image, so the room's own zoom can be applied */ zoom?: boolean; eager?: boolean; className?: string; sizes?: string;
}) {
  const { t } = useI18n();
  const [w, h] = IMG_SIZE[r.img] ?? [1200, 897];
  const pos = at ?? r.pos;
  const style: React.CSSProperties | undefined = crop
    ? { objectPosition: crop, transform: "scale(1.6)", transformOrigin: crop }
    : pos ? { objectPosition: pos, ...(zoom && r.zoom ? { scale: String(r.zoom), transformOrigin: pos } : {}) } : undefined;
  return (
    <img className={className} src={`/img/alder-house/${r.img}.webp`} alt={t(r.alt)} width={w} height={h}
      srcSet={r.img === "hero" ? "/img/alder-house/hero-900.webp 900w, /img/alder-house/hero.webp 1680w" : undefined} sizes={r.img === "hero" ? sizes : undefined}
      loading={eager ? "eager" : "lazy"} decoding="async" style={style} />
  );
}

/** "Garden room · sleeps 2 · 4 rooms". */
export function useRoomLine() {
  const { t } = useI18n();
  return (r: Room, units: "rooms" | "alike" | "like") => {
    const sleeps = t({ en: `sleeps ${r.sleeps}`, fr: `${r.sleeps} personnes`, ar: `يتسع لـ${r.sleeps}`, da: `كيكفي ${r.sleeps}` });
    const count = r.units === 1
      ? t({ en: "one of a kind", fr: "unique", ar: "فريد من نوعه", da: "واحد ف نوعو" })
      : units === "rooms" ? t({ en: `${r.units} rooms`, fr: `${r.units} chambres`, ar: `${r.units} غرف`, da: `${r.units} بيوت` })
        : units === "alike" ? t({ en: `${r.units} alike`, fr: `${r.units} identiques`, ar: `${r.units} متماثلة`, da: `${r.units} بحال بحال` })
          : t({ en: `${r.units} rooms like this`, fr: `${r.units} chambres de ce type`, ar: `${r.units} غرف من هذا النوع`, da: `${r.units} بيوت بحال هادي` });
    return { sleeps, count };
  };
}

export function RoomCard({ r, priceLine, href }: { r: Room; priceLine?: React.ReactNode; href?: string }) {
  const { t, usd } = useFmt();
  const line = useRoomLine()(r, "rooms");
  return (
    <article className="ah-roomcard">
      <Link className="ah-card-hit" href={href ?? `${BASE}/rooms/${r.slug}`} aria-label={`${r.name}, ${t(r.kind)}`} />
      <div className="ah-roomcard-img"><Photo r={r} zoom /></div>
      <div className="ah-roomcard-body">
        <p className="ah-eyebrow">{t(r.kind)} · {line.sleeps} · {line.count}</p>
        <h3><bdi>{r.name}</bdi></h3>
        <p>{t(r.short)}</p>
        <p className="ah-roomcard-price">{priceLine ?? t({ en: <>From <b>{usd(r.rate)}</b> a night, breakfast included</>, fr: <>À partir de <b>{usd(r.rate)}</b> la nuit, petit-déjeuner compris</>, ar: <>ابتداءً من <b>{usd(r.rate)}</b> لليلة، مع الفطور</>, da: <>من <b>{usd(r.rate)}</b> لليلة، والفطور داخل</> })}</p>
      </div>
    </article>
  );
}

/* ---------- date range calendar ---------- */

function monthDays(year: number, month: number) {
  const first = new Date(year, month, 1, 12);
  const days: (string | null)[] = Array.from({ length: first.getDay() }, () => null);
  const count = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= count; d++) days.push(iso(new Date(year, month, d, 12)));
  return days;
}

/**
 * Pick a check-in and a check-out date. `nightPriceFor` returns the price of a night,
 * or null when the night is full; a full night can still be a check-out day.
 */
export function RangeCalendar({ from, to, onChange, today, nightPriceFor, months = 2, label }: {
  from: string | null; to: string | null; onChange: (from: string | null, to: string | null) => void; today: string;
  nightPriceFor: (night: string) => number | null; months?: number; label?: string;
}) {
  const { t, usd, d: fd, loc, rtl } = useFmt();
  const start = parse(from ?? today);
  const [view, setView] = useState({ y: start.getFullYear(), m: start.getMonth() });
  const [msg, setMsg] = useState("");
  const [hover, setHover] = useState<string | null>(null);
  const max = addDays(today, 365);
  const tt = parse(today);
  const canPrev = view.y > tt.getFullYear() || (view.y === tt.getFullYear() && view.m > tt.getMonth());
  // Sunday first, as the house's calendar always has; short day names from Intl.
  const week = loc.startsWith("en") ? ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] : Array.from({ length: 7 }, (_, k) => new Date(2026, 0, 4 + k, 12).toLocaleDateString(loc, { weekday: "narrow" }));

  function click(day: string) {
    setMsg("");
    const nightOk = nightPriceFor(day) !== null;
    if (!from || to || day <= from) {
      if (!nightOk) { setMsg(t({ en: `${fd(day)} is full. Pick another check-in date.`, fr: `${fd(day)} est complet. Choisissez une autre date d’arrivée.`, ar: `${fd(day)} محجوز بالكامل. اختر تاريخ وصول آخر.`, da: `${fd(day)} عامر. ختار نهار آخر للدخول.` })); return; }
      onChange(day, null);
      return;
    }
    const nights = nightList(from, day);
    const full = nights.find((n) => nightPriceFor(n) === null);
    if (full) {
      setMsg(t({ en: `${fd(full)} is full, so the stay can't run through it.`, fr: `${fd(full)} est complet : le séjour ne peut pas l’inclure.`, ar: `${fd(full)} محجوز بالكامل، فلا يمكن أن تشمله الإقامة.`, da: `${fd(full)} عامر، داكشي علاش الإقامة ما تقدرش تدوز منو.` }));
      if (nightOk) onChange(day, null);
      return;
    }
    const minProblem = minStayProblem(from, day);
    if (minProblem) { setMsg(t(minProblem)); return; }
    onChange(from, day);
  }

  const shown = Array.from({ length: months }, (_, i) => { const dd = new Date(view.y, view.m + i, 1, 12); return { y: dd.getFullYear(), m: dd.getMonth() }; });
  const end = to ?? (from && hover && hover > from ? hover : null);

  return (
    <div className="ah-cal" role="group" aria-label={label ?? t(L.chooseDates)}>
      <div className="ah-cal-nav">
        <button type="button" onClick={() => setView((v) => { const dd = new Date(v.y, v.m - 1, 1); return { y: dd.getFullYear(), m: dd.getMonth() }; })} disabled={!canPrev} aria-label={t({ en: "Previous month", fr: "Mois précédent", ar: "الشهر السابق", da: "الشهر اللي فات" })}>{rtl ? "›" : "‹"}</button>
        <button type="button" onClick={() => setView((v) => { const dd = new Date(v.y, v.m + 1, 1); return { y: dd.getFullYear(), m: dd.getMonth() }; })} aria-label={t({ en: "Next month", fr: "Mois suivant", ar: "الشهر التالي", da: "الشهر الجاي" })}>{rtl ? "‹" : "›"}</button>
      </div>
      <div className="ah-cal-months">
        {shown.map(({ y, m }) => (
          <div key={`${y}-${m}`} className="ah-cal-month">
            <p className="ah-cal-title">{new Date(y, m, 1, 12).toLocaleDateString(loc, { month: "long", year: "numeric" })}</p>
            <div className="ah-cal-grid">
              {week.map((w, k) => <span key={k} className="ah-cal-wd" aria-hidden="true">{w}</span>)}
              {monthDays(y, m).map((day, i) => {
                if (!day) return <span key={`e${i}`} />;
                const past = day < today || day > max;
                const price = past ? null : nightPriceFor(day);
                const inRange = from && end && day > from && day < end;
                const isEnd = day === from || day === end;
                const checkoutOnly = price === null && !past && from && !to && day > from;
                const full = t({ en: "Full", fr: "Complet", ar: "محجوز", da: "عامر" });
                return (
                  <button key={day} type="button" className="ah-cal-day" disabled={past || (price === null && !checkoutOnly)}
                    data-sel={isEnd || undefined} data-range={inRange || undefined} data-full={price === null && !past ? true : undefined}
                    aria-pressed={isEnd} onClick={() => click(day)} onMouseEnter={() => setHover(day)} onMouseLeave={() => setHover(null)}
                    aria-label={`${fd(day, { weekday: "long", month: "long", day: "numeric" })}${past ? "" : price === null ? `, ${full}` : `, ${t({ en: `${usd(price)} a night`, fr: `${usd(price)} la nuit`, ar: `${usd(price)} لليلة`, da: `${usd(price)} لليلة` })}`}`}>
                    <b>{parse(day).getDate()}</b>
                    <small dir="ltr">{past ? "" : price === null ? full : usd(price)}</small>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="ah-cal-msg" role="status">{msg || (from && !to ? t({ en: "Now choose your check-out date.", fr: "Choisissez maintenant votre date de départ.", ar: "اختر الآن تاريخ المغادرة.", da: "دابا ختار النهار ديال الخروج." }) : "")}</p>
    </div>
  );
}

/** Lowest available price across all rooms for a night, or null when the whole house is full. */
export function useHouseNightPrice(guests: number, ignoreRef?: string) {
  const [bookings] = useBookings();
  return useMemo(() => (night: string) => {
    const prices = ROOMS.filter((r) => r.sleeps >= guests && unitsLeft(r, night, bookings, ignoreRef) > 0).map((r) => nightPrice(r, night));
    return prices.length ? Math.min(...prices) : null;
  }, [bookings, guests, ignoreRef]);
}

export function Stepper({ label, value, min, max, onChange, note }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; note?: string }) {
  const { t } = useI18n();
  return (
    <div className="ah-stepper">
      <span><b>{label}</b>{note && <small>{note}</small>}</span>
      <span className="ah-stepper-ctl">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={t({ en: `Fewer ${label.toLowerCase()}`, fr: `${label} : moins`, ar: `${label}: أقل`, da: `${label}: نقّص` })}>−</button>
        <output aria-live="polite" aria-label={label}>{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={t({ en: `More ${label.toLowerCase()}`, fr: `${label} : plus`, ar: `${label}: أكثر`, da: `${label}: زيد` })}>+</button>
      </span>
    </div>
  );
}

/** The search bar on the home page and the rooms page: dates and guests, then on to booking. */
export function BookingBar({ compact }: { compact?: boolean }) {
  const { t, d: fd, href } = useFmt();
  const today = useToday();
  const router = useRouter();
  const [search, setSearch] = useSearch();
  const [open, setOpen] = useState<null | "dates" | "guests">(null);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const ref = useRef<HTMLFormElement>(null);
  const priceFor = useHouseNightPrice(adults + children);

  useEffect(() => {
    if (!today) return;
    if (search && search.from >= today) { setFrom(search.from); setTo(search.to); setAdults(search.adults); setChildren(search.children); }
  }, [today]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("mousedown", onDown); addEventListener("keydown", onKey);
    return () => { removeEventListener("mousedown", onDown); removeEventListener("keydown", onKey); };
  }, [open]);

  function go(e: React.FormEvent) {
    e.preventDefault();
    if (!from || !to) { setOpen("dates"); return; }
    setSearch({ from, to, adults, children });
    router.push(href(`${BASE}/book?from=${from}&to=${to}&adults=${adults}&children=${children}`));
  }

  const nights = from && to ? nightList(from, to).length : 0;
  const addDate = t({ en: "Add date", fr: "Ajouter", ar: "أضف تاريخًا", da: "زيد التاريخ" });
  return (
    <form ref={ref} className="ah-bar" data-compact={compact || undefined} onSubmit={go}>
      <button type="button" className="ah-bar-field" aria-expanded={open === "dates"} onClick={() => setOpen(open === "dates" ? null : "dates")}>
        <small>{t(L.checkIn)}</small><span>{from ? fd(from) : addDate}</span>
      </button>
      <button type="button" className="ah-bar-field" aria-expanded={open === "dates"} onClick={() => setOpen(open === "dates" ? null : "dates")}>
        <small>{t(L.checkOut)}</small><span>{to ? fd(to) : addDate}</span>
      </button>
      <button type="button" className="ah-bar-field" aria-expanded={open === "guests"} onClick={() => setOpen(open === "guests" ? null : "guests")}>
        <small>{t({ en: "Guests", fr: "Voyageurs", ar: "الضيوف", da: "الضياف" })}</small><span>{t(adultsTx(adults))}{children ? `${t({ en: ", ", fr: ", ", ar: "، ", da: "، " })}${t(childrenTx(children))}` : ""}</span>
      </button>
      <button type="submit" className="ah-btn">{nights ? t({ en: `Check ${t(nightsTx(nights))}`, fr: `Voir ${t(nightsTx(nights))}`, ar: `تحقّق من ${t(nightsTx(nights))}`, da: `شوف ${t(nightsTx(nights))}` }) : t({ en: "Check availability", fr: "Voir les disponibilités", ar: "تحقّق من التوفر", da: "شوف واش كاين البلاصة" })}</button>
      {open === "dates" && today && (
        <div className="ah-pop ah-pop-dates">
          <RangeCalendar from={from} to={to} today={today} nightPriceFor={priceFor} onChange={(f, t2) => { setFrom(f); setTo(t2); if (f && t2) setOpen(null); }} />
          <p className="ah-muted">{t({ en: "Lowest price per night, breakfast included. Friday and Saturday nights are 20% more.", fr: "Prix le plus bas par nuit, petit-déjeuner compris. Les nuits du vendredi et du samedi coûtent 20 % de plus.", ar: "أدنى سعر لليلة، مع الفطور. ليالي الجمعة والسبت أغلى بنسبة 20%.", da: "أرخص ثمن لليلة، والفطور داخل. ليالي الجمعة والسبت غاليين ب 20%." })}</p>
        </div>
      )}
      {open === "guests" && (
        <div className="ah-pop ah-pop-guests">
          <Stepper label={t(L.adults)} value={adults} min={1} max={4} onChange={setAdults} />
          <Stepper label={t(L.children)} note={t(L.ages)} value={children} min={0} max={3} onChange={setChildren} />
          <p className="ah-muted">{t({ en: <>Babies stay free in a cot. Groups of five or more, see <Link href={`${BASE}/gatherings`}>gatherings</Link>.</>, fr: <>Les bébés dorment gratuitement dans un lit à barreaux. Pour cinq personnes ou plus, voir les <Link href={`${BASE}/gatherings`}>réceptions</Link>.</>, ar: <>يبيت الرضّع مجانًا في سرير أطفال. للمجموعات من خمسة أشخاص أو أكثر، راجع <Link href={`${BASE}/gatherings`}>التجمعات</Link>.</>, da: <>البيبيات كيباتو فابور ف ناموسية ديال الدراري. للمجموعات ديال خمسة ولا كثر، شوف <Link href={`${BASE}/gatherings`}>اللمّات</Link>.</> })}</p>
          <button type="button" className="ah-btn ah-btn-ghost" onClick={() => setOpen(null)}>{t({ en: "Done", fr: "Terminé", ar: "تم", da: "صافي" })}</button>
        </div>
      )}
    </form>
  );
}
