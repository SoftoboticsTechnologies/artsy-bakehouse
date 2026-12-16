/* Builds every WhatsApp message and link on the site. */

const formatPrice = (n) => "₹" + Number(n).toLocaleString("en-IN");

// Dates from <input type="date"> look like 2026-01-31.
const formatDate = (iso) =>
  new Date(`${iso}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function tomorrow() {
  const d = new Date(); d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// Several cakes share one name, so the design is added to tell them apart.
const orderName = (p) => p.name + (p.design ? ` (${p.design} design)` : "");

function orderLine(p, qty, notes) {
  const price = formatPrice(p.price * qty) + (p.startingPrice ? " (starting price)" : "");
  return `• ${orderName(p)} × ${qty} — ${price}` + (notes ? `\nNotes: ${notes}` : "");
}

const productMessage = (p, qty = 1, notes = "") =>
  `Hi Artsy Bakehouse! I'd like to order:\n${orderLine(p, qty, notes)}`;

function cartMessage(lines, total) {
  const items = lines.map((l) => orderLine(l.product, l.qty, l.notes)).join("\n");
  const estimate = lines.some((l) => l.product.startingPrice) ? " (starting price, please confirm)" : "";
  return `Hi Artsy Bakehouse! I'd like to order:\n${items}\n\nTotal: ${formatPrice(total)}${estimate}`;
}

// Optional answers are left out of the message when they are blank.
const enquiryMessage = ({ name, phone, topic, date, message }) => [
  "Hi Artsy Bakehouse! I have an enquiry.",
  `Name: ${name}`,
  phone && `Phone: ${phone}`,
  topic && `About: ${topic}`,
  date && `Date needed: ${formatDate(date)}`,
  `Message: ${message}`
].filter(Boolean).join("\n");

function openWhatsApp(text) {
  const win = window.open(waLink(text), "_blank");
  if (win) win.opener = null;
  else location.href = waLink(text); // pop-up blocked: use this tab
}
