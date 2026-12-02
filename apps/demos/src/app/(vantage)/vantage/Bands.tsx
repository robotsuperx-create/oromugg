"use client";
import { useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/kit/i18n/client";
import { BANDS, CAPTURES, SPECTRUM, type BandId } from "./data";

const fmtGrid = (v: number) => Math.round(v).toLocaleString("en-US").replace(/,/g, " ");

/**
 * One frame, three readings. Choosing a band swaps a colour filter over the same pixels; the grid
 * read-out follows the pointer, and the scale bar is sized from the frame's real width.
 */
export function Bands({ scenes }: { scenes: ReactNode[] }) {
  const { t, num } = useI18n();
  const [cur, setCur] = useState(0);
  const [band, setBand] = useState<BandId>("rgb");
  const [at, setAt] = useState<[number, number] | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const c = CAPTURES[cur];
  const b = BANDS.find((x) => x.id === band)!;
  const m = c.km * 1000;
  const [fx, fy] = at ?? [0.5, 0.5];
  // a round scale bar of roughly a fifth of the frame
  const barKm = [0.5, 1, 2].reduce((best, k) => (Math.abs(k / c.km - 0.2) < Math.abs(best / c.km - 0.2) ? k : best), 0.5);

  return (
    <div className="vt-bands" data-no-motion>
      <div className="vt-bands-stage">
        <div
          ref={view}
          dir="ltr"
          className="vt-bands-view"
          data-band={band}
          onPointerMove={(e) => { const r = view.current?.getBoundingClientRect(); if (r && e.pointerType !== "touch") setAt([Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]); }}
          onPointerLeave={() => setAt(null)}
        >
          {scenes.map((s, i) => <div key={CAPTURES[i].id} className="vt-bands-img" hidden={i !== cur}>{s}</div>)}
          {at && <span className="vt-bands-cross" style={{ left: `${fx * 100}%`, top: `${fy * 100}%` }} aria-hidden="true" />}
          <p className="vt-bands-tag vt-mono">{t({ en: `Frame ${c.frame} · ${c.sat}`, fr: `Image ${c.frame} · ${c.sat}`, ar: `الإطار ${c.frame} · ${c.sat}`, da: `الإطار ${c.frame} · ${c.sat}` })}</p>
          <p className="vt-bands-north vt-mono" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 3l5 16-5-4-5 4z" fill="currentColor" /></svg>{t({ en: "N", fr: "N", ar: "ش" })}</p>
          <div className="vt-bands-scale vt-mono" aria-hidden="true"><span style={{ width: `${(barKm / c.km) * 100}%` }} />{barKm < 1 ? t({ en: `${barKm * 1000} m`, fr: `${barKm * 1000} m`, ar: `${barKm * 1000} م` }) : t({ en: `${barKm} km`, fr: `${barKm} km`, ar: `${barKm} كم` })}</div>
          {band === "ndvi" && <div className="vt-bands-legend vt-mono" aria-hidden="true"><span>−0.2</span><i /><span>0.9</span></div>}
        </div>
        <p className="vt-bands-grid vt-mono" aria-live="off" dir="ltr">
          <span>{c.zone}</span>
          <span>E {fmtGrid(c.east + (fx - 0.5) * m)}</span>
          <span>N {fmtGrid(c.north + (0.5 - fy) * m)}</span>
          <span className="vt-bands-grid-hint">{at ? t({ en: "at the pointer", fr: "sous le pointeur", ar: "عند المؤشّر", da: "عند الفليشة" }) : t({ en: "frame centre", fr: "centre de l’image", ar: "مركز الإطار", da: "الوسط ديال الإطار" })}</span>
        </p>
      </div>

      <div className="vt-bands-panel">
        <fieldset className="vt-seg vt-seg-cap">
          <legend className="vt-mono">{t({ en: "Capture", fr: "Capture", ar: "الالتقاط", da: "التصويرة" })}</legend>
          {CAPTURES.map((x, i) => (
            <label key={x.id}><input type="radio" name="vt-capture" checked={i === cur} onChange={() => setCur(i)} /><span>{t(x.title)}</span></label>
          ))}
        </fieldset>
        <fieldset className="vt-seg vt-seg-band">
          <legend className="vt-mono">{t({ en: "Band combination", fr: "Combinaison de bandes", ar: "توليفة النطاقات", da: "التركيبة ديال البوندات" })}</legend>
          {BANDS.map((x) => (
            <label key={x.id}><input type="radio" name="vt-band" checked={x.id === band} onChange={() => setBand(x.id)} /><span>{t(x.label)}<small className="vt-mono" dir="ltr">{x.formula}</small></span></label>
          ))}
        </fieldset>
        <div className="vt-spectrum" role="img" dir="ltr" aria-label={t({ en: `Bands used for ${b.label.en}: ${Object.entries(b.uses).map(([k, v]) => `${k} as ${v}`).join(", ")}`, fr: `Bandes utilisées pour ${b.label.fr} : ${Object.entries(b.uses).map(([k, v]) => `${k} en ${v}`).join(", ")}`, ar: `النطاقات المستخدمة في ${b.label.ar}: ${Object.entries(b.uses).map(([k, v]) => `${k} بوصفه ${v}`).join("، ")}`, da: `البوندات المستعملة ف ${b.label.da ?? b.label.ar}: ${Object.entries(b.uses).map(([k, v]) => `${k} ك ${v}`).join("، ")}` })}>
          {SPECTRUM.map((x) => (
            <span key={x.id} data-on={b.uses[x.id] ? "" : undefined} style={{ ["--tint" as string]: x.tint }}>
              <i>{b.uses[x.id] ?? ""}</i>
              <b />
              <em className="vt-mono">{x.id}</em>
              <small className="vt-mono">{x.nm}</small>
            </span>
          ))}
          <p className="vt-mono" dir={t({ en: "ltr", fr: "ltr", ar: "rtl" })}>{t({ en: "Centre wavelength, nm", fr: "Longueur d’onde centrale, nm", ar: "الطول الموجي المركزي، نانومتر", da: "الطول ديال الموجة ف الوسط، نانومتر" })}</p>
        </div>
        <div className="vt-bands-read" aria-live="polite">
          <p className="vt-mono">{t(c.title)} · {b.short}</p>
          <p>{t(c.reads[band])}</p>
        </div>
        <dl className="vt-bands-meta">
          <div><dt>{t({ en: "Captured", fr: "Capturée", ar: "وقت الالتقاط", da: "تصوّرات" })}</dt><dd>{t(c.taken)}</dd></div>
          <div><dt>{t({ en: "Frame", fr: "Image", ar: "الإطار", da: "الإطار" })}</dt><dd>{t({ en: `${c.km} × ${c.km} km at 30 cm`, fr: `${num(c.km)} × ${num(c.km)} km à 30 cm`, ar: `${c.km} × ${c.km} كم بدقّة 30 سم`, da: `${c.km} × ${c.km} كم ب 30 سم` })}</dd></div>
          <div><dt>{t({ en: "Off nadir", fr: "Hors nadir", ar: "الميل عن السمت", da: "الميلان على السمت" })}</dt><dd dir="ltr">{c.offNadir}</dd></div>
          <div><dt>{t({ en: "Cloud", fr: "Nuages", ar: "الغيوم", da: "السحاب" })}</dt><dd dir="ltr">{c.cloud}</dd></div>
        </dl>
      </div>
    </div>
  );
}
