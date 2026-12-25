const PRODUCTS = [
  {
    id: 'amla-jasmine',
    name: 'Dabur Amla Jasmine Hair Oil',
    category: 'Haircare',
    rating: 2,
    image: 'assets/prod-amla-jasmine.jpg',
    hoverImage: 'assets/cat-haircare.jpg',
    sizes: [
      { label: '200 ml', price: 5.49 }
    ],
    soldOut: false
  },
  {
    id: 'amla-hair-oil',
    name: 'Dabur Amla Hair Oil',
    category: 'Haircare',
    rating: 5,
    image: 'assets/prod-amla-oil.jpg',
    hoverImage: 'assets/cat-haircare.jpg',
    sizes: [
      { label: '100 ml', price: 3.49 },
      { label: '200 ml', price: 5.29 },
      { label: '300 ml', price: 6.99 }
    ],
    soldOut: false
  },
  {
    id: 'amla-gold',
    name: 'Dabur Amla Gold Hair Oil',
    category: 'Haircare',
    rating: 5,
    image: 'assets/prod-amla-gold.jpg',
    hoverImage: 'assets/ing-nuts.jpg',
    sizes: [
      { label: '200 ml', price: 5.49 },
      { label: '300 ml', price: 7.49 }
    ],
    soldOut: false
  },
  {
    id: 'vatika-olive-soap',
    name: 'Vatika Natural Olive Soap',
    category: 'Skincare',
    rating: 5,
    image: 'assets/prod-olive-soap.jpg',
    hoverImage: 'assets/cat-skincare.jpg',
    sizes: [
      { label: '100 g', price: 2.99 }
    ],
    soldOut: true
  },
  {
    id: 'vatika-sandalwood-soap',
    name: 'Vatika Natural Sandalwood Soap',
    category: 'Skincare',
    rating: 2,
    image: 'assets/prod-sandalwood-soap.jpg',
    hoverImage: 'assets/ing-nuts.jpg',
    sizes: [
      { label: '100 g', price: 2.99 }
    ],
    soldOut: true
  },
  {
    id: 'dabur-red-paste',
    name: 'Dabur Red Ayurvedic Toothpaste',
    category: 'Oralcare',
    rating: 5,
    image: 'assets/cat-oralcare.jpg',
    hoverImage: 'assets/hover-oralcare-clove.jpg',
    sizes: [
      { label: '100 g', price: 2.49 },
      { label: '200 g', price: 3.99 }
    ],
    soldOut: false
  },
  {
    id: 'dabur-triphala',
    name: 'Dabur Triphala Herbal Capsules',
    category: 'Wellness',
    rating: 5,
    image: 'assets/cat-wellness.jpg',
    hoverImage: 'assets/ing-honey.jpg',
    sizes: [
      { label: '60 caps', price: 8.99 }
    ],
    soldOut: false
  },
  {
    id: 'dabur-sesame-oil',
    name: 'Dabur Pure Sesame Oil',
    category: 'Food',
    rating: 4,
    image: 'assets/cat-foods.jpg',
    hoverImage: 'assets/ing-lemons.jpg',
    sizes: [
      { label: '500 ml', price: 6.49 }
    ],
    soldOut: false
  }
];

