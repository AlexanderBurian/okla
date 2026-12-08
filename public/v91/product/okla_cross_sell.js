/* Okla – "Doporučujeme přidat k nákupu": one unified cross-sell panel on chosen
   product pages (see MAP). Each row has a "přidat"
   checkbox (like Alza): ticking it adds the companion product to the cart,
   unticking removes it again — both through Shoptet's own cart actions. A live
   footer sums what is selected. Products are real items the shop sells. */
(function(){
 'use strict';
 if(window.__oklaCrossSellV2)return;window.__oklaCrossSellV2=true;

 function here(){var p=location.pathname;if(p.charAt(p.length-1)!=='/')p+='/';return p}
 /* the companions come from the shared table (okla_addons.js) */
 function items(){return []}
 function current(){return window.oklaAddons?window.oklaAddons.pick(here(),[],3):Promise.resolve(null)}

 function csrf(){try{return (window.shoptet&&shoptet.csrf&&shoptet.csrf.token)||''}catch(e){return ''}}
 function fmt(n){n=Math.round(n);try{return n.toLocaleString('cs-CZ')+' Kč'}catch(e){return n+' Kč'}}
 function refreshCart(){try{if(window.shoptet&&shoptet.cart&&shoptet.cart.getCartContent)shoptet.cart.getCartContent()}catch(e){}}

 /* The large product price, desktop sticky price and mobile buy-bar price all
    represent the total purchase triggered by the main CTA. Keep that total in
    step with the successfully selected companion products. */
 var mainPrice=null;
 /* "2 460,50 Kč" -> 2461: the whole amount with its haléře (reading digits only made 369,55 Kč into 36955), rounded
    to whole crowns, as Shoptet rounds them (CZK: 0 decimal places) */
 function numberFromPrice(text){
  var m=String(text||'').replace(/[\s  ]/g,'').match(/(\d+)(?:[.,](\d{1,2}))?/);
  return m?Math.round(Number(m[1]+'.'+(m[2]||'0'))):0;
 }
 function priceView(){
  if(mainPrice&&mainPrice.target&&document.documentElement.contains(mainPrice.target))return mainPrice;
  var root=document.querySelector('#product-detail-form .p-final-price-wrapper .price-final')||document.querySelector('.p-info-wrapper .p-final-price-wrapper .price-final')||document.querySelector('.p-info-wrapper .price-final');
  if(!root)return null;
  var target=root.querySelector('.price-final-holder')||root.querySelector('strong')||root;
  var original=(target.textContent||'').replace(/\s+/g,' ').trim();
  /* a set chosen in "Vyberte variantu" (okla_variants.js) shows its total here; the product's own price is kept on the element */
  var base=target.dataset.oklaBase?Number(target.dataset.oklaBase):numberFromPrice(original);
  if(!base)return null;
  mainPrice={root:root,target:target,base:base,usesCrown:/Kč/i.test(target.dataset.oklaBaseText||original)};
  return mainPrice;
 }
 function mainFmt(view,n){
  var amount;try{amount=n.toLocaleString('cs-CZ')}catch(e){amount=String(n)}
  return amount+(view.usesCrown?' Kč':',-');
 }
 function updateTotal(sec,list){
  var view=priceView();if(!view)return;
  var extra=0,selected=0;
  list.forEach(function(it,i){
   var row=sec.querySelector('.okla-xsell__item[data-i="'+i+'"]');
   if(row&&row.classList.contains('is-added')){extra+=Math.round(it.price);selected++;}
  });
  var total=view.base+extra,formatted=mainFmt(view,total);
  /* the product's own price stays its price; only the buy bars (sticky / phone) show the total of the purchase, and
     the product price gets a small "(+N)" telling how many companion products are added */
  var baseText=mainFmt(view,view.base+(window.__oklaBundleExtra||0));
  if((view.target.textContent||'').trim()!==baseText)view.target.textContent=baseText;
  var plus=view.root.querySelector('.okla-xsell-plus');
  /* the count of companions is shown only in the added-to-cart panel, never at the product's price */
  if(plus)plus.remove();
  /* the buy bars keep the product's own price */
  document.querySelectorAll('.okla-m-buybar__price,.okla-dbb__price').forEach(function(el){
   var bp=el.querySelector('.okla-xsell-plus');if(bp)bp.remove();
   if(el.textContent!==baseText)el.textContent=baseText;
  });
  try{window.dispatchEvent(new CustomEvent('okla:xsell-total',{detail:{base:view.base,extra:extra,total:total,selected:selected,formatted:formatted}}))}catch(e){}
 }

 function addToCart(it){
  var b=new URLSearchParams();
  b.set('productId',it.pid);b.set('priceId',it.prc);b.set('amount','1');b.set('language','cs');
  var t=csrf();if(t)b.set('__csrf__',t);
  /* Tell the cart drawer to stay closed for this add (silent); cleared shortly after. */
  window.__oklaXsellAdding=true;
  var release=function(){setTimeout(function(){window.__oklaXsellAdding=false},400)};
  return fetch('/action/Cart/addCartItem/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json'},body:b.toString(),credentials:'same-origin'})
   .then(function(r){return r.json()}).then(function(j){release();if(!j||j.code!==200)throw new Error('add failed');return j},function(e){release();throw e});
 }
 function itemIdFor(href){
  return fetch('/kosik/',{cache:'no-store'}).then(function(r){return r.text()}).then(function(html){
   var doc=new DOMParser().parseFromString(html,'text/html');var found=null;
   doc.querySelectorAll('input[name="itemId"]').forEach(function(inp){
    if(found)return;var row=inp.closest('tr')||inp.parentElement;
    if(row&&row.querySelector('a[href*="'+href+'"]'))found=inp.value;
   });
   return found;
  });
 }
 function removeFromCart(it){
  return itemIdFor(it.href).then(function(id){
   if(!id)return null;
   var b=new URLSearchParams();b.set('itemId',id);var t=csrf();if(t)b.set('__csrf__',t);
   return fetch('/action/Cart/deleteCartItem/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json'},body:b.toString(),credentials:'same-origin'}).then(function(r){return r.json()});
  });
 }

 var CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
 var INFO='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6h.01"/></svg>';

 var PLUS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
 /* option A: three tiles side by side - picture, name, a line about it, the price and a "Přidat" button that turns into
    "Přidáno" (the tile gets our blue edge); the picture and the name open the product */
 function rowHtml(it,i){
  return '<div class="okla-xsell__item okla-xsell__tile" data-i="'+i+'">'+
   '<a class="okla-xsell__thumb" href="'+it.href+'" tabindex="-1" aria-hidden="true"><img src="'+it.img+'" alt="" loading="lazy" onerror="this.parentNode.style.visibility=\'hidden\'"></a>'+
   '<a class="okla-xsell__name" href="'+it.href+'">'+it.name+'</a>'+
   '<span class="okla-xsell__note">'+it.note+'</span>'+
   '<span class="okla-xsell__price">'+fmt(it.price)+'</span>'+
   '<button type="button" class="okla-xsell__add" aria-pressed="false" aria-label="Přidat k nákupu: '+it.name+'"><span class="okla-xsell__add-ic">'+PLUS+'</span><span class="okla-xsell__add-ok">'+CHECK+'</span><span class="okla-xsell__add-t">Přidat</span></button>'+
  '</div>';
 }

 function build(list){
  var sec=document.createElement('section');
  sec.className='okla-xsell okla-xsell--tiles';
  sec.setAttribute('aria-label','Doporučujeme přidat k nákupu');
  sec.innerHTML=
   '<div class="okla-xsell__head"><h2 class="okla-xsell__title">Doporučujeme přidat k nákupu</h2>'+
   '<p class="okla-xsell__sub">Zaškrtněte, co chcete přidat do košíku spolu s tímto produktem.</p></div>'+
   '<div class="okla-xsell__list">'+list.map(rowHtml).join('')+'</div>';
  return sec;
 }

 function wire(sec,list){
  /* The cart drawer uses only successfully added rows. The actual cart remains
     authoritative (every checkbox still calls Shoptet's add/remove endpoint),
     while this small read-only bridge lets the popup display the same items. */
  window.__oklaXsellSelected=function(){
   return list.map(function(it,i){
    var row=sec.querySelector('.okla-xsell__item[data-i="'+i+'"]');
    if(!row||!row.classList.contains('is-added'))return null;
    return {name:it.name,image:it.img,price:it.price,href:it.href,amount:1};
   }).filter(Boolean);
  };
  /* a press shows at once ("Přidáno", the blue edge, the total): the cart is told in the background, one request after
     the other for the same tile, and only a failed one puts the tile back as it was */
  function show(row,on){
   row.classList.toggle('is-added',on);
   var b=row.querySelector('.okla-xsell__add');
   if(b){b.setAttribute('aria-pressed',String(on));var t=b.querySelector('.okla-xsell__add-t');if(t)t.textContent=on?'Přidáno':'Přidat';try{b.blur()}catch(x){}}
   updateTotal(sec,list);
  }
  function toggle(row){
   var it=list[+row.getAttribute('data-i')];
   var adding=!row.classList.contains('is-added');
   show(row,adding);
   row.__oklaQ=(row.__oklaQ||Promise.resolve()).then(function(){
    return (adding?addToCart(it):removeFromCart(it)).then(refreshCart,function(){show(row,!adding)});
   });
  }
  Array.prototype.forEach.call(sec.querySelectorAll('.okla-xsell__add'),function(b){
   b.addEventListener('click',function(e){e.preventDefault();toggle(b.closest('.okla-xsell__item'));});
  });
  updateTotal(sec,list);
 }

 /* While the companions are still on their way (the product index comes from the Okla service and can take a moment),
    their place is kept by a quiet outline of the same size: the price and "Přidat do košíku" under it no longer jump down
    when the panel arrives after the page is shown. A product without companions gives its place back; a slow answer
    (more than 8 s) too, and a later one is then left out. */
 function skeleton(){
  var sec=document.createElement('section');
  sec.className='okla-xsell okla-xsell--tiles okla-xsell--skeleton';
  sec.setAttribute('aria-hidden','true');
  sec.innerHTML='<div class="okla-xsell__head"><h2 class="okla-xsell__title">Doporučujeme přidat k nákupu</h2>'+
   '<p class="okla-xsell__sub">Zaškrtněte, co chcete přidat do košíku spolu s tímto produktem.</p></div>'+
   '<div class="okla-xsell__list">'+[0,1,2].map(function(){return '<div class="okla-xsell__item okla-xsell__tile okla-xsell__ph"></div>'}).join('')+'</div>';
  return sec;
 }
 function placeOn(host,sec){var anchor=host.querySelector('.social-buttons-wrapper');if(anchor)host.insertBefore(sec,anchor);else host.appendChild(sec)}
 function dropSkeleton(){var sk=document.querySelector('.okla-xsell--skeleton');if(sk)sk.remove()}
 var checked=null,gaveUp=false;
 function mount(){
  var base=items();
  if(!base){window.__oklaXsellSelected=null;return true;}
  if(document.querySelector('.okla-xsell:not(.okla-xsell--skeleton)'))return true;
  var host=document.querySelector('#content .p-detail .p-info-wrapper');
  if(!host)return false;
  if(!checked){
   if(!window.oklaAddons)return true;
   placeOn(host,skeleton());
   checked=current(base).then(function(list){if(gaveUp)return;checked.list=list;mount()},function(){if(gaveUp)return;checked.list=null;mount()});
   setTimeout(function(){if(checked.list===undefined){gaveUp=true;checked.list=null;dropSkeleton()}},8000);
   return true;
  }
  if(checked.list===undefined)return true;
  var list=checked.list;
  if(!list){window.__oklaXsellSelected=null;dropSkeleton();return true;}
  var sec=build(list);
  var sk=host.querySelector('.okla-xsell--skeleton');
  if(sk)sk.replaceWith(sec);else placeOn(host,sec);
  wire(sec,list);
  return true;
 }
 if(!mount()){
  var tries=0;
  var mo=new MutationObserver(function(){if(mount()||++tries>40)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
 }
})();
