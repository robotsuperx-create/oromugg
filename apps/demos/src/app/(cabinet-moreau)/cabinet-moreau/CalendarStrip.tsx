"use client";
import Link from "@/kit/i18n/client";
import { useState } from "react";
import { BASE, STATUTS, STATUT_PROFILES, TAG_LABEL, addDays, addMonths, daysUntil, deadlines, lastDay, weekday, ym, type Deadline, type StatutId } from "./data";
import { useFx, useToday } from "./ui";

const DOW = { fr: ["L", "M", "M", "J", "V", "S", "D"], en: ["M", "T", "W", "T", "F", "S", "S"], ar: ["ن", "ث", "ر", "خ", "ج", "س", "ح"], da: ["ن", "ث", "ر", "خ", "ج", "س", "ح"] };
const WINDOW = 90;
/** La TVA se dépose entre le 15 et le 24 selon l'entreprise : la frise montre la plage, pas un jour. */
const TVA_RANGE: [number, number] = [15, 24];

/** Frise des quatre-vingt-dix prochains jours : un mois par bloc, les échéances posées sur leurs dates, filtrables par statut. */
export function CalendarStrip() {
  const today = useToday();
  const { l, t, fmt, dayMonth, arrow } = useFx();
  const [statut, setStatut] = useState<StatutId>("sas");
  const { profile, note } = STATUT_PROFILES[statut];

  const bar = (
    <div className="cm-strip-bar">
      <div className="cm-seg cm-seg-4" role="group" aria-label={t({ fr: "Votre statut", en: "Your legal form", ar: "شكلك القانوني", da: "الشكل القانوني ديالك" })}>
        {STATUTS.map((s) => <button type="button" key={s.id} aria-pressed={statut === s.id} onClick={() => setStatut(s.id)}>{t(s.short)}</button>)}
      </div>
      <p className="cm-strip-note">{t(note)}</p>
    </div>
  );
  if (!today) return <div className="cm-strip" data-no-motion>{bar}<div className="cm-strip-skel" aria-hidden="true" /></div>;

  const end = addDays(today, WINDOW);
  const list = deadlines(profile, today, end, l).filter((d) => d.tag !== "Réforme");
  const months: string[] = [];
  for (let m = ym(today); m <= ym(end); m = addMonths(m, 1)) months.push(m);
  const n = list.length;

  return (
    <div className="cm-strip" data-no-motion>
      {bar}
      <div className="cm-strip-months" role="group" aria-label={t({ fr: `Échéances du ${fmt(today)} au ${fmt(end)}`, en: `Deadlines from ${fmt(today)} to ${fmt(end)}`, ar: `الآجال من ${fmt(today)} إلى ${fmt(end)}`, da: `الآجال من ${fmt(today)} حتى ل ${fmt(end)}` })} tabIndex={0}>
        {months.map((m) => <Month key={m} m={m} today={today} end={end} items={list.filter((d) => ym(d.date) === m)} />)}
      </div>
      <p className="cm-strip-foot" aria-live="polite">
        <b>{n}</b> {t({ fr: `échéance${n > 1 ? "s" : ""} d’ici le ${dayMonth(end)}.`, en: `deadline${n > 1 ? "s" : ""} before ${dayMonth(end)}.`, ar: `${n > 2 && n <= 10 ? "آجال" : "أجلًا"} قبل ${dayMonth(end)}.`, da: `ديال الآجال قبل ${dayMonth(end)}.` })}{" "}
        <Link className="cm-more" href={`${BASE}/calendrier-fiscal`}>{t({ fr: "Mon calendrier sur douze mois", en: "My twelve-month calendar", ar: "رزنامتي على اثني عشر شهرًا", da: "الأجندة ديالي على 12 شهر" })} <span aria-hidden="true">{arrow}</span></Link>
      </p>
    </div>
  );
}

function Month({ m, today, end, items }: { m: string; today: string; end: string; items: Deadline[] }) {
  const { l, t, monthName, dayMonth, relDays } = useFx();
  const first = `${m}-01`;
  const n = Number(lastDay(m).slice(8, 10));
  const lead = weekday(first);
  const tva = items.some((d) => d.tag === "TVA");
  const marked = new Set(items.filter((d) => d.tag !== "TVA").map((d) => Number(d.date.slice(8, 10))));
  return (
    <section className="cm-month" aria-labelledby={`cm-m-${m}`}>
      <h3 id={`cm-m-${m}`}>{monthName(m)} <span>{m.slice(0, 4)}</span></h3>
      <div className="cm-month-grid" aria-hidden="true">
        {DOW[l].map((d, i) => <span key={i} className="cm-month-dow">{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
        {Array.from({ length: n }, (_, i) => {
          const day = i + 1;
          const date = `${m}-${String(day).padStart(2, "0")}`;
          const out = date < today || date > end;
          const inRange = tva && day >= TVA_RANGE[0] && day <= TVA_RANGE[1];
          return (
            <span
              key={day}
              className="cm-day"
              data-out={out || undefined}
              data-today={date === today || undefined}
              data-due={marked.has(day) && !out ? "" : undefined}
              data-range={inRange && !out ? (day === TVA_RANGE[0] ? "start" : day === TVA_RANGE[1] ? "end" : "mid") : undefined}
              data-we={weekday(date) > 4 || undefined}
            >{day}</span>
          );
        })}
      </div>
      {items.length ? (
        <ul className="cm-month-list">
          {items.map((d) => (
            <li key={d.key} data-tag={d.tag}>
              <b dir="ltr">{d.tag === "TVA" ? `${TVA_RANGE[0]}–${TVA_RANGE[1]}` : Number(d.date.slice(8, 10))}</b>
              <span><span className="cm-tag">{t(TAG_LABEL[d.tag])}</span>{d.label}<small>{d.tag === "TVA" ? t({ fr: "selon la date de votre entreprise", en: "depending on your company’s date", ar: "حسب تاريخ مقاولتك", da: "على حساب التاريخ ديال الشركة ديالك" }) : relDays(daysUntil(today, d.date))}</small></span>
            </li>
          ))}
        </ul>
      ) : <p className="cm-month-none">{m === ym(end) && end < lastDay(m)
        ? t({ fr: `Rien à déposer avant le ${dayMonth(end)}.`, en: `Nothing to file before ${dayMonth(end)}.`, ar: `لا شيء للإيداع قبل ${dayMonth(end)}.`, da: `حتى حاجة ما خاصها تتحط قبل ${dayMonth(end)}.` })
        : m === ym(today) ? t({ fr: "Plus rien à déposer ce mois-ci.", en: "Nothing left to file this month.", ar: "لم يبق شيء للإيداع هذا الشهر.", da: "ما بقا والو هاد الشهر." })
        : t({ fr: "Rien à déposer ce mois-ci.", en: "Nothing to file this month.", ar: "لا شيء للإيداع هذا الشهر.", da: "والو هاد الشهر." })}</p>}
      {l === "fr" ? null : null}
    </section>
  );
}
