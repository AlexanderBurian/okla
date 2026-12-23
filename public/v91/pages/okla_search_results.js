/* Okla.cz (2026-12-13) - the search results page (/vyhledavani/): the products first; under them the matching
   categories, brands and articles, which Shoptet lists above the products as bare links. Here:
   - categories and brands are one row of chips each (a brand with its logo, a category with a small grid mark);
   - articles are the one article card of the shop (picture and title), from Shoptet's own article list (window.oklaArticles, v91/core/okla_articles.js).
   The cards are drawn at once at their final size (title from the link, a grey picture box) and filled in when the
   article list is read, so nothing jumps. Shoptet's links stay the links. */
(function(){
 'use strict';
 if(window.__oklaSearchResults)return;
 var body=document.body;
 if(!body||!/(^|\s)(type-search|in-vyhledavani)(\s|$)/.test(body.className))return;
 window.__oklaSearchResults=true;
 var base=window.__oklaAssetBase||'';
 var LOGOS={'aneng':'aneng.svg','benetech':'benetech.png','flipper devices':'flipper.svg','habotest':'habotest.svg','elegoo':'elegoo.png','lilygo':'lilygo-wordmark.webp','m5stack':'m5stack.svg','tasi':'tasi.png','wanbo':'wanbo.png','waveshare':'waveshare.png','wintact':'wintact.jpg','yesido':'yesido.png'};
 function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function pathOf(h){try{return new URL(h,location.origin).pathname}catch(e){return h||''}}

 /* a category's small photo: the same photos as the category circles and the left menu (v91/img/catc/); a
    subcategory takes its top category's photo (found in the main menu) */
 var CAT={'flipper-zero':'multitooly','multitooly':'multitooly','merici-pristroje':'merici','mikroskopy':'mikroskopy','endoskopy':'endoskopy','vyvojove-desky':'desky','pocitacove-prislusenstvi':'prislusenstvi','chytra-elektronika':'chytra','autoelektronika':'auto'};
 function slugOf(h){var m=pathOf(h).match(/^\/([^\/]+)\/?$/);return m?m[1]:''}
 function catPhoto(href){
  var s=slugOf(href);if(CAT[s])return CAT[s];
  var links=document.querySelectorAll('#navigation a[href], .menu-level-1 a[href]');
  for(var i=0;i<links.length;i++){
   if(slugOf(links[i].getAttribute('href'))!==s)continue;
   var li=links[i].closest('.menu-level-1 > li');var top=li&&li.querySelector('a[href]');
   var t=top&&slugOf(top.getAttribute('href'));if(t&&CAT[t])return CAT[t];
  }
  return '';
 }

 function chips(group,kind){
  var ul=group.querySelector('.search-results-group-list ul');if(!ul||ul.__okc)return;ul.__okc=1;
  ul.classList.add('okla-sr-chips','okla-sr-chips--'+kind);
  [].forEach.call(ul.querySelectorAll('li > a'),function(a){
   var name=a.textContent.trim();a.classList.add('okla-sr-chip');
   var file=kind==='brand'&&LOGOS[name.toLowerCase()];
   if(file){a.classList.add('okla-sr-chip--logo');a.innerHTML='<img src="'+base+'v91/img/brands/'+file+'" alt="'+esc(name)+'" loading="lazy"><span class="okla-sr-chip__sr">'+esc(name)+'</span>'}
   else{var ph=kind==='cat'&&catPhoto(a.getAttribute('href'));
    a.innerHTML=(ph?'<span class="okla-sr-chip__pic" aria-hidden="true"><img src="'+base+'v91/img/catc/'+ph+'.webp" alt="" decoding="async"></span>':'<span class="okla-sr-chip__mark" aria-hidden="true"></span>')+'<span>'+esc(name)+'</span>';
    if(ph)a.classList.add('okla-sr-chip--pic')}
  });
 }

 var cards=[];
 function articles(group){
  var ul=group.querySelector('.search-results-group-list ul');if(!ul||ul.__oka)return;ul.__oka=1;
  var grid=document.createElement('div');grid.className='okla-sr-arts';
  [].forEach.call(ul.querySelectorAll('li > a'),function(a){
   var href=a.getAttribute('href'),title=a.textContent.trim();
   /* a shop page (O nás, Stav objednávky) is not an article: a plain chip under the cards */
   if(pathOf(href).indexOf('/nase-novinky/')!==0){a.classList.add('okla-sr-chip');return}
   var card=document.createElement('article');card.className='okla-sr-art';card.setAttribute('data-href',pathOf(href));
   card.innerHTML='<a class="okla-sr-art__pic" href="'+esc(href)+'" tabindex="-1" aria-hidden="true"><img alt="" decoding="async"></a>'+
    '<div class="okla-sr-art__body"><a class="okla-sr-art__title" href="'+esc(href)+'">'+esc(title)+'</a></div>';
   grid.appendChild(card);cards.push(card);a.parentNode.remove();
  });
  if(cards.length)ul.parentNode.insertBefore(grid,ul);
  if(ul.children.length)ul.classList.add('okla-sr-chips','okla-sr-chips--page');else ul.remove();
  /* "Zobrazit vše (4)" only when there is more than what is shown */
  var all=group.querySelector('.display-results-group'),n=all&&+(all.textContent.replace(/\D+/g,''));
  if(all&&n&&n<=cards.length+(ul.isConnected?ul.children.length:0))all.remove();
 }

 function fill(list){
  if(!list)return;var by={};
  list.forEach(function(x){by[x.href]=x});
  cards.forEach(function(card){
   var x=by[card.getAttribute('data-href')];
   if(!x)return;
   var img=card.querySelector('img');if(x.img&&img.getAttribute('src')!==x.img){img.onload=function(){img.classList.add('is-in')};img.src=x.img}
   card.classList.add('is-filled');
  });
 }

 function run(){
  var pr=document.getElementById('products');if(pr&&!pr.classList.contains('products-page'))pr.classList.add('products-page');
  var c=document.getElementById('search-group-categories'),m=document.getElementById('search-group-manufacturers'),a=document.getElementById('search-group-articles');
  /* the products come first (owner, 2026-12-23): categories, brands and articles follow them */
  var found=document.getElementById('products-found'),groups=document.querySelector('#content .search-results-groups');
  if(found&&groups&&found.querySelector('.product')&&(groups.compareDocumentPosition(found)&4))found.parentNode.appendChild(groups);
  if(c)chips(c,'cat');if(m)chips(m,'brand');if(a)articles(a);
  if(!cards.length)return;
  var A=window.oklaArticles;if(!A)return;
  if(A.cached())fill(A.cached());
  if(!A.fresh||!A.fresh())A.load(fill);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
