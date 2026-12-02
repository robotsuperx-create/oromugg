"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, clock, fmt, personById, treatmentById, type Appt } from "./data";
import { Avatar, useAppts, useNow } from "./ui";

export function Appointments() {
  const i = useI18n();
  const { t } = i;
  const [appts] = useAppts();
  const now = useNow();
  const router = useRouter();
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  if (!now) return <div className="bs-wrap"><div className="bs-skeleton" /></div>;
  const upcoming = appts.filter((a) => a.status === "booked" && a.date >= now.today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const other = appts.filter((a) => !upcoming.includes(a)).sort((a, b) => b.createdAt - a.createdAt);

  const Row = ({ a }: { a: Appt }) => {
    const x = treatmentById(a.treatment)!; const p = personById(a.person)!;
    const state = a.status === "cancelled"
      ? (a.replacedBy ? t({ en: "moved", fr: "déplacé", ar: "منقول", da: "تبدّل" }) : t({ en: "cancelled", fr: "annulé", ar: "ملغى", da: "ملغي" }))
      : a.date < now.today ? t({ en: "past", fr: "passé", ar: "منقضٍ", da: "فات" }) : t({ en: "booked", fr: "réservé", ar: "محجوز", da: "محجوز" });
    return (
      <li className="bs-row" data-off={a.status === "cancelled" || undefined}>
        <Avatar p={p} size={48} />
        <div>
          <p className="bs-row-meta"><bdi dir="ltr">{a.ref}</bdi> · {state}</p>
          <h3>{t(x.visit.name)}</h3>
          <p className="bs-muted">{t({ en: `${fmt(i, a.date)} at ${clock(i, a.time)}`, fr: `${fmt(i, a.date)} à ${clock(i, a.time)}`, ar: `${fmt(i, a.date)} الساعة ${clock(i, a.time)}`, da: `${fmt(i, a.date)} مع ${clock(i, a.time)}` })} · {t(p.name)}{a.patient.forWhom === "child" ? t({ en: ` · for ${a.patient.childName}`, fr: ` · pour ${a.patient.childName}`, ar: ` · لـ${a.patient.childName}`, da: ` · ل${a.patient.childName}` }) : ""}</p>
        </div>
        <Link className="bs-btn bs-btn-ghost bs-btn-sm" href={`${BASE}/appointment/${a.ref}`}>{a.status === "booked" && a.date >= now.today ? t({ en: "Manage", fr: "Gérer", ar: "إدارة", da: "تحكّم" }) : t({ en: "View", fr: "Voir", ar: "عرض", da: "شوف" })}</Link>
      </li>
    );
  };
  function find(e: React.FormEvent) {
    e.preventDefault();
    const hit = appts.find((a) => a.ref.toUpperCase() === ref.trim().toUpperCase() && a.patient.email.toLowerCase() === email.trim().toLowerCase());
    if (!hit) { setErr(t({ en: "We couldn't match that reference and email. Check your confirmation email, or call us.", fr: "Cette référence et cet e-mail ne correspondent à aucun rendez-vous. Vérifiez votre e-mail de confirmation, ou appelez-nous.", ar: "لم نجد موعدًا يطابق هذا المرجع وهذا البريد. راجع رسالة التأكيد، أو اتصل بنا.", da: "ما لقيناش موعد فيه هاد الرقم وهاد الإيميل. شوف الإيميل ديال التأكيد، ولا عيّط لينا." })); return; }
    router.push(i.href(`${BASE}/appointment/${hit.ref}`));
  }
  return (
    <section className="bs-wrap bs-appts">
      <div>
        <h2 className="bs-h2">{t({ en: "Upcoming", fr: "À venir", ar: "القادمة", da: "اللي جايين" })}</h2>
        {upcoming.length ? <ul className="bs-rows">{upcoming.map((a) => <Row key={a.ref} a={a} />)}</ul> : (() => {
          const book = (l: string) => <Link href={`${BASE}/book`}>{l}</Link>;
          return <p className="bs-muted">{t({
            en: <>No upcoming appointments in this browser. {book("Book one")}.</>,
            fr: <>Aucun rendez-vous à venir dans ce navigateur. {book("Réservez-en un")}.</>,
            ar: <>لا مواعيد قادمة في هذا المتصفح. {book("احجز موعدًا")}.</>,
            da: <>ما كاين حتى موعد جاي ف هاد البراوزر. {book("حجز واحد")}.</>,
          })}</p>;
        })()}
        {other.length > 0 && <><h2 className="bs-h2 bs-mt">{t({ en: "Past and cancelled", fr: "Passés et annulés", ar: "السابقة والملغاة", da: "اللي فاتو واللي تلغاو" })}</h2><ul className="bs-rows">{other.map((a) => <Row key={a.ref} a={a} />)}</ul></>}
      </div>
      <form className="bs-panel bs-find" onSubmit={find} noValidate>
        <h2>{t({ en: "Find an appointment", fr: "Retrouver un rendez-vous", ar: "ابحث عن موعد", da: "قلّب على موعد" })}</h2>
        <p className="bs-muted bs-small">{t({ en: <>Use the reference from your confirmation email, like <bdi dir="ltr">BS-4KD2QX</bdi>.</>, fr: <>Utilisez la référence de votre e-mail de confirmation, par exemple <bdi dir="ltr">BS-4KD2QX</bdi>.</>, ar: <>استخدم المرجع الوارد في رسالة التأكيد، مثل <bdi dir="ltr">BS-4KD2QX</bdi>.</>, da: <>خدم بالرقم اللي جاك ف الإيميل ديال التأكيد، بحال <bdi dir="ltr">BS-4KD2QX</bdi>.</> })}</p>
        <div className="bs-field"><label htmlFor="ap-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "الرقم" })}</label><input id="ap-ref" dir="ltr" value={ref} onChange={(e) => setRef(e.target.value)} autoCapitalize="characters" /></div>
        <div className="bs-field"><label htmlFor="ap-email">{t({ en: "Email used to book", fr: "E-mail utilisé pour réserver", ar: "البريد المستخدم في الحجز", da: "الإيميل اللي حجزتي بيه" })}</label><input id="ap-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        {err && <p className="bs-err" role="alert">{err}</p>}
        <button className="bs-btn" type="submit">{t({ en: "Find it", fr: "Rechercher", ar: "ابحث", da: "قلّب" })}</button>
      </form>
    </section>
  );
}
