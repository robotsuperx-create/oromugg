import type { NextConfig } from "next";
import { headers } from "@orom/ui/security-headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers,
  experimental: { globalNotFound: true },
  transpilePackages: ["@orom/ui"],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      // The six mobile apps are exported single-page web builds under /public/apps/<app>/.
      // Any deep link inside an app falls back to that app's index.html.
      fallback: [
        { source: "/apps/:app", destination: "/apps/:app/index.html" },
        { source: "/apps/:app/:path*", destination: "/apps/:app/index.html" },
      ],
    };
  },
};

export default nextConfig;
