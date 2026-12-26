/* A brand's products (and, on phones, those of a category without subcategories) as pictures with a name above the
   listing: real Shoptet products only. Never insert decorative items in #products. Styles: okla_page_surfaces.css. */
(function () {
  var brand = document.body.classList.contains('type-manufacturer-detail');
  if (!brand && !document.body.classList.contains('type-category')) return;
  var root = document.querySelector('#content');
  if (!root) return;
  /* the short name for the phones' circles: without the brand of the page, and only the part before the dash (after it
     when several products share the first part: "Flipper Zero – prototypovací desky") */
  function shortNames(names, brandName) {
    var heads = names.map(function (n) { return n.split(/\s+[–—-]\s+/); });
    return heads.map(function (p) {
      var same = heads.filter(function (q) { return q[0].toLowerCase() === p[0].toLowerCase(); }).length > 1;
      var s = same && p[1] ? p[1] : p[0];
      if (brandName && s.toLowerCase().indexOf(brandName.toLowerCase() + ' ') === 0) s = s.slice(brandName.length + 1);
      return s.charAt(0).toUpperCase() + s.slice(1);
    });
  }
  function refresh() {
    var heading = root.querySelector(brand ? '.manufacturerDetail h1' : '.category-top h1');
    var grid = root.querySelector('#products');
    if (!heading || !grid) return;
    var old = root.querySelector('.ok-product-circles');
    if (!brand && root.querySelector('ul.subcategories')) { if (old) old.remove(); return; }
    var links = new Map();
    /* the main products first (in stock, then the dearer: okla_category_seo.js), whatever the listing's sorting */
    var rank = window.oklaCardRank || function () { return 0; };
    Array.from(grid.querySelectorAll(':scope > .product')).sort(function (a, b) { return rank(b) - rank(a); }).forEach(function (card) {
      var link = card.querySelector('a.name[href]');
      var image = card.querySelector('.image img');
      if (!link || !image || links.size >= 8) return;
      var src = image.getAttribute('data-src') || image.currentSrc || image.src;
      if (src) links.set(link.href, [link.textContent.trim(),src]);
    });
    if (!links.size) { old?.remove(); return; }
    var key = Array.from(links.keys()).join('|');
    if (old && old.dataset.products === key) return;
    var title = heading.textContent.trim();
    var shorts = shortNames(Array.from(links.values()).map(function (x) { return x[0]; }), brand ? title : '');
    var nav = document.createElement('nav');
    nav.className = 'ok-product-circles' + (brand ? '' : ' ok-product-circles--cat');
    nav.setAttribute('aria-label',title);
    nav.dataset.products = key;
    var i = 0;
    links.forEach(function (item, url) {
      var a = document.createElement('a');
      var pic = document.createElement('i');
      var img = document.createElement('img');
      a.href = url;
      img.src = item[1];
      img.alt = '';
      img.decoding = 'async';
      a.setAttribute('aria-label',item[0]);
      a.title = item[0];
      pic.className = 'ok-pc-pic';
      pic.append(img);
      /* the whole name beside the picture in the PC tiles, the short one under the circle on phones */
      var name = document.createElement('span'), short = document.createElement('b');
      name.className = 'ok-pc-full';
      name.textContent = item[0];
      short.className = 'ok-pc-short';
      short.textContent = shorts[i++];
      a.append(pic, name, short);
      nav.append(a);
    });
    if (old) { old.replaceWith(nav); return; }
    if (brand) { heading.after(nav); window.oklaBrandOrder && window.oklaBrandOrder(); }
    else (root.querySelector('.category-top > .category-perex') || heading).after(nav);
  }
  refresh();
  var timer;
  new MutationObserver(function (entries) {
    if (!entries.some(function (r) {
      return r.target.id === 'products' || r.target === root || r.target.matches('.manufacturerDetail,.category-top');
    })) return;
    clearTimeout(timer);
    timer = setTimeout(refresh,100);
  }).observe(root,{childList:true,subtree:true});
})();

/* A brand's banner: the same two cards as a category's (window.oklaTwoCardBanner, okla_category_seo.js) - a large lit
   stage with the brand's lead product and a white card with its second one. Everything in it is the shop's own: the brand's name and
   the first sentence of its description (Shoptet "Značky"), its products' names, big photos, prices and links; the two
   dearest products are shown.
   Phones get the brand's short sentence under the title and the circles before the banner; PC and tablets have the
   sentence in the banner and the product tiles under it. */
(function () {
  if (!document.body.classList.contains('type-manufacturer-detail')) return;
  var PC = window.matchMedia('(min-width:768px)');
  function product(card) {
    var a = card.querySelector('a.name[href]'), img = card.querySelector('.image img'), price = card.querySelector('.price-final strong, .price-final, .price');
    if (!a || !img) return null;
    var big = img.getAttribute('data-micro-image') || img.getAttribute('data-src') || img.currentSrc || img.src;
    return { href: a.href, name: a.textContent.replace(/\s+/g, ' ').trim(), img: big, price: price ? price.textContent.replace(/\s+/g, ' ').trim() : '', rank: window.oklaCardRank ? window.oklaCardRank(card) : 0 };
  }
  /* title, sentence, then banner + products (PC) or products + banner (phones) */
  function order() {
    var root = document.querySelector('#content'), at = root && root.querySelector('.manufacturerDetail h1');
    if (!at) return;
    var lead = root.querySelector('.ok-brand-lead'), ban = root.querySelector('.okla-brandban'), nav = root.querySelector('.ok-product-circles');
    (PC.matches ? [lead, ban, nav] : [lead, nav, ban]).forEach(function (n) {
      if (!n) return;
      if (at.nextElementSibling !== n) at.after(n);
      at = n;
    });
  }
  window.oklaBrandOrder = order;
  function firstSentence(n) { return n ? (n.textContent.replace(/\s+/g, ' ').trim().match(/^.+?[.!?](?=\s|$)/) || [''])[0] : ''; }
  function lead(root, heading, line) {
    var own = root.querySelector('.okla-bh__sub'), text = own ? own.textContent.replace(/\s+/g, ' ').trim() : line;
    if (!text || root.querySelector('.ok-brand-lead')) return;
    var p = document.createElement('p');
    p.className = 'ok-brand-lead';
    p.textContent = text;
    heading.after(p);
  }
  function build() {
    var root = document.querySelector('#content'), heading = root && root.querySelector('.manufacturerDetail h1');
    if (!heading) return;
    var line = firstSentence(root.querySelector('.okla-bh-about p, .manufacturerDetail .description p'));
    lead(root, heading, line);
    banner(root, heading, line);
    order();
  }
  function banner(root, heading, line) {
    if (root.querySelector('.okla-brandban')) return;
    var list = [].slice.call(root.querySelectorAll('#products > .product')).map(product).filter(Boolean);
    if (list.length < 2) return;
    /* the brand's flagships lead: in stock first, then the dearer (the listing itself may be sorted cheapest first) */
    list.sort(function (a, b) { return b.rank - a.rank; });
    var brand = heading.textContent.replace(/\s+/g, ' ').trim();
    if (typeof window.oklaTwoCardBanner !== 'function') return;
    var sec = window.oklaTwoCardBanner({ label: brand, title: brand, text: line, lead: list[0], second: list[1] });
    heading.after(sec);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build, { once: true }); else build();
  PC.addEventListener('change', build);
  setTimeout(build, 1200);
})();
