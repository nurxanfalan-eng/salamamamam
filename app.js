/* =============================================
   DATA — Menyu məhsulları
   Yeni məhsul əlavə etmək üçün bu massivə yeni obyekt əlavə edin.
   ============================================= */
const MENU = [
  /* ---- ŞİRİN KREPESLƏR ---- */
  {
    id: 1,
    category: 'sweet',
    name: '"Crepes" Bounty® ilə',
    ingredients: 'Kokos, qaymaq, qatılaşdırılmış süd',
    price: 5.99,
    popular: true,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 2,
    category: 'sweet',
    name: '"Crepes" Nutella® ilə',
    ingredients: 'Nutella',
    price: 5.99,
    popular: true,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 3,
    category: 'sweet',
    name: '"Crepes" Snickers® ilə',
    ingredients: 'Karamel, Araxis, Nutella®',
    price: 5.99,
    popular: true,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 4,
    category: 'sweet',
    name: '"Crepes" Banan Qaymaq ilə',
    ingredients: 'Banan, qaymaq, qatılaşdırılmış süd',
    price: 5.99,
    popular: true,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 5,
    category: 'sweet',
    name: '"Crepes" Banan Qaymaq və Nutella® ilə',
    ingredients: 'Banan, qaymaq, Nutella®',
    price: 5.99,
    popular: true,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 6,
    category: 'sweet',
    name: '"Crepes" Giləmeyvə ilə',
    ingredients: 'Çiyələk',
    price: 5.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 7,
    category: 'sweet',
    name: '"Crepes" Ştrudel ilə',
    ingredients: 'Alma, darçın, şəkər tozu',
    price: 5.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },

  /* ---- DOYUMLU KREPESLƏR ---- */
  {
    id: 8,
    category: 'savory',
    name: '"Crepes" Blindoq',
    ingredients: 'Sosis, Holland pendiri',
    price: 5.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 9,
    category: 'savory',
    name: '"Crepes" Julyen ilə',
    ingredients: 'Qöbələk, qaymaq, Holland pendiri',
    price: 11.49,
    popular: true,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 10,
    category: 'savory',
    name: '"Crepes" Şirin və Turş Sousda Toyuq ilə',
    ingredients: 'Toyuq, şirin və turş sousu, Holland pendiri',
    price: 11.49,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 11,
    category: 'savory',
    name: '"Crepes" Ədviyyatlı Toyuq Tərəvəzlə',
    ingredients: 'Toyuq əti, ədviyyatlı sous, mangal salatı, Holland pendiri',
    price: 11.49,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 12,
    category: 'savory',
    name: '"Crepes" Pendir ilə',
    ingredients: 'Holland pendiri',
    price: 5.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },

  /* ---- SOYUQ İÇKİLƏR ---- */
  {
    id: 13,
    category: 'drinks',
    name: 'Coca-Cola® 500 ml',
    ingredients: 'Qazlı içki',
    price: 2.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 14,
    category: 'drinks',
    name: 'Fanta® 500 ml',
    ingredients: 'Qazlı içki, portağal',
    price: 2.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  },
  {
    id: 15,
    category: 'drinks',
    name: 'Sprite® 500 ml',
    ingredients: 'Qazlı içki, limon-laym',
    price: 2.99,
    popular: false,
    img: 'https://www.genspark.ai/api/files/s/QrJiNW7M'
  }
];

/* =============================================
   QALERİYA ŞƏKİLLƏRİ
   Yeni şəkil əlavə etmək üçün URL əlavə edin
   ============================================= */
const GALLERY_IMGS = [
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M',
  'https://www.genspark.ai/api/files/s/QrJiNW7M'
];

/* =============================================
   FAQ SUALLAR
   ============================================= */
const FAQS = [
  { q: 'Sifarişi necə verə bilərəm?', a: 'Menyu bölməsindən məhsulları seçin, sonra "Sifariş et" bölməsinə keçib məlumatlarınızı doldurun. Sifariş WhatsApp vasitəsilə göndəriləcək.' },
  { q: 'Çatdırılma mövcuddurmu?', a: 'Bəli, Lənkəran şəhəri daxilində çatdırılma xidmətimiz mövcuddur. Əlaqə nömrəmizlə əlaqə saxlayın.' },
  { q: 'Rezervasiya etmək mümkündürmü?', a: 'Bəli, "Haqqında" bölməsindəki "Rezervasiya Et" düyməsindən masa rezervasiyası edə bilərsiniz.' },
  { q: 'Ödəniş necə edilir?', a: 'Həm nağd, həm də bank kartı ilə ödəniş qəbul edilir.' },
  { q: 'Minimum sifariş məbləği varmı?', a: 'Çatdırılma üçün minimum sifariş məbləği haqqında əlaqə nömrəmizdən öyrənə bilərsiniz.' },
  { q: 'Allergiya məlumatı var?', a: 'Məhsullarımızın tərkibini öyrənmək üçün WhatsApp ilə bizimlə əlaqə saxlayın. Həmişə köməkçi olmağa hazırıq.' },
  { q: 'Krepeslər nə qədər vaxtda hazırlanır?', a: 'Adətən 10-15 dəqiqə ərzində hazırlanır. Çatdırılma vaxtı əraziyə görə dəyişir.' },
  { q: 'İşləmə saatları nə vaxtdır?', a: 'Bazar ertəsi – Cümə: 09:00-22:00, Şənbə: 09:00-23:00, Bazar: 10:00-23:00' }
];

