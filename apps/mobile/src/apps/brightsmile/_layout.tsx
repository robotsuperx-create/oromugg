import { AppRoot } from "@/kit/AppRoot";
import type { Theme } from "@/kit/theme";

/* Brightsmile: a calm Scandinavian clinic. Warm white and sand, a cool teal, slate ink, one soft coral for warnings. */
export const theme: Theme = {
  dark: false,
  bg: "#fbfaf7",
  surface: "#ffffff",
  surface2: "#f4f0e8",
  ink: "#1e2b36",
  muted: "#5f6b75",
  line: "#e6e1d7",
  accent: "#16847a",
  accentInk: "#ffffff",
  accent2: "#16847a",
  link: "#137a70",
  good: "#2bb3a3",
  warn: "#e3a13b",
  bad: "#b94a38",
  radius: 22,
  display: "PlusJakartaSans_600SemiBold",
  body: "PlusJakartaSans_400Regular",
  bodyBold: "PlusJakartaSans_700Bold",
  mono: "PlusJakartaSans_500Medium",
  displayAr: "IBMPlexSansArabic_600SemiBold",
  bodyBoldAr: "IBMPlexSansArabic_600SemiBold",
};

const fonts = {
  PlusJakartaSans_400Regular: require("@expo-google-fonts/plus-jakarta-sans/400Regular/PlusJakartaSans_400Regular.ttf"),
  PlusJakartaSans_500Medium: require("@expo-google-fonts/plus-jakarta-sans/500Medium/PlusJakartaSans_500Medium.ttf"),
  PlusJakartaSans_600SemiBold: require("@expo-google-fonts/plus-jakarta-sans/600SemiBold/PlusJakartaSans_600SemiBold.ttf"),
  PlusJakartaSans_700Bold: require("@expo-google-fonts/plus-jakarta-sans/700Bold/PlusJakartaSans_700Bold.ttf"),
  PlusJakartaSans_800ExtraBold: require("@expo-google-fonts/plus-jakarta-sans/800ExtraBold/PlusJakartaSans_800ExtraBold.ttf"),
};

export default function Layout() {
  return <AppRoot theme={theme} fonts={fonts} />;
}
