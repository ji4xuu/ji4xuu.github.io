# Ji4xuu Notes

A personal technical knowledge base and blog built with MkDocs and Material for MkDocs. All site content lives in `docs/` as plain Markdown.

## Install and preview

Use Python 3.12, matching the GitHub Actions build environment, and run these commands from the repository root.

```bash
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
mkdocs serve
```

Open <http://127.0.0.1:8000/>. MkDocs reloads the preview as you edit. Run `mkdocs build --strict` to validate the site and generate `site/`.

The local `cry` environment provides Python 3.12 and SageMath 10.9. If Python 3.12 is available through that environment, activate it first and use `python -m venv .venv` to create the website's build environment. The pinned MkDocs dependencies live in `.venv`. Use `cry` to run Python and SageMath reference examples.

## Add content

- Put syntax and API notes in `docs/reference/`, worked examples in `docs/cookbook/`, and articles in `docs/blog/`.
- Copy the [topic template](templates/topic.md) to a new Markdown file such as `docs/reference/python/strings.md`. Replace the title and keep the sections you need.
- To add a category, create a subdirectory such as `docs/reference/rust/` and give it an `index.md` with a heading such as `# Rust`.
- Link to other pages with relative Markdown links, for example `[Python](../reference/python/index.md)` from a cookbook page.

MkDocs discovers Markdown files under `docs/` automatically. By default, the sidebar groups them by folder and sorts entries by path, with `index.md` first in each folder. The SageMath category order is defined in `docs/reference/sage/.nav.yml` using [Awesome Nav](https://lukasgeiter.github.io/mkdocs-awesome-nav/features/nav/), with `append_unmatched: true` to include new pages and categories automatically. Page headings supply the page titles and table of contents.

## Write code and math

Label fenced code blocks with the language, such as `python`, `bash`, or `cpp`. Use `$...$` for inline math and `$$` on its own lines for display math. MathJax loads from a CDN in the browser. The [formatting example](docs/cookbook/markdown-example.md) shows the Markdown for a code block, equations, a table, and an admonition.

## Deploy

In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Pushes to `main` trigger the [deployment workflow](.github/workflows/deploy.yml), which runs a strict build and publishes `site/`. You can also run **Deploy MkDocs to GitHub Pages** manually on `main` from the **Actions** tab. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
