/* OKLA – /prodejni-sit/ "Výdejní místa a boxy": the pickup network page (takes over the empty CMS page).
   - a short head with three check lines (the number of Zásilkovna places and the delivery price come live from the shop);
   - a finder: carrier (Zásilkovna, One by Allegro, DPD Pickup) and country (CZ, SK, HU, PL) on the left, the list of places
     and the map on the right, drawn by Okla itself (MapLibre over Shoptet's map tiles, places in clusters, the nearest
     places in the list, search by town / street / place):
       Zásilkovna in Czechia from the shop's own pickup point service (/action/LogisticsPickupPoint/..., the checkout's data);
       DPD Pickup (CZ, SK, HU, PL) and One Boxes by Allegro (part of DPD Pickup, Czechia only) from DPD's documented public
       export for e-shops (pickup.dpd.cz/api/getAll, see pickup.dpd.cz/integrace), loaded per country only when chosen;
       Zásilkovna abroad links to Packeta's official map, because the shop's Zásilkovna delivery covers Czechia only;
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
 var DPD_API='https://pickup.dpd.cz/api/getAll';
 var ISO={cz:203,sk:703,hu:348,pl:616};
 var PACKETA={cz:'https://www.zasilkovna.cz/pobocky',sk:'https://www.packeta.sk/pobocky',hu:'https://www.packeta.hu/atvevohelyek',pl:'https://www.packeta.pl/oddzialy'};
 /* delivery price shown on the cards for the carriers the checkout does not offer yet (null = "připravujeme") */
 var PRICE={one:null,dpd:null};
 /* round flags for the country choice: the same drawings as the shop's language switch (okla_i18n.js), plus Poland */
 var FLAG={
  cz:'<rect width="32" height="32" fill="#fff"/><rect y="16" width="32" height="16" fill="#e0112b"/><path d="M0 0 17 16 0 32Z" fill="#0b2540"/>',
  sk:'<rect width="32" height="11" fill="#fff"/><rect y="10.6" width="32" height="10.8" fill="#0646ab"/><rect y="21.3" width="32" height="10.7" fill="#ee1c25"/><path d="M6.5 8.5h11v9.2c0 4-3 6.3-5.5 7.3-2.5-1-5.5-3.3-5.5-7.3Z" fill="#ee1c25" stroke="#fff" stroke-width="1"/><path d="M11.3 10.6h1.4v2.4h2.4v1.3h-2.4v1.4h3.1v1.3h-3.1v2.6h-1.4V17H8.2v-1.3h3.1v-1.4H8.9V13h2.4Z" fill="#fff"/><path d="M7.6 21.2c1-1.6 2.5-1.7 3.2-.6.7-1.3 1.7-1.3 2.4 0 .7-1.1 2.2-1 3.2.6-1.4 1.5-3 2.6-4.4 3.2-1.4-.6-3-1.7-4.4-3.2Z" fill="#0646ab"/>',
  hu:'<rect width="32" height="11" fill="#ce2939"/><rect y="10.6" width="32" height="10.8" fill="#fff"/><rect y="21.3" width="32" height="10.7" fill="#477050"/>',
  pl:'<rect width="32" height="16" fill="#fff"/><rect y="16" width="32" height="16" fill="#dc143c"/>'
 };
 function flagSvg(c){return '<svg class="okpn-flag__svg" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false"><clipPath id="okpn-fl-'+c+'"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#okpn-fl-'+c+')">'+FLAG[c]+'</g><circle cx="16" cy="16" r="15.5" fill="none" stroke="rgba(0,0,0,.18)"/></svg>'}
 /* official logos: Zásilkovna press kit, dpd.com, onedelivery.cz (Allegro) */
 var LOGO={zas:['logo-zasilkovna.svg',2734,625],dpd:['logo-dpd.svg',449,206],one:['logo-one.svg',84,40]};
 /* map colours per carrier (Zásilkovna's is replaced by the colour from the shop's carrier data when it arrives) */
 var BRAND={zas:'#BA1B02',dpd:'#DC0032',one:'#0859d8'},DARK={zas:'#7d1201',dpd:'#9e0024',one:'#0b2540'};
 var VIEW={cz:{center:[15.47,49.82],zoom:6.2},sk:{center:[19.6,48.7],zoom:6.4},hu:{center:[19.4,47.15],zoom:6.2},pl:{center:[19.3,52.05],zoom:5.4}};

 var T={
  cs:{h1:'Výdejní místa a boxy',
   c1n:function(n){return 'Vyzvedněte si objednávku na jednom z <b>více než '+n+' míst Zásilkovny</b> v Česku.'},
   c1:'Vyzvedněte si objednávku na <b>výdejním místě nebo v Z-BOXu Zásilkovny</b> v Česku.',
   c2free:'<b>Doprava na výdejní místo Zásilkovny je zdarma.</b>',c2p:function(p){return 'Doprava na výdejní místo Zásilkovny za <b>'+p+'</b>.'},
   c3:'Na mapě najdete také místa <b>DPD Pickup</b> v Česku, na Slovensku, v Maďarsku a v Polsku a <b>One Boxy od Allegra</b> v Česku.',
   search:'Vyhledat adresu nebo místo…',carrier:'Přepravce',country:'Země',list:'Seznam míst',
   cn:{cz:'Česko',sk:'Slovensko',hu:'Maďarsko',pl:'Polsko'},cin:{cz:'v Česku',sk:'na Slovensku',hu:'v Maďarsku',pl:'v Polsku'},
   box:'Z-BOX',dbox:'Výdejní box',today:'Dnes',closed:'zavřeno',nonstop:'nonstop',point:'Výdejní místo',off:'Dočasně mimo provoz',free:'Zdarma',loading:'Načítám místa…',none:'Tady jsme žádné místo nenašli.',
   err:'Místa se nepodařilo načíst. Zkuste to prosím znovu.',places:'Místa',towns:'Obce a adresy',
   oneNote:'One Boxy od Allegra jsou jen v Česku a patří do sítě DPD Pickup.',
   abroadT:function(c){return 'Zásilkovna '+c},abroad:'Výdejní místa a Z-BOXy Zásilkovny v této zemi najdete na oficiální mapě Packeta.',open:'Otevřít mapu Zásilkovny',
   know:'Přepravci',price:'Cena za doručení',soon:'připravujeme',show:'Zobrazit na mapě',
   zas:['Obsluhovaná výdejní místa i Z-BOXy','Vyzvednutí s kódem z SMS nebo z aplikace'],
   one:['Samoobslužné One Boxy','Součást sítě DPD Pickup v Česku'],
   dpd:['Pobočky DPD Pickup i samoobslužné boxy','Česko, Slovensko, Maďarsko a Polsko']},
  sk:{h1:'Výdajné miesta a boxy',
   c1n:function(n){return 'Vyzdvihnite si objednávku na jednom z <b>viac ako '+n+' miest Zásielkovne</b> v Česku.'},
   c1:'Vyzdvihnite si objednávku na <b>výdajnom mieste alebo v Z-BOXe Zásielkovne</b> v Česku.',
   c2free:'<b>Doprava na výdajné miesto Zásielkovne je zadarmo.</b>',c2p:function(p){return 'Doprava na výdajné miesto Zásielkovne za <b>'+p+'</b>.'},
   c3:'Na mape nájdete aj miesta <b>DPD Pickup</b> v Česku, na Slovensku, v Maďarsku a v Poľsku a <b>One Boxy od Allegra</b> v Česku.',
   search:'Vyhľadať adresu alebo miesto…',carrier:'Prepravca',country:'Krajina',list:'Zoznam miest',
   cn:{cz:'Česko',sk:'Slovensko',hu:'Maďarsko',pl:'Poľsko'},cin:{cz:'v Česku',sk:'na Slovensku',hu:'v Maďarsku',pl:'v Poľsku'},
   box:'Z-BOX',dbox:'Výdajný box',today:'Dnes',closed:'zatvorené',nonstop:'nonstop',point:'Výdajné miesto',off:'Dočasne mimo prevádzky',free:'Zadarmo',loading:'Načítavam miesta…',none:'Tu sme žiadne miesto nenašli.',
   err:'Miesta sa nepodarilo načítať. Skúste to prosím znova.',places:'Miesta',towns:'Obce a adresy',
   oneNote:'One Boxy od Allegra sú len v Česku a patria do siete DPD Pickup.',
   abroadT:function(c){return 'Zásielkovňa '+c},abroad:'Výdajné miesta a Z-BOXy Zásielkovne v tejto krajine nájdete na oficiálnej mape Packeta.',open:'Otvoriť mapu Zásielkovne',
   know:'Prepravcovia',price:'Cena za doručenie',soon:'pripravujeme',show:'Zobraziť na mape',
   zas:['Obsluhované výdajné miesta aj Z-BOXy','Vyzdvihnutie s kódom z SMS alebo z aplikácie'],
   one:['Samoobslužné One Boxy','Súčasť siete DPD Pickup v Česku'],
   dpd:['Pobočky DPD Pickup aj samoobslužné boxy','Česko, Slovensko, Maďarsko a Poľsko']},
  en:{h1:'Pickup points and lockers',
   c1n:function(n){return 'Collect your order at one of <b>more than '+n+' Zásilkovna places</b> in Czechia.'},
   c1:'Collect your order at a <b>Zásilkovna pickup point or Z-BOX</b> in Czechia.',
   c2free:'<b>Delivery to a Zásilkovna pickup point is free.</b>',c2p:function(p){return 'Delivery to a Zásilkovna pickup point for <b>'+p+'</b>.'},
   c3:'The map also shows <b>DPD Pickup</b> places in Czechia, Slovakia, Hungary and Poland and <b>One Boxes by Allegro</b> in Czechia.',
   search:'Search an address or place…',carrier:'Carrier',country:'Country',list:'Places',
   cn:{cz:'Czechia',sk:'Slovakia',hu:'Hungary',pl:'Poland'},cin:{cz:'in Czechia',sk:'in Slovakia',hu:'in Hungary',pl:'in Poland'},
   box:'Z-BOX',dbox:'Locker',today:'Today',closed:'closed',nonstop:'open 24/7',point:'Pickup point',off:'Temporarily closed',free:'Free',loading:'Loading places…',none:'No place found here.',
   err:'The places could not be loaded. Please try again.',places:'Places',towns:'Towns and addresses',
   oneNote:'One Boxes by Allegro are in Czechia only and belong to the DPD Pickup network.',
   abroadT:function(c){return 'Zásilkovna in '+c},abroad:'Zásilkovna pickup points and Z-BOXes in this country are on the official Packeta map.',open:'Open the Zásilkovna map',
   know:'Carriers',price:'Delivery price',soon:'coming soon',show:'Show on the map',
   zas:['Staffed pickup points and Z-BOXes','Pick up with the code from the SMS or the app'],
   one:['Self-service One Boxes','Part of the DPD Pickup network in Czechia'],
   dpd:['DPD Pickup shops and self-service lockers','Czechia, Slovakia, Hungary and Poland']},
  hu:{h1:'Átvételi pontok és csomagautomaták',
   c1n:function(n){return 'Vegye át rendelését a <b>több mint '+n+' Zásilkovna-pont</b> egyikén Csehországban.'},
   c1:'Vegye át rendelését egy <b>Zásilkovna átvételi ponton vagy Z-BOX-ban</b> Csehországban.',
   c2free:'<b>A szállítás Zásilkovna átvételi pontra ingyenes.</b>',c2p:function(p){return 'Szállítás Zásilkovna átvételi pontra <b>'+p+'</b>.'},
   c3:'A térképen a <b>DPD Pickup</b> pontjai is megtalálhatók Csehországban, Szlovákiában, Magyarországon és Lengyelországban, valamint az <b>Allegro One Boxai</b> Csehországban.',
   search:'Cím vagy hely keresése…',carrier:'Futárszolgálat',country:'Ország',list:'Helyek listája',
   cn:{cz:'Csehország',sk:'Szlovákia',hu:'Magyarország',pl:'Lengyelország'},cin:{cz:'Csehországban',sk:'Szlovákiában',hu:'Magyarországon',pl:'Lengyelországban'},
   box:'Z-BOX',dbox:'Csomagautomata',today:'Ma',closed:'zárva',nonstop:'non-stop',point:'Átvételi pont',off:'Átmenetileg zárva',free:'Ingyenes',loading:'Helyek betöltése…',none:'Itt nem találtunk helyet.',
   err:'A helyeket nem sikerült betölteni. Kérjük, próbálja újra.',places:'Helyek',towns:'Települések és címek',
   oneNote:'Az Allegro One Boxai csak Csehországban vannak, és a DPD Pickup hálózat részei.',
   abroadT:function(c){return 'Zásilkovna – '+c},abroad:'Az ország Zásilkovna (Packeta) átvételi pontjai és Z-BOX-ai a Packeta hivatalos térképén találhatók.',open:'A Packeta térkép megnyitása',
   know:'Szállítók',price:'Szállítási díj',soon:'hamarosan',show:'Megjelenítés a térképen',
   zas:['Személyes átvételi pontok és Z-BOX-ok','Átvétel az SMS-ben vagy az alkalmazásban kapott kóddal'],
   one:['One Box csomagautomaták','A DPD Pickup hálózat része Csehországban'],
   dpd:['DPD Pickup üzletek és csomagautomaták','Csehország, Szlovákia, Magyarország és Lengyelország']}
 };
 var LANG=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';
 var X=T[LANG]||T.cs;

 var IC={
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5"/></svg>'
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
      ['cz','sk','hu','pl'].map(function(c){return '<button type="button" class="okpn-chip'+(c==='cz'?' is-on':'')+'" data-c="'+c+'" aria-pressed="'+(c==='cz')+'" aria-label="'+esc(X.cn[c])+'" title="'+esc(X.cn[c])+'">'+flagSvg(c)+'</button>'}).join('')+
     '</div></fieldset>'+
     '<p class="okpn-note" hidden></p>'+
    '</aside>'+
    '<div class="okpn-main">'+
     '<div class="okpn-own">'+
      '<div class="okpn-list"><ul class="okpn-items" aria-live="polite" aria-label="'+esc(X.list)+'"></ul></div>'+
      '<div class="okpn-map" role="region" aria-label="'+esc(X.list)+'"></div>'+
     '</div>'+
     '<div class="okpn-ext" hidden></div>'+
    '</div>'+
   '</div>'+
  '</div>'+
  '<div class="okpn-know"><h2>'+esc(X.know)+'</h2><div class="okpn-cards">'+
   card('zas','Zásilkovna','zasilkovna.webp',X.zas)+card('dpd','DPD Pickup','dpd-pickup.webp',X.dpd)+card('one','One by Allegro','one-box.webp',X.one)+
  '</div></div>';

 function logo(k,name,cls){var l=LOGO[k];return '<img class="'+cls+'" src="'+(window.__oklaAssetBase||'')+'v91/img/pickup/'+l[0]+'" alt="'+esc(name)+'" width="'+l[1]+'" height="'+l[2]+'" decoding="async">'}
 function radio(k,name,on){return '<label class="okpn-radio okpn-radio--'+k+'"><input type="radio" name="okpn-carrier" value="'+k+'"'+(on?' checked':'')+'><span class="okpn-radio__dot"></span>'+logo(k,name,'okpn-radio__logo')+'</label>'}
 /* photos: official ones from zasilkovna.cz, dpd.com and Allegro's press kit */
 function card(k,name,photo,bul){
  var pr=k==='zas'?'<span class="okpn-card__price" data-live="zas">…</span>':(PRICE[k]?'<span class="okpn-card__price">'+esc(PRICE[k])+'</span>':'');
  var pic=photo?'<div class="okpn-card__pic"><img src="'+(window.__oklaAssetBase||'')+'v91/img/pickup/'+photo+'" alt="" width="720" height="450" loading="lazy" decoding="async"></div>':'';
  return '<article class="okpn-card okpn-card--'+k+(photo?'':' okpn-card--nopic')+'">'+pic+'<div class="okpn-card__body">'+
   '<h3><button type="button" class="okpn-card__t" data-carrier="'+k+'">'+logo(k,name,'okpn-card__logo')+'</button></h3>'+
   '<ul>'+bul.map(function(b){return '<li>'+esc(b)+'</li>'}).join('')+'</ul>'+
   (pr?'<p class="okpn-card__pl"><b>'+esc(X.price)+'</b>'+pr+'</p>':'')+'</div></article>';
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
 var EMPTY={type:'FeatureCollection',features:[]};
 var curMode=null,curCountry=null,local=[],localReady=false,byId={},dpdCache={};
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
 /* zas = Zásilkovna from the shop (Czechia only), dpd = DPD Pickup (all four countries), one = One Boxes (Czechia only); null = a link card */
 function mode(){if(state.carrier==='one')return 'one';if(state.carrier==='dpd')return 'dpd';return state.country==='cz'?'zas':null}
 function modeCountry(m){return m==='one'?'cz':state.country}
 function render(){
  var m=mode(),own=!!m;
  root.classList.toggle('is-own',own);
  $('.okpn-own').hidden=!own;$('.okpn-search').hidden=!own;
  $('.okpn-countries').hidden=state.carrier==='one';
  var ext=$('.okpn-ext'),note=$('.okpn-note');
  note.hidden=state.carrier!=='one';if(state.carrier==='one')note.textContent=X.oneNote;
  if(own){ext.hidden=true;ext.innerHTML='';ensureMap();return}
  ext.hidden=false;
  ext.className='okpn-ext okpn-ext--link';
  ext.innerHTML='<div class="okpn-abroad"><p>'+esc(X.abroad)+'</p>'+
   '<a href="'+PACKETA[state.country]+'" target="_blank" rel="noopener">'+esc(X.open)+'</a></div>';
 }

 /* ---------- live numbers for the head and the card ---------- */
 function loadStats(){
  /* the Zásilkovna colour, as the shop's checkout shows it (used for the map) */
  getJSON(API+'getShippingMethods/?methodId='+METHOD).then(function(p){
   var c=(p.carriers||[]).filter(function(x){return x.key==='s119'})[0];if(!c)return;
   if(/^[0-9a-f]{6}$/i.test(c.backgroundColor||'')){BRAND.zas='#'+c.backgroundColor;if(mapReady&&curMode==='zas')paint('zas')}
  }).catch(function(){});
  getJSON(API+'index/?carrierKey=s119&quadKey=1').then(function(p){
   var n=(p.data||[]).reduce(function(a,d){return a+(d.size||(d.id?1:0))},0);
   if(n>=500){var li=root.querySelector('[data-k=c1] span');li.innerHTML=X.c1n(round100(n))}
  }).catch(function(){});
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+VIEW.cz.center[0]+'&lat='+VIEW.cz.center[1]).then(function(p){
   var pt=(p.pickupPoints||[])[0];if(!pt||!pt.priceWithTaxFormatted)return;
   priceLabel=pt.priceWithTaxFormatted;var free=/zdarma|zadarmo|free|ingyen/i.test(priceLabel);
   var li=root.querySelector('[data-k=c2]');li.querySelector('span').innerHTML=free?X.c2free:X.c2p(esc(priceLabel));li.hidden=false;
   var cp=root.querySelector('[data-live=zas]');if(cp)cp.textContent=free?X.free.toLowerCase():priceLabel;
  }).catch(function(){var cp=root.querySelector('[data-live=zas]');if(cp)cp.textContent=''});
 }

 /* ---------- DPD Pickup data: DPD's documented public export for e-shops (pickup.dpd.cz/integrace), loaded per country on demand ---------- */
 function tc(s){s=String(s||'').trim();if(s.length<3||s!==s.toUpperCase()||s===s.toLowerCase())return s;return s.toLowerCase().replace(/(^|[\s\-\/.(])(\S)/g,function(m,a,b){return a+b.toUpperCase()})}
 function zip(z,cc){z=String(z||'').replace(/\s+/g,'');if(!/^\d{5}$/.test(z))return z;return cc==='cz'||cc==='sk'?z.slice(0,3)+' '+z.slice(3):cc==='pl'?z.slice(0,2)+'-'+z.slice(2):z}
 function fold(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
 function dpdData(cc){
  if(dpdCache[cc])return dpdCache[cc];
  var lang=LANG==='cs'||LANG==='sk'||LANG==='hu'?LANG:'en';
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
 var CLUSTER_PAINT={'circle-color':'#0859d8','circle-stroke-color':'#ffffff','circle-stroke-width':3};
 var LABEL_LAYOUT={'text-font':['Noto Sans Bold'],'text-size':12,'text-allow-overlap':true,'text-ignore-placement':true};
 var SEL_PAINT={'circle-radius':13,'circle-color':'rgba(8,89,216,.18)','circle-stroke-color':'#0859d8','circle-stroke-width':2};
 function ensureMap(){
  if(map){setTimeout(function(){map.resize()},30);applyMode();return}
  var box=$('.okpn-map');
  loadML().then(function(){
   if(map)return;
   var v=VIEW[modeCountry(mode()||'zas')]||VIEW.cz;
   map=new maplibregl.Map({container:box,style:STYLE,center:v.center,zoom:v.zoom,minZoom:4,maxZoom:18,attributionControl:{compact:true},cooperativeGestures:false,dragRotate:false,pitchWithRotate:false,touchPitch:false});
   map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
   map.addControl(new maplibregl.GeolocateControl({positionOptions:{enableHighAccuracy:false},trackUserLocation:false,showUserLocation:true}),'bottom-right');
   map.on('load',function(){
    /* Zásilkovna: clusters and points come ready-made from the shop, tile by tile */
    map.addSource('okpn',{type:'geojson',data:EMPTY});
    map.addLayer({id:'okpn-cl',type:'circle',source:'okpn',filter:['==',['get','k'],'c'],paint:Object.assign({'circle-radius':['step',['get','n'],15,10,17,100,20,1000,24]},CLUSTER_PAINT)});
    map.addLayer({id:'okpn-cl-n',type:'symbol',source:'okpn',filter:['==',['get','k'],'c'],layout:Object.assign({'text-field':['get','label']},LABEL_LAYOUT),paint:{'text-color':'#ffffff'}});
    map.addLayer({id:'okpn-sel',type:'circle',source:'okpn',filter:['==',['get','id'],-1],paint:SEL_PAINT});
    map.addLayer({id:'okpn-pt',type:'circle',source:'okpn',filter:['==',['get','k'],'p'],paint:{
     'circle-radius':['interpolate',['linear'],['zoom'],12,5,16,8],
     'circle-color':['case',['!=',['get','status'],'available'],'#9aa5b4',['==',['get','type'],'box'],'#0b2540','#0859d8'],
     'circle-stroke-color':'#ffffff','circle-stroke-width':2}});
    /* DPD Pickup / One Boxes: the whole country at once, clustered by the map */
    map.addSource('okpnd',{type:'geojson',data:EMPTY,cluster:true,clusterRadius:48,clusterMaxZoom:13});
    map.addLayer({id:'okpnd-cl',type:'circle',source:'okpnd',filter:['has','point_count'],paint:Object.assign({'circle-radius':['step',['get','point_count'],15,10,17,100,20,1000,24]},CLUSTER_PAINT)});
    map.addLayer({id:'okpnd-cl-n',type:'symbol',source:'okpnd',filter:['has','point_count'],layout:Object.assign({'text-field':['case',['<',['get','point_count'],100],['to-string',['get','point_count']],
     ['concat',['to-string',['*',['floor',['/',['get','point_count'],100]],100]],'+']]},LABEL_LAYOUT),paint:{'text-color':'#ffffff'}});
    map.addLayer({id:'okpnd-sel',type:'circle',source:'okpnd',filter:['==',['get','id'],'-'],paint:SEL_PAINT});
    map.addLayer({id:'okpnd-pt',type:'circle',source:'okpnd',filter:['!',['has','point_count']],paint:{
     'circle-radius':['interpolate',['linear'],['zoom'],12,5,16,8],
     'circle-color':['case',['==',['get','box'],1],'#0b2540','#0859d8'],
     'circle-stroke-color':'#ffffff','circle-stroke-width':2}});
    mapReady=true;
    ['okpn-cl','okpn-pt','okpnd-cl','okpnd-pt'].forEach(function(id){
     map.on('mouseenter',id,function(){map.getCanvas().style.cursor='pointer'});
     map.on('mouseleave',id,function(){map.getCanvas().style.cursor=''});
    });
    map.on('click','okpn-cl',function(e){var f=e.features[0];map.easeTo({center:f.geometry.coordinates,zoom:Math.min(map.getZoom()+2.2,16)})});
    map.on('click','okpn-pt',function(e){var f=e.features[0];select(f.properties.id,f.geometry.coordinates,false)});
    map.on('click','okpnd-cl',function(e){
     var f=e.features[0],c=f.geometry.coordinates,fb=function(){map.easeTo({center:c,zoom:Math.min(map.getZoom()+2.2,16)})};
     try{Promise.resolve(map.getSource('okpnd').getClusterExpansionZoom(f.properties.cluster_id)).then(function(z){map.easeTo({center:c,zoom:Math.min((z||map.getZoom()+2)+0.3,16)})},fb)}catch(x){fb()}
    });
    map.on('click','okpnd-pt',function(e){var f=e.features[0];select(f.properties.id,f.geometry.coordinates,false)});
    map.on('moveend',onMove);
    applyMode();
   });
   map.on('error',function(){});
  }).catch(function(){box.innerHTML='<p class="okpn-err">'+esc(X.err)+'</p>'});
 }
 function rgba(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
 function paint(m){
  var c=BRAND[m],d=DARK[m],z=m==='zas',L=z?'okpn':'okpnd';
  map.setPaintProperty(L+'-cl','circle-color',c);
  map.setPaintProperty(L+'-sel','circle-color',rgba(c,.18));map.setPaintProperty(L+'-sel','circle-stroke-color',c);
  map.setPaintProperty(L+'-pt','circle-color',z?['case',['!=',['get','status'],'available'],'#9aa5b4',['==',['get','type'],'box'],d,c]:['case',['==',['get','box'],1],d,c]);
 }
 function vis(ids,on){ids.forEach(function(id){map.setLayoutProperty(id,'visibility',on?'visible':'none')})}
 function applyMode(){
  if(!mapReady)return;
  var m=mode();if(!m)return;
  var cc=modeCountry(m);
  if(m===curMode&&cc===curCountry)return;
  var prevCountry=curCountry,first=curMode===null;
  curMode=m;curCountry=cc;selId=null;local=[];localReady=false;byId={};
  if(popup){popup.remove();popup=null}
  var inp=$('.okpn-search input');if(inp)inp.value='';
  var zas=m==='zas';
  vis(['okpn-cl','okpn-cl-n','okpn-sel','okpn-pt'],zas);vis(['okpnd-cl','okpnd-cl-n','okpnd-sel','okpnd-pt'],!zas);paint(m);
  map.setFilter('okpn-sel',['==',['get','id'],-1]);map.setFilter('okpnd-sel',['==',['get','id'],'-']);
  map.getSource(zas?'okpnd':'okpn').setData(EMPTY);
  if(!first&&cc!==prevCountry){var v=VIEW[cc];map.jumpTo({center:v.center,zoom:v.zoom})}
  if(zas){onMove();return}
  var ul=$('.okpn-items');ul.innerHTML='<li class="okpn-msg">'+esc(X.loading)+'</li>';
  dpdData(cc).then(function(all){
   if(curMode!==m||curCountry!==cc)return;
   local=m==='one'?all.filter(function(p){return p.one}):all;localReady=true;
   local.forEach(function(p){byId[p.id]=p});
   map.getSource('okpnd').setData({type:'FeatureCollection',features:local.map(function(p){return {type:'Feature',geometry:{type:'Point',coordinates:[p.lng,p.lat]},properties:{id:p.id,box:p.box?1:0}}})});
   localList();
  }).catch(function(){if(curMode===m&&curCountry===cc)ul.innerHTML='<li class="okpn-msg">'+esc(X.err)+'</li>'});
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
  moveT=setTimeout(function(){if(curMode==='zas'){drawTiles();loadList()}else if(curMode&&localReady){localList()}},180);
 }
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
  var c=map.getCenter(),seq=++listSeq,ul=$('.okpn-items');
  ul.classList.add('is-busy');
  getJSON(API+'findByLocation/?carrierKey=s119&lng='+c.lng.toFixed(5)+'&lat='+c.lat.toFixed(5)).then(function(p){
   if(seq!==listSeq||curMode!=='zas')return;
   lastPts=p.pickupPoints||[];renderList(lastPts.map(fromZas));
  }).catch(function(){if(seq===listSeq&&curMode==='zas'){ul.innerHTML='<li class="okpn-msg">'+esc(X.err)+'</li>'}}).then(function(){ul.classList.remove('is-busy')});
 }
 function localList(){
  var c=map.getCenter(),k=Math.cos(c.lat*Math.PI/180),best=[];
  for(var i=0;i<local.length;i++){var p=local[i],dx=(p.lng-c.lng)*k,dy=p.lat-c.lat,d=dx*dx+dy*dy;
   if(best.length<20||d<best[best.length-1][0]){best.push([d,p]);best.sort(function(a,b){return a[0]-b[0]});if(best.length>20)best.pop()}}
  renderList(best.map(function(b){return fromDpd(b[1])}));
 }
 function renderList(pts){
  var ul=$('.okpn-items');
  if(!pts.length){ul.innerHTML='<li class="okpn-msg">'+esc(X.none)+'</li>';return}
  ul.innerHTML=pts.map(function(p){
   return '<li><button type="button" class="okpn-item'+(p.id===selId?' is-sel':'')+(p.off?' is-off':'')+'" data-id="'+esc(p.id)+'" data-lng="'+p.lng+'" data-lat="'+p.lat+'">'+
    '<strong>'+esc(p.name)+'</strong><span class="okpn-item__ad">'+esc(p.ad)+'</span>'+
    '<span class="okpn-item__meta">'+esc([p.badge,p.hours].filter(Boolean).join(' · '))+'</span>'+
    (p.off?'<span class="okpn-item__off">'+esc(X.off)+'</span>':'')+
   '</button></li>';
  }).join('');
  ul.querySelectorAll('.okpn-item').forEach(function(b){b.addEventListener('click',function(){
   select(b.getAttribute('data-id'),[+b.getAttribute('data-lng'),+b.getAttribute('data-lat')],true);
  })});
 }
 var popup=null;
 function showPop(p){
  if(!p)return;
  if(popup)popup.remove();
  popup=new maplibregl.Popup({offset:14,closeButton:true,maxWidth:'280px',className:'okpn-pop'}).setLngLat([p.lng,p.lat]).setHTML(
   '<strong>'+esc(p.name)+'</strong><span>'+esc(p.ad)+'</span>'+
   '<span class="okpn-pop__meta">'+esc([p.badge,p.hours].filter(Boolean).join(' · '))+'</span>'+
   (p.off?'<span class="okpn-item__off">'+esc(X.off)+'</span>':'')+
   (p.price?'<em>'+esc(p.price)+'</em>':'')).addTo(map);
 }
 function select(id,ll,fly){
  id=String(id);selId=id;
  var zas=curMode==='zas';
  if(mapReady){if(zas)map.setFilter('okpn-sel',['==',['get','id'],+id]);else map.setFilter('okpnd-sel',['==',['get','id'],id])}
  $('.okpn-items').querySelectorAll('.okpn-item').forEach(function(b){b.classList.toggle('is-sel',b.getAttribute('data-id')===id)});
  if(fly)map.flyTo({center:ll,zoom:Math.max(map.getZoom(),16),speed:1.4});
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
   var it=items[i];if(!it||!map)return;close();inp.value=it.v.name;
   if(it.k==='l'){if(it.v.c)map.flyTo({center:it.v.c,zoom:it.v.n>40?12:13,speed:1.6});else map.fitBounds(bounds(it.v.bounds),{padding:40,maxZoom:15,duration:900})}
   else if(it.k==='d'){select(it.v.id,[it.v.lng,it.v.lat],true)}
   else{lastPts=[it.v].concat(lastPts.filter(function(x){return x.id!==it.v.id}));select(it.v.id,[it.v.loc.lng,it.v.loc.lat],true)}
  }
  function show(L,P,pk){
   items=[];var h='';
   if(L.length){h+='<p class="okpn-sugg__h">'+esc(X.towns)+'</p>';L.forEach(function(l){items.push({k:'l',v:l});h+='<button type="button" role="option" data-i="'+(items.length-1)+'"><span><b>'+esc(l.name)+'</b><small>'+esc(l.subname||'')+'</small></span></button>'})}
   if(P.length){h+='<p class="okpn-sugg__h">'+esc(X.places)+'</p>';P.forEach(function(pt){items.push({k:pk,v:pt});h+='<button type="button" role="option" data-i="'+(items.length-1)+'"><span><b>'+esc(pt.name)+'</b><small>'+esc(addr(pt))+'</small></span></button>'})}
   if(!h){h='<p class="okpn-sugg__none">'+esc(X.none)+'</p>'}
   sug.innerHTML=h;sug.hidden=false;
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
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(items.length)pick(0)}else if(e.key==='Escape'){close()}});
  inp.addEventListener('blur',function(){setTimeout(close,150)});
 }

 /* ---------- start ---------- */
 if(!mount()){
  var tries=0,iv=setInterval(function(){if(mount()||++tries>40)clearInterval(iv)},150);
  document.addEventListener('DOMContentLoaded',mount);
 }
})();
