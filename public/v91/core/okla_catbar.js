/* Okla – PC category bar under the header (DATART style): the shop's top categories in one row; pointing at one (or
   focusing it) opens a white panel under the bar with the category's subcategories (each with the photo of one of its
   products) or, for a category without them, its best sellers - photo, name, price - taken from
   the category page's own "Nejprodávanější" box (fetched once, on first open), and a "Zobrazit vše" link. The page
   behind is dimmed while the panel is open. PC only (≥992px), not in the checkout. The bar is as wide as the
   header and the content (Shoptet's .container), not the whole window. */
(function(){
 'use strict';
 if(window.__oklaCatbarV1)return;window.__oklaCatbarV1=true;
 var b=document.body;if(!b||/(^|\s)(in-kosik|in-krok-\d|ordering-process|in-objednavka|in-dokonceni)/.test(b.className))return;
 var SKIP=/obchodni-podminky|kontakt|blog|clanky|newsroom/i;
 function nice(t){t=t.replace(/\s+/g,' ').trim();if(t===t.toUpperCase())t=t.charAt(0)+t.slice(1).toLowerCase();return t.replace(/ a nářadí$/i,'')}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 /* the menu's short names (one row, as on the reference shops); the full name stays as the link's label and tooltip */
 var SHORT={'/flipper-zero/':'Flipper Zero','/merici-pristroje/':'Měřicí přístroje','/mikroskopy/':'Mikroskopy','/endoskopy/':'Endoskopy','/vyvojove-desky/':'Vývojové desky','/pocitacove-prislusenstvi/':'PC příslušenství','/chytra-elektronika/':'Chytrá elektronika','/autoelektronika/':'Autoelektronika'};
 function path(h){try{return new URL(h,location.href).pathname}catch(e){return h}}
 var CHEV='<svg class="okcb-chev" viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.75 6 6.25l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 var ALL_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
 /* the last tile of every panel: the whole category */
 function allTile(c){
  var box=el('div','okcb-sub okcb-sub--all');
  var pic=el('span','okcb-sub__img okcb-sub__img--all');pic.innerHTML=ALL_ICON;
  var body=el('div','okcb-sub__body');var t=el('a','okcb-sub__title','Zobrazit vše');t.href=c.href;t.setAttribute('aria-label','Zobrazit vše: '+c.label);body.appendChild(t);
  box.append(pic,body);return box;
 }
 function cats(){
  var out=[],seen={};
  [].forEach.call(document.querySelectorAll('#navigation .menu-level-1>li>a[href]'),function(a){
   var href=a.getAttribute('href'),t=nice(a.textContent||'');
   if(!t||!href||href==='#'||SKIP.test(href)||seen[href])return;seen[href]=1;out.push({href:href,label:t,short:SHORT[path(href)]||t});
  });
  return out.slice(0,9);
 }
 var cache={};
 function load(href){
  if(cache[href])return cache[href];
  cache[href]=fetch(href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var doc=new DOMParser().parseFromString(html,'text/html'),list=[];
   /* the best sellers first, then the category's other products, until the row of six is full */
   var cards=[].slice.call(doc.querySelectorAll('#productsTop .p, .products-top .p')).concat([].slice.call(doc.querySelectorAll('#products .p, .products-block .p')));
   var seenHref={};
   cards.some(function(p){
    var a0=p.querySelector('a.name');if(!a0||seenHref[a0.getAttribute('href')])return false;seenHref[a0.getAttribute('href')]=1;
    var a=p.querySelector('a.name'),img=p.querySelector('a.image img'),price=p.querySelector('.price-final strong, .price-final');
    if(!a)return false;
    var src=img&&(img.getAttribute('data-src')||img.getAttribute('src'))||'';if(/^data:/.test(src))src='';
    list.push({href:a.getAttribute('href'),name:(a.textContent||'').replace(/\s+/g,' ').trim(),img:src,price:price?(price.textContent||'').replace(/\s+/g,' ').trim():''});
    return list.length>=7;
   });
   return list;
  }).catch(function(){return []});
  return cache[href];
 }
 function build(list){
  var bar=el('nav','okla-catbar container');bar.id='okla-catbar';bar.setAttribute('aria-label','Kategorie');
  var inner=el('div','okcb-inner'),ul=el('ul','okcb-list');
  var panel=el('div','okcb-panel');panel.id='okla-catbar-panel';panel.hidden=true;
  var dim=el('div','okcb-dim');dim.hidden=true;
  var openIdx=-1,tOpen=0,tClose=0;
  function render(i){
   var c=list[i];panel.innerHTML='';
   var wrap=el('div','okcb-panel-in');
   var head=el('div','okcb-head');var h=el('a','okcb-title',c.label);h.href=c.href;var all=el('a','okcb-all','Zobrazit vše');all.href=c.href;
   /* the category's own short line beside its name (okla_cat_text.js) */
   var cline=window.oklaCatText?window.oklaCatText(c.href):'';
   if(cline){var cd=el('span','okcb-desc',cline);cd.setAttribute('data-okla-i18n-skip','');head.append(h,cd,all)}else head.append(h,all);
   var grid=el('div','okcb-grid');grid.appendChild(el('p','okcb-loading','Načítám…'));
   wrap.append(head,grid);panel.appendChild(wrap);
   var inn=bar.querySelector('.okcb-inner');if(inn){wrap.style.setProperty('padding-left',inn.style.paddingLeft,'important');wrap.style.setProperty('padding-right',inn.style.paddingRight,'important')}
   /* a category with subcategories shows them (the photo of a product of each, okla_subcats.js); the others their
      best-selling products */
   var subs=window.oklaSubcats?window.oklaSubcats.list(c.href):[];
   if(subs.length){
    /* each subcategory a light grey tile: a product photo on the left, its name on the right */
    grid.innerHTML='';grid.classList.add('okcb-grid--subs');grid.style.removeProperty('grid-template-columns');
    var imgs={};
    subs.forEach(function(sc){
     var box=el('div','okcb-sub');
     var pic=el('a','okcb-sub__img');pic.href=sc.href;pic.tabIndex=-1;pic.setAttribute('aria-hidden','true');var im=el('img');im.alt='';pic.appendChild(im);
     var body=el('div','okcb-sub__body');var t=el('a','okcb-sub__title',sc.label);t.href=sc.href;body.appendChild(t);
     /* one short line about the subcategory under its name (okla_cat_text.js) */
     var line=window.oklaCatText?window.oklaCatText(sc.href):'';
     if(line){var d=el('span','okcb-sub__desc',line);d.setAttribute('data-okla-i18n-skip','');body.appendChild(d)}
     box.append(pic,body);grid.appendChild(box);imgs[sc.href]={pic:pic,im:im};
    });
    grid.appendChild(allTile(c));
    /* one photo per subcategory, never the same product twice (okla_subcats.js) */
    window.oklaSubcats.images(c.href,subs).then(function(map){
     Object.keys(imgs).forEach(function(h){var x=imgs[h];if(map[h]){x.im.src=map[h];x.im.classList.add('is-photo')}else x.pic.classList.add('is-empty')});
    });
    return;
   }
   load(c.href).then(function(items){
    if(openIdx!==i)return;grid.innerHTML='';
    /* a category without subcategories: its best sellers in the very tiles of the subcategories above (the one look of
       the menu: a grey tile, the photo on the left, the name and the price on the right), seven of them and "Zobrazit vše" */
    grid.classList.add('okcb-grid--subs');grid.style.removeProperty('grid-template-columns');
    items.slice(0,7).forEach(function(it){
     var box=el('div','okcb-sub okcb-sub--product');
     var pic=el('a','okcb-sub__img');pic.href=it.href;pic.tabIndex=-1;pic.setAttribute('aria-hidden','true');
     if(it.img){var im=el('img','is-photo');im.src=it.img;im.alt='';im.loading='lazy';pic.appendChild(im)}else pic.classList.add('is-empty');
     var body=el('div','okcb-sub__body');var t=el('a','okcb-sub__title',it.name);t.href=it.href;body.appendChild(t);
     if(it.price){var pr=el('span','okcb-sub__desc okcb-sub__price',it.price);pr.setAttribute('data-okla-i18n-skip','');body.appendChild(pr)}
     box.append(pic,body);grid.appendChild(box);
    });
    grid.appendChild(allTile(c));
   });
  }
  function open(i){
   /* not while the search is open (its suggestions are what the visitor is looking at) */
   if(document.documentElement.classList.contains('okla-search-open'))return;
   clearTimeout(tClose);if(openIdx===i)return;openIdx=i;
   [].forEach.call(ul.children,function(li,k){li.firstChild.setAttribute('aria-expanded',k===i?'true':'false');li.classList.toggle('is-open',k===i)});
   render(i);panel.hidden=false;dim.hidden=false;document.documentElement.classList.add('okcb-open');
  }
  function close(){
   clearTimeout(tOpen);openIdx=-1;panel.hidden=true;dim.hidden=true;document.documentElement.classList.remove('okcb-open');
   [].forEach.call(ul.children,function(li){li.firstChild.setAttribute('aria-expanded','false');li.classList.remove('is-open')});
  }
  list.forEach(function(c,i){
   var li=el('li','okcb-li'),a=el('a','okcb-link');a.innerHTML='<span class="okcb-label"></span>'+CHEV;a.firstChild.textContent=c.short;if(c.short!==c.label){a.setAttribute('aria-label',c.label);a.title=c.label}a.href=c.href;a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls','okla-catbar-panel');
   li.appendChild(a);ul.appendChild(li);
   li.addEventListener('mouseenter',function(){clearTimeout(tClose);clearTimeout(tOpen);open(i)});
   a.addEventListener('focus',function(){open(i)});
  });
  bar.addEventListener('mouseleave',function(){clearTimeout(tOpen);tClose=setTimeout(close,220)});
  panel.addEventListener('mouseenter',function(){clearTimeout(tClose)});
  panel.addEventListener('mouseleave',function(){tClose=setTimeout(close,220)});
  dim.addEventListener('click',close);
  /* the bar scrolled away under a still mouse: the panel closes */
  window.addEventListener('scroll',function(){if(openIdx>=0&&bar.getBoundingClientRect().bottom<0)close()},{passive:true});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&openIdx>=0){var a=ul.children[openIdx].firstChild;close();a.focus()}});
  bar.addEventListener('focusout',function(e){if(!bar.contains(e.relatedTarget)&&!panel.contains(e.relatedTarget))close()});
  panel.addEventListener('focusout',function(e){if(!bar.contains(e.relatedTarget)&&!panel.contains(e.relatedTarget))close()});
  inner.appendChild(ul);bar.append(inner,panel);
  return {bar:bar,dim:dim};
 }
 function mount(){
  if(document.getElementById('okla-catbar'))return true;
  var header=document.getElementById('header');if(!header)return false;
  var list=cats();if(list.length<3)return false;
  var x=build(list);header.appendChild(x.bar);document.body.appendChild(x.dim);
  document.documentElement.classList.add('okla-catbar-on');
  /* exactly as wide as the header's own row (the content column) */
  /* PC only (the bar is not shown below 992 px): on a phone its measuring forced whole-page layouts for nothing */
  var pcWide=window.matchMedia('(min-width:992px)');
  function sync(){if(!pcWide.matches)return;var n=header.querySelector('.navigation-wrapper');if(n&&n.offsetWidth)x.bar.style.setProperty('width',n.offsetWidth+'px','important');
   /* the items themselves run exactly from the logo's left edge to the cart's right edge (the header row) */
   var row=header.querySelector('.header-top'),inner=x.bar.querySelector('.okcb-inner');
   if(row&&inner&&row.offsetWidth){var dz0=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--okla-dz'))||1,br=x.bar.getBoundingClientRect(),rr=row.getBoundingClientRect();
    inner.style.setProperty('padding-left',Math.max(0,(rr.left-br.left)/dz0)+'px','important');inner.style.setProperty('padding-right',Math.max(0,(br.right-rr.right)/dz0)+'px','important');
    var pin=x.bar.querySelector('.okcb-panel-in');if(pin){pin.style.setProperty('padding-left',Math.max(0,(rr.left-br.left)/dz0)+'px','important');pin.style.setProperty('padding-right',Math.max(0,(br.right-rr.right)/dz0)+'px','important')}}
   /* the grey band and the panel's white run across the whole window: how far the window reaches past the bar (the
      page is zoomed by --okla-dz, so window pixels are divided by it) */
   var dz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--okla-dz'))||1;
   x.bar.style.setProperty('--okcb-out',(x.bar.getBoundingClientRect().left/dz)+'px');
   x.bar.style.setProperty('--okcb-w',(document.documentElement.clientWidth/dz)+'px')}
  sync();window.addEventListener('resize',sync);setTimeout(sync,600);setTimeout(sync,2000);
  /* the current category stays marked */
  [].forEach.call(x.bar.querySelectorAll('.okcb-link'),function(a){if(location.pathname.indexOf(a.getAttribute('href'))===0)a.classList.add('is-current')});
  return true;
 }
 var tries=0;
 (function tick(){if(mount())return;if(++tries<60)setTimeout(tick,150)})();
})();
