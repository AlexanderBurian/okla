/* OKLA – a category with many products (15 and more) opens with a dark band of its ten best sellers, as on the big shops:
   only the cards, on an orange band. The cards are the shop's own (the category sorted by "Nejprodávanější",
   so "Do košíku" works as everywhere) and the row is the homepage's own endless slider (window.__oklaSliderFor from the
   loader: the same cards, arrows at the band's edges on PC, the finger on phones). The same on every page of the listing (/strana-N/).
   window.oklaCatCards(url) is shared with okla_category_bottom.js: a page's product cards, ready to be put in a row. */
(function(){
 'use strict';
 if(window.__oklaCatFeature)return;window.__oklaCatFeature=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 var MIN=15,COUNT=10;
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function total(){var t=document.querySelector('#content .listItemsTotal');var m=t&&t.textContent.replace(/\s+/g,'').match(/\d+/);return m?Number(m[0]):0}

 /* a page's product cards (parsed from its HTML, ids dropped, lazily loaded pictures given their real address) */
 window.oklaCatCards=function(url){
  return fetch(url,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   if(!html)return [];
   var doc=new DOMParser().parseFromString(html,'text/html');
   return [].slice.call(doc.querySelectorAll('#products > .product')).map(function(c){
    var n=document.importNode(c,true);
    n.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});n.removeAttribute('id');
    n.querySelectorAll('img').forEach(function(im){var d=im.getAttribute('data-src')||im.getAttribute('data-lazy-src');if(d&&(!im.getAttribute('src')||/^data:/.test(im.getAttribute('src'))))im.setAttribute('src',d)});
    return n;
   });
  }).catch(function(){return []});
 };

 /* PC: as on the big shops' bands - the band one plain colour all round, picked from the photo, and the photo a tile
    on its left as tall as the cards, the band's name over its top; on the first slide the tile slides away and the
    products take its place (the cards keep their width, more of them come into view) */
 var PROMO={
  measure:{img:'measure.webp',bg:'#252019'},
  multi:{img:'multi.webp',bg:'#624e48'},
  pris:{img:'pris.webp',bg:'#222222'},
  vych:{img:'vych.webp',bg:'#856a56'}
 };
 var KIND={
  'merici-technika-a-naradi':'measure','elektricka-mereni':'measure','vzdalenost--svetlo-a-zvuk':'measure','teplota-a-termokamery':'measure',
  'dilenske-naradi':'measure','vlhkost-a-kvalita-vody':'measure','proudeni-vzduchu':'measure','mikroskopy':'measure',
  'endoskopy-a-inspekcni-kamery':'measure','endoskopy-s-displejem':'measure','wi-fi-a-usb-endoskopy':'measure',
  'elektronicke-multitooly':'multi','kapesni-platformy':'multi','esp32-a-vyvojove-desky':'multi','radiove-a-iot-moduly':'multi',
  'prislusenstvi':'pris','moduly-a-adaptery':'pris','spotrebni-material':'pris','prakticke-vychytavky':'pris',
  'usb-rozbocovace-a-adaptery':'pris','tisk-a-stitky':'pris','auto-diagnostika':'pris'
 };
 var WORDS={cs:['Nejprodávanější','Co si u nás kupují nejvíc'],sk:['Najpredávanejšie','Čo si u nás kupujú najviac'],en:['Best sellers','What our customers buy most'],hu:['Legkelendőbb','Amit nálunk a legtöbben vesznek']};
 function promo(sec){
  var slug=(location.pathname.split('/')[1]||'').replace(/:.*$/,''),p=PROMO[KIND[slug]||'vych'];
  var lg=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)lg=o}catch(e){}
  var w=WORDS[lg.slice(0,2)]||WORDS.cs;
  sec.classList.add('has-promo');
  sec.style.setProperty('--ocf-bg',p.bg);
  var box=el('div','okla-catfeat__promo');box.setAttribute('aria-hidden','true');
  var im=el('img','okla-catfeat__img');im.src=(window.__oklaAssetBase||'')+'v91/img/catfeat/'+p.img;im.alt='';im.width=760;im.height=840;im.decoding='async';
  var tx=el('div','okla-catfeat__tx');
  tx.appendChild(el('p','okla-catfeat__t',w[0]));
  tx.appendChild(el('p','okla-catfeat__s',w[1]));
  box.appendChild(im);box.appendChild(tx);sec.appendChild(box);
 }

 function run(){
  var top=document.querySelector('#content .category-top'),wrap=document.querySelector('#content .category-content-wrapper');
  if(!top||!wrap||typeof window.__oklaSliderFor!=='function')return false;
  if(document.getElementById('okla-cat-feature'))return true;
  if(!document.querySelector('#content .listItemsTotal'))return false;
  if(total()<MIN)return true;
  var title=((top.querySelector('.category-title')||{}).textContent||'').replace(/\s+/g,' ').trim();
  /* the band holds its place while the cards load (the listing under it does not jump) */
  var sec=el('section','okla-catfeat is-loading');sec.id='okla-cat-feature';sec.setAttribute('aria-label','Nejprodávanější: '+title);
  var heading=el('div','homepage-group-title h4 okla-catfeat__heading','Nejprodávanější');
  sec.appendChild(heading);
  promo(sec);
  top.parentNode.insertBefore(sec,top.nextSibling);
  /* the shop now and then writes the whole content anew (jQuery .html() on #content): the band then goes back under
     the new category head - the same band, its slider already built */
  var mo=new MutationObserver(function(){
   if(sec.isConnected)return;
   var t=document.querySelector('#content .category-top');if(t)t.parentNode.insertBefore(sec,t.nextSibling);
  });
  var content=document.getElementById('content');
  if(content){mo.observe(content,{childList:true});if(content.parentNode)mo.observe(content.parentNode,{childList:true})}
  window.oklaCatCards(location.pathname.replace(/strana-\d+\/?$/,'')+'?order=bestseller').then(function(cards){
   cards=cards.slice(0,COUNT);
   if(cards.length<4){mo.disconnect();sec.remove();return}
   var group=el('div','products products-block');
   cards.forEach(function(c){group.appendChild(c)});
   sec.appendChild(group);
   window.__oklaSliderFor(group,heading);
   sec.classList.remove('is-loading');
   var viewport=sec.querySelector('.okla-slider-viewport');
   /* no automatic moving here (as on the big shops' bands): the slider's own pause (pointer over the row) is
      switched on and kept on */
   sec.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.okla-slider-next,.okla-slider-prev'))sec.classList.add('is-slid')},true);
   if(viewport){
    viewport.dispatchEvent(new Event('mouseenter'));
    ['mouseleave','focusout'].forEach(function(t){window.addEventListener(t,function(e){if(e.target===viewport)e.stopPropagation()},true)});
   }
  });
  return true;
 }
 var n=0;(function tick(){if(run())return;if(++n<60)setTimeout(tick,150)})();
})();
