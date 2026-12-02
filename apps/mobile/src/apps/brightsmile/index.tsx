import { BellRing, CalendarCheck2, CalendarPlus, Check, ChevronLeft, ChevronRight, Clock, Globe, House, MapPin, MessageCircle, Navigation, Phone, Receipt, RefreshCw, ShieldCheck, Siren, FaceSlightlySmiling, Sparkles, Stethoscope, Sun, Moon, User, type LucideIcon } from "@/kit/icons";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import { useI18n, type Tx } from "@/kit/i18n";
import { haptic, Rise, Scene, Tap } from "@/kit/motion";
import { LanguageRow, Row, TextSheet, ToggleRow } from "@/kit/settings";
import { uid, usePref, useStore } from "@/kit/store";
import { ConceptPill, Screen, Sheet, useToast } from "@/kit/ui";
import { CLINIC, DENTISTS, PAST, S, SERVICES, TIMES, toothInfo, toothName, type ServiceId, type ToothStatus } from "@/looks/brightsmile/data";
import { CalmIntro } from "@/looks/brightsmile/intro";
import { Avatar, B, Card, CareItem, DateLeaf, Dir, FloatNav, Gauge, IconDisc, Pill, Steps, ToothChart, ToothMark, Txt } from "@/looks/brightsmile/ui";

const ICON: Record<ServiceId, LucideIcon> = { checkup: Stethoscope, whitening: Sparkles, aligners: ShieldCheck, emergency: Siren };
type Appt = { id: string; service: string; dentist: string; date: string; time: string; note?: string };
type Tab = "home" | "smile" | "book" | "visits" | "you";
type Prefill = { service: string; dentist?: string; replace?: string };
type Prefs = { dayBefore: boolean; trays: boolean; recall: boolean };
type Insurance = { provider: string; member: string } | null;
const PREFS: Prefs = { dayBefore: true, trays: true, recall: true };
const SCORE = 86;
const TRAY = 6;
const TRAYS = 18;

const d = (iso: string) => new Date(iso + "T12:00:00");
const daysUntil = (iso: string) => Math.max(0, Math.round((+d(iso) - Date.now()) / 864e5));
const svcOf = (id: string) => SERVICES.find((x) => x.id === id);
const docOf = (id: string) => DENTISTS.find((x) => x.id === id);

/** Dates, prices and phone numbers in the current language. */
function useFmt() {
  const { tx, num, locale, lang, rtl } = useI18n();
  return useMemo(() => {
    const fmt = (iso: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) => d(iso).toLocaleDateString(locale, { ...o, numberingSystem: "latn" });
    const price = (p: number | null) => (p == null ? tx(S.included) : lang === "en" ? `$${num(p)}` : `${num(p)} $`);
    const iso = (s: string) => (rtl ? `⁦${s}⁩` : s);
    const mins = (n: number) => tx(S.minutes, { n: num(n) });
    const long = (date: string) => fmt(date, { weekday: "long", month: "long", day: "numeric" });
    return { tx, num, fmt, price, iso, mins, long };
  }, [tx, num, locale, lang, rtl]);
}

export default function Brightsmile() {
  const toast = useToast();
  const f = useFmt();
  const { tx } = f;
  const [tab, setTab] = useState<Tab>("home");
  const [appts, setAppts] = useStore<Appt[]>("brightsmile", []);
  const [care, setCare] = useStore<string[]>("brightsmile-care", []);
  const [name, setName] = usePref("brightsmile:name", "Jordan Mills");
  const [prefs, setPrefs] = usePref<Prefs>("brightsmile:prefs", PREFS);
  const [insurance, setInsurance] = usePref<Insurance>("brightsmile:insurance", null);
  const [onboarded, setOnboarded, ready] = usePref("brightsmile:onboarded", false);
  const [prefill, setPrefill] = useState<Prefill | null>(null);
  const upcoming = useMemo(() => [...appts].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), [appts]);
  const reschedule = (a: Appt) => { setPrefill({ service: a.service, dentist: a.dentist, replace: a.id }); setTab("book"); };

  if (!ready) return <Screen style={{ backgroundColor: B.bg }}><View /></Screen>;
  if (!onboarded) {
    return (
      <Dir>
        <CalmIntro onDone={() => setOnboarded(true)} cta={tx(S.obCta)} slides={[
          { title: tx(S.ob1t), body: tx(S.ob1b), art: <View style={{ alignItems: "center", gap: 14 }}><DateLeaf month={f.fmt(new Date().toISOString().slice(0, 10), { month: "short" })} day={String(new Date().getDate())} size={1.5} /></View> },
          { title: tx(S.ob2t), body: tx(S.ob2b), art: <ToothMark size={120} /> },
          { title: tx(S.ob3t), body: tx(S.ob3b), art: <BellRing size={96} color={B.tealDeep} strokeWidth={1.2} /> },
        ]} />
      </Dir>
    );
  }

  return (
    <Dir>
      <Screen style={{ backgroundColor: B.bg }}>
        <Scene k={tab} order={["home", "smile", "book", "visits", "you"] as const}>
          {tab === "home" && <Home name={name} next={upcoming[0]} go={setTab} care={care} setCare={setCare} trays={prefs.trays} onReschedule={reschedule}
            onBookService={(service) => { setPrefill({ service }); setTab("book"); }} />}
          {tab === "smile" && <SmileTab />}
          {tab === "book" && <Book key={(prefill?.replace ?? "") + (prefill?.service ?? "new")} appts={appts} prefill={prefill} remind={prefs.dayBefore}
            onBooked={(a) => { setAppts((x) => [...x.filter((y) => y.id !== prefill?.replace), a]); }} onDone={() => { setPrefill(null); setTab("visits"); }} />}
          {tab === "visits" && <Visits list={upcoming} onCancel={(id) => { setAppts((x) => x.filter((a) => a.id !== id)); toast(tx(S.cancelled)); }} onBook={() => setTab("book")} onReschedule={reschedule} />}
          {tab === "you" && (
            <You name={name} onName={setName} prefs={prefs} setPrefs={setPrefs} insurance={insurance} setInsurance={setInsurance}
              onReset={() => { setAppts([]); setCare([]); setPrefs(PREFS); setInsurance(null); setName("Jordan Mills"); toast(tx(S.resetDone)); setTab("home"); }} />
          )}
        </Scene>
        <FloatNav<Tab> value={tab} onChange={(k) => { if (k !== "book") setPrefill(null); setTab(k); }}
          book={{ key: "book", label: tx(S.navBook), icon: CalendarPlus }}
          tabs={[
            { key: "home", label: tx(S.navHome), icon: House },
            { key: "smile", label: tx(S.navSmile), icon: FaceSlightlySmiling },
            { key: "visits", label: tx(S.navVisits), icon: CalendarCheck2, badge: appts.length || undefined, a11y: appts.length ? tx(S.visitsN, { n: f.num(appts.length) }) : undefined },
            { key: "you", label: tx(S.navYou), icon: User },
          ]} />
      </Screen>
    </Dir>
  );
}

