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
 /* the words of the longer panels: the way of an order, the shop's promises (as on the shop's own pages) and the
    contact form (the same as on the contact page) */
 var T2={
  cs:{how:'Jak to probíhá',steps:[['Objednáno','Potvrzení vám přijde e-mailem hned po objednání.'],['Zpracování','Zboží připravíme a zabalíme na našem skladu v Ostravě.'],['Expedováno','Odesíláme zpravidla do 24 hodin v pracovní dny. Číslo zásilky vám přijde e-mailem.'],['Doručeno','Zásilku převezmete na výdejním místě nebo od kurýra.']],
   facts:[['truck','Doprava zdarma','od 2 000 Kč'],['back','Vrácení zboží','do 14 dnů'],['shield','Reklamace','24 měsíců']],
   hours:'Podpora: Po–Pá 9:00–17:00',fTitle:'Kontaktní formulář',fName:'Jméno a příjmení',fNamePh:'Jan Novák',fMail:'E-mail',fMailPh:'vas@email.cz',fTopic:'Téma',
   topics:['Dotaz k objednávce','Poradenství s výběrem','Reklamace nebo vrácení','Velkoobchod / spolupráce','Jiné'],fMsg:'Zpráva',fMsgPh:'S čím vám můžeme pomoci?',
   consent:'Souhlasím se zpracováním uvedených údajů za účelem vyřízení dotazu.',send:'Odeslat zprávu',sending:'Odesílám…',sent:'Zpráva byla odeslána. Ozveme se vám co nejdříve.',fail:'Zprávu se nepodařilo odeslat. Napište nám prosím na '},
  sk:{how:'Ako to prebieha',steps:[['Objednané','Potvrdenie vám príde e-mailom hneď po objednaní.'],['Spracovanie','Tovar pripravíme a zabalíme na našom sklade v Ostrave.'],['Expedované','Odosielame spravidla do 24 hodín v pracovné dni. Číslo zásielky vám príde e-mailom.'],['Doručené','Zásielku prevezmete na výdajnom mieste alebo od kuriéra.']],
   facts:[['truck','Doprava zdarma','od 2 000 Kč'],['back','Vrátenie tovaru','do 14 dní'],['shield','Reklamácia','24 mesiacov']],
   hours:'Podpora: Po–Pi 9:00–17:00',fTitle:'Kontaktný formulár',fName:'Meno a priezvisko',fNamePh:'Ján Novák',fMail:'E-mail',fMailPh:'vas@email.sk',fTopic:'Téma',
   topics:['Otázka k objednávke','Poradenstvo s výberom','Reklamácia alebo vrátenie','Veľkoobchod / spolupráca','Iné'],fMsg:'Správa',fMsgPh:'S čím vám môžeme pomôcť?',
   consent:'Súhlasím so spracovaním uvedených údajov na účel vybavenia otázky.',send:'Odoslať správu',sending:'Odosielam…',sent:'Správa bola odoslaná. Ozveme sa vám čo najskôr.',fail:'Správu sa nepodarilo odoslať. Napíšte nám prosím na '},
  en:{how:'How it goes',steps:[['Ordered','You get the confirmation by e-mail right after ordering.'],['Processing','We prepare and pack the goods in our warehouse in Ostrava.'],['Shipped','We usually ship within 24 hours on working days. The parcel number comes by e-mail.'],['Delivered','You pick the parcel up at a pick-up point or from the courier.']],
   facts:[['truck','Free delivery','from 2 000 Kč'],['back','Returns','within 14 days'],['shield','Complaints','24 months']],
   hours:'Support: Mon–Fri 9:00–17:00',fTitle:'Contact form',fName:'Full name',fNamePh:'Jan Novák',fMail:'E-mail',fMailPh:'you@email.com',fTopic:'Topic',
   topics:['Question about an order','Help with choosing','Complaint or return','Wholesale / cooperation','Other'],fMsg:'Message',fMsgPh:'How can we help?',
   consent:'I agree to the processing of the details above to handle my question.',send:'Send message',sending:'Sending…',sent:'The message has been sent. We will get back to you soon.',fail:'The message could not be sent. Please write to us at '},
  hu:{how:'Hogyan zajlik',steps:[['Megrendelve','A visszaigazolást a rendelés után azonnal e-mailben küldjük.'],['Feldolgozás','Az árut ostravai raktárunkban készítjük elő és csomagoljuk.'],['Feladva','Munkanapokon általában 24 órán belül feladjuk. A csomagszámot e-mailben küldjük.'],['Kézbesítve','A csomagot átvételi ponton vagy a futártól veszi át.']],
   facts:[['truck','Ingyenes szállítás','2 000 Kč felett'],['back','Visszaküldés','14 napon belül'],['shield','Reklamáció','24 hónap']],
   hours:'Ügyfélszolgálat: H–P 9:00–17:00',fTitle:'Kapcsolatfelvételi űrlap',fName:'Teljes név',fNamePh:'Kovács Anna',fMail:'E-mail',fMailPh:'on@email.hu',fTopic:'Téma',
   topics:['Kérdés a rendelésről','Segítség a választásban','Reklamáció vagy visszaküldés','Nagykereskedelem / együttműködés','Egyéb'],fMsg:'Üzenet',fMsgPh:'Miben segíthetünk?',
   consent:'Hozzájárulok a fenti adatok kezeléséhez a kérdés megválaszolása céljából.',send:'Üzenet küldése',sending:'Küldés…',sent:'Az üzenetet elküldtük. Hamarosan jelentkezünk.',fail:'Az üzenetet nem sikerült elküldeni. Kérjük, írjon nekünk: '}
 };
 function t2(){var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';return T2[l]||T2.cs}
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
  tick:F('M19.6 5.8 9.4 16l-4.6-4.6-1.8 1.8 6.4 6.4L21.4 7.6Z'),
  home:F('M12 2.8 2 11.2h2.8V21h5.4v-6.2h3.6V21h5.4v-9.8H22Z')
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

 /* the way of an order: four steps, each a pictogram on a thin line, its name and one sentence */
 function howItGoes(w2){
  var sec=section(w2.how),ol=el('ol','okla-hp__steps'),ics=['orders','box','truck','home'];
  w2.steps.forEach(function(st,k){
   var li=el('li','okla-hp__step');
   li.innerHTML='<span class="okla-hp__step-ic">'+pict(ics[k])+'</span><span class="okla-hp__step-text"><strong></strong><span></span></span>';
   li.querySelector('strong').textContent=st[0];li.querySelector('.okla-hp__step-text>span').textContent=st[1];
   ol.appendChild(li);
  });
  sec.appendChild(ol);return sec;
 }
 /* the shop's promises side by side: free delivery, returns, complaints */
 function facts(w2){
  var row=el('div','okla-hp__facts');
  w2.facts.forEach(function(f){
   var d=el('div','okla-hp__fact');d.innerHTML='<span class="okla-hp__fact-ic">'+pict(f[0])+'</span><strong></strong><span></span>';
   d.querySelector('strong').textContent=f[1];d.querySelector('span:last-child').textContent=f[2];row.appendChild(d);
  });
  return row;
 }

 /* ---- Stav objednávky ---- */
 function fillOrders(p,w){
  var w2=t2(),s=p.scroll;s.textContent='';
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
  list.append(link('/vraceni-zbozi-a-odstoupeni/','back',w.returns),link('/reklamacni-rad/','shield',w.complaint),link('/doprava-a-platba/','truck',w.shipping),link('/kontakt/','form',w.contact,function(){open('support')}));
  more.appendChild(list);
  if(guest())s.append(look,acc,howItGoes(w2),facts(w2),more);else s.append(acc,look,howItGoes(w2),facts(w2),more);
  p.focusAfter=guest()?i1:null;
 }

 /* ---- Podpora ---- */
 function copyText(text){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);
  return new Promise(function(ok,no){var a=document.createElement('textarea');a.value=text;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:-1000px;left:0;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')?ok():no()}catch(e){no(e)}a.remove()});
 }
 /* the contact form: the same fields and the same sending as the contact page (Shoptet's own mail form, formId 1),
    so the panel stays open and says whether it went */
 var ENDPOINT='/action/MailForm/SendEmail/',FORM_ID='1',CONSENT_ID='40';
 function contactForm(w2){
  var sec=el('section','okla-hp__card okla-hp__contact');
  sec.appendChild(el('h3','okla-hp__h',w2.fTitle));
  var form=el('form','okla-hp__cform');form.action=ENDPOINT;form.method='post';
  function field(label,node,full){var f=el('label','okla-hp__field'+(full?' okla-hp__field--full':''));f.append(el('span','okla-hp__flabel',label),node);return f}
  var name=el('input');name.type='text';name.name='fullName';name.autocomplete='name';name.required=true;name.placeholder=w2.fNamePh;
  var mail=el('input');mail.type='email';mail.name='email';mail.autocomplete='email';mail.required=true;mail.placeholder=w2.fMailPh;
  var topic=el('select');topic.name='topic';w2.topics.forEach(function(x){topic.appendChild(el('option','',x))});
  var msg=el('textarea');msg.name='message';msg.rows=5;msg.required=true;msg.placeholder=w2.fMsgPh;
  var cons=el('label','okla-hp__consent');var cb=el('input');cb.type='checkbox';cb.required=true;cons.append(cb,el('span','',w2.consent));
  var trap=el('input','okla-hp__trap');trap.type='text';trap.name='surname';trap.tabIndex=-1;trap.autocomplete='off';trap.setAttribute('aria-hidden','true');
  var send=el('button','okla-hp__btn');send.type='submit';send.innerHTML='<span></span>'+icon(ARROW);send.firstChild.textContent=w2.send;
  var status=el('p','okla-hp__status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  form.append(field(w2.fName,name),field(w2.fMail,mail),field(w2.fTopic,topic,true),field(w2.fMsg,msg,true),cons,trap,send,status);
  form.addEventListener('submit',function(e){
   e.preventDefault();
   if(!form.checkValidity()){form.reportValidity();return}
   send.disabled=true;send.firstChild.textContent=w2.sending;status.textContent='';status.className='okla-hp__status';
   var body=new URLSearchParams();
   body.set('formId',FORM_ID);body.set('fullName',name.value.trim());body.set('email',mail.value.trim());body.set('surname',trap.value);
   body.set('message','Téma: '+topic.value+'\n\n'+msg.value.trim());body.append('consents[]',CONSENT_ID);
   try{if(window.shoptet&&shoptet.csrf&&shoptet.csrf.token)body.set('__csrf__',shoptet.csrf.token)}catch(err){}
   fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json, text/javascript, */*; q=0.01'},body:body.toString(),credentials:'same-origin'})
    .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.text()})
    .then(function(text){
     if(/"errors?"\s*:\s*\[[^\]]+\]|has-error|js-error/i.test(text||''))throw new Error('form error');
     form.reset();status.textContent=w2.sent;status.classList.add('is-success');
    })
    .catch(function(){status.textContent=w2.fail;var a=el('a','',MAIL);a.href='mailto:'+MAIL;status.appendChild(a);status.classList.add('is-error')})
    .then(function(){send.disabled=false;send.firstChild.textContent=w2.send});
  });
  sec.appendChild(form);
  return sec;
 }
 function fillSupport(p,w){
  var w2=t2(),s=p.scroll;s.textContent='';
  var hero=el('section','okla-hp__hero');
  hero.append(el('p','okla-hp__hero-title',w.supportTitle),el('p','okla-hp__lead',w.supportLead),el('p','okla-hp__hours',w2.hours));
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
  var help=section(w.help),list=el('div','okla-hp__links');
  list.append(
   link('/stav-objednavky/','box',w.orders,function(){open('orders')}),
   link('/doprava-a-platba/','truck',w.shipping),
   link('/vraceni-zbozi-a-odstoupeni/','back',w.returns),
   link('/reklamacni-rad/','shield',w.complaint),
   link('/jak-nakupovat/','bag',w.howto)
  );
  help.appendChild(list);
  s.append(hero,contactForm(w2),facts(w2),help);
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
