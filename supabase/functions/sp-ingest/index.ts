// Chunks + embeds a knowledge document. Runs as the calling user (RLS enforced).
import { chunk, cors, embed, json, toVector, userClient } from "../_shared/util.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const db = userClient(req);
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json({ error: "unauthorized" }, 401);

  let documentId: string, from = 0;
  try {
    const b = await req.json();
    documentId = b?.document_id; from = Math.max(0, Number(b?.from ?? 0) | 0);
  } catch { return json({ error: "bad_request" }, 400); }
  if (typeof documentId !== "string") return json({ error: "bad_request" }, 400);

  const { data: doc } = await db.from("sp_documents").select("id, workspace_id, title, content").eq("id", documentId).single();
  if (!doc) return json({ error: "not_found" }, 404);

  // Embeddings run inside the edge runtime with a small CPU budget, so long
  // articles are indexed in batches: the client calls again with `from`.
  const BATCH = 6;
  try {
    const pieces = chunk(doc.title, doc.content).slice(0, 24);
    if (from === 0) await db.from("sp_chunks").delete().eq("document_id", doc.id);
    const rows = [];
    for (let i = from; i < Math.min(from + BATCH, pieces.length); i++) {
      rows.push({ workspace_id: doc.workspace_id, document_id: doc.id, idx: i, content: pieces[i], embedding: toVector(await embed(pieces[i])) });
    }
    if (rows.length) {
      const { error } = await db.from("sp_chunks").insert(rows);
      if (error) throw error;
    }
    const next = from + rows.length;
    const done = next >= pieces.length;
    if (done) await db.from("sp_documents").update({ status: "ready", chunk_count: pieces.length }).eq("id", doc.id);
    return json({ ok: true, chunks: pieces.length, next, done });
  } catch (e) {
    console.error(e);
    await db.from("sp_documents").update({ status: "error" }).eq("id", doc.id);
    return json({ error: "ingest_failed" }, 500);
  }
});
