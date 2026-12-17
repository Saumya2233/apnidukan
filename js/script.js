 window.ApniDukaan = (function () {
  const CATEGORIES = [
    'Clothing',
    'Home Essentials',
    'Electronics',
    'Snacks',
    'Handicrafts',
  ];

  const INDORE_AREAS = [
    'Rajwada',
    'Sarafa Bazaar',
    'Palasia',
    'New Palasia',
    'Vijay Nagar',
    'RNT Marg',
    'Kasera Bazaar',
    'Siyaganj',
    'Annapurna',
    'Chhappan Dukaan',
    'Sapna Sangeeta',
    'Mhow Naka',
  ];

  const CATEGORY_DEFAULT_IMAGES = {
    Clothing: 'images/product1.jpg',
    'Home Essentials': 'images/product6.jpg',
    Electronics: 'images/product8.jpg',
    Snacks: 'images/product4.jpg',
    Handicrafts: 'images/product10.jpg',
  };

  const INITIAL_PRODUCTS = [
    {
      id: 'product-1',
      name: 'Handwoven Indigo Chanderi Kurta',
      category: 'Clothing',
      price: 1450,
      unit: '1 piece · Free size M–XL',
      shopName: 'Malwa Handlooms',
      area: 'Rajwada',
      shopRegId: 'IND-RW-1042',
      rating: 4.8,
      reviewCount: 124,
      stock: 18,
      featured: true,
      image: 'images/product1.jpg',
      description:
        'Comfortable handloom Chanderi cotton kurta dyed in natural indigo with a gold zari border.',
      details: [
        'Pure Chanderi cotton-silk blend',
        'Hand-dyed natural indigo finish',
        'Pre-washed fabric',
        'From Rajwada textile shop',
      ],
    },
    {
      id: 'product-2',
      name: 'Maheshwari Zari Border Dupatta',
      category: 'Clothing',
      price: 980,
      unit: '2.4m length',
      shopName: 'Narmada Loom House',
      area: 'Rajwada',
      shopRegId: 'IND-RW-1180',
      rating: 4.7,
      reviewCount: 68,
      stock: 25,
      featured: true,
      image: 'images/product2.jpg',
      description:
        'Lightweight handwoven Maheshwari cotton-silk dupatta in crimson red with classic golden zari border.',
      details: [
        'Authentic Maheshwari pit-loom weave',
        'Soft sheen with breathable drape',
        'Gentle cold hand wash',
      ],
    },
    {
      id: 'product-3',
      name: 'Bagh Block-Printed Cotton Shirt',
      category: 'Clothing',
      price: 1190,
      unit: 'Sizes S to XXL',
      shopName: 'Dastkari Studio',
      area: 'Palasia',
      shopRegId: 'IND-PL-2290',
      rating: 4.6,
      reviewCount: 54,
      stock: 20,
      image: 'images/product3.jpg',
      description:
        'Casual cotton shirt printed using traditional wooden blocks in indigo and terracotta colors.',
      details: [
        '100% pure cotton fabric',
        'Natural Bagh block print',
        'Wooden buttons',
      ],
    },
    {
      id: 'product-4',
      name: 'Authentic Ratlami Sev Namkeen',
      category: 'Snacks',
      price: 220,
      unit: '500g sealed pouch',
      shopName: 'Joshi Namkeen Bhandar',
      area: 'Sarafa Bazaar',
      shopRegId: 'IND-SB-2081',
      rating: 4.9,
      reviewCount: 312,
      stock: 64,
      featured: true,
      image: 'images/product4.jpg',
      description:
        'Fresh daily batch of crispy Ratlami sev spiced with clove, black pepper, and ajwain.',
      details: [
        'Made fresh daily in Sarafa Bazaar',
        '100% groundnut oil',
        'Resealable pouch pack',
      ],
    },
    {
      id: 'product-5',
      name: 'Indori Jeeravan & Cumin Spice Pack',
      category: 'Snacks',
      price: 145,
      unit: '2 × 100g glass jars',
      shopName: 'Indore Spice Co.',
      area: 'Siyaganj',
      shopRegId: 'IND-SG-0412',
      rating: 4.9,
      reviewCount: 418,
      stock: 95,
      image: 'images/product5.jpg',
      description:
        'Traditional Indori Jeeravan masala and roasted cumin blend for poha, chaat, and snacks.',
      details: [
        'Freshly ground Siyaganj spices',
        'Great for poha and fruits',
        'No artificial colors',
      ],
    },
    {
      id: 'product-6',
      name: 'Hammered Brass Diya & Copper Carafe',
      category: 'Home Essentials',
      price: 1650,
      unit: '2-piece heritage set',
      shopName: 'Kasera Metal Craft',
      area: 'Kasera Bazaar',
      shopRegId: 'IND-KB-0894',
      rating: 4.8,
      reviewCount: 87,
      stock: 14,
      featured: true,
      image: 'images/product6.jpg',
      description:
        'Handmade hammered pure brass oil lamp with glass cover and a pure copper water bottle.',
      details: [
        'Pure brass and copper material',
        'Glass chimney for wind protection',
        'Made in Kasera Bazaar, Indore',
      ],
    },
    {
      id: 'product-7',
      name: 'Terracotta Kulhad Tea Cup Set',
      category: 'Home Essentials',
      price: 460,
      unit: 'Set of 6 cups',
      shopName: 'Kumharwada Clay Works',
      area: 'Annapurna',
      shopRegId: 'IND-AN-3120',
      rating: 4.7,
      reviewCount: 112,
      stock: 28,
      image: 'images/product7.jpg',
      description:
        'Set of 6 handmade terracotta clay chai cups with smooth rim finish for daily tea.',
      details: [
        'Reusable baked clay cups',
        'Easy to wash and clean',
        'Handcrafted in Annapurna area',
      ],
    },
    {
      id: 'product-8',
      name: 'Matte Charcoal Wireless Earbuds',
      category: 'Electronics',
      price: 2299,
      unit: 'With aluminum charging case',
      shopName: 'Central Tech Hub',
      area: 'RNT Marg',
      shopRegId: 'IND-RN-4410',
      rating: 4.7,
      reviewCount: 156,
      stock: 22,
      featured: true,
      image: 'images/product8.jpg',
      description:
        'Bluetooth 5.3 wireless earbuds with noise cancellation and a metal charging case.',
      details: [
        'Up to 32 hours battery life',
        'USB-C fast charging',
        '1-year shop warranty in Indore',
      ],
    },
    {
      id: 'product-9',
      name: 'Portable Fabric Bluetooth Speaker',
      category: 'Electronics',
      price: 1899,
      unit: '16W wireless speaker',
      shopName: 'Silver Mall Electronics',
      area: 'RNT Marg',
      shopRegId: 'IND-RN-4612',
      rating: 4.7,
      reviewCount: 134,
      stock: 21,
      image: 'images/product9.jpg',
      description:
        'Compact portable wireless speaker with clear sound, carry strap, and long battery backup.',
      details: [
        'Bluetooth 5.3 + built-in mic',
        '14 hours music playback',
        '1-year local counter warranty',
      ],
    },
    {
      id: 'product-10',
      name: 'Carved Wooden Box & Planters',
      category: 'Handicrafts',
      price: 1120,
      unit: '3-piece craft set',
      shopName: 'Bagh Prints Collective',
      area: 'New Palasia',
      shopRegId: 'IND-NP-3315',
      rating: 4.9,
      reviewCount: 73,
      stock: 11,
      featured: true,
      image: 'images/product10.jpg',
      description:
        'Hand-carved wooden jewelry keepsake box with two hand-painted terracotta plant pots.',
      details: [
        'Solid carved Sheesham wood',
        'Hand-painted clay planters',
        'Made by Malwa artisans',
      ],
    },
    {
      id: 'product-11',
      name: 'Handcrafted Tan Leather Satchel Bag',
      category: 'Handicrafts',
      price: 2450,
      unit: 'Fits 14-inch laptops',
      shopName: 'Dewas Craft Studio',
      area: 'Vijay Nagar',
      shopRegId: 'IND-VN-5188',
      rating: 4.8,
      reviewCount: 109,
      stock: 9,
      image: 'images/product11.jpg',
      description:
        'Sturdy tan leather messenger bag with brass buckles and adjustable shoulder strap.',
      details: [
        'Genuine leather with canvas lining',
        'Fits notebooks & 14-inch laptops',
        'Solid brass buckles',
      ],
    },
  ];

  const INITIAL_SERVICE_RATINGS = [
    {
      id: 'rat-1',
      createdAt: '12 Dec 2026',
      name: 'Rohan Verma',
      stars: 5,
      aspect: 'Delivery Experience',
      comment:
        'Ordered Ratlami sev and brass diya from Sarafa and Kasera Bazaar. Both arrived the same evening neatly packed.',
    },
    {
      id: 'rat-2',
      createdAt: '10 Dec 2026',
      name: 'Priya Patidar',
      stars: 4,
      aspect: 'Product Quality',
      comment:
        'The Chanderi kurta fabric is really soft and matches the photo shown on the site. Cash on Delivery was smooth.',
    },
    {
      id: 'rat-3',
      createdAt: '06 Dec 2026',
      name: 'Ankit Jain',
      stars: 5,
      aspect: 'Customer Support',
      comment:
        'Needed to change my delivery address in Vijay Nagar and the support team updated it within an hour.',
    },
  ];

  const KEYS = {
    cart: 'apni_dukaan_html_cart_v1',
    customProducts: 'apni_dukaan_html_seller_products_v1',
    orders: 'apni_dukaan_html_orders_v1',
    tickets: 'apni_dukaan_html_tickets_v1',
    ratings: 'apni_dukaan_html_ratings_v1',
    accounts: 'apni_dukaan_html_accounts_v1',
    currentUser: 'apni_dukaan_html_session_v1',
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // ignore quota errors
    }
  }

  function getCustomProducts() {
    return readStorage(KEYS.customProducts, []);
  }
  function saveCustomProducts(list) {
    writeStorage(KEYS.customProducts, list);
  }
  function getAllProducts() {
    return [...getCustomProducts(), ...INITIAL_PRODUCTS];
  }

  function getCart() {
    return readStorage(KEYS.cart, []);
  }
  function saveCart(cart) {
    writeStorage(KEYS.cart, cart);
    updateCartBadge();
  }

  function getOrders() {
    return readStorage(KEYS.orders, []);
  }
  function saveOrders(orders) {
    writeStorage(KEYS.orders, orders);
  }

  function getTickets() {
    return readStorage(KEYS.tickets, []);
  }
  function saveTickets(tickets) {
    writeStorage(KEYS.tickets, tickets);
  }

  function getRatings() {
    return readStorage(KEYS.ratings, INITIAL_SERVICE_RATINGS);
  }
  function saveRatings(ratings) {
    writeStorage(KEYS.ratings, ratings);
  }

  function getAccounts() {
    return readStorage(KEYS.accounts, []);
  }
  function saveAccounts(accounts) {
    writeStorage(KEYS.accounts, accounts);
  }

  function getCurrentUser() {
    return readStorage(KEYS.currentUser, null);
  }
  function setCurrentUser(user) {
    writeStorage(KEYS.currentUser, user);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  function addToCart(product, quantity) {
    const qtyToAdd = quantity || 1;
    const cart = getCart();
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity = Math.min(product.stock || 99, existing.quantity + qtyToAdd);
    } else {
      cart.push({ product, quantity: Math.min(product.stock || 99, qtyToAdd) });
    }
    saveCart(cart);
  }

  function updateCartBadge() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = 'Cart (' + totalCount + ')';
    });
  }

  function renderLayout(activePage) {
    const user = getCurrentUser();
    const loginLabel = user ? escapeHtml(user.name.split(' ')[0]) : 'Login';

    const headerEl = document.getElementById('site-header');
    if (headerEl) {
      headerEl.innerHTML = `
        <div class="header-inner">
          <a href="index.html" class="brand-logo">Apni<span class="brand-accent">Dukaan</span></a>
          <nav class="main-nav" aria-label="Primary navigation">
            <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
            <a href="products.html" class="nav-link ${activePage === 'products' ? 'active' : ''}">Products</a>
            <a href="sell.html" class="nav-link ${activePage === 'sell' ? 'active' : ''}">Sell</a>
            <a href="service.html" class="nav-link ${activePage === 'service' ? 'active' : ''}">Customer Service</a>
            <a href="login.html" class="nav-link ${activePage === 'login' || activePage === 'register' ? 'active' : ''}">${loginLabel}</a>
          </nav>
          <div class="header-actions">
            <button type="button" id="open-cart-btn" class="cart-btn" data-cart-count>Cart (0)</button>
            <button type="button" id="mobile-menu-toggle" class="menu-toggle-btn" aria-label="Toggle menu">☰</button>
          </div>
        </div>
        <div id="mobile-nav" class="mobile-nav">
          <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
          <a href="products.html" class="nav-link ${activePage === 'products' ? 'active' : ''}">Products</a>
          <a href="sell.html" class="nav-link ${activePage === 'sell' ? 'active' : ''}">Sell</a>
          <a href="service.html" class="nav-link ${activePage === 'service' ? 'active' : ''}">Customer Service</a>
          <a href="login.html" class="nav-link ${activePage === 'login' || activePage === 'register' ? 'active' : ''}">${loginLabel}</a>
        </div>
      `;

      const menuBtn = document.getElementById('mobile-menu-toggle');
      const mobileNav = document.getElementById('mobile-nav');
      if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
          mobileNav.classList.toggle('open');
        });
      }
      const openCartBtn = document.getElementById('open-cart-btn');
      if (openCartBtn) {
        openCartBtn.addEventListener('click', openCartDrawer);
      }
    }

    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
      footerEl.innerHTML = `
        <div class="footer-grid">
          <div>
            <div class="brand-logo" style="margin-bottom:10px;">Apni<span class="brand-accent">Dukaan</span></div>
            <p style="font-size:0.875rem;color:#94a3b8;line-height:1.6;">
              Connecting registered local shops of Indore directly with city residents. Fair prices, verified neighborhood stores, and doorstep delivery.
            </p>
          </div>
          <div>
            <h3>Marketplace</h3>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="products.html">All Products</a></li>
              <li><a href="sell.html">Sell Your Products</a></li>
              <li><a href="service.html">Customer Service & Order Help</a></li>
            </ul>
          </div>
          <div>
            <h3>Indore Service Hubs</h3>
            <p style="font-size:0.875rem;color:#94a3b8;line-height:1.6;">
              Rajwada · Sarafa Bazaar · Palasia · Vijay Nagar · RNT Marg · Kasera Bazaar · Annapurna · Siyaganj
            </p>
            <p style="font-size:0.75rem;color:#64748b;margin-top:12px;">
              Same-day & next-day local delivery across PIN codes 452001 – 452016.
            </p>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-bottom-inner">
            <span>© ${new Date().getFullYear()} Apni Dukaan, Indore. All rights reserved.</span>
            <span>Local Vendors · Fair Pricing · Verified Shops</span>
          </div>
        </div>
      `;
    }

    ensureModalsExist();
    updateCartBadge();
  }

  function ensureModalsExist() {
    if (!document.getElementById('pdp-modal-backdrop')) {
      const pdpWrap = document.createElement('div');
      pdpWrap.id = 'pdp-modal-backdrop';
      pdpWrap.className = 'modal-backdrop';
      pdpWrap.innerHTML = `<div class="pdp-modal" id="pdp-modal-box"></div>`;
      pdpWrap.addEventListener('click', (e) => {
        if (e.target === pdpWrap) closeProductModal();
      });
      document.body.appendChild(pdpWrap);
    }

    if (!document.getElementById('cart-drawer-backdrop')) {
      const cartWrap = document.createElement('div');
      cartWrap.id = 'cart-drawer-backdrop';
      cartWrap.className = 'drawer-backdrop';
      cartWrap.innerHTML = `<div class="cart-drawer" id="cart-drawer-box"></div>`;
      cartWrap.addEventListener('click', (e) => {
        if (e.target === cartWrap) closeCartDrawer();
      });
      document.body.appendChild(cartWrap);
    }
  }

  let modalQty = 1;
  let activeModalProduct = null;

  function openProductModal(productId) {
    const product = getAllProducts().find((p) => p.id === productId);
    if (!product) return;
    activeModalProduct = product;
    modalQty = 1;

    const backdrop = document.getElementById('pdp-modal-backdrop');
    const box = document.getElementById('pdp-modal-box');
    if (!backdrop || !box) return;

    box.innerHTML = `
      <div class="pdp-top">
        <span><strong>${escapeHtml(product.category)}</strong> / ${escapeHtml(product.shopName)}</span>
        <button type="button" class="close-icon-btn" id="pdp-close-btn" aria-label="Close">×</button>
      </div>
      <div class="pdp-grid">
        <div class="pdp-image-col">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
        </div>
        <div class="pdp-info-col">
          <div>
            <h2 class="pdp-title">${escapeHtml(product.name)}</h2>
            <p style="font-size:0.875rem;color:#64748b;margin-top:4px;">${escapeHtml(product.unit)}</p>
            <div class="pdp-price-row">
              <span class="pdp-price">${formatINR(product.price)}</span>
              <span style="font-size:0.85rem;color:#475569;"><span style="color:#f59e0b;">★</span> ${Number(product.rating).toFixed(1)} (${product.reviewCount} reviews)</span>
            </div>
            <p style="font-size:0.875rem;color:#334155;margin-top:14px;line-height:1.6;">${escapeHtml(product.description)}</p>
            <ul class="pdp-details-list">
              ${(product.details || []).map((d) => `<li>— ${escapeHtml(d)}</li>`).join('')}
            </ul>
            <div class="pdp-shop-info" style="margin-top:14px;">
              <span>Sold by <strong>${escapeHtml(product.shopName)}</strong> · Reg #${escapeHtml(product.shopRegId)}</span>
              <span>Dispatched from ${escapeHtml(product.area)}, Indore</span>
              <span style="color:#047857;">In Stock (${product.stock} available)</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;gap:10px;align-items:center;">
              <div class="qty-stepper">
                <button type="button" id="pdp-qty-dec">−</button>
                <span id="pdp-qty-val">1</span>
                <button type="button" id="pdp-qty-inc">+</button>
              </div>
              <button type="button" id="pdp-add-btn" class="btn-dark" style="flex:1;">Add to Cart</button>
            </div>
            <button type="button" id="pdp-buy-btn" class="btn-yellow" style="width:100%;padding:11px;font-size:0.875rem;">
              Buy Now · ${formatINR(product.price)}
            </button>
          </div>
        </div>
      </div>
    `;

    backdrop.classList.add('open');

    document.getElementById('pdp-close-btn').addEventListener('click', closeProductModal);
    document.getElementById('pdp-qty-dec').addEventListener('click', () => {
      modalQty = Math.max(1, modalQty - 1);
      document.getElementById('pdp-qty-val').textContent = String(modalQty);
      document.getElementById('pdp-buy-btn').textContent =
        'Buy Now · ' + formatINR(activeModalProduct.price * modalQty);
    });
    document.getElementById('pdp-qty-inc').addEventListener('click', () => {
      modalQty = Math.min(Math.max(1, activeModalProduct.stock), modalQty + 1);
      document.getElementById('pdp-qty-val').textContent = String(modalQty);
      document.getElementById('pdp-buy-btn').textContent =
        'Buy Now · ' + formatINR(activeModalProduct.price * modalQty);
    });
    document.getElementById('pdp-add-btn').addEventListener('click', (e) => {
      addToCart(activeModalProduct, modalQty);
      e.target.textContent = '✓ Added to Cart';
      e.target.style.backgroundColor = '#059669';
      setTimeout(() => {
        if (e.target) {
          e.target.textContent = 'Add to Cart';
          e.target.style.backgroundColor = '';
        }
      }, 1100);
    });
    document.getElementById('pdp-buy-btn').addEventListener('click', () => {
      addToCart(activeModalProduct, modalQty);
      closeProductModal();
      openCartDrawer();
    });
  }

  function closeProductModal() {
    const backdrop = document.getElementById('pdp-modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
  }

  let cartStep = 'cart';
  let confirmedOrder = null;

  function openCartDrawer() {
    cartStep = 'cart';
    confirmedOrder = null;
    renderCartDrawer();
    const backdrop = document.getElementById('cart-drawer-backdrop');
    if (backdrop) backdrop.classList.add('open');
  }

  function closeCartDrawer() {
    const backdrop = document.getElementById('cart-drawer-backdrop');
    if (backdrop) backdrop.classList.remove('open');
  }

  function renderCartDrawer() {
    const box = document.getElementById('cart-drawer-box');
    if (!box) return;
    const cart = getCart();
    const user = getCurrentUser();
    const subtotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
    const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 40;
    const total = subtotal + deliveryFee;

    let bodyHtml = '';
    let footerHtml = '';

    if (cartStep === 'confirmed' && confirmedOrder) {
      bodyHtml = `
        <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;padding:16px;margin-bottom:18px;">
          <div style="font-weight:700;color:#065f46;font-size:0.95rem;">
            ✓ Order #${escapeHtml(confirmedOrder.id)} Confirmed — Preparing Shipment
          </div>
          <p style="font-size:0.8rem;color:#064e3b;margin-top:6px;">
            Delivering to ${escapeHtml(confirmedOrder.customerName)} at ${escapeHtml(confirmedOrder.address)}, ${escapeHtml(confirmedOrder.locality)}, Indore (${escapeHtml(confirmedOrder.pincode)}).
          </p>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:8px;">
          ${confirmedOrder.items
            .map(
              (item) => `
            <div style="padding:12px 14px;border-bottom:1px solid #f1f5f9;display:flex;justify-content:space-between;font-size:0.85rem;">
              <div>
                <div style="font-weight:600;">${escapeHtml(item.name)}</div>
                <div style="font-size:0.75rem;color:#64748b;">${escapeHtml(item.shopName)} · Qty ${item.quantity}</div>
              </div>
              <div style="font-family:'JetBrains Mono',monospace;font-weight:600;">${formatINR(item.price * item.quantity)}</div>
            </div>`
            )
            .join('')}
          <div style="padding:12px 14px;display:flex;justify-content:space-between;font-weight:700;font-size:0.9rem;background:#f8fafc;">
            <span>Total (${escapeHtml(confirmedOrder.paymentMethod)})</span>
            <span style="font-family:'JetBrains Mono',monospace;">${formatINR(confirmedOrder.total)}</span>
          </div>
        </div>
        <button type="button" id="cart-continue-btn" class="btn-dark" style="width:100%;margin-top:18px;">Continue Shopping</button>
      `;
    } else if (cart.length === 0) {
      bodyHtml = `
        <div style="text-align:center;padding:64px 16px;">
          <h3 style="font-size:1rem;font-weight:600;">Your cart is empty</h3>
          <p style="font-size:0.85rem;color:#64748b;margin-top:6px;">Add items from verified Indore shops. Orders above ₹499 get free delivery.</p>
          <a href="products.html" class="btn-yellow" style="margin-top:16px;padding:10px 20px;font-size:0.875rem;">Explore Products</a>
        </div>
      `;
    } else if (cartStep === 'cart') {
      bodyHtml = cart
        .map(
          ({ product, quantity }) => `
        <div class="cart-item-row">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="cart-item-thumb">
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;gap:8px;">
              <strong style="font-size:0.875rem;">${escapeHtml(product.name)}</strong>
              <button type="button" class="delete-btn" data-remove-id="${escapeHtml(product.id)}" aria-label="Remove item">✕</button>
            </div>
            <div style="font-size:0.75rem;color:#64748b;margin-top:2px;">${escapeHtml(product.shopName)} · ${escapeHtml(product.area)}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
              <div class="qty-stepper">
                <button type="button" data-qty-dec="${escapeHtml(product.id)}">−</button>
                <span>${quantity}</span>
                <button type="button" data-qty-inc="${escapeHtml(product.id)}">+</button>
              </div>
              <span style="font-family:'JetBrains Mono',monospace;font-size:0.875rem;font-weight:600;">${formatINR(product.price * quantity)}</span>
            </div>
          </div>
        </div>
      `
        )
        .join('');

      footerHtml = `
        <div class="drawer-footer">
          <div style="font-size:0.85rem;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;color:#475569;"><span>Subtotal</span><span style="font-family:'JetBrains Mono',monospace;">${formatINR(subtotal)}</span></div>
            <div style="display:flex;justify-content:space-between;color:#475569;"><span>Indore Delivery</span><span style="font-family:'JetBrains Mono',monospace;">${deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span></div>
            ${deliveryFee > 0 ? `<div style="font-size:0.75rem;color:#64748b;">Add ${formatINR(499 - subtotal)} more for free delivery.</div>` : ''}
            <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1rem;padding-top:8px;border-top:1px solid #e2e8f0;"><span>Total</span><span style="font-family:'JetBrains Mono',monospace;">${formatINR(total)}</span></div>
          </div>
          <button type="button" id="proceed-checkout-btn" class="btn-yellow" style="width:100%;padding:12px;font-size:0.9rem;">Proceed to Checkout</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <form id="html-checkout-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="form-group">
            <label for="chk-name">Full Name</label>
            <input id="chk-name" type="text" required class="form-input" value="${escapeHtml(user ? user.name : '')}" placeholder="Devanshi Khode">
          </div>
          <div class="form-group">
            <label for="chk-phone">Mobile Number</label>
            <input id="chk-phone" type="tel" required class="form-input" value="${escapeHtml(user ? user.phone : '')}" placeholder="98260 12345">
          </div>
          <div class="form-group">
            <label for="chk-address">House / Flat & Street Address</label>
            <textarea id="chk-address" rows="2" required class="form-input" placeholder="14B, Race Course Road"></textarea>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="form-group">
              <label for="chk-locality">Locality</label>
              <select id="chk-locality" class="form-input">
                ${INDORE_AREAS.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="chk-pin">PIN Code</label>
              <input id="chk-pin" type="text" required pattern="4520[0-9]{2}" value="452001" class="form-input" style="font-family:'JetBrains Mono',monospace;">
            </div>
          </div>
          <div class="form-group">
            <label>Payment Method</label>
            <label style="display:flex;align-items:center;gap:8px;padding:10px;border:1px solid #cbd5e1;border-radius:6px;font-weight:400;">
              <input type="radio" name="payMethod" value="Cash on Delivery (COD)" checked> Cash on Delivery (COD)
            </label>
            <label style="display:flex;align-items:center;gap:8px;padding:10px;border:1px solid #cbd5e1;border-radius:6px;font-weight:400;">
              <input type="radio" name="payMethod" value="UPI on Delivery"> UPI on Delivery
            </label>
          </div>
        </form>
      `;

      footerHtml = `
        <div class="drawer-footer">
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1rem;"><span>Total</span><span style="font-family:'JetBrains Mono',monospace;">${formatINR(total)}</span></div>
          <div style="display:flex;gap:10px;">
            <button type="button" id="checkout-back-btn" class="btn-outline">Back</button>
            <button type="submit" form="html-checkout-form" class="btn-yellow" style="flex:1;padding:11px;font-size:0.875rem;">Place Order · ${formatINR(total)}</button>
          </div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="drawer-header">
        <h2 style="font-size:1.1rem;font-weight:700;">${
          cartStep === 'cart'
            ? 'Your Cart'
            : cartStep === 'checkout'
            ? 'Indore Delivery Checkout'
            : 'Order Confirmed'
        }</h2>
        <button type="button" class="close-icon-btn" id="cart-close-btn" aria-label="Close">×</button>
      </div>
      <div class="drawer-body">${bodyHtml}</div>
      ${footerHtml}
    `;

    document.getElementById('cart-close-btn').addEventListener('click', closeCartDrawer);

    if (document.getElementById('cart-continue-btn')) {
      document.getElementById('cart-continue-btn').addEventListener('click', closeCartDrawer);
    }
    if (document.getElementById('proceed-checkout-btn')) {
      document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
        cartStep = 'checkout';
        renderCartDrawer();
      });
    }
    if (document.getElementById('checkout-back-btn')) {
      document.getElementById('checkout-back-btn').addEventListener('click', () => {
        cartStep = 'cart';
        renderCartDrawer();
      });
    }

    box.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-qty-dec');
        const next = getCart()
          .map((i) => (i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i))
          .filter((i) => i.quantity > 0);
        saveCart(next);
        renderCartDrawer();
      });
    });

    box.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-qty-inc');
        const next = getCart().map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
        saveCart(next);
        renderCartDrawer();
      });
    });

    box.querySelectorAll('[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-remove-id');
        saveCart(getCart().filter((i) => i.product.id !== id));
        renderCartDrawer();
      });
    });

    const checkoutForm = document.getElementById('html-checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const paymentRadio = checkoutForm.querySelector('input[name="payMethod"]:checked');
        const order = {
          id: 'AD-' + Math.floor(1000 + Math.random() * 9000),
          createdAt: new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          customerName: document.getElementById('chk-name').value.trim(),
          phone: document.getElementById('chk-phone').value.trim(),
          address: document.getElementById('chk-address').value.trim(),
          locality: document.getElementById('chk-locality').value,
          pincode: document.getElementById('chk-pin').value.trim(),
          paymentMethod: paymentRadio ? paymentRadio.value : 'Cash on Delivery (COD)',
          items: cart.map((c) => ({
            productId: c.product.id,
            name: c.product.name,
            shopName: c.product.shopName,
            price: c.product.price,
            quantity: c.quantity,
          })),
          subtotal,
          deliveryFee,
          total,
          status: 'Confirmed — Preparing Dispatch',
        };
        const orders = getOrders();
        orders.unshift(order);
        saveOrders(orders);
        saveCart([]);
        confirmedOrder = order;
        cartStep = 'confirmed';
        renderCartDrawer();
      });
    }
  }

  function renderProductGrid(containerEl, list) {
    if (!containerEl) return;
    containerEl.innerHTML = list
      .map(
        (product) => `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-image-wrap">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
        </div>
        <div class="product-body">
          <div>
            <div class="product-meta">
              <strong>${escapeHtml(product.category)}</strong> · ${escapeHtml(product.shopName)}, ${escapeHtml(product.area)}
            </div>
            <h3 class="product-title">${escapeHtml(product.name)}</h3>
            <p class="product-unit">${escapeHtml(product.unit)}</p>
          </div>
          <div class="product-footer">
            <div>
              <div class="product-price">${formatINR(product.price)}</div>
              <div class="product-rating"><span class="star-icon">★</span> ${Number(product.rating).toFixed(1)} · ${product.reviewCount}</div>
            </div>
            <button type="button" class="btn-yellow" data-quick-add="${escapeHtml(product.id)}">+ Add to Cart</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    containerEl.querySelectorAll('.product-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-quick-add]')) return;
        openProductModal(card.getAttribute('data-product-id'));
      });
    });

    containerEl.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-quick-add');
        const product = getAllProducts().find((p) => p.id === id);
        if (!product) return;
        addToCart(product, 1);
        btn.textContent = '✓ Added';
        btn.classList.add('added');
        setTimeout(() => {
          btn.textContent = '+ Add to Cart';
          btn.classList.remove('added');
        }, 1100);
      });
    });
  }

  return {
    CATEGORIES,
    INDORE_AREAS,
    CATEGORY_DEFAULT_IMAGES,
    getAllProducts,
    getCustomProducts,
    saveCustomProducts,
    getCart,
    saveCart,
    getOrders,
    getTickets,
    saveTickets,
    getRatings,
    saveRatings,
    getAccounts,
    saveAccounts,
    getCurrentUser,
    setCurrentUser,
    escapeHtml,
    formatINR,
    renderLayout,
    renderProductGrid,
    openProductModal,
    openCartDrawer,
  };
})();