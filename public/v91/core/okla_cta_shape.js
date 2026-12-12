/* Okla CTA shape. On top of the blue CTA palette (okla_all_cta_blue.css):
   1. A cart pictogram on the LEFT of every "do košíku / přidat do košíku" button.
   2. One corner rounding (RADIUS) on every button of the shop - commerce CTAs, form submits, page CTAs.
   Done with inline styles / a prepended inline SVG, so it beats every stylesheet
   rule regardless of specificity and survives the shop's own re-renders. */
(function(){
 'use strict';
 if(window.__oklaCtaShapeV1)return;window.__oklaCtaShapeV1=true;

 /* 8px on PC; a phone gets pills - the stylesheet sets --okla-cta-r (okla_mobile_app.css) */
 var RADIUS='var(--okla-cta-r,8px)';
 /* The "Do košíku" in product previews (listing / carousel cards, the cart drawer's suggestions) is styled entirely
    in CSS (okla_product_commerce.css: square corners, no icon, a fixed size), so this script leaves it alone - setting
    its size or adding an icon after load is what made it jump in width. */
 /* our shared product card's button (okla_card.js, .okc-add) draws its own cart: never decorated here. Without it the
    cart's suggestions (whose script strips this icon) and this script added and removed the icon for ever and froze
    the cart page on PC */
 var CARD_SEL='.okc-add,.product .p-tools .btn-cart,.product .p-tools .add-to-cart-button,#okla-cart-recs .ocr-btn';
 function isCard(b){return b.matches(CARD_SEL)&&!b.closest('#product-detail-form')}
 /* every button gets the same corner */
 var RADIUS_SEL='.btn-primary,.btn-conversion,.btn-cart,.add-to-cart-button,.okla-green-cta,.okla-m-buybar__btn,.okla-dbb__btn,#okla-cart-preview .okla-cp__go,.next-step-forward,.next-step-finish,.okla-ord-btn--track,.btn:not(.okla-hsearch__btn),.okla-hero__cta,.okla-warranty-button,.okn-button,.okla-promo-btn,.oka-c-btn,.ohb-btn,.okla-social-btn,.okla-os-lookup__btn,.okla-rk__submit,#okla-cart-drawer .okla-cd__btn,.loadMore__button,.okla-lang-pill';
 /* only the real add-to-cart buttons get the cart icon */
 var ICON_SEL='.btn-cart,.add-to-cart-button';
 /* the phone's top bar while scrolling a product: the words alone, no pictogram (the shop's wish, 2026-12-12) */
 var CART_SEL='.btn-cart,.add-to-cart-button,.okla-m-buybar__btn';

 /* Only the navy "Otevřít filtr" is recoloured — the Okla blue, via its own
    button variables (colour only, size/shape untouched). Every other button
    keeps its own colour: green stays green. */
 /* The filter toggle in the shop's one button blue, like every other button. */
 var FILTER_BLUE='#0859d8';
 function filterBlue(){
  document.querySelectorAll('.unveil-button').forEach(function(b){
   /* Drive the button variables … */
   b.style.setProperty('--okla-button-rest-background',FILTER_BLUE,'important');
   b.style.setProperty('--okla-button-rest-border',FILTER_BLUE,'important');
   b.style.setProperty('--okla-button-rest-color','#fff','important');
   /* …and, because the theme paints a navy `background` directly (beating the
      variable) and lightens it on :hover, pin the real colours inline. An inline
      !important beats every stylesheet rule — rest AND hover — so the button is
      one flat deeper blue with no hover change at all. */
   b.style.setProperty('background',FILTER_BLUE,'important');
   b.style.setProperty('background-color',FILTER_BLUE,'important');
   b.style.setProperty('background-image','none','important');
   b.style.setProperty('border-color',FILTER_BLUE,'important');
   b.style.setProperty('color','#fff','important');
   b.style.setProperty('box-shadow','none','important');
   b.style.setProperty('transition','none','important');
   b.style.setProperty('-webkit-tap-highlight-color','transparent','important');
  });
 }

 var NS='http://www.w3.org/2000/svg';
 function cartSvg(){
  var s=document.createElementNS(NS,'svg');
  s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','okla-cta-cart');s.setAttribute('aria-hidden','true');
  s.setAttribute('fill','currentColor');
  /* inline !important beats the stylesheet rules that hide cart glyphs inside these buttons */
  s.style.setProperty('display','inline-block','important');
  s.style.setProperty('width','18px','important');
  s.style.setProperty('height','18px','important');
  s.style.setProperty('min-width','18px','important');
  s.style.setProperty('margin','0 8px 0 0','important');
  s.style.setProperty('flex','0 0 auto','important');
  s.style.setProperty('opacity','1','important');
  s.style.setProperty('visibility','visible','important');
  s.style.setProperty('vertical-align','middle','important');
  s.style.setProperty('color','inherit','important');
  /* the shop's one cart pictogram (the product cards' --okla-card-btn-cart), filled in the button's text colour */
  s.setAttribute('data-okla-nogrid','');[['path',{d:'M1.75 3.6c0-.55.45-1 1-1h1.9c.78 0 1.45.54 1.62 1.3l.28 1.3h14.08c.98 0 1.7.93 1.45 1.88l-1.66 6.35a2.3 2.3 0 0 1-2.22 1.72H8.38l.27 1.25h9.6a1 1 0 1 1 0 2H7.85c-.47 0-.88-.33-.98-.79L4.4 4.6H2.75c-.55 0-1-.45-1-1Z'}],['circle',{cx:'9.1',cy:'20.2',r:'1.75'}],['circle',{cx:'17.4',cy:'20.2',r:'1.75'}]].forEach(function(d){var n=document.createElementNS(NS,d[0]);for(var k in d[1])n.setAttribute(k,d[1][k]);n.style.setProperty('fill','currentColor','important');n.style.setProperty('stroke','none','important');s.appendChild(n)});
  return s;
 }

 /* roots: the whole document on the full passes, only the newly added elements otherwise (a full scan on every change
    anywhere in the page cost ~0.8 s of a phone's main thread while the page was being built) */
 function each(roots,sel,fn){
  for(var r=0;r<roots.length;r++){var root=roots[r];
   if(root.nodeType===1){if(root.matches(sel))fn(root);else{var up=root.parentElement&&root.parentElement.closest(sel);if(up)fn(up)}}
   var list=root.querySelectorAll(sel);for(var i=0;i<list.length;i++)fn(list[i]);
  }
 }
 function radius(b){
  if(isCard(b)||b.closest('#okla-v61-bottom,#okla-v61-drawer .okm61-drawer-close'))return;
  /* the quantity stepper's +/- are one rounded unit drawn by CSS: no corners of their own */
  /* PC sign-in page: its pill buttons are drawn by okla_auth_pages.css */
  if(document.documentElement.classList.contains('okla-lw-on')&&b.closest('body.in-login main#content')){b.style.removeProperty('border-radius');b.style.removeProperty('-webkit-border-radius');return}
  if(b.closest('.quantity')){b.style.removeProperty('border-radius');b.style.removeProperty('-webkit-border-radius');return}
  /* "Do košíku" keeps its 8 px corners on a phone too (the shop's wish); the rest follow --okla-cta-r */
  var r=(b.matches(CART_SEL)||b.closest('.search,.search-form,.okla-hsearch,form[role=search]'))?'8px':RADIUS; /* searches keep their 8 px too */
  b.style.setProperty('border-radius',r,'important');
  b.style.setProperty('-webkit-border-radius',r,'important');
 }
 function icon(b){
  if(isCard(b))return;
  b.style.setProperty('display','inline-flex','important');
  b.style.setProperty('align-items','center','important');
  b.style.setProperty('justify-content','center','important');
  /* the product's own big "Přidat do košíku": the words alone, no pictogram (the shop's wish) */
  if(b.closest('#product-detail-form, .p-detail .p-info-wrapper')){
   var own=b.querySelectorAll('svg');for(var j=0;j<own.length;j++){if(own[j].classList.contains('okla-cta-cart'))own[j].remove();else own[j].style.setProperty('display','none','important')}
   return;
  }
  if(b.querySelector(':scope > svg.okla-cta-cart'))return; /* already has our icon */
  var svgs=b.querySelectorAll('svg');                            /* hide the shop's own cart glyph */
  for(var i=0;i<svgs.length;i++){if(!svgs[i].classList.contains('okla-cta-cart'))svgs[i].style.setProperty('display','none','important')}
  b.insertBefore(cartSvg(),b.firstChild);
 }
 var busy=false;
 function decorate(roots){
  if(busy)return;busy=true;
  roots=roots||[document];
  try{
   if(roots[0]===document)filterBlue();else each(roots,'.unveil-button',function(){filterBlue()});
   each(roots,RADIUS_SEL,radius);
   each(roots,ICON_SEL,icon);
  }catch(e){}
  busy=false;
 }
 var queue=[],pending=false;
 function flush(){pending=false;var roots=queue;queue=[];
  /* drop roots inside other roots and roots no longer in the page */
  roots=roots.filter(function(r){if(!r.isConnected)return false;for(var i=0;i<roots.length;i++)if(roots[i]!==r&&roots[i].contains(r))return false;return true});
  if(roots.length)decorate(roots);
 }
 function full(){decorate([document])}

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',full);else full();
 window.addEventListener('load',full);
 try{var mo=new MutationObserver(function(list){
  if(busy)return;
  for(var i=0;i<list.length;i++){var add=list[i].addedNodes;for(var j=0;j<add.length;j++){var n=add[j];
   if(n.nodeType!==1||n.namespaceURI===NS)continue;   /* our own pictogram, text */
   queue.push(n);
  }}
  if(queue.length&&!pending){pending=true;requestAnimationFrame(flush)}
 });mo.observe(document.body||document.documentElement,{childList:true,subtree:true});}catch(e){}
 setTimeout(full,2000);
})();
