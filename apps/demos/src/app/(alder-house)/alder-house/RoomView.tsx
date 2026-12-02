"use client";
import { useMemo, useState } from "react";
import Link from "@/kit/i18n/client";
import { L } from "./copy";
import { BASE, CANCEL_DAYS, NO_EXTRAS, ROOMS, freeCancelUntil, nightPrice, nightsTx, quote, roomById, unitsLeft } from "./data";
import { Photo, RangeCalendar, RoomCard, Stepper, useBookings, useFmt, useRoomLine, useSearch, useToday } from "./ui";

export function RoomView({ id }: { id: string }) {
  const { t, usd, d: fd } = useFmt();
  const r = roomById(id)!;
  const today = useToday();
  const [bookings] = useBookings();
  const [search, setSearch] = useSearch();
  const [shot, setShot] = useState(0);
  const [range, setRange] = useState<{ from: string | null; to: string | null } | null>(null);
  const [adults, setAdults] = useState<number | null>(null);
  const [children, setChildren] = useState<number | null>(null);
  const line = useRoomLine()(r, "like");

  const saved = search && today && search.from >= today ? search : null;
  const from = range ? range.from : saved?.from ?? null;
  const to = range ? range.to : saved?.to ?? null;
  const a = adults ?? Math.min(saved?.adults ?? 2, r.sleeps);
  const c = children ?? Math.min(saved?.children ?? 0, Math.max(0, r.sleeps - a));
  const priceFor = useMemo(() => (night: string) => (unitsLeft(r, night, bookings) > 0 ? nightPrice(r, night) : null), [r, bookings]);
  const valid = from && to && from < to;
  const q = valid ? quote(r, from, to, a + c, NO_EXTRAS, null) : null;
  const crops = [undefined, ...r.crops.slice(1)];
  const others = ROOMS.filter((x) => x.id !== r.id);

  return (
    <>
      <nav className="ah-crumbs-bar" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}><ol className="kit-crumbs"><li><Link href={BASE}>{t(L.home)}</Link></li><li><Link href={`${BASE}/rooms`}>{t(L.rooms)}</Link></li><li><span aria-current="page"><bdi>{r.name}</bdi></span></li></ol></nav>
      <section className="ah-room">
        <div className="ah-gallery">
          <div className="ah-gallery-main"><Photo r={r} crop={crops[shot]} zoom eager /></div>
          <div className="ah-gallery-thumbs" role="group" aria-label={t({ en: "Photos", fr: "Photos", ar: "الصور", da: "التصاور" })}>
            {crops.map((cr, n) => (
              <button key={n} type="button" aria-pressed={shot === n} aria-label={t({ en: `Photo ${n + 1} of ${crops.length}`, fr: `Photo ${n + 1} sur ${crops.length}`, ar: `الصورة ${n + 1} من ${crops.length}`, da: `التصويرة ${n + 1} من ${crops.length}` })} onClick={() => setShot(n)}><Photo r={r} crop={cr} /></button>
            ))}
          </div>
        </div>
        <div className="ah-room-info">
          <p className="ah-eyebrow">{t(r.kind)} · {line.count}</p>
          <h1><bdi>{r.name}</bdi></h1>
          <p className="ah-lead">{t(r.long)}</p>
          <dl className="ah-room-facts">
            <div><dt>{t(L.sleeps)}</dt><dd>{r.sleeps}</dd></div>
            <div><dt>{t({ en: "Beds", fr: "Lits", ar: "الأسرّة", da: "النماسي" })}</dt><dd>{t(r.bed)}</dd></div>
            <div><dt>{t({ en: "Size", fr: "Surface", ar: "المساحة", da: "المساحة" })}</dt><dd>{t({ en: `${r.sqft} sq ft`, fr: `${Math.round(r.sqft * 0.0929)} m²`, ar: `${Math.round(r.sqft * 0.0929)} م²`, da: `${Math.round(r.sqft * 0.0929)} متر مربع` })}</dd></div>
            <div><dt>{t({ en: "View", fr: "Vue", ar: "الإطلالة", da: "المنظر" })}</dt><dd>{t(r.view)}</dd></div>
          </dl>
          <ul className="ah-ticks">{r.features.map((f) => <li key={f.en}>{t(f)}</li>)}</ul>
        </div>
      </section>

      <section className="ah-section ah-room-book" id="availability">
        <div>
          <h2 className="ah-h2">{t({ en: "Availability", fr: "Disponibilités", ar: "التوفر", da: "واش كاين البلاصة" })}</h2>
          <p className="ah-muted">{t({ en: "Prices are per night for the room, breakfast included. Choose a check-in and a check-out date.", fr: "Prix par nuit pour la chambre, petit-déjeuner compris. Choisissez une date d’arrivée et une date de départ.", ar: "الأسعار لليلة للغرفة، مع الفطور. اختر تاريخ الوصول وتاريخ المغادرة.", da: "الأثمنة لليلة ديال البيت، والفطور داخل. ختار نهار الدخول ونهار الخروج." })}</p>
          {today ? <RangeCalendar from={from} to={to} today={today} nightPriceFor={priceFor} onChange={(f, tt) => { setRange({ from: f, to: tt }); if (f && tt) setSearch({ from: f, to: tt, adults: a, children: c }); }} label={t({ en: `Dates for ${r.name}`, fr: `Dates pour ${r.name}`, ar: `تواريخ ${r.name}`, da: `التواريخ ديال ${r.name}` })} /> : <div className="ah-cal-skeleton" />}
        </div>
        <aside className="ah-quote" aria-live="polite">
          <h3><bdi>{r.name}</bdi></h3>
          <Stepper label={t(L.adults)} value={a} min={1} max={r.sleeps} onChange={(n) => { setAdults(n); if (n + c > r.sleeps) setChildren(r.sleeps - n); }} />
          <Stepper label={t(L.children)} note={t(L.ages)} value={c} min={0} max={Math.max(0, r.sleeps - a)} onChange={setChildren} />
          {q && from && to ? (
            <>
              <p className="ah-quote-dates">{fd(from)} {t(L.arrow)} {fd(to)} · {t(nightsTx(q.nights.length))}</p>
              <dl className="ah-lines">
                <div><dt>{t(L.room)}</dt><dd>{usd(q.room)}</dd></div>
                {q.offer && q.offer.amount > 0 && <div className="ah-save"><dt>{t(q.offer.label)}</dt><dd>−{usd(q.offer.amount)}</dd></div>}
                <div><dt>{t(L.taxes)}</dt><dd>{usd(q.tax)}</dd></div>
                <div className="ah-lines-total"><dt>{t(L.total)}</dt><dd>{usd(q.total)}</dd></div>
              </dl>
              <Link className="ah-btn ah-btn-full" href={`${BASE}/book?room=${r.id}&from=${from}&to=${to}&adults=${a}&children=${c}`}>{t({ en: "Book these dates", fr: "Réserver ces dates", ar: "احجز هذه التواريخ", da: "حجز هاد التواريخ" })}</Link>
              <p className="ah-muted ah-small">{t({ en: `No deposit. Free cancellation until ${fd(freeCancelUntil(from))}, ${CANCEL_DAYS} days before arrival.`, fr: `Sans acompte. Annulation gratuite jusqu’au ${fd(freeCancelUntil(from))}, ${CANCEL_DAYS} jours avant l’arrivée.`, ar: `بلا عربون. إلغاء مجاني حتى ${fd(freeCancelUntil(from))}، أي قبل الوصول بـ${CANCEL_DAYS} أيام.`, da: `بلا عربون. الإلغاء فابور حتى ل ${fd(freeCancelUntil(from))}، ${CANCEL_DAYS} أيام قبل ما توصل.` })}</p>
            </>
          ) : (
            <>
              <p className="ah-quote-from">{t({ en: <>From <b>{usd(r.rate)}</b> a night</>, fr: <>À partir de <b>{usd(r.rate)}</b> la nuit</>, ar: <>ابتداءً من <b>{usd(r.rate)}</b> لليلة</>, da: <>من <b>{usd(r.rate)}</b> لليلة</> })}</p>
              <p className="ah-muted ah-small">{t({ en: "Pick your dates in the calendar to see the total.", fr: "Choisissez vos dates dans le calendrier pour voir le total.", ar: "اختر تواريخك في التقويم لترى المجموع.", da: "ختار التواريخ ديالك ف الكاليندري باش تشوف المجموع." })}</p>
            </>
          )}
        </aside>
      </section>

      <section className="ah-section">
        <h2 className="ah-h2">{t({ en: "Other rooms", fr: "Les autres chambres", ar: "غرف أخرى", da: "بيوت أخرين" })}</h2>
        <div className="ah-roomgrid ah-roomgrid-3">{others.map((x) => <RoomCard key={x.id} r={x} />)}</div>
      </section>
    </>
  );
}
