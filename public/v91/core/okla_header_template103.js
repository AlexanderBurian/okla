/* PC header, right side: account | orders, support, language | cart (okla_header_pro.css lays the row out as solid
   icons without backgrounds). The account and the cart keep Shoptet's own button and link (the login popup, the hover
   cart, the cart count); their look is drawn inside them (a shadow root, so no legacy style can reach it):
   - account: a grey round avatar, "Můj účet" and under it "Přihlásit se" (a guest) or "Můj přehled" (signed in), a chevron;
   - cart: the solid cart, its count on a red badge (the total is in its tooltip and label).
   The headset links to the contact page; the flag opens the language dialog (the same choice as the footer's "Jazyk webu"). */
(function () {
  'use strict';
  var desktop = matchMedia('(min-width:992px)');
  var FONT = '"Open Sans",Arial,Helvetica,sans-serif';
  var TEXT = {
    cs: {title: 'Můj účet', guest: 'Přihlásit se', member: 'Můj přehled', cart: 'Košík', orders: 'Moje objednávky', track: 'Stav objednávky', lang: 'Jazyk webu',
      support: 'Podpora'},
    en: {title: 'My account', guest: 'Sign in', member: 'Overview', cart: 'Cart', orders: 'My orders', track: 'Order status', lang: 'Language',
      support: 'Support'},
    sk: {title: 'Môj účet', guest: 'Prihlásiť sa', member: 'Môj prehľad', cart: 'Košík', orders: 'Moje objednávky', track: 'Stav objednávky', lang: 'Jazyk webu',
      support: 'Podpora'},
    hu: {title: 'Fiókom', guest: 'Bejelentkezés', member: 'Áttekintés', cart: 'Kosár', orders: 'Rendeléseim', track: 'Rendelés állapota', lang: 'Nyelv',
      support: 'Ügyfélszolgálat'},
    ro: {title: 'Contul meu', guest: 'Autentificare', member: 'Prezentare', cart: 'Coș', orders: 'Comenzile mele', track: 'Starea comenzii', lang: 'Limbă',
      support: 'Asistență clienți'}
  };
  function t() {
    var lang = window.OKLA_LANG || document.documentElement.getAttribute('data-okla-lang') || 'cs';
    return TEXT[lang] || TEXT.cs;
  }
  /* in a span: the sticky header's compact style resizes any svg sitting directly in the face */
  var chevron = '<span class="chev"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.75 6 6.25l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  /* solid figures, like the orders icon and the cart beside them */
  var person = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12.2a4.6 4.6 0 1 0 0-9.2 4.6 4.6 0 0 0 0 9.2Zm0 1.9c-4.6 0-8.2 2.4-8.2 5.6v.5c0 .66.54 1.2 1.2 1.2h14c.66 0 1.2-.54 1.2-1.2v-.5c0-3.2-3.6-5.6-8.2-5.6Z"/></svg>';
  var basket = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.9 3.1h1.9c.8 0 1.5.55 1.66 1.33L5.8 6h14.5c.86 0 1.5.8 1.3 1.64l-1.45 6.27A3 3 0 0 1 17.23 16.3H9.6a3 3 0 0 1-2.92-2.33L4.62 4.95H1.9z" fill="currentColor"/><circle cx="9.6" cy="20" r="1.75" fill="currentColor"/><circle cx="17.2" cy="20" r="1.75" fill="currentColor"/></svg>';
  /* --okla-ink (set by okla_header_pro.css on hover) colours the figure and the title; nothing gets a background */
  var STYLE = {
    /* a light grey pill, a touch smaller than the icons' 40 px row: the solid person and one line ("Přihlásit se" / "Můj přehled"); no disc, no chevron */
    account: '<style>:host{display:block}' +
      '.face{display:flex;align-items:center;gap:7px;height:34px;padding:0 14px 0 10px;box-sizing:border-box;border-radius:999px;background:var(--okla-account-bg,var(--oks-grey,#eef0f3));color:#0b2540;white-space:nowrap;font-family:' + FONT + ';-webkit-font-smoothing:antialiased;transition:background-color .15s ease}' +
      '.avatar{flex:none;display:block;width:19px;height:19px;color:var(--okla-ink,#0b2540);transition:color .15s ease}' +
      '.avatar svg{display:block;width:19px;height:19px}' +
      '.copy{display:block}' +
      '.title{display:none}' +
      '.sub,.sub.member{font:600 13px/1 ' + FONT + ';color:#0b2540}' +
      '.chev{display:none}' +
      '</style>',
    cart: '<style>:host{display:block}' +
      '.face{display:flex;align-items:center;justify-content:center;width:40px;height:40px;color:var(--okla-ink,#0b2540);transition:color .15s ease}' +
      '.icon{position:relative;flex:none;width:28px;height:28px}' +
      '.icon svg{display:block;width:28px;height:28px}' +
      /* the count on a crisp red badge at the cart's top right corner */
      '.count{position:absolute;top:-5px;right:-7px;min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;background:#0859d8;color:#fff;box-shadow:0 0 0 2px #fff;font:700 10px/16px ' + FONT + ';text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}' +
      '.count[hidden]{display:none}' +
      '</style>'
  };

  function face(link, isCart) {
    var host = link.querySelector(':scope > okla-action-face');
    if (host && host.shadowRoot && host.shadowRoot.querySelector('.face[data-v="7"]')) return host.shadowRoot;
    if (!host) {
      host = document.createElement('okla-action-face');
      host.attachShadow({mode: 'open'});
      link.appendChild(host);
    }
    host.shadowRoot.innerHTML = isCart
      ? STYLE.cart + '<span class="face" data-v="7"><span class="icon">' + basket + '<span class="count" hidden></span></span></span>'
      : STYLE.account + '<span class="face" data-v="7"><span class="avatar">' + person + '</span><span class="copy"><span class="title"></span><span class="sub"></span></span>' + chevron + '</span>';
    link.setAttribute('data-action-face', '');
    return host.shadowRoot;
  }
  function setText(node, value) {
    if (node && node.textContent !== value) node.textContent = value;
  }
  function setAttr(node, name, value) {
    if (node && node.getAttribute(name) !== value) node.setAttribute(name, value);
  }

  /* The headset: the support panel - the shop's help pages, then the e-mail. Sits between the orders and the flag. */
  /* a solid headset drawn on the same 24-unit grid and with the same weight as the orders clipboard beside it: a round
     headband, two full ear cups and a short microphone boom */
  var headset = '<svg class="okla-support-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M4.3 13v-1.5a7.7 7.7 0 0 1 15.4 0V13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
    '<rect x="2" y="10.6" width="6.4" height="8.9" rx="2.6" fill="currentColor"/>' +
    '<rect x="15.6" y="10.6" width="6.4" height="8.9" rx="2.6" fill="currentColor"/>' +
    '<path d="M19.2 19.3a2.6 2.6 0 0 1-2.6 2.3h-2.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<rect x="9" y="20.1" width="5.4" height="3" rx="1.5" fill="currentColor"/></svg>';
  /* The headset is a plain link to the contact page (no drop-down). */
  function support(row, words) {
    var lang = (window.oklaLang && window.oklaLang.current) || document.documentElement.getAttribute('data-okla-lang') || 'cs';
    var box = row.querySelector(':scope > .okla-header-support');
    /* the phone layout empties the row into the header and a wider window builds a new row (okla_header_consistency.js)
       without the headset: the one left in the header comes back here instead of a second one being made */
    if (!box && row.parentNode) {
      box = row.parentNode.querySelector(':scope > .okla-header-support');
      if (box) row.insertBefore(box, row.querySelector(':scope > .okla-header-locale') || row.querySelector(':scope > a.cart-count'));
    }
    if (box && box.getAttribute('data-lang') === lang) return;
    if (!box) {
      box = document.createElement('a');
      box.className = 'okla-header-support';
      box.href = '/kontakt/';
      box.setAttribute('data-okla-i18n-skip', '');
      box.innerHTML = headset;
      row.insertBefore(box, row.querySelector(':scope > .okla-header-locale') || row.querySelector(':scope > a.cart-count'));
    }
    box.setAttribute('data-lang', lang);
    box.setAttribute('aria-label', words.support);
    box.title = words.support;
  }

  /* The flag: the current language. A click opens a small dialog in the middle of the page: the four languages as a
     list to pick from, and "Potvrdit / Confirm". */
  var dialog = null;
  function langDialog() {
    var api = window.oklaLang;
    if (!api) return;
    if (!dialog) {
      dialog = document.createElement('div');
      dialog.className = 'okla-langdlg';
      dialog.setAttribute('data-okla-i18n-skip', '');
      dialog.hidden = true;
      dialog.innerHTML = '<div class="okla-langdlg__shade"></div>' +
        '<div class="okla-langdlg__box" role="dialog" aria-modal="true" aria-labelledby="okla-langdlg-title">' +
          '<button type="button" class="okla-langdlg__close" aria-label="Zavřít / Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
          '<h2 class="okla-langdlg__title" id="okla-langdlg-title">Okla.cz – Jazyk / Language</h2>' +
          '<div class="okla-langdlg__list" role="radiogroup"></div>' +
          '<div class="okla-langdlg__foot"><button type="button" class="okla-langdlg__ok">Potvrdit / Confirm</button></div>' +
        '</div>';
      document.body.appendChild(dialog);
      var hide = function () { dialog.hidden = true; document.documentElement.classList.remove('okla-langdlg-open'); };
      dialog.querySelector('.okla-langdlg__shade').addEventListener('click', hide);
      dialog.querySelector('.okla-langdlg__close').addEventListener('click', hide);
      dialog.querySelector('.okla-langdlg__ok').addEventListener('click', function () {
        var picked = dialog.querySelector('input:checked');
        hide();
        if (picked && picked.value !== window.oklaLang.current) window.oklaLang.choose(picked.value);
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dialog.hidden) hide(); });
    }
    var list = dialog.querySelector('.okla-langdlg__list');
    list.textContent = '';
    api.langs.forEach(function (code) {
      var row = document.createElement('label');
      row.className = 'okla-langdlg__opt';
      row.setAttribute('lang', code);
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'okla-langdlg';
      input.value = code;
      input.checked = code === api.current;
      var name = document.createElement('span');
      name.textContent = api.label[code];
      row.append(input, api.flag(code), name);
      list.appendChild(row);
    });
    dialog.hidden = false;
    document.documentElement.classList.add('okla-langdlg-open');
    var current = list.querySelector('input:checked');
    if (current) current.focus({preventScroll: true});
  }
  function locale(row, words) {
    var box = row.querySelector(':scope > .okla-header-locale');
    var api = window.oklaLang;
    if (!box || !api || box.getAttribute('data-okla-lang-menu') === api.current) return;
    box.setAttribute('data-okla-lang-menu', api.current);
    box.setAttribute('data-okla-i18n-skip', '');
    box.setAttribute('role', 'button');
    box.setAttribute('tabindex', '0');
    box.setAttribute('aria-haspopup', 'dialog');
    box.setAttribute('aria-label', words.lang + ': ' + api.label[api.current]);
    box.title = words.lang;
    box.replaceChildren(api.flag(api.current));
    if (box.hasAttribute('data-okla-lang-bound')) return;
    box.setAttribute('data-okla-lang-bound', '');
    window.oklaLangDialog = langDialog; /* the phone Menu's "Jazyk" row opens the same dialog */
    box.addEventListener('click', langDialog);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); langDialog(); }
    });
  }

  function draw() {
    if (!desktop.matches) return;
    var row = document.querySelector('#header .header-top .navigation-buttons > .okla-exact-header');
    if (!row) return;
    var login = row.querySelector(':scope > .okla-header-account');
    var cart = row.querySelector(':scope > a.cart-count');
    if (!login || !cart) return;
    var words = t();
    var guest = !!document.querySelector('#navigation a[data-testid="signin"],.top-navigation-bar .top-nav-button-login');
    var a = face(login, false), c = face(cart, true);
    setText(a.querySelector('.title'), words.title);
    var sub = a.querySelector('.sub');
    setText(sub, guest ? words.guest : words.member);
    sub.classList.toggle('member', !guest);
    setAttr(login, 'aria-label', words.title + ' – ' + (guest ? words.guest : words.member));

    var price = cart.querySelector('.cart-price');
    var badge = cart.querySelector(':scope > .okla-reference-cart-badge');
    var quantity = badge && !badge.hidden ? badge.textContent.trim() : '';
    if (quantity === '0') quantity = '';
    var total = price ? price.textContent.replace(/\s+/g, ' ').trim() : '';
    var empty = !quantity || /^0(\s|$)/.test(total);
    var count = c.querySelector('.count');
    setText(count, quantity);
    count.toggleAttribute('hidden', !quantity);
    setAttr(cart, 'aria-label', words.cart + (empty ? '' : ' – ' + quantity + ' ks, ' + total));
    setAttr(cart, 'title', empty ? words.cart : words.cart + ': ' + total);

    /* orders: a guest finds an order by its number, a customer gets the list */
    var orders = row.querySelector(':scope > .okla-header-orders');
    if (orders) {
      setAttr(orders, 'href', guest ? '/stav-objednavky/' : '/klient/objednavky/');
      setAttr(orders, 'title', guest ? words.track : words.orders);
      setAttr(orders, 'aria-label', guest ? words.track : words.orders);
    }
    support(row, words);
    locale(row, words);
    document.documentElement.classList.add('okla-header-template103');
  }
  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; draw(); });
  }
  function start() {
    var header = document.querySelector('#header');
    if (!header) return;
    new MutationObserver(schedule).observe(header, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'href']});
    desktop.addEventListener('change', schedule);
    window.addEventListener('pageshow', schedule);
    draw();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