const MILESTONES = [
  { year: 1884, text: 'We strongly believe in the ‘science of ayurveda’ enabling us to have the world’s largest herbal and natural product portfolio.', productImg: '', productName: '' },
  { year: 1896, text: 'Dr. S.K. Burman established Dabur’s first Ayurvedic manufacturing unit in Kolkata to bring affordable natural remedies to every home.', productImg: 'assets/prod-sandalwood-soap.jpg', productName: 'Sandalwood Natural Soap' },
  { year: 1920, text: 'Pioneered scientific standardization of classical Ayurvedic formulations with modern quality testing.', productImg: 'assets/cat-wellness.jpg', productName: 'Ayurvedic Wellness Formulations' },
  { year: 1940, text: 'Launched Dabur Amla Hair Oil, soon becoming an iconic household secret for strong, lustrous hair.', productImg: 'assets/prod-amla-oil.jpg', productName: 'Dabur Amla Hair Oil' },
  { year: 1956, text: 'Expanded research labs to bridge ancient Vedic botanicals with contemporary clinical validation.', productImg: 'assets/prod-amla-gold.jpg', productName: 'Dabur Amla Gold Hair Oil' },
  { year: 1972, text: 'Introduced Dabur Chyawanprash and herbal oral care across international communities.', productImg: 'assets/cat-oralcare.jpg', productName: 'Dabur Red Herbal Toothpaste' },
  { year: 1986, text: 'Built sustainable botanical farming partnerships with thousands of rural herbal cultivators.', productImg: 'assets/cat-foods.jpg', productName: 'Pure Botanical Sesame & Honey' },
  { year: 1998, text: 'Unveiled the Dabur leaf emblem symbolizing growth, purity, and harmony with nature.', productImg: 'assets/prod-amla-jasmine.jpg', productName: 'Amla Jasmine Hair Oil' },
  { year: 2006, text: 'Expanded Vatika Naturals across Europe and the UK for olive, almond, and sandalwood personal care.', productImg: 'assets/prod-olive-soap.jpg', productName: 'Olive & Herbal Skin Care' },
  { year: 2015, text: 'Surpassed 250+ Ayurvedic and natural wellness formulations trusted across 100+ countries.', productImg: 'assets/cat-haircare.jpg', productName: 'Botanical Haircare Range' },
  { year: 2022, text: 'Committed to 100% recyclable packaging and carbon-neutral herbal sourcing across our UK & global range.', productImg: 'assets/cat-skincare.jpg', productName: 'Sustainable Skincare Rituals' }
];

const STORIES = [
  {
    text: 'Such a nostalgic scent! My new favourite and go to oil. My hair has felt softer and stronger since I started using it. A small amount goes a long way. Would recommend.',
    author: 'Linassxo',
    date: '17 March 2023',
    img: 'assets/prod-amla-oil.jpg'
  },
  {
    text: 'Trialed and tested product for health and agility. Flavour can be tricky to like but once you do, it’s beneficial through the year, but mostly in winters (when the sunshine is limited)!',
    author: 'Ahmer Baqal',
    date: '18 December 2022',
    img: ''
  },
  {
    text: 'Excellent product. so good for the tummy. gets rid of all the bloating. safe, no worries about side effects as all herbal. Wonderful.',
    author: 'Omar Farooqi',
    date: '22 December 2017',
    img: ''
  },
  {
    text: 'Dabur Amla Gold transformed my dry, frizzy ends within two weeks of weekly scalp massages. Leaves my hair glossy without feeling heavy.',
    author: 'Priya Sharma',
    date: '04 November 2024',
    img: 'assets/prod-amla-gold.jpg'
  }
];

const state = {
  filter: 'All',
  selectedSizes: {},
  wishlist: new Set(JSON.parse(localStorage.getItem('dabur_wishlist') || '[]')),
  cart: JSON.parse(localStorage.getItem('dabur_cart') || '[]'),
  storyOffset: 0,
  milestoneIdx: 0,
  quizStep: 0,
  quizAnswers: []
};

function persistState() {
  localStorage.setItem('dabur_cart', JSON.stringify(state.cart));
  localStorage.setItem('dabur_wishlist', JSON.stringify([...state.wishlist]));
}

PRODUCTS.forEach((p) => {
  state.selectedSizes[p.id] = 0;
});

const productsGrid = document.getElementById('productsGrid');
const cartCountEl = document.getElementById('cartCount');
const wishlistCountEl = document.getElementById('wishlistCount');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2400);
}

/* Render Products */
function renderProducts() {
  const list = state.filter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === state.filter);

  productsGrid.innerHTML = list.map((p) => {
    const sizeIdx = state.selectedSizes[p.id] || 0;
    const activeSize = p.sizes[sizeIdx];
    const isWished = state.wishlist.has(p.id);

    return `
      <article class="product-card">
        <div class="product-card-top">
          <span class="rating-pill">${p.rating} <span>★</span></span>
          <button type="button" class="wish-toggle ${isWished ? 'active' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist for ${p.name}">
            ${isWished ? '♥' : '♡'}
          </button>
        </div>
        <div class="product-img-box">
          <img src="${p.image}" alt="${p.name}" class="product-img-primary" loading="lazy" />
          <img src="${p.hoverImage || p.image}" alt="${p.name} ingredients" class="product-img-hover" loading="lazy" />
        </div>
        <h3 class="product-title">${p.name}</h3>
        <div class="size-pills">
          ${p.sizes.map((s, idx) => `
            <button type="button" class="size-pill ${idx === sizeIdx ? 'active' : ''}" data-size-prod="${p.id}" data-size-idx="${idx}">${s.label}</button>
          `).join('')}
        </div>
        <div class="product-price">£. ${activeSize.price.toFixed(2)}</div>
        <button type="button" class="pill-btn ${p.soldOut ? 'sold-out' : 'btn-gold-outline'} product-cta" data-add-cart="${p.id}" ${p.soldOut ? 'disabled' : ''}>
          ${p.soldOut ? 'Sold out' : 'Add to cart'}
        </button>
      </article>
    `;
  }).join('');
}

