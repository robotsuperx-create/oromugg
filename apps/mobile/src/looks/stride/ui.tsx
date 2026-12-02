import { useEffect, useRef, useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Modal, PanResponder, Platform, StyleSheet, Text, TextInput, useWindowDimensions, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Line, Path, Polygon } from "react-native-svg";
import { X, type LucideIcon } from "@/kit/icons";
import { useI18n, type Tx } from "@/kit/i18n";
import { haptic, Tap } from "@/kit/motion";
import { S } from "./strings";

/* ------------------------------------------------------------------ tokens */
export const C = {
  bg: "#0a0a0a",
  panel: "#111111",
  panel2: "#181818",
  line: "#262626",
  hair: "#1d1d1d",
  ink: "#ffffff",
  dim: "#8d8d8d",
  faint: "#5a5a5a",
  volt: "#d4ff3a",
  voltDim: "#4a5a14",
  hot: "#ff3355",
};
export const F = {
  black: "BarlowCondensed_900Black",
  xb: "BarlowCondensed_800ExtraBold",
  cb: "BarlowCondensed_700Bold",
  body: "Barlow_500Medium",
  bold: "Barlow_700Bold",
  mono: "JetBrainsMono_500Medium",
  monoB: "JetBrainsMono_700Bold",
};
const AR = { display: "NotoKufiArabic_800ExtraBold", bold: "IBMPlexSansArabic_700Bold", semi: "IBMPlexSansArabic_600SemiBold", body: "IBMPlexSansArabic_400Regular" };

/**
 * Writing direction for react-native-web. The kit sets dir="rtl" on the document, which flips flex rows and text,
 * but react-native-web resolves start/end, marginStart, paddingEnd, borderStartWidth… from its own context.
 * Wrapping a tree in a View with `dir` gives it that context, so logical styles mirror too.
 */
