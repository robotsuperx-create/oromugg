"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, TODAY, addDays, clock, fmt, mins, personById, slotsFor, treatmentById } from "./data";
import { useAppts, useNow } from "./ui";

/** The next few free times for a dentist, for their most common visit. */
export function NextSlots({ personId, treatment }: { personId: string; treatment?: string }) {
  const i = useI18n();
  const { t, lang } = i;
  const now = useNow();
  const [appts] = useAppts();
  const p = personById(personId)!;
  const x = treatmentById(treatment ?? p.does[0])!;
  if (!now) return <div className="bs-skeleton bs-skeleton-sm" />;
  const out: { day: string; time: string }[] = [];
  for (let k = 0; k < 21 && out.length < 6; k++) {
    const d = addDays(now.today, k);
    for (const time of slotsFor(p, d, x.visit.mins, appts, now.today, now.min)) { out.push({ day: d, time }); if (out.length >= 6) break; }
  }
  const name = lang === "en" || lang === "fr" ? t(x.visit.name).toLowerCase() : t(x.visit.name);
  return (
    <div className="bs-nextslots">
      <p className="bs-muted bs-small">{t({ en: `For a ${name} (${mins(i, x.visit.mins)})`, fr: `Pour : ${name} (${mins(i, x.visit.mins)})`, ar: `لـ${name} (${mins(i, x.visit.mins)})`, da: `ل${name} (${mins(i, x.visit.mins)})` })}</p>
      <ul>{out.map((s) => <li key={s.day + s.time}><Link href={`${BASE}/book?treatment=${x.id}&person=${p.id}&date=${s.day}&time=${s.time}`}>{s.day === now.today ? t(TODAY) : fmt(i, s.day)} · {clock(i, s.time)}</Link></li>)}</ul>
      <Link className="bs-btn bs-btn-full" href={`${BASE}/book?treatment=${x.id}&person=${p.id}`}>{t({ en: "See all times", fr: "Voir tous les créneaux", ar: "اعرض كل المواعيد", da: "شوف كاع المواعيد" })}</Link>
    </div>
  );
}
