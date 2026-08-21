# Contributing and Maintaining

This is a personal site, but the repo should stay easy to understand after months away from it. Keep the source tree small, Markdown-first, and consistent across Indonesian and English core navigation.

## How the Site Works

- Astro owns the app shell, custom routes, and build pipeline.
- Starlight owns the documentation pages under `src/content/docs/`.
- The homepage lives in `src/pages/index.astro`.
- The English homepage lives in `src/pages/en/index.astro`.
- Long-form notes live under `src/content/docs/{id,en}/notes/`.
- Projects live under `src/content/docs/{id,en}/projects/`.
- Direction pages live under `src/content/docs/{id,en}/direction/`.
- The sidebar and locale settings live in `astro.config.mjs`.
- Shared homepage layout and styling live in `src/layouts/` and `src/styles/`.
- Static files in `public/` are copied as-is into the final build.

Keep `public/.nojekyll`. GitHub Pages normally has Jekyll behavior, and `.nojekyll` prevents it from interfering with generated Astro output such as `_astro/`.

## Information Architecture

The current site is organized around three main technical pillars:

- `notes/crypto/`
- `notes/reverse-engineering/`
- `notes/binary-exploitation/`

Supporting foundations live under:

- `notes/foundations/math/`
- `notes/foundations/systems/`
- `notes/foundations/mathematical-computing/`

CTF is a lab for practicing and integrating the three pillars:

- `notes/ctf/crypto/`
- `notes/ctf/reverse-engineering/`
- `notes/ctf/binary-exploitation/`

Projects and Direction are separate from notes:

- `projects/` is for applied work and portfolio evidence.
- `direction/` is for current direction, market watching, and archived plans.

Do not put Reverse Engineering or Binary Exploitation back under a generic Engineering section. Systems programming is a foundation; Rev and Pwn are first-class pillars.

Structural changes should now be rare. New material should normally fit into the stable model: Home, Notes, Projects, Direction, and About/Contact.

## Notes vs Projects

Notes answer: what do I understand well enough to preserve and explain?

Projects answer: what have I actually applied, built, reversed, exploited, implemented, solved, or designed?

Do not turn theoretical notes into portfolio evidence. A note becomes evidence only when it links to something inspectable: an implementation, exploit, reversing case study, curated writeup, tool, challenge design, or reproducible experiment.

The intended long-term process is:

```text
learn -> understand -> implement / reverse / exploit / solve -> verify -> distill -> curate
```

## Content Maturity

Use a lightweight maturity convention in prose when helpful:

- `Seed`: early idea, reference, or scratch direction.
- `Working`: explanation exists but still incomplete.
- `Verified`: independently implemented, reproduced, reversed, exploited, or solved.
- `Mature`: reviewed, referenced, reusable, and suitable as a strong public artifact.

Do not create a custom schema for this. Keep it as a documented convention.

## Adding or Updating Notes

Use this path pattern:

```text
src/content/docs/id/notes/<section>/<page>.md
src/content/docs/en/notes/<section>/<page>.md
```

For section index pages, use `index.md`:

```text
src/content/docs/id/notes/foundations/systems/c/index.md
src/content/docs/en/notes/foundations/systems/c/index.md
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
2. Add the matching English page when it is important for navigation or mature public evidence.
3. Add or update the sidebar entry in `astro.config.mjs`.
4. Run `npm run build`.
5. Check that both `/id/notes/...` and `/en/notes/...` routes work.

It is acceptable for one technical note language to lag temporarily. For homepage, indexes, core navigation, and strong portfolio artifacts, keep Indonesian and English coherent.

Do not force low-quality translation just to achieve symmetry.

## Authoring Guidelines

The following templates are guidelines, not mandatory schemas.

Crypto notes can use:

```text
Problem / Motivation
Core Idea
Intuition
Formal Model
Implementation
Failure / Attack
Experiments
Connections
References
```

Reverse Engineering notes can use:

```text
Question / Target
Machine-level model
Compiler / binary pattern
Static analysis
Dynamic analysis
Reconstruction
Example
Common traps
Connections
References
```

Binary Exploitation notes can use:

```text
Bug class
Root cause
Program / memory state
Primitive
Mitigations
Exploitation strategy
PoC
Variations
Related challenges
References
```

Write a note when there is a mental model, implementation detail, attack technique, reversing pattern, exploit primitive, technical connection, or reusable explanation worth preserving. Do not mirror every course chapter.

## Sidebar and Navigation

Starlight sidebar entries use slugs without the locale prefix. For example:

```js
{ slug: 'notes/foundations/systems/c/memory' }
```

This produces localized routes:

```text
/id/notes/foundations/systems/c/memory/
/en/notes/foundations/systems/c/memory/
```

Top-level Starlight pages such as Projects and Direction use slugs without `notes/`:

```js
{ slug: 'projects' }
{ slug: 'direction' }
```

Nested dropdowns are defined by nested `items` arrays in `astro.config.mjs`. The C track is intentionally nested under:

```text
Foundations -> Systems Programming -> C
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
- Old `/id/notes/engineering/...` and `/en/notes/engineering/...` routes redirect to their new pillar or foundation routes.
- Old `/id/notes/math/...` and `/en/notes/math/...` routes redirect to `notes/foundations/math/...`.
- Old CTF roadmap and crypto writeup URLs redirect to their current locations.
- Old `/id/notes/projects/` and `/en/notes/projects/` routes redirect to top-level Projects.
- Old `/id/notes/direction/...` and `/en/notes/direction/...` routes redirect to top-level Direction.
- Old Market Watch URLs redirect to `direction/market-watch/`.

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
- Main pillar routes load: Cryptography, Reverse Engineering, Binary Exploitation.
- Foundation routes load: Mathematics, Systems Programming, Mathematical Computing.
- CTF routes load for Crypto, Reverse Engineering, and Binary Exploitation.
- Projects and Direction routes load.
- New pages appear in the sidebar.
- Important homepage links still point to real routes.
- No new content was added only to a generated folder.
