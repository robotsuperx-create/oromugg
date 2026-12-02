"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { shouldUseStillScenes } from "@/three/softgl";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import type { PortfolioItem, PortfolioKind } from "@/content/portfolio";
import { demoUrl, whatsappLink } from "@/lib/site";

/**
 * The studio's ring of screens (src/three/ring.ts, copied from oussamastudio), but here it turns
 * by itself: it advances slowly, pauses while the pointer is over it, can be dragged, and a click
 * opens the example in front. Without a GPU it shows the front poster as a still image.
 */
const TINT: Record<PortfolioKind, [number, number, number]> = {
  saas: [0.82, 1.0, 0.09],
  web: [0.82, 1.0, 0.09],
  app: [0.62, 0.8, 0.2],
};
const SPEED = 0.25; // screens per second

type Props = {
  items: PortfolioItem[];
  locale: Locale;
  t: Dict["portfolio"];
  highlight: (it: PortfolioItem) => boolean;
};

export function RingShowcase({ items, locale, t, highlight }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ring = useRef<{ setPosition: (p: number) => void; setHighlight: (on: boolean[]) => void } | null>(null);
  const pos = useRef(0);
  const paused = useRef(false);
  const [still, setStill] = useState(false);
  const [active, setActive] = useState(0);
  const N = items.length;

  const posters = useMemo(
    () => items.map((it) => ({ poster: `/portfolio/${it.poster}-md.webp`, tint: TINT[it.kind] })),
    [items],
  );

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    if (shouldUseStillScenes()) {
      void Promise.resolve().then(() => !cancelled && setStill(true));
      return () => {
        cancelled = true;
      };
    }
    import("@/three/ring").then(({ mountRing }) => {
      if (cancelled || !canvas.current) return;
      const h = mountRing(canvas.current, posters);
      if (!h) return void setStill(true);
      ring.current = h;
      dispose = h.dispose;
    });
    return () => {
      cancelled = true;
      dispose?.();
      ring.current = null;
    };
  }, [posters]);

  // self-rotation: advance continuously, snap the displayed card to the nearest screen
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let shown = -1;
    let acc = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!paused.current) {
        if (reduce) {
          // no continuous motion: step one screen every 4 s
          acc += dt;
          if (acc > 4) {
            acc = 0;
            pos.current = Math.round(pos.current) + 1;
          }
        } else pos.current += dt * SPEED;
      }
      ring.current?.setPosition(pos.current);
      const i = (((Math.round(pos.current) % N) + N) % N);
      if (i !== shown) {
        shown = i;
        setActive(i);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [N]);

  useEffect(() => {
    ring.current?.setHighlight(items.map(highlight));
  }, [items, highlight]);

  // drag to turn, click to open the front example
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let x0 = 0, dragging = false, moved = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      x0 = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - x0;
      x0 = e.clientX;
      moved += Math.abs(dx);
      pos.current -= (dx / Math.max(320, c.clientWidth)) * 4;
    };
    const up = () => {
      if (dragging && moved > 6) pos.current = Math.round(pos.current);
      dragging = false;
    };
    const click = () => {
      if (moved >= 6) return;
      const it = items[(((Math.round(pos.current) % N) + N) % N)];
      const href = demoUrl(it.demo) ?? whatsappLink(`OROM UGG — ${t.likeThis}: ${it.name}`);
      window.open(href, "_blank", "noopener,noreferrer");
    };
    c.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    c.addEventListener("click", click);
    return () => {
      c.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      c.removeEventListener("click", click);
    };
  }, [N, items, t.likeThis]);

  const step = (d: number) => {
    pos.current = Math.round(pos.current) + d;
  };

  const cur = items[active];
  const live = demoUrl(cur.demo);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className="ring-show"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="ring-stage">
        <canvas ref={canvas} className="ring-canvas" aria-hidden="true" />
        {still && (
          <img
            key={cur.slug}
            className="ring-still"
            src={`/portfolio/${cur.poster}-md.webp`}
            alt=""
            width={1024}
            height={640}
            decoding="async"
          />
        )}
        <p className="ring-hint">{t.hint}</p>
      </div>

      <div className="ring-info" aria-live="polite">
        <div className="ring-count tabular-nums" aria-hidden="true">
          <b>{pad(active + 1)}</b> / {pad(N)}
        </div>
        <div className="ring-card" key={cur.slug}>
          <p className="ring-kind">{t.kinds[cur.kind]}</p>
          <h3 translate="no">{cur.name}</h3>
          <p className="ring-line">{cur.line[locale]}</p>
          <p className="ring-stack" dir="ltr">{cur.stack}</p>
        </div>
        <div className="ring-actions">
          <button type="button" className="ring-round" onClick={() => step(-1)} aria-label={t.prev}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="flip-rtl"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          {live ? (
            <a className="btn btn-primary" href={live} target="_blank" rel="noopener noreferrer">{t.view}</a>
          ) : (
            <a className="btn btn-primary" href={whatsappLink(`OROM UGG — ${t.likeThis}: ${cur.name}`)}>{t.likeThis}</a>
          )}
          <button type="button" className="ring-round" onClick={() => step(1)} aria-label={t.next}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="flip-rtl"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
