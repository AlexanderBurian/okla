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
  var dpr=window.devicePixelRatio||1,els=list(),i,e,seen=[];
  /* measured where they are now, the move already made taken out of the measurement (it used to be undone first, every
     pictogram on the page written twice after every scroll and every change of the page, then laid out again) */
  var m=[];
  for(i=0;i<els.length;i++){
   e=els[i];var r=e.getBoundingClientRect();
   var cur=e.__oklaSnap||[0,0,1],s0=cur[2];
   if(!r.width||!r.height||r.width/s0>MAX||r.height/s0>MAX)continue;
   var cs=getComputedStyle(e),w0=parseFloat(cs.width);if(!w0)continue;
   var k=r.width/s0/w0,o=cs.transformOrigin.split(' '),ox=(parseFloat(o[0])||0)*k*dpr,oy=(parseFloat(o[1])||0)*k*dpr;
   var X=r.left*dpr-ox*(1-s0)-cur[0]*k*dpr,Y=r.top*dpr-oy*(1-s0)-cur[1]*k*dpr,W=r.width/s0*dpr;
   var s=Math.max(1,Math.round(W))/W;
   if(Math.abs(s-1)<.002)s=1;
   /* where its corner lands after the scale (round the origin), then onto the whole pixel */
   var lx=X+ox*(1-s),ly=Y+oy*(1-s),dx=(Math.round(lx)-lx)/dpr/k,dy=(Math.round(ly)-ly)/dpr/k;
   if(s===1&&Math.abs(dx)<.005&&Math.abs(dy)<.005)dx=dy=0;
   m.push([e,+dx.toFixed(3),+dy.toFixed(3),+s.toFixed(4)]);
  }
  /* written only where something changes */
  for(i=0;i<m.length;i++){
   e=m[i][0];var c=e.__oklaSnap||[0,0,1];seen.push(e);
   if(c[0]===m[i][1]&&c[1]===m[i][2]&&c[2]===m[i][3])continue;
   if(m[i][1]||m[i][2])e.style.setProperty('translate',m[i][1]+'px '+m[i][2]+'px');else e.style.removeProperty('translate');
   if(m[i][3]!==1)e.style.setProperty('scale',String(m[i][3]));else e.style.removeProperty('scale');
   e.__oklaSnap=[m[i][1],m[i][2],m[i][3]];
  }
  /* those no longer measured (hidden, grown) go back to where the page puts them */
  for(i=0;i<done.length;i++)if(seen.indexOf(done[i])<0&&done[i].__oklaSnap){done[i].style.removeProperty('translate');done[i].style.removeProperty('scale');done[i].__oklaSnap=null}
  done=seen;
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
