/* Okla product page, "Vyberte variantu": the versions of one product that the shop sells as separate products (a
   Flipper Zero and its editions, a board with and without an antenna, a meter with and without a probe) are linked
   together. On each of their pages the buying column has Alza's drop-down card (okla_dropdown.js): the chosen variant's
   picture and name; opened, every variant with its price difference and stock, the page's own one marked; a click on
   another one opens its page. Only for products where a variant really is a
   variant: a group is written below by hand (product addresses), and a group shows only when at least two of its
   products are in the shop (a product taken out of the shop drops out of the list by itself). The pictures, names,
   prices and stock come from the shop's catalogue (okla_v86_catalog.js, kept current by okla_live_catalog.js); the page's
   own product takes its stock and price from the page itself.
   A set is a variant too: the page's own product together with other products the shop sells (Flipper Zero + Wi-Fi
   Devboard, the big shops' "WiFi kit"). It is chosen on the page itself: its row gets the mark, the price above the
   cart button becomes the set's total (and the "běžně" price under it the set's usual price), and the cart button then
   puts the other products in the cart first (quietly, the same amount) and the page's own product last, so the cart
   panel that opens shows the whole set. Nothing is invented: the set's price is the sum of what its products cost, each
   at this customer's price (the page's own price against its catalogue price gives the customer's discount).
   A new variant = its address added to its group (or a new group); a label is optional (the product's name otherwise,
   without the part after " – "). A set = [the page's address, its name, [the other products' addresses]]. */
