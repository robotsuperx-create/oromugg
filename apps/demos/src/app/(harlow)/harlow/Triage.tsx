"use client";
import { useEffect, useId, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { AREAS, BASE, INSIGHTS, SITUATIONS, VERDICTS, lawyerById } from "./data";
import { Monogram } from "./ui";

/**
 * "Do you need a lawyer?" Pick an area, then the line closest to your situation, and read the answer we would
 * give on the phone: whether a lawyer is usually needed, the fixed fee, the time, and a step that costs nothing.
 * `only` pins it to one practice area. A link to #ask-<area>-<situation> opens that answer.
 */
export function Triage({ only }: { only?: string }) {
  const { t } = useI18n();
  const uid = useId();
  const start = only ?? "property";
  const [area, setArea] = useState(start);
  const [key, setKey] = useState(SITUATIONS[start][0].key);

  useEffect(() => {
    const read = () => {
      const m = window.location.hash.match(/^#ask-([a-z]+)-([a-z]+)$/);
      if (!m || (only && m[1] !== only) || !SITUATIONS[m[1]]?.some((x) => x.key === m[2])) return;
      setArea(m[1]);
      setKey(m[2]);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [only]);

  const list = SITUATIONS[area];
  const s = list.find((x) => x.key === key) ?? list[0];
  const a = AREAS.find((x) => x.id === area)!;
  const lawyer = lawyerById(a.lead)!;
  const guide = s.guide ? INSIGHTS.find((p) => p.slug === s.guide) : undefined;
  const v = VERDICTS[s.verdict];
  const she = lawyer.id !== "price";

  return (
    <div className="hp-tri" data-no-motion data-only={only ? "" : undefined}>
      {(only ? [only] : Object.keys(SITUATIONS)).flatMap((id) => SITUATIONS[id].map((x) => <span key={`${id}-${x.key}`} id={`ask-${id}-${x.key}`} className="hp-tri-anchor" />))}
      {!only && (
        <fieldset className="hp-tri-areas">
          <legend><b>1</b> {t({ en: "The area", fr: "Le domaine", ar: "المجال", da: "المجال" })}</legend>
          <div>
            {AREAS.map((x) => (
              <label key={x.id}>
                <input type="radio" name={`${uid}a`} checked={area === x.id} onChange={() => { setArea(x.id); setKey(SITUATIONS[x.id][0].key); }} />
                <i aria-hidden="true">{x.numeral}</i>
                <span>{t(x.name)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset className="hp-tri-sits">
        <legend><b>{only ? 1 : 2}</b> {t({ en: "What is happening", fr: "Ce qui se passe", ar: "ما الذي يحدث", da: "شنو واقع" })}</legend>
        <div>
          {list.map((x) => (
            <label key={x.key}>
              <input type="radio" name={`${uid}s`} checked={s.key === x.key} onChange={() => setKey(x.key)} />
              <span>{t(x.label)}</span>
              <em data-v={x.verdict}>{t(VERDICTS[x.verdict].tag)}</em>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="hp-tri-answer" data-v={s.verdict} aria-live="polite">
        <div className="hp-tri-main">
          <p className="hp-tri-legend"><b>{only ? 2 : 3}</b> {t({ en: "Our plain answer", fr: "Notre réponse franche", ar: "جوابنا الصريح", da: "الجواب ديالنا بالواضح" })}</p>
          <div key={`${area}-${s.key}`} className="hp-tri-body">
            <p className="hp-tri-verdict">{t(v.line)}</p>
            <p className="hp-tri-text">{t(s.answer)}</p>
            <dl>
              <div><dt>{t({ en: "What it costs here", fr: "Ce que cela coûte ici", ar: "التكلفة لدينا", da: "شحال كيكلف عندنا" })}</dt><dd>{t(s.cost)}</dd></div>
              <div><dt>{t({ en: "How long", fr: "Combien de temps", ar: "المدة", da: "شحال ديال الوقت" })}</dt><dd>{t(s.time)}</dd></div>
            </dl>
            <p className="hp-tri-who"><Monogram l={lawyer} size={44} /><span>{t({ en: <><b>{lawyer.name}</b> reads {a.name.en.toLowerCase()} questions and answers them personally.</>, fr: <><b>{lawyer.name}</b> lit les questions de {a.law.fr.toLowerCase()} et y répond personnellement.</>, ar: <><b>{lawyer.name}</b> {she ? "تقرأ" : "يقرأ"} أسئلة {a.law.ar} {she ? "وتجيب" : "ويجيب"} عنها شخصيًا.</>, da: <><b>{lawyer.name}</b> {she ? "كتقرا" : "كيقرا"} الأسئلة ديال {a.law.da} {she ? "وكتجاوب عليها بنفسها" : "وكيجاوب عليها بنفسو"}.</> })}</span></p>
            <div className="hp-tri-cta">
              <Link className="hp-btn" href={`${BASE}/start?area=${area}&situation=${s.key}`}>{s.verdict === "no" ? t({ en: `Ask ${lawyer.first} anyway`, fr: `Demander quand même à ${lawyer.first}`, ar: `اسأل ${lawyer.first} على أي حال`, da: `سول ${lawyer.first} واخا هكاك` }) : t({ en: `Send this to ${lawyer.first}`, fr: `Envoyer à ${lawyer.first}`, ar: `أرسل هذا إلى ${lawyer.first}`, da: `صيفط هادشي ل${lawyer.first}` })}</Link>
              {guide && <Link className="hp-link" href={`${BASE}/insights/${guide.slug}`}>{t({ en: `Read the ${guide.mins}-minute guide →`, fr: `Lire le guide (${guide.mins} min) →`, ar: `اقرأ الدليل (${guide.mins} دقائق) ←`, da: `قرا الدليل (${guide.mins} دقايق) ←` })}</Link>}
            </div>
            <p className="hp-tri-small">{t({ en: "General information about Massachusetts law, not advice on your facts. Describing your situation and our first reply cost nothing.", fr: "Information générale sur le droit du Massachusetts, et non un conseil sur votre cas. Décrire votre situation et recevoir notre première réponse ne coûtent rien.", ar: "معلومات عامة عن قانون ماساتشوستس، وليست استشارة بشأن وقائعك. وصف وضعك وردّنا الأول لا يكلّفانك شيئًا.", da: "معلومات عامة على قانون ماساتشوستس، ماشي استشارة على الحالة ديالك. الشرح ديال الحالة ديالك والجواب اللول ديالنا ما كيكلفوك والو." })}</p>
          </div>
        </div>
        <div className="hp-tri-free">
          <p className="hp-tri-free-h"><i className="hp-tick" aria-hidden="true" />{t({ en: "Free first step, today", fr: "Première étape gratuite, dès aujourd’hui", ar: "خطوة أولى مجانية، اليوم", da: "أول خطوة فابور، ليوم" })}</p>
          <p key={`${area}-${s.key}`} className="hp-tri-free-t">{t(s.free)}</p>
        </div>
      </div>
    </div>
  );
}
