/* ===================================================
   HIMANIYA ENTERPRISE — MAIN JAVASCRIPT
   Parallax, 3D Drop Animations, Scroll Effects
   =================================================== */

// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      navLinks.classList.remove('open');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ===== INTERSECTION OBSERVER =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      if (entry.target.classList.contains('stat-num')) animateCounter(entry.target);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-reveal], .stat-num').forEach(el => io.observe(el));

// ===== PARALLAX MOUSE TILT ON HERO FLOATERS =====
document.addEventListener('mousemove', (e) => {
  const scene = document.getElementById('floatScene');
  if (!scene) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  document.querySelectorAll('.chip-packet, .juice-drop').forEach((el) => {
    const speed = parseFloat(el.getAttribute('data-speed') || 0.3);
    const tx = dx * 30 * speed;
    const ty = dy * 20 * speed;
    el.style.setProperty('--tx', tx + 'px');
    el.style.setProperty('--ty', ty + 'px');
  });
});

// ===== SHOWCASE CYCLING =====
const showcaseEmoji = document.getElementById('showcaseEmoji');
const products = [
  { emoji: '🥔', label: 'Classic Salted' },
  { emoji: '🌽', label: 'Corn Crunch' },
  { emoji: '🌶', label: 'Fiery Masala' },
  { emoji: '🍊', label: 'Orange Burst' },
  { emoji: '🥭', label: 'Mango Delight' },
  { emoji: '🫙', label: 'Mix Namkeen' },
];
let showcaseIndex = 0;
function cycleShowcase() {
  showcaseIndex = (showcaseIndex + 1) % products.length;
  const { emoji, label } = products[showcaseIndex];
  showcaseEmoji.style.transform = 'scale(0) rotate(180deg)';
  setTimeout(() => {
    showcaseEmoji.textContent = emoji;
    showcaseEmoji.nextElementSibling.textContent = label;
    showcaseEmoji.style.transform = 'scale(1) rotate(0deg)';
  }, 300);
}
showcaseEmoji.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
setInterval(cycleShowcase, 2500);

// ===== JUICE ANIM CYCLING =====
const juiceAnims = ['🍊', '🍎', '🥭', '🍋', '🍇'];
let juiceIdx = 0;
const juiceAnim = document.getElementById('juiceAnim');
if (juiceAnim) {
  juiceAnim.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
  setInterval(() => {
    juiceIdx = (juiceIdx + 1) % juiceAnims.length;
    juiceAnim.style.opacity = '0';
    juiceAnim.style.transform = 'scale(0.5)';
    setTimeout(() => {
      juiceAnim.textContent = juiceAnims[juiceIdx];
      juiceAnim.style.opacity = '1';
      juiceAnim.style.transform = 'scale(1)';
    }, 300);
  }, 3000);
}

