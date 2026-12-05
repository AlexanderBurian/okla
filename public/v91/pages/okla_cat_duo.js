/* OKLA – two cards at the end of a category's listing (okla_cat_duo.css), in the manner of the big shops' campaign
   cards: on a light grey band, on the left a white card (a question, its answer marked, "… to dokáže.", "Více
   informací" to a best seller, two small lines about the warranty and returns; that best seller and one more stand
   on the right of it, one before the other) and on the right a photo card (a photo of the category's products in use,
   darkened towards the bottom; a slogan with marked words and "Prohlédnout vše" back up to the listing).
   The products are the category's 4th to 6th best sellers (the banner at the top shows the first three,
   okla_category_seo.js), so nothing repeats; a category with fewer products shows what it has, never one product
   twice. The photos are free stock photos (Unsplash licence: free for commercial use, no credit needed), served by
   Unsplash's own image CDN in the size the card needs. Czech shop only; the category's own texts and photo by its top
   category. Kept in place when the shop draws the content anew. */
(function(){
 'use strict';
 if(window.__oklaCatDuo)return;window.__oklaCatDuo=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 /* per top category: the white card [question, answer, "… to dokáže" with the marked word], the photo card [two lines],
    the photo [Unsplash id, the crop's focus]; [ ] marks words */
 var CATS=[
  ['/merici-technika-a-naradi/',['Měříte od oka?','[Změřte to přesně.]','Měřák to [dokáže.]'],['Měřák umí [hodně.]','Přesně. Rychle. [Bez dohadů.]'],['photo-1689942007095-737d731806ad','50% 45%']],
  ['/elektronicke-multitooly/',['Baví vás elektronika?','[Hrajte si s ní naplno.]','Multitool to [dokáže.]'],['Multitool umí [hodně.]','Rádio. NFC. [Vlastní kód.]'],['photo-1562813733-b31f71025d54','60% 50%']],
  ['/endoskopy-a-inspekcni-kamery/',['Nevidíte dovnitř?','[Podívejte se kamerou.]','Endoskop to [dokáže.]'],['Endoskop vidí [všude.]','Motor. Potrubí. [Za zdí.]'],['photo-1613984183177-5afc9f80716a','50% 50%']],
  ['/chytra-elektronika/',['Mluvíte s cizinci?','[Rozumějte jim hned.]','Chytré brýle to [dokážou.]'],['Brýle umí [hodně.]','Hudba. Hovory. [Překlad.]'],['photo-1583755110262-9ecfe413f8b9','50% 30%']],
  ['/prakticke-vychytavky/',['Chybí vám port v autě?','[Malá věc to vyřeší.]','Vychytávka to [dokáže.]'],['Maličkost, která [pomůže.]','Auto. Stůl. [Cesty.]'],['photo-1787571354001-b2c975845e09','50% 60%']],
  ['/designove-gadgety/',['Hledáte dárek?','[Takový, co potěší.]','Gadget to [dokáže.]'],['Gadget, který [baví.]','Čas. Animace. [Pixel art.]'],['photo-1542315192-1f61a1792f33','50% 50%']],
  ['/projektory-a-obraz/',['Video jen na mobilu?','[Pusťte si ho na televizi.]','Adaptér to [dokáže.]'],['Obraz [bez kabelů.]','Fotky. Videa. [Prezentace.]'],['photo-1665827488591-ddd6775bca13','50% 35%']],
  ['/prislusenstvi/',['Chcete ze zařízení víc?','[Rozšiřte jeho možnosti.]','Příslušenství to [dokáže.]'],['Doplněk, který [se hodí.]','Moduly. Papír. [Rozšíření.]'],['photo-1563770660941-20978e870e26','55% 50%']]
 ];
 var SMALL=['Záruka 24 měsíců na veškeré zboží.','Vrácení do 14 dnů bez udání důvodu.'];
 /* Unsplash's image CDN: in the width asked for, in the browser's best format; the card crops it (object-fit) */
 function photo(id,w){return 'https://images.unsplash.com/'+id+'?auto=format&w='+w+'&q=70'}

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
 function prodImg(p,cls){
  var a=el('a',cls);a.href=p.href;a.setAttribute('aria-label',p.name||'Produkt');a.tabIndex=-1;
  var im=el('img');im.src=p.src;im.alt='';im.decoding='async';im.loading='lazy';a.appendChild(im);
  return a;
 }

 function make(c,list){
  var pick=list[0];
  var sec=el('section','okla-duo');sec.id='okla-cat-duo';sec.setAttribute('aria-label','Doporučujeme');sec.setAttribute('data-okla-i18n-skip','');
  /* the white card: the text, and the products standing one before the other */
  var w=el('div','okla-duo__card okla-duo__card--white');
  var tx=el('div','okla-duo__tx');
  tx.append(line('p','okla-duo__q',c[1][0]),line('p','okla-duo__a',c[1][1]),line('p','okla-duo__can',c[1][2]));
  var more=el('a','okla-duo__btn','Více informací');more.href=pick.href;
  tx.appendChild(more);
  var sm=el('div','okla-duo__small');SMALL.forEach(function(t){sm.appendChild(el('p','',t))});tx.appendChild(sm);
  var group=el('div','okla-duo__group okla-duo__group--'+Math.min(2,list.length));
  if(list[1])group.appendChild(prodImg(list[1],'okla-duo__pic okla-duo__pic--back'));
  group.appendChild(prodImg(pick,'okla-duo__pic okla-duo__pic--front'));
  w.append(tx,group);
  /* the photo card */
  var ph=el('div','okla-duo__card okla-duo__card--photo');
  var img=el('img','okla-duo__photo');img.alt='';img.decoding='async';img.loading='lazy';
  img.src=photo(c[3][0],960);img.srcset=photo(c[3][0],640)+' 640w,'+photo(c[3][0],960)+' 960w,'+photo(c[3][0],1400)+' 1400w';
  img.sizes='(min-width:992px) 50vw, 100vw';img.style.objectPosition=c[3][1];
  var shade=el('div','okla-duo__shade');shade.setAttribute('aria-hidden','true');
  var stx=el('div','okla-duo__stx');
  stx.append(line('p','okla-duo__h',c[2][0]),line('p','okla-duo__h',c[2][1]));
  var all=el('a','okla-duo__btn','Prohlédnout vše');all.href='#products';
  all.addEventListener('click',function(e){
   var to=document.querySelector('#content .category-header')||document.querySelector('#content #products');
   if(!to)return;e.preventDefault();
   window.scrollTo({top:to.getBoundingClientRect().top+window.pageYOffset-110,behavior:'smooth'});
  });
  stx.appendChild(all);
  ph.append(img,shade,stx);
  sec.append(w,ph);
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
  /* the white card's two products: the best sellers after the banner's, then the banner's own ones only if the
     category has no others - never one product twice */
  var pool=(d.more||[]).concat(d.picks||[]),seen={},list=[];
  pool.forEach(function(p){if(p&&p.src&&!seen[p.href]){seen[p.href]=1;list.push(p)}});
  var c=cat();
  if(!c||!list.length||lang()!=='cs')return true;
  sec=make(c,list.slice(0,2));
  if(!place(sec))return false;
  var content=document.getElementById('content');
  if(content&&window.MutationObserver){var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;if(!sec.isConnected||!sec.previousElementSibling||!sec.previousElementSibling.matches('.listingControls,#products'))place(sec)})}).observe(content,{childList:true,subtree:true})}
  return true;
 }
 document.addEventListener('okla:catdata',run);
 var n=0;(function tick(){if(run())return;if(++n<80)setTimeout(tick,200)})();
})();
