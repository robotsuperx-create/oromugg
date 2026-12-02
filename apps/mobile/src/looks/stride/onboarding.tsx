import { useRef, useState } from "react";
import { PanResponder, View } from "react-native";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Line, Rect } from "react-native-svg";
import { ArrowRight } from "@/kit/icons";
import { useI18n } from "@/kit/i18n";
import { Tap } from "@/kit/motion";
import { ConceptPill } from "@/kit/ui";
import { S, U } from "./strings";
import { Btn, C, Dir, Gauge, Grid, Plate, Segments, Txt } from "./ui";

/** First run: three black telemetry cards, swipe or tap through, skip any time. */
export function StrideIntro({ onDone }: { onDone: () => void }) {
  const { tx, rtl } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const slides = [
    { t: S.ob1t, b: S.ob1b, art: <ArtPlan /> },
    { t: S.ob2t, b: S.ob2b, art: <Gauge value={0.62} size={190}><Txt v="num" size={52}>1:14</Txt></Gauge> },
    { t: S.ob3t, b: S.ob3b, art: <ArtBars /> },
  ];
  const last = i === slides.length - 1;
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderRelease: (_, g) => {
      const fwd = rtlRef.current ? g.dx > 40 : g.dx < -40;
      const back = rtlRef.current ? g.dx < -40 : g.dx > 40;
      if (fwd) setI((x) => Math.min(2, x + 1));
      if (back) setI((x) => Math.max(0, x - 1));
    },
  })).current;
  const s = slides[i];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}><Dir>
      <Grid step={32} />
      <View style={{ flex: 1, padding: 24, paddingBottom: 28, maxWidth: 560, width: "100%", alignSelf: "center" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 44 }}>
          <ConceptPill onDark />
          {!last && (
            <Tap onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(S.obSkipA)} style={{ minHeight: 44, minWidth: 44, justifyContent: "center", paddingHorizontal: 8 }}>
              <Txt v="label" color={C.ink}>{tx(S.obSkip)}</Txt>
            </Tap>
          )}
        </View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={reduce ? undefined : FadeInDown.duration(260)} style={{ flex: 1, justifyContent: "center", gap: 14 }}>
            <View style={{ alignItems: "flex-start", marginBottom: 18, minHeight: 200, justifyContent: "center" }}>{s.art}</View>
            <Txt v="mono" color={C.volt}>{`0${i + 1} / 03`}</Txt>
            <Txt v="display" size={52} accessibilityRole="header">{tx(s.t)}</Txt>
            <Txt v="body" color={C.dim} size={17}>{tx(s.b)}</Txt>
          </Animated.View>
        </View>
        <View style={{ gap: 18 }}>
          <View accessibilityLabel={tx({ en: "Step {i} of {n}", fr: "Étape {i} sur {n}", ar: "الخطوة {i} من {n}", da: "الخطوة {i} من {n}" }, { i: i + 1, n: 3 })}>
            <Segments n={3} done={i + 1} h={4} gap={6} />
          </View>
          <Btn title={tx(last ? S.obGo : S.obNext)} icon={ArrowRight} iconEnd mirror onPress={() => (last ? onDone() : setI(i + 1))} />
        </View>
      </View>
    </Dir></SafeAreaView>
  );
}

function ArtPlan() {
  const { tx } = useI18n();
  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 10 }}>
        <Txt v="num" size={120} color={C.volt}>{"\u20663×5\u2069"}</Txt>
      </View>
      <Plate value="80" unit={tx(U.kg)} tone="white" size={30} />
    </View>
  );
}

function ArtBars() {
  const { rtl } = useI18n();
  const v = [0.32, 0.4, 0.38, 0.52, 0.6, 0.58, 0.74, 0.86, 1];
  return (
    <Svg width={260} height={170} style={rtl ? { transform: [{ scaleX: -1 }] } : undefined}>
      {[0.25, 0.5, 0.75].map((g) => <Line key={g} x1={0} x2={260} y1={170 - 160 * g} y2={170 - 160 * g} stroke={C.line} strokeWidth={1} />)}
      {v.map((x, k) => <Rect key={k} x={k * 29} y={170 - 160 * x} width={20} height={160 * x} fill={k === v.length - 1 ? C.hot : C.volt} opacity={k === v.length - 1 ? 1 : 0.35 + k * 0.07} />)}
    </Svg>
  );
}