// ===== FALLING ITEMS (PARALLAX DROP SECTION) =====
function createFallingItems() {
  const canvas = document.getElementById('dropCanvas');
  if (!canvas) return;
  const items = ['🥔', '🌽', '🌶', '🍊', '🥭', '🍎', '🫙', '🥜', '🍋', '🍇'];
  
  function spawnItem() {
    const el = document.createElement('div');
    el.className = 'falling-item';
    el.textContent = items[Math.floor(Math.random() * items.length)];
    const left = Math.random() * 95;
    const duration = 3 + Math.random() * 4;
    const delay = Math.random() * 2;
    const size = 30 + Math.random() * 30;
    el.style.cssText = `
      left: ${left}%;
      font-size: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    canvas.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay + 1) * 1000);
  }

  // Spawn continuously
  for (let i = 0; i < 8; i++) setTimeout(spawnItem, i * 400);
  setInterval(spawnItem, 800);
}
createFallingItems();

// ===== JUICE DROP BACKGROUND ANIMATION =====
function createJuiceDrops() {
  const container = document.getElementById('pourDrops');
  if (!container) return;
  
  function spawnDrop() {
    const drop = document.createElement('div');
    drop.className = 'juice-drop-anim';
    const left = Math.random() * 95;
    const height = 40 + Math.random() * 80;
    const duration = 1 + Math.random() * 2;
    const delay = Math.random() * 3;
    const hue = 20 + Math.random() * 30;
    drop.style.cssText = `
      left: ${left}%;
      height: ${height}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      background: linear-gradient(to bottom, hsl(${hue},90%,55%), hsl(${hue + 20},90%,70%), transparent);
    `;
    container.appendChild(drop);
    setTimeout(() => drop.remove(), (duration + delay + 1) * 1000);
  }

  for (let i = 0; i < 12; i++) setTimeout(spawnDrop, i * 300);
  setInterval(spawnDrop, 600);
}
createJuiceDrops();

// ===== PARALLAX SCROLL FOR FLOATING ELEMENTS =====
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      
      // Parallax on hero floaters
      document.querySelectorAll('.chip-packet, .juice-drop').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed') || 0.3);
        el.style.transform = `translateY(${scrollY * speed * 0.5}px)`;
      });

      // Showcase ring parallax
      const showcase = document.querySelector('.product-showcase');
      if (showcase) {
        const rect = showcase.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          const progress = (window.innerHeight - rect.top) / window.innerHeight;
          showcase.style.transform = `translateY(${-progress * 20}px) rotateX(${progress * 5}deg)`;
        }
      }

      // Flavour wheel rotate on scroll
      const wheel = document.getElementById('flavourWheel');
      if (wheel) {
        const rect = wheel.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          wheel.style.transform = `rotate(${progress * 30 - 15}deg)`;
        }
      }

      ticking = false;
    });
    ticking = true;
  }
});

// ===== PRODUCT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    
    productCards.forEach((card, i) => {
      const category = card.getAttribute('data-category');
      const show = filter === 'all' || category === filter;
      if (show) {
        card.classList.remove('hidden');
        card.style.animationDelay = (i * 0.08) + 's';
        setTimeout(() => card.classList.add('revealed'), 50);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== TESTIMONIALS DOTS =====
const testTrack = document.getElementById('testTrack');
const testDots = document.getElementById('testDots');
const testCards = document.querySelectorAll('.test-card');

if (testDots && testCards.length) {
  testCards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'test-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => {
      testCards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    });
    testDots.appendChild(dot);
  });

  testTrack.addEventListener('scroll', () => {
    const index = Math.round(testTrack.scrollLeft / 348);
    document.querySelectorAll('.test-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  });
}

// ===== FLAVOUR SPOKE HOVER =====
document.querySelectorAll('.flavour-spoke').forEach(spoke => {
  spoke.addEventListener('mouseenter', () => {
    spoke.querySelector('.spoke-dot').style.transform = 'translateY(-50%) scale(1.8)';
    spoke.querySelector('.spoke-label').style.background = spoke.style.getPropertyValue('--color') || '#fff';
    spoke.querySelector('.spoke-label').style.color = 'white';
  });
  spoke.addEventListener('mouseleave', () => {
    spoke.querySelector('.spoke-dot').style.transform = 'translateY(-50%) scale(1)';
    spoke.querySelector('.spoke-label').style.background = 'white';
    spoke.querySelector('.spoke-label').style.color = 'var(--text)';
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    contactForm.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  });
}

// ===== LOAD ADMIN DATA =====
function loadAdminData() {
  try {
    const data = JSON.parse(localStorage.getItem('himaniyaData') || '{}');
    if (data.address) document.getElementById('infoAddress').textContent = data.address;
    if (data.phone) document.getElementById('infoPhone').textContent = data.phone;
    if (data.email) document.getElementById('infoEmail').textContent = data.email;
  } catch(e) {}
}
loadAdminData();

// ===== CARD HOVER 3D TILT =====
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-10px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('%c🌿 Himaniya Enterprise', 'font-size:20px; color:#F97316; font-weight:bold;');
console.log('%cWebsite loaded successfully!', 'color:#16A34A;');
