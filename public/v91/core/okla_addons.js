/* Okla – the companion products ("Doporučujeme přidat k nákupu"), shared by the product page's add-on tiles
   (okla_cross_sell.js) and the cart's offers under each product (okla_cart_island.js). The pairings are Shoptet's own
   "Související produkty" of each product (Produkty › product › Související), in their order there: the first ones are
   the companions to offer first. Filled up from the shop's live index by kind of use.
   window.oklaAddons.related(path) -> Promise of the addresses of the product's related products (Shoptet's order).
   window.oklaAddons.accessories(path, exclude, n) -> the same for the cart, but only the product's real accessories.
   window.oklaAddons.pick(path, exclude, n) -> Promise of up to n products to offer with the product at path (its
   related products first, then products of a fitting use, the cheapest in stock first), leaving out the paths in
   exclude; only products that go straight to the cart (pid + priceId, in stock). null when none. */
(function(){
 'use strict';
 if(window.oklaAddons)return;
 function pathOf(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 /* Shoptet's related products of a product: read from this page when it is that product (before other scripts turn
    the block into a slider), otherwise from the product's page, kept 30 minutes for the visit */
 function hrefs(root){return [].map.call(root.querySelectorAll('.p-detail .products-related .p > a.image, .p-detail .products-related .p a.name'),function(a){return pathOf(a.getAttribute('href'))}).filter(function(u,i,l){return u&&l.indexOf(u)===i})}
 var own=null,RKEY='okla-related:',RTTL=30*60*1000,rel={};
 function snap(){if(own===null&&document.querySelector('.p-detail .products-related'))own={path:location.pathname,list:hrefs(document)}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',snap,{once:true});else snap();
 function related(path){
  var at=norm(path);snap();
  if(own&&norm(own.path)===at)return Promise.resolve(own.list);
  if(document.querySelector('.p-detail')&&norm(location.pathname)===at&&!document.querySelector('.p-detail .products-related'))return Promise.resolve([]);
  if(rel[at])return rel[at];
  try{var c=JSON.parse(sessionStorage.getItem(RKEY+at)||'null');if(c&&c.t>Date.now()-RTTL)return (rel[at]=Promise.resolve(c.list))}catch(e){}
  rel[at]=fetch(at,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(h){
   var list=h?hrefs(new DOMParser().parseFromString(h,'text/html')):[];
   try{sessionStorage.setItem(RKEY+at,JSON.stringify({t:Date.now(),list:list}))}catch(e){}
   return list;
  },function(){return []});
  return rel[at];
 }
 /* what a product is for (its name, address and category): products are offered only with products of the same or a
    related use. First match wins; "?" = no topic (then only its own category). */
 var TOPICS=[
  ['print',/termotisk|termopap/],
  ['flipper',/flipper/],
  ['water',/tester-vody|ph-metr|ph metr|kvality vody/],
  ['inspect',/endoskop|inspekc|mikroskop/],
  ['auto',/obd|ediag|carplay|tlou[sš][tť]kom[eě]r|gm200a|autoelektron/],
  ['pc',/hub|rozbo[cč]ova|adapter-usb|rj45|yesido|hdmi|po[cč][ií]ta[cč]ov/],
  ['smart',/br[yý]le|id32|pixelov|gadget/],
  ['env',/vlhkom[eě]r|anemometr|hlukom[eě]r|luxmetr|d[aá]lkom[eě]r|teplom[eě]r/],
  ['elec',/multimetr|lcr|fnirsi|habotest|osciloskop|pinzet|tester/],
  ['env',/benetech|aneng|wintact|mestek|tasi|m[eě][rř][ií]tko|m[eě][rř]ic[ií]/],
  ['maker',/lilygo|m5stack|waveshare|esp32|elegoo|cardputer|fabgl|v[yý]vojov|multitool/]
 ];
 /* which topics fit with which, in the order they are offered */
 var NEAR={flipper:['flipper','maker'],maker:['maker','elec'],elec:['elec','inspect','maker'],env:['env','water'],water:['water','env'],
  inspect:['inspect','elec','auto'],auto:['auto','inspect'],pc:['pc'],print:['print'],smart:['smart']};
 function topicOf(p){
  if(!p)return '?';var s=(String(p.name||'')+' '+pathOf(p.url||'')+' '+String(p.defaultCategory||'')).toLowerCase();
  for(var i=0;i<TOPICS.length;i++)if(TOPICS[i][1].test(s))return TOPICS[i][0];
  return '?';
 }
 /* does product b fit as an offer with product a (both catalogue entries) */
 function fits(a,b){
  if(!a||!b)return false;var ta=topicOf(a),tb=topicOf(b);
  if(ta==='?'||tb==='?')return !!a.defaultCategory&&a.defaultCategory===b.defaultCategory&&ta===tb;
  return (NEAR[ta]||[ta]).indexOf(tb)>=0;
 }
 /* The companions are checked against the shop's current products (okla_live_catalog.js): a product the shop no longer
    has is left out, the others take the current price, picture and cart ids, and the panel is filled up to three with
    products in stock from the same category. Only products that can be added straight away (no variants) are offered. */
 function current(list,at,exclude,n){
  n=n||3;
  var live=window.oklaLiveCatalog;
  if(!live||!live.ready)return Promise.resolve(null);
  return live.ready.then(function(){
   var cat=window.OKLA_V86_CATALOG||{},byPath={},me=null;
   Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.url)return;var u=pathOf(p.url);byPath[u]=p;if(u===at)me=p});
   var usable=function(p){return p&&p.live&&p.pid&&p.prc&&p.price&&p.available!==false};
   var out=[],seen={};seen[at]=1;(exclude||[]).forEach(function(u){seen[u]=1});
   /* first the product's related products (Shoptet's order), then products of the same kind of use (topic), then of a
      related one -
      never just anything: a USB hub offers no thermal printer, the Flipper Zero no thermal paper. Fewer than n is
      fine; nothing fitting gives nothing. Within one step the cheaper products first (things worth adding). */
   function note(p){var t=String(p.shortDescription||'').replace(/\s+/g,' ').trim();if(t.length>60)t=t.slice(0,57).replace(/\s+\S*$/,'')+'…';return t||p.defaultCategory||''}
   function take(u){var p=byPath[u];if(out.length>=n||seen[u]||!usable(p))return;seen[u]=1;out.push({pid:p.pid,prc:p.prc,name:p.name,note:note(p),price:p.price,href:u,img:p.image})}
   (list||[]).forEach(take);
   if(me){
    var mine=topicOf(me),near=NEAR[mine]||[];
    var cheap=function(a,b){return byPath[a].price-byPath[b].price};
    var pool=Object.keys(byPath).filter(function(u){return !seen[u]&&usable(byPath[u])});
    if(mine==='?')pool.filter(function(u){return byPath[u].defaultCategory===me.defaultCategory}).sort(cheap).forEach(take);
    else near.forEach(function(t){pool.filter(function(u){return topicOf(byPath[u])===t}).sort(cheap).forEach(take)});
   }
   return out.length?out:null;
  },function(){return null});
 }


 function norm(p){p=pathOf(p)||p||'';if(p.charAt(p.length-1)!=='/')p+='/';return p}
 /* ---------- the cart: only real accessories ----------
    Under a product in the cart only things made for it or used up by it are offered (the Flipper Zero's Wi-Fi devboard,
    the thermal printer's paper rolls) - never other products of the same kind; a product without accessories offers
    nothing there. An accessory is a related product (Shoptet) of the shop's "Příslušenství" category, or any product
    of that category named after the product ("Flipper Zero …" for the Flipper Zero), so a new microSD or case named so
    shows up without a change here. (The product page keeps its wider "Doporučujeme přidat k nákupu" choice above.) */
 var ACC_CAT=/^p[řr][íi]slu[šs]enstv[íi]/i;
 function lower(s){return String(s||'').toLowerCase().replace(/\s+/g,' ').trim()}
 /* the product's own name for matching: its first two words ("Flipper Zero", "X18 kapesní") */
 function key(name){var w=lower(name).replace(/[–—,(].*$/,'').split(' ').filter(Boolean);return w.length>=2?w.slice(0,2).join(' '):''}
 function accessories(at,exclude,n){
  n=n||3;
  var live=window.oklaLiveCatalog;
  if(!live||!live.ready)return Promise.resolve(null);
  return Promise.all([live.ready,related(at)]).then(function(r){
   var mine=r[1]||[];
   var cat=window.OKLA_V86_CATALOG||{},byPath={},me=null;
   Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.url)return;var u=norm(p.url);byPath[u]=p;if(u===at)me=p});
   var usable=function(p){return p&&p.live&&p.pid&&p.prc&&p.price&&p.available!==false};
   var out=[],seen={};seen[at]=1;(exclude||[]).forEach(function(u){seen[u]=1});
   function add(u){
    var p=byPath[u];if(out.length>=n||seen[u]||!usable(p))return;seen[u]=1;
    var note=String(p.shortDescription||'').replace(/\s+/g,' ').trim();if(note.length>90)note=note.slice(0,87).replace(/\s+\S*$/,'')+'…';
    out.push({pid:p.pid,prc:p.prc,name:p.name,note:note,price:p.price,href:u,img:p.image});
   }
   mine.map(norm).forEach(function(u){var p=byPath[u];if(p&&ACC_CAT.test(p.defaultCategory||''))add(u)});
   var k=me&&key(me.name);
   if(k)Object.keys(byPath).forEach(function(u){var p=byPath[u];if(p&&ACC_CAT.test(p.defaultCategory||'')&&lower(p.name).indexOf(k)===0)add(u)});
   return out.length?out:null;
  },function(){return null});
 }

 window.oklaAddons={
  /* the product page: its hand-picked companions, then its category, then small things in stock */
  pick:function(path,exclude,n){var at=norm(path);return related(at).then(function(list){return current(list.map(norm),at,(exclude||[]).map(norm),n||3)})},
  related:related,
  /* the cart: only real accessories */
  accessories:function(path,exclude,n){return accessories(norm(path),(exclude||[]).map(norm),n||3)},
  /* for the other offers (okla_cart_modal.js): a product's topic and whether one product fits with another */
  topic:topicOf,fits:fits
 };
})();
