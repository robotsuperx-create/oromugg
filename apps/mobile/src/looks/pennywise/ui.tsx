import { useEffect, useState, type ReactNode } from "react";
import { Platform, StyleSheet, Text, TextInput, View, type LayoutChangeEvent, type StyleProp, type TextInputProps, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";
import Svg, { Line, Path, Rect } from "react-native-svg";
import { Check } from "@/kit/icons";
import { useI18n } from "@/kit/i18n";
import { Tap } from "@/kit/motion";

/**
 * Pennywise, "private-bank ledger": ivory paper, bottle green and ink navy,
 * brass hairlines as the only metallic note, muted brick for overspending.
 */
export const PW = {
  paper: "#f4eee1",
  paper2: "#fbf8f0",
  paper3: "#ebe2cf",
  ink: "#16233b",
  ink2: "#3a4560",
  muted: "#6e6656",
  rule: "#dccfb5",
  ruleSoft: "#e7dcc6",
  green: "#1f4d3a",
  green2: "#2c6a50",
  greenWash: "#dfe6d6",
  brass: "#a8834a",
  brassSoft: "#cdb284",
  brick: "#9e4029",
  brickWash: "#f0d9cf",
  margin: "#c98b78",
};

export const PF = {
  display: "PlayfairDisplay_600SemiBold",
  displayItalic: "PlayfairDisplay_500Medium_Italic",
  caps: "PlayfairDisplaySC_700Bold",
  body: "IBMPlexSans_400Regular",
  bodyBold: "IBMPlexSans_600SemiBold",
  mono: "IBMPlexMono_500Medium",
  monoLight: "IBMPlexMono_400Regular",
  arDisplay: "NotoNaskhArabic_700Bold",
  arDisplaySoft: "NotoNaskhArabic_500Medium",
  arBody: "IBMPlexSansArabic_400Regular",
  arBold: "IBMPlexSansArabic_600SemiBold",
};

/* ---------------------------------------------------------------- type */
type V = "figure" | "title" | "head" | "italic" | "body" | "bodyBold" | "small" | "caps" | "mono" | "monoSm";
const LATIN: Record<V, TextStyle> = {
  figure: { fontFamily: PF.display, fontSize: 60, lineHeight: 68, letterSpacing: -1.6, color: PW.ink, fontVariant: ["lining-nums", "tabular-nums"] },
  title: { fontFamily: PF.display, fontSize: 30, lineHeight: 36, letterSpacing: -0.4, color: PW.ink },
  head: { fontFamily: PF.display, fontSize: 19, lineHeight: 24, color: PW.ink },
  italic: { fontFamily: PF.displayItalic, fontSize: 16, lineHeight: 23, color: PW.ink2 },
  body: { fontFamily: PF.body, fontSize: 15, lineHeight: 22, color: PW.ink },
  bodyBold: { fontFamily: PF.bodyBold, fontSize: 15, lineHeight: 21, color: PW.ink },
  small: { fontFamily: PF.body, fontSize: 13, lineHeight: 18, color: PW.muted },
  caps: { fontFamily: PF.caps, fontSize: 12.5, lineHeight: 16, letterSpacing: 1.3, color: PW.brass },
  mono: { fontFamily: PF.mono, fontSize: 14.5, lineHeight: 20, color: PW.ink, fontVariant: ["tabular-nums"] },
  monoSm: { fontFamily: PF.monoLight, fontSize: 12, lineHeight: 16, color: PW.muted, fontVariant: ["tabular-nums"] },
};
const ARABIC: Partial<Record<V, TextStyle>> = {
  title: { fontFamily: PF.arDisplay, fontSize: 27, lineHeight: 44, letterSpacing: 0 },
  head: { fontFamily: PF.arDisplay, fontSize: 18, lineHeight: 30, letterSpacing: 0 },
  italic: { fontFamily: PF.arDisplaySoft, fontSize: 16, lineHeight: 28 },
  body: { fontFamily: PF.arBody, fontSize: 15, lineHeight: 26 },
  bodyBold: { fontFamily: PF.arBold, fontSize: 15, lineHeight: 25 },
  small: { fontFamily: PF.arBody, fontSize: 13, lineHeight: 22 },
  caps: { fontFamily: PF.arBold, fontSize: 13, lineHeight: 21, letterSpacing: 0 },
};

/** Pennywise text: Playfair for headings and big figures, Plex for reading, Plex Mono for every amount, true small caps for labels. */
export function Txt({ v = "body", color, style, children, ...rest }: TextProps & { v?: V; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { rtl } = useI18n();
  const ar = rtl ? ARABIC[v] : undefined;
  return <Text {...rest} style={[LATIN[v], ar, rtl && { writingDirection: "rtl" }, color ? { color } : null, style, ar ? { fontFamily: ar.fontFamily } : null]}>{children}</Text>;
}

/* ---------------------------------------------------------------- rules */
/** Thin double rule, like the ruling of a cheque book. */
export function DoubleRule({ color = PW.brass, style, gap = 2 }: { color?: string; style?: StyleProp<ViewStyle>; gap?: number }) {
  return (
    <View style={[{ gap }, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={{ height: 1, backgroundColor: color }} />
      <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: color, opacity: 0.8 }} />
    </View>
  );
}

export function Hair({ color = PW.rule, style }: { color?: string; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: StyleSheet.hairlineWidth, backgroundColor: color }, style]} />;
}

