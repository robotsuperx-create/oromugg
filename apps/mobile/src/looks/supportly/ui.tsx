import { useEffect, useRef, useState, type ReactNode } from "react";
import { PanResponder, Platform, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { useI18n } from "@/kit/i18n";
import { Tap } from "@/kit/motion";

/**
 * Supportly, "fast, chat-native inbox": crisp white and cool grey, one electric indigo,
 * and a bright green kept for one meaning only: resolved by the AI.
 */
export const SP = {
  bg: "#ffffff",
  panel: "#f6f7f9",
  panel2: "#eef0f4",
  line: "#e5e7ec",
  ink: "#0e1220",
  ink2: "#2b3142",
  muted: "#667085",
  faint: "#98a0b3",
  indigo: "#5b5bf7",
  indigoDeep: "#4343e0",
  indigoSoft: "#eff0ff",
  indigoLine: "#d6d8fe",
  green: "#12b76a",
  greenSoft: "#e2f7ec",
  red: "#e5484d",
  redSoft: "#fdeced",
  orange: "#f08c2e",
  amber: "#d99100",
  amberSoft: "#fff6de",
  dock: "#10131f",
};

export const SF = {
  regular: "InterTight_400Regular",
  medium: "InterTight_500Medium",
  semi: "InterTight_600SemiBold",
  bold: "InterTight_700Bold",
  mono: "JetBrainsMono_500Medium",
  ar: "IBMPlexSansArabic_400Regular",
  arSemi: "IBMPlexSansArabic_600SemiBold",
  arBold: "IBMPlexSansArabic_700Bold",
};

/* ---------------------------------------------------------------- type */
type V = "title" | "h" | "body" | "small" | "label" | "tiny" | "mono";
const LATIN: Record<V, TextStyle> = {
  title: { fontFamily: SF.bold, fontSize: 24, lineHeight: 28, letterSpacing: -0.6, color: SP.ink },
  h: { fontFamily: SF.semi, fontSize: 15, lineHeight: 20, letterSpacing: -0.1, color: SP.ink },
  body: { fontFamily: SF.regular, fontSize: 14.5, lineHeight: 20.5, color: SP.ink },
  small: { fontFamily: SF.regular, fontSize: 13, lineHeight: 18, color: SP.muted },
  label: { fontFamily: SF.semi, fontSize: 11, lineHeight: 14, letterSpacing: 0.7, textTransform: "uppercase", color: SP.muted },
  tiny: { fontFamily: SF.medium, fontSize: 11.5, lineHeight: 15, color: SP.muted },
  mono: { fontFamily: SF.mono, fontSize: 11.5, lineHeight: 15, color: SP.muted, fontVariant: ["tabular-nums"] },
};
const ARABIC: Partial<Record<V, TextStyle>> = {
  title: { fontFamily: SF.arBold, fontSize: 23, lineHeight: 36, letterSpacing: 0 },
  h: { fontFamily: SF.arSemi, fontSize: 15, lineHeight: 25, letterSpacing: 0 },
  body: { fontFamily: SF.ar, fontSize: 14.5, lineHeight: 25 },
  small: { fontFamily: SF.ar, fontSize: 13, lineHeight: 22 },
  label: { fontFamily: SF.arSemi, fontSize: 12, lineHeight: 19, letterSpacing: 0, textTransform: "none" },
  tiny: { fontFamily: SF.ar, fontSize: 12, lineHeight: 19 },
};

export function STxt({ v = "body", color, style, children, ...rest }: TextProps & { v?: V; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { rtl } = useI18n();
  const ar = rtl ? ARABIC[v] : undefined;
  return <Text {...rest} style={[LATIN[v], ar, rtl && { writingDirection: "rtl" }, color ? { color } : null, style, ar ? { fontFamily: ar.fontFamily } : null]}>{children}</Text>;
}

/* ---------------------------------------------------------------- channel glyphs (drawn, no third-party marks) */
export type Channel = "whatsapp" | "web" | "email";
export function ChannelGlyph({ c, size = 10, color = "#fff" }: { c: Channel; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      {c === "whatsapp" && <>
        <Path d="M3 2.5h10a1.5 1.5 0 0 1 1.5 1.5v6.5A1.5 1.5 0 0 1 13 12H7l-3.5 2.6V12H3a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 3 2.5z" stroke={color} strokeWidth={1.6} fill="none" strokeLinejoin="round" />
        <Path d="M6 5.2c.3-.3.7-.3.9.1l.4.8c.1.2 0 .4-.1.6l-.2.2c.3.6.8 1 1.4 1.4l.2-.2c.2-.2.4-.2.6-.1l.8.4c.4.2.4.6.1.9-.5.5-1.2.6-1.9.3A4.6 4.6 0 0 1 5.7 7.1c-.3-.7-.2-1.4.3-1.9z" fill={color} />
      </>}
      {c === "web" && <>
        <Rect x={1.5} y={2.5} width={13} height={11} rx={2} stroke={color} strokeWidth={1.6} fill="none" />
        <Path d="M1.5 6h13" stroke={color} strokeWidth={1.6} />
        <Circle cx={4} cy={4.3} r={0.7} fill={color} />
        <Circle cx={6} cy={4.3} r={0.7} fill={color} />
      </>}
      {c === "email" && <>
        <Rect x={1.5} y={3} width={13} height={10} rx={1.8} stroke={color} strokeWidth={1.6} fill="none" />
        <Path d="M2 4l6 4.6L14 4" stroke={color} strokeWidth={1.6} fill="none" strokeLinejoin="round" />
      </>}
    </Svg>
  );
}

const TINTS = [["#e9e9ff", "#3c3cc9"], ["#e3f1fb", "#1f5f8b"], ["#fde9df", "#9a4521"], ["#f1e8fb", "#6a3aa0"], ["#f3efe4", "#6b5a2a"], ["#e8edf3", "#34465f"]];
const hash = (s: string) => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
export const initials = (n: string) => n.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/** Small square avatar with the channel badge in its corner. */
export function Avatar({ name, channel, size = 38, solid }: { name: string; channel?: Channel; size?: number; solid?: boolean }) {
  const [bg, fg] = solid ? [SP.indigo, "#fff"] : TINTS[hash(name) % TINTS.length];
  return (
    <View style={{ width: size, height: size }}>
      <View style={{ width: size, height: size, borderRadius: size * 0.24, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontFamily: SF.semi, fontSize: size * 0.36, color: fg, letterSpacing: -0.2 }}>{initials(name)}</Text>
      </View>
      {channel && (
        <View style={{ position: "absolute", bottom: -3, end: -3, width: 17, height: 17, borderRadius: 5, backgroundColor: SP.ink, borderWidth: 2, borderColor: SP.bg, alignItems: "center", justifyContent: "center" }}>
          <ChannelGlyph c={channel} size={9} />
        </View>
      )}
    </View>
  );
}

/* ---------------------------------------------------------------- tags */
export type Tone = "grey" | "red" | "indigo" | "green" | "amber" | "outline";
const TONES: Record<Tone, [string, string, string]> = {
  grey: [SP.panel2, SP.ink2, "transparent"],
  outline: ["transparent", SP.muted, SP.line],
  red: [SP.redSoft, "#b42328", "transparent"],
  indigo: [SP.indigoSoft, SP.indigoDeep, "transparent"],
  green: [SP.greenSoft, "#067647", "transparent"],
  amber: [SP.amberSoft, "#93600a", "transparent"],
};
export function Tag({ label, tone = "grey", icon }: { label: string; tone?: Tone; icon?: ReactNode }) {
  const [bg, fg, border] = TONES[tone];
  const { rtl } = useI18n();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 6, height: rtl ? 22 : 20, borderRadius: 5, backgroundColor: bg, borderWidth: border === "transparent" ? 0 : 1, borderColor: border }}>
      {icon}
      <Text numberOfLines={1} style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: rtl ? 11.5 : 11, color: fg }}>{label}</Text>
    </View>
  );
}

