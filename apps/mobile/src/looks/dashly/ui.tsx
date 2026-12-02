import { useEffect, useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from "react-native-svg";
import type { LucideIcon } from "@/kit/icons";
import { haptic } from "@/kit/motion";
import { useI18n } from "@/kit/i18n";

/* Dashly: a loud street-food poster. Cream paper, tomato, sunflower, chocolate ink, one basil green for "delivered". */
export const P = {
  paper: "#fff3dc",
  card: "#fffaf0",
  paper2: "#fbe3bb",
  ink: "#2a140a",
  muted: "#7a5a45",
  tomato: "#d93a1b",
  tomatoSoft: "#f6c2ae",
  mustard: "#ffc531",
  tangerine: "#ff7f32",
  basil: "#2a8040",
  star: "#ffb000",
};
export const BW = 2.5; // outline weight
export const OFF = 4; // hard shadow offset

const F = {
  display: "DelaGothicOne_400Regular",
  displayAr: "Lalezar_400Regular",
  body: "Rubik_400Regular",
  medium: "Rubik_500Medium",
  bold: "Rubik_700Bold",
  heavy: "Rubik_800ExtraBold",
  bodyAr: "IBMPlexSansArabic_400Regular",
  boldAr: "IBMPlexSansArabic_700Bold",
};

/**
 * Sets the writing direction for everything inside, so react-native-web resolves start/end (positions, margins, paddings)
 * for right-to-left too. The kit only sets dir on the document, which flips flex rows and text but not those styles.
 */
export function Dir({ children }: { children: ReactNode }) {
  const { rtl } = useI18n();
  return <View {...({ dir: rtl ? "rtl" : "ltr" } as object)} style={{ flex: 1 }}>{children}</View>;
}

/* ---------- type ---------- */
type V = "poster" | "title" | "head" | "dish" | "body" | "bold" | "small" | "tag" | "price";
const BASE: Record<V, TextStyle> = {
  poster: { fontFamily: F.display, fontSize: 38, lineHeight: 41, letterSpacing: -1.2 },
  title: { fontFamily: F.display, fontSize: 28, lineHeight: 31, letterSpacing: -0.7 },
  head: { fontFamily: F.display, fontSize: 19, lineHeight: 23, letterSpacing: -0.3 },
  dish: { fontFamily: F.display, fontSize: 16.5, lineHeight: 20, letterSpacing: -0.2 },
  body: { fontFamily: F.body, fontSize: 15, lineHeight: 21 },
  bold: { fontFamily: F.bold, fontSize: 15, lineHeight: 20 },
  small: { fontFamily: F.body, fontSize: 13, lineHeight: 18, color: P.muted },
  tag: { fontFamily: F.heavy, fontSize: 11.5, lineHeight: 14, letterSpacing: 1.1, textTransform: "uppercase" },
  price: { fontFamily: F.display, fontSize: 16, lineHeight: 20 },
};
const AR: Record<V, TextStyle> = {
  poster: { fontFamily: F.displayAr, fontSize: 44, lineHeight: 60 },
  title: { fontFamily: F.displayAr, fontSize: 33, lineHeight: 46 },
  head: { fontFamily: F.displayAr, fontSize: 23, lineHeight: 32 },
  dish: { fontFamily: F.displayAr, fontSize: 20, lineHeight: 28 },
  body: { fontFamily: F.bodyAr, fontSize: 15, lineHeight: 25 },
  bold: { fontFamily: F.boldAr, fontSize: 15, lineHeight: 24 },
  small: { fontFamily: F.bodyAr, fontSize: 13, lineHeight: 21 },
  tag: { fontFamily: F.boldAr, fontSize: 12, lineHeight: 18 },
  price: { fontFamily: F.display, fontSize: 16, lineHeight: 22 },
};

export function Txt({ v = "body", color, style, children, ...rest }: TextProps & { v?: V; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { rtl } = useI18n();
  return (
    <Text {...rest} style={[{ color: P.ink }, BASE[v], rtl && { ...AR[v], letterSpacing: 0, textTransform: "none", writingDirection: "rtl" }, color ? { color } : null, style]}>
      {children}
    </Text>
  );
}

/* ---------- outlined box with a hard offset shadow ---------- */
export function Brut({ children, style, inner, bg = P.card, r = 18, off = OFF, shadow = P.ink, onLayout }: {
  children?: ReactNode; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle>; bg?: string; r?: number; off?: number; shadow?: string; onLayout?: (e: LayoutChangeEvent) => void;
}) {
  return (
    <View style={[{ marginEnd: off, marginBottom: off }, style]} onLayout={onLayout}>
      {off > 0 && <View pointerEvents="none" style={{ position: "absolute", top: off, start: off, end: -off, bottom: -off, borderRadius: r, backgroundColor: shadow }} />}
      <View style={[{ backgroundColor: bg, borderRadius: r, borderWidth: BW, borderColor: P.ink, overflow: "hidden" }, inner]}>{children}</View>
    </View>
  );
}

/** A Brut you can press: it sinks into its own shadow under the finger. */
export function Push({ children, onPress, label, style, inner, bg = P.card, r = 18, off = OFF, disabled, role = "button", selected, hint, haptics = "tap" }: {
  children?: ReactNode; onPress: () => void; label: string; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle>; bg?: string; r?: number; off?: number;
  disabled?: boolean; role?: "button" | "radio" | "checkbox" | "tab" | "link"; selected?: boolean; hint?: string; haptics?: "tap" | "select" | "success" | false;
}) {
  const checkable = role === "radio" || role === "checkbox";
  return (
    <Pressable
      onPress={() => { if (haptics) haptic(haptics); onPress(); }}
      disabled={disabled}
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={checkable ? { checked: !!selected, disabled } : role === "tab" ? { selected: !!selected } : { disabled }}
      {...(checkable ? { "aria-checked": !!selected } : role === "tab" ? { "aria-selected": !!selected } : {})}
      style={[{ marginEnd: off, marginBottom: off, opacity: disabled ? 0.5 : 1 }, style]}
    >
      {({ pressed }) => (
        <>
          {off > 0 && <View pointerEvents="none" style={{ position: "absolute", top: off, start: off, end: -off, bottom: -off, borderRadius: r, backgroundColor: P.ink }} />}
          <View style={[{ backgroundColor: bg, borderRadius: r, borderWidth: BW, borderColor: P.ink, overflow: "hidden" }, pressed && !disabled ? { transform: [{ translateX: off * 0.75 }, { translateY: off * 0.75 }] } : null, inner]}>
            {children}
          </View>
        </>
      )}
    </Pressable>
  );
}

/** Chunky pill button: tomato, mustard, paper or ink. */
export function Chunky({ title, onPress, kind = "tomato", icon: Icon, disabled, small, style, label, trailing }: {
  title: string; onPress: () => void; kind?: "tomato" | "mustard" | "paper" | "ink"; icon?: LucideIcon; disabled?: boolean; small?: boolean; style?: StyleProp<ViewStyle>; label?: string; trailing?: string;
}) {
  const bg = { tomato: P.tomato, mustard: P.mustard, paper: P.card, ink: P.ink }[kind];
  const fg = kind === "tomato" || kind === "ink" ? "#fff" : P.ink;
  return (
    <Push onPress={onPress} label={label ?? (trailing ? `${title}, ${trailing}` : title)} bg={bg} r={999} disabled={disabled} style={style} off={small ? 3 : OFF}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, minHeight: small ? 40 : 56, paddingHorizontal: small ? 14 : 22 }}>
        {Icon && <Icon size={small ? 16 : 19} color={fg} strokeWidth={2.6} />}
        <Txt v={small ? "bold" : "head"} color={fg} style={small ? { fontSize: 14 } : { fontSize: 17 }} numberOfLines={1}>{title}</Txt>
        {trailing && <><View style={{ flex: 1 }} /><Txt v="head" color={fg} style={{ fontSize: 17 }}>{trailing}</Txt></>}
      </View>
    </Push>
  );
}

