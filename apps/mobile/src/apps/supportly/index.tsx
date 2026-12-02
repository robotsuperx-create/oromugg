import { Archive, BellRing, Bot, CheckCheck, ChevronLeft, CircleUser, Ellipsis, FileText, Globe, Inbox, Info, Mail, MapPin, MessageCircle, MessageSquareText, NotebookPen, PenLine, Plus, RefreshCw, Search, Send, ShoppingBag, Sparkles, Trash, UserPlus, Zap } from "@/kit/icons";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { KeyboardAvoidingView, PanResponder, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import Animated, { FadeIn, FadeInDown, FadeInLeft, FadeInRight, LinearTransition, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from "react-native-reanimated";
import { KIT, useI18n, type Tx } from "@/kit/i18n";
import { haptic, Rise, Scene, Tap } from "@/kit/motion";
import { LanguageRow, Row, ToggleRow } from "@/kit/settings";
import { uid, usePref, useStore } from "@/kit/store";
import { ConceptPill, Screen, Sheet, useToast } from "@/kit/ui";
import { C, FALLBACK, KB, REPLIES_SEED, S } from "@/looks/supportly/copy";
import { Avatar, ChannelGlyph, Dock, LiveDot, SBtn, Segmented, SF, SGroup, SP, STxt, SwipeRow, Tag, Ticker, type Channel } from "@/looks/supportly/ui";

/* ------------------------------------------------------------------ data */
type Msg = { id: string; from: "customer" | "agent" | "ai" | "note"; text: Tx; at: string; by?: string; kb?: string };
type Order = { id: string; item: Tx; total: number; state: Tx };
type Thread = {
  id: string; name: string; email: string; location: Tx; tz: string; channel: Channel; status: "open" | "closed"; unread: boolean; topic: Tx;
  mood: "frustrated" | "neutral" | "happy"; prio: "urgent" | "high" | "normal" | "low"; order: { ref?: string; total?: number; cart?: boolean };
  ltv: number; ltvOrders: number; orders: Order[]; past: number; assignee?: string; resolvedBy?: "ai" | "agent"; msgs: Msg[];
};
const clock = (d = new Date()) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
/** a clock time some minutes ago, so the conversations read as this morning's */
const ago = (mins: number) => clock(new Date(Date.now() - mins * 60_000));
const SEED: Thread[] = [
  { id: "t1", name: "Priya Shah", email: "priya.shah@example.com", location: C.leeds, tz: "Europe/London", channel: "whatsapp", status: "open", unread: true, topic: C.tWhere, mood: "frustrated", prio: "urgent",
    order: { ref: "#4471", total: 86 }, ltv: 412, ltvOrders: 5, past: 3,
    orders: [{ id: "#4471", item: C.iThrow, total: 86, state: C.sShipped }, { id: "#4305", item: C.iMugs, total: 64, state: C.sDelivered }],
    msgs: [{ id: "a", from: "customer", text: C.m1, at: ago(14), kb: "where" }] },
  { id: "t2", name: "Tom Becker", email: "tom.becker@example.com", location: C.hamburg, tz: "Europe/Berlin", channel: "web", status: "open", unread: true, topic: C.tDamaged, mood: "neutral", prio: "high",
    order: { ref: "#4502", total: 28 }, ltv: 28, ltvOrders: 1, past: 0,
    orders: [{ id: "#4502", item: C.iMug, total: 28, state: C.sDelivered }],
    msgs: [{ id: "b", from: "customer", text: C.m2, at: ago(6), kb: "refund" }] },
  { id: "t3", name: "Léa Martin", email: "lea.martin@example.com", location: C.lyon, tz: "Europe/Paris", channel: "whatsapp", status: "open", unread: false, topic: C.tSizing, mood: "neutral", prio: "normal",
    order: { cart: true }, ltv: 190, ltvOrders: 2, past: 1, assignee: "Maya Lin",
    orders: [{ id: "#4410", item: C.iApron, total: 48, state: C.sDelivered }, { id: "#4122", item: C.iRunner, total: 142, state: C.sDelivered }],
    msgs: [{ id: "c", from: "customer", text: C.m3, at: ago(43), kb: "size" }, { id: "c2", from: "ai", text: C.m3ai, at: ago(43) }, { id: "c3", from: "customer", text: C.m3b, at: ago(41), kb: "size" }] },
  { id: "t5", name: "Noah Kim", email: "noah.kim@example.com", location: C.toronto, tz: "America/Toronto", channel: "email", status: "closed", unread: false, topic: C.tReturn, mood: "happy", prio: "low", resolvedBy: "ai",
    order: { ref: "#4420", total: 54 }, ltv: 233, ltvOrders: 3, past: 1,
    orders: [{ id: "#4420", item: C.iCushion, total: 54, state: C.sDelivered }],
    msgs: [{ id: "e", from: "customer", text: C.m5, at: ago(31) }, { id: "e2", from: "ai", text: C.m5ai, at: ago(31) }, { id: "e3", from: "customer", text: C.m5b, at: ago(27), kb: "thanks" }] },
  { id: "t6", name: "Amira Benali", email: "amira.benali@example.com", location: C.casa, tz: "Africa/Casablanca", channel: "whatsapp", status: "closed", unread: false, topic: C.tDelivery, mood: "happy", prio: "low", resolvedBy: "ai",
    order: { cart: true }, ltv: 0, ltvOrders: 0, past: 0,
    orders: [],
    msgs: [{ id: "f", from: "customer", text: C.m6, at: ago(58) }, { id: "f2", from: "ai", text: C.m6ai, at: ago(58) }, { id: "f3", from: "customer", text: C.m6b, at: ago(55), kb: "thanks" }] },
  { id: "t7", name: "Lucas Moreau", email: "lucas.moreau@example.com", location: C.brussels, tz: "Europe/Brussels", channel: "web", status: "closed", unread: false, topic: C.tAddress, mood: "neutral", prio: "normal", resolvedBy: "ai",
    order: { ref: "#4512", total: 118 }, ltv: 118, ltvOrders: 1, past: 0,
    orders: [{ id: "#4512", item: C.iShirt, total: 118, state: C.sProcessing }],
    msgs: [{ id: "g", from: "customer", text: C.m7, at: ago(96) }, { id: "g2", from: "ai", text: C.m7ai, at: ago(96) }] },
  { id: "t4", name: "Sam Ortiz", email: "sam.ortiz@example.com", location: C.austin, tz: "America/Chicago", channel: "web", status: "closed", unread: false, topic: C.tPromo, mood: "happy", prio: "low", resolvedBy: "agent",
    order: { ref: "#4390", total: 64 }, ltv: 301, ltvOrders: 4, past: 2,
    orders: [{ id: "#4390", item: C.iTowels, total: 64, state: C.sDelivered }],
    msgs: [{ id: "d", from: "customer", text: C.m4, at: "y" }, { id: "d2", from: "agent", text: C.m4b, at: "y", by: "You" }] },
];
type Reply = { id: string; title: Tx; text: Tx };
const REPLIES: Reply[] = REPLIES_SEED;
const TEAM = ["Maya Lin", "Leo Park"];
type Status = "online" | "away" | "offline";
const STATUS: Record<Status, { label: Tx; sub: Tx; color: string }> = {
  online: { label: S.online, sub: S.onlineSub, color: SP.green },
  away: { label: S.away, sub: S.awaySub, color: SP.amber },
  offline: { label: S.offline, sub: S.offlineSub, color: SP.faint },
};
type Prefs = { newChats: boolean; handoffs: boolean; mentions: boolean; sign: boolean };
const PREFS: Prefs = { newChats: true, handoffs: true, mentions: true, sign: false };
type Tab = "inbox" | "closed" | "you";
const PRIO = { urgent: SP.red, high: SP.orange, normal: SP.indigo, low: "#c5cad6" } as const;

function useFmt() {
  const { tx, num, lang, rtl, locale } = useI18n();
  const usd = useCallback((n: number, cents = true) => {
    const s = num(n, { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
    const out = lang === "en" ? `$${s}` : `${s} $`;
    return rtl ? `⁦${out}⁩` : out;
  }, [num, lang, rtl]);
  const at = useCallback((a: string) => (a === "y" ? tx(S.yesterday) : a), [tx]);
  const localTime = useCallback((tz: string) => { try { return new Date().toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", timeZone: tz, numberingSystem: "latn" }); } catch { return ""; } }, [locale]);
  const chan = useCallback((c: Channel) => tx(c === "whatsapp" ? S.whatsapp : c === "web" ? S.web : S.email), [tx]);
  return { tx, num, usd, at, localTime, chan, rtl };
}

/* ------------------------------------------------------------------ app */
export default function Supportly() {
  const toast = useToast();
  const { tx } = useI18n();
  const [threads, setThreads] = useStore<Thread[]>("supportly-v3", SEED);
  const [replies, setReplies] = usePref<Reply[]>("supportly:replies-v2", REPLIES);
  const [name, setName] = usePref("supportly:name", "Jamie Cole");
  const [status, setStatus] = usePref<Status>("supportly:status", "online");
  const [prefs, setPrefs] = usePref<Prefs>("supportly:prefs", PREFS);
  const [onboarded, setOnboarded, ready] = usePref("supportly:onboarded", false);
  const [tab, setTab] = useState<Tab>("inbox");
  const [open, setOpen] = useState<string | null>(null);
  const [statusOpen, setStatusOpen] = useState(false);
  const th = threads.find((x) => x.id === open);
  const patch = useCallback((id: string, fn: (x: Thread) => Thread) => setThreads((ts) => ts.map((x) => (x.id === id ? fn(x) : x))), [setThreads]);
  const openCount = threads.filter((x) => x.status === "open").length;
  const closedCount = threads.length - openCount;
  const unread = threads.filter((x) => x.unread && x.status === "open").length;
  const toggleClosed = useCallback((t: Thread) => {
    patch(t.id, (x) => (x.status === "open" ? { ...x, status: "closed", resolvedBy: "agent", unread: false } : { ...x, status: "open", resolvedBy: undefined }));
    haptic("success");
    toast(tx(t.status === "open" ? S.resolvedToast : S.reopenedToast));
  }, [patch, toast, tx]);

  if (!ready) return <View style={{ flex: 1, backgroundColor: SP.bg }} />;
  if (!onboarded) return <Intro onDone={() => setOnboarded(true)} />;

  return (
    <Screen>
      {th ? (
        <Conversation th={th} replies={replies} me={name} sign={prefs.sign} onBack={() => setOpen(null)}
          onSend={(text, note) => {
            const body = !note && prefs.sign ? `${text}\n— ${name.split(" ")[0]}` : text;
            patch(th.id, (x) => ({ ...x, assignee: x.assignee ?? name, msgs: [...x.msgs, { id: uid(), from: note ? "note" : "agent", text: body, at: clock(), by: name }] }));
            haptic("success");
            if (note) { toast(tx(S.noteAdded)); return; }
            const id = th.id;
            setTimeout(() => patch(id, (x) => (x.status === "open" ? { ...x, msgs: [...x.msgs, { id: uid(), from: "customer", text: S.autoThanks, at: clock(), kb: "thanks" }] } : x)), 4200);
          }}
          onAssign={(who) => { patch(th.id, (x) => ({ ...x, assignee: who })); toast(who === name ? tx(S.assignedYou) : tx(S.assignedOther, { who })); }}
          onUnread={() => { patch(th.id, (x) => ({ ...x, unread: true })); setOpen(null); toast(tx(S.markedUnread)); }}
          onClose={() => { toggleClosed(th); setOpen(null); }}
        />
      ) : (
        <>
          <Scene k={tab} order={["inbox", "closed", "you"] as const}>
            {tab !== "you" ? (
              <InboxList threads={threads} tab={tab} me={name} status={status} onStatus={() => setStatusOpen(true)} onToggle={toggleClosed}
                onOpen={(id) => { setOpen(id); patch(id, (x) => ({ ...x, unread: false })); }} />
            ) : (
              <You name={name} setName={setName} status={status} onStatus={() => setStatusOpen(true)} prefs={prefs} setPrefs={setPrefs} replies={replies} setReplies={setReplies}
                onReset={() => { setThreads(SEED); setReplies(REPLIES); setStatus("online"); setPrefs(PREFS); setName("Jamie Cole"); setTab("inbox"); toast(tx(S.resetDone)); }} />
            )}
          </Scene>
          <Dock<Tab> value={tab} onChange={setTab} items={[
            { key: "inbox", label: tx(S.inboxShort), count: openCount, icon: <Inbox size={17} color="#b4b9c8" />, iconOn: <Inbox size={17} color={SP.indigo} strokeWidth={2.4} />,
              a11y: `${tx(S.tabA11y, { label: tx(S.inbox), n: openCount })}${unread ? `, ${tx(S.unreadA11y, { n: unread })}` : ""}` },
            { key: "closed", label: tx(S.resolvedTab), count: closedCount, icon: <Archive size={17} color="#b4b9c8" />, iconOn: <Archive size={17} color={SP.indigo} strokeWidth={2.4} />,
              a11y: tx(S.tabA11y, { label: tx(S.resolvedTab), n: closedCount }) },
            { key: "you", label: tx(S.youTab), icon: <CircleUser size={17} color="#b4b9c8" />, iconOn: <CircleUser size={17} color={SP.indigo} strokeWidth={2.4} />, a11y: tx(S.youTab) },
          ]} />
        </>
      )}
      <Sheet open={statusOpen} onClose={() => setStatusOpen(false)} title={tx(S.yourStatus)}>
        <View style={{ padding: 16, paddingTop: 6, gap: 8 }}>
          {(Object.keys(STATUS) as Status[]).map((k) => {
            const on = k === status;
            return (
              <Tap key={k} haptics="select" onPress={() => { setStatus(k); setStatusOpen(false); toast(tx(S.youAre, { s: tx(STATUS[k].label) })); }}
                accessibilityRole="radio" aria-checked={on} accessibilityState={{ checked: on }} accessibilityLabel={`${tx(STATUS[k].label)}. ${tx(STATUS[k].sub)}`}
                style={[st.pick, { borderColor: on ? SP.indigo : SP.line, backgroundColor: on ? SP.indigoSoft : SP.bg }]}>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: STATUS[k].color }} />
                <View style={{ flex: 1 }}><STxt v="h">{tx(STATUS[k].label)}</STxt><STxt v="small">{tx(STATUS[k].sub)}</STxt></View>
                {on && <CheckCheck size={18} color={SP.indigo} />}
              </Tap>
            );
          })}
        </View>
      </Sheet>
    </Screen>
  );
}

/* ------------------------------------------------------------------ inbox */
const wrap = { width: "100%", maxWidth: 640, alignSelf: "center" } as const;

function StatusButton({ status, me, onPress }: { status: Status; me: string; onPress: () => void }) {
  const { tx } = useI18n();
  const s = STATUS[status];
  return (
    <Tap onPress={onPress} accessibilityRole="button" accessibilityLabel={tx(S.statusA11y, { s: tx(s.label) })}
      style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingStart: 4, paddingEnd: 10, height: 34, borderRadius: 9, borderWidth: 1, borderColor: SP.line }}>
      <View>
        <Avatar name={me} size={24} solid />
        <View style={{ position: "absolute", bottom: -2, end: -2, width: 9, height: 9, borderRadius: 5, backgroundColor: s.color, borderWidth: 1.5, borderColor: SP.bg }} />
      </View>
      <STxt v="tiny" color={SP.ink2} style={{ fontFamily: undefined }}>{tx(s.label)}</STxt>
    </Tap>
  );
}

/** Compact live ticker for the AI agent: what it closed today, how fast it answers, how people rate it. */
function AiStrip() {
  const { tx, num, rtl } = useI18n();
  const [n, setN] = useState(211);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (Math.random() < 0.55 ? v + 1 : v)), 7000);
    return () => clearInterval(id);
  }, []);
  const total = 330 + (n - 211);
  const pct = Math.round((n / total) * 100);
  const metric = (value: string, label: string, ticking?: boolean) => (
    <View style={{ flexDirection: "row", alignItems: "baseline", gap: 5 }}>
      {ticking ? <Ticker value={value} style={st.metric} /> : <Text style={st.metric}>{value}</Text>}
      <STxt v="tiny" style={{ fontSize: 11.5 }}>{label}</STxt>
    </View>
  );
  return (
    <View accessible accessibilityLabel={tx(S.stripA11y, { n: num(n), pct: num(pct), s: num(38), c: num(4.8) })} style={st.strip}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
        <LiveDot />
        <Bot size={14} color={SP.ink} strokeWidth={2.2} />
        <STxt v="h" style={{ fontSize: 13.5 }}>{tx(S.aiAgent)}</STxt>
        <View style={{ paddingHorizontal: 5, height: 16, borderRadius: 4, backgroundColor: SP.greenSoft, justifyContent: "center" }}>
          <Text style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: rtl ? 10.5 : 9.5, letterSpacing: rtl ? 0 : 0.6, color: "#067647" }}>{rtl ? tx(S.live) : tx(S.live).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }} />
        <Text style={[st.metric, { color: SP.green, fontSize: 13 }]}>{num(pct)}%</Text>
        <STxt v="tiny" style={{ fontSize: 11.5 }}>{tx(S.autoRate)}</STxt>
      </View>
      <View style={{ height: 4, borderRadius: 2, backgroundColor: SP.panel2, overflow: "hidden", flexDirection: "row" }}>
        <View style={{ width: `${pct}%`, backgroundColor: SP.green }} />
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16, rowGap: 2 }}>
        {metric(num(n), tx(S.resolvedN), true)}
        {metric(`${num(38)}${tx(S.sec)}`, tx(S.firstReply))}
        {metric(num(4.8), tx(S.csat))}
      </View>
    </View>
  );
}

