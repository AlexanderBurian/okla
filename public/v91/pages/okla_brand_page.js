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
      a.append(img);
      nav.append(a);
    });
    if (old) old.replaceWith(nav); else heading.after(nav);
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
