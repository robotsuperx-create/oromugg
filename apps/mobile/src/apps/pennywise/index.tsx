import { ChevronRight, Delete, Plus, Search, X } from "@/kit/icons";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PanResponder, Platform, ScrollView, Share, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import Animated, { FadeIn, FadeInLeft, FadeInRight, FadeOut, LinearTransition, useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { KIT, useI18n } from "@/kit/i18n";
import { haptic, Rise, Scene, Tap, useCountUp } from "@/kit/motion";
import { LanguageRow, Row, ToggleRow } from "@/kit/settings";
import { uid, usePref, useStore } from "@/kit/store";
import { ConceptPill, Screen, Sheet, useToast } from "@/kit/ui";
import { CAT_NAMES, CUR_NAMES, NOTES, S, type NoteKey } from "@/looks/pennywise/copy";
import { ChequeArt, DoubleRule, Envelope, EnvelopeArt, Hair, LedgerArt, Leader, LineField, PBtn, PF, PW, Ruled, Stamp, TabRow, Tick, Txt } from "@/looks/pennywise/ui";

/* ------------------------------------------------------------------ data */
type CatId = keyof typeof CAT_NAMES;
const CATS: { id: CatId; color: string }[] = [
  { id: "home", color: PW.ink },
  { id: "food", color: PW.green },
  { id: "eat", color: PW.brass },
  { id: "move", color: "#4d6283" },
  { id: "fun", color: "#7d4a62" },
];
const BUDGETS: Record<string, number> = { home: 900, food: 450, eat: 180, move: 120, fun: 150 };
const catOf = (id: string) => CATS.find((c) => c.id === id) ?? CATS[0];
/** nk: key of a built-in note (first month, bills), kept until the note is edited, so it follows the language. */
type Exp = { id: string; amount: number; cat: string; note: string; nk?: NoteKey; date: string };
type Tab = "ledger" | "bills" | "entries" | "account";
const TABS = ["ledger", "bills", "entries", "account"] as const;
type Currency = "USD" | "EUR" | "GBP" | "MAD";
const CUR: Record<Currency, { sym: string }> = { USD: { sym: "$" }, EUR: { sym: "€" }, GBP: { sym: "£" }, MAD: { sym: "DH" } };
type Prefs = { reminder: boolean; weekly: boolean; rollover: boolean };
const PREFS: Prefs = { reminder: true, weekly: true, rollover: false };
/** Regular bills, by day of the month. */
const BILLS = [
  { id: "b1" as const, amount: 55, day: 18, cat: "home" },
  { id: "b2" as const, amount: 35, day: 22, cat: "home" },
  { id: "b3" as const, amount: 10.99, day: 27, cat: "fun" },
  { id: "b4" as const, amount: 39, day: 3, cat: "fun" },
];
type Bill = (typeof BILLS)[number];

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const ago = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
const dom = new Date().getDate();
const thisMonth = iso(new Date()).slice(0, 7);
const enOf = (k: NoteKey) => { const n = NOTES[k]; return typeof n === "string" ? n : n.en; };
// the month so far, spread across the days that have passed
const FIRST: Exp[] = ([
  [820, "home", "rent", 0.95], [64.1, "home", "power", 0.6], [86.4, "food", "tj", 0.85], [62.1, "food", "market", 0.4],
  [41.3, "food", "wf", 0.15], [23.5, "eat", "ramen", 0.7], [18, "eat", "coffee", 0.3], [45, "move", "transit", 0.9],
  [12.6, "move", "ride", 0.2], [38, "fun", "concert", 0.5],
] as [number, CatId, NoteKey, number][]).map(([amount, cat, nk, f], i) => ({ id: `s${i}`, amount, cat, nk, note: enOf(nk), date: ago(Math.round((dom - 1) * f)) }));

/* ------------------------------------------------------------------ formatting */
const CurCtx = createContext<Currency>("USD");
function useFmt() {
  const cur = useContext(CurCtx);
  const { num, lang, rtl, tx, locale } = useI18n();
  const sym = CUR[cur].sym;
  /** Money with its symbol, placed the way each language writes it. */
  const money = useCallback((n: number, cents = true) => {
    const s = num(Math.abs(n), { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
    const neg = n < 0 ? "−" : "";
    const out = lang === "en" && cur !== "MAD" ? `${neg}${sym}${s}` : `${neg}${s} ${sym}`;
    return rtl ? `⁦${out}⁩` : out;
  }, [num, lang, rtl, cur, sym]);
  /** A ledger column figure: no symbol, always two decimals. */
  const fig = useCallback((n: number) => `${n < 0 ? "−" : ""}${num(Math.abs(n), { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, [num]);
  const noteOf = useCallback((e: Pick<Exp, "nk" | "note" | "cat">) => (e.nk ? tx(NOTES[e.nk]) : e.note || tx(CAT_NAMES[e.cat as CatId] ?? CAT_NAMES.home)), [tx]);
  const catName = useCallback((id: string) => tx(CAT_NAMES[id as CatId] ?? CAT_NAMES.home), [tx]);
  const dayLabel = useCallback((d: string) => (d === ago(0) ? tx(S.today) : d === ago(1) ? tx(S.yesterday)
    : new Date(d + "T12:00:00").toLocaleDateString(locale, { weekday: "long", month: "short", day: "numeric", numberingSystem: "latn" })), [tx, locale]);
  const short = useCallback((d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, { numberingSystem: "latn", ...o }), [locale]);
  return { money, fig, sym, cur, noteOf, catName, dayLabel, short };
}

function exportCsv(rows: string[][], currency: Currency) {
  const safe = (v: string) => { const s = /^[=+\-@]/.test(v) ? `'${v}` : v; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const csv = rows.map((r) => r.map(safe).join(",")).join("\n");
  if (Platform.OS === "web") {
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = `pennywise-${thisMonth}-${currency}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } else {
    Share.share({ title: `Pennywise ${thisMonth}`, message: csv }).catch(() => {});
  }
}

/* ------------------------------------------------------------------ app */
export default function Pennywise() {
  const toast = useToast();
  const { tx } = useI18n();
  const [tab, setTab] = useState<Tab>("ledger");
  const [adding, setAdding] = useState(false);
  const [list, setList] = useStore<Exp[]>("pennywise-v2", FIRST);
  const [budgets, setBudgets] = usePref<Record<string, number>>("pennywise:budgets", BUDGETS);
  const [currency, setCurrency] = usePref<Currency>("pennywise:currency", "USD");
  const [name, setName] = usePref("pennywise:name", "Sam Lee");
  const [prefs, setPrefs] = usePref<Prefs>("pennywise:prefs", PREFS);
  const [onboarded, setOnboarded, ready] = usePref("pennywise:onboarded", false);
  const [editing, setEditing] = useState<Exp | null>(null);
  const month = useMemo(() => list.filter((e) => e.date.startsWith(thisMonth)), [list]);
  const save = (e: Exp, msg: string) => { setList((l) => (l.some((x) => x.id === e.id) ? l.map((x) => (x.id === e.id ? e : x)) : [e, ...l])); haptic("success"); toast(msg); };
  const bills = useBills(month);
  const unpaid = bills.filter((b) => !b.paid && b.inDays <= 14).length;

  if (!ready) return <View style={{ flex: 1, backgroundColor: PW.paper }} />;
  if (!onboarded) return <Intro onDone={() => setOnboarded(true)} />;

  return (
    <CurCtx.Provider value={currency}>
      <Screen>
        {adding ? (
          <Entry list={list} count={month.length} onClose={() => setAdding(false)}
            onSave={(e, label) => { save(e, tx(S.saved, { x: label })); setAdding(false); setTab("ledger"); }} />
        ) : (
          <>
            <Masthead tab={tab} setTab={setTab} unpaid={unpaid} />
            <Scene k={tab} order={TABS}>
              {tab === "ledger" && <Ledger list={month} budgets={budgets} name={name} bills={bills} onBills={() => setTab("bills")}
                onBudget={(cat, v, label) => { setBudgets({ ...budgets, [cat]: v }); toast(tx(S.budgetSet, { cat: label })); }}
                onOpen={setEditing} />}
              {tab === "bills" && <Bills bills={bills} onPay={(b, label) => save({ id: uid(), amount: b.amount, cat: b.cat, note: enOf(b.id), nk: b.id, date: ago(0) }, tx(S.markedPaid, { name: label }))} />}
              {tab === "entries" && <Entries list={list} budgets={budgets} onOpen={setEditing} />}
              {tab === "account" && (
                <Account name={name} setName={setName} currency={currency} setCurrency={setCurrency} prefs={prefs} setPrefs={setPrefs}
                  budget={Object.values(budgets).reduce((a, b) => a + b, 0)} month={month}
                  onReset={() => { setList(FIRST); setBudgets(BUDGETS); setCurrency("USD"); setPrefs(PREFS); setName("Sam Lee"); setTab("ledger"); toast(tx(S.resetDone)); }} />
              )}
            </Scene>
            {tab !== "account" && <Dock onPress={() => setAdding(true)} />}
          </>
        )}
        <ExpenseSheet exp={editing} onClose={() => setEditing(null)}
          onSave={(e) => { save(e, tx(S.updated)); setEditing(null); }}
          onDelete={(id) => { setList((l) => l.filter((x) => x.id !== id)); setEditing(null); toast(tx(S.deleted)); }} />
      </Screen>
    </CurCtx.Provider>
  );
}

function useBills(month: Exp[]) {
  return useMemo(() => {
    const now = new Date();
    return BILLS.map((b) => {
      const due = new Date(now.getFullYear(), now.getMonth() + (b.day < dom ? 1 : 0), b.day);
      const inDays = Math.round((due.getTime() - new Date(now.getFullYear(), now.getMonth(), dom).getTime()) / 86_400_000);
      const paid = month.some((e) => e.nk === b.id || e.note === enOf(b.id));
      return { ...b, due, inDays, paid };
    }).sort((a, b) => a.inDays - b.inDays);
  }, [month]);
}
type BillRow = ReturnType<typeof useBills>[number];

/* ------------------------------------------------------------------ chrome */
const wrap = { width: "100%", maxWidth: 600, alignSelf: "center" } as const;

function Masthead({ tab, setTab, unpaid }: { tab: Tab; setTab: (t: Tab) => void; unpaid: number }) {
  const { tx } = useI18n();
  return (
    <View style={[wrap, { paddingHorizontal: 20, paddingTop: 8 }]}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 40 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
          <View style={st.seal}><Text style={st.sealP}>P</Text></View>
          <Text style={st.wordmark} accessibilityRole="header">Pennywise</Text>
        </View>
        <ConceptPill />
      </View>
      <TabRow<Tab> value={tab} onChange={setTab} tabs={[
        { key: "ledger", label: tx(S.tabLedger) },
        { key: "bills", label: tx(S.tabBills), badge: unpaid || undefined, a11y: unpaid ? `${tx(S.tabBills)}, ${tx(S.unpaidBills, { n: unpaid })}` : undefined },
        { key: "entries", label: tx(S.tabEntries) },
        { key: "account", label: tx(S.tabAccount) },
      ]} />
    </View>
  );
}

function Dock({ onPress }: { onPress: () => void }) {
  const { tx } = useI18n();
  const ins = useSafeAreaInsets();
  return (
    <View style={{ backgroundColor: PW.paper, paddingBottom: Math.max(ins.bottom, 12) }}>
      <DoubleRule color={PW.rule} />
      <View style={[wrap, { paddingHorizontal: 20, paddingTop: 10 }]}>
        <PBtn title={tx(S.recordExpense)} onPress={onPress} icon={<Plus size={17} color={PW.paper2} strokeWidth={2.2} />} />
      </View>
    </View>
  );
}

function Caps({ children, end }: { children: string; end?: ReactNode }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: 10, marginTop: 6 }}>
      <Txt v="caps" accessibilityRole="header">{children}</Txt>
      {end}
    </View>
  );
}

/* ------------------------------------------------------------------ ledger (home) */
function Figure({ value }: { value: number }) {
  const { lang } = useI18n();
  const { fig, sym, cur } = useFmt();
  const v = useCountUp(value, 900);
  const s = fig(Math.abs(v));
  const int = s.slice(0, -3);
  const dec = s.slice(-3);
  const before = lang === "en" && cur !== "MAD";
  const neg = value < 0;
  const color = neg ? PW.brick : PW.ink;
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", direction: "ltr", alignSelf: "flex-start" }}>
      {neg && <Text style={[st.figSm, { color, marginTop: 10 }]}>−</Text>}
      {before && <Text style={[st.figSm, { color, marginTop: 10, marginEnd: 2 }]}>{sym}</Text>}
      <Text style={[st.fig, { color }]}>{int}</Text>
      <Text style={[st.figSm, { color, marginTop: 10 }]}>{dec}</Text>
      {!before && <Text style={[st.figSm, { color, marginTop: 10, marginStart: 6 }]}>{sym}</Text>}
    </View>
  );
}

function Ledger({ list, budgets, name, bills, onBills, onBudget, onOpen }: {
  list: Exp[]; budgets: Record<string, number>; name: string; bills: BillRow[]; onBills: () => void; onBudget: (cat: string, v: number, label: string) => void; onOpen: (e: Exp) => void;
}) {
  const { tx, num, flip } = useI18n();
  const { money, catName, short } = useFmt();
  const [cat, setCat] = useState<string | null>(null);
  const [gridW, setGridW] = useState(0);
  const now = new Date();
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const budget = CATS.reduce((a, c) => a + (budgets[c.id] ?? 0), 0);
  const spent = list.reduce((a, e) => a + e.amount, 0);
  const left = budget - spent;
  const daysLeft = days - dom + 1;
  const perDay = left / Math.max(1, daysLeft);
  const byCat = CATS.map((c) => ({ ...c, budget: budgets[c.id] ?? 0, spent: list.filter((e) => e.cat === c.id).reduce((a, e) => a + e.amount, 0) }));
  // cumulative spend per day vs an even pace line
  const W = 320, H = 118;
  const cum = useMemo(() => {
    const out: number[] = [];
    let run = 0;
    for (let d = 1; d <= dom; d++) {
      const key = iso(new Date(now.getFullYear(), now.getMonth(), d));
      run += list.filter((e) => e.date === key).reduce((a, e) => a + e.amount, 0);
      out.push(run);
    }
    return out;
  }, [list]); // eslint-disable-line react-hooks/exhaustive-deps
  const yMax = Math.max(budget, spent) * 1.08 || 1;
  const X = (d: number) => (d / (days - 1)) * W;
  const Y = (v: number) => H - (v / yMax) * H;
  const line = cum.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  // Fixed bills land once a month; only day-to-day spending is projected forward.
  const fixed = byCat.find((c) => c.id === "home")!.spent;
  const pace = fixed + ((spent - fixed) / Math.max(1, dom)) * days;

  // The category most likely to overshoot, if any.
  const insight = useMemo(() => {
    const proj = byCat.filter((c) => c.id !== "home" && c.budget > 0).map((c) => ({ ...c, over: (c.spent / Math.max(1, dom)) * days - c.budget }));
    const worst = proj.sort((a, b) => b.over - a.over)[0];
    if (worst && worst.spent > worst.budget) return { warn: true, text: tx(S.insightOver, { cat: catName(worst.id), x: money(worst.spent - worst.budget, false) }) };
    if (worst && worst.over > 5) return { warn: true, text: tx(S.insightPace, { cat: catName(worst.id), x: money(worst.over, false), y: money((worst.budget - worst.spent) / Math.max(1, daysLeft)) }) };
    return { warn: false, text: tx(S.insightOk, { x: money(Math.max(0, budget - pace), false) }) };
  }, [list, budgets, tx, money]); // eslint-disable-line react-hooks/exhaustive-deps

  const hour = now.getHours();
  const greet = tx(hour < 12 ? S.morning : hour < 18 ? S.afternoon : S.evening, { name: name.split(" ")[0] });
  const next = bills.find((b) => !b.paid && b.inDays <= 14);
  const open = cat ? byCat.find((c) => c.id === cat)! : null;
  const gap = 12;
  const half = gridW ? (gridW - gap) / 2 : 0;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.page}>
        <Rise i={0} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <Txt v="caps" color={PW.muted}>{short(now, { month: "long", year: "numeric" })}</Txt>
          <Txt v="monoSm">{tx(S.dayOf, { d: num(dom), n: num(days) })}</Txt>
        </Rise>
        <Rise i={1}><Txt v="italic" style={{ fontSize: 17 }}>{greet}</Txt></Rise>

        <Rise i={2} style={{ marginTop: 8, gap: 2 }}>
          <Txt v="caps">{tx(left < 0 ? S.overBudget : S.leftToSpend)}</Txt>
          <View accessible accessibilityLabel={`${tx(left < 0 ? S.overBudget : S.leftToSpend)}: ${money(left)}. ${tx(S.ofBudgeted, { total: money(budget, false) })}`}>
            <Figure value={left} />
          </View>
          <Txt v="small" style={{ fontSize: 13.5 }}>{tx(S.ofBudgeted, { total: money(budget, false) })} · {tx(S.spentSoFar, { x: money(spent) })}</Txt>
        </Rise>

        <Rise i={3} style={{ gap: 12, marginTop: 4 }}>
          <DoubleRule />
          {left < 0
            ? <Leader label={tx(S.dailyAllowance)} value={money(0)} valueColor={PW.brick} sub={tx(S.overBy, { x: money(-left) })} />
            : <Leader label={tx(S.dailyAllowance)} value={money(perDay)} sub={daysLeft === 1 ? tx(S.forOneDay) : tx(S.forDays, { n: num(daysLeft) })} />}
          <Leader label={tx(S.monthEnd)} value={money(pace, false)} valueColor={pace > budget ? PW.brick : PW.green} />
          <DoubleRule />
        </Rise>

        <Rise i={4}>
          <View style={[st.note, { borderColor: insight.warn ? PW.brick : PW.green }]}>
            <Txt v="caps" color={insight.warn ? PW.brick : PW.green} style={{ fontSize: 11.5 }}>{tx(S.ledgerNote)}</Txt>
            <Txt v="italic">{insight.text}</Txt>
          </View>
        </Rise>

        <Rise i={5}><Caps end={<Txt v="small" style={{ fontSize: 12 }}>{tx(S.envelopesHint)}</Txt>}>{tx(S.envelopes)}</Caps></Rise>
        <View onLayout={(e: LayoutChangeEvent) => setGridW(e.nativeEvent.layout.width)} style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
          {gridW > 0 && byCat.map((c, i) => {
            const pct = c.budget ? c.spent / c.budget : 0;
            return (
              <Rise key={c.id} i={6 + i}>
                <Envelope width={i === 0 ? gridW : half} name={catName(c.id)} spent={c.spent} budget={c.budget} money={money} overLabel={tx(S.stampOver)}
                  sub={pct > 1 ? tx(S.overShort, { x: money(c.spent - c.budget, false) }) : tx(S.left, { x: money(c.budget - c.spent, false) })}
                  a11y={tx(S.envelopeA11y, { cat: catName(c.id), spent: money(c.spent), budget: money(c.budget) })} onPress={() => setCat(c.id)} />
              </Rise>
            );
          })}
        </View>

        <Rise i={11}><Caps end={<Txt v="monoSm">{tx(S.dayOf, { d: num(dom), n: num(days) })}</Txt>}>{tx(S.pace)}</Caps></Rise>
        <Rise i={12} style={{ gap: 8 }}>
          <View style={{ direction: "ltr" }}>
            <Svg width="100%" height={H + 10} viewBox={`0 -5 ${W} ${H + 10}`} accessibilityLabel={tx(S.paceA11y, { x: money(spent), y: money(pace), z: money(budget) })}>
              {[0, 0.25, 0.5, 0.75, 1].map((f) => <Line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke={PW.ruleSoft} strokeWidth={1} />)}
              {Array.from({ length: Math.floor(days / 7) + 1 }).map((_, i) => <Line key={i} x1={X(i * 7)} x2={X(i * 7)} y1={0} y2={H} stroke={PW.ruleSoft} strokeWidth={1} />)}
              <Line x1={0} y1={Y(budget)} x2={W} y2={Y(budget)} stroke={PW.brass} strokeWidth={1.4} strokeDasharray="5 4" />
              <Line x1={0} y1={H} x2={W} y2={Y(budget)} stroke={PW.muted} strokeWidth={1} strokeDasharray="1.5 4" />
              {cum.length > 1 && <Path d={line} stroke={PW.green} strokeWidth={2.2} fill="none" strokeLinejoin="round" />}
              <Circle cx={X(cum.length - 1)} cy={Y(cum[cum.length - 1] ?? 0)} r={4.5} fill={PW.paper} stroke={PW.green} strokeWidth={2} />
            </Svg>
          </View>
          <View style={{ flexDirection: "row", gap: 16, flexWrap: "wrap" }}>
            <Legend color={PW.green} label={tx(S.paceYou)} />
            <Legend color={PW.muted} dotted label={tx(S.paceEven)} />
            <Legend color={PW.brass} dashed label={tx(S.paceBudget)} />
          </View>
        </Rise>

        <Rise i={13} style={{ marginTop: 6 }}>
          <Hair />
          {next ? (
            <Tap onPress={onBills} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={`${tx(S.nextBill)}: ${tx(NOTES[next.id])}, ${money(next.amount)}. ${tx(S.seeBills)}`}
              style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14 }}>
              <View style={{ flex: 1, gap: 2 }}>
                <Txt v="caps" color={PW.muted} style={{ fontSize: 11.5 }}>{tx(S.nextBill)}</Txt>
                <Txt v="head" style={{ fontSize: 17 }}>{tx(NOTES[next.id])}</Txt>
                <Txt v="small">{next.inDays === 0 ? tx(S.dueToday) : next.inDays === 1 ? tx(S.dueTomorrow) : tx(S.dueIn, { n: num(next.inDays) })} · {short(next.due, { day: "numeric", month: "short" })}</Txt>
              </View>
              <Txt v="mono">{money(next.amount)}</Txt>
              <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={PW.brass} /></View>
            </Tap>
          ) : <Txt v="italic" style={{ paddingVertical: 14 }}>{tx(S.allPaid)}</Txt>}
          <Hair />
        </Rise>
      </ScrollView>
      <BudgetSheet cat={open} items={open ? list.filter((e) => e.cat === open.id) : []} onClose={() => setCat(null)}
        onSave={(v) => { if (open) onBudget(open.id, v, catName(open.id)); setCat(null); }} onOpen={(e) => { setCat(null); onOpen(e); }} />
    </View>
  );
}

function Legend({ color, label, dashed, dotted }: { color: string; label: string; dashed?: boolean; dotted?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <View style={{ width: 16, height: 0, borderTopWidth: dashed || dotted ? 1.5 : 2.2, borderStyle: dashed ? "dashed" : dotted ? "dotted" : "solid", borderColor: color }} />
      <Txt v="small" style={{ fontSize: 12 }}>{label}</Txt>
    </View>
  );
}

function BudgetSheet({ cat, items, onClose, onSave, onOpen }: {
  cat: ((typeof CATS)[number] & { budget: number; spent: number }) | null; items: Exp[]; onClose: () => void; onSave: (v: number) => void; onOpen: (e: Exp) => void;
}) {
  const { tx } = useI18n();
  const { money, catName, noteOf, dayLabel } = useFmt();
  const [raw, setRaw] = useState("");
  useEffect(() => { if (cat) setRaw(String(cat.budget)); }, [cat?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const v = Number(raw.replace(",", "."));
  const valid = raw.trim() !== "" && Number.isFinite(v) && v >= 0 && v <= 100000;
  return (
    <Sheet open={!!cat} onClose={onClose} title={cat ? catName(cat.id) : undefined}>
      {cat && (
        <ScrollView contentContainerStyle={st.sheet} keyboardShouldPersistTaps="handled">
          <Txt v="body" color={PW.muted}>{tx(S.spentOf, { x: money(cat.spent), y: money(cat.budget) })}</Txt>
          <View style={{ height: 6, backgroundColor: PW.paper3 }}>
            <View style={{ height: 6, width: `${Math.min(100, cat.budget ? (cat.spent / cat.budget) * 100 : 0)}%`, backgroundColor: cat.spent > cat.budget ? PW.brick : PW.green }} />
          </View>
          <Txt v="caps" style={{ marginTop: 8 }}>{tx(S.monthlyBudget)}</Txt>
          <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 12 }}>
            <LineField mono big value={raw} onChangeText={(x) => setRaw(x.replace(/[^0-9.,]/g, ""))} keyboardType="decimal-pad" accessibilityLabel={tx(S.monthlyBudget)} selectTextOnFocus invalid={!valid} style={{ flex: 1, minWidth: 0 }} />
            <PBtn title={tx(S.save)} disabled={!valid} onPress={() => onSave(Math.round(v * 100) / 100)} style={{ minWidth: 120 }} />
          </View>
          <Txt v="caps" style={{ marginTop: 10 }}>{tx(S.thisMonth)}</Txt>
          {items.length === 0 ? <Txt v="small">{tx(S.nothingIn, { cat: catName(cat.id) })}</Txt> : (
            <View>
              {[...items].sort((a, b) => b.date.localeCompare(a.date)).map((e) => (
                <Tap key={e.id} onPress={() => onOpen(e)} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={tx(S.editA11y, { note: noteOf(e), cat: catName(e.cat), x: money(e.amount), day: dayLabel(e.date) })}
                  style={st.sheetRow}>
                  <View style={{ flex: 1 }}><Txt v="bodyBold">{noteOf(e)}</Txt><Txt v="small">{dayLabel(e.date)}</Txt></View>
                  <Txt v="mono">{money(e.amount)}</Txt>
                </Tap>
              ))}
            </View>
          )}
        </ScrollView>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ bills */
function Bills({ bills, onPay }: { bills: BillRow[]; onPay: (b: Bill, label: string) => void }) {
  const { tx } = useI18n();
  const { money } = useFmt();
  const soon = bills.filter((b) => b.inDays <= 14);
  const later = bills.filter((b) => b.inDays > 14);
  const owed = soon.filter((b) => !b.paid).reduce((a, b) => a + b.amount, 0);
  return (
    <ScrollView contentContainerStyle={st.page}>
      <Rise i={0} style={{ gap: 2 }}>
        <Txt v="title" accessibilityRole="header">{tx(S.billsTitle)}</Txt>
        <Txt v="italic" color={PW.muted}>{tx(S.billsSub)}</Txt>
      </Rise>
      <Rise i={1} style={{ gap: 10, marginVertical: 4 }}>
        <DoubleRule />
        <Leader label={tx(S.totalDue)} value={money(owed)} valueColor={owed > 0 ? PW.ink : PW.green} />
        <DoubleRule />
      </Rise>
      {soon.length > 0 && <Rise i={2}><Caps>{tx(S.dueSoon)}</Caps></Rise>}
      {soon.map((b, i) => <Rise key={b.id} i={3 + i}><Stub b={b} onPay={onPay} /></Rise>)}
      {later.length > 0 && <Rise i={8}><Caps>{tx(S.later)}</Caps></Rise>}
      {later.map((b, i) => <Rise key={b.id} i={9 + i}><Stub b={b} onPay={onPay} /></Rise>)}
    </ScrollView>
  );
}

/** A cheque stub: date on the stub, payee on the line, amount in its box, and a stamp once paid. */
function Stub({ b, onPay }: { b: BillRow; onPay: (b: Bill, label: string) => void }) {
  const { tx, num } = useI18n();
  const { money, catName, short } = useFmt();
  const name = tx(NOTES[b.id]);
  const when = b.paid ? tx(S.paidThisMonth) : b.inDays === 0 ? tx(S.dueToday) : b.inDays === 1 ? tx(S.dueTomorrow) : tx(S.dueIn, { n: num(b.inDays) });
  return (
    <View style={[st.stub, b.paid && { backgroundColor: "#f6f1e5" }]}>
      <View style={st.stubDate}>
        <Txt v="caps" color={PW.muted} style={{ fontSize: 10.5 }}>{tx(S.due)}</Txt>
        <Text style={[st.lining, { fontFamily: PF.display, fontSize: 30, lineHeight: 34, color: b.paid ? PW.muted : PW.ink }]}>{num(b.due.getDate())}</Text>
        <Txt v="caps" color={PW.ink2} style={{ fontSize: 11 }}>{short(b.due, { month: "short" }).replace(".", "")}</Txt>
      </View>
      <View style={st.perf}>
        <View style={[st.notch, { top: -7 }]} />
        <View style={[st.notch, { bottom: -7 }]} />
      </View>
      <View style={{ flex: 1, padding: 12, paddingStart: 14, gap: 6 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 8 }}>
          <Txt v="caps" color={PW.muted} style={{ fontSize: 10.5 }}>{tx(S.payTo)}</Txt>
          <Txt v="small" numberOfLines={1} color={b.paid ? PW.green : b.inDays <= 2 ? PW.brick : PW.muted} style={{ fontSize: 12, flexShrink: 1 }}>{when}</Txt>
        </View>
        <View style={{ borderBottomWidth: 1, borderColor: PW.ink2, paddingBottom: 2 }}>
          <Txt v="head" numberOfLines={1} style={{ fontSize: 18 }}>{name}</Txt>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: 2 }}>
          <View style={st.amountBox}><Txt v="mono" style={{ fontSize: 14.5 }}>{money(b.amount)}</Txt></View>
          <Txt v="small" numberOfLines={1} style={{ flex: 1, fontSize: 12 }}>{catName(b.cat)}</Txt>
          {b.paid
            ? <Stamp label={tx(S.paid)} color={PW.green} small />
            : <PBtn title={tx(S.pay)} kind="outline" small onPress={() => onPay(b, name)} a11y={tx(S.payA11y, { name, x: money(b.amount) })} />}
        </View>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ entries (register with running balance) */
function Entries({ list, budgets, onOpen }: { list: Exp[]; budgets: Record<string, number>; onOpen: (e: Exp) => void }) {
  const { tx, num } = useI18n();
  const { fig, money, sym, noteOf, catName, dayLabel, short } = useFmt();
  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const order = useMemo(() => new Map(list.map((e, i) => [e.id, i])), [list]);
  const scope = useMemo(() => list.filter((e) => f === "all" || e.cat === f), [list, f]);
  const opening = f === "all" ? CATS.reduce((a, c) => a + (budgets[c.id] ?? 0), 0) : budgets[f] ?? 0;
  // running balance of this month, oldest first
  const balance = useMemo(() => {
    const m = new Map<string, number>();
    let run = opening;
    [...scope].filter((e) => e.date.startsWith(thisMonth))
      .sort((a, b) => a.date.localeCompare(b.date) || (order.get(b.id)! - order.get(a.id)!))
      .forEach((e) => { run -= e.amount; m.set(e.id, run); });
    return m;
  }, [scope, opening, order]);
  const needle = q.trim().toLowerCase();
  const shown = useMemo(() => scope.filter((e) => (noteOf(e) + " " + catName(e.cat)).toLowerCase().includes(needle))
    .sort((a, b) => b.date.localeCompare(a.date) || (order.get(a.id)! - order.get(b.id)!)), [scope, needle, noteOf, catName, order]);
  const monthSpent = scope.filter((e) => e.date.startsWith(thisMonth)).reduce((a, e) => a + e.amount, 0);
  const first = new Date(); first.setDate(1);
  let prevDate = "";
  return (
    <ScrollView contentContainerStyle={st.page} keyboardShouldPersistTaps="handled">
      <Rise i={0} style={{ gap: 2 }}>
        <Txt v="title" accessibilityRole="header">{tx(S.entriesTitle)}</Txt>
        <Txt v="caps" color={PW.muted}>{short(new Date(), { month: "long", year: "numeric" })}</Txt>
      </Rise>
      <Rise i={1} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Search size={17} color={PW.muted} />
        <LineField value={q} onChangeText={setQ} placeholder={tx(S.search)} accessibilityLabel={tx(S.search)} style={{ flex: 1, borderColor: PW.rule }} />
      </Rise>
      <Rise i={2}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 18, paddingEnd: 8 }} accessibilityLabel={tx(S.filterBy)}>
          {["all", ...CATS.map((c) => c.id)].map((k) => {
            const on = f === k;
            const label = k === "all" ? tx(S.all) : catName(k);
            return (
              <Tap key={k} haptics="select" onPress={() => setF(k)} accessibilityRole="button" accessibilityState={{ selected: on }} aria-selected={on} accessibilityLabel={label}
                style={{ paddingVertical: 6, borderBottomWidth: 2, borderColor: on ? PW.green : "transparent" }}>
                <Txt v={on ? "bodyBold" : "body"} color={on ? PW.green : PW.muted} style={{ fontSize: 14 }}>{label}</Txt>
              </Tap>
            );
          })}
        </ScrollView>
      </Rise>

      <Rise i={3} style={{ marginTop: 4 }}>
        <View style={st.table}>
          <Ruled rows={0} marginAt={50} />
          <View pointerEvents="none" style={[st.colRule, { end: 84 }]} />
          <View pointerEvents="none" style={[st.colRule, { end: 84 + 78 }]} />
          <View style={[st.tr, { minHeight: 34 }]}>
            <Txt v="caps" color={PW.muted} style={[st.cDate, { fontSize: 11 }]}>{tx(S.colDate)}</Txt>
            <Txt v="caps" color={PW.muted} style={[st.cWhat, { fontSize: 11 }]}>{tx(S.colWhat)}</Txt>
            <Txt v="caps" color={PW.muted} style={[st.cNum, { fontSize: 11 }]}>{tx(S.colDebit)}</Txt>
            <Txt v="caps" color={PW.muted} style={[st.cBal, { fontSize: 11 }]}>{tx(S.colBalance)}</Txt>
          </View>
          <DoubleRule color={PW.ink2} />
          {shown.length === 0 && (
            <View style={{ paddingVertical: 28, paddingHorizontal: 60, gap: 4 }}>
              <Txt v="head" style={{ fontSize: 17 }}>{needle ? tx(S.noMatch, { q: q.trim() }) : tx(S.nothingYet)}</Txt>
              <Txt v="small">{needle ? tx(S.tryAnother) : tx(S.nothingYetSub)}</Txt>
            </View>
          )}
          {shown.map((e) => {
            const firstOfDay = e.date !== prevDate;
            prevDate = e.date;
            const d = new Date(e.date + "T12:00:00");
            const bal = balance.get(e.id);
            const c = catOf(e.cat);
            return (
              <Animated.View key={e.id} entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
                <Tap onPress={() => onOpen(e)} scaleTo={0.995} accessibilityRole="button"
                  accessibilityLabel={tx(S.editA11y, { note: noteOf(e), cat: catName(e.cat), x: money(e.amount), day: dayLabel(e.date) })}
                  style={[st.tr, { borderTopWidth: firstOfDay ? 1 : StyleSheet.hairlineWidth, borderColor: firstOfDay ? PW.rule : PW.ruleSoft }]}>
                  <View style={st.cDate}>
                    {firstOfDay && <>
                      <Text style={[st.lining, { fontFamily: PF.display, fontSize: 18, lineHeight: 21, color: PW.ink }]}>{num(d.getDate())}</Text>
                      <Txt v="caps" color={PW.muted} style={{ fontSize: 10 }}>{short(d, { month: "short" }).replace(".", "")}</Txt>
                    </>}
                  </View>
                  <View style={[st.cWhat, { gap: 1 }]}>
                    <Txt v="bodyBold" numberOfLines={1} style={{ fontSize: 14.5 }}>{noteOf(e)}</Txt>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                      <View style={{ width: 6, height: 6, backgroundColor: c.color }} />
                      <Txt v="small" numberOfLines={1} style={{ fontSize: 11.5, flexShrink: 1 }}>{catName(e.cat)}</Txt>
                    </View>
                  </View>
                  <Txt v="mono" style={[st.cNum, { fontSize: 13 }]}>{fig(e.amount)}</Txt>
                  <Txt v="mono" color={bal == null ? PW.muted : bal < 0 ? PW.brick : PW.ink2} style={[st.cBal, { fontSize: 13 }]}>{bal == null ? "—" : fig(bal)}</Txt>
                </Tap>
              </Animated.View>
            );
          })}
          {!needle && (
            <View style={[st.tr, { borderTopWidth: 1, borderColor: PW.rule }]}>
              <View style={st.cDate}>
                <Text style={[st.lining, { fontFamily: PF.display, fontSize: 18, lineHeight: 21, color: PW.muted }]}>{num(1)}</Text>
                <Txt v="caps" color={PW.muted} style={{ fontSize: 10 }}>{short(first, { month: "short" }).replace(".", "")}</Txt>
              </View>
              <Txt v="italic" style={[st.cWhat, { fontSize: 14.5 }]}>{tx(S.opening)}</Txt>
              <Txt v="mono" color={PW.muted} style={[st.cNum, { fontSize: 13 }]}>—</Txt>
              <Txt v="mono" style={[st.cBal, { fontSize: 13 }]}>{fig(opening)}</Txt>
            </View>
          )}
          <Hair color={PW.ink2} />
          <View style={[st.tr, { minHeight: 44 }]}>
            <View style={st.cDate} />
            <Txt v="caps" color={PW.ink} style={[st.cWhat, { fontSize: 12 }]}>{tx(S.totalSpent)}</Txt>
            <Txt v="mono" style={[st.cNum, { fontSize: 13 }]}>{fig(monthSpent)}</Txt>
            <Txt v="mono" color={opening - monthSpent < 0 ? PW.brick : PW.green} style={[st.cBal, { fontSize: 13 }]}>{fig(opening - monthSpent)}</Txt>
          </View>
          <DoubleRule color={PW.ink2} />
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
          <Txt v="monoSm">{tx(S.entriesCount, { n: num(shown.length) })}</Txt>
          <Txt v="monoSm">{sym}</Txt>
        </View>
      </Rise>
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ new entry (a full-page slip) */
function Entry({ list, count, onSave, onClose }: { list: Exp[]; count: number; onSave: (e: Exp, label: string) => void; onClose: () => void }) {
  const { tx, num, lang } = useI18n();
  const { money, sym, cur, noteOf, catName } = useFmt();
  const ins = useSafeAreaInsets();
  const [raw, setRaw] = useState("");
  const [cat, setCat] = useState<string>("food");
  const [when, setWhen] = useState(0);
  const [note, setNote] = useState("");
  const [nk, setNk] = useState<NoteKey | undefined>(undefined);
  const amount = Number(raw || "0");
  const recent = useMemo(() => [...new Map([...list].sort((a, b) => b.date.localeCompare(a.date)).map((e) => [noteOf(e), e] as const)).values()].slice(0, 4), [list, noteOf]);
  const press = (k: string) => {
    haptic("select");
    setRaw((r) => {
      if (k === "del") return r.slice(0, -1);
      if (k === ".") return r.includes(".") ? r : (r || "0") + ".";
      if (r.includes(".") && r.split(".")[1].length >= 2) return r;
      if (r === "0") return k;
      return (r + k).slice(0, 8);
    });
  };
  const dec = lang === "en" ? "." : ",";
  const shownRaw = (raw || "0").replace(".", dec);
  const before = lang === "en" && cur !== "MAD";
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[st.page, { gap: 14 }]} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Tap onPress={onClose} accessibilityRole="button" accessibilityLabel={tx(S.closeEntry)} style={st.close}><X size={20} color={PW.ink} /></Tap>
          <Txt v="caps" color={PW.ink} style={{ flex: 1 }} accessibilityRole="header">{tx(S.newEntry)}</Txt>
          <Txt v="monoSm">{tx(S.entryNo, { n: String(count + 1).padStart(4, "0") })}</Txt>
        </View>
        <DoubleRule />
        <View style={{ gap: 2 }} accessibilityLabel={tx(S.amountA11y, { x: money(amount) })} aria-live="polite">
          <Txt v="caps">{tx(S.amount)}</Txt>
          <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6, direction: "ltr", borderBottomWidth: 1, borderColor: PW.ink2, paddingBottom: 4 }}>
            {before && <Text style={[st.figSm, { color: PW.brass }]}>{sym}</Text>}
            <Text style={[st.fig, { fontSize: 56, lineHeight: 64, color: raw ? PW.ink : PW.rule }]}>{shownRaw}</Text>
            {!before && <Text style={[st.figSm, { color: PW.brass }]}>{sym}</Text>}
          </View>
        </View>
        <View style={{ gap: 4 }}>
          <Txt v="caps">{tx(S.category)}</Txt>
          <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16 }} accessibilityRole="radiogroup">
            {CATS.map((x) => <Tick key={x.id} label={catName(x.id)} on={cat === x.id} onPress={() => setCat(x.id)} />)}
          </View>
        </View>
        <View style={{ gap: 4 }}>
          <Txt v="caps">{tx(S.date)}</Txt>
          <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16 }} accessibilityRole="radiogroup">
            {[S.today, S.yesterday, S.twoDaysAgo].map((w, i) => <Tick key={i} label={tx(w)} on={when === i} onPress={() => setWhen(i)} />)}
          </View>
        </View>
        <View style={{ gap: 2 }}>
          <Txt v="caps">{tx(S.particulars)}</Txt>
          <LineField value={note} onChangeText={(v) => { setNote(v); setNk(undefined); }} placeholder={tx(S.notePlaceholder)} accessibilityLabel={tx(S.particulars)} />
          {recent.length > 0 && !note && (
            <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 14, rowGap: 2, marginTop: 6 }}>
              <Txt v="small" style={{ fontSize: 12 }}>{tx(S.recent)}:</Txt>
              {recent.map((e) => (
                <Tap key={e.id} haptics="select" onPress={() => { setNote(noteOf(e)); setNk(e.nk); setCat(e.cat); }} accessibilityRole="button"
                  accessibilityLabel={tx(S.useRecent, { note: noteOf(e), cat: catName(e.cat) })} style={{ paddingVertical: 6 }}>
                  <Txt v="body" color={PW.green} style={{ fontSize: 14, textDecorationLine: "underline", textDecorationColor: PW.brassSoft }}>{noteOf(e)}</Txt>
                </Tap>
              ))}
            </View>
          )}
        </View>
        <View style={st.keypad}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"].map((k, i) => (
            <Tap key={k} haptics={false} scaleTo={0.94} onPress={() => press(k)} accessibilityRole="button" accessibilityLabel={k === "del" ? tx(S.delDigit) : k === "." ? tx(S.decimal) : k}
              style={[st.key, i % 3 !== 2 && { borderRightWidth: StyleSheet.hairlineWidth }, i < 9 && { borderBottomWidth: StyleSheet.hairlineWidth }]}>
              {k === "del" ? <Delete size={21} color={PW.ink2} /> : <Text style={[st.lining, { fontFamily: PF.display, fontSize: 25, color: PW.ink }]}>{k === "." ? dec : k}</Text>}
            </Tap>
          ))}
        </View>
      </ScrollView>
      <View style={{ paddingBottom: Math.max(ins.bottom, 12) }}>
        <DoubleRule color={PW.rule} />
        <View style={[wrap, { paddingHorizontal: 20, paddingTop: 10 }]}>
          <PBtn title={amount > 0 ? tx(S.record, { x: money(amount) }) : tx(S.enterAmount)} disabled={!(amount > 0)}
            onPress={() => {
              const a = Math.round(amount * 100) / 100;
              const keep = nk && note === tx(NOTES[nk]) ? nk : undefined;
              onSave({ id: uid(), amount: a, cat, note: keep ? enOf(keep) : note.trim(), nk: keep, date: ago(when) }, money(a));
            }} />
        </View>
      </View>
    </View>
  );
}

function ExpenseSheet({ exp, onClose, onSave, onDelete }: { exp: Exp | null; onClose: () => void; onSave: (e: Exp) => void; onDelete: (id: string) => void }) {
  const { tx } = useI18n();
  const { money, sym, noteOf, catName, dayLabel } = useFmt();
  const [raw, setRaw] = useState("");
  const [cat, setCat] = useState("food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(ago(0));
  const [confirm, setConfirm] = useState(false);
  useEffect(() => { if (exp) { setRaw(exp.amount.toFixed(2)); setCat(exp.cat); setNote(noteOf(exp)); setDate(exp.date); setConfirm(false); } }, [exp]); // eslint-disable-line react-hooks/exhaustive-deps
  const v = Number(raw.replace(",", "."));
  const valid = Number.isFinite(v) && v > 0 && v < 1_000_000;
  const dates = [...new Set([ago(0), ago(1), ago(2), ...(exp ? [exp.date] : [])])].sort().reverse();
  return (
    <Sheet open={!!exp} onClose={onClose} title={confirm ? tx(S.deleteQ) : tx(S.editEntry)}>
      {exp && (confirm ? (
        <View style={st.sheet}>
          <Txt v="body" color={PW.muted}>{noteOf(exp)} · {money(exp.amount)} · {dayLabel(exp.date)}. {tx(S.cantUndo)}</Txt>
          <PBtn title={tx(S.deleteEntry)} kind="danger" onPress={() => onDelete(exp.id)} />
          <PBtn title={tx(S.keepIt)} kind="text" onPress={() => setConfirm(false)} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={st.sheet} keyboardShouldPersistTaps="handled">
          <Txt v="caps">{tx(S.amountIn, { sym })}</Txt>
          <LineField mono big value={raw} onChangeText={(x) => setRaw(x.replace(/[^0-9.,]/g, ""))} keyboardType="decimal-pad" accessibilityLabel={tx(S.amount)} selectTextOnFocus invalid={!valid} />
          <Txt v="caps" style={{ marginTop: 6 }}>{tx(S.category)}</Txt>
          <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16 }}>
            {CATS.map((x) => <Tick key={x.id} label={catName(x.id)} on={cat === x.id} onPress={() => setCat(x.id)} />)}
          </View>
          <Txt v="caps" style={{ marginTop: 6 }}>{tx(S.date)}</Txt>
          <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 16 }}>
            {dates.map((d) => <Tick key={d} label={dayLabel(d)} on={date === d} onPress={() => setDate(d)} />)}
          </View>
          <Txt v="caps" style={{ marginTop: 6 }}>{tx(S.particulars)}</Txt>
          <LineField value={note} onChangeText={setNote} accessibilityLabel={tx(S.particulars)} placeholder={tx(S.notePlaceholder)} />
          <PBtn title={tx(S.saveChanges)} disabled={!valid} style={{ marginTop: 10 }}
            onPress={() => {
              const same = note.trim() === noteOf(exp).trim() && exp.cat === cat;
              onSave({ ...exp, amount: Math.round(v * 100) / 100, cat, date, nk: same ? exp.nk : undefined, note: same ? exp.note : note.trim() });
            }} />
          <PBtn title={tx(S.deleteEntry)} kind="text" onPress={() => setConfirm(true)} />
        </ScrollView>
      ))}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ account */
function Account({ name, setName, currency, setCurrency, prefs, setPrefs, budget, month, onReset }: {
  name: string; setName: (v: string) => void; currency: Currency; setCurrency: (c: Currency) => void; prefs: Prefs; setPrefs: (p: Prefs) => void;
  budget: number; month: Exp[]; onReset: () => void;
}) {
  const { tx, num } = useI18n();
  const toast = useToast();
  const { money, noteOf, catName } = useFmt();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const [curOpen, setCurOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (k: keyof Prefs) => (v: boolean) => setPrefs({ ...prefs, [k]: v });
  useEffect(() => { if (editing) setDraft(name); }, [editing, name]);
  const doExport = () => {
    const rows = [[tx(S.colDate), tx(S.category), tx(S.particulars), `${tx(S.amount)} (${currency})`],
      ...[...month].sort((a, b) => a.date.localeCompare(b.date)).map((e) => [e.date, catName(e.cat), noteOf(e), e.amount.toFixed(2)])];
    exportCsv(rows, currency);
    toast(tx(Platform.OS === "web" ? S.csvDone : S.csvShare));
  };
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.page}>
        <Rise i={0}><Txt v="title" accessibilityRole="header">{tx(S.accountTitle)}</Txt></Rise>
        <Rise i={1}>
          <View style={st.passbook}>
            <View style={st.passInner}>
              <Txt v="caps">{tx(S.holder)}</Txt>
              <Txt v="title" style={{ fontSize: 27 }}>{name}</Txt>
              <Txt v="italic" color={PW.muted} style={{ fontSize: 14.5 }}>{tx(S.sinceLine)}</Txt>
              <DoubleRule style={{ marginVertical: 8 }} />
              <Leader label={tx(S.budgetLine)} value={money(budget, false)} />
              <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: 6 }}>
                <PBtn title={tx(S.editName)} kind="outline" small onPress={() => setEditing(true)} />
              </View>
            </View>
          </View>
        </Rise>
        <Rise i={2} style={{ gap: 4 }}>
          <Caps>{tx(S.preferences)}</Caps>
          <DoubleRule />
          <Row label={tx(S.currency)} value={`${CUR[currency].sym} · ${tx(CUR_NAMES[currency])}`} onPress={() => setCurOpen(true)} />
          <LanguageRow />
          <ToggleRow label={tx(S.reminder)} sub={tx(S.reminderSub)} value={prefs.reminder} onChange={toggle("reminder")} />
          <ToggleRow label={tx(S.weekly)} sub={tx(S.weeklySub)} value={prefs.weekly} onChange={toggle("weekly")} />
          <ToggleRow label={tx(S.rollover)} sub={tx(S.rolloverSub)} value={prefs.rollover} onChange={toggle("rollover")} last />
        </Rise>
        <Rise i={3} style={{ gap: 4, marginTop: 8 }}>
          <Caps>{tx(S.yourData)}</Caps>
          <DoubleRule />
          <Row label={tx(S.exportMonth)} sub={tx(S.exportSub, { n: num(month.length) })} onPress={doExport} />
          <Row label={tx(S.startOver)} danger onPress={() => setConfirmReset(true)} last />
          <Txt v="small" style={{ marginTop: 6 }}>{tx(S.dataFooter)}</Txt>
        </Rise>
        <Txt v="monoSm" style={{ textAlign: "center", marginTop: 14 }}>Pennywise 1.0.0 · {tx(KIT.example)}</Txt>
      </ScrollView>

      <Sheet open={editing} onClose={() => setEditing(false)} title={tx(S.yourName)}>
        <View style={st.sheet}>
          <Txt v="caps">{tx(S.fullName)}</Txt>
          <LineField value={draft} onChangeText={setDraft} autoFocus accessibilityLabel={tx(S.fullName)} />
          <PBtn title={tx(S.save)} disabled={!draft.trim()} style={{ marginTop: 8 }} onPress={() => { setName(draft.trim()); setEditing(false); toast(tx(S.nameUpdated)); }} />
        </View>
      </Sheet>
      <Sheet open={curOpen} onClose={() => setCurOpen(false)} title={tx(S.currency)}>
        <View style={[st.sheet, { gap: 0 }]}>
          {(Object.keys(CUR) as Currency[]).map((k) => {
            const on = k === currency;
            return (
              <Tap key={k} haptics="select" onPress={() => { setCurrency(k); setCurOpen(false); toast(tx(S.showingIn, { cur: tx(CUR_NAMES[k]) })); }}
                accessibilityRole="radio" aria-checked={on} accessibilityState={{ checked: on }} accessibilityLabel={tx(CUR_NAMES[k])}
                style={st.curRow}>
                <View style={[st.curSym, on && { borderColor: PW.green, backgroundColor: PW.greenWash }]}><Text style={{ fontFamily: PF.display, fontSize: k === "MAD" ? 15 : 20, color: on ? PW.green : PW.ink }}>{CUR[k].sym}</Text></View>
                <View style={{ flex: 1 }}><Txt v="bodyBold">{tx(CUR_NAMES[k])}</Txt><Txt v="monoSm">{k}</Txt></View>
                <View style={[st.radio, { borderColor: on ? PW.green : PW.ink2 }]}>{on && <View style={st.radioDot} />}</View>
              </Tap>
            );
          })}
          <Txt v="small" style={{ marginTop: 10 }}>{tx(S.symbolOnly)}</Txt>
        </View>
      </Sheet>
      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title={tx(S.startOverQ)}>
        <View style={st.sheet}>
          <Txt v="body" color={PW.muted}>{tx(S.startOverBody)}</Txt>
          <PBtn title={tx(S.resetAll)} kind="danger" onPress={() => { setConfirmReset(false); onReset(); }} />
          <PBtn title={tx(S.keepData)} kind="text" onPress={() => setConfirmReset(false)} />
        </View>
      </Sheet>
    </View>
  );
}

/* ------------------------------------------------------------------ first run */
function Intro({ onDone }: { onDone: () => void }) {
  const { tx, rtl } = useI18n();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const dir = useRef(1);
  const slides = [
    { t: S.ob1t, b: S.ob1b, art: <LedgerArt /> },
    { t: S.ob2t, b: S.ob2b, art: <EnvelopeArt /> },
    { t: S.ob3t, b: S.ob3b, art: <ChequeArt label={tx(S.paid)} /> },
  ];
  const go = (n: number) => { if (n < 0 || n >= slides.length) return; dir.current = n > i ? 1 : -1; setI(n); };
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderRelease: (_, g) => {
      const dx = rtlRef.current ? -g.dx : g.dx;
      if (dx < -40) setI((x) => { dir.current = 1; return Math.min(2, x + 1); });
      if (dx > 40) setI((x) => { dir.current = -1; return Math.max(0, x - 1); });
    },
  })).current;
  const last = i === slides.length - 1;
  const s = slides[i];
  const roman = ["I", "II", "III"];
  const enter = reduce ? undefined : ((dir.current > 0) !== rtl ? FadeInRight : FadeInLeft).duration(320);
  return (
    <Screen>
      <View style={[wrap, { flex: 1, padding: 22, paddingBottom: 28, maxWidth: 560 }]}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 44 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 9 }}>
            <View style={st.seal}><Text style={st.sealP}>P</Text></View>
            <Text style={st.wordmark}>Pennywise</Text>
          </View>
          {!last ? <Tap onPress={onDone} accessibilityRole="button" accessibilityLabel={tx(KIT.skipIntro)} style={{ padding: 8 }}><Txt v="caps" color={PW.muted}>{tx(KIT.skip)}</Txt></Tap> : <View />}
        </View>
        <View style={{ marginTop: 4 }}><ConceptPill /></View>
        <View style={{ flex: 1 }} {...pan.panHandlers}>
          <Animated.View key={i} entering={enter} style={{ flex: 1, justifyContent: "center", gap: 14 }}>
            <View style={{ alignItems: "center", marginBottom: 14 }}>{s.art}</View>
            <Txt v="caps">{`${tx(S.folio, { n: roman[i] })}`}</Txt>
            <Txt v="title" accessibilityRole="header" style={{ fontSize: 34, lineHeight: rtl ? 56 : 40 }}>{tx(s.t)}</Txt>
            <Txt v="body" color={PW.ink2} style={{ fontSize: 16.5, lineHeight: rtl ? 30 : 25 }}>{tx(s.b)}</Txt>
          </Animated.View>
        </View>
        <View style={{ gap: 18 }}>
          <View style={{ flexDirection: "row", justifyContent: "center", gap: 22 }} accessibilityLabel={tx(KIT.step, { i: i + 1, n: slides.length })}>
            {roman.map((r, k) => (
              <Tap key={r} haptics="select" onPress={() => go(k)} accessibilityRole="button" accessibilityLabel={tx(S.goTo, { n: k + 1 })}
                style={{ paddingVertical: 6, paddingHorizontal: 4, borderBottomWidth: 2, borderColor: k === i ? PW.brass : "transparent" }}>
                <Text style={{ fontFamily: PF.display, fontSize: 15, color: k === i ? PW.ink : PW.muted }}>{r}</Text>
              </Tap>
            ))}
          </View>
          <PBtn title={last ? tx(S.obCta) : tx(KIT.next)} onPress={() => (last ? onDone() : go(i + 1))} />
        </View>
      </View>
    </Screen>
  );
}

const st = StyleSheet.create({
  page: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40, gap: 12, width: "100%", maxWidth: 600, alignSelf: "center" },
  seal: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: PW.brass, alignItems: "center", justifyContent: "center", backgroundColor: PW.green },
  sealP: { fontFamily: PF.displayItalic, fontSize: 17, lineHeight: 22, color: PW.paper2, marginTop: -1 },
  wordmark: { fontFamily: PF.displayItalic, fontSize: 23, color: PW.green, letterSpacing: -0.2 },
  fig: { fontFamily: PF.display, fontSize: 62, lineHeight: 70, letterSpacing: -1.8, color: PW.ink, fontVariant: ["lining-nums"] },
  figSm: { fontFamily: PF.display, fontSize: 26, lineHeight: 30, color: PW.ink, fontVariant: ["lining-nums"] },
  lining: { fontVariant: ["lining-nums"] },
  note: { borderStartWidth: 2, paddingStart: 14, paddingVertical: 4, gap: 4 },
  sheet: { padding: 20, paddingTop: 8, gap: 10 },
  sheetRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 11, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: PW.rule },
  stub: { flexDirection: "row", backgroundColor: PW.paper2, borderWidth: 1, borderColor: PW.rule },
  stubDate: { width: 74, alignItems: "center", justifyContent: "center", paddingVertical: 12, gap: 1 },
  perf: { width: 0, borderStartWidth: 1.2, borderStyle: "dashed", borderColor: PW.brassSoft },
  notch: { position: "absolute", start: -7, width: 14, height: 14, borderRadius: 7, backgroundColor: PW.paper, borderWidth: 1, borderColor: PW.rule },
  amountBox: { borderWidth: 1, borderColor: PW.ink2, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: PW.paper },
  table: { borderTopWidth: 0 },
  colRule: { position: "absolute", top: 0, bottom: 0, width: StyleSheet.hairlineWidth, backgroundColor: PW.brassSoft },
  tr: { flexDirection: "row", alignItems: "center", minHeight: 50, paddingVertical: 6 },
  cDate: { width: 50, alignItems: "center", paddingEnd: 4 },
  cWhat: { flex: 1, paddingStart: 12, paddingEnd: 6 },
  cNum: { width: 78, textAlign: "right", paddingEnd: 8 },
  cBal: { width: 84, textAlign: "right", paddingEnd: 2 },
  close: { width: 40, height: 40, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: PW.rule, borderRadius: 20 },
  keypad: { flexDirection: "row", flexWrap: "wrap", direction: "ltr", borderTopWidth: 1, borderBottomWidth: 1, borderColor: PW.ink2 },
  key: { width: "33.333%", height: 58, alignItems: "center", justifyContent: "center", borderColor: PW.rule },
  passbook: { borderWidth: 1, borderColor: PW.brass, padding: 3, backgroundColor: PW.paper2 },
  passInner: { borderWidth: StyleSheet.hairlineWidth, borderColor: PW.brass, padding: 16, gap: 2 },
  curRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: PW.rule },
  curSym: { width: 42, height: 42, borderWidth: 1, borderColor: PW.rule, alignItems: "center", justifyContent: "center" },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: PW.green },
});

