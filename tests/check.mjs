// Automated checks: config integrity, i18n parity, required features present.
// Run: node tests/check.mjs
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
const root = new URL("..", import.meta.url).pathname;
const html = readFileSync(root + "index.html", "utf8");
const css = readFileSync(root + "styles.css", "utf8");
const js = readFileSync(root + "app.js", "utf8");
const cfgSrc = readFileSync(root + "store.config.js", "utf8");

// config loads and is well-formed
const window = {};
new Function("window", cfgSrc)(window);
const cfg = window.STORE_CONFIG;
assert(cfg.store.whatsapp.match(/^\d+$/), "whatsapp digits only");
assert(cfg.products.length >= 8, "at least 8 sample products");
const catIds = new Set(cfg.categories.map(c => c.id));
for (const p of cfg.products) {
  assert(catIds.has(p.category), `product ${p.id} category exists`);
  assert(p.price > 0, `product ${p.id} price > 0`);
  for (const l of ["id", "en", "ko"]) {
    assert(p.name[l] && p.description[l], `product ${p.id} has ${l} name+description`);
  }
  assert(Array.isArray(p.variants) && p.variants.length >= 1, `product ${p.id} variants`);
  assert([null, "new", "best", "promo"].includes(p.badge ?? null), `product ${p.id} badge valid`);
}
assert(new Set(cfg.products.map(p => p.id)).size === cfg.products.length, "product ids unique");

// i18n key parity across id/en/ko (extract from app.js)
const i18nSrc = js.slice(js.indexOf("const I18N"), js.indexOf("let lang"));
const parts = i18nSrc.split(/\n  (id|en|ko):\{/).slice(1);
assert.equal(parts.length, 6, "3 language blocks");
const keySets = [];
for (let i = 0; i < parts.length; i += 2) {
  keySets.push([parts[i], new Set([...parts[i + 1].matchAll(/(?:^|[\n,])\s*(\w+):"/g)].map(m => m[1]))]);
}
const [first, ...rest] = keySets;
for (const [lang, keys] of rest) {
  assert.deepEqual([...keys].sort(), [...first[1]].sort(), `i18n keys parity ${first[0]} vs ${lang}`);
}

// required features (brief checklist)
const must = [
  [html, "application/ld+json", "JSON-LD structured data"],
  [html, "og:title", "Open Graph"],
  [html, "manifest.webmanifest", "PWA manifest"],
  [html, 'id="floatCart"', "floating cart button"],
  [html, 'id="searchInput"', "search"],
  [html, 'id="sortSelect"', "sort"],
  [html, 'data-lang="ko"', "Korean switcher"],
  [js, "wa.me/", "WhatsApp checkout"],
  [js, "encodeURIComponent(lines.join", "pre-formatted order message"],
  [js, "PLAYLISTS", "music playlists"],
  [js, "currentPlaylist", "day/night playlist by local time"],
  [js, "nextTrack", "next-track control"],
  [js, "ripple", "button ripple"],
  [css, "prefers-reduced-motion", "reduced motion"],
  [html, "prefers-color-scheme", "system theme pre-paint"],
  [css, ":focus-visible", "focus states"],
  [js, "serviceWorker", "offline PWA"],
  [js, "startViewTransition", "View Transitions (progressive)"],
];
for (const [src, needle, label] of must) assert(src.includes(needle), `feature: ${label}`);

// hard constraints: no credentials, no fake social proof
for (const [name, src] of [["html", html], ["js", js], ["config", cfgSrc]]) {
  assert(!/type=["']password/i.test(src), `${name}: no password fields`);
  assert(!/api[_-]?key/i.test(src), `${name}: no api keys`);
  assert(!/★|rating|reviews|terjual \d/i.test(src.replace(/no fake reviews[^"]*/i, "")), `${name}: no fake ratings/reviews`);
}
console.log(`ALL CHECKS PASSED — ${cfg.products.length} products, ${cfg.categories.length} categories, i18n keys=${first[1].size} x3 languages`);
