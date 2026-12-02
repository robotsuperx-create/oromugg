import type { ConfigContext, ExpoConfig } from "expo/config";

/**
 * Six standalone apps from one codebase. Pick one with APP=<slug>:
 *   APP=stride npx expo start        APP=stride npx expo export --platform web --output-dir dist/stride
 * Each gets its own name, icon, splash, bundle id, deep-link scheme and routes folder.
 */
const APPS = {
  brightsmile: { name: "Brightsmile", bg: "#fbfaf7", dark: false },
  stride: { name: "Stride", bg: "#0b0b0d", dark: true },
  dashly: { name: "Dashly", bg: "#fff3dc", dark: false },
  pennywise: { name: "Pennywise", bg: "#f4eee1", dark: false },
  fieldpro: { name: "FieldPro", bg: "#efede6", dark: false },
  supportly: { name: "Supportly", bg: "#ffffff", dark: false },
} as const;
type Slug = keyof typeof APPS;

export default ({ config }: ConfigContext): ExpoConfig => {
  const slug = (process.env.APP ?? "stride") as Slug;
  const app = APPS[slug];
  if (!app) throw new Error(`Unknown APP "${slug}". Use one of: ${Object.keys(APPS).join(", ")}`);
  return {
    ...config,
    name: app.name,
    slug: `studio-${slug}`,
    scheme: slug,
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: app.dark ? "dark" : "light",
    icon: `./assets/apps/${slug}/icon.png`,
    ios: { bundleIdentifier: `ma.oromugg.${slug}`, supportsTablet: false },
    android: {
      package: `ma.oromugg.${slug}`,
      adaptiveIcon: { foregroundImage: `./assets/apps/${slug}/adaptive.png`, backgroundColor: app.bg },
    },
    web: { bundler: "metro", output: "single", favicon: `./assets/apps/${slug}/favicon.png`, name: app.name, backgroundColor: app.bg },
    plugins: [
      ["expo-router", { root: `./src/apps/${slug}` }],
      "expo-font",
      ["expo-splash-screen", { image: `./assets/apps/${slug}/splash.png`, imageWidth: 180, backgroundColor: app.bg }],
    ],
    experiments: { typedRoutes: false, ...(process.env.EXPO_BASE_URL ? { baseUrl: process.env.EXPO_BASE_URL } : {}) },
  };
};
