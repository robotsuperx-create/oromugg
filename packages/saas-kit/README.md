# @orom/saas-kit

Shared pieces of the three example SaaS apps (`apps/supportly`, `apps/clinicflow`, `apps/ledgerly`):
auth and account dialogs, the app shell (sidebar, command palette, shortcuts, notifications, toasts),
settings pages (profile, team, plan), the first-visit tour, the getting-started checklist, landing-page
helpers (pricing cards, FAQ, footer), legal page shells, CSV export and `kit.css`.

Everything in the kit speaks four languages: **English (`en`), French (`fr`), Arabic (`ar`, Modern
Standard) and Moroccan Darija (`da`, Arabic script)**. Arabic and Darija are right-to-left.

## Languages

### How it is wired (already done in each app)

```tsx
// app/layout.tsx (server component; pages stay static)
import { htmlProps, LangScript } from "@orom/saas-kit";
import { arabicFonts } from "@orom/saas-kit/fonts";

<html {...htmlProps} className={arabicFonts}>
  <head><LangScript /></head>
  <body><Providers>{children}</Providers></body>
</html>

// app/providers.tsx
<LangProvider><AuthProvider app="…"><ToastHost>{children}</ToastHost></AuthProvider></LangProvider>
```

- The choice lives in `localStorage["k-lang"]` (no cookie, no server rendering per language).
- `LangScript` runs before the first paint and sets `<html lang dir>` from the saved choice
  (`da` → `lang="ar-MA"`, so `:lang(ar)` CSS covers both Arabic and Darija). For a non-English choice
  it also hides the body until React has swapped the static English HTML (1.5 s at most).
- `LanguageSwitcher` is in each landing header (`variant="compact"`), the app sidebar
  (`variant="select"`, built into `AppShell`), the legal pages and the profile settings
  (`variant="row"`, built into `ProfileSettings`; also available alone as `<LanguageSettings />`).

### Translating a page

```tsx
"use client";
import { PageHead, useI18n } from "@orom/saas-kit";

export default function Invoices() {
  const { tx, plural, money, date, ago } = useI18n();
  return (
    <>
      <PageHead title={{ en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" }} />
      <p>{tx({ en: "Due {when}", fr: "Échéance {when}", ar: "تاريخ الاستحقاق {when}", da: "خاصها تخلّص {when}" }, { when: date(inv.due, { dateStyle: "medium" }) })}</p>
      <p>{plural(open, { en: { one: "{n} open invoice", other: "{n} open invoices" }, fr: { one: "{n} facture ouverte", other: "{n} factures ouvertes" }, ar: { one: "فاتورة مفتوحة واحدة", two: "فاتورتان مفتوحتان", few: "{n} فواتير مفتوحة", other: "{n} فاتورة مفتوحة" }, da: { one: "فاكتورة وحدة مفتوحة", two: "جوج فاكتورات مفتوحين", few: "{n} فاكتورات مفتوحين", other: "{n} فاكتورة مفتوحة" } })}</p>
      <td>{money(inv.total, "EUR")}</td> <time>{ago(inv.sent_at)}</time>
    </>
  );
}
```

`useI18n()` returns:

| | |
|---|---|
| `lang`, `setLang(l)`, `rtl`, `dir`, `locale` | current language; `locale` is the Intl locale (Western digits) |
| `tx(text, vars?)` | `text` is a string or `{ en, fr?, ar?, da? }`; missing `da` → `ar`, other missing → `en`; `{name}` placeholders |
| `rich(text, nodes)` | like `tx`, but placeholders can be React elements (links, `<strong>`) |
| `plural(n, forms, vars?)` | forms per language and plural category (`one`, `two`, `few`, `many`, `other`); `{n}` is the count |
| `num(n, opts?)`, `money(n, currency?, opts?)`, `date(d, opts?)`, `ago(d, "long" \| "short")`, `list(items)` | Intl formatting in the language, always with Western digits |

Kit components take a `Tx` wherever they show text from a string prop (`PageHead` title, `Field` label,
`Modal` title, `NavItem` label, `Section` title, `Plan` name/blurb/features, `Usage` label,
`TeamRole` label/description, `Notice` title/body, `TourStep` title/body, checklist `Step`, palette items,
hotkey labels, `AuthCopy` fields, `CsvColumn` label, `LegalSection` title, toasts…), so an app can pass
the `{ en, fr, ar, da }` object straight in. Props typed `ReactNode` take already-translated content.

Outside React (data helpers), use `translate(text, lang, vars)` with the `lang` from `useI18n()`;
`downloadCsv(name, rows, columns, lang)` writes translated headers; `timeAgo(iso)` uses the current
language. The kit's own sentences are in `src/messages.ts` (exported as `kitText` for reuse, e.g.
`tx(kitText.cancel)`).

**Writing the translations**: French natural and concise; Arabic clear Modern Standard Arabic; Darija
real Moroccan Darija in Arabic script (واش، شنو، دابا، بزاف، غادي، ديال، مزيان، صافي، خاصك، كيخدم…), not
MSA with a few words swapped. Keep brand names, emails and code in Latin script.

### Right-to-left CSS

- Use logical properties: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`,
  `border-inline-start`, `text-align: start | end`. Avoid `left` / `right` for layout.
- Mirror directional icons (chevrons, arrows, "back"): add the class `k-flip`, or
  `[dir="rtl"] .my-icon { transform: scaleX(-1); }`. Don't mirror clocks, checkmarks or logos.
- `translateX()` used for slide-ins must change sign under `[dir="rtl"]`.
- Emails, IDs, invoice numbers, phone numbers, URLs and code stay left-to-right: `<bdi dir="ltr">`,
  `dir="ltr"` on inputs, or the class `k-ltr`. `tx`/`rich` already isolate interpolated values.
- Don't letter-space or upper-case Arabic (kit.css resets letter-spacing under `:lang(ar)`), and give
  Arabic headings a line-height of at least 1.3.
- Charts and timelines that read in time order may stay left-to-right; put `dir="ltr"` on them.

### Fonts

`@orom/saas-kit/fonts` self-hosts IBM Plex Sans Arabic (400/600/700, `--font-ar`) and Noto Kufi
Arabic (700/800, `--font-ar-display`) with `next/font/local` from the `@fontsource` packages (same
Google Fonts families, without a build-time request to Google). They hold Arabic-script glyphs only, so
Latin text keeps the app's fonts and English pages never download them. Each app puts them in front of
its own font tokens, which kit.css switches on under `:lang(ar)`:

```css
:root {
  --font-display: var(--k-ar-display,) "Fraunces Variable", Georgia, serif;
  --font-body: var(--k-ar,) "Manrope Variable", system-ui, sans-serif;
}
```

### Tests

`tests/i18n.spec.ts` covers the switcher, `dir="rtl"` for Arabic and Darija, the saved choice across
reloads, Western digits, and no sideways scrolling at 390 px in Arabic on the landing page and the app
shell.
