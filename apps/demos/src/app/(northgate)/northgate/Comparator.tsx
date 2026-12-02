"use client";
import { useMemo, useState } from "react";
import Link from "@/kit/i18n/client";
import { pick, type Lang, type Tx } from "@/kit/i18n/core";
import { AREAS, BASE, HOMES, MAP, areaPhoto, minTx, money, num, pct, perFloor, priorityLabel, type Area } from "./data";
import { Arrow, useNg } from "./ui";

type Key = "median" | "ppsf" | "dom" | "ratio" | "transit" | "school";
type Col = { key: Key; label: Tx; fmt: (a: Area, l: Lang) => string; scale: [number, number]; first: "asc" | "desc"; note: Tx };

/** Each column knows how to print itself, how to draw its bar, and which end a buyer usually wants first. */
const COLS: Col[] = [
  { key: "median", label: { en: "Median sale", fr: "Prix médian", ar: "السعر الوسيط", da: "الثمن الوسطي" }, fmt: (a, l) => money(a.median, undefined, l), scale: [0, 1_200_000], first: "asc",
    note: { en: "Median price of homes we closed in the last 12 months.", fr: "Prix médian des biens que nous avons vendus sur les 12 derniers mois.", ar: "السعر الوسيط للمنازل التي بعناها خلال الأشهر الاثني عشر الأخيرة.", da: "الثمن الوسطي ديال الديور اللي بعنا ف 12 شهر اللخرين." } },
  { key: "ppsf", label: { en: "Per sq ft", fr: "Prix au m²", ar: "سعر المتر المربع", da: "ثمن المتر المربع" }, fmt: (a, l) => perFloor(a.ppsf, l), scale: [0, 750], first: "asc",
    note: { en: "Median sale price divided by floor area.", fr: "Prix de vente médian divisé par la surface.", ar: "السعر الوسيط للبيع مقسومًا على المساحة.", da: "الثمن الوسطي ديال البيع مقسوم على المساحة." } },
  { key: "dom", label: { en: "Days to sell", fr: "Délai de vente", ar: "أيام البيع", da: "أيام البيع" }, fmt: (a) => `${a.dom}`, scale: [0, 21], first: "asc",
    note: { en: "Median days from listing to accepted offer.", fr: "Nombre médian de jours entre la mise en vente et l’offre acceptée.", ar: "العدد الوسيط للأيام من عرض المنزل إلى قبول عرض الشراء.", da: "العدد الوسطي ديال الأيام من نهار تعرضات الدار حتى لقبول العرض." } },
  { key: "ratio", label: { en: "Sale to ask", fr: "Vendu / demandé", ar: "البيع مقابل المطلوب", da: "البيع مقابل المطلوب" }, fmt: (a, l) => pct(a.ratio, l), scale: [97, 103], first: "desc",
    note: { en: "Sale price as a share of the asking price. Under 100% means buyers negotiated.", fr: "Prix de vente rapporté au prix demandé. Sous 100 %, les acheteurs ont négocié.", ar: "سعر البيع كنسبة من السعر المطلوب. أقل من 100% يعني أن المشترين تفاوضوا.", da: "ثمن البيع كنسبة من الثمن المطلوب. تحت 100% معناه المشترين تفاوضو." } },
  { key: "transit", label: { en: "Walk to transit", fr: "Transports à pied", ar: "المشي إلى المواصلات", da: "على رجليك للنقل" }, fmt: (a, l) => pick(l, minTx(a.transit)), scale: [0, 12], first: "asc",
    note: { en: "Walk from the middle of the quarter to its nearest stop.", fr: "Marche depuis le centre du quartier jusqu’à l’arrêt le plus proche.", ar: "المشي من وسط الحي إلى أقرب محطة.", da: "المشي من وسط الحومة حتى لأقرب محطة." } },
  { key: "school", label: { en: "School rating", fr: "Note de l’école", ar: "تقييم المدرسة", da: "تنقيط المدرسة" }, fmt: (a, l) => num(a.school, l, 1), scale: [5, 10], first: "desc",
    note: { en: "State rating of the nearest primary school, out of 10.", fr: "Note officielle de l’école primaire la plus proche, sur 10.", ar: "التقييم الرسمي لأقرب مدرسة ابتدائية، من 10.", da: "التنقيط الرسمي ديال أقرب مدرسة ابتدائية، على 10." } },
];

const W = 400, H = 300;
const px = ([x, y]: [number, number]): [number, number] => [x * 4, y * 3];
const points = (a: Area) => a.poly.map((p) => px(p).join(",")).join(" ");
const STEP = { grid: 15, blocks: 24, fine: 9, towers: 32 } as const;

