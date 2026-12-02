import { HERO_VIDEO, STILLS, VIDEO, still, type StillId } from "./data";

type Props = { id: StillId; alt: string; className?: string; sizes?: string; eager?: boolean; decorative?: boolean };

/**
 * One campaign still at its own proportions: the 1200 px file for phones, the large file for
 * large screens. Before the files exist it is a tone block of the same shape, so nothing reflows.
 */
export function Still({ id, alt, className = "", sizes = "100vw", eager, decorative }: Props) {
  const s = STILLS[id];
  const src = still(id);
  const ratio = `${s.w} / ${s.h}`;
  if (!src) return <span className={`ln-still ${className}`} data-tone={s.tone} data-empty="" style={{ aspectRatio: ratio }} role={decorative ? undefined : "img"} aria-label={decorative ? undefined : alt} aria-hidden={decorative || undefined} />;
  return (
    <span className={`ln-still ${className}`} data-tone={s.tone} style={{ aspectRatio: ratio }}>
      <img
        src={src}
        srcSet={`${still(id, true)} 1200w, ${src} ${s.w}w`}
        sizes={sizes}
        width={s.w}
        height={s.h}
        alt={decorative ? "" : alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </span>
  );
}

/** The hero loop: silent, inline, poster first. Reduced motion keeps the poster only (see HeroPlay). */
export function HeroVideo({ alt }: { alt: string }) {
  if (!VIDEO) return <Still id="s01" alt={alt} className="ln-hero-media" eager />;
  return (
    <span className="ln-still ln-hero-media" data-tone="night">
      <video className="ln-hero-video" muted playsInline loop preload="metadata" poster={still("s01") ?? undefined} aria-label={alt} data-hero-video="">
        <source src={HERO_VIDEO.webm} type="video/webm" />
        <source src={HERO_VIDEO.mp4} type="video/mp4" />
      </video>
    </span>
  );
}
