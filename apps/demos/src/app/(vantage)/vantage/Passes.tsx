"use client";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { CITIES } from "./data";
import { TaskLink } from "./handoff";
import { compass, countdown, localClock, nextPasses, type Pass } from "./pass-times";

const CX = 120, CY = 120, R = 96;
const polar = (az: number, r: number): [number, number] => [CX + r * Math.sin((az * Math.PI) / 180), CY - r * Math.cos((az * Math.PI) / 180)];
const f1 = (v: number) => Math.round(v * 10) / 10;

/** The pass as seen from the ground: horizon at the rim, zenith in the middle. */
function skyPath(p: Pass) {
  const [x1, y1] = polar(p.rise, R);
  const [x2, y2] = polar(p.set, R);
  const mid = p.rise + (((p.set - p.rise + 360) % 360) / 2);
  const [xm, ym] = polar(mid, (R * (90 - p.elevation)) / 90);
  const cx = 2 * xm - (x1 + x2) / 2, cy = 2 * ym - (y1 + y2) / 2;
  return { d: `M${f1(x1)} ${f1(y1)} Q${f1(cx)} ${f1(cy)} ${f1(x2)} ${f1(y2)}`, top: [f1(xm), f1(ym)] as [number, number], rise: [f1(x1), f1(y1)] as [number, number], set: [f1(x2), f1(y2)] as [number, number] };
}

/**
 * "When are you next over us?" Pick a city and read the next three passes in that city's own time.
 * Times come from the ninety-minute cycle and a per-city offset, so they are the same for everyone
 * looking at the same minute. Nothing is drawn until the browser knows what time it is.
 */
