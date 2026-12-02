import { useRef, useState } from "react";
import { PanResponder, View } from "react-native";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { G, Path, Rect, Text as SvgText } from "react-native-svg";
import { ArrowRight, Check, CloudOff } from "@/kit/icons";
import { useI18n } from "@/kit/i18n";
import { Tap } from "@/kit/motion";
import { ConceptPill } from "@/kit/ui";
import { S } from "./strings";
import { BW, Btn, C, Dir, Hazard, Stamp, Txt } from "./ui";

/** First run: three work-order cards on concrete. */
export function FieldIntro({ onDone }: { onDone: () => void }) {
  const { tx, rtl } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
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
  const slides = [
    { t: S.ob1t, b: S.ob1b, art: <ArtRoute /> },
    { t: S.ob2t, b: S.ob2b, art: <ArtOrder /> },
    { t: S.ob3t, b: S.ob3b, art: <ArtOffline /> },
  ];
  const last = i === slides.length - 1;
  const s = slides[i];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.ground }}><Dir>
      <View style={{ flex: 1, padding: 20, paddingBottom: 24, maxWidth: 560, width: "100%", alignSelf: "center" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 52 }}>
          <ConceptPill />
          {!last && (
            <Tap onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(S.obSkipA)} style={{ minHeight: 52, minWidth: 64, alignItems: "center", justifyContent: "center", borderWidth: BW, borderColor: C.ink, borderRadius: 4, paddingHorizontal: 14, backgroundColor: C.paper }}>
              <Txt v="h">{tx(S.obSkip)}</Txt>
            </Tap>
          )}
        </View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={reduce ? undefined : FadeInDown.duration(240)} style={{ flex: 1, justifyContent: "center", gap: 14 }}>
            <View style={{ marginBottom: 14 }}>{s.art}</View>
            <Txt v="mono" color={C.orangeText} style={{ fontFamily: "IBMPlexMono_600SemiBold" }}>{`0${i + 1} — 03`}</Txt>
            <Txt v="display" size={36} accessibilityRole="header">{tx(s.t)}</Txt>
            <Txt v="body" color={C.dim} size={17}>{tx(s.b)}</Txt>
          </Animated.View>
        </View>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: "row", gap: 6 }} accessibilityLabel={tx(S.step, { i: i + 1, n: 3 })}>
            {slides.map((_, k) => (
              <Tap key={k} haptics="select" onPress={() => setI(k)} accessibilityRole="button" accessibilityLabel={tx(S.step, { i: k + 1, n: 3 })} style={{ flex: 1, paddingVertical: 10 }}>
                <View style={{ height: 8, borderWidth: BW, borderColor: C.ink, backgroundColor: k <= i ? C.ink : "transparent" }} />
              </Tap>
            ))}
          </View>
          <Btn title={tx(last ? S.obGo : S.obNext)} icon={ArrowRight} iconEnd mirror onPress={() => (last ? onDone() : setI(i + 1))} />
        </View>
      </View>
    </Dir></SafeAreaView>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <View style={{ backgroundColor: C.paper, borderWidth: BW, borderColor: C.ink, borderRadius: 4, overflow: "hidden" }}>{children}</View>;
}

function ArtRoute() {
  return (
    <Card>
      <Svg width="100%" height={170} viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice">
        <Rect x={0} y={0} width={320} height={170} fill="#dcd8cf" />
        {[30, 95, 150].map((y) => <Path key={y} d={`M0 ${y} L320 ${y - 18}`} stroke="#fff" strokeWidth={12} />)}
        {[70, 190, 270].map((x) => <Path key={x} d={`M${x} 0 L${x - 14} 170`} stroke="#fff" strokeWidth={10} />)}
        <Path d="M30 150 L70 120 L180 60 L260 120" stroke={C.ink} strokeWidth={7} fill="none" strokeLinejoin="round" />
        <Path d="M30 150 L70 120 L180 60 L260 120" stroke={C.orange} strokeWidth={3} strokeDasharray="8 6" fill="none" strokeLinejoin="round" />
        {([[70, 120, "1"], [180, 60, "2"], [260, 120, "3"]] as const).map(([x, y, n], k) => (
          <G key={n}>
            <Rect x={x - 14} y={y - 14} width={28} height={28} fill={k === 0 ? C.orange : C.paper} stroke={C.ink} strokeWidth={2.5} />
            <SvgText x={x} y={y + 5} fontSize={14} fontFamily="IBMPlexMono_600SemiBold" textAnchor="middle" fill={C.ink}>{n}</SvgText>
          </G>
        ))}
      </Svg>
    </Card>
  );
}

function ArtOrder() {
  const { tx } = useI18n();
  return (
    <Card>
      <Hazard h={8} />
      <View style={{ padding: 14, gap: 10 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Txt v="mono" style={{ fontFamily: "IBMPlexMono_600SemiBold" }}>JOB-2041</Txt>
          <Stamp label={tx(S.onsite)} color={C.orangeText} />
        </View>
        {[true, true, false].map((on, k) => (
          <View key={k} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ width: 26, height: 26, borderWidth: BW, borderColor: C.ink, backgroundColor: on ? C.ink : C.white, alignItems: "center", justifyContent: "center" }}>{on && <Check size={16} color={C.white} strokeWidth={3} />}</View>
            <View style={{ height: 8, flex: 1, maxWidth: [180, 140, 160][k], backgroundColor: on ? C.hair : C.ink }} />
          </View>
        ))}
      </View>
    </Card>
  );
}

function ArtOffline() {
  const { tx } = useI18n();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 18 }}>
      <View style={{ width: 110, height: 110, backgroundColor: C.ink, borderRadius: 4, alignItems: "center", justifyContent: "center" }}><CloudOff size={54} color={C.orange} strokeWidth={2} /></View>
      <Stamp label={tx(S.offline)} color={C.ink} size={18} tilt={-8} />
    </View>
  );
}
