"use client";
import type { Session } from "@supabase/supabase-js";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { translate, type Lang, type TxObj } from "./i18n-core";
import { useI18n } from "./i18n";
import { M } from "./messages";
import { ApiError, callFunction, supabase } from "./supabase";

export type DemoApp = "supportly" | "clinicflow" | "ledgerly";

export type Profile = { id: string; name: string; email: string; createdAt: string; demo: boolean };

export type SignUpInput = { name: string; email: string; password: string; workspace: string; sample: boolean };
export type Credentials = { name: string; email: string; password: string };

/** What an invitation link is for, shown before someone joins. */
export type InviteInfo = {
  workspace: string; role: string; roleLabel: string; email: string;
  inviter: string | null; member: string | null; status: "open" | "used" | "expired";
};

type AuthState = {
  app: DemoApp;
  session: Session | null;
  ready: boolean;
  starting: boolean;
  error: string | null;
  /** The signed-in person, or null. */
  profile: Profile | null;
  startDemo: () => Promise<boolean>;
  /** Each of these returns an error message for the person, or null when it worked. */
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (input: SignUpInput) => Promise<string | null>;
  saveDemo: (input: Credentials) => Promise<string | null>;
  joinTeam: (token: string, input: { name: string; password: string }) => Promise<string | null>;
  /** For a signed-in account that has no workspace (access removed or workspace deleted). */
  createWorkspace: (input: { workspace: string; sample: boolean }) => Promise<string | null>;
  changePassword: (password: string) => Promise<string | null>;
  deleteAccount: () => Promise<string | null>;
  signOut: () => Promise<void>;
  updateName: (name: string) => Promise<string | null>;
};

const Ctx = createContext<AuthState | null>(null);

/** Server and Supabase error codes → a sentence for the person, in their language. */
const MESSAGES: Record<string, TxObj> = {
  rate_limited: M.e_rate_limited,
  seed_failed: M.e_seed_failed,
  create_failed: M.e_create_failed,
  name_required: M.enterName,
  workspace_required: M.e_workspace_required,
  email_invalid: M.enterValidEmail,
  email_taken: M.e_email_taken,
  password_weak: M.passwordWeak,
  already_saved: M.e_already_saved,
  not_signed_in: M.e_not_signed_in,
  update_failed: M.e_update_failed,
  invite_not_found: M.e_invite_not_found,
  invite_used: M.e_invite_used,
  invite_expired: M.e_invite_expired,
  join_failed: M.e_join_failed,
  delete_failed: M.e_delete_failed,
  invalid_credentials: M.e_invalid_credentials,
  over_request_rate_limit: M.e_over_request_rate_limit,
  same_password: M.e_same_password,
  weak_password: M.passwordWeak,
  reauthentication_needed: M.e_reauthentication_needed,
  already_has_workspace: M.e_already_has_workspace,
};
const messageIn = (lang: Lang) => (code: string) => translate(MESSAGES[code] ?? M.e_network, lang);

const tz =() => Intl.DateTimeFormat().resolvedOptions().timeZone;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Calls an account action, retrying while the server prepares shared sample data after a deploy. */
async function withWarmup<T>(run: () => Promise<T>): Promise<T> {
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      return await run();
    } catch (e) {
      if (e instanceof ApiError && e.status === 503) { await wait(1200); continue; }
      throw e;
    }
  }
  throw new ApiError("seed_failed", 500);
}

const codeOf = (e: unknown) => (e instanceof ApiError ? e.code : "network");

/** Reads an invitation link without signing in. */
export async function getInvite(app: DemoApp, token: string, lang: Lang = "en"): Promise<InviteInfo | { error: string }> {
  try {
    return await callFunction<InviteInfo>("account", { action: "invite", app, token });
  } catch (e) {
    return { error: messageIn(lang)(codeOf(e)) };
  }
}