(function(){
 'use strict';
 if(window.__oklaVariantsV1)return;window.__oklaVariantsV1=true;

 var GROUPS=[
  /* Flipper Zero alone, with the Wi-Fi Devboard and the Full Set (the shop's own set products); its editions go here as
     they come to the shop */
  [['/flipper-zero-multitool/','Flipper Zero'],
   ['/flipper-zero-wi-fi-sada/','Flipper Zero + Wi-Fi Devboard'],
   ['/flipper-zero-full-set/','Flipper Zero Full Set']],
  [['/lilygo-t-deck-plus/'],['/lilygo-t-deck-plus-868/']],
  [['/lilygo-t-embed-cc1101/'],['/lilygo-t-embed-cc1101-plus/']],
  [['/wintact-wt87a/'],['/wintact-wt87b/']],
  [['/benetech-gm610/'],['/benetech-gm620/']]
 ];

 var TICK='<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="m2 7 3 3 7-7"/></svg>';
 function q(s,r){return (r||document).querySelector(s)}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 function money(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function num(t){var n=Number(String(t||'').replace(/[^\d,]/g,'').replace(',','.'));return isFinite(n)?n:0}
 /* a price written the way the sample is written ("5 406,-" or "5 406 Kč") */
 function like(sample,n){var a;try{a=Math.round(n).toLocaleString('cs-CZ')}catch(e){a=String(Math.round(n))}return /Kč/i.test(sample||'')?a+' Kč':a+',-'}

 var here=path(location.href),group=null;
 GROUPS.forEach(function(g){g.forEach(function(it){if(it[0]===here)group=g})});
 if(!group||group.length<2)return;

 function byPath(){
  var c=window.OKLA_V86_CATALOG||{},m={};
  Object.keys(c).forEach(function(k){var p=c[k];if(p&&p.url)m[path(p.url)]=p});
  return m;
 }
 /* the listing's own (sharp, small) picture size */
 function thumb(src){return String(src||'').replace(/\/user\/shop\/[a-z_]+\//,'/user/shop/related/')}

 /* the page's own price, as the page shows it (the buying column's, not a related product's); once a set has been
    chosen the shown price is the set's, so the product's own one is kept on the element */
 function priceTarget(){
  var r=q('#product-detail-form .p-final-price-wrapper .price-final')||q('.p-detail .p-info-wrapper .price-final');
  return r?(q('.price-final-holder',r)||r):null;
 }
 function ownPrice(){var t=priceTarget();if(!t)return 0;return t.dataset.oklaBase?Number(t.dataset.oklaBase):Math.round(num(t.textContent))}

 function rows(){
  var m=byPath(),out=[],own=null;
  group.forEach(function(it){
   var p=m[it[0]];
   if(it[0]===here&&!it[2]){
    /* the page's own product: what the page itself says */
    var h=q('.p-detail h1'),av=q('#product-detail-form .availability-value')||q('.p-detail .availability-value'),im=q('.p-detail .p-image img, .p-detail .p-main-image img');
    var price=ownPrice()||(p&&p.price)||0;
    /* this customer's price against the catalogue's: the registered customer's discount (1 for everybody else) */
    var rate=p&&p.price>0&&price>0?price/p.price:1;if(!(rate>.5&&rate<=1.0001))rate=1;
    own={path:it[0],self:true,label:it[1]||(h?h.textContent:p&&p.name||''),price:price,rate:rate,
     inStock:av?/ok86-in|availability-in/.test(av.className)||/^\s*(Skladem|Na skladě)/.test(av.textContent):!!(p&&p.available),
     image:p&&p.image||(im&&(im.getAttribute('data-src')||im.src))};
    out.push(own);
   }else if(it[0]===here){
    out.push({setOf:it});
   }else if(p){
    out.push({path:it[0],self:false,label:it[1]||p.name,price:p.price,inStock:p.available===true,image:p.image});
   }
  });
  /* the sets, now that the page's own product is known; a set whose part is gone from the shop (or cannot go
     straight to the cart) is left out */
  return out.map(function(r){
   if(!r.setOf)return r;
   if(!own)return null;
   var parts=r.setOf[2].map(function(a){return m[a]});
   if(parts.some(function(x){return !x||!x.pid||!x.prc}))return null;
   var prices=parts.map(function(x){return Math.round(x.price*own.rate)}),extra=prices.reduce(function(a,b){return a+b},0);
   return {path:here,set:true,label:r.setOf[1],parts:parts,prices:prices,extra:extra,price:own.price+extra,
    inStock:own.inStock&&parts.every(function(x){return x.available===true}),
    images:[own.image].concat(parts.map(function(x){return x.image}))};
  }).filter(Boolean);
 }
 function short(name){return String(name||'').replace(/\s+/g,' ').trim().split(' – ')[0]}

 function pic(src,size){
  var img=el('img');img.src=thumb(src);img.alt='';img.loading='lazy';img.decoding='async';img.width=size;img.height=size;
  img.onerror=function(){if(img.src!==src)img.src=src};return img;
 }

 var sec=null,chosen=null,dd=null,shown=[]; /* chosen: the set picked on this page (null = the product alone) */
 /* the difference to the page's own price, the way Alza writes it: "+ 300,-", "− 6 000,-", "+ 0,-" */
 function diff(d,sample){return (d<0?'− ':'+ ')+like(sample,Math.abs(d))}
 /* Alza's drop-down card (okla_dropdown.js): the picture of the chosen variant, "Varianta" and its name; opened, every
    variant with its price difference and stock. Another product opens its page; the product alone and its sets are
    chosen right here. */
 function build(){
  var list=rows();
  if(list.length<2||!list.some(function(r){return r.self})||typeof window.oklaDropdown!=='function'){if(sec){sec.remove();sec=null}chosen=null;dd=null;apply();return}
  var w=q('.p-detail .p-info-wrapper');if(!w)return;
  /* the set keeps being chosen across a rebuild (fresher prices), as long as it is still offered and in stock */
  var keep=chosen&&list.filter(function(r){return r.set&&r.label===chosen.label&&r.inStock})[0];chosen=keep||null;
  var onPage=list.some(function(r){return r.set});
  var own=list.filter(function(r){return r.self})[0];
  var t=priceTarget(),sample=t?(t.dataset.oklaBaseText||t.textContent):'';
  shown=list;
  var s=el('section','okla-var okla-var--dd'+(onPage?' okla-var--sets':''));s.setAttribute('aria-label','Varianta');
  dd=window.oklaDropdown({cls:'okla-var__dd',label:'Varianta',
   options:list.map(function(r){
    /* every row with its picture (a set: its first product's) */
    var src=r.set?r.images[0]:r.image,th=null;if(src){th=pic(src,44)}
    return {key:r.set?'set:'+r.label:(r.self?'self':r.path),name:r.set?r.label:short(r.label),thumb:th,
     diff:r.price>0&&own.price>0?diff(r.price-own.price,sample):'',
     line:r.inStock?'Skladem':'Připravujeme',lineCls:r.inStock?'is-in':'is-out',
     disabled:!!(r.set&&!r.inStock),href:!r.self&&!r.set?r.path:null};
   }),
   onPick:function(op){
    if(op.key==='self')chosen=null;
    else if(op.key.indexOf('set:')===0)chosen=list.filter(function(r){return r.set&&'set:'+r.label===op.key})[0]||null;
    apply();
   }});
  s.appendChild(dd.el);
  if(sec)sec.replaceWith(s);else place(w,s);
  sec=s;
  apply();
 }
 /* under the description, above "Doporučujeme přidat k nákupu" and the stock panel (okla_detail_alza.js keeps those two
    together, so whichever comes first the picker stays above both) */
 function place(w,s){
  var x=q('.okla-xsell',w),box=q('.okla-bbox',w)||q('.okla-dalza__stock',w),link=q('.ok86-description-link',w)||q('.p-short-description',w);
  if(x)x.before(s);else if(box)box.before(s);else if(link)link.after(s);else w.appendChild(s);
 }

 /* the chosen row outlined; the price above the cart button (and the buy bars, which copy it) the chosen total.
    window.__oklaBundleExtra tells okla_cross_sell.js what the set adds, so its own price updates keep the total. */
 function apply(){
  if(dd){
   var key=chosen?'set:'+chosen.label:'self',cur=null;
   dd.options().forEach(function(o){var on=o.dataset.key===key;dd.mark(o,on);if(on)cur=o});
   var r=chosen||shown.filter(function(x){return x.self})[0];
   if(r){
    dd.setValue(r.set?r.label:short(r.label));
    var src=r.set?r.images[0]:r.image;
    var ic=null;if(src){ic=el('span','okla-dd__pic');ic.appendChild(pic(src,40))}
    dd.setIcon(ic);
   }
  }
  var extra=chosen?chosen.extra:0;
  window.__oklaBundleExtra=extra;
  var t=priceTarget();
  if(t){
   if(!t.dataset.oklaBase){if(!extra)return;t.dataset.oklaBase=String(Math.round(num(t.textContent)));t.dataset.oklaBaseText=t.textContent}
   var base=Number(t.dataset.oklaBase),want=extra?like(t.dataset.oklaBaseText,base+extra):t.dataset.oklaBaseText;
   if(t.textContent!==want)t.textContent=want;
   /* the registered customer's "běžně" price: the set's usual price (the same discount on each part) */
   var u=q('#content .p-detail .okla-member-price__usual s');
   if(u){
    if(!u.dataset.oklaBaseText)u.dataset.oklaBaseText=u.textContent;
    var ub=Math.round(num(u.dataset.oklaBaseText)),uw=extra&&ub&&base?like(u.dataset.oklaBaseText,ub+Math.round(extra*ub/base)):u.dataset.oklaBaseText;
    if(u.textContent!==uw)u.textContent=uw;
   }
  }
 }

 /* the cart button with a set chosen: the set's other products first (quietly: the cart panel stays shut for them),
    then the page's own product through Shoptet's own button, whose cart panel then shows the whole set */
 function mainBtn(){return q('#product-detail-form .add-to-cart button.add-to-cart-button')||q('.p-detail .add-to-cart button.add-to-cart-button')}
 function csrf(){try{return (window.shoptet&&shoptet.csrf&&shoptet.csrf.token)||''}catch(e){return ''}}
 function addPart(p,amount){
  var b=new URLSearchParams();
  b.set('productId',p.pid);b.set('priceId',p.prc);b.set('amount',String(amount));b.set('language','cs');
  var t=csrf();if(t)b.set('__csrf__',t);
  return fetch('/action/Cart/addCartItem/',{method:'POST',credentials:'same-origin',
   headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json'},
   body:b.toString()}).then(function(r){return r.json()}).catch(function(){return null});
 }
 var passing=false,busy=false;
 /* for the cart panel (okla_cart_modal.js): the set's other products, added together with the page's own one */
 window.__oklaSetSelected=function(){
  if(!chosen)return [];
  var amt=q('#product-detail-form input[name="amount"]'),amount=Math.max(1,parseInt(amt&&amt.value,10)||1);
  return chosen.parts.map(function(p,i){return {code:p.code,name:p.name,image:p.image,price:chosen.prices[i],url:p.url,amount:amount}});
 };
 document.addEventListener('click',function(e){
  if(passing||!chosen)return;
  var main=mainBtn(),b=e.target&&e.target.closest?e.target.closest('button'):null;
  if(!main||b!==main||main.disabled)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(busy)return;busy=true;main.setAttribute('aria-busy','true');
  var amt=q('#product-detail-form input[name="amount"]'),amount=Math.max(1,parseInt(amt&&amt.value,10)||1);
  window.__oklaXsellAdding=true;
  chosen.parts.reduce(function(pr,p){return pr.then(function(){return addPart(p,amount)})},Promise.resolve()).then(function(){
   window.__oklaXsellAdding=false;busy=false;main.removeAttribute('aria-busy');
   passing=true;try{main.click()}finally{passing=false}
  });
 },true);

 var n=0,ready=false,held=null;
 /* the page is shown with its variant card already in place (it used to drop in after, pushing the buying box down);
    the loader waits for this at most 1.2 s */
 if(window.__oklaHold&&window.Promise)window.__oklaHold(new Promise(function(ok){held=ok}));
 (function wait(){
  var w=q('.p-detail .p-info-wrapper');
  /* once the buying column is arranged (or after ~6 s without it) and the catalogue is there */
  if(w&&(w.dataset.oklaAlza==='1'||n>40)&&window.OKLA_V86_CATALOG){ready=true;build();if(held&&(sec||window.__oklaCatalogFresh))held();return}
  if(++n<120)setTimeout(wait,150);else if(held)held();
 })();
 /* fresher prices and stock (or a variant just added to the shop) */
 window.addEventListener('okla:catalog-updated',function(){if(ready)build();if(held)held()});
})();
