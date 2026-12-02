import { ArrowRight, Check, ChevronRight, Clock, Dumbbell, Flame, LayoutList, Minus, PenLine, Plus, RotateCcwClock, SkipForward, Timer, Trash, TrendingUp, UserRound, Zap } from "@/kit/icons";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Modal, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, { FadeIn, FadeInDown, useReducedMotion, ZoomIn } from "react-native-reanimated";
import { useSafeAreaInsets, SafeAreaView } from "react-native-safe-area-context";
import Svg, { Line, Rect, Text as SvgText } from "react-native-svg";
import { KIT, useI18n, type Tx } from "@/kit/i18n";
import { haptic, Tap } from "@/kit/motion";
import { LanguageRow } from "@/kit/settings";
import { uid, usePref, useStore } from "@/kit/store";
import { ConceptPill, useToast } from "@/kit/ui";
import { StrideIntro } from "@/looks/stride/onboarding";
import { EX, S, U } from "@/looks/stride/strings";
import { Btn, C, Dir, Dock, F, Ltr, FieldSheet, Gauge, Grid, HardSheet, Head, LiveDot, Plate, Rule, Segments, Segs, Slash, Toggle, Txt, useFit } from "@/looks/stride/ui";

/* ------------------------------------------------------------------ data */
type Ex = { name: string; sets: number; reps: number; kg: number; rest: number };
type Day = { name: string; label: Tx; hero: Tx; focus: Tx; mins: number; ex: Ex[] };
type Program = { id: string; name: Tx; blurb: Tx; week: [number, number]; done: number; days: Day[] };
const PROGRAMS: Program[] = [
  { id: "str", name: { en: "Strong Foundations", fr: "Bases solides", ar: "أسس قوية", da: "أساس قوي" }, blurb: { en: "Barbell basics, 3× a week", fr: "Les bases à la barre, 3 fois par semaine", ar: "أساسيات البار، 3 مرات في الأسبوع", da: "الأساسيات بالبار، 3 د المرات فالسيمانة" }, week: [3, 8], done: 0.31, days: [
    { name: "Day A", label: { en: "Day A", fr: "Jour A", ar: "الحصة A", da: "الحصة A" }, hero: { en: "Squat", fr: "Squat", ar: "قرفصاء", da: "سكوات" }, focus: { en: "Squat focus", fr: "Axé squat", ar: "تركيز على القرفصاء", da: "التركيز على السكوات" }, mins: 52,
      ex: [{ name: "Back squat", sets: 3, reps: 5, kg: 80, rest: 120 }, { name: "Bench press", sets: 3, reps: 5, kg: 60, rest: 120 }, { name: "Barbell row", sets: 3, reps: 8, kg: 50, rest: 90 }] },
    { name: "Day B", label: { en: "Day B", fr: "Jour B", ar: "الحصة B", da: "الحصة B" }, hero: { en: "Deadlift", fr: "Soulevé", ar: "رفعة ميتة", da: "ديدليفت" }, focus: { en: "Deadlift focus", fr: "Axé soulevé de terre", ar: "تركيز على الرفعة الميتة", da: "التركيز على الديدليفت" }, mins: 48,
      ex: [{ name: "Deadlift", sets: 1, reps: 5, kg: 110, rest: 150 }, { name: "Overhead press", sets: 3, reps: 5, kg: 40, rest: 120 }, { name: "Chin-up", sets: 3, reps: 6, kg: 0, rest: 90 }] },
  ]},
  { id: "eng", name: { en: "Engine 20", fr: "Moteur 20", ar: "محرّك 20", da: "موتور 20" }, blurb: { en: "Conditioning in 20 minutes", fr: "Cardio et condition en 20 minutes", ar: "لياقة بدنية في 20 دقيقة", da: "اللياقة ف 20 دقيقة" }, week: [1, 6], done: 0.08, days: [
    { name: "Intervals", label: { en: "Intervals", fr: "Intervalles", ar: "تمارين متقطعة", da: "إنترفال" }, hero: { en: "Engine", fr: "Cardio", ar: "تحمّل", da: "كارديو" }, focus: { en: "Row + swings", fr: "Rameur + swings", ar: "تجديف + أرجحة", da: "رامور + سوينغ" }, mins: 20,
      ex: [{ name: "Row 500 m", sets: 4, reps: 1, kg: 0, rest: 90 }, { name: "Kettlebell swing", sets: 4, reps: 15, kg: 24, rest: 60 }] },
  ]},
];
const ALL_DAYS = PROGRAMS.flatMap((p) => p.days.map((d) => ({ ...d, program: p })));
const dayOf = (name: string) => ALL_DAYS.find((d) => d.name === name) ?? ALL_DAYS[0];
type Log = { ex: string; reps: number; kg: number };
type Session = { id: string; day: string; at: string; logs: Log[]; secs: number };
type Live = { day: string; startAt: number; done: Record<string, Log>; adj: Record<string, { reps: number; kg: number }>; exI: number; restUntil?: number; restTotal?: number };
type Prefs = { autoRest: boolean; buzz: boolean; reminders: boolean };
type Tab = "today" | "plans" | "train" | "progress" | "you";
const ORDER: Tab[] = ["today", "plans", "train", "progress", "you"];
const PREFS: Prefs = { autoRest: true, buzz: true, reminders: true };
const BASE_PR: Record<string, number> = { "Back squat": 85, "Bench press": 62.5, Deadlift: 115, "Overhead press": 42.5 };
const LB = 2.20462;
const vol = (logs: Log[]) => logs.reduce((a, l) => a + l.reps * l.kg, 0);
const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();
const clock = (secs: number) => `${Math.floor(Math.max(0, secs) / 60)}:${String(Math.max(0, secs) % 60).padStart(2, "0")}`;
const pad2 = (n: number) => String(n).padStart(2, "0");
const isRow = (ex: string) => ex.startsWith("Row");
/** Keeps "3×5 @ 80 kg" in reading order inside right-to-left text. */
const iso = (s: string) => `\u2066${s}\u2069`;

