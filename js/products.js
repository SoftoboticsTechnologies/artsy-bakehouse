/* Loads products.json and renders every product list, the shop and the product page. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const CATEGORIES = [
  { slug: "sweet-n-savoury", name: "Premium Sweet n Savoury Products" },
  {
    slug: "celebration-cakes",
    name: "Celebration cakes",
    title: "Fresh Bakes",
    text: "Discover a delightful collection of freshly baked bakery items crafted with premium ingredients, rich flavors, and artisan baking techniques. From soft breads and buttery croissants to indulgent pastries, cakes, tarts, sandwiches, and handcrafted desserts, our bakery selection is made to satisfy every craving."
  },
  { slug: "cookies", name: "Cookies" },
  { slug: "chocolate-bonbons-and-desserts", name: "Premium Chocolate Bonbons and Desserts", title: "Sweet Treats" },
  { slug: "tea-cakes", name: "Tea cakes" }
];

/* ---------- data ---------- */

let productsPromise;
function loadProducts() {
  productsPromise ??= (location.protocol === "file:" ? loadOfflineCopy() : fetchProducts());
  return productsPromise;
}

async function fetchProducts() {
  const res = await fetch("assets/products.json");
  if (!res.ok) throw new Error(`products.json: ${res.status}`);
  return res.json();
}

// Browsers block reading .json from a double-clicked page, so use the script copy there.
function loadOfflineCopy() {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "assets/products-offline.js";
    s.onload = () => resolve(window.PRODUCTS_OFFLINE);
    s.onerror = () => reject(new Error("products-offline.js could not be loaded"));
    document.head.append(s);
  });
}

/* ---------- templates ---------- */

const productUrl = (p) => `product.html?id=${encodeURIComponent(p.slug)}`;

// Each photo has name.jpg, name.webp and name-480.webp. A photo without WebP versions
// can set "webp": false on the product.
function picture(p, { sizes, eager = false, src = p.image, alt = p.imageAlt } = {}) {
  const base = src.replace(/\.[a-z]+$/i, "");
  const webp = p.webp === false ? "" :
    `<source type="image/webp" srcset="${esc(base)}-480.webp 480w, ${esc(base)}.webp ${p.imageWidth || 1200}w" sizes="${sizes}">`;
  return `<picture>${webp}<img src="${esc(src)}" alt="${esc(alt || p.name)}" width="${p.imageWidth || 1200}" height="${p.imageHeight || 1200}" ${
    eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="object-position:${esc(p.imageFocus || "50% 50%")}"></picture>`;
}

const isOnSale = (p) => Boolean(p.originalPrice && p.originalPrice > p.price);

const priceHtml = (p) => `
  <p class="price">
    ${p.startingPrice ? '<span class="price-from">Starting from</span>' : ""}
    ${isOnSale(p) ? `<del><span class="sr-only">Original price </span>${formatPrice(p.originalPrice)}</del>` : ""}
    <span class="price-now">${isOnSale(p) ? '<span class="sr-only">Current price </span>' : ""}${formatPrice(p.price)}</span>
  </p>`;

const saleBadge = (p) => (isOnSale(p) ? '<span class="badge-sale">Sale</span>' : "");

const productCard = (p) => `
  <li class="card">
    <a class="card-media" href="${productUrl(p)}" tabindex="-1" aria-hidden="true">
      ${picture(p, { sizes: "(min-width:1280px) 290px, (min-width:1024px) 31vw, (min-width:480px) 46vw, 92vw", alt: p.imageAlt })}
      ${saleBadge(p)}
    </a>
    <div class="card-body">
      <p class="card-cat">${esc(p.category)}</p>
      <h3 class="card-title"><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
      ${p.design ? `<p class="card-design">${esc(p.design)} design</p>` : ""}
      ${priceHtml(p)}
      <div class="card-actions">
        <button class="btn btn-primary" type="button" data-add="${p.id}" aria-label="Add ${esc(orderName(p))} to cart">Add to Cart</button>
        <a class="btn btn-wa-line" href="${esc(waLink(productMessage(p)))}" target="_blank" rel="noopener" aria-label="Order ${esc(orderName(p))} on WhatsApp">${icon("whatsapp")}Order on WhatsApp</a>
      </div>
    </div>
  </li>`;

const skeletonCards = (n) =>
  Array(n).fill('<li class="card skeleton" aria-hidden="true"><div class="card-media"></div><div class="card-body"><i></i><i></i><i></i></div></li>').join("");

