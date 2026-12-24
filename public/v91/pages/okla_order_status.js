/* Okla V91 – "Stav objednávky" page. Our card with an order-summary box on top
   and a retail-style status timeline below. Shown on /stav-objednavky/ (a CMS page
   the shop creates) or into any [data-okla-order-status] element.

   Only what is known is shown (okla_parcel_status.js):
   - ?t=<Zásilkovna number or its tracking address> (the lookup, the header's panel, the e-mail "Odeslaná zásilka"): the
     parcel's state read from Zásilkovna at that moment. A number that is not one of our parcels says so.
   - ?code=<order>&status=zruseno (the e-mail about a cancelled order): cancelled, which is final.
   - ?code=<order> alone or with any other status (the other e-mails): the state may have changed since the e-mail, so a
     signed-in customer goes to the orders and a guest to the lookup with the sign-in. A status in the address is never
     shown as the state of an order. */
(function(){
 'use strict';
 if(window.__oklaOrderStatusV1)return;
 window.__oklaOrderStatusV1=true;

 var NS='http://www.w3.org/2000/svg';

 /* The way of an order exactly as in the header's "Stav objednávky" panel (okla_header_panels.js: "Jak to probíhá"):
    the same four steps, texts and solid pictograms, round tiles on one vertical line. */
 var F=function(d){return '<path fill-rule="evenodd" d="'+d+'"/>'};
 var TL_ICON={
  orders:F('M9 2h6a1.5 1.5 0 0 1 1.5 1.5V4H18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1.5v-.5A1.5 1.5 0 0 1 9 2Zm.5 2v1.6h5V4ZM15.8 10.2l-5 5-2.6-2.6-1.4 1.4 4 4 6.4-6.4Z'),
  box:F('M12 2.6 20 6.6 12 10.6 4 6.6Z')+F('M3.3 8 11.1 11.9v9.4L3.3 17.4Z')+F('M20.7 8 12.9 11.9v9.4l7.8-3.9Z'),
  truck:F('M2 6.5A1.5 1.5 0 0 1 3.5 5h9A1.5 1.5 0 0 1 14 6.5V8h3.3c.47 0 .9.22 1.2.6l2.2 2.9c.2.26.3.58.3.9v2.1a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 2 14.5ZM15.6 9.8v2.8h3.5l-2.1-2.8Z')+F('M7 16.7a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm10 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z'),
  home:F('M12 2.8 2 11.2h2.8V21h5.4v-6.2h3.6V21h5.4v-9.8H22Z'),
  cross:F('M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4Z')
 };
 /* the steps' names and lines, the lookup's sentence and the cancelled / history lines are written in Shoptet on the
    page "Stav objednávky" (okla_shop_info.js); read before the page is built */
 var INFO=null,TL_ICONS=['orders','box','truck','home'];
 /* the order's five states onto the four steps: "V přepravě" is still the shipped step */
 var TL_OF=[0,1,2,2,3];
 function tlTile(ic){
  var t=el('span','okla-os-tl__tile');
  t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+TL_ICON[ic]+'</svg>';
  return t;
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

 function param(name){try{return (new URLSearchParams(location.search).get(name)||'').trim()}catch(e){return ''}}
 function getOrder(){
  var code=param('code')||param('c')||param('order'),t=param('t')||param('tracking');
  if(!/^[A-Za-z0-9-]{4,20}$/.test(code))code='';
  if(t)return {code:code,parcel:t};
  if(/^(zrus|storn)/i.test(param('status')||param('s')))return {code:code,cancelled:true,label:'Zrušeno'};
  return {code:code,needsLookup:true};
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
  var hi=INFO&&INFO.history;
  if(hi){card.appendChild(el('h2','okla-os-history-title',hi[0]));card.appendChild(el('p','okla-os-history-text',hi[1]))}
  var a=el('a','okla-os-history-button','Přihlásit se a zobrazit objednávky');
  a.href='/login/?backTo=%2Fklient%2F';
  a.rel='nofollow';
  card.appendChild(a);
  section.appendChild(card);
 }

 var BAD_NUMBER='Číslo zásilky má 10 číslic, najdete ho v e-mailu „Odeslaná zásilka“.',
  NOT_FOUND='Zásilku s tímto číslem jsme nenašli. Zkontrolujte číslo, nebo to zkuste později.';
 function buildLookup(code,value,message){
  var sec=el('section','okla-order-status');
  sec.appendChild(el('h1','okla-os-title','Stav objednávky'));
  var card=el('div','okla-os-card okla-os-card--open');
  var wrap=el('div','okla-os-lookup');
  var ico=el('div','okla-os-lookup__icon');
  /* The same 3D cardboard parcel as the checkout step track. */
  ico.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 42 14 24 23 6 14Z" fill="#ebc996"/><path d="M6 14 24 23V43L6 34Z" fill="#cf9a5f"/><path d="M42 14 24 23V43L42 34Z" fill="#b8814a"/><path d="M17.2 8.4 35.2 17.4 30.8 19.6 12.8 10.6Z" fill="#f6e6c6"/><path d="M30.8 19.6 35.2 17.4V24.4L30.8 26.6Z" fill="#e3c99d"/><path d="M10 27.5 17 31V35.2L10 31.7Z" fill="#fbf3e3"/><path d="M6 14 24 23 42 14" fill="none" stroke="#f4dcb2" stroke-width=".8" stroke-linejoin="round"/><path d="M24 23V43" stroke="#9a6a38" stroke-width=".8"/></svg>';
  wrap.appendChild(ico);
  /* the shop's own sentence (written in Shoptet, so its HTML is the shop's) */
  if(INFO&&INFO.intro){var intro=el('p','okla-os-lookup__intro');intro.innerHTML=INFO.intro;wrap.appendChild(intro)}

  if(code){
   var cl=el('p','okla-os-lookup__intro');cl.appendChild(el('span',null,'Objednávka'));cl.appendChild(document.createTextNode(' '));cl.appendChild(el('b',null,code));cl.appendChild(document.createTextNode('. '));
   cl.appendChild(el('span',null,'Její aktuální stav uvidíte po přihlášení ke svému účtu.'));wrap.appendChild(cl);
  }

  var form=el('form','okla-os-lookup__form');
  var f1=el('div','okla-os-field');
  f1.appendChild(el('label',null,'Číslo zásilky'));
  var i1=el('input');i1.type='text';i1.name='num';i1.autocomplete='off';i1.placeholder='např. Z 123 4567 890';if(value)i1.value=value;
  f1.appendChild(i1);form.appendChild(f1);
  var f2=el('div','okla-os-field okla-os-field--psc');
  f2.appendChild(el('label',null,'PSČ'));
  var i2=el('input');i2.type='text';i2.name='psc';i2.inputMode='numeric';i2.autocomplete='postal-code';i2.placeholder='110 00';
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
  if(message)setErr(message);
  form.addEventListener('submit',function(e){
   e.preventDefault();
   var num=(i1.value||'').trim();
   if(!num){setErr('Zadejte prosím číslo zásilky.');return}
   if(!oklaParcel.number(num)){setErr(BAD_NUMBER);return}
   if(!oklaParcel.zip(i2.value)){setErr('Pro ověření zadejte i PSČ.');return}
   num=oklaParcel.number(num);
   try{sessionStorage.setItem('okla-parcel-zip',JSON.stringify({n:num,zip:i2.value}))}catch(e){}
   location.href='/stav-objednavky/?t='+num;
  });

  card.appendChild(wrap);
  sec.appendChild(card);
  return sec;
 }

 /* order: {code, cancelled, label, step, time, until, url, note} */
 function build(order){
  var sec=el('section','okla-order-status');
  sec.appendChild(el('h1','okla-os-title','Stav objednávky'));
  var card=el('div','okla-os-card');

  var head=el('div','okla-os-head');
  var main=el('div','okla-os-head__main');
  /* without the order's number the parcel's own */
  var pn=!order.code&&order.url?order.url.replace(/^.*\//,'').replace(/^(\d{3})(\d{4})(\d{3})$/,'Z $1 $2 $3'):'';
  main.appendChild(el('span','okla-os-head__label',pn?'Zásilka':'Objednávka'));
  if(order.code||pn)main.appendChild(el('span','okla-os-head__num',pn||'#'+order.code));
  function when(label,value){
   if(!value)return;var d=el('span','okla-os-head__date');
   d.appendChild(el('span',null,label));d.appendChild(document.createTextNode(' '));d.appendChild(el('span',null,value));main.appendChild(d);
  }
  when('Podle Zásilkovny:',oklaParcel.date(order.time));
  when('K vyzvednutí do:',oklaParcel.date(order.until));
  head.appendChild(main);
  if(order.label){
   var badge=el('span','okla-os-badge',order.label);
   if(order.cancelled)badge.classList.add('is-cancelled');
   else if(order.step===4)badge.classList.add('is-delivered');
   head.appendChild(badge);
  }
  card.appendChild(head);
  if(order.note)card.appendChild(el('p','okla-os-lookup__intro',order.note));

  if(order.cancelled){
   /* a cancelled order has no timeline: one clear line instead of five greyed-out steps */
   var cx=el('div','okla-os-cancel');
   cx.appendChild(tlTile('cross'));
   var ct=el('div','okla-os-cancel__text');
   var cn=(INFO&&INFO.cancelled)||['',''];
   ct.appendChild(el('strong',null,cn[0]));
   if(cn[1])ct.appendChild(el('span',null,cn[1]));
   cx.appendChild(ct);
   card.appendChild(cx);
   sec.appendChild(card);
   appendHistoryLogin(sec);
   return sec;
  }

  /* without a step we can stand behind there is no timeline, only the words */
  var ol=el('ol','okla-os-tl');
  var cur=TL_OF[order.step];
  (order.step==null?[]:(INFO&&INFO.steps)||[]).map(function(st,i){return [TL_ICONS[i]||'box',st[0],st[1]]}).forEach(function(st,i){
   var li=el('li','okla-os-tl__step '+(i<cur?'is-done':i===cur?'is-active':'is-upcoming'));
   if(i===cur)li.setAttribute('aria-current','step');
   li.appendChild(tlTile(st[0]));
   var tx=el('span','okla-os-tl__text');
   tx.appendChild(el('span','okla-os-tl__name',st[1]));
   tx.appendChild(el('span','okla-os-tl__line',st[2]));
   li.appendChild(tx);
   ol.appendChild(li);
  });
  if(ol.children.length)card.appendChild(ol);

  var track=el('div','okla-os-track');
  /* the button only when there is a parcel to follow (no greyed-out dead button) */
  if(order.url){
   var btn=el('a','okla-os-track__btn');
   btn.href=order.url;btn.target='_blank';btn.rel='noopener';
   btn.appendChild(document.createTextNode('Sledovat zásilku'));
   btn.appendChild(svg(['M5 12h14','M13 6l6 6-6 6']));
   track.appendChild(btn);
  }
  var note=el('span','okla-os-track__note');
  note.appendChild(carrierMark('Zásilkovna'));
  track.appendChild(note);
  card.appendChild(track);

  sec.appendChild(card);

  /* (no complaint shortcut here: complaints are not promoted where nothing went wrong - owner's rule 2026-12-15) */

  appendHistoryLogin(sec);
  return sec;
 }

 /* The parcel's state read now; until it is here the page says that it is being read. From a lookup the post code is checked
    first: a wrong one shows nothing. The order's number is shown only with a right post code or when the link has it.
    While the post code is not confirmed the parcel's number is not in the address, so a refreshed page asks again instead
    of taking it for a link from an e-mail. */
 function address(n){if(/^\/stav-objednavky(\/|$)/.test(location.pathname))try{history.replaceState(history.state,'','/stav-objednavky/'+(n?'?t='+n:''))}catch(e){}}
 var ZIP_SAYS={mismatch:'Zásilku se nepodařilo ověřit. Zkontrolujte číslo zásilky a PSČ.',busy:'Příliš mnoho pokusů. Zkuste to prosím později.',error:'PSČ se teď nepodařilo ověřit. Zkuste to prosím za chvíli.'};
 function buildParcel(order){
  var n=oklaParcel.number(order.parcel);
  if(!n)return buildLookup('',order.parcel.slice(0,24),BAD_NUMBER);
  var zip=oklaParcel.takeZip(n),node=build({code:order.code,note:zip?'Ověřuji zásilku…':'Zjišťuji stav u Zásilkovny…',url:zip?'':oklaParcel.url(n)});
  function show(next){if(node.parentNode)node.parentNode.replaceChild(next,node)}
  if(zip)address('');
  oklaParcel.read(n).then(function(p){
   if(p.state==='none')return show(buildLookup('',n,NOT_FOUND));
   if(p.state!=='ok')return show(build({code:order.code,note:'Stav se teď nepodařilo načíst. Podívejte se na něj přímo u dopravce.',url:oklaParcel.url(n)}));
   return (zip?oklaParcel.verify(p.order,zip):Promise.resolve('link')).then(function(v){
    if(ZIP_SAYS[v])return show(buildLookup('',n,ZIP_SAYS[v]));
    if(zip)address(n);
    show(build({code:v==='ok'||order.code===p.order?p.order:'',label:p.label,step:p.step,time:p.time,until:p.until,url:oklaParcel.url(n)}));
   });
  });
  return node;
 }

 /* The combined "Stav objednávky" page (served by /login/?zobrazit=stav-objednavky):
    the order search on top and the native Shoptet sign-in form right below it. */
 function onLoginPage(){
  var b=document.body;
  if(b&&/(^|\s)in-login(\s|$)/.test(b.className))return true;
  return !!document.querySelector('#formLogin,form[action*="/Customer/Login/"]');
 }
 /* One H1 per page: on the combined page "Stav objednávky" is the H1, so the sign-in form's own "Přihlášení" heading
    becomes an H2 that looks exactly as before (its computed look is copied onto it first). */
 function demoteLoginHeading(scope){
  var h=scope&&scope.querySelector('h1');
  if(!h||h.closest('.okla-order-status'))return;
  var cs=getComputedStyle(h),h2=document.createElement('h2'),keep=['font-family','font-size','font-weight','line-height','letter-spacing','color','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left','text-align','text-transform','display'];
  for(var i=0;i<h.attributes.length;i++)h2.setAttribute(h.attributes[i].name,h.attributes[i].value);
  keep.forEach(function(k){h2.style.setProperty(k,cs.getPropertyValue(k))});
  while(h.firstChild)h2.appendChild(h.firstChild);
  h.parentNode.replaceChild(h2,h);
 }
 function mountLoginCombo(){
  var inner=document.querySelector('#content .content-inner');
  var host=inner?inner.parentNode:(document.querySelector('#content')||document.body);
  if(!host)return false;
  /* Only the search card – the real Shoptet sign-in form stays as the page's own
     content directly beneath it. */
  host.insertBefore(buildLookup(getOrder().code),inner||host.firstChild);
  document.documentElement.classList.add('okla-os-login-combo');
  demoteLoginHeading(inner);
  return true;
 }

 function mount(){
  if(document.querySelector('.okla-order-status'))return true;
  var target=document.querySelector('[data-okla-order-status]');
  if(target){var o=getOrder();target.appendChild(o.parcel?buildParcel(o):o.cancelled?build(o):buildLookup(o.code));return true}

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
    location.replace(isGuest()?'/login/?zobrazit=stav-objednavky'+(order.code?'&code='+encodeURIComponent(order.code):''):'/klient/objednavky/');
    return true;
   }
   var host=document.querySelector('#content .content-inner')||document.querySelector('#content')||document.body;
   document.documentElement.classList.add('okla-os-takeover');
   host.insertBefore(order.parcel?buildParcel(order):build(order),host.firstChild);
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

 function start(){
  if(!mount()){
   var tries=0;
   var mo=new MutationObserver(function(){if(mount()||++tries>40)mo.disconnect()});
   mo.observe(document.documentElement,{childList:true,subtree:true});
  }
 }
 if(window.oklaShopInfo)window.oklaShopInfo().then(function(v){INFO=v;start()},start);else start();
})();
