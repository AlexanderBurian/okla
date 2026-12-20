/* OKLA – under a category's listing, as on the big shops (from the top down):
   1. other categories picked at random - the same tiles with a product photo as the category's own subcategories
      (okla_subcats: names from the shop's menu, photos from their products);
   2. the shop's articles (window.oklaArticles reads Shoptet's own article list) in a slider of same-size cards,
      "Více článků" to the magazine; the ones that fit the category come first;
   3. a row of products picked at random from other categories - the shop's own cards in the homepage's endless slider
      (window.__oklaSliderFor).
   Built once the visitor comes near the end of the listing; kept in place when the shop draws the content anew. */
(function(){
 'use strict';
 if(window.__oklaCatBottom)return;window.__oklaCatBottom=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 var TILES=8,PRODUCTS=12;
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function pathOf(h){try{return new URL(h,location.origin).pathname}catch(e){return String(h||'')}}
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
 function words(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').split(/[^a-z0-9]+/).filter(function(w){return w.length>3})}
 var here=location.pathname.replace(/strana-\d+\/?$/,'');
 /* the shop's top categories (its menu), this one and the one it belongs to left out */
 function tops(){
  var out=[];
  [].forEach.call(document.querySelectorAll('#navigation .menu-level-1>li>a[href]'),function(a){
   var h=pathOf(a.getAttribute('href'));if(!/^\/[^/]+\/$/.test(h)||/obchodni-podminky|kontakt|blog|clanky|newsroom|novinky/i.test(h))return;
   var li=a.parentNode,mine=h===here||[].some.call(li.querySelectorAll('ul a[href]'),function(x){return pathOf(x.getAttribute('href'))===here});
   if(!mine)out.push(h);
  });
  return out;
 }

 /* 1. the category tiles */
 function tiles(sec){
  /* the tiles of other categories are gone (the owner's wish, 2026-12-20) */
  return;
  var S=window.oklaSubcats;if(!S)return;
  var pool=[];
  tops().forEach(function(p){S.list(p).forEach(function(s){pool.push({parent:p,href:s.href,label:s.label})})});
  var pick=shuffle(pool).slice(0,TILES);if(pick.length<4)return;
  var ul=el('ul','subcategories with-image okla-subcats okla-catmore__tiles');ul.dataset.oklaSub='1';
  var holders={};
  pick.forEach(function(s){
   var li=el('li','col-xs-6 col-sm-6 col-lg-3 col-xl-3'),a=el('a');a.href=s.href;
   var im=el('span','image okla-subcats__img'),img=el('img');img.alt='';img.width=140;img.height=100;im.appendChild(img);
   a.append(im,el('span','text',s.label));li.appendChild(a);ul.appendChild(li);holders[s.href]=im;
  });
  sec.querySelector('.okla-catmore__tiles-slot').appendChild(ul);
  /* the photos, per category they belong to */
  var by={};pick.forEach(function(s){(by[s.parent]=by[s.parent]||[]).push({href:s.href,label:s.label})});
  Object.keys(by).forEach(function(p){
   S.images(p,by[p]).then(function(map){
    by[p].forEach(function(s){var h=holders[s.href],src=map&&map[s.href],img=h.querySelector('img');
     if(!src){h.classList.add('is-empty');return}
     img.src=src;img.classList.add('is-photo');});
   }).catch(function(){});
  });
 }

 /* 2. the articles: a plain slider of same-size cards (photo, label, title), the ones that fit the category first */
 function articles(sec){
  var A=window.oklaArticles;if(!A)return;
  var title=((document.querySelector('#content .category-title')||{}).textContent||'');
  var key=words(title+' '+((document.querySelector('#content .category-perex')||{}).textContent||''));
  function draw(list){
   if(!list||!list.length||sec.querySelector('.okla-catmore__news'))return;
   var scored=shuffle(list).map(function(a){var w=words(a.title+' '+(a.label||'')+' '+(a.desc||''));return {a:a,s:key.filter(function(k){return w.indexOf(k)>-1}).length}});
   scored.sort(function(x,y){return y.s-x.s});
   /* every article, always (the owner's wish, 2026-12-20): the ones that fit the category first */
   var pick=scored.map(function(x){return x.a});
   var box=el('div','okla-catmore__news');
   var head=el('div','okla-catmore__head');
   head.append(el('h2','okla-catmore__title','Články a návody'));
   var more=el('a','okla-catmore__more','Více článků');more.href='/nase-novinky/';head.appendChild(more);
   var shell=el('div','okla-catmore__slider'),track=el('div','okla-catmore__track');
   pick.forEach(function(a){
    var card=el('article','okla-catmore__art');
    var pic=el('a','okla-catmore__pic');pic.href=a.href;pic.tabIndex=-1;pic.setAttribute('aria-hidden','true');
    if(a.img){var img=el('img');img.src=a.img;img.alt='';img.loading='lazy';img.decoding='async';pic.appendChild(img)}
    var body=el('div','okla-catmore__body');
    if(a.label)body.appendChild(el('span','okla-catmore__label',a.label));
    var t=el('a','okla-catmore__name',a.title);t.href=a.href;body.appendChild(t);
    card.append(pic,body);track.appendChild(card);
   });
   function arrow(dir,label){
    var btn=el('button','okla-catmore__arrow okla-catmore__arrow--'+(dir<0?'prev':'next'));btn.type='button';btn.setAttribute('aria-label',label);
    btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(dir<0?'m15 6-6 6 6 6':'m9 6 6 6-6 6')+'"/></svg>';
    btn.addEventListener('click',function(){var c=track.firstElementChild,step=c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0):track.clientWidth;track.scrollBy({left:dir*step,behavior:'smooth'})});
    return btn;
   }
   var prev=arrow(-1,'Předchozí články'),next=arrow(1,'Další články');
   function state(){var pic=track.querySelector('.okla-catmore__pic');if(pic&&pic.offsetHeight)shell.style.setProperty('--okla-catmore-mid',(pic.offsetTop+pic.offsetHeight/2)+'px');var m=track.scrollWidth-track.clientWidth;prev.disabled=track.scrollLeft<=2;next.disabled=track.scrollLeft>=m-2;shell.classList.toggle('is-static',m<=2)}
   track.addEventListener('scroll',state,{passive:true});window.addEventListener('resize',state);
   shell.append(prev,track,next);
   box.append(head,shell);
   sec.querySelector('.okla-catmore__news-slot').appendChild(box);
   requestAnimationFrame(state);
   track.querySelectorAll('img').forEach(function(i){if(!i.complete)i.addEventListener('load',state,{once:true})});
  }
  var c=A.cached&&A.cached();if(c)draw(c);
  if(A.load)A.load(function(list){draw(list)});
 }

 /* 4. "Nakupujte s klidem" (2026-12-20): the homepage's four promises (Shoptet's own Titulní strana text, section
    #okla-trust, okla_home_showcase.js) also on the category pages, in place of Shoptet's plain "Konkurenční výhody"
    links above the footer (Články a návody, Stav objednávky, ...) - as a smaller version at the end of the content's
    own part. The section is read from the homepage once per
    visit (kept in sessionStorage), so a change made in Shoptet shows here too; until it is known the links stay. On a
    PC those links already sit in the left column (okla_cat_facets.js), there the section only joins the page. */
 var TRUST_KEY='okla-trust-html:'+(document.documentElement.lang||'cs');
 /* the shop's own pictograms (public/okla_footer/benefit-*.png, the GRAFIKA set the old footer benefits used):
    delivery - the pickup points, sent in 24 h - the courier with the clock, warranty - the thumb with the stars,
    returns - the card with the shield */
 var TRUST_PICTO={truck:'vydejni-mista',ship:'objednavky',war:'sortiment',ret:'platba'};
 function trustHtml(done){
  try{var c=sessionStorage.getItem(TRUST_KEY);if(c){done(c);return}}catch(e){}
  fetch('/',{credentials:'same-origin'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(html){
   var d=new DOMParser().parseFromString(html,'text/html'),t=d.querySelector('#okla-trust');if(!t)return;
   [].forEach.call(t.querySelectorAll('script,style,[style]'),function(n){if(n.tagName==='SCRIPT'||n.tagName==='STYLE')n.remove();else n.removeAttribute('style')});
   var out=t.outerHTML;try{sessionStorage.setItem(TRUST_KEY,out)}catch(e){}done(out);
  }).catch(function(){});
 }
 function trust(){
  if(document.getElementById('okla-trust'))return;
  var wrap=document.getElementById('content-wrapper'),inner=wrap&&wrap.querySelector(':scope>.content-wrapper-in');if(!inner)return;
  trustHtml(function(html){
   if(document.getElementById('okla-trust'))return;
   var box=document.createElement('div');box.innerHTML=html;var sec=box.firstElementChild;if(!sec)return;
   sec.classList.add('okla-trust--cat');sec.classList.remove('okla-hp-native');
   /* a line pictogram over each promise (the look of a big electronics store's row of promises) */
   [].slice.call(sec.querySelectorAll('.okt-item')).forEach(function(li){
    var t=(li.querySelector('.okt-item__title')||li).textContent.toLowerCase(),k=/vr[aá]cen/.test(t)?'ret':/z[aá]ruk/.test(t)?'war':/odesl|24/.test(t)?'ship':'truck';
    var pic=document.createElement('span');pic.className='okt-item__pic';pic.setAttribute('aria-hidden','true');
    pic.style.setProperty('background-image','url("'+(window.__oklaAssetBase||'')+'okla_footer/benefit-'+TRUST_PICTO[k]+'.png")');
    li.insertBefore(pic,li.firstChild);
   });
   /* right under the listing, above the articles (#okla-cat-more) - or under the "Nevidíte dovnitř?" pair of cards
      (#okla-cat-duo) wherever it is still drawn; Shoptet's links above the footer go */
   function put(){
    var duo=document.getElementById('okla-cat-duo'),more=document.getElementById('okla-cat-more');
    if(duo&&duo.parentNode){if(duo.nextElementSibling!==sec)duo.after(sec);return true}
    if(more&&more.parentNode){if(more.previousElementSibling!==sec)more.before(sec);return true}
    var host=document.querySelector('#content .category-content-wrapper');if(!host)return false;
    if(sec.parentNode!==host)host.appendChild(sec);return true;
   }
   if(!put())return;
   /* put back when those parts come in later or the shop redraws the listing */
   if(window.MutationObserver)new MutationObserver(function(){var duo=document.getElementById('okla-cat-duo'),more=document.getElementById('okla-cat-more');
    if(!sec.isConnected||(duo&&duo.nextElementSibling!==sec)||(!duo&&more&&more.previousElementSibling!==sec))put()}).observe(document.getElementById('content'),{childList:true,subtree:true});
   var nat=wrap.querySelector(':scope>.benefitBanner.position--benefitCategory');if(nat)nat.remove();
  });
 }

 /* 3. products from other categories */
 function products(sec){
  /* no product carousels on the site any more (the owner's wish, 2026-12) */
  return;
 }

 function place(sec){
  var lc=document.querySelector('#content .listingControls');
  var anchor=lc||document.querySelector('#content #products');
  if(!anchor)return false;
  if(sec.previousElementSibling!==anchor||!sec.isConnected)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
  return true;
 }
 function run(){
  trust();
  if(!document.querySelector('#content .category-content-wrapper')||!document.querySelector('#content #products'))return false;
  if(!document.querySelector('#navigation .menu-level-1'))return false;
  var sec=el('section','okla-catmore');sec.id='okla-cat-more';sec.setAttribute('aria-label','Další z obchodu');
  sec.append(el('div','okla-catmore__tiles-slot'),el('div','okla-catmore__news-slot'),el('div','okla-catmore__products-slot'));
  if(!place(sec))return false;
  var started=false;
  function start(){if(started)return;started=true;tiles(sec);articles(sec);products(sec)}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();start()}},{rootMargin:'900px 0px'});io.observe(sec)}
  else setTimeout(start,2000);
  var content=document.getElementById('content');
  var mo=new MutationObserver(function(){if(!sec.isConnected)place(sec)});
  if(content){mo.observe(content,{childList:true,subtree:true});if(content.parentNode)mo.observe(content.parentNode,{childList:true})}
  return true;
 }
 var n=0;(function tick(){if(run())return;if(++n<60)setTimeout(tick,200)})();
})();

