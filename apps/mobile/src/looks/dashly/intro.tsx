import { useRef, useState, type ReactNode } from "react";
import { PanResponder, Pressable, View } from "react-native";
import Animated, { FadeInLeft, FadeInRight, useReducedMotion } from "react-native-reanimated";
import { KIT, useI18n } from "@/kit/i18n";
import { ConceptPill, Screen } from "@/kit/ui";
import { Chunky, P, Txt } from "./ui";

export type IntroSlide = { title: string; body: string; art: ReactNode; color: string };

/** First-run walkthrough as a stack of street posters: swipe or tap through, skip any time. */
export function PosterIntro({ slides, onDone, cta }: { slides: IntroSlide[]; onDone: () => void; cta: string }) {
  const { tx, rtl } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const dir = useRef(1);
  const n = slides.length;
  const go = (k: number) => { if (k < 0 || k >= n) return; dir.current = k > i ? 1 : -1; setI(k); };
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderRelease: (_, g) => {
      const fwd = rtl ? g.dx > 40 : g.dx < -40;
      const bwd = rtl ? g.dx < -40 : g.dx > 40;
      if (fwd) setI((x) => { dir.current = 1; return Math.min(n - 1, x + 1); });
      if (bwd) setI((x) => { dir.current = -1; return Math.max(0, x - 1); });
    },
  })).current;
  const s = slides[i];
  const last = i === n - 1;
  const enter = reduce ? undefined : ((dir.current > 0) !== rtl ? FadeInRight : FadeInLeft).duration(320);
  return (
    <Screen style={{ backgroundColor: P.paper }}>
      <View style={{ flex: 1, padding: 20, paddingBottom: 28, maxWidth: 560, width: "100%", alignSelf: "center", gap: 18 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 44 }}>
          <ConceptPill />
          {!last && (
            <Pressable onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(KIT.skipIntro)} style={{ padding: 10 }}>
              <Txt v="bold" style={{ textDecorationLine: "underline" }}>{tx(KIT.skip)}</Txt>
            </Pressable>
          )}
        </View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={enter} style={{ flex: 1, borderWidth: 2.5, borderColor: P.ink, borderRadius: 28, backgroundColor: s.color, padding: 22, justifyContent: "space-between", overflow: "hidden" }}>
            <Txt v="tag" color={s.color === P.ink ? P.paper : P.ink}>{tx(KIT.step, { i: i + 1, n })}</Txt>
            <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>{s.art}</View>
            <View style={{ gap: 10 }}>
              <Txt v="poster" accessibilityRole="header" color={s.color === P.ink || s.color === P.tomato ? "#fff" : P.ink} style={{ fontSize: 32, lineHeight: 36 }}>{s.title}</Txt>
              <Txt v="body" color={s.color === P.ink || s.color === P.tomato ? "rgba(255,255,255,.9)" : P.ink} style={{ fontSize: 16, lineHeight: 23 }}>{s.body}</Txt>
            </View>
          </Animated.View>
        </View>
        <View style={{ flexDirection: "row", gap: 8, justifyContent: "center" }} accessibilityLabel={tx(KIT.step, { i: i + 1, n })}>
          {slides.map((_, k) => (
            <Pressable key={k} onPress={() => go(k)} accessibilityRole="button" accessibilityLabel={tx(KIT.step, { i: k + 1, n })} style={{ padding: 6 }}>
              <View style={{ width: k === i ? 30 : 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: P.ink, backgroundColor: k === i ? P.tomato : "transparent" }} />
            </Pressable>
          ))}
        </View>
        <Chunky title={last ? cta : tx(KIT.next)} onPress={() => (last ? onDone() : go(i + 1))} kind={last ? "tomato" : "ink"} />
      </View>
    </Screen>
  );
}
