/* Okla – three homepage sections in the Best Buy manner, with our own products (okla_home_showcase.css):
   1. #okla-gifts (high up, right under the category circles): white cards of picture tiles, each opening its category -
      the tiles and the cards' headings are Shoptet banners (see below);
   2. #okla-explore (right above the "Novinky" product row): a white card "Vyberte techniku podle oboru" with chips of
      four categories and round tiles of its subcategories (names from Shoptet's menu,
      photos of their products from okla_subcats.js; a category with few subcategories is filled up with its own
      products), and next to it a blue panel "Objevte nápady a inspiraci…" leading to the magazine;
   3. #okla-trust (lower, right above the "Novinky" magazine): "Nakupujte s klidem" - the yellow gift and four true promises of the
      shop (free delivery from the shop's own limit, dispatch within 24 hours, the 2-year warranty, 14-day returns).
   No zoom on hover anywhere here.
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

 /* ---------- 1. gift cards ----------
    The tiles are Shoptet's own banners (Bannery > Doplňkové bannery, position "Patička" - the only homepage position
    that prints all of them: "Střed" stops at two and "Top" sits beside the carousel): picture with alt, link, the
    banner's title is the tile's label and the banner's text is the heading of the card it belongs to (tiles with the
    same text make one card, in the banners' order). Shoptet prints them in .footer-banners at the end of the homepage
    (hidden, okla_home_showcase.css); the labels are translated by okla_i18n.js like the rest of the page. */
 function readGiftBanners(){
  return Array.prototype.slice.call(document.querySelectorAll('.footer-banners .footer-banner>a[href]')).map(function(a){
   var img=a.querySelector('img'),title=a.querySelector('.extended-banner-title'),text=a.querySelector('.extended-banner-text');
   if(!img||!title)return null;
   return {a:a,img:img,label:title.textContent.trim(),card:text?text.textContent.trim():''};
  }).filter(Boolean);
 }
 function buildGifts(){
  var tiles=readGiftBanners();if(!tiles.length)return null;
  var sec=el('section');sec.id='okla-gifts';sec.setAttribute('aria-label',t({cs:'Tipy na dárky',sk:'Tipy na darčeky',en:'Gift ideas',hu:'Ajándékötletek'}));
  var grid=null,last=null;
  tiles.forEach(function(x){
   if(!grid||x.card!==last){
    var card=el('div','okg-card');if(x.card)card.appendChild(el('h2','okg-title',x.card));
    grid=el('div','okg-grid');card.appendChild(grid);sec.appendChild(card);last=x.card;
   }
   var a=el('a','okg-tile');a.href=x.a.getAttribute('href');
   var promo=x.a.getAttribute('data-ec-promo-id');if(promo)a.setAttribute('data-ec-promo-id',promo);
   /* Shoptet keeps the picture in data-src; the browser loads it lazily itself */
   var src=x.img.getAttribute('data-src');if(src){x.img.setAttribute('src',src);x.img.removeAttribute('data-src')}
   x.img.loading='lazy';x.img.decoding='async';x.img.removeAttribute('fetchpriority');
   var pic=el('span','okg-pic');pic.appendChild(x.img);
   a.append(pic,el('span','okg-label',x.label));grid.appendChild(a);
  });
  return sec;
 }

 /* ---------- 2. explore by field + inspiration panel ---------- */
 var FIELDS=[
  {cat:'/merici-pristroje/',chip:{cs:'Měření',sk:'Meranie',en:'Measuring',hu:'Mérés'}},
  {cat:'/vyvojove-desky/',chip:{cs:'Vývojové desky',sk:'Vývojové dosky',en:'Dev boards',hu:'Fejlesztői lapok'}},
  {cat:'/pocitacove-prislusenstvi/',more:['/mikroskopy/','/chytra-elektronika/','/autoelektronika/','/endoskopy/','/vyvojove-desky/','/merici-pristroje/'],chip:{cs:'PC příslušenství',sk:'PC príslušenstvo',en:'PC accessories',hu:'PC-kiegészítők'}},
  {cat:'/flipper-zero/',more:['/chytra-elektronika/','/pocitacove-prislusenstvi/','/mikroskopy/','/vyvojove-desky/','/endoskopy/','/autoelektronika/','/merici-pristroje/'],chip:{cs:'Flipper Zero',sk:'Flipper Zero',en:'Flipper Zero',hu:'Flipper Zero'}}
 ];
 var TILE_COUNT=16;  /* up to 16 tiles: the subcategories, filled up with the category's products (phones show the first six) */
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return String(u||'')}}
 /* Shoptet's listing photos are 100 px; the same address gives a sharper one for the round tiles */
 function sharp(u){return String(u||'').replace(/([?&])x=\d+&y=\d+/,'$1x=480&y=480')}
 /* our own clean cut-outs (v91/img/cut, from the shop's 1200 px originals) for the products that have one, keyed by
    the number Shoptet puts at the start of the photo's file name */
 var CUT={'443':'flipperone','49':'tdeckplus','280':'tencoder','211':'aos03','422-8':'2c23t','389':'th104','175':'a616','178':'g50',
  '271':'tdisplay','431-7':'tlora','274':'waveshare','184':'p80','181':'b313','416-7':'lcrp1','392':'kingbolen','386':'ec02',
  '217':'id32','223':'tv15','425-7':'fnb58','419-8':'wmt10','265':'gm8902',
  '166':'b60','172':'th06','193':'x41','205':'x18','214':'hm020','380':'hub5','383':'onten8108','395':'hw300','410':'paper410',
  '428-8':'tdeck868','43':'flipperzero','434-7':'tembedcc','437-7':'tdongle','440-4':'wifidev'};
 function photoOf(u,img){
  var m=String(u||'').match(/\/user\/shop\/[^/]+\/(\d+(?:-\d+)?)_/),k=m&&CUT[m[1]];
  if(k){img.classList.add('is-cut');return base+'v91/img/cut/'+k+'.webp'}
  return sharp(u);
 }
 /* the same round tile as the homepage category circles (okcc-*): grey circle, the photo in it, the name under it */
 function circle(href,label,cls){
  var a=el('a','oke-tile okcc-item'+(cls?' '+cls:''));a.href=href;
  var c=el('span','okcc-circle');var i=el('img','okcc-photo');i.alt='';i.decoding='async';c.appendChild(i);
  a.append(c,el('span','okcc-name',label));return {a:a,img:i};
 }
 function fillTiles(box,f){
  box.innerHTML='';box.scrollLeft=0;
  var S=window.oklaSubcats;
  var subs=(S&&S.list?S.list(f.cat):[])||[];
  subs=subs.slice(0,TILE_COUNT);
  var made={};
  subs.forEach(function(s){var c=circle(s.href,s.label);made[path(s.href)]=c;box.appendChild(c.a)});
  var used={};
  var pics=(S&&S.images&&subs.length)?S.images(f.cat,subs):Promise.resolve({});
  pics.then(function(map){
   Object.keys(made).forEach(function(h){var src=map&&map[h];if(src){made[h].img.src=photoOf(src,made[h].img);used[src]=1}else made[h].a.classList.add('is-empty')});
   var need=TILE_COUNT-subs.length;
   if(need<=0||!S||!S.products)return;
   /* the category's own products, then its subcategories' ones, then (a small category) products of related ones */
   var from=[f.cat].concat(subs.map(function(s){return s.href}),f.more||[]);
   return Promise.all(from.map(function(h){return S.products(h).catch(function(){return []})})).then(function(lists){
    var seen={};
    [].concat.apply([],lists).filter(function(p){var k=path(p.u);if(!p.s||used[p.s]||seen[k])return false;seen[k]=1;return true}).slice(0,need).forEach(function(p){
     var c=circle(p.u,p.t,'oke-tile--product');c.img.src=photoOf(p.s,c.img);box.appendChild(c.a);
    });
   });
  }).catch(function(){}).then(function(){box.dispatchEvent(new Event('scroll'))});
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
  /* the site's own chips (okla_card.css: .okla-row-chips .okla-bt__chip) */
  var chips=el('div','okla-row-chips okla-bt__chips oke-chips');chips.setAttribute('role','tablist');
  var body=el('div','oke-body');
  var tiles=el('div','oke-tiles');tiles.setAttribute('role','tabpanel');
  /* PC: the shop's blue arrow tabs to move the tiles (the next one glued to the card's right edge) */
  var wrap=el('div','oke-tiles-wrap');
  var prev=el('button','oke-arrow oke-arrow--prev'),next=el('button','oke-arrow oke-arrow--next');
  prev.type=next.type='button';
  prev.setAttribute('aria-label',t({cs:'Předchozí',sk:'Predchádzajúce',en:'Previous',hu:'Előző'}));
  next.setAttribute('aria-label',t({cs:'Další',sk:'Ďalšie',en:'Next',hu:'Következő'}));
  function step(){var c=tiles.querySelector('.oke-tile');return c?(c.getBoundingClientRect().width/(c.currentCSSZoom||1)+14)*2:240}
  prev.addEventListener('click',function(){tiles.scrollBy({left:-step(),behavior:'smooth'})});
  next.addEventListener('click',function(){tiles.scrollBy({left:step(),behavior:'smooth'})});
  function arrows(){var max=tiles.scrollWidth-tiles.clientWidth;prev.hidden=tiles.scrollLeft<=2;next.hidden=tiles.scrollLeft>=max-2}
  tiles.addEventListener('scroll',arrows,{passive:true});window.addEventListener('resize',arrows);
  wrap.append(tiles,prev,next);
  body.appendChild(wrap);
  var active=-1,started=false;
  function choose(i){
   if(i===active)return;active=i;var f=FIELDS[i];
   [].forEach.call(chips.children,function(b,j){b.classList.toggle('is-active',j===i);b.setAttribute('aria-selected',j===i?'true':'false')});
   if(started)fillTiles(tiles,f);
  }
  FIELDS.forEach(function(f,i){
   var b=own(el('button','okla-bt__chip okla-button--empty oke-chip',t(f.chip)));b.type='button';b.setAttribute('role','tab');
   b.addEventListener('click',function(){choose(i)});chips.appendChild(b);
  });
  card.append(chips,body);
  dragScroll(tiles);
  /* the inspiration panel */
  var panel=el('div','oke-panel');
  var txt=el('div','oke-panel__text');
  var h=own(el('p','oke-panel__title'));var em=el('em',null,t({cs:'Nevíte, co vybrat?',sk:'Neviete, čo vybrať?',en:'Not sure what to pick?',hu:'Nem tudja, mit válasszon?'}));
  h.append(em,document.createTextNode(t({cs:' Naše návody vám poradí.',sk:' Naše návody vám poradia.',en:' Our guides will help.',hu:' Útmutatóink segítenek.'})));
  var btn=own(el('a','oke-panel__btn',t({cs:'Přečíst návody',sk:'Prečítať návody',en:'Read the guides',hu:'Útmutatók olvasása'})));btn.href='/nase-novinky/';
  txt.append(h,btn);panel.appendChild(txt);
  [['oke-shot oke-shot--a','v91/img/gifts/panel-tv15.webp','/yesido-tv15/',{cs:'YESIDO TV15 bezdrátový HDMI adaptér',sk:'YESIDO TV15 bezdrôtový HDMI adaptér',en:'YESIDO TV15 wireless HDMI adapter',hu:'YESIDO TV15 vezeték nélküli HDMI adapter'}],
   ['oke-shot oke-shot--b','v91/img/gifts/panel-tdeckplus.webp','/lilygo-t-deck-plus/',{cs:'LILYGO T-Deck Plus',sk:'LILYGO T-Deck Plus',en:'LILYGO T-Deck Plus',hu:'LILYGO T-Deck Plus'}],
   ['oke-shot oke-shot--c','v91/img/gifts/panel-g50.webp','/aneng-g50/',{cs:'ANENG G50 zelený laserový dálkoměr 50 m',sk:'ANENG G50 zelený laserový diaľkomer 50 m',en:'ANENG G50 green laser distance meter 50 m',hu:'ANENG G50 zöld lézeres távolságmérő 50 m'}]].forEach(function(s){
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
  return ''; /* no confirmed free-delivery limit: show standard delivery information */
 }
 function buildTrust(){
  var sec=el('section');sec.id='okla-trust';own(sec);
  var head=el('div','okt-head');head.append(img(base+'v91/img/promo/storewide-gift.webp','','okt-gift'),el('h2','okt-title',t({cs:'Nakupujte s klidem',sk:'Nakupujte s pokojom',en:'Shop with confidence',hu:'Vásároljon nyugodtan'})));
  var list=el('ul','okt-list');var lim=freeFrom();
  /* phones: one short line under each title, so the four cells stay even */
  var SHORT=[lim?{cs:'od '+lim,sk:'od '+lim,en:'from '+lim,hu:lim+' felett'}:{cs:'dle způsobu dopravy',sk:'podľa spôsobu dopravy',en:'by delivery method',hu:'szállítási módtól függően'},{cs:'v pracovní dny',sk:'v pracovné dni',en:'on working days',hu:'munkanapokon'},
   {cs:'reklamace online',sk:'reklamácia online',en:'claims online',hu:'online reklamáció'},{cs:'bez udání důvodu',sk:'bez udania dôvodu',en:'no reason needed',hu:'indoklás nélkül'}];
  [[lim?{cs:'Doprava zdarma',sk:'Doprava zadarmo',en:'Free delivery',hu:'Ingyenes szállítás'}:{cs:'Doprava',sk:'Doprava',en:'Delivery',hu:'Szállítás'},lim?{cs:'Při nákupu od '+lim+'.',sk:'Pri nákupe od '+lim+'.',en:'On orders from '+lim+'.',hu:lim+' feletti rendelésnél.'}:{cs:'Cena dopravy podle zvoleného způsobu, zobrazí se v košíku.',sk:'Cena podľa zvoleného spôsobu dopravy sa zobrazí v košíku.',en:'Delivery cost depends on the selected method and is shown at checkout.',hu:'A szállítási díj a választott módtól függ, és a pénztárnál látható.'}],
   [{cs:'Odeslání do 24 h',sk:'Odoslanie do 24 h',en:'Shipped in 24 h',hu:'Feladás 24 órán belül'},{cs:'Zpravidla v pracovní dny. Číslo zásilky vám přijde e-mailem.',sk:'Spravidla v pracovné dni. Číslo zásielky vám príde e-mailom.',en:'Usually on working days. The tracking number comes by email.',hu:'Általában munkanapokon. A csomagszámot e-mailben küldjük.'}],
   [{cs:'2 roky záruka',sk:'2 roky záruka',en:'2-year warranty',hu:'2 év garancia'},{cs:'Na zboží pro spotřebitele. Reklamaci vyřídíte online.',sk:'Na tovar pre spotrebiteľov. Reklamáciu vybavíte online.',en:'On consumer goods. Claims are handled online.',hu:'Fogyasztói termékekre. A reklamációt online intézheti.'}],
   [{cs:'Vrácení do 14 dnů',sk:'Vrátenie do 14 dní',en:'14-day returns',hu:'14 napos visszaküldés'},{cs:'Bez udání důvodu. Zboží můžete rozbalit a vyzkoušet.',sk:'Bez udania dôvodu. Tovar môžete rozbaliť a vyskúšať.',en:'No reason needed. You can unpack and try the goods.',hu:'Indoklás nélkül. A terméket kibonthatja és kipróbálhatja.'}]
  ].forEach(function(x,i){var li=el('li','okt-item');li.append(el('strong','okt-item__title',t(x[0])),el('span','okt-item__text',t(x[1])),el('span','okt-item__short',t(SHORT[i])));list.appendChild(li)});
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
   trust:main.querySelector(':scope>#okla-news-v55')||main.querySelector(':scope>#okla-brands-v1')||null
  };
 }
 var tries=0;
 function mount(){
  var circles=document.getElementById('okla-cat-circles');if(!circles||!circles.parentNode)return false;
  var main=circles.parentNode;
  if(!novinkyHeading(main)&&tries<60)return false;
  /* the banners are printed at the end of the page: wait until it is read */
  if(document.readyState==='loading'&&tries<60)return false;
  var parts={gifts:buildGifts(),explore:buildExplore(),trust:buildTrust()};
  var moves=0;   /* another script wanting the same spot must not make the two move each other for ever */
  function put(node,ref){if(++moves>60)return;if(ref)main.insertBefore(node,ref);else main.appendChild(node)}
  function fix(){
   var s=spots(main);
   if(parts.gifts&&s.gifts!==parts.gifts&&circles.parentNode===main)put(parts.gifts,circles.nextElementSibling);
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
