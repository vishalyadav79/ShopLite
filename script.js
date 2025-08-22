/* Mini E-commerce demo JavaScript
   - stores cart in localStorage
   - single-file products (sample data)
*/

const PRODUCTS = [
  {
    id: "p1",
    title: "Classic White T-Shirt",
    description: "Comfortable cotton t-shirt, regular fit. Machine washable.",
    price: 499,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1520975919519-9fb17d1e0f5c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8a9b8e5f4e5a3b3fa0905c3a6e7b6c5d"
  },
  {
    id: "p2",
    title: "Running Sneakers",
    description: "Lightweight running shoes with breathable mesh and cushioned sole.",
    price: 2599,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3c8a38e2dbb4a8fb3f0a3d9f9d965688"
  },
  {
    id: "p3",
    title: "Wooden Desk Lamp",
    description: "Minimal wooden lamp with warm LED light. USB powered.",
    price: 1299,
    category: "Home",
    image: "https://images.unsplash.com/photo-1550355298-0e3f7f6a1f3d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=7a1f8c3e7b5c1a9a7d6d9f6a1b0e5c2d"
  },
  {
    id: "p4",
    title: "Wireless Earbuds",
    description: "Noise-reducing earbuds, 24h battery with charging case.",
    price: 3499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1518444022302-2b9366f8f0a6?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2f4e8d0b1c3f5b6a7d4e8c9b2a1f0e7d"
  },
  {
    id: "p5",
    title: "Ceramic Coffee Mug",
    description: "350ml ceramic mug, dishwasher safe. Great for hot beverages.",
    price: 299,
    category: "Home",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8c2d1b6f3a5b4c7d9e1f0a3a2b4c5d6e"
  },
  {
    id: "p6",
    title: "Denim Jacket",
    description: "Classic denim jacket with button closure and chest pockets.",
    price: 2199,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1520975919519-9fb17d1e0f5c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8a9b8e5f4e5a3b3fa0905c3a6e7b6c5d"
  },
  {
    id: "p7",
    title: "Yoga Mat",
    description: "Non-slip yoga mat with cushion, 6mm thickness.",
    price: 799,
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1599058917210-6b4d27aa3a6b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=bc8e3f7d5a2c4f1e6b9d0f2a3c4b5e6a"
  },
  {
    id: "p8",
    title: "Classic Wristwatch",
    description: "Analog watch with leather strap and water resistance.",
    price: 3999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3c8a38e2dbb4a8fb3f0a3d9f9d965688"
  }
];

/* ---------- App State ---------- */
const state = {
  products: PRODUCTS,
  cart: JSON.parse(localStorage.getItem('cart_v1') || '[]'),
  filters: { q: '', category: '' }
};

/* ---------- DOM refs ---------- */
const productsEl = document.getElementById('products');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const emptyMsg = document.getElementById('emptyMsg');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartItemsEl = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalQty = document.getElementById('modalQty');
const modalAdd = document.getElementById('modalAdd');

const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');

/* ---------- Initialization ---------- */
function init(){
  populateCategories();
  bindEvents();
  renderProducts();
  renderCart();
}

function populateCategories(){
  const cats = Array.from(new Set(state.products.map(p=>p.category)));
  const sel = document.getElementById('category');
  cats.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    sel.appendChild(opt);
  });
}

