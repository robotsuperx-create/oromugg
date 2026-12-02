import { AppRoot } from "@/kit/AppRoot";
import type { Theme } from "@/kit/theme";

/**
 * FieldPro — "rugged utility for technicians". Warm concrete ground, safety orange, asphalt black, one cool blue for "on the way".
 * The kit reads these tokens (toasts, the language sheet); everything else is drawn by src/looks/fieldpro.
 */
export const theme: Theme = {
  dark: false,
  bg: "#e4e1da",
  surface: "#f8f6f1",
  surface2: "#eeebe4",
  ink: "#121212",
  muted: "#55524c",
  line: "#c9c4b8",
  accent: "#ff5a1f",
  accentInk: "#121212",
  accent2: "#ff5a1f",
  link: "#b83a0c",
  good: "#178a4a",
  warn: "#c25e00",
  bad: "#c8261a",
  radius: 4,
  display: "SpaceGrotesk_700Bold",
  body: "IBMPlexSans_400Regular",
  bodyBold: "IBMPlexSans_600SemiBold",
  mono: "IBMPlexMono_500Medium",
};

const fonts = {
  SpaceGrotesk_700Bold: require("@expo-google-fonts/space-grotesk/700Bold/SpaceGrotesk_700Bold.ttf"),
  IBMPlexSans_400Regular: require("@expo-google-fonts/ibm-plex-sans/400Regular/IBMPlexSans_400Regular.ttf"),
  IBMPlexSans_600SemiBold: require("@expo-google-fonts/ibm-plex-sans/600SemiBold/IBMPlexSans_600SemiBold.ttf"),
  IBMPlexSans_700Bold: require("@expo-google-fonts/ibm-plex-sans/700Bold/IBMPlexSans_700Bold.ttf"),
  IBMPlexMono_500Medium: require("@expo-google-fonts/ibm-plex-mono/500Medium/IBMPlexMono_500Medium.ttf"),
  IBMPlexMono_600SemiBold: require("@expo-google-fonts/ibm-plex-mono/600SemiBold/IBMPlexMono_600SemiBold.ttf"),
};

export default function Layout() {
  return <AppRoot theme={theme} fonts={fonts} />;
}
