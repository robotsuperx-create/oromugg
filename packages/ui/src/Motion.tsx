"use client";
import { useEffect } from "react";
import "./motion.css";

/**
 * Page-wide motion layer. Drop <Motion /> once in a page and it:
 *  - reveals content as it scrolls into view (staggered per section),
 *  - wipes headings in line by line,
 *  - tilts cards and pulls buttons toward the pointer,
 *  - counts numbers up the first time they appear,
 *  - shows a thin reading-progress bar.
 * It only writes data-* attributes, CSS custom properties and the nodeValue of
 * existing text nodes, so React keeps full ownership of the DOM it rendered.
 * Everything is skipped under prefers-reduced-motion.
 */
const REVEAL = "h1,h2,h3,h4,p,li,article,figure,img,picture,video,form,details,blockquote,table,dl,[data-reveal]";
const SKIP = "[data-no-motion],header,nav,footer,dialog,[role=dialog],[role=note],.ob-defs";
const BTN = "a[class*=btn],button[class*=btn],a[class*=cta],button[class*=cta],[data-magnetic]";
const NUM = /^([^\d-]{0,2})(-?[\d,]+(?:\.\d+)?)([^\d]{0,4})$/;

export function Motion({ root = "body" }: { root?: string }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = document.querySelector<HTMLElement>(root) ?? document.body;
    const cleanups: (() => void)[] = [];
    host.setAttribute("data-motion", "on");

    // reveal: tag candidates below the top of the page, stagger siblings inside each section
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).setAttribute("data-m-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const heads = new Map<Element, HTMLElement[]>();
    const hio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          heads.get(e.target)?.forEach((h) => h.setAttribute("data-m-in", ""));
          heads.delete(e.target);
          hio.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    let firstPass = true;
    const tag = () => {
      const groups = new Map<Element, number>();
      const fold = innerHeight;
      host.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (seen.has(el) || el.closest(SKIP)) return;
        // only the outermost candidate animates, so nested items do not double-move
        const outer = el.parentElement?.closest(REVEAL);
        if (outer && host.contains(outer) && !outer.closest(SKIP) && outer !== el && seen.has(outer)) return;
        seen.add(el);
        // already on screen when the page opens: leave it visible (no flicker, no delayed first paint)
        if (firstPass && el.getBoundingClientRect().top < fold) return;
        const section = el.closest("section,main,[data-section]") ?? host;
        const i = groups.get(section) ?? 0;
        groups.set(section, i + 1);
        el.style.setProperty("--m-i", String(Math.min(i, 8)));
        if (/^H[1-3]$/.test(el.tagName)) {
          // a masked heading has no visible area, so watch its parent instead
          el.setAttribute("data-m-head", "");
          const parent = el.parentElement ?? host;
          const list = heads.get(parent) ?? [];
          list.push(el);
          heads.set(parent, list);
          hio.observe(parent);
        } else {
          el.setAttribute("data-m-reveal", "");
          io.observe(el);
        }
      });
    };
    tag();
    firstPass = false;
    // content that mounts later (tabs, steps, toasts) joins in
    const mo = new MutationObserver(() => tag());
    mo.observe(host, { childList: true, subtree: true });
    cleanups.push(() => { io.disconnect(); hio.disconnect(); mo.disconnect(); });

    // counters
    const counted = new WeakSet<Element>();
    const cio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        cio.unobserve(e.target);
        const node = e.target.firstChild as Text | null;
        if (!node || node.nodeType !== 3) continue;
        const original = node.nodeValue ?? "";
        const m = original.trim().match(NUM);
        if (!m) continue;
        const target = parseFloat(m[2].replace(/,/g, ""));
        if (!isFinite(target) || target === 0) continue;
        const decimals = (m[2].split(".")[1] ?? "").length;
        const comma = m[2].includes(",");
        const t0 = performance.now();
        const dur = 1100;
        const step = (t: number) => {
          if (node.nodeValue !== null && node.dataset_written && node.nodeValue !== node.dataset_written) return; // React changed it
          const k = Math.min(1, (t - t0) / dur);
          const v = target * (1 - Math.pow(1 - k, 3));
          const s = comma ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
          const out = k < 1 ? `${m[1]}${s}${m[3]}` : original;
          node.nodeValue = out;
          node.dataset_written = out;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.6 });
    host.querySelectorAll<HTMLElement>("[data-count], dd, dl b, [class*=stat] b, [class*=kpi] b, [class*=figure] b, [class*=proof] b").forEach((el) => {
      if (counted.has(el) || el.closest(SKIP) || el.closest("button,a,label,form") || el.childNodes.length !== 1) return;
      if (!NUM.test((el.textContent ?? "").trim())) return;
      counted.add(el);
      cio.observe(el);
    });
    cleanups.push(() => cio.disconnect());

    // pointer effects (fine pointers only)
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const onMove = (ev: PointerEvent) => {
        const t = ev.target as HTMLElement | null;
        if (!t?.closest) return;
        const card = t.closest<HTMLElement>("article,[data-tilt]");
        if (card && !card.closest(SKIP) && host.contains(card)) {
          if (!card.hasAttribute("data-m-tilt")) {
            const tr = getComputedStyle(card).transform;
            if (tr && tr !== "none" && !card.hasAttribute("data-tilt")) return;
            const cs = getComputedStyle(card);
            if (getComputedStyle(card, "::after").content !== "none") card.setAttribute("data-m-noglare", "");
            else if (cs.position === "static") card.style.position = "relative";
            card.setAttribute("data-m-tilt", "");
          }
          const r = card.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--m-rx", `${(-y * 5).toFixed(2)}deg`);
          card.style.setProperty("--m-ry", `${(x * 6).toFixed(2)}deg`);
          card.style.setProperty("--m-gx", `${((x + 0.5) * 100).toFixed(1)}%`);
          card.style.setProperty("--m-gy", `${((y + 0.5) * 100).toFixed(1)}%`);
          card.setAttribute("data-m-hover", "");
        }
        const btn = t.closest<HTMLElement>(BTN);
        if (btn && host.contains(btn)) {
          const r = btn.getBoundingClientRect();
          btn.style.setProperty("--m-mx", `${((ev.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
          btn.style.setProperty("--m-my", `${((ev.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px`);
          btn.setAttribute("data-m-mag", "");
        }
      };
      const onOut = (ev: PointerEvent) => {
        const t = ev.target as HTMLElement | null;
        const rel = ev.relatedTarget as Node | null;
        const card = t?.closest?.<HTMLElement>("[data-m-tilt]");
        if (card && !(rel && card.contains(rel))) { card.style.setProperty("--m-rx", "0deg"); card.style.setProperty("--m-ry", "0deg"); card.removeAttribute("data-m-hover"); }
        const btn = t?.closest?.<HTMLElement>("[data-m-mag]");
        if (btn && !(rel && btn.contains(rel))) { btn.style.setProperty("--m-mx", "0px"); btn.style.setProperty("--m-my", "0px"); }
      };
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerout", onOut, { passive: true });
      cleanups.push(() => { host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerout", onOut); });
    }

    // reading progress
    const bar = document.createElement("div");
    bar.className = "m-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => { removeEventListener("scroll", onScroll); bar.remove(); });

    return () => { cleanups.forEach((f) => f()); host.removeAttribute("data-motion"); };
  }, [root]);
  return null;
}

declare global {
  interface Text { dataset_written?: string }
}
