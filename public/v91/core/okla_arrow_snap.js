/* OKLA – the arrows of the product rows (the blue tabs at the content's edge) on whole screen pixels.
   The PC page is zoomed proportionally (--okla-dz, e.g. 0.8578 at 1647 px), so the 19 x 94 tab and its original 9 x 15 triangle
   land on fractions of a pixel and their edges smear. Here each tab gets a size that is a whole number of screen
   pixels, sits right against the content's edge (the island's outline, then the tab, no white
   pixel between them), and its triangle gets whole pixels too: as many free pixels above as below it, and across it
   one pixel more on the side away from its tip (the optical middle). Measured again on resize and
   when rows appear. */
(function(){
 'use strict';
 if(window.__oklaArrowSnap)return;window.__oklaArrowSnap=true;
 var SEL='.okla-slider-shell>.okla-slider-controls>.okla-slider-prev,.okla-slider-shell>.okla-slider-controls>.okla-slider-next,#okla-cart-recs .ocr-arrow';
 /* flush against the content's edge: the white pixel once left between the outline and the tab read as a gap. The edge
    is rounded outward (never inward, which left a white pixel column at e.g. 1250, 2048 and 2560 px) and the product
    rows' tabs reach 1 px further: the island clips them at its own edge, so the tab always meets the outline */
 var OVER=1;
 function set(el,k,v){el.style.setProperty(k,v,'important')}
 /* the tab's sizes from the page's zoom (read from its parent, so the tab's own zoom does not matter) */
 function prepare(b,tw,th,bw,bh){
  if(!b.offsetParent)return null;
  var next=b.classList.contains('okla-slider-next')||b.classList.contains('ocr-arrow--next')||(b.classList.contains('ocr-arrow')&&!b.previousElementSibling);
  var z=(b.parentElement&&b.parentElement.currentCSSZoom)||1;
  var W=Math.max(12,Math.round(bw*z)),TW=Math.max(6,Math.round(tw*z)),TH=Math.max(11,Math.round(th*z));
  if(TH%2===0)TH+=1;                       /* odd: the tip on a pixel row of its own */
  var H=Math.max(TH+2,Math.round(bh*z));if((H-TH)%2)H+=1;  /* as many pixels above the triangle as below it */
  var free=W-TW;
  /* across: centred, then 1 px toward the tip (as before: calc(50% -/+ 1px)); the two tabs mirror each other exactly */
  var px=Math.floor(free/2)-1,tx=next?free-px:px,ty=(H-TH)/2,mt=-Math.round(H/2);
  return {b:b,next:next,o:b.classList.contains('ocr-arrow')?0:OVER,z:z,W:W,H:H,TW:TW,TH:TH,tx:tx,ty:ty,mt:mt};
 }
 /* the page's zoom cancelled on the tab itself: its own pixels are screen pixels again (a transform would be painted
    between pixels; margins are laid out on them) */
 function size(t){
  var b=t.b;set(b,'translate','none');set(b,'zoom',String(1/t.z));
  ['width','min-width','max-width'].forEach(function(k){set(b,k,t.W+'px')});
  ['height','min-height','max-height'].forEach(function(k){set(b,k,t.H+'px')});
  set(b,'background-size',t.TW+'px '+t.TH+'px');set(b,'background-position',t.tx+'px '+t.ty+'px');
  set(b,'margin-top',t.mt+'px');set(b,'margin-left','0px');set(b,'margin-right','0px');
 }
 /* the stylesheet puts the tab against the content's edge: that edge, on a whole pixel, then the gap */
 function place(t,r){
  var b=t.b;
  /* the island's own edge where there is one (on a product page the row ends 2 px inside it, which left a white strip) */
  var isl=t.o&&b.closest('.content-wrapper'),e=isl?isl.getBoundingClientRect():r;
  if(t.next)set(b,'margin-right',(r.right-(Math.ceil(e.right-0.01)+t.o))+'px');
  else set(b,'margin-left',((Math.floor(e.left+0.01)-t.o)-r.left)+'px');
  set(b,'margin-top',(t.mt+Math.round(r.top)-r.top)+'px');
  b.setAttribute('data-okla-nosnap','');
 }
 /* the white island itself on a whole screen pixel: centred in the zoomed page its edges can fall on half a pixel
    (1250, 1920, 2048, 2560 px wide windows), where Chrome clips its content a pixel short of its painted white, so a
    white column stayed between the tab and the outline whatever the tab did. It is already position:relative; the
    nudge (under a pixel) goes into 'left', in the island's own zoomed pixels */
 function island(){
  var w=document.querySelector('.content-wrapper');if(!w)return;
  var z=w.currentCSSZoom||1,cur=parseFloat(w.getAttribute('data-okla-nudge')||'0')||0;
  /* its right edge: only there does the clip fall short (the left tab never showed it) */
  var L=w.getBoundingClientRect().right-cur*z,d=Math.round(L)-L;
  if(Math.abs(d)<0.02)d=0;
  if(Math.abs(d/z-cur)<0.001)return;
  set(w,'left',(d/z)+'px');w.setAttribute('data-okla-nudge',String(d/z));
 }
 /* all tabs at once: sizes written, then every tab measured (one layout), then every tab moved */
 function run(){
  if(window.innerWidth<992)return;
  island();
  var cs=getComputedStyle(document.documentElement),tw=parseFloat(cs.getPropertyValue('--okla-edge-arrow-w'))||9,th=parseFloat(cs.getPropertyValue('--okla-edge-arrow-h'))||15,bw=parseFloat(cs.getPropertyValue('--okla-edge-tab-w'))||19,bh=parseFloat(cs.getPropertyValue('--okla-edge-tab-h'))||94;
  var list=[].map.call(document.querySelectorAll(SEL),function(b){return prepare(b,tw,th,bw,bh)}).filter(Boolean);
  list.forEach(size);
  var rects=list.map(function(t){return t.b.getBoundingClientRect()});
  list.forEach(function(t,i){place(t,rects[i])});
 }
 var queued=false;function later(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run()})}
 window.addEventListener('resize',later);window.addEventListener('load',later);
 [300,1000,2500,5000].forEach(function(t){setTimeout(run,t)});
 var seen=0;
 /* new rows: counted once a frame at most, and only where the tabs are drawn (PC) - counting them at every change of the
    page cost ~0.15 s of a phone's main thread while the page was being built */
 var counting=false,pc=window.matchMedia?window.matchMedia('(min-width:992px)'):{matches:true};
 function count(){counting=false;if(!pc.matches)return;var n=document.querySelectorAll(SEL).length;if(n!==seen){seen=n;later()}}
 try{/* (window.innerWidth is not read here: on a phone each read laid the whole page out again - 5 s on an article) */
 new MutationObserver(function(){if(counting||!pc.matches)return;counting=true;requestAnimationFrame(count)}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
