/* Okla.cz (2026-12-12): the order steps after the cart (Doprava a platba, Dodací údaje) on PC are a quiet page of their
   own, laid out like a classic one-page checkout: the white left half holds the Okla.cz logo, the step trail, the shop's
   own form (moved here whole, so every radio, the pickup-point widget and the validation work as before) and the shop's
   own "Pokračovat" / "Objednat" button; the grey right half is a summary built from the shop's recapitulation (and
   rebuilt whenever the shop updates it). Nothing is submitted or changed by this script. Phones keep their layout.
   Tablets get the PC layout too (from 768 px), so turning one round changes nothing. Between a phone's width and a
   tablet's (a phone turned round, a window made narrower) everything moved is put back where it was and the other
   layout is built from it, without a reload - what the customer has typed or chosen stays (2026-12-25). */
(function(){
 'use strict';
 if(window.__oklaCoSplit)return;window.__oklaCoSplit=true;
 var PC=window.matchMedia?window.matchMedia('(min-width:768px)'):null;
 /* everything a layout does to the shop's page, so it can be taken back (undoAll) */
 var undo=[];
 function put(node,parent,ref){
  var mark=document.createComment('okla-co');node.parentNode.insertBefore(mark,node);parent.insertBefore(node,ref||null);
  undo.push(function(){
   /* the shop may have swapped its cart block for a fresh one meanwhile */
   var n=node.id==='cart-wrapper'?(document.getElementById('cart-wrapper')||node):node;
   if(mark.parentNode)mark.parentNode.replaceChild(n,mark);
  });
 }
 function add(node,parent,ref){parent.insertBefore(node,ref||null);undo.push(function(){node.remove()})}
 function cls(el,c){if(el.classList.contains(c))return;el.classList.add(c);undo.push(function(){el.classList.remove(c)})}
 function text(el,t){var was=el.textContent;el.textContent=t;undo.push(function(){el.textContent=was})}
 function styled(el){var was=el.getAttribute('style');undo.push(function(){if(was===null)el.removeAttribute('style');else el.setAttribute('style',was)});return el}
 function watch(fn,node,opts){var o=new MutationObserver(fn);o.observe(node,opts);undo.push(function(){o.disconnect()})}
 function undoAll(){while(undo.length){try{undo.pop()()}catch(e){}}}
 function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():''}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function plural(n){return n===1?'položka':(n>=2&&n<=4?'položky':'položek')}

 function summary(side){
  var box=document.getElementById('summary-box');if(!box)return;
  var items=[].slice.call(box.querySelectorAll('.cart-items .cart-item')),count=0,psum=0,productRows=0,xh='',h='';
  var xname={};(window.OKLA_CO_EXTRAS||[]).forEach(function(x){xname[x.name]=1});
  items.forEach(function(it){
   var img=it.querySelector('img'),a=it.querySelector('.cart-item-name a')||it.querySelector('.cart-item-name');
   var pr=txt(it.querySelector('.cart-item-price'));
   /* an extra (express dispatch, extra protection) is its own line under the subtotal, not a product */
   if(xname[txt(a)]){xh+='<div class="okla-co__row"><span>'+esc(txt(a))+'</span><span>'+esc(pr)+'</span></div>';return}
   productRows++;
   psum+=parseInt(pr.replace(/[^0-9]/g,''),10)||0;
   var q=parseInt(txt(it.querySelector('.cart-item-amount')),10)||1;count+=q;
   h+='<div class="okla-co__item"><span class="okla-co__pic">'+(img?'<img alt="" src="'+esc(img.currentSrc||img.src)+'">':'')+'<b class="okla-co__qty">'+q+'</b></span>'+
    '<span class="okla-co__name">'+esc(txt(a))+'</span><span class="okla-co__price">'+esc(txt(it.querySelector('.cart-item-price')))+'</span></div>';
  });
  h='<div class="okla-co__items'+(productRows>5?' okla-co__items--scroll':'')+'">'+h+'</div><div class="okla-co__rows">';
  var goods=box.querySelector('.okla-goods-total-label > div:last-child')||box.querySelector('.order-summary-item.helper > div:last-child');
  var gtxt=xh?String(psum).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0Kč':txt(goods);
  h+='<div class="okla-co__row"><span>Mezisoučet · '+count+' '+plural(count)+'</span><span>'+esc(gtxt)+'</span></div>'+xh;
  [].forEach.call(box.querySelectorAll('.recapitulation-single'),function(r){
   var st=r.querySelector('strong');if(!st)return;
   var price=txt(st.querySelector('span')),name=txt(st).replace(price,'').trim();
   var label=txt(r.querySelector('span:not(strong span)')||r.firstElementChild).replace(/:$/,'');
   if(!name)return;
   price=price?price.charAt(0).toUpperCase()+price.slice(1).toLowerCase():'';
   h+='<div class="okla-co__row"><span>'+esc(label)+' <small>'+esc(name)+'</small></span><span>'+esc(price)+'</span></div>';
  });
  var tot=box.querySelector('.order-summary-item.price .price')||box.querySelector('.price-primary span');
  h+='</div><div class="okla-co__total"><span>Celkem</span><span><small>CZK</small> '+esc(txt(tot))+'</span></div>';
  side.innerHTML=h;
 }

 function logoHtml(){var l=document.querySelector('#header .site-name img, #header .logo img, #header a[href="/"] img'),src=l?(l.currentSrc||l.src):'';return '<a class="okla-co__logo" href="/" aria-label="Okla.cz">'+(src?'<img alt="Okla.cz" src="'+esc(src)+'">':'Okla.cz')+'</a>'}
 /* the cart: the shop's whole cart block (rows, − 1 +, remove, add-ons, the bar with "Pokračovat") moves to the left
    half as it is, so every button keeps working; the right half sums it up and offers the discount code */
 /* extras the customer can add to the order: real (hidden) products in the shop, ticked on the left under the
    free-delivery bar, each with its pictogram (a parcel with a lightning badge / a shield badge); the shop's own cart calls add and remove them, so price, order and invoice all carry them */
 var EXTRAS=[
  {sku:'SLUZBA-EXPRES',priceId:491,name:'Expresní odeslání',text:'Váš balík vždy odešleme jako první, přednostně před ostatními objednávkami.',price:'79\u00a0Kč',icon:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 41 13 24 21 7 13z" fill="#ffc845"/><path d="M7 13 24 21v20L7 32z" fill="#f7a823"/><path d="M41 13 24 21v20l17-9z" fill="#e48f14"/><path d="M13.5 9.9 17.5 8.1 34.5 16.1V35.4l-4 2.1V17.9z" fill="#fde3a7"/><path d="M24 5 41 13v19L24 41 7 32V13zM7 13l17 8 17-8M24 21v20" fill="none" stroke="#1d2b3d" stroke-width="2" stroke-linejoin="round"/><circle cx="36" cy="35.5" r="9.5" fill="#0571de" stroke="#fff" stroke-width="2.4"/><path d="M37.6 28.8 32.4 36.2h3.9l-1.4 5.2 5.3-7.5h-3.9z" fill="#fff"/></svg>'},
  {sku:'SLUZBA-OCHRANA',priceId:494,name:'Extra ochrana balíku',text:'Nad rámec běžného balení: pevná krabice s ochrannou výplní.',price:'59\u00a0Kč',icon:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 41 13 24 21 7 13z" fill="#ffc845"/><path d="M7 13 24 21v20L7 32z" fill="#f7a823"/><path d="M41 13 24 21v20l17-9z" fill="#e48f14"/><path d="M13.5 9.9 17.5 8.1 34.5 16.1V35.4l-4 2.1V17.9z" fill="#fde3a7"/><path d="M24 5 41 13v19L24 41 7 32V13zM7 13l17 8 17-8M24 21v20" fill="none" stroke="#1d2b3d" stroke-width="2" stroke-linejoin="round"/><path d="M36 25.2l8.3 3.1v6.2c0 5.1-3.5 8.8-8.3 10.3-4.8-1.5-8.3-5.2-8.3-10.3v-6.2z" fill="#0571de" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M32.3 35.1l2.7 2.7 4.9-5.1" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
 ],EXTRAS_BY_SKU={};window.OKLA_CO_EXTRAS=EXTRAS;EXTRAS.forEach(function(x){EXTRAS_BY_SKU[x.sku]=x});
 var xBusy=0;
 function xPost(url,data){
  var fd=new URLSearchParams(data);fd.set('language','cs');
  return fetch(url,{method:'POST',credentials:'same-origin',body:fd,headers:{'X-Requested-With':'XMLHttpRequest','Content-Type':'application/x-www-form-urlencoded'}});
 }
 function xRefresh(){
  try{if(window.shoptet&&shoptet.cart&&typeof shoptet.cart.getCartContent==='function'){shoptet.cart.getCartContent();return}}catch(e){}
  location.reload();
 }
 function xrowsIn(inner){return [].slice.call(inner.querySelectorAll('.cart-table tr.removeable')).filter(function(tr){return !!EXTRAS_BY_SKU[tr.getAttribute('data-micro-sku')]})}
 function extras(xrows,inner){
  var form=inner||document.querySelector('.okla-co__form');inner=inner||(form&&form.querySelector('.cart-inner'));if(!inner)return;
  var have={};xrows.forEach(function(tr){var id=(tr.querySelector('input[name=itemId]')||{}).value;have[tr.getAttribute('data-micro-sku')]=id||'1'});
  /* only extras left (every product taken out): take the extras out too, so the cart is empty */
  var products=[].slice.call(inner.querySelectorAll('.cart-table tr.removeable')).filter(function(tr){return !EXTRAS_BY_SKU[tr.getAttribute('data-micro-sku')]});
  if(!products.length&&xrows.length){if(!xBusy){xBusy=1;Promise.all(xrows.map(function(tr){return xPost('/action/Cart/deleteCartItem/',{itemId:(tr.querySelector('input[name=itemId]')||{}).value})})).then(function(){location.reload()},function(){location.reload()})}return}
  var box=inner.querySelector('.okla-co__extras');
  if(!box){
   box=document.createElement('div');box.className='okla-co__extras';
   box.innerHTML='<p class="okla-co__extras-h">Přidat k objednávce</p>'+EXTRAS.map(function(x){
    return '<label class="okla-co__extra" data-sku="'+x.sku+'"><input type="checkbox"><span class="okla-co__extra-i">'+x.icon+'</span><span class="okla-co__extra-t"><b>'+esc(x.name)+'</b><small>'+esc(x.text)+'</small></span><span class="okla-co__extra-p">+'+x.price+'</span></label>'}).join('');
   
   [].forEach.call(box.querySelectorAll('.okla-co__extra input'),function(cb){
    cb.addEventListener('change',function(){
     var x=EXTRAS_BY_SKU[cb.closest('.okla-co__extra').getAttribute('data-sku')];if(xBusy){cb.checked=!cb.checked;return}
     xBusy=1;box.classList.add('is-busy');
     var on=cb.checked,itemId=box.__have&&box.__have[x.sku];
     (on?xPost('/action/Cart/addCartItem/',{priceId:String(x.priceId),amount:'1'}):xPost('/action/Cart/deleteCartItem/',{itemId:itemId}))
      .then(function(){xBusy=0;xRefresh()},function(){xBusy=0;box.classList.remove('is-busy');cb.checked=!on});
    });
   });
  }
  /* always between the free-delivery bar and the buttons (the shop adds those back after a refresh) */
  var sum=inner.querySelector('.okla-cart-summary'),nav=inner.querySelector('.okla-step-nav');
  if(sum&&sum.parentNode){if(sum.nextSibling!==box)sum.parentNode.insertBefore(box,sum.nextSibling)}
  else if(nav&&nav.parentNode){if(nav.previousSibling!==box)nav.parentNode.insertBefore(box,nav)}
  else if(box.parentNode!==inner)inner.appendChild(box);
  box.__have=have;box.classList.remove('is-busy');
  [].forEach.call(box.querySelectorAll('.okla-co__extra'),function(l){var on=!!have[l.getAttribute('data-sku')];l.classList.toggle('is-on',on);l.querySelector('input').checked=on});
 }
 /* PC lists the products on the right only (their number is changed in the cart panel, which opens from 992 px); a tablet
    has no such panel, so there the cart's own table stays on the left with its − + and ✕, and the right keeps the sums */
 var WIDE=window.matchMedia?window.matchMedia('(min-width:992px)'):null;
 function cartTable(tb){
  if(!WIDE||WIDE.matches){if(tb.style.getPropertyValue('display')!=='none')tb.style.setProperty('display','none','important')}
  else if(tb.style.getPropertyValue('display'))tb.style.removeProperty('display');
 }
 if(WIDE&&WIDE.addEventListener)WIDE.addEventListener('change',function(){[].forEach.call(document.querySelectorAll('.okla-co--cart .cart-table'),cartTable)});
 function cartSummary(side){
  /* PC: the products are listed on the right only, the cart's own table stays (its buttons are pressed from the right), unseen */
  [].forEach.call(document.querySelectorAll('.okla-co__form .cart-table'),cartTable);
  var all=[].slice.call(document.querySelectorAll('.okla-co__form .cart-table tr.removeable')),count=0,sum=0,extra=0;
  var isX=function(tr){return !!EXTRAS_BY_SKU[tr.getAttribute('data-micro-sku')]};
  var rows=all.filter(function(tr){return !isX(tr)}),xrows=all.filter(isX);
  extras(xrows);
  var h='<div class="okla-co__items'+(rows.length>5?' okla-co__items--scroll':'')+'">';
  rows.forEach(function(tr){
   var img=tr.querySelector('.cart-p-image img'),q=parseInt((tr.querySelector('input.amount')||{}).value,10)||1;count+=q;
   var pr=txt(tr.querySelector('.p-total .price-final'));sum+=parseInt(pr.replace(/[^0-9]/g,''),10)||0;
   h+='<div class="okla-co__item"><span class="okla-co__pic">'+(img?'<img alt="" src="'+esc(img.currentSrc||img.src)+'">':'')+'<b class="okla-co__qty">'+q+'</b></span>'+
    '<span class="okla-co__name">'+esc(txt(tr.querySelector('.p-name .main-link')))+'</span><span class="okla-co__price">'+esc(pr)+'</span></div>';
  });
  h+='</div>';
  var money=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0Kč'};
  var note=txt(document.querySelector('.okla-co__form .okla-coupon__note'));
  h+='<form class="okla-co__coupon" novalidate><input type="text" class="okla-co__coupon-in" placeholder="Slevový kód" aria-label="Slevový kód" autocomplete="off"><button type="submit" class="okla-co__coupon-btn">Použít</button></form>'+
   (note?'<p class="okla-co__coupon-note" role="status">'+esc(note)+'</p>':'');
  /* the extras (express dispatch, extra protection) are their own lines, not products */
  var xh='';xrows.forEach(function(tr){var pr=txt(tr.querySelector('.p-total .price-final'));extra+=parseInt(pr.replace(/[^0-9]/g,''),10)||0;
   xh+='<div class="okla-co__row"><span>'+esc(EXTRAS_BY_SKU[tr.getAttribute('data-micro-sku')].name)+'</span><span>'+esc(pr)+'</span></div>'});
  var ship=txt(document.querySelector('.okla-co__form .okla-cart-summary__row--ship .okla-cart-summary__val'));
  /* the sums always add up: what the shop shows, else the rows' own totals added together */
  var goods=money(sum);
  var tot=txt(document.querySelector('.okla-co__form .okla-ref-total__value'))||txt(document.querySelector('.okla-co__form .okla-cart-summary__gross'));
  if(!/\d/.test(tot))tot=money(sum+extra);
  if(!ship)ship='V dalším kroku';
  h+='<div class="okla-co__rows"><div class="okla-co__row"><span>Mezisoučet · '+count+' '+plural(count)+'</span><span>'+esc(goods)+'</span></div>'+
   xh+'<div class="okla-co__row"><span>Doprava</span><span>'+esc(ship?ship.charAt(0).toUpperCase()+ship.slice(1):'')+'</span></div></div>'+
   '<div class="okla-co__total"><span>Celkem</span><span><small>CZK</small> '+esc(tot)+'</span></div>';
  var keep=side.querySelector('.okla-co__coupon-in'),val=keep?keep.value:'';
  side.innerHTML=h;
  var inp=side.querySelector('.okla-co__coupon-in');inp.value=val;
  side.querySelector('.okla-co__coupon').addEventListener('submit',function(e){
   e.preventDefault();var code=inp.value.trim();if(!code)return inp.focus();
   var src=document.querySelector('.okla-co__form .okla-coupon__input'),go=document.querySelector('.okla-co__form .okla-coupon__btn');
   if(!src||!go)return;src.value=code;src.dispatchEvent(new Event('input',{bubbles:true}));go.click();
  });
 }
 function cart(b){
  var wrap=document.getElementById('cart-wrapper');if(!wrap)return false;
  if(!wrap.querySelector('.cart-table tr.removeable'))return true; /* an empty cart keeps its own page */
  if(document.querySelector('.okla-co'))return true;
  var co=document.createElement('div');co.className='okla-co okla-co--cart';
  co.innerHTML='<div class="okla-co__main"><div class="okla-co__col">'+logoHtml()+
   '<nav class="okla-co__crumbs" aria-label="Kroky objednávky"><b>Košík</b><i>›</i><span>Doprava a platba</span><i>›</i><span>Dodací údaje</span></nav>'+
   '<div class="okla-co__form"></div>'+
   '<div class="okla-co__legal"><a href="/obchodni-podminky/">Obchodní podmínky</a><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a><span class="okla-co__company">IČO 23695340 · DIČ CZ23695340</span></div>'+
   '</div></div><aside class="okla-co__side" aria-label="Souhrn objednávky"></aside>';
  undo.push(function(){
   [].forEach.call(document.querySelectorAll('#cart-wrapper .cart-table'),function(tb){tb.style.removeProperty('display')});
  });
  add(co,b,b.firstChild);
  put(wrap,co.querySelector('.okla-co__form'));
  cls(document.documentElement,'okla-co-on');
  var side=co.querySelector('.okla-co__side'),t;
  /* at once, before the browser paints: after every change the shop draws its cart block anew - without the extras
     box and with its own table showing; done 60 ms later (redo), the box vanished for a moment, the table flashed and
     everything under the box jumped */
  var now=function(){
   if(!co.isConnected)return;
   var w=document.getElementById('cart-wrapper'),f=co.querySelector('.okla-co__form');
   if(w&&!f.contains(w))f.appendChild(w);
   [].forEach.call(f.querySelectorAll('.cart-table'),cartTable);
   var inner=f.querySelector('.cart-inner');
   if(!inner||!inner.querySelector('.cart-table tr.removeable'))return;
   /* a fresh cart block: the cart's own parts (free-delivery bar, "Pokračovat", sums) are put on it at once as well
      (window.__oklaCartRefresh, okla_checkout_flow.js) - its watcher looks only inside #content, and the cart lives
      here, outside it, so on PC they came back 100-260 ms later, one by one, and the box jumped up and down */
   if(!inner.querySelector(':scope>.okla-cart-summary'))(window.__oklaCartRefresh||[]).forEach(function(fn){try{fn()}catch(e){}});
   if(!inner.querySelector('.okla-co__extras'))extras(xrowsIn(inner),inner);
   else{var sum=inner.querySelector('.okla-cart-summary'),bx=inner.querySelector('.okla-co__extras');if(sum&&sum.parentNode&&sum.nextSibling!==bx)sum.parentNode.insertBefore(bx,sum.nextSibling)}
  };
  var redo=function(){clearTimeout(t);t=setTimeout(function(){
   if(!co.isConnected)return;
   /* the shop may swap its cart block for a fresh one: keep it on the left */
   var w=document.getElementById('cart-wrapper'),f=co.querySelector('.okla-co__form');
   if(w&&!f.contains(w))f.appendChild(w);
   /* the last item taken out: the empty cart has its own page */
   if(!document.querySelector('#cart-wrapper .cart-table tr.removeable')){if(!co.__gone){co.__gone=1;location.reload()}return}
   cartSummary(side)},60)};
  cartSummary(side);
  if(window.MutationObserver){
   watch(function(m){for(var i=0;i<m.length;i++){if(!side.contains(m[i].target)){now();redo();return}}},co,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['value']});
   watch(function(){var w=document.getElementById('cart-wrapper');if(w&&!co.contains(w)){now();redo()}},document.body,{childList:true,subtree:true});
  }
  return true;
 }

 /* step 2 (Dodací údaje) on PC, laid out like a classic one-page checkout form: section titles, the login as a small
    link beside "Kontakt", e-mail and phone first, PSČ and Město side by side. Only the shop's own fields are moved
    inside the shop's own form, so the validation and the order work as before. */
 function k2(co){
  var f=co.querySelector('#order-form');if(!f)return;
  co.classList.add('okla-co--k2');
  var box=f.querySelector('fieldset.co-contact-information');
  var g=function(id){var i=f.querySelector('#'+id);return i&&i.closest('.form-group')};
  if(box){
   var h=box.querySelector('h2');if(h)text(h,'Kontakt');
   var acc=box.querySelector('.login-button');
   if(h&&acc){var hd=document.createElement('div');hd.className='okla-k2-head';add(hd,h.parentNode,h);put(h,hd);
    var a=document.createElement('a');a.className='okla-k2-login';a.href=acc.getAttribute('href');a.rel='nofollow';a.textContent='Přihlásit se';hd.appendChild(a);
    var grp=acc.closest('.form-group');if(grp)cls(grp,'okla-k2-hide')}
   var em=g('email'),ph=f.querySelector('#phone')&&f.querySelector('#phone').closest('.form-group'),nm=g('billFullName');
   if(nm&&em)put(em,nm.parentNode,nm);
   if(nm&&ph)put(ph,nm.parentNode,nm);
   if(nm){var t=document.createElement('h2');t.className='okla-k2-sub';t.textContent='Fakturační údaje';t.style.setProperty('padding','22px 0 12px','important');add(t,nm.parentNode,nm)}
  }
  var bfs=f.querySelector('.co-billing-address>fieldset');if(bfs)styled(bfs).style.setProperty('margin-top','-10px','important');
  var zip=g('billZip'),city=g('billCity');
  if(zip&&city){put(zip,city.parentNode,city);cls(zip,'okla-k2-half');cls(city,'okla-k2-half')}
  [].forEach.call(f.querySelectorAll('fieldset h2'),function(x){if(/Fakturační adresa/.test(x.textContent))cls(x,'okla-k2-hide')});
  /* the order button over the full width, the way back under it */
  var act=co.querySelector('.okla-co__actions'),ob=co.querySelector('#submit-order');
  if(act){act.style.setProperty('flex-direction','column','important');act.style.setProperty('align-items','stretch','important')}
  if(ob){styled(ob);ob.style.setProperty('flex-direction','row','important');ob.style.setProperty('gap','6px','important');ob.style.setProperty('padding','0 20px','important');ob.style.setProperty('width','100%','important');ob.style.setProperty('order','-1','important');ob.style.setProperty('height','54px','important');ob.style.setProperty('white-space','nowrap','important');
   [].forEach.call(ob.querySelectorAll('*'),function(c){styled(c);c.style.setProperty('display',c.tagName==='BR'?'none':'inline','important');c.style.setProperty('font-size','16px','important');c.style.setProperty('line-height','1','important');c.style.setProperty('margin','0','important');c.style.setProperty('padding','0','important');c.style.setProperty('position','static','important');c.style.setProperty('vertical-align','baseline','important');c.style.setProperty('transform','none','important')});ob.style.setProperty('align-items','center','important')}
 }

 /* phones (2026-12-13): the same calm look as on PC, in one column. The cart offers the same extras under
    its summary (their own rows in the cart table are not shown: they are ticked in the box instead); steps 1 and 2 get
    the PC summary (products with their counts, subtotal, delivery, payment, total) above the buttons. */
 /* the phone cart's sums: "Zboží" counts the products only; each extra is its own line under it (the sum to pay stays
    the shop's own). Written only when something differs, so it never feeds its own observer. */
 function phoneTotals(inner,rows,xrows){
  var g=inner.querySelector('.okla-cart-summary__row--goods');if(!g)return;
  var money=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0Kč'};
  var n=0,sum=0;rows.forEach(function(tr){n+=parseInt((tr.querySelector('input.amount')||{}).value,10)||1;sum+=parseInt(txt(tr.querySelector('.p-total .price-final')).replace(/[^0-9]/g,''),10)||0});
  var lab=g.firstElementChild,val=g.querySelector('.okla-cart-summary__val');
  if(xrows.length&&lab&&val){var L='Zboží ('+n+' ks)',V=money(sum);if(txt(lab)!==L)lab.textContent=L;if(txt(val)!==txt({textContent:V}))val.textContent=V}
  var sig=xrows.map(function(tr){return tr.getAttribute('data-micro-sku')+':'+txt(tr.querySelector('.p-total .price-final'))}).join('|');
  if(g.__xsig===sig&&g.parentNode.querySelector('.okla-com-xrow')===(xrows.length?g.nextElementSibling:null))return;
  g.__xsig=sig;[].forEach.call(g.parentNode.querySelectorAll('.okla-com-xrow'),function(e){e.remove()});
  var at=g;xrows.forEach(function(tr){var d=document.createElement('div');d.className='okla-cart-summary__row okla-com-xrow';
   d.innerHTML='<span>'+esc(EXTRAS_BY_SKU[tr.getAttribute('data-micro-sku')].name)+'</span><span class="okla-cart-summary__val">'+esc(txt(tr.querySelector('.p-total .price-final')))+'</span>';
   at.parentNode.insertBefore(d,at.nextSibling);at=d});
 }
 function phone(b){
  var step=/(^|\s)in-krok-2(\s|$)/.test(b.className)?2:(/(^|\s)in-krok-1(\s|$)/.test(b.className)?1:(/(^|\s)in-kosik(\s|$)/.test(b.className)?3:0));
  if(!step)return true;
  cls(document.documentElement,'okla-com-on');
  if(step===3){
   var wrap=document.getElementById('cart-wrapper');if(!wrap)return false;
   var t,run=function(){var inner=document.querySelector('#cart-wrapper .cart-inner');if(!inner||!inner.querySelector('.cart-table tr.removeable'))return;
    var all=[].slice.call(inner.querySelectorAll('.cart-table tr.removeable')),xr=all.filter(function(tr){return !!EXTRAS_BY_SKU[tr.getAttribute('data-micro-sku')]});
    extras(xr,inner);phoneTotals(inner,all.filter(function(tr){return xr.indexOf(tr)<0}),xr)};
   run();
   /* the shop's fresh cart block has no extras box: put it (and the extras' sum rows) back at once, before the browser
      paints - 60 ms later the page had already lost the box's height, jumped to the top and the box's rows jumped too */
   if(window.MutationObserver)watch(function(m){for(var i=0;i<m.length;i++){var x=m[i].target;if(!(x.closest&&x.closest('.okla-co__extras'))){var inner=document.querySelector('#cart-wrapper .cart-inner');clearTimeout(t);if(inner&&!inner.querySelector('.okla-co__extras'))run();else t=setTimeout(run,60);return}}},document.getElementById('content')||b,{childList:true,subtree:true});
   undo.push(function(){clearTimeout(t);[].forEach.call(document.querySelectorAll('.okla-com-xrow'),function(e){e.remove()})});
   return true;
  }
  var box=document.getElementById('summary-box');if(!box)return false;
  if(document.querySelector('.okla-com__side'))return true;
  var side=document.createElement('aside');side.className='okla-co__side okla-com__side';side.setAttribute('aria-label','Souhrn objednávky');
  var nav=document.querySelector('#content .okla-step-nav'),host=document.getElementById('checkoutSidebar');
  if(host&&host.parentNode)add(side,host.parentNode,host.nextSibling);else if(nav&&nav.parentNode)add(side,nav.parentNode,nav);else return false;
  summary(side);
  if(window.MutationObserver){var t2;watch(function(){clearTimeout(t2);t2=setTimeout(function(){summary(side)},30)},box,{childList:true,subtree:true,characterData:true})}
  return true;
 }
 function build(){
  var b=document.body;if(!b)return true;
  if(!PC||!PC.matches)return phone(b);
  var step=/(^|\s)in-krok-2(\s|$)/.test(b.className)?2:(/(^|\s)in-krok-1(\s|$)/.test(b.className)?1:(/(^|\s)in-kosik(\s|$)/.test(b.className)?3:0));
  if(!step)return true;
  if(step===3)return cart(b);
  var form=document.getElementById('order-form');if(!form)return false;
  if(document.querySelector('.okla-co'))return true;
  var btn=step===1?document.getElementById('orderFormButton'):document.getElementById('submit-order');
  var l=document.querySelector('#header .site-name img, #header .logo img, #header a[href="/"] img'),src=l?(l.currentSrc||l.src):'';
  var co=document.createElement('div');co.className='okla-co';
  co.innerHTML='<div class="okla-co__main"><div class="okla-co__col">'+
   '<a class="okla-co__logo" href="/" aria-label="Okla.cz">'+(src?'<img alt="Okla.cz" src="'+esc(src)+'">':'Okla.cz')+'</a>'+
   '<nav class="okla-co__crumbs" aria-label="Kroky objednávky"><a href="/kosik/">Košík</a><i>›</i>'+
    (step===1?'<b>Doprava a platba</b><i>›</i><span>Dodací údaje</span>':'<a href="/objednavka/krok-1/">Doprava a platba</a><i>›</i><b>Dodací údaje</b>')+'</nav>'+
   '<div class="okla-co__form"></div>'+
   '<div class="okla-co__actions"><a class="okla-co__back" href="'+(step===1?'/kosik/':'/objednavka/krok-1/')+'"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'+(step===1?'Zpět do košíku':'Zpět na dopravu a platbu')+'</a></div>'+
   (step===2?'<p class="okla-co__terms">Odesláním objednávky souhlasíte s <a href="/obchodni-podminky/" target="_blank" rel="noopener">obchodními podmínkami</a> a <a href="/podminky-ochrany-osobnich-udaju/" target="_blank" rel="noopener">zásadami ochrany osobních údajů</a>.</p>':'')+
   '<div class="okla-co__legal"><a href="/obchodni-podminky/">Obchodní podmínky</a><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a><span class="okla-co__company">IČO 23695340 · DIČ CZ23695340</span></div>'+
   '</div></div><aside class="okla-co__side" aria-label="Souhrn objednávky"></aside>';
  add(co,b,b.firstChild);
  var place=co.querySelector('.okla-co__form');
  /* the shop's messages (e.g. "Vyberte výdejní místo") come along, above the form */
  [].forEach.call(document.querySelectorAll('#content .messages, #content .msg'),function(m){put(m,place)});
  put(form,place);
  if(btn)put(btn,co.querySelector('.okla-co__actions'));
  if(step===2)k2(co);
  cls(document.documentElement,'okla-co-on');
  var side=co.querySelector('.okla-co__side');summary(side);
  var box=document.getElementById('summary-box');
  if(box&&window.MutationObserver){var t;watch(function(){clearTimeout(t);t=setTimeout(function(){summary(side)},30)},box,{childList:true,subtree:true,characterData:true})}
  return true;
 }
 /* across 768 px: back to the shop's own page, then the other layout; the field being filled in keeps the cursor */
 function rebuild(){
  var a=document.activeElement;
  undoAll();
  if(/(^|\s)in-kosik(\s|$)/.test(document.body.className))(window.__oklaCartRefresh||[]).forEach(function(fn){try{fn()}catch(e){}});
  build();
  if(a&&a!==document.body&&a.isConnected&&a!==document.activeElement){try{a.focus({preventScroll:true})}catch(e){}}
 }
 if(!build())document.addEventListener('DOMContentLoaded',build);
 if(PC&&PC.addEventListener)PC.addEventListener('change',rebuild);
})();
