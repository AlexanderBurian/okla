/* Okla – free delivery progress in the cart: "Přihoďte ještě za 1 411 Kč a doprava je na nás" with a slim bar that fills
   up as the cart grows (what is in the cart on its left, the limit on its right), and "Doprava je na nás" with a full
   green bar once the limit is reached.

   Where: in the cart only - on PC right under the discount-code field, on phones above the folded discount-code box. Not in the "Zboží přidáno do košíku" popup.

   The limit: free delivery from 2 000 Kč. When the shop sets its own limit in Shoptet ("Doprava zdarma od", dataLayer
   cartInfo.freeShippingFrom), that one is used and the remaining amount is Shoptet's own (its delivery note "Nakupte
   ještě za … a dopravu máte zdarma"); without it, the remaining amount is worked out from the goods in the cart. */
(function () {
  'use strict';
  if (window.__oklaFreeShippingV1) return;
  window.__oklaFreeShippingV1 = true;

  /* free delivery from (Kč), used while no limit is set in Shoptet */
  var LIMIT = 2000;
  var PC = window.matchMedia('(min-width:1024px)');

  var TEXT = {
    cs: {before: 'Přihoďte ještě za', after: 'a doprava je na nás', done: 'Doprava je na nás', sub: 'Objednávku vám dovezeme zdarma.'},
    sk: {before: 'Pridajte ešte za', after: 'a doprava je na nás', done: 'Doprava je na nás', sub: 'Objednávku vám dovezieme zadarmo.'},
    en: {before: 'Add', after: 'more and delivery is on us', done: 'Delivery is on us', sub: 'We deliver your order for free.'},
    hu: {before: 'Még', after: 'és a szállítást mi álljuk', done: 'A szállítást mi álljuk', sub: 'A rendelését ingyen kiszállítjuk.'}
  };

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

  /* a calm light blue card, no pictogram: one sentence with the amount still to go in our blue, a slim bar, and under
     it what is in the cart now on the left and the free delivery's limit on the right; reached: a light green card,
     "Doprava je na nás", a full green bar */
  function build() {
    var box = document.createElement('div');
    box.className = 'okla-fship okla-fship--cart';
    box.setAttribute('data-okla-i18n-skip', '');
    box.setAttribute('role', 'status');
    box.innerHTML = '<p class="okla-fship__text"></p>' +
      '<div class="okla-fship__track" aria-hidden="true"><span class="okla-fship__fill"></span></div>' +
      '<div class="okla-fship__scale" aria-hidden="true"><span class="okla-fship__now"></span><span class="okla-fship__goal"></span></div>';
    return box;
  }

  function paint(box) {
    var t = TEXT[lang()];
    var left = Math.max(0, state.left || 0);
    var done = left <= 0;
    var share = done ? 1 : Math.min(1, Math.max(0, (state.limit - left) / state.limit));
    box.classList.toggle('is-done', done);
    var text = box.querySelector('.okla-fship__text');
    var key = (done ? 'd' : left) + '|' + lang();
    if (text.getAttribute('data-k') !== key) {
      text.setAttribute('data-k', key);
      text.textContent = '';
      var b = document.createElement('strong');
      if (done) {
        b.textContent = t.done;
        var sub = document.createElement('span');
        sub.textContent = t.sub;
        text.append(b, sub);
      } else {
        b.textContent = money(left, state.currency);
        text.append(document.createTextNode(t.before + ' '), b, document.createTextNode(' ' + t.after));
      }
    }
    box.querySelector('.okla-fship__fill').style.width = (share * 100).toFixed(1) + '%';
    var now = box.querySelector('.okla-fship__now'), goal = box.querySelector('.okla-fship__goal');
    var nowText = done ? '' : money(state.limit - left, state.currency), goalText = done ? '' : money(state.limit, state.currency);
    if (now.textContent !== nowText) now.textContent = nowText;
    if (goal.textContent !== goalText) goal.textContent = goalText;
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
    /* on PC the discount-code field (always open there) comes first and the card under it */
    if (PC.matches) { if (box.previousElementSibling !== anchor) anchor.after(box); }
    else if (box.nextElementSibling !== anchor) anchor.parentElement.insertBefore(box, anchor);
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
