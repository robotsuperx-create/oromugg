// Shared helpers for Studio SaaS edge functions.
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.49.4";

export const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

export function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

const URL_ = Deno.env.get("SUPABASE_URL")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

/** Client that acts as the calling user (RLS applies). */
export function userClient(req: Request): SupabaseClient {
  return createClient(URL_, ANON, {
    global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    auth: { persistSession: false },
  });
}

/** Privileged client. Only for demo provisioning; never exposed. */
export function adminClient(): SupabaseClient {
  return createClient(URL_, SERVICE, { auth: { persistSession: false } });
}

// --- embeddings (gte-small, 384 dims, runs inside the edge runtime: no API cost) ---
// deno-lint-ignore no-explicit-any
const model = new (globalThis as any).Supabase.ai.Session("gte-small");

export async function embed(text: string): Promise<number[]> {
  const out = await model.run(text.slice(0, 2000), { mean_pool: true, normalize: true });
  return Array.from(out as number[]);
}

export const toVector = (v: number[]) => `[${v.join(",")}]`;

/** Paragraph-aware chunker; prefixes the title so each chunk carries context. */
export function chunk(title: string, content: string, max = 700): string[] {
  const paras = content.replace(/\r/g, "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const out: string[] = [];
  let cur = "";
  for (const p of paras) {
    if (p.length > max) {
      if (cur) { out.push(cur); cur = ""; }
      const sentences = p.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) ?? [p];
      for (const s of sentences) {
        if ((cur + " " + s).length > max && cur) { out.push(cur); cur = ""; }
        cur = cur ? `${cur} ${s.trim()}` : s.trim();
      }
      continue;
    }
    if ((cur + "\n\n" + p).length > max && cur) { out.push(cur); cur = ""; }
    cur = cur ? `${cur}\n\n${p}` : p;
  }
  if (cur) out.push(cur);
  return out.map((c) => `${title}\n${c}`);
}
