/* Okla V91 – "Kontakty" page laid out 1:1 like Best Buy's contact page: a small heading and a cut-out photo on
   the left; on the right six plain text tiles ("S čím vám můžeme pomoci?") and two small cards with one button
   each ("Stále máte dotaz?"); then a grey band of five quick links with outline icons. Below it the working
   contact form (Shoptet's native MailForm action) next to the operator's details, and the common questions.
   Shown on /kontakt/ (takes over the CMS page). */
(function(){
 'use strict';
 if(window.__oklaContactV1)return;
 window.__oklaContactV1=true;

 var BASE=window.__oklaAssetBase||'';
 function IMG(f){return BASE+'v91/img/contact/'+f}
 var ARROW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';

 var MAIL='info@okla.cz';
 var ENDPOINT='/action/MailForm/SendEmail/';
 var FORM_ID='1';
 var CONSENT_ID='40';
 var LINE={
  help:'<circle cx="12" cy="12" r="9.2"/><path d="M9.5 9.4a2.6 2.6 0 1 1 3.7 2.4c-.8.4-1.2 1-1.2 1.8v.5"/><path d="M12 16.9v.2"/>',
  box:'<path d="M12 2.9 20.4 7.1v9.8L12 21.1l-8.4-4.2V7.1z"/><path d="M3.6 7.1 12 11.3l8.4-4.2M12 11.3v9.8M7.8 5 16.2 9.2"/>',
  truck:'<path d="M3 6.3h10.6v9.4H3zM13.6 9.4h3.8l3.1 3.3v3h-6.9"/><circle class="oka-c-wheel" cx="7" cy="16.8" r="1.8"/><circle class="oka-c-wheel" cx="17" cy="16.8" r="1.8"/>',
  swap:'<path d="M4 8.2h14.5M15 4.7l3.5 3.5-3.5 3.5M20 15.8H5.5M9 12.3l-3.5 3.5L9 19.3"/>',
  doc:'<path d="M7 2.9h7.2l4.6 4.6v12.4c0 .7-.5 1.2-1.2 1.2H7c-.7 0-1.2-.5-1.2-1.2V4.1c0-.7.5-1.2 1.2-1.2z"/><path d="M14.2 2.9v4.6h4.6M9 12.3h6.6M9 15.8h6.6"/>'
 };
 function line(n){return '<svg class="oka-c-line" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+LINE[n]+'</svg>'}
 function tile(title,href,tema){
  return '<a class="oka-c-tile" href="'+href+'"'+(tema?' data-contact-topic="'+tema+'"':'')+'>'+title+'</a>';
 }
 function ask(title,action){return '<div class="oka-c-ask"><h3>'+title+'</h3>'+action+'</div>'}
 function quick(icon,title,href){return '<a class="oka-c-quick" href="'+href+'">'+line(icon)+'<span>'+title+'</span></a>'}
 function faq(q,a){return '<details class="oka-c-faq__item"><summary>'+q+'</summary><div class="oka-c-faq__a">'+a+'</div></details>'}
 function fact(label,value){return '<div class="oka-c-fact"><dt>'+label+'</dt><dd>'+value+'</dd></div>'}

 var HTML=''+
 '<section class="oka-contact" aria-label="Kontakty">'+
  '<div class="oka-c-top">'+
   '<div class="oka-c-intro">'+
    '<h1>Kontakt Okla.cz</h1>'+
    '<figure class="oka-c-photo"><img src="'+BASE+'v91/img/footer/okla-phone.webp" alt="E-shop Okla.cz v mobilu" width="540" height="1082" loading="eager"></figure>'+
   '</div>'+
   '<div class="oka-c-help">'+
    '<h2 class="oka-c-h2">S čím vám můžeme pomoci?</h2>'+
    '<div class="oka-c-tiles">'+
     tile('Objednávky a nákupy','#okla-contact-form','Dotaz k objednávce')+
     tile('Můj účet','/login/')+
     tile('Firmy a velkoobchod','#okla-contact-form','Velkoobchod / spolupráce')+
     tile('Reklamace a servis','/reklamacni-rad/')+
     tile('Výdejní místa','/prodejni-sit/')+
     tile('Ostatní','#okla-contact-form','Jiné')+
    '</div>'+
    '<h3 class="oka-c-h3">Stále máte dotaz?</h3>'+
    '<div class="oka-c-asks">'+
     ask('Chat','<button type="button" class="oka-c-btn" data-okla-chat>Otevřít chat</button>')+
     ask('E-mail','<a class="oka-c-btn" href="mailto:'+MAIL+'">'+MAIL+'</a>')+
    '</div>'+
   '</div>'+
  '</div>'+

  '<nav class="oka-c-band" aria-label="Rychlé odkazy">'+
   quick('help','Jak nakupovat','/jak-nakupovat/')+
   quick('box','Stav objednávky','/stav-objednavky/')+
   quick('truck','Doprava a výdejní místa','/doprava-a-platba/')+
   quick('swap','Vrácení zboží','/vraceni-zbozi-a-odstoupeni/')+
   quick('doc','Obchodní podmínky','/obchodni-podminky/')+
  '</nav>'+

  '<div class="oka-c-bottom">'+
   '<div class="oka-c-form" id="okla-contact-form">'+
    '<h2 class="oka-c-h3">Napište nám</h2>'+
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
    '<h2 class="oka-c-h3">Provozovatel</h2>'+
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
   '<h2 class="oka-c-h3">Časté dotazy</h2>'+
   faq('Kdy objednávku odešlete?','Zboží skladem expedujeme ze skladu v Ostravě zpravidla do 24 hodin v pracovní dny. Jakmile zásilku předáme dopravci, pošleme vám e-mail s odkazem na sledování.')+
   faq('Jak zjistím, kde je moje zásilka?','Stav najdete na stránce <a href="/stav-objednavky/">Stav objednávky</a> podle čísla objednávky a e-mailu. Odkaz na sledování je také v e-mailu o odeslání.')+
   faq('Mohu objednávku změnit nebo zrušit?','Ano, dokud není odeslaná. Napište nám co nejdřív přes <a href="#okla-contact-form" data-contact-topic="Dotaz k objednávce">formulář</a> a uveďte číslo objednávky.')+
   faq('Jak vrátit zboží?','Zboží koupené přes internet můžete vrátit do 14 dnů od převzetí bez udání důvodu. Postup a formulář najdete na stránce <a href="/vraceni-zbozi-a-odstoupeni/">Vrácení zboží a odstoupení</a>.')+
   faq('Jak reklamovat vadný výrobek?','Na zboží platí zákonná záruka 24 měsíců. Co přiložit a kam výrobek poslat, popisuje <a href="/reklamacni-rad/">Reklamační řád</a>.')+
   faq('Prodáváte i firmám?','Ano. Pro pravidelný odběr nabízíme zvýhodněné ceny. Napište nám přes <a href="#okla-contact-form" data-contact-topic="Velkoobchod / spolupráce">formulář</a> s tématem Velkoobchod.')+
  '</div>'+
 '</section>';

 function openChat(){
  if(window.oklaOpenAi)return window.oklaOpenAi();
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
  /* the tab title stays the one set in Shoptet */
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
