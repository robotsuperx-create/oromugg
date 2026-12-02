// Creates a throwaway, pre-seeded demo account for one of the Studio SaaS apps.
// Public endpoint (no JWT): protected by per-IP and global rate limits.
// Demo users are flagged with user_metadata.demo = true and removed after 24h (their workspace goes with them).
import { adminClient, cors, json } from "../_shared/util.ts";
import { isApp, rateLimited, recordSignup, safeTz, seed, warm, type App } from "../_shared/seed.ts";

function randomSecret(len = 24) {
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return btoa(String.fromCharCode(...bytes)).replace(/[^a-zA-Z0-9]/g, "").slice(0, len).toLowerCase();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  let app: App, tz = "America/New_York";
  try {
    const body = await req.json();
    if (!isApp(body?.app)) return json({ error: "unknown_app" }, 400);
    app = body.app;
    tz = safeTz(body?.tz);
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  const db = adminClient();
  if (await rateLimited(db, req)) return json({ error: "rate_limited" }, 429);
  if (!(await warm(db, app))) return json({ error: "warming_up", retry: true }, 503);
  await recordSignup(db, req, app);

  const email = `demo-${randomSecret(10)}@${app}.demo.invalid`;
  const password = randomSecret(28);
  const { data: created, error } = await db.auth.admin.createUser({
    email, password, email_confirm: true,
    user_metadata: { demo: true, app, full_name: app === "clinicflow" ? "Dr. Alex Rivera" : "Demo User" },
  });
  if (error || !created.user) return json({ error: "create_failed" }, 500);

  try {
    await seed(db, app, created.user.id, tz);
  } catch (e) {
    console.error("seed failed", e);
    await db.auth.admin.deleteUser(created.user.id);
    return json({ error: "seed_failed" }, 500);
  }
  return json({ email, password });
});
