import type { Tx } from "@/kit/i18n/core";
import { HUBS, LANES, WAYPOINTS, hub, place } from "./data";

/**
 * A schematic map of Europe for the network, the story and the tracker. Longitude −10.5…28 and
 * latitude 56.6…38.8 projected flat onto a 1000×640 canvas; the coastline is a hand-reduced
 * outline (a few dozen points per landmass), which is all a dispatch board needs. Lanes and routes
 * are drawn as straight legs between real places, the way a planner's schematic shows them.
 */
export const MAP_W = 1000;
export const MAP_H = 640;
const LON0 = -10.5, LON1 = 28, LAT0 = 56.6, LAT1 = 38.8;
export type XY = [number, number];
export type View = { x: number; y: number; w: number; h: number };
export const FULL: View = { x: 0, y: 0, w: MAP_W, h: MAP_H };

export const project = (lon: number, lat: number): XY => [
  Math.round(((lon - LON0) / (LON1 - LON0)) * MAP_W * 10) / 10,
  Math.round(((LAT0 - lat) / (LAT0 - LAT1)) * MAP_H * 10) / 10,
];
export const xyOf = (name: string): XY => project(...place(name));

type LL = [number, number];
const T = LAT0, B = LAT1, E = LON1;

/** Continental Europe, clockwise from Brittany. Runs along the frame where the land continues past it. */
const CONTINENT: LL[] = [
  [-4.8, 48.4], [-3, 48.8], [-1.6, 49.7], [0.1, 49.5], [1.8, 50.9], [3.2, 51.3], [4.1, 52], [4.8, 52.9], [6.2, 53.4], [7.2, 53.5], [8.5, 53.6], [8.9, 54],
  [8.6, 55], [8.1, 55.6], [8.2, T], [10.6, T], [10.2, 55.9], [9.7, 55.2], [10.1, 54.4], [10.9, 54], [12.1, 54.2], [13.6, 54.5], [14.3, 53.9], [15.6, 54.2], [17.2, 54.8],
  [18.6, 54.4], [19.9, 54.5], [21, 55.3], [21.1, 55.8], [21, T], [E, T], [E, 41.4], [27.5, 41], [26.7, 40.5], [25.9, 40.8], [24.4, 40.9], [23.7, 40.2], [22.9, 40.6],
  [22.6, 40], [23, 39.4], [23.2, B], [20.3, B], [20.2, 39.6], [19.4, 40.5], [19.5, 41.4], [18.9, 42.3], [17.6, 42.9], [16.4, 43.5], [15.2, 44.1], [14.6, 45.2], [13.9, 44.8],
  [13.6, 45.5], [13.8, 45.7], [12.3, 45.4], [12.4, 44.8], [12.7, 44], [13.5, 43.6], [14.2, 42.5], [15.1, 41.9], [16.2, 41.9], [16, 41.4], [17, 41.1], [18, 40.6], [18.5, 40.1],
  [18.3, 39.8], [17.9, 40.3], [17.2, 40.5], [16.6, 39.9], [16.6, 39.6], [17.1, B], [16.1, B], [15.7, 40], [14.8, 40.6], [14.2, 40.8], [13.6, 41.2], [12.2, 41.8], [11.8, 42.1],
  [10.5, 42.9], [10.3, 43.5], [9.8, 44.1], [8.9, 44.4], [8.2, 44], [7.3, 43.7], [6.2, 43.1], [5.4, 43.3], [4.6, 43.4], [3.9, 43.5], [3.1, 43.1], [3, 42.5], [3.3, 42.3],
  [2.2, 41.4], [1.2, 41.1], [0.9, 40.7], [0, 40], [-0.3, 39.5], [-0.2, B], [-9.3, B], [-9.4, 39.4], [-8.9, 40.2], [-8.7, 41.1], [-8.9, 42.2], [-9.3, 42.9], [-8.4, 43.4],
  [-7, 43.7], [-5.7, 43.6], [-3.8, 43.5], [-3, 43.3], [-1.8, 43.4], [-1.3, 44.6], [-1.1, 45.6], [-1.2, 46.2], [-2.2, 47.2], [-3.1, 47.5], [-4.3, 47.8],
];
const BRITAIN: LL[] = [
  [-5.7, 50.1], [-4.1, 50.4], [-2.4, 50.6], [-0.1, 50.8], [1.4, 51.1], [0.9, 51.5], [1.7, 52.7], [0.3, 53], [0.1, 53.6], [-0.6, 54.5], [-1.4, 55], [-2, 55.8], [-2.6, T],
  [-5.6, T], [-5.7, 55.4], [-4.7, 55.4], [-3.6, 54.9], [-3.2, 54.1], [-3, 53.4], [-4.5, 53.3], [-4.1, 52.5], [-5.2, 51.9], [-4, 51.6], [-3, 51.3], [-4.4, 51.1],
];
const IRELAND: LL[] = [[-6.2, 53.3], [-6.4, 52.3], [-8.2, 51.8], [-9.8, 51.6], [-9.9, 52.3], [-9.2, 53.1], [-10, 54.1], [-8.6, 55.1], [-7.4, 55.4], [-5.8, 54.7], [-6.2, 54]];
const ISLANDS: LL[][] = [
  [[8.7, 42], [9.4, 43], [9.5, 42], [9.2, 41.4], [8.8, 41.6]], // Corsica
  [[8.2, 40.9], [9.2, 41.2], [9.8, 40.5], [9.6, 39.2], [9, B], [8.4, 39.2]], // Sardinia
  [[2.5, 39.7], [3.3, 39.9], [3.3, 39.4], [2.7, 39.4]], // Mallorca
  [[10.9, 55.9], [12.6, 56.1], [12.5, 55.3], [12, 54.7], [11, 55.2]], // Zealand
  [[12.9, 55.5], [14.3, 55.5], [14.6, T], [12.7, T]], // southern Sweden
  [[9.9, 55.6], [10.8, 55.5], [10.7, 55.1], [9.9, 55.1]], // Funen
];