type Filter = "all" | "mine" | Channel;
function InboxList({ threads, tab, me, status, onStatus, onOpen, onToggle }: { threads: Thread[]; tab: Tab; me: string; status: Status; onStatus: () => void; onOpen: (id: string) => void; onToggle: (t: Thread) => void }) {
  const { tx, num, rtl } = useFmt();
  const [f, setF] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const match = (x: Thread) => (f === "all" || (f === "mine" ? x.assignee === me : x.channel === f))
    && (x.name + " " + tx(x.topic) + " " + x.msgs.map((m) => tx(m.text)).join(" ")).toLowerCase().includes(needle);
  const shown = threads.filter(match);
  const groups = tab === "inbox"
    ? [{ key: "needs", title: tx(S.needsYou), items: shown.filter((x) => x.status === "open"), ai: false }, { key: "ai", title: tx(S.aiHandled), items: shown.filter((x) => x.status === "closed" && x.resolvedBy === "ai"), ai: true }]
    : [{ key: "team", title: tx(S.humanResolved), items: shown.filter((x) => x.status === "closed" && x.resolvedBy !== "ai"), ai: false }, { key: "ai", title: tx(S.aiHandled), items: shown.filter((x) => x.status === "closed" && x.resolvedBy === "ai"), ai: true }];
  const filters: { key: Filter; label: string; glyph?: Channel }[] = [
    { key: "all", label: tx(S.fAll) }, { key: "mine", label: tx(S.fMine) },
    { key: "whatsapp", label: tx(S.whatsapp), glyph: "whatsapp" }, { key: "web", label: tx(S.web), glyph: "web" }, { key: "email", label: tx(S.email), glyph: "email" },
  ];
  const empty = groups.every((g) => g.items.length === 0);
  let i = 0;
  return (
    <ScrollView contentContainerStyle={[wrap, { paddingBottom: 24 }]} keyboardShouldPersistTaps="handled" stickyHeaderIndices={[]}>
      <View style={{ paddingHorizontal: 16, paddingTop: 10, gap: 12 }}>
        <Rise i={0} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={st.logo}><Text style={{ fontFamily: SF.bold, fontSize: 12, color: "#fff" }}>A</Text></View>
          <STxt v="tiny" color={SP.ink2} style={{ flex: 1 }} numberOfLines={1}>{tx(S.workspace)}</STxt>
          <StatusButton status={status} me={me} onPress={onStatus} />
        </Rise>
        <Rise i={1} style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <STxt v="title" accessibilityRole="header">{tab === "inbox" ? tx(S.inbox) : tx(S.resolvedTab)}</STxt>
          <ConceptPill />
        </Rise>
        {tab === "inbox" && <Rise i={2}><AiStrip /></Rise>}
        <Rise i={3} style={st.search}>
          <Search size={16} color={SP.muted} />
          <TextInput value={q} onChangeText={setQ} placeholder={tx(S.searchPh)} placeholderTextColor={SP.faint} accessibilityLabel={tx(S.searchA11y)}
            style={[st.searchInput, { fontFamily: rtl ? SF.ar : SF.regular, textAlign: rtl ? "right" : "left" }]} />
        </Rise>
        <Rise i={4}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {filters.map((it) => {
              const on = f === it.key;
              return (
                <Tap key={it.key} haptics="select" scaleTo={0.96} onPress={() => setF(it.key)} accessibilityRole="button" accessibilityState={{ selected: on }} aria-selected={on} accessibilityLabel={it.label}
                  style={[st.filter, on && { backgroundColor: SP.ink, borderColor: SP.ink }]}>
                  {it.glyph && <ChannelGlyph c={it.glyph} size={12} color={on ? "#fff" : SP.ink2} />}
                  <Text style={{ fontFamily: rtl ? SF.arSemi : SF.semi, fontSize: 12.5, color: on ? "#fff" : SP.ink2 }}>{it.label}</Text>
                </Tap>
              );
            })}
          </ScrollView>
        </Rise>
      </View>

      {empty && (
        <View style={{ alignItems: "center", gap: 6, paddingVertical: 40, paddingHorizontal: 24 }}>
          <CheckCheck size={24} color={SP.indigo} />
          <STxt v="h">{needle ? tx(S.nothingMatches, { q: q.trim() }) : tx(S.caughtUp)}</STxt>
          <STxt v="small" style={{ textAlign: "center" }}>{needle ? tx(S.tryName) : tx(S.noConvos)}</STxt>
        </View>
      )}
      {groups.map((g) => g.items.length > 0 && (
        <View key={g.key} style={{ marginTop: 14 }}>
          <View style={st.groupHead}>
            {g.ai && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: SP.green }} />}
            <STxt v="label" accessibilityRole="header" color={g.ai ? "#067647" : SP.ink2}>{g.title}</STxt>
            <Text style={{ fontFamily: SF.mono, fontSize: 11, color: SP.muted }}>{num(g.items.length)}</Text>
            <View style={{ flex: 1 }} />
            {g.key === "needs" && <STxt v="tiny" style={{ fontSize: 11, color: SP.faint }} numberOfLines={1}>{tx(S.swipeHint)}</STxt>}
            {g.ai && tab === "inbox" && <STxt v="tiny" style={{ fontSize: 11, color: SP.faint }} numberOfLines={1}>{tx(S.aiHandledSub)}</STxt>}
          </View>
          {g.items.map((x) => <Animated.View key={x.id} layout={LinearTransition}><ThreadRow x={x} i={i++} me={me} onOpen={onOpen} onToggle={onToggle} /></Animated.View>)}
        </View>
      ))}
    </ScrollView>
  );
}

