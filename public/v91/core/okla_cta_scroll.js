/* OKLA – a banner button that leads to the page it is already on (the homepage hero's "Prozkoumat", a category
   banner's "Nejprodávanější") does not load the same page again: it glides down to the products of this page.
   Links to any other page work as links. */
(function(){
 'use strict';
 if(window.__oklaCtaScroll)return;window.__oklaCtaScroll=1;
 var BANNERS='.okla-hero,.okla-brandban,.okla-promo,[class*="banner"]';
 function samePage(a){
  try{var u=new URL(a.href,location.href);return u.origin===location.origin&&u.pathname.replace(/\/+$/,'')===location.pathname.replace(/\/+$/,'')&&!u.hash}catch(e){return false}
 }
 /* where the products of this page start: a category's chip and sort row (or its list), elsewhere the first product row */
 function target(){
  var t=document.querySelector('#content .okla-cat-bar')||document.querySelector('#content #products');
  if(t&&t.getBoundingClientRect().height)return t;
  var s=document.querySelector('#content .okla-slider-shell')||document.querySelector('#content .products-block');
  if(!s)return null;
  var h=s.previousElementSibling;return h&&/^H[1-4]$|head|title/i.test(h.tagName+' '+h.className)?h:s;
 }
 /* the header (and the menu) stay on screen: stop under them */
 function top(){
  var h=document.getElementById('header'),y=0;
  if(h){var p=getComputedStyle(h).position;if(p==='fixed'||p==='sticky')y=h.getBoundingClientRect().bottom}
  return Math.max(0,y)+16;
 }
 document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');
  if(!a||!a.closest(BANNERS)||a.target==='_blank'||!samePage(a))return;
  var t=target();if(!t)return;
  e.preventDefault();
  /* a category banner's "Nejprodávanější" (…?order=bestseller) also sorts the list that way, with the shop's own sorting */
  if(/[?&]order=bestseller\b/.test(a.href)){var sel=document.querySelector('#content .okla-cat-sort__s');
   if(sel)for(var i=0;i<sel.options.length;i++)if(/prod[aá]van|pred[aá]van|best|n[eé]pszer/i.test(sel.options[i].text)){if(sel.selectedIndex!==i){sel.selectedIndex=i;sel.dispatchEvent(new Event('change'))}break}}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-top(),behavior:reduce?'auto':'smooth'});
 });
})();
