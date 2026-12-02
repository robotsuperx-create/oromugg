"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { DemoBar } from "./account";
import { useAuth } from "./auth";
import { HotkeysProvider, Keys, useHotkeyList, useHotkeys, type Hotkey } from "./hotkeys";
import { isLang, translate, txAll, type Lang, type Tx } from "./i18n-core";
import { currentLang, LanguageSwitcher, relative, useI18n } from "./i18n";
import { M } from "./messages";
import { NotificationsButton, NotificationsProvider, type Notice } from "./notifications";
import { CommandPalette, type PaletteItem, type PaletteSearch } from "./palette";
import { Popover } from "./popover";

/* ---------- Button ---------- */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger"; size?: "sm" | "md"; busy?: boolean };
export function Button({ variant = "secondary", size = "md", busy, className = "", children, disabled, ...rest }: BtnProps) {
  return (
    <button {...rest} disabled={disabled || busy} aria-busy={busy || undefined} className={`k-btn k-btn-${variant} k-btn-${size} ${className}`}>
      {busy && <span className="k-spin" aria-hidden />}
      {children}
    </button>
  );
}

/* ---------- Badge ---------- */
export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "good" | "warn" | "bad" | "accent"; children: ReactNode }) {
  return <span className={`k-badge k-badge-${tone}`}>{children}</span>;
}

/* ---------- Field ---------- */
export function Field({ label, hint, children }: { label: Tx; hint?: ReactNode; children: ReactNode }) {
  const { tx } = useI18n();
  return (
    <label className="k-field">
      <span className="k-field-label">{tx(label)}</span>
      {children}
      {hint && <span className="k-field-hint">{hint}</span>}
    </label>
  );
}

/* ---------- Switch ---------- */
export function Switch({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: Tx; disabled?: boolean }) {
  const { tx } = useI18n();
  return (
    <label className="k-switch">
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden />
      <span className="k-sr">{tx(label)}</span>
    </label>
  );
}

/* ---------- Empty state ---------- */
export function Empty({ title, body, action }: { title: Tx; body?: ReactNode; action?: ReactNode }) {
  const { tx } = useI18n();
  return (
    <div className="k-empty">
      <p className="k-empty-title">{tx(title)}</p>
      {body && <p className="k-empty-body">{body}</p>}
      {action}
    </div>
  );
}

export function Skeleton({ h = 16, w = "100%" }: { h?: number; w?: number | string }) {
  return <span className="k-skel" style={{ height: h, width: w }} aria-hidden />;
}

/* ---------- Avatar ---------- */
export function initials(name: string) {
  return name.replace(/^(dr|mr|mrs|ms)\.?\s+/i, "").split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}
export function Avatar({ name, size = 32, color }: { name: string; size?: number; color?: string }) {
  return (
    <span className="k-avatar" aria-hidden style={{ width: size, height: size, fontSize: Math.round(size * 0.38), ...(color ? { ["--av" as string]: color } : {}) }}>
      {initials(name) || "?"}
    </span>
  );
}

/* ---------- Meter ---------- */
/** Usage against a limit; `max` null means unlimited. */
export function Meter({ label, value, max, unit }: { label: Tx; value: number; max: number | null; unit?: Tx }) {
  const { tx, num } = useI18n();
  const pct = max ? Math.min(1, value / max) : 0;
  return (
    <div className="k-meter" data-warn={max != null && pct >= 0.8 || undefined} data-full={max != null && value >= max || undefined}>
      <div className="k-meter-top">
        <span>{tx(label)}</span>
        <b>{num(value)}{max != null ? <> <small>{tx(M.meterOf, { max: num(max) })}</small></> : <small> · {tx(M.unlimited)}</small>}{unit && <small> {tx(unit)}</small>}</b>
      </div>
      <span className="k-meter-track" role="progressbar" aria-label={tx(label)} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max ?? undefined}>
        <span style={{ width: max ? `${pct * 100}%` : "6%" }} />
      </span>
    </div>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: Tx; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const { tx } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // Start on the first field (or an explicit [data-autofocus]) rather than the close button.
      const first = d.querySelector<HTMLElement>(".k-modal-body [data-autofocus], .k-modal-body input:not([type=hidden]):not([disabled]):not([readonly]), .k-modal-body textarea, .k-modal-body select");
      if (first) first.focus();
      else d.querySelector<HTMLElement>(".k-modal-foot .k-btn-primary, .k-modal-foot .k-btn-danger")?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={`k-modal ${wide ? "k-modal-wide" : ""}`} aria-labelledby={titleId} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="k-modal-inner">
        <header className="k-modal-head">
          <h2 id={titleId}>{tx(title)}</h2>
          <button className="k-icon-btn" onClick={onClose} aria-label={tx(M.close)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </header>
        <div className="k-modal-body">{children}</div>
        {footer && <footer className="k-modal-foot">{footer}</footer>}
      </div>
    </dialog>
  );
}