function ThreadRow({ x, i, me, onOpen, onToggle }: { x: Thread; i: number; me: string; onOpen: (id: string) => void; onToggle: (t: Thread) => void }) {
  const { tx, at, rtl } = useFmt();
  const last = x.msgs.filter((m) => m.from !== "note").slice(-1)[0] ?? x.msgs[x.msgs.length - 1];
  const isOpen = x.status === "open";
  const prefix = last.from === "customer" ? "" : last.from === "ai" ? tx(S.aiPrefix) : tx(S.youPrefix);
  const prioLabel = tx(x.prio === "urgent" ? S.prioUrgent : x.prio === "high" ? S.prioHigh : x.prio === "normal" ? S.prioNormal : S.prioLow);
  const a11y = [tx(S.rowA11y, { name: x.name, topic: tx(x.topic) }), isOpen ? prioLabel : "", x.unread ? tx(S.unread) : "", x.assignee ? tx(S.assignedTo, { who: x.assignee === me ? tx(S.youLower) : x.assignee }) : "", x.resolvedBy === "ai" ? tx(S.aiResolved) : ""].filter(Boolean).join(", ");
  return (
    <Rise i={5 + i}>
      <SwipeRow label={isOpen ? tx(S.resolveSwipe) : tx(S.reopenSwipe)} color={isOpen ? SP.indigo : SP.ink} onAction={() => onToggle(x)}
        icon={isOpen ? <CheckCheck size={18} color="#fff" strokeWidth={2.4} /> : <RefreshCw size={17} color="#fff" strokeWidth={2.4} />}>
        {(swiping) => (
        <Tap onPress={() => { if (!swiping()) onOpen(x.id); }} scaleTo={0.995} haptics="select" accessibilityRole="button" accessibilityLabel={a11y}
          style={[st.row, x.unread && { backgroundColor: "#fafaff" }]}>
          {isOpen && <View style={[st.prio, { backgroundColor: PRIO[x.prio] }]} />}
          <Avatar name={x.name} channel={x.channel} />
          <View style={{ flex: 1, gap: 2, minWidth: 0 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <STxt v="h" numberOfLines={1} style={{ flexShrink: 1, fontFamily: x.unread ? (rtl ? SF.arBold : SF.bold) : undefined }}>{x.name}</STxt>
              {x.unread && <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: SP.indigo }} />}
              <View style={{ flex: 1 }} />
              <Text style={{ fontFamily: SF.mono, fontSize: 11, color: x.unread ? SP.indigoDeep : SP.faint }}>{at(last.at)}</Text>
            </View>
            <STxt v="small" numberOfLines={1} color={x.unread ? SP.ink2 : SP.muted} style={{ fontSize: 13.5 }}>
              {prefix ? <Text style={{ color: last.from === "ai" ? SP.indigoDeep : SP.muted }}>{prefix}</Text> : null}{tx(last.text)}
            </STxt>
            <View style={{ flexDirection: "row", gap: 5, marginTop: 3, flexWrap: "wrap" }}>
              {x.resolvedBy === "ai" && <Tag label={tx(S.aiResolved)} tone="green" icon={<Bot size={11} color="#067647" strokeWidth={2.4} />} />}
              <Tag label={tx(x.topic)} tone="outline" />
              {x.mood === "frustrated" && isOpen && <Tag label={tx(S.moodFrustrated)} tone="red" />}
              {x.mood === "happy" && <Tag label={tx(S.moodHappy)} tone="indigo" />}
              {x.assignee && <Tag label={x.assignee === me ? tx(S.you) : x.assignee.split(" ")[0]} tone="grey" icon={<UserPlus size={10} color={SP.ink2} strokeWidth={2.4} />} />}
            </View>
          </View>
        </Tap>
        )}
      </SwipeRow>
    </Rise>
  );
}

