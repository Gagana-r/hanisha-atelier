// ===== Products Data =====
const products = [
  // Clothing
  { id: 1, name: "Rose Silk Kurta", category: "clothing", price: 2499, original: 3200, badge: "New", icon: "fa-solid fa-shirt" },
  { id: 2, name: "Floral Anarkali Suit", category: "clothing", price: 3999, original: 5500, badge: "Bestseller", icon: "fa-solid fa-person-dress" },
  { id: 3, name: "Embroidered Lehenga", category: "clothing", price: 8999, original: 12000, badge: "New", icon: "fa-solid fa-shirt" },
  { id: 4, name: "Chiffon Saree", category: "clothing", price: 4500, original: 6000, badge: "Sale", icon: "fa-solid fa-person-dress" },
  { id: 5, name: "Cotton Palazzo Set", category: "clothing", price: 1899, original: 2500, badge: "", icon: "fa-solid fa-shirt" },
  { id: 6, name: "Bridal Sharara", category: "clothing", price: 12999, original: 18000, badge: "Premium", icon: "fa-solid fa-person-dress" },
  // Jewellery
  { id: 7, name: "Rose Gold Necklace", category: "jewellery", price: 1299, original: 1800, badge: "New", icon: "fa-solid fa-gem" },
  { id: 8, name: "Pearl Drop Earrings", category: "jewellery", price: 799, original: 1200, badge: "Bestseller", icon: "fa-solid fa-gem" },
  { id: 9, name: "Kundan Maang Tikka", category: "jewellery", price: 1599, original: 2200, badge: "New", icon: "fa-solid fa-star" },
  { id: 10, name: "Gold Bangles Set", category: "jewellery", price: 2199, original: 3000, badge: "Sale", icon: "fa-solid fa-gem" },
  { id: 11, name: "Diamond Ring", category: "jewellery", price: 4999, original: 7000, badge: "Premium", icon: "fa-solid fa-ring" },
  { id: 12, name: "Floral Jhumkas", category: "jewellery", price: 699, original: 999, badge: "", icon: "fa-solid fa-gem" },
];

// ===== Cart =====
let cart = JSON.parse(localStorage.getItem('hanishaCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('hanishaWishlist')) || [];

function saveCart() { localStorage.setItem('hanishaCart', JSON.stringify(cart)); updateCartCount(); }
function saveWishlist() { localStorage.setItem('hanishaWishlist', JSON.stringify(wishlist)); }

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  showNotification(`${product.name} added to cart! 🛍️`);
}

function addToWishlist(productId) {
  const product = products.find(p => p.id === productId);
  if (!wishlist.find(item => item.id === productId)) {
    wishlist.push(product);
    saveWishlist();
    showNotification(`${product.name} added to wishlist! ❤️`);
  } else {
    showNotification(`Already in wishlist!`);
  }
}

// ===== Notification =====
function showNotification(message) {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; z-index: 9999;
    background: #2c1a1a; color: white;
    padding: 15px 25px; font-family: 'Jost', sans-serif;
    font-size: 13px; letter-spacing: 0.5px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    animation: slideIn 0.3s ease;
  `;
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 3000);
}

// ===== Render Products =====
function renderProducts(containerId, filter = 'all', limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  if (limit) filtered = filtered.slice(0, limit);

  container.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-img">
        <i class="${product.icon}"></i>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <div class="product-actions">
          <button onclick="addToWishlist(${product.id})" title="Add to Wishlist">
            <i class="fa-regular fa-heart"></i>
          </button>
          <button onclick="addToCart(${product.id})" title="Quick Add">
            <i class="fa-solid fa-bag-shopping"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">
          <span class="price-current">₹${product.price.toLocaleString()}</span>
          <span class="price-original">₹${product.original.toLocaleString()}</span>
        </div>
        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// ===== Filter Buttons =====
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      renderProducts('allProducts', filter);
    });
  });
}

// ===== Navbar Scroll =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// ===== Hamburger =====
const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = '#fdf6ee';
    navLinks.style.padding = '20px';
    navLinks.style.borderBottom = '1px solid #e8d5b0';
  });
}

// ===== Cart Page =====
function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-bag-shopping"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet</p>
        <a href="shop.html" class="btn-primary" style="margin-top:20px;display:inline-block;">Continue Shopping</a>
      </div>`;
    if (cartTotal) cartTotal.textContent = '₹0';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div style="display:flex;align-items:center;gap:20px;padding:20px;border:1px solid #e8d5b0;margin-bottom:15px;background:white;">
      <div style="width:80px;height:80px;background:linear-gradient(135deg,#f9ede8,#fdf6ee);display:flex;align-items:center;justify-content:center;">
        <i class="${item.icon}" style="font-size:30px;color:#d4a5aa;"></i>
      </div>
      <div style="flex:1;">
        <p style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#c9a96e;">${item.category}</p>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;">${item.name}</h3>
        <p style="color:#b76e79;font-weight:500;">₹${item.price.toLocaleString()}</p>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <button onclick="updateQty(${item.id},-1)" style="width:30px;height:30px;border:1px solid #e8d5b0;background:transparent;cursor:pointer;font-size:16px;">-</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id},1)" style="width:30px;height:30px;border:1px solid #e8d5b0;background:transparent;cursor:pointer;font-size:16px;">+</button>
      </div>
      <button onclick="removeFromCart(${item.id})" style="border:none;background:transparent;cursor:pointer;color:#b76e79;font-size:18px;"><i class="fa-solid fa-trash"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (cartTotal) cartTotal.textContent = `₹${total.toLocaleString()}`;
}

function updateQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

// ===== Wishlist Page =====
function renderWishlist() {
  const container = document.getElementById('wishlistItems');
  if (!container) return;
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-regular fa-heart"></i>
        <h3>Your wishlist is empty</h3>
        <p>Save your favourite items here</p>
        <a href="shop.html" class="btn-primary" style="margin-top:20px;display:inline-block;">Browse Products</a>
      </div>`;
    return;
  }
  renderProducts('wishlistItems');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderProducts('featuredProducts', 'all', 4);
  renderProducts('allProducts', 'all');
  renderProducts('clothingProducts', 'clothing');
  renderProducts('jewelleryProducts', 'jewellery');
  renderCart();
  renderWishlist();
  initFilters();
});
