# Cryptography & Math Digital Garden

This repository contains the source for my personal website and notes:

> Mathematics x Cryptography x Software Engineering x Adversarial Security

The root site is a custom static landing page. The long-form notes are built with mdBook and deployed under `/notes/`.

## Structure

- `web/`: custom landing page source for `/`.
- `src/`: mdBook source for `/notes/`.
- `theme/`: mdBook CSS and JavaScript.
- `.github/workflows/mdbook.yml`: GitHub Pages deployment workflow.

## Local Development

Install [mdBook](https://rust-lang.github.io/mdBook/guide/installation.html), then build the same output shape used by GitHub Pages:

```bash
rm -rf site
mkdir -p site
cp -R web/. site/
mdbook build --dest-dir site/notes
python3 -m http.server 8000 -d site
```

Then open `http://localhost:8000`.
