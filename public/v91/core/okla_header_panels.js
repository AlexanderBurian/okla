/* Okla – PC header: "Stav objednávky" and "Podpora" open beside the page, as the cart does (okla_cart_panel.js): the
   same panel on the right, full height, over the dimmed and blurred page, sliding in calmly (okla_header_panels.css
   adds only what is inside).
   - Stav objednávky (the clipboard): the parcel number and the post code to look the parcel up (the same lookup as the
     /stav-objednavky/ page, which then shows the steps), for a signed-in customer first the way to all their orders,
     for a guest the way to sign in; under it the pages about returns and complaints.
   - Podpora (the headset): "Jsme tu pro vás", the e-mail (a click copies it), the help pages and the order status.
   The headset's small hover drop-down gives way to the panel on PC; phones keep their own bottom bar. A click with
   Ctrl / Cmd / Shift or the middle button keeps the browser's new tab for the orders link. */
(function(){
 'use strict';
 if(window.oklaHeaderPanels)return;
 var PC=window.matchMedia('(min-width:992px)');
 var MAIL='podpora@okla.cz';
 var T={
  cs:{close:'Zavřít',stay:'Pokračovat v nákupu',
   orders:'Stav objednávky',ordersLead:'Zadejte číslo zásilky a PSČ z doručovací adresy. Číslo zásilky najdete v e-mailu „Odeslaná zásilka“.',
   num:'Číslo zásilky',numPh:'např. Z123 456 789',psc:'PSČ',pscPh:'110 00',show:'Zobrazit stav',needNum:'Zadejte prosím číslo zásilky.',
   mine:'Moje objednávky',mineLead:'Všechny vaše objednávky na jednom místě.',signIn:'Máte u nás účet?',signInLead:'Po přihlášení uvidíte všechny své objednávky.',signInBtn:'Přihlásit se',
   more:'Potřebujete něco dalšího?',returns:'Vrácení zboží',complaint:'Reklamace',shipping:'Doprava a platba',contact:'Kontaktujte nás',
   support:'Podpora',supportTitle:'Jsme tu pro vás',supportLead:'Napište nám, rádi poradíme s výběrem i s objednávkou. Odpovídáme v pracovní dny obvykle do 24 hodin.',
   mail:'E-mail',copy:'Zkopírovat e-mail',copied:'Zkopírováno',form:'Kontaktní formulář',howto:'Jak nakupovat',help:'Nejčastější témata'},
  sk:{close:'Zavrieť',stay:'Pokračovať v nákupe',
   orders:'Stav objednávky',ordersLead:'Zadajte číslo zásielky a PSČ z doručovacej adresy. Číslo zásielky nájdete v e-maile „Odoslaná zásielka“.',
   num:'Číslo zásielky',numPh:'napr. Z123 456 789',psc:'PSČ',pscPh:'811 01',show:'Zobraziť stav',needNum:'Zadajte prosím číslo zásielky.',
   mine:'Moje objednávky',mineLead:'Všetky vaše objednávky na jednom mieste.',signIn:'Máte u nás účet?',signInLead:'Po prihlásení uvidíte všetky svoje objednávky.',signInBtn:'Prihlásiť sa',
   more:'Potrebujete niečo ďalšie?',returns:'Vrátenie tovaru',complaint:'Reklamácia',shipping:'Doprava a platba',contact:'Kontaktujte nás',
   support:'Podpora',supportTitle:'Sme tu pre vás',supportLead:'Napíšte nám, radi poradíme s výberom aj s objednávkou. Odpovedáme v pracovné dni zvyčajne do 24 hodín.',
   mail:'E-mail',copy:'Skopírovať e-mail',copied:'Skopírované',form:'Kontaktný formulár',howto:'Ako nakupovať',help:'Najčastejšie témy'},
  en:{close:'Close',stay:'Continue shopping',
   orders:'Order status',ordersLead:'Enter the parcel number and the post code of the delivery address. You will find the parcel number in the “Parcel sent” e-mail.',
   num:'Parcel number',numPh:'e.g. Z123 456 789',psc:'Post code',pscPh:'110 00',show:'Show status',needNum:'Please enter the parcel number.',
   mine:'My orders',mineLead:'All your orders in one place.',signIn:'Do you have an account?',signInLead:'Sign in to see all your orders.',signInBtn:'Sign in',
   more:'Need something else?',returns:'Returns',complaint:'Complaints',shipping:'Delivery and payment',contact:'Contact us',
   support:'Support',supportTitle:'We are here for you',supportLead:'Write to us, we are glad to help with choosing and with your order. We usually reply within 24 hours on working days.',
   mail:'E-mail',copy:'Copy the e-mail address',copied:'Copied',form:'Contact form',howto:'How to buy',help:'Common topics'},
  hu:{close:'Bezárás',stay:'Vásárlás folytatása',
   orders:'Rendelés állapota',ordersLead:'Adja meg a csomagszámot és a szállítási cím irányítószámát. A csomagszámot a „Csomag elküldve” e-mailben találja.',
   num:'Csomagszám',numPh:'pl. Z123 456 789',psc:'Irányítószám',pscPh:'1011',show:'Állapot megtekintése',needNum:'Kérjük, adja meg a csomagszámot.',
   mine:'Rendeléseim',mineLead:'Minden rendelése egy helyen.',signIn:'Van fiókja?',signInLead:'Bejelentkezés után láthatja az összes rendelését.',signInBtn:'Bejelentkezés',
   more:'Másra van szüksége?',returns:'Visszaküldés',complaint:'Reklamáció',shipping:'Szállítás és fizetés',contact:'Kapcsolat',
   support:'Ügyfélszolgálat',supportTitle:'Itt vagyunk önnek',supportLead:'Írjon nekünk, szívesen segítünk a választásban és a rendelésben. Munkanapokon általában 24 órán belül válaszolunk.',
   mail:'E-mail',copy:'E-mail-cím másolása',copied:'Másolva',form:'Kapcsolatfelvételi űrlap',howto:'Hogyan vásároljon',help:'Gyakori témák'}
 };
 function t(){var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';return T[l]||T.cs}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function icon(d,cls){var s='<svg class="'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">';d.split('|').forEach(function(p){s+='<path d="'+p+'"/>'});return s+'</svg>'}
 var X='M6 6l12 12M18 6 6 18',CHEV_R='m9 18 6-6-6-6',CHEV_L='m15 18-6-6 6-6',ARROW='M5 12h14|m13 6 6 6-6 6';
 var I={
  form:'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z',
  truck:'M3 7h11v9H3z|M14 10h4l3 3v3h-7|M7.5 18.5a1.5 1.5 0 1 0 0-.01|M17.5 18.5a1.5 1.5 0 1 0 0-.01',
  back:'M9 14 4 9l5-5|M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  shield:'M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6z|m9 12 2 2 4-4',
  bag:'M6 8h12l-1 12H7z|M9 8V6.5a3 3 0 0 1 6 0V8',
  box:'M12 3 20.5 7.5v9L12 21l-8.5-4.5v-9z|M3.5 7.5 12 12l8.5-4.5|M12 12v9',
  list:'M9 6h11|M9 12h11|M9 18h11|M4.5 6h.01|M4.5 12h.01|M4.5 18h.01',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  mail:'M4 6h16v12H4z|m4 7 8 6 8-6',
  copy:'M8.5 8.5h11v11h-11z|M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5',
  tick:'m5 12.5 4.5 4.5L19 7.5'
 };
 /* the same 3D cardboard parcel as the order steps */
 var PARCEL='<svg class="okla-hp__parcel" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 42 14 24 23 6 14Z" fill="#ebc996"/><path d="M6 14 24 23V43L6 34Z" fill="#cf9a5f"/><path d="M42 14 24 23V43L42 34Z" fill="#b8814a"/><path d="M17.2 8.4 35.2 17.4 30.8 19.6 12.8 10.6Z" fill="#f6e6c6"/></svg>';
 function guest(){return !!document.querySelector('#navigation a[data-testid="signin"],.top-navigation-bar .top-nav-button-login')}

 /* one panel: the shell of the cart panel (its classes, so the same look and motion), with our own inside */
 var panels={},current=null,closing=0;
 function shell(id){
  if(panels[id])return panels[id];
  var root=el('div','okla-cpn okla-hp');root.id='okla-'+id+'-panel';root.hidden=true;
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','okla-'+id+'-title');
  root.setAttribute('data-okla-i18n-skip','');
  var overlay=el('div','okla-cpn__overlay'),box=el('aside','okla-cpn__box'),head=el('header','okla-cpn__head');
  var h=el('h2','okla-cpn__title');h.id='okla-'+id+'-title';
  var close=el('button','okla-cpn__close');close.type='button';close.innerHTML=icon(X);
  head.append(h,close);
  var scroll=el('div','okla-cpn__scroll okla-hp__scroll');
  var foot=el('footer','okla-cpn__foot okla-hp__foot');
  var stay=el('button','okla-cpn__stay okla-hp__stay');stay.type='button';
  foot.append(stay);
  box.append(head,scroll,foot);root.append(overlay,box);document.body.appendChild(root);
  overlay.addEventListener('click',hide);close.addEventListener('click',hide);stay.addEventListener('click',hide);
  return panels[id]={root:root,h:h,close:close,scroll:scroll,stay:stay};
 }
 function link(href,ic,label,onClick){
  var a=el('a','okla-hp__link');a.href=href;
  a.innerHTML='<span class="okla-hp__ic">'+icon(I[ic])+'</span><span class="okla-hp__label"></span>'+icon(CHEV_R,'okla-hp__chev');
  a.querySelector('.okla-hp__label').textContent=label;
  if(onClick)a.addEventListener('click',function(e){if(e.button>0||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();onClick()});
  return a;
 }
 function section(title){var s=el('section','okla-hp__sec');if(title)s.appendChild(el('h3','okla-hp__h',title));return s}

 /* ---- Stav objednávky ---- */
 function fillOrders(p,w){
  var s=p.scroll;s.textContent='';
  var look=el('section','okla-hp__card okla-hp__lookup');
  var top=el('div','okla-hp__lookup-top');top.innerHTML=PARCEL;top.appendChild(el('p','okla-hp__lead',w.ordersLead));look.appendChild(top);
  var form=el('form','okla-hp__form');form.noValidate=true;
  var f1=el('label','okla-hp__field'),f2=el('label','okla-hp__field okla-hp__field--psc');
  f1.appendChild(el('span','okla-hp__flabel',w.num));var i1=el('input');i1.type='text';i1.name='num';i1.autocomplete='off';i1.placeholder=w.numPh;f1.appendChild(i1);
  f2.appendChild(el('span','okla-hp__flabel',w.psc));var i2=el('input');i2.type='text';i2.name='psc';i2.inputMode='numeric';i2.autocomplete='postal-code';i2.placeholder=w.pscPh;f2.appendChild(i2);
  var btn=el('button','okla-hp__btn');btn.type='submit';btn.innerHTML='<span></span>'+icon(ARROW);btn.firstChild.textContent=w.show;
  var err=el('p','okla-hp__err');err.hidden=true;
  form.append(f1,f2,btn);look.append(form,err);
  form.addEventListener('submit',function(e){
   e.preventDefault();
   var num=(i1.value||'').trim().replace(/\s+/g,''),psc=(i2.value||'').trim().replace(/\s+/g,'');
   if(!num){err.textContent=w.needNum;err.hidden=false;i1.focus();return}
   /* the order status page looks the parcel up and shows its steps */
   location.href='/stav-objednavky/?t='+encodeURIComponent(num)+'&status=expedovano'+(psc?'&psc='+encodeURIComponent(psc):'');
  });
  i1.addEventListener('input',function(){err.hidden=true});
  var acc=el('section','okla-hp__card okla-hp__account');
  if(guest()){
   var txt=el('div','okla-hp__acc-text');txt.append(el('strong','',w.signIn),el('span','',w.signInLead));
   var sb=el('button','okla-hp__ghost');sb.type='button';sb.innerHTML='<span class="okla-hp__ic">'+icon(I.user)+'</span><span></span>';sb.lastChild.textContent=w.signInBtn;
   sb.addEventListener('click',function(){hide();var b=document.querySelector('#header .okla-header-account');setTimeout(function(){if(b)b.click();else location.href='/login/'},380)});
   acc.append(txt,sb);
  }else{
   var mine=link('/klient/objednavky/','list',w.mine);mine.classList.add('okla-hp__link--big');
   mine.querySelector('.okla-hp__label').appendChild(el('small','',w.mineLead));
   acc.appendChild(mine);acc.classList.add('is-member');
  }
  var more=section(w.more),list=el('div','okla-hp__links');
  list.append(link('/vraceni-zbozi-a-odstoupeni/','back',w.returns),link('/reklamacni-rad/','shield',w.complaint),link('/doprava-a-platba/','truck',w.shipping),link('/kontakt/','form',w.contact));
  more.appendChild(list);
  if(guest())s.append(look,acc,more);else s.append(acc,look,more);
  p.focusAfter=guest()?i1:null;
 }

 /* ---- Podpora ---- */
 function copyText(text){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);
  return new Promise(function(ok,no){var a=document.createElement('textarea');a.value=text;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:-1000px;left:0;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')?ok():no()}catch(e){no(e)}a.remove()});
 }
 function fillSupport(p,w){
  var s=p.scroll;s.textContent='';
  var hero=el('section','okla-hp__hero');
  hero.append(el('p','okla-hp__hero-title',w.supportTitle),el('p','okla-hp__lead',w.supportLead));
  var mail=el('button','okla-hp__mail');mail.type='button';mail.title=w.copy;mail.setAttribute('aria-label',w.copy+': '+MAIL);
  mail.innerHTML='<span class="okla-hp__ic okla-hp__ic--blue">'+icon(I.mail)+'</span><span class="okla-hp__mail-text"><small></small><strong></strong></span><span class="okla-hp__copy">'+icon(I.copy)+'</span>';
  mail.querySelector('small').textContent=w.mail;mail.querySelector('strong').textContent=MAIL;
  mail.addEventListener('click',function(){
   if(mail.classList.contains('is-copied'))return;
   copyText(MAIL).then(function(){
    mail.classList.add('is-copied');mail.querySelector('small').textContent=w.copied;mail.querySelector('.okla-hp__copy').innerHTML=icon(I.tick);
    setTimeout(function(){mail.classList.remove('is-copied');mail.querySelector('small').textContent=w.mail;mail.querySelector('.okla-hp__copy').innerHTML=icon(I.copy)},1600);
   }).catch(function(){});
  });
  hero.appendChild(mail);
  var form=link('/kontakt/','form',w.form);form.classList.add('okla-hp__link--primary');
  var help=section(w.help),list=el('div','okla-hp__links');
  list.append(
   link('/stav-objednavky/','box',w.orders,function(){open('orders')}),
   link('/doprava-a-platba/','truck',w.shipping),
   link('/vraceni-zbozi-a-odstoupeni/','back',w.returns),
   link('/reklamacni-rad/','shield',w.complaint),
   link('/jak-nakupovat/','bag',w.howto)
  );
  help.appendChild(list);
  s.append(hero,form,help);
  p.focusAfter=null;
 }

 function open(id){
  var w=t(),p=shell(id);
  p.h.textContent=id==='orders'?w.orders:w.support;
  p.close.setAttribute('aria-label',w.close);
  p.stay.innerHTML=icon(CHEV_L)+'<span></span>';p.stay.lastChild.textContent=w.stay;
  if(id==='orders')fillOrders(p,w);else fillSupport(p,w);
  /* one panel at a time: the other one gives way at once */
  if(current&&current!==p){current.root.hidden=true;current.root.classList.remove('is-open','is-closing')}
  try{window.oklaCartPanel&&window.oklaCartPanel.close()}catch(e){}
  clearTimeout(closing);p.root.classList.remove('is-closing');
  p.root.hidden=false;current=p;document.documentElement.classList.add('okla-cpn-lock');
  requestAnimationFrame(function(){p.root.classList.add('is-open')});
  setTimeout(function(){try{(p.focusAfter||p.close).focus({preventScroll:true})}catch(e){}},p.focusAfter?650:0);
 }
 function hide(){
  var p=current;if(!p||p.root.hidden)return;
  p.root.classList.add('is-closing');
  closing=setTimeout(function(){p.root.hidden=true;p.root.classList.remove('is-open','is-closing');if(current===p)current=null;
   var cart=document.getElementById('okla-cart-panel');if(!cart||cart.hidden)document.documentElement.classList.remove('okla-cpn-lock')},520);
 }
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&current&&!current.root.hidden)hide()});

 /* the header's clipboard and headset on PC: open the panels (captured before the headset's own drop-down) */
 function target(e){
  var n=e.target&&e.target.closest&&e.target.closest('#header .header-top .okla-exact-header > .okla-header-orders, #header .header-top .okla-exact-header > .okla-header-support');
  return n&&PC.matches?n:null;
 }
 document.addEventListener('click',function(e){
  var n=target(e);if(!n)return;
  if(n.classList.contains('okla-header-orders')&&(e.button>0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
  e.preventDefault();e.stopImmediatePropagation();
  n.classList.remove('is-open');
  open(n.classList.contains('okla-header-orders')?'orders':'support');
 },true);
 /* the cart opening its own panel: ours gives way */
 document.addEventListener('click',function(e){if(current&&!current.root.hidden&&e.target&&e.target.closest&&e.target.closest('#header a.cart-count')){current.root.hidden=true;current.root.classList.remove('is-open','is-closing');current=null}},true);
 document.addEventListener('keydown',function(e){
  if(e.key!=='Enter'&&e.key!==' ')return;
  var n=target(e);if(!n||!n.classList.contains('okla-header-support')||e.target!==n)return;
  e.preventDefault();e.stopImmediatePropagation();open('support');
 },true);
 /* the headset's hover drop-down gives way to the panel on PC */
 function mark(){document.documentElement.classList.toggle('okla-hp-on',PC.matches)}
 mark();PC.addEventListener&&PC.addEventListener('change',function(){mark();if(!PC.matches)hide()});

 window.oklaHeaderPanels={open:open,close:hide};
})();
