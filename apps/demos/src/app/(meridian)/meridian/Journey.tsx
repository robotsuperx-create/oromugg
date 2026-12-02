"use client";
import { useEffect, useRef } from "react";
import { useI18n } from "@/kit/i18n/client";
import { EuropeMap } from "./EuropeMap";
import { polyPath, xyOf, pct, type View } from "./map";
import { PHOTOS, PHOTO_META, SHIPMENTS, STEPS, city, photoSrc } from "./data";

/** The lane the story follows: the nightly block train, Rotterdam to Milan. */
const ROUTE = ["Rotterdam", "Duisburg", "Basel", "Milan"];
/** Desktop: the whole map pushed right so the corridor sits clear of the step card. Phone: the corridor only. */
const WIDE: View = { x: -80, y: 0, w: 1000, h: 640 };
const WIDE_RTL: View = { x: 100, y: 0, w: 1000, h: 640 };
const TALL: View = { x: 250, y: 82, w: 420, h: 370 };

function Hud({ i }: { i: number }) {
  const { t, num } = useI18n();
  if (i === 0) {
    return (
      <>
        <p className="md-mono md-hud-k">{t({ en: "Dock scan · Waalhaven 07", fr: "Scan à quai · Waalhaven 07", ar: "مسح عند الرصيف · Waalhaven 07", da: "سكان عند الكاي · Waalhaven 07" })}</p>
        {PHOTOS.dock && (
          <span className="md-hud-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc("dock")} alt="" width={PHOTO_META.dock.w} height={PHOTO_META.dock.h} loading="lazy" decoding="async" />
            <i aria-hidden="true" />
          </span>
        )}
        <dl className="md-hud-list">
          <div><dt>{t({ en: "Booked", fr: "Réservé", ar: "الحجز", da: "الحجز" })}</dt><dd>10:42</dd></div>
          <div><dt>{t({ en: "Truck at the dock", fr: "Camion à quai", ar: "الشاحنة عند الرصيف", da: "الكاميو عند الكاي" })}</dt><dd>13:55</dd></div>
          <div><dt>{t({ en: "Pallets scanned", fr: "Palettes scannées", ar: "المنصّات الممسوحة", da: "الپاليطات المسكانيين" })}</dt><dd>{t({ en: "22 of 22", fr: "22 sur 22", ar: "22 من 22", da: "22 من 22" })}</dd></div>
          <div><dt>{t({ en: "Weighed", fr: "Pesé", ar: "الوزن", da: "الوزن" })}</dt><dd>{t({ en: `${num(14600)} kg`, fr: `${num(14600)} kg`, ar: `${num(14600)} كغ`, da: `${num(14600)} كيلو` })}</dd></div>
          <div><dt>{t({ en: "Photos on file", fr: "Photos au dossier", ar: "الصور في الملف", da: "التصاور ف الملف" })}</dt><dd>22</dd></div>
        </dl>
      </>
    );
  }
  if (i === 1) {
    return (
      <>
        <p className="md-mono md-hud-k">{t({ en: "Linehaul · Block train 4117", fr: "Traction · Train complet 4117", ar: "النقل الرئيسي · القطار الكامل 4117", da: "الطريق الطويلة · التران الكامل 4117" })}</p>
        <p className="md-hud-big" dir="ltr">21:40 <span aria-hidden="true">→</span><span className="md-sr">{t({ en: " to ", fr: " à ", ar: " إلى ", da: " حتى ل " })}</span> 19:30</p>
        <p className="md-hud-sub">{t({ en: `Rotterdam to Milan, ${num(1042)} km on rail`, fr: `De Rotterdam à Milan, ${num(1042)} km sur rail`, ar: `من روتردام إلى ميلانو، ${num(1042)} كم بالقطار`, da: `من روتردام حتى لميلانو، ${num(1042)} كم فالتران` })}</p>
        <div className="md-hud-rule" aria-hidden="true"><i style={{ width: "70%" }} /><b style={{ left: "70%" }} /></div>
        <dl className="md-hud-list">
          <div><dt>{t({ en: "Passed Basel", fr: "Passé à Bâle", ar: "المرور ببازل", da: "دوز من بازل" })}</dt><dd>07:12</dd></div>
          <div><dt>{t({ en: "Against road", fr: "Par rapport à la route", ar: "مقارنةً بالطريق", da: "مقارنة مع الطريق" })}</dt><dd>{t({ en: "70% less CO₂e", fr: "70 % de CO₂e en moins", ar: "أقل بـ 70% من CO₂e", da: "CO₂e ناقص ب 70%" })}</dd></div>
          <div><dt>{t({ en: "Position", fr: "Position", ar: "الموقع", da: "البلاصة" })}</dt><dd>{t({ en: "every 5 min", fr: "toutes les 5 min", ar: "كل 5 دقائق", da: "كل 5 دقايق" })}</dd></div>
        </dl>
      </>
    );
  }
  return (
    <>
      <p className="md-mono md-hud-k">{t({ en: "Delivery · Milan, receiver’s dock", fr: "Livraison · Milan, quai du destinataire", ar: "التسليم · ميلانو، رصيف المستلم", da: "التسليم · ميلانو، الكاي ديال اللي غادي يستلم" })}</p>
      <p className="md-hud-sub">{t({ en: "Window chosen by the receiver", fr: "Créneau choisi par le destinataire", ar: "النافذة يختارها المستلم", da: "الوقت كيختارو اللي غادي يستلم" })}</p>
      <p className="md-hud-windows" dir="ltr"><span>08 – 10</span><span data-on>10 – 12</span><span>12 – 14</span><span>14 – 16</span></p>
      <div className="md-hud-sign">
        <svg viewBox="0 0 120 44" aria-hidden="true"><path d="M6 30c8-14 12-20 15-17 3 4-7 22-3 22 5 0 9-19 14-19 4 0-2 15 2 15 5 0 6-12 11-12 3 0 1 9 5 9 6 0 9-13 16-13 5 0 2 10 8 10 7 0 12-6 30-9" /></svg>
        <dl className="md-hud-list">
          <div><dt>{t({ en: "Courier called", fr: "Appel du livreur", ar: "اتصال الساعي", da: "الليفرور عيّط" })}</dt><dd>10:31</dd></div>
          <div><dt>{t({ en: "Signed", fr: "Signé", ar: "التوقيع", da: "السينياتور" })}</dt><dd>10:46</dd></div>
        </dl>
      </div>
    </>
  );
}

