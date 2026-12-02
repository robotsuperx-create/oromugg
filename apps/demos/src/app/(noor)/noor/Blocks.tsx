"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, BOUTIQUES, CONSULT } from "./data";
import { OpenNow } from "./ui";

/** The two doors, each as a ledger: where, when, what it does, how to get there. */
export function Doors({ level = 3, book = `${BASE}#visit` }: { level?: 2 | 3; book?: string }) {
  const { t } = useI18n();
  const H = `h${level}` as "h2" | "h3";
  return (
    <div className="nr-doors-grid">
      {BOUTIQUES.map((b) => (
        <div key={b.id} className="nr-door" id={b.id}>
          <p className="nr-mono nr-door-kind">
            <span>{t(b.name)}</span>
            <OpenNow from={b.open[0]} to={b.open[1]} opens={b.open[2]} closes={b.open[3]} />
          </p>
          <H className="nr-door-city">{t(b.city)}</H>
          <address>{b.address.map((l) => <span key={l}><bdi>{l}</bdi></span>)}</address>
          <table className="nr-hours">
            <caption className="nr-sr">{t({ en: `Opening hours in ${b.city.en}`, fr: `Horaires d’ouverture à ${b.city.fr}`, ar: `مواعيد العمل في ${b.city.ar}`, da: `الأوقات ديال الخدمة ف ${b.city.ar}` })}</caption>
            <tbody>
              {b.hours.map(([d, h]) => <tr key={d.en}><th scope="row">{t(d)}</th><td>{typeof h === "string" ? <bdi dir="ltr">{h}</bdi> : t(h)}</td></tr>)}
            </tbody>
          </table>
          <p className="nr-door-does">{t(b.does)}</p>
          <p className="nr-door-way">{t(b.way)}</p>
          <Link className="nr-link" href={book}>{t({ en: `Book a consultation in ${b.city.en}`, fr: `Réserver une consultation à ${b.city.fr}`, ar: `احجز استشارة في ${b.city.ar}`, da: `حجز استشارة ف ${b.city.ar}` })}</Link>
        </div>
      ))}
    </div>
  );
}

/** Forty minutes with a perfumer, minute by minute. */
export function Consult({ level = 3 }: { level?: 2 | 3 }) {
  const { t } = useI18n();
  const H = `h${level}` as "h2" | "h3";
  return (
    <ol className="nr-consult" aria-label={t({ en: "The forty minutes", fr: "Les quarante minutes", ar: "الدقائق الأربعون", da: "الربعين دقيقة" })}>
      {CONSULT.map((c) => (
        <li key={c.at}>
          <span className="nr-mono nr-consult-at" dir="ltr">{c.at}</span>
          <div>
            <H>{t(c.title)}</H>
            <p>{t(c.text)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
