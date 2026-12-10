/* OKLA – two cards at the end of a category's listing (okla_cat_duo.css), in the manner of the big shops' campaign
   cards: on the left a white card (a question, its answer marked, "… to dokáže.", "Více informací" to the first
   product, two small lines about the warranty and returns; the category's two picked products stand on the right of
   it, one before the other) and on the right a photo card (a professional technology photo - a lab, a data centre, a
   chip - darkened towards the bottom; a slogan with marked words and "Prohlédnout vše" back up to the listing).
   The products are picked by eye per top category (PICKS): the shop's boldest devices filling a square frame. The
   photos are free stock photos (Unsplash licence: free for commercial use, no credit needed), served by Unsplash's
   own image CDN in the size the card needs. Czech shop only; the category's own texts, products and photo by its
   top category. Kept in place when the shop draws the content anew. */
(function(){
 'use strict';
 if(window.__oklaCatDuo)return;window.__oklaCatDuo=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 /* per top category: the white card [question, answer, "… to dokáže" with the marked word], the photo card [two lines],
    the photo [Unsplash id, the crop's focus]; [ ] marks words */
 var CATS=[
  ['/merici-pristroje/',['Měříte od oka?','[Změřte to přesně.]','Měřák to [dokáže.]'],['Měřák umí [hodně.]','Přesně. Rychle. [Bez dohadů.]'],['photo-1606206873764-fd15e242df52','50% 50%']],
  ['/vyvojove-desky-a-moduly/',['Baví vás elektronika?','[Postavte si vlastní.]','Deska to [dokáže.]'],['Deska umí [hodně.]','Wi-Fi. LoRa. [Vlastní kód.]'],['photo-1782330136047-e9bbeed68a10','50% 50%']],
  ['/endoskopy-a-inspekcni-kamery/',['Nevidíte dovnitř?','[Podívejte se kamerou.]','Endoskop to [dokáže.]'],['Endoskop vidí [všude.]','Motor. Potrubí. [Za zdí.]'],['photo-1771340012319-0b4fca008b54','50% 55%']],
  ['/chytra-elektronika/',['Mluvíte s cizinci?','[Rozumějte jim hned.]','Chytré brýle to [dokážou.]'],['Brýle umí [hodně.]','Hudba. Hovory. [Překlad.]'],['photo-1783697458697-48abdba3061d','35% 30%']],
  ['/pocitacove-prislusenstvi/',['Chybí vám port v notebooku?','[Malá věc to vyřeší.]','Hub to [dokáže.]'],['Maličkost, která [pomůže.]','USB. Tisk. [Obraz.]'],['photo-1595303526913-c7037797ebe7','50% 55%']],
  ['/designove-gadgety/',['Hledáte dárek?','[Takový, co potěší.]','Gadget to [dokáže.]'],['Gadget, který [baví.]','Čas. Animace. [Pixel art.]'],['photo-1595303526913-c7037797ebe7','50% 55%']],
  ['/autoelektronika/',['Kabel k CarPlay?','[Už ho nepotřebujete.]','Adaptér to [dokáže.]'],['Auto [bez kabelů.]','CarPlay. OBD2. [Diagnostika.]'],['photo-1615563164538-89e1da13fcc4','50% 50%']],
  ['/mikroskopy/',['Nevidíte detail?','[Přibližte si ho.]','Mikroskop to [dokáže.]'],['Mikroskop ukáže [víc.]','Mince. Hmyz. [Pájení.]'],['photo-1606206873764-fd15e242df52','50% 50%']],
  ['/flipper-zero-a-prislusenstvi/',['Chcete z Flipperu víc?','[Rozšiřte jeho možnosti.]','Flipper to [dokáže.]'],['Flipper umí [hodně.]','NFC. Rádio. [Wi-Fi deska.]'],['photo-1762163516269-3c143e04175c','50% 50%']]
 ];
 /* per top category: the white card's products, chosen by eye from the whole shop - the boldest, sharpest devices that
    fill a square frame, each shown whole (nothing cut off at the photo's edge, no loose parts around it), not the banner's own three (okla_category_seo.js) where the category has others; [product
    page, photo file (the shop's 423 px "detail" size), name]. The first stands in front and "Více informací" leads to it. */
 var PICKS={
  '/merici-pristroje/':[['/aneng-616-digitalni-multimetr-6000-counts/','175_aneng-616-digitalni-multimetr-6000-counts---pohled-1.jpg','ANENG 616 digitální multimetr'],['/aneng-th06-bezkontaktni-ir-teplomer/','172_aneng-th06-bezkontaktni-ir-teplomer---pohled-1.jpg','ANENG TH06 bezkontaktní IR teploměr']],
  '/vyvojove-desky-a-moduly/':[['/lilygo-t-display-s3-amoled/','271_lilygo-t-display-s3-amoled---pohled-1.jpg','LILYGO T-Display S3 AMOLED'],['/lilygo-t-deck-plus-868-mhz-gps-u-blox-s-externi-antenou/','428-8_lilygo-t-deck-plus-868-mhz--gps-u-blox--s-externi-antenou---pohled-1.jpg','LILYGO T-Deck Plus']],
  '/endoskopy-a-inspekcni-kamery/':[['/p80-prumyslovy-endoskop-4-3-5-m/','184_p80-prumyslovy-endoskop-4-3----5-m---pohled-1.jpg','P80 průmyslový endoskop'],['/f220-wi-fi-endoskop-5-5-mm-5-m/','187_f220-wi-fi-endoskop-5-5-mm---5-m---pohled-1.jpg','F220 Wi-Fi endoskop']],
  '/chytra-elektronika/':[['/f62-prekladove-chytre-bryle-cerne/','238-1_f62-prekladove-chytre-bryle---cerne---pohled-2.jpg','F62 překladové chytré brýle']],
  '/pocitacove-prislusenstvi/':[['/onten-8108-usb-3-0-hub-se-7-porty/','383_onten-otn-8108---usb-3-0-hub-se-7-porty---fotografie-1.jpg','ONTEN OTN-8108 USB 3.0 hub se 7 porty'],['/x18-kapesni-termotiskarna-bila/','205_x18-kapesni-termotiskarna---bila---pohled-1.jpg','X18 kapesní termotiskárna']],
  '/designove-gadgety/':[['/id32-pixelovy-displej-a-stolni-budik/','217_id32-pixelovy-displej-a-stolni-budik---pohled-1.jpg','ID32 pixelový displej a stolní budík']],
  '/autoelektronika/':[['/ec10-c-bezdratovy-adapter-carplay-a-android-auto/','467_ec10-c---bezdratovy-adapter-carplay-a-android-auto---fotografie-1.jpg','EC10-C bezdrátový adaptér CarPlay a Android Auto'],['/kingbolen-ediag-bluetooth-obd2-diagnostika-pro-android-a-ios/','392_kingbolen-ediag-bluetooth-obd2-diagnostika-pro-android-a-ios---pohled-1.jpg','KINGBOLEN Ediag OBD2 diagnostika']],
  '/mikroskopy/':[['/hm020-digitalni-mikroskop-s-2-displejem/','214_hm020-digitalni-mikroskop-s-2--displejem---pohled-1.jpg','HM020 digitální mikroskop s displejem'],['/usb-digitalni-mikroskop-50-1000/','208_usb-digitalni-mikroskop-50-1000---pohled-1.jpg','USB digitální mikroskop 50–1000×']],
  '/flipper-zero-a-prislusenstvi/':[['/flipper-zero-kapesni-multitool-pro-elektroniku/','43_flipper-zero---kapesni-multitool-pro-digitalni-protokoly---pohled-1.jpg','Flipper Zero'],['/flipper-zero-wi-fi-devboard/','440-4_flipper-zero-wi-fi-devboard---pohled-1.jpg','Flipper Zero Wi-Fi Devboard']]
 };
 var SHOP_IMG='https://cdn.myshoptet.com/usr/www.okla.cz/user/shop/detail/';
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
 /* the white card's products: the category's picks (PICKS) */
 function picks(c){return (PICKS[c[0]]||[]).map(function(p){return {href:p[0],src:SHOP_IMG+p[1],name:p[2]}})}
 var sec=null,busy=false;
 function keep(){
  var content=document.getElementById('content');
  if(content&&window.MutationObserver){var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;if(!sec.isConnected||!sec.previousElementSibling||!sec.previousElementSibling.matches('.listingControls,#products'))place(sec)})}).observe(content,{childList:true,subtree:true})}
 }
 function run(){
  if(busy)return;busy=true;
  var c=cat();if(!c||lang()!=='cs')return;
  var picked=picks(c);if(!picked.length)return;
  sec=make(c,picked);
  var n=0;(function tick(){if(place(sec)){keep();return}if(++n<50)setTimeout(tick,200)})();
 }
 /* after the page has loaded, so the listing's own photos come first */
 if(document.readyState==='complete')setTimeout(run,300);else window.addEventListener('load',function(){setTimeout(run,300)});
})();
