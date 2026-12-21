/* Okla – product detail content switcher (like kratas.cz).
   The existing sections under the product – description, reviews and
   parameters – keep their content and look, and a product with its own questions gets a fourth, "Časté dotazy"
   (okla_faq.js); only the switching changes:
   - desktop: equal tabs, the active one is a white tab joined to the
     white content panel below it;
   - phone: blue rows under each other (description, parameters, reviews, questions), each opens and closes on its own;
     the product description is open at first.
   Discussion is not offered. This module owns the switching: its capture-phase
   listener handles the tab clicks before the older native/okla_detail handlers,
   and a pane is shown only by the .okla-ptab-open class. */
(function(){
 'use strict';
 if(window.__oklaDetailTabsV1)return;window.__oklaDetailTabsV1=true;
 /* PC and tablet: tabs; phones: the three sections as rows under each other that open and close on their own */
 var PHONE=window.matchMedia('(max-width:767px)');
 /* PC (from 992 px): no tabs - every section open, one under another (like Best Buy), and a product card on the right */
 var SECS=window.matchMedia('(min-width:992px)');
 var NS='http://www.w3.org/2000/svg';
 function chevron(){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');var p=document.createElementNS(NS,'path');p.setAttribute('d','m6 9 6 6 6-6');s.appendChild(p);return s}
 /* the description starts straight with its content: no "Detailní popis produktu"
    caption and no repeated product name (the title is already above the image) */
 function norm(t){return (t||'').replace(/\s+/g,' ').trim().toLowerCase()}
 function tidyDescription(){
  var d=document.getElementById('description');if(!d)return;
  [].slice.call(d.querySelectorAll('.basic-description > h2, .basic-description > h3, .description-inner > h2, .description-inner > h3')).forEach(function(h){
   if(/^detailn[ií] popis/.test(norm(h.textContent)))h.classList.add('okla-ptab-hidden-el');
  });
  var title=document.querySelector('#content .p-detail-inner-header h1');var name=title&&norm(title.textContent);
  if(!name)return;
  [].slice.call(d.querySelectorAll('.okla-rich-intro h1, .okla-rich-intro h2, .basic-description > h1, .basic-description > h2, .okla-rich > h1, .okla-rich > h2')).forEach(function(h){
   if(norm(h.textContent)===name)h.classList.add('okla-ptab-hidden-el');
  });
  [].slice.call(d.querySelectorAll('.okla-rich-intro')).forEach(function(intro){
   var rest=[].slice.call(intro.children).filter(function(c){return !c.classList.contains('okla-ptab-hidden-el')&&norm(c.textContent)});
   if(!rest.length)intro.classList.add('okla-ptab-hidden-el');
  });
 }
 function setup(){
  var tabs=document.querySelector('#content ul.p-detail-tabs'),content=document.querySelector('#content #tab-content');
  if(!tabs||!content)return false;
  if(tabs.dataset.oklaTabs==='1')return true;
  /* okla_detail.js adds the review/parameters tabs first; wait for it */
  if(tabs.dataset.ok97Formatted!=='1')return false;
  var wrapper=tabs.closest('.shp-tabs-wrapper')||content.parentElement;
  /* "Časté dotazy" (okla_faq.js), the fourth, for a product that has its questions; gone again if they do not come */
  if(window.oklaFaqHas&&window.oklaFaqHas()&&!document.getElementById('okla-faq-pane')){
   var fli=document.createElement('li');fli.className='shp-tab okla-faq-tab';fli.setAttribute('role','none');
   var fa=document.createElement('a');fa.className='shp-tab-link';fa.href='#okla-faq-pane';fa.setAttribute('role','tab');fa.setAttribute('aria-selected','false');fa.textContent='Časté dotazy';
   fli.appendChild(fa);tabs.appendChild(fli);
   var fp=document.createElement('div');fp.className='tab-pane fade okla-faq-pane';fp.id='okla-faq-pane';content.appendChild(fp);
   window.oklaFaqMount(fp).then(function(list){
    if(list&&list.length)return;
    fli.style.display='none';fp.classList.add('okla-ptab-hidden');
    var h=fp.previousElementSibling;if(h&&h.classList.contains('okla-ptab-head'))h.style.display='none';
   });
  }
  var items=[];
  [].slice.call(tabs.children).forEach(function(li){
   var a=li.querySelector('a');if(!a)return;
   var id=(a.getAttribute('href')||'').replace(/^[^#]*#/,'');
   /* discussion is not offered; Shoptet's own rating tab is folded into our "Hodnocení" (okla_detail.js) */
   var isDiscussion=/discussion|diskuz|ratingTab/i.test(id+' '+li.className+' '+(li.getAttribute('data-testid')||''));
   var pane=id&&document.getElementById(id);
   if(isDiscussion){li.style.display='none';li.classList.add('okla-ptab-hidden');if(pane)pane.classList.add('okla-ptab-hidden');return}
   if(!pane||!content.contains(pane))return;
   var isDesc=/description/.test(id);
   if(isDesc&&!a.querySelector('.okla-tab-label')){var lab=document.createElement('span');lab.className='okla-tab-label';lab.textContent='Popis produktu';a.appendChild(lab)}
   items.push({li:li,a:a,pane:pane,id:id,label:isDesc?'Popis produktu':(a.textContent||'').trim(),desc:isDesc});
  });
  if(!items.length)return true;
  /* order: description, parameters, reviews (the li elements are moved, their listeners stay) */
  var rank=function(it){return it.desc?0:/param/i.test(it.id)?1:/review|rating|hodnoc/i.test(it.id)?2:3};
  items.sort(function(a,b){return rank(a)-rank(b)});
  items.forEach(function(it){tabs.appendChild(it.li)});
  tidyDescription();
  /* panes that are not one of the tabs (e.g. discussion) stay hidden */
  [].slice.call(content.children).forEach(function(n){if(n.classList.contains('tab-pane')&&!items.some(function(it){return it.pane===n}))n.classList.add('okla-ptab-hidden')});
  items.forEach(function(it,i){
   var head=document.createElement('button');head.type='button';head.className='okla-ptab-head';
   head.setAttribute('aria-expanded','false');head.setAttribute('aria-controls',it.pane.id);
   var t=document.createElement('span');t.className='okla-ptab-title';t.textContent=it.label;head.appendChild(t);
   var c=document.createElement('span');c.className='okla-ptab-chev';c.appendChild(chevron());head.appendChild(c);
   head.style.order=String(i*2);it.pane.style.order=String(i*2+1);
   content.insertBefore(head,it.pane);it.head=head;
   /* the section's own heading repeating the row's name ("Parametry" under the "Parametry" row) is left out on phones */
   var own=it.pane.querySelector('h2,h3');
   if(own&&norm(own.textContent)===norm(it.label)&&own.getBoundingClientRect().top-it.pane.getBoundingClientRect().top<80)own.classList.add('okla-ptab-dup');
   head.addEventListener('click',function(){if(SECS.matches)return;setOpen(it,!it.pane.classList.contains('okla-ptab-open'))});
  });
  function setOpen(it,open){
   it.pane.classList.toggle('okla-ptab-open',open);
   it.pane.classList.toggle('active',open);it.pane.classList.toggle('in',open);
   it.head.classList.toggle('is-open',open);it.head.setAttribute('aria-expanded',open?'true':'false');
  }
  function activate(it){
   if(SECS.matches){items.forEach(function(x){setOpen(x,true)});return}
   items.forEach(function(x,i){
    var on=x===it;
    x.li.classList.toggle('active',on);x.a.setAttribute('aria-selected',on?'true':'false');
    setOpen(x,on);
    if(on)wrapper.setAttribute('data-okla-active',i===0?'first':(i===items.length-1?'last':'mid'));
   });
  }
  tabs.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('a');if(!a||!tabs.contains(a))return;
   var it=items.find(function(x){return x.a===a});if(!it)return;
   e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();
   if(SECS.matches){goTo(it.head,true);return}
   activate(it);
  },true);
  /* start: the tab Shoptet marked active, a matching #hash, else the description */
  var hash=(location.hash||'').slice(1);
  var start=items.find(function(x){return hash&&x.id===hash})||items.find(function(x){return x.li.classList.contains('active')})||items[0];
  /* phones: open the addressed section, otherwise start with the product description */
  if(PHONE.matches){
   var phoneStart=items.find(function(x){return hash&&x.id===hash})||items.find(function(x){return x.desc})||items[0];
   items.forEach(function(x){setOpen(x,x===phoneStart)});
  }
  else activate(start);
  function onChange(){
   wrapper.classList.toggle('okla-psecs',SECS.matches);
   if(SECS.matches){activate(null);sections();return}
   if(PHONE.matches)return;
   var open=items.filter(function(x){return x.pane.classList.contains('okla-ptab-open')});
   activate(open[0]||items[0]);
  }
  if(PHONE.addEventListener)PHONE.addEventListener('change',onChange);else if(PHONE.addListener)PHONE.addListener(onChange);
  if(SECS.addEventListener)SECS.addEventListener('change',onChange);else if(SECS.addListener)SECS.addListener(onChange);
  /* PC: scroll so the section's name sits just under the top buy bar */
  function goTo(el,smooth){
   var bar=document.querySelector('.okla-dbb'),h=bar?bar.getBoundingClientRect().height:0;
   scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-(h||70)-16),behavior:smooth?'smooth':'instant'});
  }
  /* PC: the long description shows its first part with "Zobrazit celý popis" (Best Buy's "See more") */
  function clamp(){
   items.forEach(function(it){
    if(!it.desc||it.pane.dataset.oklaClamp)return;
    if(it.pane.scrollHeight<1300)return;
    it.pane.dataset.oklaClamp='1';it.pane.classList.add('okla-sec-clamp');
    var b=document.createElement('button');b.type='button';b.className='okla-sec-more';
    var l=document.createElement('span');b.appendChild(l);b.appendChild(chevron());
    function label(){var open=it.pane.classList.contains('is-open');l.textContent=open?'Zobrazit méně':'Zobrazit celý popis';b.setAttribute('aria-expanded',open?'true':'false')}
    b.addEventListener('click',function(){
     var open=!it.pane.classList.contains('is-open');it.pane.classList.toggle('is-open',open);label();
     if(!open)goTo(it.head,false);
    });
    label();it.pane.appendChild(b);
   });
  }
  function sections(){
   if(!SECS.matches)return;
   clamp();
   /* the card's builder is defined further down this file: wait a tick when this runs first */
   setTimeout(function(){
    if(!SECS.matches||wrapper.querySelector('.okla-prail')||!window.oklaProductRail)return;
    var row=content.closest('.row');if(row)row.appendChild(window.oklaProductRail());
   },0);
  }
  wrapper.classList.toggle('okla-psecs',SECS.matches);
  if(SECS.matches){activate(null);sections();addEventListener('load',function(){clamp()})}
  wrapper.style.setProperty('--okla-ptabs-n',String(items.length));
  wrapper.classList.add('okla-ptabs');
  /* the line under the tabs runs across the whole white page card: its overhang on both sides */
  function line(){
   var card=document.getElementById('content-wrapper')||document.body,c=card.getBoundingClientRect(),t=content.getBoundingClientRect();
   if(!t.width)return;
   content.style.setProperty('--okla-pt-l',Math.max(0,Math.round(t.left-c.left))+'px');
   content.style.setProperty('--okla-pt-r',Math.max(0,Math.round(c.right-t.right))+'px');
  }
  line();addEventListener('resize',line);addEventListener('load',line);setTimeout(line,800);
  tabs.dataset.oklaTabs='1';
  return true;
 }
 function start(){
  if(setup())return;
  var tries=0;
  var mo=new MutationObserver(function(){if(setup()||++tries>80)mo.disconnect()});
  mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-ok97-formatted']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* PC: the card in the right column under the buy box (like Best Buy's): picture, name, rating, price, stock,
   "Do košíku" (it clicks Shoptet's own button, so quantity, variants and the cart drawer work as usual; a sold-out
   product gets "Hlídat dostupnost") and "Zpět nahoru". The price and stock follow the page's own (variants change them). */
