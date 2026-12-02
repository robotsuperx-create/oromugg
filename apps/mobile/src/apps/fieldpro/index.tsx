import * as ImagePicker from "expo-image-picker";
import { ArrowRight, BellRing, CalendarDays, Camera, Check, ChevronLeft, ChevronRight, Clock, Cloud, CloudOff, KeyRound, ListChecks, MapPin, Minus, Navigation, NotebookPen, Package, PenLine, Phone, Plus, Route, TriangleAlert, Truck, UserRound, Wifi, Wrench } from "@/kit/icons";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Image, PanResponder, Platform, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from "react-native";
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming, ZoomIn } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, G, Path, Polygon, Rect, Text as SvgText } from "react-native-svg";
import { KIT, useI18n, type Tx } from "@/kit/i18n";
import { haptic, Tap } from "@/kit/motion";
import { LanguageRow } from "@/kit/settings";
import { usePref, useStore } from "@/kit/store";
import { ConceptPill, useToast } from "@/kit/ui";
import { FieldIntro } from "@/looks/fieldpro/onboarding";
import { S } from "@/looks/fieldpro/strings";
import { BW, Btn, C, Dir, F, Ltr, Field, FieldSheet, Hazard, iso, NavBar, Notch, PadSheet, Perf, SectionBar, Stamp, Toggle, Txt } from "@/looks/fieldpro/ui";

/* ------------------------------------------------------------------ data */
type Status = "scheduled" | "enroute" | "onsite" | "done";
const FLOW: Status[] = ["scheduled", "enroute", "onsite", "done"];
const LABEL: Record<Status, Tx> = { scheduled: S.scheduled, enroute: S.enroute, onsite: S.onsite, done: S.done };
const PARTS: { id: string; name: Tx; price: number; stock: number }[] = [
  { id: "p1", name: { en: "Thermostat sensor", fr: "Sonde de thermostat", ar: "حسّاس الثرموستات", da: "كابتور ديال الترموستا" }, price: 42, stock: 3 },
  { id: "p2", name: { en: "Air filter 20×25", fr: "Filtre à air 20×25", ar: "فلتر هواء 20×25", da: "فيلتر ديال الهوا 20×25" }, price: 18, stock: 6 },
  { id: "p3", name: { en: "Capacitor 45/5 µF", fr: "Condensateur 45/5 µF", ar: "مكثّف 45/5 µF", da: "كوندونساتور 45/5 µF" }, price: 27, stock: 2 },
  { id: "p4", name: { en: "Drain line kit", fr: "Kit d'évacuation", ar: "طقم خط التصريف", da: "كيت ديال القادوس" }, price: 15, stock: 4 },
  { id: "p5", name: { en: "Contactor 30 A", fr: "Contacteur 30 A", ar: "قاطع تلامسي 30 A", da: "كونطاكتور 30 A" }, price: 24, stock: 1 },
  { id: "p6", name: { en: "Smart thermostat", fr: "Thermostat connecté", ar: "ثرموستات ذكي", da: "ترموستا ذكي" }, price: 149, stock: 2 },
];
const RATE = 95; // labor per hour, billed in quarter hours, one hour minimum
type Job = {
  id: string; time: string; customer: Tx; contact: string; address: string; access?: Tx; lastVisit?: { at: string; note: Tx }; task: Tx; status: Status; urgent?: boolean; phone: string; x: number; y: number;
  checks: [Tx, boolean][]; parts: Record<string, number>; before?: string; after?: string; signature?: string; notes?: string; arrivedAt?: number; doneAt?: number; synced: boolean;
};
const JOBS: Job[] = [
  { id: "JOB-2041", time: "08:30", customer: { en: "Rivera Bakery", fr: "Boulangerie Rivera", ar: "مخبز ريفيرا", da: "مخبزة ريفيرا" }, contact: "Maria Rivera", address: "212 Pine St",
    access: { en: "Use the alley door, ring twice", fr: "Porte de la ruelle, sonner deux fois", ar: "ادخل من باب الزقاق واضغط الجرس مرتين", da: "دخل من باب الدرب وسوني جوج مرات" },
    lastVisit: { at: "2026-03-12", note: { en: "replaced condenser fan motor", fr: "moteur du ventilateur du condenseur remplacé", ar: "استبدال محرك مروحة المكثّف", da: "تبدّل الموتور ديال الفونتيلاتور" } },
    task: { en: "Walk-in cooler not holding temperature", fr: "Chambre froide qui ne tient pas la température", ar: "غرفة التبريد لا تحافظ على درجة الحرارة", da: "الفريگو الكبير ما بقاش كيحبس البرودة" },
    status: "scheduled", urgent: true, phone: "(720) 555-0131", x: 95, y: 262, synced: true, parts: {},
    checks: [[{ en: "Check condenser coils", fr: "Vérifier les serpentins du condenseur", ar: "فحص ملفات المكثّف", da: "شوف السربونتان ديال الكوندونسور" }, false], [{ en: "Test thermostat", fr: "Tester le thermostat", ar: "اختبار الثرموستات", da: "جرّب الترموستا" }, false], [{ en: "Record final temperature", fr: "Noter la température finale", ar: "تسجيل درجة الحرارة النهائية", da: "سجّل الحرارة اللخرة" }, false]] },
  { id: "JOB-2042", time: "11:00", customer: { en: "Hollis Dental", fr: "Cabinet dentaire Hollis", ar: "عيادة هوليس للأسنان", da: "عيادة السنان هوليس" }, contact: "Dr. Ben Hollis", address: "48 Market Ave, Suite 3",
    access: { en: "Front desk has the mechanical room key", fr: "L'accueil a la clé du local technique", ar: "مفتاح غرفة المعدات لدى الاستقبال", da: "الساروت ديال بيت الماكينات عند الاستقبال" },
    lastVisit: { at: "2025-10-08", note: { en: "annual service", fr: "entretien annuel", ar: "صيانة سنوية", da: "الصيانة ديال العام" } },
    task: { en: "Annual HVAC service", fr: "Entretien CVC annuel", ar: "الصيانة السنوية للتكييف والتدفئة", da: "الصيانة ديال العام ديال الكليماتيزور" },
    status: "scheduled", phone: "(720) 555-0177", x: 215, y: 112, synced: true, parts: {},
    checks: [[{ en: "Replace filters", fr: "Remplacer les filtres", ar: "استبدال الفلاتر", da: "بدّل الفيلترات" }, false], [{ en: "Inspect ductwork", fr: "Inspecter les gaines", ar: "فحص مجاري الهواء", da: "شوف القوادس ديال الهوا" }, false], [{ en: "Clean drain line", fr: "Nettoyer l'évacuation", ar: "تنظيف خط التصريف", da: "نقّي القادوس ديال الما" }, false], [{ en: "Log refrigerant levels", fr: "Relever le niveau de fluide frigorigène", ar: "تسجيل مستوى غاز التبريد", da: "سجّل شحال فيه الغاز" }, false]] },
  { id: "JOB-2043", time: "14:30", customer: { en: "Okafor residence", fr: "Domicile Okafor", ar: "منزل أوكافور", da: "دار أوكافور" }, contact: "Grace Okafor", address: "9 Willow Ct",
    access: { en: "Gate code 4410", fr: "Code du portail 4410", ar: "رمز البوابة 4410", da: "الكود ديال البوابة 4410" },
    task: { en: "Install smart thermostat", fr: "Poser un thermostat connecté", ar: "تركيب ثرموستات ذكي", da: "ركّب ترموستا ذكي" },
    status: "scheduled", phone: "(720) 555-0102", x: 318, y: 250, synced: true, parts: {},
    checks: [[{ en: "Turn off power at breaker", fr: "Couper le courant au disjoncteur", ar: "قطع الكهرباء من القاطع", da: "قطع الضو من الديسجونكتور" }, false], [{ en: "Mount and wire unit", fr: "Fixer et câbler l'appareil", ar: "تثبيت الجهاز وتوصيله", da: "ثبّت الجهاز ووصّل الخيوط" }, false], [{ en: "Pair with homeowner's app", fr: "Associer à l'appli du propriétaire", ar: "ربطه بتطبيق صاحب المنزل", da: "ربطو مع التطبيق ديال مول الدار" }, false]] },
];
const WEEK: { d: number; time: string; customer: Tx; task: Tx; address: string; phone: string; urgent?: boolean }[] = [
  { d: 1, time: "09:00", customer: { en: "Greenway Market", fr: "Marché Greenway", ar: "سوق غرينواي", da: "مارشي غرينواي" }, task: { en: "Rooftop unit inspection", fr: "Contrôle de l'unité en toiture", ar: "فحص الوحدة على السطح", da: "تشييك الماكينة اللي فالسطح" }, address: "77 Larkin Blvd", phone: "(720) 555-0190" },
  { d: 1, time: "13:30", customer: { en: "Patel residence", fr: "Domicile Patel", ar: "منزل باتيل", da: "دار باتيل" }, task: { en: "Furnace not igniting", fr: "Chaudière qui ne s'allume pas", ar: "المدفأة لا تشتعل", da: "الشوديير ما بغاتش تشعل" }, address: "15 Aspen Way", phone: "(720) 555-0148", urgent: true },
  { d: 2, time: "08:00", customer: { en: "Hollis Dental", fr: "Cabinet dentaire Hollis", ar: "عيادة هوليس للأسنان", da: "عيادة السنان هوليس" }, task: { en: "Follow-up: replace capacitor", fr: "Suivi : remplacer le condensateur", ar: "متابعة: استبدال المكثّف", da: "رجعة: بدّل الكوندونساتور" }, address: "48 Market Ave, Suite 3", phone: "(720) 555-0177" },
  { d: 3, time: "10:00", customer: { en: "Juniper Yoga", fr: "Juniper Yoga", ar: "جونيبر يوغا", da: "جونيبر يوغا" }, task: { en: "Mini-split install", fr: "Pose d'un climatiseur split", ar: "تركيب مكيّف سبليت", da: "تركيب كليماتيزور سبليت" }, address: "300 Clay St", phone: "(720) 555-0163" },
  { d: 4, time: "11:30", customer: { en: "Sato residence", fr: "Domicile Sato", ar: "منزل ساتو", da: "دار ساتو" }, task: { en: "Duct cleaning", fr: "Nettoyage des gaines", ar: "تنظيف مجاري الهواء", da: "تنقية القوادس ديال الهوا" }, address: "62 Elm St", phone: "(720) 555-0119" },
  { d: 5, time: "08:30", customer: { en: "Rivera Bakery", fr: "Boulangerie Rivera", ar: "مخبز ريفيرا", da: "مخبزة ريفيرا" }, task: { en: "Cooler follow-up check", fr: "Contrôle de suivi de la chambre froide", ar: "فحص متابعة لغرفة التبريد", da: "رجعة نشوفو الفريگو" }, address: "212 Pine St", phone: "(720) 555-0131" },
];
type Prefs = { onShift: boolean; wifiPhotos: boolean; newJobs: boolean; changes: boolean };
const PREFS: Prefs = { onShift: true, wifiPhotos: false, newJobs: true, changes: true };
type Tab = "jobs" | "week" | "stock" | "me";