/* ------------------------------------------------------------------ conversation */
function Typing() {
  const { tx } = useI18n();
  const dots = [useSharedValue(0), useSharedValue(0), useSharedValue(0)];
  const reduce = useReducedMotion();
  useEffect(() => { if (!reduce) dots.forEach((d, i) => { d.value = withDelay(i * 140, withRepeat(withSequence(withTiming(-3, { duration: 260 }), withTiming(0, { duration: 260 })), -1)); }); }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const styles = dots.map((d) => useAnimatedStyle(() => ({ transform: [{ translateY: d.value }] }))); // eslint-disable-line react-hooks/rules-of-hooks
  return (
    <View style={[st.bubble, st.them, { flexDirection: "row", gap: 4, paddingVertical: 13 }]} accessibilityLabel={tx(S.typing)}>
      {styles.map((s, i) => <Animated.View key={i} style={[{ width: 6, height: 6, borderRadius: 3, backgroundColor: SP.faint }, s]} />)}
    </View>
  );
}

function Conversation({ th, replies, me, sign, onBack, onSend, onAssign, onUnread, onClose }: {
  th: Thread; replies: Reply[]; me: string; sign: boolean; onBack: () => void; onSend: (text: string, note: boolean) => void; onAssign: (who: string) => void; onUnread: () => void; onClose: () => void;
}) {
  const { tx, num, usd, at, localTime, chan, rtl } = useFmt();
  const { flip } = useI18n();
  const [draft, setDraft] = useState("");
  const [variant, setVariant] = useState(0);
  const [thinking, setThinking] = useState(true);
  const [mode, setMode] = useState<"reply" | "note">("reply");
  const note = mode === "note";
  const [info, setInfo] = useState(false);
  const [more, setMore] = useState(false);
  const [saved, setSaved] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const input = useRef<TextInput>(null);
  const lastCustomer = [...th.msgs].reverse().find((m) => m.from === "customer");
  const kb = lastCustomer ? (lastCustomer.kb ? KB.find((k) => k.id === lastCustomer.kb) : KB.find((k) => k.re.test(tx(lastCustomer.text)))) : undefined;
  const lastReal = th.msgs.filter((m) => m.from !== "note").slice(-1)[0];
  const typing = lastReal?.from === "agent";
  const first = th.name.split(" ")[0];
  const suggestion = tx(kb ? kb.replies[variant % kb.replies.length] : FALLBACK, { first });
  const answered = lastReal?.from === "agent";
  const lt = localTime(th.tz);
  useEffect(() => { setThinking(true); const x = setTimeout(() => setThinking(false), 800); return () => clearTimeout(x); }, [th.msgs.length, variant]);
  useEffect(() => { const x = setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 60); return () => clearTimeout(x); }, [th.msgs.length, typing]);
  const lastAgentId = [...th.msgs].reverse().find((m) => m.from === "agent")?.id;
  const seen = lastAgentId ? th.msgs.findIndex((m) => m.id === lastAgentId) < th.msgs.map((m) => m.from).lastIndexOf("customer") : false;
  const reduce = useReducedMotion();
  const send = () => { if (!draft.trim()) return; onSend(draft.trim(), note); setDraft(""); setVariant(0); };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={st.head}>
        <Tap onPress={onBack} style={st.iconBtn} accessibilityRole="button" accessibilityLabel={tx(S.back)}>
          <View style={{ transform: [{ scaleX: flip }] }}><ChevronLeft size={22} color={SP.ink} /></View>
        </Tap>
        <Tap onPress={() => setInfo(true)} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 10, minWidth: 0 }} accessibilityRole="button" accessibilityLabel={tx(S.details, { name: th.name })}>
          <Avatar name={th.name} channel={th.channel} size={34} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <STxt v="h" numberOfLines={1}>{th.name}</STxt>
            <STxt v="tiny" numberOfLines={1}>{chan(th.channel)}{lt ? ` · ${tx(S.localTime, { t: lt })}` : ""}</STxt>
          </View>
        </Tap>
        <Tap onPress={() => setMore(true)} style={st.iconBtn} accessibilityRole="button" accessibilityLabel={tx(S.more)}><Ellipsis size={20} color={SP.ink} /></Tap>
        <SBtn small title={th.status === "open" ? tx(S.resolve) : tx(S.reopen)} kind={th.status === "open" ? "primary" : "secondary"} onPress={onClose}
          icon={th.status === "open" ? <CheckCheck size={15} color="#fff" strokeWidth={2.4} /> : <RefreshCw size={14} color={SP.ink} strokeWidth={2.4} />} />
      </View>
      <Tap onPress={() => setInfo(true)} accessibilityRole="button" accessibilityLabel={tx(S.orderDetails)} style={st.context}>
        <ShoppingBag size={13} color={SP.muted} />
        <Text style={{ fontFamily: SF.mono, fontSize: 11.5, color: SP.ink2 }}>{th.order.cart ? tx(C.cart) : `${th.order.ref} · ${usd(th.order.total ?? 0)}`}</Text>
        <View style={{ width: 1, height: 12, backgroundColor: SP.line }} />
        <STxt v="tiny" numberOfLines={1} style={{ flex: 1 }}>{tx(th.ltvOrders === 1 ? S.lifetimeOne : S.lifetime, { x: usd(th.ltv, false), n: num(th.ltvOrders) })}</STxt>
        {th.resolvedBy === "ai" ? <Tag label={tx(S.aiResolved)} tone="green" /> : th.mood === "frustrated" && th.status === "open" ? <Tag label={tx(S.moodFrustrated)} tone="red" /> : null}
        <Info size={14} color={SP.faint} />
      </Tap>

      <ScrollView ref={scroll} style={{ backgroundColor: SP.bg }} contentContainerStyle={[wrap, { padding: 14, gap: 4 }]}>
        <View style={{ alignItems: "center", marginBottom: 6 }}>
          <View style={st.dayPill}><STxt v="tiny" style={{ fontSize: 11 }}>{th.msgs[0]?.at === "y" ? tx(S.yesterday) : tx(S.today)}{th.assignee ? ` · ${tx(S.assignedLine, { who: th.assignee === me ? tx(S.youLower) : th.assignee })}` : ""}</STxt></View>
        </View>
        {th.msgs.map((m, idx) => {
          const mine = m.from !== "customer";
          const nextSame = th.msgs[idx + 1]?.from === m.from;
          return (
            <Animated.View key={m.id} entering={reduce ? undefined : FadeInDown.springify().damping(18)} style={[st.bubbleWrap, mine ? { alignSelf: "flex-end", alignItems: "flex-end" } : { alignSelf: "flex-start", alignItems: "flex-start" }, !nextSame && { marginBottom: 8 }]}>
              {m.from === "agent" ? (
                <View style={[st.bubble, st.me]}><STxt v="body" color="#fff">{tx(m.text)}</STxt></View>
              ) : m.from === "note" ? (
                <View style={[st.bubble, st.noteB]}>
                  <View style={st.bLabel}><NotebookPen size={11} color={SP.amber} /><STxt v="tiny" color="#93600a" style={{ fontSize: 10.5 }}>{tx(S.noteLabel)}</STxt></View>
                  <STxt v="body">{tx(m.text)}</STxt>
                </View>
              ) : m.from === "ai" ? (
                <View style={[st.bubble, st.aiB, th.resolvedBy === "ai" && { borderColor: "#a6e9c8" }]}>
                  <View style={st.bLabel}><Bot size={11} color={th.resolvedBy === "ai" ? "#067647" : SP.indigoDeep} /><STxt v="tiny" color={th.resolvedBy === "ai" ? "#067647" : SP.indigoDeep} style={{ fontSize: 10.5 }}>{tx(th.resolvedBy === "ai" ? S.aiLabelDone : S.aiLabel)}</STxt></View>
                  <STxt v="body">{tx(m.text)}</STxt>
                </View>
              ) : (
                <View style={[st.bubble, st.them]}><STxt v="body">{tx(m.text)}</STxt></View>
              )}
              {!nextSame && (
                <Text style={{ fontFamily: SF.mono, fontSize: 10, color: SP.faint, marginTop: 3, marginHorizontal: 4 }}>
                  {at(m.at)}{m.id === lastAgentId ? ` · ${tx(seen ? S.seen : S.delivered)}` : ""}
                </Text>
              )}
            </Animated.View>
          );
        })}
        {typing && th.status === "open" && <Typing />}
      </ScrollView>

      {th.status === "open" && (
        <View style={st.composer}>
          {!note && !answered && (
            <Animated.View entering={FadeIn} style={st.draft}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Sparkles size={14} color={SP.indigo} strokeWidth={2.4} />
                <STxt v="h" color={SP.indigoDeep} style={{ fontSize: 13 }}>{thinking ? tx(S.drafting) : tx(S.aiDraft)}</STxt>
                <View style={{ flex: 1 }} />
                {!thinking && kb && <View style={st.conf}><Text style={{ fontFamily: SF.mono, fontSize: 10.5, color: SP.indigoDeep }}>{tx(S.confident, { n: num(kb.confidence) })}</Text></View>}
              </View>
              {thinking ? (
                <View style={{ gap: 6, paddingVertical: 6 }}>{[0.96, 0.72].map((w) => <View key={w} style={{ height: 9, width: `${w * 100}%`, borderRadius: 5, backgroundColor: SP.panel2 }} />)}</View>
              ) : (
                <Animated.View entering={FadeIn}><STxt v="body" style={{ fontSize: 14 }}>{suggestion}</STxt></Animated.View>
              )}
              {!thinking && (
                <View style={[st.source, !kb && { borderStyle: "dashed" }]} accessible accessibilityLabel={kb ? tx(S.source, { s: tx(kb.source) }) : tx(S.noArticle)}>
                  <FileText size={12} color={SP.muted} />
                  <STxt v="tiny" numberOfLines={1} style={{ flexShrink: 1, fontSize: 11.5 }}>{kb ? tx(kb.source) : tx(S.noArticle)}</STxt>
                </View>
              )}
              <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
                <SBtn small title={tx(S.sendDraft)} disabled={thinking} onPress={() => { onSend(suggestion, false); setVariant(0); }} icon={<Send size={14} color="#fff" strokeWidth={2.4} style={{ transform: [{ scaleX: flip }] }} />} />
                <SBtn small kind="secondary" title={tx(S.editDraft)} disabled={thinking} onPress={() => { setDraft(suggestion); setTimeout(() => input.current?.focus(), 50); }} icon={<PenLine size={13} color={SP.ink} strokeWidth={2.4} />} />
                {kb && kb.replies.length > 1 && <SBtn small kind="ghost" title={tx(S.another)} disabled={thinking} onPress={() => setVariant((v) => v + 1)} icon={<RefreshCw size={13} color={SP.indigoDeep} strokeWidth={2.4} />} />}
              </View>
            </Animated.View>
          )}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Segmented value={mode} onChange={setMode} items={[{ key: "reply", label: tx(S.reply) }, { key: "note", label: tx(S.internalNote), tone: "#93600a" }]} />
            <View style={{ flex: 1 }} />
            <Tap onPress={() => setSaved(true)} accessibilityRole="button" accessibilityLabel={tx(S.savedReplies)} style={[st.iconBtn, { borderWidth: 1, borderColor: SP.line, width: 34, height: 34, borderRadius: 8 }]}><MessageSquareText size={16} color={SP.ink2} /></Tap>
          </View>
          <View style={{ flexDirection: "row", gap: 8, alignItems: "flex-end" }}>
            <TextInput ref={input} value={draft} onChangeText={setDraft} placeholder={note ? tx(S.writeNote) : tx(S.writeReply)} placeholderTextColor={SP.faint} multiline accessibilityLabel={note ? tx(S.internalNote) : tx(S.reply)}
              style={[st.input, { fontFamily: rtl ? SF.ar : SF.regular, textAlign: rtl ? "right" : "left" }, note && { backgroundColor: SP.amberSoft, borderColor: "#f1d48c" }]} />
            <Tap disabled={!draft.trim()} onPress={send} accessibilityRole="button" accessibilityLabel={note ? tx(S.addNote) : tx(S.send)} style={[st.send, { backgroundColor: note ? SP.amber : SP.indigo }]}>
              {note ? <NotebookPen size={18} color="#fff" /> : <View style={{ transform: [{ scaleX: flip }] }}><Send size={18} color="#fff" /></View>}
            </Tap>
          </View>
          {sign && !note && <STxt v="tiny" style={{ fontSize: 11 }}>{tx(S.signedAs, { name: me.split(" ")[0] })}</STxt>}
        </View>
      )}

      <Sheet open={info} onClose={() => setInfo(false)} title={th.name}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 6, gap: 12 }}>
          <SGroup>
            <Row icon={Mail} label={th.email} />
            <Row icon={MapPin} label={tx(th.location)} sub={lt ? tx(S.localTimeRow, { t: lt }) : undefined} />
            <Row icon={th.channel === "whatsapp" ? MessageCircle : th.channel === "web" ? Globe : Mail} label={chan(th.channel)} sub={tx(S.earlier, { n: num(th.past) })} last />
          </SGroup>
          {th.orders.length > 0 && (
            <SGroup title={tx(S.ordersTitle, { x: usd(th.ltv) })}>
              {th.orders.map((o, k) => (
                <View key={o.id} style={[st.orderRow, k > 0 && { borderTopWidth: 1, borderColor: SP.line }]}>
                  <View style={{ flex: 1 }}><STxt v="h" style={{ fontSize: 14 }}>{tx(o.item)}</STxt><STxt v="tiny">{o.id} · {tx(o.state)}</STxt></View>
                  <Text style={{ fontFamily: SF.mono, fontSize: 12.5, color: SP.ink }}>{usd(o.total)}</Text>
                </View>
              ))}
            </SGroup>
          )}
        </ScrollView>
      </Sheet>
      <Sheet open={more} onClose={() => setMore(false)} title={tx(S.conversation)}>
        <View style={{ padding: 16, paddingTop: 6, gap: 12 }}>
          <SGroup title={tx(S.assignTo)}>
            {[me, ...TEAM].map((who, k, a) => (
              <Row key={who} icon={UserPlus} label={who === me ? tx(S.youSuffix, { name: who }) : who} value={th.assignee === who ? tx(S.assigned) : undefined} onPress={() => { onAssign(who); setMore(false); }} last={k === a.length - 1} />
            ))}
          </SGroup>
          <SGroup>
            <Row icon={Inbox} label={tx(S.markUnread)} onPress={() => { setMore(false); onUnread(); }} last />
          </SGroup>
        </View>
      </Sheet>
      <Sheet open={saved} onClose={() => setSaved(false)} title={tx(S.savedReplies)}>
        <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 6, gap: 8 }}>
          {replies.length === 0 && <STxt v="small">{tx(S.noSaved)}</STxt>}
          {replies.map((r) => (
            <Tap key={r.id} onPress={() => { const t = tx(r.text); setDraft((d) => (d ? `${d} ${t}` : t)); setSaved(false); setMode("reply"); }} accessibilityRole="button" accessibilityLabel={tx(S.insert, { t: tx(r.title) })}
              style={st.replyRow}>
              <STxt v="h" style={{ fontSize: 14 }}>{tx(r.title)}</STxt>
              <STxt v="small" numberOfLines={2}>{tx(r.text)}</STxt>
            </Tap>
          ))}
        </ScrollView>
      </Sheet>
    </KeyboardAvoidingView>
  );
}

