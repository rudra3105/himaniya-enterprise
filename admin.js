/* ===================================================
   HIMANIYA ENTERPRISE — ADMIN PANEL JAVASCRIPT
   Full CRUD, localStorage, Real-time Updates
   =================================================== */

// ===== DEFAULT DATA =====
const defaultProducts = [
  { id: 1, emoji: '🥔', name: 'Classic Salted', category: 'chips', desc: 'Crispy potato chips with the perfect pinch of sea salt. Light, airy, irresistible.', weight: '50g • 100g • 200g', badge: 'Bestseller', badgeType: '' },
  { id: 2, emoji: '🌶', name: 'Fiery Masala', category: 'chips', desc: 'Bold Indian masala spices meet the crunch of premium potatoes. A desi classic.', weight: '50g • 100g', badge: 'New', badgeType: 'new' },
  { id: 3, emoji: '🌽', name: 'Corn Crunch', category: 'chips', desc: 'Golden corn puffs in tangy tomato — the snack kids and adults both crave.', weight: '40g • 80g', badge: '', badgeType: '' },
  { id: 4, emoji: '🍊', name: 'Orange Burst', category: 'juice', desc: 'Real squeezed oranges, no added preservatives. Sunshine in a pack.', weight: '200ml • 500ml • 1L', badge: 'Popular', badgeType: '' },
  { id: 5, emoji: '🥭', name: 'Mango Delight', category: 'juice', desc: 'Alphonso mango pulp, perfectly sweetened. Summer in every sip.', weight: '200ml • 1L', badge: 'New', badgeType: 'new' },
  { id: 6, emoji: '🍎', name: 'Apple Fresh', category: 'juice', desc: 'Himalayan apple goodness — cold pressed, no concentrates, zero guilt.', weight: '200ml • 500ml', badge: '', badgeType: '' },
  { id: 7, emoji: '🫙', name: 'Mix Namkeen', category: 'namkeen', desc: 'Dal moth, sev, peanuts — the traditional chai-time mix, perfected.', weight: '250g • 500g • 1kg', badge: 'Family Pack', badgeType: '' },
  { id: 8, emoji: '🥜', name: 'Punjabi Sev', category: 'namkeen', desc: 'Thick, crunchy sev with a spicy garlic twist. Addictive from the first bite.', weight: '200g • 500g', badge: '', badgeType: '' },
];

const defaultTestimonials = [
  { id: 1, name: 'Priya Shah', city: 'Mumbai', text: "Himaniya chips are our family's go-to snack. The masala flavour is just 🔥 — perfectly spiced and super crunchy!", rating: 5 },
  { id: 2, name: 'Rajan Mehta', city: 'Surat', text: 'The orange juice is actually real — not that artificial stuff. My kids drink it every morning. Absolutely fresh tasting!', rating: 5 },
  { id: 3, name: 'Anjali Verma', city: 'Ahmedabad', text: 'Mix Namkeen with chai on a rainy day — pure bliss. Been ordering bulk packs for my store for 3 years now.', rating: 4 },
  { id: 4, name: 'Kiran Patel', city: 'Vadodara', text: 'Mango Delight is unbeatable — tastes like real Alphonso, not some fake pulp. My entire office loves it!', rating: 5 },
];

// ===== STATE =====
let products = JSON.parse(localStorage.getItem('himaniya_products') || JSON.stringify(defaultProducts));
let testimonials = JSON.parse(localStorage.getItem('himaniya_testimonials') || JSON.stringify(defaultTestimonials));
let editProductId = null;
let editTestId = null;

// ===== SAVE HELPERS =====
function saveProducts() {
  localStorage.setItem('himaniya_products', JSON.stringify(products));
  localStorage.setItem('himaniyaData', JSON.stringify(getContactData()));
  showSavedIndicator();
}
function saveTestimonials() {
  localStorage.setItem('himaniya_testimonials', JSON.stringify(testimonials));
  showSavedIndicator();
}
function showSavedIndicator() {
  const ind = document.getElementById('saveIndicator');
  ind.textContent = '✓ Changes saved!';
  ind.style.color = '#16A34A';
  setTimeout(() => { ind.textContent = '✓ All changes saved'; }, 2000);
}

