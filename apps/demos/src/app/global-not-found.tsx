import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** The demos host serves ten separate sites; an unknown URL points back to the full collection. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#f4f1ea", color: "#16151a", fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif", textAlign: "center", padding: 24 }}>
        <main style={{ display: "grid", gap: 14, justifyItems: "center", maxWidth: 480 }}>
          <p style={{ margin: 0, fontSize: 96, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1 }}>404</p>
          <h1 style={{ margin: 0, fontSize: 22 }}>This page does not exist.</h1>
          <p style={{ margin: 0, color: "#5d5a66", lineHeight: 1.6 }}>See every website, app and product in one place.</p>
          <a href={`${hostUrl("site")}/ar#portfolio`} style={{ marginTop: 6, padding: "12px 22px", borderRadius: 12, background: "#16151a", color: "#fff", fontWeight: 600, textDecoration: "none" }}>View all projects</a>
        </main>
      </body>
    </html>
  );
}
