/* Okla – the cart on PC (okla_cart_island.css): under each product up to two companions to add ("Doporučujeme
   přidat" - the same pairings as the product page, okla_addons.js), never a product already in the cart and never the
   same one twice; "Přidat" puts it into the cart through the shop's own cart (the cart then redraws itself and the
   product shows up as a line of its own). The discount code is folded behind one link. Only from 1024 px. */
(function(){
 'use strict';
 if(window.__oklaCartIsland)return;window.__oklaCartIsland=true;
 if(!document.body||!document.body.classList.contains('in-kosik'))return;
 var PC=window.matchMedia('(min-width:1024px)');
 var PLUS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
 var CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
 function pathOf(u){try{var p=new URL(u,location.origin).pathname;return p.charAt(p.length-1)==='/'?p:p+'/'}catch(e){return ''}}
 function fmt(n){n=Math.round(n);return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

 /* ---------- the offers ---------- */
 var busy=false,again=false;
 function offers(){
  if(!PC.matches||!window.oklaAddons)return;
  if(busy){again=true;return}
  var rows=[].slice.call(document.querySelectorAll('#content .cart-table tr.removeable'));
  if(!rows.length)return;
  var paths=rows.map(function(r){var a=r.querySelector('a.main-link')||r.querySelector('a[href]');return a?pathOf(a.getAttribute('href')):''});
  /* the same cart as last time and its offers still in place: nothing to do */
  var sig=paths.join('|');
  if(sig===offers.sig&&rows.every(function(r){return r.__oklaCi}))return;
  busy=true;offers.sig=sig;
  var used=paths.slice(),i=0;
  (function next(){
   if(i>=rows.length||i>=6){busy=false;if(again){again=false;offers()}return}
   var row=rows[i],path=paths[i];i++;
   if(!path||!row.isConnected){next();return}
   window.oklaAddons.pick(path,used,2).then(function(list){
    list=(list||[]).slice(0,2);
    list.forEach(function(it){used.push(it.href)});
    place(row,list);
    next();
   },function(){next()});
  })();
 }
 function place(row,list){
  var old=row.nextElementSibling;
  if(old&&old.classList.contains('okla-ci-offers'))old.remove();
  row.__oklaCi=1;
  row.classList.toggle('okla-ci-has-offers',!!list.length);
  if(!list.length)return;
  var tr=document.createElement('tr');tr.className='okla-ci-offers';
  var td=document.createElement('td');td.colSpan=Math.max(1,row.children.length);
  td.innerHTML='<div class="okla-ci"><span class="okla-ci__head">Doporučujeme přidat</span>'+list.map(function(it,k){
   return '<div class="okla-ci__row" data-k="'+k+'">'+
    '<a class="okla-ci__pic" href="'+esc(it.href)+'" tabindex="-1" aria-hidden="true">'+(it.img?'<img src="'+esc(it.img)+'" alt="" loading="lazy">':'')+'</a>'+
    '<span><a class="okla-ci__name" href="'+esc(it.href)+'">'+esc(it.name)+'</a>'+(it.note?'<span class="okla-ci__note">'+esc(it.note)+'</span>':'')+'</span>'+
    '<span class="okla-ci__price">'+fmt(it.price)+'</span>'+
    '<button type="button" class="okla-ci__add" aria-label="Přidat do košíku: '+esc(it.name)+'">'+PLUS+'<span>Přidat</span></button>'+
   '</div>';
  }).join('')+'</div>';
  [].forEach.call(td.querySelectorAll('.okla-ci__add'),function(b){
   b.addEventListener('click',function(){
    var it=list[+b.closest('.okla-ci__row').getAttribute('data-k')];if(!it)return;
    b.disabled=true;b.querySelector('span').textContent='Přidávám…';
    try{window.shoptet.cartShared.addToCart({priceId:String(it.prc),amount:1})}
    catch(e){location.href=it.href}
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
 var t=0;
 function run(){arrows();var on=PC.matches&&!!document.querySelector('#content .cart-inner:not(.cart-empty)');document.documentElement.classList.toggle('okla-ci-page',on);backdrop(on);coupon();offers()}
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