/** "Label ·········· value", the dotted leader of a printed statement. */
export function Leader({ label, value, sub, valueColor }: { label: string; value: string; sub?: string; valueColor?: string }) {
  return (
    <View style={{ gap: 1 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 6 }}>
        <Txt v="bodyBold" style={{ flexShrink: 1 }}>{label}</Txt>
        <View style={{ flex: 1, minWidth: 12, marginBottom: 6, borderBottomWidth: 1.5, borderStyle: "dotted", borderColor: PW.brassSoft }} />
        <Txt v="mono" color={valueColor} style={{ fontSize: 16 }}>{value}</Txt>
      </View>
      {sub ? <Txt v="small">{sub}</Txt> : null}
    </View>
  );
}

/* ---------------------------------------------------------------- buttons */
export function PBtn({ title, onPress, kind = "solid", disabled, style, small, a11y, icon }: {
  title: string; onPress: () => void; kind?: "solid" | "outline" | "text" | "danger"; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean; a11y?: string; icon?: ReactNode;
}) {
  const { rtl } = useI18n();
  const solid = kind === "solid";
  const ink = solid ? PW.paper2 : kind === "danger" ? PW.brick : PW.green;
  return (
    <Tap onPress={onPress} disabled={disabled} scaleTo={0.98} accessibilityRole="button" accessibilityLabel={a11y ?? title}
      style={[{ minHeight: small ? 36 : 52, borderRadius: 2, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 8,
        paddingHorizontal: small ? 14 : 20, backgroundColor: solid ? PW.green : "transparent",
        borderWidth: kind === "text" ? 0 : 1, borderColor: solid ? PW.green : kind === "danger" ? PW.brick : PW.green }, style]}>
      {solid && <View pointerEvents="none" style={{ position: "absolute", top: 3, bottom: 3, start: 3, end: 3, borderWidth: StyleSheet.hairlineWidth, borderColor: PW.brassSoft, borderRadius: 1 }} />}
      {icon}
      <Text style={{ fontFamily: rtl ? PF.arBold : PF.caps, fontSize: small ? 13 : 15, letterSpacing: rtl ? 0 : 1.4, color: ink }}>{title}</Text>
    </Tap>
  );
}

/** A form checkbox, for picking one option on the entry slip. */
export function Tick({ label, on, onPress, color = PW.green, a11y }: { label: string; on: boolean; onPress: () => void; color?: string; a11y?: string }) {
  return (
    <Tap onPress={onPress} haptics="select" scaleTo={0.97} accessibilityRole="radio" accessibilityState={{ checked: on }} aria-checked={on} accessibilityLabel={a11y ?? label}
      style={{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: 36, paddingEnd: 6 }}>
      <View style={{ width: 18, height: 18, borderWidth: 1.2, borderColor: on ? color : PW.ink2, backgroundColor: on ? color : "transparent", alignItems: "center", justifyContent: "center" }}>
        {on && <Check size={13} color={PW.paper2} strokeWidth={3} />}
      </View>
      <Txt v={on ? "bodyBold" : "body"} style={{ fontSize: 14.5 }}>{label}</Txt>
    </Tap>
  );
}

