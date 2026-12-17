/* Okla – homepage deal cards (Best Buy style, one heading per card) and, for guests, a sign-in strip among the product rows.
   Cards: our measuring instruments - title, what it measures, a cut-out photo of the product (the shop's own photo),
   the price and a "Nakoupit" button. The price written here is only the first paint: once the row comes into view the
   real price is read from each product page, and a product that no longer exists drops out. No discounts are claimed.
   Placement: the cards lower on the page (after the first two product sliders, before the warranty strip); the
   sign-in strip among the product rows (before the first extra row, after the shop's own rows). Both are kept in place when other scripts re-order the sections. */
(function(){
 'use strict';
 if(window.__oklaHomeDealsV1)return;window.__oklaHomeDealsV1=true;
 if(location.pathname!=='/'&&location.pathname!=='')return;
 var base=window.__oklaAssetBase||'';
 var DEALS=[
  {url:'/fnirsi-fnb58/',img:'fnb58',title:'Nabíjí rychle?',claim:'Výkon USB-C nabíječky',price:2489,alt:'FNIRSI FNB58 USB tester rychlého nabíjení',copy:'za USB tester, který změří napětí, proud i výkon nabíječky.'},
  {url:'/fnirsi-lcr-p1/',img:'lcrp1',title:'Vadný díl?',claim:'Tranzistory i kondenzátory',price:1289,alt:'FNIRSI LCR-P1 tester součástek',copy:'za tester, který sám pozná součástku a změří její hodnoty.'},
  {url:'/aneng-th104/',img:'th104',title:'Kde uniká teplo?',claim:'Teplota povrchů na dálku',price:489,alt:'ANENG TH104 bezkontaktní infračervený teploměr',copy:'za bezkontaktní teploměr s barevným displejem pro rychlé hledání úniků tepla.'},
  {url:'/fnirsi-wmt-10/',img:'wmt10',title:'Suchá zeď?',claim:'Vlhkost zdiva i dřeva',price:1189,alt:'FNIRSI WMT-10 bezkontaktní vlhkoměr dřeva a zdiva',copy:'za bezkontaktní vlhkoměr dřeva a zdiva – měří bez vpichů, jen přiložením.'},
 ];
 /* the same cards lower on the page for the Flipper family: the three Flipper Zero sets and Flipper ONE (names, prices and
    photos are the shop's own; a product not in stock gets "Zobrazit" in place of "Nakoupit") */
 var FLIPPER=[
  {url:'/flipper-zero-multitool/',img:'flipper-zero',title:'Jeden do kapsy?',claim:'Flipper Zero',price:5290,alt:'Flipper Zero kapesní multitool',copy:'za kapesní multitool pro NFC, RFID a Sub-GHz.'},
  {url:'/flipper-zero-wi-fi-sada/',img:'flipper-wifi',title:'I přes Wi-Fi?',claim:'Flipper Zero + Wi-Fi Devboard',price:6590,alt:'Flipper Zero + Wi-Fi Devboard originální sada',copy:'za originální sadu Flipper Zero s Wi-Fi modulem ESP32-S2.'},
  {url:'/flipper-zero-full-set/',img:'flipper-fullset',title:'Všechno najednou?',claim:'Flipper Zero Full Set',price:7890,alt:'Flipper Zero Full Set',copy:'za Flipper Zero, Wi-Fi Devboard, SD kartu a pouzdro v jedné sadě.'},
  {url:'/flipper-one/',img:'flipper-one',title:'Ještě víc?',claim:'Flipper ONE',price:13990,alt:'Flipper ONE linuxový síťový multitool',copy:'za otevřený linuxový síťový multitool.',button:'Zobrazit'},
 ];
 function kc(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function buildDeals(list,id,label){
  var sec=el('section');sec.id=id;sec.setAttribute('aria-label',label);
  var track=el('div','okd-track');
  list.forEach(function(d){
   var card=el('article','okd-card');card.setAttribute('data-url',d.url);
   var t=el('h2','okd-title',d.title),c=el('p','okd-claim',d.claim);
   var il=el('a','okd-image');il.href=d.url;il.tabIndex=-1;il.setAttribute('aria-hidden','true');
   var img=el('img');img.src=base+'v91/img/deals/'+d.img+'.webp';img.alt='';img.loading='lazy';img.decoding='async';il.appendChild(img);
   var p=el('p','okd-copy'),s=el('strong','okd-price',kc(d.price));p.append(s,' '+d.copy);
   var bt=d.button||'Nakoupit',b=el('a','okd-button',bt);b.href=d.url;b.setAttribute('aria-label',bt+' – '+d.alt);
   card.append(t,c,il,p,b);track.appendChild(card);
  });
  sec.appendChild(track);return sec;
 }
 /* the real price from the product page (same shop), once, when the row comes near the screen */
 function livePrices(sec){
  var done=false;
  function run(){
   if(done)return;done=true;
   [].forEach.call(sec.querySelectorAll('.okd-card:not([data-okla-loop])'),function(card){
    /* from the shop's live index first (no download); the product page itself only for a product the index lacks */
    (window.oklaCatalogFind?window.oklaCatalogFind(card.getAttribute('data-url')):Promise.resolve(null)).then(function(p){
     if(p&&p.price>0)card.querySelector('.okd-price').textContent=kc(p.price);else page();
    });
    function page(){fetch(card.getAttribute('data-url'),{credentials:'same-origin'}).then(function(r){
     if(r.status===404||r.status===410){card.remove();return null}
     return r.ok?r.text():null;
    }).then(function(html){
     if(!html)return;
     var m=html.match(/itemprop="price"\s+content="([\d.]+)"/);
     if(m&&+m[1]>0)card.querySelector('.okd-price').textContent=kc(+m[1]);
    }).catch(function(){})}
   });
  }
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();run()}},{rootMargin:'300px'});io.observe(sec)}
  else setTimeout(run,1500);
 }
 function guest(){
  var dl=window.dataLayer||[];
  for(var i=0;i<dl.length;i++){var c=dl[i]&&dl[i].shoptet&&dl[i].shoptet.customer;if(c)return c.registered===false}
  return !!document.querySelector('a[href^="/login/"]');
 }
 function buildSignin(){
  /* Best Buy style: a heading, four true benefits of an Okla account with ticks, two buttons */
  var box=el('section');box.id='okla-signin-strip';box.setAttribute('aria-label','Zákaznický účet');
  /* account pictogram (PC): shown next to the sign-in text, Best Buy style */
  var av=document.createElementNS('http://www.w3.org/2000/svg','svg');av.setAttribute('viewBox','0 0 24 24');av.setAttribute('aria-hidden','true');av.setAttribute('class','oks-avatar');av.innerHTML='<circle cx="12" cy="8" r="3.4"/><path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"/>';
  box.appendChild(av);
  var main=el('div','oks-main');
  main.appendChild(el('h2','oks-title','Přihlaste se pro více výhod'));
  /* PC: the benefits as one plain line (no ticks) */
  main.appendChild(el('p','oks-sub','Doživotní sleva 5 % na všechny nákupy, přehled objednávek, sledování zásilky a snadná reklamace.'));
  /* Mobile: the same benefits as a ticked list */
  var ul=el('ul','oks-list');
  ['Doživotní sleva 5 %','Přehled objednávek','Sledování zásilky','Snadná reklamace'].forEach(function(t){
   var li=el('li','oks-item');
   var ic=document.createElementNS('http://www.w3.org/2000/svg','svg');ic.setAttribute('viewBox','0 0 24 24');ic.setAttribute('aria-hidden','true');ic.setAttribute('class','oks-tick');ic.innerHTML='<path d="m5 12.5 4.2 4.2L19 7"/>';
   li.append(ic,document.createTextNode(t));ul.appendChild(li);
  });
  main.appendChild(ul);
  var act=el('div','oks-actions');
  var a1=el('a','oks-btn oks-btn--primary','Přihlásit se');a1.href='/login/?backTo=%2F';
  var a2=el('a','oks-btn oks-btn--ghost','Vytvořit účet');a2.href='/registrace/';
  act.append(a1,a2);box.append(main,act);return box;
 }
 /* where the cards go: before the warranty strip, else before the third product heading, else before the magazine */
 function dealsRef(main){
  var w=main.querySelector(':scope>#okla-warranty');if(w)return w;
  var h=main.querySelectorAll(':scope>.homepage-group-title');if(h.length>2)return h[2];
  return main.querySelector(':scope>#okla-news-v55');
 }
 /* where the sign-in strip goes: before the first extra product row (okla_home_merge.js), else before the magazine */
 /* where the Flipper cards go: before the magazine, else at the end */
 function flipRef(main){return main.querySelector(':scope>#okla-news-v55')}
 function stripRef(main){
  return main.querySelector(':scope>.homepage-group-title[data-okla-row-copy]')||main.querySelector(':scope>#okla-news-v55');
 }
 /* in place = right before r, other Okla homepage sections between them allowed (deals, sign-in strip, promo can want
    the same spot; requiring "directly before" made them move each other for ever) */
 function before(node,r){var n=node.nextElementSibling;while(n&&n!==r&&/^(okla-deals|okla-flipper|okla-signin-strip|okla-promo-deals|okla-lilygo|okla-tech)$/.test(n.id))n=n.nextElementSibling;return n===r}
 function place(strip){var main=document.getElementById('okla-cat-circles').parentNode,r=stripRef(main);if(r)main.insertBefore(strip,r);else main.appendChild(strip)}
 function mount(){
  if(document.getElementById('okla-deals'))return true;
  var circles=document.getElementById('okla-cat-circles');if(!circles||!circles.parentNode)return false;
  var main=circles.parentNode;
  if(main.querySelectorAll(':scope>.okla-slider-shell').length<2&&tries<60)return false;
  var ref=dealsRef(main);if(!ref)return false;
  var deals=buildDeals(DEALS,'okla-deals','Měřicí přístroje Okla.cz');main.insertBefore(deals,ref);livePrices(deals);
  var flip=buildDeals(FLIPPER,'okla-flipper','Flipper Zero a Flipper ONE'),fr=flipRef(main);if(fr)main.insertBefore(flip,fr);else main.appendChild(flip);livePrices(flip);
  var strip=guest()?buildSignin():null;if(strip)place(strip);
  function fix(){
   if(deals.parentNode!==main)return;
   var r=dealsRef(main);if(r&&r!==deals&&!before(deals,r))main.insertBefore(deals,r);
   if(flip.parentNode===main){var f2=flipRef(main);if(f2?!before(flip,f2):main.lastElementChild!==flip){if(f2)main.insertBefore(flip,f2);else main.appendChild(flip)}}
   if(strip&&strip.parentNode===main){var sr=stripRef(main);if(sr?!before(strip,sr):main.lastElementChild!==strip)place(strip)}
  }
  if(window.MutationObserver)new MutationObserver(fix).observe(main,{childList:true});
  setTimeout(fix,300);setTimeout(fix,1500);
  return true;
 }
 var tries=0;
 (function tick(){if(mount())return;if(++tries<100)setTimeout(tick,120)})();
})();
