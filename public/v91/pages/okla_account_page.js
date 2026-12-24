/* Okla – the signed-in account, as plain as the cart: no shop header, only the logo and the customer's initial, on the left
   two words (Objednávky, Profil), the content in white cards on a light page, and one line at the bottom.
   - Objednávky (/klient/, /klient/objednavky/): the order cards of okla_orders.js.
   - Profil (/klient/nastaveni/): name, e-mail, address and newsletter read from Shoptet's own form; "Upravit" opens that
     form as it is (its action, token and checks are Shoptet's). Documents, discounts, ratings and discussions, which
     Shoptet has as pages of their own, are rows here, so nothing the customer had is lost.
   - Every other account page: a way back and its content in a card.
   Needs the account menu's links (okla_account.js); without them the page is left alone. Look: okla_account_page.css. */
(function(){
 'use strict';
 if(window.__oklaAccountPage)return;window.__oklaAccountPage=true;

 var IC={
  pin:'<path d="M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  doc:'<path d="M6 3h9l4 4v14H6V3Z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
  discount:'<path d="M4 4h8l8.5 8.5-8 8L4 12V4Z"/><circle cx="8.5" cy="8.5" r="1.3"/>',
  review:'<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3.5Z"/>',
  discussion:'<path d="M4 5h16v11H10l-5 4v-4H4V5Z"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-4.5 3-6.5 7-6.5s6.5 2 7 6.5"/>',
  logout:'<path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10"/>',
  right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>'
 };
 var DOCS=['payments','tax','invoices','credits','delivery','receipt'],MORE=['discount','review','discussion'];
 var INITIAL='okla-acc-initial',root=document.documentElement,links,inner;

 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function clean(s){return String(s||'').replace(/\s+/g,' ').trim()}
 function svg(name,cls){var s=el('span',cls||'okla-ax-ic');s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 24 24" focusable="false">'+IC[name]+'</svg>';return s}
 function pathOf(h){try{return new URL(h,location.origin).pathname.replace(/\/+$/,'')}catch(e){return ''}}
 function add(parent){for(var i=1;i<arguments.length;i++)if(arguments[i])parent.appendChild(arguments[i]);return parent}
 function button(text,fn,cls){var b=el('button','okla-ax-btn'+(cls?' '+cls:''),text);b.type='button';b.addEventListener('click',fn);return b}

 /* ---- the frame: logo + initial, the two words, the last line ---- */
 function top(){
  var bar=el('header','okla-ax-top'),wrap=el('div','okla-ax-wrap'),home=el('a','okla-ax-logo');
  home.href='/';home.setAttribute('aria-label','Okla.cz');
  var logo=document.querySelector('#header img[alt="Okla.cz"],#header img[alt*="okla" i],#header [class*="logo"] img,a[href="/"] img'),src=logo&&(logo.getAttribute('src')||logo.getAttribute('data-src'));
  if(src){var i=el('img');i.src=src;i.alt='Okla.cz';home.appendChild(i)}else home.textContent='Okla.cz';
  var me=el('a','okla-ax-me');me.href=links.personal?links.personal.href:'/klient/';me.setAttribute('aria-label','Profil');
  me.appendChild(svg('user'));
  add(bar,add(wrap,home,me));return bar;
 }
 function setInitial(name){
  var c=clean(name).charAt(0).toUpperCase(),me=document.querySelector('.okla-ax-me');
  if(!c||!me)return;
  me.textContent='';me.appendChild(el('span','',c));me.firstChild.setAttribute('data-okla-i18n-skip','');
  try{sessionStorage.setItem(INITIAL,c)}catch(e){}
 }
 /* the initial on the pages without the form: kept for the visit, the first time read from the profile page */
 function findInitial(){
  var c='';try{c=sessionStorage.getItem(INITIAL)||''}catch(e){}
  if(c)return setInitial(c);
  if(!links.personal)return;
  fetch(links.personal.href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(h){
   var d=new DOMParser().parseFromString(h,'text/html'),f=d.querySelector('#content [name="billFullName"]')||d.querySelector('#content input[name="email"]');
   if(f)setInitial(f.getAttribute('value'));
  }).catch(function(){});
 }
 function nav(tab){
  var n=el('nav','okla-ax-nav');n.setAttribute('aria-label','Můj účet');
  [['orders','Objednávky',links.orders],['profile','Profil',links.personal]].forEach(function(t){
   if(!t[2])return;
   var a=el('a','okla-ax-nav__link'+(t[0]===tab?' is-active':''),t[1]);a.href=t[2].href;
   if(t[0]===tab)a.setAttribute('aria-current','page');
   n.appendChild(a);
  });
  return n;
 }
 function foot(){
  var f=el('footer','okla-ax-foot okla-acc-nav'),wrap=el('div','okla-ax-wrap'),L=window.oklaLang;
  if(L&&L.langs&&L.choose){
   var s=el('select','okla-ax-lang');s.setAttribute('aria-label','Jazyk webu');s.setAttribute('data-okla-i18n-skip','');
   L.langs.forEach(function(l){var o=el('option','',L.label[l]||l);o.value=l;o.selected=l===L.current;s.appendChild(o)});
   s.addEventListener('change',function(){L.choose(s.value)});wrap.appendChild(s);
  }
  [['Obchodní podmínky','/obchodni-podminky/'],['Ochrana osobních údajů','/podminky-ochrany-osobnich-udaju/']].forEach(function(x){var a=el('a','',x[0]);a.href=x[1];wrap.appendChild(a)});
  return add(f,wrap);
 }

 /* ---- "Opravdu se odhlásit?" ---- */
 function askLogout(from){
  var ov=el('div','okla-acc-confirm'),box=el('div','okla-acc-confirm__box'),h=el('h2','okla-acc-confirm__title','Opravdu se odhlásit?');
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');h.id='okla-logout-title';ov.setAttribute('aria-labelledby',h.id);
  var stay=el('button','okla-acc-confirm__btn okla-acc-confirm__cancel','Zůstat přihlášený'),go=el('a','okla-acc-confirm__btn okla-acc-confirm__logout','Odhlásit se');
  stay.type='button';go.href=links.logout.href;go.rel='nofollow';
  go.addEventListener('click',function(){try{sessionStorage.removeItem(INITIAL)}catch(e){}});
  function close(){document.removeEventListener('keydown',key);ov.remove();from.focus()}
  function key(e){if(e.key==='Escape')close()}
  stay.addEventListener('click',close);ov.addEventListener('click',function(e){if(e.target===ov)close()});document.addEventListener('keydown',key);
  add(ov,add(box,h,el('p','okla-acc-confirm__text','Ukončíte aktuální přihlášení k zákaznickému účtu.'),add(el('div','okla-acc-confirm__actions'),stay,go)));
  document.body.appendChild(ov);stay.focus();
 }

 /* ---- parts of the profile ---- */
 function section(title,action){var s=el('section','okla-ax-sec'),h=el('div','okla-ax-sec__head');add(h,el('h2','okla-ax-sec__title',title),action);return add(s,h)}
 function row(icon,title,href){var a=el('a','okla-ax-row');a.href=href;return add(a,svg(icon,'okla-ax-tile'),el('span','okla-ax-row__name',title),svg('right','okla-ax-chev'))}
 function rows(title,keys,icon){
  var list=keys.map(function(k){return links[k]}).filter(Boolean);if(!list.length)return null;
  var card=el('div','okla-ax-card okla-ax-rows');
  list.forEach(function(l){card.appendChild(row(IC[l.key]?l.key:icon,l.label,l.href))});
  return add(section(title),card);
 }
 function more(view){
  var rest=Object.keys(links).filter(function(k){return /^url:/.test(k)});
  add(view,rows('Doklady',DOCS.concat(rest),'doc'),rows('Slevy a hodnocení',MORE,'review'));
  if(links.logout){var out=button('Odhlásit se',function(){askLogout(out)},'okla-ax-out');view.appendChild(out)}
 }
 function profile(native){
  var form=[].slice.call(native.querySelectorAll('form')).filter(function(f){return f.querySelector('[name="billFullName"]')||f.querySelector('input[name="email"]')})[0];
  var view=el('div','okla-ax-view');
  if(!form){native.classList.add('okla-ax-card','okla-ax-native');inner.appendChild(view);more(view);findInitial();return}
  function field(n){return form.querySelector('[name="'+n+'"]:not([type="hidden"])')}
  function val(n){var f=field(n);return f?clean(f.tagName==='SELECT'?(f.options[f.selectedIndex]||{}).textContent:f.value||f.getAttribute('value')):''}
  function edit(on,at){
   root.classList.toggle('okla-ax-edit',on);
   if(on){var t=at&&field(at);if(t){var box=t.closest('fieldset')||t;setTimeout(function(){box.scrollIntoView({block:'start'})},0)}else scrollTo(0,0)}
   else{form.reset();scrollTo(0,0)}
  }
  function raw(n){var t=el('span','okla-ax-raw',n);t.setAttribute('data-okla-i18n-skip','');return t}
  var name=val('billFullName'),mail=val('email')||clean((form.querySelector('[name="email"]')||{}).value);

  /* name, e-mail, phone */
  var who=section(name||'Profil',button('Upravit',function(){edit(true)}));if(name)who.querySelector('h2').setAttribute('data-okla-i18n-skip','');
  var card=el('div','okla-ax-card');
  [['E-mail',mail],['Telefon',val('phone')&&clean(val('phoneCode').replace(/[^+\d ]/g,'')+' '+val('phone'))]].forEach(function(x){
   if(x[1])card.appendChild(add(el('div','okla-ax-line'),el('span','okla-ax-line__label',x[0]),raw(x[1])));
  });
  add(view,add(who,card));

  /* the addresses: billing, and delivery when the form has one */
  function address(prefix,chip){
   var c=[val(prefix+'Company'),prefix==='bill'&&val('companyId')&&'IČO: '+val('companyId'),prefix==='bill'&&val('vatId')&&'DIČ: '+val('vatId'),clean(val(prefix+'Street')+' '+val(prefix+'HouseNumber')),clean(val(prefix+'Zip')+' '+val(prefix+'City'))].filter(Boolean);
   var street=val(prefix+'Street')||val(prefix+'City');if(!street)return null;
   var country=val(prefix+'CountryId');if(country)c.push(country);
   var b=el('button','okla-ax-row okla-ax-row--top'),t=el('span','okla-ax-row__text'),n=el('span','okla-ax-row__name');b.type='button';
   add(n,raw(val(prefix+'FullName')||name),chip&&el('span','okla-ax-chip',chip));
   add(t,n,raw(c.join(', ')));
   b.addEventListener('click',function(){edit(true,prefix+'Street')});
   return add(b,svg('pin','okla-ax-tile'),t,svg('right','okla-ax-chev'));
  }
  var bill=address('bill','Výchozí'),ship=address('delivery',''),empty=!bill?'billStreet':(!ship&&field('deliveryStreet')?'deliveryStreet':'');
  var adr=section('Adresy',empty&&field(empty)&&button('Přidat',function(){edit(true,empty)}));
  var list=el('div','okla-ax-card okla-ax-rows');
  if(bill||ship)add(list,bill,ship);else add(list,el('p','okla-ax-none','Zatím tu není žádná adresa.'));
  add(view,add(adr,list));

  /* the newsletter: Shoptet's own checkbox of the form ("Nepřeji si odebírat…" is the switch turned round) */
  var news=form.querySelector('input[type="checkbox"][name*="ewsletter"]');
  if(news){
   var not=/^doNot/i.test(news.name),line=el('div','okla-ax-line okla-ax-line--sw'),sw=el('button','okla-ax-switch'),save=button('Uložit',function(){
    var b=form.querySelector('[type="submit"]');if(!b)return edit(true);
    save.disabled=true;b.click();
    /* the page did not leave: something in the form needs the customer */
    setTimeout(function(){save.disabled=false;edit(true)},3000);
   },'is-primary');
   var was=news.checked;save.hidden=true;sw.type='button';sw.setAttribute('role','switch');sw.setAttribute('aria-label','Novinky e-mailem');
   var paint=function(){sw.setAttribute('aria-checked',String(news.checked!==not));save.hidden=news.checked===was};
   sw.addEventListener('click',function(){news.checked=!news.checked;news.dispatchEvent(new Event('change',{bubbles:true}));paint()});
   news.addEventListener('change',paint);form.addEventListener('reset',function(){setTimeout(paint,0)});paint();
   add(line,svg('mail'),el('span','okla-ax-line__name','Novinky e-mailem'),save,sw);
   add(view,add(section('Obchodní sdělení'),add(el('div','okla-ax-card'),line)));
  }
  more(view);
  inner.insertBefore(view,native);

  native.classList.add('okla-ax-form');
  var back=button('Profil',function(){edit(false)},'okla-ax-back');back.insertBefore(svg('left'),back.firstChild);
  native.insertBefore(el('h1','okla-ax-h1','Upravit profil'),native.firstChild);native.insertBefore(back,native.firstChild);
  var submit=form.querySelector('[type="submit"]');
  if(submit){var no=button('Zrušit',function(){edit(false)});submit.parentNode.insertBefore(no,submit)}
  if(name||mail)setInitial(name||mail);
  /* Shoptet sent the form back with a mistake: straight to the form */
  if(form.querySelector('.validator-msg,.message-error,.js-error-field,.has-error')||location.hash==='#upravit')edit(true);
 }

 /* ---- orders ---- */
 function orders(native){
  function ready(){return native.querySelector('.okla-ord-cards')}
  function none(){return /žádnou objednávku|žádné objednávky/i.test(native.textContent)}
  [].forEach.call(native.querySelectorAll('h2,h3'),function(h){if(/^(moje |poslední )?objednávky$/i.test(clean(h.textContent)))h.hidden=true});
  if(!ready()&&none()){
   var card=el('div','okla-ax-card okla-ax-empty'),go=el('a','okla-ax-btn is-primary','Začít nakupovat');go.href='/';
   add(card,el('h2','okla-ax-empty__title','Zatím žádné objednávky'),native,go);inner.appendChild(card);
  }else if(!ready()&&location.pathname.replace(/\/+$/,'')==='/klient'&&links.orders&&pathOf(links.orders.href)!=='/klient'&&!native.querySelector('table')){
   /* the account's first page without a list of orders: straight to them */
   location.replace(links.orders.href);
  }
  findInitial();
 }

 function build(){
  if(root.classList.contains('okla-ax'))return;
  links=window.oklaAccLinks;inner=document.querySelector('#content .content-inner')||document.querySelector('#content');
  var content=document.getElementById('content'),frame=document.getElementById('content-wrapper');
  if(!links||!links.orders||!inner||!content||!frame)return;
  var here=location.pathname.replace(/\/+$/,''),ord=pathOf(links.orders.href),per=links.personal?pathOf(links.personal.href):'';
  var kind=here==='/klient'||here===ord?'orders':here===per?'profile':here.indexOf(ord+'/')===0?'order':'sub',tab=/^order/.test(kind)?'orders':'profile';

  var h1=inner.querySelector('h1'),native=el('div','okla-ax-body');
  [].slice.call(inner.childNodes).forEach(function(n){if(n!==h1)native.appendChild(n)});
  if(h1&&native.contains(h1))native.removeChild(h1);
  if(!h1)h1=el('h1','',tab==='orders'?'Objednávky':'Profil');
  inner.appendChild(h1);
  if(kind==='orders'||kind==='profile'){h1.className='okla-ax-sr';h1.textContent=kind==='orders'?'Objednávky':'Profil'}
  else{
   h1.className='okla-ax-h1';
   var b=el('a','okla-ax-btn okla-ax-back'),to=tab==='orders'?links.orders:links.personal||links.orders;b.href=to.href;
   add(b,svg('left'),document.createTextNode(tab==='orders'?'Objednávky':'Profil'));inner.insertBefore(b,h1);
   native.classList.add('okla-ax-card','okla-ax-native');
  }
  inner.appendChild(native);

  /* .okla-acc-nav: the greys here are meant (okla_text_contrast.js repaints others to black) */
  content.parentNode.classList.add('okla-ax-grid','okla-acc-nav');content.parentNode.insertBefore(nav(tab),content);
  frame.parentNode.insertBefore(top(),frame);frame.parentNode.insertBefore(foot(),frame.nextSibling);
  /* .okla-acc-polished: the site's checkboxes and buttons in the account's forms (okla_button_consistency.css) */
  root.classList.add('okla-ax','okla-acc-polished');
  if(kind==='orders')orders(native);else if(kind==='profile')profile(native);else findInitial();
 }
 function start(){build();document.addEventListener('okla-acc-links',build)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