/** Underlined field, written on the line like a paper form. */
export function LineField(p: TextInputProps & { mono?: boolean; big?: boolean; invalid?: boolean }) {
  const { rtl } = useI18n();
  const { mono, big, invalid, style, ...rest } = p;
  return (
    <TextInput placeholderTextColor={PW.muted} {...rest}
      style={[{ minHeight: big ? 52 : 46, borderBottomWidth: 1.2, borderColor: invalid ? PW.brick : PW.ink2, color: PW.ink, fontSize: big ? 24 : 16,
        fontFamily: mono ? PF.mono : rtl ? PF.arBody : PF.body, textAlign: rtl ? "right" : "left", paddingHorizontal: 2,
        ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : {}) }, style]} />
  );
}

/* ---------------------------------------------------------------- tabs */
/** Understated top tab row: small caps labels, a brass rule sliding under the current one. */
export function TabRow<K extends string>({ tabs, value, onChange }: { tabs: { key: K; label: string; badge?: number; a11y?: string }[]; value: K; onChange: (k: K) => void }) {
  const { rtl } = useI18n();
  const reduce = useReducedMotion();
  const [boxes, setBoxes] = useState<Record<string, { x: number; w: number }>>({});
  const x = useSharedValue(0);
  const w = useSharedValue(0);
  const cur = boxes[value];
  useEffect(() => {
    if (!cur) return;
    x.value = reduce ? cur.x : withTiming(cur.x, { duration: 260 });
    w.value = reduce ? cur.w : withTiming(cur.w, { duration: 260 });
  }, [cur?.x, cur?.w, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const bar = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }], width: w.value }));
  return (
    <View style={{ borderBottomWidth: StyleSheet.hairlineWidth, borderColor: PW.rule }}>
    <View accessibilityRole="tablist" style={{ flexDirection: "row", justifyContent: "space-between", gap: 10, maxWidth: 440 }}>
      {tabs.map((tb) => {
        const on = tb.key === value;
        return (
          <Tap key={tb.key} haptics="select" scaleTo={0.97} onPress={() => onChange(tb.key)} accessibilityRole="tab" accessibilityState={{ selected: on }} aria-selected={on} accessibilityLabel={tb.a11y ?? tb.label}
            onLayout={(e: LayoutChangeEvent) => { const { x: lx, width } = e.nativeEvent.layout; setBoxes((b) => ({ ...b, [tb.key]: { x: lx, w: width } })); }}
            style={{ paddingTop: 10, paddingBottom: 11, flexDirection: "row", alignItems: "flex-start", gap: 2 }}>
            <Text style={{ fontFamily: rtl ? (on ? PF.arBold : PF.arBody) : PF.caps, fontSize: rtl ? 15 : 14, letterSpacing: rtl ? 0 : 0.7, color: on ? PW.ink : PW.muted }}>{tb.label}</Text>
            {!!tb.badge && <Text style={{ fontFamily: PF.mono, fontSize: 10, color: PW.brick, marginTop: -2 }}>{tb.badge}</Text>}
          </Tap>
        );
      })}
      {cur && <Animated.View pointerEvents="none" style={[{ position: "absolute", bottom: -1, height: 2, backgroundColor: PW.brass, left: 0 }, bar]} />}
    </View>
    </View>
  );
}

