"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ratioValue, type Ratio, type StudioBrand } from "@/content/studio";
import type { Locale } from "@/i18n/config";
import { fill, type StudioDict } from "@/i18n/studio";

type Assets = Record<string, { ready: boolean; small: boolean }>;
type Props = { brands: StudioBrand[]; assets: Assets; locale: Locale; t: StudioDict; siteHref: Record<string, string> };

type Tile =
  | { kind: "reel"; id: string; ratio: Ratio; seconds: number; story?: boolean }
  | { kind: "still"; id: string; ratio: Ratio; alt: string; n: number };

/** Stills are delivered at 1600 px on the long side, optional "-sm" copies at 960. */
const LONG = 1600;
const SMALL = 960;
const size = (r: Ratio, long: number) => {
  const a = ratioValue(r);
  return a <= 1 ? { w: Math.round(long * a), h: long } : { w: long, h: Math.round(long / a) };
};
const pad = (n: number) => String(n).padStart(2, "0");
const base = (slug: string) => `/studio/${slug}`;

function tilesOf(b: StudioBrand, locale: Locale): Tile[] {
  return [
    ...b.reels.map((r) => ({ kind: "reel" as const, id: r.id, ratio: r.ratio, seconds: r.seconds, story: r.story })),
    ...b.stills.map((s, i) => ({ kind: "still" as const, id: s.id, ratio: s.ratio, alt: s.alt[locale], n: i + 1 })),
  ];
}

/** Muted loops only for people who have not asked for less motion or less data. */
function useMotionOk() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const update = () => setOk(!mq.matches && !saveData);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ok;
}

/**
 * The campaigns, one rail per brand. Picking a brand lays its whole campaign out as a justified grid.
 * Nothing heavy loads before it scrolls near: stills are lazy, reels mount their video only when close
 * and play (muted) only while mostly on screen.
 */
