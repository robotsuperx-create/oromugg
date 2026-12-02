import { createContext, useContext, type ReactNode } from "react";

/** Every app supplies its own tokens; kit components only ever read from here. */
export type Theme = {
  dark: boolean;
  bg: string;
  surface: string;
  surface2: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentInk: string;
  /** second stop of the signature gradient */
  accent2: string;
  /** accent for text and icons on light surfaces, when the accent itself is too pale to read (defaults to accent) */
  link?: string;
  good: string;
  warn: string;
  bad: string;
  display: string;
  displayAlt?: string;
  body: string;
  bodyBold: string;
  mono: string;
  radius: number;
  /** Arabic-script fonts used when the language is Arabic or Darija (defaults: Noto Kufi Arabic for display, IBM Plex Sans Arabic for text) */
  displayAr?: string;
  bodyAr?: string;
  bodyBoldAr?: string;
};

const Ctx = createContext<Theme | null>(null);
export const ThemeProvider = ({ theme, children }: { theme: Theme; children: ReactNode }) => <Ctx.Provider value={theme}>{children}</Ctx.Provider>;
export function useT() {
  const t = useContext(Ctx);
  if (!t) throw new Error("useT outside ThemeProvider");
  return t;
}

/** hex → rgba helper for tinted surfaces */
export function alpha(hex: string, a: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