/* ---------------------------------------------------------------- envelope */
/** A budget is an envelope that fills as money goes out of it. */
export function Envelope({ name, spent, budget, money, onPress, a11y, overLabel, sub, width }: {
  name: string; spent: number; budget: number; money: (n: number, cents?: boolean) => string; onPress: () => void; a11y: string; overLabel: string; sub: string; width: number;
}) {
  const reduce = useReducedMotion();
  const pct = budget > 0 ? spent / budget : spent > 0 ? 2 : 0;
  const over = pct > 1;
  const H = 156;
  const flap = 50;
  const fill = useSharedValue(0);
  useEffect(() => { const to = Math.min(1, pct); fill.value = reduce ? to : withTiming(to, { duration: 900 }); }, [pct, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const level = useAnimatedStyle(() => ({ height: `${fill.value * 100}%` }));
  const tone = over ? PW.brick : pct > 0.85 ? PW.brass : PW.green;
  const { num } = useI18n();
  return (
    <Tap onPress={onPress} scaleTo={0.98} accessibilityRole="button" accessibilityLabel={a11y} style={{ width, height: H }}>
      <View style={{ flex: 1, backgroundColor: PW.paper2, borderWidth: 1, borderColor: over ? PW.brick : PW.rule, borderRadius: 2, overflow: "hidden" }}>
        <Animated.View style={[{ position: "absolute", start: 0, end: 0, bottom: 0, backgroundColor: over ? PW.brickWash : tone === PW.brass ? "#efe3c9" : PW.greenWash }, level]}>
          {/* level marks at the edges, so the line never runs through the text */}
          <View style={{ position: "absolute", top: -1, start: 0, width: 9, height: 2, backgroundColor: tone }} />
          <View style={{ position: "absolute", top: -1, end: 0, width: 9, height: 2, backgroundColor: tone }} />
        </Animated.View>
        <Svg width="100%" height={flap + 2} viewBox={`0 0 100 ${flap + 2}`} preserveAspectRatio="none" style={{ position: "absolute", top: 0, start: 0 }}>
          <Path d={`M0,0 L50,${flap} L100,0 Z`} fill={PW.paper3} opacity={0.75} />
          <Line x1={0} y1={0} x2={50} y2={flap} stroke={over ? PW.brick : PW.brassSoft} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <Line x1={100} y1={0} x2={50} y2={flap} stroke={over ? PW.brick : PW.brassSoft} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        </Svg>
        {/* postage stamp: share of the envelope used */}
        <View style={{ position: "absolute", top: 8, end: 8, width: 38, height: 42, backgroundColor: PW.paper2, borderWidth: 1, borderStyle: "dashed", borderColor: tone, alignItems: "center", justifyContent: "center", padding: 2 }}>
          <View style={{ flex: 1, alignSelf: "stretch", borderWidth: StyleSheet.hairlineWidth, borderColor: tone, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontFamily: PF.mono, fontSize: 11, color: tone }}>{num(Math.round(pct * 100))}%</Text>
          </View>
        </View>
        <View style={{ flex: 1, justifyContent: "flex-end", padding: 11, gap: 2 }}>
          <Txt v="head" numberOfLines={1} style={{ fontSize: 16.5 }}>{name}</Txt>
          <View style={{ flexDirection: "row", alignItems: "baseline", gap: 5, flexWrap: "wrap" }}>
            <Txt v="mono" color={over ? PW.brick : PW.ink} style={{ fontSize: 15 }}>{money(spent, false)}</Txt>
            <Txt v="monoSm">/ {money(budget, false)}</Txt>
          </View>
          <Txt v="small" numberOfLines={1} color={over ? PW.brick : PW.muted} style={{ fontSize: 12 }}>{sub}</Txt>
        </View>
        {over && <View style={{ position: "absolute", top: 54, start: 10 }}><Stamp label={overLabel} color={PW.brick} small /></View>}
      </View>
    </Tap>
  );
}

/** A rubber stamp: double border, small caps, a slight tilt. */
export function Stamp({ label, color = PW.green, small, tilt = -8 }: { label: string; color?: string; small?: boolean; tilt?: number }) {
  const { rtl } = useI18n();
  return (
    <View style={{ transform: [{ rotate: `${rtl ? -tilt : tilt}deg` }], borderWidth: 1.6, borderColor: color, padding: 2, borderRadius: 3, opacity: 0.88, alignSelf: "flex-start" }}>
      <View style={{ borderWidth: StyleSheet.hairlineWidth, borderColor: color, paddingHorizontal: small ? 6 : 10, paddingVertical: small ? 1 : 3, borderRadius: 1 }}>
        <Text style={{ fontFamily: rtl ? PF.arBold : PF.caps, fontSize: small ? 11 : 15, letterSpacing: rtl ? 0 : 2.2, color, lineHeight: small ? (rtl ? 18 : 15) : rtl ? 24 : 20 }}>{label}</Text>
      </View>
    </View>
  );
}

/** Ruled paper behind a block: faint horizontal lines and a brick margin rule at the start. */
export function Ruled({ rows, rowH = 30, marginAt = 0, style }: { rows: number; rowH?: number; marginAt?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, style]}>
      {Array.from({ length: rows }).map((_, i) => <View key={i} style={{ position: "absolute", start: 0, end: 0, top: (i + 1) * rowH, height: StyleSheet.hairlineWidth, backgroundColor: PW.ruleSoft }} />)}
      {marginAt > 0 && <View style={{ position: "absolute", top: 0, bottom: 0, start: marginAt, width: 4, borderStartWidth: 1, borderEndWidth: 1, borderColor: PW.margin, opacity: 0.55 }} />}
    </View>
  );
}

