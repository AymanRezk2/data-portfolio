# Ayman Rezk — Portfolio

Bilingual (Arabic RTL / English) one-page portfolio built to turn visitors into orders.
Live: https://aymanrezk2.github.io/data-portfolio/

## Files
- `index.html` — all content (English). Arabic strings live in `script.js` (`AR` object, keyed by `data-i18n`).
- `style.css` — design tokens at the top (`:root`), light/dark themes, RTL-safe (logical properties).
- `script.js` — language, theme, nav, project filter, lightbox, brief form (opens WhatsApp / email).
- `scene.js` — Three.js r128 background (bars form waves, a donut ring, a growth staircase as you scroll). Loaded from cdnjs, jsDelivr as backup. The site works if it fails.
- `llms.txt` — concise English and Arabic portfolio summary with links, intended to help AI tools understand the site. It does not guarantee inclusion in AI answers.
- `assets/projects/<name>/` — dashboard screenshots + downloadable `.pbix` / `.xlsx`.
- `assets/Certificates/` — certificate PDFs and images. `images/` — photos and social preview.

## Editing
- Change WhatsApp number / email: top of `script.js` (`WA_NUMBER`, `EMAIL`) and the `wa.me` / `mailto:` links in `index.html`.
- Add a project: copy an `<article class="proj">` block, set `data-tags` (`powerbi`, `excel`, `arabic`) and `data-gallery` (images separated by `|`), then add its Arabic text under new keys in `AR`.
- Remove a download link (for example a file with client data): delete its `<a class="btn-link" ... download>` line.

© 2026 Ayman Rezk. All rights reserved.
