import { useEffect, useRef, useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Modal, PanResponder, Platform, StyleSheet, Text, TextInput, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from "react-native";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Polygon } from "react-native-svg";
import { X, type LucideIcon } from "@/kit/icons";
import { useI18n } from "@/kit/i18n";
import { Tap } from "@/kit/motion";
import { S } from "./strings";

/* ------------------------------------------------------------------ tokens */
export const C = {
  ground: "#e4e1da",
  paper: "#f8f6f1",
  paper2: "#eeebe4",
  ink: "#121212",
  dim: "#55524c",
  hair: "#c9c4b8",
  orange: "#ff5a1f",
  orangeText: "#b83a0c",
  blue: "#1d5cff",
  green: "#178a4a",
  red: "#c8261a",
  white: "#ffffff",
};
export const F = {
  display: "SpaceGrotesk_700Bold",
  body: "IBMPlexSans_400Regular",
  semi: "IBMPlexSans_600SemiBold",
  bold: "IBMPlexSans_700Bold",
  mono: "IBMPlexMono_500Medium",
  monoB: "IBMPlexMono_600SemiBold",
};
const AR = { bold: "IBMPlexSansArabic_700Bold", semi: "IBMPlexSansArabic_600SemiBold", body: "IBMPlexSansArabic_400Regular" };
export const BW = 2; // border weight everywhere

/**
 * Writing direction for react-native-web. The kit sets dir="rtl" on the document, which flips flex rows and text,
 * but react-native-web resolves start/end, marginStart, paddingEnd, borderStartWidth… from its own context.
 * Wrapping a tree in a View with `dir` gives it that context, so logical styles mirror too.
 */
