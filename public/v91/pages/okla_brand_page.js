/* Brand navigation uses real Shoptet products. Never insert decorative items in #products. */
(function () {
  if (!document.body.classList.contains('type-manufacturer-detail')) return;
  var root = document.querySelector('#content');
  if (!root) return;
  function refresh() {
    var heading = root.querySelector('.manufacturerDetail h1');
    var grid = root.querySelector('#products');
    if (!heading || !grid) return;
    var old = root.querySelector('.ok-product-circles');
    var links = new Map();
    grid.querySelectorAll(':scope > .product').forEach(function (card) {
      var link = card.querySelector('a.name[href]');
      var image = card.querySelector('.image img');
      if (!link || !image || links.size >= 8) return;
      var src = image.getAttribute('data-src') || image.currentSrc || image.src;
      if (src) links.set(link.href, [link.textContent.trim(),src]);
    });
    if (!links.size) { old?.remove(); return; }
    var key = Array.from(links.keys()).join('|');
    if (old && old.dataset.products === key) return;
    var nav = document.createElement('nav');
    nav.className = 'ok-product-circles';
    nav.setAttribute('aria-label',heading.textContent.trim());
    nav.dataset.products = key;
    links.forEach(function (item, url) {
      var a = document.createElement('a');
      var img = document.createElement('img');
      a.href = url;
      img.src = item[1];
      img.alt = '';
      img.decoding = 'async';
      a.setAttribute('aria-label',item[0]);
      a.title = item[0];
      /* the name beside the picture in the PC tiles (okla_page_surfaces.css); phones show the picture only */
      var name = document.createElement('span');
      name.textContent = item[0];
      a.append(img, name);
      nav.append(a);
    });
    if (old) old.replaceWith(nav); else (root.querySelector('.okla-brandban') || heading).after(nav);
  }
  refresh();
  var timer;
  new MutationObserver(function (entries) {
    if (!entries.some(function (r) {
      return r.target.id === 'products' || r.target === root || r.target.matches('.manufacturerDetail');
    })) return;
    clearTimeout(timer);
    timer = setTimeout(refresh,100);
  }).observe(root,{childList:true,subtree:true});
})();

/* Keep the category introduction and its full native copy together above sorting. */
(function () {
  var content = document.querySelector('#content');
  if (!content || document.body.classList.contains('type-manufacturer-detail')) return;
  function arrange() {
    var top = content.querySelector('.category-top');
    if (!top) return;
    var copy = content.querySelector('.category-content-wrapper > .category__secondDescription');
    if (!copy || !copy.textContent.trim()) return;
    var previous = top.querySelector('.ok-category-info');
    var panel = document.createElement('details');
    panel.className = 'ok-category-info';
    var title = document.createElement('summary');
    title.textContent = copy.querySelector('.okla-cat-faq') ? 'Více o kategorii a časté dotazy' : 'Více o kategorii';
    panel.append(title,copy);
    if (previous) previous.replaceWith(panel); else top.append(panel);
  }
  arrange();
  document.addEventListener('ShoptetDOMPageContentLoaded',arrange);
  document.addEventListener('ShoptetDOMPageMoreProductsLoaded',arrange);
})();

/* A brand's banner (PC): the same two cards as a category's (window.oklaTwoCardBanner, okla_category_seo.js) - a large lit
   stage with the brand's lead product and a white card with its second one. Everything in it is the shop's own: the brand's name and
   the first sentence of its description (Shoptet "Značky"), its products' names, big photos, prices and links; the two
   dearest products are shown. */
(function () {
  if (!document.body.classList.contains('type-manufacturer-detail')) return;
  var PC = window.matchMedia('(min-width:768px)');
  function product(card) {
    var a = card.querySelector('a.name[href]'), img = card.querySelector('.image img'), price = card.querySelector('.price-final strong, .price-final, .price');
    if (!a || !img) return null;
    var big = img.getAttribute('data-micro-image') || img.getAttribute('data-src') || img.currentSrc || img.src;
    return { href: a.href, name: a.textContent.replace(/\s+/g, ' ').trim(), img: big, price: price ? price.textContent.replace(/\s+/g, ' ').trim() : '' };
  }
  function build() {
    if (!PC.matches || document.querySelector('.okla-brandban')) return;
    var root = document.querySelector('#content'), heading = root && root.querySelector('.manufacturerDetail h1');
    if (!heading) return;
    var list = [].slice.call(root.querySelectorAll('#products > .product')).map(product).filter(Boolean);
    if (list.length < 2) return;
    /* the brand's flagships lead: its two dearest products (the listing itself may be sorted cheapest first) */
    function num(p) { return Number(String(p.price).replace(/[^0-9,]/g, '').replace(',', '.')) || 0; }
    list = list.slice().sort(function (a, b) { return num(b) - num(a); });
    var brand = heading.textContent.replace(/\s+/g, ' ').trim();
    var about = root.querySelector('.okla-bh-about p, .manufacturerDetail .description p');
    var line = about ? (about.textContent.replace(/\s+/g, ' ').trim().match(/^.+?[.!?](?=\s|$)/) || [''])[0] : '';
    if (typeof window.oklaTwoCardBanner !== 'function') return;
    var sec = window.oklaTwoCardBanner({ label: brand, title: brand, text: line, lead: list[0], second: list[1] });
    heading.after(sec);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build, { once: true }); else build();
  PC.addEventListener('change', build);
  setTimeout(build, 1200);
})();