/* =============================================
   DURUM DEĞİŞKENLERİ
   ============================================= */
let cart = [];
let currentCategory = 'sweet';
let currentProductId = null;
let locationLink = null;
let lbIndex = 0;
let pageHistory = ['home'];

/* =============================================
   SAYFA YÖNETİMİ
   ============================================= */
function showPage(pageId) {
  if (pageId !== 'home') {
    if (pageHistory[pageHistory.length - 1] !== pageId) {
      pageHistory.push(pageId);
    }
  } else {
    pageHistory = ['home'];
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });
}

history.back = function () {
  if (pageHistory.length > 1) {
    pageHistory.pop();
    const prev = pageHistory[pageHistory.length - 1];
    showPage(prev);
  }
};

/* =============================================
   MENYU
   ============================================= */
function renderMenu(cat) {
  const grid = document.getElementById('menuGrid');
  const items = MENU.filter(m => m.category === cat);
  grid.innerHTML = items.map(item => `
    <article class="menu-card" onclick="openModal(${item.id})">
      ${item.popular ? '<span class="popular-tag">⭐ Populyar</span>' : ''}
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-ingr">${item.ingredients}</div>
        <div class="menu-card-footer">
          <span class="menu-card-price">${item.price.toFixed(2)} ₼</span>
          <button class="menu-add-btn" onclick="event.stopPropagation(); quickAdd(${item.id})" aria-label="Əlavə et">+</button>
        </div>
      </div>
    </article>
  `).join('');
}

function filterCat(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-tab').forEach((t, i) => {
    t.classList.toggle('active', ['sweet','savory','drinks'][i] === cat);
  });
  renderMenu(cat);
}

function quickAdd(id) {
  addToCart(id);
  showToast('Səbətə əlavə edildi ✓');
}

/* =============================================
   POPULAR ROW (HOME)
   ============================================= */
function renderPopular() {
  const popular = MENU.filter(m => m.popular);
  const row = document.getElementById('popularRow');
  row.innerHTML = popular.map(item => `
    <div class="pop-card" onclick="openModal(${item.id})">
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="pop-card-body">
        <div class="pop-card-name">${item.name}</div>
        <div class="pop-card-price">${item.price.toFixed(2)} ₼</div>
      </div>
    </div>
  `).join('');
}

/* =============================================
   MODAL
   ============================================= */
function openModal(id) {
  const item = MENU.find(m => m.id === id);
  if (!item) return;
  currentProductId = id;
  document.getElementById('modalImg').src = item.img;
  document.getElementById('modalImg').alt = item.name;
  document.getElementById('modalName').textContent = item.name;
  document.getElementById('modalIngredients').textContent = '🧾 Tərkib: ' + item.ingredients;
  document.getElementById('modalPrice').textContent = item.price.toFixed(2) + ' ₼';
  document.getElementById('productModal').classList.add('open');
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  currentProductId = null;
}

function addToCartFromModal() {
  if (!currentProductId) return;
  addToCart(currentProductId);
  closeModal();
  showToast('Səbətə əlavə edildi ✓');
}

/* =============================================
   CART
   ============================================= */
