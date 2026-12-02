"use client";
import { useDemoStore } from "@/kit/useDemoStore";
import { product, type Answers, type Code } from "./data";

/** One line of the bag: codes only, so the bag reads the same in every language. */
export type Line = { code: Code; size: string; shade?: string; qty: number };
export const lineKey = (l: Pick<Line, "code" | "size" | "shade">) => `${l.code}:${l.size}:${l.shade ?? ""}`;
export const linePrice = (l: Line) => (product(l.code)?.sizes.find((s) => s.id === l.size)?.price ?? 0) * l.qty;

export function useBag() {
  const [lines, setLines, clear] = useDemoStore<Line[]>("lumiere-noire-bag", []);
  const add = (l: Omit<Line, "qty">, qty = 1) =>
    setLines((xs) => {
      const k = lineKey(l);
      const hit = xs.find((x) => lineKey(x) === k);
      return hit ? xs.map((x) => (x === hit ? { ...x, qty: Math.min(9, x.qty + qty) } : x)) : [...xs, { ...l, qty }];
    });
  const setQty = (k: string, qty: number) => setLines((xs) => (qty <= 0 ? xs.filter((x) => lineKey(x) !== k) : xs.map((x) => (lineKey(x) === k ? { ...x, qty: Math.min(9, qty) } : x))));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + linePrice(l), 0);
  return { lines, add, setQty, clear, count, total };
}

/** The last diagnostic, kept so the consultation form and the bag can refer to it. */
export const useAnswers = () => useDemoStore<Answers | null>("lumiere-noire-answers", null);