// ===== NAVIGATION =====
const navItems = document.querySelectorAll('.nav-item[data-section]');
const sections = document.querySelectorAll('.admin-section');
const breadcrumb = document.getElementById('breadcrumbText');

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = item.getAttribute('data-section');
    goSection(sectionId);
    item.closest('.sidebar').querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
  });
});

function goSection(id) {
  sections.forEach(s => s.classList.remove('active'));
  const target = document.getElementById('section-' + id);
  if (target) target.classList.add('active');
  breadcrumb.textContent = id.charAt(0).toUpperCase() + id.slice(1);
  navItems.forEach(n => {
    if (n.getAttribute('data-section') === id) n.classList.add('active');
    else n.classList.remove('active');
  });
}
window.goSection = goSection;

// ===== SIDEBAR TOGGLE =====
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');
const adminMain = document.getElementById('adminMain');
sidebarToggle.addEventListener('click', () => {
  if (window.innerWidth > 768) {
    sidebar.classList.toggle('collapsed');
    adminMain.classList.toggle('expanded');
  } else {
    sidebar.classList.toggle('mobile-open');
  }
});

// ===== PRODUCTS =====
function renderProducts(filter = '') {
  const grid = document.getElementById('productsAdminGrid');
  grid.innerHTML = '';
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(filter.toLowerCase()) ||
    p.category.toLowerCase().includes(filter.toLowerCase())
  );
  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);padding:20px">No products found.</p>';
    return;
  }
  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-admin-card';
    card.innerHTML = `
      <div class="pac-emoji">${p.emoji}</div>
      ${p.badge ? `<div class="pac-badge ${p.badgeType === 'new' ? 'new-badge' : ''}">${p.badge}</div>` : ''}
      <div class="pac-name">${p.name}</div>
      <div class="pac-cat">${p.category}</div>
      <div class="pac-desc">${p.desc}</div>
      <div class="pac-weight">📦 ${p.weight}</div>
      <div class="pac-actions">
        <button class="pac-edit" onclick="editProduct(${p.id})">✏️ Edit</button>
        <button class="pac-delete" onclick="deleteProduct(${p.id})">🗑 Delete</button>
      </div>
    `;
    grid.appendChild(card);
  });
  document.getElementById('dashProductCount').textContent = products.length;
}

document.getElementById('productSearch').addEventListener('input', (e) => renderProducts(e.target.value));

// Product Modal
const productModal = document.getElementById('productModal');
document.getElementById('addProductBtn').addEventListener('click', () => {
  editProductId = null;
  document.getElementById('modalTitle').textContent = 'Add New Product';
  clearProductForm();
  productModal.classList.add('open');
});
document.getElementById('modalClose').addEventListener('click', () => productModal.classList.remove('open'));
document.getElementById('modalCancel').addEventListener('click', () => productModal.classList.remove('open'));
productModal.addEventListener('click', (e) => { if (e.target === productModal) productModal.classList.remove('open'); });

function clearProductForm() {
  ['pEmoji','pName','pDesc','pWeight','pBadge'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('pCategory').value = 'chips';
  document.getElementById('pBadgeType').value = '';
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  editProductId = id;
  document.getElementById('modalTitle').textContent = 'Edit Product';
  document.getElementById('pEmoji').value = p.emoji;
  document.getElementById('pName').value = p.name;
  document.getElementById('pCategory').value = p.category;
  document.getElementById('pDesc').value = p.desc;
  document.getElementById('pWeight').value = p.weight;
  document.getElementById('pBadge').value = p.badge || '';
  document.getElementById('pBadgeType').value = p.badgeType || '';
  productModal.classList.add('open');
}
window.editProduct = editProduct;

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderProducts();
}
window.deleteProduct = deleteProduct;