/* ---------- Rendering ---------- */
function renderProducts(){
  const q = state.filters.q.trim().toLowerCase();
  const cat = state.filters.category;
  const filtered = state.products.filter(p=>{
    if(cat && p.category !== cat) return false;
    if(q && !(p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))) return false;
    return true;
  });

  productsEl.innerHTML = '';
  if(filtered.length === 0){
    emptyMsg.hidden = false;
    return;
  } else emptyMsg.hidden = true;

  filtered.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy">
      <h3>${escapeHtml(p.title)}</h3>
      <p class="meta">
        <span class="price">₹${p.price.toFixed(0)}</span>
        <span class="muted">${escapeHtml(p.category)}</span>
      </p>
      <p class="muted" style="font-size:13px">${escapeHtml(truncate(p.description,80))}</p>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn" data-action="view" data-id="${p.id}">View</button>
        <button class="btn primary" data-action="add" data-id="${p.id}">Add to cart</button>
      </div>
    `;
    productsEl.appendChild(card);
  });
}

function renderCart(){
  // summary & items
  const items = state.cart;
  cartItemsEl.innerHTML = '';
  if(items.length === 0){
    cartItemsEl.innerHTML = `<div style="color:var(--muted)">Your cart is empty.</div>`;
  } else {
    items.forEach(ci=>{
      const p = state.products.find(x=>x.id===ci.id);
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <img src="${p.image}" alt="${escapeHtml(p.title)}" />
        <div style="flex:1">
          <div style="font-weight:700">${escapeHtml(p.title)}</div>
          <div style="color:var(--muted);font-size:13px">₹${p.price} × ${ci.qty} = <strong>₹${p.price*ci.qty}</strong></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          <input class="qty-input" type="number" min="1" value="${ci.qty}" data-id="${ci.id}">
          <button class="btn" data-action="remove" data-id="${ci.id}" style="color:var(--danger)">Remove</button>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });
  }

  const subtotal = state.cart.reduce((s,i)=>{
    const p = state.products.find(x=>x.id===i.id);
    return s + (p.price * i.qty);
  }, 0);

  subtotalEl.textContent = `₹${subtotal.toFixed(0)}`;
  cartCount.textContent = state.cart.reduce((s,i)=>s+i.qty,0);
  localStorage.setItem('cart_v1', JSON.stringify(state.cart));
}

/* ---------- Events ---------- */
function bindEvents(){
  // search & filter
  searchInput.addEventListener('input', e=>{
    state.filters.q = e.target.value;
    renderProducts();
  });
  categorySelect.addEventListener('change', e=>{
    state.filters.category = e.target.value;
    renderProducts();
  });

  // product actions (event delegation)
  productsEl.addEventListener('click', e=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if(action === 'view') openProductModal(id);
    if(action === 'add') addToCart(id,1);
  });

  // open/close cart
  cartBtn.addEventListener('click', ()=> openCart());
  document.getElementById('closeCart').addEventListener('click', ()=> closeCart());

  // cart interactions (delegated)
  cartItemsEl.addEventListener('input', e=>{
    if(e.target.classList.contains('qty-input')){
      const id = e.target.dataset.id;
      const qty = Math.max(1, parseInt(e.target.value || '1',10));
      updateCartQty(id, qty);
    }
  });
  cartItemsEl.addEventListener('click', e=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if(action === 'remove') removeFromCart(id);
  });

  // modal open/close
  closeModalBtn.addEventListener('click', closeProductModal);
  productModal.addEventListener('click', e=>{ if(e.target === productModal) closeProductModal(); });

  // modal add to cart
  modalAdd.addEventListener('click', ()=>{
    const id = modalAdd.dataset.id;
    const qty = Math.max(1, parseInt(modalQty.value||'1',10));
    addToCart(id, qty);
    closeProductModal();
    openCart();
  });

  // checkout
  checkoutBtn.addEventListener('click', ()=>{ openCheckout(); });
  closeCheckout.addEventListener('click', ()=> closeCheckoutModal());
  checkoutModal.addEventListener('click', e=>{ if(e.target===checkoutModal) closeCheckoutModal(); });

  checkoutForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    placeOrder(new FormData(checkoutForm));
  });

  // keyboard escape closes modal/sidebar
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape'){
      closeProductModal();
      closeCart();
      closeCheckoutModal();
    }
  });
}

/* ---------- Cart helpers ---------- */
function addToCart(id, qty=1){
  const idx = state.cart.findIndex(i=>i.id===id);
  if(idx > -1) state.cart[idx].qty += qty;
  else state.cart.push({ id, qty });
  renderCart();
}

function updateCartQty(id, qty){
  const idx = state.cart.findIndex(i=>i.id===id);
  if(idx === -1) return;
  state.cart[idx].qty = qty;
  renderCart();
}

function removeFromCart(id){
  state.cart = state.cart.filter(i=>i.id !== id);
  renderCart();
}

/* ---------- Product modal ---------- */
function openProductModal(id){
  const p = state.products.find(x=>x.id===id);
  if(!p) return;
  modalImg.src = p.image;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.description;
  modalPrice.textContent = `₹${p.price.toFixed(0)}`;
  modalQty.value = 1;
  modalAdd.dataset.id = p.id;
  productModal.setAttribute('aria-hidden','false');
}

function closeProductModal(){
  productModal.setAttribute('aria-hidden','true');
}

/* ---------- Cart sidebar ---------- */
function openCart(){
  cartSidebar.setAttribute('aria-hidden','false');
  renderCart();
}
function closeCart(){
  cartSidebar.setAttribute('aria-hidden','true');
}

/* ---------- Checkout ---------- */
function openCheckout(){
  if(state.cart.length === 0){ alert('Your cart is empty.'); return; }
  checkoutModal.setAttribute('aria-hidden','false');
}
function closeCheckoutModal(){
  checkoutModal.setAttribute('aria-hidden','true');
}

function placeOrder(formData){
  // Demo behaviour: simulate order placement and clear cart
  const order = {
    id: 'ORD' + Date.now(),
    name: formData.get('name'),
    email: formData.get('email'),
    address: formData.get('address'),
    city: formData.get('city'),
    pincode: formData.get('pincode'),
    items: state.cart,
    total: state.cart.reduce((s,i)=>{
      const p = state.products.find(x=>x.id===i.id); return s + p.price*i.qty;
    },0)
  };

  // save order in localStorage
  const orders = JSON.parse(localStorage.getItem('orders_demo') || '[]');
  orders.push(order);
  localStorage.setItem('orders_demo', JSON.stringify(orders));

  state.cart = [];
  renderCart();
  closeCheckoutModal();
  closeCart();

  alert(`Order placed! Order ID: ${order.id}\nTotal: ₹${order.total}`);
}

/* ---------- Utilities ---------- */
function truncate(str, n=60){ return str.length>n ? str.slice(0,n-1)+'…' : str; }
function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

/* ---------- Start ---------- */
init();
