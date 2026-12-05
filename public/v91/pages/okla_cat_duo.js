/* OKLA – two cards at the end of a category's listing (okla_cat_duo.css), in the manner of the big shops' campaign
   cards: on a light grey band, a white card (a question, its answer marked, "… to dokáže.", "Více informací" to a best
   seller, two small lines about the warranty and returns; that best seller's photo on the right) and a studio card
   (two more best sellers in a soft light of the category's own tint, their photos' white melting into it; a slogan with
   marked words and "Prohlédnout vše" back up to the listing). Only the shop's own product photos. The products are the
   category's 4th to 6th best sellers (the banner at the top shows the first three, okla_category_seo.js), so nothing
   repeats; a category with fewer products shows what it has, never one product twice. Czech shop only; the category's own texts by its top
   category. Kept in place when the shop draws the content anew. */
(function(){
 'use strict';
 if(window.__oklaCatDuo)return;window.__oklaCatDuo=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 /* per top category: the white card [question, answer, "… to dokáže" with the marked word], the stage card [two lines],
    the studio card's tint [light, deep]; [ ] marks words */
 var CATS=[
  ['/merici-technika-a-naradi/',['Měříte od oka?','[Změřte to přesně.]','Měřák to [dokáže.]'],['Měřák umí [hodně.]','Přesně. Rychle. [Bez dohadů.]'],['#e3effd','#c9dff9']],
  ['/elektronicke-multitooly/',['Baví vás elektronika?','[Hrajte si s ní naplno.]','Multitool to [dokáže.]'],['Multitool umí [hodně.]','Rádio. NFC. [Vlastní kód.]'],['#fdeedd','#f8d6b4']],
  ['/endoskopy-a-inspekcni-kamery/',['Nevidíte dovnitř?','[Podívejte se kamerou.]','Endoskop to [dokáže.]'],['Endoskop vidí [všude.]','Motor. Potrubí. [Za zdí.]'],['#e5f5ec','#c6e7d4']],
  ['/chytra-elektronika/',['Mluvíte s cizinci?','[Rozumějte jim hned.]','Chytré brýle to [dokážou.]'],['Brýle umí [hodně.]','Hudba. Hovory. [Překlad.]'],['#efecfb','#d8d0f4']],
  ['/prakticke-vychytavky/',['Chybí vám port v autě?','[Malá věc to vyřeší.]','Vychytávka to [dokáže.]'],['Maličkost, která [pomůže.]','Auto. Stůl. [Cesty.]'],['#fbf3da','#f1dfa8']],
  ['/designove-gadgety/',['Hledáte dárek?','[Takový, co potěší.]','Gadget to [dokáže.]'],['Gadget, který [baví.]','Čas. Animace. [Pixel art.]'],['#fdecef','#f6d2da']],
  ['/projektory-a-obraz/',['Video jen na mobilu?','[Pusťte si ho na televizi.]','Adaptér to [dokáže.]'],['Obraz [bez kabelů.]','Fotky. Videa. [Prezentace.]'],['#e8eef7','#cfdcec']],
  ['/prislusenstvi/',['Chcete ze zařízení víc?','[Rozšiřte jeho možnosti.]','Příslušenství to [dokáže.]'],['Doplněk, který [se hodí.]','Moduly. Papír. [Rozšíření.]'],['#e3f4f4','#c4e5e5']]
 ];
 var SMALL=['Záruka 24 měsíců na veškeré zboží.','Vrácení do 14 dnů bez udání důvodu.'];

 function lang(){var l=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)l=o}catch(e){}return l.slice(0,2)}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 /* a line with its [marked] words */
 function line(tag,cls,t){
  var e=el(tag,cls);
  t.split(/(\[[^\]]+\])/).forEach(function(part){
   if(!part)return;
   if(part.charAt(0)==='['){e.appendChild(el('mark','okla-duo__mark',part.slice(1,-1)))}else e.appendChild(document.createTextNode(part));
  });
  return e;
 }
 function inCategory(p){
  if(location.pathname.indexOf(p)===0)return true;
  return !!document.querySelector('.breadcrumbs a[href*="'+p+'"],#navigation-breadcrumbs a[href*="'+p+'"],aside .box-categories .categories.active>.topic a[href="'+p+'"]');
 }
 function cat(){for(var i=0;i<CATS.length;i++)if(inCategory(CATS[i][0]))return CATS[i];return null}

 function make(c,pick,duo){
  var sec=el('section','okla-duo');sec.id='okla-cat-duo';sec.setAttribute('aria-label','Doporučujeme');sec.setAttribute('data-okla-i18n-skip','');
  /* the white card */
  var w=el('div','okla-duo__card okla-duo__card--white');
  var tx=el('div','okla-duo__tx');
  tx.append(line('p','okla-duo__q',c[1][0]),line('p','okla-duo__a',c[1][1]),line('p','okla-duo__can',c[1][2]));
  var more=el('a','okla-duo__btn','Více informací');more.href=pick.href;
  tx.appendChild(more);
  var sm=el('div','okla-duo__small');SMALL.forEach(function(t){sm.appendChild(el('p','',t))});tx.appendChild(sm);
  var pic=el('a','okla-duo__pic');pic.href=pick.href;pic.setAttribute('aria-label',pick.name||'Produkt');pic.tabIndex=-1;
  var im=el('img');im.src=pick.src;im.alt='';im.decoding='async';im.loading='lazy';pic.appendChild(im);
  w.append(tx,pic);
  /* the studio card: the slogan at the top, the products standing in the light under it */
  var st=el('div','okla-duo__card okla-duo__card--studio');
  st.style.setProperty('--okla-duo-a',c[3][0]);st.style.setProperty('--okla-duo-b',c[3][1]);
  var stx=el('div','okla-duo__stx');
  stx.append(line('p','okla-duo__h',c[2][0]),line('p','okla-duo__h',c[2][1]));
  var all=el('a','okla-duo__btn','Prohlédnout vše');all.href='#products';
  all.addEventListener('click',function(e){
   var to=document.querySelector('#content .category-header')||document.querySelector('#content #products');
   if(!to)return;e.preventDefault();
   window.scrollTo({top:to.getBoundingClientRect().top+window.pageYOffset-110,behavior:'smooth'});
  });
  stx.appendChild(all);
  var row=el('div','okla-duo__row okla-duo__row--'+duo.length);
  duo.forEach(function(p){
   var a2=el('a','okla-duo__item');a2.href=p.href;a2.setAttribute('aria-label',p.name||'Produkt');
   var i2=el('img');i2.src=p.src;i2.alt='';i2.decoding='async';i2.loading='lazy';a2.appendChild(i2);row.appendChild(a2);
  });
  st.append(stx,row);
  sec.append(w,st);
  return sec;
 }
 /* after the paging under the listing */
 function place(sec){
  var ctl=document.querySelector('#content .category-content-wrapper>.listingControls')||document.querySelector('#content #products');
  if(!ctl)return false;
  if(ctl.nextElementSibling!==sec)ctl.parentNode.insertBefore(sec,ctl.nextSibling);
  return true;
 }
 var sec=null;
 function run(){
  if(sec)return true;
  var d=window.__oklaCatData;if(!d)return false;
  /* the white card's product and the studio card's two: the best sellers after the banner's, then the banner's own
     ones only if the category has no others - never one product twice */
  var pool=(d.more||[]).concat(d.picks||[]),seen={},list=[];
  pool.forEach(function(p){if(p&&!seen[p.href]){seen[p.href]=1;list.push(p)}});
  var c=cat(),pick=list[0],duo=list.slice(1,3);
  if(!c||!pick||!duo.length||lang()!=='cs')return true;
  sec=make(c,pick,duo);
  if(!place(sec))return false;
  var content=document.getElementById('content');
  if(content&&window.MutationObserver){var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;if(!sec.isConnected||!sec.previousElementSibling||!sec.previousElementSibling.matches('.listingControls,#products'))place(sec)})}).observe(content,{childList:true,subtree:true})}
  return true;
 }
 document.addEventListener('okla:catdata',run);
 var n=0;(function tick(){if(run())return;if(++n<80)setTimeout(tick,200)})();
})();
