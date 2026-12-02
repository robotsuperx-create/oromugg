"use client";
import { useMemo, useState } from "react";
import Link from "@/kit/i18n/client";
import { BASE, pct } from "./data";
import { useNg } from "./ui";

/** Monthly payment calculator: a buyer sees what a home really costs before booking a viewing. */
export function Mortgage({ prices }: { prices: number[] }) {
  const { t, lang, usd, arrow } = useNg();
  const [price, setPrice] = useState(850_000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.4);
  const [years, setYears] = useState(30);

  const r = useMemo(() => {
    const loan = price * (1 - down / 100);
    const i = rate / 100 / 12;
    const n = years * 12;
    const pi = i === 0 ? loan / n : (loan * i) / (1 - Math.pow(1 + i, -n));
    const tax = (price * 0.011) / 12;
    const ins = 145;
    const total = pi + tax + ins;
    const interest = pi * n - loan;
    return { loan, pi, tax, ins, total, interest };
  }, [price, down, rate, years]);

  const inBudget = prices.filter((p) => p <= price).length;
  const parts = [
    { k: t({ en: "Principal & interest", fr: "Capital et intérêts", ar: "أصل القرض والفوائد", da: "الكريدي والفوائد" }), v: r.pi, c: "var(--paper)" },
    { k: t({ en: "Property tax", fr: "Taxe foncière", ar: "الضريبة العقارية", da: "الضريبة العقارية" }), v: r.tax, c: "var(--brass)" },
    { k: t({ en: "Insurance", fr: "Assurance", ar: "التأمين", da: "التأمين" }), v: r.ins, c: "#9a9a92" },
  ];
  let acc = 0;
  const C = 2 * Math.PI * 70;
  const yrs = t({ en: `${years} years`, fr: `${years} ans`, ar: `${years} سنة`, da: `${years} عام` });

  return (
    <section className="ng-mort" id="afford" aria-labelledby="ng-mort-h">
      <div className="ng-mort-copy">
        <p className="ng-kicker">{t({ en: "Affordability", fr: "Budget", ar: "القدرة الشرائية", da: "الميزانية" })}</p>
        <h2 id="ng-mort-h">{t({ en: "What it really costs, per month.", fr: "Ce que ça coûte vraiment, par mois.", ar: "كم يكلّف فعلًا، كل شهر.", da: "شحال كيكلف بصح، كل شهر." })}</h2>
        <p>{t({ en: "Move the sliders. Taxes and insurance are included, so the number matches what leaves your account.", fr: "Déplacez les curseurs. Taxes et assurance sont comprises : le chiffre correspond à ce qui quitte votre compte.", ar: "حرّك المؤشرات. الضرائب والتأمين محسوبة، فيطابق الرقم ما يخرج من حسابك فعلًا.", da: "حرّك المؤشرات. الضرائب والتأمين داخلين، داكشي علاش الرقم هو اللي كيخرج من الحساب ديالك." })}</p>
      </div>
      <div className="ng-mort-grid">
        <div className="ng-mort-controls">
          <Slider label={t({ en: "Home price", fr: "Prix du bien", ar: "سعر المنزل", da: "ثمن الدار" })} value={price} min={300_000} max={2_000_000} step={10_000} onChange={setPrice} out={usd(price)} />
          <Slider label={t({ en: "Down payment", fr: "Apport", ar: "الدفعة الأولى", da: "التسبيق" })} value={down} min={5} max={50} step={1} onChange={setDown} out={`${pct(down, lang, 0)} · ${usd(price * down / 100)}`} />
          <Slider label={t({ en: "Interest rate", fr: "Taux d’intérêt", ar: "سعر الفائدة", da: "نسبة الفائدة" })} value={rate} min={3} max={9} step={0.1} onChange={setRate} out={pct(rate, lang)} />
          <div className="ng-term" role="group" aria-label={t({ en: "Loan term", fr: "Durée du prêt", ar: "مدة القرض", da: "مدة الكريدي" })}>
            {[15, 20, 30].map((y) => <button key={y} aria-pressed={years === y} onClick={() => setYears(y)}>{t({ en: `${y} years`, fr: `${y} ans`, ar: `${y} سنة`, da: `${y} عام` })}</button>)}
          </div>
        </div>
        <div className="ng-mort-out">
          <svg viewBox="0 0 180 180" className="ng-donut" aria-hidden="true">
            <circle cx="90" cy="90" r="70" fill="none" stroke="var(--line)" strokeWidth="18" />
            {parts.map((p) => {
              const len = (p.v / r.total) * C;
              const el = <circle key={p.k} cx="90" cy="90" r="70" fill="none" stroke={p.c} strokeWidth="18" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} transform="rotate(-90 90 90)" />;
              acc += len;
              return el;
            })}
          </svg>
          <div className="ng-mort-total">
            <small>{t({ en: "Estimated monthly", fr: "Estimation mensuelle", ar: "التقدير الشهري", da: "التقدير فالشهر" })}</small>
            <b aria-live="polite">{usd(r.total)}</b>
          </div>
          <ul className="ng-mort-legend">
            {parts.map((p) => <li key={p.k}><i style={{ background: p.c }} />{p.k}<span>{usd(p.v)}</span></li>)}
            <li className="ng-mort-int">{t({ en: `Total interest over ${yrs}`, fr: `Intérêts totaux sur ${yrs}`, ar: `مجموع الفوائد على مدى ${yrs}`, da: `مجموع الفوائد على ${yrs}` })}<span>{usd(r.interest)}</span></li>
          </ul>
          <Link className="ng-btn" href={`${BASE}/homes`}>{t({ en: `${inBudget} ${inBudget === 1 ? "home" : "homes"} in this budget`, fr: `${inBudget} ${inBudget === 1 ? "bien" : "biens"} dans ce budget`, ar: inBudget === 1 ? "منزل واحد ضمن هذه الميزانية" : inBudget === 2 ? "منزلان ضمن هذه الميزانية" : `${inBudget} منازل ضمن هذه الميزانية`, da: inBudget === 1 ? "دار وحدة فهاد الميزانية" : `${inBudget} ديور فهاد الميزانية` })} {arrow}</Link>
        </div>
      </div>
    </section>
  );
}

function Slider({ label, value, min, max, step, onChange, out }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; out: string }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <label className="ng-slider">
      <span>{label}<output>{out}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ ["--p" as string]: `${p}%` }} />
    </label>
  );
}
