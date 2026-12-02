import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AR_FONTS, I18nProvider } from "./i18n";
import { ThemeProvider, type Theme } from "./theme";
import { ToastHost } from "./ui";

SplashScreen.preventAutoHideAsync().catch(() => {});

/** Shared root for every app: brand fonts, splash hand-off, theme, toasts. */
export function AppRoot({ theme, fonts }: { theme: Theme; fonts: Record<string, number> }) {
  const [loaded, error] = useFonts({ ...AR_FONTS, ...fonts });
  const ready = loaded || !!error;
  useEffect(() => { if (ready) SplashScreen.hideAsync().catch(() => {}); }, [ready]);
  if (!ready) return <View style={{ flex: 1, backgroundColor: theme.bg }} />;
  return (
    <SafeAreaProvider>
      <I18nProvider>
      <ThemeProvider theme={theme}>
        <StatusBar style={theme.dark ? "light" : "dark"} />
        <ToastHost>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.bg } }} />
        </ToastHost>
      </ThemeProvider>
      </I18nProvider>
    </SafeAreaProvider>
  );
}
