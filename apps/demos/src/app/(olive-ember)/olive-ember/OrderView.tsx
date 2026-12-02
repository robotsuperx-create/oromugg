"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { uid } from "@/kit/useDemoStore";
import { BASE, MODES, STAGES, TAX, dish } from "./data";
import { MenuView } from "./MenuView";
import { useCart, useItems, useOrders } from "./ui";

const TIPS = [0, 0.15, 0.18, 0.2];
const DELIVERY_FEE = 4.99;
const MIN_DELIVERY = 30;

function slotsToday() {
  const out: string[] = [];
  const d = new Date();
  d.setMinutes(Math.ceil((d.getMinutes() + 40) / 15) * 15, 0, 0);
  for (let i = 0; i < 8; i++) { const h = d.getHours(); if (h >= 17 && h < 23) out.push(d.toTimeString().slice(0, 5)); d.setMinutes(d.getMinutes() + 15); }
  return out.length ? out : ["17:45", "18:00", "18:15", "18:30", "18:45", "19:00"];
}

const L = {
  subtotal: { en: "Subtotal", fr: "Sous-total", ar: "المجموع الفرعي", da: "المجموع الفرعي" },
  tip: { en: "Tip", fr: "Pourboire", ar: "الإكرامية", da: "البوربوار" },
  total: { en: "Total", fr: "Total", ar: "الإجمالي", da: "المجموع" },
  review: { en: "Review order", fr: "Voir la commande", ar: "راجع طلبك", da: "شوف الطلبية" },
  asap: { en: "As soon as possible", fr: "Dès que possible", ar: "في أقرب وقت ممكن", da: "دغيا ما أمكن" },
};
const todayAt = (s: string) => ({ en: `Today at ${s}`, fr: `Aujourd’hui à ${s}`, ar: `اليوم الساعة ${s}`, da: `اليوم مع ${s}` });

