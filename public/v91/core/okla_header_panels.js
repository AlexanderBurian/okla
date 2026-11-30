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
   support:'Podpora',supportTitle:'Napište nám',supportLead:'Poradíme s výběrem i s objednávkou. Odpovídáme v pracovní dny, obvykle do 24 hodin.',
   mail:'E-mail',copy:'Zkopírovat e-mail',copied:'Zkopírováno',form:'Kontaktní formulář',howto:'Jak nakupovat',help:'Další informace'},
  sk:{close:'Zavrieť',stay:'Pokračovať v nákupe',
   orders:'Stav objednávky',ordersLead:'Zadajte číslo zásielky a PSČ z doručovacej adresy. Číslo zásielky nájdete v e-maile „Odoslaná zásielka“.',
   num:'Číslo zásielky',numPh:'napr. Z123 456 789',psc:'PSČ',pscPh:'811 01',show:'Zobraziť stav',needNum:'Zadajte prosím číslo zásielky.',
   mine:'Moje objednávky',mineLead:'Všetky vaše objednávky na jednom mieste.',signIn:'Máte u nás účet?',signInLead:'Po prihlásení uvidíte všetky svoje objednávky.',signInBtn:'Prihlásiť sa',
   more:'Potrebujete niečo ďalšie?',returns:'Vrátenie tovaru',complaint:'Reklamácia',shipping:'Doprava a platba',contact:'Kontaktujte nás',
   support:'Podpora',supportTitle:'Napíšte nám',supportLead:'Poradíme s výberom aj s objednávkou. Odpovedáme v pracovné dni, zvyčajne do 24 hodín.',
   mail:'E-mail',copy:'Skopírovať e-mail',copied:'Skopírované',form:'Kontaktný formulár',howto:'Ako nakupovať',help:'Ďalšie informácie'},
  en:{close:'Close',stay:'Continue shopping',
   orders:'Order status',ordersLead:'Enter the parcel number and the post code of the delivery address. You will find the parcel number in the “Parcel sent” e-mail.',
   num:'Parcel number',numPh:'e.g. Z123 456 789',psc:'Post code',pscPh:'110 00',show:'Show status',needNum:'Please enter the parcel number.',
   mine:'My orders',mineLead:'All your orders in one place.',signIn:'Do you have an account?',signInLead:'Sign in to see all your orders.',signInBtn:'Sign in',
   more:'Need something else?',returns:'Returns',complaint:'Complaints',shipping:'Delivery and payment',contact:'Contact us',
   support:'Support',supportTitle:'Write to us',supportLead:'We help with choosing and with your order. We reply on working days, usually within 24 hours.',
   mail:'E-mail',copy:'Copy the e-mail address',copied:'Copied',form:'Contact form',howto:'How to buy',help:'More information'},
  hu:{close:'Bezárás',stay:'Vásárlás folytatása',
   orders:'Rendelés állapota',ordersLead:'Adja meg a csomagszámot és a szállítási cím irányítószámát. A csomagszámot a „Csomag elküldve” e-mailben találja.',
   num:'Csomagszám',numPh:'pl. Z123 456 789',psc:'Irányítószám',pscPh:'1011',show:'Állapot megtekintése',needNum:'Kérjük, adja meg a csomagszámot.',
   mine:'Rendeléseim',mineLead:'Minden rendelése egy helyen.',signIn:'Van fiókja?',signInLead:'Bejelentkezés után láthatja az összes rendelését.',signInBtn:'Bejelentkezés',
   more:'Másra van szüksége?',returns:'Visszaküldés',complaint:'Reklamáció',shipping:'Szállítás és fizetés',contact:'Kapcsolat',
   support:'Ügyfélszolgálat',supportTitle:'Írjon nekünk',supportLead:'Segítünk a választásban és a rendelésben. Munkanapokon, általában 24 órán belül válaszolunk.',
   mail:'E-mail',copy:'E-mail-cím másolása',copied:'Másolva',form:'Kapcsolatfelvételi űrlap',howto:'Hogyan vásároljon',help:'További információ'}
 };
 function t(){var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';return T[l]||T.cs}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function icon(d,cls){var s='<svg class="'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">';d.split('|').forEach(function(p){s+='<path d="'+p+'"/>'});return s+'</svg>'}
 var X='M6 6l12 12M18 6 6 18',CHEV_R='m9 18 6-6-6-6',CHEV_L='m15 18-6-6 6-6',ARROW='M5 12h14|m13 6 6 6-6 6';
 /* our pictograms: solid figures on the 24-unit grid, as the header's clipboard, headset and cart (cut-outs where a
    figure needs a detail) - no circles or tints behind them */
 var F=function(d){return '<path fill-rule="evenodd" d="'+d+'"/>'};
 var I={
  orders:F('M9 2h6a1.5 1.5 0 0 1 1.5 1.5V4H18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1.5v-.5A1.5 1.5 0 0 1 9 2Zm.5 2v1.6h5V4ZM15.8 10.2l-5 5-2.6-2.6-1.4 1.4 4 4 6.4-6.4Z'),
  form:F('M5 3.5h14A2.5 2.5 0 0 1 21.5 6v9a2.5 2.5 0 0 1-2.5 2.5h-8.2L6 21.3v-3.8H5A2.5 2.5 0 0 1 2.5 15V6A2.5 2.5 0 0 1 5 3.5Z'),
  truck:F('M2 6.5A1.5 1.5 0 0 1 3.5 5h9A1.5 1.5 0 0 1 14 6.5V8h3.3c.47 0 .9.22 1.2.6l2.2 2.9c.2.26.3.58.3.9v2.1a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 2 14.5ZM15.6 9.8v2.8h3.5l-2.1-2.8Z')+F('M7 16.7a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm10 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z'),
  back:F('M9.8 3.2v4.3h4.7a6.5 6.5 0 0 1 0 13H9v-2.8h5.5a3.7 3.7 0 0 0 0-7.4H9.8v4.3L2.8 8.9Z'),
  shield:F('M12 2.2 4 5.3v6c0 4.9 3.3 9 8 10.5 4.7-1.5 8-5.6 8-10.5v-6Zm3.8 6.6-5 5-2.6-2.6-1.4 1.4 4 4 6.4-6.4Z'),
  bag:F('M8 7v-.5a4 4 0 0 1 8 0V7h2.2a1.5 1.5 0 0 1 1.5 1.4l.8 11.5a2 2 0 0 1-2 2.1h-13a2 2 0 0 1-2-2.1l.8-11.5A1.5 1.5 0 0 1 5.8 7Zm2 0h4v-.5a2 2 0 0 0-4 0Z'),
  box:F('M12 2.6 20 6.6 12 10.6 4 6.6Z')+F('M3.3 8 11.1 11.9v9.4L3.3 17.4Z')+F('M20.7 8 12.9 11.9v9.4l7.8-3.9Z'),
  user:F('M12 12.2a4.6 4.6 0 1 0 0-9.2 4.6 4.6 0 0 0 0 9.2Zm0 1.9c-4.6 0-8.2 2.4-8.2 5.6v.5c0 .66.54 1.2 1.2 1.2h14c.66 0 1.2-.54 1.2-1.2v-.5c0-3.2-3.6-5.6-8.2-5.6Z'),
  mail:F('M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm2.3 1.2V9l7.7 5.1L19.7 9V7.2L12 12.3Z'),
  copy:F('M9.5 7h10A1.5 1.5 0 0 1 21 8.5v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 8 19.5v-11A1.5 1.5 0 0 1 9.5 7Z')+F('M4.5 3h9A1.5 1.5 0 0 1 15 4.5V5.4H9.5A3.1 3.1 0 0 0 6.4 8.5V17H4.5A1.5 1.5 0 0 1 3 15.5v-11A1.5 1.5 0 0 1 4.5 3Z'),
  tick:F('M19.6 5.8 9.4 16l-4.6-4.6-1.8 1.8 6.4 6.4L21.4 7.6Z')
 };
 function pict(k){return '<svg class="okla-hp__pi" viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>'}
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
  a.innerHTML='<span class="okla-hp__ic">'+pict(ic)+'</span><span class="okla-hp__label"></span>'+icon(CHEV_R,'okla-hp__chev');
  a.querySelector('.okla-hp__label').textContent=label;
  if(onClick)a.addEventListener('click',function(e){if(e.button>0||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();onClick()});
  return a;
 }
 function section(title){var s=el('section','okla-hp__sec');if(title)s.appendChild(el('h3','okla-hp__h',title));return s}

 /* ---- Stav objednávky ---- */
 function fillOrders(p,w){
  var s=p.scroll;s.textContent='';
  var look=el('section','okla-hp__card okla-hp__lookup');
  look.appendChild(el('p','okla-hp__lead okla-hp__lookup-lead',w.ordersLead));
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
   var sb=el('button','okla-hp__ghost');sb.type='button';sb.innerHTML='<span class="okla-hp__ic">'+pict('user')+'</span><span></span>';sb.lastChild.textContent=w.signInBtn;
   sb.addEventListener('click',function(){hide();var b=document.querySelector('#header .okla-header-account');setTimeout(function(){if(b)b.click();else location.href='/login/'},380)});
   acc.append(txt,sb);
  }else{
   var mine=link('/klient/objednavky/','orders',w.mine);mine.classList.add('okla-hp__link--big');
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
  mail.innerHTML='<span class="okla-hp__ic">'+pict('mail')+'</span><span class="okla-hp__mail-text"><small></small><strong></strong></span><span class="okla-hp__copy">'+pict('copy')+'</span>';
  mail.querySelector('small').textContent=w.mail;mail.querySelector('strong').textContent=MAIL;
  mail.addEventListener('click',function(){
   if(mail.classList.contains('is-copied'))return;
   copyText(MAIL).then(function(){
    mail.classList.add('is-copied');mail.querySelector('small').textContent=w.copied;mail.querySelector('.okla-hp__copy').innerHTML=pict('tick');
    setTimeout(function(){mail.classList.remove('is-copied');mail.querySelector('small').textContent=w.mail;mail.querySelector('.okla-hp__copy').innerHTML=pict('copy')},1600);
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
