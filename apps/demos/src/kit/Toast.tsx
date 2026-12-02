"use client";
import { useCallback, useState } from "react";

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const show = useCallback((m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(null), 2600);
  }, []);
  const node = (
    <div role="status" aria-live="polite" className="kit-toast" data-open={msg ? "true" : "false"}>
      {msg}
    </div>
  );
  return { show, node };
}
