import type { Tx } from "@/kit/i18n/core";
import { CITIES, ORBIT_MIN, type City } from "./data";

/** One pass of one satellite over one city, worked out from the ninety-minute cycle. */
export type Pass = {
  n: number;
  at: number; // ms since epoch, moment of highest elevation
  sat: string;
  elevation: number; // degrees above the horizon at culmination
  offNadir: number; // degrees the satellite slews to image the city centre
  gsd: number; // cm on the ground at that angle
  rise: number; // azimuth in degrees where it comes over the horizon
  set: number;
  daylight: boolean;
  local: string; // HH:MM in the city's own time zone
  day: string; // weekday in the city's own time zone
};

const CYCLE = ORBIT_MIN * 60_000;
const EPOCH = Date.UTC(2026, 0, 1);

/** Small integer hash, stable across browsers, used to give each pass its own geometry. */
function mix(a: number, b: number) {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

const fmt = new Map<string, Intl.DateTimeFormat>();
function parts(tz: string, at: number) {
  let f = fmt.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" });
    fmt.set(tz, f);
  }
  const p = Object.fromEntries(f.formatToParts(at).map((x) => [x.type, x.value]));
  return { hour: Number(p.hour), minute: Number(p.minute), weekday: p.weekday ?? "" };
}

export function localClock(city: City, at: number) {
  const p = parts(city.tz, at);
  return `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}`;
}

/** The next `count` passes over `city` after `now`. Deterministic: the same minute always gives the same answer. */
export function nextPasses(city: City, now: number, count = 3): Pass[] {
  const ci = CITIES.findIndex((c) => c.id === city.id);
  const shift = city.offset * 60_000;
  const first = Math.ceil((now - EPOCH - shift) / CYCLE);
  return Array.from({ length: count }, (_, k) => {
    const n = first + k;
    const at = EPOCH + shift + n * CYCLE;
    const r = mix(n, ci + 1);
    const r2 = mix(n + 7, ci + 11);
    const elevation = Math.round(38 + r * 50);
    const offNadir = Math.round((90 - elevation) * 0.42 * 10) / 10;
    const gsd = Math.round((30 / Math.cos((offNadir * Math.PI) / 180) ** 1.5) * 10) / 10;
    const descending = n % 2 === 0;
    const rise = Math.round(((descending ? 348 : 168) + r2 * 34 - 17 + 360) % 360);
    const set = Math.round((rise + 180 + (r - 0.5) * 30 + 360) % 360);
    const p = parts(city.tz, at);
    const clock = p.hour + p.minute / 60;
    return {
      n, at, sat: `VO-${String(1 + ((n * 7 + ci * 5) % 48)).padStart(2, "0")}`,
      elevation, offNadir, gsd, rise, set,
      daylight: clock >= 6.5 && clock < 18.5,
      local: `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}`,
      day: p.weekday,
    };
  });
}

export function countdown(ms: number): Tx {
  const m = Math.max(0, Math.round(ms / 60_000));
  if (m < 1) return { en: "now", fr: "maintenant", ar: "الآن", da: "دابا" };
  if (m < 60) return { en: `in ${m} min`, fr: `dans ${m} min`, ar: `بعد ${m} د`, da: `من دابا ${m} دقيقة` };
  const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
  return { en: `in ${h} h ${mm} min`, fr: `dans ${h} h ${mm}`, ar: `بعد ${h} س ${mm} د`, da: `من دابا ${h} س ${mm} د` };
}

const POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
/** Compass points; French uses O for west, Arabic the initials of شمال، جنوب، شرق، غرب. */
const POINTS_FR = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"];
const POINTS_AR = ["ش", "ش ش ق", "ش ق", "ق ش ق", "ق", "ق ج ق", "ج ق", "ج ج ق", "ج", "ج ج غ", "ج غ", "غ ج غ", "غ", "غ ش غ", "ش غ", "ش ش غ"];
export const compass = (deg: number): Tx => {
  const i = Math.round(deg / 22.5) % 16;
  return { en: POINTS[i], fr: POINTS_FR[i], ar: POINTS_AR[i] };
};