/* Weights are stored in kilograms and shown in the unit the person picked. */
const UnitCtx = createContext<"kg" | "lb">("kg");
function useW() {
  const u = useContext(UnitCtx);
  const { tx, num } = useI18n();
  const val = (kg: number) => (u === "kg" ? Math.round(kg * 10) / 10 : Math.round(kg * LB));
  const unit = tx(U[u]);
  const tonsN = (kg: number) => (u === "kg" ? num(kg / 1000, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : num((kg * LB) / 1000, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
  const tonsU = tx(u === "kg" ? U.t : U.klb);
  return { u, unit, val, n: (kg: number) => num(val(kg)), fmt: (kg: number) => `${num(val(kg))} ${unit}`, step: u === "kg" ? 2.5 : 5 / LB, tonsN, tonsU, tons: (kg: number) => `${tonsN(kg)} ${tonsU}` };
}
/** Exercise names and units in the current language. */
function useEx() {
  const { tx } = useI18n();
  return { ex: (n: string) => tx(EX[n] ?? n), repWord: (n: string) => tx(isRow(n) ? S.rounds : S.repsShort) };
}

/* ------------------------------------------------------------------ app */
export default function Stride() {
  const { tx } = useI18n();
  const toast = useToast();
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("today");
  const [history, setHistory] = useStore<Session[]>("stride", []);
  const [live, setLive] = useStore<Live | null>("stride-live", null);
  const [name, setName] = usePref("stride:name", "Alex Kim");
  const [unit, setUnit] = usePref<"kg" | "lb">("stride:unit", "kg");
  const [goal, setGoal] = usePref("stride:goal", 4);
  const [prefs, setPrefs] = usePref<Prefs>("stride:prefs", PREFS);
  const [onboarded, setOnboarded, ready] = usePref("stride:onboarded", false);
  const [switchTo, setSwitchTo] = useState<Day | null>(null);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { if (!live) return; const x = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(x); }, [!!live]); // eslint-disable-line react-hooks/exhaustive-deps

  const begin = (d: Day) => { setLive({ day: d.name, startAt: Date.now(), done: {}, adj: {}, exI: 0 }); setTab("train"); haptic("success"); };
  const start = (d: Day) => {
    if (live && live.day !== d.name && Object.keys(live.done).length) { setSwitchTo(d); return; }
    if (live && live.day === d.name) { setTab("train"); return; }
    begin(d);
  };

  if (!ready) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  if (!onboarded) return <StrideIntro onDone={() => setOnboarded(true)} />;

  const elapsed = live ? Math.round((now - live.startAt) / 1000) : 0;
  const liveDay = live ? dayOf(live.day) : null;
  return (
    <UnitCtx.Provider value={unit}>
      <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}><Dir>
        <Animated.View key={tab} entering={reduce ? undefined : FadeIn.duration(160)} style={{ flex: 1 }}>
          {tab === "today" && <Today name={name} history={history} goal={goal} live={live} onStart={start} onResume={() => setTab("train")} />}
          {tab === "plans" && <Plans live={live} onStart={start} />}
          {tab === "train" && <Train live={live} setLive={setLive} history={history} prefs={prefs} onPick={start} now={now}
            onFinish={(s) => { setHistory((h) => [...h, s]); setLive(null); toast(tx(S.sessionSaved)); setTab("progress"); }}
            onDiscard={() => { setLive(null); toast(tx(S.sessionDiscarded)); setTab("today"); }} />}
          {tab === "progress" && <Progress history={history} onDelete={(id) => { setHistory((h) => h.filter((s) => s.id !== id)); toast(tx(S.sessionDeleted)); }} />}
          {tab === "you" && (
            <You name={name} setName={setName} unit={unit} setUnit={setUnit} goal={goal} setGoal={setGoal} prefs={prefs} setPrefs={setPrefs}
              onReset={() => { setHistory([]); setLive(null); setUnit("kg"); setGoal(4); setPrefs(PREFS); setName("Alex Kim"); setTab("today"); toast(tx(S.resetDone)); }} />
          )}
        </Animated.View>
        <Dock<Tab> value={tab} onChange={setTab}
          left={[{ key: "today", label: tx(S.today), icon: Flame }, { key: "plans", label: tx(S.plans), icon: LayoutList }]}
          right={[{ key: "progress", label: tx(S.progress), icon: TrendingUp }, { key: "you", label: tx(S.you), icon: UserRound }]}
          center={{ key: "train", live: !!live, clock: clock(elapsed), label: tx(live ? S.live : S.start), a11y: live ? tx(S.liveSession, { t: clock(elapsed) }) : tx(S.pickSession) }} />
        <HardSheet open={!!switchTo} onClose={() => setSwitchTo(null)} title={tx(S.switchQ)}>
          {switchTo && live && liveDay && (
            <View style={{ padding: 20, gap: 12 }}>
              <Txt v="body" color={C.dim}>{tx(S.switchBody, { x: tx(liveDay.label), n: Object.keys(live.done).length, y: tx(switchTo.label) })}</Txt>
              <Btn title={tx(S.discardStart, { x: tx(switchTo.label) })} onPress={() => { begin(switchTo); setSwitchTo(null); }} />
              <Btn title={tx(S.backTo, { x: tx(liveDay.label) })} kind="line" onPress={() => { setSwitchTo(null); setTab("train"); }} />
            </View>
          )}
        </HardSheet>
      </Dir></SafeAreaView>
    </UnitCtx.Provider>
  );
}

/* ------------------------------------------------------------------ shared bits */
function Page({ children }: { children: ReactNode }) {
  return <ScrollView contentContainerStyle={st.pad} showsVerticalScrollIndicator={false}>{children}</ScrollView>;
}
function In({ i, children, style }: { i: number; children: ReactNode; style?: object }) {
  const reduce = useReducedMotion();
  return <Animated.View entering={reduce ? undefined : FadeInDown.duration(260).delay(Math.min(i, 8) * 40)} style={style}>{children}</Animated.View>;
}

/* ------------------------------------------------------------------ today */
function Today({ name, history, goal, live, onStart, onResume }: { name: string; history: Session[]; goal: number; live: Live | null; onStart: (d: Day) => void; onResume: () => void }) {
  const { tx, num, locale, flip } = useI18n();
  const w = useW();
  const { ex: exName } = useEx();
  const today = PROGRAMS[0].days[history.length % 2];
  const dow = (new Date().getDay() + 6) % 7;
  const trainedToday = history.some((s) => isToday(s.at));
  // Earlier this week follows the program's Mon / Wed / Fri rhythm; today counts once a session is saved.
  const week = [1, 0, 1, 0, 1, 0, 0].map((v, i) => (i < dow ? v : i === dow ? (trainedToday ? 1 : 0) : 0));
  const sessions = week.filter(Boolean).length + Math.max(0, history.filter((s) => isToday(s.at)).length - 1);
  const streak = 12 + (trainedToday ? 1 : 0);
  const weekVol = 9600 + history.reduce((a, s) => a + vol(s.logs), 0);
  const prs = 3 + history.reduce((a, s) => a + s.logs.filter((l) => l.kg > (BASE_PR[l.ex] ?? Infinity)).length, 0);
  const first = name.split(" ")[0];
  const hero = tx(today.hero);
  const heroSize = useFit(hero, 128, 44, 0.5);
  const main = today.ex[0];
  const totalSets = today.ex.reduce((a, e) => a + e.sets, 0);
  const isLiveToday = live?.day === today.name;
  const letters = tx(S.dayLetters).split("|");
  const dayNames = tx(S.days).split("|");
  return (
    <Page>
      <In i={0} style={st.row}>
        <View style={{ flexDirection: "row", alignItems: "center", flexShrink: 1 }}>
          <Txt v="num" size={30} style={{ letterSpacing: 0.5 }}>STRIDE</Txt>
          <Slash h={22} />
          <Txt v="mono" color={C.ink} numberOfLines={1} style={{ flexShrink: 1 }}>{new Date().toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", numberingSystem: "latn" } as Intl.DateTimeFormatOptions).toUpperCase()}</Txt>
        </View>
        <View style={st.streak} accessibilityLabel={tx(S.streak, { n: streak })}>
          <Flame size={16} color={C.volt} fill={C.volt} />
          <Txt v="num" size={24} color={C.ink}>{num(streak)}</Txt>
        </View>
      </In>
      <In i={1}><ConceptPill onDark /></In>
      <In i={2}><Txt v="title" color={C.dim} size={22}>{tx(trainedToday ? S.niceWork : S.hello, { name: first })}</Txt></In>

      {live && (
        <In i={3}>
          <Tap onPress={onResume} accessibilityRole="button" accessibilityLabel={tx(S.resumeX, { x: tx(dayOf(live.day).label) })} style={st.resume}>
            <LiveDot />
            <View style={{ flex: 1 }}>
              <Txt v="h">{tx(S.inProgress, { x: tx(dayOf(live.day).label) })}</Txt>
              <Txt v="mono">{tx(S.setsLogged, { i: Object.keys(live.done).length, n: dayOf(live.day).ex.reduce((a, e) => a + e.sets, 0) })}</Txt>
            </View>
            <Txt v="title" size={18} color={C.volt}>{tx(S.resume)}</Txt>
            <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={C.volt} /></View>
          </Tap>
        </In>
      )}

      {/* hero: today's session as one typographic block */}
      <In i={4}>
        <View style={st.hero}>
          <Grid step={28} />
          <View style={{ padding: 18, paddingBottom: 6, gap: 2 }}>
            <View style={st.row}>
              <Txt v="label" color={C.volt} numberOfLines={1} style={{ flexShrink: 1 }}>{tx(trainedToday ? S.nextUp : S.todayTag)} · {tx(PROGRAMS[0].name)}</Txt>
              <Txt v="mono">{tx(S.weekOf, { i: PROGRAMS[0].week[0], n: PROGRAMS[0].week[1] })}</Txt>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
              <Txt v="display" size={34}>{tx(today.label)}</Txt>
              <Slash h={28} />
              <Txt v="mono" color={C.ink}>{tx(S.aboutMin, { n: today.mins })}</Txt>
            </View>
            <Txt v="mega" size={heroSize} accessibilityRole="header" numberOfLines={1} style={{ marginTop: 2 }}>{hero}</Txt>
          </View>
          <View style={st.bigNums} accessibilityLabel={`${exName(main.name)}: ${iso(`${main.sets} × ${main.reps} × ${w.fmt(main.kg)}`)}`}>
            {[[tx(S.sets), num(main.sets), C.ink], [tx(S.reps), num(main.reps), C.ink], [w.unit, w.n(main.kg), C.volt]].map(([k, v, c], i) => (
              <View key={i} style={[st.bigCell, i > 0 && { borderStartWidth: 1, borderStartColor: C.line }]}>
                <Txt v="label" size={11}>{k}</Txt>
                <Txt v="num" size={64} color={c}>{v}</Txt>
              </View>
            ))}
          </View>
          <View style={{ paddingHorizontal: 18, paddingBottom: 4 }}>
            {today.ex.map((e, i) => (
              <View key={e.name} style={[st.exRow, i > 0 && { borderTopWidth: 1, borderTopColor: C.hair }]}>
                <Txt v="mono" color={C.volt} style={{ width: 26 }}>{pad2(i + 1)}</Txt>
                <Txt v="h" style={{ flex: 1 }} numberOfLines={1}>{exName(e.name)}</Txt>
                <Txt v="mono" color={C.ink}>{iso(`${e.sets}×${e.reps}`)}</Txt>
                <View style={{ minWidth: 64, alignItems: "flex-end" }}><Txt v="num" size={22}>{e.kg ? w.n(e.kg) : "—"}<Txt v="mono" size={11}>{e.kg ? ` ${w.unit}` : ""}</Txt></Txt></View>
              </View>
            ))}
          </View>
          <View style={[st.row, { paddingHorizontal: 18, paddingVertical: 10 }]}>
            <Txt v="mono">{tx(S.setsCount, { n: totalSets })} · {tx(S.aboutMin, { n: today.mins })}</Txt>
          </View>
          <Btn title={tx(isLiveToday ? S.resumeSession : S.startSession)} icon={isLiveToday ? ArrowRight : Zap} iconEnd={isLiveToday} mirror={isLiveToday}
            label={tx(isLiveToday ? S.resumeX : S.startX, { x: tx(today.label) })} onPress={() => onStart(today)} style={{ minHeight: 64 }} />
        </View>
      </In>

      {/* this week, as lap segments */}
      <In i={5} style={{ gap: 12, marginTop: 8 }}>
        <Head label={tx(S.thisWeek)} right={<Txt v="mono" color={C.ink}>{tx(S.ofGoal, { i: sessions, n: goal })}</Txt>} />
        <View style={{ flexDirection: "row", gap: 6 }}>
          {letters.map((l, i) => {
            const on = !!week[i];
            const isNow = i === dow;
            return (
              <View key={i} style={{ flex: 1, alignItems: "center", gap: 6 }} accessibilityLabel={`${dayNames[i]}${on ? `, ${tx(S.trained)}` : ""}`}>
                <View style={{ alignSelf: "stretch", height: 54, backgroundColor: on ? C.volt : C.panel, borderWidth: 1, borderColor: on ? C.volt : isNow ? C.ink : C.line, alignItems: "center", justifyContent: "flex-end", paddingBottom: 6 }}>
                  {on ? <Check size={16} color={C.bg} strokeWidth={3.2} /> : isNow ? <View style={{ width: 6, height: 6, backgroundColor: C.ink }} /> : null}
                </View>
                <Txt v="label" size={12} color={isNow ? C.ink : C.dim}>{l}</Txt>
              </View>
            );
          })}
        </View>
        <Segments n={goal} done={Math.min(goal, sessions)} h={6} />
        <Txt v="small">{sessions >= goal ? tx(S.goalReached) : tx(S.moreToGoal, { n: goal - sessions })}</Txt>
      </In>

      <In i={6} style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
        <View style={[st.tile, { flex: 1.25 }]}>
          <Txt v="label" size={11}>{tx(S.liftedWeek)}</Txt>
          <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 6 }}>
            <Txt v="num" size={52}>{w.tonsN(weekVol)}</Txt>
            <Txt v="label" color={C.ink} style={{ marginBottom: 6 }}>{w.tonsU}</Txt>
          </View>
          <Dumbbell size={16} color={C.volt} style={{ position: "absolute", top: 12, end: 12 } as object} />
        </View>
        <View style={[st.tile, { flex: 1 }]}>
          <Txt v="label" size={11}>{tx(S.prsMonth)}</Txt>
          <Plate value={num(prs)} size={36} />
        </View>
      </In>
    </Page>
  );
}

