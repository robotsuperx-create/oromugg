import { AppRoot } from "@/kit/AppRoot";
import type { Theme } from "@/kit/theme";

/* Dashly: a loud street-food poster. Cream paper, tomato red, sunflower, chocolate ink; basil green only for "delivered". */
export const theme: Theme = {
  dark: false,
  bg: "#fff3dc",
  surface: "#fffaf0",
  surface2: "#fbe3bb",
  ink: "#2a140a",
  muted: "#7a5a45",
  line: "#e6cba0",
  accent: "#d93a1b",
  accentInk: "#ffffff",
  accent2: "#d93a1b",
  link: "#c2331a",
  good: "#2a8040",
  warn: "#ffc531",
  bad: "#c2331a",
  radius: 18,
  display: "DelaGothicOne_400Regular",
  body: "Rubik_400Regular",
  bodyBold: "Rubik_700Bold",
  mono: "Rubik_500Medium",
  displayAr: "Lalezar_400Regular",
};

const fonts = {
  DelaGothicOne_400Regular: require("@expo-google-fonts/dela-gothic-one/400Regular/DelaGothicOne_400Regular.ttf"),
  Lalezar_400Regular: require("@expo-google-fonts/lalezar/400Regular/Lalezar_400Regular.ttf"),
  Rubik_400Regular: require("@expo-google-fonts/rubik/400Regular/Rubik_400Regular.ttf"),
  Rubik_500Medium: require("@expo-google-fonts/rubik/500Medium/Rubik_500Medium.ttf"),
  Rubik_700Bold: require("@expo-google-fonts/rubik/700Bold/Rubik_700Bold.ttf"),
  Rubik_800ExtraBold: require("@expo-google-fonts/rubik/800ExtraBold/Rubik_800ExtraBold.ttf"),
};

export default function Layout() {
  return <AppRoot theme={theme} fonts={fonts} />;
}
