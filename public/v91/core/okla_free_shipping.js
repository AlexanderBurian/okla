/* Okla – free delivery progress in the cart: "Ještě 1 411 Kč do dopravy zdarma" and under it a big ring filling slowly
   with our blue (the share in its middle); "Doprava je na nás" over a full green ring once the limit is reached.

   Where: in the cart only, right under the discount-code field (always open, on PC and on phones). Not in the "Zboží přidáno do košíku" popup.

   The limit: free delivery from 2 000 Kč. When the shop sets its own limit in Shoptet ("Doprava zdarma od", dataLayer
   cartInfo.freeShippingFrom), that one is used and the remaining amount is Shoptet's own (its delivery note "Nakupte
   ještě za … a dopravu máte zdarma"); without it, the remaining amount is worked out from the goods in the cart. */
(function () {
  'use strict';
  if (window.__oklaFreeShippingV1) return;
  window.__oklaFreeShippingV1 = true;

  /* free delivery from (Kč), used while no limit is set in Shoptet */
  var LIMIT = 2000;

  var TEXT = {
    cs: {left: 'Ještě {x} do dopravy zdarma', done: 'Doprava je na nás', of: 'z {x}', doneIn: 'Zdarma'},
    sk: {left: 'Ešte {x} do dopravy zadarmo', done: 'Doprava je na nás', of: 'z {x}', doneIn: 'Zadarmo'},
    en: {left: '{x} more to free delivery', done: 'Delivery is on us', of: 'of {x}', doneIn: 'Free'},
    hu: {left: 'Még {x} az ingyenes szállításig', done: 'A szállítást mi álljuk', of: '{x}', doneIn: 'Ingyenes'}
  };
  /* the ring: radius 52 in a 120 box, so its length is 2πr */
  var RING = 2 * Math.PI * 52;

  function lang() {
    var l = (window.oklaLang && window.oklaLang.current) || document.documentElement.getAttribute('data-okla-lang') || 'cs';
    return TEXT[l] ? l : 'cs';
  }

  /* Shoptet's cart data from the page (the newest entry that has it) */
  function cartInfo() {
    var dl = window.dataLayer || [];
    for (var i = dl.length - 1; i >= 0; i--) {
      var s = dl[i] && dl[i].shoptet;
      if (s && s.cartInfo) return {info: s.cartInfo, currency: s.currencyInfo || {}};
    }
    return null;
  }

  function money(n, currency) {
    var sym = (currency && currency.symbol) || 'Kč';
    var txt = Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return currency && currency.symbolLeft ? sym + ' ' + txt : txt + ' ' + sym;
  }
  function amount(text) {
    var m = String(text || '').replace(/\s+/g, ' ').match(/(\d[\d\s .]*(?:,\d+)?)/);
    return m ? parseFloat(m[1].replace(/[\s .]/g, '').replace(',', '.')) : NaN;
  }

  /* Shoptet's delivery note: a number = still to go, "zdarma!" without one = reached */
  function leftFromNote(node) {
    if (!node) return null;
    var text = (node.textContent || '').replace(/\s+/g, ' ');
    var m = text.match(/(\d[\d\s .]*(?:,\d+)?)\s*(Kč|CZK|€|EUR|Ft|HUF)/i);
    if (m) return parseFloat(m[1].replace(/[\s .]/g, '').replace(',', '.'));
    return /zdarma|zadarmo|free|ingyenes/i.test(text) ? 0 : null;
  }

  /* the goods in the cart: the total the cart shows (it follows every change of amount at once), or Shoptet's total
     without delivery and payment */
  function goodsTotal(ci) {
    var shown = document.querySelector('.okla-cart-summary__row--goods .okla-cart-summary__val, .okla-goods-total-price [data-testid="recapItemTotalPrice"]');
    var n = shown ? amount(shown.textContent) : NaN;
    if (isFinite(n)) return n;
    var g = ci && ci.info && ci.info.getNoBillingShippingPrice;
    return g && isFinite(+g.withVat) ? +g.withVat : null;
  }

  var state = {limit: LIMIT, left: null, currency: {}};

  function readPage() {
    var ci = cartInfo();
    state.currency = ci ? ci.currency : {};
    var own = ci ? +(ci.info.freeShippingFrom || 0) : 0;
    if (own > 0) {
      /* the shop's own limit: Shoptet's remaining amount */
      state.limit = own;
      var left = leftFromNote(document.querySelector('.extras-wrapper .extra.delivery'));
      if (left === null && ci.info.leftToFreeShipping) left = Math.max(0, +ci.info.leftToFreeShipping.priceLeft || 0);
      state.left = left;
    } else {
      state.limit = LIMIT;
      var goods = goodsTotal(ci);
      state.left = goods === null ? null : Math.max(0, LIMIT - goods);
    }
  }

  /* the sentence on top ("Ještě 1 611 Kč do dopravy zdarma", the amount in our blue), under it a big ring that fills
     slowly with our blue - the share in the middle, "z 2 000 Kč" under it; reached: a full green ring, "Zdarma" in it */
  function build() {
    var box = document.createElement('div');
    box.className = 'okla-fship okla-fship--cart';
    box.setAttribute('data-okla-i18n-skip', '');
    box.setAttribute('role', 'status');
    box.innerHTML = '<p class="okla-fship__text"></p>' +
      '<div class="okla-fship__ring" aria-hidden="true">' +
        '<svg viewBox="0 0 120 120"><circle class="okla-fship__track" cx="60" cy="60" r="52"/>' +
        '<circle class="okla-fship__arc" cx="60" cy="60" r="52" stroke-dasharray="' + RING.toFixed(2) + '" stroke-dashoffset="' + RING.toFixed(2) + '" transform="rotate(-90 60 60)"/></svg>' +
        '<span class="okla-fship__mid"><strong class="okla-fship__pct"></strong><span class="okla-fship__of"></span></span>' +
      '</div>';
    return box;
  }

  function paint(box) {
    var t = TEXT[lang()];
    var left = Math.max(0, state.left || 0);
    var done = left <= 0;
    var share = done ? 1 : Math.min(1, Math.max(0, (state.limit - left) / state.limit));
    box.classList.toggle('is-done', done);
    var key = (done ? 'd' : left) + '|' + lang();
    if (box.getAttribute('data-k') !== key) {
      box.setAttribute('data-k', key);
      var text = box.querySelector('.okla-fship__text');
      text.textContent = '';
      if (done) text.textContent = t.done;
      else {
        var parts = t.left.split('{x}'), b = document.createElement('strong');
        b.textContent = money(left, state.currency);
        text.append(document.createTextNode(parts[0]), b, document.createTextNode(parts[1] || ''));
      }
      box.querySelector('.okla-fship__pct').textContent = done ? t.doneIn : Math.floor(share * 100) + ' %';
      box.querySelector('.okla-fship__of').textContent = done ? '' : t.of.replace('{x}', money(state.limit, state.currency));
    }
    var arc = box.querySelector('.okla-fship__arc'), off = (RING * (1 - share)).toFixed(2);
    /* the first time: from empty, slowly up to where the cart is */
    if (!box.__oklaShown) {
      box.__oklaShown = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () { arc.style.strokeDashoffset = off; }); });
    } else arc.style.strokeDashoffset = off;
  }

  /* the cart: right above the discount-code field (the PC aside card or the phone's coupon box) */
  function placeInCart() {
    var coupon = document.querySelector('.okla-coupon');
    var existing = document.querySelector('.okla-fship--cart');
    if (state.left === null || !coupon) { if (existing) existing.remove(); return; }
    var box = existing || build();
    /* on phones the code field sits in a folded "Využít slevový / dárkový poukaz" box: the bar goes above that box, so it
       is always seen */
    var anchor = coupon.closest('.okla-cart-summary__coupon') || coupon;
    /* the discount-code field (always open) comes first and the bar under it */
    if (box.previousElementSibling !== anchor) anchor.after(box);
    paint(box);
  }

  var queued = false;
  function update() {
    queued = false;
    readPage();
    placeInCart();
  }
  function soon() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  /* also at once when the shop puts in a new cart (okla_checkout_alza.js), so the bar never blinks */
  (window.__oklaCartRefresh = window.__oklaCartRefresh || []).push(function () { if (document.body && /(^|\s)in-kosik(\s|$)/.test(document.body.className)) update(); });

  function start() {
    if (!document.body || !/(^|\s)in-kosik(\s|$)/.test(document.body.className)) return;
    update();
    if (window.MutationObserver) {
      /* Shoptet rewrites the cart after every change (and the aside is rebuilt): read it again and re-place the bar */
      new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var t = records[i].target;
          if (t.nodeType === 1 && t.closest && t.closest('.okla-fship')) continue;
          soon(); return;
        }
      }).observe(document.body, {childList: true, subtree: true});
    }
    document.addEventListener('ShoptetCartUpdated', function () { setTimeout(soon, 150); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
