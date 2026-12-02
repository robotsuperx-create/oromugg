"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Quiet scroll reveals for the whole store (the shared motion layer is switched off for this site: a small-run
 * fashion house should not blur, tilt or pull its buttons). Elements marked `data-rise` that start below the
 * fold are held back and rise in as they enter the viewport. Anything already on screen is left alone, and
 * without JavaScript or with reduced motion nothing is ever hidden.
 */
export function Reveals() {
  const path = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.dataset.rise = "in";
        io.unobserve(el);
        // once it has settled, hand the element back to its own transitions (hover states and the like)
        timers.push(setTimeout(() => { el.dataset.rise = "done"; }, 2600));
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    const fold = innerHeight * 0.94;
    for (const el of Array.from(document.querySelectorAll<HTMLElement>(".ml [data-rise]"))) {
      const state = el.dataset.rise;
      if (state === "in" || state === "done") continue;
      // an element armed by an earlier run of this effect only needs watching again
      if (state !== "armed") {
        if (el.getBoundingClientRect().top < fold) continue;
        el.dataset.rise = "armed";
      }
      io.observe(el);
    }
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [path]);
  return null;
}
