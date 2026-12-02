"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, USD0, productBySlug } from "./data";
import { useCart } from "./store";

/** Option, price and the add button on a product page. */
export function ProductView({ slug }: { slug: string }) {
  const { t, money } = useI18n();
  const p = productBySlug(slug)!;
  const [opt, setOpt] = useState(p.option?.values[0].code);
  const [added, setAdded] = useState(0);
  const { addGear } = useCart();
  const o = p.option?.values.find((v) => v.code === opt);
  const price = p.price + (o?.delta ?? 0);
  return (
    <div className="hf-buy">
      <p className="hf-buy-price" aria-live="polite">{money(price, "USD", USD0)}</p>
      {p.option && (
        <fieldset className="hf-buy-opts">
          <legend>{t(p.option.name)}</legend>
          {p.option.values.map((v) => (
            <label key={v.code}>
              <input type="radio" name="opt" value={v.code} checked={opt === v.code} onChange={() => { setOpt(v.code); setAdded(0); }} />
              <span>{t(v.label)}</span>
              {v.delta ? <b dir="ltr">+{money(v.delta, "USD", USD0)}</b> : null}
            </label>
          ))}
        </fieldset>
      )}
      <button type="button" className="hf-btn hf-btn-hot hf-btn-wide" onClick={() => { addGear(p.slug, opt); setAdded((n) => n + 1); }}>
        {t({ en: "Add to cart", fr: "Ajouter au panier", ar: "أضف إلى السلة", da: "زيد للپانيي" })}
      </button>
      {added > 0 && (
        <p className="hf-read-note hf-read-ok" role="status">
          {t({ en: `${p.name} is in your cart.`, fr: `${p.name} est dans votre panier.`, ar: `${p.name} في سلتك.`, da: `${p.name} راه فالپانيي ديالك.` })} <Link href={`${BASE}/cart`}>{t({ en: "Go to the cart", fr: "Aller au panier", ar: "اذهب إلى السلة", da: "سير للپانيي" })}</Link>
        </p>
      )}
      <p className="hf-read-note">{t({ en: "Ships the next working day. Free shipping over $150, 30 days to return.", fr: "Expédié le jour ouvré suivant. Livraison offerte dès 150 $, 30 jours pour retourner.", ar: "يُشحن في يوم العمل التالي. شحن مجاني فوق 150 دولارًا، و30 يومًا للإرجاع.", da: "كيتصيفط نهار الخدمة اللي من بعد. التوصيل فابور من 150 دولار، و30 يوم باش ترجّع." })}</p>
    </div>
  );
}
