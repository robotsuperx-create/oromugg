"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import { BASE, COURIER, FLAVOURS, FREE_COURIER_FROM, SLOTS, cake, earliest, insert, isMonday, leadDays, piece, unitPrice, type Line } from "./data";
import { useBag, useOrders, type Order } from "./store";

const POSTCODE = /^(75|92|93|94)\d{3}$/;

function Describe({ l }: { l: Line }) {
  const { t, num } = useI18n();
  if (l.kind === "piece") {
    const p = piece(l.code);
    return <><p className="sr-line-title"><bdi lang="fr">{p.title}</bdi></p><p className="sr-line-sub">{t(p.kind)}</p></>;
  }
  if (l.kind === "box") {
    const parts = FLAVOURS.map((f) => [f, l.flavours.filter((x) => x === f.code).length] as const).filter(([, n]) => n > 0);
    return (
      <>
        <p className="sr-line-title">{t({ en: `Écrin of ${l.size} macarons`, fr: `Écrin de ${l.size} macarons`, ar: `علبة من ${l.size} ماكرون`, da: `علبة فيها ${l.size} ماكرون` })}</p>
        <p className="sr-line-sub">{parts.map(([f, n]) => `${t(f.name)} ${num(n)}`).join(", ")}</p>
        {l.note && <p className="sr-line-note">“{l.note}”</p>}
      </>
    );
  }
  const c = cake(l.cake);
  return (
    <>
      <p className="sr-line-title"><bdi lang="fr">{c.title}</bdi></p>
      <p className="sr-line-sub">{t({ en: `Serves ${l.serves}`, fr: `${l.serves} parts`, ar: `${l.serves} حصة`, da: `${l.serves} طرف` })}. {t(insert(l.insert).name)}</p>
      {l.plaque && <p className="sr-line-note">{t({ en: "Plaque", fr: "Plaque", ar: "اللوحة", da: "اللوحة" })}: “{l.plaque}”</p>}
    </>
  );
}

type Form = { method: "pickup" | "courier"; date: string; slot: string; name: string; email: string; phone: string; street: string; postcode: string };

