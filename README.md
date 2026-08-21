# Ji4xuu Notes

This repository contains the source for my personal website and bilingual notes about:

> Mathematics x Cryptography x Low-Level Security x Systems

The site is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/). The homepage is a custom Astro page, while long-form notes are written in Markdown and rendered through Starlight.

Live routes:

- Homepage: `/`
- Indonesian notes: `/id/notes/`
- English notes: `/en/notes/`
- Projects and applied work: `/id/projects/` and `/en/projects/`
- Direction and market watch: `/id/direction/` and `/en/direction/`

## Structure

- `src/pages/`: custom routes, including the homepage and redirects.
- `src/layouts/`: shared Astro layouts.
- `src/content/docs/`: Markdown notes, projects, and direction pages served by Starlight.
- `src/styles/`: site and docs styling.
- `public/`: static files copied directly into the production build.
- `.github/workflows/pages.yml`: GitHub Pages deployment workflow.

Important static files:

- `public/.nojekyll`: required for GitHub Pages so generated Astro assets are served correctly.
- `public/favicon.svg`: site icon.

## Local Development

Use the Node version pinned in `.nvmrc`:

```bash
nvm install
nvm use
npm install
npm run dev
```

Build and preview the production output locally:

```bash
npm run build
npm run preview
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the maintainer workflow, content conventions, dependency policy, and pre-publish checklist.

## Deployment

GitHub Pages deployment is handled by the workflow in `.github/workflows/pages.yml`.
The workflow installs dependencies, builds the Astro site, uploads the static output, and deploys it to GitHub Pages.