document.getElementById('modalSave').addEventListener('click', () => {
  const emoji = document.getElementById('pEmoji').value.trim() || '📦';
  const name = document.getElementById('pName').value.trim();
  if (!name) { alert('Please enter a product name.'); return; }
  const category = document.getElementById('pCategory').value;
  const desc = document.getElementById('pDesc').value.trim();
  const weight = document.getElementById('pWeight').value.trim();
  const badge = document.getElementById('pBadge').value.trim();
  const badgeType = document.getElementById('pBadgeType').value;

  if (editProductId) {
    const idx = products.findIndex(p => p.id === editProductId);
    if (idx !== -1) products[idx] = { ...products[idx], emoji, name, category, desc, weight, badge, badgeType };
  } else {
    const newId = Math.max(0, ...products.map(p => p.id)) + 1;
    products.push({ id: newId, emoji, name, category, desc, weight, badge, badgeType });
  }
  saveProducts();
  renderProducts();
  productModal.classList.remove('open');
});

// ===== TESTIMONIALS =====
function renderTestimonials() {
  const list = document.getElementById('testimonialsAdminList');
  list.innerHTML = '';
  testimonials.forEach(t => {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    const item = document.createElement('div');
    item.className = 'test-admin-item';
    item.innerHTML = `
      <div class="tai-left">
        <div class="tai-stars">${stars}</div>
        <div class="tai-text">"${t.text}"</div>
        <div class="tai-author">${t.name} <span class="tai-city">— ${t.city}</span></div>
      </div>
      <div class="tai-actions">
        <button class="tai-edit" onclick="editTest(${t.id})">✏️</button>
        <button class="tai-delete" onclick="deleteTest(${t.id})">🗑</button>
      </div>
    `;
    list.appendChild(item);
  });
}

