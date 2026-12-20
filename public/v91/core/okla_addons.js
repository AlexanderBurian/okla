/* Okla – the companion products ("Doporučujeme přidat k nákupu"): the hand-picked pairings (MAP) and the filling-up
   from the shop's live index, shared by the product page's add-on tiles (okla_cross_sell.js) and the cart's offers
   under each product (okla_cart_island.js).
   window.oklaAddons.accessories(path, exclude, n) -> the same for the cart, but only the product's real accessories.
   window.oklaAddons.pick(path, exclude, n) -> Promise of up to n products to offer with the product at path (its
   hand-picked companions first, then products of its category, then the cheapest in stock from the others), leaving out
   the paths in exclude; only products that go straight to the cart (pid + priceId, in stock). null when none. */
(function(){
 'use strict';
 if(window.oklaAddons)return;
 var IMG='https://cdn.myshoptet.com/usr/www.okla.cz/user/shop/related/';
 function P(f,ts){return IMG+f+'?ff=1&x=100&y=100&q=85&ts='+ts+'&sg=8dda0505'}

 /* Companion products (pid/priceId/price/image from the live product pages). */
 var WAVESHARE={pid:'274',prc:'277',name:'Waveshare ESP32-C3 s displejem',note:'Malá Wi-Fi/BLE deska navíc',price:789,href:'/waveshare-esp32-c3/',img:P('274-6_waveshare-esp32-c3-s-0-71--kulatym-displejem---pohled-1.jpg','6af04775')};
 var LAFVIN={pid:'268',prc:'271',name:'LAFVIN ESP32-S3 Super Starter Kit',note:'Nepájivé pole a součástky pro vlastní projekty',price:1489,href:'/lafvin-esp32-s3-starter-kit/',img:P('268-5_lafvin-esp32-s3-wroom-super-starter-kit---pohled-1.jpg','6af04775')};
 var CARDPUTER={pid:'52',prc:'55',name:'M5Stack Cardputer ADV',note:'Programovatelný mini počítač do kapsy',price:990,href:'/m5stack-cardputer-adv/',img:P('52-3_m5stack-cardputer-adv---mini-pocitac-s-klavesnici---pohled-1.jpg','6af04774')};
 var TDISPLAY={pid:'271',prc:'274',name:'LILYGO T-Display S3 AMOLED',note:'Barevný AMOLED displej pro projekty',price:2389,href:'/lilygo-t-display-s3-amoled/',img:P('271-5_lilygo-t-display-s3-amoled---pohled-1.jpg','6af04775')};
 var MULTIMETR={pid:'175',prc:'178',name:'ANENG 616 digitální multimetr',note:'Napětí, proud a odpor při stavbě i opravách',price:589,href:'/aneng-616/',img:P('175-3_aneng-616-digitalni-multimetr-6000-counts---pohled-1.jpg','6af04772')};
 var PINZETA={pid:'169',prc:'172',name:'ANENG GN702 LCR pinzeta',note:'Rychlé měření SMD součástek',price:1089,href:'/aneng-gn702/',img:P('169_aneng-gn702-lcr-merici-pinzeta---pohled-1.jpg','6af04771')};
 var IRTEPLOMER={pid:'172',prc:'175',name:'ANENG TH06 IR teploměr',note:'Bezkontaktní měření teploty povrchu',price:589,href:'/aneng-th06/',img:P('172-2_aneng-th06-bezkontaktni-ir-teplomer---pohled-1.jpg','6af04772')};
 var SROUBOVAK={pid:'407',prc:'410',name:'QST EXPRESS posuvné měřítko 150 mm',note:'Přesné změření součástek, šroubů a dílů',price:189,href:'/posuvne-meritko-qst-express/',img:''};
 var MIKROSKOP={pid:'208',prc:'211',name:'USB digitální mikroskop 50–1000×',note:'Kontrola pájení a drobných detailů',price:589,href:'/usb-mikroskop-1000x/',img:P('208_usb-digitalni-mikroskop-50-1000---pohled-1.jpg','6af04772')};
 var KOMPRESE={pid:'392',prc:'395',name:'Kingbolen Ediag OBD2 diagnostika',note:'Chybové kódy a diagnostika auta v telefonu',price:3789,href:'/kingbolen-ediag/',img:''};
 var ENDOSKOP={pid:'181',prc:'184',name:'B313 inspekční kamera 5 m',note:'Pohled do válců a míst bez přístupu',price:1289,href:'/inspekcni-kamera-b313/',img:P('181_b313-inspekcni-kamera-se-dvema-objektivy-5-m---pohled-1.jpg','6af04772')};
 var TLOUSTKOMER={pid:'244',prc:'247',name:'Benetech GM200A tloušťkoměr laku',note:'Odhalí přelakované díly karoserie',price:489,href:'/benetech-gm200a/',img:P('244_benetech-gm200a-tloustkomer-laku---pohled-1.jpg','6af04774')};
 var VLHKOMER={pid:'256',prc:'259',name:'Benetech GM605 vlhkoměr',note:'Vlhkost dřeva a stavebních materiálů',price:389,href:'/benetech-gm605/',img:P('256_benetech-gm605---vlhkomer-dreva-a-stavebnich-materialu---predni-strana.jpg','6af04771')};
 var TERMOKAMERA={pid:'389',prc:'392',name:'ANENG TH104 IR teploměr',note:'Teplota povrchů s barevným displejem',price:489,href:'/aneng-th104/',img:''};
 var DALKOMER={pid:'166',prc:'169',name:'ANENG B60 laserový dálkoměr',note:'Rychlé zaměření místností do 60 m',price:889,href:'/aneng-b60/',img:P('166-1_aneng-b60-laserovy-dalkomer-60-m---pohled-1.jpg','6af04771')};
 var HLUKOMER={pid:'247',prc:'250',name:'Benetech GM1351 hlukoměr',note:'Hladina hluku v dB',price:389,href:'/benetech-gm1351/',img:P('247-3_benetech-gm1351-digitalni-hlukomer---pohled-1.jpg','6af04774')};
 var LUXMETR={pid:'250',prc:'253',name:'Benetech GM1010 luxmetr',note:'Intenzita osvětlení pracoviště',price:389,href:'/benetech-gm1010/',img:P('250_benetech-gm1010---digitalni-luxmetr---predni-strana.jpg','6af04771')};
 var TESTERVODY={pid:'193',prc:'196',name:'MF-X41 tester kvality vody 4v1',note:'TDS, EC, salinita a teplota vody',price:589,href:'/tester-vody-mf-x41/',img:P('193_mf-x41-tester-kvality-vody-4v1---pohled-1.jpg','6af04771')};
 var PHMETR={pid:'202',prc:'205',name:'PH-04L digitální pH metr',note:'Kyselost vody, bazénu i akvária',price:290,href:'/ph-metr-ph-04l/',img:P('202_ph-04l-digitalni-ph-metr---pohled-1.jpg','6af04771')};
 var SLUCHATKA={pid:'226',prc:'229',name:'A2 chytré brýle s kamerou a AI překladem',note:'Překlad a kamera přímo v brýlích',price:2089,href:'/chytre-bryle-a2/',img:''};
 var DIKTAFON={pid:'205',prc:'208',name:'X18 kapesní termotiskárna',note:'Tisk poznámek a štítků z telefonu',price:389,href:'/termotiskarna-x18/',img:''};
 var BRYLE={pid:'238',prc:'241',name:'F62 překladové chytré brýle',note:'Hudba, hovory a překlad v brýlích',price:589,href:'/chytre-bryle-f62/',img:P('238_f62-prekladove-chytre-bryle---cerne---pohled-1.jpg','6af04772')};

 /* Only pairings that make sense together: electronics bench, car check-up,
    building diagnostics, workplace measurement, water quality, travel/AI. */
 var MAP={
  '/lilygo-t-embed-cc1101/':[LAFVIN,WAVESHARE,TDISPLAY],
  '/lilygo-t-deck-plus/':[CARDPUTER,TDISPLAY,WAVESHARE],
  '/m5stack-cardputer-adv/':[LAFVIN,WAVESHARE,TDISPLAY],
  '/lafvin-esp32-s3-starter-kit/':[MULTIMETR,TDISPLAY,WAVESHARE],
  '/lilygo-t-display-s3-amoled/':[LAFVIN,MULTIMETR,WAVESHARE],
  '/waveshare-esp32-c3/':[LAFVIN,TDISPLAY,MULTIMETR],
  '/aneng-616/':[PINZETA,IRTEPLOMER,SROUBOVAK],
  '/aneng-gn702/':[MULTIMETR,MIKROSKOP,SROUBOVAK],
  '/aneng-aos03/':[PINZETA,MIKROSKOP,SROUBOVAK],
  '/usb-mikroskop-1000x/':[PINZETA,SROUBOVAK,MULTIMETR],
  '/inspekcni-kamera-b313/':[KOMPRESE,TLOUSTKOMER,IRTEPLOMER],
  '/endoskop-p80/':[KOMPRESE,TLOUSTKOMER,IRTEPLOMER],
  '/endoskop-f220/':[KOMPRESE,TLOUSTKOMER,IRTEPLOMER],
  '/endoskop-nk-5001-pro/':[KOMPRESE,TLOUSTKOMER,IRTEPLOMER],
  '/benetech-gm200a/':[ENDOSKOP,KOMPRESE,MULTIMETR],
  '/benetech-gm620/':[TERMOKAMERA,IRTEPLOMER,DALKOMER],
  '/benetech-gm1351/':[LUXMETR,IRTEPLOMER],
  '/tasi-ta650a/':[LUXMETR,IRTEPLOMER],
  '/benetech-gm1010/':[HLUKOMER,IRTEPLOMER],
  '/tester-vody-mf-x41/':[PHMETR,IRTEPLOMER],
  '/ph-metr-ph-04l/':[TESTERVODY,IRTEPLOMER],
  '/chytre-bryle-a2/':[BRYLE],
  '/chytre-bryle-f62/':[SLUCHATKA]
 };
 function pathOf(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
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
  ['maker',/lilygo|m5stack|waveshare|esp32|lafvin|cardputer|fabgl|v[yý]vojov|multitool/]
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
   (list||[]).forEach(function(it){
    var p=byPath[it.href];if(!usable(p)||seen[it.href])return;seen[it.href]=1;
    out.push({pid:p.pid,prc:p.prc,name:it.name,note:it.note,price:p.price,href:it.href,img:p.image||it.img});
   });
   /* then the product's real accessories, then products of the same kind of use (topic), then of a related one -
      never just anything: a USB hub offers no thermal printer, the Flipper Zero no thermal paper. Fewer than n is
      fine; nothing fitting gives nothing. Within one step the cheaper products first (things worth adding). */
   function note(p){var t=String(p.shortDescription||'').replace(/\s+/g,' ').trim();if(t.length>60)t=t.slice(0,57).replace(/\s+\S*$/,'')+'…';return t||p.defaultCategory||''}
   function take(u){var p=byPath[u];if(out.length>=n||seen[u]||!usable(p))return;seen[u]=1;out.push({pid:p.pid,prc:p.prc,name:p.name,note:note(p),price:p.price,href:u,img:p.image})}
   (ACCESSORIES[at]||[]).forEach(take);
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
    nothing there. ACCESSORIES is the hand-made list (a product's address -> its accessories' addresses); besides it,
    any product of the shop's "Příslušenství" category named after the product ("Flipper Zero …" for the Flipper Zero)
    counts too, so a new microSD or case named so shows up without a change here. (The product page keeps its wider
    "Doporučujeme přidat k nákupu" choice above.) */
 var ACCESSORIES={
  '/flipper-zero-multitool/':['/flipper-zero-wi-fi-devboard/'],
  '/termotiskarna-x18/':['/samolepici-termopapir-57x25/','/termopapir-57x25/']
 };
 var ACC_CAT=/^p[řr][íi]slu[šs]enstv[íi]/i;
 function lower(s){return String(s||'').toLowerCase().replace(/\s+/g,' ').trim()}
 /* the product's own name for matching: its first two words ("Flipper Zero", "X18 kapesní") */
 function key(name){var w=lower(name).replace(/[–—,(].*$/,'').split(' ').filter(Boolean);return w.length>=2?w.slice(0,2).join(' '):''}
 function accessories(at,exclude,n){
  n=n||3;
  var live=window.oklaLiveCatalog;
  if(!live||!live.ready)return Promise.resolve(null);
  return live.ready.then(function(){
   var cat=window.OKLA_V86_CATALOG||{},byPath={},me=null;
   Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.url)return;var u=norm(p.url);byPath[u]=p;if(u===at)me=p});
   var usable=function(p){return p&&p.live&&p.pid&&p.prc&&p.price&&p.available!==false};
   var out=[],seen={};seen[at]=1;(exclude||[]).forEach(function(u){seen[u]=1});
   function add(u){
    var p=byPath[u];if(out.length>=n||seen[u]||!usable(p))return;seen[u]=1;
    var note=String(p.shortDescription||'').replace(/\s+/g,' ').trim();if(note.length>90)note=note.slice(0,87).replace(/\s+\S*$/,'')+'…';
    out.push({pid:p.pid,prc:p.prc,name:p.name,note:note,price:p.price,href:u,img:p.image});
   }
   (ACCESSORIES[at]||[]).forEach(add);
   var k=me&&key(me.name);
   if(k)Object.keys(byPath).forEach(function(u){var p=byPath[u];if(p&&ACC_CAT.test(p.defaultCategory||'')&&lower(p.name).indexOf(k)===0)add(u)});
   return out.length?out:null;
  },function(){return null});
 }

 window.oklaAddons={
  /* the product page: its hand-picked companions, then its category, then small things in stock */
  pick:function(path,exclude,n){var at=norm(path);return current(MAP[at]||[],at,(exclude||[]).map(norm),n||3)},
  /* the cart: only real accessories */
  accessories:function(path,exclude,n){return accessories(norm(path),(exclude||[]).map(norm),n||3)},
  /* for the other offers (okla_cart_modal.js): a product's topic and whether one product fits with another */
  topic:topicOf,fits:fits
 };
})();