export function Dir({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { rtl } = useI18n();
  return <View {...({ dir: rtl ? "rtl" : "ltr" } as object)} style={[{ flex: 1 }, style]}>{children}</View>;
}

/** Left-to-right island for drawings whose SVG text must not follow the page direction. */
export function Ltr({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View {...({ dir: "ltr" } as object)} style={style}>{children}</View>;
}

/* ------------------------------------------------------------------ type */
type V = "mega" | "display" | "title" | "h" | "body" | "small" | "label" | "mono" | "num";
/**
 * Stride's type scale. Latin: Barlow Condensed in caps for display, Barlow for text, JetBrains Mono for clocks.
 * Arabic and Darija: Noto Kufi for display (smaller, with room above and below), IBM Plex Sans Arabic for text.
 * "num" never swaps font: numbers are Western digits in every language.
 */
export function Txt({ v = "body", size, color, style, children, ...rest }: TextProps & { v?: V; size?: number; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { rtl } = useI18n();
  let s: TextStyle;
  if (!rtl || v === "num" || v === "mono") {
    const z = size;
    s = ({
      mega: { fontFamily: F.black, fontSize: z ?? 120, lineHeight: Math.round((z ?? 120) * 0.9), letterSpacing: -1, textTransform: "uppercase", color: C.ink },
      display: { fontFamily: F.black, fontSize: z ?? 46, lineHeight: Math.round((z ?? 46) * 0.98), letterSpacing: -0.3, textTransform: "uppercase", color: C.ink },
      title: { fontFamily: F.xb, fontSize: z ?? 26, lineHeight: Math.round((z ?? 26) * 1.08), letterSpacing: 0.2, textTransform: "uppercase", color: C.ink },
      h: { fontFamily: F.bold, fontSize: z ?? 16, lineHeight: Math.round((z ?? 16) * 1.3), color: C.ink },
      body: { fontFamily: F.body, fontSize: z ?? 15, lineHeight: Math.round((z ?? 15) * 1.42), color: C.ink },
      small: { fontFamily: F.body, fontSize: z ?? 13, lineHeight: Math.round((z ?? 13) * 1.4), color: C.dim },
      label: { fontFamily: F.cb, fontSize: z ?? 12.5, lineHeight: Math.round((z ?? 12.5) * 1.25), letterSpacing: 1.8, textTransform: "uppercase", color: C.dim },
      mono: { fontFamily: F.mono, fontSize: z ?? 12, lineHeight: Math.round((z ?? 12) * 1.45), color: C.dim, fontVariant: ["tabular-nums"] },
      num: { fontFamily: F.black, fontSize: z ?? 40, lineHeight: Math.round((z ?? 40) * 0.95), color: C.ink, fontVariant: ["tabular-nums"], letterSpacing: -0.5 },
    } as Record<V, TextStyle>)[v];
  } else {
    const k = { mega: 0.5, display: 0.62, title: 0.78, h: 1, body: 1, small: 1, label: 1, mono: 1, num: 1 }[v];
    const base = { mega: 120, display: 46, title: 26, h: 16, body: 15, small: 13, label: 12.5, mono: 12, num: 40 }[v];
    const z = Math.round((size ?? base) * k);
    const family = v === "mega" || v === "display" || v === "title" ? AR.display : v === "h" ? AR.bold : v === "label" ? AR.semi : AR.body;
    s = { fontFamily: family, fontSize: z, lineHeight: Math.round(z * (v === "mega" || v === "display" ? 1.55 : 1.65)), color: v === "small" || v === "label" ? C.dim : C.ink, writingDirection: "rtl" };
  }
  // Numbers and codes keep their own direction (dir="auto"), but sit on the start side in right-to-left layouts.
  const align: TextStyle | null = rtl && (v === "num" || v === "mono") ? { textAlign: "right" } : null;
  return <Text {...rest} style={[s, align, color ? { color } : null, style]}>{children}</Text>;
}

/** Fits a one-word headline to the width available (the web has no adjustsFontSizeToFit). */
export function useFit(text: string, max: number, gutter = 40, perChar = 0.5) {
  const { width } = useWindowDimensions();
  const avail = Math.min(width, 560) - gutter;
  return Math.max(40, Math.min(max, Math.floor(avail / Math.max(1, text.length * perChar))));
}

/* ------------------------------------------------------------------ surfaces */
/** Thin vertical telemetry grid behind a block. */
export function Grid({ step = 28, color = C.hair }: { step?: number; color?: string }) {
  const { width } = useWindowDimensions();
  const n = Math.ceil(Math.min(width, 900) / step) + 1;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        {Array.from({ length: n }, (_, i) => <Line key={i} x1={i * step + 0.5} y1={0} x2={i * step + 0.5} y2="100%" stroke={color} strokeWidth={1} />)}
      </Svg>
    </View>
  );
}

/** Corner cut: a small triangle the colour of what's behind, placed at a logical corner (mirrors in RTL). */
export function Cut({ size = 14, color = C.bg, corner = "topEnd", inset = 0 }: { size?: number; color?: string; corner?: "topEnd" | "bottomEnd" | "topStart" | "bottomStart"; inset?: number }) {
  const { rtl } = useI18n();
  const end = corner.endsWith("End");
  const top = corner.startsWith("top");
  // physical side after mirroring
  const right = end !== rtl;
  const pts = top ? (right ? `0,0 ${size},0 ${size},${size}` : `0,0 ${size},0 0,${size}`) : (right ? `${size},0 ${size},${size} 0,${size}` : `0,0 0,${size} ${size},${size}`);
  return (
    <View pointerEvents="none" style={[{ position: "absolute", width: size, height: size }, top ? { top: -inset } : { bottom: -inset }, end ? { end: -inset } : { start: -inset }]}>
      <Svg width={size} height={size}><Polygon points={pts} fill={color} /></Svg>
    </View>
  );
}

/** A diagonal slash mark, used as a separator in headings: DAY A / SQUAT. */
export function Slash({ h = 28, color = C.volt, w = 4 }: { h?: number; color?: string; w?: number }) {
  return <View style={{ width: w, height: h, backgroundColor: color, transform: [{ skewX: "-18deg" }], marginHorizontal: 6 }} />;
}

export function Rule({ color = C.line, style }: { color?: string; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: 1, backgroundColor: color }, style]} />;
}

