"use client";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const KEY = "studio-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    let saved: Theme | null = null;
    try { saved = localStorage.getItem(KEY) as Theme | null; } catch {}
    const initial = saved ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      style={{
        minWidth: 44, minHeight: 44, borderRadius: "var(--radius)",
        border: "1px solid var(--line)", background: "var(--surface)", color: "var(--ink)", cursor: "pointer",
      }}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
