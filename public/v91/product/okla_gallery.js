/* Okla product page - the picture viewer. A click on the product's main picture opens the shop's pictures over the whole
   screen: a grey bar on top (logo, "2 / 6", close), the picture in the middle on white with arrows at the sides, the
   thumbnails in a row underneath (the current one framed). Arrow keys, Escape, swiping on phones and the phone's Back
   button work. It replaces Shoptet's own lightbox (colorbox) for the product pictures only - colorbox stays for the
   shop's other dialogs. The pictures are the ones Shoptet lists for its lightbox (a.cbox-gal) with the thumbnails of
   .p-thumbnail. */
(function(){
 'use strict';
 if(window.__oklaGalleryV1)return;window.__oklaGalleryV1=true;

 var NS='http://www.w3.org/2000/svg';
 function el(tag,cls){var n=document.createElement(tag);if(cls)n.className=cls;return n}
 function icon(d,cls){
  var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');if(cls)s.setAttribute('class',cls);
  var p=document.createElementNS(NS,'path');p.setAttribute('d',d);s.appendChild(p);return s;
 }
 function key(u){try{var x=new URL(u,location.href);return x.pathname.replace(/\/user\/shop\/[^/]+\//,'/')}catch(e){return u}}

 /* the shop's pictures: big picture + its thumbnail, in the shop's order */
 function pictures(){
  var thumbs={};
  document.querySelectorAll('#content .p-detail a.p-thumbnail[href]').forEach(function(a){
   var img=a.querySelector('img');if(img)thumbs[key(a.href)]=img.getAttribute('data-src')||img.currentSrc||img.src;
  });
  var list=[],seen={};
  var links=document.querySelectorAll('#content .p-detail a.cbox-gal[href]');
  if(!links.length)links=document.querySelectorAll('#content .p-detail a.p-thumbnail[href]');
  [].forEach.call(links,function(a){
   var k=key(a.href);if(seen[k])return;seen[k]=1;
   list.push({src:a.href,thumb:thumbs[k]||a.href});
  });
  if(!list.length){
   var main=document.querySelector('#content .p-detail a.p-main-image[href]');
   if(main)list.push({src:main.href,thumb:main.href});
  }
  return list;
 }
 function altText(){var h=document.querySelector('#content h1');return h?h.textContent.replace(/\s+/g,' ').trim():''}

 var box=null,stage,img,count,strip,prev,next,list=[],index=0,lastFocus=null,pushed=false;

 function build(){
  box=el('div','okla-gal');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Galerie obrázků produktu');box.hidden=true;box.tabIndex=-1;
  var bar=el('div','okla-gal__bar');
  var logo=el('img','okla-gal__logo');logo.src=(window.__oklaAssetBase||'')+'v91/img/okla-logo.png';logo.alt='Okla.cz';
  count=el('div','okla-gal__count');count.setAttribute('aria-live','polite');
  var close=el('button','okla-gal__close');close.type='button';close.setAttribute('aria-label','Zavřít galerii');
  close.appendChild(icon('M6 6l12 12M18 6 6 18'));
  close.addEventListener('click',function(){hide(true)});
  bar.append(logo,count,close);
  stage=el('div','okla-gal__stage');
  img=el('img','okla-gal__img');img.decoding='async';img.draggable=false;
  prev=el('button','okla-gal__nav okla-gal__nav--prev');prev.type='button';prev.setAttribute('aria-label','Předchozí obrázek');prev.appendChild(icon('m15 5-7 7 7 7'));
  next=el('button','okla-gal__nav okla-gal__nav--next');next.type='button';next.setAttribute('aria-label','Další obrázek');next.appendChild(icon('m9 5 7 7-7 7'));
  prev.addEventListener('click',function(){go(index-1)});
  next.addEventListener('click',function(){go(index+1)});
  stage.append(img,prev,next);
  strip=el('div','okla-gal__thumbs');
  box.append(bar,stage,strip);
  document.body.appendChild(box);
  /* swipe on phones */
  var x0=null,y0=0;
  stage.addEventListener('touchstart',function(e){if(e.touches.length===1){x0=e.touches[0].clientX;y0=e.touches[0].clientY}else x0=null},{passive:true});
  stage.addEventListener('touchend',function(e){
   if(x0===null||!e.changedTouches.length)return;
   var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2)go(index+(dx<0?1:-1));
  },{passive:true});
  box.addEventListener('keydown',function(e){
   if(e.key==='Escape'){e.preventDefault();hide(true)}
   else if(e.key==='ArrowLeft'){e.preventDefault();go(index-1)}
   else if(e.key==='ArrowRight'){e.preventDefault();go(index+1)}
   else if(e.key==='Tab'){
    /* focus stays inside the viewer */
    var f=[].slice.call(box.querySelectorAll('button:not([hidden])')).filter(function(b){return b.offsetParent!==null});
    if(!f.length)return;var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
   }
  });
 }

 function renderThumbs(){
  strip.replaceChildren();
  list.forEach(function(p,i){
   var b=el('button','okla-gal__thumb');b.type='button';b.setAttribute('aria-label','Obrázek '+(i+1)+' z '+list.length);
   var t=el('img');t.src=p.thumb;t.alt='';t.loading='lazy';t.decoding='async';b.appendChild(t);
   b.addEventListener('click',function(){go(i)});
   strip.appendChild(b);
  });
  strip.hidden=list.length<2;
 }

 function go(i){
  if(!list.length)return;
  index=(i+list.length)%list.length;
  var p=list[index];
  img.src=p.src;img.alt=altText()+(list.length>1?' – obrázek '+(index+1):'');
  count.textContent=list.length>1?(index+1)+' / '+list.length:'';
  prev.hidden=next.hidden=list.length<2;
  [].forEach.call(strip.children,function(b,j){
   var on=j===index;b.classList.toggle('is-active',on);b.setAttribute('aria-current',on?'true':'false');
   if(on&&b.scrollIntoView)b.scrollIntoView({block:'nearest',inline:'center'});
  });
  /* the neighbours load in advance, so the next picture is there at once */
  [index+1,index-1].forEach(function(j){if(list.length>1){var n=new Image();n.src=list[(j+list.length)%list.length].src}});
 }

 function show(start){
  list=pictures();if(!list.length)return false;
  if(!box)build();
  renderThumbs();
  lastFocus=document.activeElement;
  box.hidden=false;
  document.documentElement.classList.add('okla-gal-open');
  go(start);
  /* the phone's Back button closes the viewer instead of leaving the page */
  try{history.pushState({oklaGallery:1},'');pushed=true}catch(e){pushed=false}
  /* the viewer itself takes the focus (keys work at once; no focus ring on the close button until Tab is used) */
  box.focus({preventScroll:true});
  return true;
 }
 function hide(fromUser){
  if(!box||box.hidden)return;
  box.hidden=true;
  document.documentElement.classList.remove('okla-gal-open');
  img.removeAttribute('src');
  if(pushed){pushed=false;if(fromUser&&history.state&&history.state.oklaGallery)history.back()}
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}
 }
 window.addEventListener('popstate',function(){if(box&&!box.hidden){pushed=false;hide(false)}});

 /* which picture the main image shows now (Shoptet swaps it when a thumbnail is chosen) */
 function currentIndex(){
  var main=document.querySelector('#content .p-detail a.p-main-image[href]');
  if(!main)return 0;
  var k=key(main.href),l=pictures();
  for(var i=0;i<l.length;i++)if(key(l[i].src)===k)return i;
  return 0;
 }

 /* a click (or tap) on the main picture opens this viewer; Shoptet's lightbox and zoom handlers do not get it */
 document.addEventListener('click',function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(t.closest('.okla-pnav'))return;
  var hit=t.closest('#content .p-detail .p-image, #content .p-detail a.cbox-gal');
  if(!hit||(box&&box.contains(t)))return;
  /* the tap that ended a swipe on the main picture opens nothing */
  if(Date.now()-swipedAt<450&&hit.matches('.p-image')){e.preventDefault();e.stopImmediatePropagation();return}
  var i=hit.matches('a.cbox-gal')?(function(){var k=key(hit.href),l=pictures();for(var j=0;j<l.length;j++)if(key(l[j].src)===k)return j;return 0})():(mgTrack&&t.closest('.okla-mg')?mgIndex():currentIndex());
  if(show(i)){e.preventDefault();e.stopImmediatePropagation();}
 },true);

 /* Phones: arrows at the sides of the main picture, always shown, and swiping on it go to the previous / next picture.
    They step through Shoptet's own thumbnails (a click on one), so the main picture, its link and the framed
    thumbnail stay Shoptet's; from the last picture they go round to the first. Only with two or more pictures; hidden
    on PC (okla_gallery.css). A tap on the picture still opens the viewer above. */
 var swipedAt=0;
 function thumbLinks(){return [].slice.call(document.querySelectorAll('#content .p-detail a.p-thumbnail[href]'))}
 function step(d){
  var t=thumbLinks();if(t.length<2)return;
  var i=-1;for(var j=0;j<t.length;j++)if(t[j].classList.contains('highlighted')){i=j;break}
  if(i<0){var k=key((document.querySelector('#content .p-detail a.p-main-image[href]')||{}).href||'');for(j=0;j<t.length;j++)if(key(t[j].href)===k){i=j;break}}
  if(i<0)i=0;
  t[(i+d+t.length)%t.length].click();
 }
 /* Phones: the main picture becomes a native, momentum-scrolled strip of all the pictures that snaps to each one
    (no picture is loaded mid-swipe, so it never stutters). Shoptet's main picture stays in the page, hidden, and is
    kept in step (its thumbnail is clicked once the strip settles), so the thumbnails, the viewer and variants still work. */
 var PHONE=window.matchMedia?window.matchMedia('(max-width:767px)'):null,mgTrack=null,mgCur=0,mgSync=false;
 function mgIndex(){return mgTrack?Math.round(mgTrack.scrollLeft/Math.max(1,mgTrack.clientWidth)):0}
 function mgGo(i,smooth){if(!mgTrack)return;var n=mgTrack.children.length;i=(i+n)%n;mgTrack.scrollTo({left:i*mgTrack.clientWidth,behavior:smooth?'smooth':'auto'})}
 function buildStrip(pi){
  if(mgTrack&&pi.contains(mgTrack))return true;
  var t=thumbLinks();if(t.length<2)return false;
  var box=el('div','okla-mg'),track=el('div','okla-mg__track'),alt=altText(),start=0;
  t.forEach(function(a,i){
   if(a.classList.contains('highlighted'))start=i;
   var s=el('div','okla-mg__slide'),im=el('img');im.src=a.href;im.alt=i?'':alt;im.draggable=false;im.decoding='async';
   /* the product's own photo first and foremost (search engines and the browser alike); the other views later */
   if(i){im.loading='lazy';im.setAttribute('fetchpriority','low')}else{im.loading='eager';im.setAttribute('fetchpriority','high')}
   s.appendChild(im);track.appendChild(s);
  });
  box.appendChild(track);pi.insertBefore(box,pi.firstChild);
  mgTrack=track;document.documentElement.classList.add('okla-mg-on');
  mgCur=start;if(start)requestAnimationFrame(function(){mgGo(start,false)});
  var timer=0;
  track.addEventListener('scroll',function(){
   clearTimeout(timer);
   timer=setTimeout(function(){
    var i=mgIndex();mgCur=i;var tl=thumbLinks();
    if(tl[i]&&!tl[i].classList.contains('highlighted')){mgSync=true;try{tl[i].click()}finally{mgSync=false}}
   },120);
  },{passive:true});
  /* a thumbnail tapped by the shopper: the strip glides there */
  document.addEventListener('click',function(e){
   if(mgSync||!e.target.closest)return;
   var a=e.target.closest('#content .p-detail a.p-thumbnail');if(!a)return;
   var i=thumbLinks().indexOf(a);if(i>=0)mgGo(i,true);
  },true);
  return true;
 }
 function inlineNav(){
  var pi=document.querySelector('#content .p-detail .p-image');
  if(!pi||pi.querySelector('.okla-pnav')||thumbLinks().length<2)return;
  var strip=!!(PHONE&&PHONE.matches&&buildStrip(pi));
  [['prev','Předchozí obrázek','m14.5 6-6 6 6 6',-1],['next','Další obrázek','m9.5 6 6 6-6 6',1]].forEach(function(b){
   var btn=el('button','okla-pnav okla-pnav--'+b[0]);btn.type='button';btn.setAttribute('aria-label',b[1]);
   btn.appendChild(icon(b[2]));
   btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(strip)mgGo(mgIndex()+b[3],true);else slide(pi,b[3])});
   pi.appendChild(btn);
  });
  if(strip)return;
  /* smooth swipe: the picture follows the finger, the next (or previous) one comes in beside it; let go past a quarter
     of the width (or with a quick flick) and it slides the rest of the way by itself, otherwise it springs back.
     Up/down movement stays the page's scroll. */
  var x0=null,y0=0,t0=0,dx=0,mode=0,g=null;
  pi.addEventListener('touchstart',function(e){
   if(busy||e.touches.length!==1||e.target.closest('.okla-pnav')){x0=null;return}
   x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();dx=0;mode=0;
  },{passive:true});
  pi.addEventListener('touchmove',function(e){
   if(x0===null)return;var t=e.touches[0],mx=t.clientX-x0,my=t.clientY-y0;
   if(!mode){if(Math.abs(mx)<8&&Math.abs(my)<8)return;mode=Math.abs(mx)>Math.abs(my)?1:2}
   if(mode!==1)return;
   if(e.cancelable)e.preventDefault();
   dx=mx;var d=dx<0?1:-1;
   if(!g||g.d!==d){if(g)g.drop();g=ghost(pi,d)}
   if(!g){x0=null;return}
   g.move(dx);
  },{passive:false});
  function end(){
   if(x0===null)return;x0=null;
   if(mode!==1||!g)return;
   swipedAt=Date.now();
   var w=g.w,fast=Math.abs(dx)>30&&Math.abs(dx)/Math.max(1,Date.now()-t0)>0.5;
   if(Math.abs(dx)>w*0.25||fast)g.finish();else g.back();
   g=null;
  }
  pi.addEventListener('touchend',end,{passive:true});
  pi.addEventListener('touchcancel',end,{passive:true});
 }
 /* the main picture and a copy of the neighbouring one, moved together */
 var busy=false,EASE='transform .3s cubic-bezier(.2,.7,.25,1)';
 function mainImg(pi){return pi.querySelector('a.p-main-image img')||pi.querySelector('img:not(.okla-pghost)')}
 function neighbour(d){
  var t=thumbLinks();if(t.length<2)return null;
  var i=-1;for(var j=0;j<t.length;j++)if(t[j].classList.contains('highlighted')){i=j;break}
  if(i<0){var k=key((document.querySelector('#content .p-detail a.p-main-image[href]')||{}).href||'');for(j=0;j<t.length;j++)if(key(t[j].href)===k){i=j;break}}
  if(i<0)i=0;
  return t[(i+d+t.length)%t.length];
 }
 function ghost(pi,d){
  var im=mainImg(pi),nb=neighbour(d);if(!im||!nb)return null;
  var w=pi.clientWidth||im.offsetWidth;
  var gh=el('img','okla-pghost');gh.alt='';gh.src=nb.href;gh.draggable=false;
  gh.style.cssText='position:absolute;z-index:2;pointer-events:none;object-fit:contain;margin:0;max-width:none;max-height:none;'+
   'left:'+im.offsetLeft+'px;top:'+im.offsetTop+'px;width:'+im.offsetWidth+'px;height:'+im.offsetHeight+'px;background:transparent';
  pi.appendChild(gh);
  var off=d*w;
  function set(x,anim){
   im.style.transition=gh.style.transition=anim?EASE:'none';
   im.style.transform='translate3d('+x+'px,0,0)';gh.style.transform='translate3d('+(x+off)+'px,0,0)';
  }
  function clean(){im.style.transition='';im.style.transform='';gh.remove();busy=false}
  set(0,false);
  return {d:d,w:w,
   move:function(x){set(x,false)},
   drop:function(){im.style.transition='';im.style.transform='';gh.remove()},
   back:function(){busy=true;set(0,true);setTimeout(clean,320)},
   finish:function(){
    busy=true;set(-off,true);
    setTimeout(function(){
     /* the new picture is in place: let Shoptet switch the main picture (same file, already loaded), then drop the copy */
     im.style.transition='none';im.style.visibility='hidden';
     nb.click();
     var cur=mainImg(pi),done=false;
     function swap(){if(done)return;done=true;cur.style.transition='none';cur.style.transform='';cur.style.visibility='';if(cur!==im){im.style.transform='';im.style.visibility=''}
      requestAnimationFrame(function(){cur.style.transition='';gh.remove();busy=false})}
     if(cur.complete&&cur.naturalWidth&&key(cur.currentSrc||cur.src)===key(nb.href))swap();
     else{cur.addEventListener('load',swap,{once:true});setTimeout(swap,600)}
    },310);
   }};
 }
 function slide(pi,d){
  if(busy)return;
  var g=ghost(pi,d);if(!g){step(d);return}
  requestAnimationFrame(function(){g.finish()});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inlineNav,{once:true});else inlineNav();
 window.addEventListener('load',inlineNav);
})();