export function Dir({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { rtl } = useI18n();
  return <View {...({ dir: rtl ? "rtl" : "ltr" } as object)} style={[{ flex: 1 }, style]}>{children}</View>;
}

/** Left-to-right island for drawings (the street map is never mirrored). */
export function Ltr({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View {...({ dir: "ltr" } as object)} style={style}>{children}</View>;
}

/* ------------------------------------------------------------------ type */
type V = "display" | "title" | "h" | "body" | "small" | "label" | "mono" | "num";
/**
 * FieldPro type: Space Grotesk for headings and numbers, IBM Plex Sans for text, IBM Plex Mono for job numbers, times and addresses.
 * In Arabic and Darija the Plex family continues with IBM Plex Sans Arabic, with taller lines.
 */
export function Txt({ v = "body", size, color, style, children, ...rest }: TextProps & { v?: V; size?: number; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { rtl } = useI18n();
  let s: TextStyle;
  if (!rtl || v === "num" || v === "mono") {
    const z = size;
    s = ({
      display: { fontFamily: F.display, fontSize: z ?? 30, lineHeight: Math.round((z ?? 30) * 1.08), letterSpacing: -0.6, color: C.ink },
      title: { fontFamily: F.display, fontSize: z ?? 20, lineHeight: Math.round((z ?? 20) * 1.2), letterSpacing: -0.2, color: C.ink },
      h: { fontFamily: F.semi, fontSize: z ?? 16, lineHeight: Math.round((z ?? 16) * 1.32), color: C.ink },
      body: { fontFamily: F.body, fontSize: z ?? 15.5, lineHeight: Math.round((z ?? 15.5) * 1.42), color: C.ink },
      small: { fontFamily: F.body, fontSize: z ?? 13, lineHeight: Math.round((z ?? 13) * 1.4), color: C.dim },
      label: { fontFamily: F.monoB, fontSize: z ?? 11, lineHeight: Math.round((z ?? 11) * 1.4), letterSpacing: 1.1, textTransform: "uppercase", color: C.dim },
      mono: { fontFamily: F.mono, fontSize: z ?? 13, lineHeight: Math.round((z ?? 13) * 1.4), color: C.ink, fontVariant: ["tabular-nums"] },
      num: { fontFamily: F.display, fontSize: z ?? 32, lineHeight: Math.round((z ?? 32) * 1.05), color: C.ink, fontVariant: ["tabular-nums"], letterSpacing: -0.8 },
    } as Record<V, TextStyle>)[v];
  } else {
    const base = { display: 30, title: 20, h: 16, body: 15.5, small: 13, label: 12, mono: 13, num: 32 }[v];
    const k = v === "display" ? 0.86 : v === "title" ? 0.92 : v === "label" ? 1.05 : 1;
    const z = Math.round((size ?? base) * k);
    s = { fontFamily: v === "display" || v === "title" ? AR.bold : v === "h" ? AR.semi : v === "label" ? AR.semi : AR.body, fontSize: z, lineHeight: Math.round(z * 1.6), color: v === "small" || v === "label" ? C.dim : C.ink, writingDirection: "rtl" };
  }
  // Numbers and codes keep their own direction (dir="auto"), but sit on the start side in right-to-left layouts.
  const align: TextStyle | null = rtl && (v === "num" || v === "mono") ? { textAlign: "right" } : null;
  return <Text {...rest} style={[s, align, color ? { color } : null, style]}>{children}</Text>;
}

/** Keeps Latin runs (job numbers, phone numbers, "3 × part") in reading order inside right-to-left text. */
export const iso = (s: string) => `⁦${s}⁩`;

/* ------------------------------------------------------------------ marks */
/** Rubber-stamp status mark. */
export function Stamp({ label, color, size = 12, tilt = -6 }: { label: string; color: string; size?: number; tilt?: number }) {
  const { rtl } = useI18n();
  return (
    <View style={{ borderWidth: 2, borderColor: color, paddingHorizontal: 7, paddingVertical: 2, transform: [{ rotate: `${tilt}deg` }], opacity: 0.92 }}>
      <Text numberOfLines={1} style={{ fontFamily: rtl ? AR.bold : F.monoB, fontSize: rtl ? size + 1 : size, lineHeight: Math.round(size * (rtl ? 1.7 : 1.35)), letterSpacing: rtl ? 0 : 1.4, textTransform: "uppercase", color }}>{label}</Text>
    </View>
  );
}

/** Black and orange hazard stripes. */
export function Hazard({ h = 8, w = 600 }: { h?: number; w?: number }) {
  const n = Math.ceil(w / 14) + 2;
  return (
    <View style={{ height: h, overflow: "hidden", backgroundColor: C.orange }}>
      <Svg width={w} height={h}>
        {Array.from({ length: n }, (_, i) => { const x = i * 14 - 14; return <Polygon key={i} points={`${x},${h} ${x + 7},${h} ${x + 7 + h},0 ${x + h},0`} fill={C.ink} />; })}
      </Svg>
    </View>
  );
}

/** Semicircle punched out of a ticket edge (top or bottom), at a logical inline offset. */
export function Notch({ at, edge, bg = C.ground }: { at: number; edge: "top" | "bottom"; bg?: string }) {
  const top = edge === "top";
  return (
    <View pointerEvents="none" style={[{ position: "absolute", start: at - 9, width: 18, height: 10, backgroundColor: bg, borderColor: C.ink, borderWidth: BW },
      top ? { top: -BW, borderTopWidth: 0, borderBottomLeftRadius: 9, borderBottomRightRadius: 9 } : { bottom: -BW, borderBottomWidth: 0, borderTopLeftRadius: 9, borderTopRightRadius: 9 }]} />
  );
}

/** Vertical perforation between a ticket's stub and its body. */
export function Perf({ color = C.ink }: { color?: string }) {
  return (
    <View style={{ width: 2, alignSelf: "stretch", justifyContent: "space-evenly", paddingVertical: 10 }}>
      {Array.from({ length: 9 }, (_, i) => <View key={i} style={{ width: 2, height: 4, backgroundColor: color }} />)}
    </View>
  );
}

/** Numbered section bar: 01  CHECKLIST ............ 1/3 */
export function SectionBar({ n, icon: Icon, title, right }: { n: number; icon: LucideIcon; title: string; right?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: C.ink, paddingHorizontal: 12, minHeight: 44 }}>
      <Txt v="mono" color={C.orange} style={{ fontFamily: F.monoB }}>{String(n).padStart(2, "0")}</Txt>
      <Icon size={17} color={C.white} strokeWidth={2.4} />
      <Txt v="title" size={16} color={C.white} style={{ flex: 1 }} accessibilityRole="header" numberOfLines={1}>{title}</Txt>
      {right}
    </View>
  );
}

/** Labelled form field box, like a printed work order. */
export function Field({ label, children, style }: { label: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ paddingHorizontal: 12, paddingVertical: 9, gap: 2, flex: 1 }, style]}>
      <Txt v="label" size={10}>{label}</Txt>
      {children}
    </View>
  );
}

