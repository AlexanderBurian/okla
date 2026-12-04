/* OKLA – /prodejni-sit/ "Výdejní místa a boxy": the pickup network page (takes over the empty CMS page).
   - a short head with three check lines (the number of Zásilkovna places and the delivery price come live from the shop);
   - a finder: carrier (Zásilkovna, One by Allegro, DPD Pickup) and country (CZ, SK, HU, PL) on the left, the list of places
     and the map on the right. Zásilkovna in Czechia is drawn by Okla itself from the shop's own pickup point service
     (/action/LogisticsPickupPoint/..., the same data as the checkout's picker): MapLibre over Shoptet's map tiles, places
     in clusters, the nearest places in the list, search by town / street / place. DPD Pickup (One Boxes by Allegro are part
     of the DPD Pickup network in Czechia) links to DPD's official map (it stays blank when framed); Zásilkovna abroad
     links to Packeta's official map,
     because the shop's Zásilkovna delivery covers Czechia only;
   - three cards about the carriers.
   Loaded only on /prodejni-sit/ (the loader is at the end of core/okla_header_panels.js). */
(function(){
 'use strict';
 if(window.__oklaPickupNetV1)return;
 if(!/^\/prodejni-sit\/?$/.test(location.pathname))return;
 window.__oklaPickupNetV1=true;

 var API='/action/LogisticsPickupPoint/';
 var METHOD=70;                 /* the shop's "Zásilkovna výdejní místa a boxy" delivery */
 var ML='https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/';
 var STYLE='https://maps.myshoptet.com/styles/OSM%20OpenMapTiles/style.json';
 var DPD_MAP='https://pickup.dpd.cz/';
 var PACKETA={cz:'https://www.zasilkovna.cz/pobocky',sk:'https://www.packeta.sk/pobocky',hu:'https://www.packeta.hu/atvevohelyek',pl:'https://www.packeta.pl/oddzialy'};
 /* delivery price shown on the cards for the carriers the checkout does not offer yet (null = "připravujeme") */
 var PRICE={one:null,dpd:null};
 var CZ={center:[15.47,49.82],zoom:6.2};

 var T={
  cs:{h1:'Výdejní místa a boxy',lead:'Objednávku si vyzvednete tam, kde se vám to hodí – cestou z práce, při nákupu nebo kdykoli v Z-BOXu.',
   c1n:function(n){return 'Vyzvedněte si objednávku na jednom z <b>více než '+n+' míst Zásilkovny</b> v Česku.'},
   c1:'Vyzvedněte si objednávku na <b>výdejním místě nebo v Z-BOXu Zásilkovny</b> v Česku.',
   c2free:'<b>Doprava na výdejní místo Zásilkovny je zdarma.</b>',c2p:function(p){return 'Doprava na výdejní místo Zásilkovny za <b>'+p+'</b>.'},
   c3:'Na mapě najdete také místa <b>One by Allegro</b> a <b>DPD Pickup</b> v Česku, na Slovensku, v Maďarsku a v Polsku.',
   search:'Vyhledat adresu nebo místo…',carrier:'Přepravce',country:'Země',list:'Seznam míst',
   cn:{cz:'Česko',sk:'Slovensko',hu:'Maďarsko',pl:'Polsko'},cin:{cz:'v Česku',sk:'na Slovensku',hu:'v Maďarsku',pl:'v Polsku'},
   box:'Z-BOX',point:'Výdejní místo',off:'Dočasně mimo provoz',free:'Zdarma',loading:'Načítám místa…',none:'Tady jsme žádné místo nenašli.',
   err:'Místa se nepodařilo načíst. Zkuste to prosím znovu.',places:'Místa',towns:'Obce a adresy',
   dpdNote:'Oficiální mapa DPD Pickup: pobočky i samoobslužné boxy. Zemi vyberete přímo v mapě.',
   oneNote:'One Boxy od Allegra jsou v Česku součástí sítě DPD Pickup – na mapě je najdete mezi samoobslužnými boxy.',
   abroadT:function(c){return 'Zásilkovna '+c},abroad:'Výdejní místa a Z-BOXy Zásilkovny v této zemi najdete na oficiální mapě Packeta.',open:'Otevřít mapu Zásilkovny',openDpd:'Otevřít mapu DPD Pickup',
   know:'Poznejte naše výdejní místa',price:'Cena za doručení',soon:'připravujeme',show:'Zobrazit na mapě',
   zas:['Obsluhovaná výdejní místa i Z-BOXy','Sledování zásilky','Vyzvednutí s kódem z SMS nebo z aplikace'],
   one:['Samoobslužné One Boxy','Součást sítě DPD Pickup v Česku','Sledování zásilky'],
   dpd:['Pobočky DPD Pickup i samoobslužné boxy','Česko, Slovensko, Maďarsko a Polsko','Sledování zásilky']},
  sk:{h1:'Výdajné miesta a boxy',lead:'Objednávku si vyzdvihnete tam, kde sa vám to hodí – cestou z práce, pri nákupe alebo kedykoľvek v Z-BOXe.',
   c1n:function(n){return 'Vyzdvihnite si objednávku na jednom z <b>viac ako '+n+' miest Zásielkovne</b> v Česku.'},
   c1:'Vyzdvihnite si objednávku na <b>výdajnom mieste alebo v Z-BOXe Zásielkovne</b> v Česku.',
   c2free:'<b>Doprava na výdajné miesto Zásielkovne je zadarmo.</b>',c2p:function(p){return 'Doprava na výdajné miesto Zásielkovne za <b>'+p+'</b>.'},
   c3:'Na mape nájdete aj miesta <b>One by Allegro</b> a <b>DPD Pickup</b> v Česku, na Slovensku, v Maďarsku a v Poľsku.',
   search:'Vyhľadať adresu alebo miesto…',carrier:'Prepravca',country:'Krajina',list:'Zoznam miest',
   cn:{cz:'Česko',sk:'Slovensko',hu:'Maďarsko',pl:'Poľsko'},cin:{cz:'v Česku',sk:'na Slovensku',hu:'v Maďarsku',pl:'v Poľsku'},
   box:'Z-BOX',point:'Výdajné miesto',off:'Dočasne mimo prevádzky',free:'Zadarmo',loading:'Načítavam miesta…',none:'Tu sme žiadne miesto nenašli.',
   err:'Miesta sa nepodarilo načítať. Skúste to prosím znova.',places:'Miesta',towns:'Obce a adresy',
   dpdNote:'Oficiálna mapa DPD Pickup: pobočky aj samoobslužné boxy. Krajinu vyberiete priamo v mape.',
   oneNote:'One Boxy od Allegra sú v Česku súčasťou siete DPD Pickup – na mape ich nájdete medzi samoobslužnými boxmi.',
   abroadT:function(c){return 'Zásielkovňa '+c},abroad:'Výdajné miesta a Z-BOXy Zásielkovne v tejto krajine nájdete na oficiálnej mape Packeta.',open:'Otvoriť mapu Zásielkovne',openDpd:'Otvoriť mapu DPD Pickup',
   know:'Spoznajte naše výdajné miesta',price:'Cena za doručenie',soon:'pripravujeme',show:'Zobraziť na mape',
   zas:['Obsluhované výdajné miesta aj Z-BOXy','Sledovanie zásielky','Vyzdvihnutie s kódom z SMS alebo z aplikácie'],
   one:['Samoobslužné One Boxy','Súčasť siete DPD Pickup v Česku','Sledovanie zásielky'],
   dpd:['Pobočky DPD Pickup aj samoobslužné boxy','Česko, Slovensko, Maďarsko a Poľsko','Sledovanie zásielky']},
  en:{h1:'Pickup points and lockers',lead:'Collect your order where it suits you – on your way from work, while shopping or any time from a Z-BOX.',
   c1n:function(n){return 'Collect your order at one of <b>more than '+n+' Zásilkovna places</b> in Czechia.'},
   c1:'Collect your order at a <b>Zásilkovna pickup point or Z-BOX</b> in Czechia.',
   c2free:'<b>Delivery to a Zásilkovna pickup point is free.</b>',c2p:function(p){return 'Delivery to a Zásilkovna pickup point for <b>'+p+'</b>.'},
   c3:'The map also shows <b>One by Allegro</b> and <b>DPD Pickup</b> places in Czechia, Slovakia, Hungary and Poland.',
   search:'Search an address or place…',carrier:'Carrier',country:'Country',list:'Places',
   cn:{cz:'Czechia',sk:'Slovakia',hu:'Hungary',pl:'Poland'},cin:{cz:'in Czechia',sk:'in Slovakia',hu:'in Hungary',pl:'in Poland'},
   box:'Z-BOX',point:'Pickup point',off:'Temporarily closed',free:'Free',loading:'Loading places…',none:'No place found here.',
   err:'The places could not be loaded. Please try again.',places:'Places',towns:'Towns and addresses',
   dpdNote:'The official DPD Pickup map: shops and self-service lockers. Choose the country in the map itself.',
   oneNote:'One Boxes by Allegro are part of the DPD Pickup network in Czechia – find them on the map among the self-service lockers.',
   abroadT:function(c){return 'Zásilkovna in '+c},abroad:'Zásilkovna pickup points and Z-BOXes in this country are on the official Packeta map.',open:'Open the Zásilkovna map',openDpd:'Open the DPD Pickup map',
   know:'Get to know our pickup places',price:'Delivery price',soon:'coming soon',show:'Show on the map',
   zas:['Staffed pickup points and Z-BOXes','Parcel tracking','Pick up with the code from the SMS or the app'],
   one:['Self-service One Boxes','Part of the DPD Pickup network in Czechia','Parcel tracking'],
   dpd:['DPD Pickup shops and self-service lockers','Czechia, Slovakia, Hungary and Poland','Parcel tracking']},
  hu:{h1:'Átvételi pontok és csomagautomaták',lead:'Ott veheti át a rendelését, ahol Önnek kényelmes – munkából hazafelé, vásárlás közben vagy bármikor egy Z-BOX-ból.',
   c1n:function(n){return 'Vegye át rendelését a <b>több mint '+n+' Zásilkovna-pont</b> egyikén Csehországban.'},
   c1:'Vegye át rendelését egy <b>Zásilkovna átvételi ponton vagy Z-BOX-ban</b> Csehországban.',
   c2free:'<b>A szállítás Zásilkovna átvételi pontra ingyenes.</b>',c2p:function(p){return 'Szállítás Zásilkovna átvételi pontra <b>'+p+'</b>.'},
   c3:'A térképen a <b>One by Allegro</b> és a <b>DPD Pickup</b> pontjai is megtalálhatók Csehországban, Szlovákiában, Magyarországon és Lengyelországban.',
   search:'Cím vagy hely keresése…',carrier:'Futárszolgálat',country:'Ország',list:'Helyek listája',
   cn:{cz:'Csehország',sk:'Szlovákia',hu:'Magyarország',pl:'Lengyelország'},cin:{cz:'Csehországban',sk:'Szlovákiában',hu:'Magyarországon',pl:'Lengyelországban'},
   box:'Z-BOX',point:'Átvételi pont',off:'Átmenetileg zárva',free:'Ingyenes',loading:'Helyek betöltése…',none:'Itt nem találtunk helyet.',
   err:'A helyeket nem sikerült betölteni. Kérjük, próbálja újra.',places:'Helyek',towns:'Települések és címek',
   dpdNote:'A DPD Pickup hivatalos térképe: üzletek és csomagautomaták. Az országot magán a térképen választhatja ki.',
   oneNote:'Az Allegro One Boxai Csehországban a DPD Pickup hálózat részei – a térképen a csomagautomaták között találja őket.',
   abroadT:function(c){return 'Zásilkovna – '+c},abroad:'Az ország Zásilkovna (Packeta) átvételi pontjai és Z-BOX-ai a Packeta hivatalos térképén találhatók.',open:'A Packeta térkép megnyitása',openDpd:'A DPD Pickup térkép megnyitása',
   know:'Ismerje meg átvételi pontjainkat',price:'Szállítási díj',soon:'hamarosan',show:'Megjelenítés a térképen',
   zas:['Személyes átvételi pontok és Z-BOX-ok','Csomagkövetés','Átvétel az SMS-ben vagy az alkalmazásban kapott kóddal'],
   one:['One Box csomagautomaták','A DPD Pickup hálózat része Csehországban','Csomagkövetés'],
   dpd:['DPD Pickup üzletek és csomagautomaták','Csehország, Szlovákia, Magyarország és Lengyelország','Csomagkövetés']}
 };
 var LANG=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';
 var X=T[LANG]||T.cs;

 var IC={
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  box:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="7" width="34" height="34" rx="4"/><path d="M7 18h34M7 30h34M24 7v34"/><circle cx="29" cy="12.5" r="1.4"/><circle cx="29" cy="24" r="1.4"/><circle cx="29" cy="35.5" r="1.4"/></svg>',
  parcel:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5l17 8.5v21L24 43 7 34.5v-21z"/><path d="M7 13.5L24 22l17-8.5M24 22v21M15.5 9.3l17 8.5"/></svg>',
  shop:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 20v21h32V20"/><path d="M5 20l4-12h30l4 12z"/><path d="M5 20c0 3 2.5 5 5.5 5s5.5-2 5.5-5c0 3 2.5 5 5.5 5h4c3 0 5.5-2 5.5-5 0 3 2.5 5 5.5 5S43 23 43 20"/><path d="M19 41V31h10v10"/></svg>',
  ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
 };
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
 function getJSON(u){return fetch(u,{credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(r){if(!r.ok)throw new Error('http');return r.json()}).then(function(j){if(!j||j.code!==200||!j.payload)throw new Error('payload');return j.payload})}
 function addr(p){return [p.address,[p.zipCode,p.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')}
 function round100(n){return n>=1000?(Math.floor(n/100)*100).toLocaleString(LANG==='en'?'en-GB':LANG==='hu'?'hu-HU':'cs-CZ'):String(n)}

 /* ---------- the page ---------- */
 var state={carrier:'zas',country:'cz'};
 var root=el('section','okpn');root.setAttribute('aria-labelledby','okpn-h1');
 root.innerHTML=
  '<header class="okpn-head">'+
   '<h1 id="okpn-h1">'+esc(X.h1)+'</h1>'+
   '<p class="okpn-lead">'+esc(X.lead)+'</p>'+
   '<ul class="okpn-checks"><li data-k="c1">'+IC.check+'<span>'+X.c1+'</span></li><li data-k="c2" hidden>'+IC.check+'<span></span></li><li>'+IC.check+'<span>'+X.c3+'</span></li></ul>'+
  '</header>'+
  '<div class="okpn-finder" id="okpn-finder">'+
   '<div class="okpn-search">'+IC.search+'<input type="search" autocomplete="off" spellcheck="false" placeholder="'+esc(X.search)+'" aria-label="'+esc(X.search)+'"><div class="okpn-sugg" role="listbox" hidden></div></div>'+
   '<div class="okpn-body">'+
    '<aside class="okpn-side">'+
     '<fieldset class="okpn-carriers"><legend>'+esc(X.carrier)+'</legend>'+
      radio('zas','Zásilkovna',true)+radio('one','One by Allegro',false)+radio('dpd','DPD Pickup',false)+
     '</fieldset>'+
     '<fieldset class="okpn-countries"><legend>'+esc(X.country)+'</legend><div class="okpn-chips">'+
      ['cz','sk','hu','pl'].map(function(c){return '<button type="button" class="okpn-chip'+(c==='cz'?' is-on':'')+'" data-c="'+c+'" aria-pressed="'+(c==='cz')+'">'+esc(X.cn[c])+'</button>'}).join('')+
     '</div></fieldset>'+
     '<p class="okpn-note" hidden></p>'+
    '</aside>'+
    '<div class="okpn-main">'+
     '<div class="okpn-own">'+
      '<div class="okpn-list"><p class="okpn-list__h">'+esc(X.list)+'</p><ul class="okpn-items" aria-live="polite"></ul></div>'+
      '<div class="okpn-map" role="region" aria-label="'+esc(X.list)+'"></div>'+
     '</div>'+
     '<div class="okpn-ext" hidden></div>'+
    '</div>'+
   '</div>'+
  '</div>'+
  '<div class="okpn-know"><h2>'+esc(X.know)+'</h2><div class="okpn-cards">'+
   card('zas','Zásilkovna',IC.parcel,X.zas)+card('one','One by Allegro',IC.box,X.one)+card('dpd','DPD Pickup',IC.shop,X.dpd)+
  '</div></div>';

 function radio(k,name,on){return '<label class="okpn-radio okpn-radio--'+k+'"><input type="radio" name="okpn-carrier" value="'+k+'"'+(on?' checked':'')+'><span class="okpn-radio__dot"></span><span class="okpn-radio__name">'+esc(name)+'</span></label>'}
 function card(k,name,icon,bul){
  var pr=k==='zas'?'<span class="okpn-card__price" data-live="zas">…</span>':(PRICE[k]?'<span class="okpn-card__price">'+esc(PRICE[k])+'</span>':'<span class="okpn-card__price okpn-card__price--soon">'+esc(X.soon)+'</span>');
  return '<article class="okpn-card okpn-card--'+k+'"><div class="okpn-card__pic">'+icon+'</div><div class="okpn-card__body">'+
   '<h3><button type="button" class="okpn-card__t" data-carrier="'+k+'">'+esc(name)+IC.arrow+'</button></h3>'+
   '<ul>'+bul.map(function(b){return '<li>'+esc(b)+'</li>'}).join('')+'</ul>'+
   '<p class="okpn-card__pl"><b>'+esc(X.price)+'</b>'+pr+'</p></div></article>';
 }

 function mount(){
  if(document.querySelector('.okpn'))return true;
  var art=document.querySelector('#content article.pageArticleDetail')||document.querySelector('#content article');
  if(!art)return false;
  art.parentNode.insertBefore(root,art);art.hidden=true;art.style.display='none';
  document.documentElement.classList.add('okla-pn-page');
  wire();return true;
 }

 /* ---------- finder ---------- */
 var $=function(s){return root.querySelector(s)};
 var map=null,mapReady=false,mlLoading=null,selId=null,tileCache={},listSeq=0,priceLabel=null;
 function wire(){
  root.querySelectorAll('input[name=okpn-carrier]').forEach(function(r){r.addEventListener('change',function(){setCarrier(r.value)})});
  root.querySelectorAll('.okpn-chip').forEach(function(b){b.addEventListener('click',function(){setCountry(b.getAttribute('data-c'))})});
  root.querySelectorAll('.okpn-card__t').forEach(function(b){b.addEventListener('click',function(){
   var k=b.getAttribute('data-carrier');var r=root.querySelector('input[name=okpn-carrier][value='+k+']');if(r)r.checked=true;setCarrier(k);
   var f=$('#okpn-finder');f&&f.scrollIntoView({behavior:'smooth',block:'start'});
  })});
  wireSearch();
  render();
  loadStats();
 }
 function setCarrier(k){state.carrier=k;render()}
 function setCountry(c){state.country=c;root.querySelectorAll('.okpn-chip').forEach(function(b){var on=b.getAttribute('data-c')===c;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on)});render()}
 function render(){
  var own=state.carrier==='zas'&&state.country==='cz';
  root.classList.toggle('is-own',own);
  $('.okpn-own').hidden=!own;$('.okpn-search').hidden=!own;
  $('.okpn-countries').hidden=state.carrier!=='zas';
  var ext=$('.okpn-ext'),note=$('.okpn-note');
  note.hidden=true;
  if(own){ext.hidden=true;ext.innerHTML='';ensureMap();return}
  ext.hidden=false;
  if(state.carrier==='zas'){
   ext.className='okpn-ext okpn-ext--link';
   ext.innerHTML='<div class="okpn-abroad"><div class="okpn-abroad__ic">'+IC.parcel+'</div><h3>'+esc(X.abroadT(X.cn[state.country]))+'</h3><p>'+esc(X.abroad)+'</p>'+
    '<a class="okpn-btn" href="'+PACKETA[state.country]+'" target="_blank" rel="noopener">'+esc(X.open)+IC.ext+'</a></div>';
  }else{
   var one=state.carrier==='one';
   ext.className='okpn-ext okpn-ext--link';
   ext.innerHTML='<div class="okpn-abroad"><div class="okpn-abroad__ic">'+(one?IC.box:IC.shop)+'</div><h3>'+(one?'One by Allegro':'DPD Pickup')+'</h3><p>'+esc(one?X.oneNote:X.dpdNote)+'</p>'+
    '<a class="okpn-btn" href="'+DPD_MAP+(LANG==='en'||LANG==='hu'?'en/':'')+'" target="_blank" rel="noopener">'+esc(X.openDpd)+IC.ext+'</a></div>';
  }
 }

 /* ---------- live numbers for the head and the card ---------- */
 function loadStats(){
  getJSON(API+'index/?carrierKey=s119&quadKey=1').then(function(p){
   var n=(p.data||[]).reduce(function(a,d){return a+(d.size||(d.id?1:0))},0);
   if(n>=500){var li=root.querySelector('[data-k=c1] span');li.innerHTML=X.c1n(round100(n))}
  }).catch(function(){});
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+CZ.center[0]+'&lat='+CZ.center[1]).then(function(p){
   var pt=(p.pickupPoints||[])[0];if(!pt||!pt.priceWithTaxFormatted)return;
   priceLabel=pt.priceWithTaxFormatted;var free=/zdarma|zadarmo|free|ingyen/i.test(priceLabel);
   var li=root.querySelector('[data-k=c2]');li.querySelector('span').innerHTML=free?X.c2free:X.c2p(esc(priceLabel));li.hidden=false;
   var cp=root.querySelector('[data-live=zas]');if(cp)cp.textContent=free?X.free.toLowerCase():priceLabel;
  }).catch(function(){var cp=root.querySelector('[data-live=zas]');if(cp)cp.textContent=''});
 }

 /* ---------- map ---------- */
 function loadML(){
  if(window.maplibregl)return Promise.resolve();
  if(mlLoading)return mlLoading;
  mlLoading=new Promise(function(res,rej){
   var l=document.createElement('link');l.rel='stylesheet';l.href=ML+'maplibre-gl.css';document.head.appendChild(l);
   var s=document.createElement('script');s.src=ML+'maplibre-gl.js';s.async=true;s.onload=function(){res()};s.onerror=rej;document.head.appendChild(s);
  });
  return mlLoading;
 }
 function ensureMap(){
  if(map){setTimeout(function(){map.resize()},30);return}
  var box=$('.okpn-map');
  loadML().then(function(){
   if(map)return;
   map=new maplibregl.Map({container:box,style:STYLE,center:CZ.center,zoom:CZ.zoom,minZoom:4,maxZoom:18,attributionControl:{compact:true},cooperativeGestures:false,dragRotate:false,pitchWithRotate:false,touchPitch:false});
   map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
   map.addControl(new maplibregl.GeolocateControl({positionOptions:{enableHighAccuracy:false},trackUserLocation:false,showUserLocation:true}),'bottom-right');
   map.on('load',function(){
    map.addSource('okpn',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
    map.addLayer({id:'okpn-cl',type:'circle',source:'okpn',filter:['==',['get','k'],'c'],paint:{
     'circle-color':'#0859d8','circle-stroke-color':'#ffffff','circle-stroke-width':3,
     'circle-radius':['step',['get','n'],15,10,17,100,20,1000,24]}});
    map.addLayer({id:'okpn-cl-n',type:'symbol',source:'okpn',filter:['==',['get','k'],'c'],layout:{
     'text-field':['get','label'],'text-font':['Noto Sans Bold'],'text-size':12,'text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':'#ffffff'}});
    map.addLayer({id:'okpn-sel',type:'circle',source:'okpn',filter:['==',['get','id'],-1],paint:{'circle-radius':13,'circle-color':'rgba(8,89,216,.18)','circle-stroke-color':'#0859d8','circle-stroke-width':2}});
    map.addLayer({id:'okpn-pt',type:'circle',source:'okpn',filter:['==',['get','k'],'p'],paint:{
     'circle-radius':['interpolate',['linear'],['zoom'],12,5,16,8],
     'circle-color':['case',['!=',['get','status'],'available'],'#9aa5b4',['==',['get','type'],'box'],'#0b2540','#0859d8'],
     'circle-stroke-color':'#ffffff','circle-stroke-width':2}});
    mapReady=true;
    ['okpn-cl','okpn-pt'].forEach(function(id){
     map.on('mouseenter',id,function(){map.getCanvas().style.cursor='pointer'});
     map.on('mouseleave',id,function(){map.getCanvas().style.cursor=''});
    });
    map.on('click','okpn-cl',function(e){var f=e.features[0];map.easeTo({center:f.geometry.coordinates,zoom:Math.min(map.getZoom()+2.2,16)})});
    map.on('click','okpn-pt',function(e){var f=e.features[0];select(f.properties.id,f.geometry.coordinates,false)});
    map.on('moveend',onMove);
    onMove();
   });
   map.on('error',function(){});
  }).catch(function(){box.innerHTML='<p class="okpn-err">'+esc(X.err)+'</p>'});
 }

 function qk(x,y,z){var q='';for(var i=z;i>0;i--){var d=0,m=1<<(i-1);if(x&m)d++;if(y&m)d+=2;q+=d}return q}
 function txy(lng,lat,z){var s=Math.sin(lat*Math.PI/180),n=Math.pow(2,z);s=Math.max(-0.9999,Math.min(0.9999,s));
  return [Math.max(0,Math.min(n-1,Math.floor((lng+180)/360*n))),Math.max(0,Math.min(n-1,Math.floor((0.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n)))]}
 function tilesFor(){
  var z=map.getZoom(),L=z>=13.5?14:Math.max(3,Math.min(13,Math.floor(z)-2));
  var b=map.getBounds(),a=txy(b.getWest(),b.getNorth(),L),c=txy(b.getEast(),b.getSouth(),L),out=[];
  for(var x=a[0];x<=c[0];x++)for(var y=a[1];y<=c[1];y++)out.push(qk(x,y,L));
  return out.slice(0,48);
 }
 function tile(k){
  if(tileCache[k])return tileCache[k];
  tileCache[k]=getJSON(API+'index/?carrierKey=s119&quadKey='+k).then(function(p){return p.data||[]}).catch(function(){delete tileCache[k];return []});
  return tileCache[k];
 }
 var moveT=null;
 function onMove(){
  clearTimeout(moveT);
  moveT=setTimeout(function(){drawTiles();loadList()},180);
 }
 function drawTiles(){
  var keys=tilesFor(),seq=++drawTiles.seq;
  Promise.all(keys.map(tile)).then(function(arr){
   if(seq!==drawTiles.seq||!mapReady)return;
   var feats=[],seen={};
   arr.forEach(function(list){list.forEach(function(d){
    if(!d||!d.loc)return;
    if(d.id!=null){if(seen[d.id])return;seen[d.id]=1;feats.push({type:'Feature',geometry:{type:'Point',coordinates:[d.loc.lng,d.loc.lat]},properties:{k:'p',id:d.id,type:d.type||'point',status:d.status||'available'}})}
    else if(d.size>1){feats.push({type:'Feature',geometry:{type:'Point',coordinates:[d.loc.lng,d.loc.lat]},properties:{k:'c',n:d.size,label:d.size<100?String(d.size):(Math.floor(d.size/100)*100)+'+'}})}
    else if(d.size===1){feats.push({type:'Feature',geometry:{type:'Point',coordinates:[d.loc.lng,d.loc.lat]},properties:{k:'c',n:1,label:'1'}})}
   })});
   var src=map.getSource('okpn');src&&src.setData({type:'FeatureCollection',features:feats});
  });
 }
 drawTiles.seq=0;

 /* ---------- list ---------- */
 var lastPts=[];
 function loadList(){
  var c=map.getCenter(),seq=++listSeq,ul=$('.okpn-items');
  ul.classList.add('is-busy');
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+c.lng.toFixed(5)+'&lat='+c.lat.toFixed(5)).then(function(p){
   if(seq!==listSeq)return;
   lastPts=p.pickupPoints||[];renderList(lastPts);
  }).catch(function(){if(seq===listSeq){ul.innerHTML='<li class="okpn-msg">'+esc(X.err)+'</li>'}}).then(function(){ul.classList.remove('is-busy')});
 }
 function renderList(pts){
  var ul=$('.okpn-items');
  if(!pts.length){ul.innerHTML='<li class="okpn-msg">'+esc(X.none)+'</li>';return}
  ul.innerHTML=pts.map(function(p){
   var off=p.status&&p.status!=='available';
   return '<li><button type="button" class="okpn-item'+(p.id===selId?' is-sel':'')+(off?' is-off':'')+'" data-id="'+p.id+'" data-lng="'+p.loc.lng+'" data-lat="'+p.loc.lat+'">'+
    '<span class="okpn-item__ic okpn-item__ic--'+(p.type==='box'?'box':'point')+'">'+(p.type==='box'?IC.box:IC.pin)+'</span>'+
    '<span class="okpn-item__tx"><span class="okpn-item__row"><span class="okpn-item__badge">'+esc(p.type==='box'?X.box:X.point)+'</span>'+
    (p.priceWithTaxFormatted?'<span class="okpn-item__pr">'+esc(p.priceWithTaxFormatted)+'</span>':'')+'</span>'+
    '<strong>'+esc(p.name)+'</strong><span class="okpn-item__ad">'+esc(addr(p))+'</span>'+
    (off?'<span class="okpn-item__off">'+esc(X.off)+'</span>':'')+'</span>'+
   '</button></li>';
  }).join('');
  ul.querySelectorAll('.okpn-item').forEach(function(b){b.addEventListener('click',function(){
   select(+b.getAttribute('data-id'),[+b.getAttribute('data-lng'),+b.getAttribute('data-lat')],true);
  })});
 }
 var popup=null;
 function select(id,ll,fly){
  selId=id;
  if(mapReady)map.setFilter('okpn-sel',['==',['get','id'],id]);
  $('.okpn-items').querySelectorAll('.okpn-item').forEach(function(b){b.classList.toggle('is-sel',+b.getAttribute('data-id')===id)});
  if(fly)map.flyTo({center:ll,zoom:Math.max(map.getZoom(),16),speed:1.4});
  var p=lastPts.filter(function(x){return x.id===id})[0];
  var show=function(p){
   if(!p)return;
   if(popup)popup.remove();
   popup=new maplibregl.Popup({offset:14,closeButton:true,maxWidth:'280px',className:'okpn-pop'}).setLngLat([p.loc.lng,p.loc.lat]).setHTML(
    '<span class="okpn-item__badge">'+esc(p.type==='box'?X.box:X.point)+'</span><strong>'+esc(p.name)+'</strong><span>'+esc(addr(p))+'</span>'+
    (p.status&&p.status!=='available'?'<span class="okpn-item__off">'+esc(X.off)+'</span>':'')+
    (p.priceWithTaxFormatted?'<em>'+esc(p.priceWithTaxFormatted)+'</em>':'')).addTo(map);
  };
  if(p){show(p);return}
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+ll[0]+'&lat='+ll[1]).then(function(r){var q=(r.pickupPoints||[]).filter(function(x){return x.id===id})[0];show(q)}).catch(function(){});
 }

 /* ---------- search ---------- */
 function wireSearch(){
  var inp=$('.okpn-search input'),sug=$('.okpn-sugg'),t=null,seq=0,items=[];
  function close(){sug.hidden=true;sug.innerHTML='';items=[]}
  function bounds(b){var a=b.northEast,c=b.southWest;return [[Math.min(a.lng,c.lng),Math.min(a.lat,c.lat)],[Math.max(a.lng,c.lng),Math.max(a.lat,c.lat)]]}
  function pick(i){
   var it=items[i];if(!it||!map)return;close();
   if(it.k==='l'){inp.value=it.v.name;map.fitBounds(bounds(it.v.bounds),{padding:40,maxZoom:15,duration:900})}
   else{inp.value=it.v.name;lastPts=[it.v].concat(lastPts.filter(function(x){return x.id!==it.v.id}));select(it.v.id,[it.v.loc.lng,it.v.loc.lat],true)}
  }
  inp.addEventListener('input',function(){
   clearTimeout(t);var q=inp.value.trim();if(q.length<2){close();return}
   t=setTimeout(function(){
    var s=++seq;
    getJSON(API+'findByText/?carrierKey=s119&text='+encodeURIComponent(q)).then(function(p){
     if(s!==seq)return;
     var L=(p.locations||[]).slice(0,5),P=(p.pickupPoints||[]).slice(0,5);items=[];
     var h='';
     if(L.length){h+='<p class="okpn-sugg__h">'+esc(X.towns)+'</p>';L.forEach(function(l){items.push({k:'l',v:l});h+='<button type="button" role="option" data-i="'+(items.length-1)+'">'+IC.search+'<span><b>'+esc(l.name)+'</b><small>'+esc(l.subname||'')+'</small></span></button>'})}
     if(P.length){h+='<p class="okpn-sugg__h">'+esc(X.places)+'</p>';P.forEach(function(pt){items.push({k:'p',v:pt});h+='<button type="button" role="option" data-i="'+(items.length-1)+'">'+(pt.type==='box'?IC.box:IC.pin)+'<span><b>'+esc(pt.name)+'</b><small>'+esc(addr(pt))+'</small></span></button>'})}
     if(!h){h='<p class="okpn-sugg__none">'+esc(X.none)+'</p>'}
     sug.innerHTML=h;sug.hidden=false;
     sug.querySelectorAll('button').forEach(function(b){b.addEventListener('mousedown',function(e){e.preventDefault();pick(+b.getAttribute('data-i'))})});
    }).catch(function(){});
   },280);
  });
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(items.length)pick(0)}else if(e.key==='Escape'){close()}});
  inp.addEventListener('blur',function(){setTimeout(close,150)});
 }

 /* ---------- start ---------- */
 if(!mount()){
  var tries=0,iv=setInterval(function(){if(mount()||++tries>40)clearInterval(iv)},150);
  document.addEventListener('DOMContentLoaded',mount);
 }
})();
