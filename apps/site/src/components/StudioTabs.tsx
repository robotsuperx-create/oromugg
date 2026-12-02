"use client";

import { useState, type ReactNode } from "react";

/** The studio's two sides: ad campaigns and the creators' real videos. */
export function StudioTabs({ labels, campaigns, creators }: { labels: { campaigns: string; creators: string }; campaigns: ReactNode; creators: ReactNode }) {
  const [side, setSide] = useState<"campaigns" | "creators">("campaigns");
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div role="tablist" className="mt-10 inline-flex flex-wrap rounded-full border border-line-strong p-1 bg-night">
          {(["campaigns", "creators"] as const).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={side === k}
              onClick={() => setSide(k)}
              className={`px-5 py-2.5 rounded-full text-[15px] font-medium transition-colors ${side === k ? "bg-lime text-black" : "text-snow hover:bg-panel"}`}
            >
              {labels[k]}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8" hidden={side !== "campaigns"}>{campaigns}</div>
      <div className="mt-8" hidden={side !== "creators"}>{creators}</div>
    </>
  );
}
