/* Okla - homepage promo island: a two-card feature block (Flipper ONE + LILYGO T-Embed) in the Okla island style
   (okla_home_promo.css). Its text, links and pictures are Shoptet's own content: the hidden section data-okla-native="okla-promo-deals" in
   Titulní strana > text; here it is only moved. Placed among the product sliders (before the
   fourth product heading, else the third, else before the magazine) and kept in place when other scripts re-order the
   homepage sections. Links go to the real product pages; nothing about price or stock is claimed here. */
(function(){
 'use strict';
 if(window.__oklaHomePromoV1)return;window.__oklaHomePromoV1=true;
 if(location.pathname!=='/'&&location.pathname!=='')return;

 function adopt(sec){
  sec.id=sec.getAttribute('data-okla-native');sec.removeAttribute('data-okla-native');sec.removeAttribute('hidden');sec.classList.remove('okla-hp-native');
  /* the card's background pictures load only once it comes near the screen (okla_home_promo.css, .is-near) */
  if('IntersectionObserver' in window){var near=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){sec.classList.add('is-near');near.disconnect()}},{rootMargin:'700px 0px'});near.observe(sec)}else sec.classList.add('is-near');
  /* the buttons sit straight in their copy block */
  [].forEach.call(sec.querySelectorAll('p>a.okla-campaign__cta'),function(a){var p=a.parentNode;p.parentNode.replaceChild(a,p)});
  [].forEach.call(sec.querySelectorAll('img'),function(i){i.decoding='async';i.draggable=false});
  var scr=sec.querySelector('.okla-campaign__flipper-screen');if(scr)scr.setAttribute('aria-hidden','true');
  return sec;
 }

 /* where the promo goes: before the fourth product heading, else the third, else before the magazine */
 function ref(main){
  var h=main.querySelectorAll(':scope>.homepage-group-title');
  if(h.length>3)return h[3];
  if(h.length>2)return h[2];
  return main.querySelector(':scope>#okla-news-v55');
 }

 /* in place = right before r, other Okla homepage sections between them allowed (deals, sign-in strip, promo can want
    the same spot; requiring "directly before" made them move each other for ever) */
 function before(node,r){var n=node.nextElementSibling;while(n&&n!==r&&/^(okla-deals|okla-flipper|okla-signin-strip|okla-promo-deals|okla-lilygo|okla-tech)$/.test(n.id))n=n.nextElementSibling;return n===r}
 var tries=0;
 function mount(){
  var promo=document.querySelector('[data-okla-native="okla-promo-deals"]');if(!promo)return document.readyState!=='loading';
  var circles=document.getElementById('okla-cat-circles');if(!circles||!circles.parentNode)return false;
  var main=circles.parentNode;
  /* wait until the product sliders have been built, so the promo lands among them */
  if(main.querySelectorAll(':scope>.okla-slider-shell').length<3&&tries<60)return false;
  var r=ref(main);if(!r)return false;
  adopt(promo);main.insertBefore(promo,r);
  function fix(){
   if(promo.parentNode!==main)return;
   var rr=ref(main);if(rr&&rr!==promo&&!before(promo,rr))main.insertBefore(promo,rr);
  }
  if(window.MutationObserver)new MutationObserver(fix).observe(main,{childList:true});
  setTimeout(fix,300);setTimeout(fix,1500);
  return true;
 }
 (function tick(){if(mount())return;if(++tries<100)setTimeout(tick,120)})();
})();
