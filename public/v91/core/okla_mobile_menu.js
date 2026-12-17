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
 /* Shoptet's "Informace pro vás" menu renders hidden in .top-navigation-bar on every page. */
 function shoptetGroups(area){
  var out=[],cur=null;
  [].forEach.call(document.querySelectorAll('.top-navigation-bar-menu>li>a,.top-navigation-bar-menu-helper>li>a'),function(a){
   var u;try{u=new URL(a.getAttribute('href')||'',location.href)}catch(e){return}
   var t=(a.textContent||'').replace(/\s+/g,' ').trim();if(!t)return;
   var tag=u.pathname==='/'&&u.hash?u.hash.slice(1):'';
   if(tag==='paticka'||tag==='menu'){cur={area:tag,title:t,links:[]};out.push(cur);return}
   if(cur)cur.links.push({label:t,tag:tag,href:u.host===location.host?u.pathname+u.search+u.hash:u.href});
  });
  return out.filter(function(g){return g.area===area});
 }
 /* pictograms: by the Czech name, or (the list is translated on other languages) by address and its order */
 var ICON_LABEL={'Objednávky':'01-objednavky','Reklamace':'03-reklamace','Vrácení zboží':'02-vykup-elektroniky','Hodnocení obchodu':'05-recenze',
  'Fakturační a dodací údaje':'09-fakturacni-udaje','Nastavení a zabezpečení':'12-nastaveni-a-zabezpeceni','Soukromí':'13-soukromi',
  'Země doručení':'14-zeme-doruceni','Potřebuji poradit':'17-kontakt','Doprava a platba':'10-dodaci-adresy','Návody a novinky':'07-manualy-a-navody',
  'Obchodní podmínky':'18-ochrana-udaju-a-podminky','O nás':'19-prodejny-a-vydejni-boxy'};
 var ICON_PATH={'/klient/objednavky/':['01-objednavky'],'/reklamacni-rad/':['03-reklamace'],'/vraceni-zbozi-a-odstoupeni/':['02-vykup-elektroniky'],
  '/hodnoceni-obchodu/':['05-recenze'],'/klient/nastaveni/':['09-fakturacni-udaje','12-nastaveni-a-zabezpeceni'],'/podminky-ochrany-osobnich-udaju/':['13-soukromi'],
  '/doprava-a-platba/':['14-zeme-doruceni','10-dodaci-adresy'],'/kontakt/':['17-kontakt'],'/nase-novinky/':['07-manualy-a-navody'],
  '/obchodni-podminky/':['18-ochrana-udaju-a-podminky'],'/o-nas/':['19-prodejny-a-vydejni-boxy']};
 var VALUE={'14-zeme-doruceni':'Česko'};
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
  /* Sections and links come from Shoptet (Vzhled a obsah > Menu > Informace pro vás): an item whose address is
     https://www.okla.cz/#menu starts a section titled by its name, the items after it are its rows; #jazyk is the
     language switch. Only the pictograms are chosen here, by the row's name or address. */
  var seen={};
  shoptetGroups('menu').forEach(function(g){
   var rows=g.links.map(function(l){
    if(l.tag==='jazyk')return langRow;
    var path=l.href.split(/[?#]/)[0],n=seen[path]=(seen[path]||0)+1,byPath=ICON_PATH[path];
    var icon=ICON_LABEL[l.label]||(byPath&&byPath[Math.min(n,byPath.length)-1])||'info';
    return row(icon,l.label,l.href,VALUE[icon]);
   });
   if(rows.length)body.appendChild(section(g.title,rows));
  });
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
   var logo=el('img','okla-mm-logo');logo.src=(typeof window.oklaShopLogoUrl==="function"?window.oklaShopLogoUrl():"https://cdn.myshoptet.com/usr/www.okla.cz/user/logos/okla-logo-2026-upload.png");logo.alt='Okla.cz';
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