const ring = (pts: LL[]) => pts.map(([lon, lat], i) => `${i ? "L" : "M"}${project(lon, lat).join(" ")}`).join("") + "Z";
export const LAND_PATH = [CONTINENT, BRITAIN, IRELAND, ...ISLANDS].map(ring).join("");

/** Meridians and parallels every five degrees, as one path. Drawn past the frame so a view may sit off-centre. */
export const GRATICULE = [
  ...[-30, -25, -20, -15, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 40].map((lon) => `M${project(lon, T)[0]} 0V${MAP_H}`),
  ...[55, 50, 45, 40].map((lat) => `M-600 ${project(0, lat)[1]}H${MAP_W + 600}`),
].join("");

export const polyPath = (pts: XY[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");

export type Node = { name: string; xy: XY; kind: "hub" | "way"; side?: "l" | "r" | "b" };
/** Where a label sits against its dot (left, right, below), chosen by hand so labels clear each other and the lanes. */
const SIDE: Record<string, "l" | "r" | "b"> = { Rotterdam: "l", Lyon: "l", Madrid: "r", Hamburg: "r", Milan: "r", Warsaw: "r", Stuttgart: "r", Basel: "l", Mulhouse: "l", Duisburg: "r", Berlin: "b", Poznań: "b" };
export const node = (name: string): Node => ({ name, xy: xyOf(name), kind: HUBS.some((h) => h.name === name) ? "hub" : "way", side: SIDE[name] ?? "r" });
export const HUB_NODES: Node[] = HUBS.filter((h) => !h.overseas).map((h) => node(h.name));

export const LANE_PATHS = LANES.map((l) => ({
  key: `${l.a}-${l.b}`, mode: l.mode,
  d: polyPath([xyOf(hub(l.a).name), ...(l.via ?? []).map((v) => project(...WAYPOINTS[v])), xyOf(hub(l.b).name)]),
}));
/** Ocean lanes leave the frame: out through the Channel, then west for Chicago or south round Iberia for Suez. */
export const SEA_PATHS = [
  { key: "chi", label: { en: "Chicago · 16 days", fr: "Chicago · 16 jours", ar: "شيكاغو · 16 يومًا", da: "شيكاغو · 16 يوم" } as Tx, d: polyPath([project(4.0, 52.0), project(1.5, 50.6), project(-4.6, 49.4), project(-10.5, 48.9)]), at: project(-10.5, 48.9) },
  { key: "sin", label: { en: "Singapore · 31 days", fr: "Singapour · 31 jours", ar: "سنغافورة · 31 يومًا", da: "سنغافورة · 31 يوم" } as Tx, d: polyPath([project(4.0, 52.0), project(1.5, 50.6), project(-5.6, 48.6), project(-9.9, 44.4), project(-10.5, 41.2)]), at: project(-10.5, 41.2) },
];

/** Splits a route at a fraction of its length: the leg already travelled, the leg to come, and the point between. */
export function splitRoute(names: string[], progress: number) {
  const pts = names.map(xyOf);
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let left = Math.max(0, Math.min(1, progress)) * total;
  const done: XY[] = [pts[0]];
  let at: XY = pts[0];
  let i = 0;
  for (; i < lens.length; i++) {
    if (left >= lens[i]) { left -= lens[i]; done.push(pts[i + 1]); at = pts[i + 1]; continue; }
    const k = left / lens[i];
    at = [Math.round((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k) * 10) / 10, Math.round((pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k) * 10) / 10];
    done.push(at);
    break;
  }
  const todo: XY[] = [at, ...pts.slice(i + 1)];
  return { pts, done, todo, at };
}

/** A view box around a set of places, padded and widened to the given aspect ratio, kept inside the map. */
export function viewAround(names: string[], aspect = 4 / 3, pad = 96, minW = 540): View {
  const pts = names.map(xyOf);
  let x0 = Math.min(...pts.map((p) => p[0])) - pad, x1 = Math.max(...pts.map((p) => p[0])) + pad;
  let y0 = Math.min(...pts.map((p) => p[1])) - pad, y1 = Math.max(...pts.map((p) => p[1])) + pad;
  let w = x1 - x0, h = y1 - y0;
  if (w / h < aspect) { const nw = h * aspect; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / aspect; y0 -= (nh - h) / 2; h = nh; }
  if (w < minW) { const k = minW / w; x0 -= (w * k - w) / 2; y0 -= (h * k - h) / 2; w *= k; h *= k; }
  if (h > MAP_H) { w *= MAP_H / h; h = MAP_H; }
  y0 = Math.max(0, Math.min(MAP_H - h, y0));
  x0 = Math.min(MAP_W - w, x0);
  return { x: Math.round(x0), y: Math.round(y0), w: Math.round(w), h: Math.round(h) };
}
/** Position of a map point inside a view, as CSS percentages. */
export const pct = (v: View, [x, y]: XY) => ({ left: `${(((x - v.x) / v.w) * 100).toFixed(2)}%`, top: `${(((y - v.y) / v.h) * 100).toFixed(2)}%` });
export const inView = (v: View, [x, y]: XY, m = 0) => x >= v.x + m && x <= v.x + v.w - m && y >= v.y + m && y <= v.y + v.h - m;
