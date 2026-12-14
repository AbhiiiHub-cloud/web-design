# Reusable storefront architecture

- Treat this repository as a cloneable storefront foundation. Keep brand identity, copy, navigation, and theme values in `src/config/brand.js`; keep product data in `src/config/products.js`.
- Future brand adaptations should generally require edits only to those two config files and brand/product assets.
- Keep shared UI in `src/components/`, page composition and interactions in `src/app.js`, and CSS tokens/layout in `src/styles/`.
- Store owned identity, product, and hero assets in `public/`. Prefer local assets; every image needs useful alt text or an empty alt when decorative.
- Use semantic HTML, keyboard-accessible controls, responsive layouts, and browser-native JavaScript modules.
- Follow the active brand tokens in config: matte obsidian `#111111`, clinical off-white `#F7F7F5`, slate steel `#6E7175`, signal clinical orange `#D94E1F` used sparingly, `1px solid #DCDCD8` borders, sharp zero-radius corners, condensed uppercase display headings, and monospace technical dosage tags.
- Product and wellness copy must not claim to diagnose, prevent, treat, or cure disease or promise guaranteed outcomes. Do not imply certifications or lab results are verified unless the brand provides evidence.
- Avoid adding frameworks or dependencies without a clear project need. Update the README when setup or deployment changes.