const used = (jobs: Job[], pid: string) => jobs.reduce((a, j) => a + (j.parts[pid] ?? 0), 0);
const labor = (ms: number) => Math.max(1, Math.ceil(ms / 900000) / 4) * RATE;
const statusColor = (s: Status) => ({ scheduled: C.dim, enroute: C.blue, onsite: C.orangeText, done: C.green })[s];
const statusFill = (s: Status) => ({ scheduled: C.ink, enroute: C.blue, onsite: C.orange, done: C.green })[s];

/** Formatting in the current language: money, durations, dates. */
function useFmt() {
  const { tx, num, locale } = useI18n();
  return {
    money: (n: number, cents = false) => iso(num(n, { style: "currency", currency: "USD", minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })),
    dur: (ms: number) => { const m = Math.max(1, Math.round(ms / 60000)); return m >= 60 ? tx(S.hm, { h: Math.floor(m / 60), m: String(m % 60).padStart(2, "0") }) : tx(S.min, { n: m }); },
    date: (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, { ...o, numberingSystem: "latn" } as Intl.DateTimeFormatOptions),
  };
}

/* ------------------------------------------------------------------ app */
export default function FieldPro() {
  const { tx } = useI18n();
  const toast = useToast();
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("jobs");
  const [jobs, setJobs] = useStore<Job[]>("fieldpro-v3", JOBS);
  const [restock, setRestock] = useStore<string[]>("fieldpro-restock", []);
  const [name, setName] = usePref("fieldpro:name", "Marcus Lee");
  const [prefs, setPrefs] = usePref<Prefs>("fieldpro:prefs", PREFS);
  const [onboarded, setOnboarded, ready] = usePref("fieldpro:onboarded", false);
  const [open, setOpen] = useState<string | null>(null);
  const [online, setOnline] = useState(true);
  const queue = jobs.filter((j) => !j.synced).length;
  const update = (id: string, patch: Partial<Job>) => setJobs((js) => js.map((j) => (j.id === id ? { ...j, ...patch, synced: online } : j)));
  const job = jobs.find((j) => j.id === open);
  const goOnline = (v: boolean) => {
    setOnline(v); haptic("select");
    if (v && queue) { setJobs((js) => js.map((j) => ({ ...j, synced: true }))); toast(queue === 1 ? tx(S.synced1) : tx(S.synced, { n: queue })); }
    else if (!v) toast(tx(S.workingOffline));
  };
  const initials = name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const left = jobs.filter((j) => j.status !== "done").length;

  if (!ready) return <View style={{ flex: 1, backgroundColor: C.ground }} />;
  if (!onboarded) return <FieldIntro onDone={() => setOnboarded(true)} />;

  const sync = <OnlineChip online={online} queue={queue} onToggle={() => goOnline(!online)} />;
  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: tab === "jobs" && !job ? C.ground : C.paper }}><Dir>
      <Animated.View key={tab + (job ? "j" : "")} entering={reduce ? undefined : FadeIn.duration(160)} style={{ flex: 1, backgroundColor: C.ground }}>
        {tab === "jobs" && (job
          ? <JobView key={job.id} job={job} jobs={jobs} sync={sync} onBack={() => setOpen(null)} update={(p) => update(job.id, p)} online={online}
              onNext={() => { const n = jobs.find((j) => j.status !== "done" && j.id !== job.id); setOpen(n ? n.id : null); }} />
          : <RouteHome jobs={jobs} onOpen={setOpen} name={name} initials={initials} sync={sync} />)}
        {tab === "week" && <><TopBar title={tx(S.week)} initials={initials} name={name} sync={sync} /><Week /></>}
        {tab === "stock" && <><TopBar title={tx(S.vanStock)} initials={initials} name={name} sync={sync} />
          <Stock jobs={jobs} restock={restock} onRestock={(ids) => { setRestock((r) => [...new Set([...r, ...ids])]); toast(tx(online ? S.restockSent : S.restockQueued)); }} /></>}
        {tab === "me" && (
          <Me name={name} initials={initials} setName={setName} prefs={prefs} setPrefs={setPrefs} online={online} setOnline={goOnline} queue={queue} jobs={jobs}
            onReset={() => { setJobs(JOBS); setRestock([]); setPrefs(PREFS); setName("Marcus Lee"); setOpen(null); setOnline(true); setTab("jobs"); toast(tx(S.resetDone)); }} />
        )}
      </Animated.View>
      <NavBar<Tab> value={tab} onChange={(k) => { if (k === "jobs" && tab === "jobs") setOpen(null); setTab(k); }} items={[
        { key: "jobs", label: tx(S.route), icon: Route, badge: left || undefined },
        { key: "week", label: tx(S.week), icon: CalendarDays },
        { key: "stock", label: tx(S.van), icon: Truck },
        { key: "me", label: tx(S.me), icon: UserRound },
      ]} />
    </Dir></SafeAreaView>
  );
}

