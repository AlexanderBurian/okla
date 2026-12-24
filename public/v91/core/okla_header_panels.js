/* Okla – PC header: "Stav objednávky" and "Podpora" open beside the page, as the cart does (okla_cart_panel.js): the
   same panel on the right, full height, over the dimmed and blurred page, sliding in calmly (okla_header_panels.css
   adds only what is inside).
   Both look like the cart panel: a sentence and the green bar under the title (here: whether we ship / answer today), rows like the cart's
   products (a grey square with our solid pictogram, a name, one line), "Pokračovat v nákupu" and one blue way on at
   the bottom.
   - Stav objednávky (the clipboard): the parcel lookup (the same as the /stav-objednavky/ page, which then shows the
     steps), the way of an order as a vertical timeline (four steps joined by a line), the help pages with the shop's promises; at the bottom "Přihlásit se"
     (a guest) or "Moje objednávky" (a customer).
   - Podpora (the headset): the e-mail as a row (a click copies it) with the hours, the contact form (sent with
     "Odeslat zprávu" at the bottom), the help pages.
   The headset's small hover drop-down gives way to the panel on PC; phones keep their own bottom bar. A click with
   Ctrl / Cmd / Shift or the middle button keeps the browser's new tab for the orders link. */
(function(){
 'use strict';
 if(window.oklaHeaderPanels)return;
 var PC=window.matchMedia('(min-width:992px)');
 var MAIL='info@okla.cz';
 var T={
  cs:{close:'Zavřít',stay:'Pokračovat v nákupu',stayLink:'Nebo pokračovat v nákupu',
   orders:'Stav objednávky',ordersLead:'Zadejte číslo zásilky a PSČ z doručovací adresy. Číslo zásilky najdete v e-mailu „Odeslaná zásilka“.',
   num:'Číslo zásilky',numPh:'např. Z 123 4567 890',psc:'PSČ',pscPh:'110 00',show:'Zobrazit stav',needNum:'Zadejte prosím číslo zásilky.',needPsc:'Pro ověření zadejte i PSČ.',
   mine:'Moje objednávky',mineLead:'Všechny vaše objednávky na jednom místě.',signIn:'Máte u nás účet?',signInLead:'Po přihlášení uvidíte všechny své objednávky.',signInBtn:'Přihlásit se',
   more:'Potřebujete něco dalšího?',returns:'Vrácení zboží',complaint:'Reklamace',shipping:'Doprava a platba',contact:'Kontaktujte nás',
   support:'Podpora',supportTitle:'Napište nám',supportLead:'Poradíme s výběrem i s objednávkou. Odpovídáme v pracovní dny, obvykle do 24 hodin.',
   mail:'E-mail',copy:'Zkopírovat e-mail',copied:'Zkopírováno',form:'Kontaktní formulář',howto:'Jak nakupovat',help:'Další informace'},
  sk:{close:'Zavrieť',stay:'Pokračovať v nákupe',stayLink:'Alebo pokračovať v nákupe',
   orders:'Stav objednávky',ordersLead:'Zadajte číslo zásielky a PSČ z doručovacej adresy. Číslo zásielky nájdete v e-maile „Odoslaná zásielka“.',
   num:'Číslo zásielky',numPh:'napr. Z 123 4567 890',psc:'PSČ',pscPh:'811 01',show:'Zobraziť stav',needNum:'Zadajte prosím číslo zásielky.',needPsc:'Na overenie zadajte aj PSČ.',
   mine:'Moje objednávky',mineLead:'Všetky vaše objednávky na jednom mieste.',signIn:'Máte u nás účet?',signInLead:'Po prihlásení uvidíte všetky svoje objednávky.',signInBtn:'Prihlásiť sa',
   more:'Potrebujete niečo ďalšie?',returns:'Vrátenie tovaru',complaint:'Reklamácia',shipping:'Doprava a platba',contact:'Kontaktujte nás',
   support:'Podpora',supportTitle:'Napíšte nám',supportLead:'Poradíme s výberom aj s objednávkou. Odpovedáme v pracovné dni, zvyčajne do 24 hodín.',
   mail:'E-mail',copy:'Skopírovať e-mail',copied:'Skopírované',form:'Kontaktný formulár',howto:'Ako nakupovať',help:'Ďalšie informácie'},
  en:{close:'Close',stay:'Continue shopping',stayLink:'Or continue shopping',
   orders:'Order status',ordersLead:'Enter the parcel number and the post code of the delivery address. You will find the parcel number in the “Parcel sent” e-mail.',
   num:'Parcel number',numPh:'e.g. Z 123 4567 890',psc:'Post code',pscPh:'110 00',show:'Show status',needNum:'Please enter the parcel number.',needPsc:'To verify, also enter the post code.',
   mine:'My orders',mineLead:'All your orders in one place.',signIn:'Do you have an account?',signInLead:'Sign in to see all your orders.',signInBtn:'Sign in',
   more:'Need something else?',returns:'Returns',complaint:'Complaints',shipping:'Delivery and payment',contact:'Contact us',
   support:'Support',supportTitle:'Write to us',supportLead:'We help with choosing and with your order. We reply on working days, usually within 24 hours.',
   mail:'E-mail',copy:'Copy the e-mail address',copied:'Copied',form:'Contact form',howto:'How to buy',help:'More information'},
  hu:{close:'Bezárás',stay:'Vásárlás folytatása',stayLink:'Vagy folytassa a vásárlást',
   orders:'Rendelés állapota',ordersLead:'Adja meg a csomagszámot és a szállítási cím irányítószámát. A csomagszámot a „Csomag elküldve” e-mailben találja.',
   num:'Csomagszám',numPh:'pl. Z 123 4567 890',psc:'Irányítószám',pscPh:'1011',show:'Állapot megtekintése',needNum:'Kérjük, adja meg a csomagszámot.',needPsc:'Az ellenőrzéshez adja meg az irányítószámot is.',
   mine:'Rendeléseim',mineLead:'Minden rendelése egy helyen.',signIn:'Van fiókja?',signInLead:'Bejelentkezés után láthatja az összes rendelését.',signInBtn:'Bejelentkezés',
   more:'Másra van szüksége?',returns:'Visszaküldés',complaint:'Reklamáció',shipping:'Szállítás és fizetés',contact:'Kapcsolat',
   support:'Ügyfélszolgálat',supportTitle:'Írjon nekünk',supportLead:'Segítünk a választásban és a rendelésben. Munkanapokon, általában 24 órán belül válaszolunk.',
   mail:'E-mail',copy:'E-mail-cím másolása',copied:'Másolva',form:'Kapcsolatfelvételi űrlap',howto:'Hogyan vásároljon',help:'További információ'},
  ro:{close:'Închide',stay:'Continuă cumpărăturile',stayLink:'Sau continuă cumpărăturile',
   orders:'Starea comenzii',ordersLead:'Introdu numărul coletului și codul poștal al adresei de livrare. Numărul coletului îl găsești în e-mailul „Colet expediat”.',
   num:'Numărul coletului',numPh:'ex. Z 123 4567 890',psc:'Cod poștal',pscPh:'110 00',show:'Vezi starea',needNum:'Te rugăm să introduci numărul coletului.',needPsc:'Pentru verificare introdu și codul poștal.',
   mine:'Comenzile mele',mineLead:'Toate comenzile într-un singur loc.',signIn:'Ai cont?',signInLead:'După autentificare îți vezi toate comenzile.',signInBtn:'Autentificare',
   more:'Ai nevoie de altceva?',returns:'Returnarea produselor',complaint:'Reclamație',shipping:'Livrare și plată',contact:'Contact',
   support:'Asistență clienți',supportTitle:'Scrie-ne',supportLead:'Te ajutăm să alegi și îți răspundem despre comandă. Răspundem în zilele lucrătoare, de obicei în 24 de ore.',
   mail:'E-mail',copy:'Copiază adresa de e-mail',copied:'Copiat',form:'Formular de contact',howto:'Cum cumperi',help:'Mai multe informații'}
 };
 /* the words of the longer panels: the way of an order, the shop's promises (as on the shop's own pages) and the
    contact form (the same as on the contact page) */
 var T2={
  cs:{fTitle:'Kontaktní formulář',fName:'Jméno a příjmení',fNamePh:'Jan Novák',fMail:'E-mail',fMailPh:'vas@email.cz',fTopic:'Téma',
   topics:['Dotaz k objednávce','Poradenství s výběrem','Reklamace nebo vrácení','Velkoobchod / spolupráce','Jiné'],fMsg:'Zpráva',fMsgPh:'S čím vám můžeme pomoci?',
   consent:'Souhlasím se zpracováním uvedených údajů za účelem vyřízení dotazu.',send:'Odeslat zprávu',sending:'Odesílám…',sent:'Zpráva byla odeslána. Ozveme se vám co nejdříve.',fail:'Zprávu se nepodařilo odeslat. Napište nám prosím na '},
  sk:{fTitle:'Kontaktný formulár',fName:'Meno a priezvisko',fNamePh:'Ján Novák',fMail:'E-mail',fMailPh:'vas@email.sk',fTopic:'Téma',
   topics:['Otázka k objednávke','Poradenstvo s výberom','Reklamácia alebo vrátenie','Veľkoobchod / spolupráca','Iné'],fMsg:'Správa',fMsgPh:'S čím vám môžeme pomôcť?',
   consent:'Súhlasím so spracovaním uvedených údajov na účel vybavenia otázky.',send:'Odoslať správu',sending:'Odosielam…',sent:'Správa bola odoslaná. Ozveme sa vám čo najskôr.',fail:'Správu sa nepodarilo odoslať. Napíšte nám prosím na '},
  en:{fTitle:'Contact form',fName:'Full name',fNamePh:'Jan Novák',fMail:'E-mail',fMailPh:'you@email.com',fTopic:'Topic',
   topics:['Question about an order','Help with choosing','Complaint or return','Wholesale / cooperation','Other'],fMsg:'Message',fMsgPh:'How can we help?',
   consent:'I agree to the processing of the details above to handle my question.',send:'Send message',sending:'Sending…',sent:'The message has been sent. We will get back to you soon.',fail:'The message could not be sent. Please write to us at '},
  hu:{fTitle:'Kapcsolatfelvételi űrlap',fName:'Teljes név',fNamePh:'Kovács Anna',fMail:'E-mail',fMailPh:'on@email.hu',fTopic:'Téma',
   topics:['Kérdés a rendelésről','Segítség a választásban','Reklamáció vagy visszaküldés','Nagykereskedelem / együttműködés','Egyéb'],fMsg:'Üzenet',fMsgPh:'Miben segíthetünk?',
   consent:'Hozzájárulok a fenti adatok kezeléséhez a kérdés megválaszolása céljából.',send:'Üzenet küldése',sending:'Küldés…',sent:'Az üzenetet elküldtük. Hamarosan jelentkezünk.',fail:'Az üzenetet nem sikerült elküldeni. Kérjük, írjon nekünk: '},
  ro:{fTitle:'Formular de contact',fName:'Nume și prenume',fNamePh:'Ana Popescu',fMail:'E-mail',fMailPh:'tu@email.ro',fTopic:'Subiect',
   topics:['Întrebare despre comandă','Ajutor la alegere','Reclamație sau returnare','Angro / colaborare','Altceva'],fMsg:'Mesaj',fMsgPh:'Cu ce te putem ajuta?',
   consent:'Sunt de acord cu prelucrarea datelor de mai sus pentru a primi răspuns la întrebare.',send:'Trimite mesajul',sending:'Se trimite…',sent:'Mesajul a fost trimis. Îți răspundem în curând.',fail:'Mesajul nu a putut fi trimis. Te rugăm să ne scrii la '}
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

 /* one panel: the cart panel's shell and its parts (its classes, so the same look and motion): under the title the
    free delivery sentence and the green bar, then rows like the cart's products (a grey square with our pictogram, a
    name, one line under it), at the bottom two buttons side by side */
 var panels={},current=null,closing=0;
 var SHIP={cs:['Ještě {x} do dopravy zdarma','Doprava je na nás'],sk:['Ešte {x} do dopravy zadarmo','Doprava je na nás'],en:['{x} more to free delivery','Delivery is on us'],hu:['Még {x} az ingyenes szállításig','A szállítást mi álljuk'],ro:['Încă {x} până la livrarea gratuită','Livrarea este din partea noastră']};
 var LIMIT=0; /* zero means no confirmed free-delivery threshold */
 function money(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function amount(s){var m=String(s||'').replace(/\s+/g,' ').match(/(\d[\d\s .]*(?:,\d+)?)/);return m?parseFloat(m[1].replace(/[\s .]/g,'').replace(',','.')):0}
 /* what is in the cart now: the header cart's own total (Shoptet keeps it current), else the shop's data layer */
 /* the green bar in these two panels is not about delivery: it says whether we work today (Prague time, Czech public
    holidays): a working day - the bar full, "Dnes odesíláme / odpovídáme, zpravidla / obvykle do 24 hodin" (the shop's
    own promises); a weekend or a holiday - "v nejbližší pracovní den", the bar filling up to the next working morning */
 var WORK={
  cs:{orders:['Dnes odesíláme – zpravidla do 24 hodin','Odešleme v nejbližší pracovní den'],support:['Dnes odpovídáme – obvykle do 24 hodin','Odpovíme v nejbližší pracovní den']},
  sk:{orders:['Dnes odosielame – spravidla do 24 hodín','Odošleme v najbližší pracovný deň'],support:['Dnes odpovedáme – zvyčajne do 24 hodín','Odpovieme v najbližší pracovný deň']},
  en:{orders:['We ship today – usually within 24 hours','We ship on the next working day'],support:['We answer today – usually within 24 hours','We answer on the next working day']},
  hu:{orders:['Ma feladjuk – általában 24 órán belül','A következő munkanapon adjuk fel'],support:['Ma válaszolunk – általában 24 órán belül','A következő munkanapon válaszolunk']},
  ro:{orders:['Expediem astăzi – de regulă în 24 de ore','Expediem în următoarea zi lucrătoare'],support:['Răspundem astăzi – de obicei în 24 de ore','Răspundem în următoarea zi lucrătoare']}
 };
 function pragueNow(){
  try{var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};
   f.forEach(function(x){o[x.type]=x.value});return new Date(+o.year,+o.month-1,+o.day,+o.hour%24,+o.minute)}catch(e){return new Date()}
 }
 function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da)}
 function workday(d){
  var w=d.getDay();if(w===0||w===6)return false;
  var md=(d.getMonth()+1)+'-'+d.getDate();
  if(['1-1','5-1','5-8','7-5','7-6','9-28','10-28','11-17','12-24','12-25','12-26'].indexOf(md)>=0)return false;
  var e=easter(d.getFullYear()),gf=new Date(e),em=new Date(e);gf.setDate(e.getDate()-2);em.setDate(e.getDate()+1);
  return !(d.toDateString()===gf.toDateString()||d.toDateString()===em.toDateString());
 }
 function drawWork(p,id){
  var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs',w=(WORK[l]||WORK.cs)[id==='orders'?'orders':'support'];
  var now=pragueNow(),on=workday(now),frac=1;
  if(!on){
   /* from the start of the days off to the next working morning */
   var start=new Date(now.getFullYear(),now.getMonth(),now.getDate());while(!workday(new Date(start.getTime()-864e5)))start=new Date(start.getTime()-864e5);
   var next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);while(!workday(next))next=new Date(next.getTime()+864e5);
   frac=Math.max(.06,Math.min(1,(now-start)/(next-start)));
  }
  p.ship.querySelector('.okla-cpn__ship-text').textContent=on?w[0]:w[1];
  p.ship.classList.add('is-done');p.ship.classList.add('okla-hp__work');
  var fill=p.ship.querySelector('.okla-cpn__fill');fill.style.width='0%';
  var wv=(frac*100).toFixed(1)+'%';
  requestAnimationFrame(function(){requestAnimationFrame(function(){fill.style.width=wv})});
 }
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
  var ship=el('div','okla-cpn__ship');ship.innerHTML='<p class="okla-cpn__ship-text"></p><div class="okla-cpn__track"><span class="okla-cpn__fill"></span></div>';
  var body=el('div','okla-hp__body');
  scroll.append(ship,body);
  var foot=el('footer','okla-cpn__foot okla-hp__foot');
  var stay=el('button','okla-cpn__stay');stay.type='button';
  var go=el('a','okla-cpn__go');go.href='#';
  var btns=el('div','okla-cpn__btns');btns.append(go,stay);foot.append(btns);
  box.append(head,scroll,foot);root.append(overlay,box);document.body.appendChild(root);
  overlay.addEventListener('click',hide);close.addEventListener('click',hide);stay.addEventListener('click',hide);
  return panels[id]={root:root,h:h,close:close,scroll:scroll,ship:ship,body:body,stay:stay,go:go};
 }
 /* a row like the cart's product: the grey square with the pictogram, the name and one line; the whole row is the link */
 function row(href,ic,name,line,onClick){
  var a=el(href?'a':'div','okla-hp__row');if(href)a.href=href;
  a.innerHTML='<span class="okla-hp__tile">'+pict(ic)+'</span><span class="okla-hp__rtext"><span class="okla-hp__rname"></span><span class="okla-hp__rline"></span></span>'+(href?icon(CHEV_R,'okla-hp__chev'):'');
  a.querySelector('.okla-hp__rname').textContent=name;
  if(line)a.querySelector('.okla-hp__rline').textContent=line;else a.querySelector('.okla-hp__rline').remove();
  if(onClick)a.addEventListener('click',function(e){if(e.button>0||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();onClick()});
  return a;
 }
 /* a heading as the cart's "Doplňte si k nákupu" */
 function section(title){var s=el('section','okla-hp__sec');if(title)s.appendChild(el('h3','okla-hp__h',title));return s}
 function footButton(p,label,href,onClick){
  p.go.innerHTML='<span></span>'+icon(CHEV_R);p.go.firstChild.textContent=label;p.go.href=href||'#';
  p.go.onclick=onClick?function(e){if(e.button>0||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();onClick()}:null;
 }

 /* ---- colour and a little life in both panels (in the manner of the big shops' cart drawers):
    - "Mohlo by se vám hodit": one product card at a time on a light blue card, arrows to go through five of our bold
      products, the visitor's price, "Přidat" (into the cart through the shop's own cart action, then the cart panel opens);
    - a light yellow card with our shopping cart picture: in Stav objednávky the 2-year warranty, in Podpora the chat assistant ---- */
 /* the shop's own texts and recommended products, written in Shoptet (okla_shop_info.js); cb(info, tr) once read */
 function info(cb){var S=window.oklaShopInfo;if(S)S().then(function(v){if(v)cb(v,S.tr)})}
 function line(a,text){if(!text)return;var l=a.querySelector('.okla-hp__rline');if(!l){l=el('span','okla-hp__rline');a.querySelector('.okla-hp__rtext').appendChild(l)}l.textContent=text}
 /* the promises' lines: the delivery's name and line, the returns' and complaints' lines */
 function factLines(v,tr,ship,ret,com){var f=v.facts;if(f[0])line(ship,tr(f[0][0])+' '+tr(f[0][1]));if(f[1])line(ret,tr(f[1][1]));if(f[2])line(com,tr(f[2][1]))}
 var XT={
  cs:{add:'Přidat',adding:'Přidávám…',prev:'Předchozí',next:'Další',
   warrT:'2 roky záruka',warrL:'Na zboží pro spotřebitele. Reklamaci vyřídíte online.',warrB:'Reklamace',
   chatT:'Zeptejte se asistenta',chatL:'Odpoví hned, i večer a o víkendu.',chatB:'Zeptat se'},
  sk:{add:'Pridať',adding:'Pridávam…',prev:'Predchádzajúce',next:'Ďalšie',
   warrT:'2 roky záruka',warrL:'Na tovar pre spotrebiteľov. Reklamáciu vybavíte online.',warrB:'Reklamácia',
   chatT:'Opýtajte sa asistenta',chatL:'Odpovie hneď, aj večer a cez víkend.',chatB:'Opýtať sa'},
  en:{add:'Add',adding:'Adding…',prev:'Previous',next:'Next',
   warrT:'2-year warranty',warrL:'On consumer goods. Claims are handled online.',warrB:'Claims',
   chatT:'Ask our assistant',chatL:'It answers right away, evenings and weekends too.',chatB:'Ask'},
  hu:{add:'Hozzáadás',adding:'Hozzáadás…',prev:'Előző',next:'Következő',
   warrT:'2 év garancia',warrL:'Fogyasztói termékekre. A reklamációt online intézheti.',warrB:'Reklamáció',
   chatT:'Kérdezze az asszisztenst',chatL:'Azonnal válaszol, este és hétvégén is.',chatB:'Kérdezek'},
  ro:{add:'Adaugă',adding:'Se adaugă…',prev:'Înapoi',next:'Înainte',
   warrT:'Garanție 2 ani',warrL:'La produsele pentru consumatori. Rezolvi reclamația online.',warrB:'Reclamație',
   chatT:'Întreabă asistentul',chatL:'Răspunde imediat, și seara, și în weekend.',chatB:'Întreabă'}
 };
 function xt(){var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';return XT[l]||XT.cs}
 function catalogItem(u){var c=window.OKLA_V86_CATALOG||{};for(var k in c){var x=c[k];if(x&&x.url&&x.url.indexOf(u)>=0&&x.pid&&x.prc&&x.available!==false)return x}return null}
 function recCard(){
  var x=xt(),base=window.__oklaAssetBase||'';
  var sec=el('section','okla-hp__rec');sec.hidden=true;var head=el('h3','okla-hp__h');sec.appendChild(head);
  var card=el('div','okla-hp__rcard'),prev=el('button','okla-hp__rnav okla-hp__rnav--prev'),next=el('button','okla-hp__rnav okla-hp__rnav--next');
  prev.type=next.type='button';prev.setAttribute('aria-label',x.prev);next.setAttribute('aria-label',x.next);
  prev.innerHTML=icon('M15 6l-6 6 6 6');next.innerHTML=icon(CHEV_R);
  var view=el('div','okla-hp__rview');card.append(prev,view,next);sec.appendChild(card);
  var list=[],i=0;
  function draw(){
   var it=list[i];view.textContent='';if(!it)return;
   var pic=el('a','okla-hp__rpic');pic.href=it.x.url;var im=el('img');var cut=window.oklaShopInfo.cut(it.x.image);im.src=cut?base+'v91/img/cut/'+cut+'.webp':String(it.x.image||'').replace(/([?&])x=\d+&y=\d+/,'$1x=480&y=480');if(!cut)im.className='okla-hp__rpic-photo';im.alt='';im.decoding='async';pic.appendChild(im);
   var tx=el('div','okla-hp__rtx'),nm=el('a','okla-hp__rnm',it.x.name);nm.href=it.x.url;
   var pr=el('span','okla-hp__rpr',money(it.x.price)),btn=el('button','okla-hp__radd',x.add);btn.type='button';
   btn.addEventListener('click',function(){
    if(btn.disabled)return;btn.disabled=true;btn.textContent=x.adding;
    var f=new URLSearchParams();f.set('productId',it.x.pid);f.set('priceId',it.x.prc);f.set('amount','1');f.set('language','cs');
    var tk='';try{tk=(window.shoptet&&shoptet.csrf&&shoptet.csrf.token)||''}catch(e){}if(tk)f.set('__csrf__',tk);
    window.__oklaXsellAdding=true;
    fetch('/action/Cart/addCartItem/',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json, text/html'},body:f.toString()})
     .then(function(r){if(!r.ok)throw 0;
      try{if(window.shoptet&&shoptet.cartShared&&shoptet.cartShared.getCartContent)shoptet.cartShared.getCartContent()}catch(e){}
      setTimeout(function(){window.__oklaXsellAdding=false},400);
      hide();setTimeout(function(){try{window.oklaCartPanel&&window.oklaCartPanel.open()}catch(e){}},420);
     }).catch(function(){window.__oklaXsellAdding=false;btn.disabled=false;btn.textContent=x.add});
   });
   tx.append(nm,pr,btn);view.append(pic,tx);
   prev.hidden=next.hidden=list.length<2;
  }
  prev.addEventListener('click',function(){i=(i-1+list.length)%list.length;draw()});
  next.addEventListener('click',function(){i=(i+1)%list.length;draw()});
  /* the products recommended in Shoptet (okla_shop_info.js), those the shop has in stock */
  info(function(v,tr){
   head.textContent=tr(v.recTitle||'');
   function fill(){list=v.products.map(function(u){var it=catalogItem(u);return it?{x:it}:null}).filter(Boolean);sec.hidden=!list.length;i=0;draw()}
   fill();if(!list.length&&window.oklaLiveCatalog&&window.oklaLiveCatalog.ready)window.oklaLiveCatalog.ready.then(fill);
  });
  return sec;
 }
 function mascotCard(kind){
  var x=xt(),base=window.__oklaAssetBase||'',isChat=kind==='chat';
  var box=el('section','okla-hp__promo okla-hp__promo--'+kind);
  var im=el('img','okla-hp__pimg');im.src=base+(isChat?'v91/img/okla-hp-robot.webp':'v91/img/okla-hp-shield.webp');im.alt='';im.decoding='async';
  var tx=el('div','okla-hp__ptx');tx.append(el('strong','okla-hp__pt',isChat?x.chatT:x.warrT),el('span','okla-hp__pl',isChat?x.chatL:x.warrL));
  var a=el('a','okla-hp__pbtn',isChat?x.chatB:x.warrB);a.href=isChat?'/kontakt/':'/reklamace/';
  if(isChat)a.addEventListener('click',function(e){
   var host=document.querySelector('okla-ai-chat'),root=host&&host.shadowRoot,l=root&&root.querySelector('.launcher');
   if(!l)return;e.preventDefault();hide();setTimeout(function(){var pn=root.querySelector('.panel');if(!(pn&&pn.classList.contains('open')))l.click()},420);
  });
  box.append(im,tx,a);return box;
 }

 /* ---- Stav objednávky ---- */
 function fillOrders(p,w){
  var w2=t2(),b=p.body;b.textContent='';
  /* the parcel lookup: the sentence, the two fields, our blue button */
  var look=section(w.orders);look.classList.add('okla-hp__lookup');look.querySelector('.okla-hp__h').remove();
  look.appendChild(el('p','okla-hp__lead',w.ordersLead));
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
   if(!/^\d{4,5}$/.test(psc)){err.textContent=w.needPsc;err.hidden=false;i2.focus();return}
   /* checked by the status page (okla_order_status.js); the post code never goes into the address */
   try{sessionStorage.setItem('okla-parcel-zip',JSON.stringify({n:num,zip:psc}))}catch(e){}
   location.href='/stav-objednavky/?t='+encodeURIComponent(num);
  });
  [i1,i2].forEach(function(i){i.addEventListener('input',function(){err.hidden=true})});
  /* the way of an order: four rows like products */
  var how=section(null),ics=['orders','box','truck','home'];how.classList.add('okla-hp__sec--timeline');how.hidden=true;
  /* help: the shop's promises in the rows' lines */
  var more=section(w.more),ret=row('/vraceni-zbozi-a-odstoupeni/','back',w.returns,null),com=row('/reklamacni-rad/','shield',w.complaint,null),ship=row('/doprava-a-platba/','truck',w.shipping,null);
  more.append(ret,com,ship,row('/kontakt/','form',w.contact,MAIL,function(){open('support')}));
  /* the way of an order and the promises as written in Shoptet (okla_shop_info.js) */
  info(function(v,tr){
   if(v.steps.length){
    if(v.how)how.appendChild(el('h3','okla-hp__h',tr(v.how)));
    v.steps.forEach(function(st,k){var r=row(null,ics[k]||'box',tr(st[0]),tr(st[1]));r.classList.add('okla-hp__row--step');how.appendChild(r)});
    how.hidden=false;
   }
   factLines(v,tr,ship,ret,com);
  });
  b.append(look,how,mascotCard('warranty'),recCard(),more);
  /* the way on: all the orders (a customer) or signing in (a guest) */
  if(guest())footButton(p,w.signInBtn,'/login/',function(){hide();var a=document.querySelector('#header .okla-header-account');setTimeout(function(){if(a)a.click();else location.href='/login/'},380)});
  else footButton(p,w.mine,'/klient/objednavky/');
  p.focusAfter=i1;
 }

 /* ---- Podpora ---- */
 function copyText(text){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);
  return new Promise(function(ok,no){var a=document.createElement('textarea');a.value=text;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:-1000px;left:0;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')?ok():no()}catch(e){no(e)}a.remove()});
 }
 /* the contact form: the same fields and the same sending as the contact page (Shoptet's own mail form, formId 1);
    "Odeslat zprávu" sits in the foot, beside "Pokračovat v nákupu" */
 var ENDPOINT='/action/MailForm/SendEmail/',FORM_ID='1',CONSENT_ID='40',formSeq=0;
 function contactForm(w2,p){
  var sec=section(w2.fTitle);
  var form=el('form','okla-hp__cform');form.action=ENDPOINT;form.method='post';form.id='okla-hp-form-'+(++formSeq);
  function field(label,node){var f=el('label','okla-hp__field');f.append(el('span','okla-hp__flabel',label),node);return f}
  var name=el('input');name.type='text';name.name='fullName';name.autocomplete='name';name.required=true;name.placeholder=w2.fNamePh;
  var mail=el('input');mail.type='email';mail.name='email';mail.autocomplete='email';mail.required=true;mail.placeholder=w2.fMailPh;
  var topic=el('select');topic.name='topic';w2.topics.forEach(function(x){topic.appendChild(el('option','',x))});
  var msg=el('textarea');msg.name='message';msg.rows=5;msg.required=true;msg.placeholder=w2.fMsgPh;
  var cons=el('label','okla-hp__consent');var cb=el('input');cb.type='checkbox';cb.required=true;cons.append(cb,el('span','',w2.consent));
  var trap=el('input','okla-hp__trap');trap.type='text';trap.name='surname';trap.tabIndex=-1;trap.autocomplete='off';trap.setAttribute('aria-hidden','true');
  var status=el('p','okla-hp__status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  var pair=el('div','okla-hp__pair');pair.append(field(w2.fName,name),field(w2.fMail,mail));
  form.append(pair,field(w2.fTopic,topic),field(w2.fMsg,msg),cons,trap,status);
  function sendLabel(t){p.go.firstChild.textContent=t}
  form.addEventListener('submit',function(e){
   e.preventDefault();
   if(!form.checkValidity()){form.reportValidity();return}
   if(p.go.getAttribute('aria-disabled')==='true')return;
   p.go.setAttribute('aria-disabled','true');sendLabel(w2.sending);status.textContent='';status.className='okla-hp__status';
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
    .then(function(){p.go.removeAttribute('aria-disabled');sendLabel(w2.send);try{status.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}});
  });
  sec.appendChild(form);
  return {sec:sec,form:form};
 }
 function fillSupport(p,w){
  var w2=t2(),b=p.body;b.textContent='';
  /* the e-mail as a row: a click copies it */
  var top=section(null);
  top.appendChild(el('p','okla-hp__lead',w.supportLead));
  var mail=row(null,'mail',MAIL,null);mail.classList.add('okla-hp__row--mail');mail.setAttribute('role','button');mail.tabIndex=0;mail.setAttribute('aria-label',w.copy+': '+MAIL);
  var cp=el('span','okla-hp__copy',w.copy);mail.appendChild(cp);
  function copy(){
   if(mail.classList.contains('is-copied'))return;
   copyText(MAIL).then(function(){mail.classList.add('is-copied');cp.textContent=w.copied;setTimeout(function(){mail.classList.remove('is-copied');cp.textContent=w.copy},1600)}).catch(function(){});
  }
  mail.addEventListener('click',copy);mail.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();copy()}});
  top.appendChild(mail);
  var cf=contactForm(w2,p);
  var help=section(w.help),ship=row('/doprava-a-platba/','truck',w.shipping,null),ret=row('/vraceni-zbozi-a-odstoupeni/','back',w.returns,null),com=row('/reklamacni-rad/','shield',w.complaint,null);
  help.append(row('/stav-objednavky/','orders',w.orders,null,function(){open('orders')}),ship,ret,com,row('/jak-nakupovat/','bag',w.howto,null));
  info(function(v,tr){if(v.hours)line(mail,tr(v.hours));factLines(v,tr,ship,ret,com)});
  b.append(top,mascotCard('chat'),cf.sec,help,recCard());
  footButton(p,w2.send,'#',function(){if(cf.form.requestSubmit)cf.form.requestSubmit();else cf.form.dispatchEvent(new Event('submit',{cancelable:true}))});
  p.focusAfter=null;
 }

 function open(id){
  var w=t(),p=shell(id);
  p.h.textContent=id==='orders'?w.orders:w.support;
  p.close.setAttribute('aria-label',w.close);
  /* the way back to the shop: a quiet line of text under the one big button */
  p.stay.textContent=w.stayLink||w.stay;
  if(id==='orders')fillOrders(p,w);else fillSupport(p,w);
  /* one panel at a time: the other one gives way at once */
  if(current&&current!==p){current.root.hidden=true;current.root.classList.remove('is-open','is-closing')}
  try{window.oklaCartPanel&&window.oklaCartPanel.close()}catch(e){}
  clearTimeout(closing);p.root.classList.remove('is-closing');
  p.root.hidden=false;current=p;document.documentElement.classList.add('okla-cpn-lock');
  p.scroll.scrollTop=0;drawWork(p,id);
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

/* /prodejni-sit/ (the pickup network page): its own stylesheet and script are fetched only there
   (pages/okla_pickup_network.css + .js), so no other page carries them */
(function(){
 'use strict';
 if(window.__oklaPickupNetLoader||!/^\/prodejni-sit\/?$/.test(location.pathname))return;
 window.__oklaPickupNetLoader=true;
 var b=window.__oklaAssetBase||'',h=document.head||document.documentElement;
 var l=document.createElement('link');l.rel='stylesheet';l.href=b+'v91/pages/okla_pickup_network.css';h.appendChild(l);
 var s=document.createElement('script');s.src=b+'v91/pages/okla_pickup_network.js';s.async=true;h.appendChild(s);
})();
