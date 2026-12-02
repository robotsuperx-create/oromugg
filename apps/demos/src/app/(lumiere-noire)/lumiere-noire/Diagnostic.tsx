"use client";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/kit/Toast";
import Link, { useI18n } from "@/kit/i18n/client";
import { useAnswers, useBag } from "./store";
import { BASE, BOOK, QUESTIONS, product, routine, type Answers, type Step } from "./data";
import { Mark } from "./ui";

const EMPTY: Answers = { aims: [] };

/**
 * Five questions, one per screen, then the routine they add up to: a morning and a night with a
 * dose for each step. The answers are kept in this browser so the result survives a reload and the
 * Salle Noire booking can refer to it.
 */
export function Diagnostic() {
  const { t, money, num } = useI18n();
  const [saved, setSaved] = useAnswers();
  const { add } = useBag();
  const toast = useToast();
  const [a, setA] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // pick up a finished diagnostic from an earlier visit
  useEffect(() => { if (saved && !moved.current) { setA(saved); setDone(true); } }, [saved]);
  useEffect(() => { if (moved.current) head.current?.focus(); }, [step, done]);

  const q = QUESTIONS[step];
  const value = (id: keyof Answers) => a[id];
  const answered = q && (q.multi ? a.aims.length > 0 : Boolean(value(q.id)));
  const go = (n: number) => { moved.current = true; setStep(n); };
  const finish = () => { moved.current = true; setSaved(a); setDone(true); };
  const restart = () => { moved.current = true; setA(EMPTY); setSaved(null); setDone(false); setStep(0); };

  if (done) {
    const r = routine(a);
    const all: Step[] = [...r.am, ...r.pm];
    const unique = all.filter((s, i) => all.findIndex((x) => x.code === s.code) === i);
    const total = unique.reduce((n, s) => n + (product(s.code)?.sizes.find((z) => z.id === s.size)?.price ?? 0), 0);
    const Ritual = ({ title, steps, when }: { title: string; steps: Step[]; when: "am" | "pm" }) => (
      <section className="ln-rt" data-when={when} aria-label={title}>
        <h3>{title}</h3>
        <ol>
          {steps.map((s, i) => {
            const p = product(s.code)!;
            return (
              <li key={`${s.code}-${i}`}>
                <span className="ln-rt-n" aria-hidden="true">{num(i + 1)}</span>
                <div>
                  <p className="ln-rt-name"><bdi dir="ltr">{p.name}</bdi> <span>{t(p.kind)}</span></p>
                  <p>{t(s.how)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    );
    return (
      <div className="ln-diag-result">
        <p className="ln-diag-profile"><Mark size={18} /> {r.profile.map((x) => t(x)).join(t({ en: ", ", fr: ", ", ar: "، ", da: "، " }))}</p>
        <h2 ref={head} tabIndex={-1} className="ln-h2">{t({ en: "Your routine, written down.", fr: "Votre routine, par écrit.", ar: "روتينك، مكتوبًا.", da: "الروتين ديالك، مكتوب." })}</h2>
        <div className="ln-rt-pair">
          <Ritual when="am" title={t({ en: "Morning", fr: "Matin", ar: "الصباح", da: "الصباح" })} steps={r.am} />
          <Ritual when="pm" title={t({ en: "Night", fr: "Soir", ar: "الليل", da: "الليل" })} steps={r.pm} />
        </div>
        {r.notes.length > 0 && (
          <ul className="ln-diag-notes" aria-label={t({ en: "Notes for your skin", fr: "Notes pour votre peau", ar: "ملاحظات لبشرتك", da: "ملاحظات للبشرة ديالك" })}>
            {r.notes.map((n, i) => <li key={i}>{t(n)}</li>)}
          </ul>
        )}
        <div className="ln-diag-buy">
          <p>
            {t({ en: "Everything in it", fr: "Tout ce qu’elle contient", ar: "كل ما فيه", da: "كلشي فيه" })}: {unique.map((s) => product(s.code)!.name).join(" + ")}
            <b>{money(total, "EUR", { maximumFractionDigits: 0 })}</b>
          </p>
          <div className="ln-row">
            <button type="button" className="ln-btn" onClick={() => { unique.forEach((s) => add({ code: s.code, size: s.size })); toast.show(t({ en: "Your routine is in the bag", fr: "Votre routine est dans le panier", ar: "روتينك في السلة", da: "الروتين ديالك فالسلة" })); }}>
              {t({ en: "Add the routine to my bag", fr: "Ajouter la routine au panier", ar: "أضف الروتين إلى سلّتي", da: "زيد الروتين للسلة ديالي" })}
            </button>
            <Link className="ln-btn ln-btn-line" href={`${BASE}/contact#book`}>{t(BOOK)}</Link>
            <button type="button" className="ln-link" onClick={restart}>{t({ en: "Start again", fr: "Recommencer", ar: "ابدأ من جديد", da: "عاود من اللول" })}</button>
          </div>
          <p className="ln-fine">{t({
            en: "This is a guide to our four objects, not a medical opinion. For a skin condition, see a dermatologist.",
            fr: "Ceci est un guide pour nos quatre objets, pas un avis médical. Pour une affection de la peau, consultez un dermatologue.",
            ar: "هذا دليل لقطعنا الأربع، وليس رأيًا طبيًا. لأيّ مشكلة جلدية، راجع طبيب جلدية.",
            da: "هادا غير دليل للربعة ديال القطع ديالنا، ماشي رأي طبي. إلا عندك شي مشكل فالجلد، شوف طبيب الجلد.",
          })}</p>
        </div>
        {toast.node}
      </div>
    );
  }

  return (
    <form className="ln-diag" onSubmit={(e) => { e.preventDefault(); if (!answered) return; if (step < QUESTIONS.length - 1) go(step + 1); else finish(); }}>
      <div className="ln-diag-meter" aria-hidden="true">
        {QUESTIONS.map((x, i) => <i key={x.id} data-on={i <= step || undefined} />)}
      </div>
      <fieldset key={q.id}>
        <legend>
          <span className="ln-diag-count">{t({ en: `Question ${step + 1} of ${QUESTIONS.length}`, fr: `Question ${step + 1} sur ${QUESTIONS.length}`, ar: `السؤال ${step + 1} من ${QUESTIONS.length}`, da: `السؤال ${step + 1} من ${QUESTIONS.length}` })}</span>
          <span ref={head} tabIndex={-1} className="ln-diag-ask">{t(q.ask)}</span>
          {q.hint && <span className="ln-diag-hint">{t(q.hint)}</span>}
        </legend>
        <div className="ln-opts">
          {q.options.map((o) => {
            const on = q.multi ? a.aims.includes(o.id) : value(q.id) === o.id;
            const full = Boolean(q.multi && !on && a.aims.length >= q.multi);
            return (
              <label key={o.id} className="ln-opt" data-on={on || undefined} data-off={full || undefined}>
                <input
                  type={q.multi ? "checkbox" : "radio"}
                  name={q.id}
                  value={o.id}
                  checked={on}
                  disabled={full}
                  onChange={() => setA((x) => q.multi
                    ? { ...x, aims: on ? x.aims.filter((y) => y !== o.id) : [...x.aims, o.id] }
                    : { ...x, [q.id]: o.id })}
                />
                <span>{t(o.say)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="ln-diag-nav">
        {step > 0 && <button type="button" className="ln-link" onClick={() => go(step - 1)}>{t({ en: "Back", fr: "Retour", ar: "رجوع", da: "رجع" })}</button>}
        <button type="submit" className="ln-btn" disabled={!answered}>
          {step < QUESTIONS.length - 1 ? t({ en: "Next question", fr: "Question suivante", ar: "السؤال التالي", da: "السؤال الجاي" }) : t({ en: "Write my routine", fr: "Écrire ma routine", ar: "اكتب روتيني", da: "كتب الروتين ديالي" })}
        </button>
      </div>
    </form>
  );
}
