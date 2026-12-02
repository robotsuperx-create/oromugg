import { useMemo, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, G, Line, Path, Rect } from "react-native-svg";
import type { LucideIcon } from "@/kit/icons";
import { haptic, Tap, useCountUp } from "@/kit/motion";
import { useI18n } from "@/kit/i18n";
import { kindOf, toothInfo, type ToothKind, type ToothStatus } from "./data";

/* Brightsmile: a calm Scandinavian clinic. Warm white and sand, a cool teal, slate ink, one soft coral for warnings. */
export const B = {
  bg: "#fbfaf7",
  sand: "#f4f0e8",
  sand2: "#ebe5d9",
  card: "#ffffff",
  ink: "#1e2b36",
  muted: "#5f6b75",
  faint: "#8a949c",
  line: "#e6e1d7",
  teal: "#2bb3a3",
  tealDeep: "#16847a",
  tealSoft: "#e2f3f0",
  coral: "#d9624f",
  coralText: "#b94a38",
  coralSoft: "#fbebe6",
};

const F = {
  display: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
  heavy: "PlusJakartaSans_800ExtraBold",
  medium: "PlusJakartaSans_500Medium",
  body: "PlusJakartaSans_400Regular",
  displayAr: "IBMPlexSansArabic_600SemiBold",
  boldAr: "IBMPlexSansArabic_700Bold",
  bodyAr: "IBMPlexSansArabic_400Regular",
};

/** Sets the writing direction for everything inside, so react-native-web resolves start/end for right-to-left as well. */
export function Dir({ children }: { children: ReactNode }) {
  const { rtl } = useI18n();
  return <View {...({ dir: rtl ? "rtl" : "ltr" } as object)} style={{ flex: 1 }}>{children}</View>;
}

/* ---------- type ---------- */
type V = "display" | "title" | "head" | "body" | "medium" | "small" | "label" | "num";
const BASE: Record<V, TextStyle> = {
  display: { fontFamily: F.display, fontSize: 29, lineHeight: 36, letterSpacing: -0.7 },
  title: { fontFamily: F.bold, fontSize: 20, lineHeight: 26, letterSpacing: -0.3 },
  head: { fontFamily: F.bold, fontSize: 16, lineHeight: 22, letterSpacing: -0.1 },
  body: { fontFamily: F.body, fontSize: 15.5, lineHeight: 23 },
  medium: { fontFamily: F.medium, fontSize: 15, lineHeight: 21 },
  small: { fontFamily: F.body, fontSize: 13.5, lineHeight: 19, color: B.muted },
  label: { fontFamily: F.display, fontSize: 12.5, lineHeight: 16, letterSpacing: 0.2, color: B.muted },
  num: { fontFamily: F.heavy, fontSize: 40, lineHeight: 44, letterSpacing: -1.5 },
};
const AR: Record<V, TextStyle> = {
  display: { fontFamily: F.displayAr, fontSize: 28, lineHeight: 42 },
  title: { fontFamily: F.boldAr, fontSize: 20, lineHeight: 31 },
  head: { fontFamily: F.boldAr, fontSize: 16, lineHeight: 26 },
  body: { fontFamily: F.bodyAr, fontSize: 15.5, lineHeight: 26 },
  medium: { fontFamily: F.displayAr, fontSize: 15, lineHeight: 24 },
  small: { fontFamily: F.bodyAr, fontSize: 13.5, lineHeight: 22 },
  label: { fontFamily: F.displayAr, fontSize: 13, lineHeight: 20 },
  num: { fontFamily: F.heavy, fontSize: 40, lineHeight: 46 },
};
export function Txt({ v = "body", color, style, children, ...rest }: TextProps & { v?: V; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { rtl } = useI18n();
  return <Text {...rest} style={[{ color: B.ink }, BASE[v], rtl && { ...AR[v], letterSpacing: 0, writingDirection: "rtl" }, color ? { color } : null, style]}>{children}</Text>;
}

/* ---------- surfaces ---------- */
export function Card({ children, style, pad = 18, tone = "white" }: { children: ReactNode; style?: StyleProp<ViewStyle>; pad?: number; tone?: "white" | "sand" | "teal" }) {
  const bg = tone === "sand" ? B.sand : tone === "teal" ? B.tealSoft : B.card;
  return <View style={[{ backgroundColor: bg, borderRadius: 24, padding: pad, borderWidth: tone === "white" ? StyleSheet.hairlineWidth : 0, borderColor: B.line }, tone === "white" && st.lift, style]}>{children}</View>;
}

/** Soft pill button: teal (main), sand (secondary), line (quiet), coral (warning). */
export function Pill({ title, onPress, kind = "teal", icon: Icon, disabled, small, style, label }: {
  title: string; onPress: () => void; kind?: "teal" | "sand" | "line" | "coral" | "white"; icon?: LucideIcon; disabled?: boolean; small?: boolean; style?: StyleProp<ViewStyle>; label?: string;
}) {
  const bg = { teal: B.tealDeep, sand: B.sand, line: "transparent", coral: B.coralSoft, white: B.card }[kind];
  const fg = { teal: "#fff", sand: B.ink, line: B.ink, coral: B.coralText, white: B.tealDeep }[kind];
  return (
    <Tap onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label ?? title} scaleTo={0.98}
      style={[{ borderRadius: 999, backgroundColor: bg, minHeight: small ? 40 : 54, paddingHorizontal: small ? 14 : 22, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
        kind === "line" && { borderWidth: 1.2, borderColor: B.sand2 }, style]}>
      {Icon && <Icon size={small ? 16 : 18} color={fg} strokeWidth={2} />}
      <Txt v={small ? "medium" : "head"} color={fg} style={small ? { fontSize: 14 } : null} numberOfLines={1}>{title}</Txt>
    </Tap>
  );
}

/** Round line icon on a soft disc. */
export function IconDisc({ icon: Icon, tone = "teal", size = 42 }: { icon: LucideIcon; tone?: "teal" | "sand" | "coral"; size?: number }) {
  const bg = tone === "coral" ? B.coralSoft : tone === "sand" ? B.sand : B.tealSoft;
  const fg = tone === "coral" ? B.coralText : tone === "sand" ? B.ink : B.tealDeep;
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}><Icon size={size * 0.45} color={fg} strokeWidth={1.8} /></View>;
}

