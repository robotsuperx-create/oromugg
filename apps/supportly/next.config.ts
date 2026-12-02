import type { NextConfig } from "next";
import { headers } from "@orom/ui/security-headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  headers,
  transpilePackages: ["@orom/ui", "@orom/saas-kit"],
};

export default nextConfig;
