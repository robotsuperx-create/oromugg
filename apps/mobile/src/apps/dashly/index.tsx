import { Banknote, Bike, Briefcase, Check, ChefHat, ChevronLeft, ChevronRight, Clock, CreditCard, Globe, Heart, House, LifeBuoy, Mail, MapPin, MessageCircle, Minus, Package, Phone, Plus, Receipt, RefreshCw, RotateCcw, Scooter, Search, ShoppingBag, Star, Tag, Trash, User, Utensils, Zap, type LucideIcon } from "@/kit/icons";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Svg, { Circle, Path } from "react-native-svg";
import { useI18n, type Tx } from "@/kit/i18n";
import { haptic, Rise, Scene, Tap } from "@/kit/motion";
import { LanguageRow, Row, TextSheet, ToggleRow } from "@/kit/settings";
import { uid, usePref, useStore } from "@/kit/store";
import { ConceptPill, Screen, Sheet, useToast } from "@/kit/ui";
import { ALL, CUISINES, R, S, type Cuisine, type MenuDish, type Rest } from "@/looks/dashly/data";
import { PosterIntro } from "@/looks/dashly/intro";
import { Brut, BW, Chunky, Dir, P, PillNav, Plate, Push, Scallop, Scooter as ScooterArt, Section, SplitTicket, Stamp, Badge, Ticket, Txt } from "@/looks/dashly/ui";

/* ------------------------------------------------------------------ model */
const STAGES = [S.stage0, S.stage1, S.stage2, S.stage3, S.stage4];
/** Four stamps for five internal stages: picked up and on the way share the "On the way" stamp. */
const STAMPS: { label: Tx; icon: LucideIcon; from: number }[] = [
  { label: S.stampReceived, icon: Receipt, from: 0 }, { label: S.stampCooking, icon: ChefHat, from: 1 },
  { label: S.stampWay, icon: Bike, from: 2 }, { label: S.stampDoor, icon: House, from: 4 },
];
const STAGE_MS = 6000;

type Line = { key: string; id: string; rid: string; qty: number; opts: string[]; note?: string };
type Quote = { sub: number; fee: number; service: number; priority: number; discount: number; tip: number; total: number };
type Pay = "card" | "cash";
type Order = { id: string; rid: string; at: number; lines: Line[]; address: string; pay: Pay; priority: boolean; quote: Quote; rating?: number; cancelled?: boolean };
type Address = { id: string; label: string; line: string; note?: string };
type Notif = { updates: boolean; offers: boolean; receipts: boolean };
type Tab = "home" | "basket" | "orders" | "account";
type Cat = "all" | "fav" | Cuisine;

const ADDRESSES: Address[] = [
  { id: "home", label: "Home", line: "18 Halsey St, Brooklyn", note: "Buzzer 3B" },
  { id: "work", label: "Work", line: "200 Water St, Manhattan", note: "Front desk, 4th floor" },
];
const NOTES: Record<string, Tx> = {
  "Buzzer 3B": { en: "Buzzer 3B", fr: "Interphone 3B", ar: "الجرس 3B", da: "السونيت 3B" },
  "Front desk, 4th floor": { en: "Front desk, 4th floor", fr: "Accueil, 4e étage", ar: "الاستقبال، الطابق الرابع", da: "الاستقبال، الطابق الرابع" },
};
const NOTIF: Notif = { updates: true, offers: false, receipts: true };
const PAY: Record<Pay, { label: Tx; sub: Tx; icon: LucideIcon }> = {
  card: { label: S.card, sub: S.cardSub, icon: CreditCard },
  cash: { label: S.cash, sub: S.cashSub, icon: Banknote },
};
const PROMO = "WELCOME10";

const dishOf = (id: string) => ALL.find((i) => i.id === id)!;
const restOf = (id: string) => R.find((r) => r.id === id)!;
const lineKey = (id: string, opts: string[], note?: string) => `${id}|${[...opts].sort().join(",")}|${note ?? ""}`;
const unit = (l: Line) => { const d = dishOf(l.id); return d.price + l.opts.reduce((a, o) => a + (d.opts?.find((x) => x.id === o)?.price ?? 0), 0); };
const lineTotal = (l: Line) => unit(l) * l.qty;
const itemCount = (lines: Line[]) => lines.reduce((a, l) => a + l.qty, 0);
const mk = (id: string, qty: number, opts: string[] = []): Line => ({ key: lineKey(id, opts), id, rid: dishOf(id).rid, qty, opts });
function quote(lines: Line[], rid: string, o: { tip: number; priority: boolean; promo: boolean }): Quote {
  const sub = lines.reduce((a, l) => a + lineTotal(l), 0);
  const fee = restOf(rid).fee;
  const service = sub * 0.05;
  const priority = o.priority ? 2.99 : 0;
  const discount = o.promo ? sub * 0.1 : 0;
  const tip = sub * (o.tip / 100);
  return { sub, fee, service, priority, discount, tip, total: sub + fee + service + priority + tip - discount };
}
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** Orders from earlier days, so the history and "your usuals" are not empty on a first visit. */
const PAST: Order[] = ([
  { id: "k7q2xd", rid: "r3", at: Date.now() - 2 * DAY - 3 * HOUR, lines: [mk("d7", 2, ["o8"]), mk("d8", 1)], address: "Home", pay: "card", priority: false, rating: 5 },
  { id: "m3x9va", rid: "r1", at: Date.now() - 6 * DAY - 2 * HOUR, lines: [mk("d1", 1, ["o1"]), mk("d3", 2)], address: "Home", pay: "card", priority: false },
  { id: "c8p4tn", rid: "r4", at: Date.now() - 11 * DAY - 5 * HOUR, lines: [mk("d9", 2, ["o11"]), mk("d10", 1)], address: "Work", pay: "cash", priority: true, rating: 4 },
] as Omit<Order, "quote">[]).map((o) => ({ ...o, quote: quote(o.lines, o.rid, { tip: 15, priority: o.priority, promo: false }) }));

/** Formatting in the current language: money, dates, item counts, address names. */
function useFmt() {
  const { tx, num, locale, lang, rtl } = useI18n();
  return useMemo(() => {
    const amount = (n: number) => num(n, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    /** Dollars as people write them in each language: $15.50 · 15,50 $ */
    const money = (n: number) => (lang === "en" ? `$${amount(n)}` : `${amount(n)}\u00a0$`);
    /** Latin street addresses keep their own order inside Arabic text. */
    const iso = (s: string) => (rtl ? `\u2066${s}\u2069` : s);
    const when = (at: number) => {
      const d = new Date(at);
      const time = d.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit", numberingSystem: "latn" });
      if (new Date().toDateString() === d.toDateString()) return tx(S.today, { t: time });
      return d.toLocaleDateString(locale, { weekday: "short", month: "short", day: "numeric", numberingSystem: "latn" });
    };
    const items = (n: number) => (n === 1 ? tx(S.item1) : tx(S.items, { n: num(n) }));
    const addrName = (a: Address) => (a.id === "home" && a.label === "Home" ? tx(S.home) : a.id === "work" && a.label === "Work" ? tx(S.work) : a.label);
    const addrNote = (a: Address) => (a.note ? tx(NOTES[a.note] ?? a.note) : undefined);
    /** Saved order addresses start with the place name; translate the two built-in ones. */
    const orderAddr = (s: string) => { const [name, ...rest] = s.split(" · "); const n = name === "Home" ? tx(S.home) : name === "Work" ? tx(S.work) : name; return rest.length ? `${n} · ${iso(rest.join(" · "))}` : n; };
    const extras = (l: Line) => { const d = dishOf(l.id); return l.opts.map((o) => d.opts?.find((x) => x.id === o)?.name).filter(Boolean).map((x) => tx(x as Tx)).join(", "); };
    const mins = (a: number, b: number) => tx(S.mins, { a: num(a), b: num(b) });
    return { tx, num, money, when, items, addrName, addrNote, orderAddr, extras, mins, iso };
  }, [tx, num, locale, lang, rtl]);
}

/* ------------------------------------------------------------------ app */
export default function Dashly() {
  const toast = useToast();
  const f = useFmt();
  const { tx } = f;
  const [tab, setTab] = useState<Tab>("home");
  const [open, setOpen] = useState<string | null>(null);
  const [cart, setCart] = useStore<Line[]>("dashly-cart-v2", []);
  const [orders, setOrders] = useStore<Order[]>("dashly-orders-v2", []);
  const [name, setName] = usePref("dashly:name", "Alex Rivera");
  const [addresses, setAddresses] = usePref<Address[]>("dashly:addresses", ADDRESSES);
  const [addrId, setAddrId] = usePref("dashly:address", "home");
  const [favs, setFavs] = usePref<string[]>("dashly:favs", []);
  const [pay, setPay] = usePref<Pay>("dashly:pay", "card");
  const [notif, setNotif] = usePref<Notif>("dashly:notif", NOTIF);
  const [onboarded, setOnboarded, ready] = usePref("dashly:onboarded", false);
  const [addrOpen, setAddrOpen] = useState(false);
  const [dish, setDish] = useState<MenuDish | null>(null);
  const [pending, setPending] = useState<Line[] | null>(null);
  const address = addresses.find((a) => a.id === addrId) ?? addresses[0];
  const count = itemCount(cart);
  const sub = cart.reduce((a, l) => a + lineTotal(l), 0);
  const history = useMemo(() => [...orders, ...PAST], [orders]);
  const usuals = useMemo(() => [...new Map(history.filter((o) => !o.cancelled).map((o) => [o.rid, o] as const)).values()].slice(0, 3), [history]);

  const merge = (base: Line[], add: Line[]) => add.reduce((c, l) => (c.some((x) => x.key === l.key) ? c.map((x) => (x.key === l.key ? { ...x, qty: x.qty + l.qty } : x)) : [...c, { ...l }]), base);
  const addLines = (lines: Line[], msg?: string) => {
    if (cart.length && cart[0].rid !== lines[0].rid) { setPending(lines); return; }
    setCart((c) => merge(c, lines));
    if (msg) toast(msg);
  };
  const bump = (key: string, d: number) => setCart((c) => c.map((l) => (l.key === key ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0));
  const toggleFav = (rid: string) => {
    const on = favs.includes(rid);
    setFavs(on ? favs.filter((x) => x !== rid) : [...favs, rid]);
    haptic("select");
    toast(on ? tx(S.favRemoved) : tx(S.favSaved, { rest: restOf(rid).name }));
  };
  const openRest = (rid: string) => { setOpen(rid); setTab("home"); };
  const reorder = (o: Order) => {
    const replacing = cart.length > 0 && cart[0].rid !== o.rid;
    setCart((c) => (c.length && c[0].rid === o.rid ? merge(c, o.lines) : o.lines.map((l) => ({ ...l }))));
    setTab("basket");
    toast(tx(replacing ? S.reorderReplaced : S.reorderIn, { rest: restOf(o.rid).name }));
  };

  if (!ready) return <Screen style={{ backgroundColor: P.paper }}><View /></Screen>;
  if (!onboarded) {
    return (
      <Dir><PosterIntro onDone={() => setOnboarded(true)} cta={tx(S.obCta)} slides={[
        { title: tx(S.ob1t), body: tx(S.ob1b), color: P.mustard, art: <View style={{ alignItems: "center" }}><Plate palette={R[0].menu[0].items[0].palette} size={190} seed={2} /><Scallop size={86} color={P.tomato} rotate={-12} style={{ position: "absolute", top: -14, end: -34 }}><Utensils size={30} color="#fff" strokeWidth={2.4} /></Scallop></View> },
        { title: tx(S.ob2t), body: tx(S.ob2b), color: P.tomato, art: <View style={{ alignItems: "center", gap: 6 }}><ScooterArt size={170} /><View style={{ height: 8, width: 190, borderRadius: 4, backgroundColor: "rgba(0,0,0,.18)" }} /></View> },
        { title: tx(S.ob3t), body: tx(S.ob3b), color: P.ink, art: <View><Plate palette={R[2].menu[0].items[0].palette} size={170} seed={4} /><Scallop size={82} color={P.mustard} rotate={10} style={{ position: "absolute", bottom: -10, start: -30 }}><RotateCcw size={28} color={P.ink} strokeWidth={2.6} /></Scallop></View> },
      ]} /></Dir>
    );
  }

  return (
    <Dir>
    <Screen style={{ backgroundColor: P.paper }}>
      <Scene k={tab} order={["home", "orders", "account", "basket"] as const}>
        {tab === "home" && (open
          ? <Menu rest={restOf(open)} cart={cart} fav={favs.includes(open)} onFav={() => toggleFav(open)} onDish={setDish} add={(id) => addLines([mk(id, 1)])} bump={bump} onBack={() => setOpen(null)} />
          : <Discover address={address} onAddress={() => setAddrOpen(true)} favs={favs} onFav={toggleFav} onOpen={setOpen} usuals={usuals} />)}
        {tab === "basket" && <Basket cart={cart} bump={bump} address={address} onAddress={() => setAddrOpen(true)} pay={pay} setPay={setPay}
          onMore={() => openRest(cart[0].rid)} onBrowse={() => setTab("home")}
          onPlace={(q, priority) => {
            setOrders((o) => [{ id: uid(), rid: cart[0].rid, at: Date.now(), lines: cart, address: `${address.label} · ${address.line}`, pay, priority, quote: q }, ...o]);
            setCart([]); haptic("success"); setTab("orders"); toast(tx(S.placed));
          }} />}
        {tab === "orders" && <Orders orders={orders} setOrders={setOrders} onBrowse={() => setTab("home")} onReorder={reorder} />}
        {tab === "account" && (
          <Account name={name} setName={setName} address={address} onAddresses={() => setAddrOpen(true)} pay={pay} setPay={setPay} notif={notif} setNotif={setNotif}
            favs={favs} onOpenRest={openRest} orderCount={history.filter((o) => !o.cancelled).length} onOrders={() => setTab("orders")}
            onReset={() => { setCart([]); setOrders([]); setFavs([]); setAddresses(ADDRESSES); setAddrId("home"); setPay("card"); setNotif(NOTIF); setName("Alex Rivera"); setOpen(null); setTab("home"); toast(tx(S.resetDone)); }} />
        )}
      </Scene>
      <PillNav<Tab> value={tab} onChange={setTab}
        flag={tab === "home" && count > 0 ? f.money(sub) : undefined}
        tabs={[{ key: "home", label: tx(S.navEat), icon: Utensils }, { key: "orders", label: tx(S.navOrders), icon: Scooter }, { key: "account", label: tx(S.navMe), icon: User }]}
        cart={{ key: "basket", count, icon: ShoppingBag, label: count ? `${tx(S.basketN, { n: f.num(count) })}, ${f.money(sub)}` : tx(S.basketEmptyNav) }} />

      <DishSheet dish={dish} onClose={() => setDish(null)} onAdd={(l) => { setDish(null); addLines([l], tx(S.added)); }} />
      <AddressSheet open={addrOpen} onClose={() => setAddrOpen(false)} addresses={addresses} current={address.id}
        onPick={(id) => { const a = addresses.find((x) => x.id === id); setAddrId(id); setAddrOpen(false); toast(tx(S.deliveringToT, { a: a ? f.addrName(a) : tx(S.newAddressWord) })); }}
        onSave={(a) => { setAddresses([...addresses, a]); setAddrId(a.id); setAddrOpen(false); toast(tx(S.deliveringToT, { a: a.label })); }}
        onRemove={(id) => { setAddresses(addresses.filter((a) => a.id !== id)); if (addrId === id) setAddrId("home"); toast(tx(S.addrRemoved)); }} />
      <Sheet open={!!pending} onClose={() => setPending(null)} title={tx(S.newBasketT)}>
        {pending && (
          <View style={st.sheetPad}>
            <Txt v="body" color={P.muted}>{tx(S.newBasketB, { a: cart[0] ? restOf(cart[0].rid).name : tx(S.anotherRest), b: restOf(pending[0].rid).name })}</Txt>
            <Chunky title={tx(S.newBasket)} onPress={() => { setCart(pending.map((l) => ({ ...l }))); setPending(null); toast(tx(S.newBasketToast)); }} />
            <Chunky title={tx(S.keepBasket)} kind="paper" onPress={() => setPending(null)} />
          </View>
        )}
      </Sheet>
    </Screen>
    </Dir>
  );
}

/* ------------------------------------------------------------------ shared bits */
function RoundBtn({ icon: Icon, label, onPress, bg = P.card, fg = P.ink, size = 44, flipIcon }: { icon: LucideIcon; label: string; onPress: () => void; bg?: string; fg?: string; size?: number; flipIcon?: boolean }) {
  const { flip } = useI18n();
  return (
    <Push onPress={onPress} label={label} r={size / 2} bg={bg} off={3} inner={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <View style={flipIcon ? { transform: [{ scaleX: flip }] } : undefined}><Icon size={size * 0.45} color={fg} strokeWidth={2.4} /></View>
    </Push>
  );
}

function Stepper({ qty, onMinus, onPlus, minusLabel, plusLabel, trashAtOne, big }: { qty: number; onMinus: () => void; onPlus: () => void; minusLabel: string; plusLabel: string; trashAtOne?: boolean; big?: boolean }) {
  const h = big ? 52 : 38;
  const Minus1 = trashAtOne && qty === 1 ? Trash : Minus;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", height: h, borderRadius: 999, backgroundColor: P.ink, paddingHorizontal: 3, gap: 2 }}>
      <Tap haptics="select" onPress={onMinus} accessibilityRole="button" accessibilityLabel={minusLabel} style={[st.stepBtn, { width: h - 6, height: h - 6 }]}><Minus1 size={big ? 18 : 15} color={P.paper} strokeWidth={2.6} /></Tap>
      <Txt v="price" color={P.paper} style={{ minWidth: 18, textAlign: "center", fontSize: big ? 18 : 15 }}>{qty}</Txt>
      <Tap haptics="select" onPress={onPlus} accessibilityRole="button" accessibilityLabel={plusLabel} style={[st.stepBtn, { width: h - 6, height: h - 6, backgroundColor: P.mustard }]}><Plus size={big ? 18 : 15} color={P.ink} strokeWidth={2.8} /></Tap>
    </View>
  );
}

function Rating({ r }: { r: Rest }) {
  const { num } = useI18n();
  return (
    <Badge bg={P.mustard}>
      <Star size={12} color={P.ink} fill={P.ink} />
      <Txt v="bold" style={{ fontSize: 12.5, lineHeight: 16 }}>{num(r.rating, { minimumFractionDigits: 1 })}</Txt>
      <Txt v="small" color={P.ink} style={{ fontSize: 12, lineHeight: 16 }}>({num(r.reviews)})</Txt>
    </Badge>
  );
}

function Field(props: React.ComponentProps<typeof TextInput>) {
  const { rtl } = useI18n();
  return <TextInput placeholderTextColor={P.muted} {...props} style={[st.field, { fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : "Rubik_400Regular", textAlign: rtl ? "right" : "left" }, props.style]} />;
}

/* ------------------------------------------------------------------ discover */
function Discover({ address, onAddress, favs, onFav, onOpen, usuals }: {
  address: Address; onAddress: () => void; favs: string[]; onFav: (rid: string) => void; onOpen: (id: string) => void; usuals: Order[];
}) {
  const f = useFmt();
  const { tx, num } = f;
  const { rtl } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Cat>("all");
  const cats: Cat[] = ["all", ...(favs.length ? (["fav"] as Cat[]) : []), "Italian", "Korean", "Healthy", "Mexican"];
  const needle = q.trim().toLowerCase();
  const enOf = (x: Tx) => (typeof x === "string" ? x : x.en);
  const hay = useCallback((r: Rest) => [r.name, tx(CUISINES[r.cuisine]), r.cuisine, ...r.menu.flatMap((m) => m.items.flatMap((i) => [tx(i.name), enOf(i.name)]))].join(" ").toLowerCase(), [tx]);
  const list = R.filter((r) => (cat === "all" || (cat === "fav" ? favs.includes(r.id) : r.cuisine === cat)) && hay(r).includes(needle));
  const dishes = needle.length > 1 ? ALL.filter((d) => [tx(d.name), enOf(d.name), tx(d.desc), enOf(d.desc)].join(" ").toLowerCase().includes(needle)).slice(0, 4) : [];
  const catLabel = (c: Cat) => (c === "all" ? tx(S.all) : c === "fav" ? tx(S.favorites) : tx(CUISINES[c]));
  const catArt = (c: Cat, on: boolean) => {
    if (c === "all") return <View style={[st.boardIcon, { backgroundColor: on ? P.tomato : P.card }]}><Utensils size={26} color={on ? "#fff" : P.ink} strokeWidth={2.4} /></View>;
    if (c === "fav") return <View style={[st.boardIcon, { backgroundColor: on ? P.tomato : P.card }]}><Heart size={26} color={on ? "#fff" : P.tomato} fill={on ? "#fff" : P.tomato} /></View>;
    const r = R.find((x) => x.cuisine === c)!;
    return <Plate palette={r.menu[0].items[0].palette} size={64} seed={R.indexOf(r) + 2} />;
  };

  return (
    <ScrollView contentContainerStyle={[st.pad, { paddingBottom: 130 }]} keyboardShouldPersistTaps="handled">
      <Rise i={0} style={st.row}>
        <Push onPress={onAddress} label={tx(S.deliveringTo, { a: `${f.addrName(address)}, ${address.line}` })} r={999} off={3} style={{ flexShrink: 1 }} inner={st.addr}>
          <MapPin size={15} color={P.tomato} strokeWidth={2.6} />
          <Txt v="bold" style={{ fontSize: 13.5, flexShrink: 1 }} numberOfLines={1}>{f.addrName(address)} · {f.iso(address.line)}</Txt>
        </Push>
        <ConceptPill />
      </Rise>

      <Rise i={1} style={{ paddingTop: 6, paddingEnd: 70 }}>
        <Txt v="poster" accessibilityRole="header">{tx(S.hero)}</Txt>
        <View style={{ position: "absolute", end: -6, top: rtl ? 34 : 18 }} accessible accessibilityLabel={tx(S.promoLabel, { code: PROMO })}>
          <Scallop size={92} color={P.mustard} rotate={rtl ? -12 : 12} bumps={16}>
            <Txt v="head" style={{ fontSize: 17, lineHeight: rtl ? 26 : 19, textAlign: "center" }}>{tx(S.promoSticker)}</Txt>
            <Txt v="tag" style={{ fontSize: 8.5, lineHeight: 10, letterSpacing: 0.3, textAlign: "center", maxWidth: 58 }} numberOfLines={2}>{tx(S.promoStickerSub)}</Txt>
          </Scallop>
        </View>
      </Rise>

      <Rise i={2}>
        <Brut r={18} inner={st.search}>
          <Search size={19} color={P.ink} strokeWidth={2.6} />
          <TextInput value={q} onChangeText={setQ} placeholder={tx(S.search)} placeholderTextColor={P.muted} accessibilityLabel={tx(S.search)} returnKeyType="search"
            style={{ flex: 1, fontFamily: rtl ? "IBMPlexSansArabic_400Regular" : "Rubik_500Medium", fontSize: 15.5, color: P.ink, minHeight: 50, textAlign: rtl ? "right" : "left" }} />
          {!!q && <Tap onPress={() => setQ("")} accessibilityRole="button" accessibilityLabel={tx(S.clearSearch)} style={{ padding: 6 }}><Txt v="bold" style={{ fontSize: 13, textDecorationLine: "underline" }}>{tx(S.clear)}</Txt></Tap>}
        </Brut>
      </Rise>

      {/* the menu board: a chocolate band of cuisines you scroll sideways */}
      <Rise i={3}>
        <Brut r={24} bg={P.ink} shadow={P.tomato} inner={{ paddingTop: 14, paddingBottom: 12 }}>
          <Txt v="tag" color={P.mustard} style={{ paddingHorizontal: 16 }}>{tx(S.board)}</Txt>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingHorizontal: 10, paddingTop: 8 }} accessibilityRole="tablist">
            {cats.map((c) => {
              const on = cat === c;
              return (
                <Pressable key={c} onPress={() => { haptic("select"); setCat(c); }} accessibilityRole="tab" accessibilityLabel={catLabel(c)} accessibilityState={{ selected: on }} aria-selected={on} style={st.boardItem}>
                  <View style={{ width: 84, height: 84, alignItems: "center", justifyContent: "center" }}>
                    {on && <Scallop size={86} color={P.mustard} bumps={12} rotate={8} shadow={false} style={{ position: "absolute" }} />}
                    {catArt(c, on)}
                  </View>
                  <Txt v={on ? "dish" : "bold"} color={on ? P.mustard : P.paper} style={{ fontSize: on ? 14 : 13.5, textAlign: "center" }} numberOfLines={1}>{catLabel(c)}</Txt>
                </Pressable>
              );
            })}
          </ScrollView>
        </Brut>
      </Rise>

      {!q && cat === "all" && (
        <>
          <Rise i={4}><Section title={tx(S.picks)} sub={tx(S.picksSub)} /></Rise>
          <Rise i={5}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14, paddingEnd: 8, paddingTop: 4 }} snapToInterval={282} decelerationRate="fast" style={{ marginHorizontal: -20 }}>
              <View style={{ width: 6 }} />
              {R.map((r, i) => {
                const d = r.menu[0].items[0];
                const priceBg = r.color === P.mustard ? P.card : P.mustard;
                return (
                  <Push key={r.id} onPress={() => onOpen(r.id)} label={tx(S.pickLabel, { dish: tx(d.name), rest: r.name, price: f.money(d.price) })} bg={r.color} r={28} style={{ width: 268 }} inner={{ height: 336, padding: 18 }}>
                    <View style={{ position: "absolute", top: 40, end: -48 }}><Plate palette={d.palette} size={232} seed={i + 2} /></View>
                    <Badge bg={P.card} style={{ alignSelf: "flex-start" }}>
                      <Clock size={12} color={P.ink} strokeWidth={2.6} />
                      <Txt v="bold" style={{ fontSize: 12, lineHeight: 16 }}>{tx(CUISINES[r.cuisine])} · {tx(S.minShort, { n: num(r.eta) })}</Txt>
                    </Badge>
                    <Scallop size={92} color={priceBg} rotate={-10} bumps={15} style={{ position: "absolute", top: 108, start: 8 }}>
                      <Txt v="price" style={{ fontSize: 14 }}>{f.money(d.price)}</Txt>
                    </Scallop>
                    <View style={{ flex: 1 }} />
                    <Txt v="title" color={r.ink} numberOfLines={2}>{tx(d.name)}</Txt>
                    <Txt v="bold" color={r.ink} style={{ marginTop: 2, opacity: 0.9 }}>{r.name}</Txt>
                  </Push>
                );
              })}
            </ScrollView>
          </Rise>
          {usuals.length > 0 && (
            <>
              <Rise i={6}><Section title={tx(S.usuals)} color={P.tomatoSoft} /></Rise>
              <Rise i={7}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingEnd: 8 }} style={{ marginHorizontal: -20 }}>
                  <View style={{ width: 10 }} />
                  {usuals.map((o) => {
                    const r = restOf(o.rid);
                    const first = dishOf(o.lines[0].id);
                    return (
                      <Tap key={o.id} onPress={() => onOpen(r.id)} accessibilityRole="button" accessibilityLabel={tx(S.usualLabel, { rest: r.name, when: f.when(o.at) })}>
                        <Ticket cut={58} axis="v" n={9} style={{ width: 252 }}>
                          <View style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 10, paddingEnd: 70 }}>
                            <Plate palette={first.palette} size={52} />
                            <View style={{ flexShrink: 1 }}>
                              <Txt v="dish" style={{ fontSize: 14.5, lineHeight: 18 }} numberOfLines={1}>{r.name}</Txt>
                              <Txt v="small" style={{ fontSize: 12 }} numberOfLines={1}>{tx(first.name)}</Txt>
                              <Txt v="small" style={{ fontSize: 12 }} numberOfLines={1}>{f.when(o.at)}</Txt>
                            </View>
                          </View>
                          <View style={{ position: "absolute", end: 0, top: 0, bottom: 0, width: 58, alignItems: "center", justifyContent: "center" }}>
                            <RotateCcw size={20} color={P.tomato} strokeWidth={2.6} />
                          </View>
                        </Ticket>
                      </Tap>
                    );
                  })}
                </ScrollView>
              </Rise>
            </>
          )}
        </>
      )}

      {dishes.length > 0 && (
        <>
          <Section title={tx(S.dishes)} />
          {dishes.map((d) => (
            <Push key={d.id} onPress={() => onOpen(d.rid)} label={tx(S.dishAt, { dish: tx(d.name), rest: restOf(d.rid).name, price: f.money(d.price) })} r={18} inner={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 10 }}>
              <Plate palette={d.palette} size={54} />
              <View style={{ flex: 1 }}><Txt v="dish">{tx(d.name)}</Txt><Txt v="small">{restOf(d.rid).name}</Txt></View>
              <Txt v="price" color={P.tomato}>{f.money(d.price)}</Txt>
            </Push>
          ))}
        </>
      )}

      <Rise i={8}><Section title={q || cat !== "all" ? (list.length === 1 ? tx(S.oneRest) : tx(S.nRest, { n: num(list.length) })) : tx(S.nearYou)} /></Rise>
      {list.length === 0 && (
        <Brut r={20} inner={{ alignItems: "center", padding: 18, gap: 4 }}>
          <Txt v="dish" style={{ textAlign: "center" }}>{cat === "fav" && !q ? tx(S.noFavs) : tx(S.noMatch, { q })}</Txt>
          <Txt v="small" style={{ textAlign: "center" }}>{cat === "fav" && !q ? tx(S.noFavsSub) : tx(S.noMatchSub)}</Txt>
        </Brut>
      )}
      {list.map((r, i) => {
        const fav = favs.includes(r.id);
        return (
          <Rise key={r.id} i={9 + i}>
            <Brut r={22} inner={{ flexDirection: "row", alignItems: "center", padding: 10, gap: 6 }}>
              <Tap onPress={() => onOpen(r.id)} scaleTo={0.98} style={st.restMain} accessibilityRole="button" accessibilityLabel={tx(S.restLabel, { rest: r.name, cuisine: tx(CUISINES[r.cuisine]), rating: num(r.rating), a: num(r.eta), b: num(r.eta + 10) })}>
                <View style={[st.restThumb, { backgroundColor: r.color }]}>
                  <View style={{ position: "absolute", end: -22, bottom: -24 }}><Plate palette={r.menu[0].items[0].palette} size={104} seed={i} /></View>
                </View>
                <View style={{ flex: 1, gap: 5 }}>
                  <Txt v="dish" style={{ fontSize: 17, lineHeight: 21 }} numberOfLines={2}>{r.name}</Txt>
                  <Txt v="small" numberOfLines={1}>{tx(CUISINES[r.cuisine])} · {tx(S.delivery, { fee: f.money(r.fee) })}</Txt>
                  <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
                    <Rating r={r} />
                    <Badge><Clock size={12} color={P.ink} strokeWidth={2.6} /><Txt v="bold" style={{ fontSize: 12, lineHeight: 16 }}>{f.mins(r.eta, r.eta + 10)}</Txt></Badge>
                  </View>
                </View>
              </Tap>
              <Tap onPress={() => onFav(r.id)} haptics={false} accessibilityRole="button" accessibilityLabel={tx(fav ? S.favRemove : S.favAdd, { rest: r.name })} aria-pressed={fav}
                style={[st.heart, { backgroundColor: fav ? P.tomato : P.card }]}>
                <Heart size={19} color={fav ? "#fff" : P.ink} fill={fav ? "#fff" : "none"} strokeWidth={2.4} />
              </Tap>
            </Brut>
          </Rise>
        );
      })}
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ menu */
function Menu({ rest, cart, fav, onFav, onDish, add, bump, onBack }: {
  rest: Rest; cart: Line[]; fav: boolean; onFav: () => void; onDish: (d: MenuDish) => void; add: (id: string) => void; bump: (key: string, d: number) => void; onBack: () => void;
}) {
  const f = useFmt();
  const { tx, num } = f;
  const light = rest.ink !== P.ink;
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>
      <View style={[st.menuHero, { backgroundColor: rest.color }]}>
        <View style={st.heroInner}>
          <View style={st.row}>
            <RoundBtn icon={ChevronLeft} label={tx(S.back)} onPress={onBack} flipIcon />
            <Push onPress={onFav} label={tx(fav ? S.favRemove : S.favAdd, { rest: rest.name })} r={22} bg={fav ? P.tomato : P.card} off={3} inner={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}>
              <Heart size={20} color={fav ? "#fff" : P.ink} fill={fav ? "#fff" : "none"} strokeWidth={2.4} />
            </Push>
          </View>
          <View style={{ position: "absolute", end: -70, top: 40 }}><Plate palette={rest.menu[0].items[0].palette} size={260} seed={5} /></View>
          <View style={{ flex: 1 }} />
          <View style={{ maxWidth: "62%", gap: 8 }}>
            <Badge bg={P.card} style={{ alignSelf: "flex-start" }}><Txt v="tag" style={{ fontSize: 11 }}>{tx(CUISINES[rest.cuisine])}</Txt></Badge>
            <Txt v="poster" color={light ? "#fff" : P.ink} accessibilityRole="header" style={{ fontSize: 34, lineHeight: 37 }}>{rest.name}</Txt>
          </View>
        </View>
      </View>
      <View style={[st.pad, { paddingTop: 18 }]}>
        <Brut r={20} inner={{ flexDirection: "row", paddingVertical: 12 }}>
          {([
            [<Star key="s" size={15} color={P.ink} fill={P.mustard} strokeWidth={2.2} />, num(rest.rating, { minimumFractionDigits: 1 }), tx(S.ratings, { n: num(rest.reviews) })],
            [<Clock key="c" size={15} color={P.ink} strokeWidth={2.4} />, tx(S.minShort, { n: num(rest.eta) }), tx(S.deliveryWord)],
            [<Bike key="b" size={15} color={P.ink} strokeWidth={2.4} />, f.money(rest.fee), tx(S.fee)],
          ] as const).map(([I, a, b], i) => (
            <View key={i} style={[{ flex: 1, alignItems: "center", gap: 2, paddingHorizontal: 4 }, i > 0 && { borderStartWidth: 2, borderStartColor: P.ink, borderStyle: "dashed" }]}>
              <View style={st.meta}>{I}<Txt v="price" style={{ fontSize: 15 }}>{a}</Txt></View>
              <Txt v="small" style={{ fontSize: 12, textAlign: "center" }} numberOfLines={1}>{b}</Txt>
            </View>
          ))}
        </Brut>
        {rest.menu.map((sec, si) => (
          <View key={si} style={{ gap: 12 }}>
            <Section title={tx(sec.title)} color={si % 2 ? P.tomatoSoft : P.mustard} />
            {sec.items.map((item, i) => {
              const d = dishOf(item.id);
              const name = tx(d.name);
              const qty = cart.filter((l) => l.id === d.id).reduce((a, l) => a + l.qty, 0);
              const plainKey = lineKey(d.id, []);
              const plain = cart.find((l) => l.key === plainKey);
              return (
                <Rise key={d.id} i={i}>
                  <Brut r={22} bg={qty ? "#fff" : P.card} inner={{ flexDirection: "row", padding: 14, gap: 10, borderColor: P.ink }} shadow={qty ? P.tomato : P.ink}>
                    <Tap onPress={() => onDish(d)} scaleTo={0.99} style={{ flex: 1, gap: 5 }} accessibilityRole="button" accessibilityLabel={tx(S.seeDish, { dish: name, price: f.money(d.price) })}>
                      {si === 0 && i === 0 && (
                        <Badge bg={P.mustard} style={{ alignSelf: "flex-start", transform: [{ rotate: "-3deg" }] }}><Zap size={11} color={P.ink} fill={P.ink} /><Txt v="tag" style={{ fontSize: 10.5 }}>{tx(S.mostOrdered)}</Txt></Badge>
                      )}
                      <Txt v="dish">{name}</Txt>
                      <Txt v="small">{tx(d.desc)}</Txt>
                      <View style={[st.meta, { marginTop: 4, gap: 8 }]}>
                        <Txt v="price" color={P.tomato}>{f.money(d.price)}</Txt>
                        {d.opts && <Txt v="small" style={{ fontSize: 12 }}>· {tx(S.custom)}</Txt>}
                      </View>
                    </Tap>
                    <View style={{ width: 100, alignItems: "center" }}>
                      <Plate palette={d.palette} size={96} seed={i + 1} />
                      <View style={{ marginTop: -16 }}>
                        {!d.opts && plain ? (
                          <Animated.View entering={FadeIn}>
                            <Stepper qty={plain.qty} onMinus={() => bump(plainKey, -1)} onPlus={() => bump(plainKey, 1)} minusLabel={tx(S.oneLess, { dish: name })} plusLabel={tx(S.oneMore, { dish: name })} />
                          </Animated.View>
                        ) : (
                          <Push onPress={() => (d.opts ? onDish(d) : add(d.id))} label={d.opts ? tx(S.chooseExtras, { dish: name }) : tx(S.addDish, { dish: name })} r={999} bg={P.tomato} off={3} haptics="select"
                            inner={{ flexDirection: "row", alignItems: "center", gap: 4, height: 38, paddingHorizontal: 12 }}>
                            <Plus size={16} color="#fff" strokeWidth={3} />
                            <Txt v="bold" color="#fff" style={{ fontSize: 13.5 }}>{qty ? `${num(qty)} · ${tx(S.add)}` : tx(S.add)}</Txt>
                          </Push>
                        )}
                      </View>
                    </View>
                  </Brut>
                </Rise>
              );
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function DishSheet({ dish, onClose, onAdd }: { dish: MenuDish | null; onClose: () => void; onAdd: (l: Line) => void }) {
  const f = useFmt();
  const { tx, num } = f;
  const [opts, setOpts] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  useEffect(() => { if (dish) { setOpts([]); setQty(1); setNote(""); } }, [dish]);
  const each = dish ? dish.price + opts.reduce((a, o) => a + (dish.opts?.find((x) => x.id === o)?.price ?? 0), 0) : 0;
  return (
    <Sheet open={!!dish} onClose={onClose} title={dish ? tx(dish.name) : undefined}>
      {dish && (
        <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 8, gap: 14 }} keyboardShouldPersistTaps="handled">
          <View style={st.row}>
            <View style={{ flex: 1, gap: 6 }}>
              <Txt v="body" color={P.muted}>{tx(dish.desc)}</Txt>
              <Txt v="bold">{restOf(dish.rid).name}</Txt>
              <Txt v="title" color={P.tomato} style={{ fontSize: 24 }}>{f.money(dish.price)}</Txt>
            </View>
            <Plate palette={dish.palette} size={120} seed={3} />
          </View>
          {dish.opts && (
            <>
              <Txt v="tag">{tx(S.extras)}</Txt>
              <Brut r={18} inner={{ paddingVertical: 2 }}>
                {dish.opts.map((o, i) => {
                  const on = opts.includes(o.id);
                  return (
                    <Tap key={o.id} haptics="select" scaleTo={0.99} onPress={() => setOpts(on ? opts.filter((x) => x !== o.id) : [...opts, o.id])}
                      accessibilityRole="checkbox" accessibilityState={{ checked: on }} aria-checked={on} accessibilityLabel={`${tx(o.name)}, ${o.price ? tx(S.plus, { p: f.money(o.price) }) : tx(S.free)}`}
                      style={[st.optRow, i > 0 && { borderTopWidth: 2, borderTopColor: P.ink, borderStyle: "dashed" }]}>
                      <View style={[st.check, { backgroundColor: on ? P.tomato : P.card }]}>{on && <Check size={15} color="#fff" strokeWidth={3.4} />}</View>
                      <Txt v="bold" style={{ flex: 1 }}>{tx(o.name)}</Txt>
                      <Txt v="price" style={{ fontSize: 14 }} color={o.price ? P.ink : P.basil}>{o.price ? `+${f.money(o.price)}` : tx(S.free)}</Txt>
                    </Tap>
                  );
                })}
              </Brut>
            </>
          )}
          <Txt v="tag">{tx(S.kitchenNote)}</Txt>
          <Field value={note} onChangeText={setNote} placeholder={tx(S.kitchenPh)} accessibilityLabel={tx(S.kitchenNote)} />
          <View style={[st.row, { marginTop: 4, alignItems: "center" }]}>
            <Stepper big qty={qty} onMinus={() => setQty(Math.max(1, qty - 1))} onPlus={() => setQty(qty + 1)} minusLabel={tx(S.qtyLess)} plusLabel={tx(S.qtyMore)} />
            <Chunky title={tx(S.add)} trailing={f.money(each * qty)} style={{ flex: 1 }} label={`${tx(S.add)}, ${tx(S.qty, { n: num(qty) })}, ${f.money(each * qty)}`}
              onPress={() => { const n = note.trim() || undefined; onAdd({ key: lineKey(dish.id, opts, n), id: dish.id, rid: dish.rid, qty, opts, note: n }); }} />
          </View>
        </ScrollView>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ basket */
function Basket({ cart, bump, address, onAddress, pay, setPay, onMore, onBrowse, onPlace }: {
  cart: Line[]; bump: (key: string, d: number) => void; address: Address; onAddress: () => void; pay: Pay; setPay: (p: Pay) => void;
  onMore: () => void; onBrowse: () => void; onPlace: (q: Quote, priority: boolean) => void;
}) {
  const f = useFmt();
  const { tx, num } = f;
  const { flip } = useI18n();
  const toast = useToast();
  const [tip, setTip] = useState(15);
  const [priority, setPriority] = useState(false);
  const [door, setDoor] = useState(false);
  const [promo, setPromo] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  if (!cart.length) return (
    <ScrollView contentContainerStyle={[st.pad, { flexGrow: 1, justifyContent: "center", alignItems: "center", paddingBottom: 130, gap: 16 }]}>
      <View>
        <Plate palette={[P.paper2, "#efd3a6", "#fbe9cf"]} size={170} />
        <Scallop size={70} color={P.tomato} rotate={-14} style={{ position: "absolute", top: -6, end: -26 }}><ShoppingBag size={26} color="#fff" strokeWidth={2.4} /></Scallop>
      </View>
      <Txt v="title" style={{ textAlign: "center" }} accessibilityRole="header">{tx(S.emptyT)}</Txt>
      <Txt v="body" color={P.muted} style={{ textAlign: "center" }}>{tx(S.emptyB)}</Txt>
      <Chunky title={tx(S.findGood)} onPress={onBrowse} style={{ alignSelf: "stretch" }} />
    </ScrollView>
  );
  const rest = restOf(cart[0].rid);
  const q = quote(cart, rest.id, { tip, priority, promo });
  const eta = rest.eta - (priority ? 8 : 0);
  const P0 = PAY[pay];
  const lines: [string, number][] = [[tx(S.subtotal), q.sub], [tx(S.deliveryFee), q.fee], [tx(S.service5), q.service], ...(priority ? [[tx(S.priority), q.priority] as [string, number]] : []), [tx(S.tipPct, { p: num(tip) }), q.tip], ...(promo ? [[tx(S.promoLine, { code: PROMO }), -q.discount] as [string, number]] : [])];
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[st.pad, { paddingBottom: 130 }]}>
        <Txt v="poster" accessibilityRole="header">{tx(S.basket)}</Txt>
        <Txt v="body" color={P.muted} style={{ marginTop: -4 }}>{tx(S.fromRest, { rest: rest.name, a: num(eta), b: num(eta + 10) })}</Txt>

        <Brut r={22} inner={{ padding: 12, gap: 4 }}>
          {cart.map((l, i) => {
            const d = dishOf(l.id);
            const name = tx(d.name);
            const x = f.extras(l);
            return (
              <View key={l.key} style={[st.row, { paddingVertical: 8 }, i > 0 && { borderTopWidth: 2, borderTopColor: P.ink, borderStyle: "dashed" }]}>
                <Plate palette={d.palette} size={54} />
                <View style={{ flex: 1, gap: 1 }}>
                  <Txt v="dish" style={{ fontSize: 15 }}>{name}</Txt>
                  {!!x && <Txt v="small" style={{ fontSize: 12.5 }}>{x}</Txt>}
                  {!!l.note && <Txt v="small" style={{ fontSize: 12.5, fontStyle: "italic" }}>“{l.note}”</Txt>}
                  <Txt v="price" style={{ fontSize: 14 }} color={P.tomato}>{f.money(lineTotal(l))}</Txt>
                </View>
                <Stepper qty={l.qty} trashAtOne onMinus={() => bump(l.key, -1)} onPlus={() => bump(l.key, 1)} minusLabel={l.qty === 1 ? tx(S.removeDish, { dish: name }) : tx(S.oneLess, { dish: name })} plusLabel={tx(S.oneMore, { dish: name })} />
              </View>
            );
          })}
          <Tap onPress={onMore} accessibilityRole="button" accessibilityLabel={tx(S.addMore, { rest: rest.name })} style={st.more}>
            <View style={[st.plusDot]}><Plus size={14} color="#fff" strokeWidth={3} /></View>
            <Txt v="bold" color={P.tomato} style={{ fontSize: 14.5, textDecorationLine: "underline" }}>{tx(S.addMore, { rest: rest.name })}</Txt>
          </Tap>
        </Brut>

        <Section title={tx(S.deliverySec)} />
        <Push onPress={onAddress} label={tx(S.changeAddress, { a: `${f.addrName(address)}, ${address.line}` })} r={18} inner={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12 }}>
          <View style={[st.iconDot, { backgroundColor: P.mustard }]}>{address.id === "work" ? <Briefcase size={18} color={P.ink} /> : <MapPin size={18} color={P.ink} />}</View>
          <View style={{ flex: 1 }}>
            <Txt v="bold">{f.addrName(address)} · {f.iso(address.line)}</Txt>
            <Txt v="small" style={{ fontSize: 12.5 }}>{f.addrNote(address) ?? tx(S.courierNoteHint)}</Txt>
          </View>
          <View style={{ transform: [{ scaleX: flip }] }}><ChevronRight size={18} color={P.ink} strokeWidth={2.6} /></View>
        </Push>
        <View style={{ flexDirection: "row", gap: 8 }} accessibilityRole="radiogroup">
          {[{ on: !priority, icon: Clock, title: tx(S.standard), sub: f.mins(rest.eta, rest.eta + 10), price: tx(S.included), press: () => setPriority(false) },
            { on: priority, icon: Zap, title: tx(S.priority), sub: f.mins(rest.eta - 8, rest.eta + 2), price: `+${f.money(2.99)}`, press: () => setPriority(true) }].map((o) => (
            <Push key={o.title} onPress={o.press} role="radio" selected={o.on} haptics="select" label={tx(S.speedLabel, { t: o.title, s: o.sub, p: o.price })} bg={o.on ? P.mustard : P.card} r={18} style={{ flex: 1 }} inner={{ padding: 12, gap: 3 }}>
              <o.icon size={19} color={P.ink} strokeWidth={2.6} fill={o.on && o.icon === Zap ? P.ink : "none"} />
              <Txt v="dish">{o.title}</Txt>
              <Txt v="small" color={P.ink} style={{ fontSize: 12.5 }}>{o.sub}</Txt>
              <Txt v="bold" style={{ fontSize: 12.5 }}>{o.price}</Txt>
            </Push>
          ))}
        </View>
        <View style={{ flexDirection: "row", gap: 8 }} accessibilityRole="radiogroup">
          {[{ on: !door, label: tx(S.handMe), press: () => setDoor(false) }, { on: door, label: tx(S.leaveDoor), press: () => setDoor(true) }].map((o) => (
            <Push key={o.label} onPress={o.press} role="radio" selected={o.on} haptics="select" label={o.label} r={999} off={3} bg={o.on ? P.ink : P.card} style={{ flex: 1 }} inner={{ minHeight: 42, alignItems: "center", justifyContent: "center", paddingHorizontal: 10 }}>
              <Txt v="bold" color={o.on ? P.paper : P.ink} style={{ fontSize: 13.5 }} numberOfLines={1}>{o.label}</Txt>
            </Push>
          ))}
        </View>

        <Section title={tx(S.payment)} color={P.tomatoSoft} />
        <Brut r={18}>
          <Tap onPress={() => setPayOpen(true)} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={`${tx(S.payWith)} ${tx(P0.label)}`} style={st.payRow}>
            <View style={[st.iconDot, { backgroundColor: P.paper2 }]}><P0.icon size={18} color={P.ink} /></View>
            <View style={{ flex: 1 }}><Txt v="bold">{tx(P0.label)}</Txt><Txt v="small" style={{ fontSize: 12.5 }}>{tx(P0.sub)}</Txt></View>
          </Tap>
          <Tap onPress={() => { if (promo) { setPromo(false); toast(tx(S.promoRemoved)); } else setPromoOpen(true); }} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={promo ? `${tx(S.promoApplied, { code: PROMO })}. ${tx(S.promoSub)}` : tx(S.promoAdd)} style={[st.payRow, { borderTopWidth: 2, borderTopColor: P.ink, borderStyle: "dashed" }]}>
            <View style={[st.iconDot, { backgroundColor: promo ? P.basil : P.paper2 }]}><Tag size={18} color={promo ? "#fff" : P.ink} /></View>
            <View style={{ flex: 1 }}><Txt v="bold" color={promo ? P.basil : P.ink}>{promo ? tx(S.promoApplied, { code: PROMO }) : tx(S.promoAdd)}</Txt>{promo && <Txt v="small" style={{ fontSize: 12.5 }}>{tx(S.promoSub)}</Txt>}</View>
          </Tap>
        </Brut>

        <Section title={tx(S.tipTitle)} sub={tx(S.tipNote)} />
        <View style={{ flexDirection: "row", gap: 6 }} accessibilityRole="radiogroup">
          {[0, 10, 15, 20].map((p) => (
            <Push key={p} onPress={() => setTip(p)} role="radio" selected={tip === p} haptics="select" label={p ? `${num(p)}%` : tx(S.noTip)} r={14} off={3} bg={tip === p ? P.tomato : P.card} style={{ flex: 1 }} inner={{ minHeight: 46, alignItems: "center", justifyContent: "center" }}>
              <Txt v="price" color={tip === p ? "#fff" : P.ink} style={{ fontSize: 15 }}>{p ? `${num(p)}%` : tx(S.noTip)}</Txt>
            </Push>
          ))}
        </View>

        <SplitTicket
          top={<View style={{ padding: 16, paddingBottom: 14, gap: 6 }}>
            {lines.map(([k, v]) => (
              <View key={k} style={st.row}><Txt v="body" color={P.muted}>{k}</Txt><Txt v="bold" color={v < 0 ? P.basil : P.ink}>{v < 0 ? `−${f.money(-v)}` : f.money(v)}</Txt></View>
            ))}
          </View>}
          bottom={<View style={[st.row, { padding: 16, paddingTop: 14 }]}>
            <Txt v="head">{tx(S.total)}</Txt>
            <Txt v="title" style={{ fontSize: 26 }}>{f.money(q.total)}</Txt>
          </View>} />
        <Chunky title={tx(S.place)} trailing={f.money(q.total)} onPress={() => onPlace(q, priority)} />
        <Txt v="small" style={{ textAlign: "center" }}>{tx(door ? S.doorNote : S.handNote)} {tx(S.noCharge)}</Txt>
      </ScrollView>
      <TextSheet open={promoOpen} onClose={() => setPromoOpen(false)} title={tx(S.promoTitle)} label={tx(S.code)} initial="" placeholder={tx(S.tryCode, { code: PROMO })}
        onSave={(v) => { if (v.trim().toUpperCase() === PROMO) { setPromo(true); haptic("success"); toast(tx(S.codeOk)); } else toast(tx(S.codeBad), "bad"); }} />
      <PaySheet open={payOpen} onClose={() => setPayOpen(false)} pay={pay} onPick={(p) => { setPay(p); setPayOpen(false); }} />
    </View>
  );
}

function PaySheet({ open, onClose, pay, onPick }: { open: boolean; onClose: () => void; pay: Pay; onPick: (p: Pay) => void }) {
  const { tx } = useI18n();
  return (
    <Sheet open={open} onClose={onClose} title={tx(S.payWith)}>
      <View style={[st.sheetPad, { gap: 10 }]} accessibilityRole="radiogroup">
        {(Object.keys(PAY) as Pay[]).map((k) => {
          const p = PAY[k];
          const on = pay === k;
          return (
            <Push key={k} onPress={() => onPick(k)} role="radio" selected={on} haptics="select" label={tx(p.label)} r={18} bg={on ? P.mustard : P.card} inner={st.pick}>
              <p.icon size={20} color={P.ink} />
              <View style={{ flex: 1 }}><Txt v="bold">{tx(p.label)}</Txt><Txt v="small" color={P.ink}>{tx(p.sub)}</Txt></View>
              <View style={st.radio}>{on && <View style={st.radioDot} />}</View>
            </Push>
          );
        })}
        <Txt v="small">{tx(S.payNote)}</Txt>
      </View>
    </Sheet>
  );
}

function AddressSheet({ open, onClose, addresses, current, onPick, onSave, onRemove }: {
  open: boolean; onClose: () => void; addresses: Address[]; current: string; onPick: (id: string) => void; onSave: (a: Address) => void; onRemove: (id: string) => void;
}) {
  const f = useFmt();
  const { tx } = f;
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState("");
  const [line, setLine] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => { if (open) { setAdding(false); setLabel(""); setLine(""); setNote(""); } }, [open]);
  return (
    <Sheet open={open} onClose={onClose} title={adding ? tx(S.newAddress) : tx(S.deliverTo)}>
      {adding ? (
        <View style={[st.sheetPad, { gap: 8 }]}>
          <Txt v="tag">{tx(S.addrName)}</Txt>
          <Field value={label} onChangeText={setLabel} placeholder={tx(S.addrNamePh)} accessibilityLabel={tx(S.addrNameA11y)} autoFocus />
          <Txt v="tag">{tx(S.street)}</Txt>
          <Field value={line} onChangeText={setLine} placeholder={tx(S.streetPh)} accessibilityLabel={tx(S.street)} />
          <Txt v="tag">{tx(S.courierNote)}</Txt>
          <Field value={note} onChangeText={setNote} placeholder={tx(S.courierNotePh)} accessibilityLabel={tx(S.courierNoteA11y)} />
          <Chunky title={tx(S.saveAddress)} disabled={!label.trim() || line.trim().length < 5} onPress={() => onSave({ id: uid(), label: label.trim(), line: line.trim(), note: note.trim() || undefined })} style={{ marginTop: 8 }} />
          <Chunky title={tx(S.backWord)} kind="paper" onPress={() => setAdding(false)} />
        </View>
      ) : (
        <View style={[st.sheetPad, { gap: 10 }]} accessibilityRole="radiogroup">
          {addresses.map((a) => {
            const on = a.id === current;
            const custom = a.id !== "home" && a.id !== "work";
            return (
              <View key={a.id} style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Push onPress={() => onPick(a.id)} role="radio" selected={on} haptics="select" label={`${f.addrName(a)}, ${a.line}`} r={18} bg={on ? P.mustard : P.card} style={{ flex: 1 }} inner={st.pick}>
                  <View style={st.radio}>{on && <View style={st.radioDot} />}</View>
                  <View style={{ flex: 1 }}>
                    <Txt v="dish">{f.addrName(a)}</Txt>
                    <Txt v="small" color={P.ink}>{f.iso(a.line)}{a.note ? ` · ${f.addrNote(a)}` : ""}</Txt>
                  </View>
                </Push>
                {custom && <RoundBtn icon={Trash} label={tx(S.removeAddr, { a: a.label })} onPress={() => onRemove(a.id)} />}
              </View>
            );
          })}
          <Chunky title={tx(S.addAddress)} icon={Plus} kind="paper" onPress={() => setAdding(true)} style={{ marginTop: 4 }} />
        </View>
      )}
    </Sheet>
  );
}

/* ------------------------------------------------------------------ orders */
const ROUTE = "M30 150 C 70 150, 70 60, 120 70 S 170 150, 215 120 S 260 40, 310 50";
const SEGS: [number, number][][] = [
  [[30, 150], [70, 150], [70, 60], [120, 70]],
  [[120, 70], [170, 80], [170, 150], [215, 120]],
  [[215, 120], [260, 90], [260, 40], [310, 50]],
];

function Orders({ orders, setOrders, onBrowse, onReorder }: { orders: Order[]; setOrders: (f: (o: Order[]) => Order[]) => void; onBrowse: () => void; onReorder: (o: Order) => void }) {
  const f = useFmt();
  const { tx, num } = f;
  const { flip } = useI18n();
  const toast = useToast();
  const [now, setNow] = useState(Date.now());
  const [help, setHelp] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [receipt, setReceipt] = useState<Order | null>(null);
  const live = orders.find((o) => !o.cancelled);
  const elapsed = live ? now - live.at : 0;
  const delivered = !!live && elapsed >= STAGE_MS * (STAGES.length - 1);
  useEffect(() => {
    if (!live || delivered) return;
    const x = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(x);
  }, [live, delivered]);
  const past = [...orders.filter((o) => o !== live), ...PAST];
  const update = (id: string, patch: Partial<Order>) => setOrders((list) => list.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  // Points along the wavy route (three cubic segments; each S mirrors the previous control point).
  const pts = useMemo(() => {
    const at = (q: [number, number][], u: number) => {
      const m = 1 - u;
      return { x: m * m * m * q[0][0] + 3 * m * m * u * q[1][0] + 3 * m * u * u * q[2][0] + u * u * u * q[3][0], y: m * m * m * q[0][1] + 3 * m * m * u * q[1][1] + 3 * m * u * u * q[2][1] + u * u * u * q[3][1] };
    };
    return Array.from({ length: 61 }, (_, i) => { const s = (i / 60) * 3; const k = Math.min(2, Math.floor(s)); return at(SEGS[k], s - k); });
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[st.pad, { paddingBottom: 130 }]}>
        {live ? (() => {
          const stage = Math.min(STAGES.length - 1, Math.floor(elapsed / STAGE_MS));
          const travel = Math.max(0, Math.min(1, (elapsed - STAGE_MS * 2) / (STAGE_MS * 2)));
          const p = pts[Math.round(travel * 60)];
          const rest = restOf(live.rid);
          const eta = rest.eta - (live.priority ? 8 : 0);
          const minsLeft = Math.max(1, Math.ceil(eta * (1 - elapsed / (STAGE_MS * (STAGES.length - 1)))));
          return (
            <>
              <Txt v="tag" color={P.muted}>{tx(S.orderNo, { id: live.id.toUpperCase(), rest: rest.name })}</Txt>
              <View style={{ paddingEnd: delivered ? 0 : 92 }}>
                <Txt v="poster" accessibilityLiveRegion="polite" aria-live="polite" accessibilityRole="header">{delivered ? tx(S.enjoy) : tx(STAGES[stage])}</Txt>
                {!delivered && (
                  <View style={{ position: "absolute", end: -4, top: -6 }} accessible accessibilityLabel={`${tx(S.arriving, { n: num(minsLeft) })}${live.priority ? ` · ${tx(S.priority)}` : ""}`}>
                    <Scallop size={96} color={live.priority ? P.tomato : P.mustard} rotate={10} bumps={16}>
                      <Txt v="head" color={live.priority ? "#fff" : P.ink} style={{ fontSize: 19, textAlign: "center" }}>{tx(S.aboutMin, { n: num(minsLeft) })}</Txt>
                      {live.priority && <Zap size={14} color="#fff" fill="#fff" />}
                    </Scallop>
                  </View>
                )}
              </View>

              {/* the route: kitchen sticker → wavy dashed road → your door; the scooter rides along it.
                  The drawing keeps its own left-to-right coordinates and is mirrored as a whole for right-to-left. */}
              <Brut r={24} bg={P.paper2} inner={{ aspectRatio: 340 / 200 }}>
                <View style={{ flex: 1, transform: [{ scaleX: flip }] }} accessible accessibilityLabel={tx(S.courierWay, { p: num(Math.round(travel * 100)) })}>
                  <Svg width="100%" height="100%" viewBox="0 0 340 200" preserveAspectRatio="xMidYMid meet">
                    {[[40, 40, 18], [290, 160, 26], [180, 30, 12], [100, 175, 14]].map(([x, y, r], i) => <Circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#f4cf8f" : "#f7d9a6"} />)}
                    <Path d={ROUTE} stroke={P.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
                    <Path d={ROUTE} stroke={P.card} strokeWidth={10} fill="none" strokeLinecap="round" />
                    <Path d={ROUTE} stroke={P.tomato} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeDasharray="1 9" />
                  </Svg>
                  <View style={[st.routeEnd, { left: `${(30 / 340) * 100}%`, top: `${(150 / 200) * 100}%` }]}><ChefHat size={20} color="#fff" strokeWidth={2.4} /></View>
                  <View style={[st.routeEnd, { left: `${(310 / 340) * 100}%`, top: `${(50 / 200) * 100}%`, backgroundColor: delivered ? P.basil : P.mustard }]}><House size={20} color={delivered ? "#fff" : P.ink} strokeWidth={2.4} /></View>
                  {stage >= 2 && !delivered && (
                    <View style={{ position: "absolute", left: `${(p.x / 340) * 100}%`, top: `${(p.y / 200) * 100}%`, marginLeft: -27, marginTop: -44 }}><ScooterArt size={54} /></View>
                  )}
                </View>
                <View style={[st.mapTag, { start: 10, bottom: 10, backgroundColor: P.ink }]}><Txt v="bold" color={P.paper} style={{ fontSize: 12 }}>{rest.name}</Txt></View>
                <View style={[st.mapTag, { end: 10, top: 10, backgroundColor: delivered ? P.basil : P.card }]}><Txt v="bold" color={delivered ? "#fff" : P.ink} style={{ fontSize: 12 }}>{tx(S.you)}</Txt></View>
              </Brut>

              <View style={{ flexDirection: "row", gap: 4, paddingTop: 4 }}>
                {STAMPS.map((s, i) => {
                  const next = STAMPS[i + 1]?.from ?? 99;
                  const state = delivered || stage >= next ? "done" : stage >= s.from ? "now" : "todo";
                  return <Stamp key={i} icon={s.icon} label={tx(s.label)} state={state} rot={[-8, 6, -5, 9][i]} />;
                })}
              </View>

              {delivered ? (
                <Brut r={22} bg={P.basil} inner={{ alignItems: "center", gap: 10, padding: 18 }}>
                  <Txt v="head" color="#fff" style={{ textAlign: "center" }}>{live.rating ? tx(S.rated, { rest: rest.name, n: num(live.rating) }) : tx(S.howWas, { rest: rest.name })}</Txt>
                  <View style={{ flexDirection: "row", gap: 4 }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Tap key={n} haptics="select" onPress={() => { update(live.id, { rating: n }); toast(tx(S.thanksRate)); }} accessibilityRole="button" accessibilityLabel={tx(S.rateN, { n: num(n) })} style={{ padding: 4 }}>
                        <Star size={34} color={P.ink} fill={(live.rating ?? 0) >= n ? P.mustard : P.card} strokeWidth={2} />
                      </Tap>
                    ))}
                  </View>
                  {!live.rating && <Txt v="small" color="rgba(255,255,255,.92)">{tx(S.ratingsHelp)}</Txt>}
                </Brut>
              ) : (
                <Brut r={22} inner={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12 }}>
                  <Scallop size={58} color={P.mustard} rotate={-6} bumps={11} shadow={false}><Txt v="head" style={{ fontSize: 15 }}>MK</Txt></Scallop>
                  <View style={{ flex: 1, gap: 1 }}>
                    <Txt v="dish">{tx(S.malik)}</Txt>
                    <Txt v="small" color={P.ink}>{tx(stage < 2 ? S.toRest : stage === 2 ? S.hasOrder : S.toYou)}</Txt>
                    <View style={st.meta}><Star size={12} color={P.ink} fill={P.mustard} /><Txt v="small" style={{ fontSize: 12.5 }}>{tx(S.ebike)}</Txt></View>
                  </View>
                  <RoundBtn icon={MessageCircle} label={tx(S.msgCourier)} onPress={() => toast(tx(S.msgSent))} />
                  <RoundBtn icon={Phone} label={tx(S.callCourier)} onPress={() => toast(tx(S.calling))} bg={P.tomato} fg="#fff" />
                </Brut>
              )}

              <SplitTicket
                top={<View style={{ padding: 16, gap: 6 }}>
                  <View style={st.row}><Txt v="small" style={{ flexShrink: 0 }}>{tx(S.deliveringToShort)}</Txt><Txt v="bold" style={{ flexShrink: 1, textAlign: "auto" }} numberOfLines={1}>{f.orderAddr(live.address)}</Txt></View>
                  <View style={st.row}><Txt v="small" style={{ flexShrink: 1 }}>{f.items(itemCount(live.lines))} · {tx(PAY[live.pay].label)}</Txt><Txt v="price">{f.money(live.quote.total)}</Txt></View>
                </View>}
                bottom={<View style={{ flexDirection: "row", gap: 8, padding: 14 }}>
                  <Chunky small kind="paper" title={tx(S.receipt)} icon={Receipt} style={{ flex: 1 }} onPress={() => setReceipt(live)} />
                  <Chunky small kind="paper" title={tx(S.help)} icon={LifeBuoy} style={{ flex: 1 }} onPress={() => setHelp(true)} />
                </View>} />
            </>
          );
        })() : (
          <>
            <Txt v="poster" accessibilityRole="header">{tx(S.navOrders)}</Txt>
            <Brut r={24} bg={P.mustard} inner={{ alignItems: "center", padding: 20, gap: 8 }}>
              <ScooterArt size={110} />
              <Txt v="title" style={{ textAlign: "center", fontSize: 24 }}>{tx(S.nothingWay)}</Txt>
              <Txt v="body" style={{ textAlign: "center" }}>{tx(S.nothingWayB)}</Txt>
              <Chunky title={tx(S.browse)} small kind="ink" onPress={onBrowse} style={{ marginTop: 6 }} />
            </Brut>
          </>
        )}

        <Section title={tx(S.past)} color={P.tomatoSoft} />
        {past.map((o) => {
          const r = restOf(o.rid);
          return (
            <Ticket key={o.id} cut={92} axis="v" n={10}>
              <View style={{ flexDirection: "row" }}>
                <Tap onPress={() => setReceipt(o)} scaleTo={0.99} accessibilityRole="button" accessibilityLabel={tx(S.receiptFor, { rest: r.name, when: f.when(o.at) })} style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: 10, padding: 12 }}>
                  <View style={[st.stubThumb, { backgroundColor: r.color }]}><Plate palette={dishOf(o.lines[0].id).palette} size={50} rim={false} /></View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Txt v="dish" numberOfLines={1}>{r.name}</Txt>
                    <Txt v="small" style={{ fontSize: 12.5 }} numberOfLines={1}>{f.when(o.at)} · {f.items(itemCount(o.lines))}</Txt>
                    <View style={[st.meta, { gap: 8 }]}>
                      <Txt v="price" style={{ fontSize: 14 }}>{f.money(o.quote.total)}</Txt>
                      {o.cancelled ? <Txt v="small" color={P.tomato} style={{ fontSize: 12 }}>{tx(S.cancelled)}</Txt>
                        : o.rating ? <View style={st.meta} accessibilityLabel={tx(S.youRated, { n: num(o.rating) })}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={11} color={P.ink} fill={o.rating! >= n ? P.mustard : "none"} />)}</View> : null}
                    </View>
                    <Txt v="small" style={{ fontSize: 12, textDecorationLine: "underline" }} color={P.ink}>{tx(S.receipt)}</Txt>
                  </View>
                </Tap>
                <Tap onPress={() => onReorder(o)} accessibilityRole="button" accessibilityLabel={tx(S.reorderLabel, { rest: r.name })} style={st.stub}>
                  <View style={[st.iconDot, { backgroundColor: P.tomato, borderWidth: 2, borderColor: P.ink }]}><RotateCcw size={17} color="#fff" strokeWidth={2.6} /></View>
                  <Txt v="tag" style={{ fontSize: 10.5, textAlign: "center", letterSpacing: 0.4 }}>{tx(S.reorder)}</Txt>
                </Tap>
              </View>
            </Ticket>
          );
        })}
      </ScrollView>

      <Sheet open={help} onClose={() => setHelp(false)} title={tx(S.helpTitle)}>
        {live && (
          <View style={st.sheetPad}>
            <Brut r={18}>
              <Row icon={Clock} label={tx(S.late)} onPress={() => { setHelp(false); toast(tx(S.lateToast)); }} />
              <Row icon={Package} label={tx(S.missing)} sub={tx(S.missingSub)} onPress={() => { setHelp(false); toast(tx(S.missingToast)); }} />
              <Row icon={MessageCircle} label={tx(S.msgCourier)} onPress={() => { setHelp(false); toast(tx(S.msgSent)); }} last={Math.floor(elapsed / STAGE_MS) >= 2} />
              {Math.floor(elapsed / STAGE_MS) < 2 && <Row icon={RefreshCw} label={tx(S.cancelOrder)} sub={tx(S.cancelFree)} danger onPress={() => { setHelp(false); setConfirmCancel(true); }} last />}
            </Brut>
          </View>
        )}
      </Sheet>
      <Sheet open={confirmCancel} onClose={() => setConfirmCancel(false)} title={tx(S.cancelQ)}>
        <View style={st.sheetPad}>
          <Txt v="body" color={P.muted}>{tx(S.cancelB)}</Txt>
          <Chunky title={tx(S.cancelOrder)} onPress={() => { if (live) update(live.id, { cancelled: true }); setConfirmCancel(false); toast(tx(S.orderCancelled)); }} />
          <Chunky title={tx(S.keepOrder)} kind="paper" onPress={() => setConfirmCancel(false)} />
        </View>
      </Sheet>
      <Sheet open={!!receipt} onClose={() => setReceipt(null)} title={tx(S.receipt)}>
        {receipt && (
          <ScrollView contentContainerStyle={[st.sheetPad, { paddingTop: 6 }]}>
            <Txt v="small">{restOf(receipt.rid).name} · {f.when(receipt.at)} · #{receipt.id.toUpperCase()}</Txt>
            <Brut r={18}>
              <View style={{ padding: 16, gap: 6 }}>
                {receipt.lines.map((l) => (
                  <View key={l.key} style={[st.row, { alignItems: "flex-start" }]}>
                    <View style={{ flex: 1 }}>
                      <Txt v="bold">{num(l.qty)} × {tx(dishOf(l.id).name)}</Txt>
                      {!!f.extras(l) && <Txt v="small" style={{ fontSize: 12.5 }}>{f.extras(l)}</Txt>}
                    </View>
                    <Txt v="bold">{f.money(lineTotal(l))}</Txt>
                  </View>
                ))}
                <View style={{ borderTopWidth: 2, borderTopColor: P.ink, borderStyle: "dashed", marginVertical: 6 }} />
                {([[tx(S.deliveryFee), receipt.quote.fee], [tx(S.service), receipt.quote.service], ...(receipt.priority ? [[tx(S.priority), receipt.quote.priority]] : []), [tx(S.tip), receipt.quote.tip], ...(receipt.quote.discount ? [[tx(S.promo), -receipt.quote.discount]] : [])] as [string, number][]).map(([k, v]) => (
                  <View key={k} style={st.row}><Txt v="small">{k}</Txt><Txt v="small" color={P.ink}>{v < 0 ? `−${f.money(-v)}` : f.money(v)}</Txt></View>
                ))}
                <View style={[st.row, { marginTop: 8 }]}>
                  <Txt v="head">{receipt.cancelled ? tx(S.notCharged) : tx(S.total)}</Txt>
                  <Txt v="title" style={[{ fontSize: 24 }, receipt.cancelled ? { textDecorationLine: "line-through" } : null]}>{f.money(receipt.quote.total)}</Txt>
                </View>
              </View>
            </Brut>
            <Txt v="small">{tx(S.deliveredTo, { pay: tx(PAY[receipt.pay].label), a: f.orderAddr(receipt.address) })}</Txt>
          </ScrollView>
        )}
      </Sheet>
    </View>
  );
}

/* ------------------------------------------------------------------ account */
function Board({ title, children, footer }: { title: string; children: React.ReactNode; footer?: string }) {
  return (
    <View style={{ gap: 8 }}>
      <Txt v="tag" style={{ paddingHorizontal: 4 }} accessibilityRole="header">{title}</Txt>
      <Brut r={20}>{children}</Brut>
      {footer && <Txt v="small" style={{ paddingHorizontal: 4 }}>{footer}</Txt>}
    </View>
  );
}

function Account({ name, setName, address, onAddresses, pay, setPay, notif, setNotif, favs, onOpenRest, orderCount, onOrders, onReset }: {
  name: string; setName: (v: string) => void; address: Address; onAddresses: () => void; pay: Pay; setPay: (p: Pay) => void; notif: Notif; setNotif: (n: Notif) => void;
  favs: string[]; onOpenRest: (rid: string) => void; orderCount: number; onOrders: () => void; onReset: () => void;
}) {
  const f = useFmt();
  const { tx, num } = f;
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [favOpen, setFavOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const toggle = (k: keyof Notif) => (v: boolean) => setNotif({ ...notif, [k]: v });
  const initials = name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?";
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[st.pad, { paddingBottom: 130 }]}>
        <Txt v="poster" accessibilityRole="header">{tx(S.account)}</Txt>
        <Brut r={26} bg={P.tomato} inner={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 16 }}>
          <Scallop size={84} color={P.mustard} rotate={-8} bumps={13}><Txt v="title" style={{ fontSize: 24, lineHeight: 28 }}>{initials}</Txt></Scallop>
          <View style={{ flex: 1, gap: 4 }}>
            <Txt v="head" color="#fff" numberOfLines={2}>{name}</Txt>
            <Txt v="bold" color="rgba(255,255,255,.9)" style={{ fontSize: 13.5 }}>{tx(S.ordersCity, { n: num(orderCount) })}</Txt>
          </View>
          <Chunky small kind="paper" title={tx({ en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" })} label={tx(S.editName)} onPress={() => setEditing(true)} />
        </Brut>
        <Board title={tx(S.deliverySec)}>
          <Row icon={MapPin} label={tx(S.addresses)} value={f.addrName(address)} onPress={onAddresses} />
          <Row icon={PAY[pay].icon} label={tx(S.payment)} value={tx(PAY[pay].label)} onPress={() => setPayOpen(true)} last />
        </Board>
        <Board title={tx(S.activity)}>
          <Row icon={Heart} label={tx(S.favRests)} value={favs.length ? num(favs.length) : tx(S.noneYet)} onPress={() => setFavOpen(true)} />
          <Row icon={Receipt} label={tx(S.history)} onPress={onOrders} last />
        </Board>
        <Board title={tx(S.notifs)}>
          <ToggleRow icon={Bike} label={tx(S.updates)} sub={tx(S.updatesSub)} value={notif.updates} onChange={toggle("updates")} />
          <ToggleRow icon={Tag} label={tx(S.offers)} sub={tx(S.offersSub)} value={notif.offers} onChange={toggle("offers")} />
          <ToggleRow icon={Mail} label={tx(S.emailReceipts)} value={notif.receipts} onChange={toggle("receipts")} last />
        </Board>
        <Board title={tx(S.general)}>
          <LanguageRow icon={Globe} last />
        </Board>
        <Board title={tx(S.privacy)} footer={tx(S.privacyNote)}>
          <Row icon={RefreshCw} label={tx(S.startOver)} danger onPress={() => setConfirmReset(true)} last />
        </Board>
        <View style={{ alignItems: "center", gap: 6, marginTop: 4 }}>
          <View><ConceptPill /></View>
          <Txt v="small" style={{ fontSize: 12 }}>{tx(S.version)}</Txt>
        </View>
      </ScrollView>
      <TextSheet open={editing} onClose={() => setEditing(false)} title={tx(S.yourName)} label={tx(S.fullName)} initial={name} onSave={(v) => { setName(v); toast(tx(S.nameUpdated)); }} />
      <PaySheet open={payOpen} onClose={() => setPayOpen(false)} pay={pay} onPick={(p) => { setPay(p); setPayOpen(false); toast(tx(S.paySelected, { p: tx(PAY[p].label) })); }} />
      <Sheet open={favOpen} onClose={() => setFavOpen(false)} title={tx(S.favRests)}>
        <View style={[st.sheetPad, { gap: 10 }]}>
          {favs.length === 0 ? <Txt v="body" color={P.muted}>{tx(S.tapHeart)}</Txt> : favs.map((rid) => {
            const r = restOf(rid);
            return (
              <Push key={rid} onPress={() => { setFavOpen(false); onOpenRest(rid); }} label={tx(S.openRest, { rest: r.name })} r={18} inner={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 10 }}>
                <View style={[st.stubThumb, { backgroundColor: r.color }]}><Plate palette={r.menu[0].items[0].palette} size={50} rim={false} /></View>
                <View style={{ flex: 1 }}><Txt v="dish">{r.name}</Txt><Txt v="small">{tx(CUISINES[r.cuisine])} · {f.mins(r.eta, r.eta + 10)}</Txt></View>
                <Heart size={18} color={P.tomato} fill={P.tomato} />
              </Push>
            );
          })}
        </View>
      </Sheet>
      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title={tx(S.startOverQ)}>
        <View style={st.sheetPad}>
          <Txt v="body" color={P.muted}>{tx(S.startOverB)}</Txt>
          <Chunky title={tx(S.resetAll)} onPress={() => { setConfirmReset(false); onReset(); }} />
          <Chunky title={tx(S.keepData)} kind="paper" onPress={() => setConfirmReset(false)} />
        </View>
      </Sheet>
    </View>
  );
}

const st = StyleSheet.create({
  pad: { padding: 20, gap: 16, paddingBottom: 48, maxWidth: 560, width: "100%", alignSelf: "center" },
  sheetPad: { padding: 20, gap: 12 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  addr: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, height: 38 },
  search: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14 },
  boardItem: { width: 92, alignItems: "center", gap: 4, paddingBottom: 4 },
  boardIcon: { width: 62, height: 62, borderRadius: 31, borderWidth: BW, borderColor: P.ink, alignItems: "center", justifyContent: "center" },
  restMain: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12 },
  restThumb: { width: 90, height: 90, borderRadius: 16, borderWidth: BW, borderColor: P.ink, overflow: "hidden" },
  heart: { width: 44, height: 44, borderRadius: 22, borderWidth: BW, borderColor: P.ink, alignItems: "center", justifyContent: "center", alignSelf: "flex-start" },
  meta: { flexDirection: "row", alignItems: "center", gap: 4 },
  menuHero: { borderBottomWidth: BW, borderBottomColor: P.ink, overflow: "hidden" },
  heroInner: { minHeight: 310, padding: 20, paddingTop: 14, maxWidth: 560, width: "100%", alignSelf: "center" },
  stepBtn: { borderRadius: 999, alignItems: "center", justifyContent: "center" },
  more: { flexDirection: "row", alignItems: "center", gap: 8, paddingTop: 12, marginTop: 4, borderTopWidth: 2, borderTopColor: P.ink, borderStyle: "dashed" },
  plusDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: P.tomato, borderWidth: 2, borderColor: P.ink, alignItems: "center", justifyContent: "center" },
  iconDot: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  payRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  optRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, minHeight: 54 },
  check: { width: 26, height: 26, borderRadius: 8, borderWidth: BW, borderColor: P.ink, alignItems: "center", justifyContent: "center" },
  field: { minHeight: 52, paddingHorizontal: 14, borderRadius: 14, borderWidth: BW, borderColor: P.ink, backgroundColor: P.card, fontSize: 15.5, color: P.ink },
  pick: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: BW, borderColor: P.ink, backgroundColor: P.card, alignItems: "center", justifyContent: "center" },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: P.tomato },
  routeEnd: { position: "absolute", width: 52, height: 52, marginLeft: -26, marginTop: -26, borderRadius: 26, borderWidth: BW, borderColor: P.ink, backgroundColor: P.tomato, alignItems: "center", justifyContent: "center" },
  mapTag: { position: "absolute", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, borderWidth: 2, borderColor: P.ink },
  stubThumb: { width: 58, height: 58, borderRadius: 14, borderWidth: 2, borderColor: P.ink, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  stub: { width: 92, alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10 },
});
