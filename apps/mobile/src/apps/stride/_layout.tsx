import { AppRoot } from "@/kit/AppRoot";
import type { Theme } from "@/kit/theme";

/**
 * Stride — "track-day performance". Asphalt black, one volt accent, white; a hot red is kept for personal records only.
 * The kit reads these tokens (toasts, the language sheet); everything else is drawn by src/looks/stride.
 */
export const theme: Theme = {
  dark: true,
  bg: "#0a0a0a",
  surface: "#121212",
  surface2: "#1c1c1c",
  ink: "#ffffff",
  muted: "#8d8d8d",
  line: "#262626",
  accent: "#d4ff3a",
  accentInk: "#0a0a0a",
  accent2: "#d4ff3a",
  good: "#d4ff3a",
  warn: "#ffb020",
  bad: "#ff3355",
  radius: 2,
  display: "BarlowCondensed_900Black",
  displayAlt: "BarlowCondensed_900Black",
  body: "Barlow_500Medium",
  bodyBold: "Barlow_700Bold",
  mono: "JetBrainsMono_500Medium",
};

const fonts = {
  BarlowCondensed_900Black: require("@expo-google-fonts/barlow-condensed/900Black/BarlowCondensed_900Black.ttf"),
  BarlowCondensed_800ExtraBold: require("@expo-google-fonts/barlow-condensed/800ExtraBold/BarlowCondensed_800ExtraBold.ttf"),
  BarlowCondensed_700Bold: require("@expo-google-fonts/barlow-condensed/700Bold/BarlowCondensed_700Bold.ttf"),
  Barlow_500Medium: require("@expo-google-fonts/barlow/500Medium/Barlow_500Medium.ttf"),
  Barlow_700Bold: require("@expo-google-fonts/barlow/700Bold/Barlow_700Bold.ttf"),
  JetBrainsMono_500Medium: require("@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.ttf"),
  JetBrainsMono_700Bold: require("@expo-google-fonts/jetbrains-mono/700Bold/JetBrainsMono_700Bold.ttf"),
};

export default function Layout() {
  return <AppRoot theme={theme} fonts={fonts} />;
}
