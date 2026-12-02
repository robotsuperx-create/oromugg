"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * State that persists in this visitor's browser for 24 hours after it was last changed, so every
 * visitor eventually starts again from the same clean sample. Every component using the same key
 * stays in sync: the header's bag count updates the moment a product page adds an item, and other
 * tabs follow too. Falls back to memory when storage is blocked.
 */
const EVENT = "demo-store";
const TTL = 24 * 60 * 60 * 1000;
const memory = new Map<string, unknown>();

function read<T>(storageKey: string): T | undefined {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return memory.get(storageKey) as T | undefined;
    const saved = JSON.parse(raw) as { t?: number; day?: string; value: T };
    const fresh = typeof saved.t === "number" ? Date.now() - saved.t < TTL : saved.day === new Date().toISOString().slice(0, 10);
    if (fresh) return saved.value;
    localStorage.removeItem(storageKey);
  } catch {
    return memory.get(storageKey) as T | undefined;
  }
  return undefined;
}

export function useDemoStore<T>(key: string, initial: T): [T, (next: T | ((prev: T) => T)) => void, () => void] {
  const storageKey = `demo:${key}`;
  const [value, setValue] = useState<T>(initial);
  const current = useRef<T>(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    const sync = () => {
      const v = read<T>(storageKey);
      const next = v === undefined ? initialRef.current : v;
      current.current = next;
      setValue(next);
    };
    sync();
    const onLocal = (e: Event) => { if ((e as CustomEvent<string>).detail === storageKey) sync(); };
    const onStorage = (e: StorageEvent) => { if (e.key === storageKey) sync(); };
    window.addEventListener(EVENT, onLocal);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(EVENT, onLocal); window.removeEventListener("storage", onStorage); };
  }, [storageKey]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === "function" ? (next as (p: T) => T)(current.current) : next;
      current.current = v;
      memory.set(storageKey, v);
      try { localStorage.setItem(storageKey, JSON.stringify({ t: Date.now(), value: v })); } catch {}
      setValue(v);
      window.dispatchEvent(new CustomEvent(EVENT, { detail: storageKey }));
    },
    [storageKey],
  );

  const reset = useCallback(() => {
    try { localStorage.removeItem(storageKey); } catch {}
    memory.delete(storageKey);
    current.current = initialRef.current;
    setValue(initialRef.current);
    window.dispatchEvent(new CustomEvent(EVENT, { detail: storageKey }));
  }, [storageKey]);

  return [value, set, reset];
}

export const uid = () => Math.random().toString(36).slice(2, 9);
