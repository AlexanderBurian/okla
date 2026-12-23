/* Okla homepage picks: the top promo block, laid out like the reference tiles. Its content is Shoptet's own banners
   (Vzhled a obsah > Bannery > Carousel): picture (the product photo, transparent background), alt, link, title,
   text and button text. The banner's text has one item per line: with two or more lines the first is the small label
   above the title and the others the description lines; a single line is the description.
   PC (980 px and wider), as on the reference: the first banner is the big wide tile on top, the others are equal tiles in rows
   of three under it, all in view at once. Phones and tablets: every banner is one card in a row that follows the finger
   (scroll snapping, dots under it), without the page itself scrolling sideways.
   Styles: okla_home_banners.css. */
(function(){
 'use strict';
 if(window.__oklaHomePicksV1)return;
 window.__oklaHomePicksV1=true;

 var PHONE='(max-width:979px)';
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
    label:lines.length>1?lines[0]:'',desc:lines.length>1?lines.slice(1):lines,cta:link?link.textContent.trim():''};
  }).filter(Boolean);
 }

 /* a banner picture Shoptet still keeps in data-src (every banner after the first) gets its address at once:
    on phones all cards are in view or one swipe away */
 function reveal(img){var src=img&&img.getAttribute('data-src');if(src){img.setAttribute('src',src);img.removeAttribute('data-src')}}

 function card(b,n,wide){
  var a=el('a','okla-pick '+(wide?'okla-pick--wide':'okla-pick--'+n));
  a.href=b.href;if(b.promo)a.setAttribute('data-ec-promo-id',b.promo);
  a.appendChild(el('span','okla-pick__art'));
  var img=b.img;reveal(img);
  img.removeAttribute('width');img.removeAttribute('height');img.removeAttribute('fetchpriority');
  img.className='okla-pick__photo';
  /* Shoptet's script marks every banner after the first loading="lazy", so on phones its photo was fetched only once the
     card was swiped to; and an async-decoded photo may be drawn later than the rest of its card */
  img.loading='eager';img.setAttribute('decoding','sync');img.alt=img.alt||'';
  a.appendChild(img);
  var copy=el('span','okla-pick__copy');
  if(b.label)copy.appendChild(el('span','okla-pick__label',b.label));
  copy.appendChild(el('strong','okla-pick__title',b.title));
  if(b.desc.length){var d=el('span','okla-pick__desc');b.desc.forEach(function(line,i){if(i)d.appendChild(document.createElement('br'));d.appendChild(document.createTextNode(line))});copy.appendChild(d)}
  if(b.cta)copy.appendChild(el('span','okla-pick__cta',b.cta));
  a.appendChild(copy);
  return a;
 }

 function build(banners){
  var root=el('section','okla-picks'),track=el('div','okla-picks__track');
  root.setAttribute('aria-label','Tipy z nabídky Okla.cz');
  banners.forEach(function(b,i){track.appendChild(i===0&&banners.length>1?card(b,0,true):card(b,(banners.length>1?i-1:i)%3+1,false))});
  root.appendChild(track);
  root.appendChild(el('div','okla-picks__dots'));
  return root;
 }

 /* phones and tablets: dots under the row; the dot follows the card nearest the row's left edge */
 function wire(root){
  var track=root.querySelector('.okla-picks__track'),dotsBox=root.querySelector('.okla-picks__dots');
  var cards=[].slice.call(root.querySelectorAll('.okla-pick'));
  var mq=window.matchMedia?window.matchMedia(PHONE):{matches:false,addListener:function(){}};
  var cur=0,dots=[];
  function phone(){return mq.matches}
  function mark(){dots.forEach(function(d,k){d.setAttribute('aria-current',k===cur?'true':'false')})}
  function go(k){cur=(k+cards.length)%cards.length;track.scrollTo({left:cards[cur].offsetLeft-track.offsetLeft-track.clientLeft,behavior:'smooth'});mark()}
  function makeDots(){
   dotsBox.replaceChildren();dots=[];
   var n=phone()?cards.length:0;dotsBox.hidden=n<2;
   for(var i=0;i<n;i++)(function(k){
    var d=el('button');d.type='button';d.setAttribute('aria-label','Tip '+(k+1));
    d.addEventListener('click',function(){go(k)});
    d.addEventListener('keydown',function(e){
     var t=e.key==='ArrowLeft'?k-1:e.key==='ArrowRight'?k+1:e.key==='Home'?0:e.key==='End'?n-1:null;
     if(t===null)return;e.preventDefault();t=(t+n)%n;go(t);dots[t].focus();
    });
    dotsBox.appendChild(d);dots.push(d);
   })(i);
   mark();
  }
  var tick=0;
  track.addEventListener('scroll',function(){
   if(!phone()||tick)return;
   tick=requestAnimationFrame(function(){
    tick=0;var x=track.scrollLeft,best=0,dist=1e9;
    cards.forEach(function(c,k){var d=Math.abs(c.offsetLeft-track.offsetLeft-x);if(d<dist){dist=d;best=k}});
    if(track.scrollLeft+track.clientWidth>=track.scrollWidth-2)best=cards.length-1;
    if(best!==cur){cur=best;mark()}
   });
  },{passive:true});
  function mode(){cur=0;track.scrollLeft=0;makeDots()}
  if(mq.addEventListener)mq.addEventListener('change',mode);else mq.addListener(mode);
  mode();
 }

 function buildBlock(){
  var carousel=document.querySelector('.banners-row #carousel');
  if(!carousel||carousel.querySelector('.okla-picks'))return;
  var inner=carousel.querySelector('.carousel-inner');
  if(!inner)return;
  var banners=readBanners(inner);
  if(!banners.length)return;
  var root=build(banners);
  inner.replaceChildren(root);
  // Shoptet's Bootstrap carousel would keep cycling the old .item slides and throw; stop it so it cannot slide into the new markup.
  if(window.jQuery&&window.jQuery.fn&&window.jQuery.fn.carousel)window.jQuery(carousel).carousel('pause');
  carousel.removeAttribute('data-ride');
  carousel.classList.remove('carousel','slide');
  var row=carousel.closest('.banners-row');if(row)row.classList.add('okla-picks-row');
  wire(root);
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

 function run(){
  if(!document.body||!document.body.classList.contains('type-index'))return;
  buildBlock();
  placeCategories();
 }

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});
 else run();
 window.addEventListener('load',run);
})();