/* ---------------------------------------------------------------- buttons */
export function SBtn({ title, onPress, kind = "primary", icon, disabled, style, small, a11y }: {
  title: string; onPress: () => void; kind?: "primary" | "secondary" | "ghost" | "danger"; icon?: ReactNode; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean; a11y?: string;
}) {
  const { rtl } = useI18n();
  const bg = kind === "primary" ? SP.indigo : kind === "danger" ? SP.red : kind === "secondary" ? SP.bg : "transparent";
  const fg = kind === "primary" || kind === "danger" ? "#fff" : kind === "secondary" ? SP.ink : SP.indigoDeep;
  return (
    <Tap onPress={onPress} disabled={disabled} scaleTo={0.97} accessibilityRole="button" accessibilityLabel={a11y ?? title}
      style={[{ height: small ? 34 : 46, paddingHorizontal: small ? 12 : 18, borderRadius: small ? 8 : 10, backgroundColor: bg, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6,
        borderWidth: kind === "secondary" ? 1 : 0, borderColor: SP.line }, style]}>
      {icon}
      <Text style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: small ? 13.5 : 15, color: fg }}>{title}</Text>
    </Tap>
  );
}

/** Compact segmented control. */
export function Segmented<K extends string>({ items, value, onChange }: { items: { key: K; label: string; tone?: string }[]; value: K; onChange: (k: K) => void }) {
  const { rtl } = useI18n();
  return (
    <View style={{ flexDirection: "row", backgroundColor: SP.panel2, borderRadius: 9, padding: 2 }} accessibilityRole="tablist">
      {items.map((it) => {
        const on = it.key === value;
        return (
          <Tap key={it.key} haptics="select" scaleTo={0.97} onPress={() => onChange(it.key)} accessibilityRole="tab" accessibilityState={{ selected: on }} aria-selected={on} accessibilityLabel={it.label}
            style={{ paddingHorizontal: 11, height: 28, borderRadius: 7, justifyContent: "center", backgroundColor: on ? SP.bg : "transparent",
              ...(on ? (Platform.OS === "web" ? ({ boxShadow: "0 1px 2px rgba(16,19,31,.12)" } as object) : { elevation: 1 }) : {}) }}>
            <Text style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: rtl ? 12.5 : 12.5, color: on ? it.tone ?? SP.ink : SP.muted }}>{it.label}</Text>
          </Tap>
        );
      })}
    </View>
  );
}

