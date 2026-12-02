"use client";
import { useMemo, useState } from "react";
import Link from "@/kit/i18n/client";
import { BASE, FIRM, HOMES, pct } from "./data";
import { Arrow, useNg } from "./ui";

const tag = (n: number) => (n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : `$${Math.round(n / 1000)}k`);
const round5k = (n: number) => Math.max(0, Math.round(n / 5000) * 5000);
const AXIS: [number, number] = [400_000, 1_600_000];
const pos = (price: number) => Math.max(0, Math.min(100, ((price - AXIS[0]) / (AXIS[1] - AXIS[0])) * 100));

/**
 * Affordability in two sliders. Works backwards from a monthly housing budget (28% of gross income is
 * comfortable, 36% is a stretch) to a purchase price, with tax and insurance inside the payment.
 */
export function Budget() {
  const { t, lang, usd } = useNg();
  const [income, setIncome] = useState(180_000);
  const [deposit, setDeposit] = useState(160_000);
  const forSale = useMemo(() => HOMES.filter((h) => h.deal === "buy").sort((a, b) => a.price - b.price), []);

  const r = useMemo(() => {
    const i = FIRM.rate / 100 / 12;
    const k = i / (1 - Math.pow(1 + i, -360));
    const taxM = FIRM.taxRate / 100 / 12;
    const priceFor = (share: number) => {
      const monthly = (income / 12) * share;
      return { monthly, price: round5k((monthly - FIRM.insurance + deposit * k) / (k + taxM)) };
    };
    return { easy: priceFor(0.28), stretch: priceFor(0.36) };
  }, [income, deposit]);

  const within = forSale.filter((h) => h.price <= r.stretch.price);
  const depositShare = r.easy.price > 0 ? Math.min(100, Math.round((deposit / r.easy.price) * 100)) : 0;
  const perMonth = (n: number) => t({ en: `${usd(n)} a month`, fr: `${usd(n)} par mois`, ar: `${usd(n)} شهريًا`, da: `${usd(n)} فالشهر` });
  const w = within.length, f = forSale.length;
  const first = within[0];

  return (
    <div className="ng-budget" data-no-motion>
      <div className="ng-budget-in">
        <Slider id="b-income" label={t({ en: "Household income, before tax", fr: "Revenus du foyer, avant impôts", ar: "دخل الأسرة قبل الضريبة", da: "مدخول العائلة قبل الضريبة" })} value={income} min={60_000} max={400_000} step={5_000} onChange={setIncome}
          out={t({ en: `${usd(income)} a year`, fr: `${usd(income)} par an`, ar: `${usd(income)} سنويًا`, da: `${usd(income)} فالعام` })} />
        <Slider id="b-deposit" label={t({ en: "Savings for the deposit", fr: "Épargne pour l’apport", ar: "المدخرات للدفعة الأولى", da: "التحويشة ديال التسبيق" })} value={deposit} min={20_000} max={500_000} step={5_000} onChange={setDeposit}
          out={t({ en: `${usd(deposit)} · ${depositShare}% down`, fr: `${usd(deposit)} · ${pct(depositShare, lang, 0)} d’apport`, ar: `${usd(deposit)} · دفعة أولى ${pct(depositShare, lang, 0)}`, da: `${usd(deposit)} · تسبيق ${pct(depositShare, lang, 0)}` })} />
        <dl className="ng-assume" aria-label={t({ en: "Assumptions", fr: "Hypothèses", ar: "الافتراضات", da: "الفرضيات" })}>
          <div><dt>{t({ en: "Rate", fr: "Taux", ar: "الفائدة", da: "الفائدة" })}</dt><dd>{t({ en: `${FIRM.rate}% fixed`, fr: `${pct(FIRM.rate, lang)} fixe`, ar: `${pct(FIRM.rate, lang)} ثابتة`, da: `${pct(FIRM.rate, lang)} ثابتة` })}</dd></div>
          <div><dt>{t({ en: "Term", fr: "Durée", ar: "المدة", da: "المدة" })}</dt><dd>{t({ en: "30 years", fr: "30 ans", ar: "30 سنة", da: "30 عام" })}</dd></div>
          <div><dt>{t({ en: "Property tax", fr: "Taxe foncière", ar: "الضريبة العقارية", da: "الضريبة العقارية" })}</dt><dd>{t({ en: `${FIRM.taxRate}% / year`, fr: `${pct(FIRM.taxRate, lang)} / an`, ar: `${pct(FIRM.taxRate, lang)} سنويًا`, da: `${pct(FIRM.taxRate, lang)} فالعام` })}</dd></div>
          <div><dt>{t({ en: "Insurance", fr: "Assurance", ar: "التأمين", da: "التأمين" })}</dt><dd>{t({ en: `$${FIRM.insurance} / month`, fr: `${usd(FIRM.insurance)} / mois`, ar: `${usd(FIRM.insurance)} شهريًا`, da: `${usd(FIRM.insurance)} فالشهر` })}</dd></div>
        </dl>
        <p className="ng-budget-fine">{t({ en: "Comfortable means housing takes 28% of income before tax. A stretch is 36%, the most a lender will usually approve.", fr: "Confortable : le logement prend 28 % des revenus avant impôts. À la limite : 36 %, le maximum qu’une banque accepte en général.", ar: "المريح يعني أن السكن يأخذ 28% من الدخل قبل الضريبة. والحدّ الأقصى 36%، وهو أعلى ما يوافق عليه المُقرض عادةً.", da: "المريح معناه السكن كياخد 28% من المدخول قبل الضريبة. والحد هو 36%، وهادشي اللي كيقبل البنك عادة كأقصى حاجة." })}</p>
      </div>

      <div className="ng-budget-out" aria-live="polite">
        <dl className="ng-budget-range">
          <div>
            <dt>{t({ en: "Comfortable", fr: "Confortable", ar: "مريح", da: "مرتاح" })}</dt>
            <dd>{usd(r.easy.price)}</dd>
            <p>{perMonth(r.easy.monthly)}</p>
          </div>
          <div>
            <dt>{t({ en: "A stretch", fr: "À la limite", ar: "في الحدّ الأقصى", da: "على قد الحال" })}</dt>
            <dd>{usd(r.stretch.price)}</dd>
            <p>{perMonth(r.stretch.monthly)}</p>
          </div>
        </dl>

        {/* A price scale, cheapest on the left in every language. */}
        <div className="ng-axis" dir="ltr" role="img" aria-label={t({ en: `${w} of the ${f} homes for sale are at or under ${usd(r.stretch.price)}.`, fr: `${w} des ${f} biens à vendre sont à ${usd(r.stretch.price)} ou moins.`, ar: `${w} من أصل ${f} منازل معروضة للبيع بسعر ${usd(r.stretch.price)} أو أقل.`, da: `${w} من ${f} ديال الديور اللي للبيع ثمنهم ${usd(r.stretch.price)} ولا أقل.` })}>
          <div className="ng-axis-track">
            <i className="ng-axis-easy" style={{ width: `${pos(r.easy.price)}%` }} />
            <i className="ng-axis-stretch" style={{ left: `${pos(r.easy.price)}%`, width: `${Math.max(0, pos(r.stretch.price) - pos(r.easy.price))}%` }} />
            {forSale.map((h, i) => (
              <span key={h.id} className="ng-axis-tick" data-in={h.price <= r.stretch.price || undefined} data-up={i % 2 === 1 || undefined} style={{ left: `${pos(h.price)}%` }}>
                <b>{tag(h.price)}</b>
              </span>
            ))}
          </div>
          <div className="ng-axis-scale"><span>$400k</span><span>$700k</span><span>$1.0M</span><span>$1.3M</span><span>$1.6M</span></div>
        </div>

        <p className="ng-budget-sum">
          {first ? t({
            en: <><b>{w} of {f}</b> homes for sale are within reach, starting with {t(first.title).toLowerCase()} at {usd(first.price)}.</>,
            fr: <><b>{w} sur {f}</b> biens à vendre sont à votre portée, à commencer par « {t(first.title)} » à {usd(first.price)}.</>,
            ar: <><b>{w} من {f}</b> منازل معروضة للبيع في متناولك، أولها «{t(first.title)}» بسعر {usd(first.price)}.</>,
            da: <><b>{w} من {f}</b> ديال الديور اللي للبيع فالمتناول ديالك، أولها «{t(first.title)}» ب {usd(first.price)}.</>,
          }) : t({
            en: <><b>{w} of {f}</b> homes for sale are within reach. The nearest is {usd(forSale[0].price)}; rentals start at $2,150 a month.</>,
            fr: <><b>{w} sur {f}</b> biens à vendre sont à votre portée. Le plus proche est à {usd(forSale[0].price)} ; les locations commencent à {usd(2150)} par mois.</>,
            ar: <><b>{w} من {f}</b> منازل معروضة للبيع في متناولك. الأقرب سعرًا {usd(forSale[0].price)}، والإيجار يبدأ من {usd(2150)} شهريًا.</>,
            da: <><b>{w} من {f}</b> ديال الديور اللي للبيع فالمتناول ديالك. الأقرب ثمنها {usd(forSale[0].price)}، والكرا كيبدا من {usd(2150)} فالشهر.</>,
          })}
        </p>
        <div className="ng-budget-cta">
          <Link className="ng-btn" href={`${BASE}/affordability`}>{t({ en: "Open the full calculator", fr: "Ouvrir le calculateur complet", ar: "افتح الحاسبة الكاملة", da: "حلّ الحاسبة كاملة" })} <Arrow /></Link>
          <Link className="ng-btn ng-btn-line" href={`${BASE}/homes`}>{t({ en: "See homes for sale", fr: "Voir les biens à vendre", ar: "شاهد المنازل المعروضة للبيع", da: "شوف الديور اللي للبيع" })}</Link>
        </div>
      </div>
    </div>
  );
}

function Slider({ id, label, value, min, max, step, onChange, out }: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; out: string }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <div className="ng-slider">
      <span><label htmlFor={id}>{label}</label><output htmlFor={id}>{out}</output></span>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ ["--p" as string]: `${p}%` }} />
    </div>
  );
}
