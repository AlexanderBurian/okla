/* Okla – the cart on PC (okla_cart_island.css): under each product up to two companions to add ("Doporučujeme
   přidat" - the same pairings as the product page, okla_addons.js), never a product already in the cart and never the
   same one twice; "Přidat" puts it into the cart through the shop's own cart (the cart then redraws itself and the
   product shows up as a line of its own). The discount code is folded behind one link. Only from 1024 px. */
(function(){
 'use strict';
 if(window.__oklaCartIsland)return;window.__oklaCartIsland=true;
 /* the cart and the two order steps after it (Doprava a platba, Dodací údaje); the cart's own parts only in the cart */
 var B=document.body;if(!B||!/(^| )in-(kosik|krok-1|krok-2)( |$)/.test(B.className))return;
 var CART=B.classList.contains('in-kosik');
 var PC=window.matchMedia('(min-width:1024px)');
 var CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
 function pathOf(u){try{var p=new URL(u,location.origin).pathname;return p.charAt(p.length-1)==='/'?p:p+'/'}catch(e){return ''}}
 function fmt(n){n=Math.round(n);return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

 /* ---------- the offers (the Alza way: a ticked list under the product) ----------
    Each product gets up to two companions as rows with a tick box. Ticking adds the companion to the cart; it then shows
    ticked under its product (its own cart line is not shown again on PC) and unticking removes it. Which companion was
    added under which product is kept for the visit (sessionStorage). */
 var KEY='okla-ci-added';
 function loadMap(){try{return JSON.parse(sessionStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
 function saveMap(m){try{sessionStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
 function rowPath(r){var a=r.querySelector('a.main-link')||r.querySelector('a[href]');return a?pathOf(a.getAttribute('href')):''}
 var busy=false,again=false;
 function offers(){
  if(!PC.matches||!window.oklaAddons)return;
  if(busy){again=true;return}
  var rows=[].slice.call(document.querySelectorAll('#content .cart-table tr.removeable'));
  if(!rows.length)return;
  var paths=rows.map(rowPath),byPath={};rows.forEach(function(r,i){byPath[paths[i]]=r});
  /* companions added under a product that is still in the cart, with the companion still in it */
  var map=loadMap();
  Object.keys(map).forEach(function(k){if(!byPath[k]||!byPath[map[k]]||k===map[k])delete map[k]});
  saveMap(map);
  var sig=paths.join('|')+'#'+JSON.stringify(map);
  if(sig===offers.sig&&rows.every(function(r){return r.__oklaCi}))return;
  busy=true;offers.sig=sig;
  rows.forEach(function(r,i){var isAddon=!!map[paths[i]];r.classList.toggle('okla-ci-addon-line',isAddon);if(isAddon){r.__oklaCi=1;var n=r.nextElementSibling;if(n&&n.classList.contains('okla-ci-offers'))n.remove()}});
  var used=paths.slice(),i=0;
  (function next(){
   if(i>=rows.length||i>=8){busy=false;if(again){again=false;offers()}return}
   var row=rows[i],path=paths[i];i++;
   if(!path||!row.isConnected||map[path]){next();return}
   /* the ones already added under it: ticked, from their own cart line */
   var ticked=Object.keys(map).filter(function(k){return map[k]===path}).map(function(k){
    var r=byPath[k],img=r.querySelector('td.cart-p-image img'),pr=r.querySelector('.price-final');
    return {href:k,name:(r.querySelector('a.main-link')||{}).textContent||'',img:img?(img.getAttribute('data-src')||img.src):'',priceText:pr?pr.textContent.trim():'',line:r,on:true};
   });
   var need=Math.max(0,2-ticked.length);
   (need?window.oklaAddons.pick(path,used,need):Promise.resolve([])).then(function(list){
    list=(list||[]).slice(0,need);
    list.forEach(function(it){used.push(it.href)});
    place(row,ticked.concat(list));
    next();
   },function(){place(row,ticked);next()});
  })();
 }
 var TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
 function place(row,list){
  var old=row.nextElementSibling;
  if(old&&old.classList.contains('okla-ci-offers'))old.remove();
  row.__oklaCi=1;
  row.classList.toggle('okla-ci-has-offers',!!list.length);
  if(!list.length)return;
  var tr=document.createElement('tr');tr.className='okla-ci-offers';
  var td=document.createElement('td');td.colSpan=Math.max(1,row.children.length);
  td.innerHTML='<div class="okla-ci">'+list.map(function(it,k){
   return '<label class="okla-ci__row'+(it.on?' is-on':'')+'" data-k="'+k+'">'+
    '<input type="checkbox" class="okla-ci__cb"'+(it.on?' checked':'')+' aria-label="'+(it.on?'Odebrat z košíku: ':'Přidat do košíku: ')+esc(it.name.trim())+'">'+
    '<span class="okla-ci__box" aria-hidden="true">'+TICK+'</span>'+
    '<span class="okla-ci__pic" aria-hidden="true">'+(it.img?'<img src="'+esc(it.img)+'" alt="" loading="lazy">':'')+'</span>'+
    '<a class="okla-ci__name" href="'+esc(it.href)+'">'+esc(it.name.trim())+'</a>'+
    '<span class="okla-ci__price">'+(it.priceText?esc(it.priceText):fmt(it.price))+'</span>'+
   '</label>';
  }).join('')+'</div>';
  [].forEach.call(td.querySelectorAll('.okla-ci__cb'),function(cb){
   cb.addEventListener('change',function(){
    var lab=cb.closest('.okla-ci__row'),it=list[+lab.getAttribute('data-k')];if(!it)return;
    lab.classList.add('is-busy');cb.disabled=true;
    var map=loadMap(),parent=rowPath(row);
    if(cb.checked){
     map[it.href]=parent;saveMap(map);
     try{window.shoptet.cartShared.addToCart({priceId:String(it.prc),amount:1})}catch(e){location.href=it.href}
    }else{
     delete map[it.href];saveMap(map);
     var rm=it.line&&it.line.querySelector('.remove-item,button[type=submit]');
     if(rm)rm.click();else location.reload();
    }
   });
  });
  tr.appendChild(td);row.after(tr);
 }

 /* ---------- the discount code behind one link ---------- */
 var couponOpen=false;
 function coupon(){
  if(!PC.matches)return;
  var card=document.querySelector('#content .okla-cart-aside__card--coupon');if(!card||card.__oklaCi)return;
  card.__oklaCi=1;
  var input=card.querySelector('.okla-coupon__input');
  /* a code already being typed or applied stays open */
  if(input&&input.value)couponOpen=true;
  var b=document.createElement('button');b.type='button';b.className='okla-ci-coupon-toggle';
  b.innerHTML='<span>Máte slevový nebo dárkový kód?</span>'+CHEV;
  b.setAttribute('aria-expanded',String(couponOpen));
  b.addEventListener('click',function(){
   couponOpen=!card.classList.toggle('okla-ci-closed');b.setAttribute('aria-expanded',String(couponOpen));
   if(couponOpen&&input)try{input.focus({preventScroll:true})}catch(e){}
  });
  card.classList.toggle('okla-ci-closed',!couponOpen);
  var slot=card.querySelector('.okla-coupon');
  if(slot&&slot.parentNode)slot.parentNode.insertBefore(b,slot);else card.appendChild(b);
 }

 /* the suggestions' arrows level with the middle of the product pictures, as on the homepage rows */
 function arrows(){
  if(!PC.matches)return;
  var wrap=document.querySelector('#okla-cart-recs .ocr-wrap'),pic=wrap&&wrap.querySelector('.okc-pic,.ocr-pic,img');
  if(!wrap||!pic)return;
  var w=wrap.getBoundingClientRect(),r=pic.getBoundingClientRect();if(!r.height)return;
  var top=Math.round(r.top-w.top+r.height/2-32)+'px';
  if(wrap.style.getPropertyValue('--oci-arrow-top')!==top)wrap.style.setProperty('--oci-arrow-top',top);
 }
 /* the homepage's own backdrop (okla_home_side.js, spotBackground): under the header the white turns softly into the
    light blue that then runs on down the page - the same layer, the same gradient */
 function backdrop(on){
  var bg=document.getElementById('okla-pod-backdrop');
  if(!on){if(bg&&bg.getAttribute('data-okla-ci'))bg.remove();return}
  var z=window.__oklaDZ||1,hd=document.getElementById('header'),hb=hd?(hd.getBoundingClientRect().bottom+window.pageYOffset)/z:0;
  if(!bg){bg=document.createElement('div');bg.id='okla-pod-backdrop';bg.setAttribute('aria-hidden','true');bg.setAttribute('data-okla-ci','1');document.body.insertBefore(bg,document.body.firstChild)}
  bg.style.top=hb+'px';bg.style.height='520px';
  bg.style.backgroundImage='linear-gradient(180deg,#ffffff 0px,#ffffff 30px,#f3f9fe 110px,#e3f1fd 190px,#cfe7fb 280px,#c2e3fa 370px,#bbe0f9 460px,#bbe0f9 520px)';
 }
 /* the product lines the Alza way: the product's code under its name, the stock after the amount */
 function lines(){
  if(!PC.matches)return;
  [].forEach.call(document.querySelectorAll('#content .cart-table tr.removeable'),function(r){
   if(r.__oklaLine)return;r.__oklaLine=1;
   var name=r.querySelector('td.p-name'),sku=r.getAttribute('data-micro-sku');
   if(name&&sku&&!name.querySelector('.okla-ci-code')){var c=document.createElement('span');c.className='okla-ci-code';c.textContent='('+sku+')';name.appendChild(c)}
   var av=r.querySelector('td.p-availability'),q=r.querySelector('td.p-quantity');
   if(av&&q&&q.nextElementSibling!==av)q.after(av);
  });
 }
 var t=0;
 function run(){if(CART){lines();arrows()}var on=PC.matches&&(CART?!!document.querySelector('#content .cart-inner:not(.cart-empty)'):true);document.documentElement.classList.toggle('okla-ci-page',on);backdrop(on);if(CART){coupon();offers()}}
 function later(){clearTimeout(t);t=setTimeout(run,120)}
 run();
 /* the shop redraws the whole cart after every change (amount, removal, an added product): offers again */
 if(window.MutationObserver){
  var host=document.getElementById('content')||document.body;
  new MutationObserver(function(rs){
   for(var i=0;i<rs.length;i++){var a=rs[i].addedNodes;for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType===1&&!(n.classList&&(n.classList.contains('okla-ci-offers')||n.classList.contains('okla-ci-coupon-toggle')))){later();return}}}
  }).observe(host,{childList:true,subtree:true});
 }
 if(window.oklaLiveCatalog&&window.oklaLiveCatalog.ready)window.oklaLiveCatalog.ready.then(later);
 if(PC.addEventListener)PC.addEventListener('change',later);
 addEventListener('resize',later,{passive:true});addEventListener('load',later);
})();
