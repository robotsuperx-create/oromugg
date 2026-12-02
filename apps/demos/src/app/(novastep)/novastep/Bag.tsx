"use client";
import { useEffect, useState } from "react";
import { SmartForm } from "@/kit/forms";
import Link, { useI18n } from "@/kit/i18n/client";
import { useBag } from "./store";
import { BASE, FREE_SHIPPING, SHIPPING, ZONES, modelById, type BagItem } from "./data";
import { Shoe } from "./Shoe";

/** Runs once when the order confirmation appears, then hands the order back to the bag. */
function Placed({ onPlaced, ref_ }: { onPlaced: (ref: string) => void; ref_: string }) {
  useEffect(() => { onPlaced(ref_); }, [onPlaced, ref_]);
  return null;
}

export function Bag() {
  const { t, money, num } = useI18n();
  const usd = (n: number) => money(n, "USD");
  const { bag, setQty, clear } = useBag();
  const [placed, setPlaced] = useState<{ ref: string; items: BagItem[]; total: number } | null>(null);

  const subtotal = bag.reduce((s, x) => s + x.price * x.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING;
  const total = subtotal + shipping;
  const count = bag.reduce((s, x) => s + x.qty, 0);

  const describe = (x: BagItem) => {
    if (!x.build || (x.model !== "halo" && x.model !== "origin")) return t({ en: "Night, the only colour", fr: "Nuit, la seule couleur", ar: "الليل، اللون الوحيد", da: "الليل، اللون الوحيد" });
    const zones = ZONES[x.model];
    return zones.map((z) => t((z.swatches.find((s) => s.code === x.build![z.id]) ?? z.swatches[0]).name)).join(" / ");
  };

  if (placed) {
    return (
      <div className="ns-placed" role="status">
        <h2>{t({ en: "Order placed.", fr: "Commande passée.", ar: "تم تقديم الطلب.", da: "الكوموند تدارت." })}</h2>
        <p>{t({ en: "We have started on it. Custom pairs leave the hall in three weeks, the Pulse in two days; we email you when each one ships.", fr: "Nous avons commencé. Les paires personnalisées quittent le hall sous trois semaines, la Pulse sous deux jours ; nous vous écrivons à chaque expédition.", ar: "بدأنا العمل عليه. تغادر الأزواج المخصّصة القاعة خلال ثلاثة أسابيع، وPulse خلال يومين؛ ونراسلك عند شحن كل منها.", da: "بدينا فيها. الصبابط المخصّصين كيخرجو من الهال ف تلاتة د السيمانات، وPulse ف جوج أيام؛ وكنصيفطو ليك إيميل ملي كتخرج كل وحدة." })}</p>
        <p className="ns-placed-ref">{t({ en: "Order reference", fr: "Référence de commande", ar: "مرجع الطلب", da: "المرجع ديال الكوموند" })} <b dir="ltr">{placed.ref}</b></p>
        <p>{t({ en: `${num(placed.items.reduce((s, x) => s + x.qty, 0))} pairs, ${usd(placed.total)} paid.`, fr: `${num(placed.items.reduce((s, x) => s + x.qty, 0))} paires, ${usd(placed.total)} réglés.`, ar: `عدد الأزواج: ${num(placed.items.reduce((s, x) => s + x.qty, 0))}، المبلغ المدفوع: ${usd(placed.total)}.`, da: `عدد الصبابط: ${num(placed.items.reduce((s, x) => s + x.qty, 0))}، تخلّص: ${usd(placed.total)}.` })}</p>
        <Link className="ns-btn" href={BASE}>{t({ en: "Back to Novastep", fr: "Retour à Novastep", ar: "العودة إلى Novastep", da: "رجع لـ Novastep" })}</Link>
      </div>
    );
  }

  if (!bag.length) {
    return (
      <div className="ns-empty">
        <h2>{t({ en: "Your bag is empty.", fr: "Votre panier est vide.", ar: "حقيبتك فارغة.", da: "الصاك ديالك خاوي." })}</h2>
        <p>{t({ en: "Build a Halo or an Origin 77 in the studio, or pick a size for the Pulse.", fr: "Créez une Halo ou une Origin 77 au studio, ou choisissez une taille de Pulse.", ar: "صمّم Halo أو Origin 77 في الاستوديو، أو اختر مقاسًا لـ Pulse.", da: "صاوب Halo ولا Origin 77 فالستوديو، ولا ختار قياس ديال Pulse." })}</p>
        <div className="ns-actions">
          <Link className="ns-btn ns-btn-hot" href={`${BASE}/customize`}>{t({ en: "Open the studio", fr: "Ouvrir le studio", ar: "افتح الاستوديو", da: "حلّ الستوديو" })}</Link>
          <Link className="ns-btn ns-btn-ghost" href={`${BASE}#night`}>{t({ en: "The Pulse", fr: "La Pulse", ar: "Pulse", da: "Pulse" })}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ns-bag-grid">
      <div>
        <h2 className="ns-sr">{t({ en: "In your bag", fr: "Dans votre panier", ar: "في حقيبتك", da: "فالصاك ديالك" })}</h2>
        <ul className="ns-bag-list">
          {bag.map((x) => {
            const m = modelById(x.model)!;
            return (
              <li key={x.id}>
                <div className="ns-bag-art"><Shoe model={x.model} build={x.build} initials={x.initials} /></div>
                <div className="ns-bag-info">
                  <h3 dir="ltr">{m.name}</h3>
                  <p>{describe(x)}</p>
                  <p className="ns-note"><span dir="ltr">EU {x.size}</span>{x.initials && <>, {t({ en: "initials", fr: "initiales", ar: "الحروف", da: "الحروف" })} <b dir="ltr">{x.initials}</b></>}</p>
                </div>
                <div className="ns-qty" role="group" aria-label={t({ en: `Quantity of ${m.name}`, fr: `Quantité de ${m.name}`, ar: `كمية ${m.name}`, da: `الكمية ديال ${m.name}` })}>
                  <button type="button" onClick={() => setQty(x.id, x.qty - 1)} aria-label={x.qty === 1 ? t({ en: "Remove", fr: "Retirer", ar: "إزالة", da: "حيّد" }) : t({ en: "One fewer", fr: "Un de moins", ar: "واحد أقل", da: "واحد قل" })}>−</button>
                  <output dir="ltr">{num(x.qty)}</output>
                  <button type="button" onClick={() => setQty(x.id, x.qty + 1)} disabled={x.qty >= 9} aria-label={t({ en: "One more", fr: "Un de plus", ar: "واحد إضافي", da: "واحد كثر" })}>+</button>
                </div>
                <b className="ns-bag-price" dir="ltr">{usd(x.price * x.qty)}</b>
              </li>
            );
          })}
        </ul>
        <button type="button" className="ns-link" onClick={clear}>{t({ en: "Empty the bag", fr: "Vider le panier", ar: "أفرغ الحقيبة", da: "خوي الصاك" })}</button>
      </div>

      <aside className="ns-checkout" aria-labelledby="checkout-title">
        <h2 id="checkout-title">{t({ en: "Checkout", fr: "Paiement", ar: "إتمام الشراء", da: "الخلاص" })}</h2>
        <dl className="ns-sum">
          <div><dt>{t({ en: `Pairs (${num(count)})`, fr: `Paires (${num(count)})`, ar: `الأزواج (${num(count)})`, da: `الصبابط (${num(count)})` })}</dt><dd dir="ltr">{usd(subtotal)}</dd></div>
          <div><dt>{t({ en: "Tracked shipping", fr: "Livraison suivie", ar: "شحن مع التتبّع", da: "التوصيل مع التتبّع" })}</dt><dd dir="ltr">{shipping ? usd(shipping) : t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" })}</dd></div>
          <div className="ns-sum-total"><dt>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</dt><dd dir="ltr">{usd(total)}</dd></div>
        </dl>
        {shipping > 0 && <p className="ns-note">{t({ en: `Shipping is free from ${usd(FREE_SHIPPING)}.`, fr: `Livraison offerte dès ${usd(FREE_SHIPPING)}.`, ar: `الشحن مجاني ابتداءً من ${usd(FREE_SHIPPING)}.`, da: `التوصيل فابور من ${usd(FREE_SHIPPING)}.` })}</p>}
        <SmartForm
          site="novastep"
          submitLabel={t({ en: `Place order, ${usd(total)}`, fr: `Commander, ${usd(total)}`, ar: `قدّم الطلب، ${usd(total)}`, da: `دير الكوموند، ${usd(total)}` })}
          fields={[
            { name: "name", label: t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }), required: true, autoComplete: "name" },
            { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email" },
            { name: "address", label: t({ en: "Street and number", fr: "Rue et numéro", ar: "الشارع والرقم", da: "الزنقة والرقم" }), required: true, autoComplete: "street-address" },
            { name: "city", label: t({ en: "City", fr: "Ville", ar: "المدينة", da: "المدينة" }), required: true, autoComplete: "address-level2", half: true },
            { name: "postcode", label: t({ en: "Postcode", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" }), required: true, autoComplete: "postal-code", half: true },
            { name: "country", label: t({ en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" }), type: "select", required: true, options: [
              t({ en: "Netherlands", fr: "Pays-Bas", ar: "هولندا", da: "هولندا" }), t({ en: "Belgium", fr: "Belgique", ar: "بلجيكا", da: "بلجيكا" }), t({ en: "France", fr: "France", ar: "فرنسا", da: "فرانسا" }),
              t({ en: "Germany", fr: "Allemagne", ar: "ألمانيا", da: "ألمانيا" }), t({ en: "Spain", fr: "Espagne", ar: "إسبانيا", da: "سبانيا" }), t({ en: "United Kingdom", fr: "Royaume-Uni", ar: "المملكة المتحدة", da: "بريطانيا" }),
              t({ en: "United States", fr: "États-Unis", ar: "الولايات المتحدة", da: "ميريكان" }), t({ en: "Canada", fr: "Canada", ar: "كندا", da: "كندا" }),
            ] },
          ]}
          success={(ref) => <Placed ref_={ref} onPlaced={(r) => { setPlaced({ ref: r, items: bag, total }); clear(); }} />}
        />
        <p className="ns-note">{t({ en: "Payment is taken when your pair ships. Run in the Halo or play in the Pulse for 30 days and return them if they are wrong.", fr: "Le paiement est prélevé à l’expédition. Courez en Halo ou jouez en Pulse pendant 30 jours et renvoyez-les si elles ne vous vont pas.", ar: "يُسحب المبلغ عند شحن زوجك. اجرِ بـ Halo أو العب بـ Pulse مدة 30 يومًا وأعدهما إن لم يناسباك.", da: "الخلاص كيتقطع ملي كيتصيفط الجوج. جري بـ Halo ولا لعب بـ Pulse 30 يوم ورجعهم إلا ما جاوكش." })}</p>
      </aside>
    </div>
  );
}
