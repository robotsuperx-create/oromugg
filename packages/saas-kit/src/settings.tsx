"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { PasswordInput, SaveDemoDialog } from "./account";
import { useAuth } from "./auth";
import type { Tx } from "./i18n-core";
import { LanguageSwitcher, useI18n } from "./i18n";
import { M, P } from "./messages";
import { Avatar, Badge, Button, Empty, Field, Meter, Modal, PageHead, Skeleton, SubNav, useToast } from "./ui";

/* ---------- layout ---------- */
export function SettingsShell({ title = M.settings, sub, items, children }: { title?: Tx; sub?: ReactNode; items: { href: string; label: Tx }[]; children: ReactNode }) {
  return (
    <>
      <PageHead title={title} sub={sub} />
      <SubNav items={items} label={M.settingsSections} />
      <div className="k-settings">{children}</div>
    </>
  );
}

export function Section({ title, description, children, aside, tone }: { title: Tx; description?: ReactNode; children: ReactNode; aside?: ReactNode; tone?: "danger" }) {
  const { tx } = useI18n();
  return (
    <section className="k-panel k-sec" data-tone={tone}>
      <header className="k-sec-head">
        <div>
          <h2>{tx(title)}</h2>
          {description && <p>{description}</p>}
        </div>
        {aside}
      </header>
      {children}
    </section>
  );
}

/* ---------- language ---------- */
/** A settings section with the four-language switcher. ProfileSettings already includes it. */
export function LanguageSettings() {
  const { tx } = useI18n();
  return (
    <Section title={M.language} description={tx(M.languageDesc)}>
      <LanguageSwitcher variant="row" />
    </Section>
  );
}

