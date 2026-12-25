/* Okla – phones: the bottom bar with the raised cart, and the Katalog / Menu panels with a fixed top
   (okla_mobile_tabbar.css). The bar and its panel (#okla-v61-drawer) are built by okla_behavior.js and the Menu content
   by okla_mobile_menu.js; this adds the bar's notched background, marks the cart, puts the Okla logo into the top of the
   Katalog panel (its title moves into the content, as in Menu) and marks the item whose panel is open. */
(function(){
 'use strict';
 if(window.__oklaMobileTabbarV1)return;window.__oklaMobileTabbarV1=true;
 var root=document.documentElement;

 function decorate(){
  var bar=document.getElementById('okla-v61-bottom');
  if(!bar)return false;
  if(!bar.querySelector('.okla-tb-bg')){
   var bg=document.createElement('span');bg.className='okla-tb-bg';bg.setAttribute('aria-hidden','true');
   bg.appendChild(document.createElement('i'));
   bar.insertBefore(bg,bar.firstChild);
  }
  var cart=bar.querySelector('.okm61-bottom-action[data-okm61-kind="cart"]');
  if(cart){
   cart.classList.add('okla-tb-cart');
   if(/^\/(kosik|objednavka)(\/|$)/.test(location.pathname)){
    cart.classList.add('is-active');
    /* the label is left alone by the text-contrast pass; its blue comes from okla_mobile_bottombar.css (so it can turn plain while a panel is open) */
    var lab=cart.querySelector('span');if(lab)lab.__oktc=1;
   }
  }
  /* "Objednávky" is the current item on the order-status page (/stav-objednavky/, served by
     /login/?zobrazit=stav-objednavky) and on the account's order list */
  var orders=bar.querySelector('.okm61-bottom-action[data-okm61-kind="orders"]');
  if(orders&&!orders.classList.contains('is-active')&&(/^\/(stav-objednavky|objednavky)(\/|$)/.test(location.pathname)||/[?&]zobrazit=stav-objednavky(&|$)/.test(location.search))){
   orders.classList.add('is-active');
   var ol=orders.querySelector('span');if(ol){ol.__oktc=1;ol.style.setProperty('color','#0646ab','important')}
  }
  root.classList.add('okla-tb-on');
  return true;
 }

 function logo(){
  var img=document.createElement('img');img.className='okla-mm-logo';
  img.src=(typeof window.oklaShopLogoUrl==="function"?window.oklaShopLogoUrl():"https://cdn.myshoptet.com/usr/www.okla.cz/user/logos/okla-logo-2026-upload.png");img.alt='Okla.cz';
  return img;
 }

 /* runs after okla_behavior.js has filled the panel (its handler is on the button itself) */
 document.addEventListener('click',function(e){
  var btn=e.target&&e.target.closest&&e.target.closest('#okla-v61-bottom .okm61-bottom-action');
  if(!btn)return;
  /* by the button's kind, not its label: the label is translated on the English, Slovak and Hungarian site */
  var kind=btn.getAttribute('data-okm61-kind');
  if(kind!=='catalog'&&kind!=='menu')return;
  var overlay=document.getElementById('okla-v61-drawer');if(!overlay)return;
  var bar=document.getElementById('okla-v61-bottom');
  [].slice.call(bar.querySelectorAll('.is-panel')).forEach(function(b){b.classList.remove('is-panel')});
  btn.classList.add('is-panel');
  if(kind==='catalog'){
   var head=overlay.querySelector('.okm61-drawer-head strong'),body=overlay.querySelector('.okm61-drawer-body');
   if(head){head.replaceChildren(logo())}
   if(body&&!body.querySelector('.okla-tb-cats-title')){
    var t=document.createElement('h2');t.className='okla-tb-cats-title';t.textContent='Všechny kategorie';
    body.insertBefore(t,body.firstChild);
   }
  }
 });
 /* the item loses its mark when the panel closes */
 function watchPanel(){
  var overlay=document.getElementById('okla-v61-drawer');
  if(!overlay||overlay.__oklaTb)return;overlay.__oklaTb=true;
  new MutationObserver(function(){
   if(overlay.classList.contains('is-open'))return;
   var bar=document.getElementById('okla-v61-bottom');
   if(bar)[].slice.call(bar.querySelectorAll('.is-panel')).forEach(function(b){b.classList.remove('is-panel')});
  }).observe(overlay,{attributes:true,attributeFilter:['class']});
 }
 document.addEventListener('click',function(){setTimeout(watchPanel,0)},true);

 /* the number of items in the cart on the round cart button (the same number as the cart badge on PC); kept up to date
    when Shoptet refreshes its header cart after "Do košíku" */
 function cartCount(){
  var bar=document.getElementById('okla-v61-bottom'),cart=bar&&bar.querySelector('.okla-tb-cart');
  if(!cart)return false;
  var badge=cart.querySelector('.okla-tb-count');
  if(!badge){badge=document.createElement('b');badge.className='okla-tb-count';badge.setAttribute('aria-hidden','true');badge.__oktc=1;cart.appendChild(badge)}
  function read(){
   var i=document.querySelector('#header a.cart-count [data-testid="headerCartCount"]')||document.querySelector('#header a.cart-count i');
   var n=parseInt(((i&&i.textContent)||'').replace(/\D+/g,''),10)||0;
   /* only a real change is written (see okla_bb_nav.js updateBadge: the two counts kept rewriting each other) */
   var t=n>99?'99+':String(n),lb=n?'Košík, '+n+' ks':'Košík';
   if(badge.textContent!==t)badge.textContent=t;if(badge.hidden!==!n)badge.hidden=!n;
   if(cart.getAttribute('aria-label')!==lb)cart.setAttribute('aria-label',lb);
  }
  read();
  var head=document.getElementById('header'),queued=false;
  if(head&&window.MutationObserver)new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;read()})}).observe(head,{childList:true,subtree:true,characterData:true});
  return true;
 }

 /* While the Katalog / Menu panel or the phone search is open, the page underneath is pinned where it is (iPhones
    ignore overflow:hidden on the page and would scroll it, or bounce it into view); on closing it is put back exactly
    where it was. The same while the AI chat is open full-screen on a phone (html.okla-ai-open, set by the widget). */
 var pinnedY=null;
 function pinned(){return document.body&&(document.body.classList.contains('okla-v61-locked')||root.classList.contains('okla-m-lock')||root.classList.contains('okla-ai-open'))}
 function pinUpdate(){
  var b=document.body;if(!b)return;
  if(pinned()&&pinnedY===null){
   pinnedY=window.scrollY||window.pageYOffset||0;
   b.style.setProperty('position','fixed','important');b.style.setProperty('top',(-pinnedY)+'px','important');
   b.style.setProperty('left','0','important');b.style.setProperty('right','0','important');b.style.setProperty('width','100%','important');
  }else if(!pinned()&&pinnedY!==null){
   var y=pinnedY;pinnedY=null;
   ['position','top','left','right','width'].forEach(function(p){b.style.removeProperty(p)});
   var se=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,y);root.style.scrollBehavior=se;
  }
 }
 if(window.MutationObserver){
  new MutationObserver(pinUpdate).observe(root,{attributes:true,attributeFilter:['class']});
  var watchBody=function(){if(document.body)new MutationObserver(pinUpdate).observe(document.body,{attributes:true,attributeFilter:['class']})};
  if(document.body)watchBody();else document.addEventListener('DOMContentLoaded',watchBody,{once:true});
 }
 /* …and while it is pinned, a finger drag never moves the whole screen: iPhones rubber-band the entire page - the
    panel's fixed top included - when a drag starts on something that cannot scroll (the panel's top, a short list)
    or pushes a list past its end. Such drags are stopped; a list that can still scroll that way scrolls as usual.
    (composedPath: the AI chat's lists are inside its shadow root.) */
 var touchY=0;
 function scrollerFor(e){
  var path=e.composedPath?e.composedPath():[];
  for(var i=0;i<path.length;i++){
   var n=path[i];if(!n||n.nodeType!==1)continue;if(n===document.body||n===root)break;
   var oy=getComputedStyle(n).overflowY;
   if((oy==='auto'||oy==='scroll')&&n.scrollHeight>n.clientHeight+1)return n;
  }
  return null;
 }
 document.addEventListener('touchstart',function(e){if(e.touches.length===1)touchY=e.touches[0].clientY},{passive:true});
 document.addEventListener('touchmove',function(e){
  if(!pinned()||e.touches.length!==1||!e.cancelable)return;
  var y=e.touches[0].clientY,dy=y-touchY,sc=scrollerFor(e);touchY=y;
  if(!dy)return;
  if(!sc||(dy>0&&sc.scrollTop<=0)||(dy<0&&sc.scrollTop+sc.clientHeight>=sc.scrollHeight-1))e.preventDefault();
 },{passive:false});

 var tries=0,countDone=false;
 function start(){var a=decorate();if(a&&!countDone)countDone=cartCount();if((!a||!countDone)&&++tries<40)setTimeout(start,250)}
 start();
 /* a page opened wide (a phone held sideways) and turned upright later: the bar is only built then */
 var phone=window.matchMedia('(max-width:767px)'),turned=function(){if(phone.matches){tries=0;start()}};
 if(phone.addEventListener)phone.addEventListener('change',turned);else if(phone.addListener)phone.addListener(turned);
})();
