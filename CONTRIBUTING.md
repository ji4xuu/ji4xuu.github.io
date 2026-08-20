# Contributing and Maintaining

This is a personal site, but the repo should stay easy to understand after months away from it. Keep the source tree small, Markdown-first, and consistent across Indonesian and English notes.

## How the Site Works

- Astro owns the app shell, custom routes, and build pipeline.
- Starlight owns the documentation pages under `src/content/docs/`.
- The homepage lives in `src/pages/index.astro`.
- The English homepage lives in `src/pages/en/index.astro`.
- Long-form notes live under `src/content/docs/{id,en}/notes/`.
- The sidebar and locale settings live in `astro.config.mjs`.
- Shared homepage layout and styling live in `src/layouts/` and `src/styles/`.
- Static files in `public/` are copied as-is into the final build.

Keep `public/.nojekyll`. GitHub Pages normally has Jekyll behavior, and `.nojekyll` prevents it from interfering with generated Astro output such as `_astro/`.

## Adding or Updating Notes

Use this path pattern:

```text
src/content/docs/id/notes/<section>/<page>.md
src/content/docs/en/notes/<section>/<page>.md
```

For section index pages, use `index.md`:

```text
src/content/docs/id/notes/engineering/systems/c/index.md
src/content/docs/en/notes/engineering/systems/c/index.md
```

Each note should have frontmatter:

```md
---
title: "Page Title"
description: "Short description for search and metadata."
---
```

When adding a new page:

1. Add the Indonesian page.
2. Add the matching English page when possible.
3. Add or update the sidebar entry in `astro.config.mjs`.
4. Run `npm run build`.
5. Check that both `/id/notes/...` and `/en/notes/...` routes work.

It is acceptable for one language to lag temporarily, but prefer keeping the route structure mirrored so the language switcher and navigation remain predictable.

## Sidebar and Navigation

Starlight sidebar entries use slugs without the locale prefix. For example:

```js
{ slug: 'notes/engineering/systems/c/memory' }
```

This produces localized routes:

```text
/id/notes/engineering/systems/c/memory/
/en/notes/engineering/systems/c/memory/
```

Nested dropdowns are defined by nested `items` arrays in `astro.config.mjs`. The C track is intentionally nested under:

```text
Engineering -> Systems Programming -> C
```

Use `translations` for sidebar group labels when the Indonesian label should differ from the English label.

## Homepage Updates

Homepage copy and links are separate from Starlight docs:

- Indonesian homepage: `src/pages/index.astro`
- English homepage: `src/pages/en/index.astro`
- Shared layout: `src/layouts/HomeLayout.astro`
- Homepage styling: `src/styles/global.css`

When updating homepage sections, update both language pages unless the difference is intentional. Keep the homepage concise and let deeper explanations live in notes.

## Redirects

The repo keeps small redirect routes for compatibility:

- `/id` redirects to `/`.
- `/notes` redirects to `/id/notes/`.
- `/notes/id` redirects to `/id/notes/`.
- `/notes/en` redirects to `/en/notes/`.

Do not remove these unless all old links are known to be obsolete.

## Dependencies

Dependency roles:

- `package.json` declares direct dependencies and scripts.
- `package-lock.json` locks the exact dependency tree for reproducible installs.
- `.nvmrc` pins the local Node version.
- `.github/workflows/pages.yml` builds on Node 24 for GitHub Pages.

Current direct dependencies:

- `astro`: site framework and build system.
- `@astrojs/starlight`: documentation system.
- `@fontsource/inter`, `@fontsource/space-grotesk`, `@fontsource/ibm-plex-mono`: local font packages used by the homepage and docs styling.

Dependency update policy:

- Patch and minor updates are usually fine after a successful build.
- Major Astro or Starlight updates require extra review because routing, docs config, or generated markup can change.
- Keep `package-lock.json` committed whenever dependencies change.
- Do not edit generated dependency folders such as `node_modules/`.

Recommended update flow:

```bash
nvm use
npm install
npm outdated
npm update
npm run build
```

For major updates, update one major package at a time, then inspect the homepage, sidebar, search, and both language note routes.

## Generated and Ignored Files

These are generated or local-only and should not be edited manually:

- `node_modules/`
- `.astro/`
- `dist/`
- `book/`
- `target/`

The source of truth is the Astro/Starlight source files, not generated output.

## Pre-Publish Checklist

Before publishing:

```bash
nvm use
npm run build
git diff --check
```

Also check:

- Homepage loads at `/`.
- English homepage loads at `/en/`.
- Indonesian notes load at `/id/notes/`.
- English notes load at `/en/notes/`.
- New pages appear in the sidebar.
- Important homepage links still point to real routes.
- No new content was added only to a generated folder.