/** Section heading: volt tick + condensed caps label + optional trailing text. */
export function Head({ label, right }: { label: string; right?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, minHeight: 24 }}>
      <View style={{ width: 10, height: 10, backgroundColor: C.volt, transform: [{ skewX: "-18deg" }] }} />
      <Txt v="label" color={C.ink} style={{ flex: 1 }} accessibilityRole="header">{label}</Txt>
      {right}
    </View>
  );
}

/* ------------------------------------------------------------------ racing number plate */
/** Personal records only: a race bib with four pin holes, in the hot colour. */
export function Plate({ value, unit, label, size = 34, tone = "hot" }: { value: string; unit?: string; label?: string; size?: number; tone?: "hot" | "volt" | "white" }) {
  const bg = tone === "hot" ? C.hot : tone === "volt" ? C.volt : C.ink;
  const ink = tone === "hot" ? "#ffffff" : C.bg;
  const hole = (pos: ViewStyle) => <View style={[{ position: "absolute", width: 5, height: 5, borderRadius: 3, backgroundColor: C.bg }, pos]} />;
  return (
    <View style={{ backgroundColor: bg, paddingHorizontal: 12, paddingTop: label ? 8 : 6, paddingBottom: 6, minWidth: 64, alignItems: "flex-start" }}>
      {hole({ top: 4, start: 4 })}{hole({ top: 4, end: 4 })}{hole({ bottom: 4, start: 4 })}{hole({ bottom: 4, end: 4 })}
      {label ? <Txt v="label" color={ink} size={11} style={{ opacity: 0.85, marginStart: 4 }} numberOfLines={1}>{label}</Txt> : null}
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 4, marginStart: 4 }}>
        <Txt v="num" size={size} color={ink}>{value}</Txt>
        {unit ? <Txt v="label" color={ink} size={12} style={{ marginBottom: 3, letterSpacing: 1 }}>{unit}</Txt> : null}
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ controls */
/** Hard-edged button. "volt" is the only filled one; it gets a cut corner. */
export function Btn({ title, onPress, kind = "volt", icon: Icon, disabled, style, small, label, iconEnd, mirror }: {
  title: string; onPress: () => void; kind?: "volt" | "line" | "ghost" | "hot"; icon?: LucideIcon; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean; label?: string; iconEnd?: boolean; mirror?: boolean;
}) {
  const { flip } = useI18n();
  const ic = (ink: string) => Icon ? <View style={mirror ? { transform: [{ scaleX: flip }] } : undefined}><Icon size={small ? 16 : 18} color={ink} strokeWidth={2.6} /></View> : null;
  const bg = kind === "volt" ? C.volt : kind === "hot" ? C.hot : "transparent";
  const ink = kind === "volt" ? C.bg : kind === "hot" ? "#fff" : C.ink;
  const h = small ? 44 : 56;
  return (
    <Tap onPress={onPress} disabled={disabled} scaleTo={0.98} accessibilityRole="button" accessibilityLabel={label ?? title}
      style={[{ minHeight: h, backgroundColor: bg, borderWidth: kind === "line" ? 1 : 0, borderColor: C.line, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: small ? 14 : 20 }, style]}>
      {!iconEnd ? ic(ink) : null}
      <Txt v="title" size={small ? 17 : 21} color={ink} numberOfLines={1}>{title}</Txt>
      {iconEnd ? ic(ink) : null}
      {kind === "volt" || kind === "hot" ? <Cut size={small ? 10 : 14} /> : null}
    </Tap>
  );
}

