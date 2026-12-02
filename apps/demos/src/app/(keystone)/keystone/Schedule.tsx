"use client";
import { useState, type CSSProperties } from "react";
import { useI18n } from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { QUOTE, SCHEDULE, weeks } from "./data";

const N = SCHEDULE.pre + SCHEDULE.site;
const at = (n: number) => `${((n / N) * 100).toFixed(2)}%`;
const when = (i: I18n, n: number) => {
  if (n < SCHEDULE.pre) { const w = SCHEDULE.pre - Math.floor(n); return i.t({ en: `${w} weeks before the start`, fr: `${w} semaines avant le démarrage`, ar: `${weeks(i, w)} قبل البدء`, da: `${weeks(i, w)} قبل البداية` }); }
  const w = Math.min(SCHEDULE.site, Math.floor(n) - SCHEDULE.pre + 1);
  return i.t({ en: `week ${w} on site`, fr: `la semaine ${w} de chantier`, ar: `الأسبوع ${w} في الموقع`, da: `السيمانة ${w} ف الشانطي` });
};

/** A six-week kitchen as a bar chart: what happens when, who is in the house each week, and when each payment falls due. Time runs the way the page reads. */
export function Schedule() {
  const i = useI18n();
  const { t } = i;
  const [week, setWeek] = useState(1);
  const [title, body, update] = SCHEDULE.weeks[week - 1];
  const visit = t({ en: " (a visit)", fr: " (une visite)", ar: " (زيارة)", da: " (زيارة)" });
  const onSite = SCHEDULE.crew.filter(([, w]) => w[week - 1]).map(([name, w]) => (w[week - 1] === 2 ? `${t(name)}${visit}` : t(name)));
  const comma = i.rtl ? "، " : ", ";
  const weekWord = t({ en: "Week", fr: "Semaine", ar: "الأسبوع", da: "السيمانة" });
  return (
    <div className="ks-sched" data-no-motion style={{ "--hl": at(SCHEDULE.pre + week - 1), "--col": `${(100 / N).toFixed(3)}%` } as CSSProperties}>
      <div className="ks-sched-chart">
        <div className="ks-sched-plot">
        <div className="ks-sched-cols" aria-hidden="true"><i /></div>
        <div className="ks-sched-axis ks-mono" aria-hidden="true">
          <span />
          <div>
            <b style={{ gridColumn: `span ${SCHEDULE.pre}` }}>{t({ en: "Before we start", fr: "Avant le chantier", ar: "قبل أن نبدأ", da: "قبل ما نبداو" })}</b><b style={{ gridColumn: `span ${SCHEDULE.site}` }} data-site>{t({ en: "On site", fr: "Sur le chantier", ar: "في الموقع", da: "ف الشانطي" })}</b>
            {Array.from({ length: N }, (_, n) => <span key={n} data-site={n >= SCHEDULE.pre || undefined} data-on={n === SCHEDULE.pre + week - 1 || undefined} dir="ltr">{n < SCHEDULE.pre ? `−${SCHEDULE.pre - n}` : n - SCHEDULE.pre + 1}</span>)}
          </div>
        </div>
        <ol className="ks-sched-rows">
          {SCHEDULE.rows.map((r) => (
            <li key={r.label.en}>
              <span className="ks-sched-label">{t(r.label)}<small className="ks-mono">{t(r.note)}</small></span>
              <span className="ks-sched-track" aria-hidden="true">
                {r.lead !== undefined && <i className="ks-sched-lead" style={{ insetInlineStart: at(r.lead), width: at(r.from - r.lead) }} />}
                {r.to > r.from && <i className="ks-sched-bar" data-pre={r.to <= SCHEDULE.pre || undefined} style={{ insetInlineStart: at(r.from), width: at(r.to - r.from) }} />}
                {r.at !== undefined && <i className="ks-sched-mark" style={{ insetInlineStart: at(r.at) }} />}
              </span>
              <span className="ks-sr">{r.to > r.from
                ? t({ en: `From ${when(i, r.from)} to ${when(i, r.to - 0.01)}.`, fr: `De ${when(i, r.from)} à ${when(i, r.to - 0.01)}.`, ar: `من ${when(i, r.from)} إلى ${when(i, r.to - 0.01)}.`, da: `من ${when(i, r.from)} حتى ${when(i, r.to - 0.01)}.` })
                : t({ en: `At the end of ${when(i, r.from - 0.01)}.`, fr: `À la fin de ${when(i, r.from - 0.01)}.`, ar: `في نهاية ${when(i, r.from - 0.01)}.`, da: `ف آخر ${when(i, r.from - 0.01)}.` })}{r.lead !== undefined ? t({ en: " Ordered during design.", fr: " Commandés pendant la conception.", ar: " تُطلب أثناء التصميم.", da: " كيتطلبو وقت التصميم." }) : ""}</span>
            </li>
          ))}
          <li className="ks-sched-pay">
            <span className="ks-sched-label">{t({ en: "Payments", fr: "Paiements", ar: "الدفعات", da: "الخلصات" })}<small className="ks-mono">{t({ en: "Each one follows finished work", fr: "Chacun suit un travail terminé", ar: "كلٌّ منها يتبع عملًا منجزًا", da: "كل وحدة كتجي من بعد خدمة سالات" })}</small></span>
            <span className="ks-sched-track" aria-hidden="true">
              {SCHEDULE.payAt.map((x, n) => <i key={x} className="ks-sched-due" data-row={n % 2} data-end={n === SCHEDULE.payAt.length - 1 || undefined} style={{ insetInlineStart: at(x) }}><b>{QUOTE.payments[n][0]}%</b></i>)}
            </span>
            <span className="ks-sr">{QUOTE.payments.map(([share, w]) => `${share}% ${i.lang === "en" || i.lang === "fr" ? t(w).toLowerCase() : t(w)}`).join(comma)}.</span>
          </li>
        </ol>

        <div className="ks-crew" role="table" aria-label={t({ en: "Who is on site each week", fr: "Qui est sur le chantier chaque semaine", ar: "من يكون في الموقع كل أسبوع", da: "شكون كيكون ف الشانطي كل سيمانة" })}>
          <div role="row" className="ks-crew-head ks-mono">
            <span role="columnheader">{t({ en: "Who is in the house", fr: "Qui est dans la maison", ar: "من في البيت", da: "شكون ف الدار" })}</span>
            {Array.from({ length: SCHEDULE.site }, (_, n) => <span key={n} role="columnheader" data-on={n === week - 1 || undefined}><span className="ks-sr">{weekWord} </span>{n + 1}</span>)}
          </div>
          {SCHEDULE.crew.map(([name, ws]) => (
            <div role="row" key={name.en}>
              <span role="rowheader">{t(name)}</span>
              {ws.map((v, n) => <span role="cell" key={n} data-v={v} data-on={n === week - 1 || undefined}><i aria-hidden="true" /><span className="ks-sr">{v === 1 ? t({ en: "on site", fr: "sur le chantier", ar: "في الموقع", da: "ف الشانطي" }) : v === 2 ? t({ en: "a visit", fr: "une visite", ar: "زيارة", da: "زيارة" }) : t({ en: "not on site", fr: "absent", ar: "ليس في الموقع", da: "ماشي ف الشانطي" })}</span></span>)}
            </div>
          ))}
        </div>
        </div>
        <ul className="ks-sched-key ks-mono" aria-hidden="true">
          <li><i className="ks-sched-bar" data-pre />{t({ en: "Office and city", fr: "Bureau et mairie", ar: "المكتب والبلدية", da: "البيرو والبلدية" })}</li><li><i className="ks-sched-bar" />{t({ en: "On site", fr: "Sur le chantier", ar: "في الموقع", da: "ف الشانطي" })}</li><li><i className="ks-sched-lead" />{t({ en: "On order", fr: "En commande", ar: "قيد الطلب", da: "متطلبين" })}</li><li><i className="ks-sched-mark" />{t({ en: "Inspection or sign-off", fr: "Inspection ou validation", ar: "فحص أو توقيع", da: "مراقبة ولا سينياتور" })}</li><li><i className="ks-crew-dot" data-v="1" />{t({ en: "All week", fr: "Toute la semaine", ar: "طوال الأسبوع", da: "السيمانة كاملة" })}</li><li><i className="ks-crew-dot" data-v="2" />{t({ en: "A visit", fr: "Une visite", ar: "زيارة", da: "زيارة" })}</li>
        </ul>
      </div>

      <div className="ks-week">
        <div className="ks-week-pick" role="group" aria-label={t({ en: "Choose a week on site", fr: "Choisir une semaine de chantier", ar: "اختر أسبوعًا في الموقع", da: "ختار سيمانة ف الشانطي" })}>
          {SCHEDULE.weeks.map(([w], n) => <button key={w.en} type="button" aria-pressed={week === n + 1} onClick={() => setWeek(n + 1)}><span className="ks-mono">{weekWord}</span>{n + 1}</button>)}
        </div>
        <div className="ks-week-card" aria-live="polite">
          <p className="ks-mono ks-week-n">{t({ en: `Week ${week} of ${SCHEDULE.site}`, fr: `Semaine ${week} sur ${SCHEDULE.site}`, ar: `الأسبوع ${week} من ${SCHEDULE.site}`, da: `السيمانة ${week} من ${SCHEDULE.site}` })}</p>
          <h3>{t(title)}</h3>
          <p>{t(body)}</p>
          <dl>
            <div><dt className="ks-mono">{t({ en: "In the house", fr: "Dans la maison", ar: "في البيت", da: "ف الدار" })}</dt><dd>{onSite.join(comma)}</dd></div>
            <div><dt className="ks-mono">{t({ en: "Friday update", fr: "Point du vendredi", ar: "تقرير الجمعة", da: "التقرير ديال الجمعة" })}</dt><dd>{t(update)}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
