# NusaRasa — Modern Online Store Website

A complete, ready-to-use online store (storefront) for a small seller.
Checkout happens over **WhatsApp** — no account, no password, no backend,
no paid APIs. Works offline / from any static file server, and installable
as a PWA.

**Live demo:** https://feymarl2.github.io/nusarasa-store/
**Source:** https://github.com/feymarl2/nusarasa-store

## Features (all working, verified — see Tests)

1. **Storefront** — hero, category shelves/rails, product cards with
   New / Best seller / Promo badges, product detail dialog with a 3-view
   gallery, variant picker, description, quantity stepper, trustworthy
   footer with WhatsApp/email/Instagram contact links.
2. **Cart + WhatsApp checkout** — add/remove, quantity steppers, variant
   selection, running total, optional order note, and a checkout button
   that opens `wa.me/<seller>` with a pre-formatted order message
   (products, variants, quantities, total — in the visitor's language).
   A floating cart button appears and pops/animates when items are added.
   Cart persists in `localStorage` (no credentials ever stored).
3. **Search, filter, sort** — instant search across all three languages,
   category filter tabs, price/name sorting, empty state with reset.
4. **Multi-language** — Indonesian / English / Korean UI switcher;
   product names and descriptions are translated in the config data.
5. **Background music (optional, no autoplay)** — toggle button, sequential
   playlist, **different day (06:00–18:00) and night playlists** chosen by
   the visitor's local time, next-track control, now-playing title.
   Music is **procedurally generated** with the WebAudio API (original tone
   sequences composed for this demo) — zero copyrighted audio, zero audio
   files to download. To use real tracks instead, replace `PLAYLISTS` in
   `app.js` with your own licensed MP3 URLs and an `<audio>` element.
6. **Premium button effects** — scale press, shine sweep, ripple burst,
   subtle optional click sound; all disabled under reduced-motion.
7. **Mobile-first responsive**, also polished on desktop; ≥40px touch targets.
8. **Performance** — zero dependencies, zero external requests, generated
   SVG product artwork (nothing to lazy-download; artwork is inline SVG).
   Measured 2026-12-17: **47,584 bytes total** for HTML+CSS+JS+config+
   manifest+service worker; **16,982 bytes gzipped** (HTML+CSS+JS+config).
9. **SEO/social** — meta description, Open Graph, Twitter card, JSON-LD
   `Store` structured data, semantic HTML (`header/main/section/footer/nav`).
10. **Accessibility** — skip link, keyboard navigation, visible focus
    states, ARIA labels/pressed/selected states, `aria-live` toast and
    quantity, contrast-checked palette, `prefers-reduced-motion` support.
11. **Dark/light mode** — toggle, respects `prefers-color-scheme` on first
    visit, choice remembered, no flash-of-wrong-theme (pre-paint script).
12. **Easy product management** — everything (products, prices, categories,
    contacts, store settings) lives in **one file: `store.config.js`**,
    documented in plain language at the top. A non-programmer can edit it.

Plus: **PWA/offline** (manifest + service worker cache), **View Transitions**
progressive enhancement for the detail dialog, CSS custom properties theming.

## Technology choices (and why)

- **Vanilla JS + CSS custom properties, zero dependencies.** For a small
  seller's storefront this beats a framework: 17 KB gzipped total, instant
  first paint, no build step, no supply-chain risk, editable by anyone.
  Every dependency would need justification; none earned its place.
- **Config as a JS file (`store.config.js`) instead of fetched JSON** so the
  demo also runs from `file://` offline (browsers block `fetch` of local
  JSON). It is still one clearly documented data file.
- **Generated SVG artwork** instead of photos: no copyrighted/stock assets,
  no image weight, consistent look. Swap in real photos by replacing
  `artSVG()` output with `<img loading="lazy">` tags if desired.
- **WebAudio-generated music**: redistributable by construction.
- **`<dialog>` element** for cart/detail: native focus trapping, Esc to
  close, backdrop — accessibility for free.

## How to edit products (non-programmer guide)

Open `store.config.js`. To change the WhatsApp number, edit
`whatsapp: "62812..."` (country code, digits only). To add a product, copy
one `{ ... }` block inside `products: [...]` and change `id`, `name`,
`price`, `category`, `variants`. Badges: `"new"`, `"best"`, `"promo"`, or
`null`. Save, re-upload — done. No other file needs touching.

## Run / deploy

- **Offline:** open `index.html` in a browser. Everything works.
- **Static server:** `npx serve .` or `python3 -m http.server`.
- **Deploy free:** GitHub Pages / Netlify / Vercel — upload this folder,
  no build command. (This demo is deployed on GitHub Pages.)

## Tests (evidence)

```bash
node tests/check.mjs
# ALL CHECKS PASSED — 12 products, 4 categories, i18n keys=46 x3 languages
```

Browser-verified with Playwright/Chromium (2026-12-17): page loads with
zero page errors; adding Kopi Arabika (Rp89.000) + Madu Hutan (Rp125.000)
gives cart total **Rp214.000**; search "batik" → exactly 1 card; nonsense
search → empty state shown; Korean switcher changes hero text; screenshots
in `screenshots/` (desktop/mobile × light/dark + cart).

## Honest limitations

- Sample products, prices, address, and the WhatsApp number
  (`6281234567890`) are **fictional placeholders** — replace in
  `store.config.js` before real use. No fake reviews/ratings/sales counts
  are shown anywhere.
- No payment gateway or stock system by design: orders are confirmed
  personally over WhatsApp (stock + shipping), which suits a small seller.
- Music is generated ambient tones, not recorded songs (see above for how
  to swap in licensed tracks).
- Product artwork is generated placeholder art, not product photography.

## License

MIT. All code and generated assets in this submission are original and may
be used, modified, and redistributed by the requester.
