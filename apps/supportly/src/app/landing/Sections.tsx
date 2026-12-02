"use client";
import { useI18n } from "@orom/saas-kit";
import { useId, useState } from "react";
import { C, PL } from "@/lib/copy";
import { Avatar, ChannelGlyph, IconCheck, IconFile, IconHand, IconLayers, IconSpark, IconUsers, IconClock, IconGauge } from "@/lib/icons";
import { ARTICLE_TITLES, L, SCENARIOS, THRESHOLD_QS } from "./copy";

/* ------------------------------------------------------------------ how it works */
export function HowItWorks() {
  const { tx, num, plural } = useI18n();
  const ship = SCENARIOS[0];
  const rows = [
    { t: ARTICLE_TITLES.ship, n: 5 }, { t: ARTICLE_TITLES.ret, n: 4 }, { t: ARTICLE_TITLES.batt, n: 5 }, { t: ARTICLE_TITLES.size, n: 5 },
  ];
  return (
    <ol className="how">
      <li className="how-step">
        <div className="how-text">
          <p className="how-n">{tx(L.step, { n: 1 })}</p>
          <h3>{tx(L.s1)}</h3>
          <p>{tx(L.s1b)}</p>
        </div>
        <div className="how-ui how-kb" aria-hidden>
          <p className="how-ui-bar"><IconFile size={14} />{tx(C.knowledge)}</p>
          <ul>
            {rows.map((r) => (
              <li key={r.t.en}><span>{tx(r.t)}</span><small>{plural(r.n, PL.passages)}</small><em>{tx(L.indexed)}</em></li>
            ))}
            <li data-new><span>{tx(L.newArticle)}</span><small><i className="how-dots"><b /><b /><b /></i></small><em>{tx(L.indexing)}</em></li>
          </ul>
        </div>
      </li>
      <li className="how-step">
        <div className="how-text">
          <p className="how-n">{tx(L.step, { n: 2 })}</p>
          <h3>{tx(L.s2)}</h3>
          <p>{tx(L.s2b)}</p>
        </div>
        <div className="how-ui how-cite" aria-hidden>
          <p className="how-bubble">
            {ship.answer!.slice(1).map((a) => <span key={a.ref}>{tx(a.text)}<b className="hd-ref hd-ref-static">{num(a.ref! - 1)}</b> </span>)}
          </p>
          <div className="how-passages">
            <p><b className="hd-ref hd-ref-static">1</b>{tx(ship.article!.passages[1])}</p>
            <p><b className="hd-ref hd-ref-static">2</b>{tx(ship.article!.passages[2])}</p>
          </div>
        </div>
      </li>
      <li className="how-step">
        <div className="how-text">
          <p className="how-n">{tx(L.step, { n: 3 })}</p>
          <h3>{tx(L.s3)}</h3>
          <p>{tx(L.s3b)}</p>
        </div>
        <div className="how-ui how-inbox" aria-hidden>
          <div className="how-row" data-prio="urgent">
            <Avatar name="Lukas Weber" channel="widget" size={30} />
            <span className="how-row-main">
              <span className="how-row-top"><strong dir="ltr">Lukas Weber</strong><time>{tx(L.waitingFor, { n: 18 })}</time></span>
              <span className="how-row-msg">{tx(L.lukas)}</span>
              <span className="how-tags"><em className="tag tag-red">{tx(C.pr_urgent)}</em><em className="tag">{tx(C.st_needs_human)}</em></span>
            </span>
          </div>
          <div className="how-draft">
            <p className="how-draft-head"><IconSpark size={13} />{tx(L.suggested)}<span>{tx(L.fromArticle, { title: tx(ARTICLE_TITLES.ret) })}</span></p>
            <p>{tx(L.lukasDraft)}</p>
            <span className="how-draft-btn">{tx(L.useDraft)}</span>
          </div>
        </div>
      </li>
    </ol>
  );
}

/* ------------------------------------------------------------------ hand-off rules */
export function HandoffRules() {
  const { tx, num } = useI18n();
  const id = useId();
  const [level, setLevel] = useState(80);
  const answered = THRESHOLD_QS.filter((q) => q.score * 100 >= level).length;
  const rules = [
    { icon: <IconGauge size={18} />, t: L.r1, b: L.r1b },
    { icon: <IconHand size={18} />, t: L.r2, b: L.r2b },
    { icon: <IconUsers size={18} />, t: L.r3, b: L.r3b },
    { icon: <IconClock size={18} />, t: L.r4, b: L.r4b },
  ];
  return (
    <div className="ho">
      <ul className="ho-rules">
        {rules.map((r) => (
          <li key={r.t.en}>
            <span className="ho-ic" aria-hidden>{r.icon}</span>
            <span><strong>{tx(r.t)}</strong><span>{tx(r.b)}</span></span>
          </li>
        ))}
      </ul>
      <div className="ho-demo">
        <div className="ho-demo-head">
          <label htmlFor={`${id}-lvl`}>{tx(C.handoffLevel)}</label>
          <output htmlFor={`${id}-lvl`} dir="ltr">{num(level)}%</output>
        </div>
        <input id={`${id}-lvl`} type="range" min={70} max={92} step={1} value={level} onChange={(e) => setLevel(Number(e.target.value))} className="ho-range"
          style={{ ["--p" as string]: `${((level - 70) / 22) * 100}%` }} aria-describedby={`${id}-hint`} />
        <p className="ho-hint" id={`${id}-hint`}>{tx(L.tHint)}</p>
        <ul className="ho-qs" aria-live="polite">
          {THRESHOLD_QS.map((q) => {
            const ok = q.score * 100 >= level;
            return (
              <li key={q.q.en} data-ok={ok || undefined}>
                <span className="ho-q">{tx(q.q)}</span>
                <span className="ho-score" dir="ltr">{num(Math.round(q.score * 100))}%</span>
                <span className="ho-to">{ok ? <><IconCheck size={14} />{tx(L.tAnswers)}</> : <><IconHand size={14} />{tx(L.tTeam)}</>}</span>
              </li>
            );
          })}
        </ul>
        <p className="ho-sum">{tx(L.tSummary, { a: answered, n: THRESHOLD_QS.length, b: THRESHOLD_QS.length - answered })}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ channels */
export function Channels() {
  const { tx } = useI18n();
  const items = [
    { c: "widget" as const, t: L.chWeb, b: L.chWebB, p: L.chWebP, live: true },
    { c: "email" as const, t: L.chMail, b: L.chMailB, p: L.chMailP, live: true },
    { c: "whatsapp" as const, t: L.chWa, b: L.chWaB, p: L.chWaP, live: false },
  ];
  return (
    <div className="chn">
      <ul className="chn-list">
        {items.map((i) => (
          <li key={i.c} data-planned={!i.live || undefined}>
            <span className="chn-glyph" aria-hidden><ChannelGlyph c={i.c} size={20} /></span>
            <h3>{tx(i.t)}</h3>
            <p>{tx(i.b)}</p>
            <span className="chn-plan">{tx(i.p)}</span>
          </li>
        ))}
      </ul>
      <div className="chn-inbox" aria-hidden>
        <p className="chn-inbox-head"><IconLayers size={14} />{tx(L.oneInbox)}</p>
        <div className="chn-rows">
          <span><Avatar name="Chloé Martin" channel="widget" size={26} /><b dir="ltr">Chloé Martin</b><em className="tag tag-ai">{tx(C.byAi)}</em></span>
          <span><Avatar name="Tom Becker" channel="email" size={26} /><b dir="ltr">Tom Becker</b><em className="tag tag-ai">{tx(C.byAi)}</em></span>
          <span><Avatar name="Sofia Romano" channel="email" size={26} /><b dir="ltr">Sofia Romano</b><em className="tag">{tx(C.st_human)}</em></span>
        </div>
      </div>
    </div>
  );
}
