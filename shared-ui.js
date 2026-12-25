const sharedState = {
  cart: JSON.parse(localStorage.getItem('dabur_cart') || '[]'),
  wishlist: new Set(JSON.parse(localStorage.getItem('dabur_wishlist') || '[]'))
};

function showToast(msg) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2400);
}

function updateSharedCartUI() {
  const totalQty = sharedState.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = sharedState.cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  const countEl = document.getElementById('cartCount');
  const subEl = document.getElementById('cartSubtotal');
  const progress = document.getElementById('shippingProgress');
  const container = document.getElementById('cartItemsContainer');
  if (countEl) countEl.textContent = totalQty;
  if (subEl) subEl.textContent = `£. ${subtotal.toFixed(2)}`;
  if (progress) {
    progress.textContent = subtotal >= 20
      ? 'You unlocked FREE UK shipping!'
      : `Add £${(20 - subtotal).toFixed(2)} more for FREE shipping on orders over £20.`;
  }
  if (container) {
    if (!sharedState.cart.length) {
      container.innerHTML = '<p style="color:#5a635d;">Your cart is currently empty.</p>';
    } else {
      container.innerHTML = sharedState.cart.map((item) => `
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
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateSharedCartUI();

  const cartContainer = document.getElementById('cartItemsContainer');
  if (cartContainer) {
    cartContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty]');
      if (!btn) return;
      const item = sharedState.cart.find((c) => c.key === btn.dataset.qty);
      if (!item) return;
      item.qty += Number(btn.dataset.delta);
      if (item.qty <= 0) sharedState.cart = sharedState.cart.filter((c) => c.key !== item.key);
      localStorage.setItem('dabur_cart', JSON.stringify(sharedState.cart));
      updateSharedCartUI();
    });
  }

  const openCart = () => {
    document.getElementById('drawerBackdrop').hidden = false;
    document.getElementById('cartDrawer').hidden = false;
  };
  const closeCart = () => {
    document.getElementById('drawerBackdrop').hidden = true;
    document.getElementById('cartDrawer').hidden = true;
  };

  document.getElementById('cartOpenBtn')?.addEventListener('click', openCart);
  document.getElementById('cartCloseBtn')?.addEventListener('click', closeCart);
  document.getElementById('drawerBackdrop')?.addEventListener('click', closeCart);
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (!sharedState.cart.length) return showToast('Add a product before checking out');
    sharedState.cart = [];
    localStorage.setItem('dabur_cart', '[]');
    updateSharedCartUI();
    closeCart();
    showToast('Order placed! Thank you for shopping with Dabur UK.');
  });

  const wishBadge = document.getElementById('wishlistCount');
  if (wishBadge) {
    wishBadge.textContent = sharedState.wishlist.size;
    wishBadge.hidden = sharedState.wishlist.size === 0;
  }

  const modalBackdrop = document.getElementById('modalBackdrop');
  const openModal = (id) => {
    modalBackdrop.hidden = false;
    document.getElementById(id).hidden = false;
  };
  const closeAllModals = () => {
    modalBackdrop.hidden = true;
    document.querySelectorAll('.modal-dialog').forEach((m) => { m.hidden = true; });
  };
  modalBackdrop?.addEventListener('click', closeAllModals);
  document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeAllModals));
  document.getElementById('wishlistOpenBtn')?.addEventListener('click', (e) => {
    if (e.currentTarget.tagName !== 'A') window.location.href = 'wishlist.html';
  });
  document.getElementById('loginOpenBtn')?.addEventListener('click', () => {
    window.location.href = localStorage.getItem('dabur_user') ? 'account.html' : 'login.html';
  });

  document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('loginBtnLabel').textContent = document.getElementById('loginEmail').value.split('@')[0];
    closeAllModals();
    showToast('Signed in successfully');
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = document.getElementById('newsletterFeedback');
    fb.textContent = `Welcome, ${document.getElementById('newsletterName').value.trim()}! You're subscribed.`;
    fb.hidden = false;
    e.target.reset();
  });

  const chatPopover = document.getElementById('chatPopover');
  document.getElementById('chatFab')?.addEventListener('click', () => { chatPopover.hidden = !chatPopover.hidden; });
  document.getElementById('chatCloseBtn')?.addEventListener('click', () => { chatPopover.hidden = true; });
  document.getElementById('chatForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;
    const box = document.getElementById('chatMessages');
    box.innerHTML += `<div class="chat-msg user">${msg}</div>`;
    input.value = '';
    setTimeout(() => {
      box.innerHTML += `<div class="chat-msg bot">Thank you for reaching out! Browse our collections or visit Contact for direct UK support.</div>`;
      box.scrollTop = box.scrollHeight;
    }, 350);
  });

  initMobileNav();
});

function initMobileNav() {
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
}
