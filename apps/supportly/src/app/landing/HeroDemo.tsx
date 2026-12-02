"use client";
/**
 * The landing page's signature: a small website chat for a fictional shop where a visitor's question
 * gets an answer whose sentences are numbered against the help-article passages they came from, with
 * the match score against the hand-off level and, when it is not sure, the hand-off to a person.
 * Scripted on the client (no backend call), and it says so under the stage.
 */
import { useI18n } from "@orom/saas-kit";
import { useCallback, useEffect, useRef, useState } from "react";
import { Confidence } from "@/lib/Confidence";
import { C } from "@/lib/copy";
import { Avatar, IconFile, IconHand, IconSend, IconSpark, Mark } from "@/lib/icons";
import { ARTICLE_TITLES, L, PERSON, SCENARIOS, type Scenario } from "./copy";

type Phase = "idle" | "search" | "answer" | "thanks" | "resolved" | "handoff" | "handed" | "joined" | "agent";
type Run = { key: number; s: Scenario; text: string | null };
const THRESHOLD = 0.8;
const ORDER: Phase[] = ["idle", "search", "answer", "thanks", "resolved", "handoff", "handed", "joined", "agent"];
const after = (p: Phase, q: Phase) => ORDER.indexOf(p) >= ORDER.indexOf(q);

/** A typed question goes to the scenario sharing a key word, to a person if asked, or is handed off as unknown. */
function route(text: string): Scenario {
  const t = text.toLowerCase();
  if (PERSON.test(t)) {
    return { id: "person", q: { en: text, fr: text, ar: text, da: text }, confidence: 0.55, handoff: "asked", keys: [],
      retrieval: [{ title: ARTICLE_TITLES.order, score: 0.55 }, { title: ARTICLE_TITLES.ship, score: 0.5 }, { title: ARTICLE_TITLES.pay, score: 0.44 }] };
  }
  let best: Scenario | null = null, hits = 0;
  for (const s of SCENARIOS) {
    const n = s.keys.filter((k) => t.includes(k)).length;
    if (n > hits) { best = s; hits = n; }
  }
  if (best && best.id !== "discount") return best;
  return { ...SCENARIOS[3], id: "unknown", retrieval: [{ title: ARTICLE_TITLES.pay, score: 0.52 }, { title: ARTICLE_TITLES.ret, score: 0.48 }, { title: ARTICLE_TITLES.size, score: 0.43 }], confidence: 0.52, agent: undefined };
}

