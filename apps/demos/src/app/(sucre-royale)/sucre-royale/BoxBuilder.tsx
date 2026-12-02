"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, BOX_SIZES, FLAVOURS, NOTE_MAX, boxPrice, flavour, type BoxSize, type FlavourCode } from "./data";
import { useBag } from "./store";

/**
 * Build-a-box: pick a size, then press flavours to lay macarons into the next empty place of the
 * lacquered box. Press a macaron in the box to take it out. The bag only accepts a full box.
 */
export function BoxBuilder() {
  const { t, money, num } = useI18n();
  const { add } = useBag();
  const [size, setSize] = useState<BoxSize>(12);
  const [picks, setPicks] = useState<FlavourCode[]>([]);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);
  const cols = BOX_SIZES.find((b) => b.size === size)!.cols;
  const left = size - picks.length;
  const full = left === 0;

  const resize = (s: BoxSize) => { setSize(s); setPicks((p) => p.slice(0, s)); setAdded(false); };
  const put = (c: FlavourCode) => { if (!full) { setPicks((p) => [...p, c]); setAdded(false); } };
  const takeOut = (i: number) => { setPicks((p) => p.filter((_, j) => j !== i)); setAdded(false); };
  const houseFill = () => {
    setPicks((p) => {
      const next = [...p];
      while (next.length < size) {
        // the flavour there is least of, in the order of the menu
        const counts = FLAVOURS.map((f) => next.filter((x) => x === f.code).length);
        next.push(FLAVOURS[counts.indexOf(Math.min(...counts))].code);
      }
      return next;
    });
    setAdded(false);
  };
  const toBag = () => {
    if (!full) return;
    add({ kind: "box", size, flavours: picks, note: note.trim(), qty: 1 });
    setAdded(true);
    setPicks([]);
    setNote("");
  };

  const status = full
    ? t({ en: "The box is full.", fr: "L’écrin est complet.", ar: "العلبة ممتلئة.", da: "العلبة عمرات." })
    : t({ en: `${left} of ${size} places left`, fr: `Encore ${left} places sur ${size}`, ar: `بقي ${left} من ${size} أماكن`, da: `بقاو ${left} من ${size} بلايص` });

  return (
    <div className="sr-builder">
      <div className="sr-builder-stage">
        <div className="sr-ecrin" style={{ ["--cols" as string]: cols }} data-size={size}>
          <ol className="sr-ecrin-grid" aria-label={t({ en: "Your box", fr: "Votre écrin", ar: "علبتك", da: "العلبة ديالك" })}>
            {Array.from({ length: size }, (_, i) => {
              const c = picks[i];
              const f = c ? flavour(c) : null;
              return (
                <li key={i}>
                  {f ? (
                    <button type="button" className="sr-slot" data-filled onClick={() => takeOut(i)} style={{ ["--shell" as string]: f.shell, ["--fill" as string]: f.fill }}
                      aria-label={t({ en: `Place ${i + 1}: ${t(f.name)}. Take it out`, fr: `Place ${i + 1} : ${t(f.name)}. Le retirer`, ar: `المكان ${i + 1}: ${t(f.name)}. أخرجها`, da: `البلاصة ${i + 1}: ${t(f.name)}. حيّدها` })}>
                      <span className="sr-mac" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="sr-slot" aria-label={t({ en: `Place ${i + 1}: empty`, fr: `Place ${i + 1} : vide`, ar: `المكان ${i + 1}: فارغ`, da: `البلاصة ${i + 1}: خاوية` })} role="img" />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <p className="sr-builder-status" role="status" aria-live="polite">{status}</p>
      </div>

      <div className="sr-builder-panel">
        <fieldset className="sr-sizes">
          <legend>{t({ en: "Size of the box", fr: "Taille de l’écrin", ar: "حجم العلبة", da: "القدّ ديال العلبة" })}</legend>
          {BOX_SIZES.map((b) => (
            <label key={b.size} className="sr-size">
              <input type="radio" name="box-size" checked={size === b.size} onChange={() => resize(b.size)} />
              <span className="sr-size-n" dir="ltr">{b.size}</span>
              <span className="sr-size-p">{money(b.price, "EUR", { maximumFractionDigits: 0 })}</span>
            </label>
          ))}
        </fieldset>

        <div className="sr-flavours" role="group" aria-label={t({ en: "Add a macaron", fr: "Ajouter un macaron", ar: "أضف ماكرون", da: "زيد ماكرون" })}>
          {FLAVOURS.map((f) => {
            const n = picks.filter((x) => x === f.code).length;
            return (
              <button key={f.code} type="button" className="sr-flavour" onClick={() => put(f.code)} disabled={full} style={{ ["--shell" as string]: f.shell, ["--fill" as string]: f.fill }}>
                <span className="sr-mac" aria-hidden="true" />
                <span className="sr-flavour-text">
                  <b>{t(f.name)}</b>
                  <small>{t(f.medium)}</small>
                </span>
                <span className="sr-flavour-n" aria-label={t({ en: `${n} in the box`, fr: `${n} dans l’écrin`, ar: `${n} في العلبة`, da: `${n} ف العلبة` })}>{n > 0 ? `× ${num(n)}` : ""}</span>
              </button>
            );
          })}
        </div>

        <div className="sr-builder-tools">
          <button type="button" className="sr-textbtn" onClick={houseFill} disabled={full}>{t({ en: "Let the house fill the rest", fr: "Laisser la maison compléter", ar: "دع الدار تكمل الباقي", da: "خلّي الدار تكمّل الباقي" })}</button>
          <button type="button" className="sr-textbtn" onClick={() => setPicks([])} disabled={picks.length === 0}>{t({ en: "Empty the box", fr: "Vider l’écrin", ar: "أفرغ العلبة", da: "خوي العلبة" })}</button>
        </div>

        <div className="sr-note">
          <label htmlFor="box-note">{t({ en: "A card in the lid (optional)", fr: "Une carte dans le couvercle (facultatif)", ar: "بطاقة داخل الغطاء (اختياري)", da: "كارطة داخل الغطا (إلا بغيتي)" })}</label>
          <textarea id="box-note" rows={3} maxLength={NOTE_MAX} value={note} onChange={(e) => setNote(e.target.value)} aria-describedby="box-note-count" />
          <p id="box-note-count" className="sr-hint" dir="ltr">{note.length} / {NOTE_MAX}</p>
        </div>

        <div className="sr-builder-total">
          <p><span>{t({ en: "Box of", fr: "Écrin de", ar: "علبة من", da: "علبة ديال" })} <bdi dir="ltr">{size}</bdi></span><b>{money(boxPrice(size), "EUR")}</b></p>
          <button type="button" className="sr-btn" onClick={toBag} disabled={!full} aria-describedby={full ? undefined : "box-why"}>{t({ en: "Add the box to the bag", fr: "Ajouter l’écrin au panier", ar: "أضف العلبة إلى السلة", da: "زيد العلبة للقفة" })}</button>
          {!full && <p id="box-why" className="sr-hint">{t({ en: "Fill every place first, or let the house fill the rest.", fr: "Remplissez toutes les places, ou laissez la maison compléter.", ar: "املأ كل الأماكن أولًا، أو دع الدار تكمل الباقي.", da: "عمّر كاع البلايص بعدا، ولا خلّي الدار تكمّل." })}</p>}
          {added && (
            <p className="sr-added" role="status">
              {t({ en: "In your bag. Build another, or ", fr: "Dans votre panier. Composez-en un autre, ou ", ar: "في سلتك. ركّب علبة أخرى، أو ", da: "راها ف القفة. ركّب وحدة أخرى، ولا " })}
              <Link href={`${BASE}/bag`}>{t({ en: "go to the bag", fr: "allez au panier", ar: "انتقل إلى السلة", da: "سير للقفة" })}</Link>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