/* ------------------------------------------------------------------ you */
function You({ name, setName, status, onStatus, prefs, setPrefs, replies, setReplies, onReset }: {
  name: string; setName: (v: string) => void; status: Status; onStatus: () => void; prefs: Prefs; setPrefs: (p: Prefs) => void; replies: Reply[]; setReplies: (r: Reply[]) => void; onReset: () => void;
}) {
  const { tx, rtl } = useFmt();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (k: keyof Prefs) => (v: boolean) => setPrefs({ ...prefs, [k]: v });
  useEffect(() => { if (adding) { setTitle(""); setText(""); } }, [adding]);
  useEffect(() => { if (editing) setDraftName(name); }, [editing, name]);
  const field = [st.field, { fontFamily: rtl ? SF.ar : SF.regular, textAlign: rtl ? "right" as const : "left" as const }];
  const s = STATUS[status];
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[wrap, { padding: 16, gap: 18, paddingBottom: 32 }]}>
        <Rise i={0}><STxt v="title" accessibilityRole="header">{tx(S.youTab)}</STxt></Rise>
        <Rise i={1} style={st.profile}>
          <View>
            <Avatar name={name} size={52} solid />
            <View style={{ position: "absolute", bottom: -2, end: -2, width: 14, height: 14, borderRadius: 7, backgroundColor: s.color, borderWidth: 2.5, borderColor: SP.bg }} />
          </View>
          <View style={{ flex: 1, gap: 1 }}>
            <STxt v="h" style={{ fontSize: 17 }}>{name}</STxt>
            <STxt v="small">{tx(S.role)}</STxt>
          </View>
          <SBtn small kind="secondary" title={tx(S.edit)} a11y={tx(S.editName)} onPress={() => setEditing(true)} />
        </Rise>
        <Rise i={2}>
          <SGroup title={tx(S.availability)}>
            <Row icon={Zap} label={tx(S.status)} value={tx(s.label)} sub={tx(s.sub)} onPress={onStatus} last />
          </SGroup>
        </Rise>
        <Rise i={3}>
          <SGroup title={tx(S.notifications)}>
            <ToggleRow icon={MessageCircle} label={tx(S.nNew)} value={prefs.newChats} onChange={toggle("newChats")} />
            <ToggleRow icon={Bot} label={tx(S.nHandoff)} sub={tx(S.nHandoffSub)} value={prefs.handoffs} onChange={toggle("handoffs")} />
            <ToggleRow icon={BellRing} label={tx(S.nMentions)} value={prefs.mentions} onChange={toggle("mentions")} last />
          </SGroup>
        </Rise>
        <Rise i={4}>
          <SGroup title={tx(S.replies)}>
            <ToggleRow icon={NotebookPen} label={tx(S.sign)} sub={tx(S.signSub, { name: name.split(" ")[0] })} value={prefs.sign} onChange={toggle("sign")} />
            {replies.map((r) => (
              <View key={r.id} style={st.savedRow}>
                <View style={{ flex: 1 }}><STxt v="h" style={{ fontSize: 14.5 }}>{tx(r.title)}</STxt><STxt v="small" numberOfLines={1} style={{ fontSize: 12.5 }}>{tx(r.text)}</STxt></View>
                <Tap onPress={() => { setReplies(replies.filter((x) => x.id !== r.id)); toast(tx(S.replyDeleted)); }} accessibilityRole="button" accessibilityLabel={tx(S.deleteReply, { t: tx(r.title) })} style={st.iconBtn}><Trash size={16} color={SP.muted} /></Tap>
              </View>
            ))}
            <Row icon={Plus} label={tx(S.newReply)} onPress={() => setAdding(true)} last />
          </SGroup>
        </Rise>
        <Rise i={5}>
          <SGroup title={tx(S.language)}>
            <LanguageRow icon={Globe} last />
          </SGroup>
        </Rise>
        <Rise i={6}>
          <SGroup title={tx(S.data)} footer={tx(S.dataFooter)}>
            <Row icon={RefreshCw} label={tx(S.startOver)} danger onPress={() => setConfirmReset(true)} last />
          </SGroup>
        </Rise>
        <Text style={{ fontFamily: SF.mono, fontSize: 11, color: SP.faint, textAlign: "center" }}>Supportly 1.0.0 · {tx(KIT.example)}</Text>
      </ScrollView>
      <Sheet open={editing} onClose={() => setEditing(false)} title={tx(S.yourName)}>
        <View style={{ padding: 16, paddingTop: 6, gap: 10 }}>
          <STxt v="label">{tx(S.fullName)}</STxt>
          <TextInput value={draftName} onChangeText={setDraftName} autoFocus accessibilityLabel={tx(S.fullName)} style={field} />
          <SBtn title={tx(S.save)} disabled={!draftName.trim()} onPress={() => { setName(draftName.trim()); setEditing(false); toast(tx(S.nameUpdated)); }} />
        </View>
      </Sheet>
      <Sheet open={adding} onClose={() => setAdding(false)} title={tx(S.newReply)}>
        <View style={{ padding: 16, paddingTop: 6, gap: 10 }}>
          <STxt v="label">{tx(S.title)}</STxt>
          <TextInput value={title} onChangeText={setTitle} placeholder={tx(S.titlePh)} placeholderTextColor={SP.faint} accessibilityLabel={tx(S.title)} style={field} />
          <STxt v="label">{tx(S.message)}</STxt>
          <TextInput value={text} onChangeText={setText} multiline placeholder={tx(S.messagePh)} placeholderTextColor={SP.faint} accessibilityLabel={tx(S.message)} style={[field, { minHeight: 96, paddingTop: 12, textAlignVertical: "top" }]} />
          <SBtn title={tx(S.saveReply)} disabled={!title.trim() || !text.trim()} onPress={() => { setReplies([...replies, { id: uid(), title: title.trim(), text: text.trim() }]); setAdding(false); toast(tx(S.replyAdded)); }} />
        </View>
      </Sheet>
      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title={tx(S.startOverQ)}>
        <View style={{ padding: 16, paddingTop: 6, gap: 10 }}>
          <STxt v="body" color={SP.muted}>{tx(S.startOverBody)}</STxt>
          <SBtn title={tx(S.resetAll)} kind="danger" onPress={() => { setConfirmReset(false); onReset(); }} />
          <SBtn title={tx(S.keepData)} kind="secondary" onPress={() => setConfirmReset(false)} />
        </View>
      </Sheet>
    </View>
  );
}

