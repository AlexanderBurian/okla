/* Okla – three homepage sections in the Best Buy manner, with our own products (okla_home_showcase.css):
   1. #okla-gifts (high up, right under the category circles): two white cards, "Vánoční dárky, které potěší" and
      "Dárky pro každého na seznamu", each with four tiles - our products on a deep blue stage with a yellow gift
      (pictures v91/img/gifts/*.webp, made from the shop's own product photos) - each tile opens its category;
   2. #okla-explore (right above the "Novinky" product row): a white card "Vyberte techniku podle oboru" with chips of
      four categories, a big photo of the chosen one and round tiles of its subcategories (names from Shoptet's menu,
      photos of their products from okla_subcats.js; a category with few subcategories is filled up with its own
      products), and next to it a blue panel "Objevte nápady a inspiraci…" leading to the magazine;
   3. #okla-trust (lower, before the brands strip): "Nakupujte s klidem" - the yellow gift and four true promises of the
      shop (free delivery from the shop's own limit, the 5 % for registered customers, the 2-year warranty, 14-day returns).
   Phones: the same sections, laid out for a narrow screen (cards one under another, tiles in a grid, the panel's
   pictures in a row under its text). Texts in Czech, Slovak, English and Hungarian like the rest of the web; the
   names of categories and products come from the shop and are translated by okla_i18n.js. */
