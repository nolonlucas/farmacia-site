// ============================================================
// SISTEMA DE CARRINHO E AUTENTICAÇÃO (sessionStorage)
// Os dados são perdidos ao fechar o navegador (por design)
// ============================================================

const CART_KEY = "farmacia_cart";
const USER_KEY = "farmacia_user";

// ── CARRINHO ──

function getCart() {
  try {
    const raw = sessionStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function saveCart(cart) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(id, qtd = 1) {
  const med = medicamentos.find(m => m.id === id);
  if (!med) return;
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qtd += qtd;
  } else {
    cart.push({ id, qtd });
  }
  saveCart(cart);
  showToast(`✅ ${med.nome} adicionado à cesta!`);
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
}

function updateCartQty(id, qtd) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qtd = Math.max(1, qtd);
    saveCart(cart);
  }
}

function cartItemsDetalhados() {
  return getCart().map(i => {
    const med = medicamentos.find(m => m.id === i.id);
    return med ? { ...med, qtd: i.qtd, subtotal: med.preco * i.qtd } : null;
  }).filter(Boolean);
}

function cartTotal() {
  return cartItemsDetalhados().reduce((s, i) => s + i.subtotal, 0);
}

function cartCount() {
  return getCart().reduce((s, i) => s + i.qtd, 0);
}

function clearCart() {
  sessionStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  const valor = document.getElementById("cart-value");
  const count = cartCount();
  if (badge) badge.textContent = count;
  if (valor) valor.textContent = brl(cartTotal());
}

// ── AUTENTICAÇÃO ──

function getUser() {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function setUser(user) {
  sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  updateUserUI();
}

function logout() {
  sessionStorage.removeItem(USER_KEY);
  showToast("👋 Você saiu da sua conta.");
  setTimeout(() => location.href = "index.html", 800);
}

function updateUserUI() {
  const user = getUser();
  const el = document.getElementById("user-action-label");
  const link = document.getElementById("user-action-link");
  if (!el || !link) return;
  if (user) {
    el.innerHTML = `Olá, ${user.nome.split(" ")[0]}`;
    link.href = "conta.html";
  } else {
    el.innerHTML = "Entrar ou<br>cadastrar";
    link.href = "login.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  updateUserUI();
});
