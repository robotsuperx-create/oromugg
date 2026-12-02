"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, KINDS, finishById, fmt, money, sqft, windowText } from "./data";
import { useEstimates, useVisits } from "./ui";

export function MyProjects() {
  const i = useI18n();
  const { t } = i;
  const [ests, setEsts] = useEstimates();
  const [visits] = useVisits();
  const comma = i.rtl ? "، " : ", ";
  return (
    <section className="ks-section">
      <h2 className="ks-h2">{t({ en: "Site visits", fr: "Visites techniques", ar: "الزيارات الميدانية", da: "الزيارات" })}</h2>
      {visits.length ? (
        <ul className="ks-rows">{visits.map((v) => <li key={v.ref} data-off={v.status === "cancelled" || undefined}><span><b>{fmt(i, v.day)} · {windowText(i, v.window)}</b><small className="ks-mono"><bdi dir="ltr">{v.ref}</bdi> · {t(KINDS[v.est.kind].name)} · {v.status === "cancelled" ? t({ en: "CANCELLED", fr: "ANNULÉE", ar: "ملغاة", da: "ملغية" }) : t({ en: "CONFIRMED", fr: "CONFIRMÉE", ar: "مؤكَّدة", da: "مأكَّدة" })}</small></span><Link className="ks-btn ks-btn-sm ks-btn-ghost" href={`${BASE}/visit/${v.ref}`}>{t({ en: "View", fr: "Voir", ar: "عرض", da: "شوف" })}</Link></li>)}</ul>
      ) : <p className="ks-muted">{t({ en: "No visits booked yet.", fr: "Aucune visite réservée pour l’instant.", ar: "لا زيارات محجوزة بعد.", da: "باقي ما حجزتي حتى زيارة." })}</p>}
      <h2 className="ks-h2 ks-mt">{t({ en: "Saved estimates", fr: "Estimations enregistrées", ar: "التقديرات المحفوظة", da: "التقديرات المحفوظة" })}</h2>
      {ests.length ? (
        <div className="ks-table-wrap" tabIndex={0} role="region" aria-label={t({ en: "Saved estimates", fr: "Estimations enregistrées", ar: "التقديرات المحفوظة", da: "التقديرات المحفوظة" })}>
          <table className="ks-table">
            <thead><tr><th scope="col">{t({ en: "Project", fr: "Projet", ar: "المشروع", da: "المشروع" })}</th><th scope="col">{t({ en: "Size", fr: "Surface", ar: "المساحة", da: "المساحة" })}</th><th scope="col">{t({ en: "Finish", fr: "Finition", ar: "التشطيب", da: "الفينيسيون" })}</th><th scope="col">{t({ en: "Upgrades", fr: "Options", ar: "الإضافات", da: "الزيادات" })}</th><th scope="col">{t({ en: "Range", fr: "Fourchette", ar: "النطاق", da: "الثمن" })}</th><th scope="col"><span className="ks-sr">{t({ en: "Actions", fr: "Actions", ar: "إجراءات", da: "إجراءات" })}</span></th></tr></thead>
            <tbody>{ests.map((e) => <tr key={e.id}><th scope="row">{t(KINDS[e.kind].name)}<small className="ks-mono">{i.date(e.createdAt, { month: "short", day: "numeric" })}</small></th><td className="ks-mono">{sqft(i, e.size)}</td><td>{t(finishById(e.finish).name)}</td><td>{e.extras.length ? e.extras.map((x) => { const l = KINDS[e.kind].extras.find(([id]) => id === x)?.[1]; return l ? t(l) : x; }).join(comma) : t({ en: "None", fr: "Aucune", ar: "لا شيء", da: "والو" })}</td><td className="ks-mono"><b>{money(i, e.low)}–{money(i, e.high)}</b></td><td className="ks-row-actions"><Link className="ks-link" href={`${BASE}/estimate/visit?est=${e.id}`}>{t({ en: "Book visit", fr: "Réserver la visite", ar: "احجز زيارة", da: "حجز زيارة" })}</Link><button type="button" className="ks-linkbtn" onClick={() => setEsts((l) => l.filter((x) => x.id !== e.id))}>{t({ en: "Remove", fr: "Supprimer", ar: "حذف", da: "حيّد" })}</button></td></tr>)}</tbody>
          </table>
        </div>
      ) : <p className="ks-muted">{t({ en: "No saved estimates.", fr: "Aucune estimation enregistrée.", ar: "لا تقديرات محفوظة.", da: "ما كاين حتى تقدير محفوظ." })} <Link className="ks-link" href={`${BASE}/estimate`}>{t({ en: "Get one", fr: "En obtenir une", ar: "احصل على واحد", da: "خود واحد" })} {i.rtl ? "←" : "→"}</Link></p>}
    </section>
  );
}
