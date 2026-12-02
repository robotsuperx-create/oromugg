"use client";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M } from "./messages";
import { Popover } from "./popover";

/** Something that needs the user's attention, derived from the workspace's own data. */
export type Notice = {
  id: string;
  title: Tx;
  body?: Tx;
  href?: string;
  at: string;
  tone?: "neutral" | "good" | "warn" | "bad" | "accent";
};

type Ctx = { items: Notice[]; unread: number; isRead: (id: string) => boolean; markRead: (id: string) => void; markAll: () => void };
const C = createContext<Ctx | null>(null);
export const useNotifications = () => useContext(C);

export function NotificationsProvider({ items, storageKey, children }: { items: Notice[]; storageKey: string; children: ReactNode }) {
  const key = `${storageKey}-read`;
  const [read, setRead] = useState<Set<string>>(new Set());
  useEffect(() => {
    try { setRead(new Set(JSON.parse(localStorage.getItem(key) ?? "[]"))); } catch { /* storage blocked */ }
  }, [key]);
  const save = useCallback((s: Set<string>) => {
    setRead(s);
    try { localStorage.setItem(key, JSON.stringify([...s].slice(-300))); } catch { /* ignore */ }
  }, [key]);
  const sorted = useMemo(() => [...items].sort((a, b) => b.at.localeCompare(a.at)), [items]);
  const value = useMemo<Ctx>(() => ({
    items: sorted,
    unread: sorted.filter((i) => !read.has(i.id)).length,
    isRead: (id) => read.has(id),
    markRead: (id) => { if (!read.has(id)) save(new Set([...read, id])); },
    markAll: () => save(new Set([...read, ...sorted.map((i) => i.id)])),
  }), [sorted, read, save]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function NotificationsButton({ placement = "bottom-start", className = "" }: { placement?: "bottom-start" | "bottom-end"; className?: string }) {
  const ctx = useNotifications();
  const { tx, ago } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  if (!ctx) return null;
  const { items, unread, isRead, markRead, markAll } = ctx;
  return (
    <>
      <button ref={btn} type="button" className={`k-bell ${className}`} aria-label={unread ? tx(M.notificationsUnread, { n: unread }) : tx(M.notifications)} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9a6 6 0 1112 0c0 5 2 6.5 2 6.5H4S6 14 6 9z" /><path d="M10 19a2 2 0 004 0" /></svg>
        {unread > 0 && <span className="k-bell-n" aria-hidden>{unread > 9 ? "9+" : unread}</span>}
      </button>
      <Popover anchor={btn} open={open} onClose={close} placement={placement} label={tx(M.notifications)} className="k-notes" width={360}>
        <header className="k-notes-head">
          <h2>{tx(M.notifications)}</h2>
          {unread > 0 && <button type="button" className="k-link" onClick={markAll}>{tx(M.markAllRead)}</button>}
        </header>
        {items.length === 0 ? (
          <div className="k-notes-empty"><p>{tx(M.caughtUp)}</p><span>{tx(M.caughtUpNote)}</span></div>
        ) : (
          <ul className="k-notes-list">
            {items.map((n) => (
              <li key={n.id}>
                <button
                  type="button" data-menuitem className="k-note" data-unread={!isRead(n.id) || undefined} data-tone={n.tone ?? "neutral"}
                  onClick={() => { markRead(n.id); setOpen(false); if (n.href) router.push(n.href); }}
                >
                  <span className="k-note-dot" aria-hidden />
                  <span className="k-note-main">
                    <strong>{tx(n.title)}</strong>
                    {n.body && <span>{tx(n.body)}</span>}
                  </span>
                  <time dateTime={n.at}>{ago(n.at, "short")}</time>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Popover>
    </>
  );
}
