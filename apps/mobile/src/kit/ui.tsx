import { LinearGradient } from "expo-linear-gradient";
import { Check, X, type LucideIcon } from "./icons";
// (icons are re-exported per file to keep bundles small)
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Modal, PanResponder, Platform, StyleSheet, Text, View, type LayoutChangeEvent, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Defs, Stop, LinearGradient as SvgGrad } from "react-native-svg";
import { Tap, useCountUp } from "./motion";
import { KIT, useI18n } from "./i18n";
import { alpha, useT } from "./theme";

/* ---------- typography ---------- */
type V = "hero" | "display" | "h1" | "h2" | "h3" | "body" | "small" | "label" | "mono" | "num";
export function T({ v = "body", color, style, children, ...rest }: TextProps & { v?: V; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const t = useT();
  const base: Record<V, TextStyle> = {
    hero: { fontFamily: t.display, fontSize: 46, lineHeight: 50, letterSpacing: -1.4, color: t.ink },
    display: { fontFamily: t.display, fontSize: 34, lineHeight: 38, letterSpacing: -0.9, color: t.ink },
    h1: { fontFamily: t.display, fontSize: 26, lineHeight: 31, letterSpacing: -0.5, color: t.ink },
    h2: { fontFamily: t.bodyBold, fontSize: 19, lineHeight: 24, letterSpacing: -0.2, color: t.ink },
    h3: { fontFamily: t.bodyBold, fontSize: 16, lineHeight: 21, color: t.ink },
    body: { fontFamily: t.body, fontSize: 15.5, lineHeight: 22, color: t.ink },
    small: { fontFamily: t.body, fontSize: 13.5, lineHeight: 19, color: t.muted },
    label: { fontFamily: t.bodyBold, fontSize: 11.5, letterSpacing: 1.4, textTransform: "uppercase", color: t.muted },
    mono: { fontFamily: t.mono, fontSize: 12.5, color: t.muted },
    num: { fontFamily: t.displayAlt ?? t.display, fontSize: 40, letterSpacing: -1.2, color: t.ink, fontVariant: ["tabular-nums"] },
  };
  const { rtl } = useI18n();
  // Arabic and Darija: swap to Arabic-script fonts, drop Latin tracking and uppercase, give lines more room.
  const ar: TextStyle | null = rtl ? {
    fontFamily: v === "hero" || v === "display" || v === "h1" ? (t.displayAr ?? "NotoKufiArabic_800ExtraBold") : v === "h2" || v === "h3" || v === "label" ? (t.bodyBoldAr ?? "IBMPlexSansArabic_700Bold") : v === "mono" || v === "num" ? undefined : (t.bodyAr ?? "IBMPlexSansArabic_400Regular"),
    letterSpacing: 0, textTransform: "none", writingDirection: "rtl",
    ...(base[v].lineHeight ? { lineHeight: Math.round((base[v].lineHeight as number) * 1.18) } : null),
  } : null;
  return <Text {...rest} style={[base[v], ar, color ? { color } : null, style, rtl && ar?.fontFamily ? { fontFamily: ar.fontFamily, letterSpacing: 0 } : null]}>{children}</Text>;
}

/** Animated number. */
export function Num({ value, format = (n) => Math.round(n).toLocaleString("en-US"), ...p }: { value: number; format?: (n: number) => string } & Omit<Parameters<typeof T>[0], "children">) {
  const v = useCountUp(value);
  return <T v="num" {...p}>{format(v)}</T>;
}

/* ---------- surfaces ---------- */
export function Screen({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const t = useT();
  return <SafeAreaView edges={["top"]} style={[{ flex: 1, backgroundColor: t.bg }, style]}>{children}</SafeAreaView>;
}

export function Card({ children, style, tint, pad = 16 }: { children: ReactNode; style?: StyleProp<ViewStyle>; tint?: string; pad?: number }) {
  const t = useT();
  return (
    <View style={[{ backgroundColor: tint ?? t.surface, borderRadius: t.radius, padding: pad, borderWidth: StyleSheet.hairlineWidth, borderColor: t.line, gap: 8 }, style]}>
      {children}
    </View>
  );
}

/** The app's signature gradient surface. */
export function Glow({ children, style, colors, pad = 20 }: { children: ReactNode; style?: StyleProp<ViewStyle>; colors?: [string, string, ...string[]]; pad?: number }) {
  const t = useT();
  // Resolve padding to longhands here: on the web a base `padding` can otherwise win over a caller's paddingHorizontal.
  const { padding, paddingHorizontal, paddingVertical, paddingLeft, paddingRight, paddingTop, paddingBottom, ...rest } = (StyleSheet.flatten(style) ?? {}) as ViewStyle;
  const box = {
    paddingLeft: paddingLeft ?? paddingHorizontal ?? padding ?? pad, paddingRight: paddingRight ?? paddingHorizontal ?? padding ?? pad,
    paddingTop: paddingTop ?? paddingVertical ?? padding ?? pad, paddingBottom: paddingBottom ?? paddingVertical ?? padding ?? pad,
  } as ViewStyle;
  return (
    <LinearGradient colors={colors ?? [t.accent, t.accent2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[{ borderRadius: t.radius + 6, overflow: "hidden" }, rest, box]}>
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: 0.35 }]}>
        <View style={{ position: "absolute", width: 260, height: 260, borderRadius: 130, right: -90, top: -120, backgroundColor: "rgba(255,255,255,.35)" }} />
        <View style={{ position: "absolute", width: 180, height: 180, borderRadius: 90, left: -60, bottom: -90, backgroundColor: "rgba(255,255,255,.18)" }} />
      </View>
      {children}
    </LinearGradient>
  );
}

