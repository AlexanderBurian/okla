/* Okla - crisp pictograms. A small icon drawn at a fraction of a screen pixel (the header's centring gives x = 1399.75,
   the PC page's zoom 0.8 makes a 22 px icon 17.6 px) smears each of its edges over two pixels and looks soft, or
   pixelated. Every small pictogram (an svg, or a masked .okla-picto, up to 48 px, the header's shadow-DOM ones too) is
   moved and scaled by less than a pixel so that its box starts and ends on whole screen pixels. The page's layout is
   not touched (CSS translate / scale, which add to any transform of its own); measured again after a resize, a scroll,
   or when the page changes. An svg can opt out with data-okla-nosnap. */
(function(){
 'use strict';
 if(window.__oklaPixelSnap)return;window.__oklaPixelSnap=1;
 var MAX=48,done=[],timer=0;
 function list(){
  var a=[].slice.call(document.querySelectorAll('svg:not([data-okla-nosnap]),.okla-picto--generated'));
  [].forEach.call(document.querySelectorAll('okla-action-face'),function(h){if(h.shadowRoot)a=a.concat([].slice.call(h.shadowRoot.querySelectorAll('svg')))});
  return a.filter(function(e){return !(e.parentNode&&e.parentNode.closest&&e.parentNode.closest('svg'))});
 }
 function snap(){
  timer=0;
  var dpr=window.devicePixelRatio||1,els=list(),i,e;
  /* back to where the page puts them, then measure all at once, then move all at once */
  for(i=0;i<done.length;i++){done[i].style.removeProperty('translate');done[i].style.removeProperty('scale')}
  done=[];
  var m=[];
  for(i=0;i<els.length;i++){
   e=els[i];var r=e.getBoundingClientRect();
   if(!r.width||!r.height||r.width>MAX||r.height>MAX)continue;
   var cs=getComputedStyle(e),w0=parseFloat(cs.width);if(!w0)continue;
   var k=r.width/w0,o=cs.transformOrigin.split(' '),ox=(parseFloat(o[0])||0)*k*dpr,oy=(parseFloat(o[1])||0)*k*dpr;
   var X=r.left*dpr,Y=r.top*dpr,W=r.width*dpr,H=r.height*dpr;
   var s=Math.max(1,Math.round(W))/W;
   if(Math.abs(s-1)<.002)s=1;
   /* where its corner lands after the scale (round the origin), then onto the whole pixel */
   var lx=X+ox*(1-s),ly=Y+oy*(1-s),dx=(Math.round(lx)-lx)/dpr/k,dy=(Math.round(ly)-ly)/dpr/k;
   if(s===1&&Math.abs(dx)<.005&&Math.abs(dy)<.005)continue;
   m.push([e,dx,dy,s]);
  }
  for(i=0;i<m.length;i++){
   e=m[i][0];
   e.style.setProperty('translate',m[i][1].toFixed(3)+'px '+m[i][2].toFixed(3)+'px');
   if(m[i][3]!==1)e.style.setProperty('scale',m[i][3].toFixed(4));
   done.push(e);
  }
 }
 function later(ms){if(timer)clearTimeout(timer);timer=setTimeout(function(){requestAnimationFrame(snap)},ms||120)}
 window.oklaPixelSnap=function(){later(0)};
 if(!('translate' in document.documentElement.style))return;
 window.addEventListener('load',function(){later(0);later(1200)});
 window.addEventListener('resize',function(){later(150)});
 window.addEventListener('scroll',function(){later(160)},{passive:true});
 document.addEventListener('DOMContentLoaded',function(){later(0)});
 if(window.MutationObserver)new MutationObserver(function(){later(250)}).observe(document.documentElement,{childList:true,subtree:true});
 later(300);
})();
