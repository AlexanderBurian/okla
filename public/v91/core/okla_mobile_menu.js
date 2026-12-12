/* Okla – mobile bottom bar "Menu" = the customer centre (like the account menu
   of big shops): sign-in / registration on top, then the customer's shopping and
   service links. "Katalog" keeps opening the categories.
   The bottom bar and its drawer (#okla-v61-drawer) are built by okla_behavior.js;
   its own click handler opens the drawer first (same panel, animation, close and
   focus handling as Katalog), then this delegated listener swaps the content. */
(function(){
 'use strict';
 if(window.__oklaMobileMenuV1)return;window.__oklaMobileMenuV1=true;
 var NS='http://www.w3.org/2000/svg';
 /* Pictograms on a 32px grid (the same set as Jak nakupovat): navy line work, one blue detail (class "a"), solid dots
    (class "f"). */
 var ICONS={
  user:'<circle cx="16" cy="16" r="12.5"/><circle class="a" cx="16" cy="13" r="4"/><path d="M8.6 25.4c1.5-3.7 4.3-5.4 7.4-5.4s5.9 1.7 7.4 5.4"/>',
  account:'<circle cx="16" cy="16" r="12.5"/><circle class="a" cx="16" cy="13" r="4"/><path d="M8.6 25.4c1.5-3.7 4.3-5.4 7.4-5.4s5.9 1.7 7.4 5.4"/>',
  orders:'<path d="M10 6.5H8.5a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-18a2 2 0 0 0-2-2H22"/><path d="M12 4h8a1.5 1.5 0 0 1 1.5 1.5v2A1.5 1.5 0 0 1 20 9h-8a1.5 1.5 0 0 1-1.5-1.5v-2A1.5 1.5 0 0 1 12 4z"/><path class="a" d="M11 18.5l3.3 3.3L21 15"/>',
  claim:'<path d="M16 3.5l10.5 4v7.7c0 6.3-4.4 11-10.5 13.3C9.9 26.2 5.5 21.5 5.5 15.2V7.5z"/><path class="a" d="M11.5 16l3.2 3.2 6-6.4"/>',
  back:'<path d="M7 11h14a7 7 0 0 1 0 14h-7"/><path class="a" d="M12 6 7 11l5 5"/>',
  chat:'<path d="M6.5 5h19A2.5 2.5 0 0 1 28 7.5v12a2.5 2.5 0 0 1-2.5 2.5H14l-6 5v-5H6.5A2.5 2.5 0 0 1 4 19.5v-12A2.5 2.5 0 0 1 6.5 5z"/><circle class="f a" cx="11" cy="13.5" r="1.6"/><circle class="f a" cx="16" cy="13.5" r="1.6"/><circle class="f a" cx="21" cy="13.5" r="1.6"/>',
  truck:'<g transform="translate(0 2)"><path d="M10.5 22h-1A1.5 1.5 0 0 1 8 20.5v-12A1.5 1.5 0 0 1 9.5 7h9A1.5 1.5 0 0 1 20 8.5V22"/><path d="M15.5 22h5"/><path d="M20 12h4.6a1.5 1.5 0 0 1 1.2.6l3.9 5.2a1.5 1.5 0 0 1 .3.9v1.8a1.5 1.5 0 0 1-1.5 1.5h-3"/><path class="a" d="M2 11h3.5M3 15.5h2.5"/><circle cx="13" cy="22" r="2.5"/><circle cx="23" cy="22" r="2.5"/></g>',
  card:'<path d="M6.5 7h19A2.5 2.5 0 0 1 28 9.5v13a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 4 22.5v-13A2.5 2.5 0 0 1 6.5 7z"/><path class="a" d="M4 12.5h24M8.5 20h5"/>',
  info:'<circle cx="16" cy="16" r="12.5"/><path class="a" d="M16 14.5v8"/><circle class="f a" cx="16" cy="10.2" r="1.6"/>',
  logout:'<path d="M14 5.5H8.5a2 2 0 0 0-2 2v17a2 2 0 0 0 2 2H14"/><path class="a" d="M19 11l5 5-5 5M24 16H12.5"/>',
  chevron:'<path class="okla-mm-line" d="m9 6 6 6-6 6"/>'
 };
 /* the shop's pictograms (okla_picto.js) where there is one; the line icons above for the rest */
 var PIC={user:'person',account:'person',orders:'truck',claim:'tools',back:'return',chat:'chat',truck:'card',info:'star'};
 function svg(name){
  var P=window.OKLA_PICTO;
  if(P&&PIC[name]&&P[PIC[name]]){var t=document.createElementNS(NS,'svg');t.setAttribute('viewBox','0 0 24 24');t.setAttribute('aria-hidden','true');t.setAttribute('focusable','false');t.classList.add('okla-mm-svg','okla-mm-pic','okla-mm-svg--'+name);t.innerHTML=P[PIC[name]];return t}
  var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',name==='chevron'?'0 0 24 24':'0 0 32 32');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');s.classList.add('okla-mm-svg','okla-mm-svg--'+name);s.innerHTML=ICONS[name];return s}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 /* the shop's own solid pictograms (v91/img/picto, 96 px PNG) */
 function pic(name){var i=el('img','okla-mm-png');i.src=(window.__oklaAssetBase||'')+'v91/img/picto/'+name+'.png';i.alt='';i.width=28;i.height=28;i.decoding='async';return i}
 function row(icon,label,href,value){
  var a=el('a','okm61-cat-row okla-mm-row');a.href=href;
  a.setAttribute('data-mm-icon',icon);
  var ic=el('span','okm61-category-icon okla-mm-icon');ic.appendChild(/^\d\d-/.test(icon)?pic(icon):svg(icon));
  var ch=el('span','okm61-cat-row-chevron');ch.appendChild(svg('chevron'));
  var lab=el('span','okm61-cat-row-label',label);if(value)lab.appendChild(el('small','okla-mm-value',value));
  a.append(ic,lab,ch);return a;
 }
 function section(title,rows){var s=el('section','okla-mm-section');s.appendChild(el('h3','okla-mm-title',title));var list=el('div','okm61-drawer-list okla-mm-list');rows.forEach(function(r){list.appendChild(r)});s.appendChild(list);return s}
 /* Shoptet renders its native sign-in button only for guests (same test as okla_login_popup.js). */
 function logoutLink(){
  return [].slice.call(document.querySelectorAll('a[href]')).find(function(a){
   return /logout|odhlas/i.test(a.getAttribute('href')||'')||/^\s*odhl[aá]sit/i.test(a.textContent||'');
  });
 }
 function isGuest(){return !!document.querySelector('.top-navigation-bar .top-nav-button-login')&&!logoutLink()}
 function backTo(){return encodeURIComponent(location.pathname+location.search)}
 function build(body){
  var guest=isGuest();
  var hero=el('section','okla-mm-hero'+(guest?'':' is-logged'));
  var badge=el('span','okla-mm-hero__icon');badge.appendChild(svg('user'));hero.appendChild(badge);
  hero.appendChild(el('h2','okla-mm-hero__title',guest?'Přihlaste se a získáte spoustu výhod':'Váš zákaznický účet'));
  hero.appendChild(el('p','okla-mm-hero__text',guest?'Přehled objednávek, stav doručení, faktury a rychlejší reklamace na jednom místě.':'Objednávky, doklady a osobní údaje na jednom místě.'));
  var actions=el('div','okla-mm-hero__actions');
  if(guest){
   var login=el('a','okla-mm-btn okla-mm-btn--primary','Přihlásit se');login.href='/login/?backTo='+backTo();
   var reg=el('a','okla-mm-btn okla-mm-btn--ghost','Nová registrace');reg.href='/registrace/';
   actions.append(login,reg);
  }else{
   var acc=el('a','okla-mm-btn okla-mm-btn--primary','Můj účet');acc.href='/klient/';
   actions.appendChild(acc);
   var out=logoutLink();if(out){var lo=el('a','okla-mm-btn okla-mm-btn--ghost','Odhlásit se');lo.href=out.getAttribute('href');actions.appendChild(lo)}
  }
  hero.appendChild(actions);
  body.appendChild(hero);
  var lang=window.oklaLang,langName=lang&&lang.label&&lang.label[lang.current]||'Čeština';
  var langRow=row('15-jazyk-aplikace','Jazyk',location.pathname+location.search,langName);
  langRow.addEventListener('click',function(e){
   e.preventDefault();
   if(typeof window.oklaLangDialog==='function'){var c=document.querySelector('#okla-v61-drawer .okm61-drawer-close');if(c)c.click();setTimeout(window.oklaLangDialog,60);return}
   /* phones: the languages open right under the row, one tap switches */
   var next=langRow.nextElementSibling;if(next&&next.classList.contains('okla-mm-langs')){next.remove();return}
   if(!lang||!lang.langs)return;
   var box=el('div','okla-mm-langs');
   lang.langs.forEach(function(code){
    var b=el('button','okla-mm-lang'+(code===lang.current?' is-current':''));b.type='button';b.setAttribute('lang',code);
    if(typeof lang.flag==='function'){try{b.appendChild(lang.flag(code))}catch(x){}}
    b.appendChild(el('span','',lang.label&&lang.label[code]||code));
    b.addEventListener('click',function(){if(code!==lang.current)lang.choose(code);else box.remove()});
    box.appendChild(b);
   });
   langRow.parentNode.insertBefore(box,langRow.nextSibling);
  });
  body.appendChild(section('Moje nákupy',[
   row('01-objednavky','Objednávky','/klient/objednavky/'),
   row('03-reklamace','Reklamace','/reklamace/'),
   row('02-vykup-elektroniky','Vrácení zboží','/vraceni-zbozi-a-odstoupeni/'),
   row('05-recenze','Hodnocení obchodu','/hodnoceni-obchodu/')
  ]));
  body.appendChild(section('Můj účet',[
   row('09-fakturacni-udaje','Fakturační a dodací údaje','/klient/nastaveni/'),
   row('12-nastaveni-a-zabezpeceni','Nastavení a zabezpečení','/klient/nastaveni/'),
   row('13-soukromi','Soukromí','/podminky-ochrany-osobnich-udaju/')
  ]));
  body.appendChild(section('Nastavení',[
   row('14-zeme-doruceni','Země doručení','/doprava-a-platba/','Česko'),
   langRow
  ]));
  body.appendChild(section('Kontakty',[
   row('17-kontakt','Potřebuji poradit','/kontakt/'),
   row('10-dodaci-adresy','Doprava a platba','/doprava-a-platba/'),
   row('07-manualy-a-navody','Návody a novinky','/nase-novinky/'),
   row('18-ochrana-udaju-a-podminky','Obchodní podmínky','/obchodni-podminky/'),
   row('19-prodejny-a-vydejni-boxy','O nás','/o-nas/')
  ]));
 }
 document.addEventListener('click',function(e){
  var btn=e.target&&e.target.closest&&e.target.closest('#okla-v61-bottom .okm61-bottom-action');
  if(!btn||btn.getAttribute('data-okm61-kind')!=='menu')return;/* by kind: the label is translated on other languages */
  var overlay=document.getElementById('okla-v61-drawer');if(!overlay)return;
  var body=overlay.querySelector('.okm61-drawer-body'),head=overlay.querySelector('.okm61-drawer-head strong');
  if(!body)return;
  body.replaceChildren();build(body);
  if(head){
   head.replaceChildren();
   var logo=el('img','okla-mm-logo');logo.src=(window.__oklaAssetBase||'')+'v91/img/okla-logo.png';logo.alt='Okla.cz';
   head.appendChild(logo);
  }
  overlay.classList.add('okla-mm-open');
 });
 /* Katalog reuses the same overlay: drop the menu marker when it opens. */
 document.addEventListener('click',function(e){
  var btn=e.target&&e.target.closest&&e.target.closest('#okla-v61-bottom .okm61-bottom-action');
  if(btn&&btn.getAttribute('data-okm61-kind')!=='menu'){var o=document.getElementById('okla-v61-drawer');if(o)o.classList.remove('okla-mm-open')}
 },true);
})();
