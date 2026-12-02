"use client";
import { Button, callFunction, PageHead, useI18n, useToast } from "@orom/saas-kit";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Confidence, meterPos } from "@/lib/Confidence";
import { C } from "@/lib/copy";
import { db, useWorkspace, type Doc } from "@/lib/data";
import { IconCheck, IconFile, IconHand, IconSend, IconSpark } from "@/lib/icons";
import { alignReply } from "@/lib/insight";

type Answer = {
  reply: string | null; handoff: boolean; mode: "ai" | "extractive" | "handoff" | "limit"; confidence: number;
  sources: { document_id: string; title: string; similarity: number }[];
  retrieval?: { id: number; title: string; similarity: number }[]; latency_ms?: number;
};
type Turn = { id: number; role: "customer" | "bot"; text: string; answer?: Answer };

/** Questions a customer of the ready-made e-bike shop would ask; they match its English help articles. */
const SUGGESTIONS = [
  "How long does delivery to the UK take?",
  "Can I take the battery on a plane?",
  "I'm 185 cm, which Trail size fits me?",
  "Do you sell skateboards?",
  "I want to talk to a real person",
];

const P = {
  sub: { en: "Ask what a customer would ask. You see the reply exactly as they would, and next to it what the assistant checked.", fr: "Posez la question d’un client. Vous voyez la réponse telle qu’il la verrait, et à côté ce que l’assistant a vérifié.", ar: "اسأل ما قد يسأله عميل. سترى الرد كما سيراه تمامًا، وبجانبه ما تحقّق منه المساعد.", da: "سوّل بحال شي كليان. غادي تشوف الجواب كيف غادي يشوفو هو، وحداه شنو اللي تأكد منو المساعد." },
  newChat: { en: "Start a new chat", fr: "Nouvelle conversation", ar: "ابدأ محادثة جديدة", da: "بدا شات جديد" },
  preview: { en: "Chat preview", fr: "Aperçu du chat", ar: "معاينة الدردشة", da: "معاينة الشات" },
  tryQ: { en: "Try a customer question", fr: "Essayez une question client", ar: "جرّب سؤال عميل", da: "جرّب سؤال ديال كليان" },
  langNote: { en: "Matches work best in the language your articles are written in.", fr: "La correspondance marche le mieux dans la langue de vos articles.", ar: "تكون المطابقة أفضل بلغة مقالاتك.", da: "التطابق كيكون مزيان كثر بنفس اللغة ديال المقالات ديالك." },
  yourMessage: { en: "Your message", fr: "Votre message", ar: "رسالتك", da: "الميساج ديالك" },
  ph: { en: "Type a customer question", fr: "Tapez une question de client", ar: "اكتب سؤال عميل", da: "كتب سؤال ديال كليان" },
  send: { en: "Send", fr: "Envoyer", ar: "إرسال", da: "صيفط" },
  typing: { en: "Assistant is typing", fr: "L’assistant écrit", ar: "المساعد يكتب", da: "المساعد كيكتب" },
  handed: { en: "This chat is now waiting for a teammate.", fr: "Ce chat attend maintenant un membre de l’équipe.", ar: "هذه المحادثة الآن بانتظار أحد أعضاء الفريق.", da: "هاد الشات دابا كيتسنى واحد من الفريق." },
  handedLink: { en: "Reply to it from the inbox", fr: "Y répondre depuis la boîte de réception", ar: "رد عليها من صندوق الوارد", da: "جاوب عليه من البواط" },
  why: { en: "Why this answer", fr: "Pourquoi cette réponse", ar: "لماذا هذه الإجابة", da: "علاش هاد الجواب" },
  idle: { en: "Send a question to see which articles were searched, how closely they matched, and why the assistant answered or handed off.", fr: "Envoyez une question pour voir quels articles ont été consultés, à quel point ils correspondent, et pourquoi l’assistant a répondu ou passé la main.", ar: "أرسل سؤالًا لترى المقالات التي بُحث فيها، ومدى تطابقها، ولماذا أجاب المساعد أو حوّل المحادثة.", da: "صيفط شي سؤال باش تشوف شمن مقالات تقلّبات، شحال متطابقين، وعلاش المساعد جاوب ولا دوّز للفريق." },
  bestMatch: { en: "Best match", fr: "Meilleure correspondance", ar: "أفضل تطابق", da: "أحسن تطابق" },
  limit: { en: "This month’s AI answers on your plan are used up, so every new question goes to a teammate. {link} to raise the limit.", fr: "Les réponses IA du mois sont épuisées pour votre offre : chaque nouvelle question va à l’équipe. {link} pour relever la limite.", ar: "نفدت إجابات الذكاء الاصطناعي لهذا الشهر في خطتك، لذا يذهب كل سؤال جديد إلى أحد الفريق. {link} لرفع الحد.", da: "الأجوبة ديال الذكاء الاصطناعي ديال هاد الشهر سالاو فالباقة ديالك، إذن كل سؤال جديد كيمشي لواحد من الفريق. {link} باش تطلّع الحد." },
  changePlan: { en: "Change plan", fr: "Changer d’offre", ar: "غيّر الخطة", da: "بدّل الباقة" },
  below: { en: "Below your hand-off level of {p}, so the assistant did not guess.", fr: "Sous votre seuil de relais de {p} : l’assistant n’a pas deviné.", ar: "أقل من حدّ التحويل لديك ({p})، لذا لم يخمّن المساعد.", da: "تحت حدّ التحويل ديالك ({p})، إذن المساعد ما خمّنش." },
  asked: { en: "The customer asked for a person, so the assistant stepped aside.", fr: "Le client a demandé une personne : l’assistant s’est effacé.", ar: "طلب العميل التحدث إلى شخص، فتنحّى المساعد.", da: "الكليان طلب يهضر مع بنادم، إذن المساعد بعّد." },
  above: { en: "Above your hand-off level of {p}, so the assistant answered.", fr: "Au-dessus de votre seuil de relais de {p} : l’assistant a répondu.", ar: "أعلى من حدّ التحويل لديك ({p})، لذا أجاب المساعد.", da: "فوق حدّ التحويل ديالك ({p})، إذن المساعد جاوب." },
  traced: { en: "Answer, traced to its source", fr: "La réponse, reliée à sa source", ar: "الإجابة مرتبطة بمصدرها", da: "الجواب مربوط بالمصدر ديالو" },
  tracedNote: { en: "{a} of {n} sentences found in “{title}”", fr: "{a} phrases sur {n} retrouvées dans « {title} »", ar: "عُثر على {a} من {n} جمل في «{title}»", da: "لقينا {a} من {n} جمل ف «{title}»" },
  searched: { en: "Passages searched", fr: "Passages consultés", ar: "المقاطع التي بُحث فيها", da: "المقاطع اللي تقلّبات" },
  cited: { en: "Cited", fr: "Citée", ar: "مُستشهد به", da: "مستعمل" },
  toCustomer: { en: "Cited to the customer", fr: "Cité au client", ar: "المصادر المعروضة على العميل", da: "المصادر اللي تورّاو للكليان" },
  startFail: { en: "Could not start a test chat. Try again.", fr: "Impossible de démarrer un chat de test. Réessayez.", ar: "تعذّر بدء محادثة اختبار. حاول مجددًا.", da: "ما قدرناش نبداو شات ديال التجربة. عاود جرّب." },
  noReply: { en: "The assistant did not respond. Try again.", fr: "L’assistant n’a pas répondu. Réessayez.", ar: "لم يستجب المساعد. حاول مجددًا.", da: "المساعد ما جاوبش. عاود جرّب." },
  sourceOf: { en: "Source {n}", fr: "Source {n}", ar: "المصدر {n}", da: "المصدر {n}" },
};
const STAGES = [
  { en: "Reading the question", fr: "Lecture de la question", ar: "قراءة السؤال", da: "كيقرا السؤال" },
  { en: "Searching your help articles", fr: "Recherche dans vos articles d’aide", ar: "البحث في مقالات المساعدة", da: "كيقلّب فالمقالات ديالك" },
  { en: "Checking how well they match", fr: "Vérification de la correspondance", ar: "التحقق من مدى التطابق", da: "كيشوف شحال متطابقين" },
  { en: "Writing the reply with a source", fr: "Rédaction de la réponse avec sa source", ar: "كتابة الرد مع مصدره", da: "كيكتب الجواب مع المصدر" },
];
const MODE = {
  ai: { en: "Written by AI from your articles", fr: "Rédigée par l’IA à partir de vos articles", ar: "كتبها الذكاء الاصطناعي من مقالاتك", da: "كتبها الذكاء الاصطناعي من المقالات ديالك" },
  extractive: { en: "Quoted from your articles", fr: "Citée depuis vos articles", ar: "مقتبسة من مقالاتك", da: "منقولة من المقالات ديالك" },
  handoff: { en: "Handed to a teammate", fr: "Confiée à l’équipe", ar: "حُوّلت إلى أحد الفريق", da: "تدوّزات لواحد من الفريق" },
  limit: { en: "Monthly AI answers used up", fr: "Réponses IA du mois épuisées", ar: "نفدت إجابات الذكاء الاصطناعي لهذا الشهر", da: "الأجوبة ديال هاد الشهر سالاو" },
};

