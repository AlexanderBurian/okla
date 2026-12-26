/* Okla category pages: the listing's further pages (/strana-N/) show the title without Shoptet's ", Strana N" (the
   page's own <title> keeps it). The category's texts are Shoptet's own (description and second description). */
(function(){
 'use strict';
 if(window.__oklaCategorySeoV1)return;window.__oklaCategorySeoV1=true;
 function run(){
  if(!document.body.classList.contains('type-category'))return true;
  var h1=document.querySelector('#content h1');if(!h1)return false;
  [].forEach.call(h1.childNodes,function(n){if(n.nodeType===3&&/,\s*Strana\s+\d+/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/,\s*Strana\s+\d+\s*/i,'')});
  [].forEach.call(h1.querySelectorAll('*'),function(e){if(e.children.length===0&&/,\s*Strana\s+\d+/i.test(e.textContent))e.textContent=e.textContent.replace(/,\s*Strana\s+\d+\s*/i,'')});
  return true;
 }
 var tries=0;(function tick(){if(run()||++tries>30)return;setTimeout(tick,150)})();
 /* Shoptet redraws the listing (with the title block) when the sorting, a filter or the page changes */
 var queued=false;
 try{new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run()})}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
})();

/* Okla banners for categories and brands (PC and tablets), built to the homepage promo's standard (Flipper ONE + LILYGO
   T-Embed): a large studio stage with the lead product under a soft top light and its copy on the left (title, two-tone
   kicker, a few words, an outlined button), and a white card with the second product centred under its copy and a
   blue "Kup teď". Everything in it is the shop's own: names, texts, big photos, prices and links.
   window.oklaTwoCardBanner(o) builds one (okla_brand_page.js uses it for the brands); styles: okla_page_surfaces.css.
   A category's banner: its main products (in stock first, the dearer first); the Czech texts are the
   category's own (a hidden section in its second description in Shoptet, data-okla-native="catban", the starting price
   put into its price line), the other languages get the category's name and the starting price. A category without
   products gets no banner. */
(function(){
 'use strict';
 if(window.__oklaCatBannerV2)return;window.__oklaCatBannerV2=true;
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 /* how strongly a product card stands for its category or brand: in stock before the rest, then by price */
 window.oklaCardRank=function(c){
  var p=c.querySelector('[data-micro-price]'),n=p?parseFloat(p.getAttribute('data-micro-price'))||0:0,a=c.querySelector('.availability');
  return n+(/skladem/i.test(a?a.textContent:'')&&!/není skladem/i.test(a.textContent)?1e7:0);
 };
 window.oklaTwoCardBanner=function(o){
  var sec=el('section','okla-brandban');sec.setAttribute('aria-label',o.label||o.title||'');
  var stage=el('article','okla-brandban__card okla-brandban__card--stage'),copy=el('div','okla-brandban__copy');
  copy.append(el('h2','okla-brandban__brand',o.title));
  /* o.photo: a stock photo that only illustrates the category fills the card (not a product of ours), the copy in
     white over a dark fade, the button opening the category's best sellers; without it the lead product stands on
     the light stage */
  var ph=o.photo,k=ph?o.kicker:{hot:o.lead.name,cool:o.lead.price?' · '+o.lead.price:''},href=ph?o.href:o.lead.href;
  var kick=el('p','okla-brandban__kicker');
  kick.append(el('span','okla-brandban__kicker-hot',k.hot),el('span','okla-brandban__kicker-cool',k.cool||''));
  copy.append(kick);
  if(o.text)copy.append(el('p','okla-brandban__text',o.text));
  var cta=el('a','okla-brandban__cta',o.view||'Zobrazit produkt');cta.href=href;copy.append(cta);
  var fig=el('a','okla-brandban__stage');fig.href=href;fig.setAttribute('aria-label',ph?o.title:o.lead.name);
  var im=el('img',ph?'okla-brandban__photo':'okla-brandban__img'),pic=im;
  /* o.own: our own prepared photo (v91/img/catban), its subject right of the copy and the side under the copy plain
     already; '-t' is the narrower tablet cut; o.light: a bright photo, so the copy on it is dark */
  if(ph&&o.own){stage.classList.add('okla-brandban__card--photo','okla-brandban__card--own');if(o.light)stage.classList.add('okla-brandban__card--light');
   pic=document.createElement('picture');var so=document.createElement('source');so.media='(max-width:1199px)';so.srcset=ph+'-t.jpg';pic.append(so,im);im.src=ph+'.jpg';im.alt=''}
  else if(ph){stage.classList.add('okla-brandban__card--photo');im.src=ph+'?auto=format&fit=crop&w=900&h=560&q=80';im.srcset=ph+'?auto=format&fit=crop&w=900&h=560&q=80 900w,'+ph+'?auto=format&fit=crop&w=1400&h=870&q=80 1400w,'+ph+'?auto=format&fit=crop&w=1800&h=1120&q=78 1800w';im.sizes='(min-width:1200px) 720px,60vw';im.alt=''}
  else{im.src=o.lead.img;im.alt=o.lead.name}
  im.decoding='async';fig.append(pic); /* not lazy: the banner stands at the top of the page */
  stage.append(copy,fig);
  var side=el('article','okla-brandban__card okla-brandban__card--side'),sc=el('div','okla-brandban__side-copy');
  var by=el('p','okla-brandban__side-brand');by.append(document.createTextNode(o.title+' '),el('em','',o.em||'na Okle'));
  sc.append(by,el('h3','okla-brandban__side-title',o.second.name));
  if(o.second.price)sc.append(el('p','okla-brandban__side-text',(o.from||'již za')+' '+o.second.price));
  var buy=el('a','okla-brandban__cta okla-brandban__cta--blue',o.buy||'Kup teď');buy.href=o.second.href;sc.append(buy);
  var sfig=el('a','okla-brandban__side-stage');sfig.href=o.second.href;sfig.setAttribute('aria-label',o.second.name);
  var sim=el('img','okla-brandban__side-img');sim.src=o.second.img;sim.alt=o.second.name;sim.decoding='async';sfig.append(sim);
  side.append(sc,sfig);
  var grid=el('div','okla-brandban__grid');grid.append(stage,side);sec.append(grid);
  return sec;
 };

 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className)||/(^|\s)type-manufacturer-detail(\s|$)/.test(b.className))return;
 var L={
  cs:{view:'Nejprodávanější',prod:'Zobrazit produkt',buy:'Kup teď',from:'již za',em:'na Okle',n:function(n){return n+' '+(n===1?'produkt':n<5?'produkty':'produktů')+' na Okle'}},
  sk:{view:'Najpredávanejšie',prod:'Zobraziť produkt',buy:'Kúp teraz',from:'už za',em:'na Okle',line:function(p){return 'Už od '+p+'.'},n:function(n){return n+' '+(n===1?'produkt':n<5?'produkty':'produktov')+' na Okle'}},
  en:{view:'Best sellers',prod:'View product',buy:'Shop now',from:'now',em:'at Okla',line:function(p){return 'From '+p+'.'},n:function(n){return n+' product'+(n===1?'':'s')+' at Okla'}},
  hu:{view:'Legnépszerűbbek',prod:'Megnézem',buy:'Vásárolj most',from:'',em:'az Oklán',line:function(p){return 'Már '+p+'-tól.'},n:function(n){return n+' termék az Oklán'}},
  ro:{view:'Cele mai vândute',prod:'Vezi produsul',buy:'Cumpără acum',from:'de la',em:'pe Okla',line:function(p){return 'De la '+p+'.'},n:function(n){return n===1?'1 produs pe Okla':n+(n%100>=1&&n%100<=19?' produse pe Okla':' de produse pe Okla')}}
 };
 /* stock photos (Unsplash, free licence) that illustrate each category; they show no product we sell. A category without
    one (the endoscopes) has its lead product on the light stage */
 var U='https://images.unsplash.com/';
 var PHOTO={
  'multimetry':'photo-1564942513760-da4dc8da3d47',
  'dalkomery':'photo-1670511146782-8f52c5a7bd08','infracervene-teplomery':'photo-1765410847873-a9bee6e4ddbf','vlhkomery':'photo-1578653038026-f06c760f1833',
  'anemometry':'photo-1723899550888-f2be8e4ea094','tloustkomery':'photo-1564901523975-b18a3eb1d11f','kvalita-vody':'photo-1488642945284-f5b65425f15a',
  'mikroskopy':'photo-1572884267966-02340ebc90ac','vyvojove-desky':'photo-1592659762303-90081d34b277','esp32':'photo-1592659762303-90081d34b277',
  'multitooly':'photo-1581090466619-e945d2e2980e','lora-moduly':'photo-1610457642191-05328cdf34ff','pocitacove-prislusenstvi':'photo-1603481588273-2f908a9a7a1b',
  'usb-adaptery':'photo-1619459072761-496c0812331b','termotiskarny':'photo-1781899710894-f9ecfea088f3','chytra-elektronika':'photo-1519558260268-cde7e03a0152',
  'chytre-bryle':'photo-1562330744-0e81c1e9dd88','autoelektronika':'photo-1562618817-253b06cf2b6e'
 };
 /* prepared photos: the real Flipper Zero (Unsplash photo-1761497194591-9c8fb8a1fffb, its violet light taken out) and a
    multimeter (Pexels 7639431), both under the sites' free licences */
 var OWN={'flipper-zero':'hero-flipper','merici-pristroje':'hero-measure'};
 function lang(){var l=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)l=o}catch(e){}return l.slice(0,2)}
 var base=location.pathname.replace(/strana-\d+\/?$/,'').replace(/:[^/]+\/$/,'/');
 var data=null,banner=null;
 function money(n,cur){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' '+cur}
 /* the larger photo the shop has (sharp in the banner) */
 function big(src){return src.replace(/\/user\/shop\/[a-z_]+\//,'/user/shop/big/').replace(/\?.*$/,'')}
 /* the category's best sellers and its whole price range, from the shop's own listing */
 function load(){
  return fetch(base+'?order=bestseller',{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   if(!html)return null;
   var doc=new DOMParser().parseFromString(html,'text/html');
   var cards=[].slice.call(doc.querySelectorAll('#products > .product'));
   if(!cards.length)return null;
   var seen={},picks=[];
   cards.forEach(function(c){
    var a=c.querySelector('a.image'),im=a&&a.querySelector('img'),nm=c.querySelector('a.name'),pr=c.querySelector('.price-final strong')||c.querySelector('.price-final');
    if(!a||!im)return;
    var src=im.getAttribute('data-micro-image')||im.getAttribute('data-src')||im.getAttribute('data-lazy-src')||im.getAttribute('src')||'';
    if(!src||/^data:/.test(src)||seen[src])return;seen[src]=1;
    picks.push({href:a.getAttribute('href'),img:/\/big\//.test(src)?src.trim():big(src.trim()),name:(nm?nm.textContent:im.getAttribute('alt')||'').replace(/\s+/g,' ').trim(),price:pr?pr.textContent.replace(/\s+/g,' ').trim():'',
     rank:window.oklaCardRank(c)});
   });
   /* the flagships lead: what is in stock first, then the dearer one (owner, 2026-12-26) */
   picks.sort(function(a,b){return b.rank-a.rank});
   var priceTxt=(cards[0].querySelector('.price-final')||{}).textContent||'';
   var cur=(priceTxt.replace(/\s+/g,' ').trim().match(/[^\d\s.,]+$/)||['Kč'])[0];
   var min=Number(((doc.getElementById('categoryMinValue')||{}).textContent||'').replace(/\D+/g,''));
   if(!min){min=Infinity;cards.forEach(function(c){var v=c.querySelector('[data-micro-price]');var n=v?Math.round(parseFloat(v.getAttribute('data-micro-price'))):0;if(n&&n<min)min=n});if(min===Infinity)min=0}
   var total=Number(((doc.querySelector('#content .listItemsTotal')||{}).textContent||'').replace(/\D+/g,''))||cards.length;
   return {picks:picks,min:min,cur:cur,total:total};
  }).catch(function(){return null});
 }
 function build(){
  var lg=lang(),S=L[lg]||L.cs,nat=document.querySelector('#content [data-okla-native="catban"]');
  var h1=document.querySelector('#content h1'),name=h1?h1.textContent.replace(/\s+/g,' ').trim():'';
  var price=data.min?money(data.min,data.cur):'',text='';
  if(lg==='cs'&&nat){
   /* the category's own lines: the headline (after its first sentence, which is the category's name) and the
      lines under it, the starting price put before the price line's full stop */
   [].slice.call(nat.querySelectorAll('p')).forEach(function(p){
    var t=p.textContent.replace(/\s+/g,' ').trim();
    if(p.classList.contains('okla-catban__l--price')&&price)t=t.replace(/\.?\s*$/,(data.total>1?' již od ':' za ')+price+'.');
    if(p.classList.contains('okla-catban__h')){var m=t.match(/^([^.]+\.)\s*(.*)$/);t=m&&m[2]?m[2]:''}
    if(t)text+=(text?' ':'')+t;
   });
   var box=nat.parentNode;box.removeChild(nat);if(!box.children.length&&!box.textContent.trim())box.parentNode.removeChild(box);
  }else if(price){text=S.line?S.line(price):'Již od '+price+'.'}
  var slug=base.replace(/\/$/,'').split('/').pop(),own=OWN[slug],ph=own||PHOTO[slug];
  var sec=window.oklaTwoCardBanner({label:name,title:name,text:text,lead:data.picks[0],second:data.picks[ph?0:1],buy:S.buy,from:S.from,em:S.em,
   photo:own?(window.__oklaAssetBase||'')+'v91/img/catban/'+own:ph?U+ph:'',own:!!own,light:own==='hero-measure',href:base+'?order=bestseller',kicker:{hot:S.n(data.total),cool:''},view:ph?S.view:S.prod});
  sec.id='okla-catban';
  return sec;
 }
 /* inside the title island, under the title and its description, before the subcategories (as on Best Buy); put back
    when the shop redraws the content */
 function place(){
  if(!data)return;
  var content=document.getElementById('content'),top=content&&content.querySelector('.category-top');
  if(!top)return;
  var before=top.querySelector(':scope>ul.subcategories')||top.querySelector(':scope>.products-top-wrapper');
  if(banner&&banner.isConnected&&banner.parentNode===top&&banner.nextElementSibling===before)return;
  if(!banner)banner=build();
  top.insertBefore(banner,before||null);
 }
 var placed=load().then(function(d){
  if(!d||d.picks.length<2)return;
  data=d;place();
  var queued=false;
  try{new MutationObserver(function(){if(queued)return;queued=true;setTimeout(function(){queued=false;place()},60)}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
 });
 /* the page is shown with the banner already in place (it used to arrive after and push the whole listing down) */
 if(window.__oklaHold)window.__oklaHold(placed);
})();

/* Category pages on PC, laid out like Best Buy's (owner, 2026-12-21): the breadcrumbs above the title, the number of
   products after it, and above the cards one row - the quick filters as chips on the left (the same links as the
   panel's), "Řadit podle" with a menu on the right (it presses the shop's own sorting buttons, which stay in the page) */
(function(){
 'use strict';
 if(window.__oklaCatBB)return;window.__oklaCatBB=1;
 var b=document.body;if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
 function ensure(){
  var top=document.querySelector('#content .category-top');if(!top)return;
  var w=document.querySelector('.overall-wrapper>.breadcrumbs-wrapper');
  if(w){w.classList.add('okla-cat-crumbs');top.insertBefore(w,top.firstChild)}
  var h=top.querySelector(':scope>h1'),t=document.querySelector('#content .listItemsTotal strong');
  if(h&&t){var c=top.querySelector(':scope>.okla-cat-count');if(!c){c=el('span','okla-cat-count');h.parentNode.insertBefore(c,h.nextSibling)}var v='('+t.textContent.trim()+')';if(c.textContent!==v)c.textContent=v}
  var hd=document.querySelector('#content #category-header');if(!hd)return;
  var bar=hd.querySelector(':scope>.okla-cat-bar');
  if(!bar){bar=el('div','okla-cat-bar');bar.appendChild(el('div','okla-cat-bar__chips'));hd.insertBefore(bar,hd.firstChild)}
  var src=document.querySelector('aside .okla-facets__chips'),chips=bar.firstChild;
  var sig=src?src.innerHTML:'';
  if(chips.__sig!==sig){chips.__sig=sig;chips.textContent='';if(src)[].forEach.call(src.children,function(a){var k=a.cloneNode(true);k.removeAttribute('id');chips.appendChild(k)})}
  var btns=[].slice.call(hd.querySelectorAll('.listSorting__control'));
  var sel=bar.querySelector('select');
  if(btns.length){
   if(!sel){
    var lab=el('label','okla-cat-sort');lab.appendChild(el('span','okla-cat-sort__l','Řadit podle:'));
    sel=el('select','okla-cat-sort__s');sel.addEventListener('change',function(){var o=sel.options[sel.selectedIndex],btn=o&&document.getElementById(o.value);if(btn)btn.click()});
    lab.appendChild(sel);bar.appendChild(lab);
   }
   var opts=btns.map(function(x){return x.id+'|'+x.textContent.trim()}).join(',');
   if(sel.__opts!==opts){sel.__opts=opts;sel.textContent='';btns.forEach(function(x){var o=el('option','',x.textContent.trim());o.value=x.id;sel.appendChild(o)})}
   btns.forEach(function(x,i){if(x.classList.contains('listSorting__control--current'))sel.selectedIndex=i});
  }
 }
 /* the row of circles under the banner, always as full as it can be (owner, 2026-12-21): after the category's own
    subcategories come the shop's own filters - its "Typ" values, its brands, then its other parameter values - each a
    circle linking to that filtered listing, its picture the first product of that listing */
 var circDone=false;
 function circles(){
  if(circDone)return;
  var top=document.querySelector('#content .category-top'),filters=document.querySelector('#filters');
  if(!top||!filters)return;
  circDone=true;
  var ul=top.querySelector(':scope>ul.subcategories');
  if(!ul){ul=el('ul','subcategories with-image okla-subcats');var bn=top.querySelector(':scope>#okla-catban');top.insertBefore(ul,bn?bn.nextSibling:null)}
  var have={};[].forEach.call(ul.querySelectorAll('li .text'),function(t){have[t.textContent.trim().toLowerCase()]=1});
  var first=ul.querySelector('li'),liCls=first?first.className:'col-xs-6 col-sm-6 col-lg-3 col-xl-3';
  function group(sel){return [].slice.call(filters.querySelectorAll(sel))}
  var secs=group('.filter-section-parametric'),typ=secs.filter(function(x){var h=x.querySelector('h4');return h&&/^typ$/i.test(h.textContent.trim())});
  var order=typ.concat(group('.filter-section-manufacturer'),secs.filter(function(x){return typ.indexOf(x)<0}));
  var cand=[];
  order.forEach(function(sec){[].forEach.call(sec.querySelectorAll('input[data-url]'),function(i){
   var lab=filters.querySelector('label[for="'+CSS.escape(i.id)+'"]'),c=lab&&lab.querySelector('.filter-count');
   var name=lab?lab.textContent.replace(c?c.textContent:'','').replace(/\s+/g,' ').trim():i.value;
   if(!name||/^(ano|ne|n\/?a)$/i.test(name)||have[name.toLowerCase()])return;have[name.toLowerCase()]=1;
   cand.push({name:name,url:i.getAttribute('data-url')});
  })});
  /* as many as one row holds (PC); phones keep only the subcategories */
  var w=ul.getBoundingClientRect().width,li0=first&&first.getBoundingClientRect().width||120,gap=parseFloat(getComputedStyle(ul).columnGap)||14;
  var cap=window.matchMedia('(min-width:992px)').matches?Math.max(0,Math.floor((w+gap)/(li0+gap))):0;
  cand.slice(0,Math.max(0,cap-ul.children.length)).forEach(function(c){
   var li=el('li',liCls),a=el('a');a.href=c.url;
   var im=el('span','image okla-subcats__img'),img=el('img');img.alt='';img.width=140;img.height=100;img.loading='lazy';img.className='is-photo';
   im.appendChild(img);a.append(im,el('span','text',c.name));li.appendChild(a);ul.appendChild(li);
   var key='okla-circ:'+c.url,src=null;try{src=sessionStorage.getItem(key)}catch(e){}
   if(src){img.src=src;return}
   fetch(c.url,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
    var d=new DOMParser().parseFromString(t,'text/html'),p=d.querySelector('#products .product img');
    var u=p&&(p.getAttribute('data-src')||p.getAttribute('src'));
    if(u){img.src=u;try{sessionStorage.setItem(key,u)}catch(e){}}else li.remove();
   }).catch(function(){li.remove()});
  });
  if(!ul.children.length)ul.remove();
 }
 /* the end of the listing as on Best Buy: "12 z 28 produktů" over the shop's own "Načíst další" button, then a row
    of the shop's best sellers (its own "Top 10 produktů" list) in the site's normal product slider */
 function bottom(){
  var lc=document.querySelector('#content .category-content-wrapper>.listingControls'),t=document.querySelector('#content .listItemsTotal strong');
  if(lc&&t){
   var n=document.querySelectorAll('#products>.product').length,tot=+(t.textContent.replace(/\D+/g,''))||n;
   var st=lc.querySelector(':scope>.okla-cat-shown');if(!st){st=el('p','okla-cat-shown');lc.insertBefore(st,lc.firstChild)}
   var txt=Math.min(n,tot)+' z '+tot+' produktů';if(window.oklaLang)txt=window.oklaLang.tr(txt);if(st.textContent!==txt)st.textContent=txt;
  }
  /* the shop's best sellers (its own "Top 10 produktů" list, in its order) as the site's normal product slider: the
     shop's own cards (taken from the homepage and this listing) in window.__oklaSliderFor, like every other row */
  var cw=document.querySelector('#content .category-content-wrapper'),box=document.querySelector('.box-topProducts .top-products');
  if(!cw||popDone||typeof window.__oklaSliderFor!=='function')return;
  /* phones have no best-sellers box: only the row under the articles, read once the visitor comes near it */
  if(!box){popDone=true;var go=function(){Promise.all([cards('/'),cards(location.pathname.replace(/strana-\d+\/?$/,''))]).then(function(ls){recommended(ls,[])})};
   if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();go()}},{rootMargin:'1200px 0px'});io.observe(cw.querySelector(':scope>.listingControls')||cw.lastElementChild)}else go();
   return}
  var want=[].slice.call(box.querySelectorAll(':scope>li a.top-products-content[href]')).map(function(a){return path(a.getAttribute('href'))});
  if(want.length<4)return;
  popDone=true;
  var sec=el('section','okla-cat-pop'),heading=el('div','homepage-group-title h4 okla-slider-heading','Nejprodávanější na Okle');
  sec.appendChild(heading);
  var after=cw.querySelector(':scope>.listingControls');cw.insertBefore(sec,after?after.nextSibling:null);
  Promise.all([cards('/'),cards(location.pathname.replace(/strana-\d+\/?$/,''))]).then(function(ls){
   var by={};ls.forEach(function(l){l.forEach(function(c){var u=c.getAttribute('data-okla-url');if(u&&!by[u])by[u]=c})});
   var list=want.map(function(u){return by[u]}).filter(Boolean);
   if(list.length<4){sec.remove();return}
   var group=el('div','products products-block');list.forEach(function(c){group.appendChild(c)});
   sec.appendChild(group);
   window.__oklaSliderFor(group,heading);
   if(!sec.isConnected){var w=document.querySelector('#content .category-content-wrapper');if(w)w.appendChild(sec)}
   recommended(ls,want);
  });
 }
 function recommended(ls,want){
   /* at the very end, under the articles: products from the shop's homepage that are neither in the row above nor in
      this category (owner, 2026-12-23) */
   var used={};want.concat(ls[1].map(function(c){return c.getAttribute('data-okla-url')})).forEach(function(u){used[u]=1});
   var rec=ls[0].filter(function(c){var u=c.getAttribute('data-okla-url');if(!u||used[u]||!c.querySelector('.btn-cart,.add-to-cart-button')||/Vyprodáno|Připravujeme/.test(c.textContent))return false;used[u]=1;return true}).slice(0,12);
   if(rec.length<4)return;
   var rs=el('section','okla-cat-pop okla-cat-rec'),rh=el('div','homepage-group-title h4 okla-slider-heading','Mohlo by vás zajímat'),rg=el('div','products products-block');
   rec.forEach(function(c){rg.appendChild(c)});rs.append(rh,rg);
   var end=document.querySelector('#content .category-content-wrapper');if(!end)return;
   end.appendChild(rs);window.__oklaSliderFor(rg,rh);
 }
 var popDone=false;
 function path(h){try{return new URL(h,location.origin).pathname}catch(e){return ''}}
 /* a page's product cards, ready for a row (ids dropped, lazy pictures given their address) */
 function cards(url){
  return fetch(url,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var doc=new DOMParser().parseFromString(html||'','text/html');
   return [].slice.call(doc.querySelectorAll('.products .product')).filter(function(c){return !c.closest('.products-inline,#productsTop')}).map(function(c){
    var n=document.importNode(c,true),a=n.querySelector('a.name[href]')||n.querySelector('a.image[href]');
    n.removeAttribute('id');n.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});
    n.querySelectorAll('img').forEach(function(im){var d=im.getAttribute('data-src')||im.getAttribute('data-lazy-src');if(d&&(!im.getAttribute('src')||/^data:/.test(im.getAttribute('src'))))im.setAttribute('src',d)});
    if(a)n.setAttribute('data-okla-url',path(a.getAttribute('href')));
    return n;
   });
  }).catch(function(){return []});
 }
 var q=false;function later(){if(q)return;q=true;setTimeout(function(){q=false;try{ensure()}catch(e){}try{circles()}catch(e){}try{bottom()}catch(e){}},30)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
 try{new MutationObserver(later).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
})();
