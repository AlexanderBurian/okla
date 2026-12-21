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
      var a = document.createElement('a'), label = document.createElement('span');
      var img = document.createElement('img');
      a.href = url;
      img.src = item[1];
      img.alt = '';
      img.decoding = 'async';
      label.textContent = item[0].replace(/^Flipper Zero\s+[–—]\s+/i,'');
      a.title = item[0];
      a.append(img,label);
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