/** Small outlined tag. */
export function Badge({ children, bg = P.card, style }: { children: ReactNode; bg?: string; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: "row", alignItems: "center", gap: 5, borderWidth: 2, borderColor: P.ink, borderRadius: 999, paddingHorizontal: 9, minHeight: 28, backgroundColor: bg }, style]}>{children}</View>;
}

/* ---------- scalloped sticker ---------- */
function scallopPath(size: number, bumps: number, inset = BW) {
  const c = size / 2;
  const R = (c - inset - 3) / (1 + 1.05 * Math.sin(Math.PI / bumps)); // leave room for the bumps and the shadow
  const pts = Array.from({ length: bumps + 1 }, (_, i) => {
    const a = (i / bumps) * Math.PI * 2 - Math.PI / 2;
    return [c + Math.cos(a) * R, c + Math.sin(a) * R];
  });
  const rb = Math.sin(Math.PI / bumps) * R * 1.05;
  return `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)} ` + pts.slice(1).map(([x, y]) => `A${rb.toFixed(2)} ${rb.toFixed(2)} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
}
export function Scallop({ size, color = P.mustard, bumps = 14, rotate = 0, children, style, shadow = true }: {
  size: number; color?: string; bumps?: number; rotate?: number; children?: ReactNode; style?: StyleProp<ViewStyle>; shadow?: boolean;
}) {
  const d = scallopPath(size, bumps);
  return (
    <View style={[{ width: size, height: size, alignItems: "center", justifyContent: "center", transform: [{ rotate: `${rotate}deg` }] }, style]}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill} pointerEvents="none">
        {shadow && <G transform="translate(3 3)"><Path d={d} fill={P.ink} /></G>}
        <Path d={d} fill={color} stroke={P.ink} strokeWidth={BW} strokeLinejoin="round" />
      </Svg>
      {children != null && <View style={{ alignItems: "center", justifyContent: "center" }}>{children}</View>}
    </View>
  );
}

/* ---------- ticket with punched notches ---------- */
function ticketPath(w: number, h: number, r: number, n: number, cut: number, axis: "h" | "v") {
  const i = BW / 2;
  const W = w - i, H = h - i;
  if (axis === "h") {
    return `M${i + r} ${i} H${W - r} A${r} ${r} 0 0 1 ${W} ${i + r} V${cut - n} A${n} ${n} 0 0 0 ${W} ${cut + n} V${H - r} A${r} ${r} 0 0 1 ${W - r} ${H} H${i + r} A${r} ${r} 0 0 1 ${i} ${H - r} V${cut + n} A${n} ${n} 0 0 0 ${i} ${cut - n} V${i + r} A${r} ${r} 0 0 1 ${i + r} ${i} Z`;
  }
  return `M${i + r} ${i} H${cut - n} A${n} ${n} 0 0 0 ${cut + n} ${i} H${W - r} A${r} ${r} 0 0 1 ${W} ${i + r} V${H - r} A${r} ${r} 0 0 1 ${W - r} ${H} H${cut + n} A${n} ${n} 0 0 0 ${cut - n} ${H} H${i + r} A${r} ${r} 0 0 1 ${i} ${H - r} V${i + r} A${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}
/**
 * A ticket stub. axis "h": the tear runs across at `cut` px from the top (receipts, totals).
 * axis "v": the tear runs down at `cut` px from the end edge (order stubs). Mirrors itself for right-to-left.
 */
export function Ticket({ children, cut, axis = "h", bg = P.card, r = 16, n = 11, style, off = OFF }: {
  children: ReactNode; cut: number; axis?: "h" | "v"; bg?: string; r?: number; n?: number; style?: StyleProp<ViewStyle>; off?: number;
}) {
  const { rtl } = useI18n();
  const [box, setBox] = useState({ w: 0, h: 0 });
  const at = axis === "h" ? cut : rtl ? cut : box.w - cut;
  const d = box.w ? ticketPath(box.w, box.h, r, n, at, axis) : "";
  return (
    <View style={[{ marginEnd: off, marginBottom: off }, style]}>
      {box.w > 0 && (
        <>
          <Svg width={box.w} height={box.h} style={{ position: "absolute", top: off, start: off }} pointerEvents="none"><Path d={d} fill={P.ink} /></Svg>
          <Svg width={box.w} height={box.h} style={{ position: "absolute", top: 0, start: 0 }} pointerEvents="none">
            <Path d={d} fill={bg} stroke={P.ink} strokeWidth={BW} />
            {axis === "h"
              ? <Line x1={n + 6} y1={at} x2={box.w - n - 6} y2={at} stroke={P.ink} strokeWidth={2} strokeDasharray="6 6" />
              : <Line x1={at} y1={n + 6} x2={at} y2={box.h - n - 6} stroke={P.ink} strokeWidth={2} strokeDasharray="6 6" />}
          </Svg>
        </>
      )}
      <View onLayout={(e) => { const { width, height } = e.nativeEvent.layout; if (Math.abs(width - box.w) > 0.5 || Math.abs(height - box.h) > 0.5) setBox({ w: width, h: height }); }}>
        {children}
      </View>
    </View>
  );
}

/* ---------- drawn food ---------- */
/** A plated dish, drawn with an inked rim like a sticker. */
export function Plate({ palette, size = 120, seed = 1, rim = true }: { palette: string[]; size?: number; seed?: number; rim?: boolean }) {
  const blobs = Array.from({ length: 8 }, (_, i) => {
    const a = (i * 2.4 + seed) % (Math.PI * 2);
    const r = 12 + ((i * 7 + seed * 3) % 16);
    return { x: 60 + Math.cos(a) * r, y: 60 + Math.sin(a) * r, rx: 8 + ((i * 5 + seed) % 9), ry: 5 + ((i * 3 + seed) % 7), c: palette[i % palette.length], rot: (i * 47 + seed * 13) % 180 };
  });
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      {rim && <Circle cx={62.5} cy={62.5} r={55} fill={P.ink} />}
      <Circle cx={60} cy={60} r={55} fill="#fffdf6" stroke={P.ink} strokeWidth={rim ? 2.6 : 0} />
      <Circle cx={60} cy={60} r={44} fill="none" stroke="#efe2cc" strokeWidth={2} />
      <Circle cx={60} cy={60} r={37} fill={palette[0]} stroke={P.ink} strokeWidth={rim ? 2 : 0} />
      <G>{blobs.map((b, i) => <Ellipse key={i} cx={b.x} cy={b.y} rx={b.rx} ry={b.ry} fill={b.c} rotation={b.rot} origin={`${b.x}, ${b.y}`} />)}</G>
      <Path d="M42 48 q7 -8 15 -2" stroke="rgba(255,255,255,.8)" strokeWidth={3.2} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** Courier on a scooter, drawn. Faces the end of the route. */
export function Scooter({ size = 54 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 0.8} viewBox="0 0 60 48">
      <Rect x={6} y={8} width={20} height={17} rx={3} fill={P.tomato} stroke={P.ink} strokeWidth={2.4} />
      <Path d="M10 16 h12" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M8 34 H34 L42 14 H50" stroke={P.ink} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M6 26 H30 Q36 26 37 32 H6 Z" fill={P.mustard} stroke={P.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <Circle cx={30} cy={7} r={5.5} fill={P.mustard} stroke={P.ink} strokeWidth={2.2} />
      <Circle cx={12} cy={38} r={7} fill={P.card} stroke={P.ink} strokeWidth={3} />
      <Circle cx={46} cy={38} r={7} fill={P.card} stroke={P.ink} strokeWidth={3} />
      <Circle cx={12} cy={38} r={2} fill={P.ink} /><Circle cx={46} cy={38} r={2} fill={P.ink} />
    </Svg>
  );
}

/* ---------- stamp (order steps) ---------- */
export function Stamp({ icon: Icon, label, state, rot }: { icon: LucideIcon; label: string; state: "done" | "now" | "todo"; rot: number }) {
  const reduce = useReducedMotion();
  const s = useSharedValue(1);
  useEffect(() => {
    if (state !== "todo" && !reduce) s.value = withSequence(withSpring(1.18, { damping: 6, stiffness: 300 }), withSpring(1, { damping: 10 }));
  }, [state, reduce, s]);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }, { rotate: `${rot}deg` }] }));
  const bg = state === "done" ? P.tomato : state === "now" ? P.mustard : "transparent";
  const fg = state === "done" ? "#fff" : state === "now" ? P.ink : P.muted;
  return (
    <View style={{ flex: 1, alignItems: "center", gap: 6 }} accessibilityLabel={label} accessibilityState={{ selected: state === "now" }}>
      <Animated.View style={[{ width: 60, height: 60, borderRadius: 30, borderWidth: BW, borderColor: state === "todo" ? P.muted : P.ink, borderStyle: state === "todo" ? "dashed" : "solid", backgroundColor: bg, alignItems: "center", justifyContent: "center" }, a]}>
        <View style={{ position: "absolute", top: 4, start: 4, end: 4, bottom: 4, borderRadius: 26, borderWidth: 1.5, borderStyle: "dashed", borderColor: state === "todo" ? "transparent" : state === "done" ? "rgba(255,255,255,.7)" : P.ink }} />
        <Icon size={22} color={fg} strokeWidth={2.4} />
      </Animated.View>
      <Txt v="tag" color={state === "todo" ? P.muted : P.ink} style={{ textAlign: "center", letterSpacing: 0.4, fontSize: 10.5 }} numberOfLines={2}>{label}</Txt>
    </View>
  );
}

