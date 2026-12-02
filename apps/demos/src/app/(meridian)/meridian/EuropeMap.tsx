"use client";
import type { ReactNode } from "react";
import { useI18n } from "@/kit/i18n/client";
import { city } from "./data";
import { FULL, GRATICULE, HUB_NODES, LAND_PATH, LANE_PATHS, SEA_PATHS, inView, pct, type Node, type View } from "./map";

/**
 * The network on a dot-matrix Europe. The drawing is an SVG stretched to a box with the view's own
 * aspect ratio, so lines keep a constant width at any zoom and every dot and label can be an HTML
 * element placed by percentage, sharp at any size. `children` draw inside the SVG (routes),
 * `overlay` sits above it (markers, readouts). Geography does not mirror: right to left, only the names change.
 */
export function EuropeMap({ id, view = FULL, nodes = HUB_NODES, active = [], sea = false, className = "", label, children, overlay }: {
  id: string; view?: View; nodes?: Node[]; active?: string[]; sea?: boolean; className?: string; label?: string; children?: ReactNode; overlay?: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <div dir="ltr" className={`md-map ${className}`} style={{ aspectRatio: `${view.w} / ${view.h}` }} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="1.35" />
          </pattern>
        </defs>
        <path className="md-map-grat" d={GRATICULE} />
        <path className="md-map-land" d={LAND_PATH} fill={`url(#${id}-dots)`} />
        <path className="md-map-coast" d={LAND_PATH} />
        {sea && SEA_PATHS.map((s) => <path key={s.key} className="md-map-sea" d={s.d} />)}
        {LANE_PATHS.map((l) => <path key={l.key} className="md-map-lane" data-mode={l.mode} d={l.d} />)}
        {children}
      </svg>
      {sea && SEA_PATHS.filter((s) => inView(view, [Math.max(s.at[0], view.x), s.at[1]])).map((s) => (
        <span key={s.key} className="md-map-seatag" style={pct(view, [Math.max(s.at[0], view.x), s.at[1]])}>{t(s.label)}</span>
      ))}
      {nodes.filter((n) => inView(view, n.xy)).map((n) => (
        <span key={n.name} className="md-node" data-name={n.name} data-kind={n.kind} data-side={n.side} data-on={active.includes(n.name) || undefined} style={pct(view, n.xy)}>
          <i aria-hidden="true" />
          <b>{t(city(n.name))}</b>
        </span>
      ))}
      {overlay}
    </div>
  );
}
