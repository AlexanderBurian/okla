/* Okla.cz (2026-12-12): the order steps after the cart (Doprava a platba, Dodací údaje) on PC are a quiet page of their
   own, laid out like a classic one-page checkout: the white left half holds the Okla.cz logo, the step trail, the shop's
   own form (moved here whole, so every radio, the pickup-point widget and the validation work as before) and the shop's
   own "Pokračovat" / "Objednat" button; the grey right half is a summary built from the shop's recapitulation (and
   rebuilt whenever the shop updates it). Nothing is submitted or changed by this script. Phones keep their layout. */
(function(){
 'use strict';
 if(window.__oklaCoSplit)return;window.__oklaCoSplit=true;
 var PC=window.matchMedia?window.matchMedia('(min-width:992px)'):null;
 function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():''}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function plural(n){return n===1?'položka':(n>=2&&n<=4?'položky':'položek')}

 function summary(side){
  var box=document.getElementById('summary-box');if(!box)return;
  var items=[].slice.call(box.querySelectorAll('.cart-items .cart-item')),count=0,h='<div class="okla-co__items">';
  items.forEach(function(it){
   var img=it.querySelector('img'),a=it.querySelector('.cart-item-name a')||it.querySelector('.cart-item-name');
   var q=parseInt(txt(it.querySelector('.cart-item-amount')),10)||1;count+=q;
   h+='<div class="okla-co__item"><span class="okla-co__pic">'+(img?'<img alt="" src="'+esc(img.currentSrc||img.src)+'">':'')+'<b class="okla-co__qty">'+q+'</b></span>'+
    '<span class="okla-co__name">'+esc(txt(a))+'</span><span class="okla-co__price">'+esc(txt(it.querySelector('.cart-item-price')))+'</span></div>';
  });
  h+='</div><div class="okla-co__rows">';
  var goods=box.querySelector('.okla-goods-total-label > div:last-child')||box.querySelector('.order-summary-item.helper > div:last-child');
  h+='<div class="okla-co__row"><span>Mezisoučet · '+count+' '+plural(count)+'</span><span>'+esc(txt(goods))+'</span></div>';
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
 function cartSummary(side){
  /* the products are listed on the right only: the cart's own table stays (its buttons are pressed from the right), unseen */
  [].forEach.call(document.querySelectorAll('.okla-co__form .cart-table'),function(t){t.style.setProperty('display','none','important')});
  var rows=[].slice.call(document.querySelectorAll('.okla-co__form .cart-table tr.removeable')),count=0,sum=0;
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
  var goods=txt(document.querySelector('.okla-co__form .okla-cart-summary__row--goods .okla-cart-summary__val'));
  var ship=txt(document.querySelector('.okla-co__form .okla-cart-summary__row--ship .okla-cart-summary__val'));
  /* the sums always add up: what the shop shows, else the rows' own totals added together */
  if(!/\d/.test(goods))goods=money(sum);
  var tot=txt(document.querySelector('.okla-co__form .okla-alza-total__value'))||txt(document.querySelector('.okla-co__form .okla-cart-summary__gross'));
  if(!/\d/.test(tot))tot=goods;
  if(!ship)ship='V dalším kroku';
  h+='<div class="okla-co__rows"><div class="okla-co__row"><span>Mezisoučet · '+count+' '+plural(count)+'</span><span>'+esc(goods)+'</span></div>'+
   '<div class="okla-co__row"><span>Doprava</span><span>'+esc(ship?ship.charAt(0).toUpperCase()+ship.slice(1):'')+'</span></div></div>'+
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
   '<div class="okla-co__legal"><a href="/obchodni-podminky/">Obchodní podmínky</a><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a></div>'+
   '</div></div><aside class="okla-co__side" aria-label="Souhrn objednávky"></aside>';
  co.querySelector('.okla-co__form').appendChild(wrap);
  b.insertBefore(co,b.firstChild);
  document.documentElement.classList.add('okla-co-on');
  var side=co.querySelector('.okla-co__side'),t;
  var redo=function(){clearTimeout(t);t=setTimeout(function(){
   /* the shop may swap its cart block for a fresh one: keep it on the left */
   var w=document.getElementById('cart-wrapper'),f=co.querySelector('.okla-co__form');
   if(w&&!f.contains(w))f.appendChild(w);
   /* the last item taken out: the empty cart has its own page */
   if(!document.querySelector('#cart-wrapper .cart-table tr.removeable')){if(!co.__gone){co.__gone=1;location.reload()}return}
   cartSummary(side)},60)};
  cartSummary(side);
  if(window.MutationObserver){
   new MutationObserver(function(m){for(var i=0;i<m.length;i++){if(!side.contains(m[i].target)){redo();return}}}).observe(co,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['value']});
   new MutationObserver(function(){var w=document.getElementById('cart-wrapper');if(w&&!co.contains(w))redo()}).observe(document.body,{childList:true,subtree:true});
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
   var h=box.querySelector('h2');if(h)h.textContent='Kontakt';
   var acc=box.querySelector('.login-button');
   if(h&&acc){var hd=document.createElement('div');hd.className='okla-k2-head';h.parentNode.insertBefore(hd,h);hd.appendChild(h);
    var a=document.createElement('a');a.className='okla-k2-login';a.href=acc.getAttribute('href');a.rel='nofollow';a.textContent='Přihlásit se';hd.appendChild(a);
    var grp=acc.closest('.form-group');if(grp)grp.classList.add('okla-k2-hide')}
   var em=g('email'),ph=f.querySelector('#phone')&&f.querySelector('#phone').closest('.form-group'),nm=g('billFullName');
   if(nm&&em)nm.parentNode.insertBefore(em,nm);
   if(nm&&ph)nm.parentNode.insertBefore(ph,nm);
   if(nm){var t=document.createElement('h2');t.className='okla-k2-sub';t.textContent='Fakturační údaje';t.style.setProperty('padding','22px 0 12px','important');nm.parentNode.insertBefore(t,nm)}
  }
  var bfs=f.querySelector('.co-billing-address>fieldset');if(bfs)bfs.style.setProperty('margin-top','-10px','important');
  var zip=g('billZip'),city=g('billCity');
  if(zip&&city){city.parentNode.insertBefore(zip,city);zip.classList.add('okla-k2-half');city.classList.add('okla-k2-half')}
  [].forEach.call(f.querySelectorAll('fieldset h2'),function(x){if(/Fakturační adresa/.test(x.textContent))x.classList.add('okla-k2-hide')});
  /* the order button over the full width, the way back under it */
  var act=co.querySelector('.okla-co__actions'),ob=co.querySelector('#submit-order');
  if(act){act.style.setProperty('flex-direction','column','important');act.style.setProperty('align-items','stretch','important')}
  if(ob){ob.style.setProperty('flex-direction','row','important');ob.style.setProperty('gap','6px','important');ob.style.setProperty('padding','0 20px','important');ob.style.setProperty('width','100%','important');ob.style.setProperty('order','-1','important');ob.style.setProperty('height','54px','important');ob.style.setProperty('white-space','nowrap','important');
   [].forEach.call(ob.querySelectorAll('*'),function(c){c.style.setProperty('display',c.tagName==='BR'?'none':'inline','important');c.style.setProperty('font-size','16px','important');c.style.setProperty('line-height','1','important');c.style.setProperty('margin','0','important');c.style.setProperty('padding','0','important');c.style.setProperty('position','static','important');c.style.setProperty('vertical-align','baseline','important');c.style.setProperty('transform','none','important')});ob.style.setProperty('align-items','center','important')}
 }

 function build(){
  var b=document.body;if(!b||!PC||!PC.matches)return true;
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
   '<div class="okla-co__legal"><a href="/obchodni-podminky/">Obchodní podmínky</a><a href="/podminky-ochrany-osobnich-udaju/">Ochrana osobních údajů</a></div>'+
   '</div></div><aside class="okla-co__side" aria-label="Souhrn objednávky"></aside>';
  var place=co.querySelector('.okla-co__form');
  /* the shop's messages (e.g. "Vyberte výdejní místo") come along, above the form */
  [].forEach.call(document.querySelectorAll('#content .messages, #content .msg'),function(m){place.appendChild(m)});
  place.appendChild(form);
  if(btn)co.querySelector('.okla-co__actions').appendChild(btn);
  if(step===2)k2(co);
  b.insertBefore(co,b.firstChild);
  document.documentElement.classList.add('okla-co-on');
  var side=co.querySelector('.okla-co__side');summary(side);
  var box=document.getElementById('summary-box');
  if(box&&window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){summary(side)},30)}).observe(box,{childList:true,subtree:true,characterData:true})}
  return true;
 }
 if(!build())document.addEventListener('DOMContentLoaded',build);
})();