/* ---------- bottom navigation: a chunky pill and a cart bubble ---------- */
export function PillNav<K extends string>({ tabs, value, onChange, cart, flag }: {
  tabs: { key: K; label: string; icon: LucideIcon }[]; value: K; onChange: (k: K) => void; flag?: string;
  cart: { key: K; label: string; count: number; icon: LucideIcon };
}) {
  const reduce = useReducedMotion();
  const pop = useSharedValue(1);
  useEffect(() => { if (cart.count && !reduce) pop.value = withSequence(withSpring(1.22, { damping: 5, stiffness: 320 }), withSpring(1, { damping: 9 })); }, [cart.count, reduce, pop]);
  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));
  const cartOn = value === cart.key;
  const CartIcon = cart.icon;
  return (
    <SafeAreaView edges={["bottom"]} pointerEvents="box-none" style={st.navWrap}>
      <View pointerEvents="box-none" style={st.navRow}>
        <Brut r={999} bg={P.ink} shadow={P.tomato} style={{ flex: 1 }} inner={{ flexDirection: "row", padding: 5, gap: 4 }}>
          <View accessibilityRole="tablist" style={{ flexDirection: "row", flex: 1, gap: 4 }}>
            {tabs.map((tb) => {
              const on = tb.key === value;
              const Icon = tb.icon;
              return (
                <Pressable key={tb.key} onPress={() => { haptic("select"); onChange(tb.key); }} accessibilityRole="tab" accessibilityLabel={tb.label} accessibilityState={{ selected: on }} aria-selected={on}
                  style={[st.navTab, on && { backgroundColor: P.mustard, flex: 1.6 }]}>
                  <Icon size={21} color={on ? P.ink : P.paper} strokeWidth={on ? 2.6 : 2.2} />
                  {on && <Txt v="bold" color={P.ink} style={{ fontSize: 13.5 }} numberOfLines={1}>{tb.label}</Txt>}
                </Pressable>
              );
            })}
          </View>
        </Brut>
        <Pressable onPress={() => { haptic("select"); onChange(cart.key); }} accessibilityRole="tab" accessibilityLabel={cart.label} accessibilityState={{ selected: cartOn }} aria-selected={cartOn}>
          {flag && (
            <View pointerEvents="none" style={{ position: "absolute", bottom: 76, end: -4 }}>
              <Badge bg={P.card} style={{ transform: [{ rotate: "-4deg" }] }}><Txt v="price" style={{ fontSize: 13.5, lineHeight: 17 }}>{flag}</Txt></Badge>
            </View>
          )}
          <Animated.View style={popStyle}>
            <Scallop size={70} color={cartOn ? P.mustard : P.tomato} bumps={12} rotate={-8}>
              <CartIcon size={26} color={cartOn ? P.ink : "#fff"} strokeWidth={2.4} />
            </Scallop>
            {cart.count > 0 && (
              <View style={[st.badge, { backgroundColor: cartOn ? P.card : P.mustard }]}>
                <Txt v="price" style={{ fontSize: 13, lineHeight: 16 }}>{cart.count}</Txt>
              </View>
            )}
          </Animated.View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

/** A ticket split in two by a tear line: the top part's height sets where the notches go. */
export function SplitTicket({ top, bottom, bg, style }: { top: ReactNode; bottom: ReactNode; bg?: string; style?: StyleProp<ViewStyle> }) {
  const [cut, setCut] = useState(0);
  return (
    <Ticket cut={cut || 1} axis="h" bg={bg} style={style}>
      <View onLayout={(e) => setCut(e.nativeEvent.layout.height)}>{top}</View>
      {bottom}
    </Ticket>
  );
}

/** Thick hand-drawn underline under a section title. */
export function Section({ title, sub, color = P.mustard, right }: { title: string; sub?: string; color?: string; right?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: 10, marginTop: 6 }}>
      <View style={{ flexShrink: 1 }}>
        <View style={{ alignSelf: "flex-start" }}>
          <View style={{ position: "absolute", start: -4, end: -6, bottom: 1, height: 10, borderRadius: 6, backgroundColor: color, transform: [{ rotate: "-1.5deg" }] }} />
          <Txt v="head" accessibilityRole="header" style={{ fontSize: 22, lineHeight: 26 }}>{title}</Txt>
        </View>
        {sub && <Txt v="small" style={{ marginTop: 4 }}>{sub}</Txt>}
      </View>
      {right}
    </View>
  );
}

export const st = StyleSheet.create({
  navWrap: { position: "absolute", start: 0, end: 0, bottom: 0 },
  navRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingBottom: 10, maxWidth: 560, width: "100%", alignSelf: "center" },
  navTab: { flex: 1, height: 50, borderRadius: 999, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: 8 },
  badge: { position: "absolute", top: -4, end: -4, minWidth: 26, height: 26, borderRadius: 13, paddingHorizontal: 5, borderWidth: 2, borderColor: P.ink, alignItems: "center", justifyContent: "center" },
});