(function(){
 'use strict';
 var NS='http://www.w3.org/2000/svg';
 function q(s,r){return (r||document).querySelector(s)}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function txt(n){return n?(n.textContent||'').replace(/\s+/g,' ').trim():''}
 function svg(d){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');d.split('|').forEach(function(x){var p=document.createElementNS(NS,'path');p.setAttribute('d',x);s.appendChild(p)});return s}
 var CART='M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2|M9 20.5h.01|M17 20.5h.01',BELL='M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 1.8H4.2z|M10 21a2.2 2.2 0 0 0 4 0',UP='M12 19V5|m5 12 7-7 7 7';
 window.oklaProductRail=function(){
  var aside=el('aside','okla-prail');aside.setAttribute('aria-label','Produkt');
  var card=el('div','okla-prail__card');aside.appendChild(card);
  var top=function(){scrollTo({top:0,behavior:'smooth'})};
  var img=q('.p-detail .p-main-image img')||q('.p-detail .p-image img');
  var pic=el('div','okla-prail__pic');pic.addEventListener('click',top);
  if(img){var im=el('img');im.src=img.currentSrc||img.src;im.alt='';im.loading='lazy';pic.appendChild(im)}
  card.appendChild(pic);
  card.appendChild(el('p','okla-prail__name',txt(q('#content .p-detail h1'))));
  var avg=txt(q('#ratingTab .rate-average')),v=parseFloat(avg.replace(',','.'));
  if(v>0){
   var rate=el('div','okla-prail__rate'),st=el('span','okla-prail__stars');st.setAttribute('aria-hidden','true');
   for(var i=1;i<=5;i++)st.appendChild(el('span',v>=i-.25?'':'is-off','★'));
   var cnt=(txt(q('#ratingTab .stars-label span')).match(/\d+/)||[''])[0];
   rate.append(st,el('span',null,avg+(cnt?' ('+cnt+')':'')));card.appendChild(rate);
  }
  var price=el('div','okla-prail__price'),stock=el('div','okla-prail__stock'),btn=el('button','okla-prail__btn');btn.type='button';
  card.append(price,stock,btn);
  var up=el('button','okla-prail__top');up.type='button';up.append(svg(UP),el('span',null,'Zpět nahoru'));up.addEventListener('click',top);card.appendChild(up);
  var native=q('#product-detail-form .add-to-cart button.add-to-cart-button')||q('.p-detail .add-to-cart button.add-to-cart-button');
  btn.addEventListener('click',function(){
   if(btn.classList.contains('is-watch')){if(window.oklaOpenWatch)window.oklaOpenWatch();return}
   if(native&&!native.disabled)native.click();
  });
  function sync(){
   price.textContent=txt(q('#product-detail-form .p-final-price-wrapper .price-final')||q('.p-info-wrapper .price-final'));
   var av=q('#product-detail-form .availability-value')||q('.p-info-wrapper .availability-value');
   var label=txt(av&&(q('.availability-label',av)||av));
   var out=!native||native.disabled||/nedostupn|vyprodán|není skladem/i.test(label);
   stock.textContent=label;stock.classList.toggle('is-out',out);
   btn.replaceChildren();btn.classList.toggle('is-watch',out);
   btn.append(svg(out?BELL:CART),el('span',null,out?'Hlídat dostupnost':'Do košíku'));
  }
  sync();
  var src=q('#product-detail-form .p-final-price-wrapper')||q('#product-detail-form');
  if(src)new MutationObserver(sync).observe(src,{childList:true,characterData:true,subtree:true});
  if(native)new MutationObserver(sync).observe(native,{attributes:true,attributeFilter:['disabled','class']});
  return aside;
 };
})();

/* the pill switch's white pill slides to the clicked tab: one element moved by a spring (mass 1, stiffness 520,
   damping just under critical) - quick, smooth, a hint of settle, like a real object; no hover look */
(function(){
 'use strict';
 if(window.__oklaPtabSlide)return;window.__oklaPtabSlide=1;
 var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function init(ul){
  if(ul.__oklaInd)return;ul.__oklaInd=1;
  var ind=document.createElement('li');ind.className='okla-ptab-ind';ind.setAttribute('aria-hidden','true');ind.setAttribute('role','presentation');
  ul.insertBefore(ind,ul.firstChild);
  var x=0,w=0,vx=0,vw=0,tx=0,tw=0,raf=0,last=0,placed=false;
  var K=520,C=2*Math.sqrt(K)*0.82;
  function draw(){ind.style.setProperty('transform','translateX('+x.toFixed(2)+'px)','important');ind.style.setProperty('width',Math.max(0,w).toFixed(2)+'px','important')}
  function target(){
   var a=ul.querySelector(':scope > li.active > a');if(!a)return false;
   /* layout offsets, not screen rectangles: on PC the page is drawn scaled (zoom), the bar moves in layout pixels */
   var li=a.parentElement;if(!a.offsetWidth)return false;
   if(li.offsetParent===ul&&a.offsetParent===li){tx=li.offsetLeft+a.offsetLeft;tw=a.offsetWidth;return true}
   var u=ul.getBoundingClientRect(),r=a.getBoundingClientRect(),z=ul.offsetWidth?u.width/ul.offsetWidth:1;
   tx=(r.left-u.left)/z-ul.clientLeft;tw=r.width/z;return true;
  }
  function step(t){
   var dt=Math.min(0.032,(t-last)/1000||0.016);last=t;
   var n=4,h=dt/n;
   for(var i=0;i<n;i++){vx+=(-K*(x-tx)-C*vx)*h;x+=vx*h;vw+=(-K*(w-tw)-C*vw)*h;w+=vw*h}
   draw();
   if(Math.abs(x-tx)<0.3&&Math.abs(vx)<2&&Math.abs(w-tw)<0.3&&Math.abs(vw)<2){x=tx;w=tw;vx=vw=0;draw();raf=0;return}
   raf=requestAnimationFrame(step);
  }
  function go(animate){
   if(!target())return;
   if(!placed||!animate||REDUCED){cancelAnimationFrame(raf);raf=0;x=tx;w=tw;vx=vw=0;draw();placed=true;ul.classList.add('okla-ptab-sliding');return}
   if(!raf){last=performance.now();raf=requestAnimationFrame(step)}
  }
  go(false);
  new MutationObserver(function(){go(true)}).observe(ul,{subtree:true,attributes:true,attributeFilter:['class']});
  if(window.ResizeObserver)new ResizeObserver(function(){go(false)}).observe(ul);
  addEventListener('load',function(){go(false)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){go(false)});
 }
 function find(){var ul=document.querySelector('#content .okla-ptabs ul.p-detail-tabs');if(ul){init(ul);return true}return false}
 if(!find()){var n=0,iv=setInterval(function(){if(find()||++n>60)clearInterval(iv)},250)}
})();
