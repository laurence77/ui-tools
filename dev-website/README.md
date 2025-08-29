# Dev Website Workspace

This folder stores reusable UI components and a website that are currently under active development.

- Purpose: central place to draft, iterate, and organize UI components and the in‑progress site.
- Status: work in progress — expect breaking changes, placeholders, and experimental code.
- Scope: prototypes, design explorations, and components intended for later integration.

Notes
- Keep components scoped and reusable where possible.
- Use clear names and add short usage notes or examples when helpful.
- Avoid treating anything here as production‑ready until it’s reviewed and promoted.

## GitHub Pages

This repo is preconfigured to publish the `docs/` folder to GitHub Pages using a GitHub Actions workflow.

- Source: `docs/` (static HTML/CSS with `.nojekyll`)
- Workflow: `.github/workflows/pages.yml`

Deploy steps
- Push changes to the `main` branch.
- In GitHub → Settings → Pages, set Source to “GitHub Actions”.
- After the workflow runs, your site appears at `https://<user>.github.io/<repo>/`.

Local editing
- Landing page: `docs/index.html`
- Styles: `docs/styles.css`
- 404 page: `docs/404.html`