(function(){
 'use strict';
 if(window.__oklaHomeShowcaseV1)return;window.__oklaHomeShowcaseV1=true;
 if(location.pathname!=='/'&&location.pathname!=='')return;
 var base=window.__oklaAssetBase||'';
 function lang(){var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||window.OKLA_LANG||'cs';return /^(cs|sk|en|hu)$/.test(l)?l:'cs'}
 var L=lang();
 function t(o){return o[L]||o.cs}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function own(e){e.setAttribute('data-okla-i18n-skip','');return e}
 function img(src,alt,cls){var i=el('img',cls);i.src=src;i.alt=alt||'';i.loading='lazy';i.decoding='async';return i}

 /* ---------- 1. gift cards ---------- */
 var GIFTS=[
  {title:{cs:'Vánoční dárky, které potěší',sk:'Vianočné darčeky, ktoré potešia',en:'Christmas gifts they will love',hu:'Karácsonyi ajándékok, amelyek örömet szereznek'},tiles:[
   {img:'tech',url:'/elektronicke-multitooly/',label:{cs:'Pro technické nadšence',sk:'Pre technických nadšencov',en:'For tech enthusiasts',hu:'Technikarajongóknak'}},
   {img:'dilna',url:'/merici-technika-a-naradi/',label:{cs:'Pro kutily a dílnu',sk:'Pre kutilov a dielňu',en:'For DIY and the workshop',hu:'Barkácsolóknak és a műhelybe'}},
   {img:'bastl',url:'/esp32-a-vyvojove-desky/',label:{cs:'Pro bastlíře a programátory',sk:'Pre bastličov a programátorov',en:'For makers and coders',hu:'Makereknek és programozóknak'}},
   {img:'oprava',url:'/endoskopy-a-inspekcni-kamery/',label:{cs:'Pro opraváře',sk:'Pre opravárov',en:'For repairers',hu:'Szerelőknek'}}
  ]},
  {title:{cs:'Dárky pro každého na seznamu',sk:'Darčeky pre každého na zozname',en:'Gifts for everyone on your list',hu:'Ajándék mindenkinek a listán'},tiles:[
   {img:'domov',url:'/chytra-elektronika/',label:{cs:'Pro chytrou domácnost',sk:'Pre inteligentnú domácnosť',en:'For the smart home',hu:'Okosotthonba'}},
   {img:'design',url:'/designove-gadgety/',label:{cs:'Pro milovníky designu',sk:'Pre milovníkov dizajnu',en:'For design lovers',hu:'Dizájnkedvelőknek'}},
   {img:'kancl',url:'/prakticke-vychytavky/',label:{cs:'Do domácí kanceláře',sk:'Do domácej kancelárie',en:'For the home office',hu:'Az otthoni irodába'}},
   {img:'dum',url:'/vlhkost-a-kvalita-vody/',label:{cs:'Pro dům a stavbu',sk:'Pre dom a stavbu',en:'For home and building',hu:'Házba és építkezéshez'}}
  ]}
 ];
 function buildGifts(){
  var sec=el('section');sec.id='okla-gifts';sec.setAttribute('aria-label',t({cs:'Tipy na dárky',sk:'Tipy na darčeky',en:'Gift ideas',hu:'Ajándékötletek'}));
  GIFTS.forEach(function(g){
   var card=el('div','okg-card');card.appendChild(own(el('h2','okg-title',t(g.title))));
   var grid=el('div','okg-grid');
   g.tiles.forEach(function(x){
    var a=el('a','okg-tile');a.href=x.url;
    var pic=el('span','okg-pic');pic.appendChild(img(base+'v91/img/gifts/'+x.img+'.webp',''));
    a.append(pic,own(el('span','okg-label',t(x.label))));grid.appendChild(a);
   });
   card.appendChild(grid);sec.appendChild(card);
  });
  return sec;
 }

 /* ---------- 2. explore by field + inspiration panel ---------- */
 var FIELDS=[
  {cat:'/merici-technika-a-naradi/',photo:'v91/img/gifts/explore-measure.webp',chip:{cs:'Měření',sk:'Meranie',en:'Measuring',hu:'Mérés'}},
  {cat:'/elektronicke-multitooly/',photo:'v91/img/side/okla-multi-left.webp',chip:{cs:'Multitooly',sk:'Multitooly',en:'Multitools',hu:'Multitoolok'}},
  {cat:'/prakticke-vychytavky/',photo:'v91/img/side/okla-gadget-left.webp',chip:{cs:'Vychytávky',sk:'Vychytávky',en:'Handy gadgets',hu:'Praktikus kütyük'}},
  {cat:'/prislusenstvi/',photo:'v91/img/side/okla-gadget-right.webp',chip:{cs:'Příslušenství',sk:'Príslušenstvo',en:'Accessories',hu:'Kiegészítők'}}
 ];
 var ALL={cs:'Zobrazit vše',sk:'Zobraziť všetko',en:'Show all',hu:'Összes megtekintése'};
 var TILE_COUNT=6;   /* subcategories (and products to fill up), then "Zobrazit vše" */
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return String(u||'')}}
 /* Shoptet's listing photos are 100 px; the same address gives a sharper one for the round tiles */
 function sharp(u){return String(u||'').replace(/([?&])x=\d+&y=\d+/,'$1x=240&y=240')}
 function circle(href,label,cls){
  var a=el('a','oke-tile'+(cls?' '+cls:''));a.href=href;
  var c=el('span','oke-circle');var i=el('img');i.alt='';i.decoding='async';c.appendChild(i);
  a.append(c,el('span','oke-name',label));return {a:a,img:i};
 }
 function fillTiles(box,f){
  box.innerHTML='';box.scrollLeft=0;
  var S=window.oklaSubcats;
  var subs=(S&&S.list?S.list(f.cat):[])||[];
  subs=subs.slice(0,TILE_COUNT);
  var made={};
  subs.forEach(function(s){var c=circle(s.href,s.label);made[path(s.href)]=c;box.appendChild(c.a)});
  var allTile=circle(f.cat,t(ALL),'oke-tile--all');own(allTile.a.querySelector('.oke-name'));
  allTile.a.querySelector('.oke-circle').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  box.appendChild(allTile.a);
  var used={};
  var pics=(S&&S.images&&subs.length)?S.images(f.cat,subs):Promise.resolve({});
  pics.then(function(map){
   Object.keys(made).forEach(function(h){var src=map&&map[h];if(src){made[h].img.src=sharp(src);used[src]=1}else made[h].a.classList.add('is-empty')});
   var need=TILE_COUNT-subs.length;
   if(need<=0||!S||!S.products)return;
   return S.products(f.cat).then(function(items){
    (items||[]).filter(function(p){return p.s&&!used[p.s]}).slice(0,need).forEach(function(p){
     var c=circle(p.u,p.t,'oke-tile--product');c.img.src=sharp(p.s);box.insertBefore(c.a,allTile.a);
    });
   });
  }).catch(function(){});
 }
 function dragScroll(box){
  var down=false,moved=false,x0=0,s0=0;
  box.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;x0=e.clientX;s0=box.scrollLeft});
  window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-x0;if(Math.abs(dx)>5){moved=true;box.classList.add('is-dragging')}if(moved)box.scrollLeft=s0-dx});
  window.addEventListener('pointerup',function(){if(!down)return;down=false;setTimeout(function(){box.classList.remove('is-dragging')},0)});
  box.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  box.addEventListener('dragstart',function(e){e.preventDefault()});
 }
 function buildExplore(){
  var sec=el('section');sec.id='okla-explore';
  var card=el('div','oke-card');
  card.appendChild(own(el('h2','oke-title',t({cs:'Vyberte techniku podle oboru',sk:'Vyberte techniku podľa odboru',en:'Find tech for your field',hu:'Válasszon technikát szakterület szerint'}))));
  var chips=el('div','oke-chips');chips.setAttribute('role','tablist');
  var body=el('div','oke-body');
  var photo=el('a','oke-photo');photo.tabIndex=-1;photo.setAttribute('aria-hidden','true');var pimg=el('img');pimg.alt='';pimg.decoding='async';photo.appendChild(pimg);
  var tiles=el('div','oke-tiles');tiles.setAttribute('role','tabpanel');
  body.append(photo,tiles);
  var active=-1,started=false;
  function choose(i){
   if(i===active)return;active=i;var f=FIELDS[i];
   [].forEach.call(chips.children,function(b,j){b.classList.toggle('is-active',j===i);b.setAttribute('aria-selected',j===i?'true':'false')});
   photo.href=f.cat;pimg.src=base+f.photo;
   if(started)fillTiles(tiles,f);
  }
  FIELDS.forEach(function(f,i){
   var b=own(el('button','oke-chip',t(f.chip)));b.type='button';b.setAttribute('role','tab');
   b.addEventListener('click',function(){choose(i)});chips.appendChild(b);
  });
  card.append(chips,body);
  dragScroll(tiles);
  /* the inspiration panel */
  var panel=el('div','oke-panel');
  var txt=el('div','oke-panel__text');
  var h=own(el('p','oke-panel__title'));var em=el('em',null,t({cs:'Objevte',sk:'Objavte',en:'Discover',hu:'Fedezzen fel'}));
  h.append(em,document.createTextNode(t({cs:' nápady a inspiraci pro váš další projekt.',sk:' nápady a inšpiráciu pre váš ďalší projekt.',en:' ideas and inspiration for your next project.',hu:' ötleteket és inspirációt a következő projektjéhez.'})));
  var btn=own(el('a','oke-panel__btn',t({cs:'Číst magazín',sk:'Čítať magazín',en:'Read the magazine',hu:'Magazin olvasása'})));btn.href='/nase-novinky/';
  txt.append(h,btn);panel.appendChild(txt);
  [['oke-shot oke-shot--a','v91/img/catc/multitooly.webp','/elektronicke-multitooly/',{cs:'Elektronické multitooly',sk:'Elektronické multitooly',en:'Electronic multitools',hu:'Elektronikus multitoolok'}],
   ['oke-shot oke-shot--b','v91/img/deals/th104.webp','/merici-technika-a-naradi/',{cs:'Měřicí technika',sk:'Meracia technika',en:'Measuring instruments',hu:'Mérőműszerek'}],
   ['oke-shot oke-shot--c','v91/img/promo/lilygo-hand.webp','/kapesni-platformy/',{cs:'Kapesní platformy',sk:'Vreckové platformy',en:'Pocket platforms',hu:'Zsebplatformok'}]].forEach(function(s){
   var a=el('a',s[0]);a.href=s[2];a.setAttribute('aria-label',t(s[3]));a.appendChild(img(base+s[1],''));panel.appendChild(a);
  });
  sec.append(card,panel);
  choose(0);
  function start(){if(started)return;started=true;fillTiles(tiles,FIELDS[active])}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();start()}},{rootMargin:'600px'});io.observe(sec)}
  else setTimeout(start,2000);
  return sec;
 }

 /* ---------- 3. shop with confidence ---------- */
 function kc(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
 function freeFrom(){
  var dl=window.dataLayer||[];
  for(var i=dl.length-1;i>=0;i--){var s=dl[i]&&dl[i].shoptet;if(s&&s.cartInfo&&+s.cartInfo.freeShippingFrom>0){
   var cur=(s.currencyInfo&&(s.currencyInfo.symbol||s.currencyInfo.code))||'Kč';return kc(+s.cartInfo.freeShippingFrom)+' '+cur}}
  return '2 000 Kč';
 }
 function buildTrust(){
  var sec=el('section');sec.id='okla-trust';own(sec);
  var head=el('div','okt-head');head.append(img(base+'v91/img/promo/storewide-gift.webp','','okt-gift'),el('h2','okt-title',t({cs:'Nakupujte s klidem',sk:'Nakupujte s pokojom',en:'Shop with confidence',hu:'Vásároljon nyugodtan'})));
  var list=el('ul','okt-list');var lim=freeFrom();
  [[{cs:'Doprava zdarma',sk:'Doprava zadarmo',en:'Free delivery',hu:'Ingyenes szállítás'},{cs:'Při nákupu od '+lim+'. Odesíláme zpravidla do 24 hodin v pracovní dny.',sk:'Pri nákupe od '+lim+'. Odosielame spravidla do 24 hodín v pracovné dni.',en:'On orders from '+lim+'. We usually ship within 24 hours on working days.',hu:lim+' feletti rendelésnél. Általában munkanapokon 24 órán belül feladjuk.'}],
   [{cs:'Doživotní sleva 5 %',sk:'Doživotná zľava 5 %',en:'5 % off for life',hu:'Életre szóló 5 % kedvezmény'},{cs:'Pro registrované zákazníky na všechny nákupy.',sk:'Pre registrovaných zákazníkov na všetky nákupy.',en:'For registered customers, on every order.',hu:'Regisztrált vásárlóinknak minden rendelésre.'}],
   [{cs:'2 roky záruka',sk:'2 roky záruka',en:'2-year warranty',hu:'2 év garancia'},{cs:'Na zboží pro spotřebitele. Reklamaci vyřídíte online.',sk:'Na tovar pre spotrebiteľov. Reklamáciu vybavíte online.',en:'On consumer goods. Claims are handled online.',hu:'Fogyasztói termékekre. A reklamációt online intézheti.'}],
   [{cs:'Vrácení do 14 dnů',sk:'Vrátenie do 14 dní',en:'14-day returns',hu:'14 napos visszaküldés'},{cs:'Bez udání důvodu. Zboží můžete rozbalit a vyzkoušet.',sk:'Bez udania dôvodu. Tovar môžete rozbaliť a vyskúšať.',en:'No reason needed. You can unpack and try the goods.',hu:'Indoklás nélkül. A terméket kibonthatja és kipróbálhatja.'}]
  ].forEach(function(x){var li=el('li','okt-item');li.append(el('strong','okt-item__title',t(x[0])),el('span','okt-item__text',t(x[1])));list.appendChild(li)});
  sec.append(head,list);return sec;
 }

 /* ---------- placement, kept when other scripts re-order the homepage ---------- */
 function novinkyHeading(main){
  var hs=main.querySelectorAll(':scope>.homepage-group-title');
  for(var i=0;i<hs.length;i++){if(/^\s*Novinky/.test(hs[i].textContent)||hs[i].classList.contains('homepage-products-heading-2'))return hs[i]}
  return main.querySelector(':scope>#okla-news-v55');
 }
 function spots(main){
  var circles=main.querySelector(':scope>#okla-cat-circles');
  return {
   gifts:circles?circles.nextElementSibling:null,
   explore:novinkyHeading(main),
   trust:main.querySelector(':scope>#okla-brands-v1')||null
  };
 }
 var tries=0;
 function mount(){
  var circles=document.getElementById('okla-cat-circles');if(!circles||!circles.parentNode)return false;
  var main=circles.parentNode;
  if(!novinkyHeading(main)&&tries<60)return false;
  var parts={gifts:buildGifts(),explore:buildExplore(),trust:buildTrust()};
  var moves=0;   /* another script wanting the same spot must not make the two move each other for ever */
  function put(node,ref){if(++moves>60)return;if(ref)main.insertBefore(node,ref);else main.appendChild(node)}
  function fix(){
   var s=spots(main);
   if(s.gifts!==parts.gifts&&circles.parentNode===main)put(parts.gifts,circles.nextElementSibling);
   if(s.explore&&s.explore!==parts.explore&&parts.explore.nextElementSibling!==s.explore)put(parts.explore,s.explore);
   if(s.trust){if(parts.trust.nextElementSibling!==s.trust)put(parts.trust,s.trust)}
   else if(parts.trust.parentNode!==main)put(parts.trust,null);
  }
  fix();
  var busy=false;
  if(window.MutationObserver)new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){busy=false;fix()},60)}).observe(main,{childList:true});
  setTimeout(fix,400);setTimeout(fix,1600);
  return true;
 }
 (function tick(){if(mount())return;if(++tries<100)setTimeout(tick,120)})();
})();
