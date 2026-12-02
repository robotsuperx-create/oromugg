import { MEDIA, type ShotId } from "./data";

/**
 * One of the campaign photographs, served at 1200 or 2400 px wide. Plain <img> so the browser picks the
 * size from `sizes`; every photo sits on a neutral ground of its own colour while it loads.
 */
export function Photo({ id, alt, sizes = "100vw", className = "", priority = false, style }: { id: ShotId; alt: string; sizes?: string; className?: string; priority?: boolean; style?: React.CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`ns-photo ${className}`}
      src={`${MEDIA}/${id}-sm.webp`}
      srcSet={`${MEDIA}/${id}-sm.webp 1200w, ${MEDIA}/${id}.webp 2400w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={style}
    />
  );
}