export function Avatar({ initials, tint = B.sand, size = 44 }: { initials: string; tint?: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: tint, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontFamily: F.bold, fontSize: size * 0.34, color: B.ink }}>{initials}</Text>
    </View>
  );
}

/** A page torn from a wall calendar: binding rings, month band, the day, and a perforated edge. */
export function DateLeaf({ month, day, weekday, size = 1 }: { month: string; day: string; weekday?: string; size?: number }) {
  const w = 72 * size;
  return (
    <View style={{ width: w, alignItems: "center" }}>
      <View style={{ width: w, borderRadius: 14 * size, backgroundColor: B.card, borderWidth: 1, borderColor: B.line, overflow: "hidden", ...st.liftSmall }}>
        <View style={{ backgroundColor: B.tealDeep, paddingTop: 9 * size, paddingBottom: 4 * size, alignItems: "center" }}>
          <Txt v="label" color="#fff" style={{ fontSize: 11.5 * size, lineHeight: 16 * size, letterSpacing: 0.6 }} numberOfLines={1}>{month}</Txt>
        </View>
        <View style={{ alignItems: "center", paddingTop: 2, paddingBottom: 10 * size }}>
          <Text style={{ fontFamily: F.heavy, fontSize: 28 * size, lineHeight: 34 * size, color: B.ink, letterSpacing: -1 }}>{day}</Text>
          {weekday && <Txt v="small" style={{ fontSize: 11.5 * size, lineHeight: 15 * size }} numberOfLines={1}>{weekday}</Txt>}
        </View>
        <Svg width={w} height={6} style={{ position: "absolute", bottom: 0, start: 0 }}>
          {Array.from({ length: Math.ceil(w / 8) }, (_, i) => <Circle key={i} cx={4 + i * 8} cy={6} r={2.6} fill={B.bg} />)}
        </Svg>
      </View>
      <View style={{ position: "absolute", top: -4, flexDirection: "row", gap: w * 0.4 }}>
        <View style={st.ring} /><View style={st.ring} />
      </View>
    </View>
  );
}

