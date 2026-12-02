import { useRef, useState, type ReactNode } from "react";
import { PanResponder, Pressable, View } from "react-native";
import Animated, { FadeIn, useReducedMotion } from "react-native-reanimated";
import { KIT, useI18n } from "@/kit/i18n";
import { ConceptPill, Screen } from "@/kit/ui";
import { B, Pill, Steps, Txt } from "./ui";

export type IntroSlide = { title: string; body: string; art: ReactNode };

/** First-run walkthrough, quiet: one soft illustration, a title, a sentence. Swipe or tap; skip any time. */
export function CalmIntro({ slides, onDone, cta }: { slides: IntroSlide[]; onDone: () => void; cta: string }) {
  const { tx, rtl } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const n = slides.length;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderRelease: (_, g) => {
      const fwd = rtl ? g.dx > 40 : g.dx < -40;
      const bwd = rtl ? g.dx < -40 : g.dx > 40;
      if (fwd) setI((x) => Math.min(n - 1, x + 1));
      if (bwd) setI((x) => Math.max(0, x - 1));
    },
  })).current;
  const s = slides[i];
  const last = i === n - 1;
  return (
    <Screen style={{ backgroundColor: B.bg }}>
      <View style={{ flex: 1, padding: 24, paddingBottom: 28, maxWidth: 520, width: "100%", alignSelf: "center", gap: 22 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 44 }}>
          <ConceptPill />
          {!last && (
            <Pressable onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(KIT.skipIntro)} style={{ padding: 10 }}>
              <Txt v="medium" color={B.muted}>{tx(KIT.skip)}</Txt>
            </Pressable>
          )}
        </View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={reduce ? undefined : FadeIn.duration(380)} style={{ flex: 1, justifyContent: "center", gap: 14 }}>
            <View style={{ alignItems: "center", marginBottom: 26 }}>
              <View style={{ width: 230, height: 230, borderRadius: 115, backgroundColor: B.sand, alignItems: "center", justifyContent: "center" }}>{s.art}</View>
            </View>
            <Txt v="display" accessibilityRole="header" style={{ textAlign: "center" }}>{s.title}</Txt>
            <Txt v="body" color={B.muted} style={{ textAlign: "center", fontSize: 16.5, lineHeight: 25 }}>{s.body}</Txt>
          </Animated.View>
        </View>
        <View style={{ width: 120, alignSelf: "center" }} accessibilityLabel={tx(KIT.step, { i: i + 1, n })}>
          <Steps n={n} done={i} current={i} height={4} />
        </View>
        <View style={{ flexDirection: "row", gap: 10 }}>
          {i > 0 && <Pill title={tx({ en: "Back", fr: "Retour", ar: "رجوع", da: "رجع" })} kind="sand" onPress={() => setI(i - 1)} style={{ flex: 1 }} />}
          <Pill title={last ? cta : tx(KIT.next)} onPress={() => (last ? onDone() : setI(i + 1))} style={{ flex: 2 }} />
        </View>
      </View>
    </Screen>
  );
}
