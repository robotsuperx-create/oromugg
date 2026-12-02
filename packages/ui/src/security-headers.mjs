/**
 * Response headers shared by every app in the studio. Imported by each next.config.ts.
 * Plain JS on purpose: next.config is loaded by Node before any bundler runs.
 */
export const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** `headers()` entry for next.config: applies the shared headers to every route. */
export async function headers() {
  return [{ source: "/:path*", headers: securityHeaders }];
}
