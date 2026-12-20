// WEBSITE SETTINGS
// Replace these sample contact details before handing the website to the client.
// WhatsApp must be country code + number, with no plus sign or spaces.
const BUSINESS = {
  name: "Phummy Couture",
  whatsapp: "2347039556953",
  phone: "+234 703 955 6953",
  email: "info@phummycouture.com",
  address: "123 Fashion Street, Lagos, Nigeria"
};

const CART_KEY = "phummy-couture-cart";

function naira(value) {
  return "₦" + Number(value).toLocaleString("en-NG");
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(row =>
      Number.isInteger(row.id) && Number.isInteger(row.quantity) &&
      row.quantity > 0 && row.quantity <= 99 &&
      products.some(product => product.id === row.id)
    );
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = readCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(node => node.textContent = count);
}

function renderHeader() {
  const root = document.getElementById("header");
  if (!root) return;
 /* root.innerHTML = `
    <div class="topbar"><span>☎ ${BUSINESS.phone}　 ✉ ${BUSINESS.email}</span><span class="topbar-extra">Follow Us　|　</span></div>
    <header class="header">
      <a class="brand" href="index.html"><span class="brand-symbol">♛</span><span>Phummy<br><em>Couture</em></span></a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation">☰</button>
      <nav class="nav" id="nav"><a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      
      <a class="cart-icon" href="cart.html" aria-label="Shopping cart">♧ <span class="cart-count">0</span></a>
    </header>`;*/
  document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
  updateCartBadge();
}

function renderFooter() {
  const root = document.getElementById("footer");
  if (!root) return;
  root.innerHTML = `<footer class="footer">
    <div class="footer-columns">
      <div><a class="brand brand-white" href="index.html"><span class="brand-symbol">♛</span><span>Phummy<br><em>Couture</em></span></a><p>Elegance in every thread.</p></div>
      <div><h3>Quick Links</h3><a href="index.html">Home</a><a href="shop.html">Shop</a></div>
      <div><h3>Categories</h3>${categories.map(c => `<a href="shop.html?category=${encodeURIComponent(c.name)}">${c.name}</a>`).join("")}</div>
      <div><h3>Contact</h3><p>${BUSINESS.phone}</p><p>${BUSINESS.email}</p><p>${BUSINESS.address}</p></div>
    </div><div class="footer-bottom">© ${new Date().getFullYear()} Powerd By: Double D. All rights reserved.</div>
  </footer>`;
}

function productCard(product) {
  return `<article class="product-card">
    <a class="product-photo" href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}" loading="lazy"></a>
    <div class="product-info"><span class="product-category">${product.category}</span>
      <a class="product-name" href="product.html?id=${product.id}">${product.name}</a><strong>${naira(product.price)}</strong>
      <button class="button button-small add-cart" data-id="${product.id}">Add to Cart</button></div>
  </article>`;
}

function renderCategoryCards(targetId, large = false) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = categories.map(category => `<a class="category-card ${large ? "large" : ""}" href="shop.html?category=${encodeURIComponent(category.name)}">
    <img src="${category.image}" alt="${category.name}" loading="lazy"><span>${category.name}<b>›</b></span></a>`).join("");
}

function addToCart(id, quantity = 1) {
  const product = products.find(p => p.id === Number(id));
  if (!product) return;
  const cart = readCart();
  const found = cart.find(item => item.id === product.id);
  if (found) found.quantity = Math.min(99, found.quantity + quantity);
  else cart.push({ id: product.id, quantity: Math.min(99, quantity) });
  saveCart(cart);
  alert(`${product.name} added to your cart.`);
}

function wireAddButtons() {
  document.querySelectorAll(".add-cart").forEach(button =>
    button.addEventListener("click", () => addToCart(button.dataset.id))
  );
}

function renderShop() {
  const area = document.getElementById("shop-products");
  if (!area) return;
  const filterArea = document.getElementById("shop-filters");
  const filterNames = ["All Products", ...categories.map(c => c.name)];
  filterArea.innerHTML = filterNames.map((name, index) =>
    `<button class="filter-button ${index === 0 ? "active" : ""}" data-category="${index === 0 ? "All" : name}">${name}</button>`
  ).join("");

  const requested = new URLSearchParams(location.search).get("category");
  let active = categories.some(c => c.name === requested) ? requested : "All";
  const sort = document.getElementById("sort-products");

  function update() {
    let list = active === "All" ? [...products] : products.filter(p => p.category === active);
    if (sort.value === "low") list.sort((a, b) => a.price - b.price);
    if (sort.value === "high") list.sort((a, b) => b.price - a.price);
    document.getElementById("results-count").textContent = `${list.length} product(s)`;
    area.innerHTML = list.length ? list.map(productCard).join("") : "<p>No products found in this category.</p>";
    document.querySelectorAll(".filter-button").forEach(b => b.classList.toggle("active", b.dataset.category === active));
    wireAddButtons();
  }
  filterArea.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    active = button.dataset.category;
    update();
  });
  sort.addEventListener("change", update);
  update();
}

