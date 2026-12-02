"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/kit/i18n/client";

export type Entry = { href: string; title: string; section: string; text: string; heading?: string };

/** Docs search with ⌘K / Ctrl+K: titles, headings and text, ranked, keyboard friendly. */
export function DocsSearch({ index }: { index: Entry[] }) {
  const { t, href } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [mounted, setMounted] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [mac, setMac] = useState(true);
  useEffect(() => { setMounted(true); setMac(/Mac|iPhone|iPad/.test(navigator.platform)); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "/" && !open && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); setOpen(true); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => input.current?.focus(), 10);
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const results = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return index.filter((e) => !e.heading).slice(0, 6);
    const words = qq.split(/\s+/);
    return index
      .map((e) => {
        const hay = `${e.title} ${e.heading ?? ""} ${e.text}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return null;
        const score = (e.heading ?? e.title).toLowerCase().includes(qq) ? 3 : e.title.toLowerCase().includes(words[0]) ? 2 : 1;
        return { e, score };
      })
      .filter(Boolean)
      .sort((a, b) => b!.score - a!.score)
      .slice(0, 8)
      .map((r) => r!.e);
  }, [q, index]);

  function close() { setOpen(false); setQ(""); setSel(0); opener.current?.focus(); }
  function go(e: Entry) { close(); router.push(href(e.href)); }
  const snippet = (e: Entry) => {
    const qq = q.trim().toLowerCase();
    const i = qq ? e.text.toLowerCase().indexOf(qq.split(/\s+/)[0]) : -1;
    const s = i > 40 ? `…${e.text.slice(i - 30, i + 90)}…` : e.text.slice(0, 120) + (e.text.length > 120 ? "…" : "");
    return s;
  };

  return (
    <>
      <button ref={opener} type="button" className="ob-search-btn" onClick={() => setOpen(true)}>
        <span>{t({ en: "Search docs", fr: "Rechercher", ar: "ابحث في الوثائق", da: "قلّب فالوثائق" })}</span><kbd dir="ltr">{mac ? "⌘" : "Ctrl"} K</kbd>
      </button>
      {mounted && open && createPortal(
        <div className="ob-palette-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="ob-palette" role="dialog" aria-modal="true" aria-label={t({ en: "Search the documentation", fr: "Rechercher dans la documentation", ar: "ابحث في الوثائق", da: "قلّب فالوثائق" })}>
            <input
              ref={input}
              type="search"
              role="combobox"
              aria-expanded="true"
              aria-controls="ob-palette-list"
              aria-activedescendant={results[sel] ? `ob-r-${sel}` : undefined}
              placeholder={t({ en: "Search docs: snippet, retention, delete a user…", fr: "Rechercher : snippet, rétention, supprimer un utilisateur…", ar: "ابحث: المقتطف، الاحتفاظ، حذف مستخدم…", da: "قلّب: السنيبت، الاحتفاظ، مسح مستعمل…" })}
              value={q}
              onChange={(e) => { setQ(e.target.value); setSel(0); }}
              onKeyDown={(e) => {
                if (e.key === "Escape") close();
                if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
                if (e.key === "Enter" && results[sel]) { e.preventDefault(); go(results[sel]); }
              }}
            />
            <ul id="ob-palette-list" role="listbox">
              {results.map((r, i) => (
                <li key={r.href} id={`ob-r-${i}`} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onMouseDown={(e) => { e.preventDefault(); go(r); }}>
                  <span className="ob-palette-path">{r.section} › {r.title}{r.heading ? ` › ${r.heading}` : ""}</span>
                  <span className="ob-palette-snip">{snippet(r)}</span>
                </li>
              ))}
              {!results.length && <li className="ob-palette-empty">{t({ en: `No results for “${q}”. Try “events”, “warehouse” or “roles”.`, fr: `Aucun résultat pour « ${q} ». Essayez « événements », « entrepôt » ou « rôles ».`, ar: `لا نتائج لـ«${q}». جرّب «الأحداث» أو «مستودع» أو «الأدوار».`, da: `حتى نتيجة على «${q}». جرّب «الأحداث»، «مستودع» ولا «الأدوار».` })}</li>}
            </ul>
            <p className="ob-palette-foot">{t({ en: <><kbd>↑</kbd><kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close</>, fr: <><kbd>↑</kbd><kbd>↓</kbd> pour se déplacer · <kbd>Entrée</kbd> pour ouvrir · <kbd>Échap</kbd> pour fermer</>, ar: <><kbd>↑</kbd><kbd>↓</kbd> للتنقل · <kbd>Enter</kbd> للفتح · <kbd>Esc</kbd> للإغلاق</>, da: <><kbd>↑</kbd><kbd>↓</kbd> باش تتحرك · <kbd>Enter</kbd> باش تحل · <kbd>Esc</kbd> باش تسد</> })}</p>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
