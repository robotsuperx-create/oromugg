"use client";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { BAG_KEY, FIT_KEY, type BagItem, type Sock, type Width } from "./data";

/** The bag, kept in this browser. Identical builds in the same size stack into one line. */
export function useBag() {
  const [bag, setBag, clear] = useDemoStore<BagItem[]>(BAG_KEY, []);
  const add = (item: Omit<BagItem, "id" | "qty">) => {
    const same = (x: BagItem) => x.model === item.model && x.size === item.size && (x.initials ?? "") === (item.initials ?? "") && JSON.stringify(x.build ?? {}) === JSON.stringify(item.build ?? {});
    setBag((b) => (b.some(same) ? b.map((x) => (same(x) ? { ...x, qty: Math.min(9, x.qty + 1) } : x)) : [...b, { ...item, id: uid(), qty: 1 }]));
  };
  const setQty = (id: string, qty: number) => setBag((b) => (qty <= 0 ? b.filter((x) => x.id !== id) : b.map((x) => (x.id === id ? { ...x, qty: Math.min(9, qty) } : x))));
  return { bag, add, setQty, clear };
}

/** The last answer from the size finder, so the studio and the Pulse can open on the right size. */
export type SavedFit = { mm: number; width: Width; sock: Sock; sizes: Record<string, string> };
export function useFit() {
  return useDemoStore<SavedFit | null>(FIT_KEY, null);
}
