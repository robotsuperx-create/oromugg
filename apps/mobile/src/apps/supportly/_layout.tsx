import { AppRoot } from "@/kit/AppRoot";
import type { Theme } from "@/kit/theme";
import { SF, SP } from "@/looks/supportly/ui";

/** Fast, chat-native inbox: white and cool grey, electric indigo, green only for "resolved by the AI". */
export const theme: Theme = {
  dark: false,
  bg: SP.bg,
  surface: SP.panel,
  surface2: SP.panel2,
  ink: SP.ink,
  muted: SP.muted,
  line: SP.line,
  accent: SP.indigo,
  accentInk: "#ffffff",
  accent2: SP.indigo,
  link: SP.indigoDeep,
  good: SP.green,
  warn: SP.amber,
  bad: SP.red,
  radius: 12,
  display: SF.bold,
  body: SF.regular,
  bodyBold: SF.semi,
  mono: SF.mono,
  displayAr: SF.arBold,
  bodyAr: SF.ar,
  bodyBoldAr: SF.arSemi,
};

const fonts = {
  InterTight_400Regular: require("@expo-google-fonts/inter-tight/400Regular/InterTight_400Regular.ttf"),
  InterTight_500Medium: require("@expo-google-fonts/inter-tight/500Medium/InterTight_500Medium.ttf"),
  InterTight_600SemiBold: require("@expo-google-fonts/inter-tight/600SemiBold/InterTight_600SemiBold.ttf"),
  InterTight_700Bold: require("@expo-google-fonts/inter-tight/700Bold/InterTight_700Bold.ttf"),
  JetBrainsMono_500Medium: require("@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.ttf"),
};

export default function Layout() {
  return <AppRoot theme={theme} fonts={fonts} />;
}
