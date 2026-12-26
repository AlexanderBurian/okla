/* Okla mobile shell (max-width 767 px only). The header row and the search are one unit that comes down only when
   the visitor scrolls up, and a buy bar on product pages. Desktop is not touched: every piece checks the mobile
   media query. */
(function () {
 'use strict';
 if (window.__oklaMobileShell) return;
 window.__oklaMobileShell = true;

 var narrow = window.matchMedia('(max-width:767px)');
 var isDetail = !!((document.body && document.body.classList.contains('ok89-detail')) || document.querySelector('#content .p-detail'));
 var NS = 'http://www.w3.org/2000/svg';
 var SHARE_PATHS = ['M12 3v12', 'M7.5 7.5 12 3l4.5 4.5', 'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7'];

 function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
 }
 function icon(paths, cls) {
  var s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('aria-hidden', 'true');
  if (cls) s.setAttribute('class', cls);
  paths.forEach(function (d) {
   var p = document.createElementNS(NS, 'path');
   p.setAttribute('d', d);
   s.appendChild(p);
  });
  return s;
 }

 /* the logo row's button: the current language's flag; a tap opens a small sheet with the four languages */
 var langSheet = null;
 function langOpen(on) {
  if (!langSheet) return;
  langSheet.classList.toggle('is-open', on);
  var b = document.querySelector('#okla-v61-header .okla-m-lang');
  if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
 }
 /* the homepage's logo row: "Přihlásit se" (or "Můj účet" when signed in) in place of the flag, as on the PC;
    every other page keeps the flag */
 function addLoginButton(top) {
  var old = top.querySelector('.okla-m-lang'); if (old) old.remove();
  var guest = !(/logout|odhlas/i.test([].map.call(document.querySelectorAll('a[href]'), function (x) { return x.getAttribute('href'); }).join(' ')));
  var href = guest ? '/login/?backTo=%2F' : '/klient/', text = guest ? 'Přihlásit se' : 'Můj účet';
  var a = top.querySelector('.okla-m-login');
  if (!a) {
   a = el('a', 'okla-m-login'); a.rel = 'nofollow';
   var ic = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ic.setAttribute('viewBox', '0 0 24 24'); ic.setAttribute('aria-hidden', 'true');
   ['M12 11.4a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z', 'M5 20v-.7a7 7 0 0 1 14 0v.7H5Z'].forEach(function (d) { var pth = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pth.setAttribute('d', d); ic.appendChild(pth); });
   a.appendChild(ic); a.appendChild(el('span', 'okla-m-login__t', text));
   top.appendChild(a);
  }
  a.href = href; a.querySelector('.okla-m-login__t').textContent = text;
 }
 /* the other pages' logo row: a magnifier (opens the header's own search field) and the customer account, before the flag */
 function addTopIcons(top) {
  if (top.querySelector('.okla-m-find')) return;
  var find = el('button', 'okla-m-ico okla-m-find'), user = el('a', 'okla-m-ico okla-m-user');
  find.type = 'button';
  find.setAttribute('aria-label', 'Hledat');
  find.appendChild(icon(['M10.8 17.6a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6Z', 'm15.8 15.8 4.7 4.7']));
  find.addEventListener('click', function () {
   placeSearch(true);
   var inp = document.querySelector('#okla-v61-header > .okla-hsearch input');
   if (!inp) { location.href = '/vyhledavani/'; return; }
   document.documentElement.classList.add('okla-m-find-on');
   inp.focus();
  });
  user.href = '/klient/'; user.rel = 'nofollow';
  user.setAttribute('aria-label', 'Můj účet');
  user.appendChild(icon(['M12 11.6a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6Z', 'M4.6 20.4a7.4 7.4 0 0 1 14.8 0']));
  top.append(find, user);
 }
 function addHeaderButton() {
  var top = document.querySelector('#okla-v61-header .okm61-top'), api = window.oklaLang;
  if (top && location.pathname === '/') { addLoginButton(top); return; }
  if (top) addTopIcons(top);
  if (!top || !api) return;
  var b = top.querySelector('.okla-m-lang');
  if (!b) {
   b = el('button', 'okla-m-search-open okla-m-lang');
   b.type = 'button';
   b.setAttribute('aria-haspopup', 'true');
   b.setAttribute('aria-expanded', 'false');
   b.setAttribute('data-okla-i18n-skip', '');
   b.addEventListener('click', function (e) {
    e.stopPropagation();
    if (!langSheet) {
     langSheet = el('div', 'okla-m-lang-sheet');
     langSheet.setAttribute('role', 'menu');
     langSheet.setAttribute('data-okla-i18n-skip', '');
     api.langs.forEach(function (code) {
      var o = el('button', 'okla-m-lang-sheet__opt' + (code === api.current ? ' is-current' : ''));
      o.type = 'button';
      o.setAttribute('role', 'menuitemradio');
      o.setAttribute('aria-checked', code === api.current ? 'true' : 'false');
      o.appendChild(api.flag(code));
      o.appendChild(el('span', '', api.label[code]));
      o.addEventListener('click', function () { langOpen(false); if (code !== api.current) api.choose(code); });
      langSheet.appendChild(o);
     });
     document.body.appendChild(langSheet);
     document.addEventListener('click', function (ev) { if (langSheet.classList.contains('is-open') && !langSheet.contains(ev.target)) langOpen(false); });
     window.addEventListener('scroll', function () { if (langSheet.classList.contains('is-open')) langOpen(false); }, { passive: true });
    }
    var h = document.getElementById('okla-v61-header');
    if (h) langSheet.style.top = Math.max(0, Math.round(h.querySelector('.okm61-top').getBoundingClientRect().bottom) + 6) + 'px';
    langOpen(!langSheet.classList.contains('is-open'));
   });
   top.appendChild(b);
  }
  if (b.getAttribute('data-lang') !== api.current) {
   b.setAttribute('data-lang', api.current);
   b.setAttribute('aria-label', 'Jazyk / Language: ' + api.label[api.current]);
   b.replaceChildren(api.flag(api.current));
  }
 }

 /* ---------- The phone header: shown only when the visitor scrolls up, together with the search ----------
    The header row (logo, sign-in / flag) and the search field are one unit: the open search field that the homepage
    shows at the very top (okla_home_search.js) is moved into the header itself, so at the top of the page it sits
    exactly where it was, and the same field comes down with the header whenever the visitor moves up. Scrolling down
    takes the whole unit away. Other pages with the floating header get the same field in the unit while it floats
    (at their top only the logo row shows, as before). */
 var holdHeader = 0, dir = 0, upAcc = 0, downAcc = 0, downTicks = 0, MOVE = 60;
 function placeSearch(asked) {
  var h = document.getElementById('okla-v61-header');
  if (!h || !narrow.matches || (noFloatingHeader() && asked !== true)) return;
  var top = h.querySelector('.okm61-top');
  if (!top) return;
  var here = h.querySelector(':scope > .okla-hsearch');
  if (here) { bindDrop(here.querySelector('input')); return; }
  var sec = document.querySelector('.okla-hsearch');
  if (!sec) {
   /* pages other than the homepage: the same search, built by okla_home_search.js, shown only in the floating unit */
   if (document.body && document.body.classList.contains('type-index')) return; /* the homepage builds its own */
   if (typeof window.oklaHomeSearchBuild !== 'function') return;
   sec = window.oklaHomeSearchBuild();
   sec.classList.add('okla-hsearch--float');
  }
  if (stuck) setSticky(false, false);
  h.appendChild(sec);
  bindDrop(sec.querySelector('input'));
 }

 /* Tapping into the header's search opens the suggestions over the whole screen, as before: quick picks and
    recommended products while the field is empty, the matching products as you type. The panel starts right under
    the field (floating header or the page's top alike), covers the bottom bar and the chat bubble, and a cross takes
    the place of "Přihlásit se" / the flag in the logo row while it is open. The search fields of the Katalog panel
    and of Objednávky open the very same panel, right under their own field (window.oklaSearchDrop); in the Katalog
    panel its own cross at the top closes the search first. */
 var drop = null, dim = null, sInput = null;
 function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
 function products() {
  var c = window.OKLA_V86_CATALOG;
  return c ? Object.keys(c).sort().map(function (k) { return c[k]; }) : [];
 }
 function price(p) { return Number(p.price).toLocaleString('cs-CZ') + ',-'; }
 function dropRender(q) {
  drop.textContent = '';
  var nq = norm(q), list = products().filter(function (p) { return p && p.url && p.name; });
  /* the same picks as the PC search: the popular products first (the top three marked "Často hledané"), topped up
     with other products in stock */
  var POP = ['OKL-001', 'OKL-030', 'OKL-006', 'OKL-020', 'OKL-004', 'OKL-032'], HOT = 3;
  function hot(p) { var i = POP.indexOf(p.code); return i !== -1 && i < HOT; }
  var items;
  if (nq) items = list.filter(function (p) { return norm(p.name + ' ' + (p.brand || '') + ' ' + p.code).indexOf(nq) !== -1; }).slice(0, 8);
  else {
   var cat = window.OKLA_V86_CATALOG || {};
   items = [];
   POP.forEach(function (c) { var p = cat[c]; if (p && p.url && p.name) items.push(p); });
   list.forEach(function (p) { if (items.length < 6 && items.indexOf(p) === -1 && p.available !== false) items.push(p); });
  }
  if (!nq) {
   var chips = el('div', 'okla-m-sdrop__chips');
   ['Flipper Zero', 'ESP32', 'Chytré brýle', 'Endoskop', 'Multimetr'].forEach(function (t) {
    var c = el('button', 'okla-m-sdrop__chip', t);
    c.type = 'button';
    c.addEventListener('mousedown', function (e) { e.preventDefault(); });
    c.addEventListener('click', function () { sInput.value = t; dropRender(t); });
    chips.appendChild(c);
   });
   drop.appendChild(chips);
  }
  drop.appendChild(el('div', 'okla-m-sdrop__head', !nq ? 'Doporučujeme' : (items.length ? 'Produkty' : 'Nic jsme nenašli')));
  items.forEach(function (p, i) {
   var a = el('a', 'okla-m-sdrop__item');
   a.href = p.url;
   var img = el('img', 'okla-m-sdrop__thumb');
   img.src = p.image || ''; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
   var body = el('span', 'okla-m-sdrop__body');
   body.appendChild(el('span', 'okla-m-sdrop__name', p.name));
   if (nq ? hot(p) : i < HOT) body.appendChild(el('span', 'okla-m-sdrop__hot', 'Často hledané'));
   body.appendChild(el('span', 'okla-m-sdrop__price', price(p)));
   a.append(img, body);
   drop.appendChild(a);
  });
  if (nq) {
   var all = el('a', 'okla-m-sdrop__all', 'Zobrazit všechny výsledky');
   all.href = '/vyhledavani/?string=' + encodeURIComponent(q.trim());
   drop.appendChild(all);
  }
 }
 function dropOpen(on) {
  var root = document.documentElement;
  if (!drop || on === root.classList.contains('okla-m-sdrop-on')) return;
  if (on) {
   var h = document.getElementById('okla-v61-header'), top;
   if (h && h.contains(sInput)) {
    /* the header in the page but partly scrolled away: back to the top first, so the field is whole */
    if (!stuck && h.getBoundingClientRect().top < 0) window.scrollTo(0, 0);
    top = Math.round(h.getBoundingClientRect().bottom);
   } else {
    /* a search field of its own (Katalog panel, Objednávky): the results start right under that field */
    var f = sInput.closest('form') || sInput, r = f.getBoundingClientRect();
    /* no header in sight (the sign-in page of Objednávky): a cross of its own, where the logo row has it */
    if (!sInput.closest('#okla-v61-drawer') && !(h && h.getBoundingClientRect().height)) ownX();
    if (r.top < 0) { window.scrollBy(0, r.top - 12); r = f.getBoundingClientRect(); }
    top = Math.round(r.bottom + 8);
   }
   drop.style.top = top + 'px';
   dim.style.top = top + 'px';
   dropRender(sInput.value);
  }
  root.classList.toggle('okla-m-sdrop-on', on);
  if (!on) root.classList.remove('okla-m-find-on');
 }
 function bindDrop(inp) {
  if (!inp || inp.__oklaDrop) return;
  inp.__oklaDrop = true;
  sInput = sInput || inp;
  var h = document.getElementById('okla-v61-header'), topRow = h && h.querySelector('.okm61-top');
  if (topRow && !topRow.querySelector('.okla-m-sbar__close')) {
   var x = el('button', 'okla-m-sbar__close');
   x.type = 'button';
   x.setAttribute('aria-label', 'Zavřít hledání');
   x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
   x.addEventListener('mousedown', function (e) { e.preventDefault(); });
   x.addEventListener('click', function () { sInput.value = ''; sInput.blur(); dropOpen(false); });
   topRow.appendChild(x);
  }
  if (!drop) {
   drop = el('div', 'okla-m-sdrop');
   drop.setAttribute('role', 'listbox');
   dim = el('div', 'okla-m-sdim');
   dim.addEventListener('click', function () { sInput.blur(); dropOpen(false); });
   document.body.append(dim, drop);
  }
  inp.addEventListener('focus', function () { if (!narrow.matches) return; sInput = inp; holdHeader = Date.now(); dropOpen(true); });
  inp.addEventListener('input', function () { if (document.documentElement.classList.contains('okla-m-sdrop-on')) dropRender(inp.value); });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Escape') { inp.blur(); dropOpen(false); } });
 }
 function ownX() {
  if (document.querySelector('body > .okla-m-sdrop__x')) return;
  var x = el('button', 'okla-m-sdrop__x');
  x.type = 'button';
  x.setAttribute('aria-label', 'Zavřít hledání');
  x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  x.addEventListener('mousedown', function (e) { e.preventDefault(); });
  x.addEventListener('click', function () { sInput.value = ''; sInput.blur(); dropOpen(false); });
  document.body.appendChild(x);
 }
 window.oklaSearchDrop = function (form) { bindDrop(form && form.querySelector('input')); };
 /* the Katalog panel's cross closes an open search first (as the cross in the logo row does), the panel itself on
    the next tap */
 document.addEventListener('click', function (e) {
  if (!document.documentElement.classList.contains('okla-m-sdrop-on') || !sInput || !sInput.closest('#okla-v61-drawer')) return;
  if (!(e.target.closest && e.target.closest('#okla-v61-drawer .okm61-drawer-close'))) return;
  e.preventDefault(); e.stopPropagation();
  sInput.value = ''; sInput.blur(); dropOpen(false);
 }, true);
 function headerFocused() {
  var a = document.activeElement, h = document.getElementById('okla-v61-header');
  return !!(a && h && h.contains(a) && a.tagName === 'INPUT');
 }
 function showFloating(on) {
  var root = document.documentElement;
  if (on === !root.classList.contains('okla-m-hidden')) return;
  root.classList.toggle('okla-m-hidden', !on);
 }

 var spacer = null, stuck = false, lastY = 0, ticking = false, hiddenFrom = 0;

 function setSticky(on, hidden) {
  var h = document.getElementById('okla-v61-header');
  if (!h) return;
  /* A product detail keeps only its ordinary in-page header. The floating
     mobile header must never cover the gallery, breadcrumb or page gradient. */
  if (!spacer) {
   spacer = el('div', 'okla-m-header-spacer');
   h.parentNode.insertBefore(spacer, h.nextSibling);
  }
  var root = document.documentElement, changed = on !== stuck;
  /* The header leaves the page's flow and the spacer takes its place in the same frame, so nothing below moves. The
     browser's scroll anchoring still "corrected" that swap and threw the page 40 px further down at the first touch
     at the top (190 px for a 150 px swipe). Anchoring is off for the two frames of the swap, then on again (it keeps
     the page steady when sections are added above later). */
  if (changed) {
   root.style.overflowAnchor = 'none';
   requestAnimationFrame(function () { requestAnimationFrame(function () { root.style.overflowAnchor = ''; }); });
  }
  if (on && !stuck) spacer.style.height = h.offsetHeight + 'px';
  if (!on && stuck) spacer.style.height = '0px';
  stuck = on;
  /* Switching between the header in the page and the fixed one happens without
     animation: otherwise the fixed white bar would flash over the page-top
     gradient and slide away (scrolling down), which looked like a broken gradient. */
  /* (on the header itself, not on <html>: a class on <html> made the browser restyle the whole page at every switch) */
  if (changed) h.classList.add('okla-m-instant');
  root.classList.toggle('okla-m-stuck', on);
  root.classList.toggle('okla-m-hidden', on && hidden);
  if (changed) {
   void h.offsetWidth;
   requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.remove('okla-m-instant'); }); });
  }
 }
 function inCheckout() { return !!(document.body && document.body.classList.contains('ordering-process')); }
 /* product pages keep only their ordinary header at the top of the page: no floating header and no search bar coming
    down while scrolling (the product's own buy bar is the only thing that follows the visitor there) */
 function onProduct() {
  var b = document.body;
  var yes = !!(b && b.classList.contains('type-product')) || !!document.querySelector('#content .p-detail');
  return yes;
 }
 /* The floating header is useful on long editorial pages, but not in shopping
    flows where the persistent bottom navigation already supplies the primary
    actions. Keeping one policy here prevents page-specific rules from racing. */
 function noFloatingHeader() {
  var b = document.body, path = location.pathname;
  var no = inCheckout() || onProduct() || !!(b && b.classList.contains('type-category')) ||
   /^\/(?:stav-objednavky|klient\/objednavky|objednavka\/dekujeme)(?:\/|$)/.test(path) ||
   !!(b && /(^|\s)in-dekujeme(\s|$)/.test(b.className));
  document.documentElement.classList.toggle('okla-m-no-sticky', no);
  return no;
 }
 /* a panel over the page: Katalog / Menu (body.okla-v61-locked), the cart or a header panel (okla-cpn-lock), the AI chat
    full-screen (okla-ai-open) */
 var popupHold = 0, popupWas = false;
 function popupOpen() {
  var r = document.documentElement, b = document.body;
  return !!((b && b.classList.contains('okla-v61-locked')) || r.classList.contains('okla-cpn-lock') || r.classList.contains('okla-ai-open'));
 }
 function popupWatch() {
  var on = popupOpen();
  if (on === popupWas) return;
  popupWas = on;
  document.documentElement.classList.toggle('okla-m-popup', on);
  if (!on && sInput && sInput.closest('#okla-v61-drawer')) { sInput.blur(); dropOpen(false); }
  popupHold = Date.now() + 700;
 }
 if (window.MutationObserver) {
  new MutationObserver(popupWatch).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  var popupBody = function () { if (document.body) new MutationObserver(popupWatch).observe(document.body, { attributes: true, attributeFilter: ['class'] }); };
  if (document.body) popupBody(); else document.addEventListener('DOMContentLoaded', popupBody, { once: true });
 }

 function onScroll() {
  ticking = false;
  var y = window.pageYOffset || document.documentElement.scrollTop || 0;
  var dy = y - lastY;
  lastY = y;
  if (!narrow.matches || document.documentElement.classList.contains('okla-m-lock') || document.documentElement.classList.contains('okla-m-sdrop-on')) return;
  /* while the Katalog / Menu panel, the cart panel or the AI chat is open, and a moment after it closes, the header
     keeps its state: the page is pinned and put back then (its scroll position jumps), which is not the visitor
     scrolling */
  if (popupOpen() || Date.now() < popupHold) {
   dir = 0; upAcc = downAcc = 0;
   return;
  }
  /* the cart / checkout steps, product and category pages never get the floating header */
  if (noFloatingHeader()) {
   if (stuck) setSticky(false, false);
   return;
  }
  var root = document.documentElement, h = document.getElementById('okla-v61-header');
  if (!h) return;
  root.classList.toggle('okla-m-attop', y <= 2);
  if (!stuck) {
   /* the header scrolls away with the page; once it is out of view it leaves the page (hidden above the window) */
   var away = Math.round(y + h.getBoundingClientRect().bottom);
   if (y > away) { setSticky(true, true); hiddenFrom = away; dir = 0; upAcc = downAcc = 0; }
   return;
  }
  if (y <= 0) { setSticky(false, false); return; }
  var hidden = root.classList.contains('okla-m-hidden');
  /* back near the top while it is away: the page's own header is there again, in its place */
  if (hidden && y <= hiddenFrom) { setSticky(false, false); dir = 0; upAcc = downAcc = 0; return; }
  if (dy < 0) {
   if (dir !== -1) upAcc = 0;
   dir = -1; upAcc += -dy; downAcc = 0; downTicks = 0;
   if (hidden && upAcc >= MOVE) showFloating(true);
  } else if (dy > 0) {
   if (dir !== 1) { downAcc = 0; downTicks = 0; }
   dir = 1; downAcc += dy; upAcc = 0; downTicks++;
   if (!hidden && downAcc >= MOVE && downTicks >= 2 && !headerFocused() && Date.now() - holdHeader > 600) showFloating(false);
  }
 }


 /* ---------- Buy bar on product pages (shown after the buy button scrolls away) ---------- */
 var bar = null, nativeBtn = null;

 function buildBuyBar() {
  if (bar) return;
  nativeBtn = document.querySelector('.p-detail .add-to-cart button.add-to-cart-button');
  if (!nativeBtn) return;
  // The product's own price sits in the buy box; .p-detail also holds related products' prices, which come first in the DOM.
  var priceEl = document.querySelector('#product-detail-form .p-final-price-wrapper .price-final') || document.querySelector('.p-info-wrapper .price-final');
  bar = el('div', 'okla-m-buybar');
  bar.setAttribute('aria-label', 'Rychlý nákup');
  var price = el('span', 'okla-m-buybar__price', priceEl ? priceEl.textContent.trim() : '');
  if (priceEl) new MutationObserver(function () { price.textContent = priceEl.textContent.trim(); })
   .observe(priceEl, { childList: true, characterData: true, subtree: true });
  var go = el('button', 'okla-m-buybar__btn');
  go.type = 'button';
  /* a sold-out product: "Hlídat dostupnost" (Shoptet's watchdog with "bude na skladě" ticked, as the PC bar) instead
     of a dead "Přidat do košíku" */
  var watching = null;
  function soldOut() {
   var av = document.querySelector('#product-detail-form .availability-value') || document.querySelector('.p-info-wrapper .availability-value');
   var label = av ? ((av.querySelector('.availability-label') || av).textContent || '').replace(/\s+/g, ' ') : '';
   return /nedostupn|vyprodán|není skladem/i.test(label);
  }
  function fill() {
   var out = soldOut();
   if (out !== watching) {
    watching = out;
    go.replaceChildren();
    go.classList.toggle('is-watch', out);
    go.appendChild(el('span', null, out ? 'Hlídat dostupnost' : 'Přidat do košíku'));
   }
   go.disabled = !out && nativeBtn.disabled;
  }
  fill();
  go.addEventListener('click', function () {
   if (watching) {
    if (typeof window.oklaOpenWatch === 'function') window.oklaOpenWatch();
    else location.href = location.pathname.replace(/\/?$/, '') + ':hlidat-cenu/';
    return;
   }
   if (!nativeBtn.disabled) nativeBtn.click();
  });
  bar.appendChild(price);
  bar.appendChild(go);
  document.body.appendChild(bar);
  placeBar();
  new MutationObserver(fill)
   .observe(nativeBtn, { attributes: true, attributeFilter: ['disabled'] });
  // The bar slides down from the top once the page's own buy button has scrolled up out of view, and goes again
  // when the button comes back.
  var ticking = false;
  function syncBar() {
   ticking = false;
   var r = nativeBtn.getBoundingClientRect();
   bar.classList.toggle('is-visible', narrow.matches && r.width > 0 && r.bottom < 0);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(syncBar); } }, { passive: true });
  window.addEventListener('resize', syncBar);
  requestAnimationFrame(syncBar); /* read with the next frame's layout, not forcing one of its own */
 }

 /* the bar sits at the top of the window (CSS) */
 function placeBar() {
  if (bar) bar.style.removeProperty('bottom');
 }

 /* ---------- Share button beside the product title ---------- */
 var toastEl = null, toastTimer = null;
 function toast(text) {
  if (!toastEl) {
   toastEl = el('div', 'okla-m-toast');
   toastEl.setAttribute('role', 'status');
   document.body.appendChild(toastEl);
  }
  toastEl.textContent = text;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 1600);
 }
 function share() {
  if (navigator.share) {
   navigator.share({ title: document.title, url: location.href }).catch(function () {});
   return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
   navigator.clipboard.writeText(location.href).then(function () { toast('Odkaz je zkopírovaný'); }, function () {});
  }
 }
 function addShare() {
  var title = document.querySelector('.p-detail-inner-header h1');
  if (!title || title.parentNode.querySelector('.okla-m-share')) return;
  var b = el('button', 'okla-m-share');
  b.type = 'button';
  b.setAttribute('aria-label', 'Sdílet produkt');
  b.appendChild(icon(SHARE_PATHS, 'okla-m-share__icon'));
  b.addEventListener('click', share);
  title.insertAdjacentElement('afterend', b);
 }

 function init() {
  noFloatingHeader();
  addHeaderButton();
  placeSearch();
  buildBuyBar();
  addShare();
  /* the scroll position is first read on the first scroll (lastY starts at 0): reading it here, while the page was
     still being built, forced a whole-page layout */
  window.addEventListener('resize', function () { placeBar(); });
  narrow.addEventListener('change', function (e) {
   if (e.matches) { placeSearch(); return; }
   if (stuck) setSticky(false, false);
  });
  window.addEventListener('scroll', function () {
   if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
   }
  }, { passive: true });
  /* the homepage's search is added by its own script, possibly after this one: put it into the header when it comes */
  if (window.MutationObserver && !document.querySelector('#okla-v61-header > .okla-hsearch')) {
   var tries = 0, mo = new MutationObserver(function () {
    placeSearch();
    if (document.querySelector('#okla-v61-header > .okla-hsearch') || ++tries > 200) mo.disconnect();
   });
   mo.observe(document.documentElement, { childList: true, subtree: true });
   setTimeout(function () { mo.disconnect(); }, 15000);
  }
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
 else init();
 window.addEventListener('load', function () {
  addHeaderButton();
  placeSearch();
  buildBuyBar();
  addShare();
 });
})();
