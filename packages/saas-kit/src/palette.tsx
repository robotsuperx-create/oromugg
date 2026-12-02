"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Keys } from "./hotkeys";
import type { Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M } from "./messages";

export type PaletteItem = {
  id: string;
  label: Tx;
  group: Tx;
  hint?: Tx;
  icon?: ReactNode;
  href?: string;
  run?: () => void;
  keywords?: string;
  shortcut?: string;
};
/** Searches the app's own records (customers, invoices…) as the user types. */
export type PaletteSearch = (q: string) => Promise<PaletteItem[]>;

const RECENT_MAX = 5;
/** An item with its text resolved to the current language. */
type Item = Omit<PaletteItem, "label" | "group" | "hint"> & { label: string; group: string; hint?: string };
type Stored = Pick<Item, "id" | "label" | "group" | "hint" | "href">;

function readRecent(key: string): Stored[] {
  try { return JSON.parse(localStorage.getItem(key) ?? "[]"); } catch { return []; }
}
function matches(item: Item, words: string[]) {
  const hay = `${item.label} ${item.group} ${item.hint ?? ""} ${item.keywords ?? ""}`.toLowerCase();
  return words.every((w) => hay.includes(w));
}

/** ⌘K command palette: jump to pages, run actions and search records, all from the keyboard. */
export function CommandPalette({ open, onClose, items: raw, search, storageKey, placeholder = M.searchOrJump }: {
  open: boolean; onClose: () => void; items: PaletteItem[]; search?: PaletteSearch; storageKey: string; placeholder?: Tx;
}) {
  const router = useRouter();
  const { tx } = useI18n();
  const resolve = useCallback((i: PaletteItem): Item => ({ ...i, label: tx(i.label), group: tx(i.group), hint: i.hint == null ? undefined : tx(i.hint) }), [tx]);
  const items = useMemo(() => raw.map(resolve), [raw, resolve]);
  const RECENT = tx(M.recent);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [found, setFound] = useState<PaletteItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState<Stored[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const recentKey = `${storageKey}-palette-recent`;

  useEffect(() => {
    if (!open) return;
    setQ(""); setSel(0); setFound([]);
    setRecent(readRecent(recentKey));
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => input.current?.focus(), 10);
    try {
      localStorage.setItem(`${storageKey}-palette-used`, "true");
      dispatchEvent(new CustomEvent("k-store", { detail: `${storageKey}-palette-used` }));
    } catch { /* storage blocked */ }
    return () => { clearTimeout(t); prev?.focus?.(); };
  }, [open, recentKey, storageKey]);

  // records search, debounced; stale responses are dropped
  useEffect(() => {
    const term = q.trim();
    if (!open || !search || term.length < 2) { setFound([]); setLoading(false); return; }
    let live = true;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await search(term);
        if (live) setFound(res);
      } catch { if (live) setFound([]); }
      finally { if (live) setLoading(false); }
    }, 160);
    return () => { live = false; clearTimeout(t); };
  }, [q, open, search]);

  const results = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) {
      const rec = recent
        .map((r) => items.find((i) => i.id === r.id) ?? (r.href ? { ...r, group: RECENT } : null))
        .filter(Boolean)
        .map((i) => ({ ...(i as Item), group: RECENT }));
      const ids = new Set(rec.map((r) => r.id));
      return [...rec, ...items.filter((i) => !ids.has(i.id))];
    }
    return [...items.filter((i) => matches(i, words)), ...found.map(resolve)];
  }, [q, items, found, recent, resolve, RECENT]);

  useEffect(() => { setSel((s) => Math.min(s, Math.max(0, results.length - 1))); }, [results.length]);
  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  function choose(item: Item) {
    if (item.href) {
      const entry: Stored = { id: item.id, label: item.label, group: item.group === RECENT ? tx(M.pages) : item.group, hint: item.hint, href: item.href };
      const next = [entry, ...readRecent(recentKey).filter((r) => r.id !== item.id)].slice(0, RECENT_MAX);
      try { localStorage.setItem(recentKey, JSON.stringify(next)); } catch { /* ignore */ }
    }
    onClose();
    if (item.run) item.run();
    else if (item.href) router.push(item.href);
  }

  if (!open || typeof document === "undefined") return null;
  let lastGroup = "";
  return createPortal(
    <div className="k-pal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="k-pal" role="dialog" aria-modal="true" aria-label={tx(M.commandPalette)}>
        <div className="k-pal-input">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input
            ref={input}
            role="combobox"
            aria-label={tx(M.searchOrJumpAria)}
            aria-expanded="true"
            aria-controls="k-pal-list"
            aria-activedescendant={results[sel] ? `k-pal-${sel}` : undefined}
            aria-autocomplete="list"
            placeholder={tx(placeholder)}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === "Escape") { e.preventDefault(); onClose(); }
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === "Enter" && results[sel]) { e.preventDefault(); choose(results[sel]); }
            }}
          />
          {loading && <span className="k-spin" aria-label={tx(M.searching)} />}
          <kbd className="k-pal-esc">Esc</kbd>
        </div>
        <ul id="k-pal-list" role="listbox" ref={list} className="k-pal-list" aria-label={tx(M.results)}>
          {results.map((r, i) => {
            const head = r.group !== lastGroup ? r.group : null;
            lastGroup = r.group;
            return (
              <li key={`${r.group}-${r.id}`} role="presentation">
                {head && <p className="k-pal-group" role="presentation">{head}</p>}
                <div
                  id={`k-pal-${i}`} data-i={i} role="option" aria-selected={i === sel} className="k-pal-item"
                  onMouseMove={() => sel !== i && setSel(i)}
                  onMouseDown={(e) => { e.preventDefault(); choose(r); }}
                >
                  <span className="k-pal-icon" aria-hidden>{r.icon ?? <Dot />}</span>
                  <span className="k-pal-label">{r.label}{r.hint && <small>{r.hint}</small>}</span>
                  {r.shortcut && <Keys keys={r.shortcut} />}
                </div>
              </li>
            );
          })}
          {!results.length && !loading && (
            <li className="k-pal-empty" role="presentation">
              {tx(M.noMatches, { q: q.trim() })}{search ? ` ${tx(M.tryRecords)}` : ""}
            </li>
          )}
        </ul>
        <p className="k-pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> {tx(M.toMove)}</span><span><kbd>↵</kbd> {tx(M.toOpen)}</span><span><kbd>Esc</kbd> {tx(M.toClose)}</span></p>
      </div>
    </div>,
    document.body,
  );
}

const Dot = () => <svg className="k-flip" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>;
