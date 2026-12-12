/* Okla V91 – "Kontakty" page in the Alza manner: a left-aligned heading, three ways to reach us
   (chat, e-mail, order status), help topics that lead to the right page or preselect the form's
   topic, and the working contact form (Shoptet's native MailForm action) next to the operator's details.
   Shown on /kontakt/ (takes over the CMS page). */
(function(){
 'use strict';
 if(window.__oklaContactV1)return;
 window.__oklaContactV1=true;

 var BASE=window.__oklaAssetBase||'';
 function IMG(f){return BASE+'v91/img/contact/'+f}
 var ARROW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';

 var MAIL='podpora@okla.cz';
 var ENDPOINT='/action/MailForm/SendEmail/';
 var FORM_ID='1';
 var CONSENT_ID='40';
 var OWN={
  search:'<circle cx="10.5" cy="10.5" r="6.2" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="m15.2 15.2 5 5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
  person:'<circle cx="12" cy="7.8" r="4.3" fill="currentColor"/><path d="M3.8 20.2c.6-4.6 3.9-7 8.2-7s7.6 2.4 8.2 7c.1.5-.3.8-.7.8H4.5c-.4 0-.8-.3-.7-.8z" fill="currentColor"/>',
  pin:'<path d="M12 22s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12z" fill="currentColor"/><circle cx="12" cy="10" r="2.6" fill="#fff"/>',
  doc:'<path d="M6.5 2.5h7.2L19 7.8V20a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1.5-1.5z" fill="currentColor"/><path d="M8.5 12h7M8.5 15.5h7M8.5 8.5h3.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>',
  book:'<path d="M3 5.2C5.8 4 8.9 4 12 5.6v15c-3.1-1.6-6.2-1.6-9-.4z" fill="currentColor"/><path d="M21 5.2C18.2 4 15.1 4 12 5.6v15c3.1-1.6 6.2-1.6 9-.4z" fill="currentColor" opacity=".72"/>'
 };
 function pic(n){if(OWN[n])return '<svg class="okla-picto oka-c-pic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+OWN[n]+'</svg>';return window.oklaPicto?window.oklaPicto(n,'oka-c-pic'):''}
 function tile(icon,title,href,tema){
  return '<a class="oka-c-tile" href="'+href+'"'+(tema?' data-contact-topic="'+tema+'"':'')+'><span class="oka-c-tile__ic">'+pic(icon)+'</span><span>'+title+'</span></a>';
 }
 function ask(title,text,action){return '<div class="oka-c-ask"><h3>'+title+'</h3><p>'+text+'</p>'+action+'</div>'}
 function quick(icon,title,href){return '<a class="oka-c-quick" href="'+href+'"><span class="oka-c-quick__ic">'+pic(icon)+'</span><span>'+title+'</span></a>'}
 function faq(q,a){return '<details class="oka-c-faq__item"><summary>'+q+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="oka-c-faq__a">'+a+'</div></details>'}
 function fact(label,value){return '<div class="oka-c-fact"><dt>'+label+'</dt><dd>'+value+'</dd></div>'}

 var HTML=''+
 '<section class="oka-contact" aria-label="Kontakty">'+
  '<div class="oka-c-top">'+
   '<div class="oka-c-intro">'+
    '<h1>Kontakt Okla.cz</h1>'+
    '<p>Poradíme s objednávkou, výběrem přístroje i reklamací. Podpora odpovídá v pracovní dny 9:00–17:00.</p>'+
    '<figure class="oka-c-photo"><img src="'+BASE+'v91/img/about/test.webp" alt="Technik Okla.cz při zkoušení přístroje" width="1100" height="707" loading="eager"></figure>'+
   '</div>'+
   '<div class="oka-c-help">'+
    '<h2 class="oka-c-h2">S čím vám můžeme pomoci?</h2>'+
    '<div class="oka-c-tiles">'+
     tile('clipboard','Stav objednávky','/stav-objednavky/')+
     tile('card','Změna nebo zrušení objednávky','#okla-contact-form','Dotaz k objednávce')+
     tile('return','Vrácení zboží','/vraceni-zbozi-a-odstoupeni/')+
     tile('shield','Reklamace','/reklamacni-rad/')+
     tile('search','Pomoc s výběrem','#okla-contact-form','Poradenství s výběrem')+
     tile('person','Firmy a velkoobchod','#okla-contact-form','Velkoobchod / spolupráce')+
    '</div>'+
    '<h2 class="oka-c-h2">Stále máte dotaz?</h2>'+
    '<div class="oka-c-asks">'+
     ask('Chat','Asistent odpoví hned, i o víkendu a večer.','<button type="button" class="oka-c-btn" data-okla-chat>Otevřít chat</button>')+
     ask('E-mail','<a href="mailto:'+MAIL+'">'+MAIL+'</a>, odpovídáme do 24 hodin v pracovní dny.','<a class="oka-c-btn" href="#okla-contact-form" data-contact-topic="Dotaz k objednávce">Napsat zprávu</a>')+
    '</div>'+
   '</div>'+
  '</div>'+

  '<nav class="oka-c-band" aria-label="Rychlé odkazy">'+
   quick('card','Jak nakupovat','/jak-nakupovat/')+
   quick('truck','Doprava a platba','/doprava-a-platba/')+
   quick('pin','Výdejní místa','/prodejni-sit/')+
   quick('doc','Obchodní podmínky','/obchodni-podminky/')+
   quick('book','Návody a články','/nase-novinky/')+
  '</nav>'+

  '<div class="oka-c-bottom">'+
   '<div class="oka-c-form" id="okla-contact-form">'+
    '<h2 class="oka-c-h2">Napište nám</h2>'+
    '<form class="oka-c-formel" action="'+ENDPOINT+'" method="post">'+
     '<input type="hidden" name="formId" value="'+FORM_ID+'">'+
     '<div class="oka-c-row">'+
      '<div class="oka-c-field"><label for="okc-name">Jméno a příjmení</label><input id="okc-name" name="fullName" type="text" autocomplete="name" required placeholder="Jan Novák"></div>'+
      '<div class="oka-c-field"><label for="okc-email">E-mail</label><input id="okc-email" name="email" type="email" autocomplete="email" required placeholder="vas@email.cz"></div>'+
     '</div>'+
     '<div class="oka-c-field"><label for="okc-topic">Téma</label>'+
      '<select id="okc-topic" name="topic">'+
       '<option>Dotaz k objednávce</option>'+
       '<option>Poradenství s výběrem</option>'+
       '<option>Reklamace nebo vrácení</option>'+
       '<option>Velkoobchod / spolupráce</option>'+
       '<option>Jiné</option>'+
      '</select>'+
     '</div>'+
     '<div class="oka-c-field"><label for="okc-msg">Zpráva</label><textarea id="okc-msg" name="message" required placeholder="S čím vám můžeme pomoci? U objednávky prosím uveďte její číslo."></textarea></div>'+
     '<label class="oka-c-consent"><input type="checkbox" name="consents[]" value="'+CONSENT_ID+'" required><span>Souhlasím se zpracováním uvedených údajů za účelem vyřízení dotazu.</span></label>'+
     '<input type="text" name="surname" value="" autocomplete="off" tabindex="-1" aria-hidden="true" class="oka-c-honeypot">'+
     '<button type="submit" class="oka-c-btn oka-c-btn--wide">Odeslat zprávu</button>'+
     '<p class="oka-c-form__status" role="status" aria-live="polite"></p>'+
    '</form>'+
   '</div>'+
   '<aside class="oka-c-aside">'+
    '<h2 class="oka-c-h2">Provozovatel</h2>'+
    '<dl class="oka-c-facts">'+
     fact('Společnost','Kratas Pro s.r.o.<br>Petržílkova 2583/15, Stodůlky<br>158 00 Praha 5')+
     fact('IČO / DIČ','23695340 / CZ23695340')+
     fact('Zápis','Městský soud v Praze, oddíl C, vložka 431005')+
     fact('Podpora','Po–Pá 9:00–17:00, <a href="mailto:'+MAIL+'">'+MAIL+'</a>')+
     fact('Expedice','Ze skladu v Ostravě, zpravidla do 24 hodin v pracovní dny')+
     fact('Doručujeme','Česko, Slovensko a Maďarsko')+
    '</dl>'+
   '</aside>'+
  '</div>'+

  '<div class="oka-c-faq">'+
   '<h2 class="oka-c-h2">Časté dotazy</h2>'+
   faq('Kdy objednávku odešlete?','Zboží skladem expedujeme ze skladu v Ostravě zpravidla do 24 hodin v pracovní dny. Jakmile zásilku předáme dopravci, pošleme vám e-mail s odkazem na sledování.')+
   faq('Jak zjistím, kde je moje zásilka?','Stav najdete na stránce <a href="/stav-objednavky/">Stav objednávky</a> podle čísla objednávky a e-mailu. Odkaz na sledování je také v e-mailu o odeslání.')+
   faq('Mohu objednávku změnit nebo zrušit?','Ano, dokud není odeslaná. Napište nám co nejdřív přes <a href="#okla-contact-form" data-contact-topic="Dotaz k objednávce">formulář</a> a uveďte číslo objednávky.')+
   faq('Jak vrátit zboží?','Zboží koupené přes internet můžete vrátit do 14 dnů od převzetí bez udání důvodu. Postup a formulář najdete na stránce <a href="/vraceni-zbozi-a-odstoupeni/">Vrácení zboží a odstoupení</a>.')+
   faq('Jak reklamovat vadný výrobek?','Na zboží platí zákonná záruka 24 měsíců. Co přiložit a kam výrobek poslat, popisuje <a href="/reklamacni-rad/">Reklamační řád</a>.')+
   faq('Prodáváte i firmám?','Ano. Pro pravidelný odběr nabízíme zvýhodněné ceny. Napište nám přes <a href="#okla-contact-form" data-contact-topic="Velkoobchod / spolupráce">formulář</a> s tématem Velkoobchod.')+
  '</div>'+
 '</section>';

 function openChat(){
  var host=document.querySelector('okla-ai-chat'),root=host&&host.shadowRoot,launch=root&&root.querySelector('.launcher'),panel=root&&root.querySelector('.panel');
  if(!launch)return false;
  if(!(panel&&panel.classList.contains('open')))launch.click();
  return true;
 }
 function wire(root){
  /* Topic tiles and links lead to the shared form and select a relevant topic. */
  Array.prototype.forEach.call(root.querySelectorAll('[data-contact-topic]'),function(link){
   link.addEventListener('click',function(event){
    var target=root.querySelector('#okla-contact-form');
    if(!target)return;
    event.preventDefault();
    var select=root.querySelector('#okc-topic');
    var topic=link.getAttribute('data-contact-topic');
    if(select&&topic)select.value=topic;
    target.scrollIntoView({behavior:'auto',block:'start'});
    var msg=root.querySelector('#okc-name');if(msg)try{msg.focus({preventScroll:true})}catch(e){}
   });
  });
  var chat=root.querySelector('[data-okla-chat]');
  if(chat)chat.addEventListener('click',function(){
   if(openChat())return;
   var target=root.querySelector('#okla-contact-form');if(target)target.scrollIntoView({behavior:'auto',block:'start'});
  });
  /* Real Shoptet mail form. The native action remains on the form as a
     no-JavaScript fallback; AJAX only keeps the visitor on this page. */
  var form=root.querySelector('.oka-c-formel');
  if(form)form.addEventListener('submit',function(e){
   e.preventDefault();
   function v(n){var el=form.querySelector('[name="'+n+'"]');return el?el.value.trim():''}
   if(!form.checkValidity()){form.reportValidity();return}
   var name=v('fullName'),email=v('email'),topic=v('topic'),msg=v('message');
   var button=form.querySelector('button[type="submit"]'),status=form.querySelector('.oka-c-form__status');
   var original=button.innerHTML;button.disabled=true;button.textContent='Odesílám…';status.textContent='';status.className='oka-c-form__status';
   var body=new URLSearchParams();
   body.set('formId',FORM_ID);body.set('fullName',name);body.set('email',email);body.set('surname','');
   body.set('message','Téma: '+topic+'\n\n'+msg);body.append('consents[]',CONSENT_ID);
   try{if(window.shoptet&&shoptet.csrf&&shoptet.csrf.token)body.set('__csrf__',shoptet.csrf.token)}catch(err){}
   fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json, text/javascript, */*; q=0.01'},body:body.toString(),credentials:'same-origin'})
    .then(function(response){if(!response.ok)throw new Error('http '+response.status);return response.text()})
    .then(function(text){
     if(/"errors?"\s*:\s*\[[^\]]+\]|has-error|js-error/i.test(text||''))throw new Error('form error');
     form.reset();status.textContent='Zpráva byla odeslána. Ozveme se vám co nejdříve.';status.classList.add('is-success');
    })
    .catch(function(){status.innerHTML='Zprávu se nepodařilo odeslat. Napište nám na <a href="mailto:'+MAIL+'">'+MAIL+'</a>.';status.classList.add('is-error')})
    .finally(function(){button.disabled=false;button.innerHTML=original});
  });
 }

 function mount(){
  if(document.querySelector('.oka-contact'))return true;
  var onPage=/^\/kontakt(y)?(\/|$)/.test(location.pathname)||(document.body&&document.body.classList.contains('in-kontakt'));
  if(!onPage)return false;
  var host=document.querySelector('#content .content-inner')||document.querySelector('#content')||document.body;
  if(!host)return false;
  document.documentElement.classList.add('okla-contact-takeover');
  var wrap=document.createElement('div');
  wrap.innerHTML=HTML;
  var node=wrap.firstChild;
  host.insertBefore(node,host.firstChild);
  document.title='Kontakty · Okla.cz';
  wire(node);
  /* Footer deep links: open the actual contact form with a relevant subject.
     The form is added by JavaScript, so the browser's initial hash jump is too early. */
  var topicFromUrl=new URLSearchParams(location.search).get('tema');
  var topics={
   objednavka:'Dotaz k objednávce',
   reklamace:'Reklamace nebo vrácení',
   poradenstvi:'Poradenství s výběrem',
   velkoobchod:'Velkoobchod / spolupráce',
   jine:'Jiné'
  };
  if(location.hash==='#okla-contact-form'){
   var sel=node.querySelector('#okc-topic');
   if(sel&&Object.prototype.hasOwnProperty.call(topics,topicFromUrl))sel.value=topics[topicFromUrl];
   requestAnimationFrame(function(){
    requestAnimationFrame(function(){
     var target=node.querySelector('#okla-contact-form');
     if(target)target.scrollIntoView({behavior:'auto',block:'start'});
    });
   });
  }
  return true;
 }
 if(!mount()){
  var tries=0;
  var mo=new MutationObserver(function(){if(mount()||++tries>40)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
 }
})();