/* ------------------------------------------------------------------ plans */
function Plans({ live, onStart }: { live: Live | null; onStart: (d: Day) => void }) {
  const { tx, num } = useI18n();
  const w = useW();
  const { ex: exName, repWord } = useEx();
  return (
    <Page>
      <In i={0}><Txt v="display" size={56} accessibilityRole="header">{tx(S.yourPrograms)}</Txt></In>
      {PROGRAMS.map((p, pi) => (
        <In key={p.id} i={1 + pi} style={st.block}>
          <View style={{ padding: 16, gap: 8 }}>
            <View style={st.row}>
              <Txt v="mono" color={C.volt}>{tx(S.weekOf, { i: p.week[0], n: p.week[1] })}</Txt>
              <Txt v="mono">{tx(S.complete, { n: num(Math.round(p.done * 100)) })}</Txt>
            </View>
            <Txt v="display" size={40}>{tx(p.name)}</Txt>
            <Txt v="small">{tx(p.blurb)}</Txt>
            <Segments n={p.week[1]} done={p.week[0] - 1} current={p.week[0] - 1} h={8} />
          </View>
          {p.days.map((d) => {
            const isLive = live?.day === d.name;
            return (
              <View key={d.name} style={{ borderTopWidth: 1, borderTopColor: C.line, padding: 16, gap: 8 }}>
                <View style={[st.row, { alignItems: "flex-start" }]}>
                  <View style={{ flexShrink: 1 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap" }}>
                      <Txt v="title" size={24}>{tx(d.label)}</Txt>
                      <Slash h={18} w={3} />
                      <Txt v="title" size={24} color={C.dim}>{tx(d.hero)}</Txt>
                    </View>
                    <Txt v="mono">{tx(d.focus)} · {tx(S.aboutMin, { n: d.mins })}</Txt>
                  </View>
                  {isLive && <View style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingTop: 6 }}><LiveDot /><Txt v="label" color={C.volt}>{tx(S.live)}</Txt></View>}
                </View>
                {d.ex.map((e) => (
                  <View key={e.name} style={[st.row, { minHeight: 26 }]}>
                    <Txt v="body" style={{ flex: 1 }} numberOfLines={1}>{exName(e.name)}</Txt>
                    <Txt v="mono" color={C.ink}>{e.kg ? iso(`${e.sets}×${e.reps} @ ${w.fmt(e.kg)}`) : `${iso(`${e.sets}×${e.reps}`)} ${repWord(e.name)}`}</Txt>
                    <Txt v="mono" style={{ minWidth: 70, textAlign: "auto" }}>{tx(S.restFor, { t: clock(e.rest) })}</Txt>
                  </View>
                ))}
                <Btn small kind={isLive ? "line" : "volt"} title={tx(isLive ? S.resumeX : S.startX, { x: tx(d.label) })} icon={isLive ? ArrowRight : Zap} iconEnd={isLive} mirror={isLive} onPress={() => onStart(d)} style={{ marginTop: 4 }} />
              </View>
            );
          })}
        </In>
      ))}
    </Page>
  );
}

