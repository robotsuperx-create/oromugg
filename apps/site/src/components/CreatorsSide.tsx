"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";
import { CREATORS, type CreatorVideo } from "@/content/creators";
import { whatsappLink } from "@/lib/site";

/** The reel currently playing with sound: while one is heard, every other reel stays silent and paused. */
let speaking: HTMLVideoElement | null = null;
const SPEAK = "orom:reel-speak";

/** A vertical video that plays muted while on screen; tap to unmute, which silences the others. */
function Reel({ v, label }: { v: CreatorVideo; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        const free = !speaking || speaking === el;
        if (e.intersectionRatio >= 0.6 && !reduce && free) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    // another reel started talking: go quiet and wait
    const onSpeak = (ev: Event) => {
      if ((ev as CustomEvent<HTMLVideoElement>).detail === el) return;
      el.muted = true;
      setMuted(true);
      el.pause();
    };
    window.addEventListener(SPEAK, onSpeak);
    return () => {
      io.disconnect();
      window.removeEventListener(SPEAK, onSpeak);
      if (speaking === el) speaking = null;
    };
  }, []);
  return (
    <button
      type="button"
      className="creator-reel"
      aria-label={label}
      onClick={() => {
        const el = ref.current;
        if (!el) return;
        const next = !muted;
        el.muted = next;
        setMuted(next);
        if (!next) {
          speaking = el;
          window.dispatchEvent(new CustomEvent(SPEAK, { detail: el }));
        } else if (speaking === el) {
          speaking = null;
        }
        el.play().catch(() => {});
      }}
    >
      <video ref={ref} src={v.src} poster={v.poster} muted={muted} loop playsInline preload="metadata" />
      <span className="creator-sound" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor" />
          {muted ? <path d="M22 9l-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
        </svg>
      </span>
    </button>
  );
}

function Empty({ initial, soon }: { initial: string; soon: string }) {
  return (
    <div className="creator-empty">
      <span className="creator-initial display">{initial}</span>
      <span className="text-[13px] text-white/75">{soon}</span>
    </div>
  );
}

export function CreatorsSide({ t, cta }: { t: Dict["creators"]; cta: string }) {
  const people = t.people.map((p, i) => ({ ...p, media: CREATORS[i] }));
  const [lead, ...rest] = people;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h3 className="display text-3xl sm:text-4xl text-snow">{t.heading}</h3>
        <p className="mt-4 text-mist leading-relaxed">{t.intro}</p>
      </div>

      {/* the lead creator: a wide card with her videos on a rail */}
      <article className="creator-lead mt-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] text-lime-ink">{lead.niche} — {lead.city}</p>
            <h4 className="display mt-1 text-4xl sm:text-5xl text-snow">{lead.name}</h4>
          </div>
          <p className="text-mist"><b className="display text-3xl text-snow tabular-nums">{lead.reach}</b></p>
        </header>
        <ul className="creator-rail mt-6">
          {lead.media?.videos.length ? (
            lead.media.videos.map((v, i) => (
              <li key={v.src}><Reel v={v} label={`${lead.name} ${i + 1}`} /></li>
            ))
          ) : (
            [0, 1, 2].map((i) => (
              <li key={i}><Empty initial={lead.name.slice(0, 1)} soon={t.soon} /></li>
            ))
          )}
        </ul>
      </article>

      {/* the rest of the network */}
      <ul className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-4">
        {rest.map((p) => (
          <li key={p.name} className="creator-card">
            <div className="creator-thumb">
              {p.media?.videos[0] ? <Reel v={p.media.videos[0]} label={p.name} /> : <Empty initial={p.name.slice(0, 1)} soon={t.soon} />}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <span className="font-semibold text-snow">{p.name}</span>
              <span className="text-[13px] text-dim tabular-nums">{p.reach}</span>
            </div>
            <p className="text-[14px] text-mist">{p.niche} — {p.city}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-dim">{t.note}</p>

      <div className="mt-10 rounded-2xl bg-panel border border-line p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h4 className="text-2xl font-semibold text-snow">{t.join}</h4>
          <p className="mt-2 text-mist max-w-[38rem]">{t.joinText}</p>
        </div>
        <a href={whatsappLink("Creator — OROM UGG")} className="btn btn-primary shrink-0">{cta}</a>
      </div>
    </div>
  );
}