const loadError = `<li class="notice"><p>We couldn't load the menu just now. Please refresh the page, or order directly on WhatsApp.</p><a class="btn btn-wa" href="${waLink("Hi Artsy Bakehouse! I'd like to place an order.")}" target="_blank" rel="noopener">${"Order on WhatsApp"}</a></li>`;

/* Fills a <ul> with cards, with skeletons while loading. */
async function fillGrid(el, pick, skeletons = 4) {
  if (!el) return;
  el.innerHTML = skeletonCards(skeletons);
  try {
    const items = pick(await loadProducts());
    el.innerHTML = items.map(productCard).join("");
    return items;
  } catch (err) {
    console.error(err);
    el.innerHTML = loadError;
  }
}

/* ---------- home and offers ---------- */

async function initHome() {
  const showcase = $("#showcase");
  if (showcase) {
    showcase.innerHTML = HOME_FEATURED.map(() => '<li class="tile skeleton" aria-hidden="true"></li>').join("");
    try {
      const all = await loadProducts();
      showcase.innerHTML = HOME_FEATURED.map((id) => all.find((p) => p.id === id)).filter(Boolean).map((p, i) => `
        <li class="tile">
          <a href="${productUrl(p)}">
            ${picture(p, { sizes: i ? "(min-width:768px) 25vw, 92vw" : "(min-width:768px) 50vw, 92vw" })}
            ${saleBadge(p)}
            <div class="tile-text"><p>${esc(p.category)}</p><h3>${esc(p.name)}</h3>${priceHtml(p)}</div>
          </a>
        </li>`).join("");
    } catch (err) {
      showcase.innerHTML = loadError;
    }
  }
  fillGrid($("#trending"), (all) => [...all].sort((a, b) => a.popularity - b.popularity).slice(0, HOME_TRENDING_COUNT), 4);
  fillGrid($("#on-sale"), (all) => all.filter(isOnSale), 3);
}

/* ---------- shop ---------- */

const SORTS = {
  default: null,
  popularity: (a, b) => a.popularity - b.popularity,
  latest: (a, b) => a.newest - b.newest,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price
};

const matches = (p, q) => {
  const text = [p.name, p.design, p.category, p.summary, p.description].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => text.includes(w));
};

async function initShop() {
  const grid = $("#shop-grid");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const state = {
    category: CATEGORIES.some((c) => c.slug === params.get("category")) ? params.get("category") : "",
    q: params.get("q") || "",
    sort: params.get("sort") in SORTS ? params.get("sort") : "default",
    show: Math.max(PRODUCTS_PER_LOAD, parseInt(params.get("show"), 10) || 0)
  };
  const chips = $("#filters"), search = $("#shop-search"), sort = $("#shop-sort");
  const count = $("#shop-count"), more = $("#load-more");
  search.value = state.q;
  sort.value = state.sort;
  grid.innerHTML = skeletonCards(8);

  let all;
  try { all = await loadProducts(); }
  catch (err) { console.error(err); grid.innerHTML = loadError; return; }

  chips.innerHTML = [{ slug: "", name: "All" }, ...CATEGORIES].map((c) => {
    const n = c.slug ? all.filter((p) => p.categorySlug === c.slug).length : all.length;
    return `<button class="chip" type="button" data-cat="${c.slug}">${esc(c.name)} <span>${n}</span></button>`;
  }).join("");

  function render(focusIndex) {
    const cat = CATEGORIES.find((c) => c.slug === state.category);
    $("#shop-title").textContent = cat ? cat.title || cat.name : "Online Orders";
    $("#shop-text").textContent = cat?.text || $("#shop-text").dataset.default;
    document.title = `${cat ? cat.title || cat.name : "Online Orders"} | Artsy Bakehouse`;
    $$(".chip", chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.category)));

    let list = all.filter((p) => (!state.category || p.categorySlug === state.category) && matches(p, state.q));
    if (SORTS[state.sort]) list = [...list].sort(SORTS[state.sort]);
    const shown = list.slice(0, state.show);
    count.textContent = list.length ? `Showing ${shown.length} of ${list.length} products` : "";
    grid.innerHTML = shown.length
      ? shown.map(productCard).join("")
      : `<li class="notice"><p>Nothing matches${state.q ? ` “${esc(state.q)}”` : " that"}. Try another word or see everything we bake.</p><button class="btn btn-primary" type="button" id="clear-filters">Show all products</button></li>`;
    more.hidden = shown.length >= list.length;
    if (focusIndex != null) $$(".card-title a", grid)[focusIndex]?.focus({ preventScroll: true });

    const url = new URLSearchParams();
    if (state.category) url.set("category", state.category);
    if (state.q) url.set("q", state.q);
    if (state.sort !== "default") url.set("sort", state.sort);
    if (state.show > PRODUCTS_PER_LOAD) url.set("show", state.show);
    try { history.replaceState(null, "", location.pathname + (url.size ? `?${url}` : "")); } catch {}
    markCurrentNav();
  }
  const reset = (changes) => { Object.assign(state, changes, { show: PRODUCTS_PER_LOAD }); render(); };

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (b) reset({ category: b.dataset.cat });
  });
  sort.addEventListener("change", () => reset({ sort: sort.value }));
  search.addEventListener("input", () => reset({ q: search.value.trim() }));
  search.form.addEventListener("submit", (e) => e.preventDefault());
  more.addEventListener("click", () => { const from = state.show; state.show += PRODUCTS_PER_LOAD; render(from); });
  grid.addEventListener("click", (e) => {
    if (e.target.id === "clear-filters") { search.value = ""; reset({ category: "", q: "" }); }
  });
  render();
}