/* ---------- profile ---------- */
export function ProfileSettings({ deleteNote }: { /** What deleting this account removes, in this app and for this role. */ deleteNote: ReactNode }) {
  const { profile, updateName, signOut, changePassword, deleteAccount } = useAuth();
  const { tx, rich, date, ago } = useI18n();
  const toast = useToast();
  const router = useRouter();
  const id = useId();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState<"name" | "password" | "delete" | null>(null);
  const [pw, setPw] = useState({ next: "", again: "" });
  const [pwError, setPwError] = useState<string | null>(null);
  const [save, setSave] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [understood, setUnderstood] = useState(false);
  useEffect(() => { if (profile) setName(profile.name === "You" ? "" : profile.name); }, [profile]);
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "";
  const dirty = !!profile && name.trim() !== (profile.name === "You" ? "" : profile.name);

  async function saveName(e: FormEvent) {
    e.preventDefault();
    setBusy("name");
    const err = await updateName(name);
    setBusy(null);
    toast(err ?? tx(M.profileSaved), err ? "bad" : "good");
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault();
    if (pw.next.length < 8) return setPwError(tx(M.passwordWeak));
    if (pw.next !== pw.again) return setPwError(tx(M.pwMismatch));
    setBusy("password"); setPwError(null);
    const err = await changePassword(pw.next);
    setBusy(null);
    if (err) return setPwError(err);
    setPw({ next: "", again: "" });
    toast(tx(M.pwChanged), "good");
  }

  return (
    <>
      <Section title={M.yourProfile} description={tx(M.profileDesc)}>
        <form className="k-profile" onSubmit={saveName}>
          <Avatar name={name || profile?.name || "?"} size={64} />
          <div className="k-profile-fields">
            <Field label={M.fullName}>
              <input className="k-input" value={name} maxLength={80} autoComplete="name" placeholder={tx(M.yourName)} onChange={(e) => setName(e.target.value)} />
            </Field>
            {profile?.demo ? (
              <div className="k-field">
                <span className="k-field-label">{tx(M.email)}</span>
                <p className="k-demo-note">{rich(M.demoNoCreds, { keep: <button type="button" className="k-link" onClick={() => setSave(true)}>{tx(M.keepWorkspace)}</button> })}</p>
              </div>
            ) : (
              <Field label={M.email} hint={tx(M.emailChangeHint)}>
                <input className="k-input" dir="ltr" value={profile?.email ?? ""} readOnly aria-readonly="true" />
              </Field>
            )}
            <div className="k-row-end">
              <Button type="submit" variant="primary" busy={busy === "name"} disabled={!dirty || !name.trim()}>{tx(M.saveProfile)}</Button>
            </div>
          </div>
        </form>
      </Section>

      <LanguageSettings />

      {profile && !profile.demo && (
        <Section title={M.password} description={tx(M.pwDesc)}>
          <form className="k-pw-form" onSubmit={savePassword} noValidate>
            <input type="text" autoComplete="username" value={profile.email} readOnly hidden />
            <div className="k-field">
              <label className="k-field-label" htmlFor={`${id}-new`}>{tx(M.newPassword)}</label>
              <PasswordInput id={`${id}-new`} value={pw.next} onChange={(v) => setPw({ ...pw, next: v })} autoComplete="new-password" />
            </div>
            <div className="k-field">
              <label className="k-field-label" htmlFor={`${id}-again`}>{tx(M.typeAgain)}</label>
              <PasswordInput id={`${id}-again`} value={pw.again} onChange={(v) => setPw({ ...pw, again: v })} autoComplete="new-password" />
            </div>
            {pwError && <p className="k-form-error" role="alert">{pwError}</p>}
            <div className="k-row-end"><Button type="submit" busy={busy === "password"} disabled={!pw.next || !pw.again}>{tx(M.changePassword)}</Button></div>
          </form>
        </Section>
      )}

      <Section title={M.session} description={tx(M.sessionDesc)}>
        <dl className="k-facts">
          <div><dt>{tx(M.timeZone)}</dt><dd><bdi dir="ltr">{tz.replace(/_/g, " ")}</bdi></dd></div>
          <div><dt>{tx(M.accountCreated)}</dt><dd>{profile ? `${date(profile.createdAt, { month: "long", day: "numeric", year: "numeric" })} (${ago(profile.createdAt)})` : "–"}</dd></div>
          <div><dt>{tx(M.accountType)}</dt><dd>{tx(profile?.demo ? M.demoType : M.savedType)}</dd></div>
        </dl>
        <div className="k-row-end">
          <Button onClick={async () => { await signOut(); router.replace("/"); }}>{tx(M.signOut)}</Button>
        </div>
      </Section>

      <Section title={M.deleteAccount} tone="danger" description={deleteNote}>
        <div className="k-row-end">
          <Button variant="danger" onClick={() => { setUnderstood(false); setConfirm(true); }}>{tx(M.deleteAccount)}</Button>
        </div>
      </Section>

      <SaveDemoDialog open={save} onClose={() => setSave(false)} />
      <Modal open={confirm} onClose={() => setConfirm(false)} title={M.deleteYourAccount}
        footer={<><Button variant="ghost" onClick={() => setConfirm(false)}>{tx(M.cancel)}</Button><Button variant="danger" disabled={!understood} busy={busy === "delete"} onClick={async () => {
          setBusy("delete");
          const err = await deleteAccount();
          setBusy(null);
          if (err) return toast(err, "bad");
          setConfirm(false);
          router.replace("/");
        }}>{tx(M.deleteForGood)}</Button></>}>
        <p>{deleteNote}</p>
        <label className="k-check-line"><input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} /><span>{tx(M.understand)}</span></label>
      </Modal>
    </>
  );
}

