import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated, { FadeInDown, FadeInLeft, FadeInRight, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from "react-native-reanimated";

export function haptic(kind: "tap" | "success" | "select" = "tap") {
  if (Platform.OS === "web") return;
  if (kind === "success") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  else if (kind === "select") Haptics.selectionAsync().catch(() => {});
  else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

const APressable = Animated.createAnimatedComponent(Pressable);

/** Pressable that springs down under the finger and gives a light haptic. */
export function Tap({ children, style, onPress, haptics = "tap", scaleTo = 0.97, disabled, ...rest }: Omit<PressableProps, "style"> & {
  style?: StyleProp<ViewStyle>; haptics?: "tap" | "select" | "success" | false; scaleTo?: number; children?: ReactNode;
}) {
  const s = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <APressable
      {...rest}
      disabled={disabled}
      onPressIn={(e) => { s.value = withSpring(scaleTo, { damping: 18, stiffness: 420 }); rest.onPressIn?.(e); }}
      onPressOut={(e) => { s.value = withSpring(1, { damping: 14, stiffness: 300 }); rest.onPressOut?.(e); }}
      onPress={(e) => { if (haptics) haptic(haptics); onPress?.(e); }}
      style={[a, { opacity: disabled ? 0.45 : 1 }, style]}
    >
      {children}
    </APressable>
  );
}

/** Staggered entrance; respects reduced motion. */
export function Rise({ i = 0, children, style }: { i?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const reduce = useReducedMotion();
  return (
    <Animated.View entering={reduce ? undefined : FadeInDown.duration(420).delay(Math.min(i, 10) * 55).springify().damping(18)} style={style}>
      {children}
    </Animated.View>
  );
}

/** Counts a number up to its target — for hero figures. */
export function useCountUp(target: number, ms = 900) {
  const [v, setV] = useState(target);
  const from = useRef(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setV(target); return; }
    const start = Date.now();
    const a = from.current;
    let raf = 0;
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      setV(a + (target - a) * e);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, reduce]);
  return v;
}

/** Tab content that slides in from the side the user is heading to. */
export function Scene<K extends string>({ k, order, children }: { k: K; order: readonly K[]; children: ReactNode }) {
  const reduce = useReducedMotion();
  const prev = useRef(k);
  const dir = order.indexOf(k) >= order.indexOf(prev.current) ? 1 : -1;
  useEffect(() => { prev.current = k; }, [k]);
  const entering = reduce ? undefined : (dir > 0 ? FadeInRight : FadeInLeft).duration(320).springify().damping(22).stiffness(220);
  return <Animated.View key={k} entering={entering} style={{ flex: 1 }}>{children}</Animated.View>;
}
