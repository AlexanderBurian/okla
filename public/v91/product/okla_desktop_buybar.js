/* Okla – desktop product page (>=992px):
   - buy bar at the top of the window, in the sticky header's place (as on the big shops), once the page's own buy
     button has scrolled away: picture, name, stars, stock, price and the green "Do košíku" (it clicks Shoptet's own
     button, so the cart, quantity and drawer work as usual). Sold-out products get "Hlídat dostupnost", which opens
     Shoptet's watchdog. The bar's content has the width of the header's content.
   - the product gallery stays in view while the right-hand column is scrolled (CSS), when it fits the window. */
(function(){
 'use strict';
 if(window.__oklaDesktopBuyBarV1)return;window.__oklaDesktopBuyBarV1=true;
 var DESKTOP=matchMedia('(min-width:992px)');
 var NS='http://www.w3.org/2000/svg',root=document.documentElement;
 function q(s,r){return (r||document).querySelector(s)}
 /* "Hlídat dostupnost": Shoptet's own watchdog dialog with "bude na skladě" already ticked. The page's link is no longer
    a.link-icon.watchdog (okla_detail.js makes it the "HLÍDAT" action), so the button used to find nothing and did
    nothing; it now uses that action, else Shoptet's own link, else the product's watchdog address. */
 function openWatch(){
  var a=q('.p-info-wrapper a.okla-product-action--watch')||q('.p-info-wrapper a.link-icon.watchdog')||q('#content a[href$=":hlidat-cenu/"]');
  var href=a?a.getAttribute('href'):location.pathname.replace(/\/?$/,'')+':hlidat-cenu/';
  if(!(window.shoptet&&shoptet.modal&&window.jQuery)){location.href=href;return}
  /* ticked once the dialog has settled: Shoptet sets up the form's boxes about 50 ms after the dialog shows (a box
     ticked sooner was cleared again); left alone if the customer has touched it */
  var n=0,seen=null,touched=false;
  (function tick(){var i=q('#colorbox input[name="onStock"]');
   if(i&&i!==seen){seen=i;n=0;i.addEventListener('click',function(e){if(e.isTrusted)touched=true});}
   if(i&&n>=4){if(!touched&&!i.checked)i.click();return}
   if(++n<60)setTimeout(tick,100)})();
  if(a&&!a.classList.contains('watchdog')){a.click();return}
  var h=document.createElement('a');h.className='link-icon watchdog';h.href=href;h.hidden=true;document.body.appendChild(h);h.click();setTimeout(function(){h.remove()},0);
 }
 /* the phone's bottom buy bar (okla_mobile_shell.js) opens the same dialog */
 window.oklaOpenWatch=openWatch;
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function icon(d){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');var p=document.createElementNS(NS,'path');p.setAttribute('d',d);s.appendChild(p);return s}
 /* the shop's one cart pictogram (the product cards' --okla-card-btn-cart), filled in the button's text colour */
 function cartIcon(){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class','okla-ico-cart');s.setAttribute('data-okla-nogrid','');[['path',{d:'M1.75 3.6c0-.55.45-1 1-1h1.9c.78 0 1.45.54 1.62 1.3l.28 1.3h14.08c.98 0 1.7.93 1.45 1.88l-1.66 6.35a2.3 2.3 0 0 1-2.22 1.72H8.38l.27 1.25h9.6a1 1 0 1 1 0 2H7.85c-.47 0-.88-.33-.98-.79L4.4 4.6H2.75c-.55 0-1-.45-1-1Z'}],['circle',{cx:'9.1',cy:'20.2',r:'1.75'}],['circle',{cx:'17.4',cy:'20.2',r:'1.75'}]].forEach(function(d){var n=document.createElementNS(NS,d[0]);for(var k in d[1])n.setAttribute(k,d[1][k]);n.style.setProperty('fill','currentColor','important');n.style.setProperty('stroke','none','important');s.appendChild(n)});return s}
 var BELL='M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 1.8H4.2z M10 21a2.2 2.2 0 0 0 4 0';
 var bar,inner,btn,priceEl,stockEl,native,shown=false;
 function text(n){return n?(n.textContent||'').replace(/\s+/g,' ').trim():''}
 function rating(){
  var avg=text(q('#ratingTab .rate-average'));
  var cnt=text(q('#ratingTab .stars-label span'));
  var v=parseFloat(avg.replace(',','.'));
  return v>0?{v:v,label:avg,count:cnt}:null;
 }
 function starsNode(v){
  var w=el('span','okla-dbb__stars');w.setAttribute('aria-hidden','true');
  for(var i=1;i<=5;i++){var s=el('span','okla-dbb__star'+(v>=i-.25?' is-on':''));w.appendChild(s)}
  return w;
 }
 /* the tab's name as the page shows it, without its pictogram; "Značka Flipper Devices" short as "Značka" */
 function tabLabel(a){return text(a).replace(/^[^0-9A-Za-zÀ-ž]+/,'').replace(/^(Značka)\s.+$/,'$1')}
 function tabsNav(){
  var links=[].slice.call(document.querySelectorAll('#p-detail-tabs > li > a.shp-tab-link')).filter(function(a){var li=a.parentNode;return a.getAttribute('href')&&a.getAttribute('href').charAt(0)==='#'&&!li.hidden&&getComputedStyle(li).display!=='none'&&tabLabel(a)});
  var seen={};links=links.filter(function(a){var t=tabLabel(a).toLowerCase();if(seen[t])return false;seen[t]=1;return true});
  if(!links.length)return null;
  var nav=el('nav','okla-dbb__tabs');nav.setAttribute('aria-label','Části stránky produktu');
  var wrap=q('.p-detail-tabs-wrapper')||q('#p-detail-tabs');
  links.forEach(function(a){
   var t=el('a','okla-dbb__tab',tabLabel(a));t.href=a.getAttribute('href');
   t.addEventListener('click',function(e){
    e.preventDefault();
    try{a.click()}catch(x){}
    nav.querySelectorAll('.okla-dbb__tab').forEach(function(n){n.classList.toggle('is-active',n===t)});
    /* PC sections (okla_detail_tabs.js): the click itself scrolls to the section */
    if(wrap&&!wrap.classList.contains('okla-psecs'))wrap.scrollIntoView({behavior:'smooth',block:'start'});
   });
   nav.appendChild(t);
  });
  /* the tab open on the page is marked in the bar too */
  function mark(){var on=q('#p-detail-tabs > li.active > a');var h=on&&on.getAttribute('href');nav.querySelectorAll('.okla-dbb__tab').forEach(function(n){n.classList.toggle('is-active',!!h&&n.getAttribute('href')===h)})}
  mark();var ul=q('#p-detail-tabs');if(ul&&window.MutationObserver)new MutationObserver(mark).observe(ul,{subtree:true,attributes:true,attributeFilter:['class']});
  return nav;
 }
 /* tabs that do not fit whole are left out (from the end), never cut in the middle of a word */
 function fitTabs(){
  var nav=bar&&q('.okla-dbb__tabs',bar);if(!nav)return;
  var ts=[].slice.call(nav.children);ts.forEach(function(t){t.hidden=false});
  for(var i=ts.length-1;i>0&&nav.scrollWidth>nav.clientWidth+1;i--)ts[i].hidden=true;
 }
 function build(){
  native=q('#product-detail-form .add-to-cart button.add-to-cart-button')||q('.p-detail .add-to-cart button.add-to-cart-button');
  var h1=q('#content .p-detail h1')||q('#content h1');
  if(!native||!h1)return false;
  bar=el('div','okla-dbb');bar.setAttribute('role','region');bar.setAttribute('aria-label','Rychlý nákup');bar.hidden=true;
  inner=el('div','okla-dbb__inner');
  var img=q('.p-detail .p-main-image img')||q('.p-detail .p-image img');
  var pic=el('a','okla-dbb__pic');pic.href='#';pic.setAttribute('aria-label','Zpět nahoru');
  pic.addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
  if(img){var im=el('img');im.src=img.currentSrc||img.src;im.alt='';pic.appendChild(im)}
  var info=el('div','okla-dbb__info');
  info.appendChild(el('strong','okla-dbb__name',text(h1)));
  var meta=el('div','okla-dbb__meta');
  var r=rating();
  if(r){meta.appendChild(starsNode(r.v));meta.appendChild(el('span','okla-dbb__rating',r.label+(r.count?' · '+r.count:'')))}
  stockEl=el('span','okla-dbb__stock');meta.appendChild(stockEl);
  info.appendChild(meta);
  priceEl=el('div','okla-dbb__price');
  btn=el('button','okla-dbb__btn');btn.type='button';
  btn.addEventListener('click',function(){
   if(btn.classList.contains('is-watch')){openWatch();return}
   if(!native.disabled)native.click();
  });
  /* Alza's bar: the product page's own tabs on the left (Popis, Parametry, Hodnocení, ...), each opening its tab and
     scrolling to it; the product, its price and the button on the right */
  var tabs=tabsNav();
  inner.append(tabs||el('span','okla-dbb__spacer'),pic,info,priceEl,btn);bar.appendChild(inner);document.body.appendChild(bar);
  sync();
  var src=q('#product-detail-form .p-final-price-wrapper .price-final')||q('.p-info-wrapper .price-final');
  if(src)new MutationObserver(sync).observe(src,{childList:true,characterData:true,subtree:true});
  new MutationObserver(sync).observe(native,{attributes:true,attributeFilter:['disabled','class']});
  return true;
 }
 function sync(){
  var src=q('#product-detail-form .p-final-price-wrapper .price-final')||q('.p-info-wrapper .price-final');
  priceEl.textContent=text(src);
  var avail=q('#product-detail-form .availability-value')||q('.p-info-wrapper .availability-value');
  var label=text(avail&&(q('.availability-label',avail)||avail));
  var out=native.disabled||/nedostupn|vyprodán|není skladem/i.test(label);
  stockEl.textContent=label;stockEl.classList.toggle('is-out',out);stockEl.classList.toggle('is-in',!out&&/skladem/i.test(label));
  btn.replaceChildren();btn.classList.toggle('is-watch',out);
  if(out){btn.append(icon(BELL),el('span',null,'Hlídat dostupnost'))}else{btn.append(cartIcon(),el('span',null,'Do košíku'))}
 }
 function place(){
  var c=q('#header .header-top .container')||q('#header .container')||q('#content-wrapper');
  if(!c)return;var rc=c.getBoundingClientRect();
  inner.style.width=Math.round(rc.width)+'px';inner.style.marginLeft=Math.round(rc.left)+'px';
 }
 function show(on){
  on=on&&DESKTOP.matches;
  if(on===shown)return;shown=on;
  if(on){place();bar.hidden=false;void bar.offsetWidth;fitTabs();bar.classList.add('is-on');root.classList.add('okla-dbb-on')}
  else{bar.classList.remove('is-on');root.classList.remove('okla-dbb-on');bar.hidden=true}
 }
 function start(){
  if(!document.body||!document.body.classList.contains('type-detail'))return;
  var tries=0;
  (function wait(){
   if(build()){
    /* the bar slides down from the top (in the sticky header's place) once the page's own "Přidat do košíku" has
       scrolled away under it, and goes again when it comes back */
    root.classList.add('okla-dbb-ready');
    var ticking=false;
    /* On the product page the buy bar takes the sticky header's place: the moment the header would ride along
       (html.okla-desktop-sticky, okla_desktop_sticky.js) the bar is there instead, in the same frame, so there is
       no empty moment between them. */
    var sync=function(){ticking=false;var r=native.getBoundingClientRect();show(root.classList.contains('okla-desktop-sticky')||(r.width>0&&r.bottom<70*(window.__oklaDZ||1)))};
    /* only the sticky header's own class matters here: other class changes on <html> (several per scroll on phones)
       no longer measure the page */
    var lastSticky=root.classList.contains('okla-desktop-sticky');
    new MutationObserver(function(){var st=root.classList.contains('okla-desktop-sticky');if(st!==lastSticky){lastSticky=st;sync()}}).observe(root,{attributes:true,attributeFilter:['class']});
    addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(sync)}},{passive:true});
    sync();
    addEventListener('resize',function(){if(shown){place();fitTabs()}});
    if(DESKTOP.addEventListener)DESKTOP.addEventListener('change',function(){if(!DESKTOP.matches)show(false)});
   }else if(++tries<40)setTimeout(wait,250);
  })();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
