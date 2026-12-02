"use client";
// The visitor's bag, phone and orders, kept in their browser (kit/useDemoStore).
import { useCallback } from "react";
import { useDemoStore } from "@/kit/useDemoStore";
import { lineKey, type Line, type Order } from "./data";

export function useBag() {
  const [lines, setLines, clear] = useDemoStore<Line[]>("orbix-bag", []);
  const add = useCallback((slug: string, opt?: string, model?: string, qty = 1) => {
    const key = lineKey(slug, opt, model);
    setLines((ls) => (ls.some((l) => l.key === key) ? ls.map((l) => (l.key === key ? { ...l, qty: Math.min(9, l.qty + qty) } : l)) : [...ls, { key, slug, opt, model, qty }]));
  }, [setLines]);
  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: Math.min(9, qty) } : l))));
  }, [setLines]);
  return { lines, add, setQty, clear };
}

/** The phone the visitor told us about: every page uses it to say what fits. */
export function usePhone() {
  const [phone, setPhone] = useDemoStore<string | null>("orbix-phone", null);
  return { phone, setPhone };
}

export function useOrders() {
  const [orders, setOrders] = useDemoStore<Order[]>("orbix-orders", []);
  return { orders, setOrders };
}
