"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { PhoneBack } from "./Art";

type State = "home" | "drag" | "snapped";

/**
 * Drag the charger onto the phone. Near the coil the magnet takes over and pulls it in; let go
 * close enough and it lands with a little overshoot and starts charging. The puck is a button too:
 * Enter or a tap snaps it, a second press pulls it off.
 */
export function SnapToy() {
  const { t } = useI18n();
  const stage = useRef<HTMLDivElement>(null);
  const puck = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<State>("home");
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [pct, setPct] = useState(23);
  const drag = useRef<{ id: number; dx: number; dy: number; moved: boolean } | null>(null);

  /** Coil centre and the puck's resting place, in stage pixels. */
  const geo = () => {
    const s = stage.current!.getBoundingClientRect();
    const coil = stage.current!.querySelector(".ox-pb-coil")!.getBoundingClientRect();
    const rtl = document.documentElement.dir === "rtl";
    return {
      s,
      target: { x: coil.left - s.left + coil.width / 2, y: coil.top - s.top + coil.height / 2 },
      home: { x: rtl ? s.width * 0.2 : s.width * 0.8, y: s.height * 0.62 },
      reach: coil.width * 1.6,
    };
  };

  useEffect(() => {
    if (state !== "snapped") return;
    const id = setInterval(() => setPct((p) => (p >= 100 ? 100 : p + 1)), 420);
    return () => clearInterval(id);
  }, [state]);

  const snapIn = () => { setPos(geo().target); setState("snapped"); };
  const release = () => { setPos(null); setState("home"); setPct(23); };

  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    if (state === "snapped") { release(); return; }
    const g = geo();
    const r = puck.current!.getBoundingClientRect();
    drag.current = { id: e.pointerId, dx: e.clientX - (r.left + r.width / 2), dy: e.clientY - (r.top + r.height / 2), moved: false };
    puck.current!.setPointerCapture(e.pointerId);
    setPos({ x: r.left - g.s.left + r.width / 2, y: r.top - g.s.top + r.height / 2 });
    setState("drag");
  };
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.moved = true;
    const g = geo();
    let x = e.clientX - g.s.left - d.dx, y = e.clientY - g.s.top - d.dy;
    const dist = Math.hypot(g.target.x - x, g.target.y - y);
    if (dist < g.reach) {
      // the closer it gets, the harder the magnet pulls
      const k = Math.pow(1 - dist / g.reach, 1.6) * 0.85;
      x += (g.target.x - x) * k;
      y += (g.target.y - y) * k;
    }
    setPos({ x: Math.max(0, Math.min(g.s.width, x)), y: Math.max(0, Math.min(g.s.height, y)) });
  };
  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) { snapIn(); return; }
    const g = geo();
    const p = pos ?? g.home;
    if (Math.hypot(g.target.x - p.x, g.target.y - p.y) < g.reach * 0.75) snapIn();
    else release();
  };

  const label = state === "snapped"
    ? t({ en: "Charger on the phone. Press to pull it off.", fr: "Chargeur sur le téléphone. Appuyez pour le retirer.", ar: "الشاحن على الهاتف. اضغط لنزعه.", da: "الشارجور لاصق فالتيليفون. ضغط باش تحيّدو." })
    : t({ en: "Charger. Drag it onto the phone, or press to snap it on.", fr: "Chargeur. Glissez-le sur le téléphone, ou appuyez pour le fixer.", ar: "الشاحن. اسحبه إلى الهاتف أو اضغط لتثبيته.", da: "الشارجور. جرّو للتيليفون ولا ضغط باش يتلصق." });

  return (
    <div className="ox-toy" ref={stage} data-state={state}>
      <div className="ox-toy-phone"><PhoneBack layout="disc" /></div>
      <button
        ref={puck} type="button" className="ox-puck" aria-label={label}
        style={pos ? { left: pos.x, top: pos.y } : undefined}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { drag.current = null; release(); }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (state === "snapped") release(); else snapIn(); } }}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" className="ox-puck-rim" />
          <circle cx="50" cy="50" r="38" className="ox-puck-face" />
          <circle cx="50" cy="50" r="46" className="ox-puck-charge" style={{ strokeDashoffset: 289 - (289 * pct) / 100 }} pathLength={289} />
        </svg>
        <span className="ox-puck-cable" aria-hidden="true" />
      </button>
      <p className="ox-toy-status" role="status">
        {state === "snapped"
          ? <><b dir="ltr">15 W</b> {t({ en: "charging", fr: "en charge", ar: "يشحن", da: "كيشارجي" })} · <span dir="ltr">{pct}%</span></>
          : state === "drag"
            ? t({ en: "Closer. Feel it pull?", fr: "Plus près. Vous sentez l’attraction ?", ar: "اقترب أكثر. هل تشعر بالجذب؟", da: "قرّب كثر. حسّيتي بيه كيجبد؟" })
            : t({ en: "Drag the charger onto the phone.", fr: "Glissez le chargeur sur le téléphone.", ar: "اسحب الشاحن إلى الهاتف.", da: "جرّ الشارجور للتيليفون." })}
      </p>
      {state === "snapped" && <button type="button" className="ox-toy-reset" onClick={release}>{t({ en: "Pull it off", fr: "Le retirer", ar: "انزعه", da: "حيّدو" })}</button>}
    </div>
  );
}
