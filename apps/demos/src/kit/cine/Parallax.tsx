"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Sets --px / --py (pixels, eased) on its element from the pointer's offset from the viewport centre.
 * Children move with `translate: calc(var(--px) * 0.4) calc(var(--py) * 0.4)` and so on, so layers
 * drift at different depths. Touch screens and reduced motion get a still composition.
 */
export function Parallax({ strength = 24, className = "", style, children, as: Tag = "div" }: { strength?: number; className?: string; style?: CSSProperties; children: ReactNode; as?: "div" | "section" | "header" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--px", `${x.toFixed(2)}px`);
      el.style.setProperty("--py", `${y.toFixed(2)}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = ((e.clientX / innerWidth) * 2 - 1) * strength;
      ty = ((e.clientY / innerHeight) * 2 - 1) * strength;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, [strength]);
  const T = Tag as "div";
  return <T ref={ref as React.RefObject<HTMLDivElement>} className={className} style={style}>{children}</T>;
}