/* ---------- team ---------- */
export type TeamRole = { value: string; label: Tx; description: Tx; invitable?: boolean };
export type TeamMember = {
  id: string; name: string; email?: string; detail?: string; role: string; color?: string; you?: boolean;
  status: "active" | "no-login";
  /** What the people who manage the team may do with this person. */
  canChangeRole?: boolean; canRemove?: boolean; canInvite?: boolean;
};
export type TeamInvite = { id: string; email: string; role: string; token: string; createdAt: string; expiresAt: string; memberId?: string | null };
export type TeamApi = {
  load: () => Promise<{ members: TeamMember[]; invites: TeamInvite[] }>;
  /** Creates an invitation and returns its token, or an error message. */
  invite: (email: string, role: string, memberId?: string) => Promise<{ token: string } | { error: string }>;
  revoke: (inviteId: string) => Promise<string | null>;
  setRole?: (memberId: string, role: string) => Promise<string | null>;
  remove?: (memberId: string) => Promise<string | null>;
  removeLabel?: Tx;
  removeNote?: (m: TeamMember) => Tx;
};

const EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;
const inviteUrl = (token: string) => `${typeof location === "undefined" ? "" : location.origin}/join?token=${token}`;

function CopyLink({ token }: { token: string }) {
  const toast = useToast();
  const { tx } = useI18n();
  const url = inviteUrl(token);
  return (
    <div className="k-copy">
      <input className="k-input" dir="ltr" value={url} readOnly aria-label={tx(M.inviteLink)} onFocus={(e) => e.currentTarget.select()} />
      <Button onClick={async () => {
        try { await navigator.clipboard.writeText(url); toast(tx(M.linkCopied), "good"); } catch { toast(tx(M.selectAndCopy), "neutral"); }
      }}>{tx(M.copyLink)}</Button>
    </div>
  );
}

