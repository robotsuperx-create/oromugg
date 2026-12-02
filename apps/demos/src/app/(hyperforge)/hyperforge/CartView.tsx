"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import { BASE, COUNTRIES, EXPRESS, FREE_SHIPPING, MONOLITH, SLOTS, img, linePrice, part, productBySlug, type Line, type Order } from "./data";
import { useCart, useOrders } from "./store";

type Form = { email: string; name: string; address: string; city: string; postcode: string; country: string; ship: "standard" | "express" };
const EMPTY: Form = { email: "", name: "", address: "", city: "", postcode: "", country: "US", ship: "standard" };

export function CartView() {
  const { t, money, num, date } = useI18n();
  const { lines, count, subtotal, shipping, setQty, clear } = useCart();
  const [orders, setOrders] = useOrders();
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Order | null>(null);
  const usd = (n: number) => money(n, "USD");
  const ship = shipping + (f.ship === "express" && count > 0 ? EXPRESS : 0);
  const total = subtotal + ship;
  const hasBuild = lines.some((l) => l.kind === "build");

  const L = {
    email: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }),
    name: t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }),
    address: t({ en: "Street address", fr: "Adresse", ar: "عنوان الشارع", da: "العنوان" }),
    city: t({ en: "City", fr: "Ville", ar: "المدينة", da: "المدينة" }),
    postcode: t({ en: "Postcode", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" }),
    country: t({ en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" }),
  };
  const required = t({ en: "Fill this in to ship your order.", fr: "Remplissez ce champ pour recevoir votre commande.", ar: "املأ هذا الحقل لنشحن طلبك.", da: "عمّر هاد الخانة باش نصيفطو ليك الكوموند." });
  const check = (k: keyof Form, v: string) => {
    if (k === "ship" || k === "country") return "";
    if (!v.trim()) return required;
    if (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t({ en: "Enter an email like name@domain.com.", fr: "Saisissez un e-mail comme nom@domaine.fr.", ar: "أدخل بريدًا مثل name@domain.com.", da: "دخّل إيميل بحال name@domain.com." });
    return "";
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = e.target.value;
    setF((x) => ({ ...x, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: check(k, v) }));
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs: Partial<Record<keyof Form, string>> = {};
    (Object.keys(f) as (keyof Form)[]).forEach((k) => { const m = check(k, f[k]); if (m) errs[k] = m; });
    setErrors(errs);
    const bad = (Object.keys(errs) as (keyof Form)[])[0];
    if (bad) { (e.currentTarget.elements.namedItem(bad) as HTMLElement | null)?.focus(); return; }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 800));
    const order: Order = { ref: `HF-${uid().toUpperCase().slice(0, 6)}`, at: new Date().toISOString(), total, count, name: f.name, email: f.email, city: f.city, country: f.country, ship: f.ship };
    setOrders((o) => [order, ...o].slice(0, 10));
    clear();
    setBusy(false);
    setDone(order);
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  const field = (k: Exclude<keyof Form, "ship" | "country">, type = "text", auto?: string, half = false) => (
    <div className="kit-field" data-half={half || undefined}>
      <label htmlFor={`co-${k}`}>{L[k]}</label>
      <input id={`co-${k}`} name={k} type={type} autoComplete={auto} value={f[k]} onChange={set(k)} onBlur={(e) => setErrors((x) => ({ ...x, [k]: check(k, e.target.value) }))} aria-invalid={!!errors[k] || undefined} aria-describedby={errors[k] ? `co-${k}-err` : undefined} />
      {errors[k] && <p className="kit-err" id={`co-${k}-err`}>{errors[k]}</p>}
    </div>
  );

  const history = orders.length > 0 && (
    <section className="hf-orders" aria-labelledby="orders-title">
      <h2 id="orders-title">{t({ en: "Your orders", fr: "Vos commandes", ar: "طلباتك", da: "الكوموندات ديالك" })}</h2>
      <ul>
        {orders.map((o) => (
          <li key={o.ref}>
            <b dir="ltr">{o.ref}</b>
            <span>{date(o.at, { day: "numeric", month: "long", year: "numeric" })}</span>
            <span>{t({ en: `${o.count} items`, fr: `${o.count} articles`, ar: `${o.count} عناصر`, da: `${o.count} ديال الحوايج` })}</span>
            <span dir="ltr">{usd(o.total)}</span>
          </li>
        ))}
      </ul>
    </section>
  );

  if (done) {
    return (
      <div className="hf-done" role="status">
        <h2>{t({ en: "Order placed.", fr: "Commande passée.", ar: "تم تقديم الطلب.", da: "الكوموند تدارت." })}</h2>
        <p className="hf-done-ref">{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })} <b dir="ltr">{done.ref}</b></p>
        <p>{t({
          en: `We sent a confirmation and a secure payment link to ${ltr(done.email)}. Nothing is charged until your order is ready to leave the bench.`,
          fr: `Nous avons envoyé une confirmation et un lien de paiement sécurisé à ${ltr(done.email)}. Rien n’est débité avant que la commande soit prête à partir.`,
          ar: `أرسلنا تأكيدًا ورابط دفع آمنًا إلى ${ltr(done.email)}. لا يُخصم أي مبلغ قبل أن يصبح طلبك جاهزًا للشحن.`,
          da: `صيفطنا تأكيد ولينك ديال الخلاص المأمون ل ${ltr(done.email)}. ما غادي يتخلّص والو حتى تكون الكوموند واجدة تخرج.`,
        })}</p>
        <Link className="hf-btn hf-btn-line" href={`${BASE}/gear`}>{t({ en: "Back to the gear", fr: "Retour au matériel", ar: "العودة إلى العتاد", da: "رجع للعتاد" })}</Link>
        {history}
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="hf-empty">
        <p>{t({ en: "Your cart is empty. Start with a PC in the builder or pick something off the bench.", fr: "Votre panier est vide. Commencez par un PC dans le configurateur ou choisissez sur l’établi.", ar: "سلتك فارغة. ابدأ بحاسوب في المُجمِّع أو اختر شيئًا من على الطاولة.", da: "الپانيي ديالك خاوي. بدا ببيسي فالمركّب ولا ختار شي حاجة من فوق الطابلة." })}</p>
        <div className="hf-hero-cta">
          <Link className="hf-btn hf-btn-hot" href={`${BASE}/builder`}>{t({ en: "Build a PC", fr: "Configurer un PC", ar: "جمّع حاسوبك", da: "ركّب البيسي ديالك" })}</Link>
          <Link className="hf-btn hf-btn-line" href={`${BASE}/gear`}>{t({ en: "Shop the gear", fr: "Voir le matériel", ar: "تسوّق العتاد", da: "شوف العتاد" })}</Link>
        </div>
        {history}
      </div>
    );
  }

  const describe = (l: Line) => {
    if (l.kind === "build") {
      return { name: "Monolith", image: MONOLITH.image, href: `${BASE}/builder`, detail: SLOTS.filter((s) => s.id !== "case").map((s) => t(part(s.id, l.build[s.id]).name)).join(", "), title: t(part("case", l.build.case).name) };
    }
    const p = productBySlug(l.slug)!;
    const o = p.option?.values.find((v) => v.code === l.option);
    return { name: p.name, image: p.image, href: `${BASE}/gear/${p.slug}`, detail: o ? t(o.label) : t(p.line), title: p.name };
  };

  return (
    <div className="hf-cart">
      <ul className="hf-lines">
        {lines.map((l) => {
          const d = describe(l);
          const max = l.kind === "build" ? 3 : 9;
          return (
            <li key={l.key}>
              <img src={img(d.image, true)} alt="" width={1200} height={1200} />
              <div>
                <Link href={d.href} className="hf-line-name">{d.title}</Link>
                <p>{d.detail}</p>
              </div>
              <div className="hf-qty" role="group" aria-label={t({ en: `Quantity of ${d.title}`, fr: `Quantité de ${d.title}`, ar: `كمية ${d.title}`, da: `الكمية ديال ${d.title}` })}>
                <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label={t({ en: "One fewer", fr: "Un de moins", ar: "واحد أقل", da: "واحد قل" })}>−</button>
                <output aria-live="polite">{num(l.qty)}</output>
                <button type="button" onClick={() => setQty(l.key, Math.min(max, l.qty + 1))} disabled={l.qty >= max} aria-label={t({ en: "One more", fr: "Un de plus", ar: "واحد إضافي", da: "واحد كتر" })}>+</button>
              </div>
              <b className="hf-line-price" dir="ltr">{usd(linePrice(l) * l.qty)}</b>
              <button type="button" className="hf-line-x" onClick={() => setQty(l.key, 0)}>{t({ en: "Remove", fr: "Retirer", ar: "إزالة", da: "حيّد" })}</button>
            </li>
          );
        })}
      </ul>

      <div className="hf-co">
        <form className="kit-form hf-co-form" onSubmit={submit} noValidate aria-labelledby="co-title">
          <h2 id="co-title" className="hf-co-h">{t({ en: "Where should it go?", fr: "Où l’envoyer ?", ar: "إلى أين نرسله؟", da: "فين نصيفطوه؟" })}</h2>
          {field("email", "email", "email")}
          {field("name", "text", "name")}
          {field("address", "text", "street-address")}
          {field("city", "text", "address-level2", true)}
          {field("postcode", "text", "postal-code", true)}
          <div className="kit-field">
            <label htmlFor="co-country">{L.country}</label>
            <select id="co-country" name="country" value={f.country} onChange={set("country")} autoComplete="country">
              {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{t(c.name)}</option>)}
            </select>
          </div>
          <fieldset className="hf-ship">
            <legend>{t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" })}</legend>
            <label><input type="radio" name="ship" value="standard" checked={f.ship === "standard"} onChange={() => setF((x) => ({ ...x, ship: "standard" }))} /><span>{t({ en: "Standard, 3 to 5 days", fr: "Standard, 3 à 5 jours", ar: "عادي، من 3 إلى 5 أيام", da: "عادي، من 3 حتى 5 أيام" })}</span><b dir="ltr">{shipping === 0 ? t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" }) : usd(shipping)}</b></label>
            <label><input type="radio" name="ship" value="express" checked={f.ship === "express"} onChange={() => setF((x) => ({ ...x, ship: "express" }))} /><span>{t({ en: "Express, next day after dispatch", fr: "Express, le lendemain de l’envoi", ar: "سريع، في اليوم التالي للشحن", da: "سريع، النهار اللي من بعد الصيفطة" })}</span><b dir="ltr">+{usd(EXPRESS)}</b></label>
          </fieldset>
          <button type="submit" className="kit-submit hf-btn hf-btn-hot" disabled={busy}>{busy ? t({ en: "Placing order", fr: "Commande en cours", ar: "جارٍ تقديم الطلب", da: "كندوّزو الكوموند" }) : t({ en: "Place order", fr: "Passer la commande", ar: "قدّم الطلب", da: "دوّز الكوموند" })}</button>
          <p className="hf-read-note">{t({ en: "You pay by a secure link once the order is ready to ship. This site keeps your order in this browser only.", fr: "Vous payez par un lien sécurisé quand la commande est prête à partir. Ce site garde votre commande dans ce navigateur uniquement.", ar: "تدفع عبر رابط آمن حين يصبح الطلب جاهزًا للشحن. يحفظ هذا الموقع طلبك في هذا المتصفح فقط.", da: "كتخلّص بلينك مأمون ملي تكون الكوموند واجدة. هاد الموقع كيخلّي الكوموند ديالك غير فهاد البراوزر." })}</p>
        </form>

        <aside className="hf-sum" aria-label={t({ en: "Order summary", fr: "Récapitulatif", ar: "ملخص الطلب", da: "الملخص ديال الكوموند" })}>
          <dl>
            <div><dt>{t({ en: "Subtotal", fr: "Sous-total", ar: "المجموع الفرعي", da: "المجموع الفرعي" })}</dt><dd dir="ltr">{usd(subtotal)}</dd></div>
            <div><dt>{t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" })}</dt><dd dir="ltr">{ship === 0 ? t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" }) : usd(ship)}</dd></div>
            <div className="hf-sum-total"><dt>{t({ en: "Total", fr: "Total", ar: "الإجمالي", da: "المجموع" })}</dt><dd dir="ltr">{usd(total)}</dd></div>
          </dl>
          {subtotal < FREE_SHIPPING && <p className="hf-read-note">{t({ en: `Add ${usd(FREE_SHIPPING - subtotal)} more for free standard delivery.`, fr: `Encore ${usd(FREE_SHIPPING - subtotal)} pour la livraison standard offerte.`, ar: `أضف ${usd(FREE_SHIPPING - subtotal)} أخرى للحصول على توصيل عادي مجاني.`, da: `زيد ${usd(FREE_SHIPPING - subtotal)} باش يولّي التوصيل العادي فابور.` })}</p>}
          {hasBuild && <p className="hf-read-note">{t({ en: "PCs leave the bench within 6 working days of the order, after a 24-hour burn-in.", fr: "Les PC quittent l’atelier sous 6 jours ouvrés, après 24 heures de rodage.", ar: "تغادر الحواسيب الورشة خلال 6 أيام عمل من الطلب، بعد اختبار 24 ساعة.", da: "البيسيات كيخرجو من الورشة ف 6 أيام ديال الخدمة من الكوموند، من بعد 24 ساعة ديال التجريب." })}</p>}
        </aside>
      </div>
      {history}
    </div>
  );
}