/* ------------------------------------------------------------------ home */
function Home({ name, next, go, care, setCare, trays, onReschedule, onBookService }: {
  name: string; next?: Appt; go: (t: Tab) => void; care: string[]; setCare: (f: (c: string[]) => string[]) => void; trays: boolean; onReschedule: (a: Appt) => void; onBookService: (s: ServiceId) => void;
}) {
  const f = useFmt();
  const { tx, num } = f;
  const { flip } = useI18n();
  const toast = useToast();
  const doc = next && docOf(next.dentist);
  const svc = next && svcOf(next.service);
  const h = new Date().getHours();
  const first = name.split(" ")[0];
  const initials = name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?";
  const items: { id: string; icon: LucideIcon; title: Tx; sub: Tx }[] = [
    { id: "am", icon: Sun, title: S.careBrushAm, sub: S.careBrushAmSub },
    { id: "floss", icon: Sparkles, title: S.careFloss, sub: S.careFlossSub },
    ...(trays ? [{ id: "tray", icon: ShieldCheck, title: S.careTray, sub: S.careTraySub }] : []),
    { id: "pm", icon: Moon, title: S.careBrushPm, sub: S.careBrushPmSub },
  ];
  const done = items.filter((x) => care.includes(x.id)).length;
  const until = next ? daysUntil(next.date) : 0;
  return (
    <ScrollView contentContainerStyle={st.pad}>
      <Rise i={0} style={st.row}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 1 }}>
          <ToothMark size={26} />
          <Txt v="head" style={{ letterSpacing: -0.3 }}>Brightsmile</Txt>
        </View>
        <Tap onPress={() => go("you")} accessibilityRole="button" accessibilityLabel={tx(S.profile)}><Avatar initials={initials} tint={B.sand} size={44} /></Tap>
      </Rise>
      <Rise i={1} style={{ gap: 10, marginTop: 4 }}>
        <ConceptPill />
        <Txt v="small">{f.fmt(new Date().toISOString().slice(0, 10), { weekday: "long", month: "long", day: "numeric" })}</Txt>
        <Txt v="display" accessibilityRole="header">{tx(h < 12 ? S.morning : h < 18 ? S.afternoon : S.evening, { name: first })}</Txt>
      </Rise>

      <Rise i={2}>
        {next && doc && svc ? (
          <Card style={{ gap: 18 }}>
            <View style={st.row}>
              <Txt v="label">{tx(S.nextVisit)}</Txt>
              <View style={st.chip}><Txt v="label" color={B.tealDeep}>{until === 0 ? tx(S.today) : until === 1 ? tx(S.tomorrow) : tx(S.inDays, { n: num(until) })}</Txt></View>
            </View>
            <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
              <DateLeaf month={f.fmt(next.date, { month: "short" })} day={num(d(next.date).getDate())} weekday={f.fmt(next.date, { weekday: "short" })} />
              <View style={{ flex: 1, gap: 4 }}>
                <Txt v="title">{tx(svc.name)}</Txt>
                <View style={st.meta}><Clock size={14} color={B.muted} strokeWidth={1.8} /><Txt v="small">{tx(S.atTime, { day: f.fmt(next.date, { weekday: "long" }), time: next.time })}</Txt></View>
                <View style={[st.meta, { marginTop: 2 }]}><Avatar initials={doc.initials} tint={doc.tint} size={22} /><Txt v="small" color={B.ink}>{tx(doc.name)}</Txt></View>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
              <Pill small kind="sand" icon={CalendarPlus} title={tx(S.addCal)} onPress={() => toast(tx(S.addedCal))} style={{ flexGrow: 1 }} />
              <Pill small kind="line" icon={Clock} title={tx(S.reschedule)} onPress={() => onReschedule(next)} style={{ flexGrow: 1 }} />
            </View>
          </Card>
        ) : (
          <Card tone="teal" style={{ gap: 10 }}>
            <View style={st.row}>
              <Txt v="label" color={B.tealDeep}>{tx(S.recallDue)}</Txt>
              <ToothMark size={30} />
            </View>
            <Txt v="title" style={{ fontSize: 22, lineHeight: 29 }}>{tx(S.recallTitle)}</Txt>
            <Txt v="body" color={B.muted}>{tx(S.recallBody, { date: f.fmt(PAST[0].date, { month: "long", day: "numeric" }) })}</Txt>
            <Pill title={tx(S.bookNow)} onPress={() => go("book")} style={{ alignSelf: "flex-start", marginTop: 6 }} />
          </Card>
        )}
      </Rise>

      <Rise i={3}>
        <Card style={{ paddingVertical: 8 }}>
          <View style={[st.row, { paddingTop: 10, paddingBottom: 6 }]}>
            <Txt v="head" accessibilityRole="header">{tx(S.careToday)}</Txt>
            <Txt v="label" color={done === items.length ? B.tealDeep : B.muted}>{tx(S.careDone, { n: num(done), m: num(items.length) })}</Txt>
          </View>
          <Steps n={items.length} done={done} height={4} />
          {items.map((it, i) => {
            const on = care.includes(it.id);
            return <CareItem key={it.id} icon={it.icon} title={tx(it.title)} sub={tx(it.sub)} done={on} last={i === items.length - 1} label={tx(S.careMark, { item: tx(it.title) })}
              onToggle={() => setCare((c) => (on ? c.filter((x) => x !== it.id) : [...c, it.id]))} />;
          })}
          {done === items.length && <Animated.View entering={FadeIn}><Txt v="small" color={B.tealDeep} style={{ paddingBottom: 8 }}>{tx(S.careAll)}</Txt></Animated.View>}
        </Card>
      </Rise>

      <Rise i={4} style={{ gap: 4, marginTop: 8 }}>
        <Txt v="title" accessibilityRole="header">{tx(S.bookTitle)}</Txt>
        <Txt v="small">{tx(S.bookSub)}</Txt>
      </Rise>
      <Rise i={5}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 20, paddingVertical: 4 }} style={{ marginHorizontal: -20 }}>
          {SERVICES.map((s) => {
            const Icon = ICON[s.id];
            return (
              <Tap key={s.id} onPress={() => onBookService(s.id)} accessibilityRole="button" accessibilityLabel={tx(S.choose, { name: tx(s.name), note: tx(s.note), mins: f.mins(s.mins), price: f.price(s.price) })}
                style={[st.svcTile, s.id === "emergency" && { backgroundColor: B.coralSoft, borderColor: B.coralSoft }]}>
                <IconDisc icon={Icon} tone={s.id === "emergency" ? "coral" : "teal"} size={40} />
                <View style={{ gap: 2 }}>
                  <Txt v="head" style={{ fontSize: 15 }} numberOfLines={2}>{tx(s.name)}</Txt>
                  <Txt v="small" style={{ fontSize: 12.5 }}>{f.mins(s.mins)} · {f.price(s.price)}</Txt>
                </View>
              </Tap>
            );
          })}
        </ScrollView>
      </Rise>

      <Rise i={6}>
        <Tap onPress={() => go("smile")} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={tx(S.openSmile)}>
          <Card style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
            <View style={{ alignItems: "center" }}>
              <Gauge value={SCORE} size={110} label={tx(S.scoreLabel, { n: num(SCORE) })} />
              <Txt v="label" style={{ marginTop: 2 }}>{tx(S.smileScore)}</Txt>
            </View>
            <View style={{ flex: 1, gap: 8 }}>
              <Txt v="head">{tx(S.smileCard)}</Txt>
              <Txt v="small">{tx(S.upFour)}</Txt>
              <Txt v="small" color={B.ink}>{tx(S.trayOf, { n: num(TRAY), m: num(TRAYS) })}</Txt>
              <Steps n={TRAYS} done={TRAY - 1} current={TRAY - 1} height={5} gap={2} />
            </View>
            <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={B.faint} /></View>
          </Card>
        </Tap>
      </Rise>

      <Rise i={7} style={{ gap: 4, marginTop: 8 }}><Txt v="title" accessibilityRole="header">{tx(S.needHelp)}</Txt></Rise>
      <Rise i={8}>
        <Card pad={6}>
          {[
            { icon: Siren, tone: "coral" as const, label: tx(S.emergency), sub: tx(S.emergencySub), on: () => toast(tx(S.calling, { phone: f.iso(CLINIC.phone) })) },
            { icon: MessageCircle, tone: "teal" as const, label: tx(S.message), sub: tx(S.messageSub), on: () => toast(tx(S.messageSent)) },
            { icon: Receipt, tone: "sand" as const, label: tx(S.invoices), sub: tx(S.invoicesSub), on: () => go("visits") },
          ].map((a, i) => (
            <Tap key={i} onPress={a.on} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={a.label} style={[st.helpRow, i < 2 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: B.line }]}>
              <IconDisc icon={a.icon} tone={a.tone} size={40} />
              <View style={{ flex: 1 }}><Txt v="medium" color={a.tone === "coral" ? B.coralText : B.ink}>{a.label}</Txt><Txt v="small" style={{ fontSize: 12.5 }}>{a.sub}</Txt></View>
              <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={B.faint} /></View>
            </Tap>
          ))}
        </Card>
      </Rise>

      <Rise i={9}>
        <Card tone="sand" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <IconDisc icon={MapPin} tone="teal" size={40} />
          <View style={{ flex: 1 }}>
            <Txt v="medium">{f.iso(CLINIC.address)}</Txt>
            <Txt v="small" style={{ fontSize: 12.5 }}>{tx(S.openToday)}</Txt>
          </View>
          <Tap onPress={() => toast(tx(S.calling, { phone: f.iso(CLINIC.phone) }))} accessibilityRole="button" accessibilityLabel={tx(S.callDesk)} style={st.roundBtn}><Phone size={18} color={B.tealDeep} strokeWidth={1.8} /></Tap>
        </Card>
      </Rise>
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ smile */
function SmileTab() {
  const f = useFmt();
  const { tx, num } = f;
  const toast = useToast();
  const [tooth, setTooth] = useState<number | null>(null);
  const statusTx: Record<ToothStatus, Tx> = { healthy: S.sHealthy, treated: S.sTreated, watch: S.sWatch, removed: S.sRemoved };
  const info = tooth ? toothInfo(tooth) : null;
  const nextTray = new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10);
  const legend: { s: ToothStatus; fill: string; stroke: string; dash?: boolean }[] = [
    { s: "healthy", fill: B.card, stroke: "#9aa5ad" }, { s: "treated", fill: B.tealSoft, stroke: B.teal },
    { s: "watch", fill: B.coralSoft, stroke: B.coral }, { s: "removed", fill: "transparent", stroke: B.sand2, dash: true },
  ];
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.pad}>
        <Rise i={0} style={{ gap: 4 }}>
          <Txt v="display" accessibilityRole="header">{tx(S.smileTitle)}</Txt>
          <Txt v="small">{tx(S.smileSub, { date: f.fmt(PAST[0].date, { month: "long", day: "numeric", year: "numeric" }) })}</Txt>
        </Rise>
        <Rise i={1}>
          <Card style={{ alignItems: "center", gap: 8, paddingTop: 22 }}>
            <Gauge value={SCORE} size={230} label={tx(S.scoreLabel, { n: num(SCORE) })} />
            <Txt v="label">{tx(S.smileScore)} · {tx(S.ofHundred)}</Txt>
            <View style={[st.chip, { marginTop: 2 }]}><Txt v="label" color={B.tealDeep}>{tx(S.upFour)}</Txt></View>
            <View style={{ flexDirection: "row", alignSelf: "stretch", marginTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: B.line, paddingTop: 14 }}>
              {[[S.gums, S.gumsV], [S.plaque, S.plaqueV], [S.cavities, S.cavitiesV]].map(([k, v], i) => (
                <View key={i} style={[{ flex: 1, alignItems: "center", gap: 2 }, i > 0 && { borderStartWidth: StyleSheet.hairlineWidth, borderStartColor: B.line }]}>
                  <Txt v="small" style={{ fontSize: 12.5 }}>{tx(k)}</Txt>
                  <Txt v="head" color={B.tealDeep}>{tx(v)}</Txt>
                </View>
              ))}
            </View>
          </Card>
        </Rise>

        <Rise i={2}>
          <Card style={{ gap: 12 }}>
            <View style={{ gap: 2 }}>
              <Txt v="title" accessibilityRole="header">{tx(S.chart)}</Txt>
              <Txt v="small">{tx(S.chartHint)}</Txt>
            </View>
            <ToothChart selected={tooth} onPick={setTooth}
              axis={{ upper: tx(S.upper), lower: tx(S.lower), right: tx(S.right), left: tx(S.left) }}
              labelOf={(n) => tx(S.toothLabel, { n: num(n), name: tx(toothName(n)), status: tx(statusTx[toothInfo(n).status]) })} />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
              {legend.map((l) => (
                <View key={l.s} style={st.meta}>
                  <View style={{ width: 14, height: 14, borderRadius: 5, backgroundColor: l.fill, borderWidth: 1.5, borderColor: l.stroke, borderStyle: l.dash ? "dashed" : "solid" }} />
                  <Txt v="small" style={{ fontSize: 12.5 }}>{tx(statusTx[l.s])}</Txt>
                </View>
              ))}
            </View>
          </Card>
        </Rise>

        <Rise i={3}>
          <Card style={{ gap: 12 }}>
            <View style={st.row}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flexShrink: 1 }}>
                <IconDisc icon={ShieldCheck} size={40} />
                <Txt v="head">{tx(S.alignerPlan)}</Txt>
              </View>
              <Txt v="label" color={B.tealDeep}>{tx(S.trayOf, { n: num(TRAY), m: num(TRAYS) })}</Txt>
            </View>
            <View accessible accessibilityLabel={tx(S.traysLabel, { n: num(TRAY), m: num(TRAYS) })}><Steps n={TRAYS} done={TRAY - 1} current={TRAY - 1} height={8} gap={3} /></View>
            <Txt v="small">{tx(S.trayNext, { date: f.fmt(nextTray, { weekday: "long", month: "long", day: "numeric" }) })}</Txt>
            <Txt v="small">{tx(S.nextTrays)}</Txt>
          </Card>
        </Rise>
      </ScrollView>

      <Sheet open={tooth != null} onClose={() => setTooth(null)} title={tooth ? tx(toothName(tooth)) : undefined}>
        {tooth != null && info && (
          <View style={st.sheetPad}>
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <View style={[st.chip, { backgroundColor: B.sand }]}><Txt v="label" color={B.ink}>{tx(S.toothNo, { n: num(tooth) })}</Txt></View>
              <View style={[st.chip, info.status === "watch" && { backgroundColor: B.coralSoft }, info.status === "removed" && { backgroundColor: B.sand }]}>
                <Txt v="label" color={info.status === "watch" ? B.coralText : info.status === "removed" ? B.muted : B.tealDeep}>{tx(statusTx[info.status])}</Txt>
              </View>
            </View>
            <Txt v="label" style={{ marginTop: 6 }}>{tx(S.history)}</Txt>
            <View style={{ gap: 0 }}>
              {info.events.map((e, i) => (
                <View key={i} style={{ flexDirection: "row", gap: 12 }}>
                  <View style={{ alignItems: "center", width: 12 }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, marginTop: 6, backgroundColor: i === 0 ? B.teal : B.sand2 }} />
                    {i < info.events.length - 1 && <View style={{ flex: 1, width: 1.5, backgroundColor: B.line }} />}
                  </View>
                  <View style={{ flex: 1, paddingBottom: 14 }}>
                    <Txt v="medium">{tx(e.what)}</Txt>
                    <Txt v="small" style={{ fontSize: 12.5 }}>{f.fmt(e.date, { month: "long", day: "numeric", year: "numeric" })}</Txt>
                  </View>
                </View>
              ))}
            </View>
            <Card tone={info.status === "watch" ? "sand" : "teal"} pad={14} style={{ gap: 4 }}>
              <Txt v="label" color={info.status === "watch" ? B.coralText : B.tealDeep}>{tx(S.nextCare)}</Txt>
              <Txt v="body">{tx(info.next)}</Txt>
            </Card>
            <Pill kind="line" icon={MessageCircle} title={tx(S.askAbout)} onPress={() => { setTooth(null); toast(tx(S.askSent)); }} />
          </View>
        )}
      </Sheet>
    </View>
  );
}

