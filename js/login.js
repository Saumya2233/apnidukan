document.addEventListener('DOMContentLoaded', function () {
  ApniDukaan.renderLayout('login');

  var container = document.getElementById('login-view-container');

  function render() {
    var user = ApniDukaan.getCurrentUser();
    var orders = ApniDukaan.getOrders();

    if (user) {
      container.innerHTML =
        '<section class="account-wrapper">' +
        '<div class="card-box">' +
        '<div class="account-header">' +
        '<div style="display:flex;align-items:center;gap:14px;">' +
        '<div class="avatar-circle">' + ApniDukaan.escapeHtml(user.name.charAt(0).toUpperCase()) + '</div>' +
        '<div>' +
        '<h1 style="font-size:1.25rem;font-weight:700;">' + ApniDukaan.escapeHtml(user.name) + '</h1>' +
        '<p style="font-size:0.875rem;color:#475569;">' + ApniDukaan.escapeHtml(user.role) + ' · ' + ApniDukaan.escapeHtml(user.email) + (user.shopName ? ' · ' + ApniDukaan.escapeHtml(user.shopName) : '') + '</p>' +
        '</div>' +
        '</div>' +
        '<button type="button" id="signout-btn" class="btn-outline">Sign Out</button>' +
        '</div>' +
        '<div style="display:flex;gap:12px;margin:20px 0;">' +
        '<a href="products.html" class="btn-dark">Browse Products</a>' +
        '<a href="sell.html" class="btn-yellow" style="padding:10px 16px;font-size:0.875rem;">List a Product</a>' +
        '</div>' +
        '<div>' +
        '<h2 style="font-size:1rem;">Recent Orders (' + orders.length + ')</h2>' +
        (orders.length === 0
          ? '<p style="font-size:0.875rem;color:#64748b;margin-top:8px;">You have not placed any orders yet.</p>'
          : '<ul class="orders-list">' +
            orders
              .map(function (o) {
                return (
                  '<li>' +
                  '<div><strong>Order <span style="font-family:\'JetBrains Mono\',monospace;">' + ApniDukaan.escapeHtml(o.id) + '</span> · ' + ApniDukaan.escapeHtml(o.status) + '</strong>' +
                  '<div style="font-size:0.75rem;color:#64748b;">' + ApniDukaan.escapeHtml(o.createdAt) + ' · ' + o.items.length + ' item(s) · ' + ApniDukaan.escapeHtml(o.paymentMethod) + '</div></div>' +
                  '<div style="font-family:\'JetBrains Mono\',monospace;font-weight:600;">' + ApniDukaan.formatINR(o.total) + '</div>' +
                  '</li>'
                );
              })
              .join('') +
            '</ul>') +
        '</div>' +
        '</div>' +
        '</section>';

      document.getElementById('signout-btn').addEventListener('click', function () {
        ApniDukaan.setCurrentUser(null);
        ApniDukaan.renderLayout('login');
        render();
      });
      return;
    }

    container.innerHTML =
      '<section class="auth-wrapper">' +
      '<div class="card-box">' +
      '<h1 class="auth-title">Sign in to Apni Dukaan</h1>' +
      '<p class="auth-subtitle">Access your saved orders or manage your Indore shop listings.</p>' +
      '<div id="login-error" class="alert-error" style="display:none;margin-bottom:14px;"></div>' +
      '<form id="login-form" class="auth-form">' +
      '<div class="form-group"><label for="login-email">Email Address</label><input id="login-email" type="email" required class="form-input" placeholder="you@example.com"></div>' +
      '<div class="form-group"><label for="login-password">Password</label><input id="login-password" type="password" required minlength="4" class="form-input" placeholder="••••••••"></div>' +
      '<button type="submit" class="btn-yellow" style="width:100%;padding:11px;font-size:0.875rem;">Sign In</button>' +
      '</form>' +
      '<div class="auth-switch">New to Apni Dukaan? <a href="register.html">Register now</a></div>' +
      '</div>' +
      '</section>';

    document.getElementById('login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('login-email').value.trim();
      var password = document.getElementById('login-password').value;
      var errEl = document.getElementById('login-error');

      var accounts = ApniDukaan.getAccounts();
      var match = accounts.find(function (a) {
        return a.account.email.toLowerCase() === email.toLowerCase();
      });

      if (!match || match.password !== password) {
        errEl.textContent = 'Invalid email or password. Register a new account if you are new here.';
        errEl.style.display = 'block';
        return;
      }

      ApniDukaan.setCurrentUser(match.account);
      ApniDukaan.renderLayout('login');
      render();
    });
  }

  render();
});