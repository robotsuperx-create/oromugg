"use client";
import { useCallback, useEffect, useState } from "react";

/**
 * State kept in this browser's localStorage under `key`, shared by every component that uses the
 * same key (and across tabs). Falls back to plain state when storage is blocked.
 */
export function useLocalStore<T>(key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(key);
        setValue(raw == null ? initial : (JSON.parse(raw) as T));
      } catch { /* storage blocked: keep in-memory value */ }
    };
    read();
    const onStorage = (e: StorageEvent) => { if (e.key === key) read(); };
    const onLocal = (e: Event) => { if ((e as CustomEvent).detail === key) read(); };
    addEventListener("storage", onStorage);
    addEventListener("k-store", onLocal);
    return () => { removeEventListener("storage", onStorage); removeEventListener("k-store", onLocal); };
    // `initial` is a default for first use only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback((v: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
      try {
        localStorage.setItem(key, JSON.stringify(next));
        queueMicrotask(() => dispatchEvent(new CustomEvent("k-store", { detail: key })));
      } catch { /* ignore */ }
      return next;
    });
  }, [key]);
  return [value, set];
}