/** The corridor twice: a dashed plan, and the travelled line that CSS draws further at every step. */
function Route() {
  return (
    <g className="md-story-route">
      <path className="md-rt-todo" d={polyPath(ROUTE.map(xyOf))} />
      <path className="md-rt-done" pathLength={100} d={polyPath(ROUTE.map(xyOf))} />
    </g>
  );
}

/**
 * The network map stays on screen while three steps scroll past it. The step in view sets data-step
 * on the section; CSS draws the route further down the corridor, lights the hubs in play and swaps
 * the readout beside the map. Without JavaScript the first step's state is shown and all three read in order.
 */
export function Journey() {
  const { t, rtl } = useI18n();
  // right to left the step cards sit on the right, so the map moves the corridor the other way
  const wide = rtl ? WIDE_RTL : WIDE;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-i]")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) el.setAttribute("data-step", e.target.getAttribute("data-i") ?? "0");
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  const load = SHIPMENTS[0];
  return (
    <section ref={root} className="md-journey" id="how" data-step="0" aria-labelledby="how-title" data-no-motion>
      <header className="md-wrap md-head md-journey-head">
        <div>
          <p className="md-mono md-eyebrow"><span className="md-dot" aria-hidden="true" />{t({ en: "02 · How a load moves", fr: "02 · Le parcours d’un envoi", ar: "02 · كيف تتحرّك الشحنة", da: "02 · كيفاش كتمشي الشحنة" })}</p>
          <h2 id="how-title">{t({ en: <>Dock to door, <em>one plan.</em></>, fr: <>Du quai à la porte, <em>un seul plan.</em></>, ar: <>من الرصيف إلى الباب، <em>خطة واحدة.</em></>, da: <>من الكاي حتى للباب، <em>خطة وحدة.</em></> })}</h2>
        </div>
        <p>{t({ en: <>Follow one booking, {load.ref}: {t(load.pieces)} of solar inverters from {load.from} to {load.to} on the night train. The same three steps run under every load we carry.</>, fr: <>Suivez une réservation, {load.ref} : {t(load.pieces)} d’onduleurs solaires de {t(city(load.from))} à {t(city(load.to))} dans le train de nuit. Les trois mêmes étapes s’appliquent à chaque envoi que nous transportons.</>, ar: <>تابع حجزًا واحدًا، <bdi dir="ltr">{load.ref}</bdi>: {t(load.pieces)} من عاكسات الطاقة الشمسية من {t(city(load.from))} إلى {t(city(load.to))} في قطار الليل. الخطوات الثلاث نفسها تتكرّر مع كل شحنة ننقلها.</>, da: <>تبّع حجز واحد، <bdi dir="ltr">{load.ref}</bdi>: {t(load.pieces)} ديال الأونديلورات الشمسية من {t(city(load.from))} حتى ل {t(city(load.to))} ف تران الليل. نفس التلاتة ديال الخطوات كتدار مع كل شحنة كنهزّوها.</> })}</p>
      </header>
      <div className="cn-story md-pin">
        <div className="cn-story-stage md-stage" aria-hidden="true">
          <div className="md-stage-map md-stage-wide">
            <EuropeMap id="jw" view={wide} sea overlay={<span className="md-pos md-story-pos" style={pct(wide, xyOf("Basel"))}><i /></span>}><Route /></EuropeMap>
          </div>
          <div className="md-stage-map md-stage-tall">
            <EuropeMap id="jt" view={TALL} overlay={<span className="md-pos md-story-pos" style={pct(TALL, xyOf("Basel"))}><i /></span>}><Route /></EuropeMap>
          </div>
          <div className="md-stage-fade" />
          <div className="md-hud">
            {STEPS.map((s, i) => <div key={s.n} className="md-hud-panel" data-h={i}><Hud i={i} /></div>)}
          </div>
          <ol className="md-stage-ticks md-mono">
            {STEPS.map((s, i) => <li key={s.n} data-h={i}><b>{s.n}</b><span>{t(s.tick)}</span></li>)}
          </ol>
        </div>
        <div className="cn-story-steps md-steps">
          {STEPS.map((s, i) => (
            <div key={s.n} className="cn-story-step" data-i={i}>
              <article className="md-step">
                <p className="md-mono md-step-n"><b>{s.n}</b> / 03</p>
                <h3>{t(s.title)}</h3>
                <p>{t(s.text)}</p>
                <p className="md-mono md-step-detail">{t(s.detail)}</p>
                <div className="md-step-hud"><Hud i={i} /></div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
