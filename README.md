# OROM UGG

The agency site and every example it shows, in one self-contained repo: nothing here depends on any other site or database.

| Path | What it is | Port |
| --- | --- | --- |
| `apps/site` | Agency site (ar / Darija / fr / en, day + night), portfolio ring, AI studio | 3000 |
| `apps/demos` | 21 example websites, plus the 6 mobile apps as web builds under `/apps/<app>/` | 3200 |
| `apps/supportly` | AI support desk (SaaS example) | 3301 |
| `apps/clinicflow` | Clinic scheduling, notes, invoices (SaaS example) | 3302 |
| `apps/ledgerly` | Freelancer pipeline, time, invoices (SaaS example) | 3303 |
| `apps/mobile` | Source of the 6 Expo apps (npm, not pnpm) | |
| `packages/ui`, `packages/saas-kit` | Shared brand, links, banner, SaaS auth and UI | |
| `supabase/` | Migrations (leads + the three SaaS) and edge functions | |

## Run locally

```powershell
corepack enable          # once, gives you pnpm
pnpm install
pnpm dev                 # all apps, each on its port
pnpm --filter site dev   # only the agency site
```

Open http://localhost:3000. The portfolio's buttons open the examples on the local ports above.

## Database (OROM UGG's own Supabase project `rnaapworgmvbgvkskczt`)

1. Run `supabase/setup-saas.sql` once in Supabase → SQL Editor (or `supabase link` + `supabase db push`).
2. Deploy the edge functions: `supabase functions deploy account demo-login sp-answer sp-ingest`.
3. Set the function secret `ANTHROPIC_API_KEY` (Supportly's AI answers) in Supabase → Edge Functions → Secrets.
4. Put the project's publishable key in `NEXT_PUBLIC_SUPABASE_KEY` for the three SaaS apps.

## Deploy (Vercel)

One Vercel project per app, each with its Root Directory set to `apps/<name>`. Then either set
`NEXT_PUBLIC_BASE_DOMAIN=oromugg.com` on all of them (site on the root domain, `demos.`, `supportly.`, `clinicflow.`,
`ledgerly.` subdomains) or the explicit `NEXT_PUBLIC_URL_*` addresses. All variables: `.env.example`.

## Editing

- Agency texts, packages and prices: `apps/site/src/i18n/dictionaries.ts`.
- Portfolio list: `apps/site/src/content/portfolio.ts`; studio campaigns: `apps/site/src/content/studio.ts`.
- Brand name, contact and every example's address: `packages/ui/src/site.ts`.
- How the demo websites are built and translated: `apps/demos/README.md`.
