"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { BASE, MODE_LABEL, PHOTOS, PHOTO_META, SERVICES, photoSrc, type Service } from "./data";

const boardTitle = ({ t }: I18n, s: Service) => {
  if (s.mode) { const m = t(MODE_LABEL[s.mode]); return t({ en: `${m} departures`, fr: `Départs ${m.toLowerCase()}`, ar: `انطلاقات الشحن ال${m}`, da: `الخرجات ديال ${m}` }); }
  return s.slug === "customs" ? t({ en: "Declarations today", fr: "Déclarations du jour", ar: "تصاريح اليوم", da: "التصريحات ديال اليوم" }) : t({ en: "On the floor now", fr: "En entrepôt maintenant", ar: "في المستودع الآن", da: "ف المخزن دابا" });
};

/** Air has no photograph: its plate draws the morning flight from the board instead, climb to touchdown. */
function FlightArc() {
  const { t } = useI18n();
  return (
    <svg className="md-arc" viewBox="0 0 400 210" focusable="false" direction="ltr">
      <path className="md-arc-ground" d="M20 170H380" />
      {[60, 100, 140, 180, 220, 260, 300, 340].map((x) => <path key={x} className="md-arc-tick" d={`M${x} 166v8`} />)}
      <path className="md-arc-plan" d="M40 170Q200 -30 360 170" />
      <path className="md-arc-flown" d="M40 170Q142.4 42 244.8 77.8" />
      <circle className="md-arc-end" cx="40" cy="170" r="4.5" />
      <circle className="md-arc-end" cx="360" cy="170" r="4.5" />
      <circle className="md-arc-halo" cx="244.8" cy="77.8" r="11" />
      <circle className="md-arc-now" cx="244.8" cy="77.8" r="5" />
      <text x="40" y="194">{t({ en: "STUTTGART 09:10", fr: "STUTTGART 09:10", ar: "شتوتغارت 09:10", da: "شتوتغارت 09:10" })}</text>
      <text x="360" y="194" textAnchor="end">{t({ en: "LYON 10:25", fr: "LYON 10:25", ar: "ليون 10:25", da: "ليون 10:25" })}</text>
      <text className="md-arc-note" x="262" y="70">{t({ en: "512 KM · 1 H 15", fr: "512 KM · 1 H 15", ar: "512 كم · 1 س 15 د", da: "512 كم · 1 س 15 د" })}</text>
    </svg>
  );
}

/** The picture that goes with a service: its photograph when there is one, always with the live board over it. */
function Plate({ s }: { s: Service }) {
  const i = useI18n();
  const { t } = i;
  const word = t(s.mode ? MODE_LABEL[s.mode] : s.title).split(" ")[0];
  const photo = s.photo && PHOTOS[s.photo] ? s.photo : null;
  return (
    <>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoSrc(photo)} alt={t(PHOTO_META[photo].alt)} width={PHOTO_META[photo].w} height={PHOTO_META[photo].h} loading="lazy" decoding="async" data-photo={photo} />
      ) : (
        <span className="md-plate-blank" aria-hidden="true" style={{ ["--n" as string]: word.length }}>
          <b>{word}</b>
          {s.slug === "air" && <FlightArc />}
        </span>
      )}
      <span className="md-board-mini">
        <span className="md-mono md-board-mini-h">{boardTitle(i, s)}</span>
        {s.board.map(([time, lane, what]) => (
          <span key={t(time) + t(lane)} className="md-board-mini-row"><b className="md-mono">{t(time)}</b><span>{t(lane)}</span><i className="md-mono">{t(what)}</i></span>
        ))}
      </span>
    </>
  );
}

/**
 * Services as an index: six numbered rows with their facts. On wide screens the picture for the row
 * under the pointer (or holding focus) shows in a panel that stays beside the list; on phones each
 * row carries its own picture.
 */
export function ServiceIndex() {
  const { t } = useI18n();
  const [on, setOn] = useState(SERVICES[0].slug);
  const at = SERVICES.findIndex((s) => s.slug === on);
  return (
    <div className="md-index">
      <ol className="md-rows">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="md-svc" data-on={on === s.slug || undefined} onPointerEnter={() => setOn(s.slug)} onFocus={() => setOn(s.slug)}>
            <span className="md-svc-n md-mono" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="md-svc-main">
              <h3>{t(s.title)}</h3>
              <p className="md-mono md-svc-lead">{t(s.lead)}</p>
            </div>
            <div className="md-svc-body">
              <p>{t(s.text)}</p>
              <ul className="md-svc-facts">{t(s.facts).map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <figure className="md-svc-fig"><Plate s={s} /></figure>
            <Link className="md-svc-link" href={`${BASE}#quote`} data-prefill={JSON.stringify(s.mode ? { mode: t(MODE_LABEL[s.mode]) } : { notes: `${t(s.title)}: ` })} aria-label={t({ en: `Get a quote for ${s.title.en.toLowerCase()}`, fr: `Demander un prix : ${s.title.fr.toLowerCase()}`, ar: `اطلب عرض سعر: ${s.title.ar}`, da: `طلب الثمن: ${s.title.da ?? s.title.ar}` })}>
              <span>{t({ en: "Quote this", fr: "Demander un prix", ar: "اطلب السعر", da: "طلب الثمن" })}</span>
              <svg className="md-flip" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </li>
        ))}
      </ol>
      <div className="md-plates" aria-hidden="true" data-no-motion>
        <div className="md-plates-box">
          {SERVICES.map((s) => <figure key={s.slug} className="md-plate" data-on={on === s.slug || undefined}><Plate s={s} /></figure>)}
        </div>
        <p className="md-plates-cap md-mono"><b>{String(at + 1).padStart(2, "0")}</b> / {String(SERVICES.length).padStart(2, "0")}<span>{t(SERVICES[at].title)}</span></p>
      </div>
    </div>
  );
}
