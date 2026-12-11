/* Okla V91 – homepage behavior only. CSS is loaded once by canonical bootstrap. */
(function(){'use strict';if(window.__oklaHomeV89)return;window.__oklaHomeV89=true;


var NS='http://www.w3.org/2000/svg';
function cart(){var s=document.createElementNS(NS,'svg');s.classList.add('ok89-cart');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
 s.setAttribute('data-okla-nogrid','');[['path',{d:'M1.75 3.6c0-.55.45-1 1-1h1.9c.78 0 1.45.54 1.62 1.3l.28 1.3h14.08c.98 0 1.7.93 1.45 1.88l-1.66 6.35a2.3 2.3 0 0 1-2.22 1.72H8.38l.27 1.25h9.6a1 1 0 1 1 0 2H7.85c-.47 0-.88-.33-.98-.79L4.4 4.6H2.75c-.55 0-1-.45-1-1Z'}],['circle',{cx:'9.1',cy:'20.2',r:'1.75'}],['circle',{cx:'17.4',cy:'20.2',r:'1.75'}]].forEach(function(d){var n=document.createElementNS(NS,d[0]);for(var k in d[1])n.setAttribute(k,d[1][k]);n.style.setProperty('fill','currentColor','important');n.style.setProperty('stroke','none','important');s.appendChild(n)});return s}
function stars(){var group=document.createElement('span');group.className='ok89-decor-stars';group.title='Dekorativní hvězdy, nejde o zákaznické hodnocení';group.setAttribute('aria-hidden','true');
for(var i=0;i<5;i++){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');var p=document.createElementNS(NS,'path');p.setAttribute('d','M12 2l3.09 6.26L22 9.27l-5 4.88 1.18 6.9L12 17.8l-6.18 3.25L7 14.15 2 9.27l6.91-1.01L12 2z');s.appendChild(p);group.appendChild(s)}return group}
function process(root){var cards=(root||document).querySelectorAll('#content .okla-slider-shell .product');
cards.forEach(function(card){var wrap=card.querySelector('.ratings-wrapper');if(wrap&&!matchMedia('(max-width:767px)').matches){wrap.querySelectorAll('.okv80-stars,.okv73-rating-stars,.ok88-decor-stars,.okla-empty-stars').forEach(function(e){e.remove()});if(!wrap.querySelector('.ok89-decor-stars')){
 var grp=stars();wrap.prepend(grp);
 var empty=wrap.querySelector('.stars-placeholder');
 if(empty&&(!empty.textContent||/Bez hodnocení|Neohodnoceno/i.test(empty.textContent)))empty.textContent='Bez hodnocení';
 }}
 var btn=card.querySelector('.p-tools button.btn-cart');if(btn){
  if(matchMedia('(min-width:992px)').matches){btn.querySelectorAll('svg.okv80-cart,svg.okv79-cart,svg.okv78-cart').forEach(function(n){n.remove()});if(!btn.querySelector('.ok89-cart'))btn.prepend(cart());}
  var offer=card.querySelector('[data-micro-availability]');
  if(offer&&/OutOfStock|SoldOut|Discontinued/i.test(offer.getAttribute('data-micro-availability')||'')){
   if(!btn.disabled)btn.disabled=true;btn.setAttribute('aria-disabled','true');
  }
 }
 });}
function start(){if(!document.body?.classList.contains('type-index'))return;process(document);
 /* Observe only newly added native product cards in sliders; no global subtree/interval polling. */
 document.querySelectorAll('#content .okla-slider-shell .okla-slider-track').forEach(function(track){
 if(track.dataset.ok88Observed)return;track.dataset.ok88Observed='1';
 var mo=new MutationObserver(function(recs){if(!recs.some(function(rec){return Array.from(rec.addedNodes).some(function(n){return n.nodeType===1&&(n.matches?.('.product')||n.querySelector?.('.product'))})}))return;process(document)});
 mo.observe(track,{childList:true});
 });}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
var mq=matchMedia('(min-width:992px)');if(mq.addEventListener)mq.addEventListener('change',function(){process(document)});
})();