/** Street lines for a quarter, in map pixels; the caller clips them to the quarter's outline. */
function streets(a: Area) {
  const xs = a.poly.map((p) => p[0] * 4), ys = a.poly.map((p) => p[1] * 3);
  const x0 = Math.min(...xs) - 20, x1 = Math.max(...xs) + 20, y0 = Math.min(...ys) - 20, y1 = Math.max(...ys) + 20;
  const step = STEP[a.fabric];
  const out: [number, number, number, number][] = [];
  for (let x = x0 + step; x < x1; x += step) out.push([x, y0, x, y1]);
  for (let y = y0 + step * 0.78; y < y1; y += step * 0.78) out.push([x0, y, x1, y]);
  return out;
}

/** The comparator: one strict table and one map of the same four quarters, each selecting the other. */
export function Comparator({ initial = "canal-quarter", heading = "h3" }: { initial?: string; heading?: "h2" | "h3" }) {
  const { t, lang, usd } = useNg();
  const [sel, setSel] = useState(initial);
  const [sort, setSort] = useState<{ key: Key | "no"; dir: "asc" | "desc" }>({ key: "no", dir: "asc" });
  const [metric, setMetric] = useState<Key>("median");

  const rows = useMemo(() => {
    const list = [...AREAS];
    const k = sort.key;
    list.sort((a, b) => (k === "no" ? a.no.localeCompare(b.no) : a[k] - b[k]) * (sort.dir === "asc" ? 1 : -1));
    return list;
  }, [sort]);

  const sortBy = (key: Key | "no") => {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "no" ? "asc" : COLS.find((c) => c.key === key)!.first }));
    if (key !== "no") setMetric(key);
  };
  const ariaSort = (key: Key | "no") => (sort.key === key ? (sort.dir === "asc" ? "ascending" : "descending") : "none");

  const area = AREAS.find((a) => a.slug === sel)!;
  const homes = HOMES.filter((h) => h.area === area.name);
  const photo = areaPhoto(area);
  const col = COLS.find((c) => c.key === metric)!;
  const Heading = heading;
  const n = homes.length;

  return (
    <div className="ng-cmp" data-no-motion>
      <div className="ng-cmp-map">
        {/* A map keeps west on the left, so it stays left to right in every language. */}
        <svg viewBox={`0 0 ${W} ${H}`} direction="ltr" role="group" aria-label={t({ en: "Map of the four Northgate quarters. Select a quarter to compare it.", fr: "Carte des quatre quartiers de Northgate. Choisissez un quartier pour le comparer.", ar: "خريطة أحياء Northgate الأربعة. اختر حيًّا لمقارنته.", da: "خريطة ديال الحومات الربعة ف Northgate. ختار حومة باش تقارنها." })}>
          <defs>
            {AREAS.map((a) => <clipPath key={a.slug} id={`ng-clip-${a.slug}`}><polygon points={points(a)} /></clipPath>)}
            <clipPath id="ng-clip-park"><rect x={MAP.park.x * 4} y={MAP.park.y * 3} width={MAP.park.w * 4} height={MAP.park.h * 3} /></clipPath>
          </defs>
          <path d={MAP.river} transform="scale(4 3)" className="ng-qm-water" />
          <line x1={0} y1={MAP.canal[0][1] * 3} x2={W} y2={MAP.canal[1][1] * 3} className="ng-qm-canal" />
          <text className="ng-qm-canal-t" x={196} y={141.4} textAnchor="middle" transform="rotate(-5.14 196 138)">{t({ en: "The canal", fr: "Le canal", ar: "القناة", da: "القناة" })}</text>
          <text className="ng-qm-river-t" x={150} y={282}>{t({ en: "River", fr: "Fleuve", ar: "النهر", da: "الواد" })}</text>
          {AREAS.map((a) => {
            const on = a.slug === sel;
            const [ax, ay] = px(a.poly[0]);
            const cx = a.poly.reduce((s, p) => s + p[0] * 4, 0) / a.poly.length, cy = a.poly.reduce((s, p) => s + p[1] * 3, 0) / a.poly.length;
            return (
              <g key={a.slug} className="ng-qm-q" data-on={on || undefined} role="button" tabIndex={0} aria-pressed={on} aria-label={t({ en: `${a.name}: median sale ${usd(a.median)}`, fr: `${a.name} : prix médian ${usd(a.median)}`, ar: `${a.name}: السعر الوسيط ${usd(a.median)}`, da: `${a.name}: الثمن الوسطي ${usd(a.median)}` })}
                onClick={() => setSel(a.slug)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(a.slug); } }}>
                <polygon points={points(a)} className="ng-qm-fill" />
                <g clipPath={`url(#ng-clip-${a.slug})`} className="ng-qm-streets" transform={a.fabric === "fine" ? `rotate(-5.14 ${cx} ${cy})` : undefined}>
                  {streets(a).map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}
                </g>
                {a.slug === "elm-park" && (
                  <g clipPath="url(#ng-clip-park)" className="ng-qm-park">
                    <rect x={MAP.park.x * 4} y={MAP.park.y * 3} width={MAP.park.w * 4} height={MAP.park.h * 3} />
                    {Array.from({ length: 22 }, (_, i) => <line key={i} x1={MAP.park.x * 4 - 40 + i * 7} y1={MAP.park.y * 3 + MAP.park.h * 3} x2={MAP.park.x * 4 + i * 7} y2={MAP.park.y * 3} />)}
                  </g>
                )}
                <polygon points={points(a)} className="ng-qm-edge" />
                {HOMES.filter((h) => h.area === a.name).map((h) => <rect key={h.id} className="ng-qm-home" x={h.x * 4 - 3.5} y={h.y * 3 - 3.5} width={7} height={7} />)}
                <rect className="ng-qm-plate" x={ax + 7} y={ay + (a.poly[0][1] > 40 ? 9 : 7)} width={a.name.length * 5.6 + 40} height={24} />
                <text className="ng-qm-no" x={ax + 12} y={ay + (a.poly[0][1] > 40 ? 26 : 24)}>{a.no}</text>
                <text className="ng-qm-name" x={ax + 34} y={ay + (a.poly[0][1] > 40 ? 24.5 : 22.5)}>{a.name}</text>
              </g>
            );
          })}
          <g className="ng-qm-rail" aria-hidden="true">
            <line x1={12} y1={0} x2={12} y2={H} />
            <line x1={12} y1={0} x2={12} y2={H} className="ng-qm-ties" />
            {MAP.stations.map((s) => <rect key={s.name} x={7.5} y={s.y * 3 - 4.5} width={9} height={9} />)}
          </g>
          <g className="ng-qm-north" aria-hidden="true">
            <path d="M372 262 l6 16 h-12 z" />
            <text x={372} y={258} textAnchor="middle">N</text>
            <line x1={300} y1={278} x2={350} y2={278} />
            <text x={325} y={272} textAnchor="middle">500 m</text>
          </g>
        </svg>
        <ul className="ng-cmp-key" aria-hidden="true">
          <li><i className="k-home" />{t({ en: "Listed home", fr: "Bien en vente", ar: "منزل معروض", da: "دار معروضة" })}</li>
          <li><i className="k-stn" />{t({ en: "Station", fr: "Gare", ar: "محطة", da: "محطة" })}</li>
          <li><i className="k-park" />{t({ en: "Park", fr: "Parc", ar: "حديقة", da: "جردة" })}</li>
          <li><i className="k-rail" />{t({ en: "Railway", fr: "Voie ferrée", ar: "سكة الحديد", da: "السكة ديال التران" })}</li>
        </ul>
      </div>

      <div className="ng-cmp-data">
        <div className="ng-cmp-pick" role="radiogroup" aria-label={t({ en: "Compare by", fr: "Comparer selon", ar: "قارن حسب", da: "قارن ب" })}>
          {COLS.map((c) => <button type="button" role="radio" key={c.key} aria-checked={metric === c.key} onClick={() => { setMetric(c.key); setSort({ key: c.key, dir: c.first }); }}>{t(c.label)}</button>)}
        </div>
        <table className="ng-cmp-table">
          <caption className="ng-sr">{t({ en: "The four Northgate neighbourhoods compared. Column headers sort the table.", fr: "Les quatre quartiers de Northgate comparés. Les en-têtes de colonne trient le tableau.", ar: "مقارنة بين أحياء Northgate الأربعة. عناوين الأعمدة ترتّب الجدول.", da: "مقارنة بين الحومات الربعة ف Northgate. العناوين ديال الأعمدة كيرتبو الجدول." })}</caption>
          <thead>
            <tr>
              <th scope="col" aria-sort={ariaSort("no")}><button type="button" onClick={() => sortBy("no")}>{t({ en: "Quarter", fr: "Quartier", ar: "الحي", da: "الحومة" })}<SortMark on={sort.key === "no"} dir={sort.dir} /></button></th>
              {COLS.map((c) => (
                <th key={c.key} scope="col" aria-sort={ariaSort(c.key)} data-on={metric === c.key || undefined}>
                  <button type="button" onClick={() => sortBy(c.key)} title={t(c.note)}>{t(c.label)}<SortMark on={sort.key === c.key} dir={sort.dir} /></button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.slug} data-sel={sel === a.slug || undefined} onClick={() => setSel(a.slug)}>
                <th scope="row">
                  <button type="button" aria-pressed={sel === a.slug} onClick={(e) => { e.stopPropagation(); setSel(a.slug); }}><span className="ng-cmp-no">{a.no}</span>{a.name}</button>
                </th>
                {COLS.map((c) => {
                  const w = Math.max(4, Math.min(100, ((a[c.key] - c.scale[0]) / (c.scale[1] - c.scale[0])) * 100));
                  return (
                    <td key={c.key} data-on={metric === c.key || undefined}>
                      <span className="ng-cmp-v">{c.fmt(a, lang)}</span>
                      <i className="ng-cmp-bar" style={{ ["--w" as string]: `${w.toFixed(1)}%` }} aria-hidden="true" />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="ng-cmp-note"><b>{t(col.label)}.</b> {t(col.note)} {t({ en: `Source: Northgate closed sales, ${AREAS.length} quarters, rolling 12 months.`, fr: `Source : ventes conclues par Northgate, ${AREAS.length} quartiers, 12 mois glissants.`, ar: `المصدر: صفقات Northgate المُبرمة، ${AREAS.length} أحياء، آخر 12 شهرًا.`, da: `المصدر: البيعات اللي دارت Northgate، ${AREAS.length} حومات، آخر 12 شهر.` })}</p>
      </div>

      <div className="ng-cmp-detail" aria-live="polite">
        <div className="ng-cmp-photo">
          <img key={photo.src} src={photo.src} alt={t(photo.alt)} width={1200} height={800} loading="lazy" decoding="async" />
          <span aria-hidden="true">{area.no}</span>
        </div>
        <div className="ng-cmp-copy">
          <p className="ng-label">{t({ en: "Selected quarter", fr: "Quartier choisi", ar: "الحي المختار", da: "الحومة المختارة" })}</p>
          <Heading>{area.name}</Heading>
          <p>{t(area.line)}</p>
          <ul className="ng-cmp-vibe">{area.vibe.map((v) => <li key={v}>{t(priorityLabel(v))}</li>)}</ul>
        </div>
        <dl className="ng-cmp-facts">
          <div><dt>{t({ en: "Median rent", fr: "Loyer médian", ar: "الإيجار الوسيط", da: "الكرا الوسطي" })}</dt><dd>{usd(area.rent, "rent")}</dd></div>
          <div><dt>{t({ en: "To downtown", fr: "Jusqu’au centre", ar: "إلى وسط المدينة", da: "لوسط المدينة" })}</dt><dd>{t(minTx(area.commute))}</dd></div>
          <div><dt>{t({ en: "Nearest stop", fr: "Arrêt le plus proche", ar: "أقرب محطة", da: "أقرب محطة" })}</dt><dd>{t(area.stop)}</dd></div>
          <div><dt>{t({ en: "Primary school", fr: "École primaire", ar: "المدرسة الابتدائية", da: "المدرسة الابتدائية" })}</dt><dd>{area.schools}</dd></div>
        </dl>
        <div className="ng-cmp-go">
          <Link className="ng-btn" href={`${BASE}/areas/${area.slug}#homes`} aria-label={t({ en: `See the ${n} homes in ${area.name}`, fr: `Voir les ${n} biens à ${area.name}`, ar: `شاهد منازل ${area.name} (${n})`, da: `شوف الديور ديال ${area.name} (${n})` })}>{t({ en: `See the ${n} homes`, fr: `Voir les ${n} biens`, ar: n === 2 ? "شاهد المنزلين" : `شاهد المنازل الـ${n}`, da: `شوف ${n} ديال الديور` })} <Arrow /></Link>
          <Link className="ng-arrow" href={`${BASE}/areas/${area.slug}`} aria-label={t({ en: `Read the ${area.name} guide`, fr: `Lire le guide de ${area.name}`, ar: `اقرأ دليل ${area.name}`, da: `قرا الدليل ديال ${area.name}` })}>{t({ en: "Read the guide", fr: "Lire le guide", ar: "اقرأ الدليل", da: "قرا الدليل" })} <Arrow /></Link>
        </div>
      </div>
    </div>
  );
}

function SortMark({ on, dir }: { on: boolean; dir: "asc" | "desc" }) {
  return (
    <svg className="ng-sortmark" data-on={on || undefined} viewBox="0 0 10 14" width="8" height="11" aria-hidden="true">
      <path d="M5 1 L9 6 H1Z" opacity={on && dir === "asc" ? 1 : 0.28} />
      <path d="M5 13 L1 8 H9Z" opacity={on && dir === "desc" ? 1 : 0.28} />
    </svg>
  );
}
