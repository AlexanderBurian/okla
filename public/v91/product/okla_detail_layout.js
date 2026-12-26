/* Okla product page, retail-like order of the buying column (PC and phones), in Okla's own look:
   brand link, title with a share button beside it, short description and "show full description",
   "Doporučujeme přidat k nákupu" box, one buying card (stock, price, price without VAT, amount, delivery and returns), then the cart button and the benefits. Only moves the existing native elements (the purchase form
   and its listeners stay the same) and adds two small pieces of text. */
(function(){
 'use strict';
 if(window.__oklaDetailLayoutV1)return;window.__oklaDetailLayoutV1=true;
 function q(s,r){return (r||document).querySelector(s)}
 function el(tag,cls,html){var n=document.createElement(tag);if(cls)n.className=cls;if(html!=null)n.innerHTML=html;return n}
 /* delivery and return: the unified set (okla_picto.js), the same files as the benefits under the cart button */
 function picto(n){return (window.oklaPicto&&window.oklaPicto(n,'okla-bbox__ic'))||''}
 var SHARE='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>';

 function num(t){var n=Number(String(t||'').replace(/[^\d,]/g,'').replace(',','.'));return isFinite(n)?n:0}

 function arrange(){
  var w=q('.p-detail .p-info-wrapper');if(!w)return false;
  /* the title: in the buying column on PC; a phone's layout puts it above the pictures (then it is looked up in the whole
     product, and the buying column is arranged all the same - it was skipped on phones, which kept the old look) */
  var h=q('.p-detail-inner-header',w)||q('.p-detail .p-detail-inner-header'),link=q('.ok86-description-link',w),avail=q('.availability-value',w),price=q('.p-final-price-wrapper',w),cart=q('.add-to-cart',w),xsell=q('.okla-xsell',w);
  if(!avail||!price||!cart)return false;
  if(w.dataset.oklaRef==='1')return true;
  /* arranged at once (the stock panel never waits); the companion box, which may come later, is slotted above it */
  w.dataset.oklaRef='1';w.classList.add('okla-dpage');

  /* share button beside the title (Shoptet's own share trigger) */
  var share=q('.link-icon.share',w);
  if(share&&h&&!q('.okla-dpage__share',h)){
   var b=el('button','okla-dpage__share',SHARE);b.type='button';b.setAttribute('aria-label','Sdílet');
   b.addEventListener('click',function(e){e.preventDefault();share.click()});h.classList.add('okla-dpage__head');h.appendChild(b);
  }

  var after=link||q('.p-short-description',w)||(h&&w.contains(h)?h:null);
  if(!after){after=el('span','okla-dpage__anchor');w.insertBefore(after,w.firstChild)}
  /* the buying card: one grey card with the stock (a dot in its colour), the price with the price without VAT under it and
     the amount field beside it, then the delivery and returns lines. Only the shop's own data: Shoptet's stock line,
     Shoptet's price (a former price only where Shoptet itself shows one), the price without VAT worked out from it at
     the 21 % rate in whole crowns like every price here (Kratas Pro s.r.o. is a VAT payer, DIČ CZ23695340), Shoptet's own amount field (moved, so its
     listeners stay), Shoptet's delivery date where the shop sets one up (Nastavení > Dostupnosti > Doručení v hodinách),
     otherwise the shop's real delivery (pick-up points and boxes), and the 14 days to return. */
  var box=el('div','okla-bbox');
  after.after(box);
  var tries=0;(function slot(){var s=xsell||q('.okla-xsell',w);if(s){if(s.nextElementSibling!==box)box.before(s);return}if(++tries<40)setTimeout(slot,150)})();
  var r1=el('div','okla-bbox__stock');r1.appendChild(avail);box.appendChild(r1);
  var buy=el('div','okla-bbox__buy'),pc=el('div','okla-bbox__price'),net=el('div','okla-bbox__net');
  pc.appendChild(price);pc.appendChild(net);buy.appendChild(pc);
  var qty=q('.quantity',cart);if(qty){[].forEach.call(qty.querySelectorAll('.ok86-qty-step'),function(n){n.remove()});qty.classList.remove('ok86-stepper-ready');buy.appendChild(qty)}
  box.appendChild(buy);
  var rows=el('ul','okla-bbox__rows');
  function row(icon,text,href,label){var li=el('li','okla-bbox__row',icon+'<span class="okla-bbox__text">'+text+'</span>');if(href){var a=el('a','okla-bbox__link',label);a.href=href;li.appendChild(a)}rows.appendChild(li);return li}
  var dt=q('.delivery-time',w)||q('.p-detail .delivery-time'),dtext=dt?(dt.textContent||'').replace(/\s+/g,' ').trim():'';
  /* the delivery time of the product (Shoptet), else the shop's usual one, and the return period, as the shop states
     them in Shoptet (okla_shop_info.js: the promises "Doručení" and "Vrácení zboží") */
  var S=window.oklaShopInfo,esc=function(s){return String(s||'').replace(/[<&]/g,'')};
  if(/\d/.test(dtext))row(picto('doprava-auto'),'Můžeme doručit do <strong>'+esc(dtext)+'</strong>','/doprava-a-platba/','Možnosti doručení');
  function shopRows(){
   var usual=S?S.fact('Doručení'):'',back=S?S.fact('Vrácení'):'';
   if(!/\d/.test(dtext)&&usual&&!q('.okla-soon-btn'))row( /* no delivery promise where the product is not sold yet */picto('doprava-auto'),'Doručení <strong>'+esc(usual)+'</strong>','/doprava-a-platba/','Možnosti doručení');
   if(back)row(picto('vraceni-sipky'),'Vrácení '+esc(back)+' bez udání důvodu','/vraceni-zbozi-a-odstoupeni/','Jak vrátit zboží');
   return !!(usual||back);
  }
  /* not read yet (the first page of a visit): the rows come as soon as the texts are there */
  if(!shopRows()&&S)S().then(function(v){if(v)shopRows()});
  box.appendChild(rows);
  /* "(>5 ks)" reads as "> 5 ks" */
  var amt=q('.availability-amount',avail);
  function tidy(){if(!amt)return;var t=amt.textContent,n=t.replace(/^\s*\((.*)\)\s*$/,'$1').replace(/>\s*(\d)/,'> $1');if(n!==t)amt.textContent=n}
  tidy();if(amt&&window.MutationObserver)new MutationObserver(tidy).observe(amt,{childList:true,characterData:true,subtree:true});

  /* the price without VAT, and the unit-price line only when it has a figure; kept true when a variant or a set changes the price */
  function netPrice(){
   var now=num((q('.price-final',price)||{}).textContent),t='';
   /* Okla.cz is not a VAT payer: no net-price line */
   if(net.textContent!==t)net.textContent=t;
   var m=q('.price-measure',price);if(m){var hide=!/\d/.test(m.textContent||'');if(m.hidden!==hide)m.hidden=hide}
   var was=num((q('.price-standard',price)||{}).textContent);box.classList.toggle('is-sale',was>now&&now>0);
  }
  netPrice();
  if(window.MutationObserver)new MutationObserver(netPrice).observe(price,{childList:true,characterData:true,subtree:true});
  /* the stock dot in the stock's colour: green in stock, amber while it is coming, red when it cannot be ordered */
  function stockState(){var t=(avail.textContent||'').toLowerCase();var soon=/připravujeme|očekáváme|na cestě/.test(t),out=!soon&&/nedostupn|vyprodán|není skladem/.test(t);box.classList.toggle('is-soon',soon);box.classList.toggle('is-out',out);box.classList.toggle('is-in',!soon&&!out&&/skladem/.test(t))}
  stockState();if(window.MutationObserver)new MutationObserver(stockState).observe(avail,{childList:true,characterData:true,subtree:true});

  box.after(cart);
  var benefits=q('.ok86-benefits',w);if(benefits)cart.after(benefits);
  return true;
 }
 var n=0;(function tick(){if(arrange()||++n>80)return;setTimeout(tick,150)})();
})();