/** Smile score as a soft half-dial: thin sand track, teal arc, a quiet knob. */
export function Gauge({ value, size = 220, label }: { value: number; size?: number; label: string }) {
  const v = useCountUp(value, 1100);
  const sw = 12;
  const r = (size - sw) / 2;
  const cx = size / 2, cy = size / 2;
  const h = size / 2 + sw;
  const arc = (from: number, to: number) => {
    const a0 = Math.PI * (1 - from), a1 = Math.PI * (1 - to);
    const x0 = cx + r * Math.cos(a0), y0 = cy - r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy - r * Math.sin(a1);
    return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  const p = Math.max(0.001, Math.min(1, v / 100));
  const ka = Math.PI * (1 - p);
  const { flip } = useI18n();
  return (
    <View style={{ width: size, height: h, alignItems: "center" }} accessible accessibilityLabel={label}>
      <Svg width={size} height={h} style={{ transform: [{ scaleX: flip }] }}>
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * (1 - i / 10);
          return <Line key={i} x1={cx + (r - 14) * Math.cos(a)} y1={cy - (r - 14) * Math.sin(a)} x2={cx + (r - 19) * Math.cos(a)} y2={cy - (r - 19) * Math.sin(a)} stroke={B.sand2} strokeWidth={2} strokeLinecap="round" />;
        })}
        <Path d={arc(0, 1)} stroke={B.sand} strokeWidth={sw} fill="none" strokeLinecap="round" />
        <Path d={arc(0, p)} stroke={B.teal} strokeWidth={sw} fill="none" strokeLinecap="round" />
        <Circle cx={cx + r * Math.cos(ka)} cy={cy - r * Math.sin(ka)} r={9} fill={B.card} stroke={B.tealDeep} strokeWidth={3} />
      </Svg>
      <View style={{ position: "absolute", bottom: sw, alignItems: "center" }}>
        <Text style={{ fontFamily: F.heavy, fontSize: size * 0.24, lineHeight: size * 0.27, color: B.ink, letterSpacing: -1.5 }}>{Math.round(v)}</Text>
      </View>
    </View>
  );
}

/** Thin dashes for a fixed number of steps (aligner trays, booking steps). */
export function Steps({ n, done, current, height = 6, gap = 4 }: { n: number; done: number; current?: number; height?: number; gap?: number }) {
  return (
    <View style={{ flexDirection: "row", gap }}>
      {Array.from({ length: n }, (_, i) => (
        <View key={i} style={{ flex: 1, height, borderRadius: height / 2, backgroundColor: i < done ? B.teal : i === current ? B.tealDeep : B.sand2 }} />
      ))}
    </View>
  );
}

/* ---------- tooth chart ---------- */
const DIM: Record<ToothKind, [number, number]> = { m3: [21, 21], m2: [22, 22], m1: [23, 23], p2: [17, 17], p1: [17, 17], c: [16, 15], i2: [14, 11], i1: [17, 11] };
export const CHART_W = 300;
export const CHART_H = 330;
type Spot = { n: number; x: number; y: number; rot: number; w: number; d: number };
function archSpots(): Spot[] {
  const rx = 118, ry = 112, gap = 3;
  const make = (nums: number[], cy: number, top: boolean) => {
    const widths = nums.map((n) => DIM[kindOf(n)][0]);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (nums.length - 1);
    let acc = 0;
    return nums.map((n, i) => {
      const t = (acc + widths[i] / 2) / total;
      acc += widths[i] + gap;
      const th = top ? Math.PI + t * Math.PI : Math.PI - t * Math.PI;
      const x = CHART_W / 2 + rx * Math.cos(th);
      const y = cy + ry * Math.sin(th);
      const rot = (Math.atan2(ry * Math.cos(th), -rx * Math.sin(th)) * 180) / Math.PI;
      const [w, d] = DIM[kindOf(n)];
      return { n, x, y, rot, w, d };
    });
  };
  const upper = Array.from({ length: 16 }, (_, i) => i + 1); // 1 (patient's upper right) … 16, viewer's left → right
  const lower = Array.from({ length: 16 }, (_, i) => 32 - i); // 32 (patient's lower right) … 17, viewer's left → right
  return [...make(upper, 140, true), ...make(lower, 190, false)];
}