/* ---------------------------------------------------------------- live dot */
export function LiveDot({ color = SP.green }: { color?: string }) {
  const reduce = useReducedMotion();
  const s = useSharedValue(1);
  useEffect(() => { if (!reduce) s.value = withRepeat(withSequence(withTiming(2.4, { duration: 1100 }), withTiming(1, { duration: 0 })), -1); }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const ring = useAnimatedStyle(() => ({ transform: [{ scale: s.value }], opacity: 0.55 * (2.4 - s.value) / 1.4 }));
  return (
    <View style={{ width: 8, height: 8, alignItems: "center", justifyContent: "center" }}>
      {!reduce && <Animated.View style={[{ position: "absolute", width: 8, height: 8, borderRadius: 4, backgroundColor: color }, ring]} />}
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: color }} />
    </View>
  );
}

/** A number that ticks up from below when it changes. */
export function Ticker({ value, style }: { value: string; style?: StyleProp<TextStyle> }) {
  const reduce = useReducedMotion();
  return (
    <View style={{ overflow: "hidden" }}>
      <Animated.Text key={value} entering={reduce ? undefined : FadeInDown.duration(380)} style={style}>{value}</Animated.Text>
    </View>
  );
}

/* ---------------------------------------------------------------- swipe to act */
/**
 * Row that reveals an action when dragged toward the start edge; past the threshold the action runs.
 * Screen readers get the same action through accessibilityActions.
 */
export function SwipeRow({ children, label, color, icon, onAction }: { children: (swiping: () => boolean) => ReactNode; label: string; color: string; icon: ReactNode; onAction: () => void }) {
  const { rtl } = useI18n();
  const reduce = useReducedMotion();
  const [w, setW] = useState(0);
  const d = useSharedValue(0);
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;
  const act = useRef(onAction);
  act.current = onAction;
  const wRef = useRef(0);
  const fire = () => act.current();
  // a drag must not also count as a tap on the row underneath
  const lastDrag = useRef(0);
  const swiping = () => Date.now() - lastDrag.current < 450;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy) * 1.6,
    onPanResponderMove: (_, g) => { lastDrag.current = Date.now(); const v = rtlRef.current ? g.dx : -g.dx; d.value = Math.max(0, Math.min(wRef.current, v)); },
    onPanResponderRelease: (_, g) => {
      lastDrag.current = Date.now();
      const v = rtlRef.current ? g.dx : -g.dx;
      if (v > 110 || (v > 50 && Math.abs(g.vx) > 0.8)) {
        d.value = withTiming(wRef.current, { duration: 180 });
        setTimeout(fire, 200);
      } else d.value = withSpring(0, { damping: 18, stiffness: 240 });
    },
    onPanResponderTerminate: () => { d.value = withSpring(0); },
  })).current;
  // after the action the row may be reused for another thread: bring it back
  useEffect(() => () => { d.value = 0; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const move = useAnimatedStyle(() => ({ transform: [{ translateX: rtl ? d.value : -d.value }] }));
  const reveal = useAnimatedStyle(() => ({ opacity: Math.min(1, d.value / 60) }));
  return (
    <View onLayout={(e: LayoutChangeEvent) => { wRef.current = e.nativeEvent.layout.width; setW(e.nativeEvent.layout.width); }}
      accessibilityActions={[{ name: "activate" }, { name: "resolve", label }]}
      onAccessibilityAction={(e) => { if (e.nativeEvent.actionName === "resolve") onAction(); }}
      style={{ overflow: "hidden" }}>
      {w > 0 && (
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: color, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", paddingHorizontal: 22, gap: 8 }, reveal]}>
          {icon}
          <Text style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: 14, color: "#fff" }}>{label}</Text>
        </Animated.View>
      )}
      <Animated.View {...pan.panHandlers} style={[{ backgroundColor: SP.bg }, move]}>{children(swiping)}</Animated.View>
    </View>
  );
}

