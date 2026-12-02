"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useToast } from "@/kit/Toast";
import { useBag, useFit } from "./store";
import { BASE, CUSTOM_FEE, EU_SIZES, INITIALS_FEE, ZONES, defaultBuild, modelById, type Build } from "./data";
import { Photo } from "./media";
import { Shoe } from "./Shoe";

type Custom = "halo" | "origin";

/**
 * The studio: pick a shoe, colour each of its six parts, add initials to the heel, choose a size,
 * and the drawing, the price and the bag line follow every choice. Opens on #origin or #halo.
 */
export function Studio() {
  const { t, money } = useI18n();
  const usd = (n: number) => money(n, "USD", { maximumFractionDigits: 0 });
  const { add } = useBag();
  const [fit] = useFit();
  const { show, node } = useToast();
  const [model, setModel] = useState<Custom>("halo");
  const [builds, setBuilds] = useState<Record<Custom, Build>>({ halo: defaultBuild("halo"), origin: defaultBuild("origin") });
  const [zone, setZone] = useState(ZONES.halo[0].id);
  const [initials, setInitials] = useState("");
  const [size, setSize] = useState("");
  const [err, setErr] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      if (h === "halo" || h === "origin") { setModel(h); setZone(ZONES[h][0].id); }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const m = modelById(model)!;
  const zones = ZONES[model];
  const build = builds[model];
  const chosen = size || fit?.sizes[model] || "";
  const price = m.price + CUSTOM_FEE + (initials ? INITIALS_FEE : 0);
  const current = zones.find((z) => z.id === zone) ?? zones[0];

  const pickModel = (id: Custom) => {
    setModel(id); setZone(ZONES[id][0].id); setAdded(false);
    history.replaceState(null, "", `#${id}`);
  };
  const paint = (code: string) => { setBuilds((b) => ({ ...b, [model]: { ...b[model], [current.id]: code } })); setAdded(false); };
  const swatchName = (zid: string) => {
    const z = zones.find((x) => x.id === zid)!;
    return t((z.swatches.find((s) => s.code === build[zid]) ?? z.swatches[0]).name);
  };
  const reset = () => { setBuilds((b) => ({ ...b, [model]: defaultBuild(model) })); setInitials(""); setAdded(false); };
  const toBag = () => {
    if (!chosen) { setErr(true); document.getElementById("studio-size")?.focus(); return; }
    add({ model, build, initials: initials || undefined, size: chosen, price });
    setAdded(true);
    show(t({ en: `${m.name}, EU ${chosen}, added to your bag`, fr: `${m.name}, EU ${chosen}, ajoutée au panier`, ar: `أُضيف ${m.name} بمقاس EU ${chosen} إلى حقيبتك`, da: `تزادت ${m.name}، القياس EU ${chosen}، للصاك ديالك` }));
  };

  return (
    <div className="ns-studio">
      <div className="ns-studio-stage">
        <Photo id="s08" alt="" sizes="(max-width: 980px) 100vw, 62vw" className="ns-studio-bg" priority />
        <div className="ns-studio-shoe" key={model}>
          <Shoe model={model} build={build} initials={initials} title={t({ en: `Your ${m.name}: ${zones.map((z) => `${t(z.name)} ${swatchName(z.id)}`).join(", ")}`, fr: `Votre ${m.name} : ${zones.map((z) => `${t(z.name)} ${swatchName(z.id)}`).join(", ")}`, ar: `${m.name} الخاص بك: ${zones.map((z) => `${t(z.name)} ${swatchName(z.id)}`).join("، ")}`, da: `${m.name} ديالك: ${zones.map((z) => `${t(z.name)} ${swatchName(z.id)}`).join("، ")}` })} />
        </div>
        <ul className="ns-studio-spec" aria-label={t({ en: "Your build", fr: "Votre paire", ar: "تصميمك", da: "التصميم ديالك" })}>
          {zones.map((z) => (
            <li key={z.id} data-on={z.id === current.id || undefined}>
              <span>{t(z.name)}</span><b>{swatchName(z.id)}</b>
            </li>
          ))}
        </ul>
      </div>

      <div className="ns-studio-panel">
        <fieldset className="ns-seg">
          <legend>{t({ en: "Shoe", fr: "Chaussure", ar: "الحذاء", da: "السبرديلة" })}</legend>
          {(["halo", "origin"] as const).map((id) => (
            <label key={id} data-on={model === id || undefined}>
              <input type="radio" name="studio-model" value={id} checked={model === id} onChange={() => pickModel(id)} />
              <span dir="ltr">{modelById(id)!.name}</span>
              <small>{usd(modelById(id)!.price + CUSTOM_FEE)}</small>
            </label>
          ))}
        </fieldset>

        <fieldset className="ns-zones">
          <legend>{t({ en: "Part", fr: "Pièce", ar: "القطعة", da: "الطرف" })}</legend>
          {zones.map((z) => (
            <label key={z.id} data-on={z.id === current.id || undefined}>
              <input type="radio" name="studio-zone" value={z.id} checked={z.id === current.id} onChange={() => setZone(z.id)} />
              <span>{t(z.name)}</span>
              <i style={{ background: zones.find((x) => x.id === z.id)!.swatches.find((s) => s.code === build[z.id])?.hex }} aria-hidden="true" />
            </label>
          ))}
        </fieldset>

        <fieldset className="ns-swatches">
          <legend>{t({ en: `Colour for the ${t(current.name).toLowerCase()}`, fr: `Couleur : ${t(current.name).toLowerCase()}`, ar: `لون ${t(current.name)}`, da: `اللون ديال ${t(current.name)}` })}</legend>
          {current.swatches.map((s) => (
            <label key={s.code} data-on={build[current.id] === s.code || undefined}>
              <input type="radio" name="studio-swatch" value={s.code} checked={build[current.id] === s.code} onChange={() => paint(s.code)} />
              <i style={{ background: s.code === "chalk" ? "linear-gradient(90deg, #bfd6e8, #eef0f0)" : s.hex }} aria-hidden="true" />
              <span>{t(s.name)}</span>
            </label>
          ))}
        </fieldset>

        <div className="ns-field">
          <label htmlFor="studio-initials">{t({ en: "Initials on the heel", fr: "Initiales au talon", ar: "الحروف الأولى على الكعب", da: "الحروف ديالك فالكعب" })} <small>+{usd(INITIALS_FEE)}</small></label>
          <input id="studio-initials" value={initials} maxLength={3} inputMode="text" autoComplete="off" placeholder="ABC" dir="ltr" aria-describedby="studio-initials-help"
            onChange={(e) => { setInitials(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3)); setAdded(false); }} />
          <p className="ns-note" id="studio-initials-help">{t({ en: "Up to three letters or numbers, embroidered in tone.", fr: "Jusqu’à trois lettres ou chiffres, brodés ton sur ton.", ar: "حتى ثلاثة أحرف لاتينية أو أرقام، مطرّزة بلون متناسق.", da: "حتى لتلاتة د الحروف اللاتينية ولا الأرقام، مطرّزين بنفس اللون." })}</p>
        </div>

        <div className="ns-field">
          <label htmlFor="studio-size">{t({ en: "EU size", fr: "Taille EU", ar: "المقاس الأوروبي", da: "القياس الأوروبي" })}</label>
          <select id="studio-size" value={chosen} aria-invalid={err || undefined} aria-describedby="studio-size-help" onChange={(e) => { setSize(e.target.value); setErr(false); setAdded(false); }}>
            <option value="">—</option>
            {EU_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <p className={err ? "ns-err" : "ns-note"} id="studio-size-help">
            {err ? t({ en: "Choose a size to add this pair to your bag.", fr: "Choisissez une taille pour ajouter cette paire au panier.", ar: "اختر مقاسًا لإضافة هذا الزوج إلى حقيبتك.", da: "ختار القياس باش تزيد هاد الجوج للصاك." })
              : fit?.sizes[model] && !size ? t({ en: `From your size finder answer (${fit.mm} mm foot).`, fr: `D’après votre mesure (pied de ${fit.mm} mm).`, ar: `حسب قياسك (قدم ${fit.mm} ملم).`, da: `على حساب القياس ديالك (رجل ديال ${fit.mm} ملم).` })
              : <>{t({ en: "Not sure?", fr: "Un doute ?", ar: "لست متأكدًا؟", da: "ماشي متأكد؟" })} <Link href={`${BASE}/fit`}>{t({ en: "Find your size", fr: "Trouver votre taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" })}</Link></>}
          </p>
        </div>

        <div className="ns-studio-total">
          <p><span>{t({ en: "Made to order, ships in three weeks", fr: "Fabriquée à la commande, expédiée sous trois semaines", ar: "يُصنع عند الطلب، ويُشحن خلال ثلاثة أسابيع", da: "كتصاوب على الطلب، وكتصيفط ف تلاتة د السيمانات" })}</span><b dir="ltr">{usd(price)}</b></p>
          <button type="button" className="ns-btn ns-btn-hot ns-btn-wide" onClick={toBag}>{t({ en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى الحقيبة", da: "زيد للصاك" })}</button>
          {added && <Link className="ns-btn ns-btn-ghost ns-btn-wide" href={`${BASE}/bag`}>{t({ en: "Go to your bag", fr: "Voir le panier", ar: "اذهب إلى حقيبتك", da: "سير للصاك ديالك" })}</Link>}
          <button type="button" className="ns-link" onClick={reset}>{t({ en: "Start again with the original colours", fr: "Revenir aux couleurs d’origine", ar: "ابدأ من جديد بالألوان الأصلية", da: "رجع للألوان الأصلية" })}</button>
        </div>
      </div>
      {node}
    </div>
  );
}