export function StudioGallery({ brands, assets, locale, t, siteHref }: Props) {
  const [filter, setFilter] = useState<string>("all");
  const [box, setBox] = useState<{ b: number; i: number } | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();

  const pick = (k: string) => {
    setFilter(k);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  };

  const open = (b: number, i: number, from: HTMLElement) => {
    opener.current = from;
    setBox({ b, i });
  };

  return (
    <div className="studio" ref={top}>
      <div className="studio-bar">
        <div className="wrap">
          <div role="group" aria-label={t.filterLabel} className="studio-filters">
            {["all", ...brands.map((b) => b.slug)].map((k) => {
              const b = brands.find((x) => x.slug === k);
              return (
                <button key={k} type="button" aria-pressed={filter === k} onClick={() => pick(k)} style={b ? ({ ["--accent" as string]: b.accent }) : undefined}>
                  {b ? <><i aria-hidden="true" /><span translate="no">{b.name}</span></> : t.all}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {brands.map((b, bi) => (
        <BrandBlock
          key={b.slug}
          brand={b}
          index={bi}
          total={brands.length}
          tiles={tilesOf(b, locale)}
          ready={assets[b.slug]?.ready ?? false}
          small={assets[b.slug]?.small ?? false}
          hidden={filter !== "all" && filter !== b.slug}
          solo={filter === b.slug}
          locale={locale}
          t={t}
          href={siteHref[b.slug]}
          motionOk={motionOk && box === null}
          onOpen={(i, el) => open(bi, i, el)}
        />
      ))}

      {box && (
        <Lightbox
          brand={brands[box.b]}
          tiles={tilesOf(brands[box.b], locale)}
          index={box.i}
          ready={assets[brands[box.b].slug]?.ready ?? false}
          t={t}
          onIndex={(i) => setBox({ b: box.b, i })}
          onClose={() => {
            setBox(null);
            requestAnimationFrame(() => opener.current?.focus());
          }}
        />
      )}
    </div>
  );
}

type BlockProps = {
  brand: StudioBrand;
  index: number;
  total: number;
  tiles: Tile[];
  ready: boolean;
  small: boolean;
  hidden: boolean;
  solo: boolean;
  locale: Locale;
  t: StudioDict;
  href: string;
  motionOk: boolean;
  onOpen: (i: number, el: HTMLElement) => void;
};

function BrandBlock({ brand: b, index, total, tiles, ready, small, hidden, solo, locale, t, href, motionOk, onOpen }: BlockProps) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const x = Math.abs(el.scrollLeft); // negative in right-to-left pages
    setEdge({ start: x < 4, end: x + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure, solo, hidden]);

  const scroll = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const stills = tiles.filter((x) => x.kind === "still").length;

  return (
    <article
      className={`brand${solo ? " is-solo" : ""}`}
      id={`studio-${b.slug}`}
      data-brand={b.slug}
      hidden={hidden}
      aria-labelledby={`brand-${b.slug}`}
      style={{ ["--accent" as string]: b.accent, ["--tone" as string]: b.tone }}
    >
      <header className="wrap brand-head">
        <span className="brand-no mono" aria-hidden="true">{pad(index + 1)} / {pad(total)}</span>
        <div className="brand-id">
          <p className="brand-meta mono"><span>{b.category[locale]}</span><span>{t.example}</span></p>
          <h3 id={`brand-${b.slug}`} translate="no">{b.name}</h3>
          <p className="brand-idea">{b.idea[locale]}</p>
        </div>
        <div className="brand-actions">
          {href && <a className="btn btn-glass btn-sm brand-site" href={href} target="_blank" rel="noopener noreferrer">
            {t.site}
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>}
          {!solo && (
            <span className="brand-arrows">
              <button type="button" className="round" onClick={() => scroll(-1)} disabled={edge.start} aria-label={t.back}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="round" onClick={() => scroll(1)} disabled={edge.end} aria-label={t.more}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </span>
          )}
        </div>
      </header>

      <ul className="rail" ref={rail} aria-label={fill(t.campaign, { brand: b.name })}>
        {tiles.map((tile, i) => (
          <li key={tile.id} className={`tile-slot is-${tile.kind}`} style={{ ["--ar" as string]: ratioValue(tile.ratio) }}>
            {tile.kind === "reel" ? (
              <ReelTile slug={b.slug} tile={tile} ready={ready} motionOk={motionOk && !hidden} t={t} onOpen={(el) => onOpen(i, el)} />
            ) : (
              <button
                type="button"
                className="tile"
                aria-haspopup="dialog"
                aria-describedby={`${b.slug}-${tile.id}-n`}
                onClick={(e) => onOpen(i, e.currentTarget)}
              >
                <Still slug={b.slug} tile={tile} ready={ready} small={small} />
                <span className="tile-n mono" id={`${b.slug}-${tile.id}-n`}>
                  <span className="sr">{fill(t.open, { i: tile.n, n: stills })}</span>
                  <span aria-hidden="true">{tile.ratio}</span>
                </span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Still({ slug, tile, ready, small, big }: { slug: string; tile: Extract<Tile, { kind: "still" }>; ready: boolean; small: boolean; big?: boolean }) {
  if (!ready) return <span className="tile-frame" role="img" aria-label={tile.alt}><span className="mono" aria-hidden="true">{tile.id} · {tile.ratio}</span></span>;
  const full = size(tile.ratio, LONG);
  const sm = size(tile.ratio, SMALL);
  const a = ratioValue(tile.ratio);
  return (
    <img
      src={`${base(slug)}/${tile.id}.webp`}
      srcSet={small ? `${base(slug)}/${tile.id}-sm.webp ${sm.w}w, ${base(slug)}/${tile.id}.webp ${full.w}w` : undefined}
      sizes={big ? "(max-width: 760px) 100vw, 70vw" : `(max-width: 760px) ${Math.round(a * 460)}px, ${Math.round(a * 520)}px`}
      alt={tile.alt}
      width={full.w}
      height={full.h}
      loading={big ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function ReelTile({ slug, tile, ready, motionOk, t, onOpen }: { slug: string; tile: Extract<Tile, { kind: "reel" }>; ready: boolean; motionOk: boolean; t: StudioDict; onOpen: (el: HTMLElement) => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const wantVideo = ready && motionOk;

  // mount the video only when the tile comes close to the screen
  useEffect(() => {
    const el = btn.current;
    if (!el || !wantVideo || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, [wantVideo, near]);

  // play while at least 60% of it is on screen, pause otherwise
  useEffect(() => {
    const el = btn.current;
    const v = vid.current;
    if (!el || !v || !near) return;
    if (!wantVideo) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.6) {
          v.muted = true;
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [near, wantVideo]);

  const secs = fill(t.secs, { n: tile.seconds });
  return (
    <button ref={btn} type="button" className="tile tile-reel" aria-haspopup="dialog" aria-label={tile.story ? t.playFilm : fill(t.play, { n: tile.seconds })} onClick={(e) => onOpen(e.currentTarget)}>
      {ready ? (
        <img src={`${base(slug)}/${tile.id}.jpg`} alt="" width={900} height={1600} loading="lazy" decoding="async" />
      ) : (
        <span className="tile-frame" aria-hidden="true"><span className="mono">{tile.id} · {tile.ratio}</span></span>
      )}
      {near && wantVideo && (
        <video
          ref={vid}
          className={playing ? "is-on" : undefined}
          src={`${base(slug)}/${tile.id}.mp4`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}
      <span className="reel-chip mono" aria-hidden="true"><i />{t.reel} · {secs}</span>
      <span className="reel-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
        <span>{t.tapSound}</span>
      </span>
    </button>
  );
}

type BoxProps = { brand: StudioBrand; tiles: Tile[]; index: number; ready: boolean; t: StudioDict; onIndex: (i: number) => void; onClose: () => void };

/** One modal for the whole campaign: stills full size, reels with sound and controls. */
function Lightbox({ brand, tiles, index, ready, t, onIndex, onClose }: BoxProps) {
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const tile = tiles[index];
  const n = tiles.length;
  const go = useCallback((d: number) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const d = dlg.current;
    if (d && !d.open) d.showModal();
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, [index]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if ((e.target as HTMLElement).tagName === "VIDEO") return; // the player seeks with arrows
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    e.preventDefault();
    go((e.key === "ArrowRight") !== rtl ? 1 : -1);
  };

  const caption = tile.kind === "still" ? tile.alt : `${tile.story ? t.film : t.reel} · ${fill(t.secs, { n: tile.seconds })}`;

  return (
    <dialog
      ref={dlg}
      className="lightbox"
      aria-labelledby="lb-title"
      onClose={onClose}
      onKeyDown={onKey}
      onClick={(e) => e.target === e.currentTarget && dlg.current?.close()}
      style={{ ["--accent" as string]: brand.accent, ["--tone" as string]: brand.tone }}
    >
      <div className="lb-in">
        <figure className="lb-stage" style={{ ["--ar" as string]: ratioValue(tile.ratio) }}>
          {tile.kind === "still" ? (
            <Still key={tile.id} slug={brand.slug} tile={tile} ready={ready} small={false} big />
          ) : ready ? (
            <video key={tile.id} ref={vid} src={`${base(brand.slug)}/${tile.id}.mp4`} poster={`${base(brand.slug)}/${tile.id}.jpg`} controls playsInline loop />
          ) : (
            <span className="tile-frame" role="img" aria-label={caption}><span className="mono" aria-hidden="true">{tile.id} · {tile.ratio}</span></span>
          )}
        </figure>
        <div className="lb-bar">
          <div className="lb-cap">
            <p className="mono" id="lb-title"><span translate="no">{brand.name}</span> · {pad(index + 1)} / {pad(n)}</p>
            <p className="lb-alt" aria-live="polite">{caption}</p>
          </div>
          <div className="lb-actions">
            <button type="button" className="round" onClick={() => go(-1)} aria-label={t.prev}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className="round" onClick={() => go(1)} aria-label={t.next}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className="round lb-close" onClick={() => dlg.current?.close()} aria-label={t.close} autoFocus>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