export function Passes() {
  const { t, date, num } = useI18n();
  const [cityId, setCityId] = useState(CITIES[0].id);
  const [now, setNow] = useState<number | null>(null);
  const [sel, setSel] = useState(0);
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 20_000);
    return () => clearInterval(t);
  }, []);

  const passes = useMemo(() => (now === null ? [] : nextPasses(city, now)), [city, now]);
  const chosen = passes[Math.min(sel, passes.length - 1)];
  const sky = chosen ? skyPath(chosen) : null;
  const deg = (v: number) => num(Math.abs(v), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const lat = `${deg(city.lat)}° ${city.lat >= 0 ? "N" : "S"}`, lon = `${deg(city.lon)}° ${city.lon >= 0 ? "E" : "W"}`;
  const day = (p: { at: number }) => date(p.at, { weekday: "short", timeZone: city.tz });
  const name = t(city.name), country = t(city.country);

  return (
    <div className="vt-pass" data-no-motion>
      <fieldset className="vt-cities">
        <legend className="vt-mono">{t({ en: "Over", fr: "Au-dessus de", ar: "فوق", da: "فوق" })}</legend>
        {CITIES.map((c) => (
          <label key={c.id}><input type="radio" name="vt-city" checked={c.id === cityId} onChange={() => { setCityId(c.id); setSel(0); }} /><span>{t(c.name)}</span></label>
        ))}
      </fieldset>

      <div className="vt-pass-body">
        <div className="vt-pass-list">
          <p className="vt-pass-where vt-mono"><b>{name}{t({ en: ", ", fr: ", ", ar: "، " })}{country}</b><span dir="ltr">{lat}, {lon}</span><span>{t({ en: "Local time", fr: "Heure locale", ar: "التوقيت المحلي", da: "الساعة المحلية" })} <bdi dir="ltr">{now === null ? "--:--" : localClock(city, now)}</bdi></span></p>
          <p className="vt-sr" role="status">{passes[0] ? t({ en: `Next pass over ${name}: ${passes[0].local} local time, ${day(passes[0])}.`, fr: `Prochain passage au-dessus de ${name} : ${passes[0].local} heure locale, ${day(passes[0])}.`, ar: `المرور التالي فوق ${name}: ${passes[0].local} بالتوقيت المحلي، ${day(passes[0])}.`, da: `الدوزة الجاية فوق ${name}: ${passes[0].local} بالساعة المحلية، ${day(passes[0])}.` }) : ""}</p>
          <ol>
            {(passes.length ? passes : [null, null, null]).map((p, i) => (
              <li key={p ? p.n : i} data-sel={i === sel || undefined} data-night={p && !p.daylight ? "" : undefined}>
                <button type="button" className="vt-pass-row" onClick={() => setSel(i)} aria-pressed={i === sel} disabled={!p}>
                  <span className="vt-pass-time"><bdi dir="ltr">{p ? p.local : "--:--"}</bdi><small className="vt-mono">{p ? day(p) : "\u00a0"}</small></span>
                  <span className="vt-pass-in vt-mono">{p && now !== null ? t(countdown(p.at - now)) : t({ en: "calculating", fr: "calcul en cours", ar: "جارٍ الحساب", da: "كنحسبو" })}</span>
                  <span className="vt-pass-sat vt-mono"><span>{p ? <><bdi dir="ltr">{p.sat}</bdi><em>{t({ en: `${p.elevation}° max`, fr: `${p.elevation}° max`, ar: `⁦${p.elevation}°⁩ كحدّ أقصى`, da: `⁦${p.elevation}°⁩ ماكسيموم` })}</em></> : "\u00a0"}</span><i aria-hidden="true"><b style={{ width: p ? `${(p.elevation / 90) * 100}%` : 0 }} /></i></span>
                  <span className="vt-pass-light vt-mono">{p ? (p.daylight ? t({ en: `Daylight · ${p.gsd} cm`, fr: `Jour · ${num(p.gsd)} cm`, ar: `نهار · ${p.gsd} سم`, da: `النهار · ${p.gsd} سم` }) : t({ en: "Night · thermal only", fr: "Nuit · thermique uniquement", ar: "ليل · حراري فقط", da: "الليل · غير الحراري" })) : "\u00a0"}</span>
                </button>
                {p && (
                  <TaskLink className="vt-pass-task" prefill={{ area: t({ en: `${name}, ${country}`, fr: `${name}, ${country}`, ar: `${name}، ${country}` }), notes: t({ en: `Pass ${p.sat} over ${name} at ${p.local} local time (${day(p)}), ${p.elevation}° maximum elevation.`, fr: `Passage ${p.sat} au-dessus de ${name} à ${p.local} heure locale (${day(p)}), élévation maximale ${p.elevation}°.`, ar: `المرور ${p.sat} فوق ${name} عند ${p.local} بالتوقيت المحلي (${day(p)})، بارتفاع أقصى ⁦${p.elevation}°⁩.`, da: `الدوزة ${p.sat} فوق ${name} ف ${p.local} بالساعة المحلية (${day(p)})، بعلو ماكسيموم ⁦${p.elevation}°⁩.` }) }} aria-label={t({ en: `Task the ${p.local} pass over ${name}`, fr: `Programmer le passage de ${p.local} au-dessus de ${name}`, ar: `كلّف مرور ${p.local} فوق ${name}`, da: `برمج الدوزة ديال ${p.local} فوق ${name}` })}>
                    {t({ en: "Task this pass", fr: "Programmer ce passage", ar: "كلّف هذا المرور", da: "برمج هاد الدوزة" })}<span aria-hidden="true">{t({ en: " →", fr: " →", ar: " ←" })}</span>
                  </TaskLink>
                )}
              </li>
            ))}
          </ol>
          <noscript><p className="vt-muted">{t({ en: "Pass times are worked out in your browser. Every city on this list is passed once every ninety minutes, day and night.", fr: "Les horaires de passage sont calculés dans votre navigateur. Chaque ville de cette liste est survolée une fois toutes les quatre-vingt-dix minutes, de jour comme de nuit.", ar: "تُحسب مواعيد المرور في متصفّحك. ويُمرّ فوق كل مدينة في هذه القائمة مرة كل تسعين دقيقة، ليلًا ونهارًا.", da: "الأوقات ديال الدوزات كتحسب ف البراوزر ديالك. وكل مدينة ف هاد اللائحة كيدوز فوقها شي ساتل مرة كل تسعين دقيقة، الليل والنهار." })}</p></noscript>
        </div>

        <figure className="vt-sky">
          <svg viewBox="0 0 240 240" direction="ltr" role="img" aria-label={chosen ? t({ en: `Sky track of ${chosen.sat} over ${name}: rises ${t(compass(chosen.rise))}, peaks at ${chosen.elevation} degrees, sets ${t(compass(chosen.set))}`, fr: `Trajectoire de ${chosen.sat} au-dessus de ${name} : lever ${t(compass(chosen.rise))}, culmine à ${chosen.elevation} degrés, coucher ${t(compass(chosen.set))}`, ar: `مسار ${chosen.sat} في سماء ${name}: يشرق من ${t(compass(chosen.rise))}، ويبلغ ذروته عند ${chosen.elevation} درجة، ويغرب في ${t(compass(chosen.set))}`, da: `الطريق ديال ${chosen.sat} ف السما ديال ${name}: كيطلع من ${t(compass(chosen.rise))}، كيوصل ل ${chosen.elevation} درجة، وكيغرب ف ${t(compass(chosen.set))}` }) : t({ en: "Sky track", fr: "Trajectoire dans le ciel", ar: "المسار في السماء", da: "الطريق ف السما" })}>
            <g fill="none" stroke="currentColor" opacity=".28">
              <circle cx={CX} cy={CY} r={R} /><circle cx={CX} cy={CY} r={R * (2 / 3)} strokeDasharray="2 5" /><circle cx={CX} cy={CY} r={R / 3} strokeDasharray="2 5" />
              <path d={`M${CX} ${CY - R} V${CY + R} M${CX - R} ${CY} H${CX + R}`} strokeDasharray="2 5" />
            </g>
            <g className="vt-sky-lab">
              <text x={CX} y="14" textAnchor="middle">{t({ en: "N", fr: "N", ar: "ش" })}</text><text x="232" y={CY + 4} textAnchor="middle">{t({ en: "E", fr: "E", ar: "ق" })}</text><text x={CX} y="236" textAnchor="middle">{t({ en: "S", fr: "S", ar: "ج" })}</text><text x="8" y={CY + 4} textAnchor="middle">{t({ en: "W", fr: "O", ar: "غ" })}</text>
              <text x={CX + 4} y={CY - R / 3 - 3}>60°</text><text x={CX + 4} y={CY - R * (2 / 3) - 3}>30°</text>
            </g>
            <circle cx={CX} cy={CY} r="2.5" fill="currentColor" opacity=".5" />
            {sky && chosen && (
              <g key={`${city.id}-${chosen.n}`} className="vt-sky-track">
                <path d={sky.d} pathLength={100} />
                <circle cx={sky.rise[0]} cy={sky.rise[1]} r="3.5" className="vt-sky-end" />
                <circle cx={sky.set[0]} cy={sky.set[1]} r="3.5" className="vt-sky-end" />
                <circle r="5" className="vt-sky-sat" style={{ offsetPath: `path("${sky.d}")` }} />
                <text x={sky.top[0] + 9} y={sky.top[1] - 7} className="vt-sky-peak">{chosen.elevation}°</text>
              </g>
            )}
          </svg>
          <figcaption className="vt-mono">
            {chosen
              ? <><b dir="ltr">{chosen.sat}</b><span>{t({ en: `Rises ${t(compass(chosen.rise))} · sets ${t(compass(chosen.set))}`, fr: `Lever ${t(compass(chosen.rise))} · coucher ${t(compass(chosen.set))}`, ar: `يشرق ${t(compass(chosen.rise))} · يغرب ${t(compass(chosen.set))}`, da: `كيطلع ${t(compass(chosen.rise))} · كيغرب ${t(compass(chosen.set))}` })}</span><span>{t({ en: `Slew ${chosen.offNadir}° off nadir`, fr: `Dépointage ${num(chosen.offNadir)}° hors nadir`, ar: `ميل ⁦${chosen.offNadir}°⁩ عن السمت`, da: `ميلان ⁦${chosen.offNadir}°⁩ على السمت` })}</span></>
              : <span>{t({ en: "Seen from the ground: horizon at the rim, straight up in the middle", fr: "Vu du sol : l’horizon au bord, le zénith au centre", ar: "كما يُرى من الأرض: الأفق عند الحافة، والسمت في الوسط", da: "كيف كيبان من الأرض: الأفق ف الطرف، والفوق نيشان ف الوسط" })}</span>}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
