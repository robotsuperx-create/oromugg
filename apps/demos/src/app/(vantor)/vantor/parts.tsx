// Server-safe pieces shared by the pages.
import { SIZE, shot, srcSet, type ShotId } from "./data";

/** One photograph, 1200 or 2400 px wide by viewport. */
export function Photo({ id, alt, sizes = "100vw", className = "", eager = false }: { id: ShotId; alt: string; sizes?: string; className?: string; eager?: boolean }) {
  const [w, h] = SIZE[id];
  return (
    <img
      className={`vm-photo ${className}`}
      src={shot(id)}
      srcSet={srcSet(id)}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      draggable={false}
    />
  );
}

/** Value and unit set in the condensed width, label under it. */
export function Figure({ v, unit, label }: { v: string; unit: string; label: string }) {
  return (
    <div className="vm-fig">
      <dt>{label}</dt>
      <dd dir="ltr"><b>{v}</b><span>{unit}</span></dd>
    </div>
  );
}
