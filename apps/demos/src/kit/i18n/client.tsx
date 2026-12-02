"use client";
// Client side of the demos' languages. The site's root layout wraps everything in <I18nProvider>
// (through DemoShell), so any client component can call useI18n(), and <Link> from this module
// keeps visitors in their language without touching a single href.
import NextLink from "next/link";
import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from "react";
import { makeI18n, type I18n, type Lang, type SiteI18n } from "./core";

const Ctx = createContext<I18n | null>(null);
const FALLBACK = makeI18n({ slug: "", default: "en" }, "en");

export function I18nProvider({ site, lang, children }: { site: SiteI18n; lang: Lang; children: ReactNode }) {
  const value = useMemo(() => makeI18n(site, lang), [site, lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** `const { t, lang, href, money, date } = useI18n()`. English when no provider is mounted. */
export function useI18n(): I18n {
  return useContext(Ctx) ?? FALLBACK;
}

/** True when a translated site's provider is mounted (kit components then follow its language). */
export function useHasI18n(): boolean {
  return useContext(Ctx) !== null;
}

/**
 * next/link that localizes internal links: `/olive-ember/menu` becomes `/olive-ember/fr/menu` on a
 * French page. Import it in place of next/link: `import Link from "@/kit/i18n/client"`.
 */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const i = useContext(Ctx);
  const h = i && typeof href === "string" ? i.href(href) : href;
  return <NextLink href={h} {...rest} />;
}
export { Link };