export function AuthProvider({ app, children }: { app: DemoApp; children: ReactNode }) {
  const sb = supabase(`orom-${app}`);
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [starting, setStarting] = useState(false);
  const [errorCode, setError] = useState<string | null>(null);
  const { lang } = useI18n();
  const langRef = useRef(lang);
  langRef.current = lang;
  const message = useCallback((code: string) => messageIn(langRef.current)(code), []);
  // the error is kept as a code so it shows in the current language
  const error = errorCode ? message(errorCode) : null;

  useEffect(() => {
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  const startDemo = useCallback(async () => {
    setStarting(true);
    setError(null);
    try {
      const creds = await withWarmup(() => callFunction<{ email: string; password: string }>("demo-login", { app, tz: tz() }));
      const { error: e } = await sb.auth.signInWithPassword(creds);
      if (e) throw new ApiError("create_failed", 500);
      return true;
    } catch (e) {
      setError(codeOf(e));
      return false;
    } finally {
      setStarting(false);
    }
  }, [app, sb]);

  const signIn = useCallback(async (email: string, password: string) => {
    const { error: e } = await sb.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (!e) return null;
    return message(e.code ?? (e.status === 400 ? "invalid_credentials" : "network"));
  }, [sb]);

  const signUp = useCallback(async (input: SignUpInput) => {
    try {
      await withWarmup(() => callFunction("account", { action: "signup", app, tz: tz(), ...input }));
    } catch (e) {
      return message(codeOf(e));
    }
    return signIn(input.email, input.password);
  }, [app, signIn]);

  const saveDemo = useCallback(async (input: Credentials) => {
    try {
      await callFunction("account", { action: "claim", ...input });
    } catch (e) {
      return message(codeOf(e));
    }
    // Saving changes the password, which ends the old session: sign in with the new details.
    const err = await signIn(input.email, input.password);
    return err ? translate(M.savedSignInAgain, langRef.current) : null;
  }, [signIn]);

  const joinTeam = useCallback(async (token: string, input: { name: string; password: string }) => {
    let email: string;
    try {
      ({ email } = await callFunction<{ email: string }>("account", { action: "join", app, token, ...input }));
    } catch (e) {
      return message(codeOf(e));
    }
    return signIn(email, input.password);
  }, [app, signIn]);

  const createWorkspace = useCallback(async (input: { workspace: string; sample: boolean }) => {
    try {
      await withWarmup(() => callFunction("account", { action: "create", app, tz: tz(), ...input }));
      return null;
    } catch (e) {
      return message(codeOf(e));
    }
  }, [app]);

  const changePassword = useCallback(async (password: string) => {
    if (password.length < 8) return message("password_weak");
    const { error: e } = await sb.auth.updateUser({ password });
    return e ? message(e.code ?? "network") : null;
  }, [sb]);

  const deleteAccount = useCallback(async () => {
    try {
      await callFunction("account", { action: "delete" });
    } catch (e) {
      return message(codeOf(e));
    }
    await sb.auth.signOut({ scope: "local" });
    return null;
  }, [sb]);

  const signOut = useCallback(async () => {
    await sb.auth.signOut();
  }, [sb]);

  const updateName = useCallback(async (name: string) => {
    const full_name = name.trim().replace(/\s+/g, " ").slice(0, 80);
    if (!full_name) return translate(M.enterName, langRef.current);
    const { data, error: e } = await sb.auth.updateUser({ data: { full_name } });
    if (e) return translate(M.nameNotSaved, langRef.current);
    if (data.user) setSession((s) => (s ? { ...s, user: data.user } : s));
    return null;
  }, [sb]);

  const profile = useMemo<Profile | null>(() => {
    const u = session?.user;
    if (!u) return null;
    const meta = (u.user_metadata ?? {}) as { full_name?: string; demo?: boolean };
    const demo = meta.demo === true;
    const email = u.email && !u.email.endsWith(".invalid") ? u.email : "";
    return { id: u.id, name: meta.full_name?.trim() || "You", email, createdAt: u.created_at, demo };
  }, [session]);

  const value = useMemo(
    () => ({ app, session, ready, starting, error, profile, startDemo, signIn, signUp, saveDemo, joinTeam, createWorkspace, changePassword, deleteAccount, signOut, updateName }),
    [app, session, ready, starting, error, profile, startDemo, signIn, signUp, saveDemo, joinTeam, createWorkspace, changePassword, deleteAccount, signOut, updateName],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth outside AuthProvider");
  return v;
}
