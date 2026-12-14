# $TANC€ / Stance Wellness

A responsive, dependency-free storefront starter for clinical men's supplements and nutrition. Built with native ES modules and CSS; no package manager or build tooling is required for local development.

## Repository map

- `.github/copilot-instructions.md` — persistent repository architecture and design-system guidance.
- `.github/workflows/deploy.yml` — publishes the static site to GitHub Pages on pushes to `main`.
- `public/brand/logo.svg` — geometric SVG wordmark.
- `public/products/` — reserved for future studio product photography and assets; current pack visuals are CSS-generated.
- `public/hero/` — reserved for future campaign imagery; the current hero is typography-led.
- `src/config/brand.js` — brand identity, copy, palette, navigation, and science/manifesto content.
- `src/config/products.js` — eight editable SKU records, prices, categories, ingredient amounts, and product presentation.
- `src/components/` — product cards, product details modal, stack diagnostic, and bag drawer.
- `src/styles/` — design tokens and storefront styles.
- `src/app.js` — page composition, filtering, search, product modal, stack recommendation, and cart interactions.
- `src/index.html` — static site entry point.

Future brand clones should generally only need edits to `src/config/brand.js`, `src/config/products.js`, and the matching `public/` assets.

## Run locally

From the repository root, start a static server:

```sh
python3 -m http.server 8000
```

Visit [http://localhost:8000/src/](http://localhost:8000/src/). Browser-native ES modules require HTTP; opening the HTML directly via `file://` is not supported.

## Deployment

Enable GitHub Pages for the repository with **GitHub Actions** as the build and deployment source. Merging or pushing to `main` triggers the deployment workflow.

## Before taking orders

Product formulas, serving sizes, prices, certifications, testing claims, and auto-refill terms in this starter are editable example content and must be reviewed and verified before sale. The cart and subscription selectors are front-end demonstrations; connect a commerce provider and subscription backend to accept orders. The checkout control is intentionally disabled until that integration exists. Supplement information is not medical advice.