/* ------------------------------------------------------------------ first run */
function MiniRow({ name, c, text, tag }: { name: string; c: Channel; text: string; tag?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "center", paddingVertical: 9, paddingHorizontal: 12, borderBottomWidth: 1, borderColor: SP.line }}>
      <Avatar name={name} channel={c} size={30} />
      <View style={{ flex: 1, gap: 2 }}>
        <STxt v="h" style={{ fontSize: 13 }}>{name}</STxt>
        <STxt v="small" numberOfLines={1} style={{ fontSize: 12 }}>{text}</STxt>
      </View>
      {tag}
    </View>
  );
}

function Intro({ onDone }: { onDone: () => void }) {
  const { tx, rtl } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const dir = useRef(1);
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;
  const go = (n: number) => { if (n < 0 || n > 2) return; dir.current = n > i ? 1 : -1; setI(n); };
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderRelease: (_, g) => {
      const dx = rtlRef.current ? -g.dx : g.dx;
      if (dx < -40) setI((x) => { dir.current = 1; return Math.min(2, x + 1); });
      if (dx > 40) setI((x) => { dir.current = -1; return Math.max(0, x - 1); });
    },
  })).current;
  const arts = [
    <View key="a" style={st.mock}>
      <MiniRow name="Priya Shah" c="whatsapp" text={tx(C.m1)} tag={<View style={{ width: 3, height: 26, borderRadius: 2, backgroundColor: SP.red }} />} />
      <MiniRow name="Tom Becker" c="web" text={tx(C.m2)} tag={<View style={{ width: 3, height: 26, borderRadius: 2, backgroundColor: SP.orange }} />} />
      <MiniRow name="Noah Kim" c="email" text={tx(C.m5)} tag={<Tag label={tx(S.aiResolved)} tone="green" />} />
    </View>,
    <View key="b" style={[st.mock, { padding: 12, gap: 8 }]}>
      <View style={[st.bubble, st.them, { alignSelf: "flex-start" }]}><STxt v="small" color={SP.ink} style={{ fontSize: 12.5 }}>{tx(C.m2)}</STxt></View>
      <View style={[st.draft, { marginTop: 4 }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}><Sparkles size={13} color={SP.indigo} /><STxt v="h" color={SP.indigoDeep} style={{ fontSize: 12.5 }}>{tx(S.aiDraft)}</STxt></View>
        <STxt v="small" color={SP.ink} numberOfLines={2} style={{ fontSize: 12.5 }}>{tx(KB[2].replies[0], { first: "Tom" })}</STxt>
        <View style={st.source}><FileText size={11} color={SP.muted} /><STxt v="tiny" style={{ fontSize: 11 }}>{tx(KB[2].source)}</STxt></View>
      </View>
    </View>,
    <View key="c" style={[st.mock, { padding: 12, gap: 10 }]}>
      <AiStrip />
      <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
        <Tag label={tx(S.aiResolved)} tone="green" icon={<Bot size={11} color="#067647" />} />
        <Tag label={tx(C.tReturn)} tone="outline" />
        <Tag label={tx(C.tDelivery)} tone="outline" />
        <Tag label={tx(C.tAddress)} tone="outline" />
      </View>
    </View>,
  ];
  const slides = [{ t: S.ob1t, b: S.ob1b }, { t: S.ob2t, b: S.ob2b }, { t: S.ob3t, b: S.ob3b }];
  const last = i === 2;
  const enter = reduce ? undefined : ((dir.current > 0) !== rtl ? FadeInRight : FadeInLeft).duration(300);
  return (
    <Screen>
      <View style={[wrap, { flex: 1, padding: 20, paddingBottom: 24, maxWidth: 520 }]}>
        <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }} accessibilityLabel={tx(KIT.step, { i: i + 1, n: 3 })}>
          {[0, 1, 2].map((k) => (
            <Tap key={k} haptics="select" onPress={() => go(k)} accessibilityRole="button" accessibilityLabel={tx(S.goTo, { n: k + 1 })} style={{ flex: 1, paddingVertical: 8 }}>
              <View style={{ height: 3, borderRadius: 2, backgroundColor: k <= i ? SP.indigo : SP.panel2 }} />
            </Tap>
          ))}
          {!last ? <Tap onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(KIT.skipIntro)} style={{ paddingStart: 10, paddingVertical: 6 }}><STxt v="h" color={SP.muted} style={{ fontSize: 14 }}>{tx(KIT.skip)}</STxt></Tap> : null}
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10 }}>
          <View style={st.logo}><Text style={{ fontFamily: SF.bold, fontSize: 12, color: "#fff" }}>S</Text></View>
          <Text style={{ fontFamily: SF.bold, fontSize: 16, color: SP.ink, letterSpacing: -0.3 }}>Supportly</Text>
          <View style={{ flex: 1 }} />
          <ConceptPill />
        </View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={enter} style={{ flex: 1, justifyContent: "center", gap: 14 }}>
            <View style={{ marginBottom: 18 }}>{arts[i]}</View>
            <Text accessibilityRole="header" style={{ fontFamily: rtl ? SF.arBold : SF.bold, fontSize: rtl ? 28 : 31, lineHeight: rtl ? 44 : 35, letterSpacing: rtl ? 0 : -0.9, color: SP.ink }}>{tx(slides[i].t)}</Text>
            <STxt v="body" color={SP.muted} style={{ fontSize: 16, lineHeight: rtl ? 28 : 23 }}>{tx(slides[i].b)}</STxt>
          </Animated.View>
        </View>
        <SBtn title={last ? tx(S.obCta) : tx(KIT.next)} onPress={() => (last ? onDone() : go(i + 1))} />
      </View>
    </Screen>
  );
}