/* ------------------------------------------------------------------ chrome */
function OnlineChip({ online, queue, onToggle, compact }: { online: boolean; queue: number; onToggle: () => void; compact?: boolean }) {
  const { tx } = useI18n();
  return (
    <Tap onPress={onToggle} haptics="select" scaleTo={0.96} accessibilityRole="switch" accessibilityState={{ checked: online }} aria-checked={online} accessibilityLabel={tx(online ? S.onlineA11y : S.offlineA11y)}
      style={[st.chip, { backgroundColor: online ? C.paper : C.ink }]}>
      {online ? <Cloud size={18} color={C.green} strokeWidth={2.6} /> : <CloudOff size={18} color={C.orange} strokeWidth={2.6} />}
      <View style={{ flexShrink: 1 }}>
        <Txt v="label" size={10.5} color={online ? C.ink : C.orange} numberOfLines={1}>{tx(online ? S.online : S.offline)}</Txt>
        {!compact && <Txt v="mono" size={10.5} color={online ? C.dim : "#d8d4cb"} numberOfLines={1}>{queue ? tx(S.waitingSync, { n: queue }) : online ? tx(S.allSynced) : "—"}</Txt>}
      </View>
    </Tap>
  );
}

function Badge({ initials, size = 44 }: { initials: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, backgroundColor: C.ink, borderRadius: 4, alignItems: "center", justifyContent: "center" }}>
      <Txt v="num" size={size * 0.4} color={C.orange}>{initials}</Txt>
    </View>
  );
}

function TopBar({ title, initials, name, sync }: { title: string; initials: string; name: string; sync: ReactNode }) {
  const { tx } = useI18n();
  return (
    <View style={st.top}>
      <Badge initials={initials} />
      <View style={{ flex: 1 }}>
        <Txt v="label" size={10} numberOfLines={1}>{tx(S.technician)} · {name}</Txt>
        <Txt v="title" size={21} numberOfLines={1} accessibilityRole="header">{title}</Txt>
      </View>
      {sync}
    </View>
  );
}

/* ------------------------------------------------------------------ route (home): map first, work orders stacked over it */
function RouteHome({ jobs, onOpen, name, initials, sync }: { jobs: Job[]; onOpen: (id: string) => void; name: string; initials: string; sync: ReactNode }) {
  const { tx, num, flip } = useI18n();
  const { date } = useFmt();
  const reduce = useReducedMotion();
  const [h, setH] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const next = jobs.find((j) => j.status !== "done");
  const mapH = Math.max(260, Math.round(h * 0.52));
  const topOpen = 108;
  const closedOffset = Math.max(0, mapH - 26 - topOpen);
  const y = useSharedValue(0);
  const offsetRef = useRef(closedOffset);
  offsetRef.current = closedOffset;
  const expRef = useRef(expanded);
  expRef.current = expanded;
  useEffect(() => { y.value = reduce ? (expanded ? 0 : closedOffset) : withSpring(expanded ? 0 : closedOffset, { damping: 24, stiffness: 260 }); }, [expanded, closedOffset, reduce, y]);
  const start = useRef(0);
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => false,
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 6 && Math.abs(g.dy) > Math.abs(g.dx),
    onPanResponderGrant: () => { start.current = expRef.current ? 0 : offsetRef.current; },
    onPanResponderMove: (_, g) => { y.value = Math.max(0, Math.min(offsetRef.current, start.current + g.dy)); },
    onPanResponderRelease: (_, g) => {
      const open = g.vy < -0.5 ? true : g.vy > 0.5 ? false : start.current + g.dy < offsetRef.current / 2;
      setExpanded(open);
      y.value = withTiming(open ? 0 : offsetRef.current, { duration: 180 });
    },
  })).current;
  const panel = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const counts = (["scheduled", "onsite", "done"] as Status[]).map((s) => ({ s, n: jobs.filter((j) => (s === "onsite" ? j.status === "onsite" || j.status === "enroute" : j.status === s)).length }));

  return (
    <View style={{ flex: 1 }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 && <RouteMap jobs={jobs} height={mapH + 40} next={next?.id} onOpen={onOpen} />}
      {/* floating header over the map */}
      <View style={st.floatHead}>
        <Badge initials={initials} size={48} />
        <View style={{ flex: 1 }}>
          <Txt v="label" size={10} numberOfLines={1}>{tx(S.technician)} · {name}</Txt>
          <Txt v="title" size={19} numberOfLines={1} accessibilityRole="header">{date(new Date(), { weekday: "short", day: "numeric", month: "short" })}</Txt>
        </View>
        {sync}
      </View>
      <View style={{ position: "absolute", top: 76, start: 12 }}><View style={{ backgroundColor: "rgba(248,246,241,.92)", borderRadius: 999 }}><ConceptPill /></View></View>

      {h > 0 && (
        <Animated.View style={[st.panel, { top: topOpen, height: h - topOpen }, panel]}>
          <View {...pan.panHandlers} style={{ userSelect: "none" } as object}>
            <Tap haptics="select" scaleTo={1} onPress={() => setExpanded((v) => !v)} accessibilityRole="button" accessibilityLabel={tx(expanded ? S.collapse : S.expand)} style={{ alignItems: "center", paddingTop: 8, paddingBottom: 6 }}>
              <View style={{ width: 56, height: 6, borderRadius: 3, backgroundColor: C.ink }} />
            </Tap>
            <View style={[st.row, { paddingHorizontal: 16, paddingBottom: 10 }]} accessibilityLabel={tx(S.dragList)}>
              <View style={{ flex: 1 }}>
                <Txt v="title" size={20}>{tx(S.todaysJobs)}</Txt>
                <Txt v="mono" size={12} color={C.dim}>{tx(S.jobsKm, { n: jobs.length, km: num(24) })} · {next ? tx(S.nextAt, { t: next.time }) : tx(S.allDone)}</Txt>
              </View>
            </View>
            <View style={st.counts}>
              {counts.map(({ s, n }, i) => (
                <View key={s} style={[{ flex: 1, paddingVertical: 8, paddingHorizontal: 12 }, i > 0 && { borderStartWidth: BW, borderStartColor: C.ink }]}>
                  <Txt v="num" size={28} color={s === "done" && n ? C.green : C.ink}>{num(n)}</Txt>
                  <Txt v="label" size={9.5} numberOfLines={1}>{tx(s === "onsite" ? S.inProgress : LABEL[s])}</Txt>
                </View>
              ))}
            </View>
          </View>
          <ScrollView contentContainerStyle={{ padding: 14, gap: 14, paddingBottom: (expanded ? 0 : closedOffset) + 110, maxWidth: 640, width: "100%", alignSelf: "center" }} showsVerticalScrollIndicator={false}>
            {jobs.map((j, i) => <Ticket key={j.id} j={j} i={i} onPress={() => onOpen(j.id)} />)}
            <Txt v="small" style={{ textAlign: "center" }}>{tx(S.offlineHint)}</Txt>
          </ScrollView>
        </Animated.View>
      )}

      {next && (
        <Animated.View entering={reduce ? undefined : FadeInDown.duration(220)} style={st.fabWrap}>
          <Tap onPress={() => onOpen(next.id)} scaleTo={0.96} haptics="success" accessibilityRole="button" accessibilityLabel={tx(S.openNext, { id: next.id, t: next.time })} style={st.fab}>
            <Navigation size={22} color={C.ink} strokeWidth={2.6} />
            <View>
              <Txt v="title" size={17}>{tx(S.nextJob)}</Txt>
              <Txt v="mono" size={12} style={{ fontFamily: F.monoB }}>{iso(`${next.id} · ${next.time}`)}</Txt>
            </View>
            <View style={{ transform: [{ scaleX: flip }] }}><ArrowRight size={22} color={C.ink} strokeWidth={2.8} /></View>
          </Tap>
        </Animated.View>
      )}
    </View>
  );
}

