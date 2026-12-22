/* Okla – the homepage articles ("Co je u nás nového") follow Shoptet by themselves.

   The articles come from Shoptet's own article list (v91/core/okla_articles.js). The cards show the Flipper Zero
   article first (top left), then the list's first articles in its order (a new article published in Shoptet appears on
   its own, a removed one disappears), each with its title and link, the picture chosen in the administration, the
   date, a short lead, the label and the reading time.
   What was read last time is kept on the device and shown at once; the list is read again on every visit to the
   homepage (at most once in 5 minutes), so a change in Shoptet shows on the next visit. The block itself
   (legacy/v55/okla_news_v55.js) has no articles of its own: until the list is known (a very first visit) or when it
   cannot be read, the whole block stays hidden. */
(function () {
  'use strict';
  if (window.__oklaNewsNativeImages) return;
  if (location.pathname !== '/' && location.pathname !== '') return;
  var A = window.oklaArticles;
  if (!A) return;
  window.__oklaNewsNativeImages = true;

  /* one endless row of the articles on every screen (up to 12) */
  var MAX = 12;
  var PC = window.matchMedia('(min-width:992px)');
  var loopGrid = null, loopTimer = 0, loopJumping = false;
  /* always the first card (top left), wherever it is in Shoptet's list */
  var PINNED = '/nase-novinky/flipper-zero-co-vsechno-zvladne-kapesni-multitool/';

  function cards() {
    var all = A.cached();
    if (!all) return null;
    var out = all.slice();
    /* the pinned article first (top left, the big card), then the others in Shoptet's order */
    out.sort(function (a, b) { return (b.href === PINNED) - (a.href === PINNED); });
    return out.slice(0, MAX);
  }

  /* one card from one article */
  function fill(card, a) {
    card.hidden = false;
    var pic = card.querySelector('.okn-image');
    var img = pic && pic.querySelector('img');
    var title = card.querySelector('.okn-title');
    var body = card.querySelector('.okn-body');
    if (pic) { pic.setAttribute('href', a.href); pic.setAttribute('aria-label', a.title); }
    if (img) {
      if (a.img && img.getAttribute('src') !== a.img) {
        img.removeAttribute('srcset');
        img.removeAttribute('sizes');
        img.setAttribute('src', a.img);
      }
      img.alt = a.title;
    }
    if (title) { title.setAttribute('href', a.href); if (title.textContent !== a.title) title.textContent = a.title; }
    if (body) {
      var cat = body.querySelector('.okn-cat');
      if (a.label) {
        if (!cat) { cat = document.createElement('p'); cat.className = 'okn-cat'; body.insertBefore(cat, body.firstChild); }
        if (cat.textContent !== a.label) cat.textContent = a.label;
      } else if (cat) cat.remove();
    }
    var lead = A.shorten(a.desc, 150);
    var desc = card.querySelector('.okn-desc');
    if (desc && desc.textContent !== lead) desc.textContent = lead;
    var date = card.querySelector('.okn-date');
    if (date && date.textContent !== a.date) date.textContent = a.date;
    var read = card.querySelector('.okn-read');
    if (read) {
      var last = read.lastChild, text = a.minutes + ' min čtení';
      if (last && last.nodeType === 3) { if (last.nodeValue !== text) last.nodeValue = text; } else read.appendChild(document.createTextNode(text));
    }
  }

  function realNewsCards(grid) {
    return [].slice.call(grid.querySelectorAll(':scope > .okn-card:not([data-okla-news-clone])')).filter(function (card) { return !card.hidden; });
  }

  /* the row has no end (phones and PC, owner 2026-12-22): the articles are there three times - a copy before and after
     them (out of the tab order, hidden from screen readers) - and once the row has stopped it is moved back by one whole
     set, so the same articles stand in the same place and the jump cannot be seen. PC and tablets: the shared round
     arrows at the row's edges move it by one article. */
  function setWidth(grid) {
    var real = realNewsCards(grid), after = grid.querySelector(':scope > [data-okla-news-clone="after"]');
    return real.length && after ? after.offsetLeft - real[0].offsetLeft : 0;
  }

  function removeNewsLoop() {
    clearTimeout(loopTimer);
    if (!loopGrid) return;
    loopGrid.removeEventListener('scroll', newsScrolled);
    if ('onscrollend' in window) loopGrid.removeEventListener('scrollend', normalizeNewsLoop);
    loopGrid.querySelectorAll('[data-okla-news-clone]').forEach(function (node) { node.remove(); });
    var row = loopGrid.parentNode;
    if (row && row.classList.contains('okn-row')) { row.querySelectorAll(':scope > .okn-arrow').forEach(function (b) { b.remove(); }); row.parentNode.insertBefore(loopGrid, row); row.remove(); }
    loopGrid.style.removeProperty('scroll-snap-type');
    loopGrid.style.removeProperty('scroll-behavior');
    loopGrid = null;
    loopJumping = false;
  }

  function newsJump(grid, left) {
    loopJumping = true;
    grid.style.setProperty('scroll-snap-type', 'none', 'important');
    grid.style.setProperty('scroll-behavior', 'auto', 'important');
    grid.scrollLeft = Math.max(0, left);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      grid.style.removeProperty('scroll-snap-type');
      grid.style.removeProperty('scroll-behavior');
      loopJumping = false;
    }); });
  }

  function normalizeNewsLoop() {
    var grid = loopGrid;
    if (!grid || loopJumping) return;
    var real = realNewsCards(grid), w = setWidth(grid);
    if (real.length < 2 || w <= 0) return;
    var home = real[0].offsetLeft - (grid.firstElementChild ? grid.firstElementChild.offsetLeft : 0), x = grid.scrollLeft;
    if (x < home - w / 2) newsJump(grid, x + w);
    else if (x > home + w / 2) newsJump(grid, x - w);
  }

  function newsScrolled() {
    if (loopJumping || 'onscrollend' in window) return;
    clearTimeout(loopTimer);
    loopTimer = setTimeout(normalizeNewsLoop, 150);
  }

  function arrowTop(row, grid) {
    var img = grid.querySelector('.okn-image');
    if (img && img.offsetHeight) row.style.setProperty('--okc-arrow-top', Math.round(img.offsetTop + img.offsetHeight / 2) + 'px');
  }

  function setupNewsLoop(section) {
    var grid = section && section.querySelector('.okn-grid');
    if (!grid) return;
    removeNewsLoop();
    var real = realNewsCards(grid);
    if (real.length < 2) return;
    function copy(where) {
      real.forEach(function (card) {
        var c = card.cloneNode(true);
        c.dataset.oklaNewsClone = where;
        c.setAttribute('aria-hidden', 'true');
        c.querySelectorAll('a,button,input,select,textarea').forEach(function (node) { node.setAttribute('tabindex', '-1'); });
        if (where === 'before') grid.insertBefore(c, real[0]); else grid.appendChild(c);
      });
    }
    copy('before'); copy('after');
    /* the row and its arrows in one box, the arrows outside the part that scrolls */
    var row = document.createElement('div');
    row.className = 'okn-row';
    grid.parentNode.insertBefore(row, grid);
    row.appendChild(grid);
    [['prev', 'Předchozí články', -1], ['next', 'Další články', 1]].forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'okn-arrow okn-arrow--' + d[0]; b.setAttribute('aria-label', d[1]);
      b.addEventListener('click', function () {
        var c = realNewsCards(grid)[0];
        var step = c ? c.offsetWidth + (parseFloat(getComputedStyle(grid).columnGap) || 0) : grid.clientWidth;
        grid.scrollBy({left: d[2] * step, behavior: 'smooth'});
      });
      row.appendChild(b);
    });
    loopGrid = grid;
    grid.addEventListener('scroll', newsScrolled, {passive: true});
    if ('onscrollend' in window) grid.addEventListener('scrollend', normalizeNewsLoop, {passive: true});
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      if (loopGrid !== grid) return;
      arrowTop(row, grid);
      newsJump(grid, real[0].offsetLeft - (grid.firstElementChild ? grid.firstElementChild.offsetLeft : 0));
    }); });
    var img = grid.querySelector('.okn-image img');
    if (img && !img.complete) img.addEventListener('load', function () { arrowTop(row, grid); }, {once: true});
  }

  function paint() {
    var section = document.getElementById('okla-news-v55');
    if (!section) return;
    var list = cards();
    /* no articles known: the block is not shown at all */
    if (!list) { section.style.setProperty('display', 'none', 'important'); return; }
    section.style.removeProperty('display');
    var grid = section.querySelector('.okn-grid');
    var els = section.querySelectorAll('.okn-grid > .okn-card:not([data-okla-news-clone])');
    /* more articles than the block's five cards: more cards like the last one */
    for (var k = els.length; grid && els.length && k < list.length; k++) {
      var extra = els[els.length - 1].cloneNode(true);
      extra.hidden = false;
      grid.appendChild(extra);
    }
    els = section.querySelectorAll('.okn-grid > .okn-card:not([data-okla-news-clone])');
    for (var i = 0; i < els.length; i++) {
      if (list[i]) fill(els[i], list[i]);
      else els[i].hidden = true;
    }
    setupNewsLoop(section);
  }

  function start() {
    if (document.getElementById('okla-news-v55')) paint();
    else {
      /* the block is built a moment later (legacy/v55/okla_news_v55.js) */
      var root = document.querySelector('main#content') || document.getElementById('content') || document.body;
      if (root) {
        var mountObserver = new MutationObserver(function () {
          if (document.getElementById('okla-news-v55')) { mountObserver.disconnect(); paint(); }
        });
        mountObserver.observe(root, {childList: true, subtree: true});
      }
    }
    if (!A.fresh()) {
      var read = function () { A.load(paint); };
      if (A.cached()) (window.requestIdleCallback || function (f) { setTimeout(f, 800); })(read, {timeout: 3000});
      else read();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
  function relayout() { var section = document.getElementById('okla-news-v55'); if (section && A.cached()) paint(); }
  var rt = 0; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (loopGrid) { arrowTop(loopGrid.parentNode, loopGrid); normalizeNewsLoop(); } }, 200); }, {passive: true});
  if (PC.addEventListener) PC.addEventListener('change', relayout); else if (PC.addListener) PC.addListener(relayout);
})();
