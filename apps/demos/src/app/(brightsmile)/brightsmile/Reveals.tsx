"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Quiet scroll reveals. Blocks marked `data-rise` that start below the fold are held back and lift in as they
 * arrive; anything already on screen is left alone. Without JavaScript, or with reduced motion, nothing is hidden.
 */
export function Reveals() {
  const path = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.rise = "in";
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    const fold = innerHeight * 0.92;
    for (const el of Array.from(document.querySelectorAll<HTMLElement>(".bs [data-rise]"))) {
      if (el.dataset.rise === "in") continue;
      if (el.dataset.rise !== "armed") {
        if (el.getBoundingClientRect().top < fold) continue;
        el.dataset.rise = "armed";
      }
      io.observe(el);
    }
    return () => io.disconnect();
  }, [path]);
  return null;
}
