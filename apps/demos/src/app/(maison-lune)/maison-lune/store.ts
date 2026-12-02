"use client";
import { useDemoStore } from "@/kit/useDemoStore";
import { byId, FREE_SHIPPING, PROMOS, type Line, type Order } from "./data";

/** Bag, wishlist, promo and orders, shared by every page of the store. */
export function useBag() {
  const [lines, setLines] = useDemoStore<Line[]>("ml-cart", []);
  const [promo, setPromo] = useDemoStore<string | null>("ml-promo", null);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const subtotal = lines.reduce((a, l) => a + l.qty * byId(l.id).price, 0);
  const discount = promo && PROMOS[promo] ? Math.round(subtotal * PROMOS[promo] * 100) / 100 : 0;
  const add = (l: Omit<Line, "key" | "qty">, qty = 1) => {
    const key = `${l.id}-${l.color}-${l.size}`;
    setLines((c) => {
      const i = c.findIndex((x) => x.key === key);
      if (i >= 0) return c.map((x, j) => (j === i ? { ...x, qty: Math.min(9, x.qty + qty) } : x));
      return [...c, { ...l, key, qty }];
    });
  };
  const setQty = (key: string, qty: number) => setLines((c) => c.map((x) => (x.key === key ? { ...x, qty } : x)).filter((x) => x.qty > 0));
  const remove = (key: string) => setLines((c) => c.filter((x) => x.key !== key));
  const clear = () => { setLines([]); setPromo(null); };
  const toFree = Math.max(0, FREE_SHIPPING - (subtotal - discount));
  return { lines, count, subtotal, discount, promo, setPromo, add, setQty, remove, clear, toFree };
}

export function useWishlist() {
  const [ids, setIds] = useDemoStore<string[]>("ml-wish", []);
  const toggle = (id: string) => setIds((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  return { ids, has: (id: string) => ids.includes(id), toggle };
}

export function useOrders() {
  const [orders, setOrders] = useDemoStore<Order[]>("ml-orders", []);
  return { orders, setOrders };
}