const testModal = document.getElementById('testModal');
document.getElementById('addTestBtn').addEventListener('click', () => {
  editTestId = null;
  document.getElementById('testModalTitle').textContent = 'Add New Review';
  ['tName','tCity','tText'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('tRating').value = 5;
  testModal.classList.add('open');
});
document.getElementById('testModalClose').addEventListener('click', () => testModal.classList.remove('open'));
document.getElementById('testModalCancel').addEventListener('click', () => testModal.classList.remove('open'));
testModal.addEventListener('click', (e) => { if (e.target === testModal) testModal.classList.remove('open'); });

function editTest(id) {
  const t = testimonials.find(x => x.id === id);
  if (!t) return;
  editTestId = id;
  document.getElementById('testModalTitle').textContent = 'Edit Review';
  document.getElementById('tName').value = t.name;
  document.getElementById('tCity').value = t.city;
  document.getElementById('tText').value = t.text;
  document.getElementById('tRating').value = t.rating;
  testModal.classList.add('open');
}
window.editTest = editTest;

function deleteTest(id) {
  if (!confirm('Delete this review?')) return;
  testimonials = testimonials.filter(t => t.id !== id);
  saveTestimonials();
  renderTestimonials();
}
window.deleteTest = deleteTest;

document.getElementById('testModalSave').addEventListener('click', () => {
  const name = document.getElementById('tName').value.trim();
  if (!name) { alert('Please enter customer name.'); return; }
  const city = document.getElementById('tCity').value.trim();
  const text = document.getElementById('tText').value.trim();
  const rating = parseInt(document.getElementById('tRating').value) || 5;

  if (editTestId) {
    const idx = testimonials.findIndex(t => t.id === editTestId);
    if (idx !== -1) testimonials[idx] = { ...testimonials[idx], name, city, text, rating };
  } else {
    const newId = Math.max(0, ...testimonials.map(t => t.id)) + 1;
    testimonials.push({ id: newId, name, city, text, rating });
  }
  saveTestimonials();
  renderTestimonials();
  testModal.classList.remove('open');
});

// ===== CONTACT =====
function getContactData() {
  return {
    address: document.getElementById('contactAddress')?.value || '',
    phone: document.getElementById('contactPhone')?.value || '',
    email: document.getElementById('contactEmail')?.value || '',
    instagram: document.getElementById('contactInstagram')?.value || '',
    facebook: document.getElementById('contactFacebook')?.value || '',
    whatsapp: document.getElementById('contactWhatsapp')?.value || '',
  };
}

function loadContactData() {
  const data = JSON.parse(localStorage.getItem('himaniyaData') || '{}');
  if (data.address) document.getElementById('contactAddress').value = data.address;
  if (data.phone) document.getElementById('contactPhone').value = data.phone;
  if (data.email) document.getElementById('contactEmail').value = data.email;
  if (data.instagram) document.getElementById('contactInstagram').value = data.instagram;
  if (data.facebook) document.getElementById('contactFacebook').value = data.facebook;
  if (data.whatsapp) document.getElementById('contactWhatsapp').value = data.whatsapp;
}

window.saveContact = function() {
  localStorage.setItem('himaniyaData', JSON.stringify(getContactData()));
  showMsg('contactSaved', '✅ Contact info saved!');
  showSavedIndicator();
};

// ===== HERO =====
function loadHeroData() {
  const data = JSON.parse(localStorage.getItem('himaniya_hero') || '{}');
  if (data.badge) document.getElementById('heroBadge').value = data.badge;
  if (data.line1) document.getElementById('heroLine1').value = data.line1;
  if (data.line2) document.getElementById('heroLine2').value = data.line2;
  if (data.line3) document.getElementById('heroLine3').value = data.line3;
  if (data.sub) document.getElementById('heroSub').value = data.sub;
}

window.saveHero = function() {
  const data = {
    badge: document.getElementById('heroBadge').value,
    line1: document.getElementById('heroLine1').value,
    line2: document.getElementById('heroLine2').value,
    line3: document.getElementById('heroLine3').value,
    sub: document.getElementById('heroSub').value,
  };
  localStorage.setItem('himaniya_hero', JSON.stringify(data));
  showMsg('heroSaved', '✅ Hero section saved!');
  showSavedIndicator();
};

// ===== ABOUT =====
function loadAboutData() {
  const data = JSON.parse(localStorage.getItem('himaniya_about') || '{}');
  if (data.title) document.getElementById('aboutTitle').value = data.title;
  if (data.para1) document.getElementById('aboutPara1').value = data.para1;
  if (data.para2) document.getElementById('aboutPara2').value = data.para2;
  if (data.timeline) document.getElementById('aboutTimeline').value = data.timeline;
}

window.saveAbout = function() {
  const data = {
    title: document.getElementById('aboutTitle').value,
    para1: document.getElementById('aboutPara1').value,
    para2: document.getElementById('aboutPara2').value,
    timeline: document.getElementById('aboutTimeline').value,
  };
  localStorage.setItem('himaniya_about', JSON.stringify(data));
  showMsg('aboutSaved', '✅ About section saved!');
  showSavedIndicator();
};

// ===== GLOBAL SAVE =====
document.getElementById('globalSave').addEventListener('click', () => {
  saveProducts();
  saveTestimonials();
  window.saveContact();
  window.saveHero();
  window.saveAbout();
  document.getElementById('saveIndicator').textContent = '✅ Everything saved!';
  setTimeout(() => { document.getElementById('saveIndicator').textContent = '✓ All changes saved'; }, 3000);
});

function showMsg(elId, msg) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = msg;
  setTimeout(() => { el.textContent = ''; }, 3000);
}

// ===== INIT =====
function init() {
  renderProducts();
  renderTestimonials();
  loadContactData();
  loadHeroData();
  loadAboutData();
}
init();

console.log('%c🌿 Himaniya Admin Panel', 'font-size:16px; color:#F97316; font-weight:bold;');
