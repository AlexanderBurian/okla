/* Okla – "Doporučujeme přidat k nákupu": the companion products of the page's product (okla_addons.js) in the reference
   drop-down card, the same one the variants use (okla_dropdown.js). Picking a row adds the companion product to the
   cart, picking it again removes it - both through Shoptet's own cart actions; the card's line says what is added.
   Products are real items the shop sells. The buying column shows either the variants or this card, never both
   (owner, 2026-12-23): a product with variants (okla_variants.js, or Shoptet's own) goes without it. */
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
   var row=sec.querySelector('[data-xi="'+i+'"]');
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

 var CART='<svg viewBox="0 0 24 24" aria-hidden="true" data-okla-nogrid><path d="M1.75 3.6c0-.55.45-1 1-1h1.9c.78 0 1.45.54 1.62 1.3l.28 1.3h14.08c.98 0 1.7.93 1.45 1.88l-1.66 6.35a2.3 2.3 0 0 1-2.22 1.72H8.38l.27 1.25h9.6a1 1 0 1 1 0 2H7.85c-.47 0-.88-.33-.98-.79L4.4 4.6H2.75c-.55 0-1-.45-1-1Z"/><circle cx="9.1" cy="20.2" r="1.75"/><circle cx="17.4" cy="20.2" r="1.75"/></svg>';
 /* "2 produkty", "5 produktů" */
 function many(n,one,few,lots){return n===1?one:n>1&&n<5?few:lots}
 function money(n){var v=priceView();return v?mainFmt(v,Math.round(n)):fmt(n)}
 /* the catalogue's stock of a companion (okla_v86_catalog.js, kept current by okla_live_catalog.js) */
 function catOf(href){
  var c=window.OKLA_V86_CATALOG||{},hit=null;
  Object.keys(c).some(function(k){var p=c[k];try{if(p&&p.url&&new URL(p.url,location.origin).pathname===href){hit=p;return true}}catch(e){}return false});
  return hit;
 }
 function stockOf(href){var hit=catOf(href);return hit?hit.available===true:null}
 /* the companion's picture: its own, or the catalogue's when the list has none */
 function imgOf(it){if(it.img)return it.img;var hit=catOf(it.href);return hit&&hit.image||''}
 function picNode(src){
  var w=document.createElement('span');w.className='okla-dd__pic';
  var img=document.createElement('img');img.src=src;img.alt='';img.width=40;img.height=40;img.decoding='async';
  img.onerror=function(){w.style.visibility='hidden'};w.appendChild(img);return w;
 }
 /* the reference drop-down card (okla_dropdown.js), the one the variants use: the card says what is added; opened, one row per
    companion - its picture, the name with what it adds to the price, its stock and a line about it, a tick box on the
    right. A click adds it to the cart (Shoptet's own cart action), another click takes it out again. */
 function headText(list,on){
  if(!on.length)return list.length+' '+many(list.length,'produkt','produkty','produktů')+' k přidání';
  var sum=on.reduce(function(a,i){return a+Math.round(list[i].price)},0);
  if(on.length===1)return 'Přidáno: '+list[on[0]].name+' (+ '+money(sum)+')';
  return 'Přidáno '+on.length+' '+many(on.length,'produkt','produkty','produktů')+' (+ '+money(sum)+')';
 }
 function build(list){
  var sec=document.createElement('section');
  sec.className='okla-xsell okla-xsell--dd';
  sec.setAttribute('aria-label','Doporučujeme přidat k nákupu');
  if(typeof window.oklaDropdown!=='function')return null;
  /* the card's picture: a product that can be picked right now (the first one not added yet) */
  var first=imgOf(list[0]||{});
  var icon=first?picNode(first):(function(){var g=document.createElement('span');g.className='okla-dd__glyph';g.innerHTML=CART;return g})();
  var dd=window.oklaDropdown({cls:'okla-xsell__dd',label:'Doporučujeme přidat k nákupu',value:headText(list,[]),multi:true,icon:icon,
   options:list.map(function(it,i){
    var img=document.createElement('img');img.src=imgOf(it);img.alt='';img.loading='lazy';img.width=44;img.height=44;
    img.onerror=function(){img.style.visibility='hidden'};
    var st=stockOf(it.href);
    return {key:String(i),name:it.name,diff:'+ '+money(it.price),thumb:img,note:it.note||'',
     line:st===null?'':st?'Skladem':'Připravujeme',lineCls:st?'is-in':'is-out',data:{xi:i}};
   })});
  /* each row's accessible label and tooltip: the name with the price */
  [].forEach.call(dd.el.querySelectorAll('.okla-dd__opt'),function(o,i){var it=list[i];if(!it)return;o.setAttribute('aria-label',it.name+', + '+money(it.price));o.title=it.name});
  sec.appendChild(dd.el);sec.__oklaDd=dd;
  return sec;
 }

 function wire(sec,list){
  var dd=sec.__oklaDd;
  /* The cart drawer uses only successfully added rows. The actual cart remains
     authoritative (every row still calls Shoptet's add/remove endpoint),
     while this small read-only bridge lets the popup display the same items. */
  window.__oklaXsellSelected=function(){
   return list.map(function(it,i){
    var row=sec.querySelector('[data-xi="'+i+'"]');
    if(!row||!row.classList.contains('is-added'))return null;
    return {name:it.name,image:it.img,price:it.price,href:it.href,amount:1};
   }).filter(Boolean);
  };
  function head(){
   var on=[];dd.options().forEach(function(o){if(o.classList.contains('is-added'))on.push(+o.getAttribute('data-xi'))});
   dd.setValue(headText(list,on));
   dd.el.classList.toggle('has-picks',on.length>0);
   /* the picture: the first companion that can still be picked (all picked: the first one) */
   var next=-1;list.some(function(it,i){if(on.indexOf(i)<0&&stockOf(it.href)!==false&&imgOf(it)){next=i;return true}return false});
   if(next<0)list.some(function(it,i){if(imgOf(it)){next=i;return true}return false});
   if(next>=0){var src=imgOf(list[next]),cur=dd.el.querySelector('.okla-dd__icon img');if(!cur||cur.getAttribute('src')!==src)dd.setIcon(picNode(src))}
  }
  /* a press shows at once (the tick, the frame, the card's line); the cart is told in the background, one request after
     the other for the same row, and only a failed one puts the row back as it was */
  function show(row,on){
   row.classList.toggle('is-added',on);
   dd.mark(row,on);
   head();
   updateTotal(sec,list);
  }
  function toggle(row){
   var it=list[+row.getAttribute('data-xi')];
   var adding=!row.classList.contains('is-added');
   show(row,adding);
   row.__oklaQ=(row.__oklaQ||Promise.resolve()).then(function(){
    return (adding?addToCart(it):removeFromCart(it)).then(refreshCart,function(){show(row,!adding)});
   });
  }
  dd.options().forEach(function(row){
   row.addEventListener('click',function(e){e.preventDefault();if(!row.classList.contains('is-disabled'))toggle(row)});
  });
  head();
  updateTotal(sec,list);
 }

 /* While the companions are still on their way (the product index comes from the Okla service and can take a moment),
    their place is kept by a quiet outline of the same size: the price and "Přidat do košíku" under it no longer jump down
    when the panel arrives after the page is shown. A product without companions gives its place back; a slow answer
    (more than 8 s) too, and a later one is then left out. */
 function skeleton(){
  var sec=document.createElement('section');
  sec.className='okla-xsell okla-xsell--dd okla-xsell--skeleton';
  sec.setAttribute('aria-hidden','true');
  sec.innerHTML='<div class="okla-dd okla-dd--ph"></div>';
  return sec;
 }
 function placeOn(host,sec){var anchor=host.querySelector('.social-buttons-wrapper');if(anchor)host.insertBefore(sec,anchor);else host.appendChild(sec)}
 function dropSkeleton(){var sk=document.querySelector('.okla-xsell--skeleton');if(sk)sk.remove()}
 var checked=null,gaveUp=false;
 function hasVariants(){return !!document.querySelector('.p-info-wrapper .okla-var,#simple-variants')}
 function mount(){
  var base=items();
  if(hasVariants()){window.__oklaXsellSelected=null;dropSkeleton();return true}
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
  if(!sec){window.__oklaXsellSelected=null;dropSkeleton();return true;}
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
