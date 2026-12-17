document.addEventListener('DOMContentLoaded', function () {
  ApniDukaan.renderLayout('sell');

  var currentUser = ApniDukaan.getCurrentUser();
  var shopInput = document.getElementById('sell-shop-name');
  var areaSelect = document.getElementById('sell-area');
  var titleInput = document.getElementById('sell-title');
  var catSelect = document.getElementById('sell-category');
  var priceInput = document.getElementById('sell-price');
  var stockInput = document.getElementById('sell-stock');
  var unitInput = document.getElementById('sell-unit');
  var photoInput = document.getElementById('sell-photo');
  var uploadLabel = document.getElementById('upload-label-text');
  var descInput = document.getElementById('sell-description');
  var formEl = document.getElementById('sell-form');
  var errorEl = document.getElementById('sell-error');
  var successBanner = document.getElementById('sell-success-banner');
  var successText = document.getElementById('sell-success-text');
  var previewCard = document.getElementById('sell-preview-card');
  var listingsCard = document.getElementById('seller-listings-card');
  var listingsTitle = document.getElementById('seller-listings-title');
  var listingsUl = document.getElementById('seller-listings-ul');

  var uploadedPhoto = '';

  ApniDukaan.INDORE_AREAS.forEach(function (area) {
    var opt = document.createElement('option');
    opt.value = area;
    opt.textContent = area;
    areaSelect.appendChild(opt);
  });

  ApniDukaan.CATEGORIES.forEach(function (cat) {
    var opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    catSelect.appendChild(opt);
  });

  if (currentUser) {
    if (currentUser.shopName) shopInput.value = currentUser.shopName;
    if (currentUser.area) areaSelect.value = currentUser.area;
  }

  function renderPreview() {
    var cat = catSelect.value;
    var activeImg = uploadedPhoto || ApniDukaan.CATEGORY_DEFAULT_IMAGES[cat];
    var title = titleInput.value.trim() || 'Your Product Name';
    var shop = shopInput.value.trim() || 'Your Indore Shop';
    var area = areaSelect.value;
    var unit = unitInput.value.trim() || '1 piece';
    var price = Math.max(1, Number(priceInput.value) || 0);

    previewCard.innerHTML =
      '<div class="product-image-wrap">' +
      '<img src="' + ApniDukaan.escapeHtml(activeImg) + '" alt="Preview">' +
      '</div>' +
      '<div class="product-body">' +
      '<div>' +
      '<div class="product-meta"><strong>' + ApniDukaan.escapeHtml(cat) + '</strong> · ' + ApniDukaan.escapeHtml(shop) + ', ' + ApniDukaan.escapeHtml(area) + '</div>' +
      '<h3 class="product-title">' + ApniDukaan.escapeHtml(title) + '</h3>' +
      '<p class="product-unit">' + ApniDukaan.escapeHtml(unit) + '</p>' +
      '</div>' +
      '<div class="product-footer">' +
      '<div class="product-price">' + ApniDukaan.formatINR(price) + '</div>' +
      '</div>' +
      '</div>';
  }

  function renderSellerListings() {
    var custom = ApniDukaan.getCustomProducts();
    if (custom.length === 0) {
      listingsCard.style.display = 'none';
      return;
    }
    listingsCard.style.display = 'block';
    listingsTitle.textContent = 'Added Products (' + custom.length + ')';
    listingsUl.innerHTML = custom
      .map(function (item) {
        return (
          '<li>' +
          '<div style="min-width:0;">' +
          '<p style="font-size:0.875rem;font-weight:600;color:#0f172a;">' + ApniDukaan.escapeHtml(item.name) + '</p>' +
          '<p style="font-size:0.75rem;color:#64748b;">' + ApniDukaan.escapeHtml(item.shopName) + ' · ' + ApniDukaan.formatINR(item.price) + '</p>' +
          '</div>' +
          '<button type="button" class="delete-btn" data-del-id="' + ApniDukaan.escapeHtml(item.id) + '" aria-label="Remove product">🗑</button>' +
          '</li>'
        );
      })
      .join('');

    listingsUl.querySelectorAll('[data-del-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-del-id');
        ApniDukaan.saveCustomProducts(
          ApniDukaan.getCustomProducts().filter(function (p) {
            return p.id !== id;
          })
        );
        ApniDukaan.saveCart(
          ApniDukaan.getCart().filter(function (c) {
            return c.product.id !== id;
          })
        );
        renderSellerListings();
      });
    });
  }

  photoInput.addEventListener('change', function () {
    var file = photoInput.files && photoInput.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      errorEl.textContent = 'Please choose an image smaller than 2 MB.';
      errorEl.style.display = 'block';
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      if (typeof reader.result === 'string') {
        uploadedPhoto = reader.result;
        uploadLabel.textContent = 'Custom photo selected';
        errorEl.style.display = 'none';
        renderPreview();
      }
    };
    reader.readAsDataURL(file);
  });

  [shopInput, areaSelect, titleInput, catSelect, priceInput, unitInput].forEach(function (el) {
    el.addEventListener('input', renderPreview);
    el.addEventListener('change', renderPreview);
  });

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    errorEl.style.display = 'none';

    var shop = shopInput.value.trim();
    var title = titleInput.value.trim();
    var desc = descInput.value.trim();
    var price = Math.max(1, Number(priceInput.value) || 0);
    var stock = Math.max(1, Number(stockInput.value) || 1);
    var cat = catSelect.value;
    var area = areaSelect.value;

    if (!shop || !title || !desc) {
      errorEl.textContent = 'Please fill in the product name, shop name, and description.';
      errorEl.style.display = 'block';
      return;
    }

    var newProduct = {
      id: 'seller-' + Date.now(),
      name: title,
      category: cat,
      price: price,
      unit: unitInput.value.trim() || '1 piece',
      shopName: shop,
      area: area,
      shopRegId: 'IND-' + area.slice(0, 2).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 8999),
      rating: 4.8,
      reviewCount: 1,
      stock: stock,
      image: uploadedPhoto || ApniDukaan.CATEGORY_DEFAULT_IMAGES[cat],
      description: desc,
      details: ['Registered Indore shop', 'Home delivery available'],
      isCustomSellerListing: true,
    };

    var list = ApniDukaan.getCustomProducts();
    list.unshift(newProduct);
    ApniDukaan.saveCustomProducts(list);

    successText.innerHTML = '✓ <strong>' + ApniDukaan.escapeHtml(newProduct.name) + '</strong> has been added to the Products page.';
    successBanner.style.display = 'flex';

    titleInput.value = '';
    descInput.value = '';
    priceInput.value = '750';
    stockInput.value = '15';
    uploadedPhoto = '';
    uploadLabel.textContent = 'Upload product photo';

    renderPreview();
    renderSellerListings();
  });

  renderPreview();
  renderSellerListings();
});