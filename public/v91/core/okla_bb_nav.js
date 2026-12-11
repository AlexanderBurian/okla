/* The navbar, laid out like a big electronics store's: on PC a blue bar (the logo, a wide white search field, the account
   and the cart in white) over a row of round category buttons; on phones a blue bar of its own - the menu, the logo,
   "Přihlásit", the cart - with the search field under it and the categories as a row of round chips. The phone's bottom
   bar is gone: its two panels (the categories and the account menu) open from the menu and the account buttons here.
   Everything else (the search, the dropdowns, the account and cart panels) stays the shop's own, only restyled
   (okla_bb_nav.css). */
(function(){
 'use strict';
 if(window.__oklaBbNav)return;window.__oklaBbNav=true;
 var d=document,phone=window.matchMedia('(max-width:991px)');
 var NS='http://www.w3.org/2000/svg';
 function ico(paths,cls){
  var s=d.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');if(cls)s.setAttribute('class',cls);
  paths.forEach(function(p){var e=d.createElementNS(NS,'path');e.setAttribute('d',p);s.appendChild(e)});return s;
 }
 function el(tag,cls,text){var e=d.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 var base=window.__oklaAssetBase||'';
 /* the PC bar on white with black text and icons (an experiment): false gives the blue bar back */
 var LIGHT=true;
 if(LIGHT)d.documentElement.classList.add('okla-bb-light');
 /* the logo on the blue: the same logo, white tag and blue letters (on the white PC bar the usual blue logo) */
 function whiteLogo(){
  d.querySelectorAll('#header .site-name img,#okla-bbm .okla-bbm__logo img').forEach(function(img){
   if(img.getAttribute('data-okla-bb'))return;img.setAttribute('data-okla-bb','1');img.src=base+'v91/img/'+(LIGHT&&img.closest('#header')?'okla-logo.png':'okla-logo-white.png');
  });
 }
 /* the phone bar's buttons reuse the old bottom bar's panels (the bar itself is hidden) */
 function bottomAction(kind){
  var acts=d.querySelectorAll('#okla-v61-bottom .okm61-bottom-action');
  for(var i=0;i<acts.length;i++){var t=(acts[i].textContent||'').trim().toLowerCase();if(kind==='catalog'&&/katalog|catalog|katal/.test(t))return acts[i];if(kind==='menu'&&/^menu/.test(t))return acts[i]}
  return null;
 }
 function cartCount(){
  var src=d.querySelector('#okla-v61-bottom .okla-tb-cart')||d.querySelector('#header .cart-count');
  var m=src&&(src.textContent||'').match(/(\d+)\s*$/);return m?parseInt(m[1],10):0;
 }
 function categories(){
  var seen={},list=[];
  d.querySelectorAll('#okla-catbar .okcb-li>a[href],#navigation .menu-level-1>li>a[href]').forEach(function(a){
   var h=a.getAttribute('href'),t=(a.textContent||'').replace(/\s+/g,' ').trim();if(!h||!t||seen[h]||/^#/.test(h))return;seen[h]=1;list.push({h:h,t:t});
  });
  return list.slice(0,10);
 }
 var SEARCH=['M10.8 17.5a6.7 6.7 0 1 0 0-13.4 6.7 6.7 0 0 0 0 13.4Z','m15.8 15.8 4.9 4.9'];
 function buildPhone(){
  var header=d.getElementById('header');if(!header||d.getElementById('okla-bbm'))return;
  var bar=el('div');bar.id='okla-bbm';
  var top=el('div','okla-bbm__top');
  var menu=el('button','okla-bbm__menu');menu.type='button';menu.setAttribute('aria-label','Menu');
  menu.appendChild(ico(['M4 7h16','M4 12h16','M4 17h16']));
  menu.addEventListener('click',function(){var b=bottomAction('catalog');if(b){b.click();drawerMore()}});
  var logo=el('a','okla-bbm__logo');logo.href='/';logo.setAttribute('aria-label','Okla.cz');
  var li=d.createElement('img');li.alt='Okla.cz';li.width=96;li.height=38;li.src=base+'v91/img/okla-logo-white.png';li.setAttribute('data-okla-bb','1');logo.appendChild(li);
  var acc=el('button','okla-bbm__account');acc.type='button';
  acc.appendChild(ico(['M2.8 12a9.2 9.2 0 1 0 18.4 0 9.2 9.2 0 1 0-18.4 0','M8.9 9.6a3.1 3.1 0 1 0 6.2 0 3.1 3.1 0 1 0-6.2 0','M6.3 18.4c1.2-2.4 3.3-3.6 5.7-3.6s4.5 1.2 5.7 3.6']));
  var logged=d.body.classList.contains('logged-in')||!!d.querySelector('#header .okla-header-account.is-logged,#header [href*="klientske-centrum"]');
  acc.appendChild(el('span','okla-bbm__account-label',logged?'Účet':'Přihlásit'));
  acc.addEventListener('click',function(){var b=bottomAction('menu');if(b)b.click();else location.href='/login/'});
  var cart=el('a','okla-bbm__cart');cart.href='/kosik/';cart.setAttribute('aria-label','Košík');
  cart.appendChild(ico(['M2.2 3.4h2.4l2.5 11.3a1.6 1.6 0 0 0 1.6 1.25h8.6a1.6 1.6 0 0 0 1.55-1.2L20.9 7.2H5.4','M8.15 19.6a1.45 1.45 0 1 0 2.9 0 1.45 1.45 0 1 0-2.9 0','M15.55 19.6a1.45 1.45 0 1 0 2.9 0 1.45 1.45 0 1 0-2.9 0']));
  var badge=el('span','okla-bbm__badge');cart.appendChild(badge);
  top.append(menu,logo,el('span','okla-bbm__space'),acc,cart);
  var form=el('form','okla-bbm__search');form.action='/vyhledavani/';form.method='get';form.setAttribute('role','search');
  var input=el('input');input.type='search';input.name='string';input.placeholder='Co hledáte?';input.setAttribute('aria-label','Vyhledávání');input.autocomplete='off';
  var go=el('button');go.type='submit';go.setAttribute('aria-label','Hledat');go.appendChild(ico(SEARCH));
  form.append(input,go);
  var chips=el('nav','okla-bbm__chips');chips.setAttribute('aria-label','Kategorie');
  bar.append(top,form,chips);
  header.insertBefore(bar,header.firstChild);
  fillChips();updateBadge();
 }
 /* under the categories in the menu: a short line, then the account and the shop's service pages (as the reference
    lists "Account, Order Status..." under its departments) */
 function drawerMore(){
  var body=d.querySelector('#okla-v61-drawer:not(.okla-mm-open) .okm61-drawer-body');if(!body||body.querySelector('.okla-bbm-more'))return;
  var more=el('div','okla-bbm-more');more.appendChild(el('span','okla-bbm-more__rule'));
  var acc=el('button','okla-bbm-more__link','Můj účet');acc.type='button';
  acc.addEventListener('click',function(){var b=bottomAction('menu');if(b)b.click();else location.href='/login/'});
  more.appendChild(acc);
  [['Stav objednávky','/stav-objednavky/'],['Nákupní košík','/kosik/'],['Doprava a platba','/doprava-a-platba/'],['Jak nakupovat','/jak-nakupovat/'],['Kontakt','/kontakt/']].forEach(function(l){var a=el('a','okla-bbm-more__link',l[0]);a.href=l[1];more.appendChild(a)});
  body.appendChild(more);
 }
 function fillChips(){
  var chips=d.querySelector('#okla-bbm .okla-bbm__chips');if(!chips||chips.children.length)return;
  var cats=categories();if(!cats.length)return;
  cats.forEach(function(c){var a=el('a','okla-bbm__chip',c.t);a.href=c.h;if(location.pathname===c.h)a.setAttribute('aria-current','page');chips.appendChild(a)});
 }
 function updateBadge(){
  var b=d.querySelector('#okla-bbm .okla-bbm__badge');if(!b)return;var n=cartCount();
  /* written only when it changes: rewriting the same number was a change in the header, which the tab bar's count
     answered by rewriting its own - the two kept each other busy every frame, for as long as the page was open */
  var t=n>99?'99+':String(n);if(b.textContent!==t)b.textContent=t;if(b.hidden!==!n)b.hidden=!n;
 }
 /* PC: the account and the cart are drawn in their own shadow (okla_header_template103.js), out of reach of the page's
    stylesheets: a small style of their own inside it - white on the blue, the account in two lines ("Účet" over
    "Přihlásit se"), the cart's count on a yellow dot */
 var F='"Open Sans",Arial,sans-serif';
 var SHADOW='@media (min-width:992px){'+
  '.face{background:transparent!important;color:var(--obb-ink,#fff)!important}'+
  '.face *:not(.count):not(.count *){-webkit-text-fill-color:currentColor!important}'+
  /* no hover or focus plate behind the account and the cart */
  '.face,.face:hover,:host(:hover) .face,:host(:focus-within) .face,.face:focus-visible{background:transparent!important;background-color:transparent!important;box-shadow:none!important;outline:0!important}'+
  '.avatar,.icon{color:var(--obb-ink,#fff)!important}'+
  '.face:has(.avatar){padding:0 12px 0 8px!important;gap:9px!important}'+
  '.avatar,.avatar svg{width:26px!important;height:26px!important}'+
  '.copy{display:flex!important;flex-direction:column!important;gap:3px!important}'+
  '.copy::before{content:"Účet";display:block;font:400 12px/1 '+F+';color:var(--obb-ink,#fff)}'+
  '.sub,.sub.member{color:var(--obb-ink,#fff)!important;font:700 14px/1 '+F+'!important}'+
  '.count,.count *{color:#111!important;-webkit-text-fill-color:#111!important}.count text,.count tspan{fill:#111!important;color:#111!important}'+
  '.count{background:#ffd400!important;color:#111!important;box-shadow:none!important;top:-6px!important;right:-8px!important}'+
  /* line pictograms like the reference's: the cart, the person in a circle */
  '.icon svg,.avatar svg{opacity:0!important}'+
  '.icon,.avatar{position:relative!important}'+
  '.icon::before,.avatar::before{content:"";position:absolute;inset:0;background:var(--obb-ink,#fff);-webkit-mask:var(--bb-ic) center/100% 100% no-repeat;mask:var(--bb-ic) center/100% 100% no-repeat}'+
  ".icon{--bb-ic:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.2 3.4h2.4l2.5 11.3a1.6 1.6 0 0 0 1.6 1.25h8.6a1.6 1.6 0 0 0 1.55-1.2L20.9 7.2H5.4'/%3E%3Ccircle cx='9.6' cy='19.6' r='1.45'/%3E%3Ccircle cx='17' cy='19.6' r='1.45'/%3E%3C/svg%3E\")}"+
  ".avatar{--bb-ic:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9.2'/%3E%3Ccircle cx='12' cy='9.6' r='3.1'/%3E%3Cpath d='M6.3 18.4c1.2-2.4 3.3-3.6 5.7-3.6s4.5 1.2 5.7 3.6'/%3E%3C/svg%3E\")}"+
 '}';
 function pcAccount(){
  d.querySelectorAll('#header okla-action-face').forEach(function(h){
   var r=h.shadowRoot;if(!r||r.querySelector('style[data-okla-bb]'))return;
   var st=d.createElement('style');st.setAttribute('data-okla-bb','');st.textContent=SHADOW;r.appendChild(st);
  });
 }
 function crumbs(){
  var bc=d.querySelector('.overall-wrapper>.breadcrumbs-wrapper'),c=d.getElementById('content');
  if(!bc||!c||!d.body||/\b(in-kosik|in-krok-1|in-krok-2|type-index)\b/.test(d.body.className))return;
  bc.classList.add('okla-bb-crumbs');c.insertBefore(bc,c.firstChild);
 }
 var TITLES={cs:'Váš košík',sk:'Váš košík',en:'Your cart',hu:'Az Ön kosara',pl:'Twój koszyk',de:'Ihr Warenkorb'};
 function cartTitle(){
  if(!d.body||!/\bin-kosik\b/.test(d.body.className)||d.querySelector('.okla-bbc-title'))return;
  var ci=d.querySelector('.cart-inner:not(.cart-empty)');if(!ci||!ci.parentNode)return;
  var l=(d.documentElement.lang||'cs').slice(0,2).toLowerCase();
  ci.parentNode.insertBefore(el('h1','okla-bbc-title',TITLES[l]||TITLES.cs),ci);
 }
 /* phones: the bar scrolls away going down; going up the logo row and the search slide back in (the category chips
    only at the very top) */
 var mY=0,mFixed=false,mShown=false,mTick=false;
 function phoneScroll(){
  mTick=false;var bar=d.getElementById('okla-bbm'),h=d.getElementById('header'),R=d.documentElement;
  if(!bar||!h)return;
  var y=window.scrollY||0,dy=y-mY;mY=y;
  if(!phone.matches||y<=2||(!mFixed&&y<=bar.offsetHeight)){
   if(mFixed){mFixed=false;mShown=false;R.classList.remove('okla-bbm-fixed','okla-bbm-shown');h.style.removeProperty('min-height')}
   return;
  }
  if(!mFixed){h.style.setProperty('min-height',bar.offsetHeight+'px','important');R.classList.add('okla-bbm-fixed');mFixed=true;mShown=false}
  if(dy<-3&&!mShown){mShown=true;R.classList.add('okla-bbm-shown')}
  else if(dy>3&&mShown){mShown=false;R.classList.remove('okla-bbm-shown')}
 }
 window.addEventListener('scroll',function(){if(!mTick){mTick=true;requestAnimationFrame(phoneScroll)}},{passive:true});
 function run(){
  d.documentElement.classList.add('okla-bb-nav');
  crumbs();cartTitle();
  whiteLogo();pcAccount();
  if(phone.matches){buildPhone();fillChips();updateBadge()}
  var bb=d.getElementById('okla-v61-bottom');
  if(bb&&!bb.__oklaBb){bb.__oklaBb=true;try{new MutationObserver(function(){updateBadge()}).observe(bb,{childList:true,subtree:true,characterData:true})}catch(e){}}
 }
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run,{once:true});
 [600,2000].forEach(function(t){setTimeout(run,t)});
 if(phone.addEventListener)phone.addEventListener('change',run);
 /* the cart's count changes without a reload (adding to the cart): the badge follows the shop's own counters */
 var q=false;
 try{new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;updateBadge();whiteLogo();pcAccount()})}).observe(d.getElementById('header')||d.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
 try{d.addEventListener('ShoptetCartUpdated',function(){setTimeout(updateBadge,50)})}catch(e){}
})();