/* ------------------------------------------------------------------ train */
function Train({ live, setLive, history, prefs, onPick, onFinish, onDiscard, now }: {
  live: Live | null; setLive: (f: Live | null | ((l: Live | null) => Live | null)) => void; history: Session[]; prefs: Prefs;
  onPick: (d: Day) => void; onFinish: (s: Session) => void; onDiscard: () => void; now: number;
}) {
  const { tx, num, flip } = useI18n();
  const w = useW();
  const { ex: exName, repWord } = useEx();
  const [summary, setSummary] = useState<Session | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const restLeft = live?.restUntil ? Math.max(0, Math.ceil((live.restUntil - now) / 1000)) : 0;
  useEffect(() => {
    if (live?.restUntil && restLeft === 0) { if (prefs.buzz) haptic("success"); setLive((l) => (l ? { ...l, restUntil: undefined, restTotal: undefined } : l)); }
  }, [restLeft, live?.restUntil]); // eslint-disable-line react-hooks/exhaustive-deps
  const exFit = useFit(live ? exName(dayOf(live.day).ex[Math.min(live.exI, dayOf(live.day).ex.length - 1)].name) : "", 56, 40, 0.48);

  if (!live) return (
    <Page>
      <In i={0}><Txt v="display" size={56} accessibilityRole="header">{tx(S.pickSession)}</Txt></In>
      {ALL_DAYS.map((d, i) => (
        <In key={d.name} i={1 + i}>
          <Tap onPress={() => onPick(d)} accessibilityRole="button" accessibilityLabel={tx(S.startX, { x: `${tx(d.label)}, ${tx(d.focus)}` })} style={st.pick}>
            <Txt v="num" size={44} color={C.volt} style={{ width: 54 }}>{pad2(i + 1)}</Txt>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="title" size={24}>{tx(d.label)} · {tx(d.hero)}</Txt>
              <Txt v="mono" numberOfLines={2}>{d.ex.map((e) => exName(e.name)).join(" · ")}</Txt>
            </View>
            <View style={{ transform: [{ scaleX: flip }] }}><ArrowRight size={22} color={C.volt} strokeWidth={2.6} /></View>
          </Tap>
        </In>
      ))}
    </Page>
  );

  const day = dayOf(live.day);
  const exI = Math.min(live.exI, day.ex.length - 1);
  const ex = day.ex[exI];
  const total = day.ex.reduce((a, e) => a + e.sets, 0);
  const done = live.done;
  const count = Object.keys(done).length;
  const elapsed = Math.round((now - live.startAt) / 1000);
  const pr = (n: string) => Math.max(BASE_PR[n] ?? 0, ...history.flatMap((h) => h.logs.filter((l) => l.ex === n).map((l) => l.kg)));
  const last = [...history].reverse().find((h) => h.logs.some((l) => l.ex === ex.name));
  const lastBest = last?.logs.filter((l) => l.ex === ex.name).sort((a, b) => b.kg - a.kg || b.reps - a.reps)[0];
  const patch = (p: Partial<Live>) => setLive((l) => (l ? { ...l, ...p } : l));
  const newPRs = Object.values(done).filter((l) => l.kg > (BASE_PR[l.ex] ?? Infinity));
  const sVol = summary ? vol(summary.logs) : 0;
  const flat = day.ex.flatMap((e) => Array.from({ length: e.sets }, (_, k) => `${e.name}-${k}`));
  const curSet = Array.from({ length: ex.sets }, (_, k) => k).find((k) => !done[`${ex.name}-${k}`]);
  const curFlat = curSet == null ? -1 : flat.indexOf(`${ex.name}-${curSet}`);
  const nextSetNo = Math.min(ex.sets, Array.from({ length: ex.sets }, (_, k) => done[`${ex.name}-${k}`]).filter(Boolean).length + 1);

  return (
    <View style={{ flex: 1 }}>
      {/* HUD header stays put */}
      <View style={st.hud}>
        <View style={st.row}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 1 }}>
            <LiveDot />
            <Txt v="label" color={C.volt}>{tx(S.live)}</Txt>
            <Txt v="label" numberOfLines={1} style={{ flexShrink: 1 }}>{tx(day.label)} · {tx(day.focus)}</Txt>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }} accessibilityLabel={tx(S.elapsed, { n: Math.floor(elapsed / 60) })}>
            <Clock size={15} color={C.dim} />
            <Txt v="mono" size={22} color={C.ink} style={{ fontFamily: F.monoB }}>{clock(elapsed)}</Txt>
          </View>
        </View>
        <Segments n={total} done={0} isDone={(i) => !!done[flat[i]]} current={curFlat} h={8} gap={2} />
        <Txt v="mono">{tx(S.setsDone, { i: count, n: total })}</Txt>
      </View>
      <ScrollView contentContainerStyle={[st.pad, { paddingTop: 12 }]} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }} accessibilityRole="tablist">
          {day.ex.map((e, i) => {
            const n = Array.from({ length: e.sets }, (_, k) => done[`${e.name}-${k}`]).filter(Boolean).length;
            const on = i === exI;
            const full = n === e.sets;
            return (
              <Tap key={e.name} haptics="select" onPress={() => patch({ exI: i })} accessibilityRole="tab" aria-selected={on} accessibilityState={{ selected: on }} accessibilityLabel={tx(S.exTab, { x: exName(e.name), i: n, n: e.sets })}
                style={[st.exTab, on && { backgroundColor: C.ink, borderColor: C.ink }]}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Txt v="mono" color={on ? C.bg : C.volt}>{pad2(i + 1)}</Txt>
                  {full && <Check size={13} color={on ? C.bg : C.volt} strokeWidth={3} />}
                </View>
                <Txt v="title" size={16} color={on ? C.bg : C.ink} numberOfLines={1}>{exName(e.name)}</Txt>
                <Txt v="mono" size={11} color={on ? C.bg : C.dim}>{n}/{e.sets}</Txt>
              </Tap>
            );
          })}
        </ScrollView>

        <Animated.View key={ex.name} entering={FadeIn.duration(180)} style={{ gap: 12 }}>
          <Txt v="display" size={exFit} accessibilityRole="header" numberOfLines={2}>{exName(ex.name)}</Txt>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            {ex.kg > 0 && pr(ex.name) > 0 && <Plate label={tx(S.pr)} value={w.n(pr(ex.name))} unit={w.unit} size={24} />}
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1 }}>
              <RotateCcwClock size={14} color={C.dim} />
              <Txt v="mono" style={{ flexShrink: 1 }}>{lastBest
                ? `${tx(S.lastTime)}: ${num(lastBest.reps)} ${repWord(ex.name)}${lastBest.kg ? ` ${iso(`@ ${w.fmt(lastBest.kg)}`)}` : ""}`
                : `${tx(S.plan)}: ${iso(`${ex.sets}×${ex.reps}${ex.kg ? ` @ ${w.fmt(ex.kg)}` : ""}`)} · ${tx(S.restFor, { t: clock(ex.rest) })}`}</Txt>
            </View>
          </View>
          <View style={{ borderTopWidth: 1, borderTopColor: C.line }}>
            {Array.from({ length: ex.sets }, (_, i) => {
              const key = `${ex.name}-${i}`;
              const v = live.adj[key] ?? { reps: ex.reps, kg: ex.kg };
              const isDone = !!done[key];
              const isCur = i === curSet;
              const exLabel = exName(ex.name);
              return (
                <View key={key} style={[st.set, isCur && st.setCur, isDone && { opacity: 0.6 }]}>
                  <View style={{ width: 40, alignItems: "center" }}>
                    {isCur && <Txt v="label" size={10} color={C.volt}>{tx(S.now)}</Txt>}
                    <Txt v="num" size={30} color={isCur ? C.ink : C.dim}>{i + 1}</Txt>
                  </View>
                  {ex.kg > 0 ? <Stepper value={w.n(v.kg)} unit={w.unit} label={tx(S.weightOf, { x: exLabel, i: i + 1 })} disabled={isDone} canDown={v.kg > 0}
                    onStep={(d) => patch({ adj: { ...live.adj, [key]: { ...v, kg: Math.max(0, v.kg + d * w.step) } } })} />
                    : <View style={{ flex: 1, justifyContent: "center" }}><Txt v="label">{tx(S.bodyweight)}</Txt></View>}
                  <Stepper value={num(v.reps)} unit={repWord(ex.name)} label={tx(S.repsOf, { x: exLabel, i: i + 1 })} disabled={isDone} canDown={v.reps > 0}
                    onStep={(d) => patch({ adj: { ...live.adj, [key]: { ...v, reps: Math.max(0, v.reps + d) } } })} />
                  <Tap haptics={isDone ? "select" : "success"} scaleTo={0.9} onPress={() => {
                    if (isDone) { const { [key]: _, ...rest } = done; patch({ done: rest }); return; }
                    const lastSet = i === ex.sets - 1;
                    patch({
                      done: { ...done, [key]: { ex: ex.name, reps: v.reps, kg: v.kg } },
                      exI: lastSet && exI < day.ex.length - 1 ? exI + 1 : exI,
                      ...(prefs.autoRest && count + 1 < total ? { restUntil: Date.now() + ex.rest * 1000, restTotal: ex.rest } : {}),
                    });
                  }} accessibilityRole="checkbox" accessibilityState={{ checked: isDone }} aria-checked={isDone} accessibilityLabel={tx(S.logSet, { x: exLabel, i: i + 1 })}
                    style={[st.check, isDone ? { backgroundColor: C.volt, borderColor: C.volt } : isCur ? { borderColor: C.volt } : null]}>
                    <Check size={22} color={isDone ? C.bg : isCur ? C.volt : C.faint} strokeWidth={3.2} />
                  </Tap>
                </View>
              );
            })}
          </View>
        </Animated.View>
        {!prefs.autoRest && (
          <Btn title={tx(S.startRest, { t: clock(ex.rest) })} icon={Timer} kind="line" onPress={() => patch({ restUntil: Date.now() + ex.rest * 1000, restTotal: ex.rest })} />
        )}
        <Btn title={count === total ? tx(S.finish) : tx(S.finishEarly, { i: count, n: total })} kind={count === total ? "volt" : "line"} disabled={count === 0}
          onPress={() => setSummary({ id: uid(), day: day.name, at: new Date().toISOString(), logs: Object.values(done), secs: elapsed })} />
        <Tap onPress={() => setConfirmDiscard(true)} accessibilityRole="button" accessibilityLabel={tx(S.discard)} style={{ alignSelf: "center", minHeight: 44, justifyContent: "center", paddingHorizontal: 12 }}>
          <Txt v="label" color={C.hot}>{tx(S.discard)}</Txt>
        </Tap>
      </ScrollView>

      <RestHud open={restLeft > 0} left={Math.min(restLeft, live.restTotal ?? restLeft)} total={live.restTotal ?? 0}
        next={`${exName(ex.name)}${done[`${ex.name}-${ex.sets - 1}`] ? "" : ` · ${tx(S.set)} ${nextSetNo}`}`}
        onAdd={() => patch({ restUntil: (live.restUntil ?? Date.now()) + 30_000, restTotal: (live.restTotal ?? 0) + 30 })}
        onSkip={() => patch({ restUntil: undefined, restTotal: undefined })} />

      <HardSheet open={!!summary} onClose={() => setSummary(null)} title={tx(count === total ? S.sessionDone : S.goodEffort)}>
        {summary && (
          <View style={{ padding: 20, paddingTop: 8, gap: 14 }}>
            <View style={{ flexDirection: "row", borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.line }}>
              {([[tx(S.time), num(Math.max(1, Math.round(summary.secs / 60))), "min"], [tx(S.volume), w.tonsN(sVol), w.tonsU], [tx(S.sets), num(summary.logs.length), ""]] as const).map(([k, v, u], i) => (
                <View key={k} style={{ flex: 1, paddingVertical: 12, paddingHorizontal: 10, gap: 2, borderStartWidth: i ? 1 : 0, borderStartColor: C.line }}>
                  <Txt v="label" size={11}>{k}</Txt>
                  <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 4 }}>
                    <Txt v="num" size={40}>{v}</Txt>
                    {u ? <Txt v="label" color={C.ink} style={{ marginBottom: 4 }}>{u === "min" ? tx({ en: "min", fr: "min", ar: "د", da: "دقيقة" }) : u}</Txt> : null}
                  </View>
                </View>
              ))}
            </View>
            {newPRs.length > 0 && (
              <Animated.View entering={ZoomIn.duration(260)} style={{ alignSelf: "flex-start" }}>
                <Plate label={`${tx(S.newPR)} · ${exName(newPRs[0].ex)}`} value={w.n(newPRs[0].kg)} unit={w.unit} size={48} />
              </Animated.View>
            )}
            <Btn title={tx(S.save)} icon={Check} onPress={() => { onFinish(summary); setSummary(null); }} />
            <Btn title={tx(S.keepTraining)} kind="line" onPress={() => setSummary(null)} />
          </View>
        )}
      </HardSheet>
      <HardSheet open={confirmDiscard} onClose={() => setConfirmDiscard(false)} title={tx(S.discardQ)}>
        <View style={{ padding: 20, gap: 12 }}>
          <Txt v="body" color={C.dim}>{count === 1 ? tx(S.discardBody1) : tx(S.discardBody, { n: count })}</Txt>
          <Btn title={tx(S.discard)} kind="hot" onPress={() => { setConfirmDiscard(false); onDiscard(); }} />
          <Btn title={tx(S.keepTraining)} kind="line" onPress={() => setConfirmDiscard(false)} />
        </View>
      </HardSheet>
    </View>
  );
}