/** Honest disclosure, sized to sit quietly in a header. */
export function ConceptPill({ onDark }: { onDark?: boolean }) {
  const t = useT();
  const { tx, rtl } = useI18n();
  const ink = onDark ?? t.dark ? "rgba(255,255,255,.72)" : t.muted;
  return (
    <View style={{ alignSelf: "flex-start", borderRadius: 999, borderWidth: StyleSheet.hairlineWidth, borderColor: onDark ?? t.dark ? "rgba(255,255,255,.25)" : t.line, paddingHorizontal: 9, paddingVertical: 3 }}>
      <Text style={{ fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : t.body, fontSize: 11, color: ink }}>{tx(KIT.example)}</Text>
    </View>
  );
}

/* ---------- controls ---------- */
export function Btn({ title, onPress, kind = "primary", icon: Icon, disabled, style, small }: {
  title: string; onPress: () => void; kind?: "primary" | "secondary" | "ghost"; icon?: LucideIcon; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean;
}) {
  const t = useT();
  const { rtl } = useI18n();
  const h = small ? 42 : 54;
  const inner = (ink: string) => (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, minHeight: h, paddingHorizontal: small ? 16 : 22 }}>
      {Icon && <Icon size={small ? 16 : 18} color={ink} strokeWidth={2.4} />}
      <Text style={{ fontFamily: rtl ? "IBMPlexSansArabic_700Bold" : t.bodyBold, fontSize: small ? 14.5 : 16, color: ink }}>{title}</Text>
    </View>
  );
  return (
    <Tap onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={title} style={[{ borderRadius: small ? 12 : 16, overflow: "hidden" }, style]}>
      {kind === "primary" ? (
        <LinearGradient colors={[t.accent, t.accent2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>{inner(t.accentInk)}</LinearGradient>
      ) : kind === "secondary" ? (
        <View style={{ backgroundColor: alpha(t.accent, t.dark ? 0.16 : 0.1) }}>{inner(t.link ?? t.accent)}</View>
      ) : (
        <View style={{ borderWidth: 1.5, borderColor: t.line, borderRadius: small ? 12 : 16 }}>{inner(t.ink)}</View>
      )}
    </Tap>
  );
}

export function Chip({ label, on, onPress, color }: { label: string; on?: boolean; onPress: () => void; color?: string }) {
  const t = useT();
  const c = color ?? t.accent;
  return (
    <Tap onPress={onPress} haptics="select" accessibilityRole="button" accessibilityState={{ selected: !!on }} aria-selected={!!on}
      style={{ minHeight: 38, paddingHorizontal: 14, borderRadius: 999, justifyContent: "center", backgroundColor: on ? c : t.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: on ? c : t.line }}>
      <Text style={{ fontFamily: t.bodyBold, fontSize: 14, color: on ? (color ? "#fff" : t.accentInk) : t.ink }}>{label}</Text>
    </Tap>
  );
}

export function IconBtn({ icon: Icon, onPress, label, tint }: { icon: LucideIcon; onPress: () => void; label: string; tint?: string }) {
  const t = useT();
  return (
    <Tap onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={{ width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: tint ?? t.surface2 }}>
      <Icon size={20} color={t.ink} strokeWidth={2.2} />
    </Tap>
  );
}

/* ---------- tab bar with a sliding pill ---------- */
export function TabBar<K extends string>({ tabs, value, onChange }: { tabs: { key: K; label: string; icon: LucideIcon; badge?: number }[]; value: K; onChange: (k: K) => void }) {
  const t = useT();
  const [w, setW] = useState(0);
  const idx = Math.max(0, tabs.findIndex((x) => x.key === value));
  const x = useSharedValue(0);
  useEffect(() => { x.value = withSpring(idx * (w / tabs.length), { damping: 20, stiffness: 220 }); }, [idx, w, tabs.length, x]);
  const pill = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return (
    <SafeAreaView edges={["bottom"]} style={{ backgroundColor: t.surface, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: t.line }}>
      <View style={{ flexDirection: "row", paddingHorizontal: 8, paddingTop: 8, paddingBottom: 6 }} onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width - 16)} accessibilityRole="tablist">
        {w > 0 && (
          <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 8, top: 8, width: w / tabs.length, height: 52, alignItems: "center" }, pill]}>
            <View style={{ width: "72%", height: "100%", borderRadius: 16, backgroundColor: alpha(t.accent, t.dark ? 0.18 : 0.12) }} />
          </Animated.View>
        )}
        {tabs.map((tb) => {
          const on = tb.key === value;
          const Icon = tb.icon;
          return (
            <Tap key={tb.key} haptics="select" scaleTo={0.92} onPress={() => onChange(tb.key)} accessibilityRole="tab" accessibilityLabel={tb.label} accessibilityState={{ selected: on }} aria-selected={on}
              style={{ flex: 1, height: 52, alignItems: "center", justifyContent: "center", gap: 3 }}>
              <View>
                <Icon size={21} color={on ? t.link ?? t.accent : t.muted} strokeWidth={on ? 2.5 : 2} />
                {!!tb.badge && (
                  <View style={{ position: "absolute", top: -6, right: -12, minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 4, backgroundColor: t.bad, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: t.surface }}>
                    <Text style={{ color: "#fff", fontSize: 10, fontFamily: t.bodyBold }}>{tb.badge}</Text>
                  </View>
                )}
              </View>
              <Text style={{ fontFamily: on ? t.bodyBold : t.body, fontSize: 11, color: on ? t.link ?? t.accent : t.muted }}>{tb.label}</Text>
            </Tap>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

/* ---------- bottom sheet ---------- */
/**
 * Modal bottom sheet. It covers the whole screen (tab bar included), closes on the backdrop, the close button,
 * Escape / the Android back button or a downward drag on its header, and shows toasts above itself.
 */
export function Sheet({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  const t = useT();
  const { tx } = useI18n();
  const ins = useSafeAreaInsets();
  const { msg, setSheets } = useContext(ToastStateCtx);
  const [mounted, setMounted] = useState(open);
  const drag = useSharedValue(0);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (open) { setMounted(true); drag.value = 0; setSheets((n) => n + 1); return () => setSheets((n) => n - 1); }
    const id = setTimeout(() => setMounted(false), 260);
    return () => clearTimeout(id);
  }, [open, setSheets, drag]);
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx),
    onPanResponderMove: (_, g) => { drag.value = Math.max(0, g.dy); },
    onPanResponderRelease: (_, g) => { if (g.dy > 90 || g.vy > 1.1) close.current(); else drag.value = withSpring(0, { damping: 20, stiffness: 260 }); },
    onPanResponderTerminate: () => { drag.value = withSpring(0); },
  })).current;
  const dragStyle = useAnimatedStyle(() => ({ transform: [{ translateY: drag.value }] }));
  if (!open && !mounted) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose} statusBarTranslucent aria-label={title}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        {open && (
          <>
            <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(160)} style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,.45)" }]}>
              <Tap haptics={false} scaleTo={1} onPress={onClose} focusable={false} accessibilityLabel={tx(KIT.close)} style={{ flex: 1 }} />
            </Animated.View>
            <Animated.View entering={SlideInDown.springify().damping(20)} exiting={SlideOutDown.duration(200)} style={{ position: "absolute", left: 0, right: 0, bottom: 0, maxHeight: "90%" }}>
              <Animated.View style={[{ backgroundColor: t.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingBottom: ins.bottom + 16, maxWidth: 640, width: "100%", alignSelf: "center", flexShrink: 1 }, dragStyle]}>
                <View {...pan.panHandlers}>
                  <View style={{ alignItems: "center", paddingTop: 10 }}><View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: t.line }} /></View>
                  <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12, paddingLeft: 20, paddingRight: 14, paddingTop: title ? 10 : 2, minHeight: title ? 0 : 8 }}>
                    {title ? <T v="h1" accessibilityRole="header" style={{ flex: 1, paddingTop: 2 }}>{title}</T> : <View style={{ flex: 1 }} />}
                    <Tap onPress={onClose} haptics={false} accessibilityRole="button" accessibilityLabel={tx(KIT.close)}
                      style={{ width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center", backgroundColor: t.surface2 }}>
                      <X size={18} color={t.muted} strokeWidth={2.4} />
                    </Tap>
                  </View>
                </View>
                {children}
              </Animated.View>
            </Animated.View>
            {msg && <ToastView msg={msg} top={ins.top + 12} />}
          </>
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}

/* ---------- data viz ---------- */
export function Ring({ value, size = 120, stroke = 12, colors, track, children }: { value: number; size?: number; stroke?: number; colors?: [string, string]; track?: string; children?: ReactNode }) {
  const t = useT();
  const v = useCountUp(Math.max(0, Math.min(1, value)), 1100);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [a, b] = colors ?? [t.accent, t.accent2];
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs><SvgGrad id="rg" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={a} /><Stop offset="1" stopColor={b} /></SvgGrad></Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track ?? t.surface2} strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="url(#rg)" strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={`${c} ${c}`} strokeDashoffset={c * (1 - v)} rotation={-90} origin={`${size / 2}, ${size / 2}`} />
      </Svg>
      {children}
    </View>
  );
}