export function BagView() {
  const { t, money, date } = useI18n();
  const { lines, setQty, remove, clear, subtotal } = useBag();
  const [, setOrders] = useOrders();
  const [f, setF] = useState<Form>({ method: "pickup", date: "", slot: "", name: "", email: "", phone: "", street: "", postcode: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Order | null>(null);
  const [min, setMin] = useState("");
  const lead = leadDays(lines);
  useEffect(() => { setMin(earliest(lead)); }, [lead]);

  const courier = f.method === "courier" ? (subtotal >= FREE_COURIER_FROM ? 0 : COURIER) : 0;
  const total = subtotal + courier;
  const set = <K extends keyof Form>(k: K, v: Form[K]) => { setF((x) => ({ ...x, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const REQ = t({ en: "Please fill this in.", fr: "Merci de remplir ce champ.", ar: "يُرجى ملء هذا الحقل.", da: "عافاك عمّر هاد الخانة." });
  function check(): Partial<Record<keyof Form, string>> {
    const e: Partial<Record<keyof Form, string>> = {};
    if (!f.date) e.date = REQ;
    else if (min && f.date < min) e.date = t({ en: `The earliest day for this bag is ${date(min, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}.`, fr: `Le premier jour possible pour ce panier est le ${date(min, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}.`, ar: `أقرب يوم ممكن لهذه السلة هو ${date(min, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}.`, da: `أقرب نهار ممكن لهاد القفة هو ${date(min, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}.` });
    else if (isMonday(f.date)) e.date = t({ en: "The salon is closed on Mondays. Choose another day.", fr: "Le salon est fermé le lundi. Choisissez un autre jour.", ar: "الصالون مغلق يوم الاثنين. اختر يومًا آخر.", da: "الصالون مسدود نهار الاثنين. ختار نهار آخر." });
    if (!f.slot) e.slot = REQ;
    if (!f.name.trim()) e.name = REQ;
    if (!f.email.trim()) e.email = REQ;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = t({ en: "Enter a valid email, like name@domain.fr.", fr: "Saisissez un e-mail valide, par exemple nom@domaine.fr.", ar: `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@domain.fr")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@domain.fr")}.` });
    if (f.phone.replace(/\D/g, "").length < 9) e.phone = t({ en: "Enter a phone number we can ring on the day.", fr: "Indiquez un numéro joignable le jour même.", ar: "أدخل رقم هاتف يمكننا الاتصال به في ذلك اليوم.", da: "دخّل نمرة نقدرو نعيّطو ليك فيها داك النهار." });
    if (f.method === "courier") {
      if (!f.street.trim()) e.street = REQ;
      if (!POSTCODE.test(f.postcode.trim())) e.postcode = t({ en: "The courier covers Paris (75) and the first ring: 92, 93 and 94.", fr: "Le coursier couvre Paris (75) et la petite couronne : 92, 93 et 94.", ar: "يغطي الساعي باريس (75) والضواحي القريبة: 92 و93 و94.", da: "الكورسيي كيغطي باريس (75) والضواحي القريبة: 92 و93 و94." });
    }
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = check();
    setErrors(e);
    const bad = Object.keys(e)[0];
    if (bad) { (ev.currentTarget.elements.namedItem(bad) as HTMLElement | null)?.focus(); return; }
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const order: Order = { ref: `SR-${uid().toUpperCase().slice(0, 6)}`, at: new Date().toISOString(), lines, method: f.method, date: f.date, slot: f.slot, name: f.name.trim(), total };
    setOrders((o) => [order, ...o].slice(0, 20));
    clear();
    setBusy(false);
    setDone(order);
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  if (done) {
    return (
      <section className="sr-done" role="status" aria-labelledby="done-title">
        <h2 id="done-title">{t({ en: "Ordered. It is being made.", fr: "Commandé. C’est en préparation.", ar: "تم الطلب. إنه قيد التحضير.", da: "الطلبية دازت. راها كتصاوب." })}</h2>
        <p>{done.method === "pickup"
          ? t({ en: `Collect it at 27 rue Cambon on ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} at ${done.slot}. You pay at the counter.`, fr: `À retirer au 27 rue Cambon le ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} à ${done.slot}. Vous réglez au comptoir.`, ar: `استلمه من ${ltr("27 rue Cambon")} يوم ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} في ${done.slot}. تدفع عند المنضدة.`, da: `استلمو من ${ltr("27 rue Cambon")} نهار ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} مع ${done.slot}. كتخلّص ف الكونطوار.` })
          : t({ en: `The courier brings it on ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} from ${done.slot}, in a chilled case. You pay on delivery.`, fr: `Le coursier l’apporte le ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} à partir de ${done.slot}, en caisse réfrigérée. Vous réglez à la livraison.`, ar: `يحضره الساعي يوم ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} ابتداءً من ${done.slot} في صندوق مبرّد. تدفع عند التسليم.`, da: `الكورسيي غادي يجيبو نهار ${date(done.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })} من ${done.slot}، ف صندوق بارد. كتخلّص ملي يوصل.` })}</p>
        <dl className="sr-done-facts">
          <div><dt>{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}</dt><dd dir="ltr">{done.ref}</dd></div>
          <div><dt>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</dt><dd>{money(done.total, "EUR")}</dd></div>
        </dl>
        <p className="sr-hint">{t({ en: "To change anything, ring the salon with your reference.", fr: "Pour toute modification, appelez le salon avec votre référence.", ar: "لأي تعديل، اتصل بالصالون ومعك رقم المرجع.", da: "باش تبدّل شي حاجة، عيّط للصالون ومعاك المرجع." })}</p>
        <Link className="sr-btn sr-btn-ghost" href={`${BASE}/collection`}>{t({ en: "Back to the collection", fr: "Retour à la collection", ar: "العودة إلى المجموعة", da: "رجع للمجموعة" })}</Link>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="sr-empty">
        <p>{t({ en: "The bag is empty. Start with a box of macarons, or a cake for a day that matters.", fr: "Le panier est vide. Commencez par un écrin de macarons, ou un gâteau pour un jour qui compte.", ar: "السلة فارغة. ابدأ بعلبة ماكرون، أو بكعكة ليوم مهمّ.", da: "القفة خاوية. بدا بعلبة ديال الماكرون، ولا بگاطو لنهار مهم." })}</p>
        <div className="sr-row">
          <Link className="sr-btn" href={`${BASE}/box`}>{t({ en: "Build a box", fr: "Composer un écrin", ar: "ركّب علبتك", da: "ركّب العلبة ديالك" })}</Link>
          <Link className="sr-btn sr-btn-ghost" href={`${BASE}/collection`}>{t({ en: "See the collection", fr: "Voir la collection", ar: "شاهد المجموعة", da: "شوف المجموعة" })}</Link>
        </div>
      </section>
    );
  }

  const err = (k: keyof Form) => errors[k] ? { "aria-invalid": true as const, "aria-describedby": `co-${k}-err` } : {};
  const msg = (k: keyof Form) => errors[k] && <p className="sr-err" id={`co-${k}-err`}>{errors[k]}</p>;

  return (
    <div className="sr-bag">
      <section className="sr-lines" aria-labelledby="lines-title">
        <h2 id="lines-title" className="sr-step-h">{t({ en: "In the bag", fr: "Dans le panier", ar: "في السلة", da: "ف القفة" })}</h2>
        <ul>
          {lines.map((l) => (
            <li key={l.id} className="sr-line">
              <div className="sr-line-text"><Describe l={l} /></div>
              <div className="sr-qty">
                {l.kind === "cake" ? <span className="sr-hint">{t({ en: "One cake", fr: "Un gâteau", ar: "كعكة واحدة", da: "گاطو واحد" })}</span> : (
                  <>
                    <button type="button" onClick={() => setQty(l.id, l.qty - 1)} aria-label={t({ en: "One fewer", fr: "Un de moins", ar: "واحد أقل", da: "واحد قل" })}>−</button>
                    <output aria-live="polite" dir="ltr">{l.qty}</output>
                    <button type="button" onClick={() => setQty(l.id, l.qty + 1)} disabled={l.qty >= 12} aria-label={t({ en: "One more", fr: "Un de plus", ar: "واحد إضافي", da: "واحد كثر" })}>+</button>
                  </>
                )}
              </div>
              <p className="sr-line-price">{money(unitPrice(l) * l.qty, "EUR")}</p>
              <button type="button" className="sr-textbtn sr-line-x" onClick={() => remove(l.id)}>{t({ en: "Remove", fr: "Retirer", ar: "احذف", da: "حيّد" })}</button>
            </li>
          ))}
        </ul>
      </section>

      <form className="sr-checkout" noValidate onSubmit={submit} aria-labelledby="co-title">
        <h2 id="co-title" className="sr-step-h">{t({ en: "Collection or courier", fr: "Retrait ou coursier", ar: "الاستلام أو التوصيل", da: "تجي تاخدو ولا نوصلوه" })}</h2>
        <fieldset className="sr-method">
          <legend className="sr-sr">{t({ en: "How it reaches you", fr: "Comment il vous parvient", ar: "كيف يصلك", da: "كيفاش يوصلك" })}</legend>
          <label className="sr-radio"><input type="radio" name="method" checked={f.method === "pickup"} onChange={() => set("method", "pickup")} /><span>{t({ en: "Collect at the salon, 27 rue Cambon", fr: "Retrait au salon, 27 rue Cambon", ar: `الاستلام من الصالون، ${ltr("27 rue Cambon")}`, da: `تاخدو من الصالون، ${ltr("27 rue Cambon")}` })}</span><small>{t({ en: "Free", fr: "Gratuit", ar: "مجانًا", da: "فابور" })}</small></label>
          <label className="sr-radio"><input type="radio" name="method" checked={f.method === "courier"} onChange={() => set("method", "courier")} /><span>{t({ en: "Courier in a chilled case, Paris and first ring", fr: "Coursier en caisse réfrigérée, Paris et petite couronne", ar: "ساعٍ بصندوق مبرّد، باريس والضواحي القريبة", da: "كورسيي ف صندوق بارد، باريس والضواحي القريبة" })}</span><small>{subtotal >= FREE_COURIER_FROM ? t({ en: "Free on this bag", fr: "Offert sur ce panier", ar: "مجاني لهذه السلة", da: "فابور على هاد القفة" }) : money(COURIER, "EUR", { maximumFractionDigits: 0 })}</small></label>
        </fieldset>

        {f.method === "courier" && (
          <div className="sr-fields">
            <div className="sr-field sr-field-wide"><label htmlFor="co-street">{t({ en: "Street and number", fr: "Numéro et rue", ar: "الشارع والرقم", da: "الزنقة والرقم" })}</label><input id="co-street" name="street" autoComplete="street-address" value={f.street} onChange={(e) => set("street", e.target.value)} {...err("street")} />{msg("street")}</div>
            <div className="sr-field"><label htmlFor="co-postcode">{t({ en: "Postcode", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" })}</label><input id="co-postcode" name="postcode" inputMode="numeric" autoComplete="postal-code" dir="ltr" value={f.postcode} onChange={(e) => set("postcode", e.target.value)} {...err("postcode")} />{msg("postcode")}</div>
          </div>
        )}

        <div className="sr-fields">
          <div className="sr-field">
            <label htmlFor="co-date">{t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}</label>
            <input id="co-date" name="date" type="date" min={min || undefined} value={f.date} onChange={(e) => set("date", e.target.value)} {...err("date")} />
            {errors.date ? msg("date") : min && <p className="sr-hint">{t({ en: "Earliest", fr: "Au plus tôt", ar: "أقرب موعد", da: "أقرب نهار" })}: {date(min, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}{lead > 1 ? t({ en: ", because of the cake's notice", fr: ", à cause du délai du gâteau", ar: "، بسبب مهلة الكعكة", da: "، على قبل المهلة ديال الگاطو" }) : ""}.</p>}
          </div>
          <div className="sr-field">
            <label htmlFor="co-slot">{t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الوقت" })}</label>
            <select id="co-slot" name="slot" value={f.slot} onChange={(e) => set("slot", e.target.value)} {...err("slot")}>
              <option value="">—</option>
              {SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {msg("slot")}
          </div>
          <div className="sr-field sr-field-wide"><label htmlFor="co-name">{t({ en: "Name for the order", fr: "Nom pour la commande", ar: "الاسم على الطلب", da: "السمية ديال الطلبية" })}</label><input id="co-name" name="name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} {...err("name")} />{msg("name")}</div>
          <div className="sr-field"><label htmlFor="co-email">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label><input id="co-email" name="email" type="email" autoComplete="email" dir="ltr" value={f.email} onChange={(e) => set("email", e.target.value)} {...err("email")} />{msg("email")}</div>
          <div className="sr-field"><label htmlFor="co-phone">{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</label><input id="co-phone" name="phone" type="tel" autoComplete="tel" dir="ltr" value={f.phone} onChange={(e) => set("phone", e.target.value)} {...err("phone")} />{msg("phone")}</div>
        </div>

        <dl className="sr-totals">
          <div><dt>{t({ en: "Pieces", fr: "Pièces", ar: "القطع", da: "القطع" })}</dt><dd>{money(subtotal, "EUR")}</dd></div>
          {f.method === "courier" && <div><dt>{t({ en: "Courier", fr: "Coursier", ar: "التوصيل", da: "التوصيل" })}</dt><dd>{courier === 0 ? t({ en: "Free", fr: "Offert", ar: "مجانًا", da: "فابور" }) : money(courier, "EUR")}</dd></div>}
          <div className="sr-total"><dt>{t({ en: "To pay on the day", fr: "À régler le jour même", ar: "المبلغ المستحق يوم الاستلام", da: "اللي غادي تخلّص داك النهار" })}</dt><dd>{money(total, "EUR")}</dd></div>
        </dl>
        <button type="submit" className="sr-btn" disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Placing the order…", fr: "Commande en cours…", ar: "جارٍ تسجيل الطلب…", da: "كنسجّلو الطلبية…" }) : t({ en: "Place the order", fr: "Passer la commande", ar: "أكّد الطلب", da: "أكّد الطلبية" })}</button>
        <p className="sr-hint">{t({ en: "Nothing is charged online. You pay when it reaches you.", fr: "Rien n’est débité en ligne. Vous réglez à réception.", ar: "لا يُقتطع أي مبلغ عبر الإنترنت. تدفع عند الاستلام.", da: "والو ما كيتخلّص أونلاين. كتخلّص ملي يوصلك." })}</p>
      </form>
    </div>
  );
}