function Stepper({ value, unit, label, onStep, disabled, canDown }: { value: string; unit: string; label: string; onStep: (d: 1 | -1) => void; disabled?: boolean; canDown: boolean }) {
  const { tx } = useI18n();
  return (
    <View style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
      <Tap haptics="select" scaleTo={0.9} disabled={disabled || !canDown} onPress={() => onStep(-1)} style={st.step} accessibilityRole="button" accessibilityLabel={tx(S.decrease, { x: label })}><Minus size={16} color={C.ink} strokeWidth={2.6} /></Tap>
      <View style={{ minWidth: 40, alignItems: "center" }} accessibilityLabel={`${label}: ${value} ${unit}`}>
        <Txt v="num" size={26}>{value}</Txt>
        <Txt v="label" size={10} style={{ letterSpacing: 1 }} numberOfLines={1}>{unit}</Txt>
      </View>
      <Tap haptics="select" scaleTo={0.9} disabled={disabled} onPress={() => onStep(1)} style={st.step} accessibilityRole="button" accessibilityLabel={tx(S.increase, { x: label })}><Plus size={16} color={C.ink} strokeWidth={2.6} /></Tap>
    </View>
  );
}

/** Full-screen rest countdown, like a race HUD. */
function RestHud({ open, left, total, next, onAdd, onSkip }: { open: boolean; left: number; total: number; next: string; onAdd: () => void; onSkip: () => void }) {
  const { tx } = useI18n();
  const ins = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reduce = useReducedMotion();
  const size = Math.min(width - 48, height * 0.42, 340);
  if (!open) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onSkip} statusBarTranslucent aria-label={tx(S.rest)}>
      <Dir><Animated.View entering={reduce ? undefined : FadeIn.duration(160)} style={{ flex: 1, backgroundColor: C.bg, paddingTop: ins.top + 16, paddingBottom: ins.bottom + 20 }}>
        <Grid step={32} />
        <View style={{ flex: 1, paddingHorizontal: 24, maxWidth: 560, width: "100%", alignSelf: "center", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ width: 12, height: 12, backgroundColor: C.volt, transform: [{ skewX: "-18deg" }] }} />
            <Txt v="display" size={44} accessibilityRole="header">{tx(S.rest)}</Txt>
          </View>
          <View style={{ alignItems: "center" }}>
            <Gauge value={total ? left / total : 0} size={size}>
              <Txt v="num" size={Math.round(size * 0.3)} accessibilityLabel={tx(S.restLeft, { n: left })} accessibilityLiveRegion="polite">{clock(left)}</Txt>
              <Txt v="mono" color={C.dim}>/ {clock(total)}</Txt>
            </Gauge>
          </View>
          <View style={{ gap: 14 }}>
            <View style={{ borderTopWidth: 1, borderTopColor: C.line, paddingTop: 12, gap: 2 }}>
              <Txt v="label" color={C.volt}>{tx(S.next)}</Txt>
              <Txt v="title" size={26} numberOfLines={2}>{next}</Txt>
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Btn title={tx(S.plus30)} label={tx(S.add30)} kind="line" icon={Clock} onPress={onAdd} style={{ flex: 1 }} />
              <Btn title={tx(S.skip)} label={tx(S.skipRest)} icon={SkipForward} mirror iconEnd onPress={onSkip} style={{ flex: 1.3 }} />
            </View>
          </View>
        </View>
      </Animated.View></Dir>
    </Modal>
  );
}

