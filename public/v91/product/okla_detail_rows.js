/* Okla product page (PC) - short product rows inside the left column, between the page's own sections, like Best Buy
   (owner, 2026-12-22): the site's own product slider (real Shoptet cards, 1:1, built by the loader's
   window.__oklaSliderFor), only as wide as the left column. Three rows, each with its own logic:
   - "Hodí se k tomu": the product's related products in Shoptet (accessories that pair with it), then products of
     other categories that fit it (okla_addons.js);
   - "Zákazníci kupovali také": products of the same category, the closest price first;
   - "Další od značky ...": the brand's other products.
   A product shows in one row only, never the product of this page. Cards come from the shop's own pages (the product's
   categories, the brand page, the homepage, and the search for a related product found on none of them), cached for
   10 minutes in this tab. On phones and tablets nothing changes (the row below the page stays). */
(function(){
 'use strict';
 if(window.__oklaDetailRowsV1)return;window.__oklaDetailRowsV1=true;
 var MIN=3,MAX=12,tries=0;
 var pc=window.matchMedia?matchMedia('(min-width:992px)'):{matches:true};
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function pathOf(u){try{return new URL(u,location.origin).pathname.replace(/\/?$/,'/')}catch(e){return ''}}
 function norm(t){return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
 /* the product cards of a shop page: {address: card html}, cached 10 minutes in this tab */
 function page(url){
  var key='okla-prow:'+url,c=null;
  try{c=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){}
  if(c&&c.t>Date.now()-600000)return Promise.resolve(c.cards);
  return fetch(url,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var doc=new DOMParser().parseFromString(html||'','text/html'),cards={};
   [].forEach.call(doc.querySelectorAll('.products .product'),function(p){
    if(p.closest('.products-inline,#productsTop'))return;
    var a=p.querySelector('a.name[href],a.image[href]');if(!a)return;
    var h=pathOf(a.getAttribute('href'));if(h&&!cards[h])cards[h]=p.outerHTML;
   });
   try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),cards:cards}))}catch(e){}
   return cards;
  }).catch(function(){return {}});
 }
 function card(html){
  var t=document.createElement('template');t.innerHTML=String(html).trim();var n=t.content.firstElementChild;if(!n)return null;
  delete n.dataset.oklaCardsDone;n.removeAttribute('data-okla-clone');n.removeAttribute('data-okla-loop');
  n.querySelectorAll('img[data-src]').forEach(function(i){i.src=i.getAttribute('data-src');i.removeAttribute('data-src')});
  n.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id')});
  return n;
 }
 /* the product's categories from the breadcrumbs, the closest first */
 function ownCats(){
  var out=[];
  document.querySelectorAll('.breadcrumbs a[href], #navigation-breadcrumbs a[href]').forEach(function(a){
   var p=pathOf(a.getAttribute('href'));if(p&&p!=='/'&&p!==pathOf(location.href)&&/^\/[^/]+\/$/.test(p)&&out.indexOf(p)<0)out.push(p);
  });
  return out.reverse();
 }
 function catalog(){
  var cat=window.OKLA_V86_CATALOG||{},all=[],me=null,here=pathOf(location.href);
  Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.url)return;var q=Object.assign({},p,{path:pathOf(p.url),key:k});all.push(q);if(q.path===here)me=q});
  return {all:all,me:me,byKey:cat};
 }
 function rowsFor(c,native){
  var me=c.me,here=pathOf(location.href),used={};used[here]=1;
  function take(list){var out=[];list.forEach(function(p){if(p&&p.path&&!used[p.path]&&out.length<MAX){used[p.path]=1;out.push(p)}});return out}
  var A=window.oklaAddons;
  /* what fits: the product's related products in Shoptet first (its own pairings), then products of a fitting use */
  var byPath={};c.all.forEach(function(p){byPath[p.path]=p});
  var related=(native||[]).map(function(u){return byPath[u]||null}).filter(Boolean);
  var fits=c.all.filter(function(p){return me&&p.path!==here&&p.defaultCategory!==me.defaultCategory&&A&&A.fits&&A.fits(me,p)});
  var pair=take(related.concat(fits));
  var price=(me&&me.price)||0;
  var same=c.all.filter(function(p){return me&&p.defaultCategory&&p.defaultCategory===me.defaultCategory}).sort(function(a,b){return Math.abs((a.price||0)-price)-Math.abs((b.price||0)-price)});
  var also=take(same);
  var named=me&&me.brand&&!/^(n\/a|-)?$/i.test(String(me.brand).trim());
  var brand=named?take(c.all.filter(function(p){return p.brand===me.brand})):[];
  return [
   {id:'pair',title:'Hodí se k tomu',list:pair,after:'#description'},
   {id:'also',title:'Zákazníci kupovali také',list:also,after:'#ok97-review-block'},
   {id:'brand',title:named?'Další od značky '+me.brand:'',list:brand,after:'#manufacturerDescription'}
  ].filter(function(r){return r.title&&r.list.length>=MIN});
 }
 function place(tab,sec,after){
  var pane=after&&tab.querySelector(':scope>'+after);
  /* #tab-content is a flex column whose sections are put in order with `order`: the row takes the order of the
     section it follows, so it stands right after it, never next to the other rows */
  if(pane&&pane.offsetParent!==null){pane.parentNode.insertBefore(sec,pane.nextSibling);sec.style.order=getComputedStyle(pane).order;return}
  var last=0;[].forEach.call(tab.children,function(c){var o=parseInt(getComputedStyle(c).order,10)||0;if(o>last)last=o});
  sec.style.order=String(last+1);tab.appendChild(sec);
 }
 function build(tab,row,pages){
  var sec=el('section','okla-prow');sec.setAttribute('data-okla-prow',row.id);
  var heading=el('h2','homepage-group-title h4 okla-slider-heading okla-prow__title',row.title);
  var group=el('div','products products-block okla-prow__cards');
  sec.append(heading,group);
  return Promise.all(row.list.map(function(p){
   for(var i=0;i<pages.length;i++)if(pages[i][p.path])return Promise.resolve(pages[i][p.path]);
   return p.name?page('/vyhledavani/?string='+encodeURIComponent(p.name)).then(function(f){return f[p.path]||''}):Promise.resolve('');
  })).then(function(htmls){
   htmls.forEach(function(h){var n=h&&card(h);if(n)group.appendChild(n)});
   if(group.children.length<MIN)return false;
   place(tab,sec,row.after);
   try{window.__oklaSliderFor(group,heading)}catch(e){}
   return true;
  });
 }
 function run(){
  if(!pc.matches)return;
  var tab=document.querySelector('.p-detail #tab-content');
  if(!tab||!document.querySelector('.okla-prail')||typeof window.__oklaSliderFor!=='function'||!window.OKLA_V86_CATALOG||!window.oklaAddons){if(++tries<60)setTimeout(run,200);return}
  if(tab.querySelector('.okla-prow'))return;
  var c=catalog();if(!c.me)return;
  var urls=ownCats().slice(0,2);
  if(c.me.brand)urls.push('/znacka/'+norm(c.me.brand)+'/');
  urls.push('/');
  var rows=[];
  (window.oklaAddons.related?window.oklaAddons.related(location.pathname):Promise.resolve([])).then(function(native){
   rows=rowsFor(catalog(),native);if(!rows.length)return [];
   return Promise.all(urls.map(page));
  }).then(function(pages){
   if(!rows.length)return [];
   return Promise.all(rows.map(function(r){return build(tab,r,pages)}));
  }).then(function(done){
   if(done.some(Boolean))document.documentElement.classList.add('okla-has-prows');
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
