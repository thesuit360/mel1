const CART_KEY = "melcom-demo-cart";
const Cart = {
  items() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { return {}; } },
  save(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); renderCart(); },
  add(id) { const items = this.items(); items[id] = (items[id] || 0) + 1; this.save(items); },
  setQty(id, qty) { const items = this.items(); if (qty <= 0) delete items[id]; else items[id] = qty; this.save(items); },
  count() { return Object.values(this.items()).reduce((a,b) => a + b, 0); }
};
function renderCart() {
  const items = Cart.items(); document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = Cart.count());
  const list = document.getElementById("cart-items"), totalEl = document.getElementById("cart-total"); if (!list || !totalEl) return;
  const entries = Object.entries(items).map(([id,qty]) => ({ product: PRODUCTS.find(p => p.id === Number(id)), qty })).filter(e => e.product);
  if (!entries.length) { list.innerHTML = '<li class="cart-empty"><span>▣</span><b>Your cart is waiting</b><small>Add a few good finds to get started.</small></li>'; totalEl.textContent = formatPrice(0); return; }
  list.innerHTML = entries.map(({product:p,qty}) => `<li class="cart-item"><div class="cart-thumb">${productMedia(p)}</div><div class="cart-info"><strong>${p.name}</strong><span>${formatPrice(p.price)}</span></div><div class="qty"><button aria-label="Decrease ${p.name}" data-qty="${p.id}" data-delta="-1">−</button><span>${qty}</span><button aria-label="Increase ${p.name}" data-qty="${p.id}" data-delta="1">+</button></div></li>`).join("");
  totalEl.textContent = formatPrice(entries.reduce((sum,e) => sum + e.product.price * e.qty, 0));
}
function toast(message) { const el = document.querySelector(".toast"); el.textContent = message; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2000); }
function openCart(open) { document.body.classList.toggle("cart-open", open); const cart = document.getElementById("cart"); cart.setAttribute("aria-hidden", String(!open)); if (open) document.querySelector("[data-cart-open]")?.focus(); }
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"); if (add) { const p = PRODUCTS.find(p => p.id === Number(add.dataset.add)); Cart.add(p.id); toast(`${p.name} added to your cart`); return; }
  const qtyBtn = e.target.closest("[data-qty]"); if (qtyBtn) { const id = Number(qtyBtn.dataset.qty); Cart.setQty(id, (Cart.items()[id] || 0) + Number(qtyBtn.dataset.delta)); return; }
  if (e.target.closest("[data-cart-open]")) openCart(true);
  if (e.target.closest("[data-cart-close]")) openCart(false);
  if (e.target.closest("[data-checkout]")) { if (!Cart.count()) return toast("Your cart is empty"); localStorage.removeItem(CART_KEY); renderCart(); openCart(false); toast("Demo checkout complete — no payment taken."); }
  const toggle = e.target.closest(".nav-toggle"); if (toggle) { const nav = document.querySelector(".nav-links"), opened = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(opened)); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });
window.addEventListener("storage", e => { if (e.key === CART_KEY) renderCart(); });
document.addEventListener("DOMContentLoaded", () => { renderCart(); document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear()); });