/* ------------------------------------------------------------------ book */
function Book({ appts, prefill, remind, onBooked, onDone }: { appts: Appt[]; prefill: Prefill | null; remind: boolean; onBooked: (a: Appt) => void; onDone: () => void }) {
  const f = useFmt();
  const { tx, num } = f;
  const { flip, rtl } = useI18n();
  const [step, setStep] = useState(prefill?.dentist ? 2 : prefill?.service ? 1 : 0);
  const [svc, setSvc] = useState<string | undefined>(prefill?.service);
  const [doc, setDoc] = useState<string | undefined>(prefill?.dentist);
  const [day, setDay] = useState<string>();
  const [time, setTime] = useState<string>();
  const [note, setNote] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState<Appt | null>(null);
  const days = useMemo(() => {
    const out: string[] = [];
    const x = new Date();
    while (out.length < 12) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0) out.push(x.toISOString().slice(0, 10)); }
    return out;
  }, []);
  const sat = day ? d(day).getDay() === 6 : false;
  const taken = (dd: string, tt: string) => (dd.charCodeAt(9) + tt.charCodeAt(1) + (doc?.length ?? 0)) % 3 === 0 || appts.some((a) => a.id !== prefill?.replace && a.date === dd && a.time === tt && a.dentist === doc);
  const titles = [tx(S.t0), tx(S.t1), prefill?.replace ? tx(S.t2r) : tx(S.t2)];
  const slots = TIMES.filter((x) => !sat || (x >= "09:00" && x <= "12:15"));
  const groups = [{ label: tx(S.morningSlots), list: slots.filter((x) => x < "12:00") }, { label: tx(S.afternoonSlots), list: slots.filter((x) => x >= "12:00") }].filter((g) => g.list.length);
  const S0 = svc ? svcOf(svc) : undefined;
  const D0 = doc ? docOf(doc) : undefined;

  function reset() { setStep(0); setSvc(undefined); setDoc(undefined); setDay(undefined); setTime(undefined); setNote(""); setDone(null); }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.pad}>
        <View style={[st.row, { minHeight: 44 }]}>
          {step > 0 ? (
            <Tap onPress={() => setStep(step - 1)} style={st.roundBtn} accessibilityRole="button" accessibilityLabel={tx(S.back)}>
              <View style={{ transform: [{ scaleX: flip }] }}><ChevronLeft size={20} color={B.ink} /></View>
            </Tap>
          ) : <View style={{ width: 44 }} />}
          <Txt v="label">{tx(S.stepOf, { i: num(step + 1) })}</Txt>
          <View style={{ width: 44 }} />
        </View>
        <View style={{ gap: 8 }}>
          <Steps n={3} done={step} current={step} height={4} gap={6} />
          <Txt v="small" style={{ fontSize: 12, textAlign: "center" }}>{tx(S.stepNames)}</Txt>
        </View>
        <Animated.View key={step} entering={FadeIn.duration(220)} style={{ gap: 10 }}>
          <Txt v="display" accessibilityRole="header" style={{ marginVertical: 8 }}>{titles[step]}</Txt>
          {step === 0 && SERVICES.map((x, i) => {
            const Icon = ICON[x.id];
            return (
              <Rise key={x.id} i={i}>
                <Tap onPress={() => { setSvc(x.id); setStep(1); }} accessibilityRole="button" accessibilityLabel={tx(S.choose, { name: tx(x.name), note: tx(x.note), mins: f.mins(x.mins), price: f.price(x.price) })}
                  style={[st.opt, svc === x.id && { borderColor: B.teal }]}>
                  <IconDisc icon={Icon} tone={x.id === "emergency" ? "coral" : "teal"} size={46} />
                  <View style={{ flex: 1, gap: 2 }}><Txt v="head">{tx(x.name)}</Txt><Txt v="small">{tx(x.note)} · {f.mins(x.mins)}</Txt></View>
                  <Txt v="head" color={B.tealDeep}>{f.price(x.price)}</Txt>
                </Tap>
              </Rise>
            );
          })}
          {step === 1 && DENTISTS.map((x, i) => (
            <Rise key={x.id} i={i}>
              <Tap onPress={() => { setDoc(x.id); setStep(2); }} accessibilityRole="button" accessibilityLabel={`${tx(x.name)}, ${tx(x.role)}`} style={[st.opt, doc === x.id && { borderColor: B.teal }]}>
                <Avatar initials={x.initials} tint={x.tint} size={52} />
                <View style={{ flex: 1, gap: 2 }}><Txt v="head">{tx(x.name)}</Txt><Txt v="small">{tx(x.role)}</Txt></View>
                <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={B.faint} /></View>
              </Tap>
            </Rise>
          ))}
          {step === 2 && (
            <>
              {(S0 || D0) && (
                <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
                  {S0 && <View style={[st.chip, { backgroundColor: B.sand }]}><Txt v="label" color={B.ink}>{tx(S0.name)}</Txt></View>}
                  {D0 && <View style={[st.chip, { backgroundColor: B.sand }]}><Txt v="label" color={B.ink}>{tx(D0.name)}</Txt></View>}
                </View>
              )}
              <Txt v="label" style={{ marginTop: 6 }}>{f.fmt(day ?? days[0], { month: "long", year: "numeric" })}</Txt>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 6 }} style={{ marginHorizontal: -20 }}>
                {days.map((x) => {
                  const on = x === day;
                  return (
                    <Tap key={x} haptics="select" onPress={() => { setDay(x); setTime(undefined); }} accessibilityRole="button" accessibilityLabel={f.long(x)} accessibilityState={{ selected: on }} aria-selected={on}
                      style={[st.day, on && { backgroundColor: B.tealDeep, borderColor: B.tealDeep }]}>
                      <Txt v="label" color={on ? "rgba(255,255,255,.85)" : B.muted} style={{ fontSize: 11.5 }} numberOfLines={1}>{f.fmt(x, { weekday: "short" })}</Txt>
                      <Txt v="title" color={on ? "#fff" : B.ink} style={{ fontSize: 21, lineHeight: rtl ? 30 : 26 }}>{num(d(x).getDate())}</Txt>
                      <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: on ? "#fff" : d(x).getDay() === 6 ? B.sand2 : B.teal }} />
                    </Tap>
                  );
                })}
              </ScrollView>
              {day ? (
                <Animated.View entering={FadeIn} style={{ gap: 14, marginTop: 4 }}>
                  {sat && <Txt v="small">{tx(S.satHours)}</Txt>}
                  {groups.map((g) => (
                    <View key={g.label} style={{ gap: 8 }}>
                      <Txt v="label">{g.label}</Txt>
                      <View style={st.times}>
                        {g.list.map((x) => {
                          const busy = taken(day, x);
                          const on = x === time;
                          return (
                            <Tap key={x} disabled={busy} haptics="select" onPress={() => setTime(x)} accessibilityRole="button" accessibilityLabel={busy ? tx(S.unavailable, { t: x }) : x} accessibilityState={{ selected: on, disabled: busy }} aria-selected={on}
                              style={[st.time, on && { backgroundColor: B.tealDeep, borderColor: B.tealDeep }, busy && { backgroundColor: B.sand, borderColor: B.sand }]}>
                              <Txt v="medium" color={busy ? B.faint : on ? "#fff" : B.ink} style={{ textDecorationLine: busy ? "line-through" : "none", fontVariant: ["tabular-nums"] }}>{x}</Txt>
                            </Tap>
                          );
                        })}
                      </View>
                    </View>
                  ))}
                </Animated.View>
              ) : <Txt v="small">{tx(S.chooseDay)}</Txt>}
              <Pill title={tx(S.review)} disabled={!time} onPress={() => setConfirm(true)} style={{ marginTop: 10 }} />
            </>
          )}
        </Animated.View>
      </ScrollView>

      <Sheet open={confirm && !done} onClose={() => setConfirm(false)} title={tx(S.confirm)}>
        {svc && doc && day && time && (
          <View style={st.sheetPad}>
            <Card pad={14} style={{ gap: 2 }}>
              {[[tx(S.treatment), tx(svcOf(svc)!.name)], [tx(S.dentist), tx(docOf(doc)!.name)], [tx(S.when), `${f.long(day)}, ${time}`], [tx(S.cost), f.price(svcOf(svc)!.price)]].map(([k, v], i) => (
                <View key={k} style={[st.row, { paddingVertical: 8 }, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: B.line }]}><Txt v="small">{k}</Txt><Txt v="medium" style={{ flexShrink: 1, textAlign: rtl ? "left" : "right" }}>{v}</Txt></View>
              ))}
            </Card>
            <TextInput value={note} onChangeText={setNote} placeholder={tx(S.notePh)} placeholderTextColor={B.faint} multiline accessibilityLabel={tx(S.noteA11y)}
              style={[st.input, { fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : "PlusJakartaSans_400Regular", textAlign: rtl ? "right" : "left" }]} />
            <Pill title={prefill?.replace ? tx(S.move) : tx(S.bookIt)} icon={Check} onPress={() => { const a: Appt = { id: uid(), service: svc, dentist: doc, date: day, time, note: note.trim() || undefined }; onBooked(a); haptic("success"); setDone(a); }} />
          </View>
        )}
      </Sheet>

      <Sheet open={!!done} onClose={() => { reset(); setConfirm(false); onDone(); }}>
        <View style={{ padding: 24, alignItems: "center", gap: 12 }}>
          <Animated.View entering={ZoomIn.springify().damping(14)}>
            <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: B.tealSoft, alignItems: "center", justifyContent: "center" }}>
              <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: B.teal, alignItems: "center", justifyContent: "center" }}><Check size={32} color="#fff" strokeWidth={2.6} /></View>
            </View>
          </Animated.View>
          <Txt v="display" style={{ textAlign: "center" }} accessibilityRole="header">{prefill?.replace ? tx(S.moved) : tx(S.booked)}</Txt>
          {done && <Txt v="body" color={B.muted} style={{ textAlign: "center" }}>{tx(S.bookedAt, { date: f.long(done.date), time: done.time })}{remind ? ` ${tx(S.remindText)}` : ""}</Txt>}
          <Pill title={tx(S.seeVisits)} onPress={() => { reset(); setConfirm(false); onDone(); }} style={{ alignSelf: "stretch", marginTop: 8 }} />
        </View>
      </Sheet>
    </View>
  );
}

