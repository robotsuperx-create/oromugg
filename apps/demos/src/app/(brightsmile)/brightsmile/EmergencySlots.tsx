"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, TEAM, TODAY, TOMORROW, addDays, clock, fmt, slotsFor, treatmentById, usd } from "./data";
import { useAppts, useNow } from "./ui";

/** Today's and tomorrow's emergency slots across the dentists who see emergencies. */
export function EmergencySlots() {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  const [appts] = useAppts();
  if (!now) return <div className="bs-skeleton bs-skeleton-sm" />;
  const x = treatmentById("emergency")!;
  const team = TEAM.filter((p) => p.does.includes("emergency"));
  const days = [0, 1, 2, 3].map((k) => addDays(now.today, k));
  const rows = days.map((d) => ({ d, slots: [...new Set(team.flatMap((p) => slotsFor(p, d, x.visit.mins, appts, now.today, now.min)))].sort().slice(0, 4) })).filter((r) => r.slots.length).slice(0, 2);
  return (
    <div className="bs-nextslots">
      {rows.length === 0 && <p>{t({ en: "No online slots in the next few days. Call us and we'll fit you in.", fr: "Aucun créneau en ligne dans les prochains jours. Appelez-nous et nous vous trouverons une place.", ar: "لا مواعيد أونلاين في الأيام القليلة القادمة. اتصل بنا وسنجد لك مكانًا.", da: "ما كاين حتى موعد أونلاين ف هاد اليامات. عيّط لينا ونلقاو ليك بلاصة." })}</p>}
      {rows.map((r) => (
        <div key={r.d}>
          <p className="bs-slots-h">{r.d === now.today ? t(TODAY) : r.d === addDays(now.today, 1) ? t(TOMORROW) : fmt(i, r.d)}</p>
          <ul>{r.slots.map((s) => <li key={s}><Link href={`${BASE}/book?treatment=emergency&date=${r.d}&time=${s}`}>{clock(i, s)}</Link></li>)}</ul>
        </div>
      ))}
      <Link className="bs-btn bs-btn-full" href={`${BASE}/book?treatment=emergency`}>{t({ en: `Book emergency visit · ${usd(i, x.visit.price)}`, fr: `Réserver une urgence · ${usd(i, x.visit.price)}`, ar: `احجز زيارة طارئة · ${usd(i, x.visit.price)}`, da: `حجز زيارة مستعجلة · ${usd(i, x.visit.price)}` })}</Link>
    </div>
  );
}
