/* OKLA – /prodejni-sit/ "Výdejní místa a boxy": the page's texts (title, check lines, carrier cards) are written in Shoptet
   (Stránky > Prodejní síť); this script draws only what cannot be written there:
   - the live figures in the check lines (the number of Zásilkovna places, the delivery price);
   - a store finder in the way of Best Buy's: carrier cards and country pills on top; under them one panel with the search,
     the numbered list of the nearest places (distance, today's hours, route) and a large map with the same numbers
     (MapLibre over Shoptet's map tiles, the other places in clusters). Until a town, an address or the visitor's position
     is chosen, the panel offers the big towns instead of a random list:
       Zásilkovna in Czechia from the shop's own pickup point service (/action/LogisticsPickupPoint/..., the checkout's data);
       DPD Pickup (CZ, SK, HU, PL) and One Boxes by Allegro (part of DPD Pickup, Czechia only) from DPD's documented public
       export for e-shops (pickup.dpd.cz/api/getAll, see pickup.dpd.cz/integrace), loaded per country only when chosen;
       Zásilkovna abroad links to Packeta's official map, because the shop's Zásilkovna delivery covers Czechia only;
   Loaded only on /prodejni-sit/ (the loader is at the end of core/okla_header_panels.js). */
(function(){
 'use strict';
 if(window.__oklaPickupNetV1)return;
 if(!/^\/prodejni-sit\/?$/.test(location.pathname))return;
 window.__oklaPickupNetV1=true;

 var API='/action/LogisticsPickupPoint/';
 var ML='https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/';
 var STYLE='https://maps.myshoptet.com/styles/OSM%20OpenMapTiles/style.json';
 var DPD_API='https://pickup.dpd.cz/api/getAll';
 var ISO={cz:203,sk:703,hu:348,pl:616};
 var PACKETA={cz:'https://www.zasilkovna.cz/pobocky',sk:'https://www.packeta.sk/pobocky',hu:'https://www.packeta.hu/atvevohelyek',pl:'https://www.packeta.pl/oddzialy'};
 /* delivery price shown on the cards for the carriers the checkout does not offer yet (null = "připravujeme") */
 var PRICE={one:null,dpd:null};
 /* real national flags (flag-icons, MIT, from jsDelivr like the shop's fonts) */
 function flagImg(c){return '<img class="okpn-flag" src="https://cdn.jsdelivr.net/npm/flag-icons@7.6.0/flags/4x3/'+c+'.svg" alt="" width="32" height="24" decoding="async">'}
 /* official logos: Zásilkovna press kit, dpd.com, onedelivery.cz (Allegro) */
 var LOGO={zas:['logo-zasilkovna.svg',2734,625],dpd:['logo-dpd.svg',449,206],one:['logo-one.svg',84,40]};
 var VIEW={cz:{center:[15.47,49.82],zoom:6.2},sk:{center:[19.6,48.7],zoom:6.4},hu:{center:[19.4,47.15],zoom:6.2},pl:{center:[19.3,52.05],zoom:5.4}};

 var T={
  cs:{
   c1n:function(n){return 'Vyzvedněte si objednávku na jednom z <b>více než '+n+' míst Zásilkovny</b> v Česku.'},
   c2free:'<b>Doprava na výdejní místo Zásilkovny je zdarma.</b>',c2p:function(p){return 'Doprava na výdejní místo Zásilkovny za <b>'+p+'</b>.'},
   ask:'Kde si chcete zásilku vyzvednout?',askS:'Napište obec nebo ulici, nebo vyberte město.',me:'Použít moji polohu',meErr:'Polohu se nepodařilo zjistit. Napište prosím obec nebo ulici.',near:'Nejbližší místa',route:'Trasa',show:'Ukázat na mapě',more:'Zobrazit další místa',go:'Hledat',weGo:'Doručujeme',only:'Zatím jen na mapě',
   search:'Vyhledat adresu nebo místo…',carrier:'Přepravce',country:'Země',list:'Seznam míst',
   cn:{cz:'Česko',sk:'Slovensko',hu:'Maďarsko',pl:'Polsko'},cin:{cz:'v Česku',sk:'na Slovensku',hu:'v Maďarsku',pl:'v Polsku'},
   box:'Z-BOX',dbox:'Výdejní box',today:'Dnes',closed:'zavřeno',nonstop:'nonstop',point:'Výdejní místo',off:'Dočasně mimo provoz',free:'Zdarma',loading:'Načítám místa…',none:'Tady jsme žádné místo nenašli.',
   err:'Místa se nepodařilo načíst. Zkuste to prosím znovu.',places:'Místa',towns:'Obce a adresy',
   oneNote:'One Boxy od Allegra jsou jen v Česku a patří do sítě DPD Pickup.',
   abroadT:function(c){return 'Zásilkovna '+c},abroad:'Do této země zatím nedoručujeme. Výdejní místa a Z-BOXy Zásilkovny v ní najdete na oficiální mapě Packeta.',open:'Otevřít mapu Zásilkovny',
   },
  sk:{
   c1n:function(n){return 'Vyzdvihnite si objednávku na jednom z <b>viac ako '+n+' miest Zásielkovne</b> v Česku.'},
   c2free:'<b>Doprava na výdajné miesto Zásielkovne je zadarmo.</b>',c2p:function(p){return 'Doprava na výdajné miesto Zásielkovne za <b>'+p+'</b>.'},
   ask:'Kde si chcete zásielku vyzdvihnúť?',askS:'Napíšte obec alebo ulicu, alebo vyberte mesto.',me:'Použiť moju polohu',meErr:'Polohu sa nepodarilo zistiť. Napíšte prosím obec alebo ulicu.',near:'Najbližšie miesta',route:'Trasa',show:'Ukázať na mape',more:'Zobraziť ďalšie miesta',go:'Hľadať',weGo:'Doručujeme',only:'Zatiaľ len na mape',
   search:'Vyhľadať adresu alebo miesto…',carrier:'Prepravca',country:'Krajina',list:'Zoznam miest',
   cn:{cz:'Česko',sk:'Slovensko',hu:'Maďarsko',pl:'Poľsko'},cin:{cz:'v Česku',sk:'na Slovensku',hu:'v Maďarsku',pl:'v Poľsku'},
   box:'Z-BOX',dbox:'Výdajný box',today:'Dnes',closed:'zatvorené',nonstop:'nonstop',point:'Výdajné miesto',off:'Dočasne mimo prevádzky',free:'Zadarmo',loading:'Načítavam miesta…',none:'Tu sme žiadne miesto nenašli.',
   err:'Miesta sa nepodarilo načítať. Skúste to prosím znova.',places:'Miesta',towns:'Obce a adresy',
   oneNote:'One Boxy od Allegra sú len v Česku a patria do siete DPD Pickup.',
   abroadT:function(c){return 'Zásielkovňa '+c},abroad:'Do tejto krajiny zatiaľ nedoručujeme. Výdajné miesta a Z-BOXy Zásielkovne v nej nájdete na oficiálnej mape Packeta.',open:'Otvoriť mapu Zásielkovne',
   },
  en:{
   c1n:function(n){return 'Collect your order at one of <b>more than '+n+' Zásilkovna places</b> in Czechia.'},
   c2free:'<b>Delivery to a Zásilkovna pickup point is free.</b>',c2p:function(p){return 'Delivery to a Zásilkovna pickup point for <b>'+p+'</b>.'},
   ask:'Where would you like to collect your parcel?',askS:'Type a town or street, or pick a city.',me:'Use my location',meErr:'Your location could not be found. Please type a town or street.',near:'Nearest places',route:'Directions',show:'Show on map',more:'Show more places',go:'Search',weGo:'We deliver here',only:'On the map only for now',
   search:'Search an address or place…',carrier:'Carrier',country:'Country',list:'Places',
   cn:{cz:'Czechia',sk:'Slovakia',hu:'Hungary',pl:'Poland'},cin:{cz:'in Czechia',sk:'in Slovakia',hu:'in Hungary',pl:'in Poland'},
   box:'Z-BOX',dbox:'Locker',today:'Today',closed:'closed',nonstop:'open 24/7',point:'Pickup point',off:'Temporarily closed',free:'Free',loading:'Loading places…',none:'No place found here.',
   err:'The places could not be loaded. Please try again.',places:'Places',towns:'Towns and addresses',
   oneNote:'One Boxes by Allegro are in Czechia only and belong to the DPD Pickup network.',
   abroadT:function(c){return 'Zásilkovna in '+c},abroad:'We do not deliver to this country yet. Zásilkovna pickup points and Z-BOXes here are on the official Packeta map.',open:'Open the Zásilkovna map',
   },
  hu:{
   c1n:function(n){return 'Vegye át rendelését a <b>több mint '+n+' Zásilkovna-pont</b> egyikén Csehországban.'},
   c2free:'<b>A szállítás Zásilkovna átvételi pontra ingyenes.</b>',c2p:function(p){return 'Szállítás Zásilkovna átvételi pontra <b>'+p+'</b>.'},
   ask:'Hol szeretné átvenni a csomagját?',askS:'Írjon be egy települést vagy utcát, vagy válasszon várost.',me:'Saját helyzet használata',meErr:'A helyzetét nem sikerült megállapítani. Kérjük, írjon be egy települést vagy utcát.',near:'Legközelebbi helyek',route:'Útvonal',show:'Mutatás a térképen',more:'További helyek megjelenítése',go:'Keresés',weGo:'Ide szállítunk',only:'Egyelőre csak a térképen',
   search:'Cím vagy hely keresése…',carrier:'Futárszolgálat',country:'Ország',list:'Helyek listája',
   cn:{cz:'Csehország',sk:'Szlovákia',hu:'Magyarország',pl:'Lengyelország'},cin:{cz:'Csehországban',sk:'Szlovákiában',hu:'Magyarországon',pl:'Lengyelországban'},
   box:'Z-BOX',dbox:'Csomagautomata',today:'Ma',closed:'zárva',nonstop:'non-stop',point:'Átvételi pont',off:'Átmenetileg zárva',free:'Ingyenes',loading:'Helyek betöltése…',none:'Itt nem találtunk helyet.',
   err:'A helyeket nem sikerült betölteni. Kérjük, próbálja újra.',places:'Helyek',towns:'Települések és címek',
   oneNote:'Az Allegro One Boxai csak Csehországban vannak, és a DPD Pickup hálózat részei.',
   abroadT:function(c){return 'Zásilkovna – '+c},abroad:'Ebbe az országba egyelőre nem szállítunk. Az ország Zásilkovna (Packeta) átvételi pontjai és Z-BOX-ai a Packeta hivatalos térképén találhatók.',open:'A Packeta térkép megnyitása',
   },
  ro:{
   c1n:function(n){return 'Ridică comanda din unul dintre <b>cele peste '+n+' de puncte Zásilkovna</b> din Cehia.'},
   c2free:'<b>Livrarea la un punct Zásilkovna este gratuită.</b>',c2p:function(p){return 'Livrare la un punct Zásilkovna pentru <b>'+p+'</b>.'},
   ask:'De unde vrei să ridici coletul?',askS:'Scrie o localitate sau o stradă ori alege un oraș.',me:'Folosește locația mea',meErr:'Locația nu a putut fi stabilită. Te rugăm să scrii o localitate sau o stradă.',near:'Cele mai apropiate puncte',route:'Traseu',show:'Arată pe hartă',more:'Arată mai multe puncte',go:'Caută',weGo:'Livrăm aici',only:'Deocamdată doar pe hartă',
   search:'Caută o adresă sau un loc…',carrier:'Curier',country:'Țară',list:'Lista punctelor',
   cn:{cz:'Cehia',sk:'Slovacia',hu:'Ungaria',pl:'Polonia'},cin:{cz:'în Cehia',sk:'în Slovacia',hu:'în Ungaria',pl:'în Polonia'},
   box:'Z-BOX',dbox:'Locker',today:'Astăzi',closed:'închis',nonstop:'non-stop',point:'Punct de ridicare',off:'Închis temporar',free:'Gratuit',loading:'Se încarcă punctele…',none:'Nu am găsit niciun punct aici.',
   err:'Punctele nu au putut fi încărcate. Te rugăm să încerci din nou.',places:'Puncte',towns:'Localități și adrese',
   oneNote:'Boxurile One de la Allegro sunt doar în Cehia și fac parte din rețeaua DPD Pickup.',
   abroadT:function(c){return 'Zásilkovna în '+c},abroad:'Deocamdată nu livrăm în această țară. Punctele Zásilkovna (Packeta) și Z-BOX-urile de aici sunt pe harta oficială Packeta.',open:'Deschide harta Packeta',
   }
 };
 var LANG=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';
 var X=T[LANG]||T.cs;

 /* the towns offered before anything is searched: [name, lng, lat] */
 var TOWNS={cz:[['Praha',14.4213,50.0875],['Brno',16.6080,49.1951],['Ostrava',18.2820,49.8346],['Plzeň',13.3776,49.7475],['Liberec',15.0562,50.7671],['Olomouc',17.2518,49.5940],['České Budějovice',14.4747,48.9747],['Hradec Králové',15.8327,50.2104]],
  sk:[['Bratislava',17.1077,48.1486],['Košice',21.2581,48.7204],['Prešov',21.2393,49.0018],['Žilina',18.7394,49.2231],['Nitra',18.0868,48.3069],['Banská Bystrica',19.1462,48.7363]],
  hu:[['Budapest',19.0514,47.4979],['Debrecen',21.6273,47.5316],['Szeged',20.1414,46.2530],['Miskolc',20.7784,48.1035],['Pécs',18.2323,46.0727],['Győr',17.6504,47.6875]],
  pl:[['Warszawa',21.0122,52.2297],['Kraków',19.9450,50.0647],['Wrocław',17.0385,51.1079],['Poznań',16.9252,52.4064],['Gdańsk',18.6466,54.3520],['Katowice',19.0238,50.2649]]};
 var IC={
  pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5"/></svg>'
 };
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function getJSON(u){return fetch(u,{credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(r){if(!r.ok)throw new Error('http');return r.json()}).then(function(j){if(!j||j.code!==200||!j.payload)throw new Error('payload');return j.payload})}
 function addr(p){return [p.address,[p.zipCode,p.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')}
 function round100(n){return n>=1000?(Math.floor(n/100)*100).toLocaleString(LANG==='en'?'en-GB':LANG==='hu'?'hu-HU':LANG==='ro'?'ro-RO':'cs-CZ'):String(n)}

 /* ---------- the page ---------- */
 var state={carrier:'zas',country:'cz'};
 var root=null;
 var FINDER=
   '<div class="okpn-pick">'+
     '<fieldset class="okpn-carriers"><legend>'+esc(X.carrier)+'</legend>'+
      radio('zas','Zásilkovna',true)+radio('one','One by Allegro',false)+radio('dpd','DPD Pickup',false)+
     '</fieldset>'+
     '<fieldset class="okpn-countries"><legend>'+esc(X.country)+'</legend><div class="okpn-chips">'+
      ['cz','sk','hu','pl'].map(function(c){return '<button type="button" class="okpn-chip'+(c==='cz'?' is-on':'')+'" data-c="'+c+'" aria-pressed="'+(c==='cz')+'">'+flagImg(c)+'<span>'+esc(X.cn[c])+'</span></button>'}).join('')+
     '</div></fieldset>'+
     '<p class="okpn-note" hidden></p>'+
   '</div>'+
   '<div class="okpn-own">'+
    '<div class="okpn-col">'+
     '<form class="okpn-search" role="search"><input type="search" autocomplete="off" spellcheck="false" placeholder="'+esc(X.search)+'" aria-label="'+esc(X.search)+'"><button type="submit" class="okpn-go" aria-label="'+esc(X.go)+'">'+IC.search+'</button><div class="okpn-sugg" role="listbox" hidden></div></form>'+
     '<button type="button" class="okpn-me">'+IC.pin+'<span>'+esc(X.me)+'</span></button><p class="okpn-meerr" role="status" hidden>'+esc(X.meErr)+'</p>'+
     '<div class="okpn-list"><div class="okpn-ask"></div><h2 class="okpn-near" hidden>'+esc(X.near)+'</h2><ol class="okpn-items" aria-live="polite" aria-label="'+esc(X.list)+'"></ol><button type="button" class="okpn-more" hidden>'+esc(X.more)+'</button></div>'+
    '</div>'+
    '<div class="okpn-map" role="region" aria-label="'+esc(X.list)+'"></div>'+
   '</div>'+
   '<div class="okpn-ext" hidden></div>';

 function logo(k,name,cls){var l=LOGO[k];return '<img class="'+cls+'" src="'+(window.__oklaAssetBase||'')+'v91/img/pickup/'+l[0]+'" alt="'+esc(name)+'" width="'+l[1]+'" height="'+l[2]+'" decoding="async">'}
 function radio(k,name,on){return '<label class="okpn-radio okpn-radio--'+k+'"><input type="radio" name="okpn-carrier" value="'+k+'"'+(on?' checked':'')+'><span class="okpn-radio__pic">'+logo(k,name,'okpn-radio__logo')+'</span><span class="okpn-radio__s'+(k==='zas'?' is-go':'')+'">'+esc(k==='zas'?X.weGo:X.only)+'</span></label>'}
 function mount(){
  root=document.querySelector('#content .okpn');
  var finder=root&&root.querySelector('.okpn-finder');
  if(!finder)return false;
  if(finder.querySelector('.okpn-own'))return true;
  finder.innerHTML=FINDER;
  wire();return true;
 }

 /* ---------- finder ---------- */
 var $=function(s){return root.querySelector(s)};
 var map=null,mapReady=false,mlLoading=null,selId=null,tileCache={},listSeq=0,priceLabel=null;
 var EMPTY={type:'FeatureCollection',features:[]};
 var curMode=null,curCountry=null,local=[],localReady=false,byId={},dpdCache={};
 function wire(){
  root.querySelectorAll('input[name=okpn-carrier]').forEach(function(r){r.addEventListener('change',function(){setCarrier(r.value)})});
  root.querySelectorAll('.okpn-chip').forEach(function(b){b.addEventListener('click',function(){setCountry(b.getAttribute('data-c'))})});
  root.querySelectorAll('.okpn-card__t').forEach(function(b){b.addEventListener('click',function(e){
   e.preventDefault();var k=(b.className.match(/okpn-card__t--(\w+)/)||[])[1];if(!k)return;var r=root.querySelector('input[name=okpn-carrier][value='+k+']');if(r)r.checked=true;setCarrier(k);
   var f=$('#okpn-finder');f&&f.scrollIntoView({behavior:'smooth',block:'start'});
  })});
  $('.okpn-more').addEventListener('click',function(){$('.okpn-items').classList.add('is-all');this.hidden=true});
  $('.okpn-me').addEventListener('click',locate);
  wireSearch();ask();
  render();
  loadStats();
 }
 function setCarrier(k){state.carrier=k;render()}
 function setCountry(c){state.country=c;root.querySelectorAll('.okpn-chip').forEach(function(b){var on=b.getAttribute('data-c')===c;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on)});render()}
 /* zas = Zásilkovna from the shop (Czechia only), dpd = DPD Pickup (all four countries), one = One Boxes (Czechia only); null = a link card */
 function mode(){if(state.carrier==='one')return 'one';if(state.carrier==='dpd')return 'dpd';return state.country==='cz'?'zas':null}
 function modeCountry(m){return m==='one'?'cz':state.country}
 function render(){
  var m=mode(),own=!!m;
  root.classList.toggle('is-own',own);
  $('.okpn-own').hidden=!own;
  $('.okpn-countries').hidden=state.carrier==='one';
  var ext=$('.okpn-ext'),note=$('.okpn-note');
  note.hidden=state.carrier!=='one';if(state.carrier==='one')note.textContent=X.oneNote;
  if(own){ext.hidden=true;ext.innerHTML='';applyMode();ensureMap();return}
  ext.hidden=false;
  ext.className='okpn-ext okpn-ext--link';
  ext.innerHTML='<div class="okpn-abroad"><p>'+esc(X.abroad)+'</p>'+
   '<a href="'+PACKETA[state.country]+'" target="_blank" rel="noopener">'+esc(X.open)+'</a></div>';
 }

 /* ---------- live numbers for the head and the card ---------- */
 function loadStats(){
  getJSON(API+'index/?carrierKey=s119&quadKey=1').then(function(p){
   var n=(p.data||[]).reduce(function(a,d){return a+(d.size||(d.id?1:0))},0);
   if(n>=500){var li=root.querySelector('.okpn-c1');if(li)li.innerHTML=X.c1n(round100(n))}
  }).catch(function(){});
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+VIEW.cz.center[0]+'&lat='+VIEW.cz.center[1]).then(function(p){
   var pt=(p.pickupPoints||[])[0];if(!pt||!pt.priceWithTaxFormatted)return;
   priceLabel=pt.priceWithTaxFormatted;var free=/zdarma|zadarmo|free|ingyen/i.test(priceLabel);
   var c1=root.querySelector('.okpn-c1'),li=root.querySelector('.okpn-c2');if(!li&&c1){li=document.createElement('li');li.className='okpn-c2';c1.parentNode.insertBefore(li,c1.nextSibling)}if(li)li.innerHTML=free?X.c2free:X.c2p(esc(priceLabel));
   var cp=root.querySelector('.okpn-live-zas');if(cp)cp.textContent=free?X.free.toLowerCase():priceLabel;
   var rs=root.querySelector('.okpn-radio--zas .okpn-radio__s');if(rs)rs.textContent=X.weGo+' · '+(free?X.free.toLowerCase():priceLabel);
  }).catch(function(){});
 }

 /* ---------- DPD Pickup data: DPD's documented public export for e-shops (pickup.dpd.cz/integrace), loaded per country on demand ---------- */
 function tc(s){s=String(s||'').trim();if(s.length<3||s!==s.toUpperCase()||s===s.toLowerCase())return s;return s.toLowerCase().replace(/(^|[\s\-\/.(])(\S)/g,function(m,a,b){return a+b.toUpperCase()})}
 function zip(z,cc){z=String(z||'').replace(/\s+/g,'');if(!/^\d{5}$/.test(z))return z;return cc==='cz'||cc==='sk'?z.slice(0,3)+' '+z.slice(3):cc==='pl'?z.slice(0,2)+'-'+z.slice(2):z}
 function fold(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
 function dpdData(cc){
  if(dpdCache[cc])return dpdCache[cc];
  var lang=LANG==='cs'||LANG==='sk'||LANG==='hu'||LANG==='ro'?LANG:'en';
  dpdCache[cc]=fetch(DPD_API+'?country='+ISO[cc]+'&lang='+lang).then(function(r){if(!r.ok)throw new Error('http');return r.json()}).then(function(j){
   var it=(j&&j.data&&j.data.items)||[];if(!it.length)throw new Error('empty');
   return it.filter(function(p){return p.pickup_allowed!==0&&isFinite(+p.latitude)&&isFinite(+p.longitude)&&+p.latitude!==0}).map(function(p){
    var o={id:String(p.id),name:tc(p.company),address:tc([p.street,p.house_number].filter(Boolean).join(' ')),zipCode:zip(p.postcode,cc),city:tc(p.city),
     box:p.pickup_network_type==='dpd_box',lng:+p.longitude,lat:+p.latitude,hours:p.hours||null};
    o.one=/^one ?box\b/i.test(o.name);o.cq=fold(o.city);o.q=fold(o.name+' '+o.address+' '+o.zipCode+' '+o.city);
    return o;
   });
  }).catch(function(e){delete dpdCache[cc];throw e});
  return dpdCache[cc];
 }
 function today(p){
  var h=p.hours;if(!h||!h.length)return '';
  var d=(new Date().getDay()+6)%7+1,r=h.filter(function(x){return +x.day===d})[0];if(!r)return '';
  var a=[];if(r.openMorning&&r.closeMorning)a.push(r.openMorning+'–'+r.closeMorning);if(r.openAfternoon&&r.closeAfternoon)a.push(r.openAfternoon+'–'+r.closeAfternoon);
  if(a.length===1&&/^0?0:00–(23:59|24:00)$/.test(a[0]))return X.today+': '+X.nonstop;
  return X.today+': '+(a.length?a.join(', '):X.closed);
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
 var CLUSTER_PAINT={'circle-color':'#ffffff','circle-stroke-color':'#0859d8','circle-stroke-width':2};
 var LABEL_LAYOUT={'text-font':['Noto Sans Bold'],'text-size':12,'text-allow-overlap':true,'text-ignore-placement':true};
 var SEL_PAINT={'circle-radius':13,'circle-color':'rgba(8,89,216,.18)','circle-stroke-color':'#0859d8','circle-stroke-width':2};
 function ensureMap(){
  if(map){setTimeout(function(){map.resize()},30);return}
  var box=$('.okpn-map');
  loadML().then(function(){
   if(map)return;
   var v=VIEW[modeCountry(mode()||'zas')]||VIEW.cz;
   map=new maplibregl.Map({container:box,style:STYLE,center:v.center,zoom:v.zoom,minZoom:4,maxZoom:18,attributionControl:{compact:true},cooperativeGestures:false,dragRotate:false,pitchWithRotate:false,touchPitch:false});
   map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
   map.on('load',function(){
    /* Zásilkovna: clusters and points come ready-made from the shop, tile by tile */
    map.addSource('okpn',{type:'geojson',data:EMPTY});
    map.addLayer({id:'okpn-cl',type:'circle',source:'okpn',filter:['==',['get','k'],'c'],paint:Object.assign({'circle-radius':['step',['get','n'],15,10,17,100,20,1000,24]},CLUSTER_PAINT)});
    map.addLayer({id:'okpn-cl-n',type:'symbol',source:'okpn',filter:['==',['get','k'],'c'],layout:Object.assign({'text-field':['get','label']},LABEL_LAYOUT),paint:{'text-color':'#0b2540'}});
    map.addLayer({id:'okpn-sel',type:'circle',source:'okpn',filter:['==',['get','id'],-1],paint:SEL_PAINT});
    map.addLayer({id:'okpn-pt',type:'circle',source:'okpn',filter:['==',['get','k'],'p'],paint:{
     'circle-radius':['interpolate',['linear'],['zoom'],12,5,16,8],
     'circle-color':['case',['!=',['get','status'],'available'],'#9aa5b4',['==',['get','type'],'box'],'#0b2540','#0859d8'],
     'circle-stroke-color':'#ffffff','circle-stroke-width':2}});
    /* DPD Pickup / One Boxes: the whole country at once, clustered by the map */
    map.addSource('okpnd',{type:'geojson',data:EMPTY,cluster:true,clusterRadius:48,clusterMaxZoom:13});
    map.addLayer({id:'okpnd-cl',type:'circle',source:'okpnd',filter:['has','point_count'],paint:Object.assign({'circle-radius':['step',['get','point_count'],15,10,17,100,20,1000,24]},CLUSTER_PAINT)});
    map.addLayer({id:'okpnd-cl-n',type:'symbol',source:'okpnd',filter:['has','point_count'],layout:Object.assign({'text-field':['case',['<',['get','point_count'],100],['to-string',['get','point_count']],
     ['concat',['to-string',['*',['floor',['/',['get','point_count'],100]],100]],'+']]},LABEL_LAYOUT),paint:{'text-color':'#0b2540'}});
    map.addLayer({id:'okpnd-sel',type:'circle',source:'okpnd',filter:['==',['get','id'],'-'],paint:SEL_PAINT});
    map.addLayer({id:'okpnd-pt',type:'circle',source:'okpnd',filter:['!',['has','point_count']],paint:{
     'circle-radius':['interpolate',['linear'],['zoom'],12,5,16,8],
     'circle-color':['case',['==',['get','box'],1],'#0b2540','#0859d8'],
     'circle-stroke-color':'#ffffff','circle-stroke-width':2}});
    /* the places of the list, with the list's numbers */
    map.addSource('okpnn',{type:'geojson',data:EMPTY});
    for(var n=1;n<=20;n++){map.addImage('okpn-n'+n,numPin(n,'#0859d8'),{pixelRatio:3});map.addImage('okpn-s'+n,numPin(n,'#0b2540'),{pixelRatio:3})}
    map.addLayer({id:'okpnn-c',type:'symbol',source:'okpnn',layout:{'icon-image':['concat','okpn-n',['to-string',['get','n']]],'icon-allow-overlap':true,'icon-ignore-placement':true,'symbol-sort-key':['-',0,['get','n']]}});
    map.on('click','okpnn-c',function(e){var f=e.features[0];e.preventDefault();select(f.properties.id,f.geometry.coordinates,false)});
    mapReady=true;
    ['okpn-cl','okpn-pt','okpnd-cl','okpnd-pt','okpnn-c'].forEach(function(id){
     map.on('mouseenter',id,function(){map.getCanvas().style.cursor='pointer'});
     map.on('mouseleave',id,function(){map.getCanvas().style.cursor=''});
    });
    map.on('click','okpn-cl',function(e){if(onPin(e))return;hold=false;var f=e.features[0];map.easeTo({center:f.geometry.coordinates,zoom:Math.min(map.getZoom()+2.2,16)})});
    map.on('click','okpn-pt',function(e){if(onPin(e))return;var f=e.features[0];select(f.properties.id,f.geometry.coordinates,false)});
    map.on('click','okpnd-cl',function(e){if(onPin(e))return;hold=false;
     var f=e.features[0],c=f.geometry.coordinates,fb=function(){map.easeTo({center:c,zoom:Math.min(map.getZoom()+2.2,16)})};
     try{Promise.resolve(map.getSource('okpnd').getClusterExpansionZoom(f.properties.cluster_id)).then(function(z){map.easeTo({center:c,zoom:Math.min((z||map.getZoom()+2)+0.3,16)})},fb)}catch(x){fb()}
    });
    map.on('click','okpnd-pt',function(e){if(onPin(e))return;var f=e.features[0];select(f.properties.id,f.geometry.coordinates,false)});
    map.on('moveend',onMove);
    if(origin){hold=true;map.jumpTo({center:origin,zoom:13});fit=true}
    mapMode(false);refresh();
   });
   map.on('error',function(){});
  }).catch(function(){box.innerHTML='<p class="okpn-err">'+esc(X.err)+'</p>'});
 }
 /* one numbered pin, drawn as a picture so that a pin and its number always lie on top of the next one together */
 function numPin(n,col){
  var c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=96;
  g.beginPath();g.arc(48,48,46,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(48,48,40,0,7);g.fillStyle=col;g.fill();
  g.fillStyle='#fff';g.font='700 38px "Open Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),48,50);
  return g.getImageData(0,0,96,96);
 }
 function onPin(e){return map.queryRenderedFeatures(e.point,{layers:['okpnn-c']}).length>0}
 function vis(ids,on){ids.forEach(function(id){map.setLayoutProperty(id,'visibility',on?'visible':'none')})}
 /* the list never waits for the map: a slow (or missing) map only leaves its half of the panel empty */
 function applyMode(){
  var m=mode();if(!m)return;
  var cc=modeCountry(m);
  if(m===curMode&&cc===curCountry)return;
  var moved=!!curCountry&&cc!==curCountry;
  curMode=m;curCountry=cc;selId=null;local=[];localReady=false;byId={};listSeq++;
  if(moved){origin=null;hold=false;$('.okpn-search input').value=''}
  if(popup){popup.remove();popup=null}
  $('.okpn-items').innerHTML='';pins([]);
  mapMode(moved);
  if(m==='zas'){refresh();return}
  ask();
  var ul=$('.okpn-items'),fail=function(){if(curMode===m&&curCountry===cc)ul.innerHTML='<li class="okpn-msg">'+esc(X.err)+'</li>'};
  if(!wide())ul.innerHTML='<li class="okpn-msg">'+esc(X.loading)+'</li>';
  dpdData(cc).then(function(all){
   if(curMode!==m||curCountry!==cc)return;
   local=m==='one'?all.filter(function(p){return p.one}):all;localReady=true;
   local.forEach(function(p){byId[p.id]=p});
   dpdOnMap();refresh();
  }).catch(fail);
 }
 function dpdOnMap(){
  if(mapReady)map.getSource('okpnd').setData({type:'FeatureCollection',features:local.map(function(p){return {type:'Feature',geometry:{type:'Point',coordinates:[p.lng,p.lat]},properties:{id:p.id,box:p.box?1:0}}})});
 }
 function mapMode(moved){
  if(!mapReady)return;
  var zas=curMode==='zas';
  vis(['okpn-cl','okpn-cl-n','okpn-sel','okpn-pt'],zas);vis(['okpnd-cl','okpnd-cl-n','okpnd-sel','okpnd-pt'],!zas);
  map.setFilter('okpn-sel',['==',['get','id'],-1]);map.setFilter('okpnd-sel',['==',['get','id'],'-']);
  if(zas)map.getSource('okpnd').setData(EMPTY);else{map.getSource('okpn').setData(EMPTY);dpdOnMap()}
  if(moved){var v=VIEW[curCountry];map.jumpTo({center:v.center,zoom:v.zoom})}
  if(zas)drawTiles();
 }
 function refresh(){
  ask();
  if(wide()){listSeq++;pins([]);$('.okpn-items').innerHTML='';return}
  if(curMode==='zas')loadList();else if(localReady)localList();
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
 /* origin = the chosen town, address or position (distances count from it); hold = the map is moving by itself to the
    listed places, so the list stays; wide = the whole country is in view, no list yet */
 var moveT=null,origin=null,hold=false;
 function wide(){return !origin&&(!mapReady||map.getZoom()<9)}
 function centre(){return origin&&(hold||!mapReady)?{lng:origin[0],lat:origin[1]}:map.getCenter()}
 function onMove(e){
  if(e&&e.originalEvent)hold=false;
  clearTimeout(moveT);
  moveT=setTimeout(function(){
   if(curMode==='zas')drawTiles();
   if(!hold)refresh();
  },180);
 }
 function near(lng,lat){origin=[lng,lat];hold=true;selId=null;if(popup){popup.remove();popup=null}ask();
  $('.okpn-items').classList.remove('is-all');
  if(mapReady){map.jumpTo({center:origin,zoom:13});fit=true}
  refresh();
 }
 var fit=false;
 function fitPins(pts){
  if(!fit||!mapReady)return;fit=false;if(!pts.length||!origin)return;
  var b=new maplibregl.LngLatBounds(origin,origin);pts.slice(0,10).forEach(function(p){b.extend([p.lng,p.lat])});
  hold=true;map.fitBounds(b,{padding:48,maxZoom:15,duration:500});
 }
 function ask(){
  var on=wide(),a=$('.okpn-ask'),cc=modeCountry(mode()||'zas');a.hidden=!on;$('.okpn-near').hidden=on;if(on)$('.okpn-more').hidden=true;
  if(!on||a.getAttribute('data-c')===cc)return;
  a.setAttribute('data-c',cc);
  a.innerHTML='<h2>'+esc(X.ask)+'</h2><p>'+esc(X.askS)+'</p><div class="okpn-towns">'+TOWNS[cc].map(function(t,i){return '<button type="button" class="okpn-town" data-i="'+i+'">'+esc(t[0])+'</button>'}).join('')+'</div>';
  a.querySelectorAll('.okpn-town').forEach(function(b){b.addEventListener('click',function(){var t=TOWNS[cc][+b.getAttribute('data-i')];$('.okpn-search input').value=t[0];near(t[1],t[2])})});
 }
 function locate(){
  var er=$('.okpn-meerr'),bad=function(){er.hidden=false};er.hidden=true;
  if(!navigator.geolocation){bad();return}
  navigator.geolocation.getCurrentPosition(function(p){near(p.coords.longitude,p.coords.latitude)},bad,{timeout:10000,maximumAge:600000});
 }
 function pins(pts){var q=mapReady&&map.getSource('okpnn');if(q)q.setData({type:'FeatureCollection',features:pts.map(function(p,i){return {type:'Feature',geometry:{type:'Point',coordinates:[p.lng,p.lat]},properties:{id:p.id,n:i+1}}})})}
 function km(p){
  if(!origin)return '';
  var a=Math.PI/180,x=(p.lng-origin[0])*a*Math.cos((p.lat+origin[1])/2*a),y=(p.lat-origin[1])*a,d=Math.sqrt(x*x+y*y)*6371;
  return d<1?Math.max(10,Math.round(d*100)*10)+' m':d.toLocaleString(LANG==='en'?'en-GB':LANG==='cs'?'cs-CZ':LANG,{maximumFractionDigits:d<10?1:0})+' km';
 }
 function route(p){return 'https://www.google.com/maps/dir/?api=1&destination='+p.lat+'%2C'+p.lng}
 function drawTiles(){
  var keys=tilesFor(),seq=++drawTiles.seq;
  Promise.all(keys.map(tile)).then(function(arr){
   if(seq!==drawTiles.seq||!mapReady||curMode!=='zas')return;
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

 /* ---------- list: one shape for both sources ---------- */
 var lastPts=[];
 function fromZas(p){return {id:String(p.id),name:p.name,ad:addr(p),box:p.type==='box',badge:p.type==='box'?X.box:X.point,off:!!(p.status&&p.status!=='available'),price:p.priceWithTaxFormatted||'',lng:p.loc.lng,lat:p.loc.lat,hours:''}}
 function fromDpd(p){return {id:p.id,name:p.name,ad:addr(p),box:p.box,badge:p.one?'One Box':(p.box?X.dbox:X.point),off:false,price:'',lng:p.lng,lat:p.lat,hours:today(p)}}
 function loadList(){
  var c=centre(),seq=++listSeq,ul=$('.okpn-items');
  ul.classList.add('is-busy');
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+c.lng.toFixed(5)+'&lat='+c.lat.toFixed(5)).then(function(p){
   if(seq!==listSeq||curMode!=='zas')return;
   lastPts=p.pickupPoints||[];renderList(lastPts.map(fromZas));
  }).catch(function(){if(seq===listSeq&&curMode==='zas'){ul.innerHTML='<li class="okpn-msg">'+esc(X.err)+'</li>'}}).then(function(){ul.classList.remove('is-busy')});
 }
 function localList(){
  var c=centre(),k=Math.cos(c.lat*Math.PI/180),best=[];
  for(var i=0;i<local.length;i++){var p=local[i],dx=(p.lng-c.lng)*k,dy=p.lat-c.lat,d=dx*dx+dy*dy;
   if(best.length<20||d<best[best.length-1][0]){best.push([d,p]);best.sort(function(a,b){return a[0]-b[0]});if(best.length>20)best.pop()}}
  renderList(best.map(function(b){return fromDpd(b[1])}));
 }
 function renderList(pts){
  var ul=$('.okpn-items'),more=$('.okpn-more');
  pins(pts);
  if(!pts.length){more.hidden=true;ul.innerHTML='<li class="okpn-msg">'+esc(X.none)+'</li>';return}
  more.hidden=ul.classList.contains('is-all')||pts.length<6;
  ul.innerHTML=pts.map(function(p,i){
   var d=km(p);
   return '<li class="okpn-item'+(p.id===selId?' is-sel':'')+(p.off?' is-off':'')+'" data-id="'+esc(p.id)+'" data-lng="'+p.lng+'" data-lat="'+p.lat+'">'+
    '<span class="okpn-item__n" aria-hidden="true">'+(i+1)+'</span>'+
    '<div class="okpn-item__b"><div class="okpn-item__h"><strong>'+esc(p.name)+'</strong>'+(d?'<span>'+esc(d)+'</span>':'')+'</div>'+
    '<span class="okpn-item__ad">'+esc(p.ad)+'</span>'+
    '<span class="okpn-item__meta">'+esc([p.badge!==p.name?p.badge:'',p.hours].filter(Boolean).join(' · '))+'</span>'+
    (p.off?'<span class="okpn-item__off">'+esc(X.off)+'</span>':'')+
    '<div class="okpn-item__a"><button type="button" class="okpn-show">'+esc(X.show)+'</button><a href="'+route(p)+'" target="_blank" rel="noopener">'+esc(X.route)+'</a></div></div></li>';
  }).join('');
  ul.scrollTop=0;
  ul.querySelectorAll('.okpn-item').forEach(function(b){b.addEventListener('click',function(e){
   if(e.target.closest('a'))return;
   select(b.getAttribute('data-id'),[+b.getAttribute('data-lng'),+b.getAttribute('data-lat')],true);
   if(matchMedia('(max-width:991px)').matches)$('.okpn-map').scrollIntoView({behavior:'smooth',block:'center'});
  })});
  fitPins(pts);
 }
 var popup=null;
 function showPop(p){
  if(!p||!mapReady)return;
  if(popup)popup.remove();
  popup=new maplibregl.Popup({offset:14,anchor:'bottom',closeButton:true,maxWidth:'280px',className:'okpn-pop'}).setLngLat([p.lng,p.lat]).setHTML(
   '<strong>'+esc(p.name)+'</strong><span>'+esc(p.ad)+'</span>'+
   '<span class="okpn-pop__meta">'+esc([p.badge,p.hours].filter(Boolean).join(' · '))+'</span>'+
   (p.off?'<span class="okpn-item__off">'+esc(X.off)+'</span>':'')+
   (p.price?'<em>'+esc(p.price)+'</em>':'')+'<a href="'+route(p)+'" target="_blank" rel="noopener">'+esc(X.route)+'</a>').addTo(map);
 }
 function select(id,ll,fly){
  id=String(id);selId=id;
  var zas=curMode==='zas';
  if(mapReady){if(zas)map.setFilter('okpn-sel',['==',['get','id'],+id]);else map.setFilter('okpnd-sel',['==',['get','id'],id])}
  $('.okpn-items').querySelectorAll('.okpn-item').forEach(function(b){b.classList.toggle('is-sel',b.getAttribute('data-id')===id)});
  if(mapReady){var me=['==',['to-string',['get','id']],id];map.setLayoutProperty('okpnn-c','icon-image',['concat',['case',me,'okpn-s','okpn-n'],['to-string',['get','n']]]);map.setLayoutProperty('okpnn-c','symbol-sort-key',['case',me,1,['-',0,['get','n']]])}
  var li=$('.okpn-item.is-sel'),ul=$('.okpn-items');if(!fly&&li&&ul.scrollHeight>ul.clientHeight+4)ul.scrollTo({top:li.offsetTop-ul.offsetTop,behavior:'smooth'});
  if(mapReady){hold=true;map.easeTo({center:ll,offset:[0,85],zoom:fly?Math.max(map.getZoom(),14.5):map.getZoom(),duration:600})} /* the bubble opens above the pin and stays whole */
  if(!zas){showPop(byId[id]?fromDpd(byId[id]):null);return}
  var p=lastPts.filter(function(x){return String(x.id)===id})[0];
  if(p){showPop(fromZas(p));return}
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+ll[0]+'&lat='+ll[1]).then(function(r){var q=(r.pickupPoints||[]).filter(function(x){return String(x.id)===id})[0];if(q&&selId===id)showPop(fromZas(q))}).catch(function(){});
 }

 /* ---------- search ---------- */
 function localSearch(q){
  var f=fold(q),towns={},order=[],P=[];
  for(var i=0;i<local.length;i++){var p=local[i];
   if(p.cq&&(p.cq.indexOf(f)===0||p.cq.indexOf(' '+f)>-1)){var t=towns[p.cq];if(!t){t=towns[p.cq]={name:p.city,n:0,xs:[],ys:[]};order.push(t)}
    t.n++;t.xs.push(p.lng);t.ys.push(p.lat)}
   else if(P.length<5&&p.q.indexOf(f)>-1)P.push(p)}
  order.sort(function(a,b){return (fold(a.name)===f?-1:0)-(fold(b.name)===f?-1:0)||b.n-a.n});
  /* the town's middle = the median of its places (one place with wrong coordinates must not move it) */
  function med(a){a=a.slice().sort(function(x,y){return x-y});return a[a.length>>1]}
  return {L:order.slice(0,5).map(function(t){return {name:t.name,subname:X.cn[curCountry]||'',c:[med(t.xs),med(t.ys)],n:t.n}}),P:P};
 }
 function wireSearch(){
  var inp=$('.okpn-search input'),sug=$('.okpn-sugg'),t=null,seq=0,items=[];
  function close(){sug.hidden=true;sug.innerHTML='';items=[]}
  function bounds(b){var a=b.northEast,c=b.southWest;return [[Math.min(a.lng,c.lng),Math.min(a.lat,c.lat)],[Math.max(a.lng,c.lng),Math.max(a.lat,c.lat)]]}
  function pick(i){
   var it=items[i];if(!it)return;close();inp.value=it.v.name;
   if(it.k==='l'){var c=it.v.c;if(!c){var b=bounds(it.v.bounds);c=[(b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2]}near(c[0],c[1])}
   else if(it.k==='d'){near(it.v.lng,it.v.lat);select(it.v.id,[it.v.lng,it.v.lat],false)}
   else{lastPts=[it.v].concat(lastPts.filter(function(x){return x.id!==it.v.id}));near(it.v.loc.lng,it.v.loc.lat);select(it.v.id,[it.v.loc.lng,it.v.loc.lat],false)}
  }
  function show(L,P,pk){
   items=[];var h='';
   if(L.length){h+='<p class="okpn-sugg__h">'+esc(X.towns)+'</p>';L.forEach(function(l){items.push({k:'l',v:l});h+='<button type="button" role="option" data-i="'+(items.length-1)+'"><span><b>'+esc(l.name)+'</b><small>'+esc(l.subname||'')+'</small></span></button>'})}
   if(P.length){h+='<p class="okpn-sugg__h">'+esc(X.places)+'</p>';P.forEach(function(pt){items.push({k:pk,v:pt});h+='<button type="button" role="option" data-i="'+(items.length-1)+'"><span><b>'+esc(pt.name)+'</b><small>'+esc(addr(pt))+'</small></span></button>'})}
   if(!h){h='<p class="okpn-sugg__none">'+esc(X.none)+'</p>'}
   sug.innerHTML=h;sug.hidden=false;if(want){want=false;if(items.length){pick(0);return}}
   sug.querySelectorAll('button').forEach(function(b){b.addEventListener('mousedown',function(e){e.preventDefault();pick(+b.getAttribute('data-i'))})});
  }
  inp.addEventListener('input',function(){
   clearTimeout(t);var q=inp.value.trim();if(q.length<2){close();return}
   t=setTimeout(function(){
    var s=++seq;
    if(curMode!=='zas'){if(localReady){var r=localSearch(q);show(r.L,r.P,'d')}return}
    getJSON(API+'findByText/?carrierKey=s119&text='+encodeURIComponent(q)).then(function(p){
     if(s!==seq||curMode!=='zas')return;
     show((p.locations||[]).slice(0,5),(p.pickupPoints||[]).slice(0,5),'p');
    }).catch(function(){});
   },280);
  });
  /* Enter or the button: the first hit, also when it is still on its way */
  var want=false;$('.okpn-search').addEventListener('submit',function(e){e.preventDefault();if(items.length)pick(0);else if(inp.value.trim().length>1){want=true;inp.dispatchEvent(new Event('input'))}});
  inp.addEventListener('keydown',function(e){if(e.key==='Escape'){close()}});
  inp.addEventListener('blur',function(){setTimeout(close,150)});
 }

 /* ---------- start ---------- */
 if(!mount()){
  var tries=0,iv=setInterval(function(){if(mount()||++tries>40)clearInterval(iv)},150);
  document.addEventListener('DOMContentLoaded',mount);
 }
})();
