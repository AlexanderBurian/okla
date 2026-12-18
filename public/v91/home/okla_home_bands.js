/* Okla – homepage bands (Best Buy "Laptops, reimagined" layout): one dark rounded band, on the left a lifestyle photo
   with a heading, a line under it, a link and a name at the bottom; on the right a row of product cards (the shared
   card look, okla_card.css). Two bands: pocket ESP32 devices (after the first product row) and measuring instruments
   with endoscopes - the big, good-looking ones (before the fourth product row).
   The bands are Shoptet's own content: hidden sections data-okla-native="okla-lilygo" / "okla-tech" in Titulní strana > text (heading,
   line, link, photo and the product cards with their names and prices). Here they are only moved among the product
   rows, the photo panel becomes one link and the arrows are added. The products' photos are the shop's own, cut to
   one square frame (v91/img/lilygo). The price written in Shoptet is only the first paint: once a band comes near the screen the real price and stock are read from each product page, and a
   product that no longer exists drops out. No discounts are claimed.
   PC: five cards at a time, round arrows move the row by a whole screen of cards. Phones: the photo above as a wide
   picture with the text on it, the cards below as a sideways row (endless, okla_mobile_loop.js). */
(function(){
 'use strict';
 if(window.__oklaHomeBands)return;window.__oklaHomeBands=true;
 if(location.pathname!=='/'&&location.pathname!=='')return;
 function kc(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 /* a node as another element (attributes and children kept) */
 function swap(n,tag){var e=document.createElement(tag);for(var i=0;i<n.attributes.length;i++)e.setAttribute(n.attributes[i].name,n.attributes[i].value);while(n.firstChild)e.appendChild(n.firstChild);n.parentNode.replaceChild(e,n);return e}
 function adopt(sec){
  sec.id=sec.getAttribute('data-okla-native');sec.removeAttribute('data-okla-native');sec.removeAttribute('hidden');sec.classList.remove('okla-hp-native');
  sec.style.setProperty('--olg-pos',sec.getAttribute('data-okla-pos')||'50% 50%');
  /* the photo panel: one link */
  var hero=sec.querySelector('.olg-hero');if(hero&&hero.tagName!=='A'){hero=swap(hero,'a');hero.href=hero.getAttribute('data-okla-href')||'#';hero.removeAttribute('data-okla-href')}
  var img=sec.querySelector('.olg-photo');
  /* if the photo cannot be loaded the band stays, the panel then plain dark */
  if(img){img.decoding='async';img.draggable=false;img.addEventListener('error',function(){img.remove()})}
  [].forEach.call(sec.querySelectorAll('p.olg-cta,p.olg-mark'),function(n){swap(n,'span')});
  var mark=sec.querySelector('.olg-mark');if(mark)mark.setAttribute('aria-hidden','true');
  /* the cards */
  var wrap=sec.querySelector('.olg-row'),track=sec.querySelector('.olg-track');if(!wrap||!track)return null;
  [].forEach.call(track.querySelectorAll('a.olg-card'),function(a){
   a.setAttribute('data-url',a.getAttribute('href'));
   var body=a.querySelector('.olg-body');if(body&&!body.querySelector('.olg-stock'))body.insertBefore(el('span','olg-stock'),body.querySelector('.olg-price'));
   var im=a.querySelector('img');if(im){im.decoding='async';im.draggable=false}
  });
  var prev=el('button','olg-arrow olg-arrow--prev');prev.type='button';prev.setAttribute('aria-label','Předchozí produkty');
  var next=el('button','olg-arrow olg-arrow--next');next.type='button';next.setAttribute('aria-label','Další produkty');
  /* each arrow drawn pointing its own way (the shared arrow style resets any rotation) */
  prev.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
  next.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  /* an arrow moves the row by every card that is fully on screen (five on PC) */
  function step(){var c=track.querySelector('.olg-card');return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0):track.clientWidth}
  function go(d){var s=step(),n=Math.max(1,Math.floor((track.clientWidth+2)/s));track.scrollBy({left:d*n*s,behavior:'smooth'})}
  prev.addEventListener('click',function(){go(-1)});next.addEventListener('click',function(){go(1)});
  function ends(){var x=track.scrollLeft,m=track.scrollWidth-track.clientWidth;sec.classList.toggle('olg-at-start',x<4);sec.classList.toggle('olg-at-end',x>m-4)}
  track.addEventListener('scroll',function(){requestAnimationFrame(ends)},{passive:true});
  wrap.append(prev,next);
  sec.__ends=ends;
  return sec;
 }
 /* the real price and stock from the product page (same shop), once, when the band comes near the screen */
 function live(sec){
  var done=false;
  function run(){
   if(done)return;done=true;
   [].forEach.call(sec.querySelectorAll('.olg-card:not([data-okla-loop])'),function(card){
    var st=card.querySelector('.olg-stock');
    function stock(inStock){if(inStock){st.textContent='Skladem';st.className='olg-stock olg-stock--in'}else{st.textContent='Připravujeme';st.className='olg-stock olg-stock--soon'}}
    /* from the shop's live index first (no download); the product page itself only for a product the index lacks */
    (window.oklaCatalogFind?window.oklaCatalogFind(card.getAttribute('data-url')):Promise.resolve(null)).then(function(p){
     if(p&&p.price>0){card.querySelector('.olg-price').textContent=kc(p.price);if(p.available!=null)stock(p.available);return}
     page();
    });
    function page(){fetch(card.getAttribute('data-url'),{credentials:'same-origin'}).then(function(r){
     if(r.status===404||r.status===410){card.remove();return null}
     return r.ok?r.text():null;
    }).then(function(html){
     if(!html)return;
     var m=html.match(/itemprop="price"\s+content="([\d.]+)"/);
     if(m&&+m[1]>0)card.querySelector('.olg-price').textContent=kc(+m[1]);
     var s=html.match(/itemprop="availability"\s+href="https?:\/\/schema\.org\/(\w+)"/);
     if(s&&/InStock/.test(s[1]))stock(true);
     else if(s&&/PreOrder|OutOfStock|SoldOut/.test(s[1]))stock(false);
    }).catch(function(){})}
   });
  }
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();run()}},{rootMargin:'400px'});io.observe(sec)}
  else setTimeout(run,1500);
 }
 /* where a band goes: 'rowN' before the N-th product heading, 'news' before the magazine */
 function ref(main,where){
  if(where==='news')return main.querySelector(':scope>#okla-news-v55');
  var n=+String(where).replace('row','')||2,h=main.querySelectorAll(':scope>.homepage-group-title');return h.length>=n?h[n-1]:null;
 }
 function before(node,r){var n=node.nextElementSibling;while(n&&n!==r&&/^(okla-deals|okla-flipper|okla-signin-strip|okla-promo-deals)$/.test(n.id))n=n.nextElementSibling;return n===r}
 function mount(id){
  var sec=document.querySelector('[data-okla-native="'+id+'"]');if(!sec)return document.readyState!=='loading';
  var circles=document.getElementById('okla-cat-circles');if(!circles||!circles.parentNode)return false;
  var main=circles.parentNode,where=sec.getAttribute('data-okla-where'),r=ref(main,where);if(!r)return false;
  if(!adopt(sec))return true;
  main.insertBefore(sec,r);live(sec);requestAnimationFrame(sec.__ends);
  function fix(){if(sec.parentNode!==main)return;var rr=ref(main,where);if(rr&&!before(sec,rr))main.insertBefore(sec,rr)}
  if(window.MutationObserver)new MutationObserver(fix).observe(main,{childList:true});
  setTimeout(fix,300);setTimeout(fix,1500);
  return true;
 }
 ['okla-lilygo','okla-tech'].forEach(function(id){var tries=0;(function tick(){if(mount(id))return;if(++tries<100)setTimeout(tick,120)})()});
})();