/** Hard on/off switch. */
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  const { tx } = useI18n();
  return (
    <Tap onPress={() => onChange(!value)} haptics="select" scaleTo={0.96} accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: value }} aria-checked={value}
      style={{ width: 58, height: 30, borderWidth: 1, borderColor: value ? C.volt : C.line, backgroundColor: value ? C.volt : C.panel, flexDirection: "row", alignItems: "center", justifyContent: value ? "flex-end" : "flex-start", padding: 3 }}>
      <View style={{ width: 22, height: 22, backgroundColor: value ? C.bg : C.dim }} />
      <Text style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0 }}>{tx(value ? S.on : S.off)}</Text>
    </Tap>
  );
}

/** Segmented choice (kg | lb, goal counts). */
export function Segs<K extends string | number>({ items, value, onChange, label }: { items: { key: K; label: string }[]; value: K; onChange: (k: K) => void; label: string }) {
  return (
    <View style={{ flexDirection: "row", borderWidth: 1, borderColor: C.line }} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {items.map((it, i) => {
        const on = it.key === value;
        return (
          <Tap key={String(it.key)} haptics="select" scaleTo={0.96} onPress={() => onChange(it.key)} accessibilityRole="radio" accessibilityState={{ selected: on }} aria-checked={on} accessibilityLabel={it.label}
            style={{ minWidth: 48, minHeight: 40, paddingHorizontal: 12, alignItems: "center", justifyContent: "center", backgroundColor: on ? C.volt : "transparent", borderStartWidth: i ? 1 : 0, borderStartColor: C.line }}>
            <Txt v="title" size={16} color={on ? C.bg : C.ink}>{it.label}</Txt>
          </Tap>
        );
      })}
    </View>
  );
}

/** Segmented progress: one block per unit, done in volt, the current one blinking white. */
export function Segments({ n, done, current, h = 8, gap = 3, isDone }: { n: number; done: number; current?: number; h?: number; gap?: number; isDone?: (i: number) => boolean }) {
  return (
    <View style={{ flexDirection: "row", gap }}>
      {Array.from({ length: n }, (_, i) => {
        const d = isDone ? isDone(i) : i < done;
        return i === current && !d ? <Blink key={i} h={h} /> : <View key={i} style={{ flex: 1, height: h, backgroundColor: d ? C.volt : C.line }} />;
      })}
    </View>
  );
}
function Blink({ h }: { h: number }) {
  const reduce = useReducedMotion();
  const o = useSharedValue(1);
  useEffect(() => { if (!reduce) o.value = withRepeat(withSequence(withTiming(0.25, { duration: 520 }), withTiming(1, { duration: 520 })), -1); }, [reduce, o]);
  const a = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View style={[{ flex: 1, height: h, backgroundColor: C.ink }, a]} />;
}

/** Live dot that pulses (still when reduced motion is on). */
export function LiveDot({ color = C.hot, size = 8 }: { color?: string; size?: number }) {
  const reduce = useReducedMotion();
  const o = useSharedValue(1);
  useEffect(() => { if (!reduce) o.value = withRepeat(withSequence(withTiming(0.2, { duration: 600 }), withTiming(1, { duration: 600 })), -1); }, [reduce, o]);
  const a = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View style={[{ width: size, height: size, backgroundColor: color }, a]} />;
}

/* ------------------------------------------------------------------ rest gauge */
/** A 270° tachometer-style arc with tick marks; value 0..1 is what's left. */
export function Gauge({ value, size = 280, children }: { value: number; size?: number; children?: ReactNode }) {
  const { rtl } = useI18n();
  const r = size / 2 - 22;
  const cx = size / 2, cy = size / 2;
  const sweep = 270;
  const pt = (deg: number, rad = r) => { const a = ((deg - 90) * Math.PI) / 180; return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; };
  // angles measured clockwise from 12 o'clock; start at bottom-left (225°)
  const start = 225;
  const arc = (from: number, to: number) => {
    const [x1, y1] = pt(from), [x2, y2] = pt(to);
    const large = to - from > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };
  const v = Math.max(0, Math.min(1, value));
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={[StyleSheet.absoluteFill, rtl ? { transform: [{ scaleX: -1 }] } : null]}>
        {Array.from({ length: 28 }, (_, i) => {
          const d = start + (sweep * i) / 27;
          const [x1, y1] = pt(d, r + 10), [x2, y2] = pt(d, r + (i % 3 === 0 ? 18 : 14));
          const lit = i / 27 <= v;
          return <Line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={lit ? C.volt : C.line} strokeWidth={i % 3 === 0 ? 3 : 2} />;
        })}
        <Path d={arc(start, start + sweep)} stroke={C.line} strokeWidth={10} fill="none" />
        {v > 0.002 && <Path d={arc(start, start + sweep * v)} stroke={C.volt} strokeWidth={10} fill="none" />}
        {v > 0.002 && (() => { const [x, y] = pt(start + sweep * v); return <Circle cx={x} cy={y} r={9} fill={C.bg} stroke={C.volt} strokeWidth={4} />; })()}
      </Svg>
      {children}
    </View>
  );
}

/* ------------------------------------------------------------------ sheet */
/** Stride's own sheet: square, black, a volt rule on top, drags down to close. */
export function HardSheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
  const ins = useSafeAreaInsets();
  const { tx } = useI18n();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(open);
  const drag = useSharedValue(0);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (open) { setMounted(true); drag.value = 0; return; }
    const id = setTimeout(() => setMounted(false), 240);
    return () => clearTimeout(id);
  }, [open, drag]);
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx),
    onPanResponderMove: (_, g) => { drag.value = Math.max(0, g.dy); },
    onPanResponderRelease: (_, g) => { if (g.dy > 90 || g.vy > 1.1) close.current(); else drag.value = withSpring(0, { damping: 22, stiffness: 300 }); },
    onPanResponderTerminate: () => { drag.value = withSpring(0); },
  })).current;
  const dragStyle = useAnimatedStyle(() => ({ transform: [{ translateY: drag.value }] }));
  if (!open && !mounted) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose} statusBarTranslucent aria-label={title}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <Dir>
        {open && (
          <>
            <Animated.View entering={reduce ? undefined : FadeIn.duration(140)} exiting={reduce ? undefined : FadeOut.duration(140)} style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,.72)" }]}>
              <Tap haptics={false} scaleTo={1} onPress={onClose} focusable={false} accessibilityLabel={tx(S.close)} style={{ flex: 1 }} />
            </Animated.View>
            <Animated.View entering={reduce ? undefined : SlideInDown.duration(260)} exiting={reduce ? undefined : SlideOutDown.duration(180)} style={{ position: "absolute", start: 0, end: 0, bottom: 0, maxHeight: "92%" }}>
              <Animated.View style={[{ backgroundColor: C.bg, borderTopWidth: 2, borderTopColor: C.volt, paddingBottom: ins.bottom + 16, maxWidth: 640, width: "100%", alignSelf: "center", flexShrink: 1 }, dragStyle]}>
                <View {...pan.panHandlers} style={[{ flexDirection: "row", alignItems: "center", gap: 12, paddingStart: 20, paddingEnd: 10, paddingTop: 12, paddingBottom: title ? 6 : 0, minHeight: 56 } as ViewStyle, { userSelect: "none" } as object]}>
                  <View style={{ flex: 1 }}>{title ? <Txt v="display" size={34} accessibilityRole="header">{title}</Txt> : null}</View>
                  <Tap onPress={onClose} haptics={false} accessibilityRole="button" accessibilityLabel={tx(S.close)} style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: C.line }}>
                    <X size={20} color={C.ink} strokeWidth={2.4} />
                  </Tap>
                </View>
                {children}
              </Animated.View>
            </Animated.View>
          </>
        )}
        </Dir>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** One-field sheet (used for the name). */
