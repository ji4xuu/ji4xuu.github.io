# Cryptography & Math Digital Garden

This repository contains the source for my personal website and notes:

> Mathematics x Cryptography x Software Engineering x Adversarial Security

The site is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/). The homepage is a custom Astro page, while the long-form notes stay Markdown-first through Starlight.

## Structure

- `src/pages/`: custom homepage routes.
- `src/content/docs/`: Markdown notes served by Starlight.
- `src/styles/`: site and docs styling.
- `public/`: static files copied into the production build.
- `.github/workflows/mdbook.yml`: GitHub Pages deployment workflow. The filename is legacy; the workflow now builds Astro.

## Local Development

Use Node 22, install dependencies, then run the Astro dev server:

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
