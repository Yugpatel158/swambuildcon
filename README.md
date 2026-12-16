# SWAM Buildcon — Premium website upgrade

React + Vite + Tailwind CSS 4 + Framer Motion. Original pages, project data, and public assets retained.

## Run locally

Use Node.js 22.12+ and npm. Open the extracted `swam` folder in VS Code and run:

```sh
npm install
npm run dev
```

Open the localhost URL printed by Vite (usually http://localhost:5173).

Production build: `npm run build`; preview: `npm run preview`.

## Changes
- Midnight navy, champagne gold, ivory and warm-neutral palette, with Cormorant Garamond and Manrope typography (system font fallbacks).
- Branded Framer Motion splash on initial load, pathname navigation and browser back/forward, followed by a curtain exit. Reduced-motion users skip the splash.
- Cinematic hero with lighter overlays, Framer Motion headline transitions and reduced-motion-aware slideshow.
- Responsive featured-project collection from original project data.
- Refined global buttons, card edges, form focus indicators, light editorial panels, and mobile/keyboard navigation.
- Existing routes and content remain; original brochures, videos, imagery and logos are in public/.

## Verification notes
Dependency installation and browser/build testing could not be completed in the packaging environment because npm registry access was unavailable. `package.json` includes Framer Motion; the existing lockfile predates the added dependency. Run `npm install` (not `npm ci`) to update it before building. Old dist files are excluded so they cannot be mistaken for the revised site. Existing contact/partner submission logic and integrations are unchanged. Verify forms, asset links, and project claims before production deployment.
