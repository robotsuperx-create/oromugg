"use client";
import Link from "@/kit/i18n/client";
import { BASE, DEFAULT_PROFILE, addDays, daysUntil, deadlines } from "./data";
import { useFx, useToday } from "./ui";

/**
 * Le cachet « prochaine échéance » de l'accueil : la prochaine date fiscale ou sociale d'une société type,
 * calculée à partir du calendrier du cabinet. Avant le montage, il affiche une échéance qui revient chaque mois.
 */
export function NextStamp() {
  const today = useToday();
  const { l, t, mon, fmt, relDays, arrow, rtl } = useFx();
  const next = today ? deadlines(DEFAULT_PROFILE, today, addDays(today, 120), l).find((d) => d.tag !== "Réforme") : undefined;
  const day = next ? String(Number(next.date.slice(8, 10))) : "15";
  const month = next ? mon(next.date) : t({ fr: "du mois", en: "of the month", ar: "من الشهر", da: "فالشهر" });
  const year = next ? next.date.slice(0, 4) : "";
  const n = next && today ? daysUntil(today, next.date) : null;
  const label = t({ fr: "Prochaine échéance", en: "Next deadline", ar: "الأجل القادم", da: "الأجل الجاي" });
  return (
    <aside className="cm-sc" aria-label={label} data-no-motion>
      <svg className="cm-cachet" viewBox="0 0 160 160" width="132" height="132" aria-hidden="true" direction="ltr">
        <defs>
          <path id="cm-cachet-top" d="M 18 80 A 62 62 0 0 1 142 80" />
          <path id="cm-cachet-bot" d="M 16 80 A 64 64 0 0 0 144 80" />
          <filter id="cm-ink" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" />
          </filter>
        </defs>
        <g filter="url(#cm-ink)" fill="none" stroke="currentColor">
          <circle cx="80" cy="80" r="76" strokeWidth="2.4" />
          <circle cx="80" cy="80" r="71.5" strokeWidth=".8" />
          <circle cx="80" cy="80" r="50" strokeWidth="1.1" />
          <path d="M34 62h92M34 102h92" strokeWidth="1.1" />
          <g fill="currentColor" stroke="none">
            <text fontSize="10.5" letterSpacing={rtl ? 0 : 2.6} fontWeight="600"><textPath href="#cm-cachet-top" startOffset="50%" textAnchor="middle">{rtl ? label : label.toUpperCase()}</textPath></text>
            <text fontSize="9.5" letterSpacing="2.2" fontWeight="600"><textPath href="#cm-cachet-bot" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">CABINET MOREAU · LYON</textPath></text>
            <text className="cm-cachet-day" x="80" y="94" textAnchor="middle" fontSize="38">{day}</text>
            <text x="80" y="56" textAnchor="middle" fontSize="9.5" letterSpacing={rtl ? 0 : 2.4} fontWeight="600">{rtl ? month : month.toUpperCase()}</text>
            <text x="80" y="116" textAnchor="middle" fontSize="9.5" letterSpacing={rtl ? 0 : 2.4} fontWeight="600">{year || t({ fr: "CHAQUE MOIS", en: "EVERY MONTH", ar: "كل شهر", da: "كل شهر" })}</text>
          </g>
        </g>
      </svg>
      <div className="cm-sc-t" aria-live="polite">
        <p className="cm-sc-k">{label}{n !== null ? ` · ${relDays(n)}` : ""}</p>
        <p className="cm-sc-l">{next ? next.label : t({ fr: "DSN et cotisations sociales", en: "Payroll filing and social contributions", ar: "التصريح الاجتماعي والاشتراكات", da: "التصريح الاجتماعي والاشتراكات" })}</p>
        <p className="cm-sc-d">{next
          ? t({ fr: `${fmt(next.date, { weekday: "long", day: "numeric", month: "long" })}, pour une société avec des salariés.`, en: `${fmt(next.date, { weekday: "long", day: "numeric", month: "long" })}, for a company with employees.`, ar: `${fmt(next.date, { weekday: "long", day: "numeric", month: "long" })}، لشركة لديها أجراء.`, da: `${fmt(next.date, { weekday: "long", day: "numeric", month: "long" })}، لشركة فيها خدامة.` })
          : t({ fr: "Le 15 de chaque mois, pour une société avec des salariés.", en: "The 15th of every month, for a company with employees.", ar: "يوم 15 من كل شهر، لشركة لديها أجراء.", da: "نهار 15 فكل شهر، لشركة فيها خدامة." })}</p>
        <Link className="cm-more" href={`${BASE}/calendrier-fiscal`}>{t({ fr: "Voir mon calendrier", en: "See my calendar", ar: "اطّلع على رزنامتي", da: "شوف الأجندة ديالي" })} <span aria-hidden="true">{arrow}</span></Link>
      </div>
    </aside>
  );
}