const st = StyleSheet.create({
  logo: { width: 22, height: 22, borderRadius: 6, backgroundColor: SP.indigo, alignItems: "center", justifyContent: "center" },
  strip: { borderRadius: 12, borderWidth: 1, borderColor: SP.line, paddingHorizontal: 12, paddingVertical: 10, gap: 8, backgroundColor: SP.bg },
  metric: { fontFamily: SF.mono, fontSize: 14, color: SP.ink, fontVariant: ["tabular-nums"] },
  search: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: SP.panel, height: 40 },
  searchInput: { flex: 1, height: 40, fontSize: 14.5, color: SP.ink, ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : {}) },
  filter: { flexDirection: "row", alignItems: "center", gap: 5, height: 30, paddingHorizontal: 10, borderRadius: 7, borderWidth: 1, borderColor: SP.line, backgroundColor: SP.bg },
  groupHead: { flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 16, paddingTop: 6, paddingBottom: 8 },
  row: { flexDirection: "row", gap: 12, paddingVertical: 12, paddingStart: 16, paddingEnd: 16, borderBottomWidth: 1, borderColor: "#f0f1f4", backgroundColor: SP.bg },
  prio: { position: "absolute", start: 0, top: 10, bottom: 10, width: 3, borderTopEndRadius: 2, borderBottomEndRadius: 2 },
  head: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 8, borderBottomWidth: 1, borderColor: SP.line, backgroundColor: SP.bg },
  iconBtn: { width: 38, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  context: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 7, backgroundColor: SP.panel, borderBottomWidth: 1, borderColor: SP.line },
  dayPill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, backgroundColor: SP.panel },
  bubbleWrap: { maxWidth: "84%" },
  bubble: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 16 },
  them: { backgroundColor: "#f1f2f6", borderBottomStartRadius: 5 },
  me: { backgroundColor: SP.indigo, borderBottomEndRadius: 5 },
  aiB: { backgroundColor: SP.bg, borderWidth: 1, borderColor: SP.indigoLine, borderBottomEndRadius: 5 },
  noteB: { backgroundColor: SP.amberSoft, borderWidth: 1, borderStyle: "dashed", borderColor: "#ecc66a", borderBottomEndRadius: 5 },
  bLabel: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 3 },
  composer: { gap: 8, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12, borderTopWidth: 1, borderColor: SP.line, backgroundColor: SP.bg },
  draft: { borderRadius: 12, borderWidth: 1, borderColor: SP.indigoLine, backgroundColor: "#fbfbff", padding: 11, gap: 8 },
  conf: { paddingHorizontal: 6, height: 18, borderRadius: 5, backgroundColor: SP.indigoSoft, justifyContent: "center" },
  source: { flexDirection: "row", alignItems: "center", gap: 5, alignSelf: "flex-start", paddingHorizontal: 8, height: 24, borderRadius: 6, borderWidth: 1, borderColor: SP.line, backgroundColor: SP.bg, maxWidth: "100%" },
  input: { flex: 1, minHeight: 42, maxHeight: 120, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: SP.line, backgroundColor: SP.bg, fontSize: 14.5, color: SP.ink, ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : {}) },
  send: { width: 42, height: 42, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  pick: { flexDirection: "row", alignItems: "center", gap: 12, padding: 13, borderRadius: 12, borderWidth: 1 },
  orderRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingVertical: 11 },
  replyRow: { gap: 3, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: SP.line },
  savedRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingStart: 14, paddingEnd: 6, minHeight: 56, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: SP.line },
  field: { minHeight: 46, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: SP.line, fontSize: 15, color: SP.ink },
  profile: { flexDirection: "row", alignItems: "center", gap: 14 },
  mock: { borderRadius: 14, borderWidth: 1, borderColor: SP.line, backgroundColor: SP.bg, overflow: "hidden", ...(Platform.OS === "web" ? ({ boxShadow: "0 10px 30px rgba(16,19,31,.08)" } as object) : { elevation: 3 }) },
});
