/* OKLA – small product pictures (variant and add-on menus, the sticky buy bar): the shop's photos are square with the
   product at 90 % of the longer side, so a wide product (Flipper) turns into a thin strip in a small box. This finds
   where the product is in the photo and scales the picture so the product itself fills the box. */
(function(){
 'use strict';
 if(window.__oklaThumbFit)return;window.__oklaThumbFit=true;
 var SEL='.okla-dd__pic img,.okla-dd__othumb img,.okla-dbb__pic img';
 var cache={};
 function local(u){var m=String(u||'').match(/^https?:\/\/cdn\.myshoptet\.com\/usr\/www\.okla\.cz(\/user\/[^#]+)/);if(m)return location.origin+m[1];return /^https?:\/\/www\.okla\.cz\//.test(u)?u:null}
 function bbox(src,done){
  if(cache[src]){if(cache[src].box)done(cache[src].box);else cache[src].wait.push(done);return}
  var u=local(src);if(!u)return;
  var c=cache[src]={box:null,wait:[done]},im=new Image();
  im.onload=function(){try{
   var N=96,cv=document.createElement('canvas'),r=im.naturalWidth/im.naturalHeight,w=r>=1?N:Math.round(N*r),h=r>=1?Math.round(N/r):N;
   cv.width=w;cv.height=h;var x=cv.getContext('2d');x.drawImage(im,0,0,w,h);var d=x.getImageData(0,0,w,h).data;
   var x0=w,y0=h,x1=-1,y1=-1;
   for(var j=0;j<h;j++)for(var i=0;i<w;i++){var k=(j*w+i)*4;if(d[k+3]>20&&(d[k]<236||d[k+1]<236||d[k+2]<236)){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}
   if(x1<0)return;
   c.box={r:r,x0:x0/w,y0:y0/h,x1:(x1+1)/w,y1:(y1+1)/h};
   c.wait.forEach(function(f){f(c.box)});c.wait=[];
  }catch(e){}};
  im.src=u;
 }
 function fit(img){
  var src=img.currentSrc||img.src;if(!src||img.getAttribute('data-okla-fit')===src)return;
  bbox(src,function(b){
   var p=img.parentElement;if(!p)return;var W=p.clientWidth,H=p.clientHeight;if(W<8||H<8)return;
   var r=img.naturalWidth&&img.naturalHeight?img.naturalWidth/img.naturalHeight:b.r;if(Math.abs(r-b.r)>.02)return;
   var cw=b.x1-b.x0,ch=b.y1-b.y0,IW=Math.min(.92*W/cw,.92*H*r/ch),IH=IW/r;
   var L=W/2-(b.x0+cw/2)*IW,T=H/2-(b.y0+ch/2)*IH,s=img.style;
   p.style.setProperty('position','relative','important');p.style.setProperty('overflow','hidden','important');
   s.setProperty('position','absolute','important');s.setProperty('max-width','none','important');s.setProperty('max-height','none','important');
   s.setProperty('width',(IW/W*100).toFixed(2)+'%','important');s.setProperty('height','auto','important');s.setProperty('aspect-ratio',String(r),'important');
   s.setProperty('left',(L/W*100).toFixed(2)+'%','important');s.setProperty('top',(T/H*100).toFixed(2)+'%','important');
   s.setProperty('object-fit','contain','important');
   img.setAttribute('data-okla-fit',src);p.__oklaFitWH=W+'x'+H;
   if(window.ResizeObserver&&!p.__oklaFitRO){p.__oklaFitRO=new ResizeObserver(function(){if(p.clientWidth>7&&p.__oklaFitWH!==p.clientWidth+'x'+p.clientHeight){img.removeAttribute('data-okla-fit');fit(img)}});p.__oklaFitRO.observe(p)}
  });
 }
 var t=null;
 function run(){t=null;[].forEach.call(document.querySelectorAll(SEL),function(img){if(img.complete&&img.naturalWidth)fit(img);else img.addEventListener('load',function(){fit(img)},{once:true})})}
 function soon(){if(!t)t=setTimeout(run,60)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 window.addEventListener('load',run);
 if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].target;if(n.nodeType===1&&(n.tagName==='IMG'||n.querySelector&&n.querySelector('img'))&&n.closest&&n.closest('.okla-dd,.okla-dbb')){soon();return}}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
})();
