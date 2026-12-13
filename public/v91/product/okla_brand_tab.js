/* OKLA – the product page's "Značka" tab. Shoptet fills it with the brand's text from the admin and a hand-kept list of
   links (styled inline, some pointing at old addresses, M5Stack's listing only one of six products). This replaces it
   with: the brand's logo and name, a short factual description, two or three facts and the brand's other products as
   cards read from the live product index (so a new product of the brand shows up here by itself). A brand without an
   entry below keeps the admin's first paragraph. */
(function(){
 'use strict';
 if(window.__oklaBrandTabV1)return;window.__oklaBrandTabV1=true;
 var BASE=window.__oklaAssetBase||'';
 var LOGO=function(f){return BASE+'v91/img/brands/'+f};
 /* key: the brand as Shoptet names it (lower case); match: how its products' names start */
 var B={
  'lilygo':{match:['lilygo'],logo:'lilygo-wordmark.webp',text:'LILYGO ze Šen-čenu staví vývojové desky a hotová kapesní zařízení na čipech ESP32. Desky mají často už osazený displej, LoRa rádio nebo držák baterie, takže je použijete hned bez pájení. Zařízení T-Deck a T-Embed jsou oblíbená v komunitě Meshtastic a mezi nadšenci do otevřeného firmwaru.',facts:[['Sídlo','Šen-čen, Čína'],['Zaměření','desky ESP32, LoRa, kapesní počítače'],['Programování','Arduino, ESP-IDF, MicroPython']]},
  'flipper devices':{match:['flipper'],logo:'flipper.svg',text:'Flipper Devices stojí za Flipper Zero, kapesním multitoolem pro práci s rádiem, NFC, RFID a infračerveným ovládáním. Projekt začal v roce 2020 kampaní na Kickstarteru. Firmware i dokumentace jsou otevřené, a tak kolem zařízení vyrostla velká komunita aplikací. Novinkou je Flipper ONE pro sítě a Linux.',facts:[['Od roku','2020'],['Zaměření','Flipper Zero, Flipper ONE a originální příslušenství'],['Software','otevřený firmware, aplikace qFlipper a Flipper Mobile']]},
  'aneng':{match:['aneng'],logo:'aneng.svg',text:'ANENG je značka cenově dostupných měřicích přístrojů pro elektrikáře, servisní techniky i kutily. Vyrábí digitální multimetry, kapesní osciloskopy, LCR pinzety, laserové dálkoměry a infračervené teploměry. Přístroje jsou známé dobrým poměrem výbavy a ceny.',facts:[['Původ','Čína'],['Zaměření','multimetry, osciloskopy, dálkoměry, teploměry']]},
  'benetech':{match:['benetech'],logo:'benetech.png',text:'Benetech vyrábí ruční měřicí techniku řady GM pro stavebnictví, údržbu a kontrolu prostředí. Do nabídky patří vlhkoměry dřeva a zdiva, anemometry, hlukoměry, luxmetry a tloušťkoměry laku. Přístroje mají podsvícené displeje a ukládání naměřených hodnot.',facts:[['Původ','Šen-čen, Čína'],['Řada','GM'],['Zaměření','vlhkost, vzduch, hluk, světlo, lak']]},
  'm5stack':{match:['m5stack'],logo:'m5stack.svg',text:'M5Stack ze Šen-čenu vyrábí modulární vývojové platformy s čipy ESP32. Ovladače se skládají s moduly a senzory jako stavebnice, takže prototyp vznikne bez pájení. Programovat je můžete v Arduinu, MicroPythonu nebo v grafickém prostředí UIFlow.',facts:[['Od roku','2016'],['Sídlo','Šen-čen, Čína'],['Programování','Arduino, MicroPython, UIFlow']]},
  'fnirsi':{match:['fnirsi'],text:'FNIRSI ze Šen-čenu vyrábí kompaktní měřicí přístroje pro elektroniku: kapesní osciloskopy, testery součástek, USB testery nabíjení a vlhkoměry. Přístroje mají barevné displeje a některé se připojí k počítači nebo telefonu.',facts:[['Sídlo','Šen-čen, Čína'],['Zaměření','osciloskopy, testery, USB měření']]},
  'wintact':{match:['wintact'],logo:'wintact.jpg',text:'Wintact je značka ručních měřicích přístrojů pro vzduchotechniku a kontrolu prostředí. Lopatkové anemometry změří rychlost a průtok vzduchu i jeho teplotu, model WT87B navíc posílá data přes Bluetooth do telefonu.',facts:[['Původ','Čína'],['Zaměření','anemometry, měření prostředí']]},
  'tasi':{match:['tasi'],logo:'tasi.png',text:'TASI vyrábí měřicí přístroje pro elektroinstalace a kontrolu prostředí: hlukoměry, multimetry, teploměry a testery. Hlukoměr TA650A měří hladinu zvuku 30 až 130 dBA s rychlou i pomalou odezvou.',facts:[['Původ','Čína'],['Zaměření','hluk, elektro, teplota']]},
  'habotest':{match:['habotest'],logo:'habotest.svg',text:'HABOTEST vyrábí ruční měřicí přístroje pro dílnu i stavbu: multimetry, testery a vlhkoměry. Hrotový vlhkoměr HT67 změří vlhkost dřeva i stavebních materiálů.',facts:[['Původ','Čína'],['Zaměření','vlhkoměry, multimetry, testery']]},
  'yesido':{match:['yesido'],logo:'yesido.png',text:'YESIDO vyrábí příslušenství k telefonům: kabely, nabíječky a obrazové adaptéry. Bezdrátový HDMI adaptér TV15 přenese obraz z telefonu na televizi nebo projektor.',facts:[['Zaměření','příslušenství k telefonům, adaptéry']]},
  'lafvin':{match:['lafvin'],logo:'lafvin.png',text:'LAFVIN připravuje výukové sady pro Arduino, ESP32 a Raspberry Pi. Každá sada obsahuje desku, součástky a návody s ukázkovým kódem, takže první projekty zvládnete i bez zkušeností.',facts:[['Zaměření','startovací a výukové sady']]},
  'waveshare':{match:['waveshare'],logo:'waveshare.png',text:'Waveshare ze Šen-čenu vyrábí vývojové desky, displeje a moduly pro embedded projekty a Raspberry Pi. Ke každému produktu vede podrobnou wiki s dokumentací, schématy a ukázkami kódu.',facts:[['Sídlo','Šen-čen, Čína'],['Zaměření','displeje, desky ESP32, moduly'],['Dokumentace','wiki ke každému produktu']]},
  'onten':{match:['onten'],text:'ONTEN vyrábí USB huby, adaptéry a dokovací stanice pro notebooky a stolní počítače. Hub OTN-8108 rozšíří jeden port USB na sedm portů USB 3.0 v hliníkovém těle.',facts:[['Zaměření','USB huby, adaptéry, dokovací stanice']]},
  'kingbolen':{match:['kingbolen'],text:'KINGBOLEN vyrábí diagnostické nástroje pro automobily, od Bluetooth adaptérů OBD2 ovládaných z telefonu po profesionální diagnostiky. Ediag přečte a vymaže chybové kódy a ukáže živá data motoru v aplikaci.',facts:[['Zaměření','autodiagnostika OBD2']]},
  'mestek':{match:['mestek'],text:'MESTEK je značka ručních měřicích přístrojů: multimetrů, anemometrů, teploměrů a detektorů. Kapesní anemometr AM10 změří rychlost větru a teplotu vzduchu.',facts:[['Zaměření','ruční měřicí přístroje']]},
  'qst express':{match:['qst'],text:'QST EXPRESS je značka dílenských měřidel. Digitální posuvné měřítko měří vnější i vnitřní rozměry a hloubku do 150 mm a mezi milimetry a palci přepne jedním tlačítkem.',facts:[['Zaměření','dílenská měřidla']]}
 };
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function price(n){return n==null||isNaN(n)?'':Math.round(n).toLocaleString('cs-CZ').replace(/ /g,' ')+' Kč'}
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 function own(brand,info){
  var cat=window.OKLA_V86_CATALOG||{},here=location.pathname,out=[],seen={};
  var m=(info&&info.match)||[brand.toLowerCase().split(' ')[0]];
  Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.live||!p.url||!p.name)return;var n=p.name.toLowerCase();
   if(!m.some(function(x){return n.indexOf(x)===0}))return;var u=path(p.url);if(u===here||seen[u])return;seen[u]=1;out.push(p)});
  out.sort(function(a,b){return (b.available?1:0)-(a.available?1:0)||(b.price||0)-(a.price||0)});
  return out;
 }
 function card(p){
  return '<a class="okla-brand__card" href="'+esc(path(p.url))+'"><span class="okla-brand__pic">'+(p.image?'<img src="'+esc(p.image)+'" alt="" loading="lazy">':'')+'</span>'+
   '<span class="okla-brand__name">'+esc(p.name)+'</span><span class="okla-brand__row"><strong>'+price(p.price)+'</strong>'+(p.available===false?'<em class="is-out">Připravujeme</em>':'<em>Skladem</em>')+'</span></a>';
 }
 function oklaBrandUrl(b){var a=document.querySelector('a[href*="/znacka/"]');if(a){var m=(a.getAttribute('href')||'').match(/\/znacka\/[^/?#]+\//);if(m)return m[0]}return '/znacka/'+String(b).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'/'}
 function build(pane,brand){
  var burl=oklaBrandUrl(brand);
  var info=B[brand.toLowerCase()];
  var adminP=pane.querySelector('p');var adminText=adminP?adminP.textContent.trim():'';
  var adminLinks=[].slice.call(pane.querySelectorAll('li a[href]')).map(function(a){return {name:a.textContent.trim(),url:a.getAttribute('href')}});
  var text=(info&&info.text)||adminText;
  var h='<div class="okla-brand"><div class="okla-brand__head">'+
   (info&&info.logo?'<span class="okla-brand__logo"><img src="'+LOGO(info.logo)+'" alt="'+esc(brand)+'"></span>':'<span class="okla-brand__logo okla-brand__logo--word">'+esc(brand)+'</span>')+
   '<div><span class="okla-brand__kicker">O značce</span><h2>'+esc(brand)+'</h2></div></div>'+
   '<div class="okla-brand__body"><p class="okla-brand__text">'+esc(text)+'</p>'+
   '<dl class="okla-brand__facts">'+((info&&info.facts)||[]).map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>'}).join('')+'<div class="okla-brand__count"><dt>V nabídce Okla.cz</dt><dd data-okla-brand-count>…</dd></div></dl></div>'+
   '<div class="okla-brand__more" hidden><h3>Další produkty '+esc(brand)+'</h3><div class="okla-brand__grid"></div>'+
   '<a class="okla-brand__all" href="'+burl+'">Vše od '+esc(brand)+'</a></div></div>';
  pane.innerHTML=h;
  var fill=function(){
   var list=own(brand,info),more=pane.querySelector('.okla-brand__more'),grid=pane.querySelector('.okla-brand__grid'),cnt=pane.querySelector('[data-okla-brand-count]');
   if(!list.length&&adminLinks.length){grid.innerHTML=adminLinks.filter(function(l){return path(l.url)!==location.pathname}).map(function(l){return '<a class="okla-brand__card okla-brand__card--text" href="'+esc(l.url)+'"><span class="okla-brand__name">'+esc(l.name)+'</span></a>'}).join('');
    more.hidden=!grid.children.length;if(cnt)cnt.textContent=adminLinks.length+' '+(adminLinks.length===1?'produkt':adminLinks.length<5?'produkty':'produktů');return}
   var n=list.length+1;if(cnt)cnt.textContent=n+' '+(n===1?'produkt':n<5?'produkty':'produktů');
   /* whole rows only: 4 or 8 cards on a computer (fewer than 4 stretch over the row), an even number on a phone */
   var phone=window.matchMedia&&matchMedia('(max-width:991px)').matches,k=list.length;
   if(phone){k=Math.min(k,6);if(k>1&&k%2)k--}else{k=k>=8?8:k>=4?4:k}
   grid.style.setProperty('--n',phone?2:Math.min(4,k));
   grid.innerHTML=list.slice(0,k).map(card).join('');more.hidden=!list.length;
  };
  fill();
  var live=window.oklaLiveCatalog;if(live&&live.ready)live.ready.then(fill,function(){});
  document.addEventListener('okla:catalog-updated',fill);
 }
 /* Shoptet's brand pages are switched off (/znacka/... answers 404), yet the product page still links to them
    ("Značka: X" under the rating): those links lead to the brand's products in the search instead */
 function fixBrandLinks(){
  [].slice.call(document.querySelectorAll('a[href^="/znacka/"],a[href*="okla.cz/znacka/"]')).forEach(function(a){
   var n=(a.textContent||'').replace(/^\s*Značka:\s*/i,'').trim()||decodeURIComponent((a.getAttribute('href').split('/znacka/')[1]||'').replace(/\/.*$/,'').replace(/-/g,' '));
   /* brand pages are on now: the native /znacka/ link stays */ void n;
  });
 }
 function run(){
  fixBrandLinks();
  var pane=document.getElementById('manufacturerDescription');if(!pane||pane.getAttribute('data-okla-brand'))return !!pane;
  var nameEl=document.querySelector('[data-testid="tabBrand"] .tab-manufacturer-name, .tab-manufacturer-name');
  var brand=nameEl?nameEl.textContent.trim():'';if(!brand)return true;
  pane.setAttribute('data-okla-brand','1');
  try{build(pane,brand)}catch(e){}
  return true;
 }
 if(!run()){document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run)}
})();