/* ---------- Toasts ---------- */
type Toast = { id: number; text: string; tone: "good" | "bad" | "neutral" };
/** Shows a short message at the bottom (inline end) of the screen. Pass a translated string or a Tx. */
const ToastCtx = createContext<(text: Tx, tone?: Toast["tone"]) => void>(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastHost({ children }: { children: ReactNode }) {
  const { tx } = useI18n();
  const [items, setItems] = useState<Toast[]>([]);
  const txRef = useRef(tx);
  txRef.current = tx;
  const push = useCallback((text: Tx, tone: Toast["tone"] = "neutral") => {
    const id = Date.now() + Math.random();
    setItems((x) => [...x, { id, text: txRef.current(text), tone }]);
    setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), 3600);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="k-toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`k-toast k-toast-${t.tone}`}>{t.text}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Sub navigation (settings tabs) ---------- */
export function SubNav({ items, label = M.sections }: { items: { href: string; label: Tx }[]; label?: Tx }) {
  const { tx } = useI18n();
  const path = usePathname();
  const ref = useRef<HTMLElement>(null);
  // on a narrow screen the tabs scroll sideways: keep the current one in view (either direction)
  useEffect(() => { ref.current?.querySelector<HTMLElement>("[aria-current=page]")?.scrollIntoView({ block: "nearest", inline: "nearest" }); }, [path]);
  return (
    <nav ref={ref} className="k-subnav" aria-label={tx(label)}>
      {items.map((i) => <Link key={i.href} href={i.href} aria-current={path === i.href ? "page" : undefined}>{tx(i.label)}</Link>)}
    </nav>
  );
}

/* ---------- App shell ---------- */
export type NavItem = { href: string; label: Tx; icon: ReactNode; count?: number; shortcut?: string };
type ShellCtx = { openPalette: () => void; openShortcuts: () => void };
const ShellC = createContext<ShellCtx>({ openPalette: () => {}, openShortcuts: () => {} });
export const useShell = () => useContext(ShellC);

export type AppShellProps = {
  /** Namespace for this app's browser storage, e.g. "supportly". */
  app: string;
  brand: ReactNode;
  nav: NavItem[];
  children: ReactNode;
  workspace?: string;
  workspaceNote?: Tx;
  sideExtra?: ReactNode;
  commands?: PaletteItem[];
  search?: PaletteSearch;
  searchPlaceholder?: Tx;
  notices?: Notice[];
  accountLinks?: { href: string; label: Tx }[];
  hotkeys?: Hotkey[];
};

const NO_NOTICES: Notice[] = [];

export function AppShell(props: AppShellProps) {
  const { session, ready } = useAuth();
  const { tx } = useI18n();
  const router = useRouter();
  useEffect(() => {
    if (ready && !session) router.replace("/");
  }, [ready, session, router]);
  if (!ready || !session) {
    return <div className="k-boot"><span className="k-spin" aria-label={tx(M.loading)} /></div>;
  }
  return (
    <HotkeysProvider>
      <NotificationsProvider items={props.notices ?? NO_NOTICES} storageKey={`${props.app}-notices`}>
        <Shell {...props} />
      </NotificationsProvider>
    </HotkeysProvider>
  );
}

const SearchIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>;
const KeyboardIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></svg>;

function Shell({ app, brand, nav, children, workspace, workspaceNote, sideExtra, commands, search, searchPlaceholder, notices, accountLinks, hotkeys }: AppShellProps) {
  const { tx } = useI18n();
  const path = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [palette, setPalette] = useState(false);
  const [help, setHelp] = useState(false);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menu]);

  const items = useMemo<PaletteItem[]>(() => [
    ...nav.map((n) => ({ id: `nav:${n.href}`, label: n.label, group: M.gJump, href: n.href, icon: n.icon, shortcut: n.shortcut })),
    ...(commands ?? []),
    { id: "help:shortcuts", label: M.shortcuts, group: M.gHelp, run: () => setHelp(true), shortcut: "?", icon: <KeyboardIcon /> },
  ], [nav, commands]);

  useHotkeys([
    { keys: "mod+k", label: M.searchOrJump, group: M.gGeneral, allowInInput: true, allowInModal: true, run: () => { if (!document.querySelector("dialog[open]")) setPalette((o) => !o); } },
    { keys: "/", label: M.search, group: M.gGeneral, hidden: true, run: () => setPalette(true) },
    { keys: "?", label: M.showShortcuts, group: M.gGeneral, run: () => setHelp(true) },
    ...nav.filter((n) => n.shortcut).map((n) => ({ keys: n.shortcut!, label: txAll((l) => translate(M.goTo, l, { label: translate(n.label, l) })), group: M.gNavigation, run: () => router.push(n.href) })),
    ...(hotkeys ?? []),
  ]);

  const ctx = useMemo(() => ({ openPalette: () => setPalette(true), openShortcuts: () => setHelp(true) }), []);
  const home = nav[0]?.href ?? "/";
  const then = tx(M.then);
  return (
    <ShellC.Provider value={ctx}>
      <div className="k-shell" data-menu={menu || undefined}>
        <a href="#main" className="k-skip">{tx(M.skip)}</a>
        <aside className="k-side" aria-label={tx(M.sidebar)}>
          <div className="k-side-top">
            <Link href={home} className="k-side-brand" aria-label={tx(M.home)}>{brand}</Link>
            {notices && <NotificationsButton className="k-side-bell" />}
          </div>
          <button type="button" className="k-search" onClick={() => setPalette(true)}>
            <SearchIcon /><span>{tx(M.search)}</span><Keys keys="mod+k" />
          </button>
          {workspace && (
            <div className="k-side-ws">
              <span>{workspace}</span>
              {workspaceNote && <small>{tx(workspaceNote)}</small>}
            </div>
          )}
          <nav className="k-nav" aria-label={tx(M.mainNav)}>
            {nav.map((n) => {
              const active = path === n.href || path.startsWith(n.href + "/");
              const label = tx(n.label);
              return (
                <Link key={n.href} href={n.href} className="k-nav-item" aria-current={active ? "page" : undefined} title={n.shortcut ? `${label} (${n.shortcut.toUpperCase().replace(" ", ` ${then} `)})` : undefined}>
                  <span className="k-nav-icon" aria-hidden>{n.icon}</span>
                  <span>{label}</span>
                  {!!n.count && <span className="k-nav-count">{n.count}</span>}
                </Link>
              );
            })}
          </nav>
          {sideExtra && <div className="k-side-extra">{sideExtra}</div>}
          <div className="k-side-foot">
            <LanguageSwitcher variant="select" className="k-side-lang" />
            <AccountMenu links={accountLinks ?? []} onShortcuts={() => setHelp(true)} storage={app} />
          </div>
        </aside>
        <div className="k-scrim" onClick={() => setMenu(false)} aria-hidden />
        <header className="k-topbar">
          <button className="k-menu-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label={tx(M.menu)}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
          <Link href={home} className="k-topbar-brand" aria-label={tx(M.home)}>{brand}</Link>
          <span className="k-topbar-actions">
            <button type="button" className="k-icon-btn k-topbar-btn" aria-label={tx(M.search)} onClick={() => setPalette(true)}><SearchIcon /></button>
            {notices && <NotificationsButton placement="bottom-end" className="k-topbar-btn" />}
          </span>
        </header>
        <main className="k-main" id="main" tabIndex={-1}><DemoBar />{children}</main>
        <CommandPalette open={palette} onClose={() => setPalette(false)} items={items} search={search} storageKey={app} placeholder={searchPlaceholder} />
        <ShortcutsDialog open={help} onClose={() => setHelp(false)} />
      </div>
    </ShellC.Provider>
  );
}

