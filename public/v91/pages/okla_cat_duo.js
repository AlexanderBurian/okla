/* OKLA – two cards at the end of a category's listing (okla_cat_duo.css), in the manner of the big shops' campaign
   cards: on a light grey band, on the left a white card (a question, its answer marked, "… to dokáže.", "Více
   informací" to a best seller, two small lines about the warranty and returns; that best seller and one more stand
   on the right of it, one before the other) and on the right a photo card (a photo of the category's products in use,
   darkened towards the bottom; a slogan with marked words and "Prohlédnout vše" back up to the listing).
   The products: of the category's best sellers after the banner's three (okla_category_seo.js), the ones whose photo
   is best for it - one bold device filling a square frame, read from the photo itself (score()); never one product
   twice. The photos are bright, professional free stock photos (Unsplash licence: free for commercial use, no credit
   needed), served by Unsplash's own image CDN in the size the card needs. Czech shop only; the category's own texts
   and photo by its top category. Kept in place when the shop draws the content anew. */
(function(){
 'use strict';
 if(window.__oklaCatDuo)return;window.__oklaCatDuo=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 /* per top category: the white card [question, answer, "… to dokáže" with the marked word], the photo card [two lines],
    the photo [Unsplash id, the crop's focus]; [ ] marks words */
 var CATS=[
  ['/merici-technika-a-naradi/',['Měříte od oka?','[Změřte to přesně.]','Měřák to [dokáže.]'],['Měřák umí [hodně.]','Přesně. Rychle. [Bez dohadů.]'],['photo-1580983230786-ce385a434707','50% 40%']],
  ['/elektronicke-multitooly/',['Baví vás elektronika?','[Hrajte si s ní naplno.]','Multitool to [dokáže.]'],['Multitool umí [hodně.]','Rádio. NFC. [Vlastní kód.]'],['photo-1596496181848-3091d4878b24','50% 45%']],
  ['/endoskopy-a-inspekcni-kamery/',['Nevidíte dovnitř?','[Podívejte se kamerou.]','Endoskop to [dokáže.]'],['Endoskop vidí [všude.]','Motor. Potrubí. [Za zdí.]'],['photo-1771340012319-0b4fca008b54','50% 55%']],
  ['/chytra-elektronika/',['Mluvíte s cizinci?','[Rozumějte jim hned.]','Chytré brýle to [dokážou.]'],['Brýle umí [hodně.]','Hudba. Hovory. [Překlad.]'],['photo-1783697458697-48abdba3061d','35% 30%']],
  ['/prakticke-vychytavky/',['Chybí vám port v autě?','[Malá věc to vyřeší.]','Vychytávka to [dokáže.]'],['Maličkost, která [pomůže.]','Auto. Stůl. [Cesty.]'],['photo-1615563164538-89e1da13fcc4','50% 50%']],
  ['/designove-gadgety/',['Hledáte dárek?','[Takový, co potěší.]','Gadget to [dokáže.]'],['Gadget, který [baví.]','Čas. Animace. [Pixel art.]'],['photo-1595303526913-c7037797ebe7','50% 55%']],
  ['/projektory-a-obraz/',['Video jen na mobilu?','[Pusťte si ho na televizi.]','Adaptér to [dokáže.]'],['Obraz [bez kabelů.]','Fotky. Videa. [Prezentace.]'],['photo-1758691736490-03d39c292d7a','50% 40%']],
  ['/prislusenstvi/',['Chcete ze zařízení víc?','[Rozšiřte jeho možnosti.]','Příslušenství to [dokáže.]'],['Doplněk, který [se hodí.]','Moduly. Papír. [Rozšíření.]'],['photo-1555664424-778a1e5e1b48','50% 50%']]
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
 /* how good a product photo is for the card: one bold device that fills a square frame (the shop's photos are on
    white). Read from the small thumbnail (a few kB) on a 64 px canvas: the share of the frame its outline takes, how
    square the outline is, how much of the outline is the device (a thin caliper or a cable set is mostly white
    inside it) and how dark/strong the device is. 0-1; null if the photo cannot be read. */
 function score(src){
  return new Promise(function(res){
   var i=new Image();i.crossOrigin='anonymous';i.decoding='async';
   i.onerror=function(){res(null)};
   i.onload=function(){
    try{
     var N=64,c=document.createElement('canvas');c.width=c.height=N;
     var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,N,N);
     var s=Math.min(N/i.naturalWidth,N/i.naturalHeight),w=i.naturalWidth*s,h=i.naturalHeight*s;
     g.drawImage(i,(N-w)/2,(N-h)/2,w,h);
     var d=g.getImageData(0,0,N,N).data,x0=N,y0=N,x1=-1,y1=-1,cnt=0,dark=0;
     for(var y=0;y<N;y++)for(var x=0;x<N;x++){
      var k=(y*N+x)*4,r=d[k],gg=d[k+1],bb=d[k+2];
      if(Math.min(r,gg,bb)<232){cnt++;dark+=1-(r+gg+bb)/765;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
     }
     if(x1<0)return res(null);
     var bw=x1-x0+1,bh=y1-y0+1;
     var dk=dark/cnt;
     /* a white or pale device melts into the white card: a fifth less */
     res((bw*bh/(N*N)*.28+Math.min(bw,bh)/Math.max(bw,bh)*.22+cnt/(bw*bh)*.3+dk*.2)*(dk<0.3?0.8:1));
    }catch(e){res(null)}
   };
   i.src=src.replace(/\/shop\/(detail|big|orig)\//,'/shop/related/');
  });
 }
 /* the category's best sellers (its first page sorted so, as the banner reads them, okla_category_seo.js) */
 function bestSellers(){
  var base=location.pathname.replace(/strana-\d+\/?$/,'');if(!/\/$/.test(base))base+='/';
  return fetch(base+'?order=bestseller',{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var doc=new DOMParser().parseFromString(html||'','text/html'),seen={},list=[];
   [].forEach.call(doc.querySelectorAll('#products > .product'),function(c){
    var a=c.querySelector('a.image'),im=a&&a.querySelector('img'),nm=c.querySelector('a.name');if(!a||!im)return;
    var src=(im.getAttribute('data-src')||im.getAttribute('data-lazy-src')||im.getAttribute('src')||'').trim();
    if(!src||/^data:/.test(src)||seen[src])return;seen[src]=1;
    list.push({href:a.getAttribute('href'),src:src,name:(nm?nm.textContent:im.getAttribute('alt')||'').replace(/\s+/g,' ').trim()});
   });
   return list;
  }).catch(function(){return []});
 }
 /* the white card's products: of the best sellers after the banner's three, the ones with the best photos (two if
    both are good, else the best one alone); the banner's own only in a category that has no others */
 function choose(list){
  var rest=list.length>3?list.slice(3,12):list.slice(0,1);
  return Promise.all(rest.map(function(p){return score(p.src).then(function(s){p.score=s;return p})})).then(function(ps){
   ps=ps.filter(function(p){return p.score!=null}).sort(function(a,b){return b.score-a.score});
   var good=ps.filter(function(p){return p.score>=0.56});
   return (good.length?good:ps).slice(0,good.length>=2?2:1);
  });
 }
 var sec=null,busy=false;
 function keep(){
  var content=document.getElementById('content');
  if(content&&window.MutationObserver){var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;if(!sec.isConnected||!sec.previousElementSibling||!sec.previousElementSibling.matches('.listingControls,#products'))place(sec)})}).observe(content,{childList:true,subtree:true})}
 }
 function run(){
  if(busy)return;busy=true;
  var c=cat();if(!c||lang()!=='cs')return;
  bestSellers().then(choose).then(function(picked){
   if(!picked.length)return;
   sec=make(c,picked);
   var n=0;(function tick(){if(place(sec)){keep();return}if(++n<50)setTimeout(tick,200)})();
  });
 }
 /* after the page has loaded, so the listing's own photos come first */
 if(document.readyState==='complete')setTimeout(run,300);else window.addEventListener('load',function(){setTimeout(run,300)});
})();
