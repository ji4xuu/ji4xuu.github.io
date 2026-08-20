# Ji4xuu Notes

This repository contains the source for my personal website and bilingual notes on:

> Mathematics x Cryptography x Software Engineering x Adversarial Security

The site is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/). The homepage is a custom Astro page, while long-form notes are written in Markdown and rendered through Starlight.

## Structure

- `src/pages/`: custom routes, including the homepage and redirects.
- `src/layouts/`: shared Astro layouts.
- `src/content/docs/`: bilingual Markdown notes served by Starlight.
- `src/styles/`: site and docs styling.
- `public/`: static files copied into the production build.
- `.github/workflows/pages.yml`: GitHub Pages deployment workflow.

The notes are available at:

- `/id/notes/` for Indonesian.
- `/en/notes/` for English.

## Local Development

Use the Node version in `.nvmrc`, install dependencies, then run the Astro dev server:

```bash
nvm install
nvm use
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

## Deployment

GitHub Pages deployment is handled by the workflow in `.github/workflows/pages.yml`.
The workflow installs dependencies, builds the Astro site, uploads the static output, and deploys it to GitHub Pages.
