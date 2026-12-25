/* Okla – the thank-you page after an order is sent (/objednavka/dekujeme/), as plain as the order steps: one white
   page, no menus, no bottom bar, no boxes - "Děkujeme za objednávku", the order number, three short lines
   (delivery with the pickup point's name, payment, total) between dashed lines, and for a plain bank transfer
   ("Převodem") the QR payment (Czech "QR Platba", SPAYD; the QR straight on the page, never on a background of its
   own) with the amount, the account, the IBAN and the variable symbol (the order number, as Shoptet uses it) to copy,
   then "Pokračovat v nákupu" and the way to support.
   The payment method and the amount to pay are read from Shoptet's own table; the delivery and its pickup point from
   what the checkout showed (okla_order_snapshot.js, kept in this browser tab), Shoptet's table otherwise. Nothing is
   invented. Cash on delivery, card / Apple Pay / Google Pay and payment-gateway transfers (paid automatically) get no
   QR. Shoptet's heading, number line and tables are hidden; anything else it puts on the page (conversion scripts, a
   registration offer) stays where it is. */
(function(){
 'use strict';
 if(window.__oklaThankYouV1)return;window.__oklaThankYouV1=true;

 function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim()}
 function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 /* line icons on a 24px grid; drawn with explicit attributes so no site-wide svg rule can change them */
 function svg(d,cls){return '<svg class="okla-ty-ic '+(cls||'')+'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+
  d.split('|').map(function(p){return '<path d="'+p+'"/>'}).join('')+'</svg>'}
 var IC={
  check:'M5 12.5l4.5 4.5L19 7',
  copy:'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z|M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1'
 };
 /* the help pictogram: a solid disc with the question mark cut out in white - filled shapes stay perfectly smooth at
    small sizes (a thin outline looked rough); the mark is centred in the disc. Left out of the pixel snapping
    (okla_pixel_grid.js / okla_pixel_snap.js): moved onto whole pixels, the disc's centre went from 12 to 13 and the mark
    ended up off centre and rough */
 var HELP='<svg class="okla-ty__helpic" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" shape-rendering="geometricPrecision" data-okla-nosnap data-okla-nogrid>'+
  '<circle cx="12" cy="12" r="11" fill="currentColor"/>'+
  '<path d="M9.3 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.4-1.2 1-1.2 1.8v.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<circle cx="12" cy="17.15" r="1.3" fill="#fff"/></svg>';
 /* the shop's bank account for payments by bank transfer */
 var BANK={iban:'CZ3203000000000361065328',account:'361065328/0300'};
 var QR_LIB='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';

 function isThankYou(){
  if(/^\/objednavka\/dekujeme\/?$/.test(location.pathname))return true;
  if(document.body&&/(^|\s)in-dekujeme(\s|$)/.test(document.body.className))return true;
  var h=document.querySelector('#content h1');
  return !!h&&/objednavka (byla )?odeslana/.test(norm(txt(h)));
 }

 /* Shoptet's label/value table: shipping, payment, amount to pay */
 function readFacts(main){
  var tables=[].slice.call(main.querySelectorAll('table'));
  for(var i=0;i<tables.length;i++){
   var t=tables[i];if(t.querySelector('img'))continue;
   var rows=[].slice.call(t.rows||[]).map(function(r){var c=r.cells;return c.length>=2?{label:txt(c[0]).replace(/:\s*$/,''),value:txt(c[c.length-1])}:null}).filter(function(x){return x&&x.label&&x.value});
   if(rows.length&&rows.some(function(r){return /doprav|platb|uhrad/.test(norm(r.label))}))return {table:t,rows:rows};
  }
  return null;
 }
 /* the innermost element whose text matches (a heading, the "Číslo …" line, the closing lines) */
 function short(main,re,skip){
  var all=[].slice.call(main.querySelectorAll('h1,h2,h3,h4,h5,p,div,span,strong,td,a')).filter(function(el){
   var s=txt(el);
   return s&&s.length<=120&&!el.querySelector('table')&&!(skip&&skip.some(function(x){return x.contains(el)}))&&!el.closest('.okla-ty')&&re.test(norm(s));
  });
  all=all.filter(function(el){return !all.some(function(o){return o!==el&&el.contains(o)})});
  var el=all[0];if(!el)return null;
  /* the outermost element that still holds only this text */
  while(el.parentElement&&el.parentElement!==main&&txt(el.parentElement)===txt(el))el=el.parentElement;
  return el;
 }
 function hide(el){if(el)el.classList.add('okla-ty-src')}

 /* a plain bank transfer only (not a gateway / instant transfer, card, Apple Pay, Google Pay or cash on delivery) */
 function payment(rows,number){
  var method=rows.filter(function(r){return /platb/.test(norm(r.label))})[0];
  var m=method?norm(method.value):'';
  if(!/prevod/.test(m)||/online|okamzit|rychl|brana|gopay|comgate|thepay|shoptet ?pay|apple|google|kart|dobir/.test(m))return null;
  var amountRow=rows.filter(function(r){return /uhrad|celkem/.test(norm(r.label))})[0];
  var vs=String(number||'').replace(/\D/g,'');
  if(!amountRow||!vs||vs.length>10)return null;
  var a=amountRow.value.replace(/[^\d,.]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');
  var n=parseFloat(a);if(!(n>0))return null;
  var amount=n.toFixed(2);
  return {vs:vs,amount:amount,amountText:amountRow.value,
   spd:'SPD*1.0*ACC:'+BANK.iban+'*AM:'+amount+'*CC:CZK*X-VS:'+vs+'*MSG:Okla.cz objednavka '+vs};
 }

 /* what okla_order_snapshot.js kept during the checkout (this tab, the last 6 hours) */
 function snapshot(){
  try{var s=JSON.parse(sessionStorage.getItem('okla-order-snapshot')||'null');if(s&&s.items&&s.items.length&&Date.now()-s.t<6*3600*1000)return s}catch(e){}
  return null;
 }
 function factValue(rows,re){var r=(rows||[]).filter(function(x){return re.test(norm(x.label))})[0];return r?r.value:''}

 /* the pickup point as Shoptet writes it ("2317 | Name, Street 1, Town, 123 45"): the place's name and its address lines */
 function pointParts(p){
  var s=String(p||'').replace(/^\s*\d+\s*\|\s*/,'');var parts=s.split(/\s*,\s*/).filter(Boolean);
  if(parts.length<2)return {name:s,lines:[]};
  var name=parts.shift(),zip=parts.length&&/^\d{3}\s?\d{2}$/.test(parts[parts.length-1])?parts.pop():'';
  var town=parts.length>1?parts.pop():'';
  var lines=parts.slice();if(town||zip)lines.push((zip+' '+town).trim());
  return {name:name,lines:lines};
 }
 function build(){
  var main=document.querySelector('main#content')||document.getElementById('content');
  if(!main||main.querySelector('.okla-ty'))return;
  var facts=readFacts(main);
  var itemTables=[].slice.call(main.querySelectorAll('table')).filter(function(t){return t.querySelector('img')});
  var tables=(facts?[facts.table]:[]).concat(itemTables);
  var h1=main.querySelector('h1');
  var numEl=short(main,/^cislo( objednavky)?\s*:?\s*\S+/,tables);
  if(!facts&&!numEl)return;
  var number=numEl?txt(numEl).replace(/^\S+\s+(objednávky\s*)?:?\s*/i,''):'';
  var hFacts=short(main,/^platba a doruceni$/,tables),hItems=short(main,/^obsah objednavky$/,tables);
  var mailEl=short(main,/^rekapitulaci .*e-?mail/,tables),thanksEl=short(main,/^dekujeme[!.]?$/,tables);
  var sentEl=short(main,/^objednavka (byla )?odeslana[!.]?$/,tables),backEl=short(main,/^zpet do obchodu$/,tables);
  var pay=facts&&payment(facts.rows,number);

  /* the facts: the payment method and the amount to pay are Shoptet's, the delivery what the checkout kept (with the
     pickup point's name) or Shoptet's */
  var s=snapshot()||{};
  var rows=facts?facts.rows:[];
  var place=s.point?pointParts(s.point):null;
  var ship=[(s.shipping&&s.shipping.name)||factValue(rows,/doprav/),place&&place.name].filter(Boolean).join(' – ');
  var payName=factValue(rows,/^platb|zpusob platby/)||(s.payment&&s.payment.name)||'';
  var total=factValue(rows,/uhrad|celkem/)||s.total||'';

  var html='<section class="okla-ty'+(pay?' okla-ty--pay':'')+'" aria-labelledby="okla-ty-title">'+
   '<h1 id="okla-ty-title" class="okla-ty__title">Děkujeme za objednávku</h1>'+
   '<p class="okla-ty__lead">'+(number?'Objednávku č. <strong>'+esc(number)+'</strong> jsme přijali.':'Objednávku jsme přijali.')+' Potvrzení jsme vám poslali e-mailem.</p>';
  var line=function(label,value){return value?'<div class="okla-ty__row"><dt>'+label+'</dt><dd>'+esc(value)+'</dd></div>':''};
  if(ship||payName||total)html+='<dl class="okla-ty__list okla-ty__list--facts">'+line('Doprava',ship)+line('Platba',payName)+line('Celkem',total)+'</dl>';
  if(pay){
   var row=function(label,value,copy){return '<div class="okla-ty__row okla-ty__row--copy"><dt>'+label+'</dt><dd><span>'+esc(value)+'</span>'+
    '<button type="button" class="okla-ty__copy" data-copy="'+esc(copy)+'" aria-label="Zkopírovat: '+label+'" title="Zkopírovat">'+svg(IC.copy,'okla-ty__cp')+svg(IC.check,'okla-ty__copied')+'</button></dd></div>'};
   html+='<h2 class="okla-ty__h">Zaplaťte převodem</h2>'+
    '<div class="okla-ty__qr" data-spd="'+esc(pay.spd)+'" role="img" aria-label="QR kód pro platbu '+esc(pay.amountText)+'"></div>'+
    '<p class="okla-ty__note">Naskenujte QR kód v aplikaci své banky, nebo zadejte platbu ručně.</p>'+
    '<dl class="okla-ty__list">'+
     row('Částka',pay.amountText,pay.amount.replace('.',','))+
     row('Číslo účtu',BANK.account,BANK.account)+
     row('IBAN',BANK.iban.replace(/(.{4})/g,'$1 ').trim(),BANK.iban)+
     row('Variabilní symbol',pay.vs,pay.vs)+
    '</dl>';
  }
  html+='<a class="okla-ty__btn" href="/">Pokračovat v nákupu</a>'+
   '<a class="okla-ty__help" href="/kontakt/">'+HELP+'<span>Potřebujete s objednávkou pomoct? Napište nám</span></a>'+
  '</section>';

  var box=document.createElement('div');box.innerHTML=html;var sec=box.firstChild;
  var anchor=h1||numEl||tables[0];
  /* insert at the top level of the content so no Shoptet wrapper narrows it */
  var top=anchor;while(top.parentElement&&top.parentElement!==main&&!top.parentElement.classList.contains('content-inner'))top=top.parentElement;
  top.parentNode.insertBefore(sec,top);
  [h1,numEl,hFacts,hItems,mailEl,thanksEl,sentEl,backEl].concat(tables).forEach(hide);
  /* a wrapper that held only what is now hidden would leave an empty gap */
  [].slice.call(main.querySelectorAll('.okla-ty-src')).forEach(function(el){
   var p=el.parentElement;
   while(p&&p!==main&&!p.contains(sec)){
    var visible=[].slice.call(p.children).some(function(c){return !c.classList.contains('okla-ty-src')&&!/^(SCRIPT|STYLE|NOSCRIPT|BR)$/.test(c.tagName)&&(txt(c)||c.querySelector('img,iframe,canvas,svg,form,input'))});
    if(visible)break;p.classList.add('okla-ty-src');p=p.parentElement;
   }
  });
  document.documentElement.classList.add('okla-ty-page');
  /* the split page from 768 px; when the width crosses that (a phone turned round), the column goes there and back */
  var home=document.createComment('okla-ty');sec.parentNode.insertBefore(home,sec);
  var lay=function(){
   var co=document.querySelector('.okla-co--ty'),wide=!!(PC&&PC.matches);
   if(wide===!!co)return;
   if(wide){split(sec,s,rows,{ship:ship,payName:payName,total:total});return}
   home.parentNode.insertBefore(sec,home.nextSibling);co.remove();document.documentElement.classList.remove('okla-co-on');
  };
  lay();if(PC&&PC.addEventListener)PC.addEventListener('change',lay);
  if(pay)drawQr(sec.querySelector('.okla-ty__qr'));
  sec.addEventListener('click',copyClick);
 }
 /* PC and tablets: the page split like the order steps (the same .okla-co shell and look as okla_checkout_split.js / .css) - the
    white left half holds the logo and the thank-you column, the grey right half the ordered products and the totals */
 var PC=window.matchMedia?window.matchMedia('(min-width:768px)'):null;
 function itemsFromTables(){
  var out=[];
  [].forEach.call(document.querySelectorAll('#content table'),function(t){
   if(!t.querySelector('img'))return;
   [].forEach.call(t.rows||[],function(r){
    var img=r.querySelector('img');if(!img)return;
    var cells=[].slice.call(r.cells).map(txt).filter(Boolean);
    var price=cells.filter(function(c){return /kč|czk/i.test(c)}).pop()||'';
    var qty=((cells.filter(function(c){return /^\d+\s*(ks|x|×)?$/i.test(c)})[0]||'1').match(/\d+/)||['1'])[0];
    var name=cells.filter(function(c){return c!==price&&!/^\d+\s*(ks|x|×)?$/i.test(c)})[0]||'';
    if(name)out.push({name:name,img:img.getAttribute('data-src')||img.getAttribute('src')||'',qty:qty,price:price});
   });
  });
  return out;
 }
 function split(sec,s,rows,f){
  var items=(s.items&&s.items.length)?s.items:itemsFromTables();
  var count=0,h='<div class="okla-co__items">';
  items.forEach(function(it){
   var q=parseInt(it.qty,10)||1;count+=q;
   h+='<div class="okla-co__item"><span class="okla-co__pic">'+(it.img?'<img alt="" src="'+esc(it.img)+'">':'')+'<b class="okla-co__qty">'+q+'</b></span>'+
    '<span class="okla-co__name">'+esc(it.name+(it.variant?' – '+it.variant:''))+'</span><span class="okla-co__price">'+esc(it.price||'')+'</span></div>';
  });
  h+='</div><div class="okla-co__rows">';
  if(count&&s.goods)h+='<div class="okla-co__row"><span>Mezisoučet · '+count+' '+(count===1?'položka':(count<=4?'položky':'položek'))+'</span><span>'+esc(s.goods)+'</span></div>';
  var line=function(label,name,price){return name?'<div class="okla-co__row"><span>'+label+' <small>'+esc(name)+'</small></span><span>'+esc(price||'')+'</span></div>':''};
  h+=line('Doprava',f.ship,s.shipping&&s.shipping.price)+line('Platba',f.payName,s.payment&&s.payment.price);
  h+='</div>'+(f.total?'<div class="okla-co__total"><span>Celkem</span><span><small>CZK</small> '+esc(f.total)+'</span></div>':'');
  var l=document.querySelector('#header .site-name img, #header .logo img, #header a[href="/"] img'),src=l?(l.currentSrc||l.src):'';
  var co=document.createElement('div');co.className='okla-co okla-co--ty';
  co.innerHTML='<div class="okla-co__main"><div class="okla-co__col">'+
   '<a class="okla-co__logo" href="/" aria-label="Okla.cz">'+(src?'<img alt="Okla.cz" src="'+esc(src)+'">':'Okla.cz')+'</a>'+
   '<div class="okla-co__legal"><a href="/obchodni-podminky/">Obchodní podmínky</a><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a><span class="okla-co__company">IČO 23695340 · DIČ CZ23695340</span></div>'+
   '</div></div><aside class="okla-co__side" aria-label="Souhrn objednávky">'+h+'</aside>';
  var col=co.querySelector('.okla-co__col');col.insertBefore(sec,col.querySelector('.okla-co__legal'));
  document.body.insertBefore(co,document.body.firstChild);
  document.documentElement.classList.add('okla-co-on');
 }
 /* The QR code as crisp squares: whole-pixel modules, one black path straight on the page (no background of its own),
    no smoothing between modules. */
 function drawQr(box){
  if(!box)return;
  function paint(){
   try{
    var q=window.qrcode(0,'M');q.addData(box.getAttribute('data-spd'));q.make();
    /* every module is a whole number of screen pixels, also under the desktop page zoom and on HiDPI screens */
    var n=q.getModuleCount(),k=(box.currentCSSZoom||window.__oklaDZ||1)*(window.devicePixelRatio||1);
    var dev=Math.max(4,Math.floor(224*k/n)),css=n*dev/k,d='';
    for(var r=0;r<n;r++){
     for(var c=0;c<n;c++){
      if(!q.isDark(r,c))continue;
      var run=1;while(c+run<n&&q.isDark(r,c+run))run++;
      d+='M'+c+' '+r+'h'+run+'v1h-'+run+'z';
      c+=run-1;
     }
    }
    box.innerHTML='<svg class="okla-ty__qrsvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges" aria-hidden="true"><path fill="#000000" d="'+d+'"/></svg>';
    box.style.setProperty('--qr',css.toFixed(3)+'px');
    box.classList.add('is-ready');
   }catch(e){fail()}
  }
  function fail(){box.classList.add('is-failed');box.innerHTML='<span>QR kód se nepodařilo zobrazit. Použijte prosím údaje níže.</span>'}
  if(window.qrcode)return paint();
  var s=document.createElement('script');s.src=QR_LIB;s.async=true;s.onload=function(){window.qrcode?paint():fail()};s.onerror=fail;
  document.head.appendChild(s);
 }
 function copyClick(e){
  var b=e.target.closest&&e.target.closest('.okla-ty__copy');if(!b)return;
  var v=b.getAttribute('data-copy')||'';
  function done(){b.classList.add('is-done');setTimeout(function(){b.classList.remove('is-done')},1600)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(done,function(){});
  else{var t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(err){}t.remove()}
 }

 function start(){if(isThankYou())build()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
