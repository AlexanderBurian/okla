/* Okla – pictures are always there. A picture with loading="lazy" is fetched only when it comes near the screen; in a
   row that slides sideways (the brand bands, the article slider, product rows, the cart's suggestions, the gallery's
   thumbnails, the add-on tiles on phones) the pictures beyond the edge are "far away" until the row is moved, so a swipe
   showed empty boxes for a moment. Here every such row is watched: as soon as it comes near the screen (vertically),
   all its pictures are fetched (loading="eager"; a picture still waiting in data-src gets its address). Rows added later
   (the page's scripts build many of them) are found too. */
(function(){
 'use strict';
 if(window.__oklaImgReady)return;window.__oklaImgReady=true;
 if(!('IntersectionObserver' in window))return;
 var NEAR='900px 0px';
 function sideways(el){
  /* the nearest ancestor (a few levels up) that clips or scrolls sideways and is wider inside than outside */
  for(var e=el.parentElement,i=0;e&&i<8&&e!==document.body;e=e.parentElement,i++){
   var o=getComputedStyle(e).overflowX;
   /* (a row of cards: wider inside by more than a few pixels - a picture's own frame clipping a sliver does not count) */
   if((o==='auto'||o==='scroll'||o==='hidden'||o==='clip')&&e.scrollWidth>e.clientWidth+40)return e;
  }
  return null;
 }
 function wake(box){
  [].forEach.call(box.querySelectorAll('img'),function(im){
   var ds=im.getAttribute('data-src');
   if(ds&&(!im.getAttribute('src')||/^data:/.test(im.getAttribute('src'))))im.setAttribute('src',ds);
   if(im.loading==='lazy')im.loading='eager';
  });
 }
 var io=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);e.target.__oklaImgWatched=2;wake(e.target)}});
 },{rootMargin:NEAR});
 function scan(){
  var imgs=document.querySelectorAll('img[loading="lazy"]:not([data-okla-ir]),img[data-src]:not([data-okla-ir])');
  for(var i=0;i<imgs.length;i++){
   var im=imgs[i];im.setAttribute('data-okla-ir','1');
   var box=sideways(im);if(!box)continue;
   if(box.__oklaImgWatched===2){wake(box);continue}
   if(!box.__oklaImgWatched){box.__oklaImgWatched=1;io.observe(box)}
  }
 }
 var t=0;function later(){clearTimeout(t);t=setTimeout(scan,300)}
 /* after the page is shown (its rows are built by then), then whenever content is added */
 (function first(){if(window.__oklaRevealed||document.readyState==='complete')later();else setTimeout(first,200)})();
 addEventListener('load',later);
 if(window.MutationObserver)new MutationObserver(function(rs){for(var i=0;i<rs.length;i++){if(rs[i].addedNodes.length){later();return}}}).observe(document.documentElement,{childList:true,subtree:true});
})();
