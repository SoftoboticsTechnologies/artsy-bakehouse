/* Shared header, footer, menus and small interactions. Loaded last. */

const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  zoom: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500M11 8.500v5M8.500 11h5"/>',
  cart: '<path d="M5 8.500h14l-1 11.500H6z"/><path d="M8.500 8.500V7a3.500 3.500 0 0 1 7 0v1.500"/>',
  trash: '<path d="M5 7h14M10 7V4.500h4V7M7 7l.8 12.500h8.400L17 7M10.500 10.500v5.500M13.500 10.500v5.500"/>',
  phone: '<path d="M6 4h3l1.500 4.500-2 1.500a12 12 0 0 0 5.500 5.500l1.500-2L20 15v3a2 2 0 0 1-2.200 2A15 15 0 0 1 4 6.200 2 2 0 0 1 6 4z"/>',
  mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.400"/>',
  prev: '<path d="m14.500 5-7 7 7 7"/>',
  next: '<path d="m9.500 5 7 7-7 7"/>',
  up: '<path d="M12 19.500v-15M5.500 11 12 4.500 18.500 11"/>',
  chevron: '<path d="m6 9.500 6 6 6-6"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.700 7.300v.01"/>',
  facebook: '<path d="M14 21v-7.500h2.700l.5-3.200H14V8.500c0-1 .4-1.700 1.800-1.700h1.500V4a14 14 0 0 0-2.300-.2c-2.500 0-4 1.500-4 4.200v2.300H8.300v3.200H11V21z"/>'
};
const WA_GLYPH = '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.040 2a9.900 9.900 0 0 0-8.450 15.030L2 22l5.120-1.570A9.920 9.920 0 1 0 12.040 2zm0 18.100a8.200 8.200 0 0 1-4.170-1.140l-.3-.18-3.040.93.950-2.950-.2-.31a8.180 8.180 0 1 1 6.760 3.650zm4.490-6.130c-.25-.12-1.460-.72-1.680-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.970-.14.160-.29.180-.54.060-.25-.12-1.040-.38-1.980-1.220-.73-.65-1.230-1.460-1.370-1.700-.14-.25-.010-.38.110-.5.110-.11.250-.29.370-.43.120-.15.160-.25.250-.41.080-.17.040-.31-.02-.43-.06-.12-.55-1.330-.76-1.820-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.060-.65.310-.23.250-.86.840-.86 2.050s.88 2.380 1 2.540c.12.170 1.730 2.640 4.190 3.700.59.250 1.040.4 1.400.520.590.190 1.120.160 1.540.1.470-.07 1.460-.6 1.660-1.170.21-.58.210-1.070.150-1.170-.06-.11-.23-.17-.47-.29z"/></svg>';

function icon(name) {
  if (name === "whatsapp") return WA_GLYPH;
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}

const NAV = [
  ["About", "about.html"],
  ["Online Orders", "shop.html"],
  ["Fresh Bakes", "shop.html?category=celebration-cakes"],
  ["Sweet Treats", "shop.html?category=chocolate-bonbons-and-desserts"],
  ["Contact", "contact.html"]
];
const navLinks = (items) => items.map(([label, href]) => `<li><a href="${href}" data-nav>${label}</a></li>`).join("");

const logo = (width, height) => `<picture><source type="image/webp" srcset="assets/icons/logo-240.webp 240w, assets/icons/logo-480.webp 480w" sizes="${width}px"><img src="assets/icons/logo-480.png" alt="Artsy Bakehouse home" width="${width}" height="${height}"></picture>`;

/* ---------- shared markup ---------- */

