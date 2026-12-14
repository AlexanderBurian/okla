/* Okla homepage hero: the slides are Shoptet's own banners (Vzhled a obsah > Bannery > Carousel: picture, alt, link,
   title, text, button text). This script only lays them out - each banner becomes one slide with the same darkening,
   text block, blue button and the gift on the right. The banner's text has one item per line: the bold line, the
   short line beside it, the small print. The first visible banner shows; any further ones wait behind it (dots and swipe
   stay ready for them). */
(function(){
 'use strict';
 if(window.__oklaHomeBannersV1)return;
 window.__oklaHomeBannersV1=true;

 var BASE=window.__oklaAssetBase||'';

 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

 /* Shoptet's banners: <div class="item"><a href data-ec-promo-id><img alt><span class="extended-banner-texts">
    <span class="extended-banner-title"/><span class="extended-banner-text"/><span class="extended-banner-link"/></span></a></div> */
 function readBanners(inner){
  return Array.prototype.slice.call(inner.children).map(function(item){
   var a=item.querySelector('a[href]'),img=item.querySelector('img'),title=item.querySelector('.extended-banner-title');
   if(!a||!img||!title)return null;
   var text=item.querySelector('.extended-banner-text'),link=item.querySelector('.extended-banner-link');
   var lines=(text?text.textContent:'').split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean);
   return {img:img,href:a.getAttribute('href')||'/',promo:a.getAttribute('data-ec-promo-id'),title:title.textContent.trim(),
    strong:lines[0]||'',when:lines[1]||'',fine:lines.slice(2).join(' '),cta:link?link.textContent.trim():''};
  }).filter(Boolean);
 }

 /* a banner picture Shoptet still keeps in data-src (every banner after the first) gets its address when its slide shows */
 function reveal(img){var src=img&&img.getAttribute('data-src');if(src){img.setAttribute('src',src);img.removeAttribute('data-src')}}

 function slide(b,i){
  var active=(i===0),s=el('article','okla-hero__slide okla-hero__slide--storewide'+(active?' is-active':''));
  s.id='okla-hero-slide-'+(i+1);s.setAttribute('aria-hidden',active?'false':'true');
  var media=el('div','okla-hero__media');
  b.img.removeAttribute('width');b.img.removeAttribute('height');b.img.setAttribute('decoding','async');
  if(active)reveal(b.img);
  media.appendChild(b.img);s.appendChild(media);
  var gift=el('img','okla-hero__gift');gift.src=BASE+'v91/img/promo/storewide-gift.webp';gift.alt='';gift.loading=active?'eager':'lazy';gift.decoding='async';
  s.appendChild(gift);
  var box=el('div','okla-hero__text okla-hero__text--wide');
  box.appendChild(el('h2','okla-hero__title',b.title));
  if(b.strong||b.when){var lead=el('p','okla-hero__lead okla-hero__wideline');if(b.strong)lead.appendChild(el('strong','',b.strong));if(b.when)lead.appendChild(el('span','',b.when));box.appendChild(lead)}
  if(b.cta){var cta=el('a','okla-hero__cta',b.cta);cta.href=b.href;if(b.promo)cta.setAttribute('data-ec-promo-id',b.promo);box.appendChild(cta)}
  s.appendChild(box);
  if(b.fine)s.appendChild(el('p','okla-hero__fineprint',b.fine));
  return s;
 }

 function dot(i){
  var d=el('button');d.type='button';d.setAttribute('aria-label','Zobrazit banner '+(i+1));d.setAttribute('aria-controls','okla-hero-slide-'+(i+1));d.setAttribute('aria-current',i===0?'true':'false');
  return d;
 }

 function wire(wrap){
  var hero=wrap.querySelector('.okla-hero');
  var slides=Array.prototype.slice.call(hero.querySelectorAll('.okla-hero__slide'));
  var dots=Array.prototype.slice.call(wrap.querySelectorAll('.okla-hero__dots button'));
  var cur=0, timer=0, paused=false;

  // Indexes of the slides that are displayed now (a slide hidden by CSS has no offsetParent).
  function shown(){
   return slides.map(function(s,k){return k}).filter(function(k){return slides[k].offsetParent!==null});
  }
  function set(i){
   cur=i;
   reveal(slides[cur].querySelector('.okla-hero__media img'));
   slides.forEach(function(s,k){
    s.classList.toggle('is-active',k===cur);
    s.setAttribute('aria-hidden',k===cur?'false':'true');
   });
   dots.forEach(function(d,k){d.setAttribute('aria-current',k===cur?'true':'false')});
  }
  function step(d){
   var list=shown();
   if(!list.length)return;
   var p=list.indexOf(cur);
   p=(p<0)?0:(p+d+list.length)%list.length;
   set(list[p]);
  }
  /* Autoplay is off: the banner only changes when the visitor uses the dots or swipes. */
  function restart(){
   clearInterval(timer);
  }

  dots.forEach(function(d,k){
   d.addEventListener('click',function(){ set(k); restart(); });
   d.addEventListener('keydown',function(event){
    var target=k;
    if(event.key==='ArrowLeft')target=(k-1+dots.length)%dots.length;
    else if(event.key==='ArrowRight')target=(k+1)%dots.length;
    else if(event.key==='Home')target=0;
    else if(event.key==='End')target=dots.length-1;
    else return;
    event.preventDefault();
    set(target);
    dots[target].focus();
    restart();
   });
  });
  function isPhone(){ return window.matchMedia&&window.matchMedia('(max-width:767px)').matches; }
  hero.addEventListener('mouseenter',function(){ if(!isPhone())paused=true; });
  hero.addEventListener('mouseleave',function(){ paused=false; });
  hero.addEventListener('focusin',function(){ if(!isPhone())paused=true; });
  hero.addEventListener('focusout',function(){ paused=false; });

  /* Phones: the banner follows the finger. A swipe of a fifth of its width (or a quick flick) brings the next or the
     previous banner, a shorter one springs back; a vertical move scrolls the page as usual and a tap still opens the
     banner's link. Autoplay waits while the finger is down and starts its count again afterwards. */
  (function swipe(){
   var x0=0,y0=0,t0=0,dx=0,w=1,lock='',dir=0,other=-1,moved=false,busy=false;
   var EASE='transform .3s cubic-bezier(.22,.61,.36,1)';
   function neighbour(d){var list=shown();if(list.length<2)return -1;var p=list.indexOf(cur);if(p<0)return -1;return list[(p+d+list.length)%list.length]}
   function put(k,x,anim){
    var s=slides[k];if(!s)return;reveal(s.querySelector('.okla-hero__media img'));
    s.style.setProperty('transition',anim?EASE:'none','important');
    s.style.setProperty('transform','translate3d('+x+'px,0,0)','important');
    s.style.setProperty('opacity','1','important');
    s.style.setProperty('visibility','visible','important');
   }
   function clear(k){var s=slides[k];if(!s)return;['transition','transform','opacity','visibility'].forEach(function(p){s.style.removeProperty(p)})}
   function end(){hero.classList.remove('is-swiping');busy=false;paused=false;restart()}
   hero.addEventListener('touchstart',function(e){
    /* phones: one slide only, no swiping */
    if(isPhone())return;
    if(busy||e.touches.length!==1)return;
    x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();dx=0;lock='';dir=0;other=-1;moved=false;
    w=hero.offsetWidth||1;paused=true;
   },{passive:true});
   hero.addEventListener('touchmove',function(e){
    if(busy||!isPhone()||e.touches.length!==1||lock==='y')return;
    var mx=e.touches[0].clientX-x0,my=e.touches[0].clientY-y0;
    if(!lock){
     if(Math.abs(mx)<8&&Math.abs(my)<8)return;
     lock=Math.abs(mx)>Math.abs(my)?'x':'y';
     if(lock==='y'){paused=false;return}
     hero.classList.add('is-swiping');
    }
    e.preventDefault();moved=true;
    var d=mx<0?1:-1;
    if(d!==dir){if(other>=0&&other!==cur)clear(other);dir=d;other=neighbour(d)}
    dx=other<0?mx/3:mx;
    put(cur,dx,false);
    if(other>=0&&other!==cur)put(other,dx+dir*w,false);
   },{passive:false});
   function release(){
    if(lock!=='x'){if(!busy)paused=false;return}
    lock='';busy=true;
    var fast=Math.abs(dx)>30&&Math.abs(dx)/Math.max(1,Date.now()-t0)>0.45;
    var go=other>=0&&other!==cur&&(Math.abs(dx)>w*0.2||fast);
    var from=cur,to=other;
    if(go){put(from,-dir*w,true);put(to,0,true)}
    else{put(from,0,true);if(to>=0&&to!==from)put(to,dir*w,true)}
    setTimeout(function(){
     if(go)set(to);
     clear(from);if(to>=0)clear(to);
     /* one frame without fading, so the slides do not cross-fade after the swipe */
     requestAnimationFrame(function(){requestAnimationFrame(end)});
    },310);
   }
   hero.addEventListener('touchend',release);
   hero.addEventListener('touchcancel',release);
   /* a swipe that ends on the "Kup teď" link is not a tap on it */
   hero.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  })();

  set(0);
  restart();
 }
 function buildHero(){
  var carousel=document.querySelector('.banners-row #carousel');
  if(!carousel||carousel.querySelector('.okla-hero'))return;
  var inner=carousel.querySelector('.carousel-inner');
  if(!inner)return;
  var banners=readBanners(inner);
  if(!banners.length)return;
  var wrap=el('div','okla-hero-wrap'),hero=el('div','okla-hero'),track=el('div','okla-hero__track'),dots=el('div','okla-hero__dots');
  hero.setAttribute('aria-roledescription','carousel');hero.setAttribute('aria-label','Hlavní banner');
  banners.forEach(function(b,i){track.appendChild(slide(b,i));dots.appendChild(dot(i))});
  hero.appendChild(track);wrap.appendChild(hero);wrap.appendChild(dots);
  inner.replaceChildren(wrap);
  // Shoptet's Bootstrap carousel would keep cycling the old .item slides and throw; stop it so it cannot slide into the new markup.
  if(window.jQuery&&window.jQuery.fn&&window.jQuery.fn.carousel)window.jQuery(carousel).carousel('pause');
  carousel.removeAttribute('data-ride');
  carousel.classList.remove('carousel','slide');
  wire(wrap);
 }

 // Legacy mobile code places the categories block after its dots block, and the dots after the banner. Once the Shoptet
 // carousel items are gone that chain ends up after the product groups. Put the dots and then the categories back right
 // after the banner row, where they belong; the legacy code then finds them already in place.
 function placeCategories(){
  var row=document.querySelector('.banners-row');
  if(!row)return;
  var dots=document.getElementById('okla-v61-dots');
  if(dots&&row.nextElementSibling!==dots)row.parentNode.insertBefore(dots,row.nextElementSibling);
  var cats=document.getElementById('okla-v61-categories');
  var after=dots||row;
  if(cats&&after.nextElementSibling!==cats)after.parentNode.insertBefore(cats,after.nextElementSibling);
 }

 function build(){
  if(!document.body||!document.body.classList.contains('type-index'))return;
  buildHero();
  placeCategories();
 }

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});
 else build();
 window.addEventListener('load',build);
})();