productsGrid.addEventListener('click', (e) => {
  const sizeBtn = e.target.closest('[data-size-prod]');
  if (sizeBtn) {
    const id = sizeBtn.dataset.sizeProd;
    state.selectedSizes[id] = Number(sizeBtn.dataset.sizeIdx);
    renderProducts();
    return;
  }

  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      showToast('Removed from wishlist');
    } else {
      state.wishlist.add(id);
      showToast('Saved to wishlist');
    }
    updateWishlistUI();
    persistState();
    renderProducts();
    return;
  }

  const cartBtn = e.target.closest('[data-add-cart]');
  if (cartBtn) {
    addToCart(cartBtn.dataset.addCart, cartBtn);
  }
});

/* Filter Pills & Category Links */
function setFilter(cat) {
  state.filter = cat;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
  renderProducts();
}

document.getElementById('filterPills').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-pill');
  if (btn) setFilter(btn.dataset.filter);
});

document.querySelectorAll('.category-card').forEach((card) => {
  card.addEventListener('click', () => {
    setFilter(card.dataset.category);
    document.getElementById('popular').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('[data-filter-link]').forEach((link) => {
  link.addEventListener('click', () => {
    setFilter(link.dataset.filterLink);
  });
});

/* Cart Logic */
function flyToCartAnimation(triggerBtn, imageSrc, onDone) {
  const target = document.getElementById('cartOpenBtn');
  const card = triggerBtn ? triggerBtn.closest('.product-card') : null;
  const imgEl = card ? card.querySelector('.product-img-box img') : null;

  if (!target || !imgEl) {
    onDone();
    return;
  }

  const startRect = imgEl.getBoundingClientRect();
  const endRect = target.getBoundingClientRect();
  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;
  const endX = endRect.left + endRect.width / 2;
  const endY = endRect.top + endRect.height / 2;

  const clone = document.createElement('img');
  clone.src = imageSrc;
  clone.className = 'fly-thumb-clone';
  clone.style.left = `${startX}px`;
  clone.style.top = `${startY}px`;
  document.body.appendChild(clone);

  const duration = 1150;
  const startTime = performance.now();
  const ctrlX = (startX + endX) / 2;
  const ctrlY = Math.min(startY, endY) - 165;

  let lastSparkle = 0;
  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const inv = 1 - ease;
    const x = inv * inv * startX + 2 * inv * ease * ctrlX + ease * ease * endX;
    const y = inv * inv * startY + 2 * inv * ease * ctrlY + ease * ease * endY;
    const scale = 1 - 0.35 * ease;

    clone.style.left = `${x}px`;
    clone.style.top = `${y}px`;
    clone.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${ease * 10}deg)`;
    clone.style.opacity = t > 0.85 ? String(1 - (t - 0.85) * 4) : '1';

    if (now - lastSparkle > 75 && t < 0.92) {
      lastSparkle = now;
      const sp = document.createElement('span');
      sp.className = 'fly-sparkle';
      sp.style.left = `${x + (Math.random() - 0.5) * 14}px`;
      sp.style.top = `${y + (Math.random() - 0.5) * 14}px`;
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 750);
    }

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      clone.remove();
      target.classList.remove('cart-bounce');
      void target.offsetWidth;
      target.classList.add('cart-bounce');
      onDone();
    }
  }
  requestAnimationFrame(step);
}

function addToCart(productId, triggerBtn) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod || prod.soldOut) return;
  const sizeObj = prod.sizes[state.selectedSizes[productId] || 0];
  const key = `${prod.id}__${sizeObj.label}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: prod.id,
      name: prod.name,
      size: sizeObj.label,
      price: sizeObj.price,
      image: prod.image,
      qty: 1
    });
  }
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  if (triggerBtn) {
    triggerBtn.classList.add('in-cart-flash');
    triggerBtn.textContent = `✓ In Cart (${totalQty})`;
    setTimeout(() => {
      triggerBtn.classList.remove('in-cart-flash');
      triggerBtn.textContent = 'Add to cart';
    }, 1500);
  }
  flyToCartAnimation(triggerBtn, prod.image, () => {
    updateCartUI();
    persistState();
    showAddedPopup(prod.name, sizeObj.label, prod.image);
  });
}

