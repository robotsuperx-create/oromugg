import { AppRoot } from "@/kit/AppRoot";
import type { Theme } from "@/kit/theme";
import { PF, PW } from "@/looks/pennywise/ui";

/** Private-bank ledger: ivory paper, bottle green, ink navy, brass hairlines, brick for overspending. */
export const theme: Theme = {
  dark: false,
  bg: PW.paper,
  surface: PW.paper2,
  surface2: PW.paper3,
  ink: PW.ink,
  muted: PW.muted,
  line: PW.rule,
  accent: PW.green,
  accentInk: PW.paper2,
  accent2: PW.green,
  link: PW.green,
  good: PW.green2,
  warn: PW.brass,
  bad: PW.brick,
  radius: 2,
  display: PF.display,
  body: PF.body,
  bodyBold: PF.bodyBold,
  mono: PF.mono,
  displayAr: PF.arDisplay,
  bodyAr: PF.arBody,
  bodyBoldAr: PF.arBold,
};

const fonts = {
  PlayfairDisplay_600SemiBold: require("@expo-google-fonts/playfair-display/600SemiBold/PlayfairDisplay_600SemiBold.ttf"),
  PlayfairDisplay_500Medium_Italic: require("@expo-google-fonts/playfair-display/500Medium_Italic/PlayfairDisplay_500Medium_Italic.ttf"),
  PlayfairDisplaySC_700Bold: require("@expo-google-fonts/playfair-display-sc/700Bold/PlayfairDisplaySC_700Bold.ttf"),
  IBMPlexSans_400Regular: require("@expo-google-fonts/ibm-plex-sans/400Regular/IBMPlexSans_400Regular.ttf"),
  IBMPlexSans_600SemiBold: require("@expo-google-fonts/ibm-plex-sans/600SemiBold/IBMPlexSans_600SemiBold.ttf"),
  IBMPlexMono_400Regular: require("@expo-google-fonts/ibm-plex-mono/400Regular/IBMPlexMono_400Regular.ttf"),
  IBMPlexMono_500Medium: require("@expo-google-fonts/ibm-plex-mono/500Medium/IBMPlexMono_500Medium.ttf"),
  NotoNaskhArabic_500Medium: require("@expo-google-fonts/noto-naskh-arabic/500Medium/NotoNaskhArabic_500Medium.ttf"),
  NotoNaskhArabic_700Bold: require("@expo-google-fonts/noto-naskh-arabic/700Bold/NotoNaskhArabic_700Bold.ttf"),
};

export default function Layout() {
  return <AppRoot theme={theme} fonts={fonts} />;
}
