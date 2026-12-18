/* Okla – homepage deal cards (Best Buy style, one heading per card) and, for guests, the sign-in strip (written in Shoptet) among the product rows.
   Cards: our measuring instruments and the Flipper family - title, what it measures, a cut-out photo of the product
   (the shop's own photo), the price and a "Nakoupit" button. The cards are Shoptet's own content: hidden sections
   data-okla-native="okla-deals" / "okla-flipper" in Titulní strana > text; here they are only moved and the photo becomes a link.
   The price written in Shoptet is only the first paint: once the row comes into view the
   real price is read from each product page, and a product that no longer exists drops out. No discounts are claimed.
   Placement: the cards lower on the page (after the first two product sliders, before the warranty strip); the
   sign-in strip among the product rows (before the first extra row, after the shop's own rows). Both are kept in place when other scripts re-order the sections. */
(function(){
 'use strict';
 if(window.__oklaHomeDealsV1)return;window.__oklaHomeDealsV1=true;
 if(location.pathname!=='/'&&location.pathname!=='')return;
 function kc(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 /* a node as another element (attributes and children kept) */
 function swap(n,tag){var e=document.createElement(tag);for(var i=0;i<n.attributes.length;i++)e.setAttribute(n.attributes[i].name,n.attributes[i].value);while(n.firstChild)e.appendChild(n.firstChild);n.parentNode.replaceChild(e,n);return e}
 function adoptDeals(sec){
  sec.id=sec.getAttribute('data-okla-native');sec.removeAttribute('data-okla-native');sec.removeAttribute('hidden');sec.classList.remove('okla-hp-native');
  [].forEach.call(sec.querySelectorAll('.okd-card'),function(card){
   var b=card.querySelector('a.okd-button');if(!b){card.remove();return}
   var url=b.getAttribute('href');card.setAttribute('data-url',url);
   if(b.parentNode!==card&&b.parentNode.tagName==='P'){var p=b.parentNode;p.parentNode.replaceChild(b,p)}
   if(b.title){b.setAttribute('aria-label',b.textContent.trim()+' – '+b.title);b.removeAttribute('title')}
   var il=card.querySelector('.okd-image');if(il&&il.tagName!=='A'){il=swap(il,'a');il.href=url;il.tabIndex=-1;il.setAttribute('aria-hidden','true')}
   var img=il&&il.querySelector('img');if(img)img.decoding='async';
  });
  return sec;
 }
 /* the real price from the product page (same shop), once, when the row comes near the screen */
 function livePrices(sec){
  var done=false;
  function run(){
   if(done)return;done=true;
   [].forEach.call(sec.querySelectorAll('.okd-card:not([data-okla-loop])'),function(card){
    /* from the shop's live index first (no download); the product page itself only for a product the index lacks */
    (window.oklaCatalogFind?window.oklaCatalogFind(card.getAttribute('data-url')):Promise.resolve(null)).then(function(p){
     if(p&&p.price>0)card.querySelector('.okd-price').textContent=kc(p.price);else page();
    });
    function page(){fetch(card.getAttribute('data-url'),{credentials:'same-origin'}).then(function(r){
     if(r.status===404||r.status===410){card.remove();return null}
     return r.ok?r.text():null;
    }).then(function(html){
     if(!html)return;
     var m=html.match(/itemprop="price"\s+content="([\d.]+)"/);
     if(m&&+m[1]>0)card.querySelector('.okd-price').textContent=kc(+m[1]);
    }).catch(function(){})}
   });
  }
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();run()}},{rootMargin:'300px'});io.observe(sec)}
  else setTimeout(run,1500);
 }
 function guest(){
  var dl=window.dataLayer||[];
  for(var i=0;i<dl.length;i++){var c=dl[i]&&dl[i].shoptet&&dl[i].shoptet.customer;if(c)return c.registered===false}
  return !!document.querySelector('a[href^="/login/"]');
 }
 /* the sign-in strip is Shoptet's own (Titulní strana > text, section #okla-signin-strip): moved among the product
    rows for guests, taken away for a signed-in customer */
 function nativeSignin(){return document.querySelector('.welcome #okla-signin-strip')}
 /* where the cards go: before the warranty strip, else before the third product heading, else before the magazine */
 function dealsRef(main){
  var w=main.querySelector(':scope>#okla-warranty');if(w)return w;
  var h=main.querySelectorAll(':scope>.homepage-group-title');if(h.length>2)return h[2];
  return main.querySelector(':scope>#okla-news-v55');
 }
 /* where the sign-in strip goes: before the first extra product row (okla_home_merge.js), else before the magazine */
 /* where the Flipper cards go: before the magazine, else at the end */
 function flipRef(main){return main.querySelector(':scope>#okla-news-v55')}
 function stripRef(main){
  return main.querySelector(':scope>.homepage-group-title[data-okla-row-copy]')||main.querySelector(':scope>#okla-news-v55');
 }
 /* in place = right before r, other Okla homepage sections between them allowed (deals, sign-in strip, promo can want
    the same spot; requiring "directly before" made them move each other for ever) */
 function before(node,r){var n=node.nextElementSibling;while(n&&n!==r&&/^(okla-deals|okla-flipper|okla-signin-strip|okla-promo-deals|okla-lilygo|okla-tech)$/.test(n.id))n=n.nextElementSibling;return n===r}
 function place(strip){var main=document.getElementById('okla-cat-circles').parentNode,r=stripRef(main);if(r)main.insertBefore(strip,r);else main.appendChild(strip)}
 function mount(){
  var deals=document.querySelector('[data-okla-native="okla-deals"]'),flip=document.querySelector('[data-okla-native="okla-flipper"]');
  if(!deals&&document.readyState==='loading'&&tries<60)return false;
  var circles=document.getElementById('okla-cat-circles');if(!circles||!circles.parentNode)return false;
  var main=circles.parentNode;
  if(main.querySelectorAll(':scope>.okla-slider-shell').length<2&&tries<60)return false;
  if(!nativeSignin()&&document.readyState==='loading'&&tries<60)return false;
  var ref=dealsRef(main);if(!ref)return false;
  if(deals){adoptDeals(deals);main.insertBefore(deals,ref);livePrices(deals)}
  if(flip){adoptDeals(flip);var fr=flipRef(main);if(fr)main.insertBefore(flip,fr);else main.appendChild(flip);livePrices(flip)}
  var strip=nativeSignin();if(strip&&!guest()){strip.remove();strip=null}if(strip)place(strip);
  function fix(){
   if(deals&&deals.parentNode===main){var r=dealsRef(main);if(r&&r!==deals&&!before(deals,r))main.insertBefore(deals,r)}
   if(flip&&flip.parentNode===main){var f2=flipRef(main);if(f2?!before(flip,f2):main.lastElementChild!==flip){if(f2)main.insertBefore(flip,f2);else main.appendChild(flip)}}
   if(strip&&strip.parentNode===main){var sr=stripRef(main);if(sr?!before(strip,sr):main.lastElementChild!==strip)place(strip)}
  }
  if(window.MutationObserver)new MutationObserver(fix).observe(main,{childList:true});
  setTimeout(fix,300);setTimeout(fix,1500);
  return true;
 }
 var tries=0;
 (function tick(){if(mount())return;if(++tries<100)setTimeout(tick,120)})();
})();
