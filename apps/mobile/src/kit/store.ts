import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

/** Demo data that persists on the device and resets each day, so every visitor starts clean. */
export function useStore<T>(key: string, initial: T) {
  const k = `demo:${key}`;
  const today = new Date().toISOString().slice(0, 10);
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(k)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as { day: string; value: T };
        if (saved.day === today) setValue(saved.value);
        else AsyncStorage.removeItem(k);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, [k, today]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        AsyncStorage.setItem(k, JSON.stringify({ day: today, value: v })).catch(() => {});
        return v;
      });
    },
    [k, today],
  );
  return [value, set, ready] as const;
}

export const uid = () => Math.random().toString(36).slice(2, 9);

/** A preference that stays on the device (unlike demo data, it does not reset each day). */
export function usePref<T>(key: string, initial: T) {
  const k = `pref:${key}`;
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(k)
      .then((raw) => { if (raw != null) setValue(JSON.parse(raw) as T); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, [k]);
  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      AsyncStorage.setItem(k, JSON.stringify(v)).catch(() => {});
      return v;
    });
  }, [k]);
  return [value, set, ready] as const;
}
