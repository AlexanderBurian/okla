/* Okla – account navigation: on mobile the sidebar becomes a menu button that
   opens a right-side drawer (same behaviour as the category menu). The existing
   V125 nav (icons, active item, logout confirmation) is moved into the drawer,
   so nothing is duplicated and all styling is reused. Desktop is untouched here
   (CSS handles the larger, centered layout). */
(function(){
 'use strict';
 if(window.__oklaAccountNavV1)return;
 window.__oklaAccountNavV1=true;

 var BURGER='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
 var CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
 var CLOSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

 var overlay,panel,body,trigger,placeholder;

 function buildOverlay(){
  overlay=document.createElement('div');
  overlay.id='okla-acc-pop';
  overlay.innerHTML='<div class="okla-acc-pop__panel" role="dialog" aria-modal="true" aria-label="Zákaznické centrum">'+
    '<div class="okla-acc-pop__head"><span>Zákaznické centrum</span>'+
    '<button type="button" class="okla-acc-pop__close" aria-label="Zavřít">'+CLOSE+'</button></div>'+
    '<div class="okla-acc-pop__body"></div></div>';
  (document.body||document.documentElement).appendChild(overlay);
  panel=overlay.querySelector('.okla-acc-pop__panel');
  body=overlay.querySelector('.okla-acc-pop__body');
  overlay.addEventListener('click',function(e){if(e.target===overlay)close()});
  overlay.querySelector('.okla-acc-pop__close').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen())close()});
  /* A plain navigation link closes the drawer; logout opens its own dialog. */
  overlay.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('.okla-acc-nav__link');
   if(a&&!a.classList.contains('is-logout'))close();
  });
 }

 function isOpen(){return overlay&&overlay.classList.contains('is-open')}

 function open(){
  var nav=document.querySelector('.okla-acc-nav');
  if(!nav||!overlay)return;
  if(!placeholder){placeholder=document.createComment('okla-acc-nav-home')}
  if(!placeholder.parentNode&&nav.parentNode)nav.parentNode.insertBefore(placeholder,nav);
  body.appendChild(nav);
  nav.classList.remove('is-mobile-open');
  overlay.classList.add('is-open');
  document.body.classList.add('okla-acc-pop-open');
  if(trigger)trigger.setAttribute('aria-expanded','true');
 }
 function close(){
  if(!overlay)return;
  overlay.classList.remove('is-open');
  document.body.classList.remove('okla-acc-pop-open');
  if(trigger)trigger.setAttribute('aria-expanded','false');
  /* Return the nav to its home so desktop keeps working. */
  var nav=body&&body.querySelector('.okla-acc-nav');
  if(nav&&placeholder&&placeholder.parentNode)placeholder.parentNode.insertBefore(nav,placeholder);
 }

 function buildTrigger(){
  var nav=document.querySelector('.okla-acc-nav');
  var main=document.querySelector('.okla-acc-shell__main')||document.getElementById('content');
  if(!nav||!main)return false;
  if(document.getElementById('okla-acc-trigger'))return true;
  trigger=document.createElement('button');
  trigger.type='button';trigger.id='okla-acc-trigger';trigger.className='okla-acc-trigger';
  trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  trigger.innerHTML='<span class="okla-acc-trigger__ic">'+BURGER+'</span>'+
    '<span class="okla-acc-trigger__label">Zákaznické centrum</span>'+
    '<span class="okla-acc-trigger__chev">'+CHEV+'</span>';
  main.insertBefore(trigger,main.firstChild);
  trigger.addEventListener('click',function(){isOpen()?close():open()});
  return true;
 }

 var mq=window.matchMedia('(max-width:767px)');
 function onBreakpoint(){ if(!mq.matches&&isOpen())close(); }

 function run(){
  if(!document.querySelector('.okla-acc-nav'))return false;
  if(!overlay)buildOverlay();
  buildTrigger();
  return true;
 }
 function start(){
  if(run())return;
  if(!window.MutationObserver)return;
  var tries=0;
  var mo=new MutationObserver(function(){if(run()||++tries>40)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect()},10000);
 }
 if(mq.addEventListener)mq.addEventListener('change',onBreakpoint);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
 else start();
})();

/* 2026-12-12: the client centre on PC has no shop header (okla_account_standalone.css), so its own top row carries the
   Okla.cz logo and "Zpět do obchodu", and two small links sit at the bottom. The space for both is already kept by the
   page's padding, so adding them moves nothing. */
(function(){
 'use strict';
 var K=/(^|\s)in-(klient|objednavky|platby|osobni-udaje|danove-doklady|zalohove-faktury|dobropisy|dodaci-listy|doklady|slevy|hodnoceni|diskuze|muj-ucet|zmena-hesla)(\s|$)/;
 function add(){
  var b=document.body,w=document.getElementById('content-wrapper');
  if(!b||!w)return false;
  if(!K.test(b.className)||w.querySelector('.okla-acc-top'))return true;
  var src='',l=document.querySelector('#header .site-name img, #header .logo img, #header a[href="/"] img, .okla-auth-top img');
  if(l)src=l.currentSrc||l.src;
  var top=document.createElement('div');top.className='okla-acc-top';
  top.innerHTML=(src?'<a class="okla-acc-top__logo" href="/" aria-label="Okla.cz"><img alt="Okla.cz" src="'+src.replace(/"/g,'&quot;')+'"></a>':'<a class="okla-acc-top__logo" href="/">Okla.cz</a>')+
   '<a class="okla-acc-top__back" href="/">Zpět do obchodu</a>';
  w.insertBefore(top,w.firstChild);
  var foot=document.createElement('div');foot.className='okla-acc-foot';
  foot.innerHTML='<a href="/obchodni-podminky/">Obchodní podmínky</a><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a>';
  w.appendChild(foot);
  return true;
 }
 if(!add())document.addEventListener('DOMContentLoaded',add);
})();
