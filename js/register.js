document.addEventListener('DOMContentLoaded', function () {
  ApniDukaan.renderLayout('register');

  if (ApniDukaan.getCurrentUser()) {
    window.location.href = 'login.html';
    return;
  }

  var role = 'Customer';
  var sellerFields = document.getElementById('seller-extra-fields');
  var shopInput = document.getElementById('reg-shop');
  var areaSelect = document.getElementById('reg-area');
  var errorEl = document.getElementById('register-error');
  var formEl = document.getElementById('register-form');

  ApniDukaan.INDORE_AREAS.forEach(function (area) {
    var opt = document.createElement('option');
    opt.value = area;
    opt.textContent = area;
    areaSelect.appendChild(opt);
  });

  document.querySelectorAll('.role-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      role = btn.getAttribute('data-role');
      document.querySelectorAll('.role-btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      sellerFields.style.display = role === 'Seller' ? 'grid' : 'none';
      shopInput.required = role === 'Seller';
    });
  });

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    errorEl.style.display = 'none';

    var name = document.getElementById('reg-name').value.trim();
    var phone = document.getElementById('reg-phone').value.trim();
    var email = document.getElementById('reg-email').value.trim();
    var password = document.getElementById('reg-password').value;
    var shopName = shopInput.value.trim();

    if (!name || !email || !password) {
      errorEl.textContent = 'Please complete all required fields.';
      errorEl.style.display = 'block';
      return;
    }

    if (role === 'Seller' && !shopName) {
      errorEl.textContent = 'Please enter your Indore shop name.';
      errorEl.style.display = 'block';
      return;
    }

    var accounts = ApniDukaan.getAccounts();
    var exists = accounts.some(function (a) {
      return a.account.email.toLowerCase() === email.toLowerCase();
    });

    if (exists) {
      errorEl.textContent = 'An account with this email already exists. Please sign in instead.';
      errorEl.style.display = 'block';
      return;
    }

    var account = {
      id: 'usr-' + Date.now(),
      name: name,
      email: email,
      phone: phone || '98260-00000',
      role: role,
      shopName: role === 'Seller' ? shopName : undefined,
      area: role === 'Seller' ? areaSelect.value : undefined,
    };

    accounts.push({ account: account, password: password });
    ApniDukaan.saveAccounts(accounts);
    ApniDukaan.setCurrentUser(account);
    window.location.href = 'login.html';
  });
});