/** Reveals a reply word by word, like a person typing fast. */
function Typed({ text, onDone }: { text: string; onDone: () => void }) {
  const words = text.split(/(\s+)/);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(words.length); onDone(); return; }
    let i = 0;
    const t = setInterval(() => { i += 2; setN(i); if (i >= words.length) { clearInterval(t); onDone(); } }, 38);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  return <>{words.slice(0, n).join("")}<span className="pg-caret" aria-hidden="true" /></>;
}

export default function Playground() {
  const { ws } = useWorkspace();
  const toast = useToast();
  const { tx, rich, num } = useI18n();
  const [conv, setConv] = useState<string | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [focus, setFocus] = useState<Answer | null>(null);
  const [docs, setDocs] = useState<Pick<Doc, "id" | "title" | "content">[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const [fresh, setFresh] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  // walk through the pipeline stages while the assistant works
  useEffect(() => {
    if (!busy) { setStage(0); return; }
    const t = setInterval(() => setStage((s) => Math.min(STAGES.length - 1, s + 1)), 650);
    return () => clearInterval(t);
  }, [busy]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end", behavior: "smooth" }); }, [turns.length, busy]);
  useEffect(() => {
    db().from("sp_documents").select("id, title, content").then(({ data }) => setDocs((data as Pick<Doc, "id" | "title" | "content">[]) ?? []));
  }, []);

  async function newConversation() {
    if (!ws) return null;
    const { data, error } = await db().from("sp_conversations")
      .insert({ workspace_id: ws.id, customer_name: tx(C.testChatName), channel: "playground" }).select("id").single();
    if (error || !data) { toast(P.startFail, "bad"); return null; }
    setConv(data.id);
    return data.id as string;
  }

  async function ask(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    setBusy(true);
    setText("");
    setTurns((t) => [...t, { id: Date.now(), role: "customer", text: question }]);
    try {
      const id = conv ?? (await newConversation());
      if (!id) return;
      // pace the reveal so the steps are readable even when the answer comes back instantly
      const [a] = await Promise.all([
        callFunction<Answer>("sp-answer", { conversation_id: id, message: question }),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
      if (a.reply) { const tid = Date.now() + 1; setFresh(tid); setTurns((t) => [...t, { id: tid, role: "bot", text: a.reply!, answer: a }]); }
      setFocus(a);
    } catch {
      toast(P.noReply, "bad");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setConv(null); setTurns([]); setFocus(null);
  }

  const handedOff = turns.some((t) => t.answer?.handoff);
  const brand = ws?.brand_color ?? "#5b5bf7";
  const level = ws?.handoff_threshold ?? 0.8;
  const cited = focus && !focus.handoff ? docs.find((d) => d.id === focus.sources[0]?.document_id) ?? null : null;
  const trace = useMemo(() => (focus?.reply && cited ? alignReply(focus.reply, cited.content) : null), [focus, cited]);

  return (
    <>
      <PageHead
        title={C.playground}
        sub={tx(P.sub)}
        actions={turns.length > 0 && <Button onClick={reset}>{tx(P.newChat)}</Button>}
      />
      <div className="pg">
        <section className="pg-widget" style={{ ["--brand" as string]: brand }} aria-label={tx(P.preview)}>
          <header className="pg-widget-head">
            <span className="pg-logo" aria-hidden>{(ws?.name ?? "S").slice(0, 2).toUpperCase()}</span>
            <div>
              <strong>{ws?.bot_name ?? tx(C.assistantFallback)}</strong>
              <span>{tx(C.support, { name: ws?.name ?? "" })}</span>
            </div>
          </header>
          <div className="pg-msgs" aria-live="polite">
            <div className="pg-bubble pg-bot" dir="auto">{ws?.greeting || tx(C.hiHelp)}</div>
            {turns.map((t) => (
              <div key={t.id} className={`pg-bubble pg-${t.role === "customer" ? "me" : "bot"}`} dir="auto" onClick={() => t.answer && setFocus(t.answer)}>
                {t.role === "bot" && t.id === fresh ? <Typed text={t.text} onDone={() => setFresh(null)} /> : t.text}
                {t.role === "bot" && t.answer && !t.answer.handoff && t.answer.sources[0] && t.id !== fresh && (
                  <span className="pg-cite"><IconFile size={12} />{t.answer.sources[0].title}<b dir="ltr">{num(Math.round(t.answer.confidence * 100))}%</b></span>
                )}
              </div>
            ))}
            {busy && <div className="pg-bubble pg-bot pg-typing" aria-label={tx(P.typing)}><span className="pg-dots" aria-hidden><i /><i /><i /></span><span className="pg-stage">{tx(STAGES[stage])}</span></div>}
            <div ref={end} />
          </div>
          {turns.length === 0 && (
            <div className="pg-suggest">
              <p>{tx(P.tryQ)}<span>{tx(P.langNote)}</span></p>
              <div>{SUGGESTIONS.map((s) => <button key={s} type="button" dir="ltr" onClick={() => ask(s)}>{s}</button>)}</div>
            </div>
          )}
          {handedOff ? (
            <div className="pg-handoff">
              <IconHand size={15} />
              <span>{tx(P.handed)} <Link href={conv ? `/inbox?c=${conv}` : "/inbox"}>{tx(P.handedLink)}</Link></span>
            </div>
          ) : (
            <form className="pg-input" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
              <label className="sr-only" htmlFor="pg-q">{tx(P.yourMessage)}</label>
              <input id="pg-q" value={text} onChange={(e) => setText(e.target.value)} placeholder={tx(P.ph)} maxLength={500} autoComplete="off" dir="auto" />
              <button type="submit" disabled={!text.trim() || busy} aria-label={tx(P.send)}><IconSend size={16} className="k-flip" /></button>
            </form>
          )}
        </section>

        <section className="k-panel pg-why" aria-label={tx(P.why)}>
          <header className="pg-why-head">
            <h2>{tx(P.why)}</h2>
            {focus && !busy && (
              <span className="pg-mode" data-mode={focus.handoff ? "team" : "ai"}>
                {focus.handoff ? <IconHand size={14} /> : <IconSpark size={14} />}{tx(MODE[focus.mode])}
                {focus.latency_ms != null && <b dir="ltr">{num(focus.latency_ms)} ms</b>}
              </span>
            )}
          </header>
          {busy ? (
            <ol className="pg-pipe" aria-live="polite">
              {STAGES.map((x, i) => <li key={x.en} data-state={i < stage ? "done" : i === stage ? "now" : "todo"}><span aria-hidden>{i < stage ? <IconCheck size={12} /> : null}</span>{tx(x)}</li>)}
            </ol>
          ) : !focus ? (
            <div className="pg-idle">
              <p>{tx(P.idle)}</p>
              <ol aria-hidden>{STAGES.map((x) => <li key={x.en}><span />{tx(x)}</li>)}</ol>
            </div>
          ) : (
            <div className="pg-why-body">
              <div className="why-block">
                <p className="why-label">{tx(P.bestMatch)}</p>
                <Confidence value={focus.confidence} threshold={level} size="lg" />
                <p className="why-note">
                  {focus.mode === "limit"
                    ? rich(P.limit, { link: <Link href="/settings/plan">{tx(P.changePlan)}</Link> })
                    : focus.handoff
                      ? focus.confidence < level ? tx(P.below, { p: num(level, { style: "percent", maximumFractionDigits: 0 }) }) : tx(P.asked)
                      : tx(P.above, { p: num(level, { style: "percent", maximumFractionDigits: 0 }) })}
                </p>
              </div>

              {trace && cited && (
                <div className="why-block why-trace">
                  <p className="why-label">{tx(P.traced)}</p>
                  <p className="why-reply" dir="auto">
                    {trace.reply.map((s, i) => (
                      <span key={i} className="why-sent" data-ref={s.ref ?? undefined} data-on={s.ref != null && hover === s.ref ? "" : undefined}
                        onMouseEnter={() => s.ref != null && setHover(s.ref)} onMouseLeave={() => setHover(null)}>
                        {s.text}{s.ref != null && <b className="hd-ref" aria-label={tx(P.sourceOf, { n: s.ref })}>{num(s.ref)}</b>}{" "}
                      </span>
                    ))}
                  </p>
                  <div className="why-src">
                    <p className="why-src-head"><IconFile size={13} /><Link href={`/knowledge?d=${cited.id}`}>{cited.title}</Link></p>
                    <div className="why-doc" dir="auto">
                      {trace.source.filter((p) => p.some((s) => s.ref != null)).map((p, i) => (
                        <p key={i}>
                          {p.map((s, k) => s.ref != null
                            ? <mark key={k} data-on={hover === s.ref ? "" : undefined} onMouseEnter={() => setHover(s.ref)} onMouseLeave={() => setHover(null)}><b className="hd-ref hd-ref-static" aria-hidden>{num(s.ref)}</b>{s.text} </mark>
                            : <span key={k}>{s.text} </span>)}
                        </p>
                      ))}
                    </div>
                    <p className="why-src-note">{tx(P.tracedNote, { a: trace.reply.filter((s) => s.ref != null).length, n: trace.reply.length, title: cited.title })}</p>
                  </div>
                </div>
              )}

              <div className="why-block">
                <p className="why-label">{tx(P.searched)}</p>
                <ol className="why-list">
                  {(focus.retrieval ?? []).map((r) => {
                    const used = focus.sources.some((s) => s.title === r.title) && !focus.handoff;
                    return (
                      <li key={r.id} data-used={used || undefined}>
                        <span className="why-t">{r.title}</span>
                        <span className="why-bar"><span style={{ width: `${meterPos(r.similarity)}%` }} /><i style={{ insetInlineStart: `${meterPos(level)}%` }} /></span>
                        <span className="why-n" dir="ltr">{num(Math.round(r.similarity * 100))}%</span>
                        <span>{used && <span className="why-cited">{tx(P.cited)}</span>}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
              {!focus.handoff && focus.sources.length > 0 && (
                <div className="why-block">
                  <p className="why-label">{tx(P.toCustomer)}</p>
                  <ul className="src-list">{focus.sources.map((s) => <li key={s.document_id}><Link href={`/knowledge?d=${s.document_id}`}><IconFile size={13} />{s.title}</Link></li>)}</ul>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
