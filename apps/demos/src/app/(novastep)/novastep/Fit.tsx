"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useFit } from "./store";
import { BASE, FIT_NOTE, MODELS, SIZES, fitFor, type Sock, type Width } from "./data";

const MIN = SIZES[0].mm - 5;
const MAX = SIZES[SIZES.length - 1].mm;

/**
 * The size finder: foot length in millimetres, its width and the socks you wear give a size for
 * each of the three shoes (they do not fit alike). The answer is kept so the studio opens on it.
 */
export function Fit() {
  const { t, num } = useI18n();
  const [saved, setSaved] = useFit();
  const [mm, setMm] = useState<number>(saved?.mm ?? 265);
  const [raw, setRaw] = useState<string>(String(saved?.mm ?? 265));
  const [width, setWidth] = useState<Width>(saved?.width ?? "regular");
  const [sock, setSock] = useState<Sock>(saved?.sock ?? "thin");
  const [err, setErr] = useState("");

  const results = MODELS.map((m) => ({ m, s: fitFor(m.id, mm, width, sock) }));
  const isSaved = saved && saved.mm === mm && saved.width === width && saved.sock === sock;

  const typed = (v: string) => {
    setRaw(v);
    const n = Number(v.replace(",", "."));
    if (!v.trim() || Number.isNaN(n)) { setErr(t({ en: "Enter your foot length in millimetres, like 265.", fr: "Saisissez la longueur du pied en millimètres, par exemple 265.", ar: "أدخل طول قدمك بالملّيمتر، مثل 265.", da: "دخّل الطول ديال رجلك بالمليمتر، بحال 265." })); return; }
    const v2 = n < 40 ? Math.round(n * 10) : Math.round(n);
    if (v2 < MIN || v2 > MAX) { setErr(t({ en: `We make sizes for feet from ${MIN} to ${MAX} mm. Measure again from the wall to your longest toe.`, fr: `Nos tailles vont de ${MIN} à ${MAX} mm de pied. Mesurez à nouveau du mur à l’orteil le plus long.`, ar: `مقاساتنا لأقدام من ${MIN} إلى ${MAX} ملم. قِس مجددًا من الجدار إلى أطول إصبع.`, da: `القياسات ديالنا من ${MIN} حتى لـ ${MAX} ملم. عاود قيس من الحيط حتى للصبع الطويل.` })); return; }
    setErr("");
    setMm(v2);
  };
  const slide = (v: number) => { setMm(v); setRaw(String(v)); setErr(""); };
  const save = () => setSaved({ mm, width, sock, sizes: Object.fromEntries(results.map(({ m, s }) => [m.id, s.eu])) });

  const widths: [Width, string][] = [
    ["narrow", t({ en: "Narrow", fr: "Fin", ar: "ضيّقة", da: "رقيقة" })],
    ["regular", t({ en: "Regular", fr: "Normal", ar: "عادية", da: "عادية" })],
    ["wide", t({ en: "Wide", fr: "Large", ar: "عريضة", da: "عريضة" })],
  ];
  const socks: [Sock, string][] = [
    ["thin", t({ en: "Thin running socks", fr: "Chaussettes fines", ar: "جوارب رقيقة", da: "تقاشر رقاق" })],
    ["thick", t({ en: "Thick socks", fr: "Chaussettes épaisses", ar: "جوارب سميكة", da: "تقاشر غلاظ" })],
  ];

  return (
    <div className="ns-fit">
      <form className="ns-fit-form" onSubmit={(e) => { e.preventDefault(); if (!err) save(); }} noValidate>
        <div className="ns-field">
          <label htmlFor="fit-mm">{t({ en: "Foot length", fr: "Longueur du pied", ar: "طول القدم", da: "الطول ديال الرجل" })}</label>
          <div className="ns-fit-mm">
            <input id="fit-mm" inputMode="decimal" value={raw} onChange={(e) => typed(e.target.value)} aria-invalid={err ? true : undefined} aria-describedby="fit-mm-help" dir="ltr" />
            <span>mm</span>
          </div>
          <input type="range" min={MIN} max={MAX} step={1} value={mm} onChange={(e) => slide(Number(e.target.value))} aria-label={t({ en: "Foot length in millimetres", fr: "Longueur du pied en millimètres", ar: "طول القدم بالملّيمتر", da: "الطول ديال الرجل بالمليمتر" })} dir="ltr" />
          <p className={err ? "ns-err" : "ns-note"} id="fit-mm-help">{err || t({ en: "Heel to the tip of your longest toe, standing, in the evening. Centimetres work too: 26.5 is read as 265.", fr: "Du talon au bout de l’orteil le plus long, debout, en fin de journée. Les centimètres marchent aussi : 26,5 se lit 265.", ar: "من الكعب إلى طرف أطول إصبع، واقفًا، في المساء. السنتيمترات تصلح أيضًا: 26.5 تُقرأ 265.", da: "من الكعب حتى لراس الصبع الطويل، واقف، فالعشية. السنتيمتر حتى هو صالح: 26.5 كتتقرا 265." })}</p>
        </div>

        <fieldset className="ns-seg">
          <legend>{t({ en: "Width", fr: "Largeur", ar: "العرض", da: "العرض" })}</legend>
          {widths.map(([v, l]) => (
            <label key={v} data-on={width === v || undefined}><input type="radio" name="fit-width" value={v} checked={width === v} onChange={() => setWidth(v)} /><span>{l}</span></label>
          ))}
        </fieldset>

        <fieldset className="ns-seg">
          <legend>{t({ en: "Socks", fr: "Chaussettes", ar: "الجوارب", da: "التقاشر" })}</legend>
          {socks.map(([v, l]) => (
            <label key={v} data-on={sock === v || undefined}><input type="radio" name="fit-sock" value={v} checked={sock === v} onChange={() => setSock(v)} /><span>{l}</span></label>
          ))}
        </fieldset>

        <button type="submit" className="ns-btn ns-btn-hot" disabled={!!err}>{isSaved ? t({ en: "Saved for the studio", fr: "Enregistrée pour le studio", ar: "محفوظ للاستوديو", da: "تحفظ للستوديو" }) : t({ en: "Use these sizes", fr: "Utiliser ces tailles", ar: "استخدم هذه المقاسات", da: "خدم بهاد القياسات" })}</button>
      </form>

      <div className="ns-fit-out" aria-live="polite">
        <p className="ns-fit-foot"><b dir="ltr">{num(mm)}</b><span>{t({ en: "mm foot", fr: "mm de pied", ar: "ملم طول القدم", da: "ملم ديال الرجل" })}</span></p>
        <ul className="ns-fit-list">
          {results.map(({ m, s }) => (
            <li key={m.id}>
              <h3 dir="ltr">{m.name}</h3>
              <p className="ns-fit-eu"><span>EU</span><b dir="ltr">{s.eu}</b></p>
              <p className="ns-fit-alt" dir="ltr">UK {s.uk} / US {s.us}</p>
              <p className="ns-fit-note">{t(FIT_NOTE[m.id])}</p>
              {m.custom
                ? <Link className="ns-link" href={`${BASE}/customize#${m.id}`}>{t({ en: `Build your ${m.name}`, fr: `Créer votre ${m.name}`, ar: `صمّم ${m.name}`, da: `صاوب ${m.name} ديالك` })}</Link>
                : <Link className="ns-link" href={`${BASE}#night`}>{t({ en: `Buy the ${m.name}`, fr: `Acheter la ${m.name}`, ar: `اشترِ ${m.name}`, da: `شري ${m.name}` })}</Link>}
            </li>
          ))}
        </ul>
        {isSaved && <p className="ns-note" role="status">{t({ en: "The studio and the bag will open on these sizes for the next day.", fr: "Le studio et le panier s’ouvriront sur ces tailles pendant une journée.", ar: "سيفتح الاستوديو والحقيبة على هذه المقاسات خلال اليوم القادم.", da: "الستوديو والصاك غادي يتحلّو على هاد القياسات نهار كامل." })}</p>}
      </div>
    </div>
  );
}
