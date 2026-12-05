/* Okla product page, "Vyberte variantu": the versions of one product that the shop sells as separate products (a
   Flipper Zero and its editions, a board with and without an antenna, a meter with and without a probe) are linked
   together. On each of their pages the buying column lists them all - a picture, the name, the stock and the price - the
   page's own product outlined; a click on another one opens its page. Only for products where a variant really is a
   variant: a group is written below by hand (product addresses), and a group shows only when at least two of its
   products are in the shop (a product taken out of the shop drops out of the list by itself). The pictures, names,
   prices and stock come from the shop's catalogue (okla_v86_catalog.js, kept current by okla_live_catalog.js); the page's
   own product takes its stock and price from the page itself.
   A new variant = its address added to its group (or a new group); a label is optional (the product's name otherwise,
   without the part after " – "). */
(function(){
 'use strict';
 if(window.__oklaVariantsV1)return;window.__oklaVariantsV1=true;

 var GROUPS=[
  /* Flipper Zero: its editions go here as they come to the shop (e.g. ['/flipper-zero-transparent/']) */
  [['/flipper-zero-kapesni-multitool-pro-elektroniku/']],
  [['/lilygo-t-deck-plus-kapesni-esp32-komunikator/'],['/lilygo-t-deck-plus-868-mhz-gps-u-blox-s-externi-antenou/']],
  [['/lilygo-t-embed-cc1101-multifunkcni-esp32-s3/'],['/lilygo-t-embed-cc1101-plus-s-externimi-antenami-pruhledny/']],
  [['/wintact-wt87a-digitalni-anemometr/'],['/wintact-wt87b-anemometr-s-merenim-prutoku/']],
  [['/benetech-gm610-vlhkomer-dreva/'],['/benetech-gm620-vlhkomer-s-externi-sondou/']]
 ];

 var TICK='<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="m2 7 3 3 7-7"/></svg>';
 function q(s,r){return (r||document).querySelector(s)}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 function money(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function num(t){var n=Number(String(t||'').replace(/[^\d,]/g,'').replace(',','.'));return isFinite(n)?n:0}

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

 function rows(){
  var m=byPath(),out=[];
  group.forEach(function(it){
   var p=m[it[0]];
   if(it[0]===here){
    /* the page's own product: what the page itself says */
    var h=q('.p-detail h1'),av=q('.p-detail .availability-value'),pr=q('.p-detail .price-final-holder')||q('.p-detail .price-final'),im=q('.p-detail .p-image img, .p-detail .p-main-image img');
    out.push({path:it[0],self:true,label:it[1]||(h?h.textContent:p&&p.name||''),price:pr?num(pr.textContent):(p&&p.price),
     inStock:av?/ok86-in|availability-in/.test(av.className)||/^\s*(Skladem|Na skladě)/.test(av.textContent):!!(p&&p.available),
     image:p&&p.image||(im&&(im.getAttribute('data-src')||im.src))});
   }else if(p){
    out.push({path:it[0],self:false,label:it[1]||p.name,price:p.price,inStock:p.available===true,image:p.image});
   }
  });
  return out;
 }
 function short(name){return String(name||'').replace(/\s+/g,' ').trim().split(' – ')[0]}

 var sec=null;
 function build(){
  var list=rows();
  if(list.length<2||!list.some(function(r){return r.self})){if(sec){sec.remove();sec=null}return}
  var w=q('.p-detail .p-info-wrapper');if(!w)return;
  var s=el('section','okla-var');s.setAttribute('aria-labelledby','okla-var-h');
  var hd=el('h2','okla-var__title','Vyberte variantu');hd.id='okla-var-h';s.appendChild(hd);
  var ul=el('ul','okla-var__list');
  list.forEach(function(r){
   var li=el('li','okla-var__item'+(r.self?' is-current':''));
   var a=el(r.self?'span':'a','okla-var__row');
   if(r.self)a.setAttribute('aria-current','page');else a.href=r.path;
   var tb=el('span','okla-var__thumb');
   if(r.image){var img=el('img');img.src=thumb(r.image);img.alt='';img.loading='lazy';img.decoding='async';img.width=52;img.height=52;
    img.onerror=function(){if(img.src!==r.image)img.src=r.image};tb.appendChild(img)}
   var tx=el('span','okla-var__text');
   tx.appendChild(el('span','okla-var__name',short(r.label)));
   var st=el('span','okla-var__stock'+(r.inStock?' is-in':' is-out'));
   if(r.inStock){st.innerHTML=TICK;st.appendChild(el('span',null,'Skladem'))}else st.appendChild(el('span',null,'Momentálně nedostupné'));
   tx.appendChild(st);
   a.append(tb,tx);
   if(r.price>0)a.appendChild(el('span','okla-var__price',money(r.price)));
   li.appendChild(a);ul.appendChild(li);
  });
  s.appendChild(ul);
  if(sec)sec.replaceWith(s);else place(w,s);
  sec=s;
 }
 /* under the description, above "Doporučujeme přidat k nákupu" and the stock panel (okla_detail_alza.js keeps those two
    together, so whichever comes first the picker stays above both) */
 function place(w,s){
  var x=q('.okla-xsell',w),box=q('.okla-dalza__stock',w),link=q('.ok86-description-link',w)||q('.p-short-description',w);
  if(x)x.before(s);else if(box)box.before(s);else if(link)link.after(s);else w.appendChild(s);
 }

 var n=0,ready=false;
 (function wait(){
  var w=q('.p-detail .p-info-wrapper');
  /* once the buying column is arranged (or after ~6 s without it) and the catalogue is there */
  if(w&&(w.dataset.oklaAlza==='1'||n>40)&&window.OKLA_V86_CATALOG){ready=true;build();return}
  if(++n<120)setTimeout(wait,150);
 })();
 /* fresher prices and stock (or a variant just added to the shop) */
 window.addEventListener('okla:catalog-updated',function(){if(ready)build()});
})();