/* Okla category - "Časté dotazy" under the listing, written natively in Shoptet as the category's second description:
   <section class="okla-cat-faq" data-okla-native="catfaq"><h2>Časté dotazy</h2><h3>question</h3><p>answer</p>…</section>.
   Readable as it is; here each question becomes a light row that opens to its answer (the look of the product FAQ),
   and the same questions go to search engines as FAQPage data. */
(function(){
 'use strict';
 if(window.__oklaCatFaq)return;window.__oklaCatFaq=1;
 var NS='http://www.w3.org/2000/svg';
 function run(){
  var sec=document.querySelector('#content [data-okla-native="catfaq"]');
  if(!sec||sec.getAttribute('data-okla-done'))return !!sec;
  sec.setAttribute('data-okla-done','1');
  var list=[],box=document.createElement('div');box.className='okla-catfaq__list';
  [].forEach.call(sec.querySelectorAll('h3'),function(h,i){
   var q=h.textContent.replace(/\s+/g,' ').trim(),ps=[],n=h.nextElementSibling;
   while(n&&n.tagName!=='H3'){if(n.tagName==='P'&&n.textContent.trim())ps.push(n);n=n.nextElementSibling}
   if(!q||!ps.length)return;
   list.push([q,ps.map(function(p){return p.textContent.replace(/\s+/g,' ').trim()}).join(' ')]);
   var item=document.createElement('div');item.className='okla-catfaq__item';
   var hh=document.createElement('h3');hh.className='okla-catfaq__h';
   var b=document.createElement('button');b.type='button';b.className='okla-catfaq__q';b.id='okla-catfaq-q'+i;
   b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','okla-catfaq-a'+i);
   var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class','okla-catfaq__chev');
   var pa=document.createElementNS(NS,'path');pa.setAttribute('d','m6 9 6 6 6-6');s.appendChild(pa);
   var qt=document.createElement('span');qt.className='okla-catfaq__qt';qt.textContent=q;
   b.append(s,qt);hh.appendChild(b);
   var a=document.createElement('div');a.className='okla-catfaq__a';a.id='okla-catfaq-a'+i;a.setAttribute('role','region');a.setAttribute('aria-labelledby',b.id);
   var ai=document.createElement('div');ai.className='okla-catfaq__ai';ps.forEach(function(p){ai.appendChild(p)});a.appendChild(ai);
   b.addEventListener('click',function(){var o=item.classList.toggle('is-open');b.setAttribute('aria-expanded',o?'true':'false')});
   item.append(hh,a);box.appendChild(item);h.parentNode.removeChild(h);
  });
  if(!list.length)return true;
  sec.appendChild(box);
  var ld=document.createElement('script');ld.type='application/ld+json';
  ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:list.map(function(x){return {'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}})});
  document.head.appendChild(ld);
  return true;
 }
 if(!/(^|\s)type-category(\s|$)/.test(document.body&&document.body.className||''))return;
 var n=0;(function t(){if(run()||++n>40)return;setTimeout(t,150)})();
})();
