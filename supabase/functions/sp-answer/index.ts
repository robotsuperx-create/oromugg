// Answers a customer message from the workspace knowledge base (RAG).
// - Retrieval: gte-small embeddings + pgvector (free, in-runtime).
// - Generation: Claude Haiku 5.5 when ANTHROPIC_API_KEY is set, otherwise an
//   extractive answer built only from retrieved sentences.
// - Low confidence or an explicit request for a person → hand-off to a human.
import { cors, embed, json, toVector, userClient } from "../_shared/util.ts";
import { extractive, type Hit } from "../_shared/extractive.ts";

const MODEL = "claude-haiku-5-5";
/** AI answers included per month on each plan. */
const ANSWER_LIMIT: Record<string, number> = { starter: 100, growth: 2000, scale: 10000 };
const HUMAN_RE = /\b(human|agent|person|real person|someone|representative|talk to (a|an) )\b/i;

async function generate(apiKey: string, system: string, history: { role: string; content: string }[]) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODEL, max_tokens: 400, system, messages: history }),
  });
  if (!res.ok) throw new Error(`anthropic ${res.status}`);
  const data = await res.json();
  return (data.content ?? []).filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("").trim();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const db = userClient(req);
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json({ error: "unauthorized" }, 401);

  let conversationId: string, message: string;
  try {
    const b = await req.json();
    conversationId = b?.conversation_id; message = String(b?.message ?? "").trim();
  } catch { return json({ error: "bad_request" }, 400); }
  if (!conversationId || !message || message.length > 2000) return json({ error: "bad_request" }, 400);

  const { data: conv } = await db.from("sp_conversations")
    .select("id, status, workspace_id, sp_workspaces(name, bot_name, tone, handoff_threshold, plan)")
    .eq("id", conversationId).single();
  if (!conv) return json({ error: "not_found" }, 404);
  // deno-lint-ignore no-explicit-any
  const ws = (conv as any).sp_workspaces as { name: string; bot_name: string; tone: string; handoff_threshold: number; plan: string };

  await db.from("sp_messages").insert({ conversation_id: conv.id, workspace_id: conv.workspace_id, role: "customer", content: message });

  // Already with a human: the bot stays quiet.
  if (conv.status === "human" || conv.status === "needs_human") {
    return json({ reply: null, handoff: true, status: conv.status });
  }

  const t0 = performance.now();

  // Plan limit: AI answers per calendar month (UTC). Past it, a teammate takes the conversation.
  const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
  const { count: used } = await db.from("sp_messages").select("id", { count: "exact", head: true })
    .eq("workspace_id", conv.workspace_id).eq("role", "bot").gte("created_at", month.toISOString());
  if ((used ?? 0) >= (ANSWER_LIMIT[ws.plan] ?? ANSWER_LIMIT.starter)) {
    const reply = "Thanks for your message. A teammate will reply here shortly.";
    await db.from("sp_conversations").update({ status: "needs_human" }).eq("id", conv.id);
    const { data: saved } = await db.from("sp_messages").insert({
      conversation_id: conv.id, workspace_id: conv.workspace_id, role: "bot", content: reply, sources: [], confidence: 0,
    }).select("id, created_at").single();
    return json({
      reply, sources: [], confidence: 0, handoff: true, mode: "limit", retrieval: [], status: "needs_human",
      latency_ms: Math.round(performance.now() - t0), message: saved,
    });
  }

  const qv = await embed(message);
  const { data: hitsData, error: mErr } = await db.rpc("sp_match_chunks", { ws: conv.workspace_id, query_embedding: toVector(qv), match_count: 5 });
  if (mErr) { console.error(mErr); return json({ error: "search_failed" }, 500); }
  const hits = (hitsData ?? []) as Hit[];
  const top = hits[0]?.similarity ?? 0;
  const wantsHuman = HUMAN_RE.test(message) && /\b(talk|speak|chat|connect|need|want|get)\b/i.test(message);

  let reply = "";
  let mode: "ai" | "extractive" | "handoff" = "extractive";
  let handoff = wantsHuman || top < ws.handoff_threshold;
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");

  if (!handoff && apiKey) {
    const context = hits.filter((h) => h.similarity >= ws.handoff_threshold - 0.04)
      .map((h, i) => `[${i + 1}] ${h.content}`).join("\n\n");
    const { data: past } = await db.from("sp_messages").select("role, content")
      .eq("conversation_id", conv.id).in("role", ["customer", "bot", "agent"])
      .order("created_at", { ascending: false }).limit(8);
    const history = (past ?? []).reverse().map((m) => ({ role: m.role === "customer" ? "user" : "assistant", content: m.content }));
    while (history.length && history[0].role !== "user") history.shift();
    const system = `You are ${ws.bot_name}, the support assistant for ${ws.name}. Tone: ${ws.tone}.
Answer ONLY using the knowledge below. Keep answers under 80 words, plain text, no markdown.
If the knowledge does not contain the answer, reply with exactly: HANDOFF

<knowledge>
${context}
</knowledge>`;
    try {
      const out = await generate(apiKey, system, history);
      if (!out || out.includes("HANDOFF")) handoff = true;
      else { reply = out; mode = "ai"; }
    } catch (e) {
      console.error(e);
      reply = extractive(message, hits); // graceful degradation
    }
  } else if (!handoff) {
    reply = extractive(message, hits);
    if (!reply) handoff = true;
  }

  if (handoff) {
    mode = "handoff";
    reply = wantsHuman
      ? "Of course. I'm connecting you with a teammate now; they'll reply right here."
      : "I couldn't find a confirmed answer to that in our help docs, so I'm passing you to a teammate. Someone will reply here shortly.";
    await db.from("sp_conversations").update({ status: "needs_human" }).eq("id", conv.id);
  }

  const sources = handoff ? [] : [...new Map(hits.filter((h) => h.similarity >= Math.max(ws.handoff_threshold, top - 0.03))
    .map((h) => [h.document_id, { document_id: h.document_id, title: h.title, similarity: Number(h.similarity.toFixed(3)) }])).values()].slice(0, 3);

  const { data: saved } = await db.from("sp_messages").insert({
    conversation_id: conv.id, workspace_id: conv.workspace_id, role: "bot", content: reply,
    sources, confidence: Number(top.toFixed(3)),
  }).select("id, created_at").single();

  return json({
    reply, sources, confidence: top, handoff, mode,
    retrieval: hits.map((h) => ({ id: h.id, title: h.title, similarity: Number(h.similarity.toFixed(3)) })),
    status: handoff ? "needs_human" : conv.status,
    latency_ms: Math.round(performance.now() - t0), message: saved,
  });
});
