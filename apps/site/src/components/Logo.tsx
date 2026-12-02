/**
 * OROM UGG logo, redrawn as vector from the chosen Higgsfield concept:
 * the second O of OROM is a camera lens, aperture blades around a Moroccan eight-point star.
 */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  // eight-point star = two squares rotated 45° from each other
  const r = 5.2;
  const sq = (deg: number) => {
    const pts = [0, 90, 180, 270].map((a) => {
      const t = ((a + deg) * Math.PI) / 180;
      return `${(16 + r * Math.cos(t)).toFixed(2)},${(16 + r * Math.sin(t)).toFixed(2)}`;
    });
    return pts.join(" ");
  };
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="3.4" />
      {/* aperture blades */}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M16 7.2 L23.4 11.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" transform={`rotate(${a} 16 16)`} />
      ))}
      <polygon points={sq(0)} fill="currentColor" />
      <polygon points={sq(45)} fill="currentColor" />
    </svg>
  );
}

export function Logo({ className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`} dir="ltr" aria-label="OROM UGG">
      <span className="logo-word" aria-hidden="true">
        OR<LogoMark size={22} className="logo-o" />M
      </span>
      <span className="logo-word logo-ugg" aria-hidden="true">UGG</span>
    </span>
  );
}
