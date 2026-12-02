"use client";
import Link from "@/kit/i18n/client";
import { BASE, PRODUCTS, STATUS_LABEL, byId, countryName, paymentName, shippingMethod, type Order } from "./data";
import { useOrders, useWishlist } from "./store";
import { Garment, ProductCard, useMl } from "./ui";

const STAGES: Order["status"][] = ["Paid", "Packed", "Shipped"];

function useWhen() {
  const { lang, rtl } = useMl();
  const loc = { en: "en-GB", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" }[lang];
  return (iso: string) => { const s = new Date(iso).toLocaleString(loc, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); return rtl ? `⁨${s}⁩` : s; };
}

function Timeline({ status }: { status: Order["status"] }) {
  const { t } = useMl();
  const at = STAGES.indexOf(status);
  const labels = [
    t({ en: "Order confirmed", fr: "Commande confirmée", ar: "تم تأكيد الطلب", da: "الطلبية تأكدات" }),
    t({ en: "Packed in Lisbon", fr: "Emballée à Lisbonne", ar: "غُلّف في لشبونة", da: "تغلفات فلشبونة" }),
    t({ en: "On its way", fr: "En route", ar: "في الطريق", da: "فالطريق" }),
  ];
  return (
    <ol className="ml-timeline" aria-label={t({ en: "Order progress", fr: "Suivi de la commande", ar: "تتبّع الطلب", da: "تتبع الطلبية" })}>
      {labels.map((s, i) => <li key={s} data-done={i <= at || undefined}>{s}</li>)}
    </ol>
  );
}

export function OrderConfirmation({ id }: { id: string }) {
  const { t, price, color } = useMl();
  const { orders } = useOrders();
  const o = orders.find((x) => x.id === id);
  const free = t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" });
  if (!o) {
    return <section className="ml-section ml-empty-bag"><p>{t({ en: <>We couldn&apos;t find order #{id} in this browser.</>, fr: <>Nous ne trouvons pas la commande n°&nbsp;{id} dans ce navigateur.</>, ar: <>لم نجد الطلب رقم <bdi dir="ltr">{id}</bdi> في هذا المتصفح.</>, da: <>ما لقيناش الطلبية رقم <bdi dir="ltr">{id}</bdi> فهاد المتصفح.</> })}</p><Link className="ml-btn" href={`${BASE}/account`}>{t({ en: "See your orders", fr: "Voir vos commandes", ar: "عرض طلباتك", da: "شوف الطلبات ديالك" })}</Link></section>;
  }
  const ship = shippingMethod(o.method);
  return (
    <section className="ml-section ml-confirm">
      <div>
        <p className="ml-eyebrow">{t({ en: "Order", fr: "Commande", ar: "الطلب", da: "الطلبية" })} <bdi dir="ltr">#{o.id}</bdi></p>
        <h1>{t({ en: `Thank you, ${o.name.split(" ")[0]}.`, fr: `Merci, ${o.name.split(" ")[0]}.`, ar: `شكرًا، ${o.name.split(" ")[0]}.`, da: `شكرا، ${o.name.split(" ")[0]}.` })}</h1>
        <p className="ml-pd-blurb">{t({
          en: <>Your order is confirmed. A receipt is on its way to <b>{o.email}</b>, and we&apos;ll email tracking as soon as it leaves the atelier.</>,
          fr: <>Votre commande est confirmée. Un reçu part à <b>{o.email}</b>, et nous vous enverrons le suivi dès qu’elle quittera l’atelier.</>,
          ar: <>تم تأكيد طلبك. الإيصال في طريقه إلى <b dir="ltr">{o.email}</b>، وسنرسل إليك رابط التتبع بمجرد مغادرته المشغل.</>,
          da: <>الطلبية ديالك تأكدات. الوصل غادي يوصلك ف <b dir="ltr">{o.email}</b>، وغادي نصيفطو ليك التتبع غير تخرج من الأتولي.</>,
        })}</p>
        <Timeline status={o.status} />
        <dl className="ml-facts">
          <div><dt>{t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" })}</dt><dd>{o.name}<br /><bdi>{o.address}</bdi><br /><bdi>{o.city}</bdi>, {t(countryName(o.country))}</dd></div>
          <div><dt>{t({ en: "Shipping", fr: "Expédition", ar: "الشحن", da: "الإرسال" })}</dt><dd>{t(ship.label)}</dd></div>
          <div><dt>{t({ en: "Payment", fr: "Paiement", ar: "الدفع", da: "الخلاص" })}</dt><dd>{t(paymentName(o.payment))}</dd></div>
        </dl>
        <div className="ml-hero-cta"><Link className="ml-btn" href={`${BASE}/shop`}>{t({ en: "Continue shopping", fr: "Continuer vos achats", ar: "تابع التسوق", da: "كمّل التقضية" })}</Link><Link className="ml-btn ml-btn-ghost" href={`${BASE}/account`}>{t({ en: "Your orders", fr: "Vos commandes", ar: "طلباتك", da: "الطلبات ديالك" })}</Link></div>
      </div>
      <aside className="ml-summary">
        <h2>{t({ en: "Summary", fr: "Récapitulatif", ar: "الملخص", da: "الملخص" })}</h2>
        <ul className="ml-lines">{o.lines.map((l) => { const p = byId(l.id); return <li key={l.key}><span className="ml-mini"><Garment p={p} /><b className="ml-qty-badge">{l.qty}</b></span><span><b>{t(p.name)}</b><small>{color(l.color)} · {l.size}</small></span><span>{price(p.price * l.qty)}</span></li>; })}</ul>
        <dl className="ml-sum">
          <div><dt>{t({ en: "Subtotal", fr: "Sous-total", ar: "المجموع الفرعي", da: "المجموع" })}</dt><dd>{price(o.subtotal)}</dd></div>
          {o.discount > 0 && <div><dt>{t({ en: "Discount", fr: "Réduction", ar: "الخصم", da: "التخفيض" })}</dt><dd><bdi dir="ltr">−{price(o.discount)}</bdi></dd></div>}
          <div><dt>{t({ en: "Shipping", fr: "Livraison", ar: "الشحن", da: "التوصيل" })}</dt><dd>{o.shipping ? price(o.shipping) : free}</dd></div>
          <div className="ml-sum-total"><dt>{t({ en: "Total paid", fr: "Total payé", ar: "المبلغ المدفوع", da: "المجموع اللي تخلص" })}</dt><dd>{price(o.total)}</dd></div>
        </dl>
      </aside>
    </section>
  );
}

export function Account() {
  const { t, price } = useMl();
  const when = useWhen();
  const { orders } = useOrders();
  if (!orders.length) return <section className="ml-section ml-empty-bag"><p>{t({ en: "No orders yet in this browser.", fr: "Aucune commande pour l’instant dans ce navigateur.", ar: "لا توجد طلبات بعد في هذا المتصفح.", da: "مازال ما كاين حتى طلبية فهاد المتصفح." })}</p><Link className="ml-btn" href={`${BASE}/shop`}>{t({ en: "Start shopping", fr: "Commencer vos achats", ar: "ابدأ التسوق", da: "بدا التقضية" })}</Link></section>;
  return (
    <section className="ml-section ml-orders">
      {orders.map((o) => {
        const n = o.lines.reduce((a, l) => a + l.qty, 0);
        return (
          <article key={o.id} className="ml-order">
            <header><div><b>{t({ en: "Order", fr: "Commande", ar: "الطلب", da: "الطلبية" })} <bdi dir="ltr">#{o.id}</bdi></b><small>{when(o.at)} · {t({ en: `${n} items`, fr: `${n} articles`, ar: `${n} قطع`, da: `${n} حوايج` })} · {price(o.total)}</small></div><Link href={`${BASE}/order/${o.id}`} className="ml-link">{t({ en: "Details", fr: "Détails", ar: "التفاصيل", da: "التفاصيل" })}</Link></header>
            <Timeline status={o.status} />
            <div className="ml-order-thumbs">{o.lines.map((l) => <span key={l.key} className="ml-mini"><Garment p={byId(l.id)} /></span>)}</div>
          </article>
        );
      })}
    </section>
  );
}

export function Wishlist() {
  const { t } = useMl();
  const wish = useWishlist();
  const list = PRODUCTS.filter((p) => wish.ids.includes(p.id));
  if (!list.length) return <section className="ml-section ml-empty-bag"><p>{t({ en: "Nothing saved yet. Tap the heart on any piece to keep it here.", fr: "Rien d’enregistré pour l’instant. Touchez le cœur d’une pièce pour la garder ici.", ar: "لم تحفظ شيئًا بعد. اضغط على القلب في أي قطعة لتحتفظ بها هنا.", da: "مازال ما حفظتي والو. ورك على القلب فأي حويجة باش تبقى هنا." })}</p><Link className="ml-btn" href={`${BASE}/shop`}>{t({ en: "Browse the collection", fr: "Parcourir la collection", ar: "تصفّح المجموعة", da: "شوف المجموعة" })}</Link></section>;
  return <section className="ml-section"><div className="ml-grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div></section>;
}

export function Admin() {
  const { t, price } = useMl();
  const when = useWhen();
  const { orders, setOrders } = useOrders();
  const next = { Paid: "Packed", Packed: "Shipped", Shipped: "Shipped" } as const;
  const revenue = orders.reduce((a, o) => a + o.total, 0);
  const units = orders.reduce((a, o) => a + o.lines.reduce((b, l) => b + l.qty, 0), 0);
  const mark = { Packed: { en: "Mark packed", fr: "Marquer emballée", ar: "وضع علامة: مُغلَّف", da: "علّم: تغلفات" }, Shipped: { en: "Mark shipped", fr: "Marquer expédiée", ar: "وضع علامة: مُرسَل", da: "علّم: تصيفطات" } } as const;
  return (
    <section className="ml-section ml-admin">
      <div className="ml-kpis">
        <div><b>{orders.length}</b><span>{t({ en: "orders", fr: "commandes", ar: "طلبات", da: "طلبات" })}</span></div>
        <div><b>{price(revenue)}</b><span>{t({ en: "revenue", fr: "chiffre d’affaires", ar: "المداخيل", da: "المداخيل" })}</span></div>
        <div><b>{units}</b><span>{t({ en: "units sold", fr: "pièces vendues", ar: "قطع مبيعة", da: "حوايج تباعو" })}</span></div>
        <div><b>{orders.filter((o) => o.status !== "Shipped").length}</b><span>{t({ en: "to ship", fr: "à expédier", ar: "للإرسال", da: "خاصهم يتصيفطو" })}</span></div>
      </div>
      {orders.length === 0 ? <p className="ml-fine">{t({ en: "No orders yet. Place one from the shop and it appears here instantly.", fr: "Aucune commande pour l’instant. Passez-en une depuis la boutique et elle apparaît ici aussitôt.", ar: "لا توجد طلبات بعد. قدّم طلبًا من المتجر وسيظهر هنا فورًا.", da: "مازال ما كاين حتى طلبية. دير وحدة من المحل وغادي تبان هنا دغيا." })}</p> : (
        <div className="ml-table-wrap">
          <table>
            <thead><tr>
              <th>{t({ en: "Order", fr: "Commande", ar: "الطلب", da: "الطلبية" })}</th>
              <th>{t({ en: "Customer", fr: "Client", ar: "الزبون", da: "الكليان" })}</th>
              <th>{t({ en: "Items", fr: "Articles", ar: "القطع", da: "الحوايج" })}</th>
              <th>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</th>
              <th>{t({ en: "Shipping", fr: "Livraison", ar: "الشحن", da: "التوصيل" })}</th>
              <th>{t({ en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" })}</th><th />
            </tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><bdi dir="ltr">#{o.id}</bdi><small>{when(o.at)}</small></td>
                  <td>{o.name}<small dir="ltr">{o.email}</small></td>
                  <td>{o.lines.reduce((a, l) => a + l.qty, 0)}</td>
                  <td>{price(o.total)}</td>
                  <td>{t(shippingMethod(o.method).label)}<small><bdi>{o.city}</bdi>, {t(countryName(o.country))}</small></td>
                  <td><span className="ml-status" data-s={o.status}>{t(STATUS_LABEL[o.status])}</span></td>
                  <td>{o.status !== "Shipped" && <button onClick={() => setOrders((all) => all.map((x) => (x.id === o.id ? { ...x, status: next[x.status] } : x)))}>{t(mark[next[o.status] as "Packed" | "Shipped"])}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