/* ------------------------------------------------------------------ controls */
type Kind = "orange" | "ink" | "blue" | "outline" | "green";
/** Chunky glove-friendly button: thick border, heavier bottom edge like a keycap. */
export function Btn({ title, onPress, kind = "orange", icon: Icon, disabled, style, small, label, iconEnd, mirror }: {
  title: string; onPress: () => void; kind?: Kind; icon?: LucideIcon; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean; label?: string; iconEnd?: boolean; mirror?: boolean;
}) {
  const { flip } = useI18n();
  const bg = { orange: C.orange, ink: C.ink, blue: C.blue, outline: C.paper, green: C.green }[kind];
  const ink = kind === "orange" || kind === "outline" ? C.ink : C.white;
  const h = small ? 52 : 62;
  const ic = Icon ? <View style={mirror ? { transform: [{ scaleX: flip }] } : undefined}><Icon size={small ? 18 : 21} color={ink} strokeWidth={2.5} /></View> : null;
  return (
    <Tap onPress={onPress} disabled={disabled} scaleTo={0.98} accessibilityRole="button" accessibilityLabel={label ?? title}
      style={[{ minHeight: h, backgroundColor: disabled ? C.paper2 : bg, borderWidth: BW, borderBottomWidth: 5, borderColor: C.ink, borderRadius: 4, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingHorizontal: small ? 14 : 18 }, style]}>
      {!iconEnd && ic}
      <Txt v="title" size={small ? 15.5 : 17} color={disabled ? C.dim : ink} numberOfLines={1} style={{ flexShrink: 1 }}>{title}</Txt>
      {iconEnd && ic}
    </Tap>
  );
}

/** Big rectangular switch for gloved thumbs. */
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  const { tx } = useI18n();
  return (
    <Tap onPress={() => onChange(!value)} haptics="select" scaleTo={0.95} accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: value }} aria-checked={value}
      style={{ width: 68, height: 40, borderWidth: BW, borderColor: C.ink, borderRadius: 4, backgroundColor: value ? C.orange : C.paper2, flexDirection: "row", alignItems: "center", justifyContent: value ? "flex-end" : "flex-start", padding: 4 }}>
      <View style={{ width: 28, height: 28, borderRadius: 2, backgroundColor: value ? C.ink : C.white, borderWidth: value ? 0 : BW, borderColor: C.ink }} />
      <Text style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0 }}>{tx(value ? S.on : S.off)}</Text>
    </Tap>
  );
}

