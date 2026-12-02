# Six apps, one codebase

Each app is a separate build with its own name, icon, splash screen, bundle id and routes:

| App | Run on a phone (Expo Go) | Web build |
| --- | --- | --- |
| Brightsmile (dental patients) | `npm run start:brightsmile` | `npm run web:brightsmile` |
| Stride (training) | `npm run start:stride` | `npm run web:stride` |
| Dashly (food delivery) | `npm run start:dashly` | `npm run web:dashly` |
| Pennywise (budgets) | `npm run start:pennywise` | `npm run web:pennywise` |
| FieldPro (field service) | `npm run start:fieldpro` | `npm run web:fieldpro` |
| Supportly (support inbox) | `npm run start:supportly` | `npm run web:supportly` |

- Routes: `src/apps/<app>/` · shared design kit: `src/kit/` · icons/splash: `assets/apps/<app>/`
- After adding an icon import, run `npm run icons` (bundles only the icons in use).
- Demo data is stored on the device and resets daily.
