"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { Pic, RingArt } from "./Art";
import { BASE, CATS, COPY, PRODUCTS, fit, modelById, type Cat } from "./data";
import { usePhone } from "./store";
import { PhoneChip } from "./ui";

/** The whole range on one shelf, filtered by kind, each piece marked against the visitor's phone. */
export function Shelf() {
  const { t, money } = useI18n();
  const { phone } = usePhone();
  const m = modelById(phone);
  const [cat, setCat] = useState<Cat | "all">("all");
  const [fitsOnly, setFitsOnly] = useState(false);
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c");
    if (c && CATS.some((x) => x.id === c)) setCat(c as Cat);
  }, []);
  const list = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && (!fitsOnly || !m || fit(p, m).ok !== "no"));

  return (
    <div className="ox-shelf">
      <div className="ox-shelf-bar">
        <fieldset className="ox-cats">
          <legend className="ox-sr">{t({ en: "Show", fr: "Afficher", ar: "اعرض", da: "بيّن" })}</legend>
          {[{ id: "all" as const, name: { en: "Everything", fr: "Tout", ar: "الكل", da: "كلشي" } }, ...CATS].map((c) => (
            <label key={c.id} className="ox-seg">
              <input type="radio" name="ox-cat" checked={cat === c.id} onChange={() => setCat(c.id)} />
              <span>{t(c.name)}</span>
            </label>
          ))}
        </fieldset>
        <div className="ox-shelf-phone">
          <PhoneChip />
          {m && (
            <label className="ox-check">
              <input type="checkbox" checked={fitsOnly} onChange={(e) => setFitsOnly(e.target.checked)} />
              {t({ en: "Only what fits", fr: "Seulement ce qui va", ar: "ما يناسب فقط", da: "غير اللي كيجي" })}
            </label>
          )}
        </div>
      </div>

      <ul className="ox-grid">
        {list.map((p) => {
          const f = m ? fit(p, m) : null;
          const from = Math.min(p.price, ...(p.options?.list.map((o) => o.price ?? p.price) ?? []));
          return (
            <li key={p.slug} className="ox-tile" data-cat={p.cat}>
              <Link href={`${BASE}/shop/${p.slug}`} className="ox-tile-link">
                <span className="ox-tile-pic">
                  {p.shot ? <Pic id={p.shot} alt={t(p.alt)} sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 30vw" /> : <RingArt label={t(p.alt)} />}
                </span>
                <span className="ox-tile-name">{p.name}</span>
                <span className="ox-tile-kind">{t(p.kind)}</span>
                <span className="ox-tile-price">{from !== p.price || (p.options && p.options.list.some((o) => o.price && o.price !== from)) ? t({ en: "from ", fr: "dès ", ar: "من ", da: "من " }) : ""}{money(from, "EUR")}</span>
                {f && <span className="ox-tile-fit" data-ok={f.ok}>{t(f.ok === "yes" ? COPY.fits : f.ok === "with" ? COPY.with : COPY.no)}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
      {!list.length && <p className="ox-empty">{t({ en: "Nothing in this group fits that phone. Switch off “Only what fits” to see it all.", fr: "Rien dans ce groupe ne va à ce téléphone. Décochez « Seulement ce qui va » pour tout voir.", ar: "لا شيء في هذه الفئة يناسب هذا الهاتف. ألغِ «ما يناسب فقط» لرؤية الكل.", da: "حتى حاجة فهاد الصنف ما كتجي مع هاد التيليفون. حيّد «غير اللي كيجي» باش تشوف كلشي." })}</p>}
    </div>
  );
}
