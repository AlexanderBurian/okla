/* OKLA – PC category pages: the left column as on the big marketplaces. Under "Kategorie" a "Filtry" panel built from the
   shop's own filters, so every choice really filters (each one is a plain link to the filtered listing - the shop's
   own address for it): quick picks, then sections that fold - Typ (the category's subcategories), Dostupnost (in stock, with its count), Značka (the
   category's brands with their counts, the first five and "Více"), every parameter filter the shop has for the category, Cena (shown first: a slider, from - to with a magnifier button, and three price bands worked out
   from the category's own cheapest and dearest product). At the end of the column a few links that help with a
   purchase, as on the big shops. The shop's own filter box and "Top 10 produktů" are not shown (okla_cat_facets.css).
   Phones have no left column. */
(function facets(){
 'use strict';
 if(window.__oklaCatFacets)return;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 if(!window.matchMedia)return;
 var mq=matchMedia('(min-width:992px)');
 /* narrower: the shop's own filter box is used; the panel is built when the tablet is turned to the PC width */
 if(!mq.matches){if(mq.addEventListener)mq.addEventListener('change',facets,{once:true});return}
 window.__oklaCatFacets=true;

 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function num(t){var m=String(t||'').replace(/\s+/g,'').match(/\d+/);return m?+m[0]:0}
 function money(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 var CHEV='<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 6.5 6 1.5l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 var ARROW='<svg viewBox="0 0 8 12" aria-hidden="true"><path d="m2 1.5 4.5 4.5L2 10.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

 /* the listing's address with the price set (or removed); the page number is dropped - a new filter starts at page 1 */
 function priceUrl(min,max){
  var u=new URL(location.href);u.pathname=u.pathname.replace(/strana-\d+\/?$/,'');
  if(min==null){u.searchParams.delete('priceMin');u.searchParams.delete('priceMax')}
  else{u.searchParams.set('priceMin',min);u.searchParams.set('priceMax',max)}
  return u.pathname+u.search;
 }
 /* a round step for the price bands */
 function round(v,step){return Math.max(step,Math.round(v/step)*step)}

 function option(href,label,count,on,radio){
  var a=el('a','okla-fac-opt'+(radio?' is-radio':'')+(on?' is-on':''));a.href=href;a.setAttribute('role',radio?'menuitemradio':'menuitemcheckbox');a.setAttribute('aria-checked',on?'true':'false');
  a.appendChild(el('span','okla-fac-opt__box'));a.appendChild(el('span','okla-fac-opt__label',label));
  if(count!=null)a.appendChild(el('span','okla-fac-opt__count','('+count+')'));
  return a;
 }
 function section(title,open){
  var s=el('section','okla-fac'+(open?' is-open':''));
  var h=el('button','okla-fac__head');h.type='button';h.setAttribute('aria-expanded',open?'true':'false');
  h.appendChild(el('span','',title));h.insertAdjacentHTML('beforeend',CHEV);
  var body=el('div','okla-fac__body');
  h.addEventListener('click',function(){var o=!s.classList.contains('is-open');s.classList.toggle('is-open',o);h.setAttribute('aria-expanded',o?'true':'false')});
  s.append(h,body);return {s:s,body:body};
 }

 function build(){
  var side=document.querySelector('aside.sidebar-left .sidebar-inner');
  /* the shop's filter box: in the left column, or (a listing put in place without a page load) where the page has it */
  var filters=side&&(side.querySelector('#filters')||document.querySelector('#filters'));
  if(!side||!filters)return false;
  var old=document.getElementById('okla-facets');if(old)old.remove();

  var stock=filters.querySelector('input[data-filter-code="stock"]');
  function opts(root,sel){return [].slice.call(root.querySelectorAll(sel)).map(function(i){
   var lab=filters.querySelector('label[for="'+CSS.escape(i.id)+'"]'),c=lab&&lab.querySelector('.filter-count');
   var name=lab?lab.textContent.replace(c?c.textContent:'','').replace(/ /g,' ').trim():i.value;
   return {name:name,count:c?num(c.textContent):null,url:i.getAttribute('data-url'),on:i.checked};
  }).filter(function(x){return x.url&&!/^n\/?a$/i.test(x.name)})}
  var brands=opts(filters,'input[data-filter-code="manufacturerId"]');
  /* the shop's own filters by the products' parameters (Shoptet: Produkty > Parametry, "filtrovací"): Typ, Napájení,
     Displej, Připojení… - each a section of its own, in the shop's order */
  var params=[].slice.call(filters.querySelectorAll('.filter-section-parametric')).map(function(sec){
   var h=sec.querySelector('h4');return {title:h?h.textContent.replace(/\s+/g,' ').trim():'',list:opts(sec,'input[data-filter-code="pv"]')};
  }).filter(function(p){return p.title&&p.list.length});
  var catMin=num((document.getElementById('categoryMinValue')||{}).textContent),catMax=num((document.getElementById('categoryMaxValue')||{}).textContent);
  var q=new URL(location.href).searchParams,curMin=q.has('priceMin')?+q.get('priceMin'):null,curMax=q.has('priceMax')?+q.get('priceMax'):null;
  var filtered=(stock&&stock.checked)||brands.some(function(x){return x.on})||params.some(function(p){return p.list.some(function(x){return x.on})})||curMin!=null;
  /* the price bands come from the whole category (the shop gives the filtered listing's range once a filter is on):
     remembered from the unfiltered page for this visit */
  var base=location.pathname.replace(/strana-\d+\/?$/,'').replace(/:[^/]+\/$/,'/'),key='okla-fac-range:'+base;
  try{if(!filtered&&catMax>catMin)sessionStorage.setItem(key,catMin+'-'+catMax);else{var m=(sessionStorage.getItem(key)||'').match(/^(\d+)-(\d+)$/);if(m){catMin=+m[1];catMax=+m[2]}}}catch(e){}
  var manyBrands=brands.length>1;

  var box=el('div','box okla-facets');box.id='okla-facets';
  box.appendChild(el('h3','okla-facets__title','Filtry'));

  /* quick picks: in stock, the two brands with the most products, the cheapest band */
  var bands=[];
  if(catMax-catMin>=400){
   var span=catMax-catMin,step=span>3000?500:span>1200?100:50,a=round(catMin+span/3,step),z=round(catMin+span*2/3,step);
   if(z<=a)z=a+step;
   bands=[{label:'do '+money(a),min:catMin,max:a},{label:money(a)+' – '+money(z),min:a,max:z},{label:'od '+money(z),min:z,max:catMax}];
  }
  var chips=el('div','okla-facets__chips');
  function chip(href,label,on){var c=el('a','okla-chip'+(on?' is-on':''),label);c.href=href;if(on)c.setAttribute('aria-current','true');chips.appendChild(c)}
  if(stock)chip(stock.getAttribute('data-url'),'Na skladě',stock.checked);
  if(manyBrands)brands.filter(function(x){return x.count||x.on}).sort(function(x,y){return (y.count||0)-(x.count||0)}).slice(0,2).forEach(function(x){chip(x.url,x.name,x.on)});
  if(bands.length){var c0=bands[0],on0=curMin===c0.min&&curMax===c0.max;chip(on0?priceUrl(null):priceUrl(c0.min,c0.max),bands[0].label,on0)}
  if(chips.children.length)box.appendChild(chips);

  /* Cena first, right under the quick picks (2026-12-17): the most used filter */
  if(catMax>catMin){
   var s3=section('Cena (Kč)',true);
   var f=el('form','okla-fac-price');f.noValidate=true;
   var i1=el('input');i1.type='number';i1.inputMode='numeric';i1.min=0;i1.placeholder='od';i1.setAttribute('aria-label','Cena od');if(curMin!=null)i1.value=curMin;
   var i2=el('input');i2.type='number';i2.inputMode='numeric';i2.min=0;i2.placeholder='do';i2.setAttribute('aria-label','Cena do');if(curMax!=null)i2.value=curMax;
   var go=el('button','okla-fac-price__go');go.type='submit';go.setAttribute('aria-label','Filtrovat podle ceny');go.title='Filtrovat podle ceny';
   go.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
   f.append(i1,el('span','okla-fac-price__dash','–'),i2,go);
   f.addEventListener('submit',function(e){
    e.preventDefault();
    var lo=i1.value===''?catMin:Math.max(0,Math.floor(+i1.value)),hi=i2.value===''?catMax:Math.max(0,Math.ceil(+i2.value));
    if(hi<lo){var t=lo;lo=hi;hi=t}
    soft(priceUrl(lo,hi));
   });
   /* the slider (two handles over one track, as the big shops have): dragging fills in "od" and "do", letting go
      filters */
   var step=Math.max(1,Math.round((catMax-catMin)/100)),rg=el('div','okla-fac-range'),track=el('span','okla-fac-range__track'),fill=el('span','okla-fac-range__fill');
   function knob(v,label){var r=el('input','okla-fac-range__in');r.type='range';r.min=catMin;r.max=catMax;r.step=step;r.value=v;r.setAttribute('aria-label',label);return r}
   var r1=knob(curMin!=null?Math.max(catMin,curMin):catMin,'Cena od'),r2=knob(curMax!=null?Math.min(catMax,curMax):catMax,'Cena do');
   function paint(){var lo=+r1.value,hi=+r2.value,span=catMax-catMin;fill.style.left=((lo-catMin)/span*100)+'%';fill.style.right=((catMax-hi)/span*100)+'%'}
   function slide(e){
    if(+r1.value>+r2.value){if(e.target===r1)r1.value=r2.value;else r2.value=r1.value}
    i1.value=+r1.value>catMin?r1.value:'';i2.value=+r2.value<catMax?r2.value:'';paint();
   }
   function done(){var lo=+r1.value,hi=+r2.value;soft(lo<=catMin&&hi>=catMax?priceUrl(null):priceUrl(lo,hi))}
   [r1,r2].forEach(function(r){r.addEventListener('input',slide);r.addEventListener('change',done)});
   rg.append(track,fill,r1,r2);paint();
   s3.body.appendChild(rg);
   s3.body.appendChild(f);
   bands.forEach(function(x){var on=curMin===x.min&&curMax===x.max;s3.body.appendChild(option(on?priceUrl(null):priceUrl(x.min,x.max),x.label,null,on,true))});
   box.appendChild(s3.s);
  }

  /* Typ: the category's subcategories (from the categories list in this column) - a plain page load to the
     subcategory, the one shown ticked; "Vše" is the whole category */
  var act=side.querySelector('.box-categories .categories.active'),top=act&&act.querySelector('.topic a[href]'),kids=act?[].slice.call(act.querySelectorAll(':scope>ul>li>a[href]')):[];
  if(top&&kids.length>1){
   var here=base.replace(/\/?$/,'/'),s0=section('Typ',true);
   var path=function(h){try{return new URL(h,location.href).pathname.replace(/\/?$/,'/')}catch(e){return h}};
   var all=option(path(top.getAttribute('href')),'Vše',null,path(top.getAttribute('href'))===here,true);all.classList.add('is-nav');s0.body.appendChild(all);
   kids.forEach(function(k){var o=option(path(k.getAttribute('href')),k.textContent.replace(/\s+/g,' ').trim(),null,path(k.getAttribute('href'))===here,true);o.classList.add('is-nav');s0.body.appendChild(o)});
   box.appendChild(s0.s);
  }
  if(stock){
   var s1=section('Dostupnost',true);
   var lab=filters.querySelector('label[for="stock"]');
   s1.body.appendChild(option(stock.getAttribute('data-url'),'Na skladě',lab?num((lab.querySelector('.filter-count')||{}).textContent):null,stock.checked));
   box.appendChild(s1.s);
  }
  function listSection(title,list){
   var s2=section(title,true),SHOW=5;
   list.forEach(function(x,i){var o=option(x.url,x.name,x.count,x.on);
    /* nothing to show with this choice under the other filters: greyed, not a link */
    if(x.count===0&&!x.on){o.classList.add('is-empty');o.removeAttribute('href');o.setAttribute('aria-disabled','true')}
    if(i>=SHOW&&!x.on)o.classList.add('is-more');s2.body.appendChild(o)});
   var hidden=s2.body.querySelectorAll('.is-more').length;
   if(hidden){
    var more=el('button','okla-fac__more','Více ('+hidden+')');more.type='button';
    more.addEventListener('click',function(){s2.s.classList.add('is-all');more.remove()});
    s2.body.appendChild(more);
   }
   box.appendChild(s2.s);
  }
  if(manyBrands)listSection('Značka',brands);
  /* a parameter called the same as a section already there (Typ = the subcategories) gets the name Druh */
  var seen={};[].forEach.call(box.querySelectorAll('.okla-fac__head'),function(h){seen[h.textContent.trim().toLowerCase()]=1});
  params.forEach(function(p){if(p.list.length>1||p.list[0].on)listSection(seen[p.title.toLowerCase()]?'Druh':p.title,p.list)});
  /* any filter on: one link back to the whole category */
  if(filtered){
   var clear=el('a','okla-facets__clear','Zrušit všechny filtry');
   clear.href=base;
   box.appendChild(clear);
  }
  var cats=side.querySelector('.box-categories');
  if(cats&&cats.nextSibling)side.insertBefore(box,cats.nextSibling);else side.appendChild(box);

  /* the helpful links at the end of the column: Shoptet's own "Konkurenční výhody" banners shown on categories
     (Vzhled a obsah > Bannery > Konkurenční výhody, Kategorie), which Shoptet prints above the footer. Here the links
     move into the column and get a pictogram (okla_picto.js) chosen by where they lead. */
  var nat=document.querySelector('.benefitBanner.position--benefitCategory');
  if(nat&&!document.getElementById('okla-side-links')){
   var PIC={'/nase-novinky/':'clipboard','/stav-objednavky/':'objednavka-balik','/vraceni-zbozi-a-odstoupeni/':'vraceni-sipky','/reklamace/':'zaruka-stit','/doprava-a-platba/':'doprava-auto','/kontakt/':'kontakt-obalka'};
   var lb=el('nav','box okla-side-links');lb.id='okla-side-links';lb.setAttribute('aria-label','Pomoc s nákupem');
   [].forEach.call(nat.querySelectorAll('a.benefitBanner__link'),function(a){
    var tt=a.querySelector('.benefitBanner__title'),dd=a.querySelector('.benefitBanner__data');if(!tt)return;
    var t=el('span','okla-side-link__text'),h=el('strong','okla-side-link__title',tt.textContent.trim());h.insertAdjacentHTML('beforeend',ARROW);
    t.appendChild(h);if(dd)t.appendChild(el('span','okla-side-link__desc',dd.textContent.replace(/\s+/g,' ').trim()));
    a.className='okla-side-link';a.textContent='';
    a.insertAdjacentHTML('afterbegin',(window.oklaPicto&&window.oklaPicto(PIC[a.getAttribute('href')]||'clipboard','okla-side-link__ic okla-side-link__pic'))||'');
    a.appendChild(t);lb.appendChild(a);
   });
   if(lb.children.length){side.appendChild(lb);nat.remove()}
  }
  return true;
 }


 /* ---------- a filter changes only the listing ----------
    A click on a filter (or the price form) no longer loads the whole page again: the filtered listing is fetched in the
    background and only what a filter changes is put in place - the products, the count and sorting line above them, the
    paging under them and the shop's own filter box (from which this panel is built again). The page stays where it is,
    the choice shows ticked at once and the products only dim for the moment it takes. The address follows (back and
    forward work the same way). Anything unexpected: the ordinary page load, as before. */
 var softing=null;
 function swap(doc){
  var parts=['#category-header','#products','.category-content-wrapper>.listingControls'];
  var olds=parts.map(function(q){return document.querySelector('#content '+q)}),news=parts.map(function(q){return doc.querySelector('#content '+q)});
  if(!olds[1]||!news[1])return false;
  /* the product list keeps its own element (the classes the site's scripts gave it); its products are the new ones */
  var list=olds[1];
  list.replaceChildren.apply(list,[].map.call(news[1].childNodes,function(n){return document.importNode(n,true)}));
  [0,2].forEach(function(k){if(olds[k]&&news[k])olds[k].replaceWith(document.importNode(news[k],true));else if(olds[k]&&!news[k])olds[k].remove()});
  /* pictures the shop leaves for its lazy loader */
  [].forEach.call(list.querySelectorAll('img[data-src]'),function(im){if(!im.getAttribute('src')||/data:image|blank/.test(im.getAttribute('src')))im.src=im.getAttribute('data-src')});
  /* the shop's filter box: the panel above is built from it again (watch() below) */
  var fo=document.querySelector('aside.sidebar-left #filters')||document.querySelector('#filters'),fn=doc.querySelector('#filters');
  if(fo&&fn)fo.replaceWith(document.importNode(fn,true));
  if(doc.title)document.title=doc.title;
  return true;
 }
 function soft(url,back){
  var target;try{target=new URL(url,location.href)}catch(e){location.href=url;return}
  if(target.origin!==location.origin){location.href=url;return}
  if(softing)softing.abort();
  var ctl=window.AbortController?new AbortController():null;softing=ctl;
  var list=document.querySelector('#content #products');if(list)list.classList.add('okla-fac-loading');
  fetch(target.href,{credentials:'same-origin',signal:ctl&&ctl.signal}).then(function(r){
   if(!r.ok||r.redirected&&new URL(r.url).pathname!==target.pathname)throw new Error('status');
   return r.text();
  }).then(function(html){
   if(softing!==ctl)return;
   softing=null;
   var doc=new DOMParser().parseFromString(html,'text/html');
   if(!shown)shown=location.href;
   if(!back)history.pushState({oklaFac:1},'',target.pathname+target.search);
   shown=location.href;
   if(!swap(doc))throw new Error('swap');
   var l=document.querySelector('#content #products');
   build();
   try{document.dispatchEvent(new CustomEvent('okla:listing-updated'))}catch(e){}
   if(l)requestAnimationFrame(function(){l.classList.remove('okla-fac-loading')});
   /* the listing's top out of sight above: brought back into view, smoothly */
   var head=document.querySelector('#content #category-header')||l;
   if(head){var top=head.getBoundingClientRect().top;if(top<0)scrollTo({top:Math.max(0,pageYOffset+top-110),behavior:'smooth'})}
  }).catch(function(e){
   if(e&&e.name==='AbortError')return;
   location.href=target.href;
  });
 }
 document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('#okla-facets a[href]');
  if(!a||a.target==='_blank')return;
  if(a.classList.contains('is-nav'))return; /* Typ: another category, an ordinary page load */
  e.preventDefault();
  /* the choice shows at once */
  if(a.classList.contains('okla-fac-opt')){var on=!a.classList.contains('is-on');
   if(a.classList.contains('is-radio'))[].forEach.call(a.parentNode.querySelectorAll('.okla-fac-opt.is-radio.is-on'),function(o){o.classList.remove('is-on');o.setAttribute('aria-checked','false')});
   a.classList.toggle('is-on',on);a.setAttribute('aria-checked',on?'true':'false')}
  else if(a.classList.contains('okla-chip'))a.classList.toggle('is-on');
  soft(a.href);
 });
 /* back and forward over listings put in place this way: the same quiet swap (and not the shop's own reload of the
    whole content, which would leave this panel behind) */
 var shown=null;
 addEventListener('popstate',function(e){
  if(!shown)return;
  e.stopImmediatePropagation();
  if(location.href!==shown)soft(location.href,true);
 },true);

 var n=0;(function tick(){if(build())return;if(++n<60)setTimeout(tick,150)})();
 /* the shop redraws its filters after a change made in place (e.g. sorting): the panel is built again from them */
 var queued=false;
 function watch(){
  var f=document.querySelector('aside.sidebar-left #filters');if(!f){if(++watch.n<40)setTimeout(watch,300);return}
  var box=f.closest('.box')||f.parentNode||f;
  new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;build()})}).observe(box,{childList:true,subtree:true});
 }
 watch.n=0;watch();
})();

