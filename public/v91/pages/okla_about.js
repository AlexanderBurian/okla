/* Okla – "O nás" (/o-nas/): the articles at the foot of the page, laid out like "More from Amazon" on
   aboutamazon.eu/who-we-are. The page text (Shoptet, Vzhled a obsah > Stránky > O nás) ends with
   <section class="oa-news"> holding the title and a link to all articles; this fills it with the shop's newest articles
   (window.oklaArticles reads Shoptet's own list, /nase-novinky/): on the left the title and a pager (‹ 1 / 3 ›), on the
   right white cards (picture, label, title, "Číst více" and the date), three at a time on PC, swiped on phones.
   Nothing is written here about the articles themselves: a new article in Shoptet shows on its own. */
(function () {
  'use strict';
  if (window.__oklaAboutNewsV1) return;
  window.__oklaAboutNewsV1 = true;
  if (!/(^|\s)in-o-nas(\s|$)/.test(document.body && document.body.className || '')) return;

  var MAX = 9, PER = 3;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function card(a) {
    var c = el('a', 'oa-news__card');
    c.href = a.href;
    var pic = el('span', 'oa-news__pic');
    if (a.img) {
      var im = el('img');
      im.src = a.img; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      pic.appendChild(im);
    }
    c.appendChild(pic);
    var body = el('span', 'oa-news__body');
    if (a.label) body.appendChild(el('span', 'oa-news__tag', a.label));
    body.appendChild(el('span', 'oa-news__title', a.title));
    var foot = el('span', 'oa-news__foot');
    foot.appendChild(el('span', 'oa-news__more', 'Číst více'));
    if (a.date) foot.appendChild(el('span', 'oa-news__date', a.date));
    body.appendChild(foot);
    c.appendChild(body);
    return c;
  }

  function build(box, items) {
    if (box.getAttribute('data-okla-news')) return;
    items = (items || []).filter(function (a) { return a && a.href && a.title; }).slice(0, MAX);
    if (!items.length) return;
    box.setAttribute('data-okla-news', '1');

    var head = box.querySelector('.oa-news__head') || box;
    var track = el('div', 'oa-news__track');
    items.forEach(function (a) { track.appendChild(card(a)); });
    var view = el('div', 'oa-news__view');
    view.appendChild(track);

    var pages = Math.ceil(items.length / PER), page = 0;
    var pager = el('div', 'oa-news__pager');
    var prev = el('button', 'oa-news__btn oa-news__btn--prev');
    var next = el('button', 'oa-news__btn oa-news__btn--next');
    prev.type = next.type = 'button';
    prev.setAttribute('aria-label', 'Předchozí články');
    next.setAttribute('aria-label', 'Další články');
    var count = el('span', 'oa-news__count');
    pager.append(prev, count, next);
    if (pages > 1) head.appendChild(pager);

    function show(p) {
      page = Math.max(0, Math.min(pages - 1, p));
      count.textContent = (page + 1) + ' / ' + pages;
      prev.disabled = page === 0;
      next.disabled = page === pages - 1;
      var first = track.children[page * PER];
      if (first) view.scrollTo({left: first.offsetLeft - track.firstChild.offsetLeft, behavior: 'smooth'});
    }
    prev.addEventListener('click', function () { show(page - 1); });
    next.addEventListener('click', function () { show(page + 1); });
    /* a swipe on a phone moves the pager along */
    var t = 0;
    view.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var w = track.firstChild ? track.firstChild.getBoundingClientRect().width : 1;
        var p = Math.round(view.scrollLeft / Math.max(1, w * PER));
        if (p !== page) { page = p; count.textContent = (page + 1) + ' / ' + pages; prev.disabled = page === 0; next.disabled = page === pages - 1; }
      }, 120);
    }, {passive: true});

    box.appendChild(view);
    count.textContent = '1 / ' + pages;
    prev.disabled = true;
    next.disabled = pages < 2;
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
