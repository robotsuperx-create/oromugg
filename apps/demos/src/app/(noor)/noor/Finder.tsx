"use client";
import { useEffect, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, FINDER, PERFUMES, photo } from "./data";
import { Bottle } from "./Bottle";
import { SmellFirst } from "./ui";

type Answers = (number | null)[];
const END = FINDER.length;

/** Which scent the answers point to, and how sure the perfumer would be. */
function read(answers: number[]) {
  const to = answers.map((a, q) => FINDER[q].options[a].to);
  const count = PERFUMES.map((_, i) => to.filter((t) => t === i).length);
  const best = Math.max(...count);
  // a tie is settled by the place: it is the hardest of the three to change
  const winner = count.filter((c) => c === best).length > 1 ? to[1] : count.indexOf(best);
  const others = [...new Set(to.filter((t) => t !== winner))];
  return { winner, best, others };
}

/**
 * Find your scent. One sentence with three gaps, filled the way you would answer a perfumer across
 * the counter. No score and no progress bar: the sentence writes itself, then the house answers.
 * Each question is a native radio group, so arrow keys choose and Enter moves on; a click or a tap
 * moves on by itself.
 */
export function Finder() {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<Answers>(() => FINDER.map(() => null));
  const [at, setAt] = useState(0);
  const byPointer = useRef(false);
  const moved = useRef(false);
  const group = useRef<HTMLFieldSetElement>(null);
  const result = useRef<HTMLDivElement>(null);

  const complete = answers.every((a) => a !== null);
  const showing = complete && at >= END;
  const verdict = complete ? read(answers as number[]) : null;
  const firstSaid = answers.findIndex((a) => a !== null);
  const lean = verdict ? verdict.winner
    : at < END && answers[at] !== null ? FINDER[at].options[answers[at] as number].to
    : firstSaid !== -1 ? FINDER[firstSaid].options[answers[firstSaid] as number].to
    : null;
  const tint = lean !== null ? PERFUMES[lean].liquid[0] : "#d4a853";

  // after moving on, put the keyboard where the conversation is and bring it into view if it is not
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (showing) {
      const el = result.current;
      const say = el?.parentElement?.querySelector(".nr-say");
      if (!el || !say) return;
      el.focus({ preventScroll: true });
      // keep the finished sentence above the answer when both fit; otherwise show the answer
      const r = el.getBoundingClientRect();
      const head = 96;
      const over = r.bottom + 24 - innerHeight;
      const both = r.bottom - say.getBoundingClientRect().top <= innerHeight - head - 24;
      if (over > 0) scrollBy({ top: both ? over : r.top - head, behavior });
      else if (r.top < head) scrollBy({ top: r.top - head, behavior });
    } else {
      group.current?.querySelector<HTMLInputElement>("input:checked, input")?.focus({ preventScroll: true });
      group.current?.scrollIntoView({ block: "nearest", behavior });
    }
  }, [at, showing]);

  const go = (next: number) => { moved.current = true; setAt(next); };
  const advance = (from: number, list: Answers) => {
    const later = list.findIndex((a, i) => a === null && i > from);
    const first = list.findIndex((a) => a === null);
    go(later !== -1 ? later : first !== -1 ? first : END);
  };
  const choose = (q: number, o: number) => {
    const list = answers.map((a, i) => (i === q ? o : a));
    setAnswers(list);
    if (byPointer.current) {
      byPointer.current = false;
      setTimeout(() => advance(q, list), 380);
    }
  };
  const again = () => { setAnswers(FINDER.map(() => null)); go(0); };

  const qi = Math.min(at, END - 1);
  const q = FINDER[qi];
  const said = answers[qi];
  const isLast = answers.every((a, i) => a !== null || i === qi);
  const p = verdict ? PERFUMES[verdict.winner] : null;
  const src = p ? photo(p.photo) : null;

  return (
    <section className="nr-finder" id="finder" aria-labelledby="finder-title" data-no-motion style={{ ["--tint" as string]: tint }}>
      <div className="nr-wrap nr-finder-in">
        <header className="nr-finder-head">
          <p className="nr-mono nr-eyebrow">{t({ en: "Find your scent", fr: "Trouver votre parfum", ar: "اعثر على عطرك", da: "لقا العطر ديالك" })}</p>
          <h2 id="finder-title">{t({ en: <>Three things a perfumer <em>would ask you.</em></>, fr: <>Trois questions qu’un parfumeur <em>vous poserait.</em></>, ar: <>ثلاثة أشياء <em>قد يسألك عنها العطّار.</em></>, da: <>تلاتة ديال الحوايج <em>اللي غادي يسولك عليهم العطّار.</em></> })}</h2>
          <p className="nr-muted">{t({ en: "There is no score. Answer the way you would across the counter, and change your mind as often as you like.", fr: "Il n’y a pas de score. Répondez comme vous le feriez au comptoir, et changez d’avis aussi souvent que vous voulez.", ar: "لا توجد نتيجة ولا نقاط. أجب كما تجيب عبر الكاونتر، وغيّر رأيك متى شئت.", da: "ما كايناش النقطة. جاوب كيف غادي تجاوب قدام الكونطوار، وبدّل رأيك شحال ما بغيتي." })}</p>
        </header>

        <div className="nr-finder-body">
          <p className="nr-say">
            {FINDER.map((f, i) => {
              const a = answers[i];
              return (
                <span key={f.id} className="nr-say-part">
                  {t(f.lead)}{" "}
                  <button type="button" className="nr-gap" data-filled={a !== null || undefined} data-now={(!showing && at === i) || undefined} onClick={() => go(i)} aria-label={a !== null ? t({ en: `${f.ask.en} You said: ${f.options[a].say.en}. Change it.`, fr: `${f.ask.fr} Vous avez dit : ${f.options[a].say.fr}. Modifier.`, ar: `${f.ask.ar} قلت: ${f.options[a].say.ar}. غيّره.`, da: `${f.ask.da} قلتي: ${f.options[a].say.da}. بدّلو.` }) : t(f.ask)}>
                    {a !== null ? t(f.options[a].say) : <span aria-hidden="true">&nbsp;</span>}
                  </button>
                  <span className="nr-say-punct">{i < END - 1 ? t({ en: ", ", fr: ", ", ar: "، " }) : "."}</span>
                </span>
              );
            })}
          </p>

          {!showing && (
            <fieldset ref={group} className="nr-ask" key={q.id} onKeyDown={(e) => { if (e.key === "Enter" && said !== null && (e.target as HTMLElement).tagName === "INPUT") { e.preventDefault(); advance(qi, answers); } }}>
              <legend><span className="nr-mono">{t({ en: `${String(qi + 1).padStart(2, "0")} of 03`, fr: `${String(qi + 1).padStart(2, "0")} sur 03`, ar: `${String(qi + 1).padStart(2, "0")} من 03`, da: `${String(qi + 1).padStart(2, "0")} من 03` })}</span> {t(q.ask)}</legend>
              <div className="nr-ask-opts">
                {q.options.map((o, i) => (
                  <label key={o.say.en} className="nr-opt" onPointerDown={() => { byPointer.current = true; }} style={{ ["--dot" as string]: PERFUMES[o.to].liquid[0] }}>
                    <input
                      type="radio" name={`noor-${q.id}`} checked={said === i}
                      onChange={() => choose(qi, i)}
                      onClick={() => { if (byPointer.current && said === i) { byPointer.current = false; advance(qi, answers); } }}
                    />
                    <span>{t(o.say)}</span>
                  </label>
                ))}
              </div>
              <div className="nr-ask-foot">
                <button type="button" className="nr-btn nr-btn-sm" disabled={said === null} onClick={() => advance(qi, answers)}>{isLast ? t({ en: "Hear the answer", fr: "Écouter la réponse", ar: "اسمع الجواب", da: "سمع الجواب" }) : t({ en: "Continue", fr: "Continuer", ar: "متابعة", da: "كمّل" })}</button>
                <p className="nr-mono">{t({ en: "Arrow keys choose · Enter continues", fr: "Les flèches choisissent · Entrée continue", ar: "الأسهم للاختيار · Enter للمتابعة", da: "الفلاشات باش تختار · Enter باش تكمّل" })}</p>
              </div>
            </fieldset>
          )}

          <div ref={result} className="nr-verdict" role="status" aria-live="polite" tabIndex={-1} hidden={!showing}>
            {showing && p && verdict && (
              <>
                <div className="nr-verdict-stage" style={{ ["--liq" as string]: p.liquid[0] }}>
                  {src ? <img src={src} alt={t(p.alt)} width={1200} height={1500} loading="lazy" decoding="async" /> : <Bottle p={p} uid="finder" />}
                </div>
                <div className="nr-verdict-copy">
                  <p className="nr-mono nr-verdict-kicker"><bdi dir="ltr">N° {p.no}</bdi> · {t(p.family)}</p>
                  <h3>{p.name}</h3>
                  <p className="nr-verdict-story">{t(p.story)}</p>
                  <p className="nr-verdict-why">
                    {verdict.best === 3 && t({ en: <>All three of your answers are {p.name}. That does not happen often.</>, fr: <>Vos trois réponses mènent à {p.name}. Cela n’arrive pas souvent.</>, ar: <>أجوبتك الثلاثة كلّها تقود إلى {p.name}. وهذا لا يحدث كثيرًا.</>, da: <>التلاتة ديال الأجوبة ديالك كاملين كيوصلو ل {p.name}. هادشي ما كيوقعش بزاف.</> })}
                    {verdict.best === 2 && t({ en: <>Two of your three answers are {p.name}; the third leans toward {PERFUMES[verdict.others[0]].name}. Ask to smell them side by side.</>, fr: <>Deux de vos trois réponses mènent à {p.name} ; la troisième penche vers {PERFUMES[verdict.others[0]].name}. Demandez à les sentir côte à côte.</>, ar: <>جوابان من أجوبتك الثلاثة يقودان إلى {p.name}، والثالث يميل نحو {PERFUMES[verdict.others[0]].name}. اطلب أن تشمّهما جنبًا إلى جنب.</>, da: <>جوج من التلاتة ديال الأجوبة ديالك كيوصلو ل {p.name}؛ والتالت مايل ل {PERFUMES[verdict.others[0]].name}. طلب تشمّهم بجوج حدا بعضياتهم.</> })}
                    {verdict.best === 1 && t({ en: <>Your answers point three ways. A place is the hardest of the three to change, so start where you said you wanted to go, and we will put {verdict.others.map((o) => PERFUMES[o].name).join(" and ")} on the table beside it.</>, fr: <>Vos réponses partent dans trois directions. Un lieu est le plus difficile des trois à changer : commencez donc par là où vous vouliez aller, et nous poserons {verdict.others.map((o) => PERFUMES[o].name).join(" et ")} sur la table à côté.</>, ar: <>أجوبتك تشير إلى ثلاث جهات. والمكان أصعب الثلاثة تغييرًا، فابدأ حيث قلت إنك تريد الذهاب، وسنضع {verdict.others.map((o) => PERFUMES[o].name).join(" و")} على الطاولة بجانبه.</>, da: <>الأجوبة ديالك مشاو ف تلاتة ديال الجهات. والبلاصة هي الصعيبة فيهم باش تتبدّل، إذن بدا من فين قلتي بغيتي تمشي، وحنا نحطو {verdict.others.map((o) => PERFUMES[o].name).join(" و")} فوق الطبلة حداه.</> })}
                  </p>
                  <div className="nr-row">
                    <SmellFirst scent={p.name} className="nr-btn">{t({ en: "Smell it at a consultation", fr: "Le sentir en consultation", ar: "اشتمّه في استشارة", da: "شمّو ف استشارة" })}</SmellFirst>
                    <Link className="nr-btn nr-btn-ghost" href={`${BASE}#${p.slug}`}>{t({ en: "Read about it", fr: "En savoir plus", ar: "اقرأ عنه", da: "قرا عليه" })}</Link>
                  </div>
                  <button type="button" className="nr-again" onClick={again}>{t({ en: "Begin again", fr: "Recommencer", ar: "ابدأ من جديد", da: "عاود من اللول" })}</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
