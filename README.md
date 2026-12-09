# Teryll Felix — Professional Development ePortfolio

A static ePortfolio built with HTML, CSS, vanilla JavaScript and locally bundled Bootstrap. No build step or external runtime dependencies are required.

## Local preview

Open `index.html` in a browser, use VS Code Live Server, or run from the repository root:

```sh
python -m http.server 8000
```

Visit http://localhost:8000/.

## Project structure

- Root HTML files: main portfolio pages.
- `artifacts/`: individual artifact pages and submissions.
- `assets/css/`: shared stylesheets.
- `assets/js/`: shared JavaScript.
- `assets/images/`: graphics.
- `assets/documents/`: supporting PDFs.
- `assets/vendor/`: Bootstrap and its licence.

Edit HTML directly. Shared navigation and footer markup appear in each page; update those consistently when needed. Use relative links so the site also works under a GitHub Pages repository subpath.

## Deployment

Commit and push the static files to `main`. In GitHub repository Settings > Pages, select **Deploy from a branch**, then `main` and `/ (root)`. Retain the empty `.nojekyll` marker to skip Jekyll processing. No custom build workflow is needed.

Review personal information and supporting PDFs before publishing. `noindex` and `robots.txt` do not restrict access.