export function TeamSettings({ api, roles, seats, canManage, intro, startOpen, planHref, onChange }: {
  api: TeamApi; roles: TeamRole[]; seats?: number | null; canManage: boolean; intro?: ReactNode; startOpen?: boolean; planHref?: string;
  /** Called after the team changed, so the app can refresh its own copy. */
  onChange?: () => void;
}) {
  const toast = useToast();
  const { tx, rich, plural, ago, lang } = useI18n();
  const [data, setData] = useState<{ members: TeamMember[]; invites: TeamInvite[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const invitable = roles.filter((r) => r.invitable !== false);
  const [dialog, setDialog] = useState<{ member?: TeamMember } | null>(null);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(invitable[0]?.value ?? "");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<{ token: string; email: string } | null>(null);
  const [removing, setRemoving] = useState<TeamMember | null>(null);

  const reload = useCallback(async () => {
    try { setData(await api.load()); setFailed(false); } catch { setFailed(true); }
  }, [api]);
  useEffect(() => { reload(); }, [reload]);
  useEffect(() => { if (startOpen && canManage) setDialog({}); }, [startOpen, canManage]);

  const open = useMemo(() => (data?.invites ?? []).filter((i) => new Date(i.expiresAt).getTime() > Date.now()), [data]);
  const used = (data?.members.length ?? 0) + open.filter((i) => !i.memberId).length;
  const full = seats != null && used >= seats;
  const label = (v: string) => { const r = roles.find((x) => x.value === v); return r ? tx(r.label) : v; };
  const changed = () => { reload(); onChange?.(); };
  const removeLabel = tx(api.removeLabel ?? M.remove);
  function daysLeft(iso: string) {
    const d = Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000);
    return d <= 0 ? tx(M.expired) : d === 1 ? tx(M.expiresTomorrow) : plural(d, P.expiresIn);
  }

  function openInvite(member?: TeamMember) {
    setEmail(""); setError(null); setCreated(null);
    setRole(member && invitable.some((r) => r.value === member.role) ? member.role : invitable[0]?.value ?? "");
    setDialog({ member });
  }

  async function invite(e?: FormEvent) {
    e?.preventDefault();
    const em = email.trim().toLowerCase();
    if (!EMAIL.test(em)) return setError(tx(M.enterValidEmail));
    setBusy("invite"); setError(null);
    const r = await api.invite(em, role, dialog?.member?.id);
    setBusy(null);
    if ("error" in r) return setError(r.error);
    setCreated({ token: r.token, email: em });
    changed();
  }

  async function act(key: string, run: () => Promise<string | null>, ok: string) {
    setBusy(key);
    const err = await run();
    setBusy(null);
    toast(err ?? ok, err ? "bad" : "good");
    if (!err) changed();
    return !err;
  }

  if (failed) return <Section title={M.team}><Empty title={M.teamLoadFailed} body={tx(M.checkConnection)} action={<Button onClick={reload}>{tx(M.tryAgain)}</Button>} /></Section>;
  if (!data) return <Section title={M.team}><Skeleton h={180} /></Section>;

  return (
    <Section
      title={M.team}
      description={intro ?? tx(M.teamDesc)}
      aside={canManage ? <Button variant="primary" onClick={() => openInvite()} disabled={full}>{tx(M.inviteTeammate)}</Button> : undefined}
    >
      {seats != null && <Meter label={M.seats} value={used} max={seats} />}
      <ul className="k-team">
        {data.members.map((m) => (
          <li key={m.id}>
            <Avatar name={m.name} size={36} color={m.color} />
            <span className="k-team-who">
              <strong>{m.name}{m.you && <em> {tx(M.youParen)}</em>}</strong>
              <small>{m.email || m.detail ? <>{m.email && <bdi dir="ltr">{m.email}</bdi>}{m.email && m.detail && " · "}{m.detail}</> : (m.status === "no-login" ? tx(M.noSignInYet) : "")}</small>
            </span>
            {canManage && m.canChangeRole && api.setRole ? (
              <select className="k-select k-team-role" aria-label={tx(M.roleFor, { name: m.name })} value={m.role} disabled={busy === `role:${m.id}`}
                onChange={(e) => { const next = e.target.value; act(`role:${m.id}`, () => api.setRole!(m.id, next), tx(M.nowRole, { name: m.name, role: lang === "en" || lang === "fr" ? label(next).toLowerCase() : label(next) })); }}>
                {invitable.map((r) => <option key={r.value} value={r.value}>{tx(r.label)}</option>)}
              </select>
            ) : <Badge tone={m.you ? "accent" : "neutral"}>{label(m.role)}</Badge>}
            <span className="k-team-act">
              {canManage && m.status === "no-login" && m.canInvite
                ? <button type="button" className="k-link" onClick={() => openInvite(m)} disabled={open.some((i) => i.memberId === m.id)}>{tx(open.some((i) => i.memberId === m.id) ? M.invited : M.giveSignIn)}</button>
                : canManage && m.canRemove && api.remove
                  ? <button type="button" className="k-link k-link-bad" onClick={() => setRemoving(m)}>{removeLabel}</button>
                  : <span className="k-team-state">{tx(m.status === "no-login" ? M.noSignIn : M.active)}</span>}
            </span>
          </li>
        ))}
      </ul>

      {canManage && open.length > 0 && (
        <div className="k-invites">
          <h3>{tx(M.pendingInvites)}</h3>
          <ul className="k-team">
            {open.map((i) => (
              <li key={i.id}>
                <Avatar name={i.email} size={36} />
                <span className="k-team-who"><strong><bdi dir="ltr">{i.email}</bdi></strong><small>{tx(M.invitedAgo, { ago: ago(i.createdAt), left: daysLeft(i.expiresAt) })}</small></span>
                <Badge tone="warn">{label(i.role)}</Badge>
                <span className="k-team-act">
                  <button type="button" className="k-link" onClick={async () => {
                    try { await navigator.clipboard.writeText(inviteUrl(i.token)); toast(tx(M.inviteCopied), "good"); } catch { setCreated({ token: i.token, email: i.email }); setDialog({}); }
                  }}>{tx(M.copyLink)}</button>
                  <button type="button" className="k-link k-link-bad" disabled={busy === `rev:${i.id}`} onClick={() => act(`rev:${i.id}`, () => api.revoke(i.id), tx(M.inviteRevoked))}>{tx(M.revoke)}</button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {canManage && full && <p className="k-note-line">{tx(M.seatsFull)}{planHref && <> {rich(M.changePlanToInvite, { change: <Link href={planHref}>{tx(M.changePlan)}</Link> })}</>}</p>}
      {canManage && <p className="k-note-line">{tx(M.inviteNote)}</p>}

      <Modal open={!!dialog} onClose={() => setDialog(null)} title={created ? M.inviteReady : dialog?.member ? tx(M.giveNameSignIn, { name: dialog.member.name }) : M.inviteATeammate}
        footer={created
          ? <Button variant="primary" onClick={() => setDialog(null)}>{tx(M.done)}</Button>
          : <><Button variant="ghost" onClick={() => setDialog(null)}>{tx(M.cancel)}</Button><Button variant="primary" onClick={() => invite()} busy={busy === "invite"}>{tx(M.createInvite)}</Button></>}>
        {created ? (
          <div className="k-stack">
            <p>{rich(M.sendLinkTo, { email: <strong><bdi dir="ltr">{created.email}</bdi></strong> })}</p>
            <CopyLink token={created.token} />
            <p className="k-note-line">{tx(M.linkOnce)}</p>
          </div>
        ) : (
          <form onSubmit={invite} className="k-stack" noValidate>
            {dialog?.member && <p>{tx(M.memberOnSchedule, { name: dialog.member.name, what: tx(dialog.member.role === "practitioner" ? M.ownAppointments : M.theApp) })}</p>}
            <Field label={M.emailAddress}><input className="k-input" type="email" dir="ltr" value={email} maxLength={254} onChange={(e) => setEmail(e.target.value)} placeholder={tx(M.emailPlaceholder)} /></Field>
            <fieldset className="k-roles">
              <legend className="k-field-label">{tx(M.role)}</legend>
              {invitable.map((r) => (
                <label key={r.value} className="k-role">
                  <input type="radio" name="role" value={r.value} checked={role === r.value} onChange={() => setRole(r.value)} />
                  <span><strong>{tx(r.label)}</strong><small>{tx(r.description)}</small></span>
                </label>
              ))}
            </fieldset>
            {error && <p className="k-form-error" role="alert">{error}</p>}
          </form>
        )}
      </Modal>

      <Modal open={!!removing} onClose={() => setRemoving(null)} title={removing ? tx(M.removeTitle, { action: removeLabel, name: removing.name }) : ""}
        footer={<><Button variant="ghost" onClick={() => setRemoving(null)}>{tx(M.cancel)}</Button><Button variant="danger" busy={!!removing && busy === `rm:${removing.id}`} onClick={async () => {
          if (!removing || !api.remove) return;
          const m = removing;
          if (await act(`rm:${m.id}`, () => api.remove!(m.id), tx(M.wasRemoved, { name: m.name }))) setRemoving(null);
        }}>{removeLabel}</Button></>}>
        {removing && <p>{api.removeNote ? tx(api.removeNote(removing)) : tx(M.removeDefaultNote, { name: removing.name })}</p>}
      </Modal>
    </Section>
  );
}

/* ---------- plan & usage ---------- */
/** A plan. `name`, `blurb` and each feature accept a plain string or a `{ en, fr, ar, da }` object. */
export type Plan = { id: string; name: Tx; price: number; blurb: Tx; features: Tx[]; limits: Record<string, number | null>; popular?: boolean };
export type Usage = { key: string; label: Tx; used: number; unit?: Tx };

/** The plan a workspace is on, falling back to `fallback` while it loads. */
export function planOf(plans: Plan[], id: string | null | undefined, fallback: string) {
  return plans.find((p) => p.id === id) ?? plans.find((p) => p.id === fallback)!;
}

/** "Free" or the monthly price, in the current language. Used by the plan settings and the landing pricing cards. */
export function usePlanPrice(currency = "USD") {
  const { tx, money } = useI18n();
  return useCallback((n: number) => (n === 0 ? tx(M.free) : money(n, currency, { maximumFractionDigits: 0 })), [tx, money, currency]);
}

export function PlanSettings({ plans, current, usage, currency = "USD", canChange, lockedNote, onChange }: {
  plans: Plan[]; current: Plan; usage: Usage[] | null; currency?: string; canChange: boolean; lockedNote?: Tx;
  /** Switches the plan on the server. Returns an error message, or null. */
  onChange: (id: string) => Promise<string | null>;
}) {
  const toast = useToast();
  const { tx, list, lang } = useI18n();
  const [pick, setPick] = useState<Plan | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const price = usePlanPrice(currency);
  const over = (p: Plan) => (usage ?? []).filter((u) => p.limits[u.key] != null && u.used > (p.limits[u.key] as number));
  const pickName = pick ? tx(pick.name) : "";

  async function confirm() {
    if (!pick) return;
    setBusy(true); setError(null);
    const err = await onChange(pick.id);
    setBusy(false);
    if (err) return setError(err);
    toast(tx(M.nowOnPlan, { name: tx(pick.name) }), "good");
    setPick(null);
  }

  return (
    <>
      <Section title={M.currentPlan} description={current.price ? tx(M.perMonthSentence, { price: price(current.price) }) : tx(M.freeUpgrade)} aside={<Badge tone="accent">{tx(current.name)}</Badge>}>
        {!usage ? <Empty title={M.loadingUsage} /> : (
          <div className="k-meters">
            {usage.map((u) => <Meter key={u.key} label={u.label} value={u.used} max={current.limits[u.key] ?? null} unit={u.unit} />)}
          </div>
        )}
      </Section>
      <div className="k-plans">
        {plans.map((p) => {
          const isCurrent = p.id === current.id;
          const name = tx(p.name);
          return (
            <article key={p.id} className="k-panel k-plan" data-current={isCurrent || undefined} data-popular={p.popular || undefined}>
              <header>
                <h3>{name}{p.popular && <Badge tone="accent">{tx(M.mostPopular)}</Badge>}</h3>
                <p className="k-plan-price"><b>{price(p.price)}</b>{p.price > 0 && <span>{tx(M.slashMonth)}</span>}</p>
                <p className="k-plan-blurb">{tx(p.blurb)}</p>
              </header>
              <ul>{p.features.map((f, i) => <li key={i}>{tx(f)}</li>)}</ul>
              {isCurrent ? <Button disabled>{tx(M.currentPlan)}</Button>
                : <Button variant={p.price > current.price ? "primary" : "secondary"} disabled={!canChange} onClick={() => { setError(null); setPick(p); }}>{tx(p.price > current.price ? M.upgradeTo : M.switchTo, { name })}</Button>}
            </article>
          );
        })}
      </div>
      <p className="k-note-line">{canChange ? tx(M.noBilling) : tx(lockedNote ?? M.ownerOnlyPlan)}</p>
      <Modal open={!!pick} onClose={() => setPick(null)} title={pick ? tx(M.switchToQ, { name: pickName }) : ""}
        footer={<><Button variant="ghost" onClick={() => setPick(null)}>{tx(M.cancel)}</Button><Button variant="primary" busy={busy} disabled={!!pick && over(pick).length > 0} onClick={confirm}>{tx(M.confirmSwitch)}</Button></>}>
        {pick && (
          <>
            <p>{tx(M.limitsApply, { name: pickName, price: pick.price ? tx(M.limitsPrice, { price: price(pick.price) }) : "" })}</p>
            {over(pick).length > 0 && (
              <p className="k-warn-line" role="alert">{tx(M.aboveLimit, { name: pickName, what: list(over(pick).map((u) => (lang === "en" ? tx(u.label).toLowerCase() : tx(u.label)))) })}</p>
            )}
            {error && <p className="k-form-error" role="alert">{error}</p>}
          </>
        )}
      </Modal>
    </>
  );
}