/* ---------------------------------------------------------------- small art */
export function LedgerArt() {
  return (
    <Svg width={220} height={170} viewBox="0 0 220 170">
      <Rect x={14} y={8} width={192} height={154} fill={PW.paper2} stroke={PW.rule} />
      {Array.from({ length: 8 }).map((_, i) => <Line key={i} x1={14} x2={206} y1={34 + i * 16} y2={34 + i * 16} stroke={PW.ruleSoft} />)}
      <Line x1={52} x2={52} y1={8} y2={162} stroke={PW.margin} opacity={0.6} />
      <Line x1={55} x2={55} y1={8} y2={162} stroke={PW.margin} opacity={0.6} />
      <Line x1={150} x2={150} y1={8} y2={162} stroke={PW.brassSoft} />
      <Line x1={14} x2={206} y1={24} y2={24} stroke={PW.brass} />
      <Line x1={14} x2={206} y1={27} y2={27} stroke={PW.brass} strokeWidth={0.6} />
      <Path d="M60 140 C 80 128, 92 122, 110 104 S 140 84, 148 74 S 176 52, 198 46" stroke={PW.green} strokeWidth={2.2} fill="none" />
      <Line x1={60} x2={198} y1={140} y2={40} stroke={PW.muted} strokeDasharray="2 4" />
    </Svg>
  );
}

export function EnvelopeArt() {
  return (
    <Svg width={220} height={170} viewBox="0 0 220 170">
      <Rect x={30} y={30} width={160} height={112} fill={PW.paper2} stroke={PW.rule} />
      <Rect x={30} y={88} width={160} height={54} fill={PW.greenWash} />
      <Line x1={30} x2={190} y1={88} y2={88} stroke={PW.green} strokeWidth={1.6} />
      <Path d="M30 30 L110 82 L190 30 Z" fill={PW.paper3} />
      <Path d="M30 30 L110 82 L190 30" stroke={PW.brassSoft} fill="none" />
      <Rect x={148} y={38} width={32} height={36} fill={PW.paper2} stroke={PW.green} strokeDasharray="3 2" />
      <Rect x={152} y={42} width={24} height={28} fill="none" stroke={PW.green} strokeWidth={0.6} />
    </Svg>
  );
}

export function ChequeArt({ label }: { label: string }) {
  return (
    <View style={{ width: 240, height: 150, alignItems: "center", justifyContent: "center" }}>
      <Svg width={240} height={150} viewBox="0 0 240 150" style={StyleSheet.absoluteFill}>
        <Rect x={10} y={28} width={220} height={96} fill={PW.paper2} stroke={PW.rule} />
        <Line x1={74} x2={74} y1={28} y2={124} stroke={PW.brassSoft} strokeDasharray="3 3" />
        <Line x1={88} x2={214} y1={70} y2={70} stroke={PW.ink2} strokeWidth={0.8} />
        <Rect x={160} y={84} width={56} height={22} fill="none" stroke={PW.ink2} strokeWidth={0.8} />
        <Line x1={22} x2={62} y1={56} y2={56} stroke={PW.brass} />
        <Line x1={22} x2={52} y1={66} y2={66} stroke={PW.rule} />
      </Svg>
      <View style={{ marginStart: 40, marginTop: 6 }}><Stamp label={label} color={PW.brick} tilt={-12} /></View>
    </View>
  );
}
