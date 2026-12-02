import { useRef, useState, type ReactNode } from "react";
import { PanResponder, View } from "react-native";
import Animated, { FadeInLeft, FadeInRight, useReducedMotion } from "react-native-reanimated";
import { Tap } from "./motion";
import { KIT, useI18n } from "./i18n";
import { useT } from "./theme";
import { Btn, ConceptPill, Screen, T } from "./ui";

export type Slide = { title: string; body: string; art: ReactNode };

/** First-run walkthrough: swipe or tap through a few slides, skip any time. */
export function Onboarding({ slides, onDone, cta }: { slides: Slide[]; onDone: () => void; cta?: string }) {
  const t = useT();
  const { tx } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const dir = useRef(1);
  const go = (n: number) => { if (n < 0 || n >= slides.length) return; dir.current = n > i ? 1 : -1; setI(n); };
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderRelease: (_, g) => { if (g.dx < -40) setI((x) => { dir.current = 1; return Math.min(slides.length - 1, x + 1); }); if (g.dx > 40) setI((x) => { dir.current = -1; return Math.max(0, x - 1); }); },
  })).current;
  const last = i === slides.length - 1;
  const s = slides[i];
  return (
    <Screen>
      <View style={{ flex: 1, padding: 24, paddingBottom: 32, maxWidth: 560, width: "100%", alignSelf: "center" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 44 }}>
          <ConceptPill />
          {!last && <Tap onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(KIT.skipIntro)} style={{ padding: 8 }}><T v="h3" color={t.muted}>{tx(KIT.skip)}</T></Tap>}
        </View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={reduce ? undefined : (dir.current > 0 ? FadeInRight : FadeInLeft).duration(320)} style={{ flex: 1, justifyContent: "center", gap: 16 }}>
            <View style={{ alignItems: "center", marginBottom: 18 }}>{s.art}</View>
            <T v="hero" accessibilityRole="header">{s.title}</T>
            <T v="body" color={t.muted} style={{ fontSize: 17, lineHeight: 25 }}>{s.body}</T>
          </Animated.View>
        </View>
        <View style={{ gap: 20 }}>
          <View style={{ flexDirection: "row", gap: 6, justifyContent: "center" }} accessibilityLabel={tx(KIT.step, { i: i + 1, n: slides.length })}>
            {slides.map((_, k) => (
              <Tap key={k} haptics="select" onPress={() => go(k)} accessibilityLabel={`Go to step ${k + 1}`} style={{ paddingVertical: 8 }}>
                <View style={{ width: k === i ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: k === i ? t.accent : t.line }} />
              </Tap>
            ))}
          </View>
          <Btn title={last ? (cta ?? tx(KIT.start)) : tx(KIT.next)} onPress={() => (last ? onDone() : go(i + 1))} />
        </View>
      </View>
    </Screen>
  );
}