export function ToothChart({ selected, onPick, labelOf, axis }: {
  selected: number | null; onPick: (n: number) => void; labelOf: (n: number) => string; axis: { upper: string; lower: string; right: string; left: string };
}) {
  const spots = useMemo(archSpots, []);
  const style = (s: ToothStatus, on: boolean) => on
    ? { fill: B.tealDeep, stroke: B.tealDeep, dash: undefined as string | undefined }
    : s === "treated" ? { fill: B.tealSoft, stroke: B.teal, dash: undefined }
    : s === "watch" ? { fill: B.coralSoft, stroke: B.coral, dash: undefined }
    : s === "removed" ? { fill: "transparent", stroke: B.sand2, dash: "3 3" }
    : { fill: B.card, stroke: "#9aa5ad", dash: undefined };
  return (
    // The chart follows dental convention (patient's right on the viewer's left) in every language, so it is laid out left-to-right.
    <View {...({ dir: "ltr" } as object)} style={{ width: CHART_W, height: CHART_H, alignSelf: "center" }}>
      <Svg width={CHART_W} height={CHART_H}>
        <Path d="M40 165 H260" stroke={B.line} strokeWidth={1} strokeDasharray="2 5" />
        {spots.map((s) => {
          const info = toothInfo(s.n);
          const on = selected === s.n;
          const c = style(info.status, on);
          const r = Math.min(s.w, s.d) * (kindOf(s.n).startsWith("i") ? 0.5 : 0.42);
          return (
            <G key={s.n} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.rot.toFixed(1)})`}>
              <Rect x={-s.w / 2} y={-s.d / 2} width={s.w} height={s.d} rx={r} fill={c.fill} stroke={c.stroke} strokeWidth={on ? 2.2 : 1.5} strokeDasharray={c.dash} />
              {kindOf(s.n).startsWith("m") && info.status !== "removed" && <Path d={`M${-s.w / 4} 0 H${s.w / 4} M0 ${-s.d / 4} V${s.d / 4}`} stroke={on ? "#fff" : c.stroke} strokeWidth={1} opacity={0.6} strokeLinecap="round" />}
              {info.status === "watch" && !on && <Circle cx={0} cy={0} r={2.6} fill={B.coral} />}
            </G>
          );
        })}
      </Svg>
      <View pointerEvents="none" style={{ position: "absolute", top: 118, left: 0, right: 0, alignItems: "center" }}><Txt v="label" color={B.faint}>{axis.upper}</Txt></View>
      <View pointerEvents="none" style={{ position: "absolute", top: 194, left: 0, right: 0, alignItems: "center" }}><Txt v="label" color={B.faint}>{axis.lower}</Txt></View>
      <View pointerEvents="none" style={{ position: "absolute", top: 156, left: 0 }}><Txt v="label" color={B.faint} style={{ fontSize: 11 }}>{axis.right}</Txt></View>
      <View pointerEvents="none" style={{ position: "absolute", top: 156, right: 0 }}><Txt v="label" color={B.faint} style={{ fontSize: 11 }}>{axis.left}</Txt></View>
      {spots.map((s) => (
        <Pressable key={s.n} onPress={() => { haptic("select"); onPick(s.n); }} accessibilityRole="button" accessibilityLabel={labelOf(s.n)} accessibilityState={{ selected: selected === s.n }}
          style={(state) => [{ position: "absolute", left: s.x - 16, top: s.y - 16, width: 32, height: 32, borderRadius: 16 }, (state as { focused?: boolean }).focused ? { borderWidth: 2, borderColor: B.tealDeep } : null]} />
      ))}
    </View>
  );
}

/* ---------- floating navigation with a raised Book button ---------- */
export function FloatNav<K extends string>({ tabs, value, onChange, book }: {
  tabs: { key: K; label: string; icon: LucideIcon; badge?: number; a11y?: string }[]; value: K; onChange: (k: K) => void;
  book: { key: K; label: string; icon: LucideIcon };
}) {
  const half = Math.ceil(tabs.length / 2);
  const BookIcon = book.icon;
  const bookOn = value === book.key;
  const item = (tb: (typeof tabs)[number]) => {
    const on = tb.key === value;
    const Icon = tb.icon;
    return (
      <Pressable key={tb.key} onPress={() => { haptic("select"); onChange(tb.key); }} accessibilityRole="tab" accessibilityLabel={tb.a11y ?? tb.label} accessibilityState={{ selected: on }} aria-selected={on} style={st.navItem}>
        <View>
          <Icon size={22} color={on ? B.tealDeep : B.muted} strokeWidth={on ? 2.1 : 1.7} />
          {!!tb.badge && <View style={st.navBadge}><Text style={{ fontFamily: F.bold, fontSize: 10, color: "#fff" }}>{tb.badge}</Text></View>}
        </View>
        <Txt v="label" color={on ? B.tealDeep : B.muted} style={{ fontSize: 11.5, lineHeight: 15, fontFamily: on ? F.bold : F.medium }} numberOfLines={1}>{tb.label}</Txt>
        <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: on ? B.tealDeep : "transparent" }} />
      </Pressable>
    );
  };
  return (
    <SafeAreaView edges={["bottom"]} pointerEvents="box-none" style={{ position: "absolute", start: 0, end: 0, bottom: 0 }}>
      <View pointerEvents="box-none" style={{ paddingHorizontal: 16, paddingBottom: 12, maxWidth: 520, width: "100%", alignSelf: "center" }}>
        <View style={st.navBar} accessibilityRole="tablist">
          {tabs.slice(0, half).map(item)}
          <View style={{ width: 76, alignItems: "center" }}>
            <Pressable onPress={() => { haptic("select"); onChange(book.key); }} accessibilityRole="tab" accessibilityLabel={book.label} accessibilityState={{ selected: bookOn }} aria-selected={bookOn} style={st.bookBtnWrap}>
              <View style={[st.bookBtn, bookOn && { backgroundColor: B.ink }]}><BookIcon size={26} color="#fff" strokeWidth={2} /></View>
              <Txt v="label" color={B.tealDeep} style={{ fontSize: 11.5, lineHeight: 15, fontFamily: F.bold }} numberOfLines={1}>{book.label}</Txt>
            </Pressable>
          </View>
          {tabs.slice(half).map(item)}
        </View>
      </View>
    </SafeAreaView>
  );
}

/** One line of the daily care list. */
export function CareItem({ icon, title, sub, done, onToggle, label, last }: { icon: LucideIcon; title: string; sub: string; done: boolean; onToggle: () => void; label: string; last?: boolean }) {
  const Icon = icon;
  return (
    <Pressable onPress={() => { haptic(done ? "select" : "success"); onToggle(); }} accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{ checked: done }} aria-checked={done}
      style={[st.care, !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: B.line }]}>
      <View style={[st.careIcon, { backgroundColor: done ? B.tealSoft : B.sand }]}><Icon size={18} color={done ? B.tealDeep : B.ink} strokeWidth={1.7} /></View>
      <View style={{ flex: 1 }}>
        <Txt v="medium" color={done ? B.muted : B.ink} style={done ? { textDecorationLine: "line-through" } : null}>{title}</Txt>
        <Txt v="small" style={{ fontSize: 12.5, lineHeight: 17 }}>{sub}</Txt>
      </View>
      <View style={[st.tick, done && { backgroundColor: B.teal, borderColor: B.teal }]}>
        {done && <Svg width={14} height={14} viewBox="0 0 14 14"><Path d="M3 7.5 L6 10 L11 4" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Svg>}
      </View>
    </Pressable>
  );
}

/** Brightsmile's mark: a single-line tooth. */
export function ToothMark({ size = 28, color = B.tealDeep }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M7 3.5c-2.4 0-4 1.9-4 4.6 0 2.2.8 3.6 1.5 5.2.7 1.7.9 3.6 1.4 5.4.4 1.4 1 2.3 1.9 2.3 1.2 0 1.4-1.6 1.7-3.1.3-1.6.8-3 2.5-3s2.2 1.4 2.5 3c.3 1.5.5 3.1 1.7 3.1.9 0 1.5-.9 1.9-2.3.5-1.8.7-3.7 1.4-5.4.7-1.6 1.5-3 1.5-5.2 0-2.7-1.6-4.6-4-4.6-1.8 0-2.9 1-5 1s-3.2-1-5-1z" stroke={color} strokeWidth={1.6} fill="none" strokeLinejoin="round" />
    </Svg>
  );
}

export const st = StyleSheet.create({
  lift: { shadowColor: "#1e2b36", shadowOpacity: 0.05, shadowRadius: 18, shadowOffset: { width: 0, height: 6 } },
  liftSmall: { shadowColor: "#1e2b36", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  ring: { width: 7, height: 12, borderRadius: 4, backgroundColor: B.sand2, borderWidth: 1.5, borderColor: B.card },
  navBar: { flexDirection: "row", alignItems: "flex-end", backgroundColor: B.card, borderRadius: 30, borderWidth: StyleSheet.hairlineWidth, borderColor: B.line, paddingHorizontal: 6, paddingTop: 8, paddingBottom: 6,
    shadowColor: "#1e2b36", shadowOpacity: 0.1, shadowRadius: 24, shadowOffset: { width: 0, height: 8 } },
  navItem: { flex: 1, alignItems: "center", gap: 3, paddingTop: 4, minHeight: 52 },
  navBadge: { position: "absolute", top: -5, end: -10, minWidth: 17, height: 17, borderRadius: 9, paddingHorizontal: 4, backgroundColor: B.coral, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: B.card },
  bookBtnWrap: { alignItems: "center", gap: 4, marginTop: -28 },
  bookBtn: { width: 60, height: 60, borderRadius: 30, backgroundColor: B.tealDeep, alignItems: "center", justifyContent: "center", borderWidth: 4, borderColor: B.bg,
    shadowColor: "#16847a", shadowOpacity: 0.3, shadowRadius: 14, shadowOffset: { width: 0, height: 6 } },
  care: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12 },
  careIcon: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  tick: { width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderColor: B.sand2, alignItems: "center", justifyContent: "center" },
});
