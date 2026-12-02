"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { getInvite, useAuth, type InviteInfo } from "./auth";
import type { Lang, Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M, P } from "./messages";
import { Button, Field, Modal, Skeleton, useToast } from "./ui";

const EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;

/* ---------- password field with a show/hide toggle ---------- */
export function PasswordInput({ value, onChange, autoComplete, id, invalid }: {
  value: string; onChange: (v: string) => void; autoComplete: "new-password" | "current-password"; id?: string; invalid?: boolean;
}) {
  const { tx } = useI18n();
  const [shown, setShown] = useState(false);
  return (
    <span className="k-pass">
      <input
        id={id} className="k-input" type={shown ? "text" : "password"} value={value} required minLength={autoComplete === "new-password" ? 8 : undefined}
        maxLength={72} autoComplete={autoComplete} aria-invalid={invalid || undefined} dir="ltr" onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" className="k-pass-toggle" onClick={() => setShown((s) => !s)} aria-pressed={shown} aria-label={tx(shown ? M.hidePassword : M.showPassword)}>
        {tx(shown ? M.hide : M.show)}
      </button>
    </span>
  );
}

const Alert = ({ children }: { children: ReactNode }) => <p className="k-form-error" role="alert">{children}</p>;

/** "terms of use" and "privacy notice" links, for the agreement sentences. */
function useLegalLinks() {
  const { tx } = useI18n();
  return { terms: <Link href="/terms">{tx(M.terms)}</Link>, privacy: <Link href="/privacy">{tx(M.privacyNotice)}</Link> };
}

/** "Enter a clinic name." (English lower-cases the field label; other languages quote it). */
const fillInLabel = (tx: (s: Tx, v?: Record<string, string>) => string, lang: Lang, label: Tx) => {
  const l = tx(label);
  return tx(M.fillIn, { label: lang === "en" ? l.toLowerCase() : l });
};

/* ---------- sign in ---------- */
function SignInForm({ onDone, email: preset, footer }: { onDone: () => void; email?: string; footer?: ReactNode }) {
  const { signIn } = useAuth();
  const { tx } = useI18n();
  const [email, setEmail] = useState(preset ?? "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) return setError(tx(M.enterSignupEmail));
    if (!password) return setError(tx(M.enterPassword));
    setBusy(true); setError(null);
    const err = await signIn(email, password);
    setBusy(false);
    if (err) return setError(err);
    onDone();
  }

  return (
    <form className="k-auth-form" onSubmit={submit} noValidate>
      <Field label={M.email}><input className="k-input" type="email" dir="ltr" value={email} autoComplete="username" required onChange={(e) => setEmail(e.target.value)} readOnly={!!preset} /></Field>
      <div className="k-field">
        <label className="k-field-label" htmlFor={`${id}-pw`}>{tx(M.password)}</label>
        <PasswordInput id={`${id}-pw`} value={password} onChange={setPassword} autoComplete="current-password" />
      </div>
      {error && <Alert>{error}</Alert>}
      <Button type="submit" variant="primary" busy={busy} className="k-auth-submit">{tx(M.signIn)}</Button>
      <p className="k-auth-small">{tx(M.forgot)}</p>
      {footer}
    </form>
  );
}

/* ---------- create an account ---------- */
/** Text the auth dialogs need from the app. Every field accepts a plain string or a `{ en, fr, ar, da }` object. */
export type AuthCopy = {
  /** Product name, e.g. "ClinicFlow". */
  product: string;
  /** Label of the workspace name field, e.g. "Clinic name". */
  workspaceLabel: Tx;
  workspacePlaceholder: Tx;
  /** Label of the sample data checkbox. */
  sampleLabel: Tx;
  /** One line on the plan a new workspace starts on. */
  planNote: Tx;
};

