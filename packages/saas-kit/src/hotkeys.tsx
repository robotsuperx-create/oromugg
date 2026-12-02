"use client";
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import type { Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M } from "./messages";

/**
 * Keyboard shortcuts. `keys` is a single key ("c", "?", "/"), a modifier combo ("mod+k", where mod is
 * ⌘ on Apple devices and Ctrl elsewhere) or a two-key sequence ("g i"). Shortcuts are ignored while
 * typing in a field or while a dialog is open, unless the shortcut opts in.
 */
export type Hotkey = {
  keys: string;
  label: Tx;
  group?: Tx;
  run: (e: KeyboardEvent) => void;
  allowInInput?: boolean;
  allowInModal?: boolean;
  hidden?: boolean;
};

type Registry = { add: (id: string, h: Hotkey[]) => void; remove: (id: string) => void; list: () => Hotkey[] };
// The registry API is stable; the version changes whenever shortcuts are added or removed.
const Ctx = createContext<Registry | null>(null);
const VersionCtx = createContext(0);

export const isApple = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);

function isTyping(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  if (!el || !el.tagName) return false;
  return el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable;
}
const modalOpen = () => !!document.querySelector("dialog[open], [aria-modal='true']");

function token(e: KeyboardEvent) {
  const k = e.key === " " ? "space" : e.key.toLowerCase();
  if (e.metaKey || e.ctrlKey) return `mod+${k}`;
  if (e.altKey) return `alt+${k}`;
  return k;
}

export function HotkeysProvider({ children }: { children: ReactNode }) {
  const map = useRef(new Map<string, Hotkey[]>());
  const [version, setVersion] = useState(0);
  const pending = useRef<{ key: string; at: number } | null>(null);

  const add = useCallback((id: string, h: Hotkey[]) => { map.current.set(id, h); setVersion((v) => v + 1); }, []);
  const remove = useCallback((id: string) => { map.current.delete(id); setVersion((v) => v + 1); }, []);
  const list = useCallback(() => [...map.current.values()].flat(), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || ["shift", "meta", "control", "alt"].includes(e.key.toLowerCase())) return;
      const t = token(e);
      const typing = isTyping(e.target);
      const modal = modalOpen();
      const ok = (h: Hotkey) => (!typing || h.allowInInput) && (!modal || h.allowInModal);
      const all = [...map.current.values()].flat();
      const now = Date.now();
      if (pending.current && now - pending.current.at < 1200) {
        const hit = all.find((h) => h.keys === `${pending.current!.key} ${t}` && ok(h));
        pending.current = null;
        if (hit) { e.preventDefault(); hit.run(e); return; }
      }
      const hit = all.find((h) => h.keys === t && ok(h));
      if (!typing && !modal && all.some((h) => h.keys.startsWith(`${t} `))) {
        pending.current = { key: t, at: now };
        if (!hit) return;
      }
      if (hit) { e.preventDefault(); hit.run(e); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ add, remove, list }), [add, remove, list]);
  return <Ctx.Provider value={value}><VersionCtx.Provider value={version}>{children}</VersionCtx.Provider></Ctx.Provider>;
}

/** Registers shortcuts while the calling component is mounted. Handlers always see fresh state. */
export function useHotkeys(hotkeys: Hotkey[]) {
  const reg = useContext(Ctx);
  const id = useId();
  const ref = useRef(hotkeys);
  ref.current = hotkeys;
  const sig = hotkeys.map((h) => `${h.keys}|${JSON.stringify(h.label)}|${JSON.stringify(h.group ?? "")}|${h.hidden ? 1 : 0}`).join(";");
  useEffect(() => {
    if (!reg) return;
    reg.add(id, ref.current.map((h, i) => ({ ...h, run: (e: KeyboardEvent) => ref.current[i]?.run(e) })));
    return () => reg.remove(id);
  }, [reg, id, sig]);
}

export function useHotkeyList() {
  const reg = useContext(Ctx);
  const version = useContext(VersionCtx);
  return useMemo(() => (reg ? reg.list().filter((h) => !h.hidden) : []), [reg, version]);
}

/** Renders "g i" as G then I, and "mod+k" as ⌘K or Ctrl K. */
export function Keys({ keys }: { keys: string }) {
  const { tx } = useI18n();
  const [apple, setApple] = useState(true);
  useEffect(() => setApple(isApple()), []);
  const parts = keys.split(" ");
  return (
    <span className="k-keys">
      {parts.map((p, i) => (
        <span key={i} className="k-keys-step">
          {i > 0 && <span className="k-keys-then">{tx(M.then)}</span>}
          {p.split("+").map((x) => (
            <kbd key={x}>{x === "mod" ? (apple ? "⌘" : "Ctrl") : x === "escape" ? "Esc" : x === "enter" ? "↵" : x.length === 1 ? x.toUpperCase() : x[0].toUpperCase() + x.slice(1)}</kbd>
          ))}
        </span>
      ))}
    </span>
  );
}
