"use strict";
/* NusaRasa storefront — vanilla JS, zero dependencies.
   All products/settings come from store.config.js (window.STORE_CONFIG). */
const CFG = window.STORE_CONFIG;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

/* ---------- i18n (UI strings; product text lives in config) ---------- */
const I18N = {
  id:{skip:"Lewati ke katalog",next:"Berikutnya ⏭",eyebrow:"Dari pengrajin & petani lokal",
    heroTitle:"Belanja produk lokal, checkout semudah chat.",shopNow:"Belanja sekarang",ourStory:"Cerita kami",
    trust1:"✓ Checkout WhatsApp",trust2:"✓ Tanpa akun & kata sandi",trust3:"✓ Harga transparan",
    catalog:"Katalog",search:"Cari produk",sort:"Urutkan",sortFeatured:"Unggulan",
    sortAsc:"Harga: rendah → tinggi",sortDesc:"Harga: tinggi → rendah",sortName:"Nama A–Z",
    empty:"Tidak ada produk yang cocok. Coba kata kunci lain.",reset:"Atur ulang filter",
    aboutTitle:"Tentang toko ini",
    aboutBody:"Kami toko kecil yang menjual produk buatan pengrajin dan petani di sekitar kami. Setiap pesanan masuk lewat WhatsApp supaya kami bisa memastikan stok dan ongkir secara personal — tanpa akun, tanpa kata sandi, tanpa ribet.",
    fine:"Harga dalam Rupiah. Stok & ongkir dikonfirmasi saat chat.",
    all:"Semua",addCart:"Tambah ke keranjang",added:"ditambahkan ke keranjang",variant:"Varian",qty:"Jumlah",
    cart:"Keranjang",cartEmpty:"Keranjang kosong. Yuk lihat katalog.",total:"Total",note:"Catatan (opsional)",
    checkout:"Checkout via WhatsApp",clear:"Kosongkan keranjang",remove:"Hapus",items:"item",
    badgeNew:"Baru",badgeBest:"Terlaris",badgePromo:"Promo",viewDetail:"Lihat detail",
    musicOn:"Musik menyala",musicOff:"Musik mati",dayList:"Playlist siang",nightList:"Playlist malam",
    orderHello:"Halo {store}! Saya mau pesan:",orderTotal:"Total",orderNote:"Catatan",
    orderThanks:"Terima kasih! Mohon info stok & ongkirnya ya."},
  en:{skip:"Skip to catalog",next:"Next ⏭",eyebrow:"From local makers & farmers",
    heroTitle:"Shop local goods, checkout as easy as chatting.",shopNow:"Shop now",ourStory:"Our story",
    trust1:"✓ WhatsApp checkout",trust2:"✓ No account & no password",trust3:"✓ Transparent prices",
    catalog:"Catalog",search:"Search products",sort:"Sort",sortFeatured:"Featured",
    sortAsc:"Price: low → high",sortDesc:"Price: high → low",sortName:"Name A–Z",
    empty:"No products match. Try another keyword.",reset:"Reset filters",
    aboutTitle:"About this store",
    aboutBody:"We are a small store selling goods made by makers and farmers around us. Every order comes through WhatsApp so we can confirm stock and shipping personally — no account, no password, no hassle.",
    fine:"Prices in Rupiah. Stock & shipping confirmed in chat.",
    all:"All",addCart:"Add to cart",added:"added to cart",variant:"Variant",qty:"Quantity",
    cart:"Cart",cartEmpty:"Your cart is empty. Browse the catalog.",total:"Total",note:"Note (optional)",
    checkout:"Checkout via WhatsApp",clear:"Clear cart",remove:"Remove",items:"items",
    badgeNew:"New",badgeBest:"Best seller",badgePromo:"Promo",viewDetail:"View details",
    musicOn:"Music on",musicOff:"Music off",dayList:"Day playlist",nightList:"Night playlist",
    orderHello:"Hello {store}! I'd like to order:",orderTotal:"Total",orderNote:"Note",
    orderThanks:"Thank you! Please confirm stock & shipping."},
  ko:{skip:"카탈로그로 건너뛰기",next:"다음 ⏭",eyebrow:"현지 장인과 농부로부터",
    heroTitle:"현지 상품 쇼핑, 채팅처럼 쉬운 결제.",shopNow:"지금 쇼핑",ourStory:"우리 이야기",
    trust1:"✓ WhatsApp 결제",trust2:"✓ 계정·비밀번호 불필요",trust3:"✓ 투명한 가격",
    catalog:"카탈로그",search:"상품 검색",sort:"정렬",sortFeatured:"추천",
    sortAsc:"가격: 낮은 순",sortDesc:"가격: 높은 순",sortName:"이름순",
    empty:"일치하는 상품이 없습니다. 다른 키워드를 시도하세요.",reset:"필터 초기화",
    aboutTitle:"이 상점에 대해",
    aboutBody:"저희는 주변 장인과 농부가 만든 상품을 파는 작은 상점입니다. 모든 주문은 WhatsApp으로 받아 재고와 배송을 직접 확인합니다 — 계정도 비밀번호도 필요 없습니다.",
    fine:"가격은 루피아 기준. 재고·배송은 채팅에서 확인합니다.",
    all:"전체",addCart:"장바구니에 담기",added:"장바구니에 담겼습니다",variant:"옵션",qty:"수량",
    cart:"장바구니",cartEmpty:"장바구니가 비어 있습니다. 카탈로그를 둘러보세요.",total:"합계",note:"메모 (선택)",
    checkout:"WhatsApp으로 주문",clear:"장바구니 비우기",remove:"삭제",items:"개",
    badgeNew:"신상품",badgeBest:"베스트셀러",badgePromo:"프로모션",viewDetail:"상세 보기",
    musicOn:"음악 켜짐",musicOff:"음악 꺼짐",dayList:"낮 플레이리스트",nightList:"밤 플레이리스트",
    orderHello:"안녕하세요 {store}! 주문하고 싶습니다:",orderTotal:"합계",orderNote:"메모",
    orderThanks:"감사합니다! 재고와 배송을 확인해 주세요."}
};
let lang = localStorage.getItem("nusarasa-lang") || "id";
if (!I18N[lang]) lang = "id";
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.id[k] || k;
const loc = o => (o && (o[lang] || o.id || o.en)) || "";
const money = n => new Intl.NumberFormat(CFG.store.locale, {style:"currency", currency:CFG.store.currency, maximumFractionDigits:0}).format(n);
const byId = id => CFG.products.find(p => p.id === id);
const catLabel = id => loc((CFG.categories.find(c => c.id === id) || {}).label) || id;

