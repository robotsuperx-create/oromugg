"use client";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { BASE } from "./data";

/** Values another part of the page can hand to the request form. */
export type Prefill = Partial<Record<"area" | "notes" | "resolution" | "cadence", string>>;
export const PREFILL_EVENT = "vt:prefill";

export function requestHref(p: Prefill) {
  const q = new URLSearchParams(Object.entries(p).filter(([, v]) => v) as [string, string][]).toString();
  return `${BASE}${q ? `?${q}` : ""}#request`;
}

/**
 * A link to the request form that carries what the visitor was looking at. On the home page it fills
 * the form in place and scrolls to it; anywhere else (or without script) it is a plain link whose
 * query string the form reads when it loads.
 */
export function TaskLink({ prefill, children, ...rest }: { prefill: Prefill; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a
      {...rest}
      href={requestHref(prefill)}
      onClick={(e) => {
        const target = document.getElementById("request");
        if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: prefill }));
        target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
