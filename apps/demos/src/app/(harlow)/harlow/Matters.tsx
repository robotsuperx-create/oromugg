"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { L } from "./copy";
import { BASE, areaById, lawyerById } from "./data";
import { useMatters } from "./ui";

export function Matters() {
  const { t, href } = useI18n();
  const [matters] = useMatters();
  const router = useRouter();
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  function find(e: React.FormEvent) {
    e.preventDefault();
    const hit = matters.find((m) => m.ref.toUpperCase() === ref.trim().toUpperCase() && m.email.toLowerCase() === email.trim().toLowerCase());
    if (!hit) { setErr(t({ en: "We couldn't match that reference and email. Check your confirmation email, or call us.", fr: "Cette référence et cet e-mail ne correspondent à aucune demande. Vérifiez votre e-mail de confirmation, ou appelez-nous.", ar: "لم نتمكن من مطابقة هذا الرقم المرجعي مع البريد الإلكتروني. راجع رسالة التأكيد، أو اتصل بنا.", da: "ما لقيناش طلب بهاد المرجع وهاد الإيميل. شوف الإيميل ديال التأكيد، ولا عيط لينا." })); return; }
    router.push(href(`${BASE}/matter/${hit.ref}`));
  }
  return (
    <section className="hp-wrap hp-matters">
      <div>
        {matters.length === 0 ? <p className="hp-muted">{t({ en: "Nothing sent from this browser yet.", fr: "Rien n’a encore été envoyé depuis ce navigateur.", ar: "لم يُرسل شيء من هذا المتصفح بعد.", da: "مازال ما تصيفط والو من هاد المتصفح." })} <Link href={`${BASE}/start`}>{t(L.start)}</Link>.</p> : (
          <div className="hp-table-wrap">
            <table className="hp-table">
              <thead><tr>
                <th scope="col">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}</th>
                <th scope="col">{t({ en: "Area", fr: "Domaine", ar: "المجال", da: "المجال" })}</th>
                <th scope="col">{t({ en: "Lawyer", fr: "Avocat", ar: "المحامي", da: "المحامي" })}</th>
                <th scope="col">{t({ en: "Priority", fr: "Priorité", ar: "الأولوية", da: "الأولوية" })}</th>
                <th scope="col">{t({ en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" })}</th>
              </tr></thead>
              <tbody>{matters.map((m) => {
                const a = areaById(m.area);
                return (
                  <tr key={m.ref}>
                    <th scope="row"><Link href={`${BASE}/matter/${m.ref}`} dir="ltr">{m.ref}</Link></th>
                    <td>{a ? t(a.name) : t({ en: "General intake", fr: "Accueil général", ar: "استقبال عام", da: "استقبال عام" })}</td>
                    <td>{lawyerById(m.lawyer)?.name}</td>
                    <td>{m.urgent ? <span className="hp-urgent">{t({ en: "Urgent", fr: "Urgent", ar: "عاجل", da: "مستعجل" })}</span> : t({ en: "Standard", fr: "Normale", ar: "عادية", da: "عادي" })}</td>
                    <td>{m.status === "withdrawn" ? t({ en: "Withdrawn", fr: "Retirée", ar: "مسحوب", da: "تسحب" }) : m.conflict ? t({ en: "Conflict check", fr: "Vérification des conflits", ar: "فحص تعارض المصالح", da: "التحقق من التعارض" }) : m.call ? t({ en: "Call booked", fr: "Appel réservé", ar: "تم حجز مكالمة", da: "المكالمة محجوزة" }) : t({ en: "With the lawyer", fr: "Chez l’avocat", ar: "لدى المحامي", da: "عند المحامي" })}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        )}
      </div>
      <form className="hp-panel hp-find" onSubmit={find} noValidate>
        <h2>{t({ en: "Find a request", fr: "Retrouver une demande", ar: "ابحث عن طلب", da: "قلّب على طلب" })}</h2>
        <div className="hp-field"><label htmlFor="mt-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}</label><input id="mt-ref" dir="ltr" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="HP-…" /></div>
        <div className="hp-field"><label htmlFor="mt-email">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label><input id="mt-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        {err && <p className="hp-err" role="alert">{err}</p>}
        <button className="hp-btn" type="submit">{t({ en: "Find it", fr: "Rechercher", ar: "ابحث", da: "قلّب" })}</button>
      </form>
    </section>
  );
}
