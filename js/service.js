document.addEventListener('DOMContentLoaded', function () {
  ApniDukaan.renderLayout('service');

  var currentUser = ApniDukaan.getCurrentUser();
  var RATING_LABELS = {
    1: '1 / 5 · Poor',
    2: '2 / 5 · Fair',
    3: '3 / 5 · Good',
    4: '4 / 5 · Very Good',
    5: '5 / 5 · Excellent',
  };

  var FAQS = [
    {
      q: 'How fast is delivery in Indore?',
      a: 'Orders placed before 2:00 PM in Rajwada, Palasia, Vijay Nagar, and Sarafa are delivered the same evening. Other Indore PIN codes (452001–452016) arrive the next day.',
    },
    {
      q: 'Can I pay with Cash on Delivery (COD)?',
      a: 'Yes, all shops on Apni Dukaan accept both Cash on Delivery and UPI payment when your order arrives.',
    },
    {
      q: 'How do returns and replacements work?',
      a: 'Clothing, electronics, home items, and handicrafts have a 7-day return or replacement policy. Snacks can be replaced if the seal is damaged on arrival.',
    },
    {
      q: 'How can a local shop start selling here?',
      a: 'Go to the Sell page in the top menu, enter your shop name, Indore locality, and product details, and click Add Product.',
    },
  ];

  // 1. Order Tracking
  var trackForm = document.getElementById('track-order-form');
  var trackInput = document.getElementById('track-order-input');
  var trackResult = document.getElementById('track-order-result');

  trackForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = trackInput.value.trim();
    if (!q) return;
    var orders = ApniDukaan.getOrders();
    var match = orders.find(function (o) {
      return o.id.toLowerCase() === q.toLowerCase();
    });
    trackResult.style.display = 'block';
    if (match) {
      trackResult.innerHTML =
        '<div style="font-weight:700;color:#0f172a;">Order #' + ApniDukaan.escapeHtml(match.id) + ' · ' + ApniDukaan.escapeHtml(match.status) + '</div>' +
        '<p style="color:#475569;margin-top:4px;">Delivering to ' + ApniDukaan.escapeHtml(match.customerName) + ' (' + ApniDukaan.escapeHtml(match.locality) + ', ' + ApniDukaan.escapeHtml(match.pincode) + ') · ' + ApniDukaan.formatINR(match.total) + ' via ' + ApniDukaan.escapeHtml(match.paymentMethod) + '</p>';
    } else {
      trackResult.innerHTML =
        '<p style="color:#475569;">No order found matching <span style="font-family:\'JetBrains Mono\',monospace;">' + ApniDukaan.escapeHtml(q) + '</span>. ' +
        (orders.length > 0
          ? 'Recent order IDs: ' + orders.map(function (o) { return ApniDukaan.escapeHtml(o.id); }).join(', ') + '.'
          : 'Place an order from your cart to get a tracking ID.') +
        '</p>';
    }
  });

  // 2. Customer Service Rating & Reviews
  var selectedStars = 5;
  var hoverStars = 0;
  var starPickerEl = document.getElementById('star-picker');
  var starLabelEl = document.getElementById('star-picker-label');
  var summaryBoxEl = document.getElementById('rating-summary-box');
  var reviewsFeedEl = document.getElementById('reviews-feed');
  var reviewsFeedTitleEl = document.getElementById('reviews-feed-title');
  var ratingFormEl = document.getElementById('rating-form');
  var ratingNameEl = document.getElementById('rat-name');
  var ratingAspectEl = document.getElementById('rat-aspect');
  var ratingCommentEl = document.getElementById('rat-comment');
  var ratingSavedEl = document.getElementById('rating-saved-alert');

  if (currentUser) {
    ratingNameEl.value = currentUser.name;
  }

  function renderStarPicker() {
    var activeVal = hoverStars || selectedStars;
    starPickerEl.innerHTML = [1, 2, 3, 4, 5]
      .map(function (val) {
        return (
          '<button type="button" class="star-btn ' +
          (val <= activeVal ? 'active' : '') +
          '" data-star-val="' + val + '" aria-label="Rate ' + val + ' stars">★</button>'
        );
      })
      .join('');
    starLabelEl.textContent = RATING_LABELS[activeVal];

    starPickerEl.querySelectorAll('.star-btn').forEach(function (btn) {
      var v = Number(btn.getAttribute('data-star-val'));
      btn.addEventListener('click', function () {
        selectedStars = v;
        renderStarPicker();
      });
      btn.addEventListener('mouseenter', function () {
        hoverStars = v;
        renderStarPicker();
      });
      btn.addEventListener('mouseleave', function () {
        hoverStars = 0;
        renderStarPicker();
      });
    });
  }

  function renderRatingsSection() {
    var ratings = ApniDukaan.getRatings();
    var total = ratings.length;
    var sum = ratings.reduce(function (acc, r) {
      return acc + r.stars;
    }, 0);
    var avg = total > 0 ? sum / total : 0;

    var starsHtml = [1, 2, 3, 4, 5]
      .map(function (n) {
        return '<span style="color:' + (n <= Math.round(avg) ? '#f59e0b' : '#cbd5e1') + ';font-size:1.15rem;">★</span>';
      })
      .join('');

    var barsHtml = [5, 4, 3, 2, 1]
      .map(function (starVal) {
        var count = ratings.filter(function (r) {
          return r.stars === starVal;
        }).length;
        var pct = total > 0 ? Math.round((count / total) * 100) : 0;
        return (
          '<div class="breakdown-row">' +
          '<span style="width:32px;font-family:\'JetBrains Mono\',monospace;">' + starVal + ' ★</span>' +
          '<div class="breakdown-bar-bg"><div class="breakdown-bar-fill" style="width:' + pct + '%;"></div></div>' +
          '<span style="width:24px;text-align:right;font-family:\'JetBrains Mono\',monospace;">' + count + '</span>' +
          '</div>'
        );
      })
      .join('');

    summaryBoxEl.innerHTML =
      '<div style="display:flex;align-items:baseline;gap:8px;">' +
      '<span class="rating-big-score">' + avg.toFixed(1) + '</span>' +
      '<span style="font-size:0.875rem;color:#64748b;">/ 5.0</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;margin-top:4px;">' +
      starsHtml +
      '<span style="font-size:0.78rem;color:#475569;margin-left:6px;">Based on ' + total + ' rating' + (total === 1 ? '' : 's') + '</span>' +
      '</div>' +
      '<div class="breakdown-list">' + barsHtml + '</div>';

    reviewsFeedTitleEl.textContent = 'Recent Customer Ratings (' + ratings.length + ')';
    reviewsFeedEl.innerHTML = ratings
      .map(function (rev) {
        var revStars = [1, 2, 3, 4, 5]
          .map(function (n) {
            return '<span style="color:' + (n <= rev.stars ? '#f59e0b' : '#cbd5e1') + ';font-size:0.9rem;">★</span>';
          })
          .join('');
        return (
          '<div class="review-item">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div style="font-size:0.875rem;"><strong>' + ApniDukaan.escapeHtml(rev.name) + '</strong> · <span style="font-size:0.78rem;color:#64748b;">' + ApniDukaan.escapeHtml(rev.aspect) + '</span></div>' +
          '<span style="font-size:0.75rem;color:#94a3b8;">' + ApniDukaan.escapeHtml(rev.createdAt) + '</span>' +
          '</div>' +
          '<div style="margin:4px 0;">' + revStars + '</div>' +
          '<p style="font-size:0.875rem;color:#334155;">' + ApniDukaan.escapeHtml(rev.comment) + '</p>' +
          '</div>'
        );
      })
      .join('');
  }

  ratingFormEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var rName = ratingNameEl.value.trim();
    var rComment = ratingCommentEl.value.trim();
    if (!rName || !rComment) return;

    var ratings = ApniDukaan.getRatings();
    ratings.unshift({
      id: 'rat-' + Date.now(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      name: rName,
      stars: selectedStars,
      aspect: ratingAspectEl.value,
      comment: rComment,
    });
    ApniDukaan.saveRatings(ratings);
    ratingCommentEl.value = '';
    ratingSavedEl.style.display = 'flex';
    renderRatingsSection();
    setTimeout(function () {
      ratingSavedEl.style.display = 'none';
    }, 3000);
  });

  // 3. FAQs Accordion
  var faqListEl = document.getElementById('faq-list');
  var openFaqIdx = 0;

  function renderFaqs() {
    faqListEl.innerHTML = FAQS.map(function (faq, idx) {
      var isOpen = openFaqIdx === idx;
      return (
        '<div class="faq-item">' +
        '<button type="button" class="faq-trigger" data-faq-idx="' + idx + '">' +
        '<span>' + ApniDukaan.escapeHtml(faq.q) + '</span>' +
        '<span>' + (isOpen ? '▲' : '▼') + '</span>' +
        '</button>' +
        (isOpen ? '<p class="faq-answer">' + ApniDukaan.escapeHtml(faq.a) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    faqListEl.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-faq-idx'));
        openFaqIdx = openFaqIdx === idx ? -1 : idx;
        renderFaqs();
      });
    });
  }

  // 4. Support Tickets
  var ticketForm = document.getElementById('ticket-form');
  var srvName = document.getElementById('srv-name');
  var srvContact = document.getElementById('srv-contact');
  var srvTopic = document.getElementById('srv-topic');
  var srvOrder = document.getElementById('srv-order');
  var srvMessage = document.getElementById('srv-message');
  var ticketSuccess = document.getElementById('ticket-success');
  var ticketsCard = document.getElementById('tickets-list-card');
  var ticketsTitle = document.getElementById('tickets-list-title');
  var ticketsUl = document.getElementById('tickets-list-ul');

  if (currentUser) {
    srvName.value = currentUser.name;
    srvContact.value = currentUser.email;
  }

  function renderTickets() {
    var tickets = ApniDukaan.getTickets();
    if (tickets.length === 0) {
      ticketsCard.style.display = 'none';
      return;
    }
    ticketsCard.style.display = 'block';
    ticketsTitle.textContent = 'Your Support Requests (' + tickets.length + ')';
    ticketsUl.innerHTML = tickets
      .map(function (t) {
        return (
          '<li style="padding:10px 0;border-bottom:1px solid #f1f5f9;display:flex;justify-content:space-between;gap:12px;">' +
          '<div>' +
          '<div style="font-size:0.875rem;font-weight:600;"><span style="font-family:\'JetBrains Mono\',monospace;font-size:0.75rem;color:#64748b;margin-right:6px;">' + ApniDukaan.escapeHtml(t.id) + '</span>' + ApniDukaan.escapeHtml(t.topic) + '</div>' +
          '<p style="font-size:0.78rem;color:#475569;margin-top:2px;">' + ApniDukaan.escapeHtml(t.message) + '</p>' +
          '</div>' +
          '<span style="font-size:0.75rem;font-weight:600;color:#b45309;white-space:nowrap;">' + ApniDukaan.escapeHtml(t.status) + '</span>' +
          '</li>'
        );
      })
      .join('');
  }

  ticketForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!srvName.value.trim() || !srvContact.value.trim() || !srvMessage.value.trim()) return;

    var ticket = {
      id: 'TKT-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      name: srvName.value.trim(),
      contact: srvContact.value.trim(),
      orderId: srvOrder.value.trim(),
      topic: srvTopic.value,
      message: srvMessage.value.trim(),
      status: 'Open',
    };
    var list = ApniDukaan.getTickets();
    list.unshift(ticket);
    ApniDukaan.saveTickets(list);

    ticketSuccess.innerHTML = '✓ Ticket <strong style="font-family:\'JetBrains Mono\',monospace;">' + ticket.id + '</strong> submitted.';
    ticketSuccess.style.display = 'flex';
    srvMessage.value = '';
    srvOrder.value = '';
    renderTickets();
  });

  renderStarPicker();
  renderRatingsSection();
  renderFaqs();
  renderTickets();
});