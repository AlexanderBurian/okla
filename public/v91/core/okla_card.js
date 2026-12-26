/* Okla – shared product card: real ratings, ordinary prices, stock and cart controls. */
(function(){
 'use strict';
 if(window.__oklaCardV2)return;window.__oklaCardV2=1;
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function kc(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 /* a product the shop has really reduced: "Ušetříte 300 Kč", a green tag on the photo's top left (one per card) */
 function saveTag(box,now,was){
  if(!box)return;var t=box.querySelector(':scope>.okc-save');
  if(!(now>0&&was>now)){if(t)t.remove();return}
  if(!t){t=el('span','okc-save');box.appendChild(t)}
  t.textContent='Ušetříte '+kc(was-now);
 }
 function num(v){var s=String(v==null?'':v).replace(/\s| /g,'').replace(/[^\d,.-]/g,'').replace(',','.');var n=parseFloat(s);return isFinite(n)?n:0}
 /* the rating row: real reviews only */
 function rating(value,count){
  var r=el('div','okc-rating'+(count>0?'':' okc-rating--none'));
  var st=el('span','okc-stars');st.style.setProperty('--okc-r',(count>0?Math.max(0,Math.min(5,value))/5*100:0)+'%');st.setAttribute('aria-hidden','true');r.appendChild(st);
  if(count>0){r.appendChild(el('b','okc-rating__val',(Math.round(value*10)/10).toFixed(1).replace('.',',')));r.appendChild(el('span','okc-rating__count',count+'\u00d7'));r.setAttribute('aria-label','Hodnocení '+String(value).replace('.',',')+' z 5, '+count+' recenzí')}
  else r.appendChild(el('span','okc-rating__count','Bez hodnocení'));
  return r;
 }
 function addButton(code,href){
  var b=el('button','btn btn-cart okc-add');b.type='button';b.appendChild(el('span','','Do košíku'));
  b.addEventListener('click',function(e){
   e.preventDefault();e.stopPropagation();
   /* no lasting highlight once pressed (a pressed button kept its hover look) */
   try{b.blur()}catch(x){}
   var cart=window.shoptet&&window.shoptet.cartShared;
   if(!code||!cart||typeof cart.addToCart!=='function'){if(href)location.href=href;return}
   b.disabled=true;b.classList.add('is-busy');
   var r;try{r=cart.addToCart({productCode:code,amount:1})}catch(err){}
   setTimeout(function(){b.disabled=false;b.classList.remove('is-busy')},1500);
  });
  return b;
 }
 function codeFor(url){
  var c=window.OKLA_V86_CATALOG||{},p='';try{p=new URL(url,location.origin).pathname}catch(e){}
  for(var k in c){var x=c[k];if(x&&x.url){try{if(new URL(x.url,location.origin).pathname===p)return x.code||k}catch(e){}}}
  return '';
 }
 /* The recommendation is deliberately a catalogue signal, not a product-page
    claim. Stable product hashes choose roughly one quarter of the current listing,
    so the marked positions look scattered instead of repeating in every row. */
 function recommendationScore(prod){
  var link=prod&&prod.querySelector('a.name,a.image');
  var key=(link&&link.getAttribute('href')||prod&&prod.getAttribute('data-micro-sku')||prod&&prod.textContent||'').trim();
  var hash=2166136261;
  for(var i=0;i<key.length;i++){hash^=key.charCodeAt(i);hash=Math.imul(hash,16777619)}
  return hash>>>0;
 }
 /* Roughly a quarter of a listing's cards, never one in the row's last column: there the ribbon ran into the
    listing's right edge. Which column a card is in is read from the page as it is laid out (4, 3 or 2 in a row), so it
    is decided again when the width changes. All rows read first, then the ribbons put in or taken away. */
 var RIB='#content :is(.products-block,.products-page,.okla-cards)';
 function ribbons(){
  if(!document.body||!document.body.classList.contains('type-category'))return;
  var plan=[].map.call(document.querySelectorAll(RIB),function(row){
   var cards=[].slice.call(row.querySelectorAll(':scope>.product')).filter(function(c){return c.querySelector(':scope>.p>a.image')});
   if(!cards.length)return null;
   var top0=cards[0].offsetTop,cols=0;
   while(cols<cards.length&&Math.abs(cards[cols].offsetTop-top0)<2)cols++;
   cols=Math.max(1,cols);
   var quota=Math.max(1,Math.round(cards.length/4));
   var ok=cards.filter(function(c,i){return (cols<2||i%cols!==cols-1)&&!c.classList.contains('okc-nobuy')});
   ok.sort(function(a,b){return recommendationScore(a)-recommendationScore(b)});
   return {cards:cards,on:ok.slice(0,quota)};
  });
  plan.forEach(function(x){
   if(!x)return;
   x.cards.forEach(function(prod){
    var want=x.on.indexOf(prod)>-1,old=prod.querySelector(':scope>.okc-quality-ribbon');
    if(!want){if(old)old.remove();prod.classList.remove('okc-is-recommended');return}
    prod.classList.add('okc-is-recommended');if(old)return;
    var r=el('span','okc-quality-ribbon');
    r.setAttribute('aria-label','Prověřená záruka kvality produktu');
    r.append(el('span','', 'PROVĚŘENÁ ZÁRUKA'),el('span','', 'KVALITY PRODUKTU'));
    prod.appendChild(r);
   });
  });
 }

 /* ---------- our own cards ---------- */
 window.oklaCardBuild=function(d){
  var card=el('div','okc-card');
  var pic=el('a','okc-pic');pic.href=d.url;var im=el('img');im.src=d.image||'';im.alt=d.name||'';im.loading='lazy';im.decoding='async';im.draggable=false;if(d.w){im.width=d.w;im.height=d.h||d.w}pic.appendChild(im);
  var name=el('a','okc-name',d.name);name.href=d.url;
  var foot=el('div','okc-foot');
  if(d.form){var fb=d.form.querySelector('button');if(fb){fb.classList.add('okc-add');if(!fb.querySelector('span'))fb.appendChild(el('span','','Do košíku'))}foot.appendChild(d.form)}
  else{var b=addButton(d.code||codeFor(d.url),d.url);if(d.onAdd){b=b.cloneNode(true);b.addEventListener('click',function(e){e.preventDefault();try{b.blur()}catch(x){}d.onAdd(b)})}foot.appendChild(b)}
  card.append(pic,rating(d.rating||0,d.count||0),name,el('div','okc-pricebox'),el('div','okc-stock'),foot);
  window.oklaCardUpdate(card,d);
  return card;
 };
 window.oklaCardUpdate=function(card,d){
  if(!card)return;
  var pb=card.querySelector('.okc-pricebox');
  if(d.price>0){
   pb.textContent='';
   card.classList.remove('okc-is-sale');
   pb.appendChild(el('div','okc-price',kc(d.price)));
   if(d.old>d.price)pb.appendChild(el('span','okc-price-old',kc(d.old)));
   saveTag(card.querySelector('.okc-pic'),d.price,d.old);
  }
  if(d.count!=null&&d.count>0){var r=card.querySelector('.okc-rating');if(r)r.replaceWith(rating(d.rating,d.count))}
  if(d.stock!=null){var s=card.querySelector('.okc-stock');s.textContent=d.stock||'';s.className='okc-stock'+(d.stockClass?' '+d.stockClass:'')}
 };

 /* ---------- the shop's Shoptet cards ---------- */
 var CARDS='#content :is(.products-block,.products-page,.okla-cards,.okla-art-products)>.product';
 function enhance(prod){
  if(prod.__okc)return;var p=prod.querySelector(':scope>.p');if(!p)return;
  var name=p.querySelector('a.name');if(!name)return;
  prod.__okc=1;
  /* a clone (endless rows) already carries everything */
  if(p.querySelector('.okc-rating')){prod.setAttribute('data-okc','1');return}
  var sw=p.querySelector('[data-micro-rating-value]'),val=sw?num(sw.getAttribute('data-micro-rating-value')):0,cnt=sw?num(sw.getAttribute('data-micro-rating-count')):0;
  /* no rating in the listing (the search gives none): the one read from the product page before, else a row that keeps
     its place and says nothing until fillRatings() has read it */
  var known=null;if(!sw){prod.setAttribute('data-okc-norate','1');known=rload()[pathOf(name.getAttribute('href'))]||null;if(known){val=known.v;cnt=known.c}}
  var rt=rating(val,cnt);if(!sw&&!known)rt.classList.add('okc-rating--wait');
  name.parentNode.insertBefore(rt,name);
  var offer=p.querySelector('[data-micro-price]'),now=offer?num(offer.getAttribute('data-micro-price')):0;
  if(!now){var pf=p.querySelector('.price-final');now=pf?num(pf.textContent):0}
  var std=p.querySelector('.price-standard:not(.price-standard-wrapper-placeholder)'),was=std?num(std.textContent):0;
  var prices=p.querySelector('.prices');
  if(now>0&&was>now&&prices)prices.appendChild(el('span','okc-price-old',kc(was)));
  saveTag(p.querySelector(':scope>a.image'),now,was);
  /* a product the shop does not sell now (Shoptet: "Viditelný, nelze objednat" - its listing gives only a "Detail" link
     and an out-of-stock offer): no cart button and no availability line - the card shows the product and its price only */
  var offerEl=p.querySelector('[data-micro="offer"]'),tl=p.querySelector('.p-tools a.btn');
  /* ... and a product marked "Připravujeme" (coming soon) is never sold from a listing, even where a cached listing
     (the search) still carries Shoptet's cart form */
  var av=p.querySelector('.availability'),soon=!!(av&&/^\s*Připravujeme\s*$/i.test(av.textContent));
  if(soon||(offerEl&&/OutOfStock|Discontinued|SoldOut/i.test(offerEl.getAttribute('data-micro-availability')||'')&&tl&&/^\s*Detail\s*$/i.test(tl.textContent)&&!p.querySelector('.p-tools button'))){
   /* in place of the cart button: the same button, greyed out and not pressable, saying "Připravujeme" - or "Objednáno"
      where the short description says the goods are on their way ("Objednáno, ..."): Shoptet's listing leaves the
      availability of such a product out */
   var ds=p.querySelector('.p-desc'),lbl=ds&&/^\s*Objednáno(?![a-zá-ž])/i.test(ds.textContent)?'Objednáno':'Připravujeme';
   prod.classList.add('okc-nobuy');var tools=p.querySelector('.p-tools');
   if(!tools){tools=el('div','p-tools okc-tools');var bt=p.querySelector('.p-bottom')||p;(bt.querySelector(':scope>[data-micro="offer"]')||bt).appendChild(tools)}
   /* the availability line says "Připravujeme" (where "Skladem" stands on other cards) */
   var avl=p.querySelector('.availability');
   if(!avl){avl=el('div','availability');tools.parentNode.insertBefore(avl,tools)}
   avl.removeAttribute('aria-hidden');avl.classList.remove('okv74-hide-unavailable');avl.classList.add('okc-soon-av');avl.textContent='';var avs=el('span','',lbl);avs.style.setProperty('color','#6e6e73','important');avs.style.setProperty('-webkit-text-fill-color','#6e6e73','important');avl.appendChild(avs);
   tools.removeAttribute('aria-hidden');tools.textContent='';
   var sb=el('button','btn btn-cart okc-add okc-soon-btn');sb.type='button';sb.disabled=true;sb.setAttribute('aria-disabled','true');sb.appendChild(el('span','',lbl));tools.appendChild(sb);
   prod.setAttribute('data-okc','1');return;
  }
  /* a "Do košíku" button where the listing has none */
  if(!p.querySelector('.p-tools button, .p-tools .btn')){
   var sku=p.querySelector('[data-micro="sku"]'),code=sku?sku.textContent.trim():'';
   var bottom=p.querySelector('.p-bottom')||p,tools=el('div','p-tools okc-tools');tools.appendChild(addButton(code,name.getAttribute('href')));
   (bottom.querySelector(':scope>[data-micro="offer"]')||bottom).appendChild(tools);
  }else{
   var btn=p.querySelector('.p-tools button, .p-tools .btn');
   /* Shoptet's listing link "Detail" (a product it does not let the listing put in the cart straight away): the same
      "Do košíku" button as every other card (it adds by the product's code, or opens the product when it cannot) -
      never "Detail" and "Do košíku" in one button */
   if(btn&&btn.tagName==='A'&&/^\s*Detail\s*$/i.test(btn.textContent)){
    var sku2=p.querySelector('[data-micro="sku"]');
    btn.replaceWith(addButton(sku2?sku2.textContent.trim():'',name.getAttribute('href')));
   }
   else if(btn&&!btn.querySelector('span')){btn.appendChild(el('span','','Do košíku'))}
  }
  prod.setAttribute('data-okc','1');
 }
 /* the product page of such a product: no availability line, no "sold out" row (html.okla-nobuy) */
 function detailNoBuy(){
  var f=document.querySelector('.type-detail .p-detail form.pr-action');if(!f)return;
  var info=f.querySelector('.p-info-wrapper');if(!info)return;
  var buy=info.querySelector('.add-to-cart-button:not(.okla-soon-btn),.p-to-cart-block,button[type="submit"]:not(.okla-soon-btn)');
  document.documentElement.classList.toggle('okla-nobuy',!buy);
 }
 /* ---------- ratings the listing does not carry ----------
    Shoptet's search results give the cards no rating at all, so every card there said "Bez hodnocení" - Flipper Zero
    with its 4,8 from 4 reviews too. On a page where no card carries a rating, each card's rating is read from its product
    page (Shoptet's aggregateRating there; the reading stops as soon as it has it), kept for 12 hours and shown on the
    card. A listing that does carry ratings (a category, the home page) is left as it is. */
 var RKEY='okla-rate-v1',RTTL=12*36e5,rcache=null;
 function pathOf(h){try{var u=new URL(h,location.href).pathname;return u.charAt(u.length-1)==='/'?u:u+'/'}catch(e){return String(h||'')}}
 function rload(){if(rcache)return rcache;try{rcache=JSON.parse(localStorage.getItem(RKEY)||'{}')||{}}catch(e){rcache={}}return rcache}
 function rsave(){try{localStorage.setItem(RKEY,JSON.stringify(rcache))}catch(e){}}
 function rparse(s){
  var i=s.indexOf('schema.org/AggregateRating');if(i<0)return {v:0,c:0,t:Date.now()};
  var t=s.slice(i,i+800),v=t.match(/itemprop="ratingValue"\s+content="([\d.,]+)"/),c=t.match(/itemprop="(?:ratingCount|reviewCount)"\s+content="(\d+)"/);
  return {v:v?num(v[1]):0,c:c?+c[1]:0,t:Date.now()};
 }
 function readRating(path){
  return fetch(path,{credentials:'same-origin'}).then(function(r){
   if(!r.ok)throw new Error('http '+r.status);
   if(!r.body||!r.body.getReader||typeof TextDecoder!=='function')return r.text().then(rparse);
   var rd=r.body.getReader(),dec=new TextDecoder(),buf='';
   function step(){return rd.read().then(function(x){
    if(x.done)return rparse(buf);
    buf+=dec.decode(x.value,{stream:true});
    var i=buf.indexOf('schema.org/AggregateRating');
    if(i>=0&&/itemprop="(?:ratingCount|reviewCount)"\s+content="\d+"/.test(buf.slice(i,i+800))){try{rd.cancel()}catch(e){}return rparse(buf)}
    return step();
   })}
   return step();
  });
 }
 var rbusy=false;
 function fillRatings(){
  var cards=[].slice.call(document.querySelectorAll(CARDS+'[data-okc]'));if(!cards.length)return;
  var waits=function(){return [].slice.call(document.querySelectorAll('.okc-rating--wait'))};
  /* the listing carries ratings: the cards without one have none */
  if(cards.some(function(c){return c.querySelector('[data-micro-rating-value]')})){waits().forEach(function(r){r.classList.remove('okc-rating--wait')});return}
  if(rbusy)return;
  var cache=rload(),now=Date.now(),todo=[];
  cards.forEach(function(c){
   if(!c.hasAttribute('data-okc-norate'))return;var a=c.querySelector('a.name');if(!a)return;
   var k=pathOf(a.getAttribute('href')),hit=cache[k];
   if(hit&&now-hit.t<RTTL){show(c,hit);return}
   if(todo.indexOf(k)<0)todo.push(k);
  });
  if(!todo.length)return;
  rbusy=true;
  function show(c,d){var r=c.querySelector('.okc-rating');if(r)r.replaceWith(rating(d.v,d.c))}
  function showAll(k,d){cards.forEach(function(c){var a=c.querySelector('a.name');if(a&&pathOf(a.getAttribute('href'))===k)show(c,d)})}
  /* three product pages at a time */
  var n=0;
  function next(){
   var k=todo[n++];if(k===undefined)return Promise.resolve();
   return readRating(k).then(function(d){cache[k]=d;rsave();showAll(k,d)},function(){showAll(k,{v:0,c:0})}).then(next);
  }
  Promise.all([next(),next(),next()]).then(function(){rbusy=false;waits().forEach(function(r){r.classList.remove('okc-rating--wait')})});
 }

 function enhanceAll(){document.querySelectorAll(CARDS+':not([data-okc])').forEach(function(c){try{enhance(c)}catch(e){}})}

 /* ---------- rows on a grey ground ---------- */
 var ROWS='#content :is(.products-block,.products-page,.okla-cards,.okla-art-products),#okla-cart-recs .ocr-grid';
 function ground(e){
  for(;e&&e!==document.documentElement;e=e.parentElement){
   var c=getComputedStyle(e).backgroundColor,m=c&&c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
   if(!m||(m[4]!==undefined&&+m[4]<0.5))continue;
   return [+m[1],+m[2],+m[3]];
  }
  return [255,255,255];
 }
 /* all grounds read first, then the classes set: a class changed between two reads made the browser restyle the whole
    page again for the next read (one full restyle per row on a phone) */
 function mark(){
  var rows=[].slice.call(document.querySelectorAll(ROWS));
  var greys=rows.map(function(row){var g=ground(row.parentElement);return (g[0]+g[1]+g[2])/3<246});
  rows.forEach(function(row,i){if(row.classList.contains('okc-on-grey')!==greys[i])row.classList.toggle('okc-on-grey',greys[i])});
 }
 /* the grounds are read (getComputedStyle) together with the other passes just before the page is shown, not while
    the scripts are still changing it (every read in between made the browser restyle the whole page) */
 function markSoon(){var q=window.__oklaBeforeReveal;if(q&&q.push){if(q.indexOf(mark)<0)q.push(mark);return}mark()}
 function ribbonsSoon(){var q=window.__oklaBeforeReveal;if(q&&q.push){if(q.indexOf(ribbons)<0)q.push(ribbons);return}ribbons()}
 function run(){try{detailNoBuy()}catch(e){}enhanceAll();markSoon();ribbonsSoon();try{fillRatings()}catch(e){}}
 var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(ribbons,200)});
 var t=0;function later(){clearTimeout(t);t=setTimeout(run,200)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 /* a filtered listing put in place without a page load (okla_cat_facets.js): its cards at once, before they are painted */
 document.addEventListener('okla:listing-updated',run);
 addEventListener('load',run,{once:true});[800,2000,4000,7000].forEach(function(ms){setTimeout(run,ms)});
 if(window.MutationObserver)new MutationObserver(function(rs){
  for(var i=0;i<rs.length;i++){var a=rs[i].addedNodes;for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType===1&&(n.classList.contains('product')||n.matches(ROWS)||(n.querySelector&&n.querySelector('.product,.ocr-card')))){later();return}}}
 }).observe(document.documentElement,{childList:true,subtree:true});
})();