/* Okla product page - the shop's own variants (Shoptet's "Varianta" radio pictures, #simple-variants) right above the
   grey buying card, as bigger tiles in the cards' look: the variant's picture on the light grey tile, its name under it
   ("Zelená" from "Barva: Zelená"), the heading the shared parameter ("Barva") - okla_detail_layout.css. Shoptet's own
   radios stay (moved, so its listeners and the price / picture change keep working). */
(function(){
 'use strict';
 if(window.__oklaVariantPickV1)return;window.__oklaVariantPickV1=true;
 function build(){
  var group=document.getElementById('simple-variants'),box=document.querySelector('.p-info-wrapper .okla-bbox');
  if(!group||!box)return false;
  var wrap=document.querySelector('.okla-vpick');
  if(!wrap){
   wrap=document.createElement('div');wrap.className='okla-vpick';
   var head=document.createElement('div');head.className='okla-vpick__head';
   var name=document.getElementById('simple-variants-name');
   var labels=[].slice.call(group.querySelectorAll('label.advanced-parameter'));
   var values=labels.map(function(l){var v=l.querySelector('.parameter-value');return v?v.textContent.replace(/\s+/g,' ').trim():''});
   /* "Barva: Zelená" -> heading "Barva", tile "Zelená" (only when every variant has the same "X:" in front) */
   var pre=values.length&&values.every(function(v){return /^[^:]+:\s*\S/.test(v)})?values[0].split(':')[0]:'';
   if(pre&&!values.every(function(v){return v.split(':')[0]===pre}))pre='';
   if(name){if(pre)name.textContent=pre;name.removeAttribute('style');head.appendChild(name)}else head.textContent=pre||'Varianta';
   labels.forEach(function(l,i){
    var t=pre?values[i].slice(pre.length+1).trim():values[i];
    var inner=l.querySelector('.advanced-parameter-inner');
    /* the name is on the tile now: no tooltip with the same words */
    if(inner){inner.classList.remove('show-tooltip');inner.removeAttribute('title');inner.removeAttribute('data-original-title')}
    if(t&&!l.querySelector('.okla-vpick__name')){var s=document.createElement('span');s.className='okla-vpick__name';s.textContent=t;l.appendChild(s)}
   });
   var row=group.closest('tr');
   wrap.append(head,group);
   if(row){var table=row.closest('table');row.remove();if(table&&!table.querySelector('tr'))table.remove()}
  }
  /* right above the grey card (the companions panel, when there is one, stays above the variants) */
  if(box.previousElementSibling!==wrap)box.before(wrap);
  return true;
 }
 var tries=0;
 (function run(){build();if(++tries<40)setTimeout(run,150)})();
})();
/* PC: the buying items (card, variants or recommendations, cart, benefits, actions) in their own column
   (.okla-buycol > .okla-buycard, styled in okla_page_surfaces.css), so the left island ends with its own content and the
   buy card runs down beside the product sections, like Best Buy. Phones keep the items where they are. */