export function Meter({ value, color, height = 8 }: { value: number; color?: string; height?: number }) {
  const t = useT();
  const w = useSharedValue(0);
  useEffect(() => { w.value = withTiming(Math.max(0, Math.min(1, value)), { duration: 700 }); }, [value, w]);
  const a = useAnimatedStyle(() => ({ width: `${w.value * 100}%` }));
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: t.surface2, overflow: "hidden" }}>
      <Animated.View style={[{ height: "100%", borderRadius: height / 2, backgroundColor: color ?? t.accent }, a]} />
    </View>
  );
}

/* ---------- toast ---------- */
type ToastMsg = { id: number; text: string; tone: "ok" | "bad" };
const ToastCtx = createContext<(m: string, tone?: "ok" | "bad") => void>(() => {});
const ToastStateCtx = createContext<{ msg: ToastMsg | null; setSheets: (f: (n: number) => number) => void }>({ msg: null, setSheets: () => {} });
export const useToast = () => useContext(ToastCtx);

function ToastView({ msg, top }: { msg: ToastMsg; top?: number }) {
  const t = useT();
  return (
    <Animated.View key={msg.id} entering={top != null ? FadeIn.duration(160) : SlideInDown.springify().damping(18)} exiting={FadeOut.duration(180)} pointerEvents="none"
      style={[{ position: "absolute", left: 16, right: 16, alignItems: "center" }, top != null ? { top } : { bottom: 150 }]} accessibilityLiveRegion="polite" aria-live="polite">
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: t.dark ? "#f4f4f2" : "#121212", paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, maxWidth: 520 }}>
        <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: msg.tone === "bad" ? t.bad : t.good, alignItems: "center", justifyContent: "center" }}>
          {msg.tone === "bad" ? <X size={14} color="#fff" strokeWidth={3} /> : <Check size={14} color="#fff" strokeWidth={3} />}
        </View>
        <Text style={{ fontFamily: t.bodyBold, fontSize: 14.5, color: t.dark ? "#121212" : "#fff", flexShrink: 1 }}>{msg.text}</Text>
      </View>
    </Animated.View>
  );
}

export function ToastHost({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<ToastMsg | null>(null);
  const [sheets, setSheets] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((text: string, tone: "ok" | "bad" = "ok") => {
    setMsg({ id: Date.now(), text, tone });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2400);
  }, []);
  const state = useMemo(() => ({ msg, setSheets }), [msg]);
  return (
    <ToastCtx.Provider value={show}>
      <ToastStateCtx.Provider value={state}>
        {children}
        {msg && sheets === 0 && <ToastView msg={msg} />}
      </ToastStateCtx.Provider>
    </ToastCtx.Provider>
  );
}

/* ---------- skeleton ---------- */
export function Skeleton({ h = 16, w = "100%", r = 8 }: { h?: number; w?: number | `${number}%`; r?: number }) {
  const t = useT();
  const o = useSharedValue(0.5);
  useEffect(() => {
    let on = true;
    const loop = () => { if (!on) return; o.value = withTiming(o.value > 0.7 ? 0.45 : 0.9, { duration: 650 }); setTimeout(loop, 650); };
    loop();
    return () => { on = false; };
  }, [o]);
  const a = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View style={[{ height: h, width: w, borderRadius: r, backgroundColor: t.surface2 }, a]} />;
}
