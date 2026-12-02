/* Okla – product page: sharp photos in the photo strip under the big picture. Shoptet gives the tiles a 100 x 100 px
   picture, shown at 100 px - blurred on phones and sharp screens. The same address with x=240&y=240 gives the same photo
   at 240 px. Works on the src and the lazy data-src, and again when Shoptet swaps them. */
(function(){
 'use strict';
 if(window.__oklaProductThumbs)return;window.__oklaProductThumbs=true;
 var RE=/([?&])x=100&y=100/;
 function sharp(img){
  ['src','data-src'].forEach(function(at){var v=img.getAttribute(at);if(v&&RE.test(v))img.setAttribute(at,v.replace(RE,'$1x=240&y=240'))});
 }
 function run(){[].forEach.call(document.querySelectorAll('#content a.p-thumbnail img'),sharp)}
 run();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);
 setTimeout(run,800);setTimeout(run,2500);
 var box=document.querySelector('#content .p-thumbnails');
 if(box&&window.MutationObserver)new MutationObserver(function(ms){ms.forEach(function(m){if(m.target&&m.target.tagName==='IMG')sharp(m.target)})}).observe(box,{subtree:true,attributes:true,attributeFilter:['src','data-src']});
})();
