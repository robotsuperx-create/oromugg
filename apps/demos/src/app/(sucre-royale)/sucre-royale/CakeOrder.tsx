"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { Art } from "./Art";
import { BASE, CAKES, INSERTS, PLAQUE_MAX, PLAQUE_PRICE, cake, earliest, type CakeCode, type InsertCode } from "./data";
import { useBag } from "./store";

/**
 * A celebration cake to order: the piece, how many it serves, what goes inside and what is written
 * on its chocolate plaque. The price follows every choice; the earliest collection day follows the
 * piece's notice. The day itself is chosen at checkout, with the rest of the bag.
 */
export function CakeOrder() {
  const { t, money, date, num } = useI18n();
  const { add } = useBag();
  const [code, setCode] = useState<CakeCode>("couronne");
  const c = cake(code);
  const [serves, setServes] = useState(c.sizes[0].serves);
  const [ins, setIns] = useState<InsertCode>("none");
  const [plaque, setPlaque] = useState("");
  const [added, setAdded] = useState(false);
  const [first, setFirst] = useState<string | null>(null);
  useEffect(() => { setFirst(earliest(c.lead)); }, [c.lead]);

  const size = c.sizes.find((s) => s.serves === serves) ?? c.sizes[0];
  const extra = INSERTS.find((x) => x.code === ins)!.price + (plaque.trim() ? PLAQUE_PRICE : 0);
  const price = size.price + extra;

  const choose = (k: CakeCode) => { setCode(k); setServes(cake(k).sizes[0].serves); setAdded(false); };
  const toBag = () => {
    add({ kind: "cake", cake: code, serves: size.serves, insert: ins, plaque: plaque.trim(), qty: 1 });
    setAdded(true);
    setPlaque("");
  };

  return (
    <div className="sr-cake">
      <fieldset className="sr-cake-pick">
        <legend className="sr-step-h">{t({ en: "The piece", fr: "La pièce", ar: "القطعة", da: "القطعة" })}</legend>
        <div className="sr-cake-cards">
          {CAKES.map((k) => (
            <label key={k.code} className="sr-cake-card" data-on={code === k.code || undefined}>
              <input type="radio" name="cake" checked={code === k.code} onChange={() => choose(k.code)} />
              <span className="sr-cake-img"><Art id={k.art} alt="" sizes="(max-width: 760px) 90vw, 30vw" pos={k.pos} /></span>
              <span className="sr-cake-name" lang="fr">{k.title}</span>
              <span className="sr-cake-line">{t(k.line)}</span>
              <span className="sr-cake-from">{t({ en: "from", fr: "à partir de", ar: "ابتداءً من", da: "من" })} {money(k.sizes[0].price, "EUR", { maximumFractionDigits: 0 })}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sr-cake-grid">
        <div className="sr-cake-opts">
          <fieldset className="sr-serves">
            <legend className="sr-step-h">{t({ en: "How many it serves", fr: "Nombre de parts", ar: "عدد الحصص", da: "شحال من طرف" })}</legend>
            {c.sizes.map((s) => (
              <label key={s.serves} className="sr-size">
                <input type="radio" name="serves" checked={serves === s.serves} onChange={() => { setServes(s.serves); setAdded(false); }} />
                <span className="sr-size-n" dir="ltr">{s.serves}</span>
                <span className="sr-size-d">{t(s.detail)}</span>
                <span className="sr-size-p">{money(s.price, "EUR", { maximumFractionDigits: 0 })}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="sr-inserts">
            <legend className="sr-step-h">{t({ en: "Inside", fr: "À l’intérieur", ar: "في الداخل", da: "الداخل" })}</legend>
            {INSERTS.map((x) => (
              <label key={x.code} className="sr-radio">
                <input type="radio" name="insert" checked={ins === x.code} onChange={() => { setIns(x.code); setAdded(false); }} />
                <span>{t(x.name)}</span>
                {x.price > 0 && <small>+ {money(x.price, "EUR", { maximumFractionDigits: 0 })}</small>}
              </label>
            ))}
          </fieldset>

          <div className="sr-plaque-field">
            <label htmlFor="plaque" className="sr-step-h">{t({ en: "Written on the chocolate plaque", fr: "Écrit sur la plaque en chocolat", ar: "ما يُكتب على لوحة الشوكولاتة", da: "شنو يتكتب ف اللوحة ديال الشوكولا" })}</label>
            <input id="plaque" value={plaque} maxLength={PLAQUE_MAX} onChange={(e) => { setPlaque(e.target.value); setAdded(false); }} aria-describedby="plaque-hint" autoComplete="off" />
            <p id="plaque-hint" className="sr-hint">{t({ en: `Up to ${PLAQUE_MAX} letters, piped in gold by hand, + ${money(PLAQUE_PRICE, "EUR", { maximumFractionDigits: 0 })}. Leave it empty for no plaque.`, fr: `Jusqu’à ${PLAQUE_MAX} lettres, écrites à l’or à la main, + ${money(PLAQUE_PRICE, "EUR", { maximumFractionDigits: 0 })}. Laissez vide pour ne pas en avoir.`, ar: `حتى ${PLAQUE_MAX} حرفًا، تُكتب بالذهب يدويًا، + ${money(PLAQUE_PRICE, "EUR", { maximumFractionDigits: 0 })}. اتركه فارغًا إن لم ترد لوحة.`, da: `حتى ل ${PLAQUE_MAX} حرف، كيتكتبو بالذهب باليد، + ${money(PLAQUE_PRICE, "EUR", { maximumFractionDigits: 0 })}. خليه خاوي إلا ما بغيتيش اللوحة.` })} <span dir="ltr">{plaque.length} / {PLAQUE_MAX}</span></p>
          </div>
        </div>

        <aside className="sr-cake-summary" aria-label={t({ en: "Your cake", fr: "Votre gâteau", ar: "كعكتك", da: "الگاطو ديالك" })}>
          <div className="sr-plaque" aria-hidden="true"><span>{plaque.trim() || " "}</span></div>
          <p className="sr-cake-sum-title"><span lang="fr">{c.title}</span></p>
          <dl className="sr-cake-sum">
            <div><dt>{t({ en: "Serves", fr: "Parts", ar: "الحصص", da: "الطراف" })}</dt><dd dir="ltr">{num(size.serves)}</dd></div>
            <div><dt>{t({ en: "Inside", fr: "Intérieur", ar: "الداخل", da: "الداخل" })}</dt><dd>{t(INSERTS.find((x) => x.code === ins)!.name)}</dd></div>
            <div><dt>{t({ en: "Notice", fr: "Délai", ar: "مهلة التحضير", da: "المهلة" })}</dt><dd>{t({ en: `${c.lead} days`, fr: `${c.lead} jours`, ar: `${c.lead} أيام`, da: `${c.lead} إيام` })}</dd></div>
            <div><dt>{t({ en: "Earliest collection", fr: "Retrait au plus tôt", ar: "أقرب موعد للاستلام", da: "أقرب نهار للاستلام" })}</dt><dd>{first ? date(first, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : " "}</dd></div>
          </dl>
          <p className="sr-cake-price">{money(price, "EUR")}</p>
          <button type="button" className="sr-btn" onClick={toBag}>{t({ en: "Add the cake to the bag", fr: "Ajouter le gâteau au panier", ar: "أضف الكعكة إلى السلة", da: "زيد الگاطو للقفة" })}</button>
          {added && (
            <p className="sr-added" role="status">
              {t({ en: "In your bag. You choose the day at checkout. ", fr: "Dans votre panier. Vous choisirez le jour à la validation. ", ar: "في سلتك. تختار اليوم عند إتمام الطلب. ", da: "راه ف القفة. النهار كتختارو ملي تكمّل الطلب. " })}
              <Link href={`${BASE}/bag`}>{t({ en: "Go to the bag", fr: "Aller au panier", ar: "انتقل إلى السلة", da: "سير للقفة" })}</Link>
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