/* ------------------------------------------------------------------ progress */
function Progress({ history, onDelete }: { history: Session[]; onDelete: (id: string) => void }) {
  const { tx, num, locale, rtl } = useI18n();
  const w = useW();
  const { ex: exName, repWord } = useEx();
  const [open, setOpen] = useState<Session | null>(null);
  const [confirm, setConfirm] = useState(false);
  const seed = [5200, 6100, 5800, 3200, 6600, 7100, 6900, 3600, 7400];
  const series = [...seed, ...history.map((s) => vol(s.logs))].slice(-10);
  const mine = Math.min(history.length, series.length);
  const max = Math.max(...series, 1);
  const prs = useMemo(() => {
    const best = { ...BASE_PR };
    history.forEach((h) => h.logs.forEach((l) => { if (l.kg > (best[l.ex] ?? 0)) best[l.ex] = l.kg; }));
    return Object.entries(best);
  }, [history]);
  const W = 340, H = 150;
  const bw = W / series.length;
  const heat = Array.from({ length: 35 }, (_, i) => (i === 34 ? (history.some((s) => isToday(s.at)) ? 1 : 0) : (i * 7 + 3) % 5 === 0 ? 0 : ((i * 13) % 4) / 3));
  const byEx = (s: Session) => [...new Set(s.logs.map((l) => l.ex))].map((ex) => ({ ex, sets: s.logs.filter((l) => l.ex === ex) }));
  const streak = 12 + (history.some((s) => isToday(s.at)) ? 1 : 0);
  const x = (i: number) => (rtl ? W - (i + 1) * bw : i * bw);
  const fmtT = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString(locale, { ...o, numberingSystem: "latn" } as Intl.DateTimeFormatOptions);
  return (
    <View style={{ flex: 1 }}>
      <Page>
        <In i={0}><Txt v="display" size={56} accessibilityRole="header">{tx(S.progress)}</Txt></In>
        <In i={1} style={{ flexDirection: "row", gap: 10 }}>
          <View style={[st.tile, { flex: 1 }]}>
            <Txt v="label" size={11}>{tx(S.streakLabel)}</Txt>
            <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 6 }}><Txt v="num" size={64} color={C.volt}>{num(streak)}</Txt><Txt v="label" color={C.ink} style={{ marginBottom: 8 }}>{tx(S.daysWord)}</Txt></View>
          </View>
          <View style={[st.tile, { flex: 1.2 }]}>
            <Txt v="label" size={11}>{tx(S.lifted30)}</Txt>
            <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 6 }}><Txt v="num" size={52}>{w.tonsN(series.reduce((a, b) => a + b, 0))}</Txt><Txt v="label" color={C.ink} style={{ marginBottom: 6 }}>{w.tonsU}</Txt></View>
            <Txt v="mono" size={11}>{tx(S.totalVolume)}</Txt>
          </View>
        </In>
        <In i={2} style={{ gap: 10, marginTop: 6 }}>
          <Head label={tx(S.volPerSession)} right={<Txt v="mono">{w.unit}</Txt>} />
          <View style={[st.block, { padding: 12 }]}>
            <Ltr><Svg width="100%" height={H + 24} viewBox={`0 0 ${W} ${H + 24}`} accessibilityLabel={tx(S.chartLabel)}>
              {[0, 0.25, 0.5, 0.75, 1].map((g) => <Line key={g} x1={0} x2={W} y1={H - (H - 10) * g + 0.5} y2={H - (H - 10) * g + 0.5} stroke={g === 0 ? C.line : C.hair} strokeWidth={1} />)}
              {series.map((v, i) => {
                const h = Math.max(3, (v / max) * (H - 10));
                const isMine = i >= series.length - mine;
                return <Rect key={i} x={x(i) + bw * 0.16} y={H - h} width={bw * 0.68} height={h} fill={isMine ? C.volt : "#2c2c2c"} />;
              })}
              <SvgText x={rtl ? 2 : W - 2} y={H + 18} fontSize={10} fontFamily={F.mono} fill={C.dim} textAnchor={rtl ? "start" : "end"}>{tx(S.latest)}</SvgText>
              <SvgText x={rtl ? W - 2 : 2} y={H + 18} fontSize={10} fontFamily={F.mono} fill={C.dim} textAnchor={rtl ? "end" : "start"}>{tx(S.sessionsAgo, { n: series.length })}</SvgText>
            </Svg></Ltr>
          </View>
          <Txt v="small">{mine ? tx(S.mineNote) : tx(S.emptyNote)}</Txt>
        </In>
        <In i={3} style={{ gap: 10, marginTop: 6 }}>
          <Head label={tx(S.last5)} right={<View style={{ flexDirection: "row", gap: 3, alignItems: "center" }}>{["#454545", "#9a9a9a", C.volt].map((c) => <View key={c} style={{ width: 14, height: 8, backgroundColor: c }} />)}</View>} />
          <View style={{ gap: 4 }}>
            {Array.from({ length: 5 }, (_, r) => (
              <View key={r} style={{ flexDirection: "row", gap: 4 }}>
                {heat.slice(r * 7, r * 7 + 7).map((v, c) => <View key={c} style={{ flex: 1, height: 22, backgroundColor: v >= 1 ? C.volt : v > 0.5 ? "#9a9a9a" : v > 0 ? "#454545" : C.panel, borderWidth: v ? 0 : 1, borderColor: C.line }} />)}
              </View>
            ))}
          </View>
        </In>
        <In i={4} style={{ gap: 10, marginTop: 6 }}>
          <Head label={tx(S.bests)} />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {prs.map(([n, kg]) => (
              <View key={n} style={{ width: "48%", flexGrow: 1 }}>
                <Plate label={exName(n)} value={w.n(kg)} unit={w.unit} size={40} />
              </View>
            ))}
          </View>
        </In>
        <In i={5} style={{ gap: 6, marginTop: 6 }}>
          <Head label={tx(S.sessionsToday)} />
          {history.length === 0 ? <Txt v="small">{tx(S.noSessions)}</Txt> : [...history].reverse().map((s) => {
            const m = Math.max(1, Math.round(s.secs / 60));
            return (
              <Tap key={s.id} onPress={() => setOpen(s)} accessibilityRole="button" accessibilityLabel={tx(S.sessionRow, { x: tx(dayOf(s.day).label), n: s.logs.length, m })} style={st.histRow}>
                <View style={{ flex: 1 }}>
                  <Txt v="title" size={20}>{tx(dayOf(s.day).label)} · {tx(dayOf(s.day).hero)}</Txt>
                  <Txt v="mono">{fmtT(s.at, { hour: "numeric", minute: "2-digit" })} · {tx(S.minutes, { n: m })} · {(s.logs.length === 1 ? tx(S.setsCount1) : tx(S.setsCount, { n: s.logs.length }))}</Txt>
                </View>
                <Txt v="num" size={26} color={C.volt}>{w.tonsN(vol(s.logs))}<Txt v="mono" size={11}> {w.tonsU}</Txt></Txt>
              </Tap>
            );
          })}
        </In>
      </Page>
      <HardSheet open={!!open} onClose={() => { setOpen(null); setConfirm(false); }} title={open ? `${tx(dayOf(open.day).label)} · ${tx(dayOf(open.day).hero)}` : ""}>
        {open && (confirm ? (
          <View style={{ padding: 20, gap: 12 }}>
            <Txt v="body" color={C.dim}>{tx(S.deleteBody)}</Txt>
            <Btn title={tx(S.deleteSession)} kind="hot" onPress={() => { onDelete(open.id); setOpen(null); setConfirm(false); }} />
            <Btn title={tx(S.keepIt)} kind="line" onPress={() => setConfirm(false)} />
          </View>
        ) : (
          <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 4, gap: 12 }}>
            <Txt v="mono">{fmtT(open.at, { weekday: "long", hour: "numeric", minute: "2-digit" })} · {tx(S.minutes, { n: Math.max(1, Math.round(open.secs / 60)) })} · {w.tons(vol(open.logs))}</Txt>
            {byEx(open).map(({ ex, sets }) => (
              <View key={ex} style={{ borderTopWidth: 1, borderTopColor: C.line, paddingTop: 10, gap: 4 }}>
                <Txt v="title" size={20}>{exName(ex)}</Txt>
                {sets.map((l, i) => (
                  <View key={i} style={st.row}>
                    <Txt v="mono">{tx(S.set)} {i + 1}</Txt>
                    <Txt v="mono" color={C.ink}>{num(l.reps)} {repWord(ex)}{l.kg ? ` ${iso(`× ${w.fmt(l.kg)}`)}` : ""}</Txt>
                  </View>
                ))}
              </View>
            ))}
            <Btn title={tx(S.deleteSession)} icon={Trash} kind="line" onPress={() => setConfirm(true)} />
          </ScrollView>
        ))}
      </HardSheet>
    </View>
  );
}