export function FieldSheet({ open, onClose, title, label, initial, onSave, saveLabel }: { open: boolean; onClose: () => void; title: string; label: string; initial: string; onSave: (v: string) => void; saveLabel: string }) {
  const { rtl } = useI18n();
  const [v, setV] = useState(initial);
  useEffect(() => { if (open) setV(initial); }, [open, initial]);
  return (
    <HardSheet open={open} onClose={onClose} title={title}>
      <View style={{ padding: 20, gap: 12 }}>
        <Txt v="label">{label}</Txt>
        <TextInput value={v} onChangeText={setV} autoFocus accessibilityLabel={label} placeholderTextColor={C.dim}
          style={{ fontFamily: rtl ? AR.body : F.bold, fontSize: 20, color: C.ink, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, borderBottomWidth: 2, borderBottomColor: C.volt, paddingHorizontal: 14, minHeight: 56, textAlign: rtl ? "right" : "left", writingDirection: rtl ? "rtl" : "ltr" }} />
        <Btn title={saveLabel} disabled={!v.trim()} onPress={() => { onSave(v.trim()); onClose(); }} />
      </View>
    </HardSheet>
  );
}

/* ------------------------------------------------------------------ dock */
export type DockItem<K extends string> = { key: K; label: string; icon: LucideIcon };
/** Slim bottom dock with a raised START block in the middle. */
export function Dock<K extends string>({ left, right, value, onChange, center }: {
  left: DockItem<K>[]; right: DockItem<K>[]; value: K; onChange: (k: K) => void;
  center: { key: K; live: boolean; clock?: string; label: string; a11y: string };
}) {
  const ins = useSafeAreaInsets();
  const item = (it: DockItem<K>) => {
    const on = it.key === value;
    const Icon = it.icon;
    return (
      <Tap key={it.key} haptics="select" scaleTo={0.92} onPress={() => onChange(it.key)} accessibilityRole="tab" accessibilityLabel={it.label} accessibilityState={{ selected: on }} aria-selected={on}
        style={{ flex: 1, height: 60, alignItems: "center", justifyContent: "center", gap: 3 }}>
        <View style={{ position: "absolute", top: 0, width: 26, height: 2, backgroundColor: on ? C.volt : "transparent" }} />
        <Icon size={20} color={on ? C.volt : C.dim} strokeWidth={on ? 2.6 : 2} />
        <Txt v="label" size={11} color={on ? C.volt : C.dim} numberOfLines={1} style={{ letterSpacing: 1.2 }}>{it.label}</Txt>
      </Tap>
    );
  };
  const on = value === center.key;
  return (
    <View style={{ backgroundColor: C.bg, borderTopWidth: 1, borderTopColor: C.line, paddingBottom: ins.bottom }}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", maxWidth: 560, width: "100%", alignSelf: "center" }} accessibilityRole="tablist">
        {left.map(item)}
        <View style={{ width: 84, alignItems: "center" }}>
          <Tap haptics="success" scaleTo={0.94} onPress={() => { haptic("select"); onChange(center.key); }} accessibilityRole="tab" accessibilityLabel={center.a11y} accessibilityState={{ selected: on }} aria-selected={on}
            style={{ width: 72, height: 66, marginTop: -16, marginBottom: 6, backgroundColor: center.live ? C.bg : C.volt, borderWidth: 2, borderColor: C.volt, alignItems: "center", justifyContent: "center", gap: 2 }}>
            {center.live ? (
              <>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}><LiveDot /><Txt v="label" size={11} color={C.volt}>{center.label}</Txt></View>
                <Txt v="mono" size={14} color={C.ink} style={{ fontFamily: F.monoB }}>{center.clock}</Txt>
              </>
            ) : (
              <Txt v="title" size={19} color={C.bg} numberOfLines={1}>{center.label}</Txt>
            )}
            <Cut size={12} color={C.bg} inset={2} />
          </Tap>
        </View>
        {right.map(item)}
      </View>
    </View>
  );
}
