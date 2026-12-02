"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

type Placement = "bottom-start" | "bottom-end" | "top-start" | "top-end";

/**
 * A floating panel anchored to a button. Closes on Escape (focus returns to the anchor), on a click
 * outside, and when the window is resized. Rendered in a portal so sidebars never clip it.
 */
export function Popover({ anchor, open, onClose, placement = "bottom-start", label, className = "", children, width = 340 }: {
  anchor: RefObject<HTMLElement | null>; open: boolean; onClose: () => void; placement?: Placement; label: string;
  className?: string; children: ReactNode; width?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top?: number; bottom?: number; left: number } | null>(null);

  useLayoutEffect(() => {
    if (!open) { setPos(null); return; }
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      if (!a) return;
      const w = Math.min(width, innerWidth - 16);
      // "start"/"end" are logical: in a right-to-left page, start is the anchor's right edge.
      const rtl = getComputedStyle(anchor.current!).direction === "rtl";
      const alignRight = placement.endsWith("end") !== rtl;
      let left = alignRight ? a.right - w : a.left;
      left = Math.max(8, Math.min(left, innerWidth - w - 8));
      setPos(placement.startsWith("top") ? { bottom: innerHeight - a.top + 8, left } : { top: a.bottom + 8, left });
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [open, anchor, placement, width]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || anchor.current?.contains(t)) return;
      onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); anchor.current?.focus(); }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const items = [...(ref.current?.querySelectorAll<HTMLElement>("[data-menuitem]") ?? [])];
        if (!items.length) return;
        e.preventDefault();
        const i = items.indexOf(document.activeElement as HTMLElement);
        items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey, true);
    const t = setTimeout(() => ref.current?.querySelector<HTMLElement>("[data-autofocus], [data-menuitem]")?.focus(), 20);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey, true); clearTimeout(t); };
  }, [open, onClose, anchor]);

  if (!open || !pos || typeof document === "undefined") return null;
  return createPortal(
    <div ref={ref} className={`k-pop ${className}`} role="dialog" aria-label={label} style={{ ...pos, width: Math.min(width, innerWidth - 16) }}>
      {children}
    </div>,
    document.body,
  );
}