(function(){
 var SEL='.okla-bbox,.okla-var,.okla-xsell,.add-to-cart,.ok86-benefits,.okla-product-compact-actions';
 var mq=window.matchMedia('(min-width:992px)'),col=null,card=null,obs=null,ro=null;
 function info(){return document.querySelector('.p-detail .p-info-wrapper')}
 function gather(){
  var w=info();if(!w||!card)return;
  [].forEach.call(w.querySelectorAll(SEL),function(n){
   var p=n.parentElement;
   if(n.closest('.okla-buycard')||!(p===w||p.classList.contains('okla-about')))return;
   card.appendChild(n);
  });
 }
 /* how far the buy card reaches below the left island: the sections' right rail starts that much lower */
 function over(){
  var inner=document.querySelector('.p-detail-inner'),rail=inner&&inner.querySelector('.okla-prail');if(!inner||!card)return;
  var rt=rail?rail.getBoundingClientRect().top:0;
  /* the page may be scaled down with CSS zoom (.overall-wrapper): measured pixels back into the rail's own CSS pixels */
  var z=1;for(var e=rail;e;e=e.parentElement){var k=parseFloat(getComputedStyle(e).zoom);if(k>0)z*=k}
  var v=rail?Math.max(0,Math.round((card.getBoundingClientRect().bottom-rt)/z+22)):0;
  if(inner.style.getPropertyValue('--okla-buy-over')!==v+'px')inner.style.setProperty('--okla-buy-over',v+'px');
 }
 function wrap(){
  var w=info();if(!w)return false;if(col)return true;
  if(!w.querySelector(SEL))return false;
  col=document.createElement('div');col.className='okla-buycol';
  card=document.createElement('div');card.className='okla-buycard';col.appendChild(card);
  w.appendChild(col);gather();
  obs=new MutationObserver(gather);obs.observe(w,{childList:true,subtree:true});
  if(window.ResizeObserver){ro=new ResizeObserver(over);ro.observe(card);ro.observe(w.closest('.product-top')||w)}
  over();[600,1500,3000].forEach(function(t){setTimeout(over,t)});window.addEventListener('load',over);
  return true;
 }
 function unwrap(){
  if(!col)return;obs.disconnect();if(ro)ro.disconnect();ro=null;
  var inner=document.querySelector('.p-detail-inner');if(inner)inner.style.removeProperty('--okla-buy-over');
  while(card.firstChild)col.before(card.firstChild);
  col.remove();col=card=obs=null;
 }
 function apply(){if(mq.matches)return wrap();unwrap();return true}
 if(mq.addEventListener)mq.addEventListener('change',apply);else if(mq.addListener)mq.addListener(apply);
 var n=0;(function tick(){if(apply()||++n>80)return;setTimeout(tick,150)})();
})();
