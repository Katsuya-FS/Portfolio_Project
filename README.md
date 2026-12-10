# Black Clover themed portfolio

A responsive, single-page portfolio inspired by Asta’s Devil Union and Yuno’s Full Spirit Dive. React and TypeScript render the page. Vite builds static HTML and bundles the React client. The site assets and interaction modules live in `public/assets/`.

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

## Contact and social links

The Contact section uses direct email and social links. To customize them, set these variables in `.env.local` for local builds or in Vercel’s project environment for deployed builds.

```dotenv
PORTFOLIO_EMAIL=you@example.com
PORTFOLIO_GITHUB=https://github.com/yourusername
PORTFOLIO_LINKEDIN=https://www.linkedin.com/in/yourusername/
PORTFOLIO_FACEBOOK=https://www.facebook.com/yourusername
```

These values are public and are applied at build time. Rebuild or redeploy after changing them. The theme preference is stored in a one-year `theme` cookie. First-time visitors use their system color preference.

## Deploy

The existing Vercel project uses the repository root. `vercel.json` selects the Vite framework preset, runs `npm run build`, and publishes `dist/`. A static host can also publish the contents of `dist/`.

[Live portfolio](https://www.alcordocyronejames.online/)
