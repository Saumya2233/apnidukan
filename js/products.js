document.addEventListener('DOMContentLoaded', function () {
  ApniDukaan.renderLayout('products');

  var params = new URLSearchParams(window.location.search);
  var searchQuery = params.get('q') || '';
  var selectedCategory = params.get('category') || 'All';
  var selectedArea = 'All';
  var sortBy = 'featured';

  var searchInput = document.getElementById('catalog-search');
  var areaSelect = document.getElementById('catalog-area');
  var sortSelect = document.getElementById('catalog-sort');
  var tabsWrap = document.getElementById('category-tabs');
  var resetBtn = document.getElementById('reset-filters-btn');
  var emptyResetBtn = document.getElementById('empty-reset-btn');
  var countEl = document.getElementById('catalog-count');
  var gridEl = document.getElementById('catalog-grid');
  var emptyEl = document.getElementById('catalog-empty');

  ApniDukaan.INDORE_AREAS.forEach(function (area) {
    var opt = document.createElement('option');
    opt.value = area;
    opt.textContent = area;
    areaSelect.appendChild(opt);
  });

  if (searchInput) searchInput.value = searchQuery;

  function renderTabs() {
    var list = ['All'].concat(ApniDukaan.CATEGORIES);
    tabsWrap.innerHTML = list
      .map(function (cat) {
        var active = selectedCategory === cat ? 'active' : '';
        return (
          '<button type="button" class="cat-tab ' +
          active +
          '" data-cat="' +
          ApniDukaan.escapeHtml(cat) +
          '">' +
          ApniDukaan.escapeHtml(cat) +
          '</button>'
        );
      })
      .join('');

    tabsWrap.querySelectorAll('.cat-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedCategory = btn.getAttribute('data-cat');
        renderTabs();
        renderCatalog();
      });
    });
  }

  function renderCatalog() {
    var allProducts = ApniDukaan.getAllProducts();
    var q = searchQuery.trim().toLowerCase();

    var filtered = allProducts.filter(function (item) {
      var matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      var matchArea = selectedArea === 'All' || item.area === selectedArea;
      var matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shopName.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchArea && matchQ;
    });

    filtered.sort(function (a, b) {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

    countEl.textContent =
      'Showing ' + filtered.length + ' of ' + allProducts.length + ' verified shop items';

    var hasActive =
      searchQuery.trim() !== '' || selectedCategory !== 'All' || selectedArea !== 'All';
    resetBtn.style.display = hasActive ? 'inline-block' : 'none';

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.style.display = 'block';
    } else {
      emptyEl.style.display = 'none';
      ApniDukaan.renderProductGrid(gridEl, filtered);
    }
  }

  function resetAll() {
    searchQuery = '';
    selectedCategory = 'All';
    selectedArea = 'All';
    sortBy = 'featured';
    searchInput.value = '';
    areaSelect.value = 'All';
    sortSelect.value = 'featured';
    renderTabs();
    renderCatalog();
  }

  searchInput.addEventListener('input', function () {
    searchQuery = searchInput.value;
    renderCatalog();
  });

  areaSelect.addEventListener('change', function () {
    selectedArea = areaSelect.value;
    renderCatalog();
  });

  sortSelect.addEventListener('change', function () {
    sortBy = sortSelect.value;
    renderCatalog();
  });

  resetBtn.addEventListener('click', resetAll);
  emptyResetBtn.addEventListener('click', resetAll);

  renderTabs();
  renderCatalog();
});