/* ---------- generated product artwork (no external/copyrighted images) ---------- */
function artSVG(p, view = 0) {
  const h = p.hue, h2 = (h + 40 + view * 25) % 360;
  const initial = (loc(p.name) || "?").trim().charAt(0).toUpperCase();
  const circles = [0,1,2,3].map(i =>
    `<circle cx="${70 + i*90 + view*18}" cy="${60 + ((i*53 + view*40) % 150)}" r="${26 + i*9}" fill="hsla(${h2},70%,72%,.55)"/>`).join("");
  return `<svg viewBox="0 0 400 300" role="img" aria-label="${loc(p.name)}" loading="lazy">
    <defs><linearGradient id="g${p.id}${view}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${h},62%,78%)"/><stop offset="1" stop-color="hsl(${h2},58%,58%)"/>
    </linearGradient></defs>
    <rect width="400" height="300" fill="url(#g${p.id}${view})"/>${circles}
    <text x="200" y="185" font-size="120" text-anchor="middle" fill="rgba(255,255,255,.92)"
      font-family="Georgia,serif" font-weight="bold">${initial}</text></svg>`;
}

/* ---------- state ---------- */
let activeCat = "all", query = "", sortMode = "featured";
let cart = [];
try { cart = JSON.parse(localStorage.getItem("nusarasa-cart") || "[]"); } catch(e) { cart = []; }
const saveCart = () => { try { localStorage.setItem("nusarasa-cart", JSON.stringify(cart)); } catch(e){} };
const cartCount = () => cart.reduce((a,i) => a + i.qty, 0);
const cartTotal = () => cart.reduce((a,i) => a + (byId(i.id)?.price || 0) * i.qty, 0);

/* ---------- premium button feedback: ripple + soft click ---------- */
let audioCtx = null;
function clickSound() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = 660; o.type = "sine";
    g.gain.setValueAtTime(.06, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, audioCtx.currentTime + .12);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + .13);
  } catch(e){}
}
document.addEventListener("click", e => {
  const b = e.target.closest(".fx"); if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
  const rip = document.createElement("span"); rip.className = "ripple";
  rip.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  b.appendChild(rip); setTimeout(() => rip.remove(), 600);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) clickSound();
});

/* ---------- rendering ---------- */
function badgeHTML(p) {
  if (!p.badge) return "";
  const label = {new:t("badgeNew"), best:t("badgeBest"), promo:t("badgePromo")}[p.badge] || p.badge;
  return `<span class="badge badge-${p.badge}">${label}</span>`;
}
function priceHTML(p) {
  return (p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : "") + money(p.price);
}
function cardHTML(p) {
  return `<article class="card">
    <button type="button" class="card-art" data-detail="${p.id}" aria-label="${t("viewDetail")}: ${loc(p.name)}">
      ${artSVG(p)}${badgeHTML(p)}</button>
    <div class="card-body">
      <p class="card-cat">${catLabel(p.category)}</p>
      <h3>${loc(p.name)}</h3>
      <p class="price">${priceHTML(p)}</p>
      <button type="button" class="btn btn-primary fx" data-add="${p.id}">${t("addCart")}</button>
    </div></article>`;
}
function visibleProducts() {
  let list = CFG.products.filter(p =>
    (activeCat === "all" || p.category === activeCat) &&
    (!query || [loc(p.name), loc(p.description), catLabel(p.category),
      p.name.id, p.name.en, p.name.ko].join(" ").toLowerCase().includes(query)));
  if (sortMode === "price-asc") list = [...list].sort((a,b) => a.price - b.price);
  if (sortMode === "price-desc") list = [...list].sort((a,b) => b.price - a.price);
  if (sortMode === "name") list = [...list].sort((a,b) => loc(a.name).localeCompare(loc(b.name)));
  return list;
}
function renderCatalog() {
  const list = visibleProducts();
  $("#emptyState").hidden = list.length > 0;
  if (activeCat === "all" && !query && sortMode === "featured") {
    /* category shelves/rails */
    $("#rails").innerHTML = CFG.categories.map(c => {
      const items = list.filter(p => p.category === c.id);
      return items.length ? `<h3 class="rail-title">${loc(c.label)}</h3>
        <div class="grid">${items.map(cardHTML).join("")}</div>` : "";
    }).join("");
  } else {
    $("#rails").innerHTML = list.length ? `<div class="grid">${list.map(cardHTML).join("")}</div>` : "";
  }
}
function renderTabs() {
  const tabs = [{id:"all", label:{id:t("all"),en:t("all"),ko:t("all")}}, ...CFG.categories];
  $("#categoryTabs").innerHTML = tabs.map(c =>
    `<button type="button" role="tab" class="tab" data-cat="${c.id}"
      aria-selected="${activeCat === c.id}">${loc(c.label)}</button>`).join("");
}
function renderCartUI(pop = false) {
  const n = cartCount();
  $("#cartCount").hidden = n === 0; $("#cartCount").textContent = n;
  const fc = $("#floatCart");
  fc.hidden = n === 0;
  $("#floatCartLabel").textContent = `${n} ${t("items")} • ${money(cartTotal())}`;
  if (pop && n > 0) { fc.classList.remove("pop"); void fc.offsetWidth; fc.classList.add("pop"); }
  $("#cartEmpty").hidden = n > 0;
  $("#cartFooter").hidden = n === 0;
  $("#cartTotal").textContent = money(cartTotal());
  $("#cartItems").innerHTML = cart.map((i, idx) => {
    const p = byId(i.id); if (!p) return "";
    return `<div class="cart-item">
      <div><strong>${loc(p.name)}</strong>
        <div class="meta">${i.variant} • ${money(p.price)}</div>
        <button type="button" class="remove-btn" data-remove="${idx}">${t("remove")}</button></div>
      <div class="stepper">
        <button type="button" data-dec="${idx}" aria-label="-">−</button>
        <output>${i.qty}</output>
        <button type="button" data-inc="${idx}" aria-label="+">+</button>
      </div>
      <div><strong>${money(p.price * i.qty)}</strong></div>
    </div>`;
  }).join("");
}
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toast._h); toast._h = setTimeout(() => el.hidden = true, 2200);
}
function addToCart(id, variant, qty = 1) {
  const p = byId(id); if (!p) return;
  variant = variant || (p.variants && p.variants[0]) || "-";
  const row = cart.find(i => i.id === id && i.variant === variant);
  if (row) row.qty += qty; else cart.push({id, variant, qty});
  saveCart(); renderCartUI(true);
  toast(`${loc(p.name)} (${variant}) ${t("added")}`);
}

