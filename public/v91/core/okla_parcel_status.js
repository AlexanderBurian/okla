/* Okla – the one place that says how far an order is (the account's cards and the page "Stav objednávky").
   Two sources, nothing is guessed:
   - oklaParcel.order(text): the order's status as named in Shoptet. "Nevyřízená" is a new order; "Vyřízena" only means paid
     and handled by us (its e-mail says so), never delivered, so it keeps its own name and no step.
   - oklaParcel.read(number): the parcel's state from Zásilkovna's public tracking page (it lets okla.cz read it): the same
     words and time the customer sees there. -> Promise of {state:'ok', step, label, time, until, order} |
     {state:'none'} (no such parcel of ours) | {state:'error'} (could not be read).
   step: 0 Objednáno, 1 Zpracování, 2 Expedováno, 3 V přepravě, 4 Doručeno, null = no step can be claimed. */
(function(){
 'use strict';
 if(window.oklaParcel)return;
 var STEPS=['Objednáno','Zpracování','Expedováno','V přepravě','Doručeno'],READY='Připraveno k vyzvednutí';
 var TRACK='https://tracking.packeta.com/cs/',KEY='okla-parcel-',TTL=5*60*1000,pending={};
 function clean(s){return String(s||'').replace(/\s+/g,' ').trim()}
 function norm(s){return clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
 function is(step,label){return {step:step,label:label||STEPS[step],cancelled:false}}

 /* whole words only: "Nevyřízená" is not "vyřízená", "Nedoručeno" is not "doručeno"; first match wins */
 var ORDER=[
  [/\b(storno\w*|zrusen\w*|zamitnut\w*)/,{step:null,label:'Zrušeno',cancelled:true}],
  [/\b(nevyrizen\w*|nezaplacen\w*|nov[aey]|ceka\w*|prijat[ao]? objednavka|objednavka prijata|objednan\w*)\b/,is(0)],
  [/\b(dorucen[aoy]|vyzvednut[aoy])\b/,is(4)],
  [/\bpripraven\w* k vyzvednuti\b/,is(3,READY)],
  [/\b(v preprave|na ceste|prepravuje|dorucuje|dorucovan\w*|predan\w* doprav\w*)\b/,is(3)],
  [/\b(expedovan\w*|odeslan[aoy])\b/,is(2)],
  [/\b(vyrizuje|zpracov\w*|potvrzen\w*|bali\w*|kompletuje|pripravuje\w*|zaplacen\w*|platba prijata|prijata platba)\b/,is(1)]
 ];
 function order(text){
  var n=norm(text);if(!n)return null;
  for(var i=0;i<ORDER.length;i++)if(ORDER[i][0].test(n))return ORDER[i][1];
  return {step:null,label:clean(text),cancelled:false};
 }

 /* Zásilkovna's own sentence -> our step; one we do not know keeps their words and claims no step */
 function parcelState(text){
  var n=norm(text);
  if(/\b(vracen\w*|vraci\w*|zpet|zrusen\w*|nedorucen\w*|nebyl\w*)\b/.test(n))return is(null,clean(text));
  if(/\b(dorucena|vyzvednuta|vydana)\b/.test(n))return is(4);
  if(/\bpripravena k (vyzvednuti|vydeji)\b/.test(n))return is(3,READY);
  if(/\b(na ceste|prevzali|v preprave|cestuje|depo)\b/.test(n))return is(3);
  if(/\b(cekame|uz vime)\b/.test(n))return is(1);
  return is(null,clean(text));
 }

 /* a parcel number typed by hand or inside a tracking address: 10 digits, with or without the Z */
 function number(value){
  var s=String(value||'').trim();
  if(/^https?:/i.test(s)){
   var u;try{u=new URL(s)}catch(e){return ''}
   if(!/(^|\.)(packeta\.com|zasilkovna\.(cz|sk))$/i.test(u.hostname))return '';
   s=u.searchParams.get('id')||(u.pathname.match(/\/(Z?\d{10})\/?$/i)||['',''])[1];
  }
  s=s.replace(/[\s-]+/g,'').replace(/^z/i,'');
  return /^\d{10}$/.test(s)?s:'';
 }
 /* the parcel of an order in its Shoptet detail: a tracking link, or the number written after "zásilky" */
 function find(doc,orderNo){
  var links=doc.querySelectorAll('a[href*="packeta"],a[href*="zasilkovna"]');
  for(var i=0;i<links.length;i++){var n=number(links[i].getAttribute('href'));if(n&&n!==orderNo)return n}
  var body=doc.querySelector('#content')||doc.body,re=/z[aá]silk[ayu]?[^\d]{0,30}(\d{3} ?\d{4} ?\d{3})(?!\d)/gi,m,t=clean(body&&body.textContent);
  while((m=re.exec(t))){var x=number(m[1]);if(x&&x!==orderNo)return x}
  return '';
 }

 /* the page carries its data as one flat list, values are positions in it */
 function parse(html){
  var m=html.match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);if(!m)return {state:'error'};
  var a=JSON.parse(m[1]),p=null;
  for(var i=0;i<a.length;i++)if(a[i]&&typeof a[i]==='object'&&!Array.isArray(a[i])&&'packetStatus' in a[i]&&'trackingDetails' in a[i]){p=a[i];break}
  if(!p)return {state:'none'};
  function v(k){return a[p[k]]}
  if(!/okla/i.test(String(v('sender'))+' '+String(v('senderUrl'))))return {state:'none'};
  var s=parcelState(v('packetStatus')),log=v('trackingDetails'),last=log&&log.length?a[log[0]]:null;
  return {state:'ok',step:s.step,label:s.label,cancelled:false,time:last?String(a[last.time]||''):'',until:s.label===READY?String(v('storedUntil')||''):'',order:String(v('orderNumber')||'')};
 }
 function read(value){
  var n=number(value);if(!n)return Promise.resolve({state:'none'});
  if(pending[n])return pending[n];
  try{var c=JSON.parse(sessionStorage.getItem(KEY+n)||'null');if(c&&c.t>Date.now()-TTL)return Promise.resolve(c.v)}catch(e){}
  var stop=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(stop)stop.abort()},10000);
  return pending[n]=fetch(TRACK+n,{credentials:'omit',referrerPolicy:'no-referrer',signal:stop?stop.signal:undefined})
   .then(function(r){if(!r.ok)throw 0;return r.text()}).then(parse)
   .then(function(v){if(v.state==='ok')try{sessionStorage.setItem(KEY+n,JSON.stringify({t:Date.now(),v:v}))}catch(e){}return v})
   .catch(function(){return {state:'error'}})
   .then(function(v){clearTimeout(timer);delete pending[n];return v});
 }
 /* The post code typed in a lookup (here or in the header's panel) waits for the status page in the session, never in the
    address. It is checked by our service against the order the parcel belongs to. -> Promise of 'ok' | 'mismatch' |
    'busy' (too many tries) | 'error' (could not be asked) | 'off' (the service has no access to the orders yet) */
 var ZIP='okla-parcel-zip';
 function zip(value){var d=String(value||'').replace(/[\s-]+/g,'');return /^\d{4,5}$/.test(d)?d:''}
 function takeZip(n){
  try{var v=JSON.parse(sessionStorage.getItem(ZIP)||'null');sessionStorage.removeItem(ZIP);return v&&number(v.n)===n?zip(v.zip):''}catch(e){return ''}
 }
 function verify(order,code){
  var api=window.__oklaApiUrl;if(!api)return Promise.resolve('off');
  var stop=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(stop)stop.abort()},45000);
  return fetch(api+'/api/order-status',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({identifier:order,zip:code}),signal:stop?stop.signal:undefined})
   .then(function(r){if(r.status===429)return 'busy';if(!r.ok)return 'error';return r.json().then(function(v){return v.ok?'ok':v.configured===false?'off':v.unavailable?'error':'mismatch'})})
   .catch(function(){return 'error'}).then(function(v){clearTimeout(timer);return v});
 }
 /* "2026-12-23 10:32:28" -> "23. 12. 2026 10:32" */
 function date(s){var m=String(s||'').match(/^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d:\d\d))?/);return m?(+m[3])+'. '+(+m[2])+'. '+m[1]+(m[4]?' '+m[4]:''):''}

 window.oklaParcel={steps:STEPS,order:order,number:number,find:find,read:read,date:date,zip:zip,takeZip:takeZip,verify:verify,url:function(n){return TRACK+n},_state:parcelState,_parse:parse};
})();
