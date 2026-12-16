/* Cart: saved in localStorage as [{ id, qty, notes }]. Names and prices always come
   from products.json, so a saved cart never shows an old price. */

const CART_KEY = "artsy-cart";
let cart = readCart();

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved)
      ? saved.filter((l) => l && l.id && l.qty > 0).map((l) => ({ id: l.id, qty: Math.min(99, Math.floor(l.qty) || 1), notes: String(l.notes || "") }))
      : [];
  } catch { return []; }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* storage blocked: cart lasts for this page only */ }
  renderBadge();
  renderCart();
}

function addToCart(p, qty = 1, notes = "") {
  const line = cart.find((l) => l.id === p.id && l.notes === notes);
  if (line) line.qty = Math.min(99, line.qty + qty);
  else cart.push({ id: p.id, qty, notes });
  saveCart();
  showToast(`${p.name} added to cart`);
}

function renderBadge() {
  const n = cart.reduce((sum, l) => sum + l.qty, 0);
  const badge = $("#cart-count");
  if (!badge) return;
  badge.textContent = n;
  badge.hidden = n === 0;
  $("#cart-open").setAttribute("aria-label", `Open cart, ${n} ${n === 1 ? "item" : "items"}`);
}

async function renderCart() {
  const body = $("#cart-body"), foot = $("#cart-foot");
  if (!body) return;
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty"><h3>Your Cart Is Empty</h3><p>Check out our shop to see what's available</p><a class="btn btn-primary" href="shop.html">Shop now</a></div>`;
    foot.hidden = true;
    return;
  }
  let all;
  try { all = await loadProducts(); }
  catch { body.innerHTML = '<div class="cart-empty"><p>We couldn\'t load your cart. Please refresh the page.</p></div>'; foot.hidden = true; return; }

  const lines = cart.map((l, i) => ({ ...l, i, product: all.find((p) => p.id === l.id) })).filter((l) => l.product);
  if (!lines.length) { cart = []; return saveCart(); }
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  body.innerHTML = `<ul class="cart-lines">${lines.map((l) => `
    <li class="cart-line">
      <a class="cart-thumb" href="${productUrl(l.product)}" tabindex="-1" aria-hidden="true">${picture(l.product, { sizes: "76px", alt: "" })}</a>
      <div>
        <h3><a href="${productUrl(l.product)}">${esc(l.product.name)}</a></h3>
        ${l.product.design ? `<p class="cart-notes">${esc(l.product.design)} design</p>` : ""}
        ${l.notes ? `<p class="cart-notes">${esc(l.notes)}</p>` : ""}
        <div class="cart-row">
          <div class="qty qty-sm" role="group" aria-label="Quantity of ${esc(l.product.name)}">
            <button type="button" data-cart="dec" data-i="${l.i}" aria-label="Decrease quantity">−</button>
            <span aria-live="polite">${l.qty}</span>
            <button type="button" data-cart="inc" data-i="${l.i}" aria-label="Increase quantity">+</button>
          </div>
          <strong>${formatPrice(l.product.price * l.qty)}</strong>
        </div>
      </div>
      <button class="icon-btn cart-remove" type="button" data-cart="remove" data-i="${l.i}" aria-label="Remove ${esc(l.product.name)}">${icon("trash")}</button>
    </li>`).join("")}</ul>`;
  foot.hidden = false;
  $("#cart-total").textContent = formatPrice(total);
  $("#cart-hint").hidden = !lines.some((l) => l.product.startingPrice);
  $("#cart-checkout").href = waLink(cartMessage(lines, total));
}

function initCart() {
  $("#cart-body").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cart]");
    if (!b) return;
    const i = Number(b.dataset.i), action = b.dataset.cart, line = cart[i];
    if (!line) return;
    if (action === "inc") line.qty = Math.min(99, line.qty + 1);
    if (action === "dec") line.qty -= 1;
    if (action === "remove" || line.qty < 1) cart.splice(i, 1);
    saveCart();
    // The list was redrawn: put keyboard focus back where it was.
    requestAnimationFrame(() => setTimeout(() =>
      ($(`[data-cart="${action}"][data-i="${i}"]`) || $("#cart-drawer .drawer-close")).focus()));
  });
  // Keep the cart in step across open tabs.
  window.addEventListener("storage", (e) => {
    if (e.key === CART_KEY) { cart = readCart(); renderBadge(); renderCart(); }
  });
  // "Back" can restore an old copy of the page: re-read the cart.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) { cart = readCart(); renderBadge(); renderCart(); }
  });
  renderBadge();
  renderCart();
}