/* ------------------------------------------------------------------ sheet */
/** Bottom sheet torn from a pad: perforated top edge, paper body, square close button. */
export function PadSheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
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
            <Animated.View entering={reduce ? undefined : FadeIn.duration(150)} exiting={reduce ? undefined : FadeOut.duration(150)} style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(18,18,18,.55)" }]}>
              <Tap haptics={false} scaleTo={1} onPress={onClose} focusable={false} accessibilityLabel={tx(S.close)} style={{ flex: 1 }} />
            </Animated.View>
            <Animated.View entering={reduce ? undefined : SlideInDown.duration(240)} exiting={reduce ? undefined : SlideOutDown.duration(180)} style={{ position: "absolute", start: 0, end: 0, bottom: 0, maxHeight: "92%" }}>
              <Animated.View style={[{ maxWidth: 640, width: "100%", alignSelf: "center", flexShrink: 1 }, dragStyle]}>
                <View style={{ flexDirection: "row", height: 10, overflow: "hidden" }}>
                  {Array.from({ length: 40 }, (_, i) => <View key={i} style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: C.paper, marginTop: 2, borderWidth: BW, borderColor: C.ink }} />)}
                </View>
                <View style={{ backgroundColor: C.paper, borderTopWidth: BW, borderColor: C.ink, paddingBottom: ins.bottom + 16, flexShrink: 1 }}>
                  <View {...pan.panHandlers} style={[{ flexDirection: "row", alignItems: "center", gap: 12, paddingStart: 18, paddingEnd: 12, paddingTop: 12, paddingBottom: 4, minHeight: 64 } as ViewStyle, { userSelect: "none" } as object]}>
                    <View style={{ flex: 1 }}>{title ? <Txt v="display" size={26} accessibilityRole="header">{title}</Txt> : null}</View>
                    <Tap onPress={onClose} haptics={false} accessibilityRole="button" accessibilityLabel={tx(S.close)} style={{ width: 52, height: 52, alignItems: "center", justifyContent: "center", borderWidth: BW, borderColor: C.ink, borderRadius: 4, backgroundColor: C.white }}>
                      <X size={22} color={C.ink} strokeWidth={2.6} />
                    </Tap>
                  </View>
                  {children}
                </View>
              </Animated.View>
            </Animated.View>
          </>
        )}
        </Dir>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** One-field sheet (used for the technician's name). */
export function FieldSheet({ open, onClose, title, label, initial, onSave, saveLabel }: { open: boolean; onClose: () => void; title: string; label: string; initial: string; onSave: (v: string) => void; saveLabel: string }) {
  const { rtl } = useI18n();
  const [v, setV] = useState(initial);
  useEffect(() => { if (open) setV(initial); }, [open, initial]);
  return (
    <PadSheet open={open} onClose={onClose} title={title}>
      <View style={{ padding: 18, gap: 12 }}>
        <Txt v="label">{label}</Txt>
        <TextInput value={v} onChangeText={setV} autoFocus accessibilityLabel={label}
          style={{ fontFamily: rtl ? AR.body : F.semi, fontSize: 19, color: C.ink, backgroundColor: C.white, borderWidth: BW, borderColor: C.ink, borderRadius: 4, paddingHorizontal: 14, minHeight: 60, textAlign: rtl ? "right" : "left", writingDirection: rtl ? "rtl" : "ltr" }} />
        <Btn title={saveLabel} disabled={!v.trim()} onPress={() => { onSave(v.trim()); onClose(); }} />
      </View>
    </PadSheet>
  );
}

/* ------------------------------------------------------------------ navigation */
export type NavItem<K extends string> = { key: K; label: string; icon: LucideIcon; badge?: number };
/** Big black bottom bar with labels; the active tab is a safety-orange block. */
export function NavBar<K extends string>({ items, value, onChange }: { items: NavItem<K>[]; value: K; onChange: (k: K) => void }) {
  const ins = useSafeAreaInsets();
  return (
    <View style={{ backgroundColor: C.ink, paddingBottom: ins.bottom }}>
      <View style={{ flexDirection: "row", maxWidth: 640, width: "100%", alignSelf: "center", padding: 6, gap: 6 }} accessibilityRole="tablist">
        {items.map((it) => {
          const on = it.key === value;
          const Icon = it.icon;
          return (
            <Tap key={it.key} haptics="select" scaleTo={0.95} onPress={() => onChange(it.key)} accessibilityRole="tab" accessibilityLabel={it.badge ? `${it.label}, ${it.badge}` : it.label} accessibilityState={{ selected: on }} aria-selected={on}
              style={{ flex: 1, height: 62, borderRadius: 4, alignItems: "center", justifyContent: "center", gap: 3, backgroundColor: on ? C.orange : "transparent" }}>
              <View>
                <Icon size={23} color={on ? C.ink : "#d8d4cb"} strokeWidth={on ? 2.6 : 2.1} />
                {!!it.badge && (
                  <View style={{ position: "absolute", top: -7, end: -14, minWidth: 20, height: 20, paddingHorizontal: 4, backgroundColor: on ? C.ink : C.white, borderRadius: 2, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ fontFamily: F.monoB, fontSize: 11.5, color: on ? C.white : C.ink }}>{it.badge}</Text>
                  </View>
                )}
              </View>
              <Txt v="label" size={11} color={on ? C.ink : "#d8d4cb"} numberOfLines={1} style={{ letterSpacing: 0.8 }}>{it.label}</Txt>
            </Tap>
          );
        })}
      </View>
    </View>
  );
}
