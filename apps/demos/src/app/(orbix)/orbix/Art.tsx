// Drawn and photographed pieces that server pages and client parts share. No hooks here.
import { ASSETS, RATIO, WIDE, shot, type Layout, type Shot } from "./data";

/**
 * One of the generated photographs, 1200 and 2400 px wide. Until the files are in place it renders
 * a quiet cobalt plate of the same shape, so the layout never jumps when they arrive.
 */
export function Pic({ id, alt, sizes = "100vw", className = "", eager = false }: { id: Shot; alt: string; sizes?: string; className?: string; eager?: boolean }) {
  const [w, h] = RATIO[id];
  if (!ASSETS) return <span className={`ox-pic ox-ph ${className}`} style={{ aspectRatio: `${w} / ${h}` }} role="img" aria-label={alt} data-shot={id} />;
  return (
    <img
      className={`ox-pic ${className}`} src={shot(id)} srcSet={`${shot(id, "sm")} 1200w, ${shot(id)} ${WIDE[id]}w`} sizes={sizes}
      width={w * 150} height={h * 150} alt={alt} data-shot={id} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
    />
  );
}

/** The back of an invented phone, drawn by the shape of its camera. */
export function PhoneBack({ layout, className = "", title }: { layout: Layout; className?: string; title?: string }) {
  return (
    <svg className={`ox-phoneback ${className}`} viewBox="0 0 100 200" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect x="2" y="2" width="96" height="196" rx="17" className="ox-pb-body" />
      <rect x="2" y="2" width="96" height="196" rx="17" className="ox-pb-edge" />
      {layout === "disc" && (
        <g>
          <circle cx="50" cy="40" r="22" className="ox-pb-isle" />
          <circle cx="50" cy="31" r="6.5" className="ox-pb-lens" /><circle cx="41" cy="46" r="6.5" className="ox-pb-lens" /><circle cx="59" cy="46" r="6.5" className="ox-pb-lens" />
        </g>
      )}
      {layout === "pill" && (
        <g>
          <rect x="12" y="12" width="24" height="78" rx="12" className="ox-pb-isle" />
          <circle cx="24" cy="26" r="7" className="ox-pb-lens" /><circle cx="24" cy="49" r="7" className="ox-pb-lens" /><circle cx="24" cy="72" r="7" className="ox-pb-lens" />
        </g>
      )}
      {layout === "square" && (
        <g>
          <rect x="12" y="12" width="46" height="46" rx="13" className="ox-pb-isle" />
          <circle cx="25" cy="25" r="7" className="ox-pb-lens" /><circle cx="45" cy="25" r="7" className="ox-pb-lens" /><circle cx="25" cy="45" r="7" className="ox-pb-lens" /><circle cx="45" cy="45" r="3" className="ox-pb-flash" />
        </g>
      )}
      {layout === "corner" && (
        <g>
          <circle cx="20" cy="20" r="7.5" className="ox-pb-lens" /><circle cx="38" cy="20" r="7.5" className="ox-pb-lens" /><circle cx="20" cy="38" r="7.5" className="ox-pb-lens" /><circle cx="38" cy="38" r="3" className="ox-pb-flash" />
        </g>
      )}
      <circle cx="50" cy="120" r="26" className="ox-pb-coil" />
    </svg>
  );
}

/** The Ring has no photograph: it is drawn, flat on a cobalt plate. */
export function RingArt({ className = "", label }: { className?: string; label: string }) {
  return (
    <svg className={`ox-ringart ${className}`} viewBox="0 0 200 200" role="img" aria-label={label}>
      <rect width="200" height="200" className="ox-ra-bg" />
      <circle cx="100" cy="100" r="58" className="ox-ra-ring" />
      <circle cx="100" cy="100" r="47" className="ox-ra-in" />
      <circle cx="100" cy="42" r="4" className="ox-ra-dot" />
    </svg>
  );
}

/** The mark: a ring with one body in orbit. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="ox-mark">
      <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <circle cx="25.2" cy="7.6" r="3.6" fill="var(--signal)" />
    </svg>
  );
}
