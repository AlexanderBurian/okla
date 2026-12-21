/* Okla – pages with nothing to show, in the same language as the empty
   category card (one centred white card, dark headline, grey help text):
   - 404: a multimeter display reading 404, Okla wording instead of Shoptet's "A safra! Něco se pokazilo.",
     a search field and a way back;
   - search without results: a card with the searched term, a search field
     (pre-filled) and the categories instead of a bare "Produkty nebyly nalezeny";
   - empty cart: the category links become rounded chips (okla_empty_states.css),
     names written in capitals get normal case. */
(function(){
 'use strict';
 if(window.__oklaEmptyStatesV1)return;window.__oklaEmptyStatesV1=true;
 var FALLBACK=[
  ['Flipper Zero a příslušenství','/flipper-zero/'],['Měřicí přístroje','/merici-pristroje/'],
  ['Mikroskopy','/mikroskopy/'],['Endoskopy a inspekční kamery','/endoskopy/'],
  ['Vývojové desky a moduly','/vyvojove-desky/'],['Počítačové příslušenství','/pocitacove-prislusenstvi/'],
  ['Chytrá elektronika','/chytra-elektronika/'],['Autoelektronika','/autoelektronika/']
 ];
 /* information pages that share the top menu with the categories */
 var NOT_CATEGORY=/(podminky|kontakt|o-nas|doprava|reklama|vraceni|jak-nakupovat|newsroom|novinky|blog|stav-objednavky|klient|login|registrace)/i;
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 /* "PŘÍSLUŠENSTVÍ" -> "Příslušenství" */
 function niceCase(t){t=(t||'').replace(/\s+/g,' ').trim();if(t.length>3&&t===t.toLocaleUpperCase('cs')&&t!==t.toLocaleLowerCase('cs'))t=t.charAt(0)+t.slice(1).toLocaleLowerCase('cs');return t}
 function categories(){
  var seen={},list=[];
  [].slice.call(document.querySelectorAll('#navigation .menu-level-1 > li > a[href], .empty-cart-boxes ul li a[href]')).forEach(function(a){
   var h=a.getAttribute('href')||'',t=niceCase(a.textContent);
   if(!t||!/^\/[^?#]+\/$/.test(h)||NOT_CATEGORY.test(h)||seen[h])return;seen[h]=1;list.push([t,h]);
  });
  return list.length>=3?list:FALLBACK;
 }
 function searchForm(value){
  var f=el('form','okla-empty-search');f.action='/vyhledavani/';f.method='get';f.setAttribute('role','search');
  var i=el('input');i.type='search';i.name='string';i.placeholder='Napište, co hledáte';i.setAttribute('aria-label','Vyhledávání');i.required=true;if(value)i.value=value;
  var b=el('button');b.type='submit';b.setAttribute('aria-label','Hledat');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';
  f.append(i,b);return f;
 }
 function chips(){
  var w=el('nav','okla-empty-chips');w.setAttribute('aria-label','Kategorie');
  categories().forEach(function(c){var a=el('a','okla-empty-chip',c[0]);a.href=c[1];w.appendChild(a)});
  return w;
 }
 /* 404: a small multimeter display reading "404" in seven-segment digits (lit segments amber, the others faintly
    visible), a short line, a search field and a way back to the shop. The categories stay in the menu above. */
 function lcd(){
  var SEG={a:[10,0,40,10],b:[50,10,10,40],c:[50,50,10,40],d:[10,90,40,10],e:[0,50,10,40],f:[0,10,10,40],g:[10,45,40,10]};
  var ON={'4':'bcfg','0':'abcdef'};
  var svg='<svg class="okla-404-digits" viewBox="-4 -4 228 108" aria-hidden="true"><g transform="skewX(-6) translate(6 0)">';
  ['4','0','4'].forEach(function(d,i){var x=i*80;Object.keys(SEG).forEach(function(k){var r=SEG[k];
   svg+='<rect class="'+(ON[d].indexOf(k)>=0?'on':'off')+'" x="'+(x+r[0]+1)+'" y="'+(r[1]+1)+'" width="'+(r[2]-2)+'" height="'+(r[3]-2)+'" rx="3"/>'})});
  svg+='</g></svg>';
  var p=el('div','okla-404-lcd');p.innerHTML='<span class="okla-404-tag">ERR</span>'+svg;return p;
 }
 function page404(){
  var box=document.querySelector('body.in-404 #content .empty-content-404');
  if(!box||box.dataset.oklaEmpty)return;box.dataset.oklaEmpty='1';
  var h1=box.querySelector('h1'),h2=box.querySelector('h2'),ps=box.querySelectorAll('p');
  if(h1)h1.textContent='Tady není signál';
  if(h2)h2.textContent='Stránka, kterou hledáte, se přesunula nebo už neexistuje.';
  box.insertBefore(lcd(),box.firstChild);
  var intro=ps[0];
  var extra=el('div','okla-empty-extra');extra.append(searchForm(''));
  if(intro&&!intro.querySelector('a'))intro.replaceWith(extra);else box.insertBefore(extra,box.querySelector('p:last-child'));
  var back=box.querySelector('a.btn');if(back)back.textContent='Zpět na úvod';
 }
 function pageSearch(){
  var found=document.querySelector('body.in-vyhledavani #content #products-found');
  if(!found||found.dataset.oklaEmpty||found.querySelector('.product'))return;
  var head=found.querySelector('.search-products-heading');if(!head)return;
  found.dataset.oklaEmpty='1';
  var term='';try{term=new URLSearchParams(location.search).get('string')||''}catch(e){}
  if(!term){var hl=document.querySelector('#content h2 .highlight');term=hl?hl.textContent.replace(/^["„]|["“]$/g,''):''}
  var card=el('section','okla-empty-card okla-empty-card--search');
  card.appendChild(el('span','okla-empty-icon')).setAttribute('aria-hidden','true');
  card.appendChild(el('h2','okla-empty-title',term?'Pro „'+term+'“ jsme nic nenašli':'Nic jsme nenašli'));
  card.appendChild(el('p','okla-empty-text','Zkontrolujte, jestli v hledaném slově není překlep, nebo zkuste obecnější výraz. Můžete také projít kategorie.'));
  card.append(searchForm(term),chips());
  head.replaceWith(card);
  document.documentElement.classList.add('okla-search-empty');
 }
 function emptyCart(){
  [].slice.call(document.querySelectorAll('.cart-empty .empty-cart-boxes ul li a')).forEach(function(a){var t=niceCase(a.textContent);if(t!==a.textContent.trim())a.textContent=t});
  /* one calm block about the cart itself - a picture, the message and one way on (okla_empty_states.css shows it instead
     of the heading, the category list, the search and the recommendations, on phones and PC) */
  var box=document.querySelector('.cart-inner.cart-empty');
  document.documentElement.classList.toggle('okla-cart-is-empty',!!box);
  /* on PC there is no empty cart page: the only empty cart is the panel on the right (okla_cart_panel.js) - back to
     the page the visitor came from (or the home page), where the panel opens by itself */
  if(box&&window.matchMedia('(min-width:992px)').matches&&/^\/kosik(\/|$)/.test(location.pathname)){
   var back='/';
   try{var r=document.referrer?new URL(document.referrer):null;if(r&&r.origin===location.origin&&!/^\/(kosik|objednavka)(\/|$)/.test(r.pathname))back=r.pathname+r.search}catch(e){}
   try{sessionStorage.setItem('okla-cpn-open','1')}catch(e){}
   document.documentElement.classList.add('okla-cart-leaving');
   location.replace(back);return;
  }
  if(!box||box.querySelector('.okla-cart-empty'))return;
  /* Shoptet writes the checkout wrapper's 16 px top margin again after the
     stylesheets have loaded.  Keep the same 54 px desktop rhythm as the
     other first-page islands; an inline important value cannot be lost to
     that late checkout rule. */
  var wrapper=document.getElementById('content-wrapper');
  function syncWrapperGap(){
   if(!wrapper)return;
   if(window.innerWidth>=992)wrapper.style.setProperty('margin-top','54px','important');
   else wrapper.style.removeProperty('margin-top');
  }
  syncWrapperGap();
  window.addEventListener('resize',syncWrapperGap,{passive:true});
  setTimeout(syncWrapperGap,250);setTimeout(syncWrapperGap,1200);
  /* the cart picture and the message in the middle - no order steps, no discount code; "Začít nakupovat" is the one
     way on */
  var hero=el('section','okla-cart-empty');
  var main=el('div','okla-cart-empty__main');
  var pic=el('div','okla-cart-empty__pic');pic.setAttribute('aria-hidden','true');
  pic.innerHTML='<img src="'+(window.__oklaAssetBase||'')+'v91/img/okla-cart-empty.webp" alt="" width="440" height="440" loading="eager" decoding="async">';
  main.appendChild(pic);
  main.appendChild(el('h1','okla-cart-empty__title','Váš košík je prázdný'));
  var go=el('a','okla-cart-empty__btn','Začít nakupovat');go.href='/';
  main.appendChild(go);
  hero.appendChild(main);
  box.insertBefore(hero,box.firstChild);
 }
 function run(){page404();pageSearch();emptyCart()}
 /* the last product removed: the shop puts in an empty cart without a reload - the empty cart is built at once */
 (window.__oklaCartRefresh=window.__oklaCartRefresh||[]).push(emptyCart);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run);
})();
