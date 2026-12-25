const COLLECTION_META = {
  'hair-oil': {
    title: 'Hair Oil',
    headline: 'Your hair is now in\ngood hands!',
    subtext: 'Keep your hair healthy and shiny forever',
    video: 'assets/hair-oil-hero.mp4'
  },
  'shampoo': {
    title: 'Shampoo',
    headline: 'Gentle herbal cleansing\nfor every strand',
    subtext: 'Nourish your scalp and lock in natural shine',
    video: 'assets/shampoo-hero.mp4'
  },
  'conditioner': {
    title: 'Conditioner',
    headline: 'Silky softness powered\nby botanicals',
    subtext: 'Detangle, smooth frizz, and restore moisture',
    video: 'assets/conditioner-hero.mp4'
  },
  'hair-mask': {
    title: 'Hair Mask',
    headline: 'Deep weekly repair\nfrom root to tip',
    subtext: 'Intensive Ayurvedic nourishment for dry hair',
    video: 'assets/hair-mask-hero.mp4'
  },
  'hair-cream': {
    title: 'Hair Cream',
    headline: 'Effortless daily\ncontrol & glow',
    subtext: 'Lightweight herbal styling with lasting hydration',
    video: 'assets/hair-cream-hero.mp4'
  },
  'hair-color': {
    title: 'Hair Color',
    headline: 'Rich, natural colour\nwith henna care',
    subtext: 'Ammonia-free botanical shades that condition',
    video: 'assets/hair-color-hero.mp4',
    navGroup: 'haircare',
    brands: [
      { name: 'Vatika Naturals', count: 6 }
    ]
  },
  'oral-care': {
    title: 'Oral Care',
    headline: 'Sparkle with\nhealthy teeth!',
    subtext: 'Strengthen your teeth every day.',
    navGroup: 'oral-care',
    heroImg: 'assets/cat-oralcare.jpg',
    heroBg: 'radial-gradient(circle at 70% 45%, #5b4331 0%, #2a1d14 65%, #160f0a 100%)',
    brands: [
      { name: 'Dabur', count: 16 }
    ]
  },
  'skin-care': {
    title: 'Skin Care',
    headline: 'Let your skin\nglow with health!',
    subtext: 'Take care of your skin in the healthiest way.',
    navGroup: 'skin-care',
    heroImg: 'assets/cat-skincare.jpg',
    lightHero: true,
    brands: [
      { name: 'Vatika Naturals', count: 9 }
    ]
  },
  'wellness': {
    title: 'Wellness',
    headline: 'The choice of\ngrowth & change',
    subtext: 'Make the right choice for health',
    navGroup: 'wellness',
    heroImg: 'assets/cat-wellness.jpg',
    heroBg: 'radial-gradient(circle at 70% 45%, #3b5e2e 0%, #172e13 65%, #091708 100%)',
    brands: [
      { name: 'Dabur', count: 3 }
    ]
  },
  'foods': {
    title: 'Foods',
    headline: 'Eat well,\nstay well.',
    subtext: 'Embrace a lifestyle with the right nourishment.',
    navGroup: 'foods',
    heroImg: 'assets/cat-foods.jpg',
    heroBg: 'radial-gradient(circle at 70% 45%, #3c542b 0%, #192612 65%, #0c1409 100%)',
    brands: [
      { name: 'Dabur', count: 1 }
    ]
  },
  'shop-all': {
    title: 'Shop all',
    headline: 'Shine with the\ngoodness of nature',
    subtext: 'Explore our complete Ayurvedic haircare, oralcare, skincare, wellness & foods range',
    navGroup: 'shop-all',
    heroImg: 'assets/cat-haircare.jpg',
    lightHero: true,
    brands: [
      { name: 'Dabur', count: 20 },
      { name: 'Dabur Amla', count: 7 },
      { name: 'Dabur Amla Kids', count: 3 },
      { name: 'Vatika Naturals', count: 72 },
      { name: 'Vatika Naturals Curls', count: 6 }
    ]
  }
};

