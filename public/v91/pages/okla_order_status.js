/* Okla V91 – "Stav objednávky" page. Our card with an order-summary box on top
   and an Alza-style status timeline below. Shown on /stav-objednavky/ (a CMS page
   the shop creates) or into any [data-okla-order-status] element.

   REAL DATA, two sources (first that yields something wins):
   1) URL query params — link to the page from the order confirmation e-mail or
      the account with Shoptet variables, e.g.
      /stav-objednavky/?code={订单号}&status={stav}&t={tracking_url}&date={datum}
      Params: code|c|order, status|s, date|d, tracking|t (full URL or a bare
      Zásilkovna number), carrier. This needs no backend and no login.
   2) An order-detail page in the DOM (the account) — best-effort: the status is
      read from known selectors or matched from the page text, the tracking link
      is reused from Shoptet's own "Sledovat zásilku" link.
   If neither is present it shows demo values with a note. Status text is mapped
   to a step tolerantly (lower-cased, diacritics removed). */
(function(){
 'use strict';
 if(window.__oklaOrderStatusV1)return;
 window.__oklaOrderStatusV1=true;

 var NS='http://www.w3.org/2000/svg';

 var CONFIG={
  params:{code:['code','c','order'],status:['status','s'],date:['date','d'],tracking:['tracking','t'],carrier:['carrier']},
  /* Public Zásilkovna tracking for a bare parcel number (used only when a full
     tracking URL is not supplied). Change here if the format ever differs. */
  packetaTrackBase:'https://tracking.packeta.com/cs/',
  /* A full tracking URL from the ?t= param is only accepted when it points at a
     known carrier — otherwise the "Sledovat zásilku" button would be an open
     redirect (an okla.cz-looking page whose CTA sends the visitor anywhere).
     Add carriers here if you start shipping with others. */
  trackingHosts:['packeta.com','zasilkovna.cz','zasilkovna.sk','ppl.cz','dpd.cz','dpdgroup.com','dpd.de','ceskaposta.cz','cpost.cz','postaonline.cz','balikovna.cz','gls-group.com','gls-group.eu','geis.cz','geis-group.cz']
 };

 /* Turn the ?t= value into a safe tracking URL: a full URL is kept only if its
    host is an allow-listed carrier; anything else is treated as a bare parcel
    number and routed through the canonical carrier tracker. Off-site URLs are
    dropped (the button then shows as disabled), never followed. */
 function safeTrackingUrl(raw){
  raw=String(raw||'').trim();
  if(!raw)return '';
  if(/^https?:/i.test(raw)){
   try{
    var h=new URL(raw).hostname.toLowerCase().replace(/^www\./,'');
    var ok=CONFIG.trackingHosts.some(function(d){return h===d||h.slice(-(d.length+1))==='.'+d;});
    return ok?raw:'';
   }catch(e){return '';}
  }
  return CONFIG.packetaTrackBase+encodeURIComponent(raw);
 }

 var ICONS={
  received:['M9 4h6v3H9z','M7 6h10v14H7z','M9.4 13l1.9 1.9L15 11'],
  processing:['M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z','M3.5 7.5 12 12l8.5-4.5','M12 12v9'],
  shipped:['M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z','M8.4 12.4l2 2 4.2-4.2'],
  transit:['M3 6h11v9H3z','M14 9h3.2l2.8 3v3H14','M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z','M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
  delivered:['M4 11 12 4l8 7','M6 10.5V19h12v-8.5','M9.5 15l1.6 1.6L15 13']
 };

 var STEPS=[
  {label:'Objednáno',icon:'received',img:'objednano'},
  {label:'Zpracování',icon:'processing',img:'zpracovani'},
  {label:'Expedováno',icon:'shipped',img:'expedovano'},
  {label:'V přepravě',icon:'transit',img:'v-preprave'},
  {label:'Doručeno',icon:'delivered',img:'doruceno'}
 ];
 /* Okla's own flat pictograms (filled, two tones, no outlines): .a is the main colour (currentColor), .b the light
    second tone (--okp2), set per state in the CSS. 48 x 48 grid. */
 var PIKTO={
  objednano:'<rect class="b" x="9" y="7" width="30" height="37" rx="5"/><rect class="a" x="16.5" y="3" width="15" height="9" rx="3.5"/><rect class="a" x="15" y="19" width="18" height="3.6" rx="1.8"/><rect class="a" x="15" y="26.5" width="18" height="3.6" rx="1.8"/><rect class="a" x="15" y="34" width="11" height="3.6" rx="1.8"/>',
  zpracovani:'<rect class="b" x="5" y="9" width="38" height="10" rx="3"/><path class="a" d="M8 19h32v19a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z"/><rect fill="#fff" x="17" y="25" width="14" height="4.4" rx="2.2"/><rect class="a" x="20.5" y="9" width="7" height="10"/>',
  expedovano:'<rect class="a" x="4" y="8" width="34" height="9" rx="3"/><path class="b" d="M7 17h28v17a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z"/><circle fill="#fff" cx="35" cy="35" r="12"/><circle class="a" cx="35" cy="35" r="9.5"/><path d="m30.5 35.2 3.2 3.2 6-6.4" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
  'v-preprave':'<rect class="a" x="2" y="10" width="28" height="23" rx="4"/><path class="b" d="M30 17h8.6a3 3 0 0 1 2.4 1.2l4.4 5.9a3 3 0 0 1 .6 1.8V31a2 2 0 0 1-2 2H30z"/><path fill="#fff" d="M33 20.5h5l3.3 4.5H33z"/><circle fill="#fff" cx="12" cy="35" r="7"/><circle class="a" cx="12" cy="35" r="5"/><circle fill="#fff" cx="12" cy="35" r="1.8"/><circle fill="#fff" cx="37" cy="35" r="7"/><circle class="a" cx="37" cy="35" r="5"/><circle fill="#fff" cx="37" cy="35" r="1.8"/>',
  doruceno:'<path class="b" d="M21.4 5.2a4 4 0 0 1 5.2 0l15 12.9a4 4 0 0 1 1.4 3V39a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V21.1a4 4 0 0 1 1.4-3z"/><circle class="a" cx="24" cy="28" r="10.5"/><path d="m19 28.2 3.5 3.5 6.6-7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  zruseno:'<rect class="b" x="7" y="5" width="28" height="36" rx="5"/><rect class="a" x="13" y="13" width="16" height="3.6" rx="1.8"/><rect class="a" x="13" y="20.5" width="11" height="3.6" rx="1.8"/><circle fill="#fff" cx="35" cy="35" r="12"/><circle fill="#c51718" cx="35" cy="35" r="9.5"/><path d="m31.2 31.2 7.6 7.6m0-7.6-7.6 7.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>'
 };
 function pikto(name){
  if(!PIKTO[name])return null;
  var box=document.createElement('span');
  box.innerHTML='<svg class="okla-os-pikto" viewBox="0 0 48 48" aria-hidden="true" focusable="false">'+PIKTO[name]+'</svg>';
  return box.firstChild;
 }
 /* the carrier's logo instead of its name (logos already in v91/img/pickup) */
 var CARRIER_LOGO={zasilkovna:'logo-zasilkovna.svg',packeta:'logo-zasilkovna.svg',dpd:'logo-dpd.svg'};
 function carrierMark(name){
  var key=String(name||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
  var file=CARRIER_LOGO[key],base=window.__oklaAssetBase;
  if(!file||!base)return el('b',null,name);
  var im=document.createElement('img');
  im.src=base+'v91/img/pickup/'+file;im.alt=name;im.className='okla-os-carrier';im.decoding='async';
  return im;
 }

 /* status phrase (normalized) -> step reached; first match wins */
 var STATUS_MAP=[
  {m:['storno','zrus','zamit','vrac','odstoupen'],cancelled:true,label:'Zrušeno'},
  {m:['dorucen','vyrizen','dokoncen','vyzvednut','predano zakaznik'],step:4},
  {m:['v preprav','na ceste','ceste','dopravci','vydejn','prepravuje'],step:3},
  {m:['expedov','odeslan','pripraveno k vyzvednuti','predano doprav'],step:2},
  {m:['zpracov','potvrzen','prijata platba','platba prijata','balime','kompletuje'],step:1},
  {m:['prijat','nova','ceka','zalozen','nezaplacen','vytvoren','objednan'],step:0}
 ];

 function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}

 function param(names){
  var u;try{u=new URLSearchParams(location.search)}catch(e){return ''}
  for(var i=0;i<names.length;i++){var v=u.get(names[i]);if(v)return v.trim()}
  return '';
 }

 function mapStatus(text){
  var n=norm(text);
  for(var i=0;i<STATUS_MAP.length;i++){
   if(STATUS_MAP[i].m.some(function(x){return n.indexOf(x)!==-1}))return STATUS_MAP[i];
  }
  return null;
 }

 /* Best-effort read from a Shoptet order-detail page (the account). */
 function fromDom(){
  var scope=document.querySelector('#content .content-inner')||document.querySelector('#content')||document.body;
  if(!scope)return null;
  var a=scope.querySelector('a[href*="zasilkovna"],a[href*="packeta"],a[href*="tracking"],a[href*="sledov"]');
  var statusEl=scope.querySelector('.order-status,[class*="order-status"],.status-name,.order-state,[class*="orderStatus"]');
  var statusText=statusEl?statusEl.textContent.trim():'';
  if(!statusText){
   var n=norm(scope.textContent||'');
   for(var i=0;i<STATUS_MAP.length;i++){
    if(STATUS_MAP[i].m.some(function(x){return n.indexOf(x)!==-1})){statusText=STATUS_MAP[i].label||'';break}
   }
  }
  var numEl=scope.querySelector('[class*="order-number"],[class*="order-code"],[class*="orderNumber"]');
  var number=numEl?(numEl.textContent.match(/\d{4,}/)||[''])[0]:'';
  if(!a&&!statusText)return null;
  return {number:number,statusLabel:statusText,trackingUrl:a?safeTrackingUrl(a.href):'',dateLabel:''};
 }

 function demoOrder(){
  return {number:'250042',dateLabel:'Vytvořeno 2. 11. 2025',statusLabel:'Expedováno',trackingUrl:'',carrier:'Zásilkovna',demo:true};
 }

 function getOrder(){
  var code=param(CONFIG.params.code),status=param(CONFIG.params.status),date=param(CONFIG.params.date),
      tracking=param(CONFIG.params.tracking),carrier=param(CONFIG.params.carrier);
  var base=null;
  if(code||status||tracking){
   base={number:code,statusLabel:status,dateLabel:date?('Vytvořeno '+date):'',trackingRaw:tracking,carrier:carrier};
  }else{
   base=fromDom();
  }
  /* No order in the URL and none on the page -> ask the visitor to look one up. */
  if(!base)return {needsLookup:true};

  var mapped=base.statusLabel?mapStatus(base.statusLabel):null;
  var cancelled=mapped?!!mapped.cancelled:false;
  var currentStep=mapped?(cancelled?-1:mapped.step):0;

  var trackingUrl=base.trackingUrl||'';
  if(!trackingUrl&&base.trackingRaw){
   trackingUrl=safeTrackingUrl(base.trackingRaw);
  }

  return {
   number:base.number||'—',
   dateLabel:base.dateLabel||'',
   /* A recognised status shows the canonical Czech label, so e-mail links may use
      plain-ASCII status tokens (e.g. status=expedovano) and still read nicely. */
   statusLabel:cancelled?'Zrušeno':(mapped?STEPS[mapped.step].label:(base.statusLabel||STEPS[0].label)),
   currentStep:currentStep,
   cancelled:cancelled,
   trackingUrl:trackingUrl,
   carrier:base.carrier||'Zásilkovna',
   demo:!!base.demo
  };
 }

 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function svg(paths){
  var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
  paths.forEach(function(d){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);s.appendChild(p)});
  return s;
 }

 function appendHistoryLogin(section){
  // Tracking is public; order HISTORY requires Shoptet customer sign-in.
  // This call-to-action is visible only on phones, styled by the mobile module.
  if(!/^\/stav-objednavky(?:\/|$)/.test(location.pathname))return;
  var card=el('section','okla-os-history-login');
  card.setAttribute('aria-label','Historie objednávek');
  card.appendChild(el('h2','okla-os-history-title','Vaše předchozí objednávky'));
  card.appendChild(el('p','okla-os-history-text',
   'Chcete vidět své dřívější objednávky? Přihlaste se ke svému zákaznickému účtu.'));
  var a=el('a','okla-os-history-button','Přihlásit se a zobrazit objednávky');
  a.href='/login/?backTo=%2Fklient%2F';
  a.rel='nofollow';
  card.appendChild(a);
  section.appendChild(card);
 }

 function buildLookup(){
  var sec=el('section','okla-order-status');
  sec.appendChild(el('h1','okla-os-title','Stav objednávky'));
  var card=el('div','okla-os-card okla-os-card--open');
  var wrap=el('div','okla-os-lookup');
  var ico=el('div','okla-os-lookup__icon');
  /* The same 3D cardboard parcel as the checkout step track. */
  ico.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 42 14 24 23 6 14Z" fill="#ebc996"/><path d="M6 14 24 23V43L6 34Z" fill="#cf9a5f"/><path d="M42 14 24 23V43L42 34Z" fill="#b8814a"/><path d="M17.2 8.4 35.2 17.4 30.8 19.6 12.8 10.6Z" fill="#f6e6c6"/><path d="M30.8 19.6 35.2 17.4V24.4L30.8 26.6Z" fill="#e3c99d"/><path d="M10 27.5 17 31V35.2L10 31.7Z" fill="#fbf3e3"/><path d="M6 14 24 23 42 14" fill="none" stroke="#f4dcb2" stroke-width=".8" stroke-linejoin="round"/><path d="M24 23V43" stroke="#9a6a38" stroke-width=".8"/></svg>';
  wrap.appendChild(ico);
  var intro=el('p','okla-os-lookup__intro');
  intro.appendChild(document.createTextNode('Zadejte '));
  intro.appendChild(el('b',null,'číslo zásilky'));
  intro.appendChild(document.createTextNode(' a '));
  intro.appendChild(el('b',null,'PSČ'));
  intro.appendChild(document.createTextNode(' z doručovací adresy. Číslo zásilky najdete v e-mailu „Odeslaná zásilka".'));
  wrap.appendChild(intro);

  var form=el('form','okla-os-lookup__form');
  var f1=el('div','okla-os-field');
  f1.appendChild(el('label',null,'Číslo zásilky'));
  var i1=el('input');i1.type='text';i1.name='num';i1.autocomplete='off';i1.placeholder='např. Z123 456 789';
  f1.appendChild(i1);form.appendChild(f1);
  var f2=el('div','okla-os-field okla-os-field--psc');
  f2.appendChild(el('label',null,'PSČ'));
  var i2=el('input');i2.type='text';i2.name='psc';i2.inputMode='numeric';i2.autocomplete='off';i2.placeholder='110 00';
  f2.appendChild(i2);form.appendChild(f2);
  var btn=el('button','okla-os-lookup__btn');btn.type='submit';
  var btnLabel=document.createTextNode('Zobrazit stav');
  btn.appendChild(btnLabel);
  btn.appendChild(svg(['M5 12h14','M13 6l6 6-6 6']));
  form.appendChild(btn);
  wrap.appendChild(form);
  var err=el('p','okla-os-lookup__err','');
  wrap.appendChild(err);

  function setErr(msg){err.textContent=msg;wrap.classList.add('is-invalid')}
  function clearErr(){wrap.classList.remove('is-invalid')}
  function loading(on){btn.disabled=on;btnLabel.textContent=on?'Ověřuji…':'Zobrazit stav'}
  function carrierFallback(num,psc){
   location.href=location.pathname+'?t='+encodeURIComponent(num.replace(/\s+/g,''))+'&status=expedovano'+(psc?'&psc='+encodeURIComponent(psc):'');
  }

  form.addEventListener('submit',function(e){
   e.preventDefault();
   var num=(i1.value||'').trim();
   var psc=(i2.value||'').trim().replace(/\s+/g,'');
   if(!num){setErr('Zadejte prosím číslo zásilky.');return}
   clearErr();
   var api=window.__oklaApiUrl;
   /* Verified mode (order + ZIP against the Shoptet API) runs only when it is
      switched on (window.__oklaOrderStatusVerify) and the backend is reachable.
      Otherwise we go straight to carrier tracking by the parcel number — works
      with no API and no backend. */
   if(!window.__oklaOrderStatusVerify||!api){carrierFallback(num,psc);return}
   if(!psc){setErr('Pro ověření zadejte i PSČ.');return}
   loading(true);
   fetch(api+'/api/order-status',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({identifier:num,zip:psc})})
    .then(function(r){return r.json().catch(function(){return {}})})
    .then(function(res){
     loading(false);
     if(res&&res.ok){
      var node=build({number:res.number,dateLabel:res.dateLabel||'',statusLabel:res.statusLabel,currentStep:typeof res.step==='number'?res.step:0,cancelled:!!res.cancelled,trackingUrl:res.trackingUrl?safeTrackingUrl(res.trackingUrl):'',carrier:res.carrier||'Zásilkovna'});
      if(sec.parentNode)sec.parentNode.replaceChild(node,sec);
      return;
     }
     if(res&&res.configured===false){carrierFallback(num,psc);return}
     setErr('Zásilku se nepodařilo ověřit. Zkontrolujte číslo zásilky a PSČ.');
    })
    .catch(function(){loading(false);carrierFallback(num,psc)});
  });

  card.appendChild(wrap);
  sec.appendChild(card);
  return sec;
 }

 function build(order){
  if(order.needsLookup)return buildLookup();
  var sec=el('section','okla-order-status');
  sec.appendChild(el('h1','okla-os-title','Stav objednávky'));
  var card=el('div','okla-os-card');

  var head=el('div','okla-os-head');
  var main=el('div','okla-os-head__main');
  main.appendChild(el('span','okla-os-head__label','Objednávka'));
  if(order.number&&order.number!=='—')main.appendChild(el('span','okla-os-head__num','#'+order.number));
  if(order.dateLabel)main.appendChild(el('span','okla-os-head__date',order.dateLabel));
  head.appendChild(main);
  var badge=el('span','okla-os-badge',order.statusLabel||'');
  if(order.cancelled)badge.classList.add('is-cancelled');
  else if(order.currentStep>=4)badge.classList.add('is-delivered');
  head.appendChild(badge);
  card.appendChild(head);

  if(order.cancelled){
   /* a cancelled order has no timeline: one clear line instead of five greyed-out steps */
   var cx=el('div','okla-os-cancel');
   var cp=pikto('zruseno');if(cp)cx.appendChild(cp);
   var ct=el('div','okla-os-cancel__text');
   ct.appendChild(el('strong',null,'Objednávka byla zrušena'));
   ct.appendChild(el('span',null,'Máte-li k ní dotaz, rádi vám pomůžeme.'));
   cx.appendChild(ct);
   card.appendChild(cx);
   sec.appendChild(card);
   appendHistoryLogin(sec);
   return sec;
  }

  var ol=el('ol','okla-os-steps');
  STEPS.forEach(function(step,i){
   var li=el('li','okla-os-step');
   if(order.cancelled)li.classList.add('is-upcoming');
   else if(i<order.currentStep)li.classList.add('is-done');
   else if(i===order.currentStep)li.classList.add('is-active');
   else li.classList.add('is-upcoming');
   var dot=el('span','okla-os-step__dot');
   var pk=pikto(step.img);
   dot.appendChild(pk||svg(ICONS[step.icon]));
   li.appendChild(dot);
   var info=el('span','okla-os-step__info');
   info.appendChild(el('span','okla-os-step__label',step.label));
   li.appendChild(info);
   ol.appendChild(li);
  });
  card.appendChild(ol);

  var track=el('div','okla-os-track');
  /* the button only when there is a parcel to follow (no greyed-out dead button) */
  if(order.trackingUrl){
   var btn=el('a','okla-os-track__btn');
   btn.href=order.trackingUrl;btn.target='_blank';btn.rel='noopener';
   btn.appendChild(document.createTextNode('Sledovat zásilku'));
   btn.appendChild(svg(['M5 12h14','M13 6l6 6-6 6']));
   track.appendChild(btn);
  }
  var note=el('span','okla-os-track__note');
  note.appendChild(carrierMark(order.carrier));
  if(!order.trackingUrl)note.appendChild(el('span',null,'Číslo zásilky zatím není k dispozici'));
  track.appendChild(note);
  card.appendChild(track);

  sec.appendChild(card);

  /* (no complaint shortcut here: complaints are not promoted where nothing went wrong - owner's rule 2026-12-15) */

  if(order.demo){
   var hint=el('p','okla-os-note');
   hint.appendChild(document.createTextNode('Náhled s ukázkovými daty. Přidejte do odkazu parametry objednávky, např. '));
   hint.appendChild(el('a',null,'/stav-objednavky/?code=250042&status=Expedováno'));
   hint.appendChild(document.createTextNode(' (odkaz pošlete z potvrzovacího e-mailu se Shoptet proměnnými).'));
   sec.appendChild(hint);
  }
  appendHistoryLogin(sec);
  return sec;
 }

 /* The combined "Stav objednávky" page (served by /login/?zobrazit=stav-objednavky):
    the order search on top and the native Shoptet sign-in form right below it. */
 function onLoginPage(){
  var b=document.body;
  if(b&&/(^|\s)in-login(\s|$)/.test(b.className))return true;
  return !!document.querySelector('#formLogin,form[action*="/Customer/Login/"]');
 }
 function mountLoginCombo(){
  var inner=document.querySelector('#content .content-inner');
  var host=inner?inner.parentNode:(document.querySelector('#content')||document.body);
  if(!host)return false;
  /* Only the search card – the real Shoptet sign-in form stays as the page's own
     content directly beneath it. */
  host.insertBefore(buildLookup(),inner||host.firstChild);
  document.documentElement.classList.add('okla-os-login-combo');
  return true;
 }

 function mount(){
  if(document.querySelector('.okla-order-status'))return true;
  var target=document.querySelector('[data-okla-order-status]');
  if(target){target.appendChild(build(getOrder()));return true}

  var onPage=/^\/stav-objednavky(\/|$)/.test(location.pathname);
  if(onPage){
   var order=getOrder();
   /* "Stav objednávky" is its own page: the order search on top and the
      sign-in right below it. Only an e-mail deep link (a specific order in
      the URL) shows the standalone timeline here. A signed-in customer goes
      straight to Moje objednávky; a guest gets the combined page, which is
      served by /login/ (the only page with Shoptet's real sign-in form and
      its styles) and keeps the /stav-objednavky/ address. */
   if(order.needsLookup){
    location.replace(isGuest()?'/login/?zobrazit=stav-objednavky':'/objednavky/');
    return true;
   }
   var host=document.querySelector('#content .content-inner')||document.querySelector('#content')||document.body;
   document.documentElement.classList.add('okla-os-takeover');
   host.insertBefore(build(order),host.firstChild);
   document.title='Stav objednávky';
   return true;
  }

  if(onLoginPage()){
   if(statusCombo()){
    mountLoginCombo();
    try{history.replaceState(history.state,'','/stav-objednavky/')}catch(e){}
    document.title='Stav objednávky';
    var crumb=document.querySelector('.breadcrumbs [data-testid="breadcrumbsLastLevel"] [itemprop="name"],.breadcrumbs [data-testid="breadcrumbsLastLevel"]');
    if(crumb)crumb.textContent='Stav objednávky';
    return true;
   }
   /* /login/ itself is a pure sign-in page (with registration and forgotten
      password links), without the footer. */
   document.documentElement.classList.add('okla-os-pure-login');
   return true;
  }
  return false;
 }
 function statusCombo(){try{return new URLSearchParams(location.search).get('zobrazit')==='stav-objednavky'}catch(e){return false}}
 /* Shoptet renders its native sign-in button only for guests. */
 function isGuest(){return !!document.querySelector('.top-navigation-bar .top-nav-button-login')}

 if(!mount()){
  var tries=0;
  var mo=new MutationObserver(function(){if(mount()||++tries>40)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
 }
})();
