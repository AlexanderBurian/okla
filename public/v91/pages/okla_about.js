/* Okla – "O nás" (/o-nas/): the newest articles at the foot of the page, drawn like "Novinky" on the home page
   (picture, category, title, two lines of text, date and reading time). The page text (Shoptet, Vzhled a obsah >
   Stránky > O nás) ends with <section class="oa-news"> holding the title and the "Všechny novinky" button; this puts
   three article cards between them. window.oklaArticles reads Shoptet's own list (/nase-novinky/), so nothing is
   written here about the articles themselves: a new article in Shoptet shows on its own. */
(function () {
  'use strict';
  if (window.__oklaAboutNewsV1) return;
  window.__oklaAboutNewsV1 = true;
  if (!/(^|\s)in-o-nas(\s|$)/.test(document.body && document.body.className || '')) return;

  var MAX = 3;
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function card(a) {
    var c = el('article', 'oa-news__card');
    var pic = el('a', 'oa-news__pic');
    pic.href = a.href;
    pic.setAttribute('aria-label', a.title);
    if (a.img) {
      var im = el('img');
      im.src = a.img; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      pic.appendChild(im);
    }
    c.appendChild(pic);
    var body = el('div', 'oa-news__body');
    if (a.label) body.appendChild(el('p', 'oa-news__cat', a.label));
    var t = el('a', 'oa-news__title', a.title);
    t.href = a.href;
    body.appendChild(t);
    if (a.desc) body.appendChild(el('p', 'oa-news__desc', a.desc));
    var meta = el('div', 'oa-news__meta');
    if (a.date) meta.appendChild(el('span', 'oa-news__date', a.date));
    if (a.minutes) {
      var r = el('span', 'oa-news__read');
      r.innerHTML = CLOCK;
      r.appendChild(document.createTextNode(a.minutes + ' min čtení'));
      meta.appendChild(r);
    }
    if (meta.firstChild) body.appendChild(meta);
    c.appendChild(body);
    return c;
  }

  function build(box, items) {
    if (box.getAttribute('data-okla-news')) return;
    items = (items || []).filter(function (a) { return a && a.href && a.title; }).slice(0, MAX);
    if (!items.length) return;
    box.setAttribute('data-okla-news', '1');
    var grid = el('div', 'oa-news__grid');
    items.forEach(function (a) { grid.appendChild(card(a)); });
    box.insertBefore(grid, box.querySelector('.oa-news__all'));
  }

  function run() {
    var box = document.querySelector('#content .os--about .oa-news');
    var A = window.oklaArticles;
    if (!box || !A) return false;
    var have = A.cached();
    if (have) build(box, have);
    if (!A.fresh()) A.load(function (list) { if (list) build(box, list); });
    return true;
  }
  var tries = 0;
  function retry() { if (!run() && ++tries < 40) setTimeout(retry, 150); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', retry, {once: true});
  else retry();
})();
