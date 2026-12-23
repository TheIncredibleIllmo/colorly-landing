# Colorly Landing

Public marketing and installation landing page for [Colorly](https://colorly.dev) — the miniature paint catalog, camera color matcher, inventory, and recipe PWA.

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) (runs alongside `colorly-web` on port `3000`).

## Scripts

- `npm run lint` — ESLint
- `npm run typecheck` — Next.js route types + TypeScript strict check
- `npm test` — Vitest unit tests
- `npm run build` — Production standalone build (`output: 'standalone'`)

## CI / CD

- **PR validation (`azure-pipelines/ci.yml`):** registered as `colorly-landing-ci` in Azure DevOps. Runs lint, typecheck, unit tests, and production build on pull requests into `main`.
- **Dev deployment (`azure-pipelines/cd.yml`):** registered as `colorly-landing-cd` in Azure DevOps. Builds the Next.js standalone bundle and deploys to `app-colorly-landing-dev-mxc-001` on merges to `main`, followed by live smoke checks.

## Visits and clicks

The page counts visits and clicks on its main buttons in Application Insights, without cookies or browser storage (`src/lib/telemetry.ts`). It is off when `APPLICATIONINSIGHTS_CONNECTION_STRING` is not set, as on a laptop. A new button needs a fixed name in `TELEMETRY_EVENTS`.