export function HeroDemo() {
  const { tx, num } = useI18n();
  const [run, setRun] = useState<Run | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const [text, setText] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const chat = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const play = useCallback((s: Scenario, typed: string | null = null) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, f: () => void) => { timers.current.push(setTimeout(f, ms)); };
    setRun((r) => ({ key: (r?.key ?? 0) + 1, s, text: typed }));
    setFocus(null);
    const n = s.answer?.length ?? 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(n);
      setPhase(s.handoff ? "agent" : "resolved");
      return;
    }
    setShown(0);
    setPhase("search");
    if (s.handoff) {
      at(1500, () => setPhase("handoff"));
      at(2600, () => setPhase("handed"));
      at(3500, () => setPhase("joined"));
      at(4700, () => setPhase("agent"));
      return;
    }
    at(1400, () => { setPhase("answer"); setShown(1); });
    for (let i = 2; i <= n; i++) at(1400 + (i - 1) * 750, () => setShown(i));
    const end = 1400 + (n - 1) * 750;
    at(end + 1300, () => setPhase("thanks"));
    at(end + 2000, () => setPhase("resolved"));
  }, []);

  // play the first question once the page is ready, then wait for the visitor
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const list = timers.current;
    const id = setTimeout(() => play(SCENARIOS[0]), 700);
    return () => { clearTimeout(id); list.forEach(clearTimeout); timers.current.forEach(clearTimeout); started.current = false; };
  }, [play]);

  useEffect(() => {
    const el = chat.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [phase, shown, run?.key]);

  const s = run?.s;
  const question = run ? (run.text ?? tx(run.s.q)) : "";
  const answered = !!s && !s.handoff && after(phase, "answer");
  const refsShown = new Set((s?.answer ?? []).slice(0, shown).map((a) => a.ref).filter((r): r is number => r != null));
  const decision = !s || phase === "idle" ? null
    : phase === "search" ? { tone: "wait", label: tx(L.dSearching) }
    : s.handoff ? { tone: "team", label: tx(L.dHanded), reason: tx(s.handoff === "asked" ? L.rAsked : L.rBelow) }
    : after(phase, "resolved") ? { tone: "ai", label: tx(C.byAi) }
    : { tone: "answer", label: tx(L.dAnswered) };

  function ask(e: React.FormEvent) {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    setText("");
    play(route(q), q);
  }

  return (
    <div className="hd" aria-label={tx(L.stage)} role="group">
      {/* ---------------- the customer's view: a website chat ---------------- */}
      <section className="hd-chat" aria-label={tx(C.ch_widget)}>
        <header className="hd-chat-head">
          <span className="hd-shop" aria-hidden>LB</span>
          <div>
            <strong dir="ltr">Lumen Bikes</strong>
            <span><b dir="ltr">Lumi</b> · {tx(L.botRole)} · {tx(L.replies)}</span>
          </div>
        </header>
        <div className="hd-msgs" ref={chat} aria-live="polite">
          {run && (
            <div key={run.key} className="hd-thread">
              <p className="hd-b hd-me">{question}</p>
              {phase === "search" && (
                <p className="hd-b hd-bot hd-typing"><span className="hd-dots" aria-hidden><i /><i /><i /></span>{tx(L.searching)}</p>
              )}
              {answered && (
                <div className="hd-b hd-bot">
                  {s!.answer!.slice(0, shown).map((a, i) => (
                    <span key={i} className="hd-sent" data-ref={a.ref ?? undefined} data-on={a.ref != null && focus === a.ref ? "" : undefined}
                      onMouseEnter={() => a.ref != null && setFocus(a.ref)} onMouseLeave={() => setFocus(null)}>
                      {tx(a.text)}
                      {a.ref != null && (
                        <button type="button" className="hd-ref" aria-label={tx(L.sourceOf, { n: a.ref })} aria-pressed={focus === a.ref}
                          onFocus={() => setFocus(a.ref)} onBlur={() => setFocus(null)} onClick={() => setFocus((f) => (f === a.ref ? null : a.ref))}>{num(a.ref)}</button>
                      )}{" "}
                    </span>
                  ))}
                </div>
              )}
              {s && !s.handoff && after(phase, "thanks") && <p className="hd-b hd-me">{tx(L.thanks)}</p>}
              {s?.handoff && after(phase, "handoff") && <p className="hd-b hd-bot">{tx(s.handoff === "asked" ? L.askedReply : L.lowReply)}</p>}
              {s?.handoff && after(phase, "handed") && <p className="hd-sys"><IconHand size={14} />{tx(L.handed)}</p>}
              {s?.handoff && after(phase, "joined") && <p className="hd-sys">{tx(L.joined)}</p>}
              {s?.handoff && after(phase, "agent") && (
                <div className="hd-b hd-agent"><Avatar name="Maya" size={20} /><span>{tx(s.agent ?? L.agentHello)}</span></div>
              )}
            </div>
          )}
        </div>
        <div className="hd-ask">
          <p className="hd-ask-label" id="hd-try">{tx(L.tryQ)}</p>
          <div className="hd-chips" role="group" aria-labelledby="hd-try">
            {SCENARIOS.map((x) => (
              <button key={x.id} type="button" aria-pressed={run?.s.id === x.id && !run.text} onClick={() => play(x)}>{tx(x.q)}</button>
            ))}
          </div>
          <form className="hd-input" onSubmit={ask}>
            <label className="sr-only" htmlFor="hd-q">{tx(L.yourQuestion)}</label>
            <input id="hd-q" value={text} onChange={(e) => setText(e.target.value)} placeholder={tx(L.placeholder)} maxLength={160} autoComplete="off" />
            <button type="submit" aria-label={tx(L.send)} disabled={!text.trim()}><IconSend size={16} className="k-flip" /></button>
          </form>
        </div>
      </section>

      {/* ---------------- what Supportly checked ---------------- */}
      <section className="hd-ev" aria-label={tx(L.checked)}>
        <header className="hd-ev-head">
          <span className="hd-ev-title"><Mark size={18} />{tx(L.checked)}</span>
          {decision && (
            <span className="hd-decision" data-tone={decision.tone} aria-live="polite">
              {decision.tone === "ai" ? <IconSpark size={14} /> : decision.tone === "team" ? <IconHand size={14} /> : <i className="hd-pulse" aria-hidden />}
              {decision.label}
            </span>
          )}
        </header>

        <div className="hd-src">
          {!s || phase === "idle" ? (
            <p className="hd-src-empty">{tx(L.waitingSource)}</p>
          ) : s.article ? (
            <>
              <p className="hd-path"><IconFile size={15} /><span>{tx(L.helpCenter)}</span><span aria-hidden>/</span><strong>{tx(s.article.title)}</strong></p>
              <div className="hd-doc">
                {s.article.passages.map((p, i) => {
                  const ref = i + 1;
                  const lit = answered && refsShown.has(ref);
                  return (
                    <p key={i} data-lit={lit || undefined} data-on={lit && focus === ref ? "" : undefined}
                      onMouseEnter={() => lit && setFocus(ref)} onMouseLeave={() => setFocus(null)}>
                      {lit && <span className="hd-ref hd-ref-static" aria-hidden>{num(ref)}</span>}
                      {tx(p)}
                    </p>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="hd-none">
              <IconHand size={18} />
              <p>{phase === "search" ? tx(L.searching) : tx(s.handoff === "asked" ? L.askedPerson : L.noPassage)}</p>
            </div>
          )}
        </div>

        <div className="hd-ev-foot">
          <div className="hd-meter">
            <p className="hd-k">{tx(C.confidence)}</p>
            {s && phase !== "search" && phase !== "idle"
              ? <Confidence value={s.confidence} threshold={THRESHOLD} size="lg" />
              : <span className="hd-meter-wait" aria-hidden><span /></span>}
            <p className="hd-thr"><i aria-hidden />{tx(C.handoffLevel)} <b dir="ltr">{num(80)}%</b></p>
          </div>
          <div className="hd-search">
            <p className="hd-k">{tx(L.searched)}</p>
            <ol>
              {(s?.retrieval ?? SCENARIOS[0].retrieval).map((r, i) => {
                const ready = !!s && phase !== "search" && phase !== "idle";
                const used = ready && !s!.handoff && i === 0;
                return (
                  <li key={i} data-used={used || undefined} data-ready={ready || undefined}>
                    <span className="hd-search-t">{tx(r.title)}</span>
                    <span className="hd-bar" aria-hidden><span style={{ width: ready ? `${Math.max(4, ((r.score - 0.4) / 0.6) * 100)}%` : "0%" }} /></span>
                    <span className="hd-n">{ready ? `${num(Math.round(r.score * 100))}%` : "—"}</span>
                    {used && <span className="hd-cited">{tx(L.cited)}</span>}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