/* ------------------------------------------------------------------ visits */
function Visits({ list, onCancel, onBook, onReschedule }: { list: Appt[]; onCancel: (id: string) => void; onBook: () => void; onReschedule: (a: Appt) => void }) {
  const f = useFmt();
  const { tx, num } = f;
  const { rtl } = useI18n();
  const toast = useToast();
  const [cancel, setCancel] = useState<Appt | null>(null);
  const [open, setOpen] = useState<Appt | null>(null);
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.pad}>
        <Txt v="display" accessibilityRole="header">{tx(S.visitsTitle)}</Txt>
        <Txt v="label" style={{ marginTop: 10 }}>{tx(S.upcoming)}</Txt>
        {list.length === 0 ? (
          <Card tone="sand" style={{ alignItems: "center", paddingVertical: 26, gap: 6 }}>
            <IconDisc icon={CalendarPlus} size={52} />
            <Txt v="head" style={{ marginTop: 6 }}>{tx(S.nothingBooked)}</Txt>
            <Txt v="small" style={{ marginBottom: 8 }}>{tx(S.checkupDue)}</Txt>
            <Pill title={tx(S.bookVisit)} small onPress={onBook} />
          </Card>
        ) : list.map((a, i) => {
          const doc = docOf(a.dentist)!;
          const svc = svcOf(a.service);
          return (
            <Rise key={a.id} i={i}>
              <Card style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
                <DateLeaf month={f.fmt(a.date, { month: "short" })} day={num(d(a.date).getDate())} size={0.85} />
                <View style={{ flex: 1, gap: 3 }}>
                  <Txt v="head">{svc ? tx(svc.name) : ""}</Txt>
                  <Txt v="small">{f.fmt(a.date, { weekday: "long" })} · {a.time}</Txt>
                  <Txt v="small" color={B.ink}>{tx(doc.name)}</Txt>
                </View>
                <Pill title={tx(S.manage)} kind="line" small label={tx(S.manageLabel, { service: svc ? tx(svc.name) : "", date: f.long(a.date) })} onPress={() => setOpen(a)} />
              </Card>
            </Rise>
          );
        })}
        <Txt v="label" style={{ marginTop: 16 }}>{tx(S.past)}</Txt>
        <View>
          {PAST.map((p, i) => (
            <Rise key={p.date} i={i + 2} style={{ flexDirection: "row", gap: 14 }}>
              <View style={{ alignItems: "center", width: 14 }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, marginTop: 22, borderWidth: 2, borderColor: B.teal, backgroundColor: B.bg }} />
                {i < PAST.length - 1 && <View style={{ flex: 1, width: 1.5, backgroundColor: B.line, marginTop: 2 }} />}
              </View>
              <Card style={{ flex: 1, gap: 8, marginBottom: 12 }}>
                <View style={st.row}><Txt v="head" style={{ flexShrink: 1 }}>{tx(p.service)}</Txt><Txt v="small" style={{ fontSize: 12.5 }}>{f.fmt(p.date, { month: "short", day: "numeric", year: "numeric" })}</Txt></View>
                <View style={st.meta}><Avatar initials={docOf(p.dentist)!.initials} tint={docOf(p.dentist)!.tint} size={22} /><Txt v="small">{tx(docOf(p.dentist)!.name)}</Txt></View>
                <View style={st.noteBox}><Txt v="body" style={{ fontSize: 14.5, lineHeight: rtl ? 24 : 21 }}>{tx(p.note)}</Txt></View>
                <View style={st.row}><View style={st.meta}><Receipt size={15} color={B.muted} strokeWidth={1.8} /><Txt v="small">{tx(S.invoice)}</Txt></View><Txt v="medium">{tx(p.paid)}</Txt></View>
              </Card>
            </Rise>
          ))}
        </View>
      </ScrollView>
      <Sheet open={!!open} onClose={() => setOpen(null)} title={open ? tx(svcOf(open.service)?.name ?? "") : ""}>
        {open && (
          <View style={st.sheetPad}>
            <Card pad={14} style={{ gap: 2 }}>
              {[[tx(S.dentist), tx(docOf(open.dentist)!.name)], [tx(S.when), `${f.long(open.date)}, ${open.time}`], [tx(S.where), f.iso(CLINIC.address)], [tx(S.cost), f.price(svcOf(open.service)!.price)], ...(open.note ? [[tx(S.yourNote), open.note]] : [])].map(([k, v], i) => (
                <View key={k} style={[st.row, { paddingVertical: 8 }, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: B.line }]}><Txt v="small">{k}</Txt><Txt v="medium" style={{ flexShrink: 1, textAlign: rtl ? "left" : "right" }}>{v}</Txt></View>
              ))}
            </Card>
            <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
              <Pill title={tx(S.addCal)} icon={CalendarPlus} kind="sand" small style={{ flexGrow: 1 }} onPress={() => toast(tx(S.addedCal))} />
              <Pill title={tx(S.directions)} icon={Navigation} kind="sand" small style={{ flexGrow: 1 }} onPress={() => toast(tx(S.openingDirections))} />
            </View>
            <Pill title={tx(S.reschedule)} icon={Clock} onPress={() => { const a = open; setOpen(null); onReschedule(a); }} />
            <Pill title={tx(S.cancelVisit)} kind="coral" onPress={() => { const a = open; setOpen(null); setCancel(a); }} />
          </View>
        )}
      </Sheet>
      <Sheet open={!!cancel} onClose={() => setCancel(null)} title={tx(S.cancelQ)}>
        {cancel && (
          <View style={st.sheetPad}>
            <Txt v="body" color={B.muted}>{tx(S.cancelBody, { service: tx(svcOf(cancel.service)?.name ?? ""), date: f.long(cancel.date), time: cancel.time })}</Txt>
            <Pill title={tx(S.yesCancel)} kind="coral" onPress={() => { onCancel(cancel.id); setCancel(null); }} />
            <Pill title={tx(S.keepIt)} kind="line" onPress={() => setCancel(null)} />
          </View>
        )}
      </Sheet>
    </View>
  );
}

