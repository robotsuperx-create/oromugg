"use client";
import { useId, useMemo, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { BASE, HUBS, LANES, MODE_LABEL, WEIGHT_MAX, WEIGHT_MIN, city, estimate, hub, lane, type Hub, type Mode } from "./data";
import { EuropeMap } from "./EuropeMap";
import { SEA_PATHS, polyPath, xyOf, type View } from "./map";

const ORDER: Mode[] = ["road", "rail", "air", "ocean"];
/** The network cropped to a wide strip: every European hub, and the sea lanes leaving the frame. */
const STRIP: View = { x: 0, y: 84, w: 1000, h: 524 };

/** The lane as it is drawn on the network map: along our own corridor where one exists, out to sea for an overseas hub. */
function lanePath(a: Hub, b: Hub) {
  if (a.overseas && b.overseas) return "";
  const far = a.overseas ? a : b.overseas ? b : null;
  if (far) {
    const near = far === a ? b : a;
    return (near.id === "rtm" ? "" : polyPath([xyOf(near.name), xyOf("Rotterdam")])) + SEA_PATHS.find((s) => s.key === far.id)!.d;
  }
  const lane = LANES.find((l) => (l.a === a.id && l.b === b.id) || (l.a === b.id && l.b === a.id));
  return polyPath(lane ? [hub(lane.a).name, ...(lane.via ?? []), hub(lane.b).name].map(xyOf) : [xyOf(a.name), xyOf(b.name)]);
}

/**
 * Lane estimator: origin hub, destination hub and weight give a rate range, a transit time and the
 * emissions for every mode that runs on that lane, side by side. Picking a row and pressing the
 * button carries the lane into the quote form further down the page.
 */
export function Estimator() {
  const { t, num, money } = useI18n();
  const euro = (n: number) => money(n, "EUR", { maximumFractionDigits: 0 });
  const kg = (n: number) => t({ en: `${num(n)} kg`, fr: `${num(n)} kg`, ar: `${num(n)} كغ`, da: `${num(n)} كيلو` });
  const uid = useId();
  const [from, setFrom] = useState("rtm");
  const [to, setTo] = useState("mil");
  const [weight, setWeight] = useState(12000);
  const [want, setWant] = useState<Mode>("rail");

  const rows = useMemo(() => estimate(from, to, weight), [from, to, weight]);
  const picked = rows.find((r) => r.mode === want && r.available) ?? rows.find((r) => r.available) ?? rows[0];
  const a = hub(from), b = hub(to);
  const fill = Math.min(1, weight / WEIGHT_MAX);

  const setLane = (f: string, t: string) => {
    if (f === t) t = HUBS.find((h) => h.id !== f)!.id;
    setFrom(f);
    setTo(t);
  };
  const clamp = (n: number) => Math.min(WEIGHT_MAX, Math.max(WEIGHT_MIN, Math.round(n / 100) * 100 || WEIGHT_MIN));
  const prefill = JSON.stringify({ from: t(city(a.name)), to: t(city(b.name)), weight: String(weight), mode: t(MODE_LABEL[picked.mode]) });

  return (
    <div className="md-est" data-no-motion>
      <form className="md-est-in" onSubmit={(e) => e.preventDefault()} aria-label={t({ en: "Lane and weight", fr: "Ligne et poids", ar: "الخط والوزن", da: "الخط والوزن" })}>
        <div className="md-est-lane">
          <div className="md-est-f">
            <label className="md-mono" htmlFor={`${uid}-from`}>{t({ en: "From", fr: "De", ar: "من", da: "من" })}</label>
            <select id={`${uid}-from`} value={from} onChange={(e) => setLane(e.target.value, to)}>
              {HUBS.map((h) => <option key={h.id} value={h.id}>{t(city(h.name))}</option>)}
            </select>
          </div>
          <button type="button" className="md-swap" onClick={() => setLane(to, from)} aria-label={t({ en: "Swap origin and destination", fr: "Inverser départ et arrivée", ar: "بدّل نقطة الانطلاق والوجهة", da: "بدّل منين وفين" })}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="md-est-f">
            <label className="md-mono" htmlFor={`${uid}-to`}>{t({ en: "To", fr: "À", ar: "إلى", da: "حتى ل" })}</label>
            <select id={`${uid}-to`} value={to} onChange={(e) => setLane(from, e.target.value)}>
              {HUBS.filter((h) => h.id !== from).map((h) => <option key={h.id} value={h.id}>{t(city(h.name))}</option>)}
            </select>
          </div>
        </div>

        <div className="md-est-w">
          <div className="md-est-wtop">
            <label className="md-mono" htmlFor={`${uid}-w`}>{t({ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" })}</label>
            <span className="md-est-kg">
              <input type="number" inputMode="numeric" min={WEIGHT_MIN} max={WEIGHT_MAX} step={100} value={weight} onChange={(e) => setWeight(Math.min(WEIGHT_MAX, Number(e.target.value) || 0))} onBlur={() => setWeight(clamp(weight))} aria-label={t({ en: "Weight in kilograms", fr: "Poids en kilogrammes", ar: "الوزن بالكيلوغرام", da: "الوزن بالكيلو" })} />
              <span aria-hidden="true">{t({ en: "kg", fr: "kg", ar: "كغ", da: "كيلو" })}</span>
            </span>
          </div>
          <input id={`${uid}-w`} className="md-range" type="range" min={WEIGHT_MIN} max={WEIGHT_MAX} step={100} value={clamp(weight)} onChange={(e) => setWeight(Number(e.target.value))} style={{ ["--p" as string]: `${((clamp(weight) - WEIGHT_MIN) / (WEIGHT_MAX - WEIGHT_MIN)) * 100}%` }} aria-valuetext={t({ en: `${num(weight)} kilograms`, fr: `${num(weight)} kilogrammes`, ar: `${num(weight)} كيلوغرام`, da: `${num(weight)} كيلو` })} />
          <div className="md-trailer" aria-hidden="true">
            <span className="md-trailer-box"><i style={{ width: `${Math.max(2, fill * 100)}%` }} /></span>
            <span className="md-trailer-cab" />
          </div>
          <p className="md-est-fill">{weight >= WEIGHT_MAX ? t({ en: "A full 24-tonne trailer", fr: "Une remorque de 24 tonnes pleine", ar: "مقطورة كاملة بحمولة 24 طنًا", da: "ريموك ديال 24 طن عامرة" }) : weight >= 12000 ? t({ en: `${Math.round(fill * 100)}% of a trailer by weight: priced as a full load`, fr: `${Math.round(fill * 100)} % d’une remorque en poids : tarifé comme un complet`, ar: `${Math.round(fill * 100)}% من مقطورة بالوزن: تُسعَّر كحمولة كاملة`, da: `${Math.round(fill * 100)}% من ريموك فالوزن: الثمن ديال شارجة كاملة` }) : t({ en: `${Math.round(fill * 100)}% of a 24-tonne trailer by weight: priced as a part load`, fr: `${Math.round(fill * 100)} % d’une remorque de 24 tonnes en poids : tarifé en groupage`, ar: `${Math.round(fill * 100)}% من مقطورة 24 طنًا بالوزن: تُسعَّر كحمولة جزئية`, da: `${Math.round(fill * 100)}% من ريموك ديال 24 طن فالوزن: الثمن ديال شارجة جزئية` })}</p>
        </div>

        <dl className="md-est-meta">
          <div><dt className="md-mono">{t({ en: "Lane", fr: "Ligne", ar: "الخط", da: "الخط" })}</dt><dd>{t(lane(a.name, b.name))}</dd></div>
          <div><dt className="md-mono">{t({ en: "By road", fr: "Par la route", ar: "برًّا", da: "فالطريق" })}</dt><dd>{rows[0].available ? t({ en: `${num(rows[0].km)} km`, fr: `${num(rows[0].km)} km`, ar: `${num(rows[0].km)} كم`, da: `${num(rows[0].km)} كم` }) : t({ en: "Overseas", fr: "Outre-mer", ar: "ما وراء البحار", da: "من وراء البحر" })}</dd></div>
          <div><dt className="md-mono">{t({ en: "Desks", fr: "Bureaux", ar: "المكاتب", da: "البيروات" })}</dt><dd><bdi dir="ltr">{a.country} · {b.country}</bdi></dd></div>
        </dl>

        <div className="md-est-map md-map-sm">
          <EuropeMap id="est" view={STRIP} sea={!!a.overseas || !!b.overseas} active={[a.name, b.name]} label={t({ en: `${a.name} to ${b.name} on the network map`, fr: `${t(city(a.name))} vers ${t(city(b.name))} sur la carte du réseau`, ar: `من ${t(city(a.name))} إلى ${t(city(b.name))} على خريطة الشبكة`, da: `من ${t(city(a.name))} حتى ل ${t(city(b.name))} ف الخريطة ديال الشبكة` })}>
            <path className="md-rt-done" d={lanePath(a, b)} />
          </EuropeMap>
        </div>
      </form>

      <div className="md-est-out">
        <fieldset className="md-est-modes">
          <legend className="md-mono">{t({ en: "Every mode on this lane", fr: "Tous les modes sur cette ligne", ar: "كل الوسائل على هذا الخط", da: "كل الوسائل ف هاد الخط" })}</legend>
          <div className="md-est-headrow md-mono" aria-hidden="true"><span>{t({ en: "Mode", fr: "Mode", ar: "الوسيلة", da: "الوسيلة" })}</span><span>{t({ en: "Rate range", fr: "Fourchette", ar: "نطاق السعر", da: "الثمن من حتى" })}</span><span>{t({ en: "Transit", fr: "Transit", ar: "المدة", da: "المدة" })}</span><span>CO₂e</span></div>
          {ORDER.map((m) => {
            const r = rows.find((x) => x.mode === m)!;
            return (
              <label key={m} className="md-est-row" data-off={!r.available || undefined} data-on={picked.mode === m && r.available || undefined}>
                <input type="radio" name={`${uid}-mode`} value={m} checked={picked.mode === m && r.available} disabled={!r.available} onChange={() => setWant(m)} />
                <span className="md-est-mode">{t(MODE_LABEL[m])}</span>
                {r.available ? (
                  <>
                    <span className="md-est-rate">{euro(r.low)} – {euro(r.high)}</span>
                    <span>{t(r.transit)}</span>
                    <span>{kg(r.co2Kg)}</span>
                  </>
                ) : (
                  <span className="md-est-why">{r.why && t(r.why)}</span>
                )}
              </label>
            );
          })}
        </fieldset>

        <div className="md-est-pick" aria-live="polite">
          <p className="md-mono md-est-pick-k">{t(MODE_LABEL[picked.mode])} · {t(lane(a.name, b.name))} · {kg(weight)}</p>
          <p className="md-est-price">{euro(picked.low)} <span>{t({ en: "to", fr: "à", ar: "إلى", da: "حتى ل" })}</span> {euro(picked.high)}</p>
          <p className="md-est-sub">{t({ en: `${t(picked.basis)}. Door to door in about ${t(picked.transit)}, ${kg(picked.co2Kg)} CO₂e. Fuel, tolls and cover to €100,000 included.`, fr: `${t(picked.basis)}. De porte à porte en ${t(picked.transit)} environ, ${kg(picked.co2Kg)} CO₂e. Carburant, péages et assurance jusqu’à 100 000 € inclus.`, ar: `${t(picked.basis)}. من الباب إلى الباب في نحو ${t(picked.transit)}، و${kg(picked.co2Kg)} CO₂e. يشمل الوقود ورسوم الطرق والتأمين حتى ${euro(100000)}.`, da: `${t(picked.basis)}. من الباب للباب ف تقريبا ${t(picked.transit)}، و ${kg(picked.co2Kg)} CO₂e. المازوط، الطريق السيار والتأمين حتى ل ${euro(100000)} داخلين.` })}</p>
          <div className="md-est-cta">
            <a className="md-btn" href={`${BASE}#quote`} data-prefill={prefill}>{t({ en: "Send this lane to a planner", fr: "Envoyer cette ligne à un planificateur", ar: "أرسل هذا الخط إلى مخطّط", da: "صيفط هاد الخط لپلانيفيكاتور" })}</a>
            <p className="md-muted">{t({ en: "An estimate, not a quote. The firm rate comes back within two working hours.", fr: "Une estimation, pas un devis. Le prix ferme arrive en deux heures ouvrées.", ar: "تقدير وليس عرض سعر. السعر النهائي يصلك خلال ساعتي عمل.", da: "هادا تقدير، ماشي ثمن نهائي. الثمن النهائي كيوصلك ف جوج سوايع ديال الخدمة." })}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
