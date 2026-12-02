"use client";
import { useDemoStore } from "@/kit/useDemoStore";
import { DEFAULT_BUILD, FREE_SHIPPING, SHIPPING, linePrice, type Build, type Line, type Order } from "./data";

/** The cart, shared by every page: the header count follows the moment something is added. */
export function useCart() {
  const [lines, setLines] = useDemoStore<Line[]>("hf-cart", []);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const subtotal = lines.reduce((a, l) => a + l.qty * linePrice(l), 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING;
  const addGear = (slug: string, option?: string) => {
    const key = `g-${slug}-${option ?? ""}`;
    setLines((c) => {
      const i = c.findIndex((x) => x.key === key);
      if (i >= 0) return c.map((x, j) => (j === i ? { ...x, qty: Math.min(9, x.qty + 1) } : x));
      return [...c, { key, kind: "gear", slug, option, qty: 1 }];
    });
  };
  const addBuild = (build: Build) => {
    const key = `b-${Object.values(build).join("-")}`;
    setLines((c) => {
      const i = c.findIndex((x) => x.key === key);
      if (i >= 0) return c.map((x, j) => (j === i ? { ...x, qty: Math.min(3, x.qty + 1) } : x));
      return [...c, { key, kind: "build", build, qty: 1 }];
    });
  };
  const setQty = (key: string, qty: number) => setLines((c) => c.map((x) => (x.key === key ? { ...x, qty } : x)).filter((x) => x.qty > 0));
  const clear = () => setLines([]);
  return { lines, count, subtotal, shipping, addGear, addBuild, setQty, clear };
}

/** The build on the builder page survives a reload and a trip to the cart. */
export function useBuild() {
  return useDemoStore<Build>("hf-build", DEFAULT_BUILD);
}

export function useOrders() {
  return useDemoStore<Order[]>("hf-orders", []);
}
