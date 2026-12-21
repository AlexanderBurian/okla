/* Okla – product rows inside an article (/nase-novinky/<article>/).
   The article text (written in Shoptet) carries its own rows: <section class="okla-clanek__row"> with a heading and a
   plain list of product links. Without this script the list stays a readable list of links. With it, each list becomes
   the site's own horizontal product slider (the homepage's: real Shoptet product cards, 1:1, built by the loader's
   window.__oklaSliderFor), in the article's order. Cards come from the homepage and, for products not on it, from the
   shop's own search (the card whose link is the product), cached for 10 minutes. A product the shop no longer shows is
   left out; a row with no card left keeps its links. */
(function(){
 'use strict';
 if(window.__oklaArticleRowsV1)return;
 if(!/^\/nase-novinky\/[^/]+\/?$/.test(location.pathname))return;
 window.__oklaArticleRowsV1=true;

 function pathOf(u){try{return new URL(u,location.origin).pathname.replace(/\/?$/,'/')}catch(e){return ''}}
 function cardsOf(html){
  var doc=new DOMParser().parseFromString(html,'text/html'),out={};
  [].forEach.call(doc.querySelectorAll('.products .product'),function(c){
   var a=c.querySelector('a.name[href],a.image[href]');if(!a)return;
   var h=pathOf(a.getAttribute('href'));if(h&&!out[h])out[h]=c.outerHTML;
  });
  return out;
 }
 /* a shop page's product cards, cached 10 minutes in this tab */
 function page(url){
  var key='okla-artrow:'+url,c=null;
  try{c=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){}
  if(c&&c.t>Date.now()-600000)return Promise.resolve(c.cards);
  return fetch(url,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var cards=html?cardsOf(html):{};
   try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),cards:cards}))}catch(e){}
   return cards;
  }).catch(function(){return {}});
 }
 function cardFor(item,home){
  if(home[item.href])return Promise.resolve(home[item.href]);
  return page('/vyhledavani/?string='+encodeURIComponent(item.name)).then(function(found){return found[item.href]||''});
 }
 function card(html){
  var t=document.createElement('div');t.innerHTML=html;var n=t.firstElementChild;if(!n)return null;
  n.querySelectorAll('img[data-src]').forEach(function(i){i.src=i.getAttribute('data-src');i.removeAttribute('data-src')});
  n.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id')});
  return n;
 }
 function build(row,home){
  var list=row.querySelector('ul');if(!list)return;
  var items=[].map.call(list.querySelectorAll('a[href]'),function(a){return {href:pathOf(a.getAttribute('href')),name:a.textContent.trim()}})
   .filter(function(it,i,all){return it.href&&all.findIndex(function(o){return o.href===it.href})===i});
  Promise.all(items.map(function(it){return cardFor(it,home)})).then(function(htmls){
   var group=document.createElement('div');group.className='products products-block okla-clanek__row-cards';
   htmls.forEach(function(h){var n=h&&card(h);if(n)group.appendChild(n)});
   if(!group.children.length)return;
   var heading=row.querySelector('.okla-clanek__row-title');
   if(heading)heading.classList.add('homepage-group-title','okla-slider-heading');
   list.hidden=true;
   row.appendChild(group);
   if(typeof window.__oklaSliderFor==='function'){try{window.__oklaSliderFor(group,heading)}catch(e){}}
   row.classList.add('is-slider');
  });
 }
 function start(){
  var rows=document.querySelectorAll('.okla-clanek__row:not(.is-slider)');
  if(!rows.length||!window.fetch||!window.DOMParser)return;
  page('/').then(function(home){[].forEach.call(rows,function(r){build(r,home)})});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