function renderShell() {
  $("#site-header").innerHTML = `
    <div class="wrap header-row">
      <button class="icon-btn menu-open" type="button" data-open="menu-drawer" aria-label="Open menu" aria-haspopup="dialog">${icon("menu")}</button>
      <a class="logo" href="index.html">${logo(84, 76)}</a>
      <nav class="nav" aria-label="Main"><ul>${navLinks(NAV)}</ul></nav>
      <div class="header-actions">
        <button class="icon-btn" type="button" data-open="search-panel" aria-label="Search products" aria-haspopup="dialog">${icon("search")}</button>
        <button class="icon-btn" type="button" id="cart-open" data-open="cart-drawer" aria-label="Open cart" aria-haspopup="dialog">${icon("cart")}<span class="cart-count" id="cart-count" hidden>0</span></button>
      </div>
    </div>`;

  $("#site-footer").innerHTML = `
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a href="index.html">${logo(128, 116)}</a>
        <p>Handcrafted cakes, pastries, brownies, croissants and celebration desserts made with premium ingredients and lots of love.</p>
        <div class="social">
          <a class="icon-btn" href="${STORE.facebook}" target="_blank" rel="noopener" aria-label="Artsy Bakehouse on Facebook">${icon("facebook")}</a>
          <a class="icon-btn" href="${STORE.instagram}" target="_blank" rel="noopener" aria-label="@artsy_bakehouse on Instagram">${icon("instagram")}</a>
        </div>
      </div>
      <details class="footer-col" open><summary><h2>Quick Links</h2>${icon("chevron")}</summary>
        <ul><li><a href="contact.html#visit">Visit Store</a></li><li><a href="contact.html#enquiry">Let’s Connect</a></li><li><a href="contact.html#map">Locate Stores</a></li></ul></details>
      <details class="footer-col" open><summary><h2>Site Links</h2>${icon("chevron")}</summary>
        <ul><li><a href="privacy.html">Privacy Policy</a></li><li><a href="shipping.html">Shipping Details</a></li><li><a href="offers.html">Offers &amp; Coupons</a></li><li><a href="terms.html">Terms &amp; Conditions</a></li></ul></details>
      <details class="footer-col" open><summary><h2>Contact</h2>${icon("chevron")}</summary>
        <ul>
          <li><a href="tel:${STORE.phone.replace(/\s/g, "")}">${icon("phone")}<span>${STORE.phone}</span></a></li>
          <li><a href="mailto:${STORE.email}">${icon("mail")}<span>${STORE.email}</span></a></li>
          <li><a class="footer-address" href="${STORE.maps}" target="_blank" rel="noopener">${icon("pin")}<span>${STORE.address.join(",<br>")}</span></a></li>
        </ul></details>
    </div>
    <div class="footer-base">
      <div class="wrap baseInner">
        <p>© ${new Date().getFullYear()} ${STORE.name}. All rights reserved.</p>
        <div class="baseLinks">
          ${FOOTER_BAR.cookieButton ? `<button class="cookies" type="button" id="cookie-settings">Cookie settings</button><span class="divider" aria-hidden="true"></span>` : ""}
          <div class="poweredGroup">
            <span class="powered">${FOOTER_BAR.poweredBy}</span>
            <a class="brandLink" href="${FOOTER_BAR.poweredUrl}" target="_blank" rel="noopener noreferrer" aria-label="Powered by DripFunnel (opens in new tab)"><img class="brandLogo" src="${FOOTER_BAR.poweredLogo}" alt="DripFunnel" width="2077" height="369"></a>
          </div>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", `
    <div class="overlay" id="overlay"></div>
    <div class="drawer drawer-left" id="menu-drawer" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">
      <div class="drawer-head"><a href="index.html">${logo(84, 76)}</a><button class="icon-btn drawer-close" type="button" data-close aria-label="Close menu">${icon("close")}</button></div>
      <nav aria-label="Mobile"><ul class="menu-links">${navLinks([["Home", "index.html"], ...NAV])}</ul></nav>
      <div class="menu-foot">
        <a class="btn btn-wa" href="${waLink("Hi Artsy Bakehouse! I'd like to place an order.")}" target="_blank" rel="noopener">${icon("whatsapp")}Order on WhatsApp</a>
        <a href="tel:${STORE.phone.replace(/\s/g, "")}">${icon("phone")}${STORE.phone}</a>
      </div>
    </div>
    <div class="drawer drawer-right" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1">
      <div class="drawer-head"><h2 id="cart-title">Your Cart</h2><button class="icon-btn drawer-close" type="button" data-close aria-label="Close cart">${icon("close")}</button></div>
      <div class="drawer-body" id="cart-body"></div>
      <div class="cart-foot" id="cart-foot" hidden>
        <p class="cart-total"><span>Cart Total</span><strong id="cart-total" aria-live="polite"></strong></p>
        <p class="hint" id="cart-hint" hidden>Prices may vary based on size, flavour, and customization.</p>
        <a class="btn btn-wa" id="cart-checkout" href="#" target="_blank" rel="noopener">${icon("whatsapp")}Checkout on WhatsApp</a>
      </div>
    </div>
    <div class="search-panel" id="search-panel" role="dialog" aria-modal="true" aria-label="Search products" tabindex="-1">
      <form class="wrap" action="shop.html" role="search">
        <div class="search-row">${icon("search")}<input type="search" name="q" placeholder="Search cakes, cookies, tarts" aria-label="Search products" autocomplete="off"><button class="icon-btn" type="button" data-close aria-label="Close search">${icon("close")}</button></div>
        <ul class="search-results" id="search-results" aria-live="polite"></ul>
      </form>
    </div>
    <div class="toast" id="toast" role="status"><span></span><button type="button" data-open="cart-drawer">View cart</button></div>
    <button class="to-top" type="button" id="to-top" aria-label="Go to top">${icon("up")}</button>
    <a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp us">${icon("whatsapp")}</a>`);
}

function markCurrentNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  const cat = new URLSearchParams(location.search).get("category") || "";
  const norm = (f) => f.replace(/\.html$/, "");
  const links = $$("[data-nav]").map((a) => {
    const [file, query] = a.getAttribute("href").split("?");
    return { a, samePage: norm(file) === norm(page), cat: new URLSearchParams(query).get("category") || "" };
  });
  links.forEach((l) => {
    const exact = l.samePage && l.cat === cat;
    // A category with no menu entry of its own still belongs to "Online Orders".
    const fallback = l.samePage && !l.cat && cat && !links.some((x) => x.samePage && x.cat === cat);
    if (exact || fallback) l.a.setAttribute("aria-current", "page");
    else l.a.removeAttribute("aria-current");
  });
}

/* ---------- drawers and search: one open at a time, focus kept inside ---------- */

let openPanelEl = null, returnFocus = null;

function openPanel(id, trigger) {
  if (openPanelEl) closePanel(false);
  openPanelEl = document.getElementById(id);
  returnFocus = trigger;
  openPanelEl.classList.add("is-open");
  $("#overlay").classList.add("is-open");
  document.documentElement.classList.add("is-locked");
  $("#toast").classList.remove("is-open");
  ($("input", openPanelEl) || $("[data-close]", openPanelEl)).focus();
}

function closePanel(restore = true) {
  if (!openPanelEl) return;
  openPanelEl.classList.remove("is-open");
  $("#overlay").classList.remove("is-open");
  document.documentElement.classList.remove("is-locked");
  openPanelEl = null;
  if (restore && returnFocus?.offsetParent) returnFocus.focus();
}

function initPanels() {
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) return openPanel(open.dataset.open, open.closest("#toast") ? $("#cart-open") : open);
    if (e.target.closest("[data-close]") || e.target.id === "overlay") return closePanel();
    if (openPanelEl?.contains(e.target) && e.target.closest("a[href]")) closePanel(false);
  });
  document.addEventListener("keydown", (e) => {
    if (!openPanelEl) return;
    if (e.key === "Escape") return closePanel();
    if (e.key !== "Tab") return;
    const items = $$("a[href], button, input", openPanelEl).filter((x) => x.offsetParent && x.tabIndex >= 0);
    const first = items[0], last = items.at(-1), active = document.activeElement;
    if (e.shiftKey && (active === first || !openPanelEl.contains(active))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (active === last || !openPanelEl.contains(active))) { e.preventDefault(); first.focus(); }
  });
  // The mobile menu has no place on wide screens.
  matchMedia("(min-width:1024px)").addEventListener("change", (e) => {
    if (e.matches && openPanelEl?.id === "menu-drawer") closePanel(false);
  });
}

function initSearch() {
  const input = $("#search-panel input"), out = $("#search-results");
  input.addEventListener("input", async () => {
    const q = input.value.trim();
    if (q.length < 2) { out.innerHTML = ""; return; }
    let found;
    try { found = (await loadProducts()).filter((p) => matches(p, q)); } catch { return; }
    if (q !== input.value.trim()) return; // a newer search is already running
    // Name matches first, then description matches.
    found.sort((a, b) => b.name.toLowerCase().includes(q.toLowerCase()) - a.name.toLowerCase().includes(q.toLowerCase()));
    out.innerHTML = found.length
      ? found.slice(0, 5).map((p) => `<li><a href="${productUrl(p)}">${picture(p, { sizes: "52px", alt: "" })}<span>${esc(p.name)}${p.design ? ` <small>${esc(p.design)}</small>` : ""}</span><strong>${formatPrice(p.price)}</strong></a></li>`).join("") +
        (found.length > 5 ? `<li><a class="search-all" href="shop.html?q=${encodeURIComponent(q)}">See all ${found.length} results</a></li>` : "")
      : `<li class="search-none">Nothing matches “${esc(q)}”.</li>`;
  });
}

