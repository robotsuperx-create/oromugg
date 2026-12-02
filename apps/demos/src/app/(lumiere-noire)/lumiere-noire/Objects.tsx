"use client";
import { useState } from "react";
import { useToast } from "@/kit/Toast";
import Link, { useI18n } from "@/kit/i18n/client";
import { useBag } from "./store";
import { ADD, ADDED, BASE, SHADES, STILLS, product, shade as findShade, type Code } from "./data";
import { Elevation } from "./Elevation";
import { Still } from "./media";

/**
 * One object as a plate: the photograph or its elevation drawing, a title block like the corner of
 * an architect's sheet, and the choice of size (and red) that goes into the bag.
 */
export function Plate({ code, level = 3, flip }: { code: Code; level?: 2 | 3; flip?: boolean }) {
  const p = product(code)!;
  const { t, money } = useI18n();
  const { add } = useBag();
  const toast = useToast();
  const [view, setView] = useState<"photo" | "drawing">("photo");
  const [size, setSize] = useState(p.sizes[0].id);
  const [shade, setShade] = useState(code === "interdit" ? SHADES[0].id : undefined);
  const price = p.sizes.find((s) => s.id === size)!.price;
  const H = `h${level}` as "h2" | "h3";
  const id = `${code}-name`;
  const picked = findShade(shade);
  return (
    <article className="ln-plate" id={code} data-flip={flip || undefined} aria-labelledby={id} style={picked ? ({ "--shade": picked.hex } as React.CSSProperties) : undefined}>
      <figure className="ln-plate-fig" data-view={view}>
        <div className="ln-plate-media">
          {view === "photo"
            ? <Still id={p.still} alt={t(STILLS[p.still].alt)} sizes="(min-width: 900px) 50vw, 100vw" />
            : <div className="ln-plate-drawing"><Elevation code={code} title={t({ en: `Front elevation of ${p.name}, ${p.dims}`, fr: `Élévation de face de ${p.name}, ${p.dims}`, ar: `واجهة ${p.name} الأمامية، ${p.dims}`, da: `الواجهة القدامية ديال ${p.name}، ${p.dims}` })} /></div>}
        </div>
        <div className="ln-toggle" role="group" aria-label={t({ en: "How to show it", fr: "Affichage", ar: "طريقة العرض", da: "كيفاش يبان" })}>
          <button type="button" aria-pressed={view === "photo"} onClick={() => setView("photo")}>{t({ en: "Photograph", fr: "Photographie", ar: "صورة", da: "تصويرة" })}</button>
          <button type="button" aria-pressed={view === "drawing"} onClick={() => setView("drawing")}>{t({ en: "Elevation", fr: "Élévation", ar: "الواجهة", da: "الواجهة" })}</button>
        </div>
      </figure>

      <div className="ln-plate-copy">
        <p className="ln-plate-kind">{t(p.kind)}</p>
        <H id={id} className="ln-plate-name" dir="ltr">{p.name}</H>
        <p className="ln-plate-line">{t(p.line)}</p>
        <p className="ln-plate-text">{t(p.text)}</p>

        <dl className="ln-block">
          <div><dt>{t({ en: "Vessel", fr: "Flacon", ar: "العبوة", da: "القرعة" })}</dt><dd>{t(p.vessel)}</dd></div>
          <div><dt>{t({ en: "Size", fr: "Dimensions", ar: "المقاس", da: "القياس" })}</dt><dd><bdi dir="ltr">{p.dims}</bdi></dd></div>
          <div><dt>{t({ en: "Texture", fr: "Texture", ar: "القوام", da: "القوام" })}</dt><dd>{t(p.texture)}</dd></div>
          <div><dt>{t({ en: "When", fr: "Quand", ar: "متى", da: "إمتا" })}</dt><dd>{t(p.use)}</dd></div>
        </dl>

        {code === "interdit" && (
          <fieldset className="ln-shades">
            <legend>{t({ en: "Red", fr: "Rouge", ar: "اللون", da: "اللون" })}: <b dir="ltr">{picked?.name}</b></legend>
            <div className="ln-shade-row">
              {SHADES.map((s) => (
                <label key={s.id} className="ln-shade" style={{ "--c": s.hex } as React.CSSProperties}>
                  <input type="radio" name={`${code}-shade`} value={s.id} checked={shade === s.id} onChange={() => setShade(s.id)} />
                  <span className="ln-sr">{s.name}</span>
                </label>
              ))}
            </div>
            <p className="ln-shade-note">{picked && t(picked.note)}</p>
          </fieldset>
        )}

        <fieldset className="ln-sizes">
          <legend className="ln-sr">{t({ en: "Size", fr: "Format", ar: "الحجم", da: "الحجم" })}</legend>
          {p.sizes.map((s) => (
            <label key={s.id} className="ln-size">
              <input type="radio" name={`${code}-size`} value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} />
              <span>{t(s.label)}</span>
              <b>{money(s.price, "EUR", { maximumFractionDigits: 0 })}</b>
            </label>
          ))}
        </fieldset>

        <div className="ln-plate-act">
          <button type="button" className="ln-btn" onClick={() => { add({ code, size, shade }); toast.show(`${t(ADDED)}: ${p.name}${picked ? ` ${picked.name}` : ""}`); }}>
            {t(ADD)} <span className="ln-btn-price">{money(price, "EUR", { maximumFractionDigits: 0 })}</span>
          </button>
          <Link className="ln-link" href={`${BASE}/bag`}>{t({ en: "View bag", fr: "Voir le panier", ar: "عرض السلة", da: "شوف السلة" })}</Link>
        </div>
      </div>
      {toast.node}
    </article>
  );
}