function SignUpForm({ copy, onDone, footer }: { copy: AuthCopy; onDone: () => void; footer?: ReactNode }) {
  const { signUp } = useAuth();
  const { tx, rich, lang } = useI18n();
  const links = useLegalLinks();
  const [f, setF] = useState({ name: "", email: "", password: "", workspace: "", sample: false });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setError(tx(M.enterName));
    if (!EMAIL.test(f.email.trim())) return setError(tx(M.enterValidEmail));
    if (f.password.length < 8) return setError(tx(M.passwordWeak));
    if (!f.workspace.trim()) return setError(fillInLabel(tx, lang, copy.workspaceLabel));
    setBusy(true); setError(null);
    const err = await signUp({ ...f, name: f.name.trim(), email: f.email.trim().toLowerCase(), workspace: f.workspace.trim() });
    setBusy(false);
    if (err) return setError(err);
    onDone();
  }

  return (
    <form className="k-auth-form" onSubmit={submit} noValidate>
      <div className="k-auth-grid">
        <Field label={M.yourName}><input className="k-input" value={f.name} maxLength={80} autoComplete="name" required onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label={copy.workspaceLabel}><input className="k-input" value={f.workspace} maxLength={80} autoComplete="organization" placeholder={tx(copy.workspacePlaceholder)} required onChange={(e) => set("workspace", e.target.value)} /></Field>
      </div>
      <Field label={M.workEmail}><input className="k-input" type="email" dir="ltr" value={f.email} maxLength={254} autoComplete="email" required onChange={(e) => set("email", e.target.value)} /></Field>
      <div className="k-field">
        <label className="k-field-label" htmlFor={`${id}-pw`}>{tx(M.password)}</label>
        <PasswordInput id={`${id}-pw`} value={f.password} onChange={(v) => set("password", v)} autoComplete="new-password" />
        <span className="k-field-hint">{tx(M.atLeast8)}</span>
      </div>
      <label className="k-check-line">
        <input type="checkbox" checked={f.sample} onChange={(e) => set("sample", e.target.checked)} />
        <span>{tx(copy.sampleLabel)}</span>
      </label>
      {error && <Alert>{error}</Alert>}
      <Button type="submit" variant="primary" busy={busy} className="k-auth-submit">{tx(busy ? M.creatingWorkspace : M.createAccount)}</Button>
      <p className="k-auth-small">
        {tx(copy.planNote)} {rich(M.agreeSignup, links)} {tx(M.noEmailNote)}
      </p>
      {footer}
    </form>
  );
}

/** Sign in or create an account, in a dialog opened from the landing page. */
export function AuthDialog({ open, mode, onMode, onClose, onDone, copy, onDemo }: {
  open: boolean; mode: "signin" | "signup"; onMode: (m: "signin" | "signup") => void; onClose: () => void; onDone: () => void;
  copy: AuthCopy; onDemo?: () => void;
}) {
  const { tx, rich } = useI18n();
  const product = copy.product;
  const switchLine = mode === "signin"
    ? <p className="k-auth-switch">{tx(M.newTo, { product })} <button type="button" className="k-link" onClick={() => onMode("signup")}>{tx(M.createAnAccount)}</button></p>
    : <p className="k-auth-switch">{tx(M.haveAccount)} <button type="button" className="k-link" onClick={() => onMode("signin")}>{tx(M.signIn)}</button></p>;
  const demo = onDemo && <p className="k-auth-switch">{rich(M.justLooking, { demo: <button type="button" className="k-link" onClick={() => { onClose(); onDemo(); }}>{tx(M.openDemo)}</button> })}</p>;
  return (
    <Modal open={open} onClose={onClose} title={tx(mode === "signin" ? M.signInTo : M.createYour, { product })}>
      {open && (mode === "signin"
        ? <SignInForm key="in" onDone={onDone} footer={<>{switchLine}{demo}</>} />
        : <SignUpForm key="up" copy={copy} onDone={onDone} footer={<>{switchLine}{demo}</>} />)}
    </Modal>
  );
}

/* ---------- keep a demo workspace ---------- */
export function SaveDemoDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { saveDemo, profile } = useAuth();
  const { tx } = useI18n();
  const toast = useToast();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  useEffect(() => { if (open) { setF({ name: profile?.name && profile.name !== "Demo User" && profile.name !== "You" ? profile.name : "", email: "", password: "" }); setError(null); } }, [open, profile?.name]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setError(tx(M.enterName));
    if (!EMAIL.test(f.email.trim())) return setError(tx(M.enterValidEmail));
    if (f.password.length < 8) return setError(tx(M.passwordWeak));
    setBusy(true); setError(null);
    const email = f.email.trim().toLowerCase();
    const err = await saveDemo({ name: f.name.trim(), email, password: f.password });
    setBusy(false);
    if (err) return setError(err);
    onClose();
    toast(tx(M.workspaceSaved, { email }), "good");
  }

  return (
    <Modal open={open} onClose={onClose} title={M.keepWorkspace}
      footer={<><Button variant="ghost" onClick={onClose}>{tx(M.notNow)}</Button><Button type="submit" form={`${id}-form`} variant="primary" busy={busy}>{tx(M.saveWorkspace)}</Button></>}>
      <form id={`${id}-form`} className="k-auth-form" onSubmit={submit} noValidate>
        <p className="k-auth-lede">{tx(M.keepLede)}</p>
        <Field label={M.yourName}><input className="k-input" value={f.name} maxLength={80} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
        <Field label={M.email}><input className="k-input" type="email" dir="ltr" value={f.email} maxLength={254} autoComplete="email" onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
        <div className="k-field">
          <label className="k-field-label" htmlFor={`${id}-pw`}>{tx(M.password)}</label>
          <PasswordInput id={`${id}-pw`} value={f.password} onChange={(v) => setF({ ...f, password: v })} autoComplete="new-password" />
          <span className="k-field-hint">{tx(M.keepHint)}</span>
        </div>
        {error && <Alert>{error}</Alert>}
      </form>
    </Modal>
  );
}