function makeBottleSvg(color, accent, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 260">
    <rect width="220" height="260" fill="#ffffff"/>
    <ellipse cx="110" cy="236" rx="48" ry="8" fill="rgba(0,0,0,0.08)"/>
    <rect x="92" y="24" width="36" height="26" rx="5" fill="${accent}"/>
    <path d="M72,72 C72,56 88,50 110,50 C132,50 148,56 148,72 L152,222 C152,230 144,234 110,234 C76,234 68,230 68,222 Z" fill="${color}"/>
    <rect x="78" y="96" width="64" height="92" rx="10" fill="#ffffff" opacity="0.92"/>
    <text x="110" y="136" text-anchor="middle" fill="${color}" font-family="Georgia,serif" font-weight="bold" font-size="14">Vatika</text>
    <text x="110" y="158" text-anchor="middle" fill="#333333" font-family="sans-serif" font-size="10">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const CATALOG = [
  // Hair Oil (page 1 & 2)
  { id: 'vatika-coconut', type: 'hair-oil', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika - Enriched Coconut Hair Oil', rating: 1, image: 'assets/cat-haircare.jpg', sizes: [{ label: '150 ml', price: 4.99 }, { label: '300 ml', price: 7.49 }] },
  { id: 'amla-gold', type: 'hair-oil', brand: 'Dabur Amla', concern: 'Dry & Frizzy', name: 'Dabur Amla Gold Hair Oil', rating: 5, image: 'assets/prod-amla-gold.jpg', sizes: [{ label: '200 ml', price: 5.49 }, { label: '300 ml', price: 7.49 }] },
  { id: 'amla-oil', type: 'hair-oil', brand: 'Dabur Amla', concern: 'Hair Fall', name: 'Dabur Amla Hair Oil', rating: 5, image: 'assets/prod-amla-oil.jpg', sizes: [{ label: '100 ml', price: 3.49 }, { label: '200 ml', price: 5.29 }, { label: '300 ml', price: 6.99 }] },
  { id: 'vatika-castor', type: 'hair-oil', brand: 'Vatika Naturals', concern: 'Hair Fall', name: 'Vatika Naturals Multivitamin Castor Hair Oil', rating: 4, image: 'assets/ing-castor.jpg', sizes: [{ label: '200 ml', price: 5.99 }] },
  { id: 'vatika-cactus', type: 'hair-oil', brand: 'Vatika Naturals', concern: 'Hair Fall', name: 'Vatika Naturals Multivitamin Cactus Hair Oil', rating: 5, image: 'assets/ing-aloe.jpg', sizes: [{ label: '200 ml', price: 5.99 }] },
  { id: 'vatika-garlic', type: 'hair-oil', brand: 'Vatika Naturals', concern: 'Scalp Care', name: 'Vatika Naturals Multivitamin Garlic Hair Oil', rating: 2, image: 'assets/prod-amla-jasmine.jpg', sizes: [{ label: '200 ml', price: 5.99 }] },
  { id: 'amla-jasmine', type: 'hair-oil', brand: 'Dabur Amla', concern: 'Damage Repair', name: 'Dabur Amla Jasmine Hair Oil', rating: 3, image: 'assets/prod-amla-jasmine.jpg', sizes: [{ label: '200 ml', price: 5.49 }] },
  { id: 'amla-kids', type: 'hair-oil', brand: 'Dabur Amla Kids', concern: 'Dry & Frizzy', name: 'Dabur Amla Kids Nourishing Hair Oil', rating: 5, image: 'assets/prod-amla-gold.jpg', sizes: [{ label: '200 ml', price: 4.99 }] },
  { id: 'vatika-curls-oil', type: 'hair-oil', brand: 'Vatika Naturals Curls', concern: 'Dry & Frizzy', name: 'Vatika Naturals Curls Argan & Shea Oil', rating: 5, image: 'assets/cat-haircare.jpg', sizes: [{ label: '200 ml', price: 6.49 }] },

  // Shampoo
  { id: 'vatika-blackseed-shampoo', type: 'shampoo', brand: 'Vatika Naturals', concern: 'Hair Fall', name: 'Vatika Black Seed Strong & Shine Shampoo', rating: 5, image: 'assets/prod-amla-oil.jpg', sizes: [{ label: '200 ml', price: 3.99 }, { label: '400 ml', price: 6.49 }] },
  { id: 'vatika-garlic-shampoo', type: 'shampoo', brand: 'Vatika Naturals', concern: 'Hair Fall', name: 'Vatika Garlic Repair & Restore Shampoo', rating: 4, image: 'assets/cat-haircare.jpg', sizes: [{ label: '400 ml', price: 6.49 }] },
  { id: 'vatika-curls-shampoo', type: 'shampoo', brand: 'Vatika Naturals Curls', concern: 'Dry & Frizzy', name: 'Vatika Curls Defining Moisture Shampoo', rating: 5, image: 'assets/prod-amla-gold.jpg', sizes: [{ label: '400 ml', price: 6.99 }] },

  // Conditioner
  { id: 'vatika-olive-cond', type: 'conditioner', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika Olive & Almond Smooth Conditioner', rating: 5, image: 'assets/cat-skincare.jpg', sizes: [{ label: '200 ml', price: 3.99 }, { label: '400 ml', price: 6.29 }] },
  { id: 'vatika-curls-cond', type: 'conditioner', brand: 'Vatika Naturals Curls', concern: 'Dry & Frizzy', name: 'Vatika Naturals Curls Detangling Conditioner', rating: 5, image: 'assets/prod-amla-jasmine.jpg', sizes: [{ label: '400 ml', price: 6.99 }] },

  // Hair Mask
  { id: 'vatika-eggnutrition-mask', type: 'hair-mask', brand: 'Vatika Naturals', concern: 'Damage Repair', name: 'Vatika Intensive Nourishment Hair Mask', rating: 5, image: 'assets/cat-haircare.jpg', sizes: [{ label: '500 g', price: 7.99 }] },
  { id: 'vatika-garlic-mask', type: 'hair-mask', brand: 'Vatika Naturals', concern: 'Hair Fall', name: 'Vatika Garlic Deep Conditioning Mask', rating: 4, image: 'assets/ing-honey.jpg', sizes: [{ label: '500 g', price: 7.99 }] },

  // Hair Cream
  { id: 'vatika-olive-cream', type: 'hair-cream', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika Naturals Styling Hair Cream', rating: 5, image: 'assets/cat-skincare.jpg', sizes: [{ label: '140 ml', price: 3.79 }, { label: '210 ml', price: 4.99 }] },
  { id: 'vatika-curls-cream', type: 'hair-cream', brand: 'Vatika Naturals Curls', concern: 'Dry & Frizzy', name: 'Vatika Curls Leave-In Defining Cream', rating: 5, image: 'assets/ing-nuts.jpg', sizes: [{ label: '210 ml', price: 5.49 }] },

  // Hair Color
  { id: 'vatika-henna-black', type: 'hair-color', brand: 'Vatika Naturals', concern: 'Damage Repair', name: 'Vatika Henna Natural Black Hair Color', rating: 5, image: 'assets/prod-amla-oil.jpg', sizes: [{ label: '60 g', price: 4.49 }] },
  { id: 'vatika-henna-brown', type: 'hair-color', brand: 'Vatika Naturals', concern: 'Damage Repair', name: 'Vatika Henna Dark Brown Hair Color', rating: 4, image: 'assets/prod-sandalwood-soap.jpg', sizes: [{ label: '60 g', price: 4.49 }] },

  // Oral Care
  { id: 'dabur-miswak', type: 'oral-care', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Miswak ToothPaste', rating: 16, image: 'assets/cat-oralcare.jpg', sizes: [{ label: '50g + 25g Free', price: 2.99 }, { label: '100 ml', price: 3.99 }, { label: '120g + 50g Free', price: 4.99 }] },
  { id: 'dabur-ayurvedic-paste', type: 'oral-care', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Ayurvedic Tooth Paste', rating: 4, image: 'assets/cat-oralcare.jpg', sizes: [{ label: '100 ml', price: 4.49 }] },
  { id: 'dabur-promise', type: 'oral-care', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Promise Toothpaste with Clove', rating: 5, image: 'assets/cat-oralcare.jpg', sizes: [{ label: '100 ml', price: 2.49 }] },
  { id: 'dabur-red-oral', type: 'oral-care', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Red Ayurvedic Toothpaste', rating: 5, image: 'assets/cat-oralcare.jpg', sizes: [{ label: '100 g', price: 2.49 }, { label: '200 g', price: 3.99 }] },

  // Skin Care
  { id: 'vatika-blackseed-soap', type: 'skin-care', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika Natural Blackseed Soap', rating: 5, image: 'assets/prod-olive-soap.jpg', sizes: [{ label: '100 g', price: 2.99 }], soldOut: true },
  { id: 'vatika-almond-soap', type: 'skin-care', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika Natural Almond Soap', rating: 5, image: 'assets/prod-sandalwood-soap.jpg', sizes: [{ label: '100 g', price: 2.99 }], soldOut: true },
  { id: 'vatika-neem-soap', type: 'skin-care', brand: 'Vatika Naturals', concern: 'Scalp Care', name: 'Vatika Natural Neem Soap', rating: 2, image: 'assets/prod-olive-soap.jpg', sizes: [{ label: '100 g', price: 2.99 }], soldOut: true },
  { id: 'vatika-olive-skin', type: 'skin-care', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika Natural Olive Soap', rating: 5, image: 'assets/prod-olive-soap.jpg', sizes: [{ label: '100 g', price: 2.99 }], soldOut: true },
  { id: 'vatika-sandalwood-skin', type: 'skin-care', brand: 'Vatika Naturals', concern: 'Dry & Frizzy', name: 'Vatika Natural Sandalwood Soap', rating: 2, image: 'assets/prod-sandalwood-soap.jpg', sizes: [{ label: '100 g', price: 2.99 }], soldOut: true },

  // Wellness
  { id: 'honitus-ginger', type: 'wellness', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Honitus Herbal Lozenges Ginger', rating: 5, image: 'assets/cat-wellness.jpg', sizes: [{ label: '24 Lozenges', price: 4.99 }] },
  { id: 'honitus-honey', type: 'wellness', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Honitus Herbal Lozenges Honey', rating: 5, image: 'assets/ing-honey.jpg', sizes: [{ label: '24 Lozenges', price: 4.99 }] },
  { id: 'honitus-orange', type: 'wellness', brand: 'Dabur', concern: 'Scalp Care', name: 'Dabur Honitus Herbal Lozenges Orange', rating: 5, image: 'assets/ing-lemons.jpg', sizes: [{ label: '24 Lozenges', price: 4.99 }] },

  // Foods
  { id: 'dabur-sesame-foods', type: 'foods', brand: 'Dabur', concern: 'Damage Repair', name: 'Dabur Sesame Oil', rating: 5, image: 'assets/cat-foods.jpg', sizes: [{ label: '500 ml', price: 5.49 }], soldOut: true }
];

const BLOGS = [
  {
    tag: 'Hair Care',
    date: '08 AUG 2025',
    title: 'Why Rosemary is the Haircare Hero You Never Knew You Needed',
    excerpt: 'Frizz. Breakage. Dullness. Hair fall. We’ve all been there — standing in front of the mirror, wondering wher...',
    image: 'assets/cat-haircare.jpg',
    fullText: 'Rosemary has become a beloved botanical in modern haircare thanks to its ability to invigorate the scalp, support circulation around hair follicles, and pair seamlessly with Amla and Coconut oils for glossy, resilient strands.'
  },
  {
    tag: 'Ayurveda',
    date: '28 MAR 2023',
    title: 'Benefits of fasting on the immune system',
    excerpt: 'What is immunity? Immunity is the state of being immune from or insusceptible to a disease or the like. It i...',
    image: 'assets/cat-skincare.jpg',
    fullText: 'In Ayurveda, mindful fasting (Langhana) gives digestive fire (Agni) a restorative pause, helping clear metabolic buildup while supporting balanced immunity and seasonal vitality.'
  },
  {
    tag: 'Hair Care',
    date: '28 MAR 2023',
    title: 'Benefits of Honey on Hair: Tips Tricks and Hacks',
    excerpt: 'Yes, when one thinks of honey, they think of a viscous liquid that oozes taste and is a perfect substitute ...',
    image: 'assets/ing-honey.jpg',
    fullText: 'Raw honey acts as a natural humectant, drawing moisture into parched hair shafts while smoothing cuticles. Blend a teaspoon with warm Vatika Coconut Oil for a 20-minute pre-wash shine mask.'
  },
  {
    tag: 'Hair Care',
    date: '14 JAN 2025',
    title: 'Weekly Oiling Rituals: Champi for Stress & Shine',
    excerpt: 'A gentle 10-minute warm oil scalp massage before bed nourishes roots and calms the nervous system...',
    image: 'assets/hero-hair.jpg',
    fullText: 'Warm a small amount of Dabur Amla Gold Hair Oil between your palms and massage in circular motions from the crown to the nape to boost micro-circulation and seal split ends.'
  }
];

const params = new URLSearchParams(window.location.search);
const initialType = COLLECTION_META[params.get('type')] ? params.get('type') : 'hair-oil';

const state = {
  type: initialType,
  brands: new Set(),
  concerns: new Set(),
  sort: 'featured',
  page: 1,
  perPage: 6,
  selectedSizes: {},
  wishlist: new Set(JSON.parse(localStorage.getItem('dabur_wishlist') || '[]')),
  cart: JSON.parse(localStorage.getItem('dabur_cart') || '[]'),
  blogOffset: 0
};

CATALOG.forEach((p) => { state.selectedSizes[p.id] = 0; });

function persistState() {
  localStorage.setItem('dabur_cart', JSON.stringify(state.cart));
  localStorage.setItem('dabur_wishlist', JSON.stringify([...state.wishlist]));
}

const toastEl = document.getElementById('toast');
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2400);
}

/* Header & Hero Meta */
function applyCollectionMeta() {
  const meta = COLLECTION_META[state.type];
  document.title = `${meta.title} | Dabur UK`;
  document.getElementById('breadcrumbCategory').textContent = meta.title;
  document.getElementById('catalogTitle').textContent = meta.title;
  document.getElementById('heroHeadline').innerHTML = meta.headline.replace('\n', '<br />');
  document.getElementById('heroSubtext').textContent = meta.subtext;

  const heroSection = document.querySelector('.collection-hero');
  heroSection.classList.toggle('hero-light', Boolean(meta.lightHero));
  heroSection.style.background = meta.heroBg || '';

  const heroVideo = document.getElementById('collectionHeroVideo');
  const heroImg = document.getElementById('collectionHeroImg');
  if (meta.video) {
    heroVideo.src = meta.video;
    heroVideo.hidden = false;
    heroImg.hidden = true;
    heroVideo.load();
    heroVideo.play().catch(() => {});
  } else {
    heroVideo.hidden = true;
    heroImg.src = meta.heroImg || 'assets/hero-hair.jpg';
    heroImg.hidden = false;
  }

  const activeGroup = meta.navGroup || 'haircare';
  document.querySelectorAll('[data-nav-group]').forEach((el) => {
    el.classList.toggle('nav-active-underline', el.dataset.navGroup === activeGroup);
  });

  document.querySelectorAll('.haircare-dropdown a').forEach((a) => {
    a.classList.toggle('active-sub', a.dataset.sub === state.type);
  });
  document.querySelectorAll('[data-cat-link]').forEach((a) => {
    a.classList.toggle('active', a.dataset.catLink === state.type);
  });

  const defaultBrands = [
    { name: 'Dabur Amla', count: 7 },
    { name: 'Dabur Amla Kids', count: 2 },
    { name: 'Vatika Naturals', count: 18 },
    { name: 'Vatika Naturals Curls', count: 6 }
  ];
  const brandList = meta.brands || defaultBrands;
  document.getElementById('acc-brands').innerHTML = brandList.map((b) => `
    <label class="filter-checkbox"><input type="checkbox" value="${b.name}" class="brand-check" /> ${b.name} (${b.count})</label>
  `).join('');
}

/* Render Filtered + Sorted + Paginated Products */
const collectionGrid = document.getElementById('collectionGrid');
const paginationEl = document.getElementById('pagination');

function getHoverImage(p) {
  const map = {
    'vatika-coconut': 'assets/cat-skincare.jpg',
    'amla-gold': 'assets/ing-nuts.jpg',
    'amla-oil': 'assets/cat-haircare.jpg',
    'vatika-castor': 'assets/ing-castor.jpg',
    'vatika-cactus': 'assets/ing-aloe.jpg',
    'vatika-garlic': 'assets/cat-haircare.jpg',
    'amla-jasmine': 'assets/cat-haircare.jpg',
    'amla-kids': 'assets/ing-honey.jpg',
    'vatika-curls-oil': 'assets/ing-nuts.jpg',
    'vatika-blackseed-shampoo': 'assets/cat-haircare.jpg',
    'vatika-garlic-shampoo': 'assets/ing-aloe.jpg',
    'vatika-curls-shampoo': 'assets/ing-nuts.jpg',
    'vatika-olive-cond': 'assets/cat-skincare.jpg',
    'vatika-curls-cond': 'assets/ing-honey.jpg',
    'vatika-eggnutrition-mask': 'assets/ing-nuts.jpg',
    'vatika-garlic-mask': 'assets/ing-honey.jpg',
    'vatika-olive-cream': 'assets/cat-skincare.jpg',
    'vatika-curls-cream': 'assets/ing-nuts.jpg',
    'vatika-henna-black': 'assets/ing-aloe.jpg',
    'vatika-henna-brown': 'assets/ing-castor.jpg',
    'dabur-miswak': 'assets/hover-oralcare-clove.jpg',
    'dabur-ayurvedic-paste': 'assets/hover-oralcare-clove.jpg',
    'dabur-promise': 'assets/hover-oralcare-clove.jpg',
    'dabur-red-oral': 'assets/hover-oralcare-clove.jpg',
    'vatika-blackseed-soap': 'assets/cat-skincare.jpg',
    'vatika-almond-soap': 'assets/ing-nuts.jpg',
    'vatika-neem-soap': 'assets/ing-aloe.jpg',
    'vatika-olive-skin': 'assets/cat-skincare.jpg',
    'vatika-sandalwood-skin': 'assets/ing-nuts.jpg',
    'honitus-ginger': 'assets/cat-wellness.jpg',
    'honitus-honey': 'assets/ing-honey.jpg',
    'honitus-orange': 'assets/ing-lemons.jpg',
    'dabur-sesame-foods': 'assets/cat-foods.jpg'
  };
  return map[p.id] || 'assets/cat-haircare.jpg';
}

function getFilteredProducts() {
  let list = state.type === 'shop-all'
    ? [...CATALOG]
    : CATALOG.filter((p) => p.type === state.type);
  if (state.brands.size) {
    list = list.filter((p) => state.brands.has(p.brand));
  }
  if (state.concerns.size) {
    list = list.filter((p) => state.concerns.has(p.concern));
  }
  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.sizes[0].price - b.sizes[0].price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.sizes[0].price - a.sizes[0].price);
  } else if (state.sort === 'rating') {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }
  return list;
}

function renderCatalog() {
  const list = getFilteredProducts();
  const totalPages = Math.max(1, Math.ceil(list.length / state.perPage));
  if (state.page > totalPages) state.page = 1;
  const start = (state.page - 1) * state.perPage;
  const pageItems = list.slice(start, start + state.perPage);

  if (!pageItems.length) {
    collectionGrid.innerHTML = '<p style="grid-column:1/-1;color:#5a635d;">No products match these filters. Try clearing a brand or concern filter.</p>';
  } else {
    collectionGrid.innerHTML = pageItems.map((p) => {
      const sizeIdx = state.selectedSizes[p.id] || 0;
      const activeSize = p.sizes[sizeIdx] || p.sizes[0];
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
            <img src="${getHoverImage(p)}" alt="${p.name} ingredients" class="product-img-hover" loading="lazy" />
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

  let pagesHtml = '';
  for (let i = 1; i <= totalPages; i++) {
    pagesHtml += `<button type="button" class="page-btn ${i === state.page ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }
  if (totalPages > 1) {
    pagesHtml += `<button type="button" class="page-btn" data-page="next" aria-label="Next page">&gt;</button>`;
  }
  paginationEl.innerHTML = pagesHtml;
}

collectionGrid.addEventListener('click', (e) => {
  const sizeBtn = e.target.closest('[data-size-prod]');
  if (sizeBtn) {
    state.selectedSizes[sizeBtn.dataset.sizeProd] = Number(sizeBtn.dataset.sizeIdx);
    renderCatalog();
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
    persistState();
    updateWishlistUI();
    renderCatalog();
    return;
  }
  const cartBtn = e.target.closest('[data-add-cart]');
  if (cartBtn) {
    addToCart(cartBtn.dataset.addCart, cartBtn);
  }
});

paginationEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-page]');
  if (!btn) return;
  const totalPages = Math.max(1, Math.ceil(getFilteredProducts().length / state.perPage));
  if (btn.dataset.page === 'next') {
    state.page = state.page < totalPages ? state.page + 1 : 1;
  } else {
    state.page = Number(btn.dataset.page);
  }
  renderCatalog();
  document.querySelector('.collection-layout').scrollIntoView({ behavior: 'smooth' });
});

/* Sidebar Accordions & Filters */
document.querySelectorAll('.filter-group-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(`acc-${btn.dataset.acc}`);
    target.hidden = !target.hidden;
    btn.lastElementChild.textContent = target.hidden ? '⌄' : '^';
  });
});

document.getElementById('acc-brands').addEventListener('change', (e) => {
  const cb = e.target.closest('.brand-check');
  if (!cb) return;
  if (cb.checked) state.brands.add(cb.value);
  else state.brands.delete(cb.value);
  state.page = 1;
  renderCatalog();
});

document.querySelectorAll('.concern-check').forEach((cb) => {
  cb.addEventListener('change', () => {
    if (cb.checked) state.concerns.add(cb.value);
    else state.concerns.delete(cb.value);
    state.page = 1;
    renderCatalog();
  });
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
  state.sort = e.target.value;
  state.page = 1;
  renderCatalog();
});

/* Cart & Wishlist */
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
  const prod = CATALOG.find((p) => p.id === productId);
  if (!prod) return;
  const sizeObj = prod.sizes[state.selectedSizes[productId] || 0];
  const key = `${prod.id}__${sizeObj.label}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty += 1;
  else state.cart.push({ key, id: prod.id, name: prod.name, size: sizeObj.label, price: sizeObj.price, image: prod.image, qty: 1 });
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
    persistState();
    updateCartUI();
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
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('cartSubtotal').textContent = `£. ${subtotal.toFixed(2)}`;
  const progress = document.getElementById('shippingProgress');
  progress.textContent = subtotal >= 20
    ? 'You unlocked FREE UK shipping!'
    : `Add £${(20 - subtotal).toFixed(2)} more for FREE shipping on orders over £20.`;

  const container = document.getElementById('cartItemsContainer');
  if (!state.cart.length) {
    container.innerHTML = '<p style="color:#5a635d;">Your cart is currently empty.</p>';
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
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.key !== item.key);
  persistState();
  updateCartUI();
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
  if (!state.cart.length) return showToast('Add a product before checking out');
  state.cart = [];
  persistState();
  updateCartUI();
  closeCart();
  showToast('Order placed! Thank you for shopping with Dabur UK.');
});

function updateWishlistUI() {
  const badge = document.getElementById('wishlistCount');
  badge.textContent = state.wishlist.size;
  badge.hidden = state.wishlist.size === 0;
  const body = document.getElementById('wishlistBody');
  if (!state.wishlist.size) {
    body.innerHTML = '<p style="color:#5a635d;">No saved items yet.</p>';
    return;
  }
  body.innerHTML = [...state.wishlist].map((id) => {
    const p = CATALOG.find((item) => item.id === id);
    if (!p) return '';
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

/* Search */
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchResults.hidden = true; return; }
  const matches = CATALOG.filter((p) => p.name.toLowerCase().includes(q));
  searchResults.innerHTML = matches.length
    ? matches.slice(0, 6).map((p) => `
      <div class="search-result-item" data-search-type="${p.type}">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div style="font-weight:500;font-size:0.88rem;">${p.name}</div>
          <div style="font-size:0.76rem;color:#5a635d;">${COLLECTION_META[p.type].title} · £. ${p.sizes[0].price.toFixed(2)}</div>
        </div>
      </div>`).join('')
    : '<div style="padding:0.6rem;color:#5a635d;font-size:0.86rem;">No products found.</div>';
  searchResults.hidden = false;
});
searchResults.addEventListener('click', (e) => {
  const item = e.target.closest('[data-search-type]');
  if (item) {
    window.location.href = `collection.html?type=${item.dataset.searchType}`;
  }
});

/* Blogs Carousel */
function renderBlogs() {
  const grid = document.getElementById('blogsGrid');
  const visible = [];
  for (let i = 0; i < 3; i++) {
    visible.push(BLOGS[(state.blogOffset + i) % BLOGS.length]);
  }
  grid.innerHTML = visible.map((b, idx) => `
    <article class="blog-card">
      <div class="blog-img-wrap">
        <img src="${b.image}" alt="${b.title}" loading="lazy" />
        <span class="blog-tag">${b.tag}</span>
        <button type="button" class="blog-share-btn" aria-label="Share article" onclick="showToast('Link copied!')">↗</button>
      </div>
      <div class="blog-body">
        <div class="blog-date">${b.date}</div>
        <h3 class="blog-title">${b.title}</h3>
        <p class="blog-excerpt">${b.excerpt}</p>
        <button type="button" class="blog-read-link" data-blog-idx="${(state.blogOffset + idx) % BLOGS.length}">Continue Reading</button>
      </div>
    </article>
  `).join('');
}

document.getElementById('blogsPrev').addEventListener('click', () => {
  state.blogOffset = (state.blogOffset - 1 + BLOGS.length) % BLOGS.length;
  renderBlogs();
});
document.getElementById('blogsNext').addEventListener('click', () => {
  state.blogOffset = (state.blogOffset + 1) % BLOGS.length;
  renderBlogs();
});

document.getElementById('blogsGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-blog-idx]');
  if (!btn) return;
  const b = BLOGS[Number(btn.dataset.blogIdx)];
  document.getElementById('blogModalTitle').textContent = b.title;
  document.getElementById('blogModalBody').innerHTML = `
    <img src="${b.image}" alt="${b.title}" style="width:100%;height:190px;object-fit:cover;border-radius:10px;margin-bottom:1rem;" />
    <div style="font-size:0.78rem;color:#5a635d;margin-bottom:0.6rem;">${b.date} · ${b.tag}</div>
    <p style="margin:0;line-height:1.6;">${b.fullText}</p>
  `;
  openModal('blogModal');
});

/* Modals, Quiz, Newsletter & Chat */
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
document.getElementById('loginOpenBtn').addEventListener('click', () => {
  window.location.href = localStorage.getItem('dabur_user') ? 'account.html' : 'login.html';
});

document.getElementById('openQuizBtn').addEventListener('click', () => {
  document.getElementById('quizBody').innerHTML = `
    <p style="font-weight:500;margin-top:0;">What does your hair need most right now?</p>
    <button type="button" class="quiz-option" data-quiz-rec="amla-gold">Deeply nourish dry, frizzy hair</button>
    <button type="button" class="quiz-option" data-quiz-rec="vatika-castor">Strengthen roots &amp; reduce hair fall</button>
    <button type="button" class="quiz-option" data-quiz-rec="vatika-eggnutrition-mask">Weekly intensive repair mask</button>
  `;
  openModal('quizModal');
});

document.getElementById('quizBody').addEventListener('click', (e) => {
  const opt = e.target.closest('[data-quiz-rec]');
  if (!opt) return;
  const prod = CATALOG.find((p) => p.id === opt.dataset.quizRec);
  document.getElementById('quizBody').innerHTML = `
    <div style="text-align:center;">
      <img src="${prod.image}" alt="${prod.name}" style="height:150px;margin:0 auto 1rem;object-fit:contain;" />
      <h4 style="margin:0 0 0.4rem;color:var(--forest-900);">Recommended: ${prod.name}</h4>
      <p style="color:#5a635d;font-size:0.9rem;">£. ${prod.sizes[0].price.toFixed(2)}</p>
      <button type="button" class="pill-btn btn-gold" onclick="addToCart('${prod.id}'); closeAllModals();">Add to Cart</button>
    </div>
  `;
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('loginBtnLabel').textContent = document.getElementById('loginEmail').value.split('@')[0];
  closeAllModals();
  showToast('Signed in successfully');
});

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fb = document.getElementById('newsletterFeedback');
  fb.textContent = `Welcome, ${document.getElementById('newsletterName').value.trim()}! You're subscribed.`;
  fb.hidden = false;
  e.target.reset();
});

const chatPopover = document.getElementById('chatPopover');
document.getElementById('chatFab').addEventListener('click', () => { chatPopover.hidden = !chatPopover.hidden; });
document.getElementById('chatCloseBtn').addEventListener('click', () => { chatPopover.hidden = true; });
document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  const box = document.getElementById('chatMessages');
  box.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  input.value = '';
  setTimeout(() => {
    box.innerHTML += `<div class="chat-msg bot">Try filtering by Brands or Concern on the left, or click Take Quiz for a tailored pick!</div>`;
    box.scrollTop = box.scrollHeight;
  }, 350);
});

applyCollectionMeta();
renderCatalog();
renderBlogs();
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
