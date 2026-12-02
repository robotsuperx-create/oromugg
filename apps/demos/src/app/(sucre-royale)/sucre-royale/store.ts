"use client";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { unitPrice, type Line } from "./data";

type NewLine = Line extends infer L ? (L extends Line ? Omit<L, "id"> : never) : never;

/** The bag, kept in this visitor's browser. Lines store codes only, so they read in every language. */
export function useBag() {
  const [lines, setLines, clear] = useDemoStore<Line[]>("sucre-royale-bag", []);
  const add = (l: NewLine) => setLines((xs) => {
    // a plain piece already in the bag gets one more; boxes and cakes are each their own line
    if (l.kind === "piece") {
      const hit = xs.find((x) => x.kind === "piece" && x.code === l.code);
      if (hit) return xs.map((x) => (x === hit ? { ...x, qty: Math.min(12, x.qty + l.qty) } : x));
    }
    return [...xs, { ...l, id: uid() } as Line];
  });
  const setQty = (id: string, qty: number) => setLines((xs) => (qty <= 0 ? xs.filter((x) => x.id !== id) : xs.map((x) => (x.id === id ? { ...x, qty: Math.min(12, qty) } : x))));
  const remove = (id: string) => setLines((xs) => xs.filter((x) => x.id !== id));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + unitPrice(l) * l.qty, 0);
  return { lines, add, setQty, remove, clear, count, subtotal };
}

export type Order = { ref: string; at: string; lines: Line[]; method: "pickup" | "courier"; date: string; slot: string; name: string; total: number };
export function useOrders() {
  return useDemoStore<Order[]>("sucre-royale-orders", []);
}
