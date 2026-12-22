/* Okla – the shop's own texts, written in Shoptet on the page "Stav objednávky" (Vzhled a obsah › Stránky) in hidden
   blocks, so they are changed there and never here:
   - data-okla-native="order-steps": the way of an order (h2 + one li per step: <strong>name</strong> line);
   - "shop-facts": the shop's promises (li: <strong>Doprava</strong> cena dle…) and "support-hours";
   - "order-intro", "order-cancelled", "order-history": the sentences of the order page;
   - "panel-products": the products the header's panels recommend (h2 + links).
   window.oklaShopInfo() -> Promise of {how, steps:[[name,line]], facts:[[name,line]], hours, intro (HTML),
   cancelled:[name,line], history:[name,line], recTitle, products:[path]} or null; read from this page when it is that
   page, otherwise from the page's address, kept 12 hours on the device.
   window.oklaShopInfo.fact(name) -> at once (from this page or the device's copy, '' before the first read) the line of
   the promise whose name starts so: fact('Reklamace') -> '24 měsíců'.
   window.oklaShopInfo.tr(text) -> the text in the chosen language (okla_i18n.js; Czech as written).
   window.oklaShopInfo.cut(photoUrl) -> the name of our clean cut-out of a product photo (v91/img/cut), or ''. */
(function(){
 'use strict';
 if(window.oklaShopInfo)return;
 var PAGE='/stav-objednavky/',KEY='okla-shop-info-v2',TTL=12*3600*1000,pending=null;
 function txt(n){return n?(n.textContent||'').replace(/\s+/g,' ').trim():''}
 function pair(n){var s=n.querySelector('strong,b'),name=txt(s),all=txt(n);return [name,s?all.slice(name.length).trim():all]}
 function parse(doc){
  var q=function(k){return doc.querySelector('[data-okla-native="'+k+'"]')};
  var st=q('order-steps'),fa=q('shop-facts'),pr=q('panel-products'),intro=q('order-intro');
  if(!st&&!fa)return null;
  return {
   how:txt(st&&st.querySelector('h2')),
   steps:st?[].map.call(st.querySelectorAll('li'),pair):[],
   facts:fa?[].map.call(fa.querySelectorAll('li'),pair):[],
   hours:txt(q('support-hours')),
   intro:intro?intro.innerHTML.trim():'',
   cancelled:q('order-cancelled')?pair(q('order-cancelled')):null,
   history:q('order-history')?pair(q('order-history')):null,
   recTitle:txt(pr&&pr.querySelector('h2')),
   products:pr?[].map.call(pr.querySelectorAll('a[href]'),function(a){try{return new URL(a.getAttribute('href'),location.origin).pathname}catch(e){return ''}}).filter(Boolean):[]
  };
 }
 var known=null;
 function keep(v){known=v;try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),v:v}))}catch(e){}return v}
 function now(){
  if(known)return known;
  var here=parse(document);if(here)return keep(here);
  try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&c.v)known=c.v}catch(e){}
  return known;
 }
 function get(){
  if(pending)return pending;
  var here=parse(document);
  if(here)return (pending=Promise.resolve(keep(here)));
  try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&c.v&&c.t>Date.now()-TTL)return (pending=Promise.resolve(c.v))}catch(e){}
  pending=fetch(PAGE,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(h){
   var v=h?parse(new DOMParser().parseFromString(h,'text/html')):null;
   return v?keep(v):null;
  },function(){return null});
  return pending;
 }
 get.fact=function(name){
  var v=now(),n=String(name||'').toLowerCase();if(!v){get();return ''}
  for(var i=0;i<v.facts.length;i++)if(v.facts[i][0].toLowerCase().indexOf(n)===0)return v.facts[i][1];
  return '';
 };
 get.tr=function(t){var L=window.oklaLang;return L&&typeof L.tr==='function'?L.tr(t):t};
 /* our own clean cut-outs (from the shop's 1200 px originals), keyed by the number Shoptet puts at the start of the
    photo's file name */
 var CUT={'443':'flipperone','49':'tdeckplus','280':'tencoder','211':'aos03','422-8':'2c23t','389':'th104','175':'a616','178':'g50',
  '271':'tdisplay','431-7':'tlora','274':'waveshare','184':'p80','181':'b313','416-7':'lcrp1','392':'kingbolen','386':'ec02',
  '217':'id32','223':'tv15','425-7':'fnb58','419-8':'wmt10','265':'gm8902',
  '166':'b60','172':'th06','193':'x41','205':'x18','214':'hm020','380':'hub5','383':'onten8108','395':'hw300','410':'paper410',
  '428-8':'tdeck868','43':'flipperzero','434-7':'tembedcc','437-7':'tdongle','440-4':'wifidev'};
 /* a photo's address may carry the number with or without its version ("425-7_…" in listings, "425_…" elsewhere) */
 Object.keys(CUT).forEach(function(k){var n=k.split('-')[0];if(!CUT[n])CUT[n]=CUT[k]});
 get.cut=function(u){var m=String(u||'').match(/\/user\/shop\/[^/]+\/((\d+)(?:-\d+)?)_/);return (m&&(CUT[m[1]]||CUT[m[2]]))||''};
 window.oklaShopInfo=get;
 /* read at once, so the texts are there when the page's modules ask for them (fact() answers only from what is read) */
 if(!now())get();
})();
