laurence-adaline-ai-test-website — Static Snapshot

Overview
- Purpose: Static, offline snapshot of the Adaline website captured from a Next.js (App Router + React Server Components) deployment.
- Project name: `laurence-adaline-ai-test-website` (folder at `/Users/laurence/ui/laurence-adaline-ai-test-website`).
- Key files: `index.html` (full snapshot), `index.compat.html` (Safari/compat), `index.static.html` (no scripts, static-only), CSS/JS assets, images, and scraped Next.js artifacts under `/_next` and `rsc/`.
- Status: Suitable for static hosting. Client-side hydration that depends on a live Next.js server (RSC flight data, image optimizer) is not supported.

Getting Started
- Default entry: open `index.compat.html`.
- Quick local server (Python 3): `python3 -m http.server 8080` then visit `http://localhost:8080/index.compat.html`.
- Alternative (Node): `npx serve -p 8080 .` then visit `http://localhost:8080/index.compat.html`.

Contents
- `index.html`: Main HTML snapshot with all original preload/script tags. May show React hydration errors when opened directly or from a naive static server.
- `index.compat.html`: Compatibility-adjusted copy. Removes unsupported `imagesrcset` and `fetchpriority` attributes and fixes protocol-relative URLs.
- `index.static.html`: Script-free variant for a pure static marketing page without React hydration.
- `css/`: Stylesheets referenced by the pages.
- `js/`: Bundled Next.js chunks (e.g., `main-app-*.js`, `layout-*.js`, `page-*.js`, `webpack-*.js`).
- `images/`, `media/`, `videos/`, `fonts/`: Static assets (favicons, images, videos, webfonts).
- `/_next/`: Scraped Next.js assets including `image/` (Next Image loader captures) and `static/media/`.
- `rsc/`, `pricing%3F_rsc%3D*`, `blog%3F_rsc%3D*`: React Server Components payload captures from the original site.

How To View Locally
- Quick open (no scripts): Open `index.static.html` directly in your browser for the cleanest static experience.
- Serve over HTTP (recommended): Use any static server to serve the folder root, then open `index.compat.html` or `index.html`.
  - Python 3: `python3 -m http.server 8080`
  - Node (serve): `npx serve -p 8080 .`
- Why HTTP helps: Some browsers restrict features when opening files via the `file://` scheme. Serving over HTTP avoids those restrictions and ensures assets load with correct relative paths.

Which Entry File Should I Use?
- Need zero JS errors and don’t care about interactivity: open `index.static.html`.
- Want the original layout and scripts where possible: open `index.compat.html`.
- Original scrape as-is for debugging/parity checks: open `index.html`.

Known Limitations
- React Server Components (RSC): Hydration expects a live Next.js server to deliver flight data. In a static snapshot, React may warn or abort hydration (e.g., React error #418). Use `index.static.html` to avoid hydration entirely.
- Next/Image URLs: Preloaded image URLs like `/_next/image?...` were captured to local files in `/_next/image/`, but any dynamic on-the-fly image optimization from Next.js is not available.
- Third‑party scripts: Analytics and trackers may log benign console warnings when run on `localhost` or from a static file server.

Deploying As Static Site
- Any static host works (e.g., S3/CloudFront, Netlify, Vercel static, GitHub Pages). Upload the entire directory and set the entry point to `index.compat.html` (or `index.static.html` if you want zero-hydration).
- If your host allows choosing the default document, point it to `index.compat.html`.

Troubleshooting
- Seeing React hydration errors: Switch to `index.static.html`, or ensure all requests resolve under a single HTTP origin (no missing `/rsc` or `/_next/image` artifacts).
- Missing assets/404s: Verify the full folder structure is uploaded. Paths are relative to the web root.
- iOS Safari/Firefox warnings: Use `index.compat.html`, which removes unsupported attributes and protocol-relative URLs.

Notes For Future Work
- Inline styles: The snapshot contains many inline styles. They are kept to preserve fidelity. Extracting them into external CSS is possible but non-trivial and not required for static hosting.
- Rebuilding from source: For full interactivity and accurate RSC behavior, use the original Next.js source and run the app with `next dev`/`next start`, or redeploy to a Next-compatible platform.
