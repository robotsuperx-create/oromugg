"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { uid } from "@/kit/useDemoStore";
import { Pic, RingArt } from "./Art";
import { BASE, FREE_SHIP, SHIP_EXPRESS, bundleOff, modelById, totals, type Order } from "./data";
import { useBag, useOrders } from "./store";

type Form = { name: string; email: string; street: string; city: string; postcode: string; country: string };
const EMPTY: Form = { name: "", email: "", street: "", city: "", postcode: "", country: "" };
const COUNTRIES = ["NL", "BE", "DE", "FR", "DK", "SE", "ES", "IT", "IE", "AT", "PT"];

/**
 * The bag and checkout: quantities, the bundle discount as it is earned, shipping, then an address
 * and a placed order with a reference. Orders stay in this browser. No card details are asked for:
 * the payment link is sent by email.
 */
export function BagView() {
  const { t, money, lang } = useI18n();
  const { lines, setQty, clear } = useBag();
  const { orders, setOrders } = useOrders();
  const [express, setExpress] = useState(false);
  const [form, setForm] = useState<Form>(EMPTY);
  const [errs, setErrs] = useState<Partial<Record<keyof Form, string>>>({});
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);
  const sum = totals(lines, express);
  const region = (() => { try { return new Intl.DisplayNames([lang === "da" ? "ar" : lang], { type: "region" }); } catch { return null; } })();

  const need = { en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هاد الخانة." };
  const check = (k: keyof Form, v = form[k]) => {
    if (!v.trim()) return t(need);
    if (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t({ en: "Enter an email like name@mail.nl.", fr: "Saisissez un e-mail comme nom@mail.fr.", ar: "أدخل بريدًا مثل name@mail.nl.", da: "دخّل إيميل بحال name@mail.nl." });
    return "";
  };

  const place = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: typeof errs = {};
    (Object.keys(EMPTY) as (keyof Form)[]).forEach((k) => { const m = check(k); if (m) next[k] = m; });
    setErrs(next);
    const bad = Object.keys(next)[0];
    if (bad) { (e.currentTarget.elements.namedItem(bad) as HTMLElement | null)?.focus(); return; }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 800));
    const order: Order = { ref: `OX-${uid().toUpperCase().slice(0, 6)}`, at: new Date().toISOString(), lines, total: sum.total, name: form.name, email: form.email, city: form.city, express };
    setOrders((o) => [order, ...o].slice(0, 10));
    clear();
    setPlaced(order);
    setBusy(false);
    setForm(EMPTY);
    scrollTo({ top: 0 });
  };

  if (placed) {
    return (
      <div className="ox-placed" role="status">
        <h2>{t({ en: "Order placed.", fr: "Commande passée.", ar: "تم تقديم الطلب.", da: "الطلب تدار." })}</h2>
        <p>{t({
          en: <>Thank you, {placed.name.split(" ")[0]}. We’ve sent the payment link and the order to <bdi dir="ltr">{placed.email}</bdi>. It ships from Rotterdam once paid, {placed.express ? "by express, in one to two days" : "in two to four days"}.</>,
          fr: <>Merci, {placed.name.split(" ")[0]}. Le lien de paiement et la commande sont partis à <bdi dir="ltr">{placed.email}</bdi>. L’envoi part de Rotterdam dès le paiement, {placed.express ? "en express, en un à deux jours" : "en deux à quatre jours"}.</>,
          ar: <>شكرًا، {placed.name.split(" ")[0]}. أرسلنا رابط الدفع وتفاصيل الطلب إلى <bdi dir="ltr">{placed.email}</bdi>. يُشحن من روتردام فور الدفع، {placed.express ? "بالبريد السريع خلال يوم إلى يومين" : "خلال يومين إلى أربعة أيام"}.</>,
          da: <>شكرًا، {placed.name.split(" ")[0]}. صيفطنا ليك رابط الخلاص والطلب ل <bdi dir="ltr">{placed.email}</bdi>. كيتصيفط من روتردام غير تخلّص، {placed.express ? "إكسبريس، فنهار ولا جوج" : "فجوج حتى لربعة ديال الأيام"}.</>,
        })}</p>
        <p className="ox-placed-ref">{t({ en: "Order", fr: "Commande", ar: "الطلب", da: "الطلب" })} <b dir="ltr">{placed.ref}</b> · <span dir="ltr">{money(placed.total, "EUR")}</span></p>
        <div className="ox-row">
          <Link href={`${BASE}/shop`} className="ox-btn" data-magnetic>{t({ en: "Keep shopping", fr: "Continuer", ar: "تابع التسوق", da: "كمّل التقضية" })}</Link>
          <button type="button" className="ox-textlink" onClick={() => setPlaced(null)}>{t({ en: "Back to the bag", fr: "Retour au panier", ar: "العودة إلى السلة", da: "رجع للباني" })}</button>
        </div>
      </div>
    );
  }

  const field = (k: keyof Form, label: string, type = "text", auto?: string, half = false) => (
    <div className="ox-field" data-half={half || undefined}>
      <label htmlFor={`ox-${k}`}>{label}</label>
      {k === "country"
        ? <select id={`ox-${k}`} name={k} value={form[k]} autoComplete="country" onChange={(e) => { setForm({ ...form, [k]: e.target.value }); setErrs({ ...errs, [k]: "" }); }} aria-invalid={errs[k] ? true : undefined} aria-describedby={errs[k] ? `ox-${k}-err` : undefined}>
            <option value="">—</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{region?.of(c) ?? c}</option>)}
          </select>
        : <input id={`ox-${k}`} name={k} type={type} value={form[k]} autoComplete={auto} onChange={(e) => { setForm({ ...form, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: "" }); }} onBlur={() => setErrs({ ...errs, [k]: check(k) })} aria-invalid={errs[k] ? true : undefined} aria-describedby={errs[k] ? `ox-${k}-err` : undefined} />}
      {errs[k] && <p className="ox-err" id={`ox-${k}-err`}>{errs[k]}</p>}
    </div>
  );

  return (
    <div className="ox-bag">
      <div className="ox-bag-lines">
        {!sum.items.length ? (
          <div className="ox-bag-empty">
            <p>{t({ en: "Your bag is empty. Start with your phone and we’ll show what fits.", fr: "Votre panier est vide. Commencez par votre téléphone : on vous montre ce qui va.", ar: "سلتك فارغة. ابدأ بهاتفك وسنريك ما يناسبه.", da: "الباني ديالك خاوي. بدا بالتيليفون ديالك ونوريوك شنو كيجي معاه." })}</p>
            <div className="ox-row">
              <Link href={`${BASE}#fit`} className="ox-btn" data-magnetic>{t({ en: "Find your fit", fr: "Trouver ce qui va", ar: "ما يناسب هاتفك", da: "شنو كيجي مع تيليفونك" })}</Link>
              <Link href={`${BASE}/shop`} className="ox-textlink">{t({ en: "Browse the shop", fr: "Voir la boutique", ar: "تصفّح المتجر", da: "شوف الحانوت" })}</Link>
            </div>
          </div>
        ) : (
          <ul className="ox-lines">
            {sum.items.map(({ l, p, each }) => {
              const o = p.options?.list.find((x) => x.id === l.opt);
              const mm = modelById(l.model);
              return (
                <li key={l.key} className="ox-line">
                  <span className="ox-line-pic">{p.shot ? <Pic id={p.shot} alt="" sizes="96px" /> : <RingArt label="" />}</span>
                  <div className="ox-line-copy">
                    <Link href={`${BASE}/shop/${p.slug}`} className="ox-line-name">{p.name}</Link>
                    <span className="ox-line-meta">{[t(p.kind), o ? t(o.name) : null, mm ? mm.name : null].filter(Boolean).join(lang === "ar" || lang === "da" ? "، " : ", ")}</span>
                  </div>
                  <div className="ox-qty ox-qty-sm" role="group" aria-label={`${p.name}: ${t({ en: "quantity", fr: "quantité", ar: "الكمية", da: "الكمية" })}`}>
                    <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label={l.qty === 1 ? t({ en: `Remove ${p.name}`, fr: `Retirer ${p.name}`, ar: `أزل ${p.name}`, da: `حيّد ${p.name}` }) : t({ en: "One fewer", fr: "Un de moins", ar: "واحد أقل", da: "واحد قل" })}>−</button>
                    <output dir="ltr">{l.qty}</output>
                    <button type="button" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= 9} aria-label={t({ en: "One more", fr: "Un de plus", ar: "واحد إضافي", da: "واحد كثر" })}>+</button>
                  </div>
                  <span className="ox-line-price">{money(each * l.qty, "EUR")}</span>
                </li>
              );
            })}
          </ul>
        )}

        {orders.length > 0 && (
          <section className="ox-history" aria-labelledby="history-title">
            <h2 id="history-title">{t({ en: "Your recent orders", fr: "Vos commandes récentes", ar: "طلباتك الأخيرة", da: "الطلبات ديالك الأخيرة" })}</h2>
            <ul>
              {orders.map((o) => (
                <li key={o.ref}><b dir="ltr">{o.ref}</b><span>{new Date(o.at).toLocaleDateString(lang === "en" ? "en-IE" : lang === "fr" ? "fr-FR" : "ar-u-nu-latn", { day: "numeric", month: "short" })}</span><span>{o.lines.reduce((s, l) => s + l.qty, 0)} × </span><span dir="ltr">{money(o.total, "EUR")}</span></li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {sum.items.length > 0 && (
        <aside className="ox-checkout" aria-labelledby="checkout-title">
          <h2 id="checkout-title">{t({ en: "Checkout", fr: "Paiement", ar: "إتمام الطلب", da: "كمّل الطلب" })}</h2>
          <dl className="ox-sum">
            <div><dt>{t({ en: "Items", fr: "Articles", ar: "المنتجات", da: "الحوايج" })}</dt><dd>{money(sum.sub, "EUR")}</dd></div>
            <div data-off={sum.off ? "" : undefined}>
              <dt>{sum.off ? t({ en: `Bundle, ${sum.off * 100}% off`, fr: `Lot, −${sum.off * 100} %`, ar: `خصم الحزمة ${sum.off * 100}%`, da: `تخفيض الباك ${sum.off * 100}%` }) : t({ en: "Bundle discount", fr: "Remise lot", ar: "خصم الحزمة", da: "تخفيض الباك" })}</dt>
              <dd>{sum.off ? <span dir="ltr">−{money(sum.discount, "EUR")}</span> : t({ en: `${Math.max(0, 3 - sum.distinct)} more piece${3 - sum.distinct === 1 ? "" : "s"} for 10%`, fr: `encore ${Math.max(0, 3 - sum.distinct)} pour 10 %`, ar: `${Math.max(0, 3 - sum.distinct)} قطعة أخرى لخصم 10%`, da: `${Math.max(0, 3 - sum.distinct)} آخرين ل 10%` })}</dd>
            </div>
            {sum.off > 0 && sum.off < bundleOff(99) && <div className="ox-sum-hint"><dt className="ox-sr">{t({ en: "Next step", fr: "Palier suivant", ar: "الخطوة التالية", da: "الخطوة الجاية" })}</dt><dd>{t({ en: `${5 - sum.distinct} more different pieces and it becomes 20%.`, fr: `Encore ${5 - sum.distinct} pièces différentes et ce sera 20 %.`, ar: `${5 - sum.distinct} قطع مختلفة أخرى ويصبح الخصم 20%.`, da: `${5 - sum.distinct} حوايج مختالفين آخرين ويولي 20%.` })}</dd></div>}
            <div><dt>{t({ en: "Shipping", fr: "Livraison", ar: "الشحن", da: "التوصيل" })}</dt><dd>{sum.shipping ? money(sum.shipping, "EUR") : t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" })}</dd></div>
            <div className="ox-sum-total"><dt>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</dt><dd>{money(sum.total, "EUR")}</dd></div>
          </dl>
          <fieldset className="ox-ship">
            <legend>{t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" })}</legend>
            <label className="ox-radio"><input type="radio" name="ship" checked={!express} onChange={() => setExpress(false)} /> <span>{t({ en: `Standard, 2–4 days. Free over €${FREE_SHIP}`, fr: `Standard, 2 à 4 jours. Offerte dès ${FREE_SHIP} €`, ar: `عادي، 2 إلى 4 أيام. مجاني فوق ${FREE_SHIP} يورو`, da: `عادي، 2 حتى 4 أيام. فابور فوق ${FREE_SHIP} أورو` })}</span></label>
            <label className="ox-radio"><input type="radio" name="ship" checked={express} onChange={() => setExpress(true)} /> <span>{t({ en: "Express, 1–2 days", fr: "Express, 1 à 2 jours", ar: "سريع، يوم إلى يومين", da: "إكسبريس، نهار ولا جوج" })} · <bdi dir="ltr">{money(SHIP_EXPRESS, "EUR")}</bdi></span></label>
          </fieldset>
          <form className="ox-form" noValidate onSubmit={place}>
            {field("name", t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }), "text", "name")}
            {field("email", t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), "email", "email")}
            {field("street", t({ en: "Street and number", fr: "Rue et numéro", ar: "الشارع والرقم", da: "الزنقة والرقم" }), "text", "street-address")}
            {field("postcode", t({ en: "Postcode", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" }), "text", "postal-code", true)}
            {field("city", t({ en: "City", fr: "Ville", ar: "المدينة", da: "المدينة" }), "text", "address-level2", true)}
            {field("country", t({ en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" }))}
            <p className="ox-form-note">{t({ en: "No card details here: we email a secure payment link with the order.", fr: "Aucune carte demandée ici : nous envoyons un lien de paiement sécurisé avec la commande.", ar: "لا نطلب بيانات البطاقة هنا: نرسل رابط دفع آمنًا مع الطلب.", da: "ما كنطلبوش الكارط هنا: كنصيفطو رابط خلاص آمن مع الطلب." })}</p>
            <button type="submit" className="ox-btn ox-btn-big" disabled={busy} aria-busy={busy || undefined} data-magnetic>
              {busy ? t({ en: "Placing order…", fr: "Commande en cours…", ar: "جارٍ تقديم الطلب…", da: "كنديرو الطلب…" }) : <>{t({ en: "Place order", fr: "Passer la commande", ar: "قدّم الطلب", da: "دير الطلب" })} · <bdi dir="ltr">{money(sum.total, "EUR")}</bdi></>}
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}
