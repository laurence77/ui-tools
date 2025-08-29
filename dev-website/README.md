# Dev Website (WIP)

[![View Site](https://img.shields.io/badge/View%20Site-live-brightgreen?logo=githubpages)](https://laurence77.github.io/dev-website/)
[![Pages Deploy Status](https://github.com/laurence77/dev-website/actions/workflows/pages.yml/badge.svg)](https://github.com/laurence77/dev-website/actions/workflows/pages.yml)
[![Uptime](https://github.com/laurence77/dev-website/actions/workflows/uptime.yml/badge.svg)](https://github.com/laurence77/dev-website/actions/workflows/uptime.yml)
[![AI Review CI](https://github.com/laurence77/dev-website/actions/workflows/codex-ci.yml/badge.svg)](https://github.com/laurence77/dev-website/actions/workflows/codex-ci.yml)

A lightweight workspace for building and previewing UI components and a website under active development. The repository also publishes a simple landing page via GitHub Pages.

## Live Site

- GitHub Pages: https://laurence77.github.io/dev-website/
- Source for Pages: `docs/` (static HTML/CSS)

### Preview Links

- UI Tools: https://laurence77.github.io/dev-website/ui-tools/
- Adaline Test Site: https://laurence77.github.io/dev-website/websites/laurence-adaline-ai-test-website/

### Uptime Monitoring

- Workflow: `.github/workflows/uptime.yml` pings the URLs every 30 minutes and on demand.
- Badge above reflects current status (green = healthy, red = failing).

## Repo Structure

- `docs/`: Minimal static site used for GitHub Pages (home, 404, styles, `.nojekyll`).
- `.github/workflows/pages.yml`: Workflow that deploys `docs/` to GitHub Pages on pushes to `main`.
- `ui-tools/`: Small experiments and reusable component prototypes.
- `websites/laurence-adaline-ai-test-website/`: A built/prototyped site snapshot with assets for testing and reference.

## Getting Started

- Edit the landing page at `docs/index.html` and styles at `docs/styles.css`.
- Add any extra static assets under `docs/` and reference them from the HTML.
- Open `docs/index.html` directly in a browser for a quick local preview.

## Deploy (GitHub Pages)

- Push changes to the `main` branch. The Pages workflow uploads the `docs/` folder automatically.
- Ensure GitHub → Settings → Pages → Source is set to “GitHub Actions”.
- Your site will be available at the URL above after the workflow completes.

## Notes

- This repo is a work-in-progress; expect rapid changes.
- Keep component code small, focused, and easy to copy into other projects.
- Avoid committing secrets or environment-specific files.

## CI / AI Review

- Workflow: `.github/workflows/codex-ci.yml` runs on PRs (non‑draft) and on demand.
- Providers: OpenAI and Anthropic (Claude) are both supported.

Secrets
- `OPENAI_API_KEY` (enable OpenAI review)
- `ANTHROPIC_API_KEY` (enable Claude review)
- Optional: `OPENAI_MODEL` (default `gpt-4o-mini`), `ANTHROPIC_MODEL` (default `claude-3-5-sonnet-latest`)

Behavior
- Creates a compact unified diff and posts concise, actionable feedback as a PR comment.
- If a provider secret is missing, the job posts a friendly “skipped” note.

### Manual Run Links

- OpenAI (Codex-style) manual review: https://github.com/laurence77/dev-website/actions/workflows/openai-review-manual.yml
  - Click “Run workflow” and enter the PR number to review. Requires `OPENAI_API_KEY` secret.
- Claude manual review: https://github.com/laurence77/dev-website/actions/workflows/claude-review-manual.yml
  - Click “Run workflow” and enter the PR number to review. Requires `ANTHROPIC_API_KEY` secret.

Approval flow
- These jobs only comment on PRs with findings/suggestions. You review the comments and approve/merge PRs manually in GitHub as usual.
