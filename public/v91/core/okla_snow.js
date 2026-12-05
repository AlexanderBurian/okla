/* OKLA – winter in the margins (PC): beside the white island of the content, under the header, snow falls slowly and
   now and then a little star twinkles - the same pictograms as on the Christmas stages (six-armed crystals, soft
   dots, four-pointed stars), barely there, a detail only. Homepage, categories and product pages; never in the cart
   and checkout, on phones, or for visitors who ask the system for less motion. Late November to February
   (#okla-snow shows it at any time).
   On the homepage, whose margins are white, the pictograms are icy blue (white would not show there), more of them,
   larger and finer crystals; they fall behind the products on its side stages, never in front of them, and belong to
   the page - from its top to its very end, scrolling with it - not to the window.
   The motion is that of real snow: each flake has its depth (0 far .. 1 near); the nearer it is, the larger, brighter
   and faster it falls (a constant terminal speed - snow does not accelerate), it sways a little as it flutters down,
   each on its own rhythm, and all of them drift together in a slow wind that changes direction now and then; the
   crystals turn slowly. Everything is random: places, sizes, speeds, rhythms, when and where a star lights up.
   One fixed canvas over the window (pointer-events none), drawn only in the margins between the header and the end
   of the content - never over the content, the header or the footer. */
(function(){
 'use strict';
 if(window.__oklaSnow)return;window.__oklaSnow=true;
 var d=document,b=d.body;if(!b||!window.requestAnimationFrame)return;
 var forced=/(^|#|&)okla-snow\b/.test(location.hash);
 var m=new Date().getMonth(),day=new Date().getDate();
 if(!forced&&!(m===11||m===0||m===1||(m===10&&day>=20)))return;
 if(!/(^|\s)type-(index|category|detail)(\s|$)/.test(b.className)||/(^|\s)ordering-process(\s|$)/.test(b.className)||d.querySelector('#content .empty-content-category'))return;
 var HOME=/(^|\s)type-index(\s|$)/.test(b.className),INK=HOME?'#6f9be0':'#fff',DIM=1;
 var mqPc=window.matchMedia('(min-width:992px)'),mqCalm=window.matchMedia('(prefers-reduced-motion: reduce)');

 var cv=null,g=null,dpr=1,W=0,H=0,flakes=[],stars=[],sprites=null,raf=0,last=0,t=0,nextStar=0,on=false;
 var R=Math.random;
 function rnd(a,c){return a+R()*(c-a)}

 /* the pictograms, drawn once into small canvases and then only placed (larger than they are ever drawn, so they stay
    sharp): white with a faint icy-blue rim, so they show on the blue stages; icy blue on the homepage */
 function sprite(size,draw){var c=d.createElement('canvas'),s=Math.ceil(size*dpr);c.width=c.height=s;var x=c.getContext('2d');x.scale(dpr,dpr);x.shadowColor=HOME?'rgba(30,70,150,.3)':'rgba(40,85,170,.62)';x.shadowBlur=HOME?1.2:2;draw(x,size);return c}
 function crystal(x,s){
  var r=s/2-2.5;x.translate(s/2,s/2);x.strokeStyle=INK;x.lineCap='round';x.lineWidth=Math.max(1,s/13);
  for(var i=0;i<6;i++){
   x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-r);
   var k=r*.55,l=r*.3;x.moveTo(0,-k);x.lineTo(-l*.8,-k-l*.75);x.moveTo(0,-k);x.lineTo(l*.8,-k-l*.75);
   k=r*.28;l=r*.18;x.moveTo(0,-k);x.lineTo(-l*.8,-k-l*.7);x.moveTo(0,-k);x.lineTo(l*.8,-k-l*.7);
   x.stroke();x.restore();
  }
 }
 /* the homepage's finer crystals, two kinds: a fern (three pairs of branches, a small hexagon in the middle, round tips)
    and a plate (a hexagon, short arms ending in little diamonds) */
 function fern(x,s){
  var r=s/2-3;x.translate(s/2,s/2);x.strokeStyle=INK;x.fillStyle=INK;x.lineCap='round';x.lineJoin='round';x.lineWidth=s/20;
  x.beginPath();for(var h=0;h<6;h++){var a=h*Math.PI/3;x.lineTo(Math.sin(a)*r*.16,-Math.cos(a)*r*.16)}x.closePath();x.stroke();
  for(var i=0;i<6;i++){
   x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(0,-r*.16);x.lineTo(0,-r);
   [[.36,.3],[.58,.32],[.78,.2]].forEach(function(q){var k=r*q[0],l=r*q[1];x.moveTo(0,-k);x.lineTo(-l*.87,-k-l*.5);x.moveTo(0,-k);x.lineTo(l*.87,-k-l*.5)});
   x.stroke();x.beginPath();x.arc(0,-r,s/26,0,6.283);x.fill();x.restore();
  }
 }
 function plate(x,s){
  var r=s/2-3;x.translate(s/2,s/2);x.strokeStyle=INK;x.fillStyle=INK;x.lineCap='round';x.lineJoin='round';x.lineWidth=s/20;
  x.beginPath();for(var h=0;h<6;h++){var a=h*Math.PI/3+Math.PI/6;x.lineTo(Math.sin(a)*r*.4,-Math.cos(a)*r*.4)}x.closePath();x.stroke();
  x.globalAlpha=.35;x.fill();x.globalAlpha=1;
  for(var i=0;i<6;i++){
   x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(0,-r*.34);x.lineTo(0,-r*.8);
   x.moveTo(0,-r*.6);x.lineTo(-r*.14,-r*.68);x.moveTo(0,-r*.6);x.lineTo(r*.14,-r*.68);x.stroke();
   x.beginPath();x.moveTo(0,-r);x.lineTo(r*.07,-r*.89);x.lineTo(0,-r*.78);x.lineTo(-r*.07,-r*.89);x.closePath();x.fill();x.restore();
  }
 }
 function rgba(a){return HOME?'rgba(111,155,224,'+a+')':'rgba(255,255,255,'+a+')'}
 function dot(x,s){var gr=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);gr.addColorStop(0,rgba(1));gr.addColorStop(.45,rgba(.85));gr.addColorStop(1,rgba(0));x.fillStyle=gr;x.fillRect(0,0,s,s)}
 function star(x,s){
  var c=s/2,r=s/2,w=s*.07;
  var gr=x.createRadialGradient(c,c,0,c,c,r*.55);gr.addColorStop(0,rgba(.55));gr.addColorStop(1,rgba(0));
  x.fillStyle=gr;x.fillRect(0,0,s,s);
  x.fillStyle=INK;x.beginPath();x.moveTo(c,c-r);
  x.quadraticCurveTo(c+w,c-w,c+r,c);x.quadraticCurveTo(c+w,c+w,c,c+r);x.quadraticCurveTo(c-w,c+w,c-r,c);x.quadraticCurveTo(c-w,c-w,c,c-r);x.fill();
 }
 function makeSprites(){sprites={crystals:HOME?[sprite(64,fern),sprite(64,plate)]:[sprite(32,crystal)],dot:sprite(16,dot),star:sprite(40,star)}}

 /* the margins in the window, now: left and right of the island, from the header (or the window's top) down to the
    end of the content; on the homepage the whole height of the window (the header covers its top) */
 var box={l:0,r:0,top:0,bot:0};
 function measure(){
  var cw=d.getElementById('content-wrapper'),hd=d.getElementById('header');if(!cw)return false;
  var c=cw.getBoundingClientRect();
  box.l=Math.max(0,c.left);box.r=Math.min(W,c.right);
  if(HOME){box.top=0;box.bot=H}
  else{box.top=Math.max(0,hd?hd.getBoundingClientRect().bottom:0,c.top);box.bot=Math.min(H,c.bottom)}
  return box.l>=60&&W-box.r>=60;
 }
 /* a place in one of the margins, the wider one more often */
 function marginX(pad){
  var a=box.l-pad,c=W-box.r-pad;if(a<0)a=0;if(c<0)c=0;
  var u=R()*(a+c);return u<a?pad/2+u:box.r+pad/2+(u-a);
 }

 /* a flake: depth z; a crystal for some of the nearer ones, a soft dot otherwise; y given on the homepage (a place on
    the page), otherwise in the window */
 function flake(top,y){
  var z=Math.pow(R(),1.6),cr=HOME?z>.2&&R()<.55:z>.35&&R()<.32;
  return {x:marginX(10),y:y!=null?y:top?rnd(-40,H):rnd(-60,-10),z:z,cr:cr,k:R()<.6?0:1,
   s:cr?(HOME?rnd(13,21):rnd(8,13))*(.7+z*.5):(HOME?rnd(3.2,6.4):rnd(2.6,5.2))*(.6+z*.7),
   v:(cr?16:14)+z*30+rnd(-3,3),           /* px/s, constant (terminal speed) */
   a:rnd(4,14)*(.5+z),f:rnd(.18,.45),p:R()*6.283,   /* the sway: amplitude, rhythm, phase */
   o:(cr?.5:.45)+z*.4,rot:R()*6.283,vr:rnd(-.3,.3)};
 }
 function count(h){var area=(box.l+(W-box.r))*Math.max(0,h);return Math.max(8,Math.min(HOME?220:90,Math.round(area/(HOME?6500:11000))))}
 /* the wind: a few slow waves of their own lengths, so it never repeats - now a breath to the left, now to the right */
 function wind(t){return 6*Math.sin(t*.07+1.3)+4*Math.sin(t*.161+.4)+2.5*Math.sin(t*.37)}

 /* the homepage: the snow belongs to the page, not to the window - it falls from the page's top to its very end and
    scrolls away with the page. Only the flakes in a band around the window are kept: those that leave it go, and the
    part of the page that scrolls into the band gets its share of new ones; the rest come in from the band's top. */
 var pA=null,pB=null;
 function homeFill(A,B){
  var n=count(B-A),i;
  for(i=flakes.length-1;i>=0;i--){var f=flakes[i];if(f.y<A-30||f.y>B+30||f.x<-30||f.x>W+30||(f.x>box.l+30&&f.x<box.r-30))flakes.splice(i,1)}
  if(flakes.length>n)flakes.length=n;
  var ex=[];if(pA==null)ex.push([A,B]);else{if(A<pA)ex.push([A,Math.min(B,pA)]);if(B>pB)ex.push([Math.max(A,pB),B])}
  var tot=0;ex.forEach(function(e){tot+=Math.max(0,e[1]-e[0])});
  var want=n-flakes.length,inEx=pA==null?want:Math.min(want,Math.floor(n*tot/Math.max(1,B-A)+R()));
  for(i=0;i<want;i++){
   var y;
   if(i<inEx&&tot>0){var u=R()*tot;for(var q=0;q<ex.length;q++){var len=Math.max(0,ex[q][1]-ex[q][0]);if(u<len){y=ex[q][0]+u;break}u-=len}}
   else y=A-rnd(0,25);
   flakes.push(flake(false,y));
  }
  pA=A;pB=B;
 }

 function resize(){
  dpr=Math.min(2,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';
  makeSprites();
 }
 function frame(now){
  raf=requestAnimationFrame(frame);
  var dt=Math.min(.05,(now-(last||now))/1000);last=now;t+=dt;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  if(!measure()||box.bot<=box.top)return;
  var sy=0;
  if(HOME){
   sy=window.scrollY||window.pageYOffset||0;
   var docH=Math.max(d.documentElement.scrollHeight,b.scrollHeight);
   homeFill(Math.max(-40,sy-150),Math.min(docH,sy+H+150));
  }else{var n=count(box.bot-box.top);while(flakes.length<n)flakes.push(flake(true));if(flakes.length>n)flakes.length=n}
  g.save();g.beginPath();g.rect(0,box.top,box.l,box.bot-box.top);g.rect(box.r,box.top,W-box.r,box.bot-box.top);g.clip();
  var w=wind(t);
  for(var i=0;i<flakes.length;i++){
   var f=flakes[i];
   f.y+=f.v*dt;f.x+=w*(.35+f.z*.65)*dt;f.rot+=f.vr*dt;
   /* gone below the window, out of it, or blown well under the island: a new one falls from the top (the homepage's
      band does this itself) */
   if(!HOME&&(f.y>H+20||f.x<-30||f.x>W+30||(f.x>box.l+30&&f.x<box.r-30))){flakes[i]=flake(false);continue}
   var x=f.x+Math.sin(t*f.f*6.283+f.p)*f.a,y=f.y-sy;
   if(y<-30||y>H+30)continue;
   g.globalAlpha=f.o*DIM;
   if(f.cr){g.save();g.translate(x,y);g.rotate(f.rot);g.drawImage(sprites.crystals[f.k%sprites.crystals.length],-f.s/2,-f.s/2,f.s,f.s);g.restore()}
   else g.drawImage(sprites.dot,x-f.s/2,y-f.s/2,f.s,f.s);
  }
  /* the stars: one lights up somewhere every second or two, swells and fades within two to four seconds (on the
     homepage at a place on the page) */
  if(t>=nextStar){if(stars.length<(HOME?8:5))stars.push({x:marginX(30),y:sy+rnd(box.top+20,Math.max(box.top+40,box.bot-20)),s:HOME?rnd(11,20):rnd(9,17),life:rnd(2.2,3.8),age:0,o:rnd(.55,.9)});nextStar=t+(HOME?rnd(.4,1.1):rnd(.7,1.9))}
  for(var j=stars.length-1;j>=0;j--){
   var st=stars[j];st.age+=dt;var k=st.age/st.life;if(k>=1){stars.splice(j,1);continue}
   var e=Math.sin(Math.PI*k),sz=st.s*(.6+.4*e);g.globalAlpha=st.o*e*e*DIM;
   g.drawImage(sprites.star,st.x-sz/2,st.y-sy-sz/2,sz,sz);
  }
  g.restore();g.globalAlpha=1;
 }
 function start(){
  if(on)return;on=true;
  cv=d.createElement('canvas');cv.id='okla-snow';cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:fixed;left:0;top:0;z-index:0;pointer-events:none;display:block';
  /* homepage: first in the body, so the side stages (also z-index 0, later in the page) are drawn over it */
  if(HOME)b.insertBefore(cv,b.firstChild);else b.appendChild(cv);g=cv.getContext('2d');resize();last=0;raf=requestAnimationFrame(frame);
 }
 function stop(){if(!on)return;on=false;cancelAnimationFrame(raf);if(cv)cv.remove();cv=null;flakes=[];stars=[]}
 function check(){if(mqPc.matches&&!mqCalm.matches)start();else stop()}
 window.addEventListener('resize',function(){if(on)resize();check()});
 (mqCalm.addEventListener?mqCalm.addEventListener('change',check):0);
 /* after the page has loaded, so it never holds the page up */
 if(d.readyState==='complete')setTimeout(check,600);else window.addEventListener('load',function(){setTimeout(check,600)});
})();
