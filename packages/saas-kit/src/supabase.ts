"use client";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// OROM UGG's own Supabase project. Publishable values only (safe in the browser); data is protected by RLS.
// Defaults are this project's publishable key; NEXT_PUBLIC_SUPABASE_KEY overrides it.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://rnaapworgmvbgvkskczt.supabase.co";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY || "sb_publishable_JSwJVlyduyft8iB4X6iDJQ_yMCfvsMR";

let client: SupabaseClient | null = null;

/** One browser client per app; each app passes its own storage key so sessions never mix. */
export function supabase(storageKey = "orom-saas"): SupabaseClient {
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey },
    });
  }
  return client;
}

export class ApiError extends Error {
  constructor(public code: string, public status: number) {
    super(code);
  }
}

/** Calls an edge function as the signed-in user and returns parsed JSON. */
export async function callFunction<T>(name: string, body: unknown): Promise<T> {
  const sb = supabase();
  const { data: { session } } = await sb.auth.getSession();
  const res = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_KEY,
      ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(json?.error ?? "request_failed", res.status);
  return json as T;
}
