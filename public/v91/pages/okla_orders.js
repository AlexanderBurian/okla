/* Okla – customer "Moje objednávky" list. After sign-in Shoptet renders the order history in #content. Each order becomes
   one white card: up to four product photos (+N on the last), the delivery status, the number, date and total, and
   "Koupit znovu", which puts what is still sold back into the cart. A click on the card opens the detail in place
   (delivery status, products, shipping, addresses, invoice, tracking, a complaint pre-filled for /reklamace/).

   Detection needs a strong signal (a detail link + an order-number token). If the
   theme does not match we leave the native page untouched rather than break it. */
(function(){
 'use strict';
 if(window.__oklaOrdersV1)return;
 window.__oklaOrdersV1=true;

 var ARROW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
 var CLAIM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.2c0 4.5 3 8.1 7.5 9.8 4.5-1.7 7.5-5.3 7.5-9.8V6L12 3Z"/><path d="M12 8v5M12 16.5v.1"/></svg>';
 var INVOICE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h11l3 3v15H5V3Z"/><path d="M15 3v4h4M8 11h8M8 14h8M8 17h5"/></svg>';
 var IMAGE_CACHE={};

 function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
 function tclean(s){return String(s||'').replace(/\s+/g,' ').trim()}
 function el(t,c){var n=document.createElement(t);if(c)n.className=c;return n}

 function scope(){return document.querySelector('#content .content-inner')||document.querySelector('#content')}

 /* Confirmation popup shown before every complaint is started. */
 function confirmReklamace(num,href){
  var ov=el('div','okla-ord-modal');
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  ov.innerHTML='<div class="okla-ord-modal__box" role="document">'+
    '<div class="okla-ord-modal__ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 4.3 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9v5"/><path d="M12 17.3v.1"/></svg></div>'+
    '<h3 class="okla-ord-modal__title">Podat reklamaci?</h3>'+
    '<p class="okla-ord-modal__text">Otevřeme reklamační formulář'+(num?(' pro objednávku <b>#'+num+'</b>'):'')+' s předvyplněnými údaji. Chcete pokračovat?</p>'+
    '<div class="okla-ord-modal__btns">'+
      '<button type="button" class="okla-ord-modal__btn okla-ord-modal__cancel">Zrušit</button>'+
      '<a class="okla-ord-modal__btn okla-ord-modal__ok" href="'+href+'">Pokračovat</a>'+
    '</div>'+
  '</div>';
  function close(){document.removeEventListener('keydown',onKey);if(ov.parentNode)ov.parentNode.removeChild(ov)}
  function onKey(e){if(e.key==='Escape')close()}
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  ov.querySelector('.okla-ord-modal__cancel').addEventListener('click',close);
  document.addEventListener('keydown',onKey);
  (document.body||document.documentElement).appendChild(ov);
  var ok=ov.querySelector('.okla-ord-modal__ok');if(ok&&ok.focus)ok.focus();
 }

 function orderNumber(item){
  var href=item.href||'';
  var mq=href.match(/[?&](?:id|order|code|number)=([^&]+)/i);
  if(mq){var d=decodeURIComponent(mq[1]).match(/\d{3,}/);if(d)return d[0]}
  var mp=href.match(/\/(\d{4,})(?:\/|$)/);
  if(mp)return mp[1];
  var cells=item.row.querySelectorAll('td,th,[class*="col"],[class*="cell"]');
  for(var i=0;i<cells.length;i++){var m=cells[i].textContent.trim().match(/^#?\s*(\d{3,})\b/);if(m)return m[1]}
  var mr=(item.row.textContent||'').match(/\d{4,}/);
  return mr?mr[0]:'';
 }
 /* the status exactly as Shoptet names it: the cell under the heading "Stav", else an element marked as a status */
 function rowStatus(row){
  var table=row.closest('table'),heads=table?[].slice.call(table.querySelectorAll('thead th,tr:first-child th')):[];
  for(var i=0;i<heads.length;i++)if(/^stav( objednavky)?$/.test(norm(heads[i].textContent).trim())&&row.children[i]){
   var t=tclean(row.children[i].textContent).replace(/^stav( objedn[aá]vky)?:?\s*/i,'');if(t&&t.length<60)return t;
  }
  var known=[].slice.call(row.querySelectorAll('[class*="status"],[class*="state"],[class*="stav"],[data-status],td,span')).map(function(n){return tclean(n.textContent)});
  for(var k=0;k<known.length;k++){
   if(!known[k]||known[k].length>40||/\d|z[aá]silkovn|dobírk|platb|kart/i.test(known[k]))continue;
   var st=oklaParcel.order(known[k]);if(st&&(st.step!==null||st.cancelled||/^vyrizen/.test(norm(known[k]))))return known[k];
  }
  return '';
 }
 function dateIn(text){
  var m=String(text||'').match(/(\d{1,3})\.\s?(\d{1,2})\.\s?(\d{2,4})(?!\d)/);if(!m)return '';
  var day=m[1];while(day.length>1&&Number(day)>31)day=day.slice(1);
  return day+'.'+m[2]+'.'+m[3];
 }
 function totalIn(text){var ms=String(text||'').match(/\d[\d\s ]*(?:[.,]\d{1,2})?\s*(?:Kč|CZK|€|EUR|Ft|HUF)/gi);return ms?tclean(ms[ms.length-1]):''}

 function findOrders(root){
  var out=[],seen=[];
  [].slice.call(root.querySelectorAll('a[href]')).forEach(function(a){
   var href=a.getAttribute('href')||'';
   if(!/(objednavk|objednavka|order)/i.test(href))return;
   if(/^\/objednavky\/?($|[?#])/.test(href))return;
   if(/\/reklamace/i.test(href))return;
   var row=a.closest('tr, li, .order, [class*="order-"], [data-order], article');
   if(!row||row===root||seen.indexOf(row)>-1)return;
   if(!/\d{3,}/.test(row.textContent))return;
   seen.push(row);
   out.push({row:row,link:a,href:href});
  });
  return out;
 }

 /* Small, calm delivery-status stepper (one accent colour, the rest neutral). Without a step we can stand behind there is
    only the status in words. */
 function stepper(st){
  var box=el('div','okla-ord-status');
  box.appendChild(Object.assign(el('span','okla-ord-status__label'),{textContent:'Stav doručení'}));
  if(st.cancelled){
   var b=el('span','okla-ord-status__cancel');b.textContent='Zrušeno';box.appendChild(b);return box;
  }
  if(st.step===null)box.appendChild(Object.assign(el('p','okla-ord-status__note'),{textContent:st.label}));
  else{
   var ol=el('ol','okla-ord-steps');
   oklaParcel.steps.forEach(function(name,i){
    var li=el('li','okla-ord-step'+(i<st.step?' is-done':i===st.step?' is-active':' is-upcoming'));
    if(i===st.step)li.setAttribute('aria-current','step');
    li.appendChild(el('span','okla-ord-step__dot'));
    li.appendChild(Object.assign(el('span','okla-ord-step__t'),{textContent:name}));
    ol.appendChild(li);
   });
   box.appendChild(ol);
  }
  function line(label,value){
   if(!value)return;var p=el('p','okla-ord-status__note');
   p.appendChild(Object.assign(el('span'),{textContent:label}));p.appendChild(document.createTextNode(' '));p.appendChild(Object.assign(el('span'),{textContent:value}));box.appendChild(p);
  }
  line('Podle Zásilkovny:',st.time&&oklaParcel.date(st.time));
  line('K vyzvednutí do:',st.until&&oklaParcel.date(st.until));
  if(st.unread)box.appendChild(Object.assign(el('p','okla-ord-status__note'),{textContent:'Polohu zásilky se teď nepodařilo načíst, najdete ji pod tlačítkem Sledovat zásilku.'}));
  return box;
 }

 /* Shoptet lazy-loads images: the real URL may be in src, data-src, data-original
    or data-micro-image, while src can hold a blank/placeholder. Take the first
    real (non-data:) URL so an actual product photo is shown. */
 function absoluteUrl(value,base){
  if(!value)return '';
  try{var url=new URL(value,base||location.href);return /^(?:https?:)$/.test(url.protocol)?url.href:''}catch(e){return ''}
 }
 function srcFromSet(value){
  if(!value)return '';
  var first=String(value).split(',')[0].trim();
  return first.split(/\s+/)[0]||'';
 }
 function imgSrc(img,base){
  if(!img)return '';
  var picture=img.closest&&img.closest('picture');
  var source=picture&&picture.querySelector('source');
  var cand=[img.currentSrc,img.getAttribute('src'),img.getAttribute('data-src'),img.getAttribute('data-original'),img.getAttribute('data-lazy'),img.getAttribute('data-micro-image'),srcFromSet(img.getAttribute('srcset')),srcFromSet(img.getAttribute('data-srcset')),source&&srcFromSet(source.getAttribute('srcset')),source&&srcFromSet(source.getAttribute('data-srcset'))];
  for(var i=0;i<cand.length;i++){
   var s=cand[i];
   if(s&&!/^data:/i.test(s)&&!/placeholder|blank\.(?:gif|png)/i.test(s)&&s.replace(/\s/g,'').length>8)return absoluteUrl(s,base);
  }
  return '';
 }

 function parseItems(doc,base){
  base=absoluteUrl(base,location.href)||location.href;
  var inner=doc.querySelector('#content .content-inner')||doc.querySelector('#content')||doc.body;
  if(!inner)return [];
  var out=[];
  [].slice.call(inner.querySelectorAll('table tr')).forEach(function(tr){
   if(tr.querySelector('th'))return;
   var cells=[].slice.call(tr.children);
   var img=tr.querySelector('img');
   if(cells.length<2&&!img)return;
   var link=tr.querySelector('a');
   var name=link?tclean(link.textContent):'';
   if(!name){var best='';cells.forEach(function(c){var t=tclean(c.textContent);if(t.replace(/[^0-9a-zA-ZÀ-ž]/g,'').length>best.replace(/[^0-9a-zA-ZÀ-ž]/g,'').length)best=t});name=best}
   var linkHref=link&&link.getAttribute('href')||'';
   if(!name||/mezisou|celkov|doprava|platba|dob[ií]rka|sleva|dph|zaokrouhl|po[sš]tovn|baln[eé]|z[aá]silkov|v[yý]dejn[ií]\s*m[ií]sto|shipping|delivery|payment|invoice|faktur/i.test(name))return;
   if(link&&/faktur|invoice|doklad|tracking|sledov|reklamac/i.test(linkHref))return;
   if(!link&&!img)return;
   var src=imgSrc(img,base);
   var href=linkHref?absoluteUrl(linkHref,base):'';
   var rowText=tclean(tr.textContent),prices=rowText.match(/\d[\d\s ]*(?:[.,]\d{1,2})?\s*(?:Kč|CZK|€|EUR|Ft|HUF)/gi)||[];
   var price=prices.length?tclean(prices[prices.length-1]):'';
   var meta='';
   cells.forEach(function(c){var t=tclean(c.textContent);if(price)t=tclean(t.replace(price,''));if(t&&t!==name&&/\d/.test(t)&&t.length<44)meta+=(meta?' · ':'')+t});
   out.push({img:src,href:href,name:name.slice(0,80),meta:meta.slice(0,90),price:price});
  });
  if(out.length)return out.slice(0,14);
  [].slice.call(inner.querySelectorAll('img')).forEach(function(im){
   var src=imgSrc(im,base);if(!src||/sprite|icon|logo|placeholder/i.test(src))return;
   var link=im.closest('a[href]');
   out.push({img:src,href:link?absoluteUrl(link.getAttribute('href'),base):'',name:tclean(im.getAttribute('alt'))||'Položka',meta:''});
  });
  return out.slice(0,14);
 }
 function invoiceLink(doc,base,html){
  base=absoluteUrl(base,location.href)||location.href;
  var direct=doc.querySelector('a.invoice,a[data-invoice],a[href$=".pdf" i],a[href*="faktur" i],a[href*="invoice" i]');
  if(direct)return absoluteUrl(direct.getAttribute('href'),base);
  var links=[].slice.call(doc.querySelectorAll('a[href]'));
  var preferred=links.find(function(a){var t=norm((a.textContent||'')+' '+(a.getAttribute('href')||''));return /faktur|invoice|danov.{0,8}doklad|da[nň]ov.{0,8}doklad/.test(t)});
  if(!preferred)preferred=links.find(function(a){var href=a.getAttribute('href')||'';return /\.pdf(?:[?#]|$)/i.test(href)&&!/reklamac|obchodni|podmink/i.test(href)});
  if(preferred)return absoluteUrl(preferred.getAttribute('href'),base);
  var match=String(html||'').match(/href\s*=\s*["']([^"']*(?:faktur|invoice|danov[^"']*doklad|\.pdf(?:[?#][^"']*)?)[^"']*)["']/i);
  return match?absoluteUrl(match[1],base):'';
 }
 function uniqueLines(values){
  var seen={},out=[];values.forEach(function(value){var line=tclean(value);var key=norm(line);if(!line||key.length<2||seen[key])return;seen[key]=true;out.push(line)});return out;
 }
 function sectionLines(container,heading){
  var values=[];
  [].slice.call(container.querySelectorAll('tr')).forEach(function(row){
   var cells=[].slice.call(row.querySelectorAll('th,td')).map(function(cell){return tclean(cell.textContent)}).filter(Boolean);
   if(cells.length)values.push(cells.join(cells.length>1?' — ':''));
  });
  if(!values.length)[].slice.call(container.querySelectorAll('address,p,li,dd,.form-group')).forEach(function(node){values.push(node.textContent)});
  if(!values.length){
   var clone=container.cloneNode(true);[].slice.call(clone.querySelectorAll('br')).forEach(function(br){br.replaceWith('\n')});
   values=String(clone.textContent||'').split(/\n+/);
  }
  var headingText=norm(heading&&heading.textContent||'');
  return uniqueLines(values).filter(function(line){var n=norm(line);return n!==headingText&&!/fakturacni udaje|dodaci udaje|billing|delivery address/.test(n)}).slice(0,10);
 }
 function detailBlock(doc,kind){
  var isBilling=kind==='billing';
  var direct=isBilling?
   doc.querySelector('.billing-address,.invoice-address,[class*="billing-address"],[class*="invoice-address"],[data-billing-address]'):
   doc.querySelector('.delivery-address,.shipping-address,[class*="delivery-address"],[class*="shipping-address"],[data-delivery-address]');
  var pattern=isBilling?/fakturacni|invoice address|billing/i:/dodaci|delivery address|shipping address/i;
  var heading=null;
  if(!direct){heading=[].slice.call(doc.querySelectorAll('h2,h3,h4,h5,legend,.box-heading,.pageElement__heading,strong,th')).find(function(node){return pattern.test(norm(node.textContent))})||null}
  var container=direct;
  if(!container&&heading)container=heading.closest('section,fieldset,.box,[class*="box"],[class*="address"],[class*="col-"],table')||heading.parentElement;
  if(!container)return null;
  var lines=sectionLines(container,heading);
  return lines.length?{title:isBilling?'Fakturační údaje':'Dodací údaje',lines:lines}:null;
 }

 function moneyValue(text){
  var found=String(text||'').match(/(\d+(?:[ . ]\d{3})*(?:[.,]\d{1,2})?)\s*(Kč|CZK|€|EUR|Ft|HUF)/i);
  if(found)return tclean(found[1]+' '+found[2]);
  return /\bzdarma\b|\bfree\b/i.test(String(text||''))?'Zdarma':'';
 }
 function trimShippingValue(value){
  return tclean(String(value||'')
   .replace(/\d+(?:[ . ]\d{3})*(?:[.,]\d{1,2})?\s*(?:Kč|CZK|€|EUR|Ft|HUF)/gi,'')
   .replace(/^(?:zp[uů]sob\s+)?(?:doprava|dopravy|dopravn[eé]|doru[cč]en[ií]|po[sš]tovn[eé]|p[řr]eprava|p[řr]epravy|shipping|delivery)(?:\s*[:–—-]\s*|\s+)/i,'')
   .replace(/^[\s:–—-]+|[\s:–—-]+$/g,''));
 }
 function shippingInfo(doc){
  var price='',method='',pickup=[];
  var pickupPattern=/z-?box|parcel\s*(?:box|shop)|bal[ií]kovn|z[aá]silkovn|packeta|v[yý]dejn[ií]\s*(?:m[ií]sto|bod)|odb[eě]rn[ií]\s*m[ií]sto|pobo[cč]k|pickup\s*(?:point|place)|boxu\b/i;
  var shippingPattern=/\b(?:doprava|dopravn[eé]|po[sš]tovn[eé]|p[řr]eprava|shipping|delivery)\b/i;
  [].slice.call(doc.querySelectorAll('tr')).forEach(function(row){
   var cells=[].slice.call(row.querySelectorAll('th,td')).map(function(cell){return tclean(cell.textContent)}).filter(Boolean);
   var text=cells.length?cells.join(' '):tclean(row.textContent),normal=norm(text);
   if(!text)return;
   if(shippingPattern.test(normal)&&!/stav doruceni|doprava a platba/.test(normal)){
    if(!price)price=moneyValue(text);
    if(!method){
     var candidate=trimShippingValue(cells.length>1?cells.slice(1).join(' '):text);
     if(candidate&&candidate.length<140)method=candidate;
    }
   }
   if(pickupPattern.test(normal)){
    var point=trimShippingValue(cells.length>1?cells.slice(1).join(' — '):text);
    if(point&&point.length<220)pickup.push(point);
   }
  });
  /* Pickup widgets are often outside tables. Read only compact leaf-like
     elements, never the text of the complete order page. */
  [].slice.call(doc.querySelectorAll('address,dd,p,li,.form-group,[class*="pickup"],[class*="branch"],[class*="vydejn"],[class*="zasilkov"]')).forEach(function(node){
   if(node.children.length>5)return;
   var text=tclean(node.textContent),normal=norm(text);
   if(!text||text.length>220||!pickupPattern.test(normal))return;
   var point=trimShippingValue(text);if(point)pickup.push(point);
  });
  pickup=uniqueLines(pickup).slice(0,4);
  var delivery=detailBlock(doc,'delivery');
  var destination=pickup.length?pickup:(delivery?delivery.lines.slice(0,6):[]);
  if(!method&&pickup.length)method=pickup[0];
  return {price:price,method:method,destination:destination};
 }
 function shippingSummary(doc){
  var info=shippingInfo(doc);
  if(!info.price&&!info.method&&!info.destination.length)return null;
  var section=el('section','okla-ord-sec okla-ord-shipping');
  section.appendChild(Object.assign(el('h3','okla-ord-shipping__title'),{textContent:'Doprava a doručení'}));
  var grid=el('dl','okla-ord-shipping__grid');
  function row(label,values){
   values=(Array.isArray(values)?values:[values]).filter(Boolean);if(!values.length)return;
   var wrap=el('div','okla-ord-shipping__row');
   wrap.appendChild(Object.assign(el('dt'),{textContent:label}));
   var dd=el('dd');values.forEach(function(value,i){if(i)dd.appendChild(document.createElement('br'));dd.appendChild(document.createTextNode(value))});
   wrap.appendChild(dd);grid.appendChild(wrap);
  }
  row('Cena dopravy',info.price);
  row('Způsob dopravy',info.method);
  row('Místo doručení',info.destination);
  section.appendChild(grid);return section;
 }
 function detailsGrid(doc){
  var billing=detailBlock(doc,'billing'),delivery=detailBlock(doc,'delivery');
  /* Shoptet omits a separate delivery block when it is identical to billing.
     Keep both requested cards visible and mirror the address in that case. */
  if(!delivery&&billing)delivery={title:'Dodací údaje',lines:billing.lines.slice()};
  var data=[billing,delivery].filter(Boolean);
  if(!data.length)return null;
  var section=el('div','okla-ord-sec okla-ord-details');
  var grid=el('div','okla-ord-details__grid');
  data.forEach(function(group){
   var card=el('section','okla-ord-detail-card');
   card.appendChild(Object.assign(el('h3','okla-ord-detail-card__title'),{textContent:group.title}));
   var list=el('ul','okla-ord-detail-card__lines');
   group.lines.forEach(function(line){list.appendChild(Object.assign(el('li'),{textContent:line}))});
   card.appendChild(list);grid.appendChild(card);
  });
  section.appendChild(grid);return section;
 }
 function bestImage(doc,base){
  var meta=doc.querySelector('meta[property="og:image"],meta[name="twitter:image"]');
  var value=meta&&meta.getAttribute('content');
  if(value&&!/placeholder|logo/i.test(value))return absoluteUrl(value,base);
  var image=doc.querySelector('.p-main-image img,.p-image img,[itemprop="image"],main img.product-image,.product-detail img');
  return imgSrc(image,base);
 }
 function productImage(item){
  if(item.img||!item.href)return Promise.resolve(item);
  var href=absoluteUrl(item.href,location.href);
  if(!href)return Promise.resolve(item);
  try{if(new URL(href).origin!==location.origin)return Promise.resolve(item)}catch(e){return Promise.resolve(item)}
  if(IMAGE_CACHE[href]!==undefined){item.img=IMAGE_CACHE[href];return Promise.resolve(item)}
  return fetch(href,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(html){
   var doc=new DOMParser().parseFromString(html,'text/html');
   item.img=bestImage(doc,href)||'';IMAGE_CACHE[href]=item.img;return item;
  }).catch(function(){IMAGE_CACHE[href]='';return item});
 }
 /* the shop's live catalogue by address (it is on every page already): the products' small photos and cart ids */
 function samePath(u){try{return new URL(u,location.origin).pathname.replace(/\/+$/,'')}catch(e){return ''}}
 var CATALOGUE=null;
 function catalogue(){
  if(CATALOGUE)return CATALOGUE;
  var live=window.oklaLiveCatalog;
  return CATALOGUE=Promise.resolve(live&&live.ready).catch(function(){}).then(function(){
   var cat=window.OKLA_V86_CATALOG||{},by={};
   Object.keys(cat).forEach(function(k){var p=cat[k];if(p&&p.url)by[samePath(p.url)]=p});
   return by;
  });
 }
 /* the photo from the catalogue; only a product the shop no longer lists is read from its own page */
 function hydrateImage(item){
  return catalogue().then(function(by){
   var p=by[samePath(item.href)];
   if(p&&p.image){item.img=tclean(p.image);return item}
   return productImage(item);
  });
 }
 function hydrateImages(items){
  var pending=items.filter(function(item){return !item.img&&item.href});
  var cursor=0,workers=[];
  function work(){if(cursor>=pending.length)return Promise.resolve();return hydrateImage(pending[cursor++]).then(work)}
  for(var i=0;i<Math.min(3,pending.length);i++)workers.push(work());
  return Promise.all(workers).then(function(){return items});
 }
 function itemsList(items){
  var ul=el('ul','okla-ord-items');
  items.forEach(function(it){
   var li=el('li','okla-ord-item');
   var media;
   if(it.img){var im=el('img','okla-ord-thumb');im.src=it.img;im.alt=it.name||'';im.loading='lazy';im.decoding='async';im.width=56;im.height=56;im.onerror=function(){this.classList.add('okla-ord-thumb--ph');this.removeAttribute('src')};media=im;}
   else media=el('span','okla-ord-thumb okla-ord-thumb--ph');
   if(it.href){var mediaLink=el('a','okla-ord-item__thumb-link');mediaLink.href=it.href;mediaLink.setAttribute('aria-label','Otevřít produkt '+(it.name||''));mediaLink.appendChild(media);li.appendChild(mediaLink)}else li.appendChild(media);
   var info=el('div','okla-ord-item__info');
   var nameNode=el(it.href?'a':'span','okla-ord-item__name');nameNode.textContent=it.name||'Položka';if(it.href)nameNode.href=it.href;info.appendChild(nameNode);
   if(it.meta)info.appendChild(Object.assign(el('span','okla-ord-item__meta'),{textContent:it.meta}));
   li.appendChild(info);
   if(it.price)li.appendChild(Object.assign(el('strong','okla-ord-item__price'),{textContent:it.price}));
   ul.appendChild(li);
  });
  return ul;
 }
 /* another carrier's tracking page (Zásilkovna is read by okla_parcel_status.js); a branch or a help page is not one */
 function trackingLink(doc){
  var links=[].slice.call(doc.querySelectorAll('a[href*="tracking"],a[href*="sledov"],a[href*="dpd"],a[href*="ppl"]'));
  var a=links.find(function(x){return /^https:/i.test(x.href)&&x.host!==location.host&&/\d{8,}/.test(x.getAttribute('href'))});
  return a?a.href:'';
 }

 function repairEmailVerification(root){
  if(!root)return;
  var candidates=[].slice.call(root.querySelectorAll('a,button,[role="button"]'));
  var link=candidates.find(function(node){return /ov[eě][řr].{0,20}(?:sv[uů]j\s+)?e-?mail/.test(norm(node.textContent))});
  if(!link||link.dataset.oklaEmailVerification==='1')return;
  var personal=[].slice.call(document.querySelectorAll('.okla-acc-nav__link,a[href]')).find(function(a){return /moje osobni udaje|osobni udaje/.test(norm(a.textContent))});
  var attrs=['href','data-url','data-href','data-action','formaction'];
  var target='';
  attrs.some(function(name){
   var value=link.getAttribute(name)||'';
   if(value&&!/^\s*(?:#|javascript:|void\b)/i.test(value)){target=value;return true}
   return false;
  });
  if(!target&&personal)target=personal.getAttribute('href')||'';
  if(!target)target='/klient/';
  try{target=new URL(target,location.href).href}catch(e){target='/klient/'}
  link.dataset.oklaEmailVerification='1';
  link.classList.add('okla-email-verify-link');
  link.setAttribute('aria-label','Otevřít ověření e-mailu');
  if(link.tagName==='A')link.setAttribute('href',target);
  link.addEventListener('click',function(e){
   if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();e.stopImmediatePropagation();location.assign(target);
  },true);
 }

 /* "Koupit znovu": the order's products the shop still sells (the live catalogue has their cart ids), added through the
    shop's own cart action one after another, then the cart. Without any of them the button is not shown. */
 function csrf(){var i=document.querySelector('input[name="__csrf__"]');return i&&i.value||(window.shoptet&&shoptet.csrf&&shoptet.csrf.token)||''}
 function offerAgain(btn,items){
  catalogue().then(function(by){
   var buy=[];
   items.forEach(function(it){
    var p=it.href&&by[samePath(it.href)];if(!p||!p.live||!p.pid||!p.prc||p.available===false)return;
    var n=String(it.meta||'').match(/(\d+)\s*(?:ks|pcs|db|buc)/i);buy.push({pid:p.pid,prc:p.prc,n:n?Math.max(1,+n[1]):1});
   });
   if(!buy.length)return;
   btn.hidden=false;
   btn.addEventListener('click',function(){
    if(btn.disabled)return;btn.disabled=true;window.__oklaXsellAdding=true;
    var ok=0;
    buy.reduce(function(before,b){return before.then(function(){
     var f=new URLSearchParams();f.set('productId',b.pid);f.set('priceId',b.prc);f.set('amount',String(b.n));f.set('language','cs');
     var t=csrf();if(t)f.set('__csrf__',t);
     return fetch('/action/Cart/addCartItem/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json'},body:f.toString(),credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){if(j&&j.code===200)ok++}).catch(function(){});
    })},Promise.resolve()).then(function(){
     window.__oklaXsellAdding=false;btn.disabled=false;
     if(ok)location.href='/kosik/';else btn.textContent='Nepodařilo se přidat';
    });
   });
  });
 }

 function buildCard(item){
  var num=orderNumber(item), status=oklaParcel.order(rowStatus(item.row))||{step:null,label:'Objednávka',cancelled:false},
      date=dateIn(item.row.textContent), total=totalIn(item.row.textContent);

  var card=el('div','okla-ord-card');
  var head=el('div','okla-ord-head');
  var previews=el('div','okla-ord-head__thumbs');previews.setAttribute('aria-hidden','true');
  for(var ph=0;ph<4;ph++)previews.appendChild(el('span','okla-ord-head__thumb is-empty'));
  head.appendChild(previews);
  var line=el('div','okla-ord-head__line'),main=el('div','okla-ord-head__main');
  /* the status is the card's title and the button that opens the detail (a click anywhere on the card does the same) */
  var title=el('button','okla-ord-head__status');title.type='button';title.setAttribute('aria-expanded','false');
  title.textContent=status.label;
  main.appendChild(title);
  var meta=el('div','okla-ord-head__meta');
  [num,date,total].forEach(function(t){if(!t)return;if(meta.firstChild)meta.appendChild(document.createTextNode(' '));meta.appendChild(Object.assign(el('span'),{textContent:t}))});
  main.appendChild(meta);line.appendChild(main);
  var again=el('button','okla-ord-again');again.type='button';again.textContent='Koupit znovu';again.hidden=true;
  line.appendChild(again);head.appendChild(line);

  var body=el('div','okla-ord-body');
  card.appendChild(head);card.appendChild(body);

  var loaded=false;
  function paintPreviews(items){
   previews.innerHTML='';
   var pics=items.filter(function(it){return !!it.img}),rest=items.length-4;
   pics.slice(0,4).forEach(function(it,i){
    var box=el('span','okla-ord-head__thumb'),im=el('img');im.src=it.img;im.alt='';im.decoding='async';
    im.onerror=function(){this.remove()};box.appendChild(im);
    if(i===3&&rest>0){box.classList.add('has-more');box.appendChild(Object.assign(el('b'),{textContent:'+'+(rest+1)}))}
    previews.appendChild(box);
   });
   previews.hidden=!previews.children.length;
  }
  function fill(){
   if(loaded)return;loaded=true;
   var secS=el('div','okla-ord-sec');secS.appendChild(stepper(status));body.appendChild(secS);
   var secI=el('div','okla-ord-sec');
   secI.innerHTML='<div class="okla-ord-loading"><span class="okla-ord-spin"></span>Načítám položky…</div>';
   body.appendChild(secI);
   var secA=el('div','okla-ord-sec okla-ord-actions');
   var rk=el('a','okla-ord-btn okla-ord-btn--rk');rk.href='/reklamace/'+(num?('?order='+encodeURIComponent(num)+'&type=reklamace'):'?type=reklamace');rk.rel='nofollow';rk.innerHTML=CLAIM+'<span>Reklamovat zboží</span>';
   rk.addEventListener('click',function(e){e.preventDefault();confirmReklamace(num,rk.getAttribute('href'))});
   var invoiceDisabled=el('button','okla-ord-btn okla-ord-btn--invoice is-disabled');invoiceDisabled.type='button';invoiceDisabled.disabled=true;invoiceDisabled.title='Faktura zatím není k dispozici';invoiceDisabled.innerHTML=INVOICE+'<span>Faktura (PDF)</span>';
   secA.appendChild(invoiceDisabled);
   secA.appendChild(rk);
   body.appendChild(secA);
   fetch(item.href,{credentials:'same-origin'})
    .then(function(r){if(!r.ok)throw 0;return r.text()})
    .then(function(html){
     var doc=new DOMParser().parseFromString(html,'text/html');
     var items=parseItems(doc,item.href), parcel=oklaParcel.find(doc,num), track=parcel?oklaParcel.url(parcel):trackingLink(doc), invoice=invoiceLink(doc,item.href,html), details=detailsGrid(doc), shipping=shippingSummary(doc);
     if(parcel&&!status.cancelled)oklaParcel.read(parcel).then(function(p){
      /* the carrier knows where the parcel is; the order's own name stays when it is another order's parcel */
      if(p.state==='ok'&&(!p.order||p.order===num))status=p;
      else if(p.state==='error')status={step:null,label:status.label,cancelled:false,unread:true};
      else return;
      title.textContent=status.label;secS.replaceChildren(stepper(status));
     });
     return hydrateImages(items).then(function(items){return {items:items,track:track,invoice:invoice,details:details,shipping:shipping}});
    })
    .then(function(data){
     var items=data.items,track=data.track;
     secI.innerHTML='';
     paintPreviews(items);offerAgain(again,items);
     if(items.length)secI.appendChild(itemsList(items));
     else secI.innerHTML='<p class="okla-ord-note">Položky nelze zobrazit. <a href="'+item.href+'">Otevřít objednávku</a></p>';
     if(items.length){
      var claimUrl='/reklamace/?order='+encodeURIComponent(num)+'&type=reklamace&product='+encodeURIComponent(items[0].name||'');
      rk.setAttribute('href',claimUrl);
     }
     if(data.shipping)body.insertBefore(data.shipping,secA);
     if(data.details)body.insertBefore(data.details,secA);
     if(data.invoice){
      var invoice=el('a','okla-ord-btn okla-ord-btn--invoice');invoice.href=data.invoice;invoice.target='_blank';invoice.rel='noopener';invoice.innerHTML=INVOICE+'<span>Faktura (PDF)</span>';
      invoiceDisabled.replaceWith(invoice);
     }
     if(track){
      var t=el('a','okla-ord-btn okla-ord-btn--track');t.href=track;t.target='_blank';t.rel='noopener';
      t.innerHTML='Sledovat zásilku'+ARROW;secA.insertBefore(t,rk);
     }
    })
    .catch(function(){
     previews.hidden=true;
     secI.innerHTML='<p class="okla-ord-note">Detail se nepodařilo načíst. <a href="'+item.href+'">Otevřít objednávku</a></p>';
    });
  }
  function toggle(){
   var open=card.classList.toggle('is-open');
   title.setAttribute('aria-expanded',open?'true':'false');
   if(open)fill();
  }
  head.addEventListener('click',function(e){if(!e.target.closest('.okla-ord-again'))toggle()});
  /* Load product images before the card reaches the viewport. This keeps the
     collapsed row useful without fetching every historical order at once. */
  if('IntersectionObserver' in window){
   var io=new IntersectionObserver(function(entries){
    if(!entries.some(function(entry){return entry.isIntersecting}))return;
    io.disconnect();fill();
   },{rootMargin:'240px 0px'});
   io.observe(card);
  }else fill();
  return card;
 }

 function hideNativeOrderChrome(root,host,cards){
  host.classList.add('okla-ord-native-hidden');
  var selectors=['.pagination','.pagination-wrapper','.pagination-count','.pagination-loader','.paginator','.paging','[class*="pagination"]','[class*="paginator"]','[class*="paging"]'];
  [].slice.call(root.querySelectorAll(selectors.join(','))).forEach(function(node){if(!cards.contains(node))node.classList.add('okla-ord-native-hidden')});
  var parent=host.parentElement;if(!parent)return;
  var children=[].slice.call(parent.children),hasPagerCopy=children.some(function(node){return /str[aá]nka\s+z|polo[zž]ek\s+celkem/i.test(tclean(node.textContent))});
  if(!hasPagerCopy)return;
  children.forEach(function(node){
   if(node===host||node===cards||node.contains(cards))return;
   var text=tclean(node.textContent);
   if(/^\d+$/.test(text)||/str[aá]nka\s+z|polo[zž]ek\s+celkem/i.test(text))node.classList.add('okla-ord-native-hidden');
  });
 }

 function run(){
  var root=scope();if(!root)return false;
  repairEmailVerification(root);
  var orders=findOrders(root);if(!orders.length)return false;
  var first=orders[0].row;
  var host=first.closest('table')||first.closest('ul,ol,.orders,[class*="order-list"]')||first.parentNode;
  if(!host||!host.parentNode)return false;
  var cards=el('div','okla-ord-cards');
  host.parentNode.insertBefore(cards,host);
  hideNativeOrderChrome(root,host,cards);
  /* Hide a lingering caption/heading row that belonged to the native table. */
  orders.forEach(function(item){cards.appendChild(buildCard(item))});
  document.documentElement.classList.add('okla-ord-ready');
  return true;
 }
 function start(){
  repairEmailVerification(scope());
  setTimeout(function(){repairEmailVerification(scope())},500);
  setTimeout(function(){repairEmailVerification(scope())},1500);
  if(run())return;
  var tries=0;
  var mo=new MutationObserver(function(){if(run()||++tries>40)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect()},12000);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
 else start();
})();