function showAddedPopup(name, sizeLabel, image) {
  let pop = document.getElementById('addedPopup');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'addedPopup';
    pop.className = 'added-popup';
    document.body.appendChild(pop);
  }
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  pop.innerHTML = `
    <div class="added-popup-head">
      <span>✓ &nbsp; Item added to your cart</span>
      <button type="button" class="added-popup-close" aria-label="Close">✕</button>
    </div>
    <div class="added-popup-prod">
      <img src="${image}" alt="${name}" />
      <div>
        <h4>${name}</h4>
        <span>Size: ${sizeLabel}</span>
      </div>
    </div>
    <div class="added-popup-actions">
      <a href="cart.html" class="btn-basket-outline">View my Basket(${totalQty})</a>
      <a href="checkout.html" class="btn-checkout-forest">Check out</a>
      <button type="button" class="btn-continue-link">Continue shopping</button>
    </div>
  `;
  pop.hidden = false;
  pop.querySelector('.added-popup-close').onclick = () => { pop.hidden = true; };
  pop.querySelector('.btn-continue-link').onclick = () => { pop.hidden = true; };
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  cartCountEl.textContent = totalQty;
  document.getElementById('cartSubtotal').textContent = `£. ${subtotal.toFixed(2)}`;

  const progress = document.getElementById('shippingProgress');
  if (subtotal >= 20) {
    progress.textContent = 'You unlocked FREE UK shipping!';
  } else {
    progress.textContent = `Add £${(20 - subtotal).toFixed(2)} more for FREE shipping on orders over £20.`;
  }

  const container = document.getElementById('cartItemsContainer');
  if (!state.cart.length) {
    container.innerHTML = '<p style="color:#5a635d;">Your cart is currently empty. Explore our Ayurvedic hair oils and wellness essentials!</p>';
    return;
  }

  container.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <div style="font-weight:500;font-size:0.9rem;">${item.name}</div>
        <div style="font-size:0.78rem;color:#5a635d;">${item.size} · £. ${item.price.toFixed(2)}</div>
      </div>
      <div class="qty-controls">
        <button type="button" data-qty="${item.key}" data-delta="-1">−</button>
        <span>${item.qty}</span>
        <button type="button" data-qty="${item.key}" data-delta="1">+</button>
      </div>
    </div>
  `).join('');
}

document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-qty]');
  if (!btn) return;
  const item = state.cart.find((c) => c.key === btn.dataset.qty);
  if (!item) return;
  item.qty += Number(btn.dataset.delta);
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== item.key);
  }
  updateCartUI();
  persistState();
});

function openCart() {
  document.getElementById('drawerBackdrop').hidden = false;
  document.getElementById('cartDrawer').hidden = false;
}

function closeCart() {
  document.getElementById('drawerBackdrop').hidden = true;
  document.getElementById('cartDrawer').hidden = true;
}

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
document.getElementById('drawerBackdrop').addEventListener('click', closeCart);
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!state.cart.length) {
    showToast('Add a product before checking out');
    return;
  }
  state.cart = [];
  updateCartUI();
  persistState();
  closeCart();
  showToast('Order placed! Thank you for shopping with Dabur UK.');
});

/* Wishlist UI */
function updateWishlistUI() {
  const count = state.wishlist.size;
  wishlistCountEl.textContent = count;
  wishlistCountEl.hidden = count === 0;
  const body = document.getElementById('wishlistBody');
  if (!count) {
    body.innerHTML = '<p style="color:#5a635d;">No saved items yet. Click the heart icon on any product to save it.</p>';
    return;
  }
  body.innerHTML = [...state.wishlist].map((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div style="font-weight:500;">${p.name}</div>
          <div style="font-size:0.8rem;color:#5a635d;">£. ${p.sizes[0].price.toFixed(2)}</div>
        </div>
        <button type="button" class="pill-btn btn-gold-outline" onclick="addToCart('${p.id}')">Add</button>
      </div>
    `;
  }).join('');
}

