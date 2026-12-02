"use client";
import Link from "@/kit/i18n/client";
import { BASE, ROOMS, guestsTx, nightList, nightsTx, quote, unitsLeft, NO_EXTRAS } from "./data";
import { BookingBar, RoomCard, useBookings, useFmt, useSearch, useToday } from "./ui";

/** Room cards; when the visitor has searched for dates, each card shows the real total and how many are left. */
export function RoomsList() {
  const { t, usd, d: fd } = useFmt();
  const [search] = useSearch();
  const [bookings] = useBookings();
  const today = useToday();
  const active = search && today && search.from >= today ? search : null;
  const guests = active ? active.adults + active.children : 0;
  const G = t(guestsTx(guests));
  return (
    <section className="ah-section ah-rooms-page">
      <div className="ah-rooms-search">
        <p>{active ? t({ en: <>Showing prices for <b>{fd(active.from)} – {fd(active.to)}</b>, {G}.</>, fr: <>Prix affichés pour <b>{fd(active.from)} – {fd(active.to)}</b>, {G}.</>, ar: <>الأسعار المعروضة لـ<b>{fd(active.from)} – {fd(active.to)}</b>، {G}.</>, da: <>الأثمنة ديال <b>{fd(active.from)} – {fd(active.to)}</b>، {G}.</> }) : t({ en: "Add your dates to see real prices and availability.", fr: "Ajoutez vos dates pour voir les vrais prix et les disponibilités.", ar: "أضف تواريخك لترى الأسعار الفعلية والتوفر.", da: "زيد التواريخ ديالك باش تشوف الأثمنة الحقيقية وواش كاين البلاصة." })}</p>
        <BookingBar compact />
      </div>
      <div className="ah-roomgrid ah-roomgrid-2">
        {ROOMS.map((r) => {
          if (!active) return <RoomCard key={r.id} r={r} />;
          const nights = nightList(active.from, active.to);
          const left = Math.min(...nights.map((n) => unitsLeft(r, n, bookings)));
          const full = nights.find((n) => unitsLeft(r, n, bookings) === 0);
          const fits = r.sleeps >= guests;
          const q = quote(r, active.from, active.to, guests, NO_EXTRAS, null);
          const href = `${BASE}/book?room=${r.id}&from=${active.from}&to=${active.to}&adults=${active.adults}&children=${active.children}`;
          const N = t(nightsTx(nights.length));
          const leftNote = left <= 2 ? (left === 1 ? t({ en: "last one left", fr: "dernière disponible", ar: "آخر غرفة متبقية", da: "باقا غير وحدة" }) : t({ en: "2 left", fr: "plus que 2", ar: "بقيت غرفتان", da: "باقين جوج" })) : null;
          return (
            <RoomCard key={r.id} r={r} href={`${BASE}/rooms/${r.slug}`} priceLine={
              !fits ? t({ en: `Sleeps ${r.sleeps}, too small for ${guests}`, fr: `${r.sleeps} personnes au plus, trop petite pour ${guests}`, ar: `يتسع لـ${r.sleeps}، أصغر من أن يتسع لـ${guests}`, da: `كيكفي ${r.sleeps}، صغير على ${guests}` })
                : full ? t({ en: `Full on ${fd(full)}`, fr: `Complet le ${fd(full)}`, ar: `محجوز بالكامل يوم ${fd(full)}`, da: `عامر نهار ${fd(full)}` }) : (
                  <><b>{usd(q.total)}</b> {t({ en: `for ${N}, taxes included`, fr: `pour ${N}, taxes comprises`, ar: `لـ${N}، شاملة الضرائب`, da: `ل${N}، الضرائب داخلين` })}{leftNote && <span className="ah-left"> · {leftNote}</span>} <Link className="ah-inline-book" href={href}>{t({ en: "Book", fr: "Réserver", ar: "احجز", da: "حجز" })}</Link></>
                )
            } />
          );
        })}
      </div>
    </section>
  );
}