let toastTimer;
function showToast(text) {
  const t = $("#toast");
  $("span", t).textContent = text;
  t.classList.add("is-open");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-open"), 4500);
}

/* ---------- page behaviour ---------- */

function initHeaderShrink() {
  const header = $("#site-header");
  const update = () => header.classList.toggle("is-small", scrollY > 24);
  addEventListener("scroll", update, { passive: true });
  update();
}

// Footer columns fold on phones and stay open on larger screens.
function initFooter() {
  const wide = matchMedia("(min-width:768px)");
  const cols = $$(".footer-col");
  const apply = () => cols.forEach((d) => { d.open = wide.matches; $("summary", d).tabIndex = wide.matches ? -1 : 0; });
  cols.forEach((d) => $("summary", d).addEventListener("click", (e) => { if (wide.matches) e.preventDefault(); }));
  wide.addEventListener("change", apply);
  apply();

  // TODO: cookie settings. The site has no cookie consent panel yet, so this button does nothing.
  // When one is added, open it here.
  $("#cookie-settings")?.addEventListener("click", () => {});

  // Lift the floating buttons while the bottom bar is on screen, so they never cover the logo.
  const bar = $(".footer-base");
  if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => {
    document.documentElement.style.setProperty("--lift", en.isIntersecting ? `${bar.offsetHeight}px` : "0px");
  }).observe(bar);
}

// "Go to top" appears after scrolling down a little. Smooth scrolling comes from the CSS.
function initToTop() {
  const btn = $("#to-top");
  const update = () => btn.classList.toggle("is-on", scrollY > 500);
  addEventListener("scroll", update, { passive: true });
  btn.addEventListener("click", () => scrollTo(0, 0));
  update();
}

const calmMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function initReveal() {
  const els = $$(".reveal");
  if (calmMotion || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-in"));
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    io.unobserve(en.target);
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e) => io.observe(e));
}

function initCounters() {
  if (calmMotion) return;
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const end = Number(en.target.dataset.count), start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      en.target.textContent = Math.round(end * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));
  $$("[data-count]").forEach((e) => io.observe(e));
}

function initEnquiry() {
  const form = $("#enquiry-form");
  if (!form) return;
  const { name, phone, date, message } = form.elements;
  const fields = [name, phone, date, message];
  const dateField = $("#enq-date-field"), status = $("#enquiry-status");
  form.noValidate = true; // errors are shown under each field instead of in browser pop-ups
  date.min = tomorrow();

  const check = (el) => {
    const ok = el.disabled || (el.validity.valid && !(el.required && !el.value.trim()));
    const error = $(`#${el.id}-error`);
    error.textContent = ok ? "" : el.dataset.error;
    error.hidden = ok;
    if (ok) el.removeAttribute("aria-invalid");
    else el.setAttribute("aria-invalid", "true");
    return ok;
  };

  // The date only matters for cakes and orders. A disabled field is left out of the message.
  const syncTopic = () => {
    const topic = $("[name=topic]:checked", form);
    const dated = Boolean(topic && "dated" in topic.dataset);
    dateField.hidden = date.disabled = !dated;
    message.placeholder = topic?.dataset.placeholder || "How can we help?";
  };
  $$("[name=topic]", form).forEach((r) => r.addEventListener("change", syncTopic));
  syncTopic(); // the browser may restore an earlier choice on reload

  form.addEventListener("input", (e) => {
    status.textContent = "";
    if (e.target.getAttribute("aria-invalid")) check(e.target);
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const invalid = fields.filter((el) => !check(el));
    if (invalid.length) return invalid[0].focus();
    const answers = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const text = enquiryMessage(answers);
    status.innerHTML = `Almost done: press send in WhatsApp to reach us. Didn’t open? <a href="${esc(waLink(text))}" target="_blank" rel="noopener">Open WhatsApp</a>`;
    openWhatsApp(text);
  });
}

/* ---------- start ---------- */

renderShell();
$$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); });
markCurrentNav();
initPanels();
initSearch();
initHeaderShrink();
initFooter();
initToTop();
initCart();
initHome();
initShop();
initProduct();
initEnquiry();
initCounters();
initReveal();