/* ------------------------------------------------------------------ you */
function Group({ title, children, footer }: { title?: string; children: React.ReactNode; footer?: string }) {
  return (
    <View style={{ gap: 8 }}>
      {title && <Txt v="label" style={{ paddingHorizontal: 6 }} accessibilityRole="header">{title}</Txt>}
      <View style={st.group}>{children}</View>
      {footer && <Txt v="small" style={{ paddingHorizontal: 6, fontSize: 12.5 }}>{footer}</Txt>}
    </View>
  );
}

function You({ name, onName, prefs, setPrefs, insurance, setInsurance, onReset }: {
  name: string; onName: (v: string) => void; prefs: Prefs; setPrefs: (p: Prefs) => void; insurance: Insurance; setInsurance: (i: Insurance) => void; onReset: () => void;
}) {
  const f = useFmt();
  const { tx } = f;
  const { rtl } = useI18n();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [ins, setIns] = useState(false);
  const [provider, setProvider] = useState(insurance?.provider ?? "");
  const [member, setMember] = useState(insurance?.member ?? "");
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (k: keyof Prefs) => (v: boolean) => { setPrefs({ ...prefs, [k]: v }); haptic("select"); };
  const initials = name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?";
  const field = [st.field, { fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : "PlusJakartaSans_400Regular", textAlign: rtl ? "right" as const : "left" as const }];
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.pad}>
        <Txt v="display" accessibilityRole="header">{tx(S.you)}</Txt>
        <View style={{ alignItems: "center", gap: 8, paddingVertical: 8 }}>
          <Avatar initials={initials} tint={B.tealSoft} size={84} />
          <Txt v="title">{name}</Txt>
          <Txt v="small" style={{ textAlign: "center" }}>{tx(S.patientSince)}</Txt>
          <Pill small kind="line" title={tx(S.edit)} label={tx(S.editName)} onPress={() => setEditing(true)} />
        </View>
        <Group title={tx(S.reminders)} footer={tx(S.remindersFoot)}>
          <ToggleRow icon={MessageCircle} label={tx(S.dayBefore)} value={prefs.dayBefore} onChange={toggle("dayBefore")} />
          <ToggleRow icon={ShieldCheck} label={tx(S.trayRem)} sub={tx(S.trayRemSub)} value={prefs.trays} onChange={toggle("trays")} />
          <ToggleRow icon={CalendarCheck2} label={tx(S.recall)} sub={tx(S.recallSub)} value={prefs.recall} onChange={toggle("recall")} last />
        </Group>
        <Group title={tx(S.insurance)}>
          <Row icon={ShieldCheck} label={insurance ? insurance.provider : tx(S.addInsurance)} sub={insurance ? tx(S.memberId, { id: insurance.member }) : tx(S.insuranceSub)} onPress={() => { setProvider(insurance?.provider ?? ""); setMember(insurance?.member ?? ""); setIns(true); }} last />
        </Group>
        <Group title={tx(S.yourClinic)}>
          <Row icon={MapPin} label={f.iso(CLINIC.address)} sub={tx(S.parking)} onPress={() => toast(tx(S.openingDirections))} />
          <Row icon={Clock} label={tx(S.hours)} sub={tx(S.hoursSub)} />
          <Row icon={Phone} label={tx(S.callDesk)} value={f.iso(CLINIC.phone)} onPress={() => toast(tx(S.calling, { phone: f.iso(CLINIC.phone) }))} last />
        </Group>
        <Group title={tx(S.app)}>
          <LanguageRow icon={Globe} last />
        </Group>
        <Group title={tx(S.privacy)} footer={tx(S.privacyFoot)}>
          <Row icon={RefreshCw} label={tx(S.startOver)} onPress={() => setConfirmReset(true)} danger last />
        </Group>
        <View style={{ alignItems: "center", gap: 6, marginTop: 4 }}>
          <View><ConceptPill /></View>
          <Txt v="small" style={{ fontSize: 12 }}>{tx(S.version)}</Txt>
        </View>
      </ScrollView>
      <TextSheet open={editing} onClose={() => setEditing(false)} title={tx(S.yourName)} label={tx(S.fullName)} initial={name} onSave={(v) => { onName(v); toast(tx(S.nameUpdated)); }} />
      <Sheet open={ins} onClose={() => setIns(false)} title={tx(S.insCard)}>
        <View style={st.sheetPad}>
          <Txt v="label">{tx(S.provider)}</Txt>
          <TextInput value={provider} onChangeText={setProvider} placeholder={tx(S.providerPh)} placeholderTextColor={B.faint} accessibilityLabel={tx(S.provider)} style={field} />
          <Txt v="label">{tx(S.member)}</Txt>
          <TextInput value={member} onChangeText={setMember} placeholder={tx(S.memberPh)} placeholderTextColor={B.faint} autoCapitalize="characters" accessibilityLabel={tx(S.member)} style={field} />
          <Pill title={tx(S.saveCard)} disabled={!provider.trim() || !member.trim()} onPress={() => { setInsurance({ provider: provider.trim(), member: member.trim() }); setIns(false); haptic("success"); toast(tx(S.insSaved)); }} />
          {insurance && <Pill title={tx(S.removeCard)} kind="line" onPress={() => { setInsurance(null); setIns(false); toast(tx(S.insRemoved)); }} />}
        </View>
      </Sheet>
      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title={tx(S.startOverQ)}>
        <View style={st.sheetPad}>
          <Txt v="body" color={B.muted}>{tx(S.startOverB)}</Txt>
          <Pill title={tx(S.resetAll)} kind="coral" onPress={() => { setConfirmReset(false); onReset(); }} />
          <Pill title={tx(S.keepData)} kind="line" onPress={() => setConfirmReset(false)} />
        </View>
      </Sheet>
    </View>
  );
}

