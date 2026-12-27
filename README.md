# Badr-Eddine Benouari — Portfolio

A bilingual English/French portfolio built with React, TypeScript, Vite and Tailwind CSS v4.

## Run locally

```sh
npm ci
npm run dev
```

Contact links open email or public profiles directly. Case studies use hash routes for GitHub Pages.

## Build and preview

```sh
npm run lint
npm run build
npm run preview
```

Public asset paths use `assetUrl()` from `src/lib/assetUrl.ts`. The Pages workflow builds the project site with `/Portfolio/` as its Vite base.

## Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main`. In repository **Settings → Pages**, choose **GitHub Actions** as the source.
