/* ==========================================================================
   SR SHOES — GLOBAL ATELIER
   Client-Side Storefront Interactions (Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  const CONTACT = {
    brand: 'SR Shoes',
    email: 'shafqatrehmann374@gmail.com',
    whatsappNumber: '923142636535',
    whatsappDisplay: '+92 314 2636535',
  };

  const CURRENCIES = {
    USD: { symbol: '$', rate: 1, decimals: 0 },
    PKR: { symbol: 'PKR ', rate: 278, decimals: 0 },
    EUR: { symbol: '€', rate: 0.92, decimals: 0 },
    GBP: { symbol: '£', rate: 0.79, decimals: 0 },
  };
  const FREE_SHIP_USD = 180;

  const SHIPPING_REGIONS = {
    southasia: {
      label: 'Pakistan & South Asia',
      days: '1–3 business days',
      feeUSD: 0,
      summary: 'Pakistan & South Asia — 1–3 Days Express Courier',
    },
    middleeast: {
      label: 'Middle East & GCC',
      days: '2–4 business days',
      feeUSD: 14,
      summary: 'Middle East & GCC — 2–4 Days Air Dispatch',
    },
    europe: {
      label: 'United Kingdom & Europe',
      days: '3–5 business days',
      feeUSD: 18,
      summary: 'UK & Europe — 3–5 Days Tracked DHL Express',
    },
    americas: {
      label: 'United States & Canada',
      days: '4–6 business days',
      feeUSD: 22,
      summary: 'North America — 4–6 Days Tracked Air Express',
    },
    apac: {
      label: 'Asia-Pacific & Oceania',
      days: '4–7 business days',
      feeUSD: 24,
      summary: 'Asia-Pacific & Oceania — 4–7 Days Air Express',
    },
  };

  const SIZE_SCALES = {
    men: [
      { EU: '40', US: '7', UK: '6', cm: '25.2' },
      { EU: '41', US: '8', UK: '7', cm: '26.0' },
      { EU: '42', US: '9', UK: '8', cm: '26.7' },
      { EU: '43', US: '10', UK: '9', cm: '27.3' },
      { EU: '44', US: '11', UK: '10', cm: '28.0' },
      { EU: '45', US: '12', UK: '11', cm: '28.6' },
      { EU: '46', US: '13', UK: '12', cm: '29.4' },
    ],
    women: [
      { EU: '35', US: '5', UK: '2.5', cm: '22.4' },
      { EU: '36', US: '6', UK: '3.5', cm: '23.0' },
      { EU: '37', US: '6.5', UK: '4', cm: '23.7' },
      { EU: '38', US: '7.5', UK: '5', cm: '24.4' },
      { EU: '39', US: '8.5', UK: '6', cm: '25.0' },
      { EU: '40', US: '9', UK: '6.5', cm: '25.7' },
      { EU: '41', US: '10', UK: '7.5', cm: '26.4' },
    ],
    children: [
      { EU: '22', US: '6C', UK: '5.5', cm: '13.4' },
      { EU: '24', US: '8C', UK: '7', cm: '14.7' },
      { EU: '26', US: '9.5C', UK: '8.5', cm: '16.0' },
      { EU: '28', US: '11C', UK: '10', cm: '17.4' },
      { EU: '30', US: '12.5C', UK: '11.5', cm: '18.7' },
      { EU: '32', US: '1Y', UK: '13', cm: '20.0' },
      { EU: '34', US: '2.5Y', UK: '2', cm: '21.4' },
    ],
  };

  const PRODUCTS = [
    {
      id: 'sialkot-oxford',
      name: 'Sialkot Wholecut Oxford',
      category: 'men',
      categoryLabel: 'Men',
      construction: 'Goodyear Welt',
      badge: 'Signature',
      priceUSD: 165,
      image: 'assets/men-oxford.jpg',
      alt: 'Hand-patinated brown wholecut Oxford leather dress shoes with cedar shoe trees',
      desc: 'Cut from a single uninterrupted hide of full-grain calfskin and hand-burnished in warm espresso-amber gradients. Finished with a closed-channel leather sole.',
      finishes: [
        { name: 'Burnished Cognac', hex: '#8a5328' },
        { name: 'Dark Espresso', hex: '#2f2119' },
        { name: 'Obsidian Black', hex: '#191817' },
      ],
      specs: {
        Upper: 'Full-Grain Calfskin',
        Lining: 'Breathable Kidskin',
        Sole: 'Stacked Leather Welt',
        Origin: 'SR Master Atelier',
      },
    },
    {
      id: 'qila-penny-loafer',
      name: 'Qila Architectural Loafer',
      category: 'men',
      categoryLabel: 'Men',
      construction: 'Blake Stitch',
      badge: 'Bestseller',
      priceUSD: 145,
      image: 'assets/men-loafer.jpg',
      alt: 'Minimalist black leather penny loafers on a sculpted cream studio chair',
      desc: 'A refined modern penny loafer combining clean matte calfskin with a cushioned micro-lug sole built to carry you from morning transit to evening dinners.',
      finishes: [
        { name: 'Noir Matte', hex: '#1b1b1c' },
        { name: 'Roasted Umber', hex: '#4a3225' },
        { name: 'Warm Saddle', hex: '#8c5e3a' },
      ],
      specs: {
        Upper: 'Box Calf Leather',
        Lining: 'Unlined Soft Heel',
        Sole: 'Featherweight Rubber',
        Fit: 'True to Size',
      },
    },
    {
      id: 'zafar-monk-boot',
      name: 'Zafar Buckle Ankle Boot',
      category: 'men',
      categoryLabel: 'Men',
      construction: 'Storm Welt',
      badge: null,
      priceUSD: 195,
      image: 'assets/men-boot.jpg',
      alt: 'Glossy black leather ankle boot with refined metallic buckle strap on dark fabric',
      desc: 'Sculpted silhouette with an understated side buckle and gusseted ankle collar. Hand-waxed against city rain while holding a crisp, tailored line.',
      finishes: [
        { name: 'Obsidian Polish', hex: '#171719' },
        { name: 'Mahogany Grain', hex: '#4e2720' },
      ],
      specs: {
        Upper: 'Polished Calfskin',
        Hardware: 'Brushed Nickel Buckle',
        Sole: 'Weather-Sealed Welt',
        Care: 'Wax & Cedar Trees',
      },
    },
    {
      id: 'meher-ankle-boot',
      name: 'Meher Suede-Cuff Boot',
      category: 'women',
      categoryLabel: 'Women',
      construction: 'Stacked Heel',
      badge: 'Signature',
      priceUSD: 175,
      image: 'assets/women-boot.jpg',
      alt: 'Chestnut brown leather women’s ankle boots with suede collar trim',
      desc: 'Supple hazelnut leather paired with a tonal suede fold-over collar and a balanced 65 mm stacked wooden block heel engineered for effortless poise.',
      finishes: [
        { name: 'Chestnut Suede Trim', hex: '#7a4f32' },
        { name: 'Espresso Bean', hex: '#34241b' },
      ],
      specs: {
        Upper: 'Smooth Calf & Suede',
        Heel: '65 mm Balanced Block',
        Insole: 'Memory-Foam Leather',
        Closure: 'Concealed Side Zip',
      },
    },
    {
      id: 'noor-studio-mule',
      name: 'Noor Minimalist Mule',
      category: 'women',
      categoryLabel: 'Women',
      construction: 'Sacchetto Flex',
      badge: 'New Arrival',
      priceUSD: 120,
      image: 'assets/women-mule.jpg',
      alt: 'Sleek black slip-on flat leather mules photographed overhead on taupe linen',
      desc: 'Softly squared toe and glove-light leather lining create an understated daily slide that slips effortlessly under tailored trousers or resort linen.',
      finishes: [
        { name: 'Satin Black', hex: '#1a1919' },
        { name: 'Warm Sand', hex: '#c8b298' },
        { name: 'Oxblood Wine', hex: '#5e2320' },
      ],
      specs: {
        Upper: 'Supple Nappa',
        Lining: 'Sacchetto Glove Fit',
        Sole: 'Buffed Leather Flat',
        Weight: 'Ultra-Light 180 g',
      },
    },
    {
      id: 'sana-atelier-pump',
      name: 'Sana Evening Pump',
      category: 'women',
      categoryLabel: 'Women',
      construction: 'Arch-Balanced',
      badge: null,
      priceUSD: 155,
      image: 'assets/women-pump.jpg',
      alt: 'Classic black pointed-toe leather stiletto pumps resting on warm camel hide',
      desc: 'A timeless pointed silhouette with reinforced internal arch pitch and cushioned forefoot pad, designed to hold its poise through long celebrations.',
      finishes: [
        { name: 'Classic Noir', hex: '#161617' },
        { name: 'Nude Almond', hex: '#bfa084' },
      ],
      specs: {
        Upper: 'Lustre Calfskin',
        Heel: '85 mm Sculpted Pitch',
        Lining: 'Padded Kidskin',
        Origin: 'SR Master Atelier',
      },
    },
    {
      id: 'junior-oxblood-boot',
      name: 'Heritage Junior Lace-Up',
      category: 'children',
      categoryLabel: 'Children',
      construction: 'Flex Stitch',
      badge: 'Heirloom',
      priceUSD: 85,
      image: 'assets/child-oxblood.jpg',
      imgPos: 'center 76%',
      alt: 'Handcrafted dark oxblood brown leather children’s boots with burgundy laces',
      desc: 'Generously rounded toe box with supple ankle padding and rich waxed laces. Crafted to handle spirited playgrounds and family occasions alike.',
      finishes: [
        { name: 'Oxblood Chestnut', hex: '#5a2821' },
        { name: 'Classic Tan', hex: '#9e6a3d' },
      ],
      specs: {
        Upper: 'Vegetable-Tanned Hide',
        Lining: 'Chrome-Free Leather',
        Sole: 'Non-Slip Crepe Blend',
        Sizes: 'EU 22 – 34',
      },
    },
    {
      id: 'junior-tan-chelsea',
      name: 'Little Nomad Chelsea Boot',
      category: 'children',
      categoryLabel: 'Children',
      construction: 'Easy Pull-On',
      badge: 'Popular',
      priceUSD: 78,
      image: 'assets/child-chelsea.jpg',
      alt: 'Pair of warm tan leather children’s pull-on Chelsea boots on aged wood',
      desc: 'Elastic side gussets and woven heel tabs let young explorers step in independently. Double-stitched toe accents guard against everyday scuffs.',
      finishes: [
        { name: 'Honey Ochre', hex: '#b57b3c' },
        { name: 'Espresso Bark', hex: '#3d2a1e' },
      ],
      specs: {
        Upper: 'Oiled Pull-Up Leather',
        Insole: 'Removable Cushioned',
        Sole: 'Flexible Grip Rubber',
        Care: 'Wipe & Balm',
      },
    },
    {
      id: 'junior-ivory-walker',
      name: 'First-Steps Ivory Bootie',
      category: 'children',
      categoryLabel: 'Children',
      construction: 'Soft-Sole',
      badge: 'Gift Boxed',
      priceUSD: 68,
      image: 'assets/child-ivory.jpg',
      imgPos: 'center 78%',
      alt: 'Sculptural minimalist white leather baby bootie on matte black studio backdrop',
      desc: 'Feather-soft unbleached leather designed around pediatric guidance for new walkers. Presented in an heirloom SR monogram keepsake box.',
      finishes: [
        { name: 'Chalk Ivory', hex: '#e8e4dc' },
        { name: 'Warm Camel', hex: '#b38b66' },
      ],
      specs: {
        Upper: 'Supple Lambskin',
        Lining: 'Breathable Natural',
        Sole: 'Flexible Soft Suede',
        Packaging: 'SR Keepsake Box',
      },
    },
  ];

  // State
  const state = {
    currency: 'USD',
    filter: 'all',
    sort: 'featured',
    region: 'americas',
    sizeGuideCat: 'men',
    modalProduct: null,
    modalFinishIdx: 0,
    modalSizeIdx: 2,
    modalUnit: 'EU',
    bag: loadBag(),
  };

  function loadBag() {
    try {
      const raw = localStorage.getItem('sr_shoes_bag_v1');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem('sr_shoes_bag_v1', JSON.stringify(state.bag));
    } catch {
      // Ignore storage quota issues in sandboxed iframes
    }
  }

  function formatMoney(usdAmount) {
    const cfg = CURRENCIES[state.currency];
    const converted = Math.round(usdAmount * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
  }

  // Toast Feedback
  let toastTimer;
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2700);
  }

  // Render Catalog Grid
  const productGrid = document.getElementById('product-grid');

  function getFilteredProducts() {
    let list = state.filter === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === state.filter);

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.priceUSD - a.priceUSD);
    }
    return list;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    productGrid.innerHTML = items.map((p, idx) => `
      <article class="product-card" style="animation-delay:${idx * 55}ms">
        <div class="product-card__media">
          ${p.badge ? `<span class="product-card__tag">${p.badge}</span>` : ''}
          <img src="${p.image}" alt="${p.alt}"${p.imgPos ? ` style="object-position:${p.imgPos};"` : ''} />
          <div class="product-card__overlay">
            <button type="button" class="card-action-btn" data-quick-view="${p.id}" id="qv-${p.id}">Quick View</button>
            <button type="button" class="card-action-btn card-action-btn--dark" data-quick-add="${p.id}" id="qa-${p.id}">+ Add Pair</button>
          </div>
        </div>
        <div class="product-card__meta">
          <span>${p.categoryLabel}</span>
          <span>${p.construction}</span>
        </div>
        <h3 class="product-card__title">
          <button type="button" data-quick-view="${p.id}">${p.name}</button>
        </h3>
        <div class="product-card__foot">
          <span class="product-card__price">${formatMoney(p.priceUSD)}</span>
          <div class="swatches" title="${p.finishes.map((f) => f.name).join(', ')}">
            ${p.finishes.map((f) => `<span class="swatch" style="background-color:${f.hex};" aria-label="${f.name}"></span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }

  // Filter Tabs & Category Jump
  const filterTabs = document.querySelectorAll('.filter-tab');
  function setCategoryFilter(cat, shouldScroll = false) {
    state.filter = cat;
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === cat;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
    if (shouldScroll) {
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => setCategoryFilter(tab.dataset.filter, false));
  });

  document.querySelectorAll('[data-jump-category]').forEach((el) => {
    el.addEventListener('click', () => setCategoryFilter(el.dataset.jumpCategory, true));
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  // Currency Conversion
  const currencySelect = document.getElementById('currency-select');
  const mobileCurrencySelect = document.getElementById('mobile-currency-select');

  function updateCurrency(code) {
    state.currency = CURRENCIES[code] ? code : 'USD';
    currencySelect.value = state.currency;
    mobileCurrencySelect.value = state.currency;
    document.getElementById('top-free-threshold').textContent = formatMoney(FREE_SHIP_USD);
    renderCatalog();
    renderBag();
    if (state.modalProduct) {
      document.getElementById('modal-price').textContent = formatMoney(state.modalProduct.priceUSD);
      updateModalWaLink();
    }
  }

  currencySelect.addEventListener('change', (e) => updateCurrency(e.target.value));
  mobileCurrencySelect.addEventListener('change', (e) => updateCurrency(e.target.value));

  // Product Quick-View Modal
  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalFinishes = document.getElementById('modal-finishes');
  const modalFinishName = document.getElementById('modal-finish-name');
  const modalSizes = document.getElementById('modal-sizes');
  const modalSpecs = document.getElementById('modal-specs');
  const modalWaLink = document.getElementById('modal-wa-link');

  function updateModalWaLink() {
    const p = state.modalProduct;
    if (!p || !modalWaLink) return;
    const finish = p.finishes[state.modalFinishIdx].name;
    const sizeObj = SIZE_SCALES[p.category][state.modalSizeIdx];
    const sizeLabel = `${state.modalUnit} ${sizeObj[state.modalUnit]}`;
    const text = `Assalam-o-Alaikum ${CONTACT.brand}, I am interested in:\n- ${p.name} (${p.categoryLabel})\n- Finish: ${finish}\n- Size: ${sizeLabel}\n- Listed Price: ${formatMoney(p.priceUSD)}\n\nPlease share availability and delivery details.`;
    modalWaLink.href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function renderModalOptions() {
    const p = state.modalProduct;
    if (!p) return;

    modalFinishName.textContent = p.finishes[state.modalFinishIdx].name;
    modalFinishes.innerHTML = p.finishes.map((f, i) => `
      <button type="button" class="finish-pill ${i === state.modalFinishIdx ? 'is-active' : ''}" data-finish-idx="${i}">
        <span class="swatch" style="background:${f.hex};"></span>
        <span>${f.name}</span>
      </button>
    `).join('');

    const scale = SIZE_SCALES[p.category];
    if (state.modalSizeIdx >= scale.length) state.modalSizeIdx = 2;
    modalSizes.innerHTML = scale.slice(0, 5).map((s, i) => `
      <button type="button" class="size-btn ${i === state.modalSizeIdx ? 'is-active' : ''}" data-size-idx="${i}">
        ${s[state.modalUnit]}
      </button>
    `).join('');

    modalSpecs.innerHTML = Object.entries(p.specs).map(([k, v]) => `
      <div><strong>${k}:</strong> ${v}</div>
    `).join('');

    updateModalWaLink();
  }

  function openModal(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    state.modalProduct = p;
    state.modalFinishIdx = 0;
    state.modalSizeIdx = 2;

    modalImg.src = p.image;
    modalImg.alt = p.alt;
    modalImg.style.objectFit = p.id === 'sialkot-oxford' ? 'contain' : 'cover';
    modalImg.style.backgroundColor = p.id === 'sialkot-oxford' ? '#f3f3f3' : '';
    modalImg.style.objectPosition = p.imgPos || 'center';
    modalCategory.textContent = `${p.categoryLabel} · ${p.construction}`;
    modalTitle.textContent = p.name;
    modalPrice.textContent = formatMoney(p.priceUSD);
    modalDesc.textContent = p.desc;

    renderModalOptions();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!bagDrawer.classList.contains('is-open') && !mobileDrawer.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
    state.modalProduct = null;
  }

  modalFinishes.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-finish-idx]');
    if (!btn) return;
    state.modalFinishIdx = Number(btn.dataset.finishIdx);
    renderModalOptions();
  });

  modalSizes.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-size-idx]');
    if (!btn) return;
    state.modalSizeIdx = Number(btn.dataset.sizeIdx);
    renderModalOptions();
  });

  document.querySelectorAll('.size-unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modalUnit = btn.dataset.unit;
      document.querySelectorAll('.size-unit-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderModalOptions();
    });
  });

  document.getElementById('modal-add-btn').addEventListener('click', () => {
    const p = state.modalProduct;
    if (!p) return;
    const finish = p.finishes[state.modalFinishIdx].name;
    const sizeObj = SIZE_SCALES[p.category][state.modalSizeIdx];
    const sizeLabel = `${state.modalUnit} ${sizeObj[state.modalUnit]}`;
    addToBag(p.id, finish, sizeLabel);
    closeModal();
    openBag();
  });

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', closeModal);

  // Delegate Product Grid clicks
  productGrid.addEventListener('click', (e) => {
    const qv = e.target.closest('[data-quick-view]');
    if (qv) {
      openModal(qv.dataset.quickView);
      return;
    }
    const qa = e.target.closest('[data-quick-add]');
    if (qa) {
      const p = PRODUCTS.find((item) => item.id === qa.dataset.quickAdd);
      if (!p) return;
      const defaultSize = SIZE_SCALES[p.category][2];
      addToBag(p.id, p.finishes[0].name, `EU ${defaultSize.EU}`);
      showToast(`Added ${p.name} to Bag`);
    }
  });

  // Shopping Bag Drawer
  const bagDrawer = document.getElementById('bag-drawer');
  const bagItemsContainer = document.getElementById('bag-items-container');
  const bagCountEl = document.getElementById('bag-count');
  const bagConfirmBox = document.getElementById('bag-confirm-box');

  function addToBag(productId, finish, sizeLabel) {
    const key = `${productId}__${finish}__${sizeLabel}`;
    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ key, productId, finish, sizeLabel, qty: 1 });
    }
    bagConfirmBox.style.display = 'none';
    saveBag();
    renderBag();
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
    bagCountEl.textContent = String(totalCount);

    let subtotalUSD = 0;
    if (state.bag.length === 0) {
      bagItemsContainer.innerHTML = `
        <div class="bag-empty">
          <p>Your bag is currently empty.</p>
          <span>Explore Men’s, Women’s, or Children’s releases to begin.</span>
        </div>
      `;
    } else {
      bagItemsContainer.innerHTML = state.bag.map((item) => {
        const p = PRODUCTS.find((prod) => prod.id === item.productId);
        if (!p) return '';
        subtotalUSD += p.priceUSD * item.qty;
        return `
          <div class="bag-item">
            <img src="${p.image}" alt="${p.alt}" />
            <div>
              <div class="bag-item__title">${p.name}</div>
              <div class="bag-item__meta">${item.finish} · ${item.sizeLabel}</div>
              <div class="bag-item__row">
                <div class="qty-stepper">
                  <button type="button" data-bag-dec="${item.key}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-bag-inc="${item.key}" aria-label="Increase quantity">+</button>
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem;">
                  <span class="tabular" style="font-size:0.88rem;font-weight:500;">${formatMoney(p.priceUSD * item.qty)}</span>
                  <button type="button" class="bag-remove" data-bag-rm="${item.key}">Remove</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    const freeThresholdUSD = 180;
    const regionCfg = SHIPPING_REGIONS[state.region];
    const isFree = subtotalUSD >= freeThresholdUSD || regionCfg.feeUSD === 0;
    const shippingUSD = state.bag.length === 0 ? 0 : (isFree ? 0 : regionCfg.feeUSD);

    const progressPct = Math.min(100, (subtotalUSD / freeThresholdUSD) * 100);
    document.getElementById('shipping-meter-fill').style.width = `${progressPct}%`;
    document.getElementById('shipping-bar-text').textContent =
      subtotalUSD >= freeThresholdUSD
        ? 'Unlocked: Complimentary express worldwide delivery.'
        : `Add ${formatMoney(freeThresholdUSD - subtotalUSD)} more for complimentary worldwide delivery.`;

    document.getElementById('bag-subtotal').textContent = formatMoney(subtotalUSD);
    document.getElementById('bag-shipping').textContent = shippingUSD === 0 && state.bag.length > 0 ? 'Complimentary' : formatMoney(shippingUSD);
    document.getElementById('bag-grand-total').textContent = formatMoney(subtotalUSD + shippingUSD);
    document.getElementById('bag-checkout-btn').disabled = state.bag.length === 0;
    document.getElementById('bag-checkout-btn').style.opacity = state.bag.length === 0 ? '0.45' : '1';
  }

  bagItemsContainer.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-bag-inc]');
    const dec = e.target.closest('[data-bag-dec]');
    const rm = e.target.closest('[data-bag-rm]');
    if (inc) {
      const item = state.bag.find((i) => i.key === inc.dataset.bagInc);
      if (item) item.qty += 1;
    } else if (dec) {
      const item = state.bag.find((i) => i.key === dec.dataset.bagDec);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) state.bag = state.bag.filter((i) => i.key !== item.key);
      }
    } else if (rm) {
      state.bag = state.bag.filter((i) => i.key !== rm.dataset.bagRm);
    } else {
      return;
    }
    bagConfirmBox.style.display = 'none';
    saveBag();
    renderBag();
  });

  document.getElementById('bag-region-select').addEventListener('change', (e) => {
    state.region = e.target.value;
    syncMapRegion(state.region);
    renderBag();
  });

  document.getElementById('bag-checkout-btn').addEventListener('click', () => {
    if (state.bag.length === 0) return;
    const region = SHIPPING_REGIONS[state.region];
    const orderRef = `SR-${Math.floor(100000 + Math.random() * 900000)}`;

    let subtotalUSD = 0;
    const itemLines = state.bag.map((item, idx) => {
      const p = PRODUCTS.find((prod) => prod.id === item.productId);
      if (!p) return '';
      subtotalUSD += p.priceUSD * item.qty;
      return `${idx + 1}. ${p.name} — ${item.finish}, ${item.sizeLabel} x${item.qty} (${formatMoney(p.priceUSD * item.qty)})`;
    }).filter(Boolean);

    const isFree = subtotalUSD >= FREE_SHIP_USD || region.feeUSD === 0;
    const shippingUSD = isFree ? 0 : region.feeUSD;
    const shippingLabel = shippingUSD === 0 ? 'Complimentary' : formatMoney(shippingUSD);
    const totalLabel = formatMoney(subtotalUSD + shippingUSD);

    const msg = [
      `Assalam-o-Alaikum ${CONTACT.brand}!`,
      `New Order Request (${orderRef}):`,
      '',
      ...itemLines,
      '',
      `Destination: ${region.label} (${region.days})`,
      `Subtotal: ${formatMoney(subtotalUSD)}`,
      `Shipping: ${shippingLabel}`,
      `Estimated Total: ${totalLabel}`,
      '',
      'Please confirm stock and payment details.',
    ].join('\n');

    const waUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    const mailUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`SR Shoes Order ${orderRef}`)}&body=${encodeURIComponent(msg)}`;

    bagConfirmBox.innerHTML = `
      <strong>Order Ready · ${orderRef}</strong><br/>
      Dispatch to <em>${region.label}</em> (${region.days}). Confirm directly via WhatsApp or email:
      <div class="bag-confirm-actions">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Send on WhatsApp →</a>
        <a href="${mailUrl}">Send via Email</a>
      </div>
    `;
    bagConfirmBox.style.display = 'block';
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast(`Order ${orderRef} ready for WhatsApp`);
  });

  function openBag() {
    bagDrawer.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeBag() {
    bagDrawer.classList.remove('is-open');
    bagDrawer.setAttribute('aria-hidden', 'true');
    if (!modal.classList.contains('is-open') && !mobileDrawer.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  document.getElementById('open-bag-btn').addEventListener('click', openBag);
  document.getElementById('footer-open-bag').addEventListener('click', openBag);
  document.getElementById('bag-close-btn').addEventListener('click', closeBag);
  document.getElementById('bag-backdrop').addEventListener('click', closeBag);

  // Mobile Menu Drawer
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBtn = document.getElementById('mobile-menu-btn');

  function openMobileMenu() {
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBtn.setAttribute('aria-expanded', 'false');
    if (!modal.classList.contains('is-open') && !bagDrawer.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  mobileBtn.addEventListener('click', openMobileMenu);
  document.getElementById('mobile-menu-close').addEventListener('click', closeMobileMenu);
  document.getElementById('mobile-drawer-backdrop').addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.mobile-nav-link').forEach((link) => link.addEventListener('click', closeMobileMenu));

  // Keyboard Escape Support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('is-open')) closeModal();
      if (bagDrawer.classList.contains('is-open')) closeBag();
      if (mobileDrawer.classList.contains('is-open')) closeMobileMenu();
    }
  });

  // Craftsmanship Accordion
  document.querySelectorAll('.craft-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.craft;
      document.querySelectorAll('.craft-tab').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-expanded', String(active));
      });
      document.querySelectorAll('.craft-panel').forEach((panel) => {
        panel.classList.toggle('is-open', panel.id === `craft-panel-${idx}`);
      });
    });
  });

  // Worldwide Shipping Map Synchronization
  function syncMapRegion(regionKey) {
    state.region = regionKey;
    document.querySelectorAll('.region-row').forEach((row) => {
      row.classList.toggle('is-active', row.dataset.region === regionKey);
    });
    document.querySelectorAll('.map-route').forEach((path) => {
      path.classList.toggle('is-active', path.dataset.route === regionKey);
    });
    document.querySelectorAll('.map-hub-dot').forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.hub === regionKey);
    });
    const info = SHIPPING_REGIONS[regionKey];
    if (info) {
      document.getElementById('map-active-summary').innerHTML = `<strong>Selected Corridor:</strong> ${info.summary}`;
    }
    const bagRegionSel = document.getElementById('bag-region-select');
    if (bagRegionSel && bagRegionSel.value !== regionKey) bagRegionSel.value = regionKey;
  }

  document.querySelectorAll('.region-row').forEach((row) => {
    row.addEventListener('click', () => {
      syncMapRegion(row.dataset.region);
      renderBag();
    });
  });

  document.querySelectorAll('.map-hub-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      syncMapRegion(dot.dataset.hub);
      renderBag();
    });
  });

  // International Size Guide Table
  const sizeTableBody = document.getElementById('size-table-body');
  function renderSizeGuide(cat) {
    state.sizeGuideCat = cat;
    sizeTableBody.innerHTML = SIZE_SCALES[cat].map((row) => `
      <tr>
        <td><strong>${row.EU}</strong></td>
        <td>${row.US}</td>
        <td>${row.UK}</td>
        <td>${row.cm} cm</td>
      </tr>
    `).join('');
  }

  document.querySelectorAll('.size-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.size-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderSizeGuide(tab.dataset.sizeCat);
    });
  });

  // Newsletter Signup
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    const msg = document.getElementById('newsletter-msg');
    const email = input.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = '#5e2320';
      return;
    }
    msg.textContent = 'Welcome to the SR Private Dispatch. You are on the early-access list.';
    msg.style.color = '#6c3e1b';
    input.value = '';
    showToast('Subscribed to SR Private Dispatch');
  });

  // Sticky Header Border on Scroll
  const siteHeader = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
  }, { passive: true });

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Initial Render
  renderCatalog();
  renderSizeGuide('men');
  syncMapRegion(state.region);
  renderBag();
})();