const st = StyleSheet.create({
  pad: { padding: 20, gap: 14, paddingBottom: 130, maxWidth: 560, width: "100%", alignSelf: "center" },
  sheetPad: { padding: 20, gap: 12 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  meta: { flexDirection: "row", alignItems: "center", gap: 6 },
  chip: { paddingHorizontal: 11, paddingVertical: 5, borderRadius: 999, backgroundColor: B.tealSoft },
  svcTile: { width: 150, padding: 14, gap: 12, borderRadius: 22, backgroundColor: B.card, borderWidth: StyleSheet.hairlineWidth, borderColor: B.line },
  helpRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  roundBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: B.card, borderWidth: StyleSheet.hairlineWidth, borderColor: B.line, alignItems: "center", justifyContent: "center" },
  opt: { flexDirection: "row", alignItems: "center", gap: 14, padding: 14, borderRadius: 22, borderWidth: 1.5, borderColor: B.line, backgroundColor: B.card },
  day: { width: 58, paddingVertical: 10, borderRadius: 29, alignItems: "center", gap: 2, borderWidth: 1, borderColor: B.line, backgroundColor: B.card },
  times: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  time: { flexBasis: "22%", flexGrow: 1, minHeight: 48, borderRadius: 999, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: B.line, backgroundColor: B.card },
  input: { minHeight: 84, padding: 14, borderRadius: 18, borderWidth: 1, borderColor: B.line, backgroundColor: B.card, fontSize: 15, color: B.ink, textAlignVertical: "top" },
  noteBox: { padding: 12, borderRadius: 16, backgroundColor: B.sand },
  group: { backgroundColor: B.card, borderRadius: 22, borderWidth: StyleSheet.hairlineWidth, borderColor: B.line, overflow: "hidden", paddingHorizontal: 4 },
  field: { minHeight: 52, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: B.line, backgroundColor: B.card, fontSize: 16, color: B.ink },
});
