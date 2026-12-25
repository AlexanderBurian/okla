/* Okla.cz – phones: "Objednávky" in the bottom bar always opens the account's order list (/klient/objednavky/). A guest is
   sent by the shop to /login/?backTo=/klient/objednavky/; there this shows a "Pouze pro přihlášené" page first (title,
   search, picture, "Přihlásit" / "Nová registrace") instead of the sign-in page - "Přihlásit" then shows the sign-in page
   (okla_auth_pages.js builds it; its rules wait while html.okla-og-on is set).
   Styles: okla_mobile_app.css (.okla-og). */
(function(){
 'use strict';
 if(window.__oklaOrdersGateV1)return;window.__oklaOrdersGateV1=true;
 var PHONE=window.matchMedia('(max-width:767px)');
 var ORDERS='/klient/objednavky/';
 function tab(){
  var t=document.querySelector('#okla-v61-bottom .okm61-bottom-action[data-okm61-kind="orders"]');
  if(t&&t.getAttribute('href')!==ORDERS)t.setAttribute('href',ORDERS);
  return t;
 }
 function isGate(){
  if(!/^\/login\/?$/.test(location.pathname))return false;
  var m=location.search.match(/[?&]backTo=([^&]*)/);
  try{return !!m&&/^\/klient\/objednavky/.test(decodeURIComponent(m[1]))}catch(e){return false}
 }
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function gate(){
  var main=document.querySelector('main#content');
  if(!main||main.querySelector('.okla-og'))return !!main;
  var s=el('section','okla-og');s.setAttribute('aria-labelledby','okla-og-t');
  s.appendChild(el('h1','okla-og__title','Objednávky'));
  var f=el('form','okla-og__search');f.action='/vyhledavani/';f.method='get';f.setAttribute('role','search');
  f.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var q=el('input');q.type='search';q.name='string';q.placeholder='Hledat zboží, značku, kategorii…';q.setAttribute('aria-label','Hledat');f.appendChild(q);
  s.appendChild(f);if(window.oklaSearchDrop)window.oklaSearchDrop(f); /* the results over the whole screen, as in the header search */
  var art=el('div','okla-og__art');var img=el('img');img.src=(window.__oklaAssetBase||'')+'v91/img/picto/01-objednavky.png';img.alt='';img.width=84;img.height=84;art.appendChild(img);s.appendChild(art);
  var h=el('h2','okla-og__head','Pouze pro přihlášené');h.id='okla-og-t';s.appendChild(h);
  s.appendChild(el('p','okla-og__text','Pro zobrazení objednávek se prosím přihlaste. Nemáte ještě účet?'));
  var go=el('button','okla-og__btn','Přihlásit');go.type='button';
  go.addEventListener('click',function(){
   document.documentElement.classList.remove('okla-og-on');window.scrollTo(0,0);
   var i=document.querySelector('#loginEmail');if(i&&i.offsetParent)i.focus();
  });
  var reg=el('a','okla-og__btn','Nová registrace');reg.href='/registrace/';
  s.append(go,reg);
  var st=el('a','okla-og__link','Nakupovali jste bez registrace? Zjistit stav objednávky');st.href='/stav-objednavky/';s.appendChild(st);
  main.insertBefore(s,main.firstChild);
  return true;
 }
 function run(){
  var t=tab();
  if(!isGate()||!PHONE.matches)return !!t;
  var ok=gate();
  if(ok)document.documentElement.classList.add('okla-og-on');
  if(t){t.classList.add('is-active');var l=t.querySelector('span');if(l)l.__oktc=1}
  return ok&&!!t;
 }
 var n=0;function loop(){if(!run()&&++n<40)setTimeout(loop,150)}
 loop();
 function turned(){if(PHONE.matches){n=0;loop()}} /* turned upright after loading: the bar is built only then */
 if(PHONE.addEventListener)PHONE.addEventListener('change',turned);else if(PHONE.addListener)PHONE.addListener(turned);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});
})();
