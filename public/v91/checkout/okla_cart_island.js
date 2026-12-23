/* Okla – the cart on PC (okla_cart_island.css): in the right column, under the summary and "Pokračovat", the real
   accessories of the products in the cart ("Doplňte si k nákupu", okla_addons.js accessories()), never one already in
   the cart; "Přidat" puts it into the cart through the shop's own cart (the cart then redraws itself and the product
   shows up as a line of its own). Only from 1024 px. (The ticked rows under each product, offers(), are no longer
   used.) */
(function(){
 'use strict';
 if(window.__oklaCartIsland)return;window.__oklaCartIsland=true;
 /* the cart, the two order steps after it (Doprava a platba, Dodací údaje) and the thank-you page; the cart's own parts
    only in the cart */
 var B=document.body;if(!B||!/(^| )in-(kosik|krok-1|krok-2|dekujeme)( |$)/.test(B.className))return;
 var CART=B.classList.contains('in-kosik');
 var PC=window.matchMedia('(min-width:1024px)');
 function pathOf(u){try{var p=new URL(u,location.origin).pathname;return p.charAt(p.length-1)==='/'?p:p+'/'}catch(e){return ''}}
 function fmt(n){n=Math.round(n);return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

 /* ---------- the offers (the plain way: a ticked list under the product) ----------
    Each product gets up to two companions as rows with a tick box. Ticking adds the companion to the cart; it then shows
    ticked under its product (its own cart line is not shown again on PC) and unticking removes it. Which companion was
    added under which product is kept for the visit (sessionStorage). */
 var KEY='okla-ci-added';
 function loadMap(){try{return JSON.parse(sessionStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
 function saveMap(m){try{sessionStorage.setItem(KEY,JSON.stringify(m))}catch(e){}}
 function rowPath(r){var a=r.querySelector('a.main-link')||r.querySelector('a[href]');return a?pathOf(a.getAttribute('href')):''}
 var busy=false,again=false;
 /* the companions picked for each product (a few more than shown), so a redrawn cart gets its rows back at once - in the
    same frame, before the browser paints the shop's bare cart - and the rows built last time (pictures already shown)
    are put back as they are when nothing in them changed */
 var cache={},built={};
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
   var pool=(cache[path]||[]).filter(function(it){return used.indexOf(it.href)<0});
   if(!need||pool.length>=need){
    var list=pool.slice(0,need);list.forEach(function(it){used.push(it.href)});
    place(row,ticked.concat(list));next();return;
   }
   window.oklaAddons.accessories(path,used,need+2).then(function(list){
    list=list||[];if(list.length)cache[path]=list;
    list=list.slice(0,need);
    list.forEach(function(it){used.push(it.href)});
    place(row,ticked.concat(list));
    next();
   },function(){place(row,ticked);next()});
  })();
 }
 /* ---------- the right column: "Doplňte si k nákupu" ----------
    Under the summary and "Pokračovat", the real accessories of the products in the cart (okla_addons.js accessories()):
    a picture, the name, a line about it, the price and "Přidat", which puts it into the cart through the shop's own
    cart - the cart redraws itself, the accessory becomes a line of its own and leaves this list. Nothing to offer:
    no list. The list built last time is put back at once when the cart is redrawn with the same products. */
 var accSig='',accBox=null,accRun=0;
 function accItem(it){
  var row=document.createElement('div');row.className='okla-ci-acc__item';
  row.innerHTML='<a class="okla-ci-acc__pic" href="'+esc(it.href)+'" tabindex="-1" aria-hidden="true">'+(it.img?'<img src="'+esc(it.img)+'" alt="" loading="lazy">':'')+'</a>'+
   '<div class="okla-ci-acc__body"><a class="okla-ci-acc__name" href="'+esc(it.href)+'">'+esc(it.name)+'</a>'+(it.note?'<span class="okla-ci-acc__note">'+esc(it.note)+'</span>':'')+'<span class="okla-ci-acc__price">'+fmt(it.price)+'</span></div>'+
   '<button type="button" class="okla-ci-acc__add">Přidat</button>';
  var b=row.querySelector('.okla-ci-acc__add');
  b.setAttribute('aria-label','Přidat do košíku: '+it.name);
  b.addEventListener('click',function(){
   if(row.classList.contains('is-busy'))return;row.classList.add('is-busy');b.textContent='Přidávám…';
   try{window.shoptet.cartShared.addToCart({priceId:String(it.prc),amount:1})}catch(e){location.href=it.href}
  });
  return row;
 }
 function accPanel(){
  var inner=document.querySelector('#content .cart-inner:not(.cart-empty)');
  if(!PC.matches||!inner||!window.oklaAddons||!window.oklaAddons.accessories){if(accBox)accBox.remove();return}
  var paths=[].map.call(document.querySelectorAll('#content .cart-table tr.removeable'),rowPath).filter(Boolean);
  var sig=paths.join('|');
  if(accBox&&accBox.__sig===sig){if(accBox.parentNode!==inner)inner.appendChild(accBox);return}
  if(sig===accSig)return;
  accSig=sig;var run=++accRun;
  Promise.all(paths.map(function(p){return window.oklaAddons.accessories(p,paths,4).then(null,function(){return null})})).then(function(lists){
   if(run!==accRun)return;
   var seen={},items=[];
   lists.forEach(function(l){(l||[]).forEach(function(it){if(!seen[it.href]&&items.length<4){seen[it.href]=1;items.push(it)}})});
   if(accBox)accBox.remove();accBox=null;
   if(!items.length)return;
   var box=document.createElement('section');box.className='okla-ci-acc';box.__sig=sig;
   var h=document.createElement('h3');h.className='okla-ci-acc__title';h.textContent='Doplňte si k nákupu';box.appendChild(h);
   items.forEach(function(it){box.appendChild(accItem(it))});
   accBox=box;
   var host=document.querySelector('#content .cart-inner:not(.cart-empty)');if(host)host.appendChild(box);
  });
 }

 var TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
 function lineOf(href){
  var rows=document.querySelectorAll('#content .cart-table tr.removeable');
  for(var i=0;i<rows.length;i++)if(rowPath(rows[i])===href)return rows[i];
  return null;
 }
 function place(row,list){
  var old=row.nextElementSibling;
  if(old&&old.classList.contains('okla-ci-offers'))old.remove();
  row.__oklaCi=1;
  row.classList.toggle('okla-ci-has-offers',!!list.length);
  if(!list.length)return;
  var path=rowPath(row),sig=list.map(function(it){return it.href+(it.on?'+':'-')}).join('|'),keep=built[path];
  if(keep&&keep.sig===sig&&!keep.tr.querySelector('.is-busy')){keep.tr.firstChild.colSpan=Math.max(1,row.children.length);row.after(keep.tr);return}
  var tr=document.createElement('tr');tr.className='okla-ci-offers';built[path]={sig:sig,tr:tr};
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
    var map=loadMap(),parent=path;
    if(cb.checked){
     map[it.href]=parent;saveMap(map);
     try{window.shoptet.cartShared.addToCart({priceId:String(it.prc),amount:1})}catch(e){location.href=it.href}
    }else{
     delete map[it.href];saveMap(map);
     var line=lineOf(it.href),rm=line&&line.querySelector('.remove-item,button[type=submit]');
     if(rm)rm.click();else location.reload();
    }
   });
  });
  tr.appendChild(td);row.after(tr);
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
 /* the product lines the plain way: the product's code under its name, the stock after the amount */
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
 function run(){if(CART){lines();arrows()}var on=PC.matches&&(CART?!!document.querySelector('#content .cart-inner:not(.cart-empty)'):true);document.documentElement.classList.toggle('okla-ci-page',on);backdrop(on);if(CART)accPanel()}
 function later(){clearTimeout(t);t=setTimeout(run,120)}
 run();
 /* the shop redraws the whole cart after every change (amount, removal, an added product): offers again */
 if(window.MutationObserver){
  var host=document.getElementById('content')||document.body;
  new MutationObserver(function(rs){
   /* at once (not a moment later): the cart is put together again before the browser paints the bare one */
   for(var i=0;i<rs.length;i++){var a=rs[i].addedNodes;for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType===1&&!(n.classList&&(n.classList.contains('okla-ci-offers')||n.classList.contains('okla-ci-acc')))){run();return}}}
  }).observe(host,{childList:true,subtree:true});
 }
 if(window.oklaLiveCatalog&&window.oklaLiveCatalog.ready)window.oklaLiveCatalog.ready.then(later);
 if(PC.addEventListener)PC.addEventListener('change',later);
 addEventListener('resize',later,{passive:true});addEventListener('load',later);
})();
