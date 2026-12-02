import { ART_DIR, ART_FILES, ART_READY, type ArtId } from "./data";

/**
 * One photograph from the studio set, in two widths. Until the files are in place it is a plain
 * tinted panel of the same shape, so layouts are final and nothing asks for a missing file.
 */
export function Art({ id, alt, className = "", sizes = "100vw", eager, pos }: { id: ArtId; alt: string; className?: string; sizes?: string; eager?: boolean; pos?: string }) {
  if (!ART_READY) return <span role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={`sr-art sr-art-ph ${className}`} data-art={id} />;
  const [file, sm, lg] = ART_FILES[id];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`sr-art ${className}`}
      src={`${ART_DIR}/${file}.webp`}
      srcSet={`${ART_DIR}/${file}-sm.webp ${sm}w, ${ART_DIR}/${file}.webp ${lg}w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}
