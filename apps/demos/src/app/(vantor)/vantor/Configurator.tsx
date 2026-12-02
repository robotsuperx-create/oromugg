"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useToast } from "@/kit/Toast";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { PaintedCar } from "./Car";
import { BASE, INTERIORS, MODELS, PACKS, PAINTS, WHEELS, defaultBuild, modelById, priceLines, type Build, type ModelId, type PackId, type PaintId, type WheelId } from "./data";
import { STORE } from "./ui";

type Draft = Omit<Build, "id" | "at">;

/**
 * The configurator: model, paint, wheels, interior and packs, with the price and the compatibility
 * rules applied live. A build can be saved to the garage, reopened (?build=id) and taken to a test drive.
 */
export function Configurator() {
  const { t, money, href } = useI18n();
  const router = useRouter();
  const eur = (v: number) => money(v, "EUR", { maximumFractionDigits: 0 });
  const [, setBuilds] = useDemoStore<Build[]>(STORE.builds, []);
  const [draft, setDraft] = useState<Draft>(defaultBuild(MODELS[0]));
  const [editing, setEditing] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const toast = useToast();

  // start from the link: ?model=strata, ?paint=copper or ?build=<saved id> (read once, straight from storage)
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    let saved: Build | undefined;
    try { saved = (JSON.parse(localStorage.getItem(`demo:${STORE.builds}`) ?? "null")?.value as Build[] | undefined)?.find((b) => b.id === q.get("build")); } catch {}
    if (saved) {
      setDraft({ model: saved.model, paint: saved.paint, wheel: saved.wheel, interior: saved.interior, packs: saved.packs });
      setEditing(saved.id);
      return;
    }
    const m = modelById(q.get("model") ?? "") ?? MODELS[0];
    const base = defaultBuild(m);
    const paint = PAINTS.find((p) => p.id === q.get("paint"));
    setDraft(paint ? { ...base, paint: paint.id } : base);
  }, []);

  const model = modelById(draft.model) ?? MODELS[0];
  const { lines, total } = useMemo(() => priceLines(draft), [draft]);
  /** A wheel is locked out when a pack that comes standard needs a different one. */
  const lockedBy = (w: WheelId) => model.standard.map((id) => PACKS.find((p) => p.id === id)!).find((p) => p.requires && p.requires !== w);

  function pickModel(id: ModelId) {
    const m = modelById(id)!;
    setDraft((d) => ({ ...defaultBuild(m), paint: d.paint, interior: d.interior }));
    setNotice("");
  }
  function pickWheel(w: WheelId) {
    const clash = draft.packs.filter((p) => { const k = PACKS.find((x) => x.id === p)!; return k.requires && k.requires !== w && !model.standard.includes(p); });
    setNotice(clash.length ? t({ en: "Track pack removed: it needs Blade wheels.", fr: "Pack Circuit retiré : il exige les jantes Blade.", ar: "أُزيلت باقة الحلبة: فهي تتطلّب عجلات بليد.", da: "تحيّدات باقة البيست: خاصها الروايض بليد." }) : "");
    setDraft({ ...draft, wheel: w, packs: draft.packs.filter((p) => !clash.includes(p)) });
  }
  function togglePack(id: PackId) {
    if (model.standard.includes(id)) return;
    const on = draft.packs.includes(id);
    const k = PACKS.find((x) => x.id === id)!;
    if (!on && k.requires && draft.wheel !== k.requires) {
      setNotice(t({ en: "Blade wheels fitted: the Track pack needs them.", fr: "Jantes Blade montées : le pack Circuit les exige.", ar: "رُكّبت عجلات بليد: فباقة الحلبة تتطلّبها.", da: "تركّبو الروايض بليد: باقة البيست خاصها هوما." }));
      setDraft({ ...draft, wheel: k.requires, packs: [...draft.packs, id] });
      return;
    }
    setNotice("");
    setDraft({ ...draft, packs: on ? draft.packs.filter((p) => p !== id) : [...draft.packs, id] });
  }

  function save(thenDrive = false) {
    const id = editing ?? uid().toUpperCase();
    const b: Build = { ...draft, id, at: new Date().toISOString() };
    setBuilds((xs) => [b, ...xs.filter((x) => x.id !== id)].slice(0, 12));
    setEditing(id);
    if (thenDrive) { router.push(href(`${BASE}/test-drive?build=${id}`)); return; }
    toast.show(editing
      ? t({ en: "Build updated in your garage", fr: "Configuration mise à jour dans votre garage", ar: "حُدّثت التهيئة في مرآبك", da: "تحدّث التركيب ف الگاراج ديالك" })
      : t({ en: "Build saved to your garage", fr: "Configuration enregistrée dans votre garage", ar: "حُفظت التهيئة في مرآبك", da: "تسجّل التركيب ف الگاراج ديالك" }));
  }

  const paint = PAINTS.find((p) => p.id === draft.paint)!;
  const wheel = WHEELS.find((w) => w.id === draft.wheel)!;
  const label = t({
    en: `${model.name} in ${paint.name.en} on ${wheel.name.en} wheels`,
    fr: `${model.name} en ${paint.name.fr}, jantes ${wheel.name.fr}`,
    ar: `${model.name} بلون ${paint.name.ar} وعجلات ${wheel.name.ar}`,
    da: `${model.name} بلون ${paint.name.da} وروايض ${wheel.name.da}`,
  });
  const included = t({ en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" });
  const cost = (n: number, free: boolean) => (free || n === 0 ? included : `+ ${eur(n)}`);

  return (
    <div className="vm-cfg">
      <div className="vm-cfg-stage">
        <div className="vm-cfg-tabs" role="radiogroup" aria-label={t({ en: "Model", fr: "Modèle", ar: "الطراز", da: "الموديل" })}>
          {MODELS.map((m) => (
            <button key={m.id} type="button" role="radio" aria-checked={m.id === draft.model} onClick={() => pickModel(m.id)} dir="ltr">{m.name}</button>
          ))}
        </div>
        <div className="vm-cfg-car">
          <PaintedCar model={draft.model} paint={draft.paint} wheel={draft.wheel} label={label} sweepKey={`${draft.model}${draft.paint}${draft.wheel}${draft.interior}${draft.packs.join()}`} />
        </div>
        <p className="vm-cfg-caption">{label}</p>
      </div>

      <div className="vm-cfg-panel">
        <fieldset className="vm-step">
          <legend><span className="vm-step-n">1</span>{t({ en: "Paint", fr: "Peinture", ar: "الطلاء", da: "الصباغة" })}</legend>
          <div className="vm-opts vm-opts-paint">
            {PAINTS.map((p) => (
              <label key={p.id} className="vm-opt">
                <input type="radio" name="paint" checked={draft.paint === p.id} onChange={() => setDraft((d) => ({ ...d, paint: p.id as PaintId }))} />
                <span className="vm-chip" style={{ ["--c" as string]: p.base, ["--hi" as string]: p.hi, ["--lo" as string]: p.lo }} aria-hidden="true" />
                <span className="vm-opt-text"><b>{t(p.name)}</b><small>{t(p.note)}</small></span>
                <span className="vm-opt-price" dir="ltr">{cost(p.price, p.id === model.paint)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="vm-step">
          <legend><span className="vm-step-n">2</span>{t({ en: "Wheels", fr: "Jantes", ar: "العجلات", da: "الروايض" })}</legend>
          <div className="vm-opts">
            {WHEELS.filter((w) => model.wheels.includes(w.id) || lockedBy(w.id)).map((w) => {
              const lock = lockedBy(w.id);
              return (
                <label key={w.id} className="vm-opt" data-off={lock ? "" : undefined}>
                  <input type="radio" name="wheel" checked={draft.wheel === w.id} disabled={!!lock} onChange={() => pickWheel(w.id)} />
                  <span className="vm-opt-text"><b>{t(w.name)} <bdi dir="ltr">{w.size}</bdi></b>{lock && <small>{t({ en: `Not with the ${model.short}: its standard ${lock.name.en} pack needs Blade wheels.`, fr: `Pas sur la ${model.short} : son pack ${lock.name.fr} de série exige les jantes Blade.`, ar: `غير متاحة مع ${model.short}: باقة ${lock.name.ar} القياسية تتطلّب عجلات بليد.`, da: `ما كتمشيش مع ${model.short}: الباقة ${lock.name.da} اللي جاية معاها خاصها الروايض بليد.` })}</small>}</span>
                  <span className="vm-opt-price" dir="ltr">{cost(w.price, w.id === model.wheel)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="vm-step">
          <legend><span className="vm-step-n">3</span>{t({ en: "Interior", fr: "Intérieur", ar: "المقصورة", da: "الداخل" })}</legend>
          <div className="vm-opts">
            {INTERIORS.map((i) => (
              <label key={i.id} className="vm-opt">
                <input type="radio" name="interior" checked={draft.interior === i.id} onChange={() => setDraft((d) => ({ ...d, interior: i.id }))} />
                <span className="vm-chip vm-chip-split" style={{ ["--a" as string]: i.swatch[0], ["--b" as string]: i.swatch[1] }} aria-hidden="true" />
                <span className="vm-opt-text"><b>{t(i.name)}</b><small>{t(i.note)}</small></span>
                <span className="vm-opt-price" dir="ltr">{cost(i.price, false)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="vm-step">
          <legend><span className="vm-step-n">4</span>{t({ en: "Packs", fr: "Packs", ar: "الباقات", da: "الباقات" })}</legend>
          <div className="vm-opts">
            {PACKS.filter((p) => model.packs.includes(p.id)).map((p) => {
              const std = model.standard.includes(p.id);
              return (
                <label key={p.id} className="vm-opt" data-std={std ? "" : undefined}>
                  <input type="checkbox" checked={draft.packs.includes(p.id)} disabled={std} onChange={() => togglePack(p.id)} />
                  <span className="vm-opt-text"><b>{t(p.name)}</b><small>{t(p.note)}</small></span>
                  <span className="vm-opt-price" dir="ltr">{std ? t({ en: "Standard", fr: "De série", ar: "قياسي", da: "جاية معاها" }) : cost(p.price, false)}</span>
                </label>
              );
            })}
          </div>
          <p className="vm-notice" role="status" aria-live="polite">{notice}</p>
        </fieldset>

        <section className="vm-sum" aria-labelledby="vm-sum-title">
          {/* avoid-ai-design-ignore: SD5 (the number is the fifth step of the sequence, not an accent) */}
          <h2 id="vm-sum-title"><span className="vm-step-n">5</span>{t({ en: "Your build", fr: "Votre configuration", ar: "تهيئتك", da: "التركيب ديالك" })}</h2>
          <ul>
            {lines.map((l, i) => <li key={i}><span>{typeof l.label === "string" ? <bdi dir="ltr">{l.label}</bdi> : t(l.label)}</span><span dir="ltr">{l.price ? eur(l.price) : "—"}</span></li>)}
          </ul>
          <p className="vm-total"><span>{t({ en: "Total before delivery and taxes", fr: "Total hors livraison et taxes", ar: "المجموع قبل التسليم والضرائب", da: "المجموع قبل التوصيل والضرائب" })}</span><b dir="ltr">{eur(total)}</b></p>
          <div className="vm-actions">
            <button type="button" className="vm-btn" onClick={() => save(true)}>{t({ en: "Book a night drive in this build", fr: "Réserver un essai de nuit avec cette configuration", ar: "احجز قيادة ليلية بهذه التهيئة", da: "حجز تجربة ف الليل بهاد التركيب" })}</button>
            <button type="button" className="vm-btn vm-btn-quiet" onClick={() => save(false)}>{editing ? t({ en: "Update saved build", fr: "Mettre à jour la configuration", ar: "حدّث التهيئة المحفوظة", da: "حدّث التركيب المسجّل" }) : t({ en: "Save to garage", fr: "Enregistrer au garage", ar: "احفظ في المرآب", da: "سجّل ف الگاراج" })}</button>
          </div>
          {editing && <p className="vm-muted vm-small">{t({ en: "Saved as", fr: "Enregistrée sous", ar: "محفوظة باسم", da: "مسجّل ب" })} <b dir="ltr">{editing}</b>. <Link href={`${BASE}/garage`}>{t({ en: "Open your garage", fr: "Ouvrir votre garage", ar: "افتح مرآبك", da: "حل الگاراج ديالك" })}</Link></p>}
        </section>
      </div>

      <div className="vm-cfg-bar" aria-hidden="true">
        <span dir="ltr">{model.name}</span>
        <b dir="ltr">{eur(total)}</b>
      </div>
      {toast.node}
    </div>
  );
}
