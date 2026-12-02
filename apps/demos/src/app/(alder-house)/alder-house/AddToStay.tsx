"use client";
import { useState } from "react";
import Link from "@/kit/i18n/client";
import { L } from "./copy";
import { BASE, roomById, supperEvenings, type ExtraKey } from "./data";
import { useBookings, useFmt, useToday } from "./ui";

/** Adds an experience to one of the visitor's upcoming bookings. */
export function AddToStay({ extra, name }: { extra: ExtraKey; name: string }) {
  const { t, d: fd } = useFmt();
  const [bookings, setBookings] = useBookings();
  const today = useToday();
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");
  if (!today) return null;
  const upcoming = bookings.filter((b) => b.status === "confirmed" && b.to >= today);
  if (!upcoming.length) return <Link className="ah-link" href={`${BASE}/book`}>{t({ en: "Book a stay to add this", fr: "Réservez un séjour pour l’ajouter", ar: "احجز إقامة لإضافة هذا", da: "حجز إقامة باش تزيد هادي" })} {t(L.arrow)}</Link>;
  const ref = pick || upcoming[0].ref;

  function add() {
    const b = upcoming.find((x) => x.ref === ref)!;
    if (extra === "supper") {
      const free = supperEvenings(b.from, b.to).find((n) => !b.extras.supper.includes(n));
      if (!free) { setMsg(t({ en: "Supper isn't served on the remaining evenings of that stay.", fr: "Le souper n’est pas servi les soirs restants de ce séjour.", ar: "لا يُقدَّم العشاء في الأمسيات المتبقية من تلك الإقامة.", da: "العشا ما كيتقدّمش ف العشيات اللي باقيين ف ديك الإقامة." })); return; }
      setBookings((l) => l.map((x) => (x.ref === ref ? { ...x, extras: { ...x.extras, supper: [...x.extras.supper, free].sort() } } : x)));
      setMsg(t({ en: `Added supper on ${fd(free)}.`, fr: `Souper ajouté le ${fd(free)}.`, ar: `أُضيف العشاء يوم ${fd(free)}.`, da: `تزاد العشا نهار ${fd(free)}.` }));
      return;
    }
    if (extra === "sauna" || extra === "picnic" || extra === "bike") {
      setBookings((l) => l.map((x) => (x.ref === ref ? { ...x, extras: { ...x.extras, [extra]: x.extras[extra] + 1 } } : x)));
      setMsg(t({ en: "Added to your stay.", fr: "Ajouté à votre séjour.", ar: "أُضيف إلى إقامتك.", da: "تزادت للإقامة ديالك." }));
    }
  }

  return (
    <div className="ah-addstay">
      {upcoming.length > 1 && (
        <select aria-label={t({ en: `Which stay to add ${name} to`, fr: `À quel séjour ajouter : ${name}`, ar: `إلى أي إقامة تضيف: ${name}`, da: `لأشمن إقامة تزيد: ${name}` })} value={ref} onChange={(e) => setPick(e.target.value)}>
          {upcoming.map((b) => <option key={b.ref} value={b.ref}>{roomById(b.room)?.name} · {fd(b.from)}</option>)}
        </select>
      )}
      <button type="button" className="ah-btn ah-btn-ghost ah-btn-sm" onClick={add}>{t({ en: "Add to my stay", fr: "Ajouter à mon séjour", ar: "أضف إلى إقامتي", da: "زيدها للإقامة ديالي" })}{upcoming.length === 1 ? ` (${fd(upcoming[0].from)})` : ""}</button>
      {msg && <p className="ah-ok" role="status">{msg} <Link href={`${BASE}/stay/${ref}`}>{t({ en: "View booking", fr: "Voir la réservation", ar: "عرض الحجز", da: "شوف الحجز" })}</Link></p>}
    </div>
  );
}
