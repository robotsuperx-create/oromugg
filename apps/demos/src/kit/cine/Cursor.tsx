"use client";
import { useEffect, useRef } from "react";

/**
 * A soft ring that trails the pointer and grows over links and buttons. Fine pointers only;
 * the system cursor stays visible so nothing is lost if the ring lags.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0, shown = false;
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) { shown = true; x = tx; y = ty; el.setAttribute("data-on", ""); }
      const t = e.target as HTMLElement | null;
      el.toggleAttribute("data-big", !!t?.closest?.("a,button,[data-cursor]"));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => { shown = false; el.removeAttribute("data-on"); };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={ref} className="cn-cursor" aria-hidden="true" />;
}