/** Street map drawn to the screen: concrete blocks, white roads, a river, the route and square stop markers. */
function RouteMap({ jobs, height, next, onOpen }: { jobs: Job[]; height: number; next?: string; onOpen: (id: string) => void }) {
  const { tx } = useI18n();
  const { width } = useWindowDimensions();
  const W = width;
  const sx = W / 390, sy = height / 400;
  const P = (x: number, y: number) => [x * sx, y * sy] as const;
  const line = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${(x * sx).toFixed(1)} ${(y * sy).toFixed(1)}`).join(" ");
  const van: [number, number] = [40, 318];
  const route: [number, number][] = [van, [62, 292], [95, 262], [170, 180], [215, 112], [300, 180], [318, 250]];
  return (
    <Ltr style={{ position: "absolute", top: 0, left: 0, width: W, height }}>
    <View style={{ width: W, height }} accessibilityLabel={tx(S.mapLabel, { n: jobs.length })}>
      <Svg width={W} height={height}>
        <Rect x={0} y={0} width={W} height={height} fill="#e9e6df" />
        {/* park + river */}
        <Path d={`M0 ${130 * sy} L${120 * sx} ${118 * sy} L${140 * sx} ${200 * sy} L0 ${215 * sy} Z`} fill="#cdd5bd" />
        <Path d={`M${250 * sx} ${height} C ${270 * sx} ${330 * sy}, ${350 * sx} ${320 * sy}, ${W} ${280 * sy} L ${W} ${height} Z`} fill="#bcc8cc" />
        {/* road casings then roads */}
        {[[[0, 72], [390, 52]], [[0, 178], [390, 168]], [[0, 300], [390, 282]], [[62, 0], [52, 400]], [[172, 0], [160, 400]], [[302, 0], [292, 400]], [[0, 390], [390, 30]]].map((pts, i) => (
          <G key={i}>
            <Path d={line(pts as [number, number][])} stroke="#cfc9bc" strokeWidth={i === 6 ? 22 : 16} fill="none" />
            <Path d={line(pts as [number, number][])} stroke="#ffffff" strokeWidth={i === 6 ? 16 : 11} fill="none" />
          </G>
        ))}
        <SvgText x={P(312, 292)[0]} y={P(312, 292)[1] - 9} fontSize={9} fontFamily={F.mono} fill="#8a857a" textAnchor="end">PINE ST</SvgText>
        <SvgText x={P(240, 170)[0]} y={P(240, 170)[1] - 9} fontSize={9} fontFamily={F.mono} fill="#8a857a">MARKET AVE</SvgText>
        <SvgText x={P(240, 60)[0]} y={P(240, 60)[1] - 9} fontSize={9} fontFamily={F.mono} fill="#8a857a">LARKIN BLVD</SvgText>
        {/* route: black road line with orange dashes */}
        <Path d={line(route)} stroke={C.ink} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <Path d={line(route)} stroke={C.orange} strokeWidth={3} fill="none" strokeDasharray="9 7" strokeLinejoin="round" />
        {/* van */}
        <Circle cx={P(...van)[0]} cy={P(...van)[1]} r={13} fill={C.ink} />
        <Polygon points={`${P(...van)[0]},${P(...van)[1] - 6} ${P(...van)[0] + 6},${P(...van)[1] + 5} ${P(...van)[0] - 6},${P(...van)[1] + 5}`} fill={C.orange} />
        {jobs.map((j, i) => {
          const [x, y] = P(j.x, j.y);
          const isNext = j.id === next;
          const fill = j.status === "done" ? C.green : j.status === "enroute" ? C.blue : isNext ? C.orange : "#ffffff";
          const ink = j.status === "done" || j.status === "enroute" ? "#ffffff" : C.ink;
          return (
            <G key={j.id}>
              {isNext && <Rect x={x - 22} y={y - 22} width={44} height={44} fill="none" stroke={C.orange} strokeWidth={2} strokeDasharray="4 3" />}
              <Rect x={x - 16} y={y - 16} width={32} height={32} fill={fill} stroke={C.ink} strokeWidth={2.5} />
              <SvgText x={x} y={y + 5.5} fontSize={15} fontFamily={F.monoB} fill={ink} textAnchor="middle">{i + 1}</SvgText>
              <Rect x={x + 18} y={y - 9} width={44} height={18} fill={C.ink} />
              <SvgText x={x + 40} y={y + 4} fontSize={10.5} fontFamily={F.mono} fill="#ffffff" textAnchor="middle">{j.time}</SvgText>
            </G>
          );
        })}
      </Svg>
      {jobs.map((j) => {
        const [x, y] = P(j.x, j.y);
        return <Tap key={j.id} haptics="select" onPress={() => onOpen(j.id)} accessibilityRole="button" accessibilityLabel={`${j.id}, ${j.time}, ${tx(j.customer)}`} style={{ position: "absolute", left: x - 24, top: y - 24, width: 48, height: 48 }} />;
      })}
    </View>
    </Ltr>
  );
}

/** A job as a work-order ticket: time stub, perforation, rubber-stamped status. */
function Ticket({ j, i, onPress }: { j: Job; i: number; onPress: () => void }) {
  const { tx } = useI18n();
  const urgent = j.urgent && j.status !== "done";
  return (
    <Tap onPress={onPress} scaleTo={0.985} accessibilityRole="button" accessibilityLabel={tx(S.jobA11y, { id: j.id, t: j.time, c: tx(j.customer), task: tx(j.task), s: `${tx(LABEL[j.status])}${urgent ? `, ${tx(S.urgent)}` : ""}` })}
      style={[st.ticket, j.status === "done" && { opacity: 0.78 }]}>
      {urgent && <Hazard h={7} />}
      <View style={{ flexDirection: "row" }}>
        <View style={st.stub}>
          <Txt v="label" size={9.5}>{tx(S.stop)} {i + 1}</Txt>
          <Txt v="num" size={22}>{j.time}</Txt>
          {urgent && <TriangleAlert size={16} color={C.red} strokeWidth={2.6} />}
        </View>
        <Perf />
        <View style={{ flex: 1, padding: 12, paddingStart: 14, gap: 3 }}>
          <View style={[st.row, { alignItems: "flex-start" }]}>
            <Txt v="mono" size={12} style={{ fontFamily: F.monoB }}>{j.id}</Txt>
            <Stamp label={tx(LABEL[j.status])} color={statusColor(j.status)} size={10.5} />
          </View>
          <Txt v="title" size={18} numberOfLines={1}>{tx(j.customer)}</Txt>
          <Txt v="body" size={14} numberOfLines={2}>{tx(j.task)}</Txt>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5, marginTop: 2 }}>
            <MapPin size={13} color={C.dim} /><Txt v="mono" size={12} color={C.dim} numberOfLines={1} style={{ flexShrink: 1 }}>{j.address}</Txt>
          </View>
          {!j.synced && <Txt v="label" size={10} color={C.orangeText}>{tx(S.savedDevice)}</Txt>}
        </View>
      </View>
      <Notch at={78} edge="top" />
      <Notch at={78} edge="bottom" />
    </Tap>
  );
}

/* ------------------------------------------------------------------ work order */
function JobView({ job, jobs, onBack, onNext, update, online, sync }: {
  job: Job; jobs: Job[]; onBack: () => void; onNext: () => void; update: (p: Partial<Job>) => void; online: boolean; sync: ReactNode;
}) {
  const { tx, flip, rtl } = useI18n();
  const { money, dur, date } = useFmt();
  const toast = useToast();
  const [doneSheet, setDoneSheet] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [notes, setNotes] = useState(job.notes ?? "");
  useEffect(() => { setNotes(job.notes ?? ""); }, [job.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (job.status !== "onsite") return; const x = setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(x); }, [job.status]);
  const idx = FLOW.indexOf(job.status);
  const checked = job.checks.filter((c) => c[1]).length;
  const partsTotal = PARTS.reduce((a, p) => a + (job.parts[p.id] ?? 0) * p.price, 0);
  const onSite = job.arrivedAt ? (job.doneAt ?? now) - job.arrivedAt : 0;
  const ready = job.status === "onsite" && checked === job.checks.length && !!job.after && !!job.signature;
  const remaining = jobs.filter((j) => j.status !== "done" && j.id !== job.id).length;
  const urgent = job.urgent && job.status !== "done";
  const missing = [job.status !== "onsite" && S.needArrive, checked < job.checks.length && S.needChecklist, !job.after && S.needAfter, !job.signature && S.needSig].filter(Boolean) as Tx[];

  async function photo(which: "before" | "after") {
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ["images"], quality: 0.6 };
    let res: ImagePicker.ImagePickerResult;
    if (Platform.OS === "web") res = await ImagePicker.launchImageLibraryAsync(opts);
    else {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      res = perm.granted ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    }
    if (!res.canceled && res.assets[0]) { update({ [which]: res.assets[0].uri }); toast(tx(S.photoAdded, { x: tx(which === "before" ? S.before : S.after) })); }
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={st.top}>
        <Tap onPress={onBack} accessibilityRole="button" accessibilityLabel={tx(S.allJobs)} style={st.back}>
          <View style={{ transform: [{ scaleX: flip }] }}><ChevronLeft size={26} color={C.ink} strokeWidth={2.8} /></View>
        </Tap>
        <View style={{ flex: 1 }}>
          <Txt v="label" size={10}>{tx(S.workOrder)}</Txt>
          <Txt v="mono" size={19} style={{ fontFamily: F.monoB }} accessibilityRole="header">{job.id}</Txt>
        </View>
        {sync}
      </View>
      <ScrollView contentContainerStyle={st.pad} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {/* order header */}
        <View style={st.sheet}>
          {urgent && <Hazard h={10} />}
          <View style={{ padding: 14, gap: 6 }}>
            <View style={[st.row, { alignItems: "flex-start" }]}>
              <View style={{ flex: 1, gap: 2 }}>
                {urgent && <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}><TriangleAlert size={15} color={C.red} strokeWidth={2.6} /><Txt v="label" color={C.red}>{tx(S.urgent)}</Txt></View>}
                <Txt v="display" size={28}>{tx(job.customer)}</Txt>
              </View>
              <View style={{ paddingTop: 6 }}><Stamp label={tx(LABEL[job.status])} color={statusColor(job.status)} size={13} /></View>
            </View>
            <Txt v="body" size={16}>{tx(job.task)}</Txt>
          </View>
          <View style={st.fieldRow}>
            <Field label={tx(S.contact)}><Txt v="h" size={14.5}>{job.contact}</Txt></Field>
            <Field label={tx(S.phone)} style={st.fieldSep}><Txt v="mono" size={13.5}>{iso(job.phone)}</Txt></Field>
          </View>
          <View style={st.fieldRow}>
            <Field label={tx(S.address)}><Txt v="mono" size={13.5}>{job.address}</Txt></Field>
            <Field label={tx(S.time)} style={[st.fieldSep, { flex: 0, minWidth: 90 }]}><Txt v="mono" size={13.5}>{job.time}</Txt></Field>
          </View>
          {job.access && (
            <View style={st.fieldRow}>
              <Field label={tx(S.access)}><View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}><KeyRound size={14} color={C.ink} /><Txt v="body" size={14} style={{ flexShrink: 1 }}>{tx(job.access)}</Txt></View></Field>
            </View>
          )}
          {job.lastVisit && (
            <View style={st.fieldRow}>
              <Field label={tx(S.lastVisit)}><Txt v="body" size={14}>{date(new Date(job.lastVisit.at), { month: "short", year: "numeric" })} · {tx(job.lastVisit.note)}</Txt></Field>
            </View>
          )}
          {/* status track */}
          <View style={{ flexDirection: "row", gap: 4, padding: 12, borderTopWidth: BW, borderTopColor: C.ink }}>
            {FLOW.map((s, i) => (
              <View key={s} style={{ flex: 1, gap: 5 }}>
                <View style={{ height: 12, borderWidth: BW, borderColor: C.ink, backgroundColor: i <= idx ? statusFill(job.status) : C.white }} />
                <Txt v="label" size={9} color={i === idx ? C.ink : C.dim} numberOfLines={1}>{tx(LABEL[s])}</Txt>
              </View>
            ))}
          </View>
          {job.arrivedAt && (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, paddingBottom: 12 }}>
              <Clock size={15} color={C.orangeText} strokeWidth={2.6} />
              <Txt v="mono" size={13}>{tx(job.status === "done" ? S.timeOnSite : S.onSiteFor, { d: dur(onSite) })}</Txt>
            </View>
          )}
        </View>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <Btn small kind="outline" title={tx(S.navigate)} icon={Navigation} onPress={() => toast(tx(S.openingMaps))} style={{ flex: 1 }} />
          <Btn small kind="outline" title={tx(S.call)} label={tx(S.callA11y, { x: job.contact })} icon={Phone} onPress={() => toast(tx(S.calling, { x: job.contact, p: iso(job.phone) }))} style={{ flex: 1 }} />
        </View>
        {job.status === "scheduled" && <Btn title={tx(S.startDriving)} icon={Navigation} kind="orange"
          onPress={() => { haptic("success"); update({ status: "enroute" }); toast(tx(S.textSent, { x: job.contact })); }} />}
        {job.status === "enroute" && <Btn title={tx(S.arrived)} icon={MapPin} kind="blue"
          onPress={() => { haptic("success"); update({ status: "onsite", arrivedAt: Date.now() }); }} />}
        {!job.synced && <Txt v="label" size={10.5} color={C.orangeText}>{tx(S.savedOffline)}</Txt>}

        {/* 01 checklist */}
        <View style={st.sheet}>
          <SectionBar n={1} icon={Wrench} title={tx(S.checklist)} right={<Txt v="mono" color={C.white} style={{ fontFamily: F.monoB }}>{checked}/{job.checks.length}</Txt>} />
          {job.checks.map(([label, on], i) => (
            <Tap key={i} haptics="select" scaleTo={0.99} onPress={() => update({ checks: job.checks.map((c, k) => (k === i ? [c[0], !c[1]] : c)) as [Tx, boolean][] })}
              style={[st.check, i > 0 && { borderTopWidth: 1, borderTopColor: C.hair }]} accessibilityRole="checkbox" accessibilityState={{ checked: on }} aria-checked={on} accessibilityLabel={tx(label)}>
              <View style={[st.box, on && { backgroundColor: C.ink }]}>
                {on && <Animated.View entering={ZoomIn.duration(160)}><Check size={20} color={C.orange} strokeWidth={3.4} /></Animated.View>}
              </View>
              <Txt v="body" color={on ? C.dim : C.ink} style={{ flex: 1, textDecorationLine: on ? "line-through" : "none" }}>{tx(label)}</Txt>
            </Tap>
          ))}
        </View>

        {/* 02 parts */}
        <View style={st.sheet}>
          <SectionBar n={2} icon={Package} title={tx(S.parts)} right={<Txt v="mono" color={C.orange} style={{ fontFamily: F.monoB }}>{money(partsTotal)}</Txt>} />
          {PARTS.map((p, i) => {
            const n = job.parts[p.id] ?? 0;
            const left = p.stock - used(jobs, p.id);
            const nm = tx(p.name);
            return (
              <View key={p.id} style={[st.partRow, i > 0 && { borderTopWidth: 1, borderTopColor: C.hair }, n > 0 && { backgroundColor: "#fff1ea" }]}>
                <View style={{ flex: 1 }}>
                  <Txt v="h" size={14.5}>{nm}</Txt>
                  <Txt v="mono" size={11.5} color={left <= 0 ? C.red : C.dim}>{money(p.price)} · {left <= 0 ? tx(S.noneInVan) : tx(S.inVan, { n: left })}</Txt>
                </View>
                <View style={st.stepper}>
                  <Tap haptics="select" disabled={!n} onPress={() => update({ parts: { ...job.parts, [p.id]: n - 1 } })} style={st.stepBtn} accessibilityRole="button" accessibilityLabel={tx(S.removeOne, { x: nm })}><Minus size={18} color={C.ink} strokeWidth={2.8} /></Tap>
                  <View style={{ minWidth: 30, alignItems: "center" }}><Txt v="num" size={20} accessibilityLabel={tx(S.nUsed, { n })}>{n}</Txt></View>
                  <Tap haptics="select" disabled={left <= 0} onPress={() => update({ parts: { ...job.parts, [p.id]: n + 1 } })} style={[st.stepBtn, { backgroundColor: left <= 0 ? C.paper2 : C.orange }]} accessibilityRole="button" accessibilityLabel={tx(S.addOne, { x: nm })}><Plus size={18} color={C.ink} strokeWidth={2.8} /></Tap>
                </View>
              </View>
            );
          })}
        </View>

        {/* 03 photos */}
        <View style={st.sheet}>
          <SectionBar n={3} icon={Camera} title={tx(S.photos)} />
          <View style={{ flexDirection: "row", gap: 10, padding: 12 }}>
            {(["before", "after"] as const).map((w) => {
              const lbl = tx(w === "before" ? S.before : S.after);
              return (
                <Tap key={w} onPress={() => photo(w)} accessibilityRole="button" accessibilityLabel={tx(job[w] ? S.replacePhoto : S.addPhoto, { x: lbl })} style={st.photo}>
                  {job[w] ? (
                    <>
                      <Image source={{ uri: job[w] }} style={StyleSheet.absoluteFill} resizeMode="cover" />
                      <View style={st.photoTag}><Txt v="label" size={10} color={C.white}>{lbl}</Txt></View>
                    </>
                  ) : (
                    <View style={{ alignItems: "center", gap: 6 }}><Camera size={28} color={C.ink} strokeWidth={2.2} /><Txt v="label" color={C.ink}>{lbl}</Txt></View>
                  )}
                </Tap>
              );
            })}
          </View>
        </View>

        {/* 04 notes */}
        <View style={st.sheet}>
          <SectionBar n={4} icon={NotebookPen} title={tx(S.notes)} />
          <View style={{ padding: 12 }}>
            <TextInput value={notes} onChangeText={setNotes} onBlur={() => { if ((job.notes ?? "") !== notes) update({ notes }); }} multiline placeholder={tx(S.notesPh)} placeholderTextColor={C.dim}
              accessibilityLabel={tx(S.notes)} style={[st.notes, { fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : F.body, textAlign: rtl ? "right" : "left", writingDirection: rtl ? "rtl" : "ltr" }]} />
          </View>
        </View>

        {/* 05 signature */}
        <View style={st.sheet}>
          <SectionBar n={5} icon={PenLine} title={tx(S.signature)} />
          <View style={{ padding: 12 }}><SignaturePad key={job.id} value={job.signature} onChange={(d) => update({ signature: d })} /></View>
        </View>

        <Btn title={tx(job.status === "done" ? S.jobCompleted : S.completeJob)} icon={Check} kind={job.status === "done" ? "green" : "ink"} disabled={!ready || job.status === "done"}
          onPress={() => { update({ status: "done", notes, doneAt: Date.now() }); haptic("success"); setDoneSheet(true); }} style={{ minHeight: 68 }} />
        {!ready && job.status !== "done" && (
          <View style={{ gap: 8 }}>
            <Txt v="label">{tx(S.stillNeeded)}</Txt>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              {missing.map((m, k) => <View key={k} style={st.need}><Txt v="small" color={C.ink} size={13}>{tx(m)}</Txt></View>)}
            </View>
          </View>
        )}
      </ScrollView>

      <PadSheet open={doneSheet} onClose={() => setDoneSheet(false)}>
        <View style={{ padding: 18, paddingTop: 0, gap: 14 }}>
          <View style={[st.row, { alignItems: "center" }]}>
            <View style={{ flex: 1 }}>
              <Txt v="mono" style={{ fontFamily: F.monoB }}>{job.id}</Txt>
              <Txt v="display" size={30}>{tx(S.jobClosed)}</Txt>
            </View>
            <Animated.View entering={ZoomIn.duration(240)}><Stamp label={tx(S.closedStamp)} color={C.green} size={18} tilt={-10} /></Animated.View>
          </View>
          <View style={st.sheet}>
            {PARTS.filter((p) => job.parts[p.id]).map((p) => (
              <View key={p.id} style={st.lineItem}><Txt v="mono" size={13} style={{ flex: 1 }}>{iso(`${job.parts[p.id]} ×`)} {tx(p.name)}</Txt><Txt v="mono" size={13}>{money((job.parts[p.id] ?? 0) * p.price)}</Txt></View>
            ))}
            <View style={st.lineItem}><Txt v="mono" size={13} style={{ flex: 1 }}>{tx(S.labor, { d: dur(onSite) })}</Txt><Txt v="mono" size={13}>{money(labor(onSite), true)}</Txt></View>
            <View style={[st.lineItem, { backgroundColor: C.ink, borderTopWidth: 0 }]}><Txt v="title" size={17} color={C.white} style={{ flex: 1 }}>{tx(S.total)}</Txt><Txt v="num" size={24} color={C.orange}>{money(partsTotal + labor(onSite), true)}</Txt></View>
          </View>
          <Txt v="body" color={C.dim}>{online ? tx(S.reportSent, { x: job.contact }) : tx(S.reportQueued)}</Txt>
          <Btn title={tx(remaining ? S.nextJob : S.backToday)} icon={ArrowRight} iconEnd mirror onPress={() => { setDoneSheet(false); onNext(); }} />
        </View>
      </PadSheet>
    </View>
  );
}

function SignaturePad({ value, onChange }: { value?: string; onChange: (d: string | undefined) => void }) {
  const { tx } = useI18n();
  const [paths, setPaths] = useState<string[]>(value ? value.split("|") : []);
  const cur = useRef("");
  const [, force] = useState(0);
  const pr = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: (e) => { const { locationX: x, locationY: y } = e.nativeEvent; cur.current = `M${x.toFixed(1)},${y.toFixed(1)}`; force((n) => n + 1); },
    onPanResponderMove: (e) => { const { locationX: x, locationY: y } = e.nativeEvent; cur.current += ` L${x.toFixed(1)},${y.toFixed(1)}`; force((n) => n + 1); },
    onPanResponderRelease: () => { const p = cur.current; cur.current = ""; setPaths((ps) => { const n = [...ps, p]; onChange(n.join("|")); return n; }); },
  })).current;
  return (
    <View style={{ gap: 8 }}>
      <View {...pr.panHandlers} style={st.sig} accessibilityLabel={tx(S.signArea)}>
        <Svg width="100%" height="100%">
          {[...paths, cur.current].filter(Boolean).map((d, i) => <Path key={i} d={d} stroke="#10192b" strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
        </Svg>
        <View pointerEvents="none" style={{ position: "absolute", start: 40, end: 16, bottom: 38, height: 2, backgroundColor: C.ink }} />
        <View pointerEvents="none" style={{ position: "absolute", start: 14, bottom: 30 }}><Txt v="num" size={22}>×</Txt></View>
        {!paths.length && !cur.current && <View pointerEvents="none" style={{ position: "absolute", start: 40, bottom: 10 }}><Txt v="small">{tx(S.signAbove)}</Txt></View>}
      </View>
      {paths.length > 0 && (
        <Animated.View entering={FadeIn}>
          <Tap onPress={() => { setPaths([]); onChange(undefined); }} accessibilityRole="button" accessibilityLabel={tx(S.clearSig)} style={{ alignSelf: "flex-start", minHeight: 44, justifyContent: "center", paddingHorizontal: 12, borderWidth: BW, borderColor: C.ink, borderRadius: 4 }}>
            <Txt v="h" size={14}>{tx(S.clearSig)}</Txt>
          </Tap>
        </Animated.View>
      )}
    </View>
  );
}

/* ------------------------------------------------------------------ week */
function Week() {
  const { tx } = useI18n();
  const { date } = useFmt();
  const toast = useToast();
  const [open, setOpen] = useState<(typeof WEEK)[number] | null>(null);
  // the n-th working day from today (jobs are booked Monday to Friday)
  const day = (n: number) => { const x = new Date(); let k = 0; while (k < n) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0 && x.getDay() !== 6) k++; } return x; };
  const label = (n: number) => { const x = day(n); const tm = new Date(); tm.setDate(tm.getDate() + 1); return x.toDateString() === tm.toDateString() ? tx(S.tomorrow) : date(x, { weekday: "long", day: "numeric", month: "short" }); };
  const groups = [...new Set(WEEK.map((w) => w.d))].map((d) => ({ d, items: WEEK.filter((w) => w.d === d) }));
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.pad} showsVerticalScrollIndicator={false}>
        <View style={[st.sheet, { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 }]}>
          <View style={{ width: 48, height: 48, backgroundColor: C.orange, borderWidth: BW, borderColor: C.ink, alignItems: "center", justifyContent: "center" }}><CalendarDays size={22} color={C.ink} strokeWidth={2.4} /></View>
          <View style={{ flex: 1 }}><Txt v="title" size={18}>{tx(S.weekSummary, { n: WEEK.length, d: groups.length })}</Txt><Txt v="small">{tx(S.officeMayAdd)}</Txt></View>
        </View>
        {groups.map(({ d, items }) => (
          <View key={d} style={st.sheet}>
            <View style={{ backgroundColor: C.ink, paddingHorizontal: 12, minHeight: 40, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Txt v="title" size={15} color={C.white}>{label(d)}</Txt>
              <Txt v="mono" size={12} color={C.orange}>{items.length}</Txt>
            </View>
            {items.map((w, k) => (
              <Tap key={tx(w.customer) + w.time} onPress={() => setOpen(w)} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={`${w.time}, ${tx(w.customer)}, ${tx(w.task)}${w.urgent ? `, ${tx(S.urgent)}` : ""}`}
                style={[st.weekRow, k > 0 && { borderTopWidth: 1, borderTopColor: C.hair }]}>
                <View style={{ width: 64 }}><Txt v="num" size={19}>{w.time}</Txt></View>
                <Perf color={C.hair} />
                <View style={{ flex: 1, gap: 1 }}>
                  <Txt v="h">{tx(w.customer)}</Txt>
                  <Txt v="small">{tx(w.task)}</Txt>
                </View>
                {w.urgent && <Stamp label={tx(S.urgent)} color={C.red} size={10} />}
              </Tap>
            ))}
          </View>
        ))}
      </ScrollView>
      <PadSheet open={!!open} onClose={() => setOpen(null)} title={open ? tx(open.customer) : undefined}>
        {open && (
          <View style={{ padding: 18, paddingTop: 6, gap: 12 }}>
            <Txt v="body" size={16}>{tx(open.task)}</Txt>
            <View style={[st.sheet, { flexDirection: "row" }]}>
              <Field label={tx(S.time)}><Txt v="mono">{tx(S.atTime, { d: label(open.d), t: open.time })}</Txt></Field>
            </View>
            <View style={[st.sheet, { flexDirection: "row" }]}>
              <Field label={tx(S.address)}><Txt v="mono">{open.address}</Txt></Field>
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Btn small kind="outline" title={tx(S.navigate)} icon={Navigation} style={{ flex: 1 }} onPress={() => toast(tx(S.openingMaps))} />
              <Btn small kind="outline" title={tx(S.call)} icon={Phone} label={tx(S.callA11y, { x: open.phone })} style={{ flex: 1 }} onPress={() => toast(tx(S.callingP, { p: iso(open.phone) }))} />
            </View>
            <Txt v="small">{tx(S.unlockDay)}</Txt>
          </View>
        )}
      </PadSheet>
    </View>
  );
}

/* ------------------------------------------------------------------ van stock */
function Stock({ jobs, restock, onRestock }: { jobs: Job[]; restock: string[]; onRestock: (ids: string[]) => void }) {
  const { tx, num } = useI18n();
  const { money } = useFmt();
  const rows = PARTS.map((p) => ({ ...p, left: p.stock - used(jobs, p.id), today: used(jobs, p.id) }));
  const low = rows.filter((r) => r.left <= 1 && !restock.includes(r.id));
  const coming = rows.filter((r) => restock.includes(r.id)).length;
  return (
    <ScrollView contentContainerStyle={st.pad} showsVerticalScrollIndicator={false}>
      <View style={st.sheet}>
        {low.length > 0 && <Hazard h={10} />}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 14 }}>
          <View style={{ width: 48, height: 48, backgroundColor: low.length ? C.orange : C.green, borderWidth: BW, borderColor: C.ink, alignItems: "center", justifyContent: "center" }}>
            {low.length ? <TriangleAlert size={22} color={C.ink} strokeWidth={2.6} /> : <Truck size={22} color={C.white} strokeWidth={2.4} />}
          </View>
          <View style={{ flex: 1 }}>
            <Txt v="title" size={18}>{low.length ? (low.length === 1 ? tx(S.lowParts1) : tx(S.lowParts, { n: low.length })) : coming ? tx(S.restockComing) : tx(S.stocked)}</Txt>
            <Txt v="small">{low.length ? tx(S.lowBody) : coming ? (coming === 1 ? tx(S.comingBody1) : tx(S.comingBody, { n: coming })) : tx(S.stockedBody)}</Txt>
          </View>
        </View>
      </View>
      {low.length > 0 && <Btn title={low.length === 1 ? tx(S.requestRestock1) : tx(S.requestRestock, { n: low.length })} icon={Package} onPress={() => onRestock(low.map((r) => r.id))} />}
      <View style={st.sheet}>
        {rows.map((r, i) => {
          const tone = r.left <= 0 ? C.red : r.left <= 1 ? C.orange : C.ink;
          return (
            <View key={r.id} style={[st.stockRow, i > 0 && { borderTopWidth: BW, borderTopColor: C.ink }]} accessibilityLabel={tx(S.partA11y, { x: tx(r.name), n: Math.max(0, r.left), m: r.stock })}>
              <View style={{ flex: 1, gap: 4 }}>
                <Txt v="h" size={15}>{tx(r.name)}</Txt>
                <Txt v="mono" size={11.5} color={C.dim}>{tx(S.each, { p: money(r.price) })}{r.today ? ` · ${tx(S.usedToday, { n: r.today })}` : ""}{restock.includes(r.id) ? ` · ${tx(S.restockReq)}` : ""}</Txt>
                <View style={{ flexDirection: "row", gap: 4, marginTop: 2 }}>
                  {Array.from({ length: r.stock }, (_, k) => <View key={k} style={{ width: 18, height: 14, borderWidth: BW, borderColor: C.ink, backgroundColor: k < Math.max(0, r.left) ? (r.left <= 1 ? C.orange : C.ink) : "transparent" }} />)}
                </View>
              </View>
              <View style={{ alignItems: "flex-end", minWidth: 56 }}>
                <Txt v="num" size={34} color={tone === C.orange ? C.orangeText : tone}>{num(Math.max(0, r.left))}</Txt>
                <Txt v="label" size={10}>{tx(S.ofN, { n: r.stock })}</Txt>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ profile */
function Me({ name, initials, setName, prefs, setPrefs, online, setOnline, queue, jobs, onReset }: {
  name: string; initials: string; setName: (v: string) => void; prefs: Prefs; setPrefs: (p: Prefs) => void; online: boolean; setOnline: (v: boolean) => void; queue: number; jobs: Job[]; onReset: () => void;
}) {
  const { tx, num, flip } = useI18n();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (k: keyof Prefs) => (v: boolean) => { setPrefs({ ...prefs, [k]: v }); if (k === "onShift") toast(tx(v ? S.onShiftOn : S.onShiftOff)); };
  const done = jobs.filter((j) => j.status === "done").length;
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.pad} showsVerticalScrollIndicator={false}>
        {/* ID badge */}
        <View style={st.sheet}>
          <View style={{ backgroundColor: C.orange, borderBottomWidth: BW, borderBottomColor: C.ink, paddingHorizontal: 14, minHeight: 40, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Txt v="label" color={C.ink}>{tx(S.badge)}</Txt>
            <Txt v="mono" size={12} style={{ fontFamily: F.monoB }}>TECH-0412</Txt>
          </View>
          <View style={{ flexDirection: "row", gap: 14, padding: 14, alignItems: "center" }}>
            <Badge initials={initials} size={76} />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt v="display" size={26} numberOfLines={2}>{name}</Txt>
              <Txt v="small" color={C.ink}>{tx(S.role)}</Txt>
            </View>
          </View>
          <View style={{ flexDirection: "row", borderTopWidth: BW, borderTopColor: C.ink }}>
            <View style={{ flex: 1, padding: 12 }}><Txt v="num" size={30}>{num(done)}/{num(jobs.length)}</Txt><Txt v="label" size={10}>{tx(S.jobsDone)}</Txt></View>
            <View style={{ flex: 1, padding: 12, borderStartWidth: BW, borderStartColor: C.ink }}><Txt v="num" size={30}>{num(4.9, { minimumFractionDigits: 1 })}</Txt><Txt v="label" size={10}>{tx(S.rating)}</Txt></View>
            <Tap onPress={() => setEditing(true)} accessibilityRole="button" accessibilityLabel={tx(S.editName)} style={{ width: 76, alignItems: "center", justifyContent: "center", gap: 4, borderStartWidth: BW, borderStartColor: C.ink, backgroundColor: C.paper2 }}>
              <PenLine size={20} color={C.ink} strokeWidth={2.4} /><Txt v="label" size={10} color={C.ink}>{tx(KIT.edit)}</Txt>
            </Tap>
          </View>
        </View>

        <GroupBox title={tx(S.work)}>
          <SetRow icon={Clock} label={tx(S.onShift)} sub={tx(S.onShiftSub)}><Toggle value={prefs.onShift} onChange={toggle("onShift")} label={tx(S.onShift)} /></SetRow>
          <SetRow icon={online ? Cloud : CloudOff} label={tx(S.online)} sub={queue ? (queue === 1 ? tx(S.changesWaiting1) : tx(S.changesWaiting, { n: queue })) : tx(S.onlineSub)}><Toggle value={online} onChange={setOnline} label={tx(S.online)} /></SetRow>
          <SetRow icon={Wifi} label={tx(S.wifiPhotos)} last><Toggle value={prefs.wifiPhotos} onChange={toggle("wifiPhotos")} label={tx(S.wifiPhotos)} /></SetRow>
        </GroupBox>
        <GroupBox title={tx(S.notifications)}>
          <SetRow icon={BellRing} label={tx(S.newJobs)}><Toggle value={prefs.newJobs} onChange={toggle("newJobs")} label={tx(S.newJobs)} /></SetRow>
          <SetRow icon={CalendarDays} label={tx(S.changes)} last><Toggle value={prefs.changes} onChange={toggle("changes")} label={tx(S.changes)} /></SetRow>
        </GroupBox>
        <GroupBox title={tx(S.general)}>
          <LanguageRow last />
        </GroupBox>
        <GroupBox title={tx(S.data)}>
          <Tap onPress={() => setConfirmReset(true)} haptics="select" scaleTo={0.99} accessibilityRole="button" accessibilityLabel={tx(S.reset)}>
            <SetRow icon={ListChecks} label={tx(S.reset)} danger last><View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={22} color={C.red} strokeWidth={2.6} /></View></SetRow>
          </Tap>
        </GroupBox>
        <Txt v="small">{tx(S.dataFooter)}</Txt>
        <Txt v="mono" size={11.5} color={C.dim} style={{ textAlign: "center", marginTop: 4 }}>{tx(S.version)} · {tx(KIT.example)}</Txt>
      </ScrollView>
      <FieldSheet open={editing} onClose={() => setEditing(false)} title={tx(S.yourName)} label={tx(S.fullName)} initial={name} saveLabel={tx(KIT.save)} onSave={(v) => { setName(v); toast(tx(S.nameUpdated)); }} />
      <PadSheet open={confirmReset} onClose={() => setConfirmReset(false)} title={tx(S.resetQ)}>
        <View style={{ padding: 18, paddingTop: 6, gap: 12 }}>
          <Txt v="body" color={C.dim}>{tx(S.resetBody)}</Txt>
          <Btn title={tx(S.resetAll)} kind="ink" onPress={() => { setConfirmReset(false); onReset(); }} />
          <Btn title={tx(S.keepData)} kind="outline" onPress={() => setConfirmReset(false)} />
        </View>
      </PadSheet>
    </View>
  );
}

function GroupBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Txt v="label" color={C.ink} accessibilityRole="header">{title}</Txt>
      <View style={st.sheet}>{children}</View>
    </View>
  );
}

function SetRow({ icon: Icon, label, sub, children, last, danger }: { icon: typeof Clock; label: string; sub?: string; children?: ReactNode; last?: boolean; danger?: boolean }) {
  return (
    <View style={[st.setRow, !last && { borderBottomWidth: 1, borderBottomColor: C.hair }]}>
      <View style={{ width: 40, height: 40, borderWidth: BW, borderColor: C.ink, borderRadius: 4, alignItems: "center", justifyContent: "center", backgroundColor: danger ? "#fbe3df" : C.paper2 }}>
        <Icon size={19} color={danger ? C.red : C.ink} strokeWidth={2.4} />
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <Txt v="h" size={15} color={danger ? C.red : C.ink}>{label}</Txt>
        {sub ? <Txt v="small" size={12.5}>{sub}</Txt> : null}
      </View>
      {children}
    </View>
  );
}

const st = StyleSheet.create({
  pad: { padding: 14, gap: 14, paddingBottom: 40, maxWidth: 640, width: "100%", alignSelf: "center" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  top: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: C.paper, borderBottomWidth: BW, borderBottomColor: C.ink, minHeight: 72 },
  floatHead: { position: "absolute", top: 10, start: 10, end: 10, flexDirection: "row", alignItems: "center", gap: 10, padding: 8, backgroundColor: C.paper, borderWidth: BW, borderColor: C.ink, borderRadius: 4 },
  chip: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 52, paddingHorizontal: 10, borderWidth: BW, borderColor: C.ink, borderRadius: 4, maxWidth: 150 },
  back: { width: 56, height: 56, borderWidth: BW, borderColor: C.ink, borderRadius: 4, alignItems: "center", justifyContent: "center", backgroundColor: C.white },
  panel: { position: "absolute", start: 0, end: 0, backgroundColor: C.ground, borderTopWidth: BW, borderTopColor: C.ink },
  counts: { flexDirection: "row", borderTopWidth: BW, borderBottomWidth: BW, borderColor: C.ink, backgroundColor: C.paper },
  fabWrap: { position: "absolute", bottom: 14, start: 14 },
  fab: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 66, paddingHorizontal: 16, backgroundColor: C.orange, borderWidth: BW, borderBottomWidth: 6, borderColor: C.ink, borderRadius: 4 },
  ticket: { backgroundColor: C.paper, borderWidth: BW, borderColor: C.ink, borderRadius: 4 },
  stub: { width: 76, paddingVertical: 12, paddingHorizontal: 6, alignItems: "center", justifyContent: "center", gap: 3 },
  sheet: { backgroundColor: C.paper, borderWidth: BW, borderColor: C.ink, borderRadius: 4, overflow: "hidden" },
  fieldRow: { flexDirection: "row", borderTopWidth: 1, borderTopColor: C.hair },
  fieldSep: { borderStartWidth: 1, borderStartColor: C.hair },
  check: { flexDirection: "row", alignItems: "center", gap: 14, minHeight: 60, paddingHorizontal: 12, paddingVertical: 8 },
  box: { width: 34, height: 34, borderWidth: BW, borderColor: C.ink, borderRadius: 3, alignItems: "center", justifyContent: "center", backgroundColor: C.white },
  partRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8, paddingHorizontal: 12, minHeight: 64 },
  stepper: { flexDirection: "row", alignItems: "center", gap: 4 },
  stepBtn: { width: 48, height: 48, borderWidth: BW, borderColor: C.ink, borderRadius: 4, alignItems: "center", justifyContent: "center", backgroundColor: C.white },
  photo: { flex: 1, height: 150, borderWidth: BW, borderColor: C.ink, borderStyle: "dashed", borderRadius: 4, alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: C.paper2 },
  photoTag: { position: "absolute", start: 8, bottom: 8, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: C.ink },
  notes: { minHeight: 100, padding: 12, borderRadius: 4, borderWidth: BW, borderColor: C.ink, fontSize: 15, textAlignVertical: "top", color: C.ink, backgroundColor: C.white },
  sig: { height: 170, backgroundColor: C.white, borderWidth: BW, borderColor: C.ink, borderRadius: 4, overflow: "hidden" },
  need: { borderWidth: BW, borderColor: C.ink, borderStyle: "dashed", borderRadius: 4, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: C.paper },
  lineItem: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 12, minHeight: 44, borderTopWidth: 1, borderTopColor: C.hair },
  weekRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 12, paddingVertical: 10, minHeight: 68 },
  stockRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  setRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 12, minHeight: 68, paddingVertical: 10 },
});
