# Bidwell marketing site prototype

A responsive, single-page website built as a private review prototype. The design uses replaceable CSS tokens, centralized copy and lightweight vanilla JavaScript. No product screenshots, customer quotes, numerical results, or unsupported product guarantees are included.

## Run locally

Open `index.html` in a browser, or serve the project root with any static file server (for example, `python3 -m http.server 8000`). The page uses Google Fonts when a network connection is available and falls back to system fonts.

## Project structure

- `index.html` — semantic page structure and content section anchors.
- `styles.css` — responsive layout, accessible states and centralized design tokens.
- `app.js` — capability explorer, timeline and mobile navigation behavior.
- `src/content/site.js` — capability descriptions and implementation steps.
- `docs/messaging.md` — complete marketing copy and messaging framework.
- `docs/outstanding-decisions.md` — internal review checklist for unresolved claims, assets and legal items.
- `public/` — reserved for approved brand, photography and product assets.

## Edit marketing copy

Edit `src/content/site.js` to update capability details or the implementation timeline. Edit `index.html` for section headlines, narrative copy, navigation and footer content. Before publishing edits, confirm that each product feature is ready to describe publicly and each business claim is substantiated.

## Replace brand tokens

Update the variables in `:root` at the top of `styles.css` to change colors, typography, spacing, radii, content width and motion. The temporary wordmark is plain text; replace it only when approved brand assets are available.

## Add imagery and screenshots

Place approved imagery in `public/` and reference it with responsive `<picture>` or `<img>` elements. The current visual panels are intentionally abstract graphics, not representations of Bidwell software. Use only approved, authentic product screenshots and customer photography.

## Add verified case study details

Update the West Auctions section in `index.html` only after performance figures, measurement periods, methodology, quotes and permission to use West Auctions' name and marks are approved. Do not use internal preview placeholders in the public story.

## Configure inquiry handling

The current contact CTA opens the visitor's email client with a prepared subject and does not submit, transmit or store personal data. Before adding an inquiry form, select and approve a submission destination, privacy language, validation behavior and retention policy. Do not present a success state until a real destination confirms receipt.

## Deploy

The site is configured for a private Sites deployment. Keep access controls private during review. Production launch, public access, legal review and indexing should wait for explicit approval of final brand, content, privacy terms and contact routing.
# bidwell-landing-concept
