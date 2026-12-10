# Cyrone James Alcordo | Portfolio

A responsive portfolio for Cyrone James Alcordo with project demos, source links, and two Black Clover-inspired themes. React and TypeScript render the page. Vite builds static HTML and bundles the React client. The site assets and interaction modules live in `public/assets/`.

## Run locally

Use Node.js 22.12 or later in the 22.x release line.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To preview the production build, run:

```sh
npm run build
npm run preview
```

## Contact, social links, and résumé

Set these variables in `.env.local` for local builds or in Vercel’s project environment for deployed builds to customize the contact, social, and résumé links.

```dotenv
PORTFOLIO_EMAIL=you@example.com
PORTFOLIO_GITHUB=https://github.com/yourusername
PORTFOLIO_LINKEDIN=https://www.linkedin.com/in/yourusername/
PORTFOLIO_FACEBOOK=https://www.facebook.com/yourusername
PORTFOLIO_RESUME_URL=https://example.com/resume.pdf
```

These values are public and are applied at build time. The résumé link appears in the hero when a public HTTPS URL is configured. Rebuild or redeploy after changing the settings. The theme preference is stored in a one-year `theme` cookie. First-time visitors use their system color preference. Dark mode uses Asta’s Devil Union theme and light mode uses Yuno’s Spirit Dive theme.

## Deploy

The existing Vercel project uses the repository root. `vercel.json` selects the Vite framework preset, runs `npm run build`, and publishes `dist/`. A static host can also publish the contents of `dist/`.

[Live portfolio](https://www.alcordocyronejames.online/)
