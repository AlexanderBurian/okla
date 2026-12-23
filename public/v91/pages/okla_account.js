/* Okla V91 – customer account / client centre ("Zákaznické centrum"). Brings the
   logged-in account pages (Moje objednávky, Moje platby, …) and the login/register
   pages into the Okla style: tags <html> with .okla-acc (so the CSS can card the
   content, hide the decorative side-art and drop the mobile footer) and rebuilds
   the account menu as a clean list from its standard "Moje …" / "Odhlásit se"
   labels. Everything is defensive: if the menu is not found, nothing is rebuilt. */
(function(){
 'use strict';
 if(window.__oklaAccountV1)return;
 window.__oklaAccountV1=true;

 function tclean(s){return String(s||'').replace(/\s+/g,' ').trim()}

 function itemKey(label,href,isLogout){
  if(isLogout)return 'logout';
  var t=(tclean(label)+' '+String(href||'')).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if(/diskuz|discussion|vita|hozzaszolas/.test(t))return 'discussion';
  if(/hodnocen|review|rating|ertekeles/.test(t))return 'review';
  if(/slev|discount|kedvezmen|zlav/.test(t))return 'discount';
  if(/prijat|received|accepted|kapott/.test(t))return 'receipt';
  if(/dodaci|delivery.note|szallitolevel|szallitas/.test(t))return 'delivery';
  if(/dobropis|credit.note|helyesbito|jovair/.test(t))return 'credits';
  if(/zaloh|advance|proforma|eloleg/.test(t))return 'invoices';
  if(/danov|tax|ado/.test(t))return 'tax';
  if(/platb|payment|fizet/.test(t))return 'payments';
  if(/objednav|order|rendel/.test(t))return 'orders';
  if(/osob|personal|profile|profil|moje udaje|adat/.test(t))return 'personal';
  return 'url:'+String(href||'').replace(/^https?:\/\/[^/]+/,'').replace(/[?#].*$/,'').replace(/\/+$/,'').toLowerCase();
 }

 function isFormPage(){
  return document.body&&/(^|\s)in-(affiliate-)?(login|registrace|zapomenute-heslo)(\b|-)/.test(document.body.className);
 }
 /* Only the client-centre menu counts – the header account dropdown also has a
    logout link, so we deliberately exclude #header to avoid tagging normal pages. */
 function accountLinks(){
  var out=[],seen=[];
  var lists=[document.querySelector('#content'),document.querySelector('#content-wrapper aside'),document.querySelector('#content-wrapper .sidebar'),document.querySelector('.sidebar')];
  lists.forEach(function(root){
   if(!root)return;
   [].slice.call(root.querySelectorAll('a[href]')).forEach(function(a){if(seen.indexOf(a)<0){seen.push(a);out.push(a)}});
  });
  return out;
 }
 function findLogout(){
  var links=accountLinks();
  for(var i=0;i<links.length;i++){if(/^odhl[aá]sit/i.test(tclean(links[i].textContent)))return links[i]}
  return null;
 }

 function buildNav(){
  var all=accountLinks();
  var items=[],nodes=[],keys={};
  all.forEach(function(a){
   var raw=tclean(a.textContent),t=raw.toLowerCase(),href=a.getAttribute('href')||'';
   if(!raw||!href||href==='#'||/^javascript:/i.test(href))return;
   var isLogout=/^odhl[aá]sit/.test(t);
   if(!(/^moje\s/.test(t)||isLogout))return;
   nodes.push(a);
   var key=itemKey(raw,href,isLogout);
   if(keys[key])return;
   keys[key]=true;
   items.push({label:raw,href:href,logout:isLogout,key:key});
  });
  if(items.length<3)return false;   /* not a real account menu – leave the page alone */

  var nav=document.createElement('nav');
  nav.className='okla-acc-nav';nav.setAttribute('aria-label','Zákaznické centrum');
  var head=document.createElement('div');head.className='okla-acc-nav__head';head.textContent='Zákaznické centrum';
  nav.appendChild(head);
  var path=location.pathname.replace(/\/+$/,'');
  items.forEach(function(it){
   var a=document.createElement('a');a.href=it.href;a.textContent=it.label;
   a.className='okla-acc-nav__link'+(it.logout?' is-logout':'');
   var hp=it.href.replace(/^https?:\/\/[^/]+/,'').replace(/[?#].*$/,'').replace(/\/+$/,'');
   if(!it.logout&&hp&&hp===path)a.className+=' is-active';
   nav.appendChild(a);
  });

  /* Place our menu where the native one is. */
  var anchor=nodes[0].closest('ul, ol, .box, nav, .sidebar-inner, aside')||nodes[0].parentNode;
  /* Hide a native "Zákaznické / klientské centrum" heading BEFORE we insert ours
     (inserting shifts the siblings). */
  function hideHeading(el){if(el&&el!==anchor&&el!==nav&&/z[aá]kaznick|klientsk[eé]\s*centrum/i.test(tclean(el.textContent))&&el.children.length<2)el.classList.add('okla-acc-native-hide')}
  hideHeading(anchor.previousElementSibling);
  if(anchor.parentNode){hideHeading(anchor.parentNode.previousElementSibling);hideHeading(anchor.parentNode.firstElementChild)}
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(nav,anchor);
  else (document.querySelector('#content-wrapper')||document.body).insertBefore(nav,(document.querySelector('#content-wrapper')||document.body).firstChild);
  nodes.forEach(function(a){var li=a.closest('li');(li||a).classList.add('okla-acc-native-hide')});
  /* Remove the complete native menu shell as well. Hiding only its links left
     empty dividers/headings behind and made the sidebar look duplicated. */
  if(anchor&&anchor!==nav)anchor.classList.add('okla-acc-native-hide');
  return true;
 }

 function run(){
  if(!document.body)return false;
  var center=!!findLogout();
  if(!center&&!isFormPage())return false;
  document.documentElement.classList.add('okla-acc');
  if(center){document.documentElement.classList.add('okla-acc-center');buildNav();}
  return true;
 }

 if(!run()){
  var tries=0;
  var mo=new MutationObserver(function(){if(run()||++tries>30)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect()},8000);
 }
})();

/* "Zobrazit detail objednávky" (/klient/moje-objednavka/) is a Shoptet widget in an open shadow root, out of reach
   of the page's stylesheets. The widget resets its adopted sheets when it mounts, so a <style> goes into the root
   instead; :host in front of every rule outranks the widget's own sheet. It drops the card (white page, the heading on
   the left) and adds the 2px outline of the fields and the 52px blue button. Colours and radii come from custom properties in
   okla_account.css. */
(function(){
 'use strict';
 if(!document.body||!/(^|\s)in-moje-objednavka(\s|$)/.test(document.body.className))return;
 var CSS=':host .reactWidget-orderWithdraw__wrapper{padding:56px 16px 56px}'+
  ':host .layout__login{padding:0;border:0;box-shadow:none}'+
  ':host .layout__login h1{margin:0 0 12px;text-align:left;font-weight:700;line-height:1.2;color:#0b2540}'+
  ':host .layout__login>p{margin:0 0 24px;text-align:left;font-size:15px;line-height:1.5;color:#6b7280}'+
  ':host .form-label{font-size:12px;font-weight:700;color:#0b2540}'+
  ':host .form-input{height:46px;border-width:calc(2.05px / var(--okla-dz,1));font-size:15px;transition:border-color .15s ease,box-shadow .15s ease}'+
  ':host .form-input:focus{border-color:#0859d8;box-shadow:none}'+
  ':host .form-description{font-size:12px;color:#6b7280}'+
  ':host .button__primary{height:52px;min-height:52px;border-radius:10px;font-weight:700;font-size:15px;box-shadow:none}'+
  ':host .button__primary:hover{background-color:#0859d8;border-color:#0859d8}'+
  '@media(max-width:767px){:host .reactWidget-orderWithdraw__wrapper{padding:24px 16px 40px}:host .layout__login{padding:0}:host .layout__login h1{font-size:24px}}';
 var tries=0;
 /* its Czech texts in the chosen language (okla_i18n.js cannot reach into the shadow root) */
 function tr(n){
  if(n.nodeType===3){var t=window.oklaLang.tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;return}
  if(n.nodeType!==1&&n.nodeType!==11||/^(STYLE|SCRIPT)$/.test(n.tagName||''))return;
  if(n.placeholder){var p=window.oklaLang.tr(n.placeholder);if(p!==n.placeholder)n.placeholder=p}
  for(var c=n.firstChild;c;c=c.nextSibling)tr(c);
 }
 function apply(){
  var host=document.getElementById('order-withdraw'),sr=host&&host.shadowRoot;
  if(!sr)return false;
  if(!sr.querySelector('style[data-okla]')){var st=document.createElement('style');st.setAttribute('data-okla','');st.textContent=CSS;sr.insertBefore(st,sr.firstChild)}
  if(window.oklaLang&&window.oklaLang.current!=='cs')tr(sr);
  return true;
 }
 /* keeps checking for a while: the widget re-renders its root once its data arrives */
 var t=setInterval(function(){apply();if(++tries>40)clearInterval(t)},150);apply();
})();