/* Search Bar */
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchResults.hidden = true;
    return;
  }
  const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if (!matches.length) {
    searchResults.innerHTML = '<div style="padding:0.6rem;color:#5a635d;font-size:0.86rem;">No products found.</div>';
  } else {
    searchResults.innerHTML = matches.map((p) => `
      <div class="search-result-item" data-search-pick="${p.category}">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div style="font-weight:500;font-size:0.88rem;">${p.name}</div>
          <div style="font-size:0.76rem;color:#5a635d;">${p.category} · £. ${p.sizes[0].price.toFixed(2)}</div>
        </div>
      </div>
    `).join('');
  }
  searchResults.hidden = false;
});

searchResults.addEventListener('click', (e) => {
  const item = e.target.closest('[data-search-pick]');
  if (item) {
    setFilter(item.dataset.searchPick);
    searchResults.hidden = true;
    document.getElementById('popular').scrollIntoView({ behavior: 'smooth' });
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrapper')) searchResults.hidden = true;
});

/* Heritage Interactive Arc */
const arcDotsGroup = document.getElementById('arcDots');
const dragHandleWrap = document.getElementById('dragHandleWrap');
const heritageYearEl = document.getElementById('heritageYear');
const heritageCopyEl = document.getElementById('heritageCopy');

function getArcPoint(idx) {
  const total = MILESTONES.length - 1;
  const angle = Math.PI - (idx / total) * Math.PI; // PI (left 1884) -> 0 (right 2022)
  const cx = 350;
  const cy = 340;
  const r = 280;
  return {
    x: cx + r * Math.cos(angle),
    y: cy - r * Math.sin(angle)
  };
}

function renderArc() {
  arcDotsGroup.innerHTML = MILESTONES.map((m, idx) => {
    const pt = getArcPoint(idx);
    return `<circle cx="${pt.x}" cy="${pt.y}" r="${idx === state.milestoneIdx ? 6 : 4.5}" class="arc-dot ${idx === state.milestoneIdx ? 'active' : ''}" data-milestone="${idx}" />`;
  }).join('');

  const active = MILESTONES[state.milestoneIdx];
  const activePt = getArcPoint(state.milestoneIdx);
  dragHandleWrap.style.left = `${(activePt.x / 700) * 100}%`;
  dragHandleWrap.style.top = `${(activePt.y / 370) * 100}%`;
  dragHandleWrap.setAttribute('aria-valuenow', active.year);
  heritageYearEl.textContent = active.year;
  heritageCopyEl.textContent = active.text;

  const treeSvg = document.getElementById('heritageTreeSvg');
  const prodStage = document.getElementById('heritageProductStage');
  const prodImg = document.getElementById('heritageProductImg');
  const prodLabel = document.getElementById('heritageProductLabel');
  const dragKnob = document.getElementById('dragKnob');
  const dragTreeSvg = document.getElementById('dragTreeSvg');
  const dragKnobImg = document.getElementById('dragKnobImg');

  if (active.productImg) {
    treeSvg.style.display = 'none';
    prodImg.src = active.productImg;
    prodImg.alt = active.productName;
    prodLabel.textContent = active.productName;
    prodStage.hidden = false;
    prodStage.style.animation = 'none';
    void prodStage.offsetWidth;
    prodStage.style.animation = '';
    dragKnob.classList.add('has-product');
    dragTreeSvg.style.display = 'none';
    dragKnobImg.src = active.productImg;
    dragKnobImg.hidden = false;
  } else {
    treeSvg.style.display = '';
    prodStage.hidden = true;
    dragKnob.classList.remove('has-product');
    dragTreeSvg.style.display = '';
    dragKnobImg.hidden = true;
  }
}

arcDotsGroup.addEventListener('click', (e) => {
  const dot = e.target.closest('[data-milestone]');
  if (dot) {
    state.milestoneIdx = Number(dot.dataset.milestone);
    renderArc();
  }
});

let isDraggingArc = false;
dragHandleWrap.addEventListener('pointerdown', () => { isDraggingArc = true; });
window.addEventListener('pointerup', () => { isDraggingArc = false; });
window.addEventListener('pointermove', (e) => {
  if (!isDraggingArc) return;
  const rect = document.getElementById('arcStage').getBoundingClientRect();
  const relX = ((e.clientX - rect.left) / rect.width) * 700 - 350;
  const relY = 340 - ((e.clientY - rect.top) / rect.height) * 370;
  let angle = Math.atan2(Math.max(0, relY), relX);
  angle = Math.min(Math.PI, Math.max(0, angle));
  const idx = Math.round(((Math.PI - angle) / Math.PI) * (MILESTONES.length - 1));
  if (idx !== state.milestoneIdx) {
    state.milestoneIdx = idx;
    renderArc();
  }
});

dragHandleWrap.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
    e.preventDefault();
    state.milestoneIdx = Math.min(MILESTONES.length - 1, state.milestoneIdx + 1);
    renderArc();
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
    e.preventDefault();
    state.milestoneIdx = Math.max(0, state.milestoneIdx - 1);
    renderArc();
  }
});