/* ------------------------------------------------------------------ you */
function You({ name, setName, unit, setUnit, goal, setGoal, prefs, setPrefs, onReset }: {
  name: string; setName: (v: string) => void; unit: "kg" | "lb"; setUnit: (u: "kg" | "lb") => void; goal: number; setGoal: (n: number) => void;
  prefs: Prefs; setPrefs: (p: Prefs) => void; onReset: () => void;
}) {
  const { tx, num, flip } = useI18n();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [goalOpen, setGoalOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (k: keyof Prefs) => (v: boolean) => setPrefs({ ...prefs, [k]: v });
  const nameFit = useFit(name, 64, 120, 0.5);
  return (
    <View style={{ flex: 1 }}>
      <Page>
        <In i={0} style={[st.block, { padding: 18, gap: 6, overflow: "hidden" }]}>
          <Grid step={28} />
          <View style={st.row}>
            <Txt v="label" color={C.volt}>{tx(S.athlete)}</Txt>
            <Tap onPress={() => setEditing(true)} accessibilityRole="button" accessibilityLabel={tx(S.editName)} style={st.edit}>
              <PenLine size={15} color={C.ink} /><Txt v="label" color={C.ink}>{tx(KIT.edit)}</Txt>
            </Tap>
          </View>
          <Txt v="num" size={nameFit} style={{ textTransform: "uppercase" }} numberOfLines={1}>{name}</Txt>
          <Txt v="mono">{tx(PROGRAMS[0].name)} · {tx(S.weekOf, { i: PROGRAMS[0].week[0], n: PROGRAMS[0].week[1] })}</Txt>
        </In>

        <In i={1} style={{ gap: 8, marginTop: 8 }}>
          <Head label={tx(S.training)} />
          <View style={st.group}>
            <SetRow label={tx(S.unit)}>
              <Segs<"kg" | "lb"> label={tx(S.unit)} value={unit} onChange={(u) => { setUnit(u); toast(tx(u === "kg" ? S.kgShown : S.lbShown)); }}
                items={[{ key: "kg", label: tx(U.kg) }, { key: "lb", label: tx(U.lb) }]} />
            </SetRow>
            <Tap onPress={() => setGoalOpen(true)} haptics="select" scaleTo={0.99} accessibilityRole="button" accessibilityLabel={`${tx(S.goal)}, ${tx(S.goalN, { n: goal })}`}>
              <SetRow label={tx(S.goal)}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Txt v="num" size={26} color={C.volt}>{num(goal)}</Txt>
                  <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={C.dim} /></View>
                </View>
              </SetRow>
            </Tap>
            <SetRow label={tx(S.autoRest)} sub={tx(S.autoRestSub)}><Toggle value={prefs.autoRest} onChange={toggle("autoRest")} label={tx(S.autoRest)} /></SetRow>
            <SetRow label={tx(S.buzz)}><Toggle value={prefs.buzz} onChange={toggle("buzz")} label={tx(S.buzz)} /></SetRow>
            <SetRow label={tx(S.reminders)} sub={tx(S.remindersSub)} last><Toggle value={prefs.reminders} onChange={toggle("reminders")} label={tx(S.reminders)} /></SetRow>
          </View>
        </In>

        <In i={2} style={{ gap: 8, marginTop: 8 }}>
          <Head label={tx(S.general)} />
          <View style={st.group}><LanguageRow last /></View>
        </In>

        <In i={3} style={{ gap: 8, marginTop: 8 }}>
          <Head label={tx(S.data)} />
          <View style={st.group}>
            <Tap onPress={() => setConfirmReset(true)} haptics="select" scaleTo={0.99} accessibilityRole="button" accessibilityLabel={tx(S.reset)}>
              <SetRow label={tx(S.reset)} danger last><View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={C.hot} /></View></SetRow>
            </Tap>
          </View>
          <Txt v="small">{tx(S.dataFooter)}</Txt>
        </In>
        <Txt v="mono" style={{ textAlign: "center", marginTop: 8 }}>{tx(S.version)} · {tx(KIT.example)}</Txt>
      </Page>
      <FieldSheet open={editing} onClose={() => setEditing(false)} title={tx(S.yourName)} label={tx(S.fullName)} initial={name} saveLabel={tx(KIT.save)} onSave={(v) => { setName(v); toast(tx(S.nameUpdated)); }} />
      <HardSheet open={goalOpen} onClose={() => setGoalOpen(false)} title={tx(S.goal)}>
        <View style={{ padding: 20, gap: 14 }}>
          <Txt v="body" color={C.dim}>{tx(S.goalQ)}</Txt>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {[2, 3, 4, 5, 6].map((n) => {
              const on = goal === n;
              return (
                <Tap key={n} haptics="select" onPress={() => { setGoal(n); setGoalOpen(false); toast(tx(S.goalSet, { n })); }} accessibilityRole="radio" accessibilityState={{ selected: on }} aria-checked={on} accessibilityLabel={tx(S.goalN, { n })}
                  style={{ flex: 1, height: 72, borderWidth: 1, borderColor: on ? C.volt : C.line, backgroundColor: on ? C.volt : C.panel, alignItems: "center", justifyContent: "center" }}>
                  <Txt v="num" size={40} color={on ? C.bg : C.ink}>{num(n)}</Txt>
                </Tap>
              );
            })}
          </View>
        </View>
      </HardSheet>
      <HardSheet open={confirmReset} onClose={() => setConfirmReset(false)} title={tx(S.resetQ)}>
        <View style={{ padding: 20, gap: 12 }}>
          <Txt v="body" color={C.dim}>{tx(S.resetBody)}</Txt>
          <Btn title={tx(S.resetAll)} kind="hot" onPress={() => { setConfirmReset(false); onReset(); }} />
          <Btn title={tx(S.keepData)} kind="line" onPress={() => setConfirmReset(false)} />
        </View>
      </HardSheet>
    </View>
  );
}

function SetRow({ label, sub, children, last, danger }: { label: string; sub?: string; children?: ReactNode; last?: boolean; danger?: boolean }) {
  return (
    <View style={[st.setRow, !last && { borderBottomWidth: 1, borderBottomColor: C.line }]}>
      <View style={{ flex: 1, gap: 1 }}>
        <Txt v="h" size={15} color={danger ? C.hot : C.ink}>{label}</Txt>
        {sub ? <Txt v="small" size={12.5}>{sub}</Txt> : null}
      </View>
      {children}
    </View>
  );
}

const st = StyleSheet.create({
  pad: { padding: 20, gap: 12, paddingBottom: 40, maxWidth: 560, width: "100%", alignSelf: "center" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  streak: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, height: 38, borderWidth: 1, borderColor: C.line },
  resume: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, backgroundColor: C.panel, borderStartWidth: 3, borderStartColor: C.volt, minHeight: 64 },
  hero: { backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, overflow: "hidden" },
  bigNums: { flexDirection: "row", borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.line, marginTop: 6 },
  bigCell: { flex: 1, paddingHorizontal: 14, paddingVertical: 10, gap: 0 },
  exRow: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 44 },
  tile: { backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, padding: 14, gap: 8, minHeight: 112, justifyContent: "space-between" },
  block: { backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  pick: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, minHeight: 88 },
  hud: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 10, gap: 8, borderBottomWidth: 1, borderBottomColor: C.line, backgroundColor: C.bg, maxWidth: 560, width: "100%", alignSelf: "center" },
  exTab: { paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: C.line, gap: 2, minWidth: 104, maxWidth: 170 },
  set: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 10, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: C.line, borderStartWidth: 3, borderStartColor: "transparent" },
  setCur: { backgroundColor: C.panel, borderStartColor: C.volt },
  step: { width: 34, height: 42, borderWidth: 1, borderColor: C.line, alignItems: "center", justifyContent: "center" },
  check: { width: 52, height: 52, borderWidth: 1.5, borderColor: C.line, alignItems: "center", justifyContent: "center" },
  histRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.line, minHeight: 64 },
  edit: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 40, paddingHorizontal: 12, borderWidth: 1, borderColor: C.line },
  group: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.line, backgroundColor: C.panel },
  setRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, minHeight: 60, paddingVertical: 10 },
});

