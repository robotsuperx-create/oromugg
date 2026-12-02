"use client";
import { useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/kit/i18n/client";
import { API_RESPONSE, API_SAMPLES } from "./data";

type Lang = "curl" | "js" | "json";
// one pattern per language; the capture group that matched decides the colour
const RULES: Record<Lang, { re: RegExp; kinds: string[] }> = {
  curl: { re: /("(?:[^"\\]|\\.)*")|(\bcurl\b|\B-[Hd]\b)|(\b\d+(?:\.\d+)?\b)/g, kinds: ["s", "k", "n"] },
  js: { re: /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)|(\b(?:const|await)\b)|(\b\d+(?:\.\d+)?\b)/g, kinds: ["c", "s", "k", "n"] },
  json: { re: /("(?:[^"\\]|\\.)*")(?=\s*:)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)/g, kinds: ["k", "s", "n"] },
};

function paint(code: string, lang: Lang): ReactNode[] {
  const { re, kinds } = RULES[lang];
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    const kind = kinds[m.slice(1).findIndex((g) => g !== undefined)] ?? "s";
    out.push(<span key={i} className={`vt-tk-${kind}`}>{m[0]}</span>);
    last = i + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** The tasking call in two languages and what comes back. Tabs follow the arrow keys; the copy button copies the visible sample. */
export function Api() {
  const { t } = useI18n();
  const [cur, setCur] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sample = API_SAMPLES[cur];

  const go = (i: number) => { const n = (i + API_SAMPLES.length) % API_SAMPLES.length; setCur(n); setCopied(false); tabs.current[n]?.focus(); };
  async function copy() {
    try {
      await navigator.clipboard.writeText(sample.code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = sample.code; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch { /* nothing else to try */ }
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="vt-api" data-no-motion dir="ltr">
      <div className="vt-api-pane">
        <div className="vt-api-bar">
          <span className="vt-api-verb vt-mono"><b>POST</b> /v1/tasks</span>
          <div className="vt-api-tabs" role="tablist" aria-label={t({ en: "Request language", fr: "Langage de la requête", ar: "لغة الطلب", da: "اللغة ديال الطلب" })}>
            {API_SAMPLES.map((s, i) => (
              <button
                key={s.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`vt-api-tab-${s.id}`}
                aria-selected={i === cur} aria-controls="vt-api-panel" tabIndex={i === cur ? 0 : -1}
                onClick={() => { setCur(i); setCopied(false); }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
                  else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
                  else if (e.key === "Home") { e.preventDefault(); go(0); }
                  else if (e.key === "End") { e.preventDefault(); go(API_SAMPLES.length - 1); }
                }}
              >{s.label}</button>
            ))}
          </div>
          <button type="button" className="vt-api-copy" onClick={copy} aria-label={t({ en: `Copy the ${sample.label} request`, fr: `Copier la requête ${sample.label}`, ar: `انسخ طلب ${sample.label}`, da: `كوپي الطلب ديال ${sample.label}` })}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {copied ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></>}
            </svg>
            <span aria-live="polite">{copied ? t({ en: "Copied", fr: "Copié", ar: "تم النسخ", da: "تكوپى" }) : t({ en: "Copy", fr: "Copier", ar: "نسخ", da: "كوپي" })}</span>
          </button>
        </div>
        <pre className="vt-code" id="vt-api-panel" role="tabpanel" aria-labelledby={`vt-api-tab-${sample.id}`} tabIndex={0}><code>{paint(sample.code, sample.id)}</code></pre>
      </div>
      <div className="vt-api-pane vt-api-res">
        <div className="vt-api-bar">
          <span className="vt-api-verb vt-mono"><b className="vt-api-ok">201</b> Created</span>
          <span className="vt-api-meta vt-mono">{t({ en: "application/json · 184 ms", fr: "application/json · 184 ms", ar: "application/json · 184 مللي ثانية", da: "application/json · 184 ms" })}</span>
        </div>
        <pre className="vt-code" tabIndex={0} aria-label={t({ en: "Response body", fr: "Corps de la réponse", ar: "نص الاستجابة", da: "الجواب" })}><code>{paint(API_RESPONSE, "json")}</code></pre>
      </div>
    </div>
  );
}