document.getElementById('heritageLearnMoreBtn').addEventListener('click', () => {
  state.milestoneIdx = (state.milestoneIdx + 1) % MILESTONES.length;
  renderArc();
});

/* Testimonials Carousel */
function renderStories() {
  const grid = document.getElementById('storiesGrid');
  const visible = [];
  for (let i = 0; i < 3; i++) {
    visible.push(STORIES[(state.storyOffset + i) % STORIES.length]);
  }
  grid.innerHTML = visible.map((s) => `
    <article class="story-card">
      <span class="story-quote-mark">“</span>
      <p class="story-text">${s.text}</p>
      <div class="story-footer">
        <div>
          <div class="story-author">${s.author}</div>
          <div class="story-date">${s.date}</div>
        </div>
        <div class="story-thumb">
          ${s.img ? `<img src="${s.img}" alt="Reviewed product" />` : `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#c8ccc9" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`}
        </div>
      </div>
    </article>
  `).join('');
}

document.getElementById('storiesPrev').addEventListener('click', () => {
  state.storyOffset = (state.storyOffset - 1 + STORIES.length) % STORIES.length;
  renderStories();
});
document.getElementById('storiesNext').addEventListener('click', () => {
  state.storyOffset = (state.storyOffset + 1) % STORIES.length;
  renderStories();
});

/* Modals */
const modalBackdrop = document.getElementById('modalBackdrop');
function openModal(id) {
  modalBackdrop.hidden = false;
  document.getElementById(id).hidden = false;
}
function closeAllModals() {
  modalBackdrop.hidden = true;
  document.querySelectorAll('.modal-dialog').forEach((m) => { m.hidden = true; });
}

modalBackdrop.addEventListener('click', closeAllModals);
document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeAllModals));

document.getElementById('wishlistOpenBtn').addEventListener('click', () => { window.location.href = 'wishlist.html'; });
document.getElementById('ingredientsModalBtn').addEventListener('click', () => openModal('ingredientsModal'));
document.getElementById('loginOpenBtn').addEventListener('click', () => {
  window.location.href = localStorage.getItem('dabur_user') ? 'account.html' : 'login.html';
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  document.getElementById('loginBtnLabel').textContent = email.split('@')[0];
  closeAllModals();
  showToast('Signed in successfully');
});

/* Interactive Hair & Wellness Quiz */
const QUIZ_QUESTIONS = [
  {
    q: 'What is your primary hair or wellness goal?',
    options: [
      { label: 'Deeply nourish dry, frizzy hair', rec: 'amla-gold' },
      { label: 'Strengthen roots & reduce hair fall', rec: 'amla-hair-oil' },
      { label: 'Daily digestive & herbal immunity support', rec: 'dabur-triphala' },
      { label: 'Fresh herbal oral care', rec: 'dabur-red-paste' }
    ]
  }
];

function renderQuiz() {
  const body = document.getElementById('quizBody');
  const q = QUIZ_QUESTIONS[0];
  body.innerHTML = `
    <p style="font-weight:500;margin-top:0;">${q.q}</p>
    ${q.options.map((opt) => `
      <button type="button" class="quiz-option" data-quiz-rec="${opt.rec}">${opt.label}</button>
    `).join('')}
  `;
}

document.getElementById('openQuizBtn').addEventListener('click', () => {
  renderQuiz();
  openModal('quizModal');
});

document.getElementById('quizBody').addEventListener('click', (e) => {
  const opt = e.target.closest('[data-quiz-rec]');
  if (!opt) return;
  const prod = PRODUCTS.find((p) => p.id === opt.dataset.quizRec);
  document.getElementById('quizBody').innerHTML = `
    <div style="text-align:center;">
      <img src="${prod.image}" alt="${prod.name}" style="height:150px;margin:0 auto 1rem;object-fit:contain;" />
      <h4 style="margin:0 0 0.4rem;color:var(--forest-900);">Recommended: ${prod.name}</h4>
      <p style="color:#5a635d;font-size:0.9rem;">Formulated with pure Ayurvedic botanicals · £. ${prod.sizes[0].price.toFixed(2)}</p>
      <button type="button" class="pill-btn btn-gold" onclick="addToCart('${prod.id}'); closeAllModals();">Add to Cart</button>
    </div>
  `;
});

/* Newsletter & Chat */
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('newsletterName').value.trim();
  const fb = document.getElementById('newsletterFeedback');
  fb.textContent = `Welcome, ${name}! You're subscribed for Ayurvedic wellness updates.`;
  fb.hidden = false;
  e.target.reset();
});

