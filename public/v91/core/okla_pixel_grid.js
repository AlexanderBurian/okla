/* Okla – crisp pictograms on the whole site. Most of the site's small line pictograms are drawn on a 24-unit grid and
   shown at another size (15, 18, 20, 22 px ...), so their lines fall between two screen pixels and look soft or a little
   pixelated next to the sharp text. The browser already puts each pictogram's box on whole pixels; this file moves the
   pictogram's own lines onto whole pixels too:
   - a line's ends go to the centre of a pixel (an odd width) or to a pixel edge (an even width), and the width becomes a
     whole number of pixels (1, 2, ...), so a 2 px line covers exactly two pixel rows;
   - a circle's centre and radius likewise, a rectangle's corners and sides;
   - filled shapes only on their straight horizontal and vertical edges (a star or a rounded shape keeps its form).
   Measured on the screen itself (the window's size, the page zoom on PC, the screen's density), drawn again when the
   window changes size. The shapes stay where and as big as their modules made them - only moved by less than half a
   pixel. Left alone: flags, logos and artwork (gradients, clip masks, text, many parts), pictograms in motion or scaled.
   A pictogram a module redraws later is measured again. */
(function(){
 'use strict';
 if(window.__oklaPixelGrid)return;window.__oklaPixelGrid=true;
 var d=document;if(!window.requestAnimationFrame||!d.querySelectorAll||!window.WeakMap||!window.WeakSet)return;
 /* on dense screens (phones, retina) a line is already drawn on 2-3 device pixels: moving it by less than half of one
    changes nothing visible, while measuring every pictogram cost ~0.3 s of a phone's main thread */
 if((window.devicePixelRatio||1)>=2)return;

 var SKIP='defs,clipPath,mask,pattern,linearGradient,radialGradient,text,use,image,foreignObject,filter,symbol,ellipse,style,animate,animateTransform';
 var OK={path:1,circle:1,rect:1,line:1,polyline:1,polygon:1,g:1,title:1,desc:1};
 var NOT='.okla-pay,.okla-catban__fx,[data-okla-nogrid]';
 var state=new WeakMap(); /* svg -> {sig, items:[{el, orig:{attr:value}, wrote:{attr:value}}]} */

 function plain(v){return v!=null&&/^\s*[-+]?(\d*\.\d+|\d+\.?\d*)\s*$/.test(v)}
 function fmt(v){return String(Math.round(v*1000)/1000)}
 /* a device coordinate onto the grid: a pixel's centre (half) or its edge */
 function snap(v,half){return half?Math.round(v-.5)+.5:Math.round(v)}

 function usable(svg){
  if(svg.closest(NOT))return false;
  var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!(vb.width>0)||!(vb.height>0)||vb.x!==0||vb.y!==0)return false;
  var par=(svg.getAttribute('preserveAspectRatio')||'').trim();if(par&&!/^xMidYMid(\s+meet)?$/.test(par))return false;
  if(svg.querySelector(SKIP))return false;
  var els=svg.querySelectorAll('*'),len=0;if(!els.length||els.length>14)return false;
  for(var i=0;i<els.length;i++){
   var t=els[i].tagName.toLowerCase();if(!OK[t]||els[i].hasAttribute('transform'))return false;
   if(t==='path')len+=(els[i].getAttribute('d')||'').length;
  }
  return len<=700;
 }
 /* the pictogram's box on the screen in device pixels and the scale of its grid */
 function measure(svg){
  var r=svg.getBoundingClientRect();if(r.width<6||r.height<6||r.width>72||r.height>72)return null;
  var cs=getComputedStyle(svg);if(cs.display==='none'||cs.visibility==='hidden')return null;
  var z=svg.currentCSSZoom||1,cw=parseFloat(cs.width),ch=parseFloat(cs.height);
  /* scaled or turned by a transform (an animation, a hover): measured another time */
  if(cw>0&&ch>0&&(Math.abs(cw*z-r.width)>.75||Math.abs(ch*z-r.height)>.75))return null;
  var dpr=window.devicePixelRatio||1,W=Math.round(r.width*dpr),H=Math.round(r.height*dpr),vb=svg.viewBox.baseVal;
  var k=Math.min(W/vb.width,H/vb.height);if(!(k>0))return null;
  return {k:k,ox:(W-vb.width*k)/2,oy:(H-vb.height*k)/2,sig:W+'x'+H+'@'+vb.width+'x'+vb.height};
 }

 /* a path: absolute commands, the ends of its segments onto the grid (all of them for a line drawing, for a filled
    shape only those on a straight horizontal or vertical edge); curves keep their control points */
 var ARGS={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};
 function parse(dstr){
  var t=dstr.match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g);if(!t)return null;
  var segs=[],i=0,cmd='',x=0,y=0,sx=0,sy=0;
  function n(){var v=+t[i++];if(isNaN(v))throw 0;return v}
  try{
   while(i<t.length){
    if(/^[A-Za-z]$/.test(t[i]))cmd=t[i++];else if(!cmd)return null;
    var C=cmd.toUpperCase(),rel=cmd!==C;
    if(C==='Z'){segs.push({c:'Z',x:sx,y:sy});x=sx;y=sy;if(i<t.length&&!/^[A-Za-z]$/.test(t[i]))return null;continue}
    var first=true;
    do{
     var s={c:C};
     if(C==='M'||C==='L'||C==='T'){s.x=n()+(rel?x:0);s.y=n()+(rel?y:0);if(C==='M'){if(!first){s.c='L'}else{sx=s.x;sy=s.y}}}
     else if(C==='H'){s.c='L';s.x=n()+(rel?x:0);s.y=y;s.h=1}
     else if(C==='V'){s.c='L';s.x=x;s.y=n()+(rel?y:0);s.v=1}
     else if(C==='C'){s.p=[n()+(rel?x:0),n()+(rel?y:0),n()+(rel?x:0),n()+(rel?y:0)];s.x=n()+(rel?x:0);s.y=n()+(rel?y:0)}
     else if(C==='S'||C==='Q'){s.p=[n()+(rel?x:0),n()+(rel?y:0)];s.x=n()+(rel?x:0);s.y=n()+(rel?y:0)}
     else if(C==='A'){s.p=[n(),n(),n(),n(),n()];s.x=n()+(rel?x:0);s.y=n()+(rel?y:0)}
     else return null;
     segs.push(s);x=s.x;y=s.y;first=false;
    }while(i<t.length&&!/^[A-Za-z]$/.test(t[i]));
   }
  }catch(e){return null}
  return segs;
 }
 function snapPath(dstr,g,stroked,half){
  var segs=parse(dstr);if(!segs||!segs.length)return null;
  /* which ends lie on a straight horizontal / vertical edge */
  var fx=[],fy=[],px=0,py=0,start=0,i;
  for(i=0;i<segs.length;i++){
   var s=segs[i];
   if(s.c==='M')start=i;
   if(s.c==='L'||s.c==='Z'){
    /* a closing edge also ends at the subpath's start */
    var a=s.c==='Z'?start:i;
    if(Math.abs(s.y-py)<1e-6){fy[a]=1;if(i>0)fy[i-1]=1}
    if(Math.abs(s.x-px)<1e-6){fx[a]=1;if(i>0)fx[i-1]=1}
   }
   px=s.x;py=s.y;
  }
  var out=[];
  for(i=0;i<segs.length;i++){
   var q=segs[i];
   if(q.c==='Z'){out.push('Z');continue}
   var X=q.x,Y=q.y;
   if(stroked||fx[i])X=(snap(g.ox+q.x*g.k,half)-g.ox)/g.k;
   if(stroked||fy[i])Y=(snap(g.oy+q.y*g.k,half)-g.oy)/g.k;
   var p=q.p?q.p.map(fmt).join(' ')+' ':'';
   out.push(q.c+p+fmt(X)+' '+fmt(Y));
  }
  return out.join('');
 }

 function plan(svg,g){
  var items=[],els=svg.querySelectorAll('path,circle,rect,line,polyline,polygon');
  for(var i=0;i<els.length;i++){
   var el=els[i],t=el.tagName.toLowerCase(),cs=getComputedStyle(el);
   var sw=cs.stroke&&cs.stroke!=='none'?parseFloat(cs.strokeWidth)||0:0,wpx=sw*g.k,wdev=0;
   if(sw>0){wdev=wpx<1.45?1:wpx<2.75?2:Math.round(wpx)}
   var stroked=wdev>0,half=stroked&&wdev%2===1,a={},o={};
   var prev=state.get(svg),old=null;
   if(prev)for(var j=0;j<prev.items.length;j++)if(prev.items[j].el===el){old=prev.items[j];break}
   /* the module's own values (or the ones it has set since) */
   function orig(name){var cur=el.getAttribute(name);if(old&&old.orig.hasOwnProperty(name)&&old.wrote[name]===cur)return old.orig[name];return cur}
   if(t==='path'){
    var dd=orig('d');if(!dd)continue;var nd=snapPath(dd,g,stroked,half);if(!nd)continue;o.d=dd;a.d=nd;
   }else if(t==='circle'){
    var cx=orig('cx')||'0',cy=orig('cy')||'0',r=orig('r');if(!plain(cx)||!plain(cy)||!plain(r))continue;
    var rd=stroked?Math.max(1,Math.round(+r*g.k)):Math.max(.5,Math.round(+r*g.k*2)/2),ch=stroked?half:(rd%1!==0);
    o.cx=cx;o.cy=cy;o.r=r;a.cx=fmt((snap(g.ox+(+cx)*g.k,ch)-g.ox)/g.k);a.cy=fmt((snap(g.oy+(+cy)*g.k,ch)-g.oy)/g.k);a.r=fmt(rd/g.k);
   }else if(t==='rect'){
    var x=orig('x')||'0',y=orig('y')||'0',w=orig('width'),h=orig('height');if(!plain(x)||!plain(y)||!plain(w)||!plain(h))continue;
    o.x=x;o.y=y;o.width=w;o.height=h;
    a.x=fmt((snap(g.ox+(+x)*g.k,half)-g.ox)/g.k);a.y=fmt((snap(g.oy+(+y)*g.k,half)-g.oy)/g.k);
    a.width=fmt(Math.max(1,Math.round(+w*g.k))/g.k);a.height=fmt(Math.max(1,Math.round(+h*g.k))/g.k);
   }else if(t==='line'){
    var L=['x1','y1','x2','y2'],bad=false;L.forEach(function(n){var v=orig(n)||'0';if(!plain(v))bad=true;o[n]=v});if(bad)continue;
    a.x1=fmt((snap(g.ox+(+o.x1)*g.k,half)-g.ox)/g.k);a.x2=fmt((snap(g.ox+(+o.x2)*g.k,half)-g.ox)/g.k);
    a.y1=fmt((snap(g.oy+(+o.y1)*g.k,half)-g.oy)/g.k);a.y2=fmt((snap(g.oy+(+o.y2)*g.k,half)-g.oy)/g.k);
   }else{
    var pts=orig('points');if(!pts)continue;var nums=pts.trim().split(/[\s,]+/).map(Number);if(nums.length<4||nums.length%2||nums.some(isNaN))continue;
    if(!stroked)continue;
    o.points=pts;a.points=nums.map(function(v,ix){return ix%2?fmt((snap(g.oy+v*g.k,half)-g.oy)/g.k):fmt((snap(g.ox+v*g.k,half)-g.ox)/g.k)}).join(' ');
   }
   items.push({el:el,orig:o,wrote:a,sw:stroked?fmt(wdev/g.k):null});
  }
  return items;
 }
 function write(svg,g,items){
  items.forEach(function(it){
   for(var n in it.wrote)if(it.el.getAttribute(n)!==it.wrote[n])it.el.setAttribute(n,it.wrote[n]);
   if(it.sw)it.el.style.setProperty('stroke-width',it.sw+'px','important');
  });
  state.set(svg,{sig:g.sig,items:items});
 }

 var all=false,retry=false,waiting=new WeakSet();
 function run(){
  var list=d.querySelectorAll('svg[viewBox]'),todo=[];
  /* first every measurement (no writing in between, so the page is laid out only once) */
  for(var i=0;i<list.length;i++){
   var svg=list[i],st=state.get(svg);
   if(st&&!all)continue;
   if(st===undefined&&!usable(svg)){state.set(svg,null);continue}
   if(st===null)continue;
   /* one without a size yet (a closed menu, a hidden panel): measured again only when something opens or the window
      changes, not on every change of the page (each of those measurements made the browser lay the page out again) */
   if(waiting.has(svg)&&!all&&!retry)continue;
   var g=measure(svg);if(!g){waiting.add(svg);continue}
   waiting.delete(svg);
   if(st&&st.sig===g.sig)continue;
   todo.push([svg,g,plan(svg,g)]);
  }
  all=false;retry=false;
  for(var j=0;j<todo.length;j++)write(todo[j][0],todo[j][1],todo[j][2]);
 }
 var queued=false;
 function later(full){if(full===true)all=true;else if(full==='retry')retry=true;if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;try{run()}catch(e){}})}

 function start(){
  later();
  [400,1500,4000].forEach(function(t){setTimeout(function(){later('retry')},t)});
  if(window.MutationObserver)new MutationObserver(function(){later()}).observe(d.body||d.documentElement,{childList:true,subtree:true});
  var rt=0;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){later(true)},180)});
  /* menus and panels that open (their pictograms had no size while hidden) */
  var last=0;['pointerover','focusin','click'].forEach(function(ev){d.addEventListener(ev,function(){var n=Date.now();if(n-last<800)return;last=n;later('retry')},{passive:true,capture:true})});
  window.addEventListener('load',function(){later(true)});
 }
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
