/* Okla V91: product detail behavior, native Shoptet cart state preserved.
   Real stock from schema.org Offer. Catalog from supplied CSV only.
   Shoptet native form, product/gallery links, rating and discussion retained. */
(function () {
 'use strict';
 if (window.__oklaV88) return;
 window.__oklaV88 = true;
 
 /* Every product is described from its own page (pageProduct): its name, brand, code and texts are always the ones
    set in Shoptet. */
 var NS='http://www.w3.org/2000/svg';
 var q=(s,root=document)=>root.querySelector(s);
 var qa=(s,root=document)=>Array.from(root.querySelectorAll(s));
 var el=(tag,cls,text)=>{var n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 function svgCart(cls){var x=document.createElementNS(NS,'svg');x.setAttribute('viewBox','0 0 24 24');x.setAttribute('aria-hidden','true');if(cls)x.classList.add(cls);var p=document.createElementNS(NS,'path');p.setAttribute('d','M3 4h2.5l2 10.6h10.1L21 7.5H6 M10 20h.01 M18 20h.01');x.appendChild(p);return x}
 function svgIcon(path){var s=document.createElementNS(NS,'svg');s.setAttribute('aria-hidden','true');s.setAttribute('viewBox','0 0 24 24');var p=document.createElementNS(NS,'path');p.setAttribute('d',path);s.appendChild(p);return s}
 function stockStatus(form,buy){
  // Schema.org offer is the canonical native stock signal, not the uploaded CSV.
  var link=q('link[itemprop="availability"]',form);
  var href=link&&link.getAttribute('href')||'';
  if(/OutOfStock|SoldOut|Discontinued/i.test(href))return false;
  if(/InStock|LimitedAvailability/i.test(href))return true;
  if(/PreOrder|BackOrder/i.test(href))return false;
  var msg=(q('.availability-label',buy)?.textContent||'').toLowerCase();
  if(/nedostupn|není skladem|vyprodán/.test(msg))return false;
  if(/skladem|k dispozici/.test(msg))return true;
  return null;
 }
 function brandModel(h1,brand){if(!brand)return;var name=h1.textContent;
  var patterns=[/LILYGO T Embed CC1101 ESP32 S3/i,/LILYGO T Deck Plus/i,/M5Stack Cardputer ADV/i,/Flipper Zero/i];
  var match=patterns.map(r=>name.match(r)).find(Boolean);if(!match)return;
  var start=match.index,span=el('span','ok86-model',match[0]);h1.textContent='';h1.append(document.createTextNode(name.slice(0,start)),span,document.createTextNode(name.slice(start+match[0].length)))
 }
 function configureAvailability(form,buy,btn){
  var available=stockStatus(form,buy),box=q('.availability-value',buy);
  if(box){box.classList.toggle('ok86-out',available===false);box.classList.toggle('ok86-in',available===true)}
  if(available===false){
    if(!btn.disabled){btn.disabled=true;btn.dataset.ok91DisabledByTheme='1'}
    btn.setAttribute('aria-disabled','true');btn.classList.add('ok86-disabled');
  }else if(available===true){
    if(btn.dataset.ok91DisabledByTheme==='1'){
      btn.disabled=false;delete btn.dataset.ok91DisabledByTheme;
      btn.removeAttribute('aria-disabled');btn.classList.remove('ok86-disabled');
    }
  }
  // Unknown native state: do not change Shoptet disabled/enabled state.
 }
 /* Native Shoptet buttons .increase and .decrease already handle min/max/step and accessibility.
    Do not duplicate them or their events. */
 function useNativeQuantity(buy){
  var quantity=q('.add-to-cart .quantity',buy);
  if(!quantity)return;
  quantity.classList.remove('ok86-stepper-ready');
  qa('.ok86-qty-step',quantity).forEach(n=>n.remove());
 }
 /* A product without parameters in Shoptet still gets its "Parametry" tab: the facts its own page states (code, category,
    brand, availability) and the shop's warranty, in Shoptet's own table markup. */
 function pageParams(p,detail){
  var rows=[],txt=n=>n?(n.textContent||'').replace(/\s+/g,' ').trim():'';
  var sku=txt(q('[itemprop="sku"], .p-code [data-micro="sku"], .p-code span:last-child',detail))||(p&&!/^URL:/.test(p.code||'')?p.code:'');
  var cat=breadcrumbCategory();
  var brand=(p&&p.brand)||'';var bm=q('[itemprop="manufacturer"] [itemprop="name"], meta[itemprop="brand"]',document);if(!brand&&bm)brand=bm.getAttribute('content')||txt(bm);
  if(/^(n\/a|-|–)$/i.test(brand))brand='';
  var stock=txt(q('.availability-value .availability-label, .availability-label',detail));
  if(brand)rows.push(['Výrobce',brand]);
  if(cat)rows.push(['Kategorie',cat.name,cat.href]);
  if(sku)rows.push(['Kód produktu',sku]);
  if(stock)rows.push(['Dostupnost',stock]);
  rows.push(['Záruka','24 měsíců']);
  if(rows.length<2)return null;
  var table=el('table','detail-parameters ok86-page-params'),tb=el('tbody');table.append(tb);
  rows.forEach(r=>{var tr=el('tr'),th=el('th'),lab=el('span','row-header-label',r[0]);lab.append(el('span','row-header-label-colon',':'));th.append(lab);var td=el('td');
   if(r[2]){var l=el('a','',r[1]);l.href=r[2];td.append(l)}else td.textContent=r[1];tr.append(th,td);tb.append(tr)});
  return table;
 }
 function paramsTab(p,detail){var tabs=q('ul.p-detail-tabs',document);var content=q('#tab-content');var native=q('#description table.detail-parameters');if(!native&&tabs&&content&&!q('#ok86-parameters'))native=pageParams(p,detail);if(!tabs||!content||!native||q('#ok86-parameters'))return;
  var li=el('li','shp-tab ok86-parameters-tab');li.setAttribute('role','none');
  var a=el('a','shp-tab-link','Parametry');a.href='#ok86-parameters';a.setAttribute('role','tab');a.setAttribute('aria-selected','false');li.append(a);
  var disc=q('li[data-testid="tabDiscussion"]',tabs);if(disc)tabs.insertBefore(li,disc);else tabs.append(li);
  var panel=el('div','tab-pane fade');panel.id='ok86-parameters';panel.setAttribute('role','tabpanel');
  var ext=native.closest('.extended-description');var heading=ext&&ext.querySelector('h3');if(heading)heading.remove();
  panel.append(el('h2','ok86-params-title','Parametry'),native);if(ext&&!ext.children.length)ext.remove();content.append(panel);
  a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();qa('li.shp-tab',tabs).forEach(n=>n.classList.remove('active'));li.classList.add('active');qa('.tab-pane',content).forEach(n=>n.classList.remove('active','in'));panel.classList.add('active','in');history.replaceState(history.state,'','#ok86-parameters')});
  qa('a.shp-tab-link',tabs).filter(n=>n!==a).forEach(native=>native.addEventListener('click',()=>{li.classList.remove('active');panel.classList.remove('active','in')},false));
 }
 /* Right column under the buy row: the shop's four benefits. Their text and links are Shoptet's own "Konkurenční výhody"
    banners (Vzhled a obsah > Bannery > Konkurenční výhody, shown on Stránka produktu), which Shoptet prints under the
    product. Here they only move under the buy row as a two-column list with a solid pictogram in our blue
    (okla_detail_alza.css); the banner's longer line stays as the link's tooltip. The pictogram follows the link's target. */
 var BENEFIT_ICON={'/reklamacni-rad/':'shield','/doprava-a-platba/':'truck','/vraceni-zbozi-a-odstoupeni/':'return','/kontakt/':'mail'};
 function buyBenefits(buy){if(q('.ok86-benefits',buy))return;
  var nat=q('.benefitBanner.position--benefitProduct');if(!nat)return;
  var list=el('ul','ok86-benefits ok86-benefits--solid');list.setAttribute('aria-label','Informace k nákupu');
  qa('.benefitBanner__item',nat).forEach(item=>{var a=q('a.benefitBanner__link',item);var t=a&&q('.benefitBanner__title',a);if(!t)return;
   var data=q('.benefitBanner__data',a),more=data?data.textContent.replace(/\s+/g,' ').trim():'';
   var li=el('li');li.insertAdjacentHTML('afterbegin',(window.oklaPicto&&window.oklaPicto(BENEFIT_ICON[a.getAttribute('href')]||'shield','ok86-benefit__icon'))||'');
   a.textContent=t.textContent.trim();if(more)a.title=more;li.append(a);list.append(li)});
  if(!list.children.length)return;
  var anchor=q('.add-to-cart',buy)||q('.p-final-price-wrapper',buy);
  if(anchor){anchor.after(list);nat.remove()}
 }
 function knownUrl(p){return p.url||null}
 /* Buy-box links that work on this shop: print (window.print) and ask (native question page), share and rating are native Shoptet. */
 function wireBuyLinks(buy){
  var pr=q('.link-icon.print',buy);if(pr)pr.addEventListener('click',function(e){e.preventDefault();window.print()});
 }
/* Shoptet's dialog first shows an empty default-size box, collapses it while the form loads and then pops it in.
   Our dialogs stay hidden until the form is in place, then fade and rise in; closing fades out. */
/* The two forms are fetched in the background once the page is idle; Shoptet's dialog then gets them from memory
   (a jQuery transport answers its request), so it opens at once with all of Shoptet's own behaviour. */
var formCache={};
function prefetchForms(urls){
 var $=window.jQuery;if(!$||prefetchForms.done)return;prefetchForms.done=1;
 $.ajaxTransport('+*',function(o){
  var u=String(o.url||'').replace(/^https?:\/\/[^/]+/,'').split('#')[0];
  if((o.type||'GET').toUpperCase()!=='GET'||typeof formCache[u]!=='string')return;
  return {send:function(h,done){done(200,'success',{text:formCache[u]},'Content-Type: text/html; charset=utf-8')},abort:function(){}};
 });
 var go=function(){urls.forEach(function(u){if(!u||formCache[u]!==undefined)return;formCache[u]=null;
  fetch(u,{credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(r){return r.ok?r.text():null}).then(function(t){if(t&&/<form/i.test(t))formCache[u]=t;else delete formCache[u]}).catch(function(){delete formCache[u]})})};
 if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:2500});else setTimeout(go,1200);
}
function formModalSmooth(){
 var H=document.documentElement,$=window.jQuery,t;
 H.classList.remove('okla-fm-in','okla-fm-out');H.classList.add('okla-fm','okla-fm-wait');
 function show(){clearTimeout(t);if(!H.classList.contains('okla-fm-wait'))return;H.classList.remove('okla-fm-wait');H.classList.add('okla-fm-in')}
 t=setTimeout(show,3000);
 /* no opening/closing animation of Shoptet's box for these dialogs */
 var S=$&&$.colorbox&&$.colorbox.settings;if(S&&!formModalSmooth.saved){formModalSmooth.saved={speed:S.speed,transition:S.transition,fadeOut:S.fadeOut};S.speed=0;S.transition='none';S.fadeOut=0}
 if(!$||formModalSmooth.bound)return;formModalSmooth.bound=1;
 $(document).on('cbox_complete',function(){requestAnimationFrame(function(){requestAnimationFrame(show)})})
  .on('cbox_cleanup',function(){if(H.classList.contains('okla-fm'))H.classList.add('okla-fm-out')})
  .on('cbox_closed',function(){clearTimeout(t);H.classList.remove('okla-fm','okla-fm-wait','okla-fm-in','okla-fm-out');var S=$.colorbox&&$.colorbox.settings,o=formModalSmooth.saved;if(S&&o){S.speed=o.speed;S.transition=o.transition;S.fadeOut=o.fadeOut;formModalSmooth.saved=null}});
}
function productActions(buy,micro){
 if(!buy||!micro||q('.okla-product-compact-actions',buy))return;
 var nativeWrap=q('.social-buttons-wrapper',buy),nativeLinks=nativeWrap&&q('.link-icons',nativeWrap);
 var chat=nativeLinks&&q('.link-icon.chat',nativeLinks),watch=nativeLinks&&q('.link-icon.watchdog',nativeLinks);
 var row=el('div','okla-product-compact-actions');row.setAttribute('aria-label','Akce produktu');
 [[chat,'ask','ZEPTAT SE'],[watch,'watch','HLÍDAT']].forEach(function(x){
  var a=x[0];if(!a)return;a.className='okla-product-action okla-product-action--'+x[1];
  var label=q('span',a);if(label)label.textContent=x[2];else a.append(el('span',null,x[2]));
  a.insertBefore(el('span','okla-product-action__icon'),a.firstChild);row.append(a);
  /* open Shoptet's own dialog (validation, sending, watchdog state) instead of its bare page */
  a.addEventListener('click',function(e){
   if(!(window.shoptet&&shoptet.modal&&window.jQuery))return;
   e.preventDefault();formModalSmooth();var h=document.createElement('a');h.className='link-icon '+(x[1]==='ask'?'chat':'watchdog');
   h.href=a.getAttribute('href');h.hidden=true;document.body.appendChild(h);h.click();setTimeout(function(){h.remove()},0);
  });
 });
 if(nativeWrap)nativeWrap.remove();micro.replaceChildren();micro.after(row);
 prefetchForms([].map.call(row.querySelectorAll('a[href]'),function(x){return x.getAttribute('href')}));
}
 /* Switches the review panel in place without scrolling. Native Shoptet tab
    handlers remain attached to their original links and panels. */
 function showTabPanel(name){
  var review=q('.ok97-review-block'),content=q('#tab-content');
  if(!review||!content)return;
  content.style.removeProperty('display');
  if(name==='review'){
   qa('.tab-pane',content).forEach(panel=>panel.classList.remove('active','in'));
   review.classList.add('active','in');
  }else review.classList.remove('active','in');
 }
 /* Alza-style tabs: retain native Shoptet tab links, markup and event handlers. */
 function formatTabs(){
  var tabs=q('ul.p-detail-tabs');
  if(!tabs||tabs.dataset.ok97Formatted==='1')return;
  var links=qa('a.shp-tab-link',tabs);
  var desc=links.find(a=>(a.getAttribute('href')||'').includes('description'))||links[0];
  var params=q('li.ok86-parameters-tab',tabs),discussion=q('li[data-testid="tabDiscussion"]',tabs);
  if(!desc)return;
  var homeLi=desc.closest('li');
  if(!homeLi)return;
  /* Only real sections get navigable tabs; unsupported tabs are not fabricated. */
  var review=q('.ok97-review-block');
  if(review&&!q('li.ok97-review-tab',tabs)){
   var reviewLi=el('li','shp-tab ok97-review-tab'),reviewLink=el('a','shp-tab-link ok97-anchor-tab','Hodnocení');
   reviewLink.href='#ok97-review-block';
   reviewLink.setAttribute('role','tab');reviewLink.setAttribute('aria-selected','false');
   reviewLi.append(reviewLink);
   homeLi.after(reviewLi);
   /* Panels switch in place: the click is prevented, so the page never jumps to the anchor. */
   reviewLink.addEventListener('click',function(e){
    e.preventDefault();
    qa('li.shp-tab',tabs).forEach(li=>li.classList.remove('active'));
    reviewLi.classList.add('active');
    reviewLink.setAttribute('aria-selected','true');
    showTabPanel('review');
    history.replaceState(history.state,'','#ok97-review-block');
   });
   qa('a.shp-tab-link',tabs).filter(a=>a!==reviewLink).forEach(a=>a.addEventListener('click',function(){
    reviewLi.classList.remove('active');
    reviewLink.setAttribute('aria-selected','false');
    showTabPanel('content');
   }));
  }
  var reviewTab=q('li.ok97-review-tab',tabs);
  if(params)(reviewTab||homeLi).after(params);
  if(discussion)(params||reviewTab||homeLi).after(discussion);
  /* Keep Shoptet native click listeners, aria roles, and anchor; replace only visual text. */
  /* Text glyph avoids oversized inline SVG inherited from legacy Shoptet CSS. */
  var home=el('span','ok99-tab-house','⌂');home.setAttribute('aria-hidden','true');
  desc.replaceChildren(home);
  desc.setAttribute('aria-label','Popis');desc.setAttribute('title','Popis');
  tabs.dataset.ok97Formatted='1';
 }
 /* Display only a real Shoptet native price; do not overwrite variant prices or add fabricated discounts. */
 /* the whole amount Shoptet shows, rounded to the nearest whole crown like every price on the shop
    (as Shoptet rounds CZK: 0 decimal places): "889 Kč" -> "889,-", a customer discount's "369,55 Kč" -> "370,-" (it used to be cut to "55,-") */
 function formattedPrice(raw){
  var match=String(raw||'').replace(/[  ]/g,' ').match(/(\d{1,3}(?:\s\d{3})*|\d+)(?:[.,](\d{1,2}))?\s*Kč/i);
  if(!match)return null;
  var num=Math.round(Number(match[1].replace(/\s/g,'')+'.'+(match[2]||'0')));
  return Number.isFinite(num)&&num>=0?num.toLocaleString('cs-CZ')+',-':null;
 }
 function formatDetailPrice(buy){
  /* Shoptet wraps the amount in .price-final-holder; the holder is the text node to reformat. */
  var holder=q('.p-final-price-wrapper .price-final .price-final-holder',buy)||q('.p-final-price-wrapper .price-final',buy);
  if(!holder||holder.children.length)return;
  var price=formattedPrice(holder.textContent);
  if(price&&holder.textContent.trim()!==price)holder.textContent=price;
 }
 function ratingData(detail){
  var wrap=q('.p-detail-info .stars-wrapper',detail),label=wrap?(q('.stars-label',wrap)?.textContent||''):'';
  var scoreMatch=label.replace(',','.').match(/([0-5](?:\.[0-9]+)?)\s*(?:\/\s*5|z\s*5)/i);
  var score=scoreMatch?Math.max(0,Math.min(5,Number(scoreMatch[1]))):null;
  var countNode=(wrap&&q('[data-micro-rating-count]',wrap))||q('[itemprop="ratingCount"]',detail);
  var count=Number(countNode?.getAttribute('data-micro-rating-count')||countNode?.getAttribute('content'))||0;
  if(!count){var countMatch=label.match(/(\d+)\s*(?:hodnocení|recenz)/i);if(countMatch)count=Number(countMatch[1])}
  /* the label shows only the count ("1 hodnocení"); the average is in the page's structured data */
  if(score===null&&count){
   var valueNode=q('[itemprop="ratingValue"]',detail)||q('[data-micro-rating-value]',detail);
   var v=Number(String(valueNode?.getAttribute('content')||valueNode?.getAttribute('data-micro-rating-value')||'').replace(',','.'));
   if(v>0)score=Math.max(0,Math.min(5,v));
  }
  return {wrap:wrap,label:label.trim(),score:score,count:count};
 }
 function reviewStars(score){
  var stars=el('div','ok97-review-stars');
  stars.setAttribute('aria-label',score===null?'Produkt zatím nemá hodnocení':'Průměrné hodnocení '+score.toLocaleString('cs-CZ')+' z 5');
  for(var i=1;i<=5;i++){
   var filled=score!==null&&i<=Math.round(score),star=document.createElementNS(NS,'svg');
   star.classList.add('ok99-star');if(filled)star.classList.add('is-filled');
   star.setAttribute('viewBox','0 0 24 24');star.setAttribute('aria-hidden','true');star.setAttribute('data-okla-nogrid','');
   var path=document.createElementNS(NS,'path');path.setAttribute('d','M12 2.7 14.86 8.5l6.4.93-4.63 4.51 1.09 6.37L12 17.3l-5.72 3.01 1.09-6.37-4.63-4.51 6.4-.93L12 2.7Z');
   star.append(path);stars.append(star);
  }
  return stars;
 }
 /* Dedicated review tab. It uses the real Shoptet rating trigger and keeps
    every native form/action intact; only presentation and placement change. */
 /* links to Shoptet's rating tab ("Podrobnosti hodnocení" under the title) open our "Hodnocení" */
 document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest&&e.target.closest('a[href$="#ratingTab"]');if(!a)return;
  var tab=q('ul.p-detail-tabs a[href="#ok97-review-block"]'),head=qa('.okla-ptab-head').find(h=>h.getAttribute('aria-controls')==='ok97-review-block');
  var target=q('#ok97-review-block');if(!target)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(head&&head.offsetParent){if(head.getAttribute('aria-expanded')!=='true')head.click();head.scrollIntoView({block:'start',behavior:'smooth'})}
  else if(tab){tab.click();(q('.shp-tabs-wrapper')||target).scrollIntoView({block:'start',behavior:'smooth'})}
 },true);
 /* one review in the Alza layout: date under the name, stars on their own row, and lines starting with + / −
    shown as green pros and red cons next to each other; the rest of the text stays a paragraph */
 function alzaReview(v){
  if(v.dataset.oklaAlza)return;v.dataset.oklaAlza='1';
  var sum=q('.vote-summary',v),time=q('.vote-time',v),stars=q('.vote-rating .stars',v),name=q('.vote-name',v);
  if(sum&&time&&name){var t=el('span','ok97-vote-date','Hodnoceno '+time.textContent.trim().replace(/\.(?=\d)/g,'. '));name.after(t)}
  if(stars){var row=el('div','ok97-vote-stars');row.append(stars);var hdr=q('.vote-header',v);if(hdr)hdr.after(row)}
  var body=q('.vote-content',v);if(!body)return;
  var tmp=document.createElement('div');tmp.innerHTML=body.innerHTML.replace(/<br\s*\/?>/gi,'\n');
  var all=(tmp.textContent||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
  /* a line that is only "+" or "−" (an empty pro / con) says nothing: leave it out */
  var lines=all.filter(function(l){return !/^[+＋\-−–.\s]+$/.test(l)});
  if(!lines.length){body.remove();return}
  var pros=[],cons=[],rest=[];
  lines.forEach(function(l){var m=l.match(/^([+＋]|[-−–])\s*(.+)$/);if(m){(/[+＋]/.test(m[1])?pros:cons).push(m[2])}else rest.push(l)});
  if(!pros.length&&!cons.length){if(lines.length!==all.length)body.textContent=rest.join(' ');return}
  body.replaceChildren();
  if(rest.length)body.append(el('p','ok97-vote-text',rest.join(' ')));
  var grid=el('div','ok97-vote-pc');
  [['pros',pros],['cons',cons]].forEach(function(g){if(!g[1].length)return;var ul=el('ul','ok97-vote-'+g[0]);g[1].forEach(function(x){ul.append(el('li',null,x))});grid.append(ul)});
  body.append(grid);
 }
 var REVIEW_ICONS={
  pen:['M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Z','M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z'],
  thumb:['M2 10h3.6v11H2Z','M7.6 21h9.1c.95 0 1.77-.67 1.96-1.6l1.6-7.8A2 2 0 0 0 18.3 9.2h-5.1l.86-4.06A1.85 1.85 0 0 0 11 4.05L7.6 9.4Z'],
  chat:['M4.5 3.5h15a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-4.6 3.6c-.5.4-1.2.04-1.2-.6v-3h.3A2.5 2.5 0 0 1 2 15V6a2.5 2.5 0 0 1 2.5-2.5Z'],
  cal:['M7 2.5a1 1 0 0 1 2 0V4h6V2.5a1 1 0 1 1 2 0V4h1.5A2.5 2.5 0 0 1 21 6.5v12a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-12A2.5 2.5 0 0 1 5.5 4H7V2.5ZM5 9.5v9c0 .28.22.5.5.5h13a.5.5 0 0 0 .5-.5v-9H5Z'],
  shield:['M12 2.2 4.2 5.1v5.8c0 4.9 3.3 9.3 7.8 10.9 4.5-1.6 7.8-6 7.8-10.9V5.1L12 2.2Zm-1.15 13.4-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z'],
  star:['M12 2.7 14.86 8.5l6.4.93-4.63 4.51 1.09 6.37L12 17.3l-5.72 3.01 1.09-6.37-4.63-4.51 6.4-.93L12 2.7Z']
 };
 function reviewIcon(name){
  var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('data-okla-nogrid','');
  s.classList.add('ok97-ri','ok97-ri--'+name);
  REVIEW_ICONS[name].forEach(function(d){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill-rule','evenodd');s.append(p)});
  return s;
 }
 function reviewStats(summary,data,votes){
  var tally={},total=0;
  qa('.rate-list',summary).forEach(function(r){var k=Number(q('.rate-count',r)?.dataset.n)||0;tally[r.getAttribute('data-score')]=k;total+=k});
  var written=votes?qa('.vote-wrap',votes).length:0,latest=null;
  if(votes)qa('.vote-time',votes).forEach(function(t){var m=t.textContent.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);if(m){var d=new Date(+m[3],m[2]-1,+m[1]);if(!latest||d>latest)latest=d}});
  var items=[];
  if(total)items.push(['thumb',Math.round(((tally[5]||0)+(tally[4]||0))/total*100)+' %','hodnocení 4 a 5 hvězdiček']);
  items.push(['chat',String(written),written===1?'slovní recenze':written>1&&written<5?'slovní recenze':'slovních recenzí']);
  if(latest)items.push(['cal',latest.getDate()+'. '+(latest.getMonth()+1)+'. '+latest.getFullYear(),'poslední hodnocení']);
  items.push(['shield','24 měsíců','záruka na produkt']);
  items.push(['star',String(data.count),'hodnocení celkem']);
  var box=el('div','ok97-review-stats');
  items.slice(0,4).forEach(function(it){var st=el('div','ok97-review-stat ok97-review-stat--'+it[0]);st.append(reviewIcon(it[0]),el('strong',null,it[1]),el('span',null,it[2]));box.append(st)});
  summary.append(box);summary.classList.add('has-stats');
 }
 function reviewSection(detail){
  if(q('.ok97-review-block'))return;
  var content=q('#tab-content'),data=ratingData(detail);
  if(!content||!data.wrap)return;
  var section=el('div','tab-pane fade ok97-review-block');
  section.id='ok97-review-block';
  section.setAttribute('role','tabpanel');
  section.setAttribute('aria-label','Hodnocení produktu');
  section.append(el('h2','ok97-review-title','Hodnocení zákazníků'));
  var summary=el('div','ok97-review-summary'),scoreBox=el('div','ok97-review-score');
  scoreBox.append(el('strong',data.score===null?'is-empty':null,data.score===null?'Bez hodnocení':data.score.toLocaleString('cs-CZ',{minimumFractionDigits:1,maximumFractionDigits:1})),reviewStars(data.score));
  var cnt=el('span','ok97-review-count'),n=data.count;
  if(n)cnt.append(n===1?'Hodnotil ':n<5?'Hodnotili ':'Hodnotilo ',el('b',null,n+' '+(n===1?'zákazník':n<5?'zákazníci':'zákazníků')));
  else cnt.textContent='Produkt zatím nikdo nehodnotil';
  scoreBox.append(cnt);
  /* Alza: the "Napsat recenzi" button sits under the average, in the same column */
  var action=el('div','ok97-review-action');
  var nativeReview=q('button.js-ratingDialogTrigger',data.wrap)||qa('a[href]',detail).find(a=>/napsat (recenzi|hodnocení)|přidat hodnocení/i.test(a.textContent||'')&&!a.getAttribute('href')?.startsWith('javascript:'));
  if(nativeReview){
   nativeReview.classList.add('ok97-write-review');nativeReview.textContent='Napsat recenzi';
   nativeReview.prepend(reviewIcon('pen'));action.append(nativeReview);
  }
  /* written reviews: Shoptet's own form (#rate-form, name, e-mail, review, stars) opens under the summary with
     "Napsat recenzi"; it is the native form, so Shoptet's validation, consent and sending stay as they are */
  var rateForm=q('#rate-form');
  var formBox=null;
  if(rateForm&&!nativeReview){
   formBox=el('div','ok97-review-form');formBox.id='ok97-review-form';formBox.hidden=true;
   formBox.append(el('h3','ok97-review-form__title','Napsat recenzi'));
   formBox.append(el('p','ok97-review-form__note','Recenzi zveřejníme po kontrole. E-mail se nezobrazuje.'));
   rateForm.classList.remove('js-hidden');rateForm.removeAttribute('hidden');formBox.append(rateForm);
   var writeBtn=el('button','btn btn--link ok97-write-review');writeBtn.type='button';
   writeBtn.setAttribute('aria-expanded','false');writeBtn.setAttribute('aria-controls','ok97-review-form');
   writeBtn.append(reviewIcon('pen'),document.createTextNode('Napsat recenzi'));
   writeBtn.addEventListener('click',function(){
    formBox.hidden=!formBox.hidden;writeBtn.setAttribute('aria-expanded',formBox.hidden?'false':'true');
    if(!formBox.hidden){formBox.scrollIntoView({block:'start',behavior:'smooth'});setTimeout(function(){var f=q('input[name="fullName"]',formBox);if(f)f.focus({preventScroll:true})},350)}
   });
   action.append(writeBtn);
  }
  /* already rated from this device: Shoptet sends no form, so say thanks instead of an empty box */
  if(!rateForm&&!nativeReview&&/již jste hlasovali/i.test(q('#ratingTab .stars-label')?.textContent||'')){
   action.replaceChildren(el('span','ok97-review-thanks','Děkujeme, tento produkt jste už ohodnotili. Recenze se zobrazí po kontrole.'));
  }
  if(action.childNodes.length)scoreBox.append(action);
  /* the per-score bars (Shoptet's #ratingWrapper .votes) between the average and the call to action, as on Alza */
  var bars=q('#ratingTab .votes');
  if(bars&&data.count){
   qa('.rate-list',bars).forEach(function(r){var c=q('.rate-count',r);if(!c)return;var k=parseInt(c.textContent,10)||0;c.dataset.n=k;c.textContent=k+' ×';r.append(c)});
   var barsBox=el('div','ok97-review-bars');barsBox.append(bars);summary.append(scoreBox,barsBox);summary.classList.add('has-bars');
  }
  else summary.append(scoreBox);
  /* no rating yet: an invitation balances the empty right side instead of a lone column */
  if(!data.count){var inv=el('div','ok97-review-invite');inv.append(el('strong',null,'Zatím tu nejsou žádné recenze'),el('span',null,'Máte s produktem zkušenost? Napište první recenzi a pomozte ostatním zákazníkům s výběrem.'));summary.append(inv)}
  section.append(summary);
  if(formBox){
   section.append(formBox);
   var ta=q('textarea[name="description"]',formBox);
   if(ta&&!ta.placeholder)ta.placeholder='Jak jste s produktem spokojeni? Výhody můžete psát na řádky začínající +, nevýhody na řádky začínající −.';
  }
  /* written reviews (Shoptet "Pokročilé hodnocení s diskusí"): Shoptet's list moves here; its own rating tab
     (summary + list) is hidden so the product has a single "Hodnocení" */
  var nativeVotes=q('#ratingsList')||q('.votes-wrap',document)||q('.product-ratings',detail)||q('[data-testid="productRating"]',detail);
  var nativeTab=q('#ratingTab');
  if(nativeVotes&&nativeVotes.querySelector('.vote-wrap')){nativeVotes.classList.add('ok97-native-reviews');section.append(nativeVotes);qa('.vote-wrap',nativeVotes).forEach(alzaReview)}
  else nativeVotes=null;
  if(data.count)reviewStats(summary,data,nativeVotes);
  if(nativeTab){nativeTab.classList.add('okla-ptab-hidden');var nl=q('ul.p-detail-tabs a[href$="#ratingTab"]');if(nl&&nl.closest('li'))nl.closest('li').classList.add('okla-ptab-hidden')}
  else section.append(el('div','ok97-review-empty',data.count?'Zatím tu nejsou žádné slovní recenze. Napište první.':'Buďte první, kdo tento produkt ohodnotí.'));
  content.append(section);
 }
 /* A card may be actionable only after its own live Shoptet stock has been confirmed. */
 function shoptetAvailability(doc){
  var node=doc.querySelector('link[itemprop="availability"],meta[itemprop="availability"]');
  var v=node?.getAttribute('href')||node?.getAttribute('content')||'';
  if(/OutOfStock|SoldOut|Discontinued|BackOrder|PreOrder/i.test(v))return false;
  if(/InStock|LimitedAvailability/i.test(v))return true;
  var txt=doc.querySelector('.availability-label,.availability-value')?.textContent||'';
  if(/nedostupn|není skladem|vyprodán/i.test(txt))return false;
  if(/skladem|k dispozici/i.test(txt))return true;
  return null;
 }
 function liveCardState(r,card,btn){
  if(!r.url)return;
  var path;try{path=new URL(r.url,location.origin).pathname}catch(e){return}
  fetch(path,{credentials:'same-origin',headers:{'Accept':'text/html'}}).then(resp=>{
   if(!resp.ok||!resp.headers.get('content-type')?.includes('text/html'))throw new Error('invalid product response');
   return resp.text();
  }).then(html=>{
   var doc=new DOMParser().parseFromString(html,'text/html');
   /* Product code and availability must agree with the native product page. */
   var sku=doc.querySelector('[itemprop="sku"]')?.getAttribute('content')||
     doc.querySelector('.p-code')?.textContent?.replace(/^\s*Kód\s*:\s*/i,'').trim();
   if(!sku||sku!==r.code)return;
   var stock=shoptetAvailability(doc);
   var nativePrice=doc.querySelector('.p-final-price-wrapper .price-final strong,.p-final-price-wrapper .price-final')?.textContent;
   var priceText=formattedPrice(nativePrice);
   if(priceText){var span=q('.price-final strong',card);if(span)span.textContent=priceText}
   var nativeAvailability=doc.querySelector('.availability-value');var slot=q('.availability',card);if(nativeAvailability&&slot)slot.innerHTML=nativeAvailability.innerHTML;
   if(stock===false){btn.disabled=true;btn.classList.add('ok97-unavailable');btn.setAttribute('aria-disabled','true');return}
   if(stock===true&&window.shoptet?.cartShared?.addToCart){
    btn.disabled=false;btn.classList.remove('ok97-unavailable');btn.removeAttribute('aria-disabled');
    btn.onclick=function(){
      if(btn.disabled)return;
      window.shoptet.cartShared.addToCart({productCode:r.code,amount:1});
    };
   }
  }).catch(()=>{ /* Unknown stock: leave button disabled; never invent stock. */ });
 }
 function categoryHref(cat){
  var crumbs=qa('.breadcrumbs a[href]');var match=crumbs.find(a=>a.textContent.trim()===cat);
  return match?.getAttribute('href')||null;
 }
 /* Homepage card anatomy (decorative stars, availability, short text, code) so the product slider matches it 1:1. */
 function cardCartIcon(){var s=document.createElementNS(NS,'svg');s.classList.add('ok89-cart');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
 s.setAttribute('data-okla-nogrid','');[['path',{d:'M1.75 3.6c0-.55.45-1 1-1h1.9c.78 0 1.45.54 1.62 1.3l.28 1.3h14.08c.98 0 1.7.93 1.45 1.88l-1.66 6.35a2.3 2.3 0 0 1-2.22 1.72H8.38l.27 1.25h9.6a1 1 0 1 1 0 2H7.85c-.47 0-.88-.33-.98-.79L4.4 4.6H2.75c-.55 0-1-.45-1-1Z'}],['circle',{cx:'9.1',cy:'20.2',r:'1.75'}],['circle',{cx:'17.4',cy:'20.2',r:'1.75'}]].forEach(function(d){var n=document.createElementNS(NS,d[0]);for(var k in d[1])n.setAttribute(k,d[1][k]);n.style.setProperty('fill','currentColor','important');n.style.setProperty('stroke','none','important');s.appendChild(n)});return s}
 function cardRatings(){var wrap=el('div','ratings-wrapper');var group=el('span','ok89-decor-stars');group.title='Dekorativní hvězdy, nejde o zákaznické hodnocení';group.setAttribute('aria-hidden','true');
  for(var i=0;i<5;i++){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');var p=document.createElementNS(NS,'path');p.setAttribute('d','M12 2l3.09 6.26L22 9.27l-5 4.88 1.18 6.9L12 17.8l-6.18 3.25L7 14.15 2 9.27l6.91-1.01L12 2z');s.appendChild(p);group.appendChild(s)}
  wrap.append(group,el('div','stars-placeholder','Bez hodnocení'));return wrap}
 /* Breadcrumb category of the product (name + link). */
 function breadcrumbCategory(){
  var links=qa('.breadcrumbs a[href], #navigation-breadcrumbs a[href], .navigation-breadcrumbs a[href]').filter(a=>{var h=a.getAttribute('href')||'';return h&&h!=='/'&&!/^#/.test(h)&&!/^https?:\/\/[^/]+\/?$/.test(h)});
  var last=links[links.length-1];
  return last?{name:(last.textContent||'').replace(/\s+/g,' ').trim(),href:new URL(last.getAttribute('href'),location.origin).pathname}:null;
 }
 /* The product as its own page states it. */
 function pageProduct(sku,detail){
  var h1=q('h1',detail),cat=breadcrumbCategory();
  var brand='';
  var info=q('.p-detail-info',detail);
  if(info){var m=(info.textContent||'').match(/Značka:\s*([^\n|]+)/i);if(m)brand=m[1].trim()}
  if(/^(n\/a|-|–)$/i.test(brand))brand='';
  var name=h1?(h1.textContent||'').replace(/\s+/g,' ').trim():'';
  return {fromPage:true,code:sku,name:name,brand:brand,parameters:{},defaultCategory:cat?cat.name:'',categoryHref:cat?cat.href:'',url:location.pathname,imageDesc:name};
 }
 /* "Mohlo by vás zajímat": real product cards from the shop (the product's category first, then the homepage
    sections), so links, images, prices, stock and the cart button are always current. Cached per category for
    10 minutes. Nothing is shown when the shop cannot be read (never stale catalogue products). */
 function liveCards(path){
  var key='okla-related:'+path,cached=null;
  try{cached=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){}
  if(cached&&cached.t>Date.now()-600000)return Promise.resolve(cached.cards);
  return fetch(path,{credentials:'same-origin'}).then(r=>r.ok?r.text():'').then(function(html){
   var doc=new DOMParser().parseFromString(html,'text/html');
   var cards=qa('.products .product',doc).filter(c=>q('a.name, a.image',c)&&!c.closest('.products-inline,#productsTop')).map(c=>{
    var a=q('a.name',c)||q('a.image',c);return {url:new URL(a.getAttribute('href'),location.origin).pathname,html:c.outerHTML};
   });
   try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),cards:cards}))}catch(e){}
   return cards;
  }).catch(()=>[]);
 }
 function relatedCarousel(p,detail){
  /* no product carousels on the site any more (the owner's wish, 2026-12) */
  return;
 }
 function init(){
  var detail=q('#content .p-detail'),form=q('#product-detail-form',detail||document),top=q('.row.product-top',detail||document)||q('.row.product-top',document),sku=q('[itemprop="sku"]',form||document)?.getAttribute('content')||q('.p-code>span:last-child',detail||document)?.textContent?.trim();
  if(!detail||!form||!top||!sku)return;
  if(detail.dataset.ok89Complete==='1')return;
  /* a product the shop does not sell now ("Viditelný, nelze objednat" / Připravujeme): Shoptet sends no cart button, and
     without one the page was never put together (an empty phone page). It gets the cart button's place with a greyed-out
     button saying "Připravujeme" that cannot be pressed. */
  (function(){var w=q(':scope > .p-info-wrapper',top);if(!w||q('.add-to-cart-button',w))return;
   var box=document.createElement('div');box.className='add-to-cart okla-soon';
   var sb=document.createElement('button');sb.type='button';sb.disabled=true;sb.setAttribute('aria-disabled','true');sb.className='btn btn-lg btn-conversion add-to-cart-button okla-soon-btn';
   var sp=document.createElement('span');sp.textContent='Připravujeme';sb.appendChild(sp);box.appendChild(sb);
   var pr=q('.p-final-price-wrapper',w);if(pr&&pr.parentNode===w)w.insertBefore(box,pr.nextSibling);else w.appendChild(box);
  })();
  var p=pageProduct(sku,detail),gallery=q(':scope > .p-image-wrapper',top),buy=q(':scope > .p-info-wrapper',top),header=q('.p-detail-inner-header',detail),rating=q('.p-detail-info',top)||q('.p-detail-info',detail),btn=q('.add-to-cart button.add-to-cart-button.btn-conversion',buy||document)||q('.add-to-cart button.add-to-cart-button',buy||document),price=q('.p-final-price-wrapper',buy||document);
  if(!gallery||!buy||!header||!btn||!price)return;
  /* V87 duplicate boot could leave the buy box marked empty and entirely invisible. */
  buy.classList.remove('ok86-empty');
  var journal=[];function move(n,target,before){if(!n||!target)return;journal.push({n,parent:n.parentNode,next:n.nextSibling});target.insertBefore(n,before||null)}
  var orphan=rating&&rating.parentNode;
  var originalRatingWrapper=orphan&&orphan!==buy&&orphan!==gallery&&orphan.parentNode===top?orphan:null;
  // Move the original native nodes, never clone listeners or the purchase form.
  move(header,buy,buy.firstChild);if(rating)move(rating,buy,header.nextSibling);
  var link=q(':scope > p[data-testid="productCardDescr"]',buy),short=q(':scope > .p-short-description',buy),stock=q(':scope > .availability-value',buy);
  if(short)move(short,buy,price);if(link)move(link,buy,price);if(stock)move(stock,buy,price);
  top.classList.add('ok86-grid');if(originalRatingWrapper)originalRatingWrapper.classList.add('ok86-empty');buy.classList.remove('ok86-empty');
  function rollback(){for(var j=journal.length-1;j>=0;j--){var x=journal[j];if(x.next&&x.next.parentNode===x.parent)x.parent.insertBefore(x.n,x.next);else x.parent.appendChild(x.n)}top.classList.remove('ok86-grid');if(originalRatingWrapper)originalRatingWrapper.classList.remove('ok86-empty');document.body.classList.remove('ok89-detail')}
  {
   // Atomic DOM rewrite: no intermediate blank frame; CSS is already injected.
   var h1=q('h1',header);if(h1){h1.textContent=p.name;brandModel(h1,p.brand)}
   // Existing code is relocated, not erased. Do not output unverified manufacturer URLs.
   var code=q('.p-code',header);if(code)code.style.display='none';
   if(p.brand){var bLink=el('a','ok86-brand','Vše od '+p.brand);bLink.href=(function(b){var a=document.querySelector('a[href*="/znacka/"]');if(a){var m=(a.getAttribute('href')||'').match(/\/znacka\/[^/?#]+\//);if(m)return m[0]}return '/znacka/'+String(b).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'/'})(p.brand);header.before(bLink)}
   var noRating=rating&&q('.stars-label',rating);if(noRating&&/neohodnoceno/i.test(noRating.textContent))noRating.textContent='Zatím bez hodnocení';
   // Five filled decorative stars only when no verified customer rating exists.
   if(noRating&&/bez hodnocení|neohodnoceno/i.test(noRating.textContent)){
    var starContainer=q('.stars-wrapper',rating);
    if(starContainer&&!q('.ok91-decorative-stars',starContainer)){
      var ds=el('span','ok91-decorative-stars');ds.setAttribute('aria-hidden','true');
      for(var k=0;k<5;k++){
       var sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 24 24');
       var pa=document.createElementNS(NS,'path');pa.setAttribute('d','M12 2l3.09 6.26 6.91 1.01-5 4.88 1.18 6.9L12 17.8l-6.18 3.25L7 14.15 2 9.27l6.91-1.01L12 2z');
       sv.appendChild(pa);ds.appendChild(sv);
      }
      starContainer.prepend(ds);starContainer.classList.add('ok91-unrated');
    }
   }
   if(link){link.classList.add('ok86-description-link');var al=q('a',link);if(al){al.textContent='Zobrazit celý popis';al.href='#description'}}
   var micro=el('div','ok86-micro');buy.append(micro);productActions(buy,micro);
   var img=q('.p-main-image img',gallery);if(img)img.alt=p.imageDesc;
   var zoom=q('.p-main-image',gallery);if(zoom)zoom.setAttribute('data-alt',p.imageDesc);
   /* Keep exactly one native Shoptet submit button; no injected SVG or duplicated CTA. */
   btn.classList.add('ok99-native-primary');
   qa('.add-to-cart button.add-to-cart-button',buy).forEach(function(b){
    if(b!==btn){b.setAttribute('aria-hidden','true');b.tabIndex=-1;}
   });
   qa('svg.ok86-cart-icon',btn).forEach(n=>n.remove());
   if(!q('.ok99-cart-graphic',btn)){
    var icon=el('span','ok99-cart-graphic','🛒');icon.setAttribute('aria-hidden','true');btn.prepend(icon);
   }
   useNativeQuantity(buy);
   configureAvailability(form,buy,btn);
   var availability=q('.availability-value',buy);if(availability){new MutationObserver(()=>configureAvailability(form,buy,btn)).observe(availability,{characterData:true,childList:true,subtree:true})}
   form.addEventListener('submit',function(ev){if(stockStatus(form,buy)===false){ev.preventDefault();ev.stopImmediatePropagation()}},true);
   paramsTab(p,detail);formatDetailPrice(buy);wireBuyLinks(buy);buyBenefits(buy);reviewSection(detail);formatTabs();relatedCarousel(p,detail);
   detail.dataset.ok89Complete='1';document.body.classList.add('ok89-detail');
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
 /* Do not invoke init again on window.load; the native nodes have already moved. */
})();
/* Shoptet's own "Související produkty" (the products set as related in the admin) as the homepage's product row (the
   loader's sliderFor: the same blue tab arrows at the content's edges, one row; Shoptet's own switcher did not work
   with the theme's cards). On PC always six cards side by side (data-okla-six), with the category chips above it like
   the homepage rows: "Doporučené" - the related products, then the product's own categories and the homepage's
   products, twelve at most - and the shop's categories with at least four products (okla_live_catalog.js), each loaded
   when picked: real cards read from the category page, cached 10 minutes (the same cache as the homepage chips). */
(function(){
 'use strict';
 if(window.__oklaNativeRelated)return;window.__oklaNativeRelated=true;
 var MAX=12,tries=0;
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function pathOf(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 function liveCards(path){
  var key='okla-related:'+path,cached=null;
  try{cached=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){}
  if(cached&&cached.t>Date.now()-600000)return Promise.resolve(cached.cards);
  return fetch(path,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var doc=new DOMParser().parseFromString(html,'text/html');
   var cards=[].slice.call(doc.querySelectorAll('.products .product')).filter(function(c){return c.querySelector('a.name, a.image')&&!c.closest('.products-inline,#productsTop')}).map(function(c){
    var a=c.querySelector('a.name')||c.querySelector('a.image');return {url:pathOf(a.getAttribute('href')),html:c.outerHTML};
   });
   try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),cards:cards}))}catch(e){}
   return cards;
  }).catch(function(){return []});
 }
 function cardFrom(html){
  var t=document.createElement('template');t.innerHTML=html.trim();var card=t.content.firstElementChild;
  if(card){delete card.dataset.oklaCardsDone;card.removeAttribute('data-okla-clone');card.removeAttribute('data-okla-loop');card.querySelectorAll('img[data-src]').forEach(function(i){i.src=i.getAttribute('data-src');i.removeAttribute('data-src')})}
  return card;
 }
 /* the cards of several lists in order, each product once, never the product of this page */
 function pick(lists){
  var seen={},out=[];seen[location.pathname]=1;
  lists.forEach(function(l){(l||[]).forEach(function(c){if(c&&c.url&&!seen[c.url]&&out.length<MAX){seen[c.url]=1;out.push(c)}})});
  return out;
 }
 /* the product's categories from the breadcrumbs, the closest first */
 function ownCats(){
  var out=[];
  document.querySelectorAll('.breadcrumbs a[href], #navigation-breadcrumbs a[href], [itemtype*="BreadcrumbList"] a[href]').forEach(function(a){
   var p=pathOf(a.getAttribute('href'));if(p&&p!=='/'&&p!==location.pathname&&/^\/[^/]+\/$/.test(p)&&out.indexOf(p)<0)out.push(p);
  });
  return out.reverse();
 }
 function build(group,heading,list){
  var g=el('div',group.className.replace(/\bokla-[\w-]+\b/g,'').replace(/\s+/g,' ').trim());
  g.setAttribute('data-okla-six','');
  list.forEach(function(c){var card=cardFrom(c.html);if(card)g.appendChild(card)});
  pad(g);
  return g;
 }
 /* the row is always full and always endless (owner, 2026-12-21): a short list is repeated until there are more cards
    than fit, so the arrows always move it round; the repeats are hidden from screen readers */
 function pad(g){
  var real=[].filter.call(g.children,function(c){return c.classList.contains('product')});
  if(!real.length)return;
  for(var n=real.length,i=0;n<7;i++,n++){
   var k=real[i%real.length].cloneNode(true);k.setAttribute('data-okla-clone','1');k.setAttribute('aria-hidden','true');
   k.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});
   k.querySelectorAll('a,button,input,select,textarea').forEach(function(x){x.setAttribute('tabindex','-1')});
   g.appendChild(k);
  }
 }
 function swap(heading,group,list){
  var old=heading.nextElementSibling;if(!old||!old.classList.contains('okla-slider-shell')||!list.length)return;
  old.querySelectorAll('.okla-slider-track').forEach(function(t){try{if(t.__oklaSlider&&t.__oklaSlider.destroy)t.__oklaSlider.destroy()}catch(e){}});
  var g=build(group,heading,list);
  old.parentNode.insertBefore(g,old);old.remove();
  try{window.__oklaSliderFor(g,heading)}catch(e){}
 }
 function run(){
  var group=document.querySelector('#content .p-detail>.products-related'),heading=group&&group.previousElementSibling;
  if(!group)return;
  if(group.closest('.okla-slider-shell'))return;
  if(!window.__oklaSliderFor||!heading||!heading.classList.contains('products-related-header')||(typeof window.__oklaChipCats!=='function'&&tries<20)){if(++tries<40)setTimeout(run,150);return}
  group.classList.remove('p-switchable');
  var browse=group.parentNode.querySelector(':scope>.browse-p');if(browse)browse.hidden=true;
  /* "Doporučené" only of a fitting use (okla_addons.js fits: a USB hub shows no thermal paper); a product the catalogue
     does not know stays out while this page's product is known */
  /* read when asked: the catalogue and okla_addons.js may come after this script */
  function fit(u){
   var cat=window.OKLA_V86_CATALOG||{},A=window.oklaAddons,me=null,p=null;
   Object.keys(cat).forEach(function(k){var c=cat[k];if(!c||!c.url)return;var q=pathOf(c.url);if(q===location.pathname)me=c;if(q===u)p=c});
   if(!me||!A||!A.fits)return true;return !!p&&A.fits(me,p);
  }
  if(!window.oklaAddons&&++tries<40){setTimeout(run,150);return}
  [].slice.call(group.children).forEach(function(c){if(!c.classList.contains('product'))return;var a=c.querySelector('a.name')||c.querySelector('a.image');if(a&&!fit(pathOf(a.getAttribute('href'))))c.remove()});
  var proto=group.cloneNode(false);
  var related=[].filter.call(group.children,function(c){return c.classList.contains('product')}).map(function(c){var a=c.querySelector('a.name')||c.querySelector('a.image');return {url:a?pathOf(a.getAttribute('href')):'',html:c.outerHTML}});
  group.setAttribute('data-okla-six','');pad(group);
  try{window.__oklaSliderFor(group,heading)}catch(e){}
  var full=null;
  function recommended(){
   if(!full)full=Promise.all(ownCats().map(liveCards).concat([liveCards('/')])).then(function(ls){return pick([related].concat(ls)).filter(function(c){return fit(c.url)})});
   return full;
  }
  var sources=[{label:'Doporučené',load:recommended}];
  var cats=typeof window.__oklaChipCats==='function'?window.__oklaChipCats(4):[];
  cats.forEach(function(c){sources.push({label:c.label,load:function(){return liveCards(c.href).then(function(l){return pick([l])})}})});
  var current=0,token=0;
  if(sources.length>1){
   var chips=el('div','okla-row-chips okla-bt__chips');chips.setAttribute('role','tablist');chips.setAttribute('aria-label','Výběr kategorie');
   sources.forEach(function(s,i){var ch=el('button','okla-bt__chip'+(i===0?' is-active':''),s.label);ch.type='button';ch.setAttribute('role','tab');ch.setAttribute('aria-selected',String(i===0));ch.addEventListener('click',function(){show(i)});chips.appendChild(ch)});
   heading.classList.add('okla-has-chips');heading.appendChild(chips);
  }
  function show(i,force){
   if(i===current&&!force)return;current=i;var my=++token;
   if(chips)[].forEach.call(chips.children,function(ch,j){ch.classList.toggle('is-active',i===j);ch.setAttribute('aria-selected',String(i===j))});
   sources[i].load().then(function(list){if(my===token&&list.length)swap(heading,proto,list)});
  }
  /* "Doporučené" filled up to twelve as soon as the lists are there (usually before the row is reached) */
  recommended().then(function(list){if(current===0&&list.length>related.length)show(0,true)});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();

/* Product pages: the breadcrumbs move into the product zone (the white product card), as its first line. */
(function(){
 'use strict';
 function move(){
  var b=document.body;if(!b||!b.classList.contains('type-detail'))return true;
  var crumbs=document.querySelector('.overall-wrapper>.breadcrumbs-wrapper'),zone=document.querySelector('#content .p-detail');
  if(document.querySelector('.p-detail>.breadcrumbs-wrapper'))return true;
  if(!crumbs||!zone)return false;
  crumbs.classList.add('okla-zone-crumbs');
  zone.insertBefore(crumbs,zone.firstChild);
  return true;
 }
 function start(){if(move())return;var n=0,t=setInterval(function(){if(move()||++n>20)clearInterval(t)},150)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
