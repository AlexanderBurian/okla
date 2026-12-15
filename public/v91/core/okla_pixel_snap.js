/* Okla - crisp pictograms. A small icon drawn at a fraction of a screen pixel (the header's centring gives x = 1399.75,
   the PC page's zoom 0.8 makes a 22 px icon 17.6 px) smears each of its edges over two pixels and looks soft, or
   pixelated. Every small pictogram (an svg, or a masked .okla-picto, up to 48 px, the header's shadow-DOM ones too) is
   moved and scaled by less than a pixel so that its box starts and ends on whole screen pixels. The page's layout is
   not touched (CSS translate / scale, which add to any transform of its own); measured again after a resize, a scroll,
   or when the page changes. An svg can opt out with data-okla-nosnap.
   Steady (2026-12-15, "při kliknutí se obrázek trochu zvětší a pak zase menší"): a pictogram that comes into the page
   (a rebuilt cart box, a panel, a menu) is snapped before it is first painted, not a quarter of a second later; one
   that cannot be measured for a moment (hidden, mid re-render) keeps its snap instead of dropping it and taking it
   again; and one inside something still moving (a panel sliding in, a box fading) is left alone until it has
   stopped, so it is never measured mid-way and corrected afterwards. */
(function(){
 'use strict';
 if(window.__oklaPixelSnap)return;window.__oklaPixelSnap=1;
 var MAX=48,done=[],timer=0;
 function list(){
  var a=[].slice.call(document.querySelectorAll('svg:not([data-okla-nosnap]),.okla-picto--generated'));
  [].forEach.call(document.querySelectorAll('okla-action-face'),function(h){if(h.shadowRoot)a=a.concat([].slice.call(h.shadowRoot.querySelectorAll('svg')))});
  return a.filter(top);
 }
 function top(e){return !(e.parentNode&&e.parentNode.closest&&e.parentNode.closest('svg'))}
 /* what is still moving: an animation or a transition with an end (a spinner that never stops does not count) */
 function moving(){
  var out=[],wait=0;if(!document.getAnimations)return {els:out,wait:0};
  var a=document.getAnimations();
  for(var i=0;i<a.length;i++){var an=a[i],t=an.effect&&an.effect.target;
   if(!t||an.playState==='finished'||an.playState==='idle')continue;
   var ct=an.effect.getComputedTiming?an.effect.getComputedTiming():null;if(!ct||!isFinite(ct.endTime))continue;
   if(out.indexOf(t)<0)out.push(t);
   var left=ct.endTime-(an.currentTime||0);if(left>wait)wait=left;
  }
  return {els:out,wait:Math.min(wait,2000)};
 }
 function inMoving(e,mv){for(var i=0;i<mv.length;i++){if(mv[i]!==e&&mv[i].contains&&mv[i].contains(e))return true}return false}
 function snap(only){
  if(!only)timer=0;
  var dpr=window.devicePixelRatio||1,els=only||list(),i,e,seen=[],mv=moving(),held=false;
  /* measured where they are now, the move already made taken out of the measurement (it used to be undone first, every
     pictogram on the page written twice after every scroll and every change of the page, then laid out again) */
  var m=[];
  for(i=0;i<els.length;i++){
   e=els[i];
   /* inside something still moving: measured once it has stopped */
   if(mv.els.length&&inMoving(e,mv.els)){
    seen.push(e);held=true;
    /* its size does not depend on the movement (the layout's width and the page's zoom, no transform): set now, so
       it is painted at its final size from the first frame; its place follows once it has stopped */
    var z=e.currentCSSZoom,lw=parseFloat(getComputedStyle(e).width);
    if(z&&lw){var LW=+(lw*z*dpr).toFixed(3),ls=Math.max(1,Math.round(LW))/LW;if(Math.abs(ls-1)<.002)ls=1;ls=+ls.toFixed(4);
     var lc=e.__oklaSnap||[0,0,1];
     if(lc[2]!==ls){if(ls!==1)e.style.setProperty('scale',String(ls));else e.style.removeProperty('scale');e.__oklaSnap=[lc[0],lc[1],ls]}}
    continue;
   }
   var r=e.getBoundingClientRect();
   var cur=e.__oklaSnap||[0,0,1],s0=cur[2];
   /* not measurable right now (hidden, mid re-render): kept as it is */
   if(!r.width||!r.height){seen.push(e);if(ro&&!e.__oklaRO){e.__oklaRO=1;ro.observe(e)}continue}
   if(r.width/s0>MAX||r.height/s0>MAX)continue;
   var cs=getComputedStyle(e),w0=parseFloat(cs.width);if(!w0)continue;
   var k=r.width/s0/w0,o=cs.transformOrigin.split(' '),ox=(parseFloat(o[0])||0)*k*dpr,oy=(parseFloat(o[1])||0)*k*dpr;
   var X=r.left*dpr-ox*(1-s0)-cur[0]*k*dpr,Y=r.top*dpr-oy*(1-s0)-cur[1]*k*dpr,W=+(r.width/s0*dpr).toFixed(3); /* (3 places: a width of exactly x.5 rounds the same way every time) */
   var s=Math.max(1,Math.round(W))/W;
   if(Math.abs(s-1)<.002)s=1;
   /* where its corner lands after the scale (round the origin), then onto the whole pixel */
   var lx=X+ox*(1-s),ly=Y+oy*(1-s),dx=(Math.round(lx)-lx)/dpr/k,dy=(Math.round(ly)-ly)/dpr/k;
   if(s===1&&Math.abs(dx)<.005&&Math.abs(dy)<.005)dx=dy=0;
   m.push([e,+dx.toFixed(3),+dy.toFixed(3),+s.toFixed(4)]);
  }
  /* written only where something changes */
  for(i=0;i<m.length;i++){
   e=m[i][0];var c=e.__oklaSnap||[0,0,1];seen.push(e);if(ro&&!only&&!e.__oklaRO){e.__oklaRO=1;ro.observe(e)}
   if(c[0]===m[i][1]&&c[1]===m[i][2]&&c[2]===m[i][3])continue;
   if(m[i][1]||m[i][2])e.style.setProperty('translate',m[i][1]+'px '+m[i][2]+'px');else e.style.removeProperty('translate');
   if(m[i][3]!==1)e.style.setProperty('scale',String(m[i][3]));else e.style.removeProperty('scale');
   e.__oklaSnap=[m[i][1],m[i][2],m[i][3]];
  }
  if(only){for(i=0;i<seen.length;i++)if(done.indexOf(seen[i])<0)done.push(seen[i])}
  else{
   /* those that grew past a pictogram's size go back to where the page puts them (gone ones need nothing) */
   for(i=0;i<done.length;i++)if(seen.indexOf(done[i])<0&&done[i].__oklaSnap&&done[i].isConnected){done[i].style.removeProperty('translate');done[i].style.removeProperty('scale');done[i].__oklaSnap=null}
   done=seen;
  }
  if(held)later(mv.wait+60);
 }
 /* the pictograms of what was just added, snapped at once: the observer runs before the page is painted again */
 function fresh(list){
  var a=[];
  for(var i=0;i<list.length;i++){var ad=list[i].addedNodes;for(var j=0;j<ad.length;j++){var n=ad[j];if(n.nodeType!==1)continue;
   if((n.matches('svg:not([data-okla-nosnap]),.okla-picto--generated'))&&top(n))a.push(n);
   if(n.querySelectorAll){var q=n.querySelectorAll('svg:not([data-okla-nosnap]),.okla-picto--generated');for(var k=0;k<q.length;k++)if(top(q[k]))a.push(q[k])}
  }}
  if(a.length){snap(a);if(ro)for(var m=0;m<a.length;m++)ro.observe(a[m])}
 }
 /* a pictogram that gets its box later (a dialog or panel shown after it was built, a menu opened) is snapped the moment
    it is laid out, before that frame is painted */
 var ro=window.ResizeObserver?new ResizeObserver(function(en){var a=[];for(var i=0;i<en.length;i++)if(en[i].contentRect.width)a.push(en[i].target);if(a.length)snap(a)}):null;
 function later(ms){if(timer)clearTimeout(timer);timer=setTimeout(function(){requestAnimationFrame(function(){snap()})},ms||120)}
 window.oklaPixelSnap=function(){later(0)};
 if(!('translate' in document.documentElement.style))return;
 window.addEventListener('load',function(){later(0);later(1200)});
 window.addEventListener('resize',function(){later(150)});
 window.addEventListener('scroll',function(){later(160)},{passive:true});
 document.addEventListener('DOMContentLoaded',function(){later(0)});
 if(window.MutationObserver)new MutationObserver(function(list){try{fresh(list)}catch(e){}later(250)}).observe(document.documentElement,{childList:true,subtree:true});
 later(300);
})();
