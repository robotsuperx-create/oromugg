"use client";
import { useState } from "react";

type Props = {
  /** Signs in with the shared demo account; supplied by each app (Supabase, local store, …). */
  onSignIn: () => Promise<void>;
  label?: string;
};

export function TryDemoButton({ onSignIn, label = "Try the live demo" }: Props) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  return (
    <button
      type="button"
      disabled={state === "busy"}
      onClick={async () => {
        setState("busy");
        try { await onSignIn(); setState("idle"); } catch { setState("error"); }
      }}
      style={{
        minHeight: 44, padding: "0 20px", borderRadius: "var(--radius)", border: 0,
        background: "var(--accent)", color: "var(--accent-ink)", fontWeight: 600, cursor: "pointer",
      }}
    >
      {state === "busy" ? "Opening demo…" : state === "error" ? "Try again" : label}
    </button>
  );
}
