# Nahda Lab website

Next.js and Tailwind CSS. `npm run build` writes every page to `out/` as plain HTML, which GitHub Pages serves
at https://thenahdalab.github.io. Every push to `main` publishes the site (`.github/workflows/deploy.yml`).

| Command         | What it does                            |
| --------------- | --------------------------------------- |
| `npm run dev`   | Shows the site at http://localhost:3000 |
| `npm run build` | Builds the finished site in `out/`      |
| `npm run check` | Checks types, code rules and formatting |

- App texts, features and screenshots: `src/lib/products.ts`
- Privacy policies: `src/app/<app>/privacy/page.tsx`; the parts both share: `src/components/PrivacyPolicy.tsx`.
  Update them, and their date, before an app starts handling data differently.
- Email and web address: `src/lib/site.ts`
- A new page also goes in `src/app/sitemap.ts`.
- The site loads nothing from other services. Keep it so, or change the answer about it on the support page.

The font is Figtree (SIL Open Font License, `src/fonts/OFL.txt`).
