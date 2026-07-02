# christopher-chiu.github.io

Personal website — TypeScript + React (Vite), set in [Inter](https://rsms.me/inter/), deployed to GitHub Pages via GitHub Actions.

## Development

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
```

## How it fits together

- **Pages** live in `src/pages/` (Home, Resume, Projects, Data Viz, Art); shared chrome is `src/components/Layout.tsx`.
- **Content is data**: edit `src/data/resume.ts`, `projects.ts`, `dataviz.ts`, `art.ts` — no JSX changes needed for routine updates.
- **Resume**: see [`resume/README.md`](resume/README.md) for the full update workflow. Short version: the one-page PDF comes from `resume/main.tex` (kept local & gitignored, since this repo is public and the tex has a phone number) and is saved as `public/resume.pdf`; the on-site full resume lives in `src/data/resume.ts`.
- **Data viz**: Tableau Public dashboards are embedded live with the free Tableau Embedding API v3 (`src/components/TableauViz.tsx`).
- **Art gallery**: drop images into `public/art/` and list them in `src/data/art.ts`.

## Deployment

`.github/workflows/deploy.yml` builds the site, adds a `404.html` SPA fallback, and deploys to GitHub Pages. Deployment is **manual** — trigger it from the repo's **Actions** tab → **Run workflow**. Pushing to `main` alone does not deploy.

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions** (instead of "Deploy from a branch").