function AccountMenu({ links, onShortcuts, storage }: { links: { href: string; label: Tx }[]; onShortcuts: () => void; storage: string }) {
  const { profile, signOut } = useAuth();
  const { tx } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const name = !profile || profile.name === "You" ? tx(M.you) : profile.name;
  return (
    <>
      <button ref={btn} type="button" className="k-account" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Avatar name={name} size={30} />
        <span className="k-account-who"><strong>{name}</strong><small>{tx(M.accountAndSettings)}</small></span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M7 15l5-5 5 5" /></svg>
      </button>
      <Popover anchor={btn} open={open} onClose={close} placement="top-start" label={tx(M.account)} className="k-menu" width={264}>
        <div className="k-menu-head">
          <Avatar name={name} size={36} />
          <span><strong>{name}</strong><small title={profile?.email} dir={profile?.email ? "ltr" : undefined}>{profile?.email || (profile?.demo ? tx(M.demoWorkspace) : "")}</small></span>
        </div>
        <div className="k-menu-sep" />
        {links.map((l) => <Link key={l.href} href={l.href} data-menuitem className="k-menu-item" onClick={close}>{tx(l.label)}</Link>)}
        <button type="button" data-menuitem className="k-menu-item" onClick={() => { close(); onShortcuts(); }}>{tx(M.shortcuts)}<Keys keys="?" /></button>
        <div className="k-menu-sep" />
        <button
          type="button" data-menuitem className="k-menu-item"
          onClick={async () => {
            close();
            try { Object.keys(localStorage).filter((k) => k.startsWith(`${storage}-palette-recent`)).forEach((k) => localStorage.removeItem(k)); } catch { /* ignore */ }
            await signOut();
            router.replace("/");
          }}
        >{tx(M.signOut)}</button>
      </Popover>
    </>
  );
}

function ShortcutsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { tx } = useI18n();
  const list = useHotkeyList();
  const groups = useMemo(() => {
    const m = new Map<string, { label: string; keys: string }[]>();
    for (const h of list) {
      const g = tx(h.group ?? M.gGeneral);
      const label = tx(h.label);
      if (!(m.get(g) ?? []).some((x) => x.keys === h.keys)) m.set(g, [...(m.get(g) ?? []), { label, keys: h.keys }]);
    }
    const order = [tx(M.gGeneral), tx(M.gNavigation)];
    return [...m.entries()].sort((a, b) => (order.indexOf(a[0]) + 1 || 9) - (order.indexOf(b[0]) + 1 || 9));
  }, [list, tx]);
  return (
    <Modal open={open} onClose={onClose} title={M.shortcuts}>
      <div className="k-sc">
        {groups.map(([g, hs]) => (
          <section key={g} className="k-sc-group">
            <h3>{g}</h3>
            <ul>{hs.map((h) => <li key={h.keys + h.label}><span>{h.label}</span><Keys keys={h.keys} /></li>)}</ul>
          </section>
        ))}
      </div>
    </Modal>
  );
}

export function PageHead({ title, sub, actions }: { title: Tx; sub?: ReactNode; actions?: ReactNode }) {
  const { tx } = useI18n();
  return (
    <header className="k-page-head">
      <div>
        <h1>{tx(title)}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {actions && <div className="k-page-actions">{actions}</div>}
    </header>
  );
}

/* ---------- formatting ---------- */
/**
 * "3 min ago", "yesterday", "in 2 days", in `lang` or else the current language. Inside a component
 * prefer `useI18n().ago(iso)`, which also re-renders when the language changes.
 */
export function timeAgo(iso: string, lang?: Lang) {
  return relative(new Date(iso), lang && isLang(lang) ? lang : currentLang());
}