/* ---------- product page ---------- */

async function initProduct() {
  const root = $("#product");
  if (!root) return;
  let all;
  try { all = await loadProducts(); }
  catch (err) { console.error(err); root.innerHTML = `<ul class="plain">${loadError}</ul>`; return; }

  const id = new URLSearchParams(location.search).get("id");
  const p = all.find((x) => x.slug === id || String(x.id) === id);
  if (!p) {
    document.title = "Product not found | Artsy Bakehouse";
    root.innerHTML = `<div class="notice"><h1>We couldn't find that product</h1><p>It may have moved. Everything we bake is in the shop.</p><a class="btn btn-primary" href="shop.html">See all products</a></div>`;
    return;
  }

  const cat = CATEGORIES.find((c) => c.slug === p.categorySlug);
  const blurb = p.summary || p.description;
  document.title = `${p.name}${p.design ? ` (${p.design})` : ""} | Artsy Bakehouse`;
  $('meta[name="description"]').content = blurb.slice(0, 155);
  $("#crumb").innerHTML = `<a href="index.html">Home</a><a href="shop.html">Online Orders</a><a href="shop.html?category=${p.categorySlug}">${esc(cat?.name || p.category)}</a>`;

  const images = [p.image, ...(p.gallery || [])];
  const details = (p.details || []).filter((d) => d.title !== "Price");
  const priceNote = (p.details || []).find((d) => d.title === "Price")?.items.join(" ");

  root.innerHTML = `
    <div class="gallery">
      <button class="gallery-main" type="button" aria-label="View larger image">${picture(p, { sizes: "(min-width:768px) 50vw, 94vw", eager: true })}${saleBadge(p)}<span class="gallery-zoom">${icon("zoom")}</span></button>
      ${images.length > 1 ? `<div class="gallery-thumbs">${images.map((src, i) =>
        `<button type="button" data-img="${i}" aria-label="Image ${i + 1} of ${images.length}" aria-current="${i === 0}">${picture(p, { sizes: "90px", src, alt: "" })}</button>`).join("")}</div>` : ""}
    </div>
    <div class="product-info">
      <p class="card-cat">${esc(p.category)}</p>
      <h1>${esc(p.name)}</h1>
      ${p.design ? `<p class="card-design">${esc(p.design)} design</p>` : ""}
      ${priceHtml(p)}
      ${priceNote ? `<p class="price-note">${esc(priceNote)}</p>` : ""}
      ${p.summary ? `<p class="lead">${esc(p.summary)}</p>` : ""}
      <form class="order-form" id="order-form">
        ${p.customisable ? customFields() : ""}
        <label class="field"><span>${p.customisable ? "Anything else?" : "Notes for the baker (optional)"}</span>
          <textarea name="notes" rows="2" maxlength="400" placeholder="${p.customisable ? "Theme, colours, reference photos you'll send" : "Weight, delivery date or any request"}"></textarea></label>
        <div class="buy-row">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-step="-1" aria-label="Decrease quantity">−</button>
            <input name="qty" type="number" inputmode="numeric" min="1" max="99" value="1" aria-label="Quantity">
            <button type="button" data-step="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-primary" type="submit">Add to Cart</button>
          <a class="btn btn-wa" id="order-wa" target="_blank" rel="noopener" href="#">${icon("whatsapp")}Order on WhatsApp</a>
        </div>
        ${p.startingPrice ? '<p class="hint">Prices may vary based on size, flavour, and customization.</p>' : ""}
      </form>
    </div>
    <div class="product-detail">
      <div class="prose">
        <h2>Description</h2>
        ${p.description.split("\n\n").map((t) => `<p>${esc(t)}</p>`).join("")}
        ${p.highlights?.length ? `<ul class="highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      </div>
      ${details.length ? `<div class="spec">${details.map((d) => `
        <section><h3>${esc(d.title)}</h3>${d.items.length > 1 ? `<ul>${d.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(d.items[0])}</p>`}</section>`).join("")}</div>` : ""}
    </div>`;

  const form = $("#order-form"), wa = $("#order-wa");
  const getQty = () => Math.min(99, Math.max(1, parseInt(form.qty.value, 10) || 1));
  const getNotes = () => {
    const f = Object.fromEntries(new FormData(form));
    const date = f.date ? formatDate(f.date) : "";
    return [
      f.weight?.trim() && `Weight: ${f.weight.trim()}`,
      f.flavour && `Flavour: ${f.flavour}`,
      f.cakeMessage?.trim() && `Message on cake: "${f.cakeMessage.trim()}"`,
      f.eggless && `Eggless: ${f.eggless}`,
      date && `Delivery date: ${date}`,
      f.notes?.trim()
    ].filter(Boolean).join(", ");
  };
  const sync = () => { wa.href = waLink(productMessage(p, getQty(), getNotes())); };
  if (form.date) form.date.min = tomorrow();
  form.addEventListener("input", sync);
  form.qty.addEventListener("blur", () => { form.qty.value = getQty(); sync(); });
  form.addEventListener("click", (e) => {
    const b = e.target.closest("[data-step]");
    if (b) { form.qty.value = Math.min(99, Math.max(1, getQty() + Number(b.dataset.step))); sync(); }
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); addToCart(p, getQty(), getNotes()); });
  sync();
  initGallery(p, images);

  const related = [
    ...all.filter((x) => x.id !== p.id && x.categorySlug === p.categorySlug),
    ...all.filter((x) => x.categorySlug !== p.categorySlug).sort(SORTS.popularity)
  ].slice(0, 4);
  $("#related").innerHTML = related.map(productCard).join("");
  $("#related-section").hidden = false;
}

const FLAVOURS = ["Chocolate", "Red Velvet", "Black Forest", "Butterscotch", "Vanilla", "Fruit Cake", "Strawberry"];

const customFields = () => `
  <div class="field-grid">
    <label class="field"><span>Weight</span><input name="weight" type="text" maxlength="40" placeholder="e.g. 1 kg"></label>
    <label class="field"><span>Flavour</span><select name="flavour"><option value="">Choose a flavour</option>${FLAVOURS.map((f) => `<option>${f}</option>`).join("")}<option value="Other (see notes)">Something else</option></select></label>
    <label class="field"><span>Message on cake</span><input name="cakeMessage" type="text" maxlength="80" placeholder="e.g. Happy Birthday"></label>
    <label class="field"><span>Delivery date</span><input name="date" type="date" aria-describedby="date-hint"></label>
  </div>
  <p class="hint" id="date-hint">Please order 24–48 hours ahead for regular cakes and 3–5 days ahead for custom designer cakes.</p>
  <fieldset class="field radios"><legend>Eggless?</legend>
    <label><input type="radio" name="eggless" value="Yes"> Yes</label>
    <label><input type="radio" name="eggless" value="No"> No</label>
  </fieldset>`;

function initGallery(p, images) {
  const main = $(".gallery-main"), box = $("#lightbox");
  let current = 0;
  $(".gallery-thumbs")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-img]");
    if (!b) return;
    current = Number(b.dataset.img);
    $("picture", main).outerHTML = picture(p, { sizes: "(min-width:768px) 50vw, 94vw", src: images[current], eager: true });
    $$("[data-img]").forEach((t) => t.setAttribute("aria-current", String(t === b)));
  });
  main.addEventListener("click", () => {
    $("div", box).innerHTML = picture(p, { sizes: "96vw", src: images[current], eager: true });
    box.showModal();
  });
  box.addEventListener("click", () => box.close());
}

/* ---------- add-to-cart buttons on cards ---------- */

document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const p = (await loadProducts()).find((x) => x.id === Number(b.dataset.add));
  if (p) addToCart(p, 1);
});