function addToCart(id) {
  const item = MENU.find(m => m.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartBar();
  renderCartItems();
}

function removeFromCart(id) {
  const existing = cart.find(c => c.id === id);
  if (!existing) return;
  if (existing.qty > 1) {
    existing.qty--;
  } else {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartBar();
  renderCartItems();
}

function updateCartBar() {
  const bar = document.getElementById('cartBar');
  const countEl = document.getElementById('cartCount');
  const total = cart.reduce((s, c) => s + c.qty, 0);
  if (total > 0) {
    bar.style.display = 'flex';
    countEl.textContent = total + ' məhsul';
  } else {
    bar.style.display = 'none';
  }
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Hələ heç nə seçilməyib. <button class="link-btn" onclick="showPage(\'menu\')">Menyuya bax →</button></p>';
    totalEl.style.display = 'none';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} ₼</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="removeFromCart(${item.id})">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="addToCart(${item.id})">+</button>
      </div>
    </div>
  `).join('');

  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);
  totalEl.style.display = 'flex';
  totalEl.innerHTML = `<span class="cart-total-label">Cəm:</span><span class="cart-total-val">${totalPrice.toFixed(2)} ₼</span>`;
}

/* =============================================
   ORDER SUBMIT
   ============================================= */
function submitOrder(e) {
  e.preventDefault();
  const name    = document.getElementById('oName').value.trim();
  const phone   = document.getElementById('oPhone').value.trim();
  const address = document.getElementById('oAddress').value.trim();
  const note    = document.getElementById('oNote').value.trim();
  const extra   = document.getElementById('oExtra').value.trim();

  if (!name || !phone || !address) {
    showToast('Zəhmət olmasa bütün məcburi sahələri doldurun');
    return;
  }

  let msg = '🍽️ *YENİ SİFARİŞ*\n\n';
  msg += `👤 Ad: ${name}\n`;
  msg += `📞 Telefon: ${phone}\n`;
  msg += `📍 Ünvan: ${address}\n`;

  if (locationLink) {
    msg += `🗺️ Konum: ${locationLink}\n`;
  }

  if (cart.length > 0) {
    msg += '\n🛒 *Seçilən məhsullar:*\n';
    cart.forEach(item => {
      msg += `• ${item.name} x${item.qty} — ${(item.price * item.qty).toFixed(2)} ₼\n`;
    });
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    msg += `\n💰 *Cəm: ${total.toFixed(2)} ₼*\n`;
  }

  if (extra) {
    msg += `\n➕ Əlavə: ${extra}\n`;
  }
  if (note) {
    msg += `\n📝 Qeyd: ${note}\n`;
  }

  const waNumber = '994559406018';
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, '_blank');
}

/* =============================================
   RESERVATION SUBMIT
   ============================================= */
function submitReservation(e) {
  e.preventDefault();
  const name   = document.getElementById('rName').value.trim();
  const phone  = document.getElementById('rPhone').value.trim();
  const people = document.getElementById('rPeople').value.trim();
  const date   = document.getElementById('rDate').value;
  const note   = document.getElementById('rNote').value.trim();

  if (!name || !phone || !people || !date) {
    showToast('Zəhmət olmasa bütün məcburi sahələri doldurun');
    return;
  }

  const dateFormatted = new Date(date).toLocaleString('az-AZ', { dateStyle: 'long', timeStyle: 'short' });

  let msg = '🪑 *YENİ REZERVASİYA*\n\n';
  msg += `👤 Ad: ${name}\n`;
  msg += `📞 Telefon: ${phone}\n`;
  msg += `👥 Nəfər sayı: ${people}\n`;
  msg += `📅 Tarix/Vaxt: ${dateFormatted}\n`;
  if (note) msg += `📝 Qeyd: ${note}\n`;

  const waNumber = '994559406018';
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, '_blank');
}

/* =============================================
   LOCATION
   ============================================= */
function getLocation() {
  const status = document.getElementById('locationStatus');
  if (!navigator.geolocation) {
    status.textContent = 'Konum dəstəklənmir';
    return;
  }
  status.textContent = 'Konum alınır...';
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      locationLink = `https://maps.google.com/?q=${lat},${lng}`;
      status.textContent = '✓ Konum alındı';
      document.getElementById('oAddress').placeholder = `${lat}, ${lng}`;
    },
    err => {
      status.textContent = 'Konum alınamadı. Ünvanı əl ilə daxil edin.';
    },
    { timeout: 8000, maximumAge: 60000 }
  );
}

/* =============================================
   GALLERY
   ============================================= */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = GALLERY_IMGS.map((src, i) => `
    <div class="gallery-item" onclick="openLightbox(${i})">
      <img src="${src}" alt="Qalerya ${i+1}" loading="lazy" />
    </div>
  `).join('');
}

function openLightbox(index) {
  lbIndex = index;
  document.getElementById('lbImg').src = GALLERY_IMGS[index];
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + GALLERY_IMGS.length) % GALLERY_IMGS.length;
  document.getElementById('lbImg').src = GALLERY_IMGS[lbIndex];
}

/* Touch swipe for lightbox */
let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.getElementById('lightbox').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) lbNav(diff > 0 ? 1 : -1);
}, { passive: true });

/* =============================================
   FAQ
   ============================================= */
function renderFaq() {
  const list = document.getElementById('faqList');
  list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-q" onclick="toggleFaq(${i})">
        <span>${f.q}</span>
        <span class="arrow">▼</span>
      </button>
      <div class="faq-a">${f.a}</div>
    </div>
  `).join('');
}

function toggleFaq(i) {
  const item = document.getElementById('faq-' + i);
  item.classList.toggle('open');
}

/* =============================================
   WORKING HOURS STATUS
   ============================================= */
function checkOpenStatus() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon ... 6=Sat
  const hour = now.getHours() + now.getMinutes() / 60;

  let open = false;
  if (day >= 1 && day <= 5) open = hour >= 9 && hour < 22;       // Mon-Fri
  else if (day === 6)        open = hour >= 9 && hour < 23;       // Sat
  else if (day === 0)        open = hour >= 10 && hour < 23;      // Sun

  const el = document.getElementById('openStatus');
  if (el) {
    el.textContent = open ? '🟢 Açıqdır' : '🔴 Bağlıdır';
    el.closest('.hours-row').classList.toggle('open-badge', open);
    el.closest('.hours-row').classList.toggle('closed-badge', !open);
  }
}

/* =============================================
   TOAST
   ============================================= */
let toastTimeout;
function showToast(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderPopular();
  renderMenu('sweet');
  renderGallery();
  renderFaq();
  checkOpenStatus();
  renderCartItems();
});
