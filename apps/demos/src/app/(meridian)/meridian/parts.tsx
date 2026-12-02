import { getI18n } from "@/kit/i18n/server";
import { EMISSIONS, FLEET, FLEET_TOTAL, MONTH, ON_TIME, ON_TIME_90 } from "./data";
import { I18N } from "./i18n";

/** On-time deliveries, month by month. Bars start at 97% so a tenth of a point is visible; the scale says so. Right to left, the months run from the right. */
export async function OnTimeChart() {
  const { t, num } = await getI18n(I18N);
  const lo = 97, hi = 99.5, target = 98;
  const best = Math.max(...ON_TIME.map(([, v]) => v)), worst = Math.min(...ON_TIME.map(([, v]) => v));
  const y = (v: number) => `${(((v - lo) / (hi - lo)) * 100).toFixed(1)}%`;
  const p1 = (v: number) => num(v, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const pc = (v: number) => t({ en: `${v}%`, fr: `${num(v)} %`, ar: `${v}%`, da: `${v}%` });
  const first = t(MONTH[ON_TIME[0][0]]), last = t(MONTH[ON_TIME[ON_TIME.length - 1][0]]);
  return (
    <figure className="md-chart" data-no-motion>
      <figcaption>
        <p className="md-mono md-chart-k">{t({ en: "On time, last 12 months", fr: "À l’heure, sur 12 mois", ar: "في الموعد، آخر 12 شهرًا", da: "فالوقت، آخر 12 شهر" })}</p>
        <p className="md-chart-big">{t({ en: `${ON_TIME_90.toFixed(1)}%`, fr: `${p1(ON_TIME_90)} %`, ar: `${ON_TIME_90.toFixed(1)}%`, da: `${ON_TIME_90.toFixed(1)}%` })}<span>{t({ en: "rolling 90 days", fr: "sur 90 jours glissants", ar: "آخر 90 يومًا", da: "آخر 90 يوم" })}</span></p>
      </figcaption>
      <div className="md-bars" role="img" aria-label={t({
        en: `On-time deliveries by month, from ${first} to ${last}: lowest ${worst}%, highest ${best}%, last three months average ${ON_TIME_90}%. Contract target ${target}%.`,
        fr: `Livraisons à l’heure par mois, de ${first} à ${last} : minimum ${pc(worst)}, maximum ${pc(best)}, moyenne des trois derniers mois ${pc(ON_TIME_90)}. Objectif contractuel ${pc(target)}.`,
        ar: `نسبة التسليم في الموعد شهريًا، من ${first} إلى ${last}: الأدنى ${worst}%، والأعلى ${best}%، ومتوسط آخر ثلاثة أشهر ${ON_TIME_90}%. الهدف في العقد ${target}%.`,
        da: `التسليم فالوقت كل شهر، من ${first} حتى ل ${last}: الأقل ${worst}%، الأكثر ${best}%، والمعدل ديال آخر تلاتة شهور ${ON_TIME_90}%. الهدف ف العقد ${target}%.`,
      })}>
        <span className="md-bars-axis md-mono" style={{ bottom: y(99) }}>99</span>
        <span className="md-bars-axis md-mono" data-target style={{ bottom: y(target) }}>98</span>
        <span className="md-bars-axis md-mono" style={{ bottom: 0 }}>97</span>
        {ON_TIME.map(([m, v], i) => (
          <span key={m} className="md-bar" data-recent={i >= ON_TIME.length - 3 || undefined} data-mark={v === best || v === worst || i >= ON_TIME.length - 3 || undefined}>
            <b className="md-mono">{p1(v)}</b>
            <i style={{ height: y(v) }} />
            <em className="md-mono">{t(MONTH[m])}</em>
          </span>
        ))}
      </div>
      <p className="md-chart-note"><span className="md-chart-dash" aria-hidden="true" />{t({
        en: `Contract target ${target.toFixed(1)}%. The scale starts at 97%; late means outside the agreed delivery window.`,
        fr: `Objectif contractuel ${p1(target)} %. L’échelle commence à 97 % ; en retard signifie hors du créneau de livraison convenu.`,
        ar: `الهدف في العقد ${target.toFixed(1)}%. يبدأ المقياس من 97%؛ والتأخير يعني التسليم خارج النافذة المتّفق عليها.`,
        da: `الهدف ف العقد ${target.toFixed(1)}%. السلّم كيبدا من 97%؛ والتعطال معناه برا الوقت ديال التسليم اللي تّافقنا عليه.`,
      })}</p>
      <table className="md-sr">
        <caption>{t({ en: "On-time deliveries by month", fr: "Livraisons à l’heure par mois", ar: "التسليم في الموعد حسب الشهر", da: "التسليم فالوقت على حساب الشهر" })}</caption>
        <thead><tr><th scope="col">{t({ en: "Month", fr: "Mois", ar: "الشهر", da: "الشهر" })}</th><th scope="col">{t({ en: "On time", fr: "À l’heure", ar: "في الموعد", da: "فالوقت" })}</th></tr></thead>
        <tbody>{ON_TIME.map(([m, v]) => <tr key={m}><th scope="row">{t(MONTH[m])}</th><td>{pc(v)}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}

/** The fleet as one bar, each drivetrain's share drawn to scale. */
export async function FleetMix() {
  const { t, num } = await getI18n(I18N);
  const clean = FLEET.filter((f) => f.key !== "diesel").reduce((n, f) => n + f.trucks, 0);
  const share = Math.round((clean / FLEET_TOTAL) * 100);
  return (
    <figure className="md-fleet" data-no-motion>
      <figcaption>
        <p className="md-mono md-chart-k">{t({ en: "The fleet, by what it burns", fr: "La flotte, par énergie", ar: "الأسطول، حسب الوقود", da: "الكاميوات، على حساب شنو كيحرقو" })}</p>
        <p className="md-chart-big">{num(FLEET_TOTAL)}<span>{t({ en: `trucks, ${share}% electric or HVO`, fr: `camions, ${share} % électriques ou HVO`, ar: `شاحنة، ${share}% منها كهربائية أو بـ HVO`, da: `كاميو، ${share}% فيهم كهربائيين ولا بـ HVO` })}</span></p>
      </figcaption>
      <div className="md-fleet-bar" role="img" aria-label={FLEET.map((f) => t({ en: `${f.label.en}: ${f.trucks} trucks`, fr: `${f.label.fr} : ${f.trucks} camions`, ar: `${f.label.ar}: ${f.trucks} شاحنة`, da: `${f.label.da}: ${f.trucks} كاميو` })).join(t({ en: ", ", fr: ", ", ar: "، " }))}>
        {FLEET.map((f) => <span key={f.key} data-k={f.key} style={{ flexGrow: f.trucks }} />)}
      </div>
      <ul className="md-fleet-key">
        {FLEET.map((f) => (
          <li key={f.key} data-k={f.key}>
            <i aria-hidden="true" />
            <span>{t(f.label)}</span>
            <b>{f.trucks}</b>
            <em className="md-mono">{t({ en: `${Math.round((f.trucks / FLEET_TOTAL) * 100)}%`, fr: `${Math.round((f.trucks / FLEET_TOTAL) * 100)} %`, ar: `${Math.round((f.trucks / FLEET_TOTAL) * 100)}%` })}</em>
          </li>
        ))}
      </ul>
      <p className="md-chart-note">{t({
        en: "The plan is 85% electric or HVO by 2028. Diesel trucks leave the fleet as their leases end.",
        fr: "L’objectif : 85 % d’électrique ou de HVO en 2028. Les camions diesel quittent la flotte à la fin de leur location.",
        ar: "الخطة أن تصل النسبة إلى 85% كهربائية أو بـ HVO بحلول 2028. وتخرج شاحنات الديزل من الأسطول مع انتهاء عقود تأجيرها.",
        da: "الهدف هو 85% كهربائيين ولا بـ HVO ف 2028. كاميوات المازوط كيخرجو ملي كيسالي الكرا ديالهم.",
      })}</p>
    </figure>
  );
}

/** Grams of CO₂e per tonne-kilometre by mode, on a logarithmic scale (air is 75 times ocean). */
export async function EmissionsChart() {
  const { t } = await getI18n(I18N);
  const max = Math.log10(Math.max(...EMISSIONS.map((e) => e.g)));
  return (
    <figure className="md-emis" data-no-motion>
      <figcaption className="md-mono md-chart-k">{t({ en: "Grams of CO₂e to move one tonne one kilometre", fr: "Grammes de CO₂e pour transporter une tonne sur un kilomètre", ar: "غرامات CO₂e لنقل طن واحد كيلومترًا واحدًا", da: "الغرامات ديال CO₂e باش تهز طن واحد كيلومتر واحد" })}</figcaption>
      <ul>
        {EMISSIONS.map((e) => (
          <li key={e.key} data-k={e.key}>
            <span>{t(e.label)}</span>
            <i aria-hidden="true"><b style={{ width: `${((Math.log10(e.g) / max) * 100).toFixed(1)}%` }} /></i>
            <em className="md-mono">{t({ en: `${e.g} g`, fr: `${e.g} g`, ar: `${e.g} غ`, da: `${e.g} غرام` })}</em>
          </li>
        ))}
      </ul>
      <p className="md-chart-note">{t({
        en: "Bars on a logarithmic scale. Well to wheel, calculated to ISO 14083 and printed on every invoice.",
        fr: "Barres sur une échelle logarithmique. Du puits à la roue, calculé selon l’ISO 14083 et imprimé sur chaque facture.",
        ar: "الأشرطة على مقياس لوغاريتمي. من البئر إلى العجلة، محسوبة وفق ISO 14083 ومطبوعة على كل فاتورة.",
        da: "الخطوط على سلّم لوغاريتمي. من البير حتى للرويضة، محسوبة على حساب ISO 14083 ومطبوعة ف كل فاكتورة.",
      })}</p>
    </figure>
  );
}