/* ---------------------------------------------------------------- bottom dock */
export function Dock<K extends string>({ items, value, onChange }: { items: { key: K; label: string; count?: number; icon: ReactNode; iconOn: ReactNode; a11y: string }[]; value: K; onChange: (k: K) => void }) {
  const { rtl } = useI18n();
  const ins = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const [boxes, setBoxes] = useState<Record<string, { x: number; w: number }>>({});
  const x = useSharedValue(0);
  const pw = useSharedValue(0);
  const cur = boxes[value];
  useEffect(() => {
    if (!cur) return;
    x.value = reduce ? cur.x : withSpring(cur.x, { damping: 22, stiffness: 260 });
    pw.value = reduce ? cur.w : withSpring(cur.w, { damping: 22, stiffness: 260 });
  }, [cur?.x, cur?.w, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const pill = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }], width: pw.value }));
  return (
    <View style={{ paddingHorizontal: 12, paddingTop: 6, paddingBottom: Math.max(ins.bottom, 10), backgroundColor: SP.bg }}>
      <View accessibilityRole="tablist"
        style={{ flexDirection: "row", backgroundColor: SP.dock, borderRadius: 14, padding: 4, maxWidth: 520, width: "100%", alignSelf: "center" }}>
        {cur && <Animated.View pointerEvents="none" style={[{ position: "absolute", top: 4, left: 0, height: 44, borderRadius: 10, backgroundColor: "#ffffff" }, pill]} />}
        {items.map((it) => {
          const on = it.key === value;
          return (
            <Tap key={it.key} haptics="select" scaleTo={0.95} onPress={() => onChange(it.key)} accessibilityRole="tab" accessibilityState={{ selected: on }} aria-selected={on} accessibilityLabel={it.a11y}
              onLayout={(e: LayoutChangeEvent) => { const l = e.nativeEvent.layout; setBoxes((b) => ({ ...b, [it.key]: { x: l.x, w: l.width } })); }}
              style={{ flex: 1, flexBasis: 0, minWidth: 0, height: 44, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7 }}>
              {on ? it.iconOn : it.icon}
              <Text numberOfLines={1} style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: rtl ? 13 : 13.5, color: on ? SP.ink : "#b4b9c8", flexShrink: 1 }}>{it.label}</Text>
              {it.count != null && (
                <View style={{ minWidth: 20, height: 18, paddingHorizontal: 5, borderRadius: 5, alignItems: "center", justifyContent: "center", backgroundColor: on ? SP.indigo : "#2a2f43" }}>
                  <Text style={{ fontFamily: SF.mono, fontSize: 10.5, color: on ? "#fff" : "#c9cdd8" }}>{it.count}</Text>
                </View>
              )}
            </Tap>
          );
        })}
      </View>
    </View>
  );
}

/* ---------------------------------------------------------------- settings blocks */
export function SGroup({ title, children, footer }: { title?: string; children: ReactNode; footer?: string }) {
  return (
    <View style={{ gap: 6 }}>
      {title ? <STxt v="label" accessibilityRole="header" style={{ paddingHorizontal: 4 }}>{title}</STxt> : null}
      <View style={{ borderRadius: 12, borderWidth: 1, borderColor: SP.line, overflow: "hidden", backgroundColor: SP.bg }}>{children}</View>
      {footer ? <STxt v="small" style={{ paddingHorizontal: 4, fontSize: 12 }}>{footer}</STxt> : null}
    </View>
  );
}
