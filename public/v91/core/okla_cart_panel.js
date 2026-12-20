/* Okla – the cart panel on PC (okla_cart_panel.css). A click on the header's cart opens the cart beside the page - the
   same panel as "Zboží přidáno do košíku" (on the right, full height, 640 px, over the blurred page) - instead of
   leaving for /kosik/:
   - on top how far it is to free delivery (one plain bar, as in the cart);
   - the products: picture, name, the amount with - and +, the price and a cross that takes the line out (all through
     the shop's own cart actions, then everything is read again);
   - "Doplňte si k nákupu": up to six cards - the real accessories of the products in it first, then the wider choice
     of the product pages (okla_addons.js), each with "Přidat";
   - at the bottom the total, then "Pokračovat v nákupu" and "Pokračovat do košíku" side by side (as in "Zboží přidáno
     do košíku").
   The cart and the order steps themselves keep the plain link to /kosik/; phones keep theirs (the bottom bar). The
   panel reads the cart page (/kosik/) - the same source the hover preview used. */
(function(){
 'use strict';
 if(window.oklaCartPanel)return;
 var PC=window.matchMedia('(min-width:992px)');
 var LIMIT=0; /* zero means no confirmed free-delivery threshold */
 var T={
  cs:{title:'Košík',empty:'Košík je prázdný',loading:'Načítám košík…',error:'Košík se nepodařilo načíst',total:'Celkem',go:'Pokračovat do košíku',stay:'Pokračovat v nákupu',acc:'Doplňte si k nákupu',add:'Přidat',adding:'Přidávám…',remove:'Odebrat z košíku',less:'Ubrat kus',more:'Přidat kus',close:'Zavřít',left:'Ještě {x} do dopravy zdarma',done:'Doprava je na nás'},
  sk:{title:'Košík',empty:'Košík je prázdny',loading:'Načítavam košík…',error:'Košík sa nepodarilo načítať',total:'Celkom',go:'Pokračovať do košíka',stay:'Pokračovať v nákupe',acc:'Doplňte si k nákupu',add:'Pridať',adding:'Pridávam…',remove:'Odobrať z košíka',less:'Ubrať kus',more:'Pridať kus',close:'Zavrieť',left:'Ešte {x} do dopravy zadarmo',done:'Doprava je na nás'},
  en:{title:'Cart',empty:'Your cart is empty',loading:'Loading the cart…',error:'The cart could not be loaded',total:'Total',go:'Go to cart',stay:'Continue shopping',acc:'Complete your order',add:'Add',adding:'Adding…',remove:'Remove from cart',less:'One less',more:'One more',close:'Close',left:'{x} more to free delivery',done:'Delivery is on us'},
  hu:{title:'Kosár',empty:'A kosár üres',loading:'Kosár betöltése…',error:'A kosarat nem sikerült betölteni',total:'Összesen',go:'Tovább a kosárhoz',stay:'Vásárlás folytatása',acc:'Egészítse ki',add:'Hozzáad',adding:'Hozzáadás…',remove:'Eltávolítás',less:'Eggyel kevesebb',more:'Eggyel több',close:'Bezárás',left:'Még {x} az ingyenes szállításig',done:'A szállítást mi álljuk'}
 };
 function t(){var l=(window.oklaLang&&window.oklaLang.current)||document.documentElement.getAttribute('data-okla-lang')||'cs';return T[l]||T.cs}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function txt(s){return String(s||'').replace(/\s+/g,' ').trim()}
 function amount(s){var m=txt(s).match(/(\d[\d\s .]*(?:,\d+)?)/);return m?parseFloat(m[1].replace(/[\s .]/g,'').replace(',','.')):0}
 function money(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Kč'}
 function pathOf(u){try{var p=new URL(u,location.origin).pathname;return p.charAt(p.length-1)==='/'?p:p+'/'}catch(e){return ''}}
 function csrf(){try{return (window.shoptet&&shoptet.csrf&&shoptet.csrf.token)||''}catch(e){return ''}}
 var SVG=function(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'};
 var X='M6 6l12 12M18 6 6 18',MINUS='M5 12h14',PLUS='M12 5v14M5 12h14';
 function checkout(){return /^\/(kosik|objednavka)(\/|$)/.test(location.pathname)}

 var root=null,refs={},version=0,closing=0;
 function build(){
  if(root)return;
  root=el('div','okla-cpn');root.id='okla-cart-panel';
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','okla-cpn-title');root.hidden=true;
  root.setAttribute('data-okla-i18n-skip','');
  var overlay=el('div','okla-cpn__overlay');
  var box=el('aside','okla-cpn__box');
  var head=el('header','okla-cpn__head');
  var h=el('h2','okla-cpn__title');h.id='okla-cpn-title';
  var close=el('button','okla-cpn__close');close.type='button';close.innerHTML=SVG(X);
  head.append(h,close);
  var scroll=el('div','okla-cpn__scroll');
  var ship=el('div','okla-cpn__ship');ship.innerHTML='<p class="okla-cpn__ship-text"></p><div class="okla-cpn__track"><span class="okla-cpn__fill"></span></div>';
  var items=el('div','okla-cpn__items');
  var acc=el('section','okla-cpn__acc');acc.hidden=true;
  scroll.append(ship,items,acc);
  var foot=el('footer','okla-cpn__foot');
  var total=el('div','okla-cpn__total');var tl=el('span'),tv=el('strong');total.append(tl,tv);
  var go=el('a','okla-cpn__go');go.href='/kosik/';
  var stay=el('button','okla-cpn__stay');stay.type='button';
  var btns=el('div','okla-cpn__btns');btns.append(stay,go);
  foot.append(total,btns);
  box.append(head,scroll,foot);root.append(overlay,box);document.body.appendChild(root);
  refs={h:h,close:close,ship:ship,items:items,acc:acc,foot:foot,tl:tl,tv:tv,go:go,stay:stay,scroll:scroll};
  overlay.addEventListener('click',hide);close.addEventListener('click',hide);stay.addEventListener('click',hide);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root&&!root.hidden)hide()});
 }
 function words(){
  var w=t();refs.close.setAttribute('aria-label',w.close);refs.tl.textContent=w.total;
  /* the two ways on as in "Zboží přidáno do košíku": back to the shop on the left, on to the cart on the right */
  refs.go.innerHTML='<span></span>'+SVG('m9 18 6-6-6-6');refs.go.firstChild.textContent=w.go;
  refs.stay.innerHTML=SVG('m15 18-6-6 6-6')+'<span></span>';refs.stay.lastChild.textContent=w.stay;
 }
 function open(){
  build();words();
  clearTimeout(closing);root.classList.remove('is-closing');
  root.hidden=false;document.documentElement.classList.add('okla-cpn-lock');
  requestAnimationFrame(function(){root.classList.add('is-open')});
  load(true);
  try{refs.close.focus({preventScroll:true})}catch(e){}
 }
 function hide(){
  if(!root||root.hidden)return;
  root.classList.add('is-closing');
  closing=setTimeout(function(){root.hidden=true;root.classList.remove('is-open','is-closing');document.documentElement.classList.remove('okla-cpn-lock')},520);
 }

 /* the cart page, read: its lines with their own forms */
 function parse(html){
  var doc=new DOMParser().parseFromString(html,'text/html'),out=[];
  doc.querySelectorAll('table.cart-table tr.removeable,#cart-form tr.removeable').forEach(function(row){
   var a=row.querySelector('td.p-name a.main-link,td.p-name a[href]');if(!a)return;
   var img=row.querySelector('.cart-p-image img,td.cart-p-image img');
   var qf=row.querySelector('form.quantity-form,form[action*="setCartItemAmount"]'),inp=row.querySelector('input[name="amount"]');
   var fields=new URLSearchParams();if(qf)qf.querySelectorAll('input[name]').forEach(function(i){if(i.type!=='submit'&&i.type!=='button')fields.set(i.name,i.value)});
   var idIn=row.querySelector('input[name="itemId"]');
   var tot=row.querySelector('td.p-total .price-final,td.p-total [data-testid="cartPrice"],td.p-total .price');
   out.push({name:txt(a.textContent),href:a.getAttribute('href'),path:pathOf(a.getAttribute('href')),
    img:img?(img.getAttribute('data-src')||img.getAttribute('src')||''):'',
    amount:inp?(parseInt(inp.value,10)||1):1,action:(qf&&qf.getAttribute('action'))||'/action/Cart/setCartItemAmount/',fields:fields,
    itemId:idIn?idIn.value:(fields.get('itemId')||''),total:tot?amount(tot.textContent):0,totalText:tot?txt(tot.textContent).replace(/^.*?(\d)/,'$1'):''});
  });
  return out;
 }
 function load(first){
  var v=++version,w=t();
  if(first){refs.h.textContent=w.title;refs.items.replaceChildren(el('p','okla-cpn__msg',w.loading));refs.ship.hidden=true;refs.acc.hidden=true;refs.foot.hidden=true}
  return fetch('/kosik/',{credentials:'same-origin',cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('cart');return r.text()}).then(function(html){
   if(v!==version)return;
   render(parse(html));
  }).catch(function(){if(v===version)refs.items.replaceChildren(el('p','okla-cpn__msg',w.error))});
 }
 function post(url,body){
  var t2=csrf();if(t2&&!body.has('__csrf__'))body.set('__csrf__',t2);
  return fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','Accept':'application/json, text/html'},body:body.toString()})
   .then(function(r){if(!r.ok)throw new Error('cart action');return r});
 }
 /* the header's cart (its count and price) follows */
 function headerCart(){
  try{var s=window.shoptet;if(s&&s.cartShared&&typeof s.cartShared.getCartContent==='function')s.cartShared.getCartContent()}catch(e){}
  try{if(window.shoptet&&shoptet.cart&&typeof shoptet.cart.getCartContent==='function')shoptet.cart.getCartContent()}catch(e){}
 }
 function after(){headerCart();return load(false)}
 function setAmount(it,n,row){
  row.classList.add('is-busy');
  if(n<1)return remove(it,row);
  var f=new URLSearchParams(it.fields);f.set('amount',String(n));
  return post(it.action,f).then(after,function(){row.classList.remove('is-busy')});
 }
 function remove(it,row){
  row.classList.add('is-busy');
  var f=new URLSearchParams();f.set('itemId',it.itemId);
  return post('/action/Cart/deleteCartItem/',f).then(after,function(){row.classList.remove('is-busy')});
 }
 function addAccessory(it,btn,row){
  if(row.classList.contains('is-busy'))return;
  row.classList.add('is-busy');btn.textContent=t().adding;
  var f=new URLSearchParams();f.set('productId',it.pid);f.set('priceId',it.prc);f.set('amount','1');f.set('language','cs');
  /* the "Zboží přidáno do košíku" panel stays closed for this add */
  window.__oklaXsellAdding=true;
  post('/action/Cart/addCartItem/',f).then(function(){setTimeout(function(){window.__oklaXsellAdding=false},400);return after()},function(){window.__oklaXsellAdding=false;row.classList.remove('is-busy');btn.textContent=t().add});
 }

 /* a card's "Do košíku": into the cart through the shop's own cart action, quietly (no second panel), then read again */
 function addCard(it,btn,card){
  if(card.classList.contains('is-busy'))return;
  card.classList.add('is-busy');try{btn.disabled=true}catch(e){}
  var f=new URLSearchParams();f.set('productId',it.pid);f.set('priceId',it.prc);f.set('amount','1');f.set('language','cs');
  window.__oklaXsellAdding=true;
  post('/action/Cart/addCartItem/',f).then(function(){setTimeout(function(){window.__oklaXsellAdding=false},400);return after()},function(){window.__oklaXsellAdding=false;card.classList.remove('is-busy');try{btn.disabled=false}catch(e){}});
 }
 function line(it){
  var w=t(),row=el('div','okla-cpn__item');
  var pic=el('a','okla-cpn__pic');pic.href=it.href;pic.tabIndex=-1;pic.setAttribute('aria-hidden','true');
  if(it.img){var im=el('img');im.src=it.img;im.alt='';im.loading='lazy';pic.appendChild(im)}
  var name=el('a','okla-cpn__name',it.name);name.href=it.href;
  var qty=el('div','okla-cpn__qty');
  var minus=el('button','okla-cpn__step');minus.type='button';minus.innerHTML=SVG(MINUS);minus.setAttribute('aria-label',w.less);
  var val=el('span','okla-cpn__val',String(it.amount));
  var plus=el('button','okla-cpn__step');plus.type='button';plus.innerHTML=SVG(PLUS);plus.setAttribute('aria-label',w.more);
  qty.append(minus,val,plus);
  var price=el('strong','okla-cpn__price',it.total?money(it.total):it.totalText);
  var del=el('button','okla-cpn__del');del.type='button';del.innerHTML=SVG(X);del.setAttribute('aria-label',w.remove+': '+it.name);
  minus.addEventListener('click',function(){setAmount(it,it.amount-1,row)});
  plus.addEventListener('click',function(){setAmount(it,it.amount+1,row)});
  del.addEventListener('click',function(){remove(it,row)});
  row.append(pic,name,qty,price,del);
  return row;
 }
 function ship(sum){
  var w=t(),info=null;
  try{var dl=window.dataLayer||[];for(var i=dl.length-1;i>=0;i--){var s=dl[i]&&dl[i].shoptet;if(s&&s.cartInfo){info=s.cartInfo;break}}}catch(e){}
  var limit=info&&+info.freeShippingFrom>0?+info.freeShippingFrom:LIMIT;
  if(!(limit>0)){refs.ship.hidden=true;return;}
  var left=Math.max(0,limit-sum),done=left<=0;
  var p=refs.ship.querySelector('.okla-cpn__ship-text');p.textContent='';
  if(done)p.textContent=w.done;
  else{var parts=w.left.split('{x}'),b=el('strong',null,money(left));p.append(document.createTextNode(parts[0]),b,document.createTextNode(parts[1]||''))}
  refs.ship.classList.toggle('is-done',done);
  var fill=refs.ship.querySelector('.okla-cpn__fill'),wv=(limit>0?Math.min(1,sum/limit)*100:100).toFixed(1)+'%';
  if(refs.ship.hidden){refs.ship.hidden=false;fill.style.width='0%';requestAnimationFrame(function(){requestAnimationFrame(function(){fill.style.width=wv})})}
  else fill.style.width=wv;
 }
 var accRun=0;
 /* "Doplňte si k nákupu": up to six cards, three in a row - the products' real accessories first, then the wider choice
    the product pages offer with them (okla_addons.js pick()), never a product already in the cart */
 function accessories(list){
  var w=t(),box=refs.acc,run=++accRun,A=window.oklaAddons;
  if(!list.length||!A){box.hidden=true;return}
  var paths=list.map(function(i){return i.path}),N=6;
  var asks=paths.map(function(p){return A.accessories?A.accessories(p,paths,N).then(null,function(){return null}):Promise.resolve(null)})
   .concat(paths.map(function(p){return A.pick?A.pick(p,paths,N).then(null,function(){return null}):Promise.resolve(null)}));
  Promise.all(asks).then(function(lists){
   if(run!==accRun)return;
   var seen={},items=[];paths.forEach(function(p){seen[p]=1});
   lists.forEach(function(l){(l||[]).forEach(function(it){var k=pathOf(it.href);if(!seen[k]&&items.length<N&&it.pid&&it.prc){seen[k]=1;items.push(it)}})});
   box.textContent='';box.hidden=!items.length;if(!items.length)return;
   box.appendChild(el('h3','okla-cpn__acc-title',w.acc));
   /* the site's one product card (okla_card.js), as in "Zboží přidáno do košíku" */
   var grid=el('div','okla-cpn__cards okc-on-grey');
   items.forEach(function(it){
    var card;
    if(window.oklaCardBuild){
     card=window.oklaCardBuild({url:it.href,name:it.name,image:it.img,price:it.price,stock:'Skladem',stockClass:'okc-stock--in',onAdd:function(b){addCard(it,b,card)}});
    }else{
     card=el('div','okla-cpn__card');
     var pic=el('a','okla-cpn__card-pic');pic.href=it.href;if(it.img){var im=el('img');im.src=it.img;im.alt='';pic.appendChild(im)}
     var nm=el('a','okla-cpn__card-name',it.name);nm.href=it.href;
     var btn=el('button','okla-cpn__card-add',w.add);btn.type='button';btn.addEventListener('click',function(){addCard(it,btn,card)});
     card.append(pic,nm,el('span','okla-cpn__card-price',money(it.price)),btn);
    }
    grid.appendChild(card);
   });
   box.appendChild(grid);
  });
 }
 function render(list){
  var w=t(),count=list.reduce(function(s,i){return s+i.amount},0),sum=list.reduce(function(s,i){return s+i.total},0);
  refs.h.textContent=w.title+(count?' ('+count+')':'');
  if(!list.length){
   refs.items.replaceChildren(el('p','okla-cpn__msg',w.empty));refs.ship.hidden=true;refs.acc.hidden=true;refs.foot.hidden=false;
   refs.foot.classList.add('is-empty');return;
  }
  refs.foot.classList.remove('is-empty');refs.foot.hidden=false;
  refs.items.replaceChildren.apply(refs.items,list.map(line));
  refs.tv.textContent=money(sum);
  ship(sum);accessories(list);
 }

 /* the header's cart on PC: opens the panel (not on the cart and the order steps themselves; a click with Ctrl / Cmd /
    Shift or the middle button keeps the browser's own new tab) - captured before the hover preview's own handler */
 document.addEventListener('click',function(e){
  var c=e.target&&e.target.closest&&e.target.closest('#header .header-top .okla-exact-header > a.cart-count');
  if(!c||!PC.matches||checkout()||e.button>0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  open();
 },true);
 /* a change of the cart elsewhere while the panel is open (e.g. "Zboží přidáno do košíku"): read it again */
 document.addEventListener('ShoptetCartUpdated',function(){if(root&&!root.hidden)setTimeout(function(){load(false)},150)});
 PC.addEventListener&&PC.addEventListener('change',function(){if(!PC.matches)hide()});

 window.oklaCartPanel={open:open,close:hide};
 /* coming from an emptied cart page (okla_empty_states.js): the empty cart shows here, in the panel */
 try{if(sessionStorage.getItem('okla-cpn-open')){sessionStorage.removeItem('okla-cpn-open');if(PC.matches&&!checkout()){if(document.body)open();else document.addEventListener('DOMContentLoaded',open,{once:true})}}}catch(e){}
})();