function renderProduct() {
  const area = document.getElementById("product-detail");
  if (!area) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const product = products.find(p => p.id === id) || products[0];
  area.innerHTML = `<p class="breadcrumb"><a href="index.html">Home</a> › <a href="shop.html">Shop</a> › ${product.name}</p>
    <div class="product-detail"><div class="detail-photo"><img src="${product.image}" alt="${product.name}"></div>
    <div><span class="eyebrow">${product.category}</span><h1>${product.name}</h1><div class="detail-price">${naira(product.price)}</div><p class="detail-description">${product.description}</p>
    <ul class="features"><li>Quality selection</li><li>Elegant style</li><li>Convenient WhatsApp ordering</li></ul>
    <div class="quantity"><button id="minus" aria-label="Decrease quantity">−</button><span id="quantity">1</span><button id="plus" aria-label="Increase quantity">+</button></div>
    <button class="button" id="add-detail">Add to Cart</button><a class="button button-outline full" href="cart.html">View Cart</a></div></div>`;
  let quantity = 1;
  document.getElementById("minus").addEventListener("click", () => { quantity = Math.max(1, quantity - 1); document.getElementById("quantity").textContent = quantity; });
  document.getElementById("plus").addEventListener("click", () => { quantity = Math.min(99, quantity + 1); document.getElementById("quantity").textContent = quantity; });
  document.getElementById("add-detail").addEventListener("click", () => addToCart(product.id, quantity));
  const related = document.getElementById("related-products");
  if (related) {
    related.innerHTML = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(productCard).join("");
    wireAddButtons();
  }
}

function renderCart() {
  const root = document.getElementById("cart-content");
  if (!root) return;
  const cart = readCart();
  if (!cart.length) {
    root.innerHTML = `<div class="empty"><h2>Your cart is empty</h2><p>Explore the collection and add something you love.</p><a class="button" href="shop.html">Continue Shopping</a></div>`;
    return;
  }
  let subtotal = 0;
  const rows = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;
    return `<div class="cart-row"><img src="${product.image}" alt="${product.name}"><div class="cart-product"><b>${product.name}</b><small>${product.category}</small></div>
      <strong>${naira(product.price)}</strong><div class="cart-quantity"><button data-step="-1" data-id="${product.id}">−</button><span>${item.quantity}</span><button data-step="1" data-id="${product.id}">+</button></div>
      <strong>${naira(lineTotal)}</strong><button class="remove" data-remove="${product.id}" aria-label="Remove item">×</button></div>`;
  }).join("");
  root.innerHTML = `<div class="cart-layout"><div class="cart-list"><div class="cart-heading"><span>Product</span><span>Price</span><span>Qty</span><span>Total</span></div>${rows}<a class="link" href="shop.html">← Continue shopping</a></div>
    <aside class="summary"><h2>Order Summary</h2><p><span>Subtotal</span><b>${naira(subtotal)}</b></p><p><span>Delivery</span><span>Confirm on WhatsApp</span></p><hr><p class="grand-total"><b>Total</b><b>${naira(subtotal)}</b></p><button class="button full" id="checkout">Proceed to Checkout</button><small>Delivery charges and availability will be confirmed by the seller.</small></aside></div>`;
  root.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
    const id = Number(button.dataset.id), step = Number(button.dataset.step);
    const updated = readCart().map(item => item.id === id ? {...item, quantity: item.quantity + step} : item).filter(item => item.quantity > 0);
    saveCart(updated); renderCart();
  }));
  root.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {
    saveCart(readCart().filter(item => item.id !== Number(button.dataset.remove))); renderCart();
  }));
  document.getElementById("checkout").addEventListener("click", () => location.href = "checkout.html");
}

function renderCheckout() {
  const root = document.getElementById("checkout-summary");
  if (!root) return;
  const cart = readCart();
  if (!cart.length) {
    root.innerHTML = `<p>Your cart is empty. <a class="link" href="shop.html">Shop now</a>.</p>`;
    document.getElementById("send-order").disabled = true;
    return;
  }
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  root.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return `<p>${product.name} × ${item.quantity} <b>${naira(product.price * item.quantity)}</b></p>`;
  }).join("") + `<hr><p class="checkout-total"><b>Order subtotal</b><b>${naira(total)}</b></p>`;
  document.getElementById("send-order").addEventListener("click", () => {
    const messageLines = cart.map(item => {
      const p = products.find(product => product.id === item.id);
      return `${p.name} x ${item.quantity} = ${naira(p.price * item.quantity)}`;
    });
    const message = `Hello ${BUSINESS.name}, I would like to place this order:\\n\\n${messageLines.join("\\n")}\\n\\nSubtotal: ${naira(total)}\\nPlease confirm availability and delivery cost.`;
    const url = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const text = `Hello ${BUSINESS.name}.\\nName: ${name}\\nEmail: ${email}\\nMessage: ${message}`;
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  document.querySelectorAll("[data-phone]").forEach(el => el.textContent = BUSINESS.phone);
  document.querySelectorAll("[data-email]").forEach(el => el.textContent = BUSINESS.email);
  document.querySelectorAll("[data-address]").forEach(el => el.textContent = BUSINESS.address);
  renderCategoryCards("home-categories");
  renderCategoryCards("all-categories", true);
  const featured = document.getElementById("featured-products");
  if (featured) { featured.innerHTML = products.slice(0, 4).map(productCard).join(""); wireAddButtons(); }
  renderShop();
  renderProduct();
  renderCart();
  renderCheckout();
  setupContactForm();
});