export function OrderView() {
  const { t, money, href } = useI18n();
  const items = useItems();
  const c = useCart();
  const [, setOrders] = useOrders();
  const router = useRouter();
  const [mode, setMode] = useState<"Pickup" | "Delivery">("Pickup");
  const [when, setWhen] = useState("ASAP");
  const [slots, setSlots] = useState<string[]>([]);
  useEffect(() => { setSlots(slotsToday()); }, []);
  const [tip, setTip] = useState(0.18);
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const cartRef = useRef<HTMLElement>(null);
  const [cartSeen, setCartSeen] = useState(false);
  useEffect(() => {
    const el = cartRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCartSeen(e.isIntersecting), { rootMargin: "0px 0px -25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fee = mode === "Delivery" ? DELIVERY_FEE : 0;
  const tax = Math.round(c.subtotal * TAX * 100) / 100;
  const tipAmt = Math.round(c.subtotal * tip * 100) / 100;
  const total = c.subtotal + tax + fee + tipAmt;

  async function place(e: React.FormEvent) {
    e.preventDefault();
    if (!c.count) return setErr(t({ en: "Add something from the menu first.", fr: "Ajoutez d’abord quelque chose de la carte.", ar: "أضف شيئًا من القائمة أولًا.", da: "زيد شي حاجة من المنيو هي اللولة." }));
    if (mode === "Delivery" && c.subtotal < MIN_DELIVERY) { const m = money(MIN_DELIVERY); return setErr(t({ en: `Delivery starts at ${m} before tax.`, fr: `La livraison démarre à ${m} hors taxes.`, ar: `يبدأ التوصيل من ${m} قبل الضريبة.`, da: `التوصيل كيبدا من ${m} قبل الضريبة.` })); }
    if (!form.name.trim()) return setErr(t({ en: "Add a name for the order.", fr: "Indiquez un nom pour la commande.", ar: "أضف اسمًا للطلب.", da: "زيد سمية للطلبية." }));
    if (!/^[\d\s()+-]{7,}$/.test(form.phone)) return setErr(t({ en: "Add a phone number so we can text you when it's ready.", fr: "Indiquez un numéro de téléphone pour qu’on vous prévienne par SMS quand c’est prêt.", ar: "أضف رقم هاتف لنرسل إليك رسالة حين يجهز الطلب.", da: "زيد نمرة التيليفون باش نصيفطو ليك ميساج ملي توجد." }));
    if (mode === "Delivery" && form.address.trim().length < 6) return setErr(t({ en: "Add a delivery address.", fr: "Indiquez une adresse de livraison.", ar: "أضف عنوان التوصيل.", da: "زيد العنوان فين نوصلوها." }));
    setErr(""); setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    const id = uid().toUpperCase();
    setOrders((o) => [{ id, lines: c.lines, subtotal: c.subtotal, tax, tip: tipAmt, fee, total, mode, when, name: form.name, phone: form.phone, address: mode === "Delivery" ? form.address : undefined, notes: form.notes, placedAt: Date.now() }, ...o]);
    c.clear();
    router.push(href(`${BASE}/order/track/${id}`));
  }

  return (
    <section className="oe-order">
      <MenuView ordering />
      <aside ref={cartRef} className="oe-cart" id="cart" aria-label={t({ en: "Your order", fr: "Votre commande", ar: "طلبك", da: "الطلبية ديالك" })}>
        <form onSubmit={place} noValidate>
          <h2>{t({ en: "Your order", fr: "Votre commande", ar: "طلبك", da: "الطلبية ديالك" })}</h2>
          <div className="oe-mode" role="group" aria-label={t({ en: "Pickup or delivery", fr: "À emporter ou en livraison", ar: "استلام أو توصيل", da: "تجي تاخدها ولا نوصلوها" })}>
            {(["Pickup", "Delivery"] as const).map((m) => <button type="button" key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>{t(MODES[m])}<small>{m === "Pickup" ? t({ en: "Ready in ~25 min", fr: "Prête en ~25 min", ar: "جاهز خلال ~25 دقيقة", da: "كتوجد ف ~25 دقيقة" }) : t({ en: `${money(DELIVERY_FEE)} · within 2 miles`, fr: `${money(DELIVERY_FEE)} · dans un rayon de 2 miles`, ar: `${money(DELIVERY_FEE)} · ضمن ميلين`, da: `${money(DELIVERY_FEE)} · حتى لـ2 ميل` })}</small></button>)}
          </div>
          {c.count === 0 ? <p className="oe-muted">{t({ en: "Nothing yet. Tap Add next to any dish.", fr: "Rien pour l’instant. Touchez Ajouter à côté d’un plat.", ar: "لا شيء بعد. اضغط «أضف» بجانب أي طبق.", da: "مازال والو. كليكي على «زيد» حدا شي طبسيل." })}</p> : (
            <ul className="oe-lines">
              {c.lines.map(([id, q]) => { const d = dish(id); const name = t(d.name); return (
                <li key={id}><span className="oe-qty oe-qty-sm"><button type="button" onClick={() => c.add(id, -1)} aria-label={t({ en: `Remove one ${name}`, fr: `Retirer un ${name}`, ar: `أزل واحدًا: ${name}`, da: `نقّص واحد: ${name}` })}>−</button><b>{q}</b><button type="button" onClick={() => c.add(id, 1)} aria-label={t({ en: `Add one ${name}`, fr: `Ajouter un ${name}`, ar: `أضف واحدًا: ${name}`, da: `زيد واحد: ${name}` })}>+</button></span><span>{name}</span><span>{money(q * d.price)}</span></li>
              ); })}
            </ul>
          )}
          <label htmlFor="oe-when">{t({ en: "When", fr: "Quand", ar: "متى", da: "إمتى" })}</label>
          <select id="oe-when" value={when} onChange={(e) => setWhen(e.target.value)}><option value="ASAP">{t(L.asap)}</option>{slots.map((s) => <option key={s} value={s}>{t(todayAt(s))}</option>)}</select>
          <div className="oe-two">
            <div><label htmlFor="oe-n">{t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" })}</label><input id="oe-n" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></div>
            <div><label htmlFor="oe-p">{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</label><input id="oe-p" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" /></div>
          </div>
          {mode === "Delivery" && <><label htmlFor="oe-a">{t({ en: "Delivery address", fr: "Adresse de livraison", ar: "عنوان التوصيل", da: "عنوان التوصيل" })}</label><input id="oe-a" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} autoComplete="street-address" placeholder={t({ en: "Street, apartment", fr: "Rue, appartement", ar: "الشارع، الشقة", da: "الزنقة، الدار" })} /></>}
          <label htmlFor="oe-notes">{t({ en: "Notes for the kitchen", fr: "Une note pour la cuisine", ar: "ملاحظات للمطبخ", da: "ملاحظات للكوزينة" })}</label>
          <input id="oe-notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder={t({ en: "Allergies, extra napkins…", fr: "Allergies, serviettes en plus…", ar: "حساسية، مناديل إضافية…", da: "حساسية، مناديل زايدين…" })} />
          <p className="oe-label">{t({ en: "Tip for the kitchen team", fr: "Pourboire pour l’équipe de cuisine", ar: "إكرامية لفريق المطبخ", da: "البوربوار لفريق الكوزينة" })}</p>
          <div className="oe-tips" role="group" aria-label={t(L.tip)}>{TIPS.map((x) => <button type="button" key={x} aria-pressed={tip === x} onClick={() => setTip(x)}>{x ? <span dir="ltr">{x * 100}%</span> : t({ en: "None", fr: "Aucun", ar: "بدون", da: "والو" })}</button>)}</div>
          <dl className="oe-totals">
            <div><dt>{t(L.subtotal)}</dt><dd>{money(c.subtotal)}</dd></div>
            <div><dt>{t({ en: "Tax (8.875%)", fr: "Taxes (8,875 %)", ar: "الضريبة (⁦8.875%⁩)", da: "الضريبة (⁦8.875%⁩)" })}</dt><dd>{money(tax)}</dd></div>
            {fee > 0 && <div><dt>{t(MODES.Delivery)}</dt><dd>{money(fee)}</dd></div>}
            <div><dt>{t(L.tip)}</dt><dd>{money(tipAmt)}</dd></div>
            <div className="oe-sum"><dt>{t(L.total)}</dt><dd>{money(total)}</dd></div>
          </dl>
          {err && <p className="oe-err" role="alert">{err}</p>}
          <button className="oe-btn oe-btn-full" type="submit" disabled={busy}>{busy ? t({ en: "Sending to the kitchen…", fr: "Envoi en cuisine…", ar: "جارٍ الإرسال إلى المطبخ…", da: "كنصيفطوها للكوزينة…" }) : t({ en: `Place order · ${money(total)}`, fr: `Commander · ${money(total)}`, ar: `أرسل الطلب · ${money(total)}`, da: `صيفط الطلبية · ${money(total)}` })}</button>
          <p className="oe-muted oe-small">{t({ en: "Pay at pickup or on delivery. We text you when it leaves the oven.", fr: "Paiement au retrait ou à la livraison. Un SMS vous prévient dès que ça sort du four.", ar: "الدفع عند الاستلام أو التوصيل. نرسل لك رسالة حين يخرج طلبك من الفرن.", da: "كتخلّص ملي تجي تاخدها ولا ملي توصلك. كنصيفطو ليك ميساج ملي تخرج من الفران." })}</p>
        </form>
      </aside>
      {c.count > 0 && !cartSeen && <a href="#cart" className="oe-float oe-float-m">{t(L.review)} · {items(c.count)} · {money(c.subtotal)}</a>}
    </section>
  );
}

export function Tracker({ id }: { id: string }) {
  const { t, money } = useI18n();
  const [orders] = useOrders();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const x = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(x); }, []);
  const o = orders.find((x) => x.id === id);
  const ref = <bdi dir="ltr">#{id}</bdi>;
  if (!o) return <section className="oe-section"><p className="oe-muted">{t({ en: <>We couldn&apos;t find order {ref} in this browser.</>, fr: <>Nous ne trouvons pas la commande {ref} dans ce navigateur.</>, ar: <>لم نعثر على الطلب {ref} في هذا المتصفح.</>, da: <>ما لقيناش الطلبية {ref} ف هاد البراوزر.</> })}</p><Link className="oe-btn" href={`${BASE}/order`}>{t({ en: "Start an order", fr: "Commencer une commande", ar: "ابدأ طلبًا", da: "بدا طلبية" })}</Link></section>;
  const elapsed = (now - o.placedAt) / 1000;
  const stage = Math.min(STAGES.length - 1, Math.floor(elapsed / 12));
  const eta = Math.max(0, Math.ceil((25 * 60 - elapsed * 20) / 60));
  const pickup = o.mode === "Pickup";
  const phone = <bdi dir="ltr">{o.phone}</bdi>;
  return (
    <section className="oe-section oe-track-page">
      <div>
        <p className="oe-script">{t({ en: "order", fr: "commande", ar: "الطلب", da: "الطلبية" })} <bdi dir="ltr">#{o.id}</bdi></p>
        <h1>{stage === STAGES.length - 1
          ? (pickup ? t({ en: "Ready for pickup.", fr: "Prête à emporter.", ar: "جاهز للاستلام.", da: "واجدة، أجي خوذها." }) : t({ en: "On its way.", fr: "En route.", ar: "في الطريق إليك.", da: "راها ف الطريق." }))
          : t({ en: "We're on it.", fr: "On s’en occupe.", ar: "نعمل على طلبك.", da: "راه خدامين عليها." })}</h1>
        <ol className="oe-stages">{STAGES.map((s, i) => <li key={s.en} data-on={i <= stage || undefined} data-now={i === stage || undefined}>{i === 3 && !pickup ? t({ en: "Out for delivery", fr: "En livraison", ar: "خرج للتوصيل", da: "خرجات للتوصيل" }) : t(s)}</li>)}</ol>
        <p className="oe-lead">{stage < 3
          ? t({
            en: <>About <b>{eta} minutes</b>. We&apos;ll text {phone} when it {pickup ? "is ready at the counter" : "leaves the restaurant"}.</>,
            fr: <>Environ <b>{eta} minutes</b>. Nous enverrons un SMS au {phone} dès qu’elle {pickup ? "sera prête au comptoir" : "quittera le restaurant"}.</>,
            ar: <>نحو <b>{eta} دقيقة</b>. سنرسل رسالة إلى {phone} عندما {pickup ? "يجهز عند الكونتوار" : "يغادر المطعم"}.</>,
            da: <>تقريبا <b>{eta} دقيقة</b>. غادي نصيفطو ميساج لـ{phone} ملي {pickup ? "توجد ف الكونتوار" : "تخرج من الريسطو"}.</>,
          })
          : pickup
            ? t({ en: <>Come to the counter by the oven and give the name <b>{o.name}</b>.</>, fr: <>Venez au comptoir près du four et donnez le nom <b>{o.name}</b>.</>, ar: <>توجّه إلى الكونتوار قرب الفرن واذكر الاسم <b>{o.name}</b>.</>, da: <>أجي للكونتوار حدا الفران وعطيهم السمية <b>{o.name}</b>.</> })
            : t({ en: <>Your driver is heading to {o.address}.</>, fr: <>Votre livreur est en route vers {o.address}.</>, ar: <>السائق في طريقه إلى <bdi>{o.address}</bdi>.</>, da: <>الليفرور ف الطريق لـ<bdi>{o.address}</bdi>.</> })}</p>
        <p className="oe-muted">{t(MODES[o.mode])} · {o.when === "ASAP" ? t(L.asap) : t(todayAt(o.when))}{o.notes ? ` · “${o.notes}”` : ""}</p>
        <a className="oe-btn oe-btn-ghost" href="tel:+17185550123">{t({ en: "Call the restaurant", fr: "Appeler le restaurant", ar: "اتصل بالمطعم", da: "عيّط للريسطو" })}</a>
      </div>
      <aside className="oe-cart">
        <h2>{t({ en: "Summary", fr: "Récapitulatif", ar: "الملخّص", da: "الملخّص" })}</h2>
        <ul className="oe-lines">{o.lines.map(([id2, q]) => <li key={id2}><span dir="ltr">{q}×</span><span>{t(dish(id2).name)}</span><span>{money(q * dish(id2).price)}</span></li>)}</ul>
        <dl className="oe-totals">
          <div><dt>{t(L.subtotal)}</dt><dd>{money(o.subtotal)}</dd></div>
          <div><dt>{t({ en: "Tax", fr: "Taxes", ar: "الضريبة", da: "الضريبة" })}</dt><dd>{money(o.tax)}</dd></div>
          {o.fee > 0 && <div><dt>{t(MODES.Delivery)}</dt><dd>{money(o.fee)}</dd></div>}
          <div><dt>{t(L.tip)}</dt><dd>{money(o.tip)}</dd></div>
          <div className="oe-sum"><dt>{t(L.total)}</dt><dd>{money(o.total)}</dd></div>
        </dl>
      </aside>
    </section>
  );
}