/* ---------- product detail dialog ---------- */
let detail = {id:null, variant:null, qty:1, view:0};
function openDetail(id) {
  const p = byId(id); if (!p) return;
  detail = {id, variant:(p.variants || [])[0] || "-", qty:1, view:0};
  $("#detailName").textContent = loc(p.name);
  $("#detailDesc").textContent = loc(p.description);
  $("#detailPrice").innerHTML = priceHTML(p);
  $("#qtyValue").textContent = "1";
  $("#detailArt").innerHTML = artSVG(p, 0);
  $("#detailThumbs").innerHTML = [0,1,2].map(v =>
    `<button type="button" class="thumb" data-view="${v}" aria-pressed="${v===0}"
      aria-label="View ${v+1}">${artSVG(p, v)}</button>`).join("");
  $("#detailVariants").innerHTML = (p.variants || []).map(v =>
    `<button type="button" class="chip" data-variant="${v}"
      aria-pressed="${v === detail.variant}">${v}</button>`).join("");
  const dlg = $("#detailDialog");
  if (document.startViewTransition) document.startViewTransition(() => dlg.showModal());
  else dlg.showModal();
}

/* ---------- WhatsApp checkout ---------- */
function checkout() {
  if (!cart.length) return;
  const lines = [t("orderHello").replace("{store}", CFG.store.name), ""];
  cart.forEach((i, n) => {
    const p = byId(i.id);
    lines.push(`${n+1}. ${loc(p.name)} (${i.variant}) x${i.qty} — ${money(p.price * i.qty)}`);
  });
  lines.push("", `${t("orderTotal")}: ${money(cartTotal())}`);
  const note = $("#orderNote").value.trim();
  if (note) lines.push(`${t("orderNote")}: ${note}`);
  lines.push("", t("orderThanks"));
  const url = `https://wa.me/${CFG.store.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
}

/* ---------- background music: procedurally generated, no audio files ----------
   Original ambient tone sequences composed for this demo (no copyrighted
   music). Replace with your own licensed files if you prefer — see README. */
const PLAYLISTS = {
  day:   [{title:"Morning Breeze (generated)", notes:[523.25,587.33,659.25,783.99,659.25,587.33]},
          {title:"Sunny Market (generated)",   notes:[440,523.25,659.25,880,659.25,523.25]},
          {title:"Garden Walk (generated)",    notes:[392,493.88,587.33,783.99,587.33,493.88]}],
  night: [{title:"Moonlight Calm (generated)", notes:[261.63,329.63,392,523.25,392,329.63]},
          {title:"Quiet Stars (generated)",    notes:[293.66,349.23,440,587.33,440,349.23]},
          {title:"Night Rain (generated)",     notes:[246.94,311.13,369.99,493.88,369.99,311.13]}]
};
let music = {on:false, idx:0, timer:null, list:null};
function currentPlaylist() {
  const h = new Date().getHours();
  return (h >= 6 && h < 18) ? "day" : "night";
}
function playTrack() {
  if (!music.on) return;
  const track = music.list[music.idx % music.list.length];
  $("#nowPlayingTitle").textContent =
    `${t(currentPlaylist() === "day" ? "dayList" : "nightList")} — ${track.title}`;
  $("#nowPlaying").hidden = false;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const step = 620;
    track.notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const start = audioCtx.currentTime + i * step / 1000;
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(.05, start + .08);
      g.gain.exponentialRampToValueAtTime(.0001, start + step / 1000);
      o.connect(g).connect(audioCtx.destination);
      o.start(start); o.stop(start + step / 1000 + .05);
    });
    clearTimeout(music.timer);
    music.timer = setTimeout(() => { music.idx++; playTrack(); }, track.notes.length * step + 400);
  } catch(e) {}
}
function toggleMusic(force) {
  music.on = typeof force === "boolean" ? force : !music.on;
  $("#musicBtn").setAttribute("aria-pressed", String(music.on));
  if (music.on) { music.list = PLAYLISTS[currentPlaylist()]; playTrack(); toast(t("musicOn")); }
  else { clearTimeout(music.timer); $("#nowPlaying").hidden = true; toast(t("musicOff")); }
}

/* ---------- language / theme ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $("#heroTitle").textContent = t("heroTitle");
  $("#heroTagline").textContent = loc(CFG.store.tagline);
  $("#searchInput").placeholder = t("search") + "…";
  $$(".lang-btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  renderTabs(); renderCatalog(); renderCartUI();
}
function applyStatic() {
  $("#brandName").textContent = CFG.store.name;
  $("#footerName").textContent = CFG.store.name;
  $("#footerAddress").textContent = loc(CFG.store.address);
  $("#footerWa").href = `https://wa.me/${CFG.store.whatsapp}`;
  $("#footerMail").href = `mailto:${CFG.store.email}`;
  $("#footerIg").href = CFG.store.instagram;
  const featured = CFG.products.find(p => p.badge === "best") || CFG.products[0];
  if (featured) $("#heroArt").innerHTML = artSVG(featured, 1);
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"); if (add) return addToCart(add.dataset.add);
  const det = e.target.closest("[data-detail]"); if (det) return openDetail(det.dataset.detail);
  const tab = e.target.closest("[data-cat]");
  if (tab) { activeCat = tab.dataset.cat; renderTabs(); renderCatalog(); return; }
  const chip = e.target.closest("[data-variant]");
  if (chip) { detail.variant = chip.dataset.variant;
    $$("[data-variant]").forEach(c => c.setAttribute("aria-pressed", String(c === chip))); return; }
  const thumb = e.target.closest("[data-view]");
  if (thumb) { detail.view = +thumb.dataset.view;
    $("#detailArt").innerHTML = artSVG(byId(detail.id), detail.view);
    $$("[data-view]").forEach(c => c.setAttribute("aria-pressed", String(c === thumb))); return; }
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"),
        rem = e.target.closest("[data-remove]");
  if (inc) { cart[+inc.dataset.inc].qty++; saveCart(); renderCartUI(); }
  if (dec) { const i = +dec.dataset.dec; cart[i].qty--; if (cart[i].qty < 1) cart.splice(i,1); saveCart(); renderCartUI(); }
  if (rem) { cart.splice(+rem.dataset.remove, 1); saveCart(); renderCartUI(); }
  const close = e.target.closest("[data-close]");
  if (close) close.closest("dialog").close();
});
$$(".lang-btn").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; localStorage.setItem("nusarasa-lang", lang); applyLang(); applyStatic();
}));
$("#searchInput").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); renderCatalog(); });
$("#sortSelect").addEventListener("change", e => { sortMode = e.target.value; renderCatalog(); });
$("#resetFilters").addEventListener("click", () => {
  query = ""; activeCat = "all"; sortMode = "featured";
  $("#searchInput").value = ""; $("#sortSelect").value = "featured";
  renderTabs(); renderCatalog();
});
$("#themeBtn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("nusarasa-theme", next);
});
$("#musicBtn").addEventListener("click", () => toggleMusic());
$("#nextTrack").addEventListener("click", () => { music.idx++; playTrack(); });
const openCart = () => $("#cartDialog").showModal();
$("#cartBtn").addEventListener("click", openCart);
$("#floatCart").addEventListener("click", openCart);
$("#checkoutBtn").addEventListener("click", checkout);
$("#clearCart").addEventListener("click", () => { cart = []; saveCart(); renderCartUI(); });
$("#qtyPlus").addEventListener("click", () => { detail.qty++; $("#qtyValue").textContent = detail.qty; });
$("#qtyMinus").addEventListener("click", () => {
  detail.qty = Math.max(1, detail.qty - 1); $("#qtyValue").textContent = detail.qty; });
$("#detailAdd").addEventListener("click", () => {
  addToCart(detail.id, detail.variant, detail.qty); $("#detailDialog").close();
});
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

/* ---------- init + PWA ---------- */
applyStatic(); applyLang();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
