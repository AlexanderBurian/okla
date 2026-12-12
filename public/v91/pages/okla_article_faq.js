/* Okla.cz articles: the questions of "Časté dotazy" (<details> in .okla-faq) also go to search engines as FAQPage
   data, so the article HTML in Shoptet does not need a script of its own. */
(function () {
  'use strict';
  if (window.__oklaArtFaq) return;
  window.__oklaArtFaq = 1;
  function run() {
    var items = document.querySelectorAll('.okla-clanek .okla-faq details');
    if (!items.length || document.getElementById('okla-art-faq-ld')) return;
    var list = [].map.call(items, function (d) {
      var q = d.querySelector('summary');
      var a = [].map.call(d.querySelectorAll('p'), function (p) { return (p.textContent || '').trim(); }).join(' ');
      return { '@type': 'Question', name: q ? (q.textContent || '').trim() : '', acceptedAnswer: { '@type': 'Answer', text: a } };
    }).filter(function (x) { return x.name && x.acceptedAnswer.text; });
    if (!list.length) return;
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'okla-art-faq-ld';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list });
    (document.head || document.documentElement).appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
