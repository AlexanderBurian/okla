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
  rows.forEach(function(tr,i){
   var img=tr.querySelector('.cart-p-image img'),q=parseInt((tr.querySelector('input.amount')||{}).value,10)||1;count+=q;
   var pr=txt(tr.querySelector('.p-total .price-final'));sum+=parseInt(pr.replace(/[^0-9]/g,''),10)||0;
   /* the cart's own controls stay in the (hidden) cart block: these buttons press them */
   h+='<div class="okla-co__item okla-co__item--edit" data-i="'+i+'"><span class="okla-co__pic">'+(img?'<img alt="" src="'+esc(img.currentSrc||img.src)+'">':'')+'</span>'+
    '<span class="okla-co__mid"><span class="okla-co__name">'+esc(txt(tr.querySelector('.p-name .main-link')))+'</span>'+
    '<span class="okla-co__ctl"><button type="button" class="okla-co__step" data-a="minus" aria-label="Snížit množství"'+(q<=1?' disabled':'')+'>−</button><span class="okla-co__n">'+q+'</span><button type="button" class="okla-co__step" data-a="plus" aria-label="Zvýšit množství">+</button></span></span>'+
    '<span class="okla-co__end"><button type="button" class="okla-co__del" data-a="del" aria-label="Odebrat z košíku"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><span class="okla-co__price">'+esc(pr)+'</span></span></div>';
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
  if(!side.__oklaEdit){side.__oklaEdit=1;side.addEventListener('click',function(e){
   var btn=e.target.closest&&e.target.closest('button[data-a]');if(!btn||btn.disabled)return;
   var it=btn.closest('.okla-co__item'),tr=document.querySelectorAll('.okla-co__form .cart-table tr.removeable')[+it.getAttribute('data-i')];if(!tr)return;
   var a=btn.getAttribute('data-a'),t=a==='del'?tr.querySelector('button.remove-item'):tr.querySelector(a==='plus'?'.okla-qty--plus, button.increase':'.okla-qty--minus, button.decrease');
   if(!t)return;it.classList.add('is-busy');t.click();
  })}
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
  b.insertBefore(co,b.firstChild);
  document.documentElement.classList.add('okla-co-on');
  var side=co.querySelector('.okla-co__side');summary(side);
  var box=document.getElementById('summary-box');
  if(box&&window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){summary(side)},30)}).observe(box,{childList:true,subtree:true,characterData:true})}
  return true;
 }
 if(!build())document.addEventListener('DOMContentLoaded',build);
})();
