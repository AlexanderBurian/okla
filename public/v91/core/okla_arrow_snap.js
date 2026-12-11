/* OKLA – the arrows of the product rows (the blue tabs at the content's edge) on whole screen pixels.
   The PC page is zoomed proportionally (--okla-dz, e.g. 0.8578 at 1647 px), so the 21 x 84 tab and its 9 x 15 triangle
   land on fractions of a pixel and their edges smear. Here each tab gets a size that is a whole number of screen
   pixels, sits exactly 1 screen pixel inside the content's edge (the pixel gap: the island's outline, then one white
   pixel, then the tab), and its triangle gets whole pixels too: as many free pixels above as below it, and across it
   one pixel more on the side away from its tip (the optical middle). Measured again on resize and when rows appear. */
(function(){
 'use strict';
 if(window.__oklaArrowSnap)return;window.__oklaArrowSnap=true;
 var SEL='.okla-slider-shell>.okla-slider-controls>.okla-slider-prev,.okla-slider-shell>.okla-slider-controls>.okla-slider-next,#okla-cart-recs .ocr-arrow';
 var GAP=1;
 function set(el,k,v){el.style.setProperty(k,v,'important')}
 function snap(b){
  if(!b.offsetWidth||!b.offsetHeight)return;
  var z=b.currentCSSZoom||1;
  var next=b.classList.contains('okla-slider-next')||b.classList.contains('ocr-arrow--next')||(b.classList.contains('ocr-arrow')&&!b.previousElementSibling);
  var W=Math.max(14,Math.round(21*z)),TW=Math.max(6,Math.round(9*z)),TH=Math.max(11,Math.round(15*z));
  if(TH%2===0)TH+=1;                       /* odd: the tip on a pixel row of its own */
  var H=Math.round(84*z);if((H-TH)%2)H+=1;  /* as many pixels above the triangle as below it */
  var free=W-TW;
  /* across: centred, then 1 px toward the tip (as before: calc(50% -/+ 1px)) on whole pixels */
  var px=Math.floor(free/2)-1,tx=next?free-px:px;  /* the two tabs mirror each other exactly */
  var ty=(H-TH)/2;
  set(b,'translate','none');
  set(b,'width',(W/z)+'px');set(b,'min-width',(W/z)+'px');set(b,'max-width',(W/z)+'px');
  set(b,'height',(H/z)+'px');set(b,'min-height',(H/z)+'px');set(b,'max-height',(H/z)+'px');
  set(b,'margin-top',(-Math.round(H/2)/z)+'px');
  set(b,'background-size',(TW/z)+'px '+(TH/z)+'px');
  set(b,'background-position',(tx/z)+'px '+(ty/z)+'px');
  /* the stylesheet puts the tab against the content's edge: that edge, on a whole pixel, then the gap */
  var r=b.getBoundingClientRect();
  var want=next?Math.round(r.right)-GAP-W:Math.round(r.left)+GAP;
  var dx=want-r.left,dy=Math.round(r.top)-r.top;
  set(b,'translate',(dx/z)+'px '+(dy/z)+'px');
  b.setAttribute('data-okla-nosnap','');b.setAttribute('data-okla-snapped',W+'x'+H+'@'+want);
 }
 function run(){if(window.innerWidth<992)return;document.querySelectorAll(SEL).forEach(snap)}
 var queued=false;function later(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run()})}
 window.addEventListener('resize',later);window.addEventListener('load',later);
 [300,1000,2500,5000].forEach(function(t){setTimeout(run,t)});
 var seen=0;
 try{new MutationObserver(function(){var n=document.querySelectorAll(SEL).length;if(n!==seen){seen=n;later()}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