/** Slim bar across the top of a demo workspace, with a way to keep it. */
export function DemoBar() {
  const { profile } = useAuth();
  const { tx, plural } = useI18n();
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 60_000); return () => clearInterval(t); }, []);
  if (!profile?.demo) return null;
  const left = Math.max(0, new Date(profile.createdAt).getTime() + 86_400_000 - now);
  const hours = Math.floor(left / 3_600_000);
  return (
    <div className="k-demo-bar" role="region" aria-label={tx(M.demoWorkspace)}>
      <p><strong>{tx(M.demoWorkspaceDot)}</strong> {hours >= 1 ? plural(hours, P.demoLeft) : tx(M.demoSoon)}</p>
      <Button size="sm" variant="primary" onClick={() => setOpen(true)}>{tx(M.keepIt)}</Button>
      <SaveDemoDialog open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

/* ---------- accept an invitation (/join?token=…) ---------- */
type JoinProps = { product: string; brand: ReactNode; home: string };

function Join({ product, brand, home }: JoinProps) {
  const token = useSearchParams().get("token") ?? "";
  const { app, ready, session, profile, joinTeam, signOut } = useAuth();
  const { tx, rich, lang } = useI18n();
  const links = useLegalLinks();
  const router = useRouter();
  const [info, setInfo] = useState<InviteInfo | { error: string } | null>(null);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  useEffect(() => {
    if (!token) { setInfo({ error: "" }); return; }
    getInvite(app, token, lang).then((r) => { setInfo(r); if ("member" in r && r.member) setName(r.member); });
    // the invitation is read once; its error text is in the language chosen at that moment
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [app, token]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError(tx(M.enterName));
    if (password.length < 8) return setError(tx(M.passwordWeak));
    setBusy(true); setError(null);
    const err = await joinTeam(token, { name: name.trim(), password });
    setBusy(false);
    if (err) return setError(err);
    router.replace(home);
  }

  const homeLink = <Link className="k-btn k-btn-secondary k-btn-md" href="/">{tx(M.goHome, { product })}</Link>;
  let body: ReactNode;
  if (!info || !ready) body = <><Skeleton h={28} w="70%" /><Skeleton h={180} /></>;
  else if ("error" in info) body = (
    <>
      <h1>{tx(M.inviteCantUse)}</h1>
      <p className="k-join-lede">{info.error || tx(M.inviteIncomplete)}</p>
      {homeLink}
    </>
  );
  else if (session && profile) body = (
    <>
      <h1>{tx(M.joinWs, { workspace: info.workspace })}</h1>
      <p className="k-join-lede">{rich(M.signedInAs, {
        product,
        name: <strong>{profile.name === "You" ? tx(M.you) : profile.name}</strong>,
        email: profile.email ? <> (<bdi dir="ltr">{profile.email}</bdi>)</> : "",
        invitee: <bdi dir="ltr">{info.email}</bdi>,
      })}</p>
      <div className="k-join-actions">
        <Button variant="primary" onClick={() => signOut()}>{tx(M.signOut)}</Button>
        <Link className="k-btn k-btn-ghost k-btn-md" href={home}>{tx(M.backToWorkspace)}</Link>
      </div>
    </>
  );
  else if (info.status === "used") body = (
    <>
      <h1>{tx(M.alreadyJoined, { workspace: info.workspace })}</h1>
      <p className="k-join-lede">{rich(M.inviteUsedLede, { email: <bdi dir="ltr">{info.email}</bdi> })}</p>
      <SignInForm email={info.email} onDone={() => router.replace(home)} />
    </>
  );
  else if (info.status === "expired") body = (
    <>
      <h1>{tx(M.inviteExpiredTitle)}</h1>
      <p className="k-join-lede">{tx(M.inviteExpiredLede, { inviter: info.inviter ?? tx(M.inviterUnknown), product })}</p>
      {homeLink}
    </>
  );
  else body = (
    <>
      <h1>{tx(M.joinWs, { workspace: info.workspace })}</h1>
      <p className="k-join-lede">
        {rich(M.invitedYou, { inviter: info.inviter ?? tx(M.yourTeam), product, role: <strong>{lang === "en" ? info.roleLabel.toLowerCase() : info.roleLabel}</strong> })}
        {info.member && <> {rich(M.signInAsMember, { member: <strong>{info.member}</strong> })}</>}
      </p>
      <form className="k-auth-form" onSubmit={submit} noValidate>
        <Field label={M.email} hint={tx(M.inviteForAddress)}><input className="k-input" dir="ltr" value={info.email} readOnly aria-readonly="true" autoComplete="username" /></Field>
        <Field label={M.yourName}><input className="k-input" value={name} maxLength={80} autoComplete="name" onChange={(e) => setName(e.target.value)} /></Field>
        <div className="k-field">
          <label className="k-field-label" htmlFor={`${id}-pw`}>{tx(M.choosePassword)}</label>
          <PasswordInput id={`${id}-pw`} value={password} onChange={setPassword} autoComplete="new-password" />
          <span className="k-field-hint">{tx(M.atLeast8)}</span>
        </div>
        {error && <Alert>{error}</Alert>}
        <Button type="submit" variant="primary" busy={busy} className="k-auth-submit">{tx(M.joinWs, { workspace: info.workspace })}</Button>
        <p className="k-auth-small">{rich(M.agreeJoin, links)}</p>
      </form>
    </>
  );

  return (
    <main className="k-join">
      <div className="k-join-brand"><Link href="/" aria-label={tx(M.homeOf, { product })}>{brand}</Link></div>
      <section className="k-panel k-join-card" aria-live="polite">{body}</section>
    </main>
  );
}

export function JoinPage(props: JoinProps) {
  return <Suspense fallback={<main className="k-join"><section className="k-panel k-join-card"><Skeleton h={220} /></section></main>}><Join {...props} /></Suspense>;
}

/* ---------- signed in, but no workspace (access removed or workspace deleted) ---------- */
export function NoWorkspace({ product, brand, noun, copy, onCreated }: { product: string; brand: ReactNode; noun: Tx; copy: AuthCopy; onCreated: () => void }) {
  const { profile, createWorkspace, deleteAccount, signOut } = useAuth();
  const { tx, lang } = useI18n();
  const router = useRouter();
  const [name, setName] = useState("");
  const [sample, setSample] = useState(false);
  const [busy, setBusy] = useState<"create" | "delete" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const n = tx(noun);

  async function create(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError(fillInLabel(tx, lang, copy.workspaceLabel));
    setBusy("create"); setError(null);
    const err = await createWorkspace({ workspace: name.trim(), sample });
    setBusy(null);
    if (err) return setError(err);
    onCreated();
  }

  return (
    <main className="k-join">
      <div className="k-join-brand"><Link href="/" aria-label={tx(M.homeOf, { product })}>{brand}</Link></div>
      <section className="k-panel k-join-card">
        <h1>{tx(M.noWsTitle, { noun: n })}</h1>
        <p className="k-join-lede">
          {profile?.name && profile.name !== "You" ? tx(M.noWsLedeNamed, { name: profile.name, noun: n }) : tx(M.noWsLede, { noun: n })} {tx(M.noWsWhy)}
        </p>
        <form className="k-auth-form" onSubmit={create} noValidate>
          <Field label={copy.workspaceLabel}><input className="k-input" value={name} maxLength={80} placeholder={tx(copy.workspacePlaceholder)} onChange={(e) => setName(e.target.value)} /></Field>
          <label className="k-check-line"><input type="checkbox" checked={sample} onChange={(e) => setSample(e.target.checked)} /><span>{tx(copy.sampleLabel)}</span></label>
          {error && <Alert>{error}</Alert>}
          <Button type="submit" variant="primary" busy={busy === "create"} className="k-auth-submit">{tx(M.createNoun, { noun: n })}</Button>
        </form>
        <div className="k-join-foot">
          <button type="button" className="k-link" onClick={async () => { await signOut(); router.replace("/"); }}>{tx(M.signOut)}</button>
          <button type="button" className="k-link k-link-bad" onClick={() => setConfirm(true)}>{tx(M.deleteMyAccount)}</button>
        </div>
      </section>
      <Modal open={confirm} onClose={() => setConfirm(false)} title={M.deleteYourAccount}
        footer={<><Button variant="ghost" onClick={() => setConfirm(false)}>{tx(M.cancel)}</Button><Button variant="danger" busy={busy === "delete"} onClick={async () => {
          setBusy("delete");
          const err = await deleteAccount();
          setBusy(null);
          if (err) { setConfirm(false); return setError(err); }
          router.replace("/");
        }}>{tx(M.deleteAccount)}</Button></>}>
        <p>{tx(M.deleteForGoodNote)}</p>
      </Modal>
    </main>
  );
}