const chatPopover = document.getElementById('chatPopover');
document.getElementById('chatFab').addEventListener('click', () => {
  chatPopover.hidden = !chatPopover.hidden;
});
document.getElementById('chatCloseBtn').addEventListener('click', () => {
  chatPopover.hidden = true;
});
document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  const box = document.getElementById('chatMessages');
  box.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  input.value = '';
  setTimeout(() => {
    box.innerHTML += `<div class="chat-msg bot">For dry hair, we recommend massaging Dabur Amla Gold Hair Oil twice a week. Orders over £20 ship free!</div>`;
    box.scrollTop = box.scrollHeight;
  }, 350);
});

renderProducts();
renderArc();
renderStories();
updateCartUI();
updateWishlistUI();

/* Quiz Section Slide-From-Right & Auto-Rotating Image */
(function initQuizSectionMotion() {
  const quizSection = document.getElementById('quiz-section');
  if (!quizSection) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        quizSection.classList.add('in-view');
      }
    });
  }, { threshold: 0.15 });
  obs.observe(quizSection);

  const slides = quizSection.querySelectorAll('.quiz-image-wrap img.quiz-slide');
  if (slides.length < 2) return;
  let idx = 0;
  setInterval(() => {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 4200);
})();

/* Heritage Bowl Scroll-Driven Slow Inertial Skating Glide (Bottom -> Top Center) */
(function initLegacyBowlMotion() {
  const heritage = document.getElementById('heritage');
  const bowl = document.getElementById('legacyBowlWrap');
  if (!heritage || !bowl) return;

  let curT = 0;
  let targetT = 0;
  let rafId = 0;

  function computeTarget() {
    const rect = heritage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const startY = vh * 0.78;
    const endY = vh * 0.14;
    const raw = (startY - rect.top) / (startY - endY);
    targetT = Math.max(0, Math.min(1, raw));
  }

  function tick() {
    rafId = 0;
    const diff = targetT - curT;
    if (Math.abs(diff) < 0.0008) {
      curT = targetT;
    } else {
      curT += diff * 0.045;
      rafId = requestAnimationFrame(tick);
    }

    const eased = 1 - Math.pow(1 - curT, 3);
    const ty = (1 - eased) * 420;
    const tx = Math.sin(eased * Math.PI) * 65 - (1 - eased) * 75;
    const rot = Math.sin(eased * Math.PI) * 5 - (1 - eased) * 10;
    const scale = 0.76 + eased * 0.24;
    const op = Math.min(1, curT * 2.5);

    bowl.style.setProperty('--bowl-tx', `${tx.toFixed(1)}px`);
    bowl.style.setProperty('--bowl-ty', `${ty.toFixed(1)}px`);
    bowl.style.setProperty('--bowl-rot', `${rot.toFixed(2)}deg`);
    bowl.style.setProperty('--bowl-scale', scale.toFixed(3));
    bowl.style.setProperty('--bowl-op', op.toFixed(3));
  }

  function onScrollBowl() {
    computeTarget();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', onScrollBowl, { passive: true });
  window.addEventListener('resize', onScrollBowl, { passive: true });
  computeTarget();
  curT = targetT;
  tick();
})();

/* Mobile & Tablet Navigation Drawer */
(function initMobileNav() {
  const headerTop = document.querySelector('.header-top');
  const mainNav = document.querySelector('.main-nav');
  if (!headerTop || !mainNav || headerTop.querySelector('.mobile-menu-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mobile-menu-btn';
  btn.setAttribute('aria-label', 'Toggle navigation menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  headerTop.appendChild(btn);

  btn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('mobile-open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('.has-dropdown > a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        link.parentElement.classList.toggle('dropdown-open');
      }
    });
  });
})();
