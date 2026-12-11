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
 /* the logo on the blue: the same logo, white tag and blue letters */
 function whiteLogo(){
  d.querySelectorAll('#header .site-name img,#okla-bbm .okla-bbm__logo img').forEach(function(img){
   if(img.getAttribute('data-okla-bb'))return;img.setAttribute('data-okla-bb','1');img.src=base+'v91/img/okla-logo-white.png';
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
  acc.appendChild(ico(['M12 12.2a4.1 4.1 0 1 0 0-8.2 4.1 4.1 0 0 0 0 8.2Z','M4.5 20.5c.9-4 4-6.2 7.5-6.2s6.6 2.2 7.5 6.2']));
  var logged=d.body.classList.contains('logged-in')||!!d.querySelector('#header .okla-header-account.is-logged,#header [href*="klientske-centrum"]');
  acc.appendChild(el('span','okla-bbm__account-label',logged?'Účet':'Přihlásit'));
  acc.addEventListener('click',function(){var b=bottomAction('menu');if(b)b.click();else location.href='/login/'});
  var cart=el('a','okla-bbm__cart');cart.href='/kosik/';cart.setAttribute('aria-label','Košík');
  cart.appendChild(ico(['M2.75 3.5h2.1l2.3 11.1a1.6 1.6 0 0 0 1.6 1.3h8.7a1.6 1.6 0 0 0 1.55-1.2l1.65-6.7H6.2','M9.5 20.2h.01','M17 20.2h.01']));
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
  b.textContent=n>99?'99+':String(n);b.hidden=!n;
 }
 /* PC: the account and the cart are drawn in their own shadow (okla_header_template103.js), out of reach of the page's
    stylesheets: a small style of their own inside it - white on the blue, the account in two lines ("Účet" over
    "Přihlásit se"), the cart's count on a yellow dot */
 var F='"Open Sans",Arial,sans-serif';
 var SHADOW='@media (min-width:992px){'+
  '.face{background:transparent!important;color:#fff!important}'+
  '.avatar,.icon{color:#fff!important}'+
  '.face:has(.avatar){padding:0 12px 0 8px!important;gap:9px!important}'+
  '.avatar,.avatar svg{width:26px!important;height:26px!important}'+
  '.copy{display:flex!important;flex-direction:column!important;gap:3px!important}'+
  '.copy::before{content:"Účet";display:block;font:400 12px/1 '+F+';color:#fff}'+
  '.sub,.sub.member{color:#fff!important;font:700 14px/1 '+F+'!important}'+
  '.count{background:#ffd400!important;color:#111!important;box-shadow:none!important}'+
 '}';
 function pcAccount(){
  d.querySelectorAll('#header okla-action-face').forEach(function(h){
   var r=h.shadowRoot;if(!r||r.querySelector('style[data-okla-bb]'))return;
   var st=d.createElement('style');st.setAttribute('data-okla-bb','');st.textContent=SHADOW;r.appendChild(st);
  });
 }
 function run(){
  d.documentElement.classList.add('okla-bb-nav');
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
