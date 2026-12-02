"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "@/kit/i18n/client";
import { L } from "./copy";
import { BASE, guestsTx, roomById, type Booking } from "./data";
import { Photo, useBookings, useFmt, useToday } from "./ui";

export function MyStays() {
  const { t, usd, d: fd, href } = useFmt();
  const [bookings] = useBookings();
  const today = useToday();
  const router = useRouter();
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  if (!today) return <div className="ah-section"><div className="ah-cal-skeleton" /></div>;

  const upcoming = bookings.filter((b) => b.status === "confirmed" && b.to >= today).sort((a, b) => a.from.localeCompare(b.from));
  const other = bookings.filter((b) => !upcoming.includes(b)).sort((a, b) => b.createdAt - a.createdAt);

  function find(e: React.FormEvent) {
    e.preventDefault();
    const hit = bookings.find((b) => b.ref.toUpperCase() === ref.trim().toUpperCase() && b.guest.email.toLowerCase() === email.trim().toLowerCase());
    if (!hit) { setErr(t({ en: "We couldn't match that reference and email. Check your confirmation email, or call us.", fr: "Cette référence et cet e-mail ne correspondent à aucune réservation. Vérifiez votre e-mail de confirmation, ou appelez-nous.", ar: "لم نتمكن من مطابقة هذا المرجع مع البريد الإلكتروني. راجع رسالة التأكيد، أو اتصل بنا.", da: "ما لقيناش حجز بهاد المرجع وهاد الإيميل. شوف الإيميل ديال التأكيد، ولا عيط لينا." })); return; }
    router.push(href(`${BASE}/stay/${hit.ref}`));
  }

  const Row = ({ b }: { b: Booking }) => {
    const r = roomById(b.room)!;
    const status = b.status === "cancelled"
      ? (b.replacedBy ? t({ en: "changed", fr: "modifiée", ar: "مُعدّل", da: "تبدل" }) : t({ en: "cancelled", fr: "annulée", ar: "ملغى", da: "تلغى" }))
      : b.to < today ? t({ en: "completed", fr: "terminée", ar: "مكتمل", da: "سالا" }) : t({ en: "confirmed", fr: "confirmée", ar: "مؤكَّد", da: "مأكّد" });
    return (
      <li className="ah-stayrow" data-off={b.status === "cancelled" || undefined}>
        <Photo r={r} />
        <div>
          <p className="ah-eyebrow"><bdi dir="ltr">{b.ref}</bdi> · {status}</p>
          <h3><bdi>{r.name}</bdi></h3>
          <p className="ah-muted">{fd(b.from)} {t(L.arrow)} {fd(b.to)} · {t(guestsTx(b.adults + b.children))} · {usd(b.total)}</p>
        </div>
        <Link className="ah-btn ah-btn-ghost ah-btn-sm" href={`${BASE}/stay/${b.ref}`}>{b.status === "confirmed" && b.to >= today ? t({ en: "Manage", fr: "Gérer", ar: "إدارة", da: "سيّر" }) : t({ en: "View", fr: "Voir", ar: "عرض", da: "شوف" })}</Link>
      </li>
    );
  };

  return (
    <section className="ah-section ah-mystays-grid">
      <div>
        <h2 className="ah-h2">{t({ en: "Upcoming", fr: "À venir", ar: "القادمة", da: "الجايين" })}</h2>
        {upcoming.length ? <ul className="ah-stays-list">{upcoming.map((b) => <Row key={b.ref} b={b} />)}</ul> : <p className="ah-muted">{t({ en: "No upcoming stays in this browser.", fr: "Aucun séjour à venir dans ce navigateur.", ar: "لا إقامات قادمة في هذا المتصفح.", da: "ما كاين حتى إقامة جاية ف هاد المتصفح." })} <Link href={`${BASE}/book`}>{t(L.book)}</Link>.</p>}
        {other.length > 0 && <><h2 className="ah-h2 ah-mt">{t({ en: "Past and cancelled", fr: "Passés et annulés", ar: "السابقة والملغاة", da: "اللي فاتو واللي تلغاو" })}</h2><ul className="ah-stays-list">{other.map((b) => <Row key={b.ref} b={b} />)}</ul></>}
      </div>
      <form className="ah-find" onSubmit={find} noValidate>
        <h2>{t({ en: "Find a booking", fr: "Retrouver une réservation", ar: "ابحث عن حجز", da: "قلّب على حجز" })}</h2>
        <p className="ah-muted ah-small">{t({ en: <>Use the reference from your confirmation email, like AH-7K2Q9X.</>, fr: <>Utilisez la référence de votre e-mail de confirmation, par exemple AH-7K2Q9X.</>, ar: <>استخدم المرجع الوارد في رسالة التأكيد، مثل <bdi dir="ltr">AH-7K2Q9X</bdi>.</>, da: <>خدم بالمرجع اللي ف الإيميل ديال التأكيد، بحال <bdi dir="ltr">AH-7K2Q9X</bdi>.</> })}</p>
        <div className="ah-field"><label htmlFor="mf-ref">{t({ en: "Booking reference", fr: "Référence de réservation", ar: "مرجع الحجز", da: "المرجع ديال الحجز" })}</label><input id="mf-ref" dir="ltr" value={ref} onChange={(e) => setRef(e.target.value)} autoCapitalize="characters" /></div>
        <div className="ah-field"><label htmlFor="mf-email">{t({ en: "Email used to book", fr: "E-mail utilisé pour réserver", ar: "البريد الإلكتروني المستخدم في الحجز", da: "الإيميل اللي حجزتي بيه" })}</label><input id="mf-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        {err && <p className="ah-err" role="alert">{err}</p>}
        <button className="ah-btn" type="submit">{t({ en: "Find my booking", fr: "Retrouver ma réservation", ar: "ابحث عن حجزي", da: "قلّب على الحجز ديالي" })}</button>
      </form>
    </section>
  );
}
