"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { DIAL_PARTS } from "./data";
import { Batons, Brand, CX, CY, Crown, Dauphine, Needle, Subdial, Track, WatchFrame, arc, at, ticks, type Tone } from "./watch";

const TONE: Tone = { dial: "#16233b", dialEdge: "#060a13", caseA: "#f6f7f8", caseB: "#7b838c", handA: "#f6f3ec", handB: "#aeb1b3", strap: "#15110d", ink: "#e8e2d4" };
const [SX, SY] = [254, 292]; // small seconds
const [RX, RY] = [146, 292]; // power reserve
const RESERVE = 72 * 3_600_000;
const REST = { hour: 305, minute: 60, second: 222 }; // ten past ten
const RING: Record<string, number> = { hands: 20, seconds: 36, reserve: 36, indices: 15, dial: 15, crown: 22, case: 15 };

const gauge = (left: number) => -120 + (Math.max(0, Math.min(RESERVE, left)) / RESERVE) * 240;

/**
 * The bench dial: the house's regulating clock, set to the visitor's own time. The small seconds advances
 * eight times a second (4 Hz), the gauge shows what is left of a 72-hour wind, and every part answers to
 * the pointer or the keyboard. Before the script runs, and with reduced motion, it rests at ten past ten.
 */
export function LiveDial() {
  const { t, lang, locale } = useI18n();
  const hm = (v: number, timeZone?: string) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(v);
  const weekday = (v: number) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : locale, { weekday: "long" }).format(v);
  const stage = useRef<HTMLDivElement>(null);
  const hour = useRef<SVGGElement>(null);
  const minute = useRef<SVGGElement>(null);
  const second = useRef<SVGGElement>(null);
  const beats = useRef<HTMLElement>(null);
  const [part, setPart] = useState("seconds");
  const [now, setNow] = useState<number | null>(null);
  const [wound, setWound] = useState<{ at: number; by: "house" | "you" } | null>(null);
  const [winding, setWinding] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const y = new Date();
    y.setDate(y.getDate() - 1);
    y.setHours(8, 0, 0, 0);
    setWound({ at: y.getTime(), by: "house" });
    setNow(Date.now());
    const iv = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = -1, seen = false;
    const put = (h: number, m: number, s: number) => {
      hour.current?.setAttribute("transform", `rotate(${h.toFixed(3)} ${CX} ${CY})`);
      minute.current?.setAttribute("transform", `rotate(${m.toFixed(3)} ${CX} ${CY})`);
      second.current?.setAttribute("transform", `rotate(${s} ${SX} ${SY})`);
    };
    const sinceMidnight = () => {
      const d = new Date();
      return ((d.getHours() * 60 + d.getMinutes()) * 60 + d.getSeconds()) * 1000 + d.getMilliseconds();
    };
    const fmt = new Intl.NumberFormat(locale);
    const count = (beat: number) => { if (beats.current) beats.current.textContent = fmt.format(beat); };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const ms = sinceMidnight();
      const beat = Math.floor(ms / 125);
      if (beat === last) return;
      last = beat;
      put(((ms / 3_600_000) % 12) * 30, ((ms / 60_000) % 60) * 6, (beat % 480) * 0.75);
      count(beat);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      setStill(mq.matches);
      if (mq.matches) { last = -1; put(REST.hour, REST.minute, REST.second); count(Math.floor(sinceMidnight() / 125)); }
      else if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "160px" });
    io.observe(el);
    mq.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { cancelAnimationFrame(raf); io.disconnect(); mq.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [locale]);

  const wind = () => {
    const t = Date.now();
    setWound({ at: t, by: "you" });
    setNow(t);
    setPart("reserve");
    setWinding(true);
    setTimeout(() => setWinding(false), 1700);
  };

  const live = now !== null && wound !== null;
  const left = live ? Math.max(0, RESERVE - (now - wound.at)) : RESERVE * 0.56;
  const active = DIAL_PARTS.find((p) => p.key === part) ?? DIAL_PARTS[0];
  let status: string;
  if (!live) status = t({ en: "Seventy-two hours from a single barrel, wound by hand each morning.", fr: "Soixante-douze heures avec un seul barillet, remonté à la main chaque matin.", ar: "اثنتان وسبعون ساعة من برميل واحد، يُعبّأ باليد كل صباح.", da: "تنين وسبعين ساعة من برميل واحد، كيتعمّر باليد كل صباح." });
  else {
    const h = Math.floor(left / 3_600_000), m = String(Math.floor((left % 3_600_000) / 60_000)).padStart(2, "0");
    const stopDay = weekday(wound.at + RESERVE), stopAt = hm(wound.at + RESERVE), lastAt = hm(wound.at);
    status = wound.by === "you"
      ? t({ en: `Wound just now, by you. ${h} h ${m} min in reserve; left alone it would stop on ${stopDay} at ${stopAt}.`, fr: `Remontée à l’instant, par vous. ${h} h ${m} min de réserve ; laissée à elle-même, elle s’arrêterait ${stopDay} à ${stopAt}.`, ar: `عبّأتها أنت للتو. في الاحتياطي ${h} ساعة و${m} دقيقة، ولو تُركت وشأنها لتوقفت يوم ${stopDay} عند ${stopAt}.`, da: `عاد عمّرتيها نتا دابا. باقي فيها ${h} ساعة و${m} دقيقة؛ إلا خليتيها بوحدها غادي توقف نهار ${stopDay} مع ${stopAt}.` })
      : t({ en: `Last wound yesterday at ${lastAt}, by the watchmaker on duty. ${h} h ${m} min in reserve; left alone it would stop on ${stopDay} at ${stopAt}.`, fr: `Remontée hier à ${lastAt} par l’horloger de service. ${h} h ${m} min de réserve ; laissée à elle-même, elle s’arrêterait ${stopDay} à ${stopAt}.`, ar: `عبّأها صانع الساعات المناوب أمس عند ${lastAt}. في الاحتياطي ${h} ساعة و${m} دقيقة، ولو تُركت وشأنها لتوقفت يوم ${stopDay} عند ${stopAt}.`, da: `عمّرها البارح مع ${lastAt} الصانع اللي كان ف النوبة. باقي فيها ${h} ساعة و${m} دقيقة؛ إلا خليتيها بوحدها غادي توقف نهار ${stopDay} مع ${stopAt}.` });
  }
  const hit = (key: string) => ({ onPointerEnter: () => setPart(key), onPointerDown: () => setPart(key) });

  return (
    <div className="fr-ld" data-no-motion data-part={part} data-winding={winding || undefined}>
      <div className="fr-ld-stage" ref={stage}>
        <WatchFrame
          id="fr-bench"
          t={TONE}
          finish="sunburst"
          className="fr-ld-watch"
          label={t({ en: "The Ferrand bench dial, a steel regulating watch with a midnight sunburst dial, showing your local time", fr: "Le cadran de l’établi Ferrand, une montre de réglage en acier au cadran soleillé bleu nuit, qui affiche votre heure locale", ar: "ساعة طاولة العمل لدى Ferrand، ساعة ضبط فولاذية بميناء أزرق ليلي بأشعة شمسية، تعرض وقتك المحلي", da: "الساعة ديال الطبلة عند Ferrand، ساعة ديال الضبط من الستيل بكادران زرق مشمّس، كتبيّن الوقت ديالك" })}
          crown={<g className="fr-ld-crown"><Crown id="fr-bench" t={TONE} /></g>}
        >
          <Track ink={TONE.ink} />
          <g className="fr-ld-g" data-g="indices">
            <Batons a={TONE.handA} b={TONE.handB} skip={[4, 5, 7, 8]} />
            <Batons a={TONE.handA} b={TONE.handB} skip={[0, 1, 2, 3, 6, 9, 10, 11]} r0={110} />
          </g>
          <Brand y={177} ink={TONE.ink} />
          <text x={CX} y="333" textAnchor="middle" fontSize="4.4" letterSpacing="1.7" fill={TONE.ink} opacity=".6" style={{ fontFamily: "var(--sans)" }}>QUATRE HERTZ</text>

          <g className="fr-ld-g" data-g="reserve">
            <Subdial cx={RX} cy={RY} r={31} ink={TONE.ink} count={0}>
              <path d={arc(23.5, -120, 120, RX, RY)} stroke={TONE.ink} strokeOpacity=".75" strokeWidth="1" fill="none" />
              <path d={arc(23.5, -120, -80, RX, RY)} stroke="#c8443c" strokeWidth="2.2" fill="none" />
              {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                const [x0, y0] = at(-120 + k * 40, 20.4, RX, RY);
                const [x1, y1] = at(-120 + k * 40, 26.4, RX, RY);
                return <path key={k} d={`M${x0.toFixed(2)} ${y0.toFixed(2)}L${x1.toFixed(2)} ${y1.toFixed(2)}`} stroke={TONE.ink} strokeWidth={k % 3 === 0 ? 1.2 : 0.7} />;
              })}
              <text x={RX - 10.5} y={RY + 12} textAnchor="middle" fontSize="6" fill={TONE.ink} style={{ fontFamily: "var(--sans)" }}>0</text>
              <text x={RX + 10.5} y={RY + 12} textAnchor="middle" fontSize="6" fill={TONE.ink} style={{ fontFamily: "var(--sans)" }}>72</text>
              <text x={RX} y={RY + 23.5} textAnchor="middle" fontSize="3.8" letterSpacing="1.3" fill={TONE.ink} opacity=".7" style={{ fontFamily: "var(--sans)" }}>RÉSERVE</text>
              <g className="fr-ld-gauge" style={{ transform: `rotate(${gauge(left).toFixed(2)}deg)`, transformOrigin: `${RX}px ${RY}px` }}>
                <Needle cx={RX} cy={RY} angle={0} len={21.5} color={TONE.handA} tail={5.5} w={1.7} />
              </g>
            </Subdial>
          </g>

          <g className="fr-ld-g" data-g="seconds">
            <Subdial cx={SX} cy={SY} r={31} ink={TONE.ink} count={12}>
              <path d={ticks(60, 27, 29, SX, SY)} stroke={TONE.ink} strokeOpacity=".5" strokeWidth=".5" fill="none" />
              {[15, 30, 45, 60].map((n) => {
                const [x, y] = at(n * 6, 18.4, SX, SY);
                return <text key={n} x={x.toFixed(2)} y={(y + 2).toFixed(2)} textAnchor="middle" fontSize="6" fill={TONE.ink} style={{ fontFamily: "var(--sans)" }}>{n}</text>;
              })}
              <Needle cx={SX} cy={SY} angle={REST.second} len={26} color="#4a86d8" tail={8} w={1.7} innerRef={second} />
            </Subdial>
          </g>

          <g className="fr-ld-g" data-g="hands">
            <g filter="url(#fr-bench-sh)">
              <g ref={hour} transform={`rotate(${REST.hour} ${CX} ${CY})`}><Dauphine angle={0} len={76} w={13} a={TONE.handA} b={TONE.handB} /></g>
              <g ref={minute} transform={`rotate(${REST.minute} ${CX} ${CY})`}><Dauphine angle={0} len={116} w={10.5} a={TONE.handA} b={TONE.handB} /></g>
            </g>
            <circle cx={CX} cy={CY} r="6.2" fill={TONE.handB} />
            <circle cx={CX} cy={CY} r="4.6" fill={TONE.handA} />
            <circle cx={CX} cy={CY} r="1.5" fill="rgba(0,0,0,.6)" />
          </g>

          {/* pointer targets, lowest first */}
          <g fill="transparent" stroke="transparent">
            <circle cx={CX} cy={CY} r="132" {...hit("dial")} />
            <circle cx={CX} cy={CY} r="112" fill="none" strokeWidth="24" pointerEvents="stroke" {...hit("indices")} />
            <circle cx={RX} cy={RY} r="33" {...hit("reserve")} />
            <circle cx={SX} cy={SY} r="33" {...hit("seconds")} />
            <circle cx={CX} cy={CY} r="26" {...hit("hands")} />
            <circle cx={CX} cy={CY} r="146" fill="none" strokeWidth="15" pointerEvents="stroke" {...hit("case")} />
            <rect x="346" y="218" width="36" height="44" style={{ cursor: "pointer" }} onPointerEnter={() => setPart("crown")} onClick={wind} />
          </g>

          <g className="fr-ld-mark" style={{ transform: `translate(${active.x}px, ${active.y}px) scale(${(RING[active.key] ?? 15) / 10})` }}>
            <circle r="10" vectorEffect="non-scaling-stroke" /><circle r="10" vectorEffect="non-scaling-stroke" className="fr-ld-ping" />
          </g>
        </WatchFrame>
        <p className="fr-mono fr-ld-note">{still ? t({ en: "Shown at rest, ten past ten", fr: "Montré au repos, à dix heures dix", ar: "معروضة في وضع السكون، العاشرة وعشر دقائق", da: "واقفة، معلّقة على العشرة وعشرة" }) : t({ en: "Set to the time where you are", fr: "Réglé sur l’heure de l’endroit où vous êtes", ar: "مضبوطة على الوقت حيث أنت", da: "مضبوطة على الوقت ديال البلاصة اللي نتا فيها" })}</p>
      </div>

      <div className="fr-ld-side">
        <div className="fr-ld-read">
          <p><span className="fr-mono">{t({ en: "Where you are", fr: "Chez vous", ar: "حيث أنت", da: "فين نتا" })}</span><b dir="ltr">{live ? hm(now) : "10:10"}</b></p>
          <p><span className="fr-mono">{t({ en: "Le Sentier", fr: "Le Sentier", ar: "لو سانتييه", da: "لو سانتييه" })}</span><b dir="ltr">{live ? hm(now, "Europe/Zurich") : "10:10"}</b></p>
          <p><span className="fr-mono">{t({ en: "Beats since midnight", fr: "Battements depuis minuit", ar: "النبضات منذ منتصف الليل", da: "النبضات من نص الليل" })}</span><b ref={beats} dir="ltr">0</b></p>
        </div>

        <div className="fr-ld-parts" role="group" aria-label={t({ en: "Parts of the dial", fr: "Les éléments du cadran", ar: "أجزاء الميناء", da: "الأجزاء ديال الكادران" })}>
          {DIAL_PARTS.map((p, i) => (
            <button key={p.key} type="button" aria-pressed={part === p.key} onPointerEnter={() => setPart(p.key)} onFocus={() => setPart(p.key)} onClick={() => setPart(p.key)}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{t(p.name)}
            </button>
          ))}
        </div>
        <p className="fr-ld-cap" aria-live="polite"><b>{t(active.name)}.</b> {t(active.text)}</p>

        <div className="fr-ld-wind">
          <button type="button" className="fr-btn fr-btn-sm" onClick={wind} disabled={winding}>{winding ? t({ en: "Winding", fr: "Remontage", ar: "جارٍ التعبئة", da: "كنعمّرها" }) : t({ en: "Wind the crown", fr: "Remonter la couronne", ar: "عبّئ التاج", da: "عمّر التاج" })}</button>
          <p aria-live="polite">{status}</p>
        </div>
      </div>
    </div>
  );
}
