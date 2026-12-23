/* Okla – kill the washed-out grey texts. Shoptet scatters many greyish text
   colours around (#4d4d4d body copy, #767676 links, #636b75 breadcrumbs, #888
   captions, #9aa6b5 …). This pass finds every element whose *own* text is a low
   -saturation grey and repaints it: the prominent greys to a strong near-black,
   the lighter ones to a softer black, so the page reads crisp but keeps a mild
   hierarchy. Brand colours (blue links, green stock, red prices) are untouched
   because they are not grey, and controls / widgets / the price-slider label are
   skipped on purpose. */
(function(){
 'use strict';
 if(window.__oklaTextContrast)return;window.__oklaTextContrast=true;

 var BLACK='#1a1a1a';   /* prominent grey -> near-black            */
 var SOFT ='#555555';
 /* (a grey heading becomes our navy, like every dark heading - okla_unify.css) */   /* lighter grey   -> weaker ("slabší") black */

 /* A colour counts as grey when R,G,B are close together (low saturation) and
    the brightness is neither almost-black (already fine) nor near-white. */
 function grey(r,g,b){
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),lum=(r+g+b)/3;
  return (mx-mn)<=30 && lum>=70 && lum<=215 ? lum : -1;
 }

 /* Leave form controls, buttons, icons, the chatbot/cart widgets and the
    deliberate light "CENA" slider label exactly as they are. */
 function skip(e){
  return e.closest('input,textarea,select,option,button,.btn,.unveil-button,[contenteditable],svg,'
   +'okla-ai-chat,#okla-cart-modal,#okla-cart-preview,#okla-v61-bottom,.slider-wrapper h4,[class*="placeholder"],'
   /* subcategories (sidebar, tiles, header panel) have their own colours */
   +'#categories .categories>ul,ul.subcategories,.okcb-panel,'
   /* the product page's short description keeps the reference grey (#6e6e6e, 5.1 : 1 - okla_product_look.css) */
   +'.ok89-detail .p-detail .p-short-description,'
   /* the client centre's text menu keeps its deliberate grey for the pages that are not open (2026-12-12) */
   +'.okla-acc-nav,'
   /* the brand page's dark picture band has its own light text (2026-12-13) */
   +'.okla-bp-hero')!=null;
 }

 /* Same pass as before, element by element in page order, but without forcing the browser to recompute the page's
    styles after every single repaint: the colours are read for a whole round at once, then written. A repaint can only
    change the colour of the element's own descendants (inherited colour), so an element whose ancestor is still
    waiting in this pass is read in a later round, after that ancestor - exactly what the one-by-one pass saw. */
 /* recheck: also the elements that were not grey when last read (a stylesheet that arrived later can make them grey) */
 var recheck=false;
 function paint(root){
  var els=root&&root.nodeType===1?[root].concat([].slice.call(root.querySelectorAll('*'))):(root||document.body).querySelectorAll('*');
  var todo=[];
  for(var i=0;i<els.length;i++){
   var e=els[i];
   if((e.__oktc&&!(recheck&&e.__oktcPainted))||(e.__oktcSeen&&!recheck))continue;
   var tag=e.tagName;
   if(tag==='SCRIPT'||tag==='STYLE'||tag==='NOSCRIPT'||tag==='SVG'||tag==='PATH')continue;
   /* needs its own visible text, not just child elements */
   var has=false,n;for(n=e.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&n.textContent.trim().length>1){has=true;break;}}
   if(!has){continue;}
   if(skip(e)){e.__oktc=1;continue;}
   todo.push(e);
  }
  var waiting=new Set(todo);
  while(todo.length){
   /* this round: elements with no ancestor still waiting */
   var round=[],rest=[];
   for(var r=0;r<todo.length;r++){
    var x=todo[r],p=x.parentElement,blocked=false;
    while(p){if(waiting.has(p)){blocked=true;break;}p=p.parentElement;}
    (blocked?rest:round).push(x);
   }
   /* on a recheck, a text painted before is read without its paint (its own colour may have changed since) */
   /* ... with its colour transition switched off while it is read: otherwise the read gives the start of a transition
      back from the paint (the painted colour itself), and a grey text stayed grey */
   var untr=[];
   round.forEach(function(x){if(recheck&&x.__oktcPainted){untr.push([x,x.style.getPropertyValue('transition'),x.style.getPropertyPriority('transition')]);x.style.setProperty('transition','none','important');x.style.removeProperty('color')}});
   var colours=round.map(function(x){return getComputedStyle(x).color});
   for(var k=0;k<round.length;k++){
    var el=round[k];waiting.delete(el);el.__oktc=1;
    var m=colours[k].match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
    if(!m)continue;
    var a=m[4]===undefined?1:+m[4];
    if(a<0.4)continue;
    var lum=grey(+m[1],+m[2],+m[3]);
    if(lum<0){el.__oktc=0;el.__oktcSeen=1;continue;}
    el.style.setProperty('color', /^H[1-4]$/.test(el.tagName)?'#0b2540':(lum<140?BLACK:SOFT), 'important');el.__oktcPainted=1;
   }
   /* transitions back on only after the new colours are in place (no animation from the unpainted colour) */
   if(untr.length){getComputedStyle(untr[0][0]).color;untr.forEach(function(u){if(u[1])u[0].style.setProperty('transition',u[1],u[2]);else u[0].style.removeProperty('transition')})}
   todo=rest;
  }
 }

 var queued=false;
 /* while the page is still hidden under the loader's curtain, the pass waits and runs once just before it is shown */
 function oklaUntilShown(fn){var q=window.__oklaBeforeReveal;if(!q)return false;if(q.indexOf(fn)<0)q.push(fn);return true}
 function run(){if(!oklaUntilShown(run))paint(document);}
 /* after a change, only the added content is read (a full pass read every element of the page again: ~0.3 s on a
    phone each time); a stylesheet that arrived later (recheck) still reads the whole page */
 var added=[];
 function frame(){queued=false;
  if(recheck||!added.length){added=[];paint(document);recheck=false;return}
  var roots=added;added=[];
  for(var i=0;i<roots.length;i++){var r=roots[i];if(!r.isConnected)continue;
   var inside=false;for(var j=0;j<roots.length;j++)if(j!==i&&roots[j]!==r&&roots[j].contains(r)){inside=true;break}
   if(inside)continue;
   paint(r);
  }
 }
 /* after the page is shown, new content is read when the browser is idle (one pass for many changes): reading at every
    frame recomputed the styles of the whole page again and again while a big product page was still settling */
 var oklaIdle=window.requestIdleCallback?function(f){requestIdleCallback(f,{timeout:600})}:function(f){setTimeout(f,150)};
 function schedule(){if(queued)return;queued=true;if(!oklaUntilShown(frame))oklaIdle(frame);}

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',schedule,{once:true});
 /* one late pass for content that appeared without a node being added (the observer below catches the rest) */
 setTimeout(schedule,2000);

 /* Repaint freshly injected content (AJAX filter results, lazy sections). We
    observe node additions only — never attributes — so our own colour writes
    do not retrigger the pass. */
 /* a stylesheet loaded after the page was shown (the footer's, the "later" files) can turn texts grey: read again */
 document.addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='LINK'&&/stylesheet/i.test(t.rel||'')){recheck=true;schedule();}},true);
 try{
  new MutationObserver(function(recs){
   var any=false;
   for(var i=0;i<recs.length;i++){var a=recs[i].addedNodes;for(var j=0;a&&j<a.length;j++){var n=a[j];
    if(n.nodeType===1){added.push(n);any=true}else if(n.nodeType===3&&n.parentElement){added.push(n.parentElement);any=true}}}
   if(any)schedule();
  }).observe(document.documentElement,{childList:true,subtree:true});
 }catch(e){}
})();
