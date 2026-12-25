/* Okla – phones: the bottom bar's pictograms as on the big shops' apps - solid, clear shapes (a solid house with a door, four
   tiles, a solid cart, a clipboard with a white tick, three lines; paths classed f = filled, s = line, w = white line) instead
   of thin outlines; drawn into the items okla_behavior.js builds (okla_mobile_bottombar.css sizes them). */
(function(){
 'use strict';
 if(window.__oklaDownbar)return;window.__oklaDownbar=true;
  var ICON={
  home:'<path class="f" d="M10.7 3.45a2 2 0 0 1 2.6 0l7 5.95A2 2 0 0 1 21 10.93V19a2 2 0 0 1-2 2h-4v-5.5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1V21H5a2 2 0 0 1-2-2v-8.07a2 2 0 0 1 .7-1.53z"/>',
  catalog:'<rect class="f" x="3" y="3" width="8" height="8" rx="2.2"/><rect class="f" x="13" y="3" width="8" height="8" rx="2.2"/><rect class="f" x="3" y="13" width="8" height="8" rx="2.2"/><rect class="f" x="13" y="13" width="8" height="8" rx="2.2"/>',
  cart:'<path class="s" d="M3.6 3.5h1.1a1 1 0 0 1 .97.76L6.2 6.5"/><path class="f" d="M5.4 6h15.3a1 1 0 0 1 .97 1.24l-1.6 6.5A2 2 0 0 1 18.13 15.3H8.6a2 2 0 0 1-1.95-1.55z"/><circle class="f" cx="9" cy="19.5" r="1.9"/><circle class="f" cx="17.5" cy="19.5" r="1.9"/>',
  orders:'<path class="f" d="M7.5 4H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 22h10a2.5 2.5 0 0 0 2.5-2.5v-13A2.5 2.5 0 0 0 17 4h-.5v.5A2.5 2.5 0 0 1 14 7h-4a2.5 2.5 0 0 1-2.5-2.5z"/><rect class="f" x="9" y="2" width="6" height="3.6" rx="1.3"/><path class="w" d="m8.8 14 2.3 2.3 4.3-4.5"/>',
  menu:'<path class="s" d="M4 6.5h16M4 12h16M4 17.5h16"/>'
 };
 function draw(bar){
  [].forEach.call(bar.querySelectorAll('.okm61-bottom-action'),function(a){
   var k=a.getAttribute('data-okm61-kind'),svg=a.querySelector('svg');
   if(!svg||!ICON[k]||svg.getAttribute('data-okla-solid')===k)return;
   svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('data-okla-solid',k);svg.setAttribute('data-okla-nogrid','');svg.setAttribute('class','okla-tb-ic okla-tb-ic--'+k);svg.innerHTML=ICON[k];
  });
 }
 function attach(){
  var bar=document.getElementById('okla-v61-bottom');if(!bar)return false;
  draw(bar);
  if(bar.__oklaDownbar)return true;bar.__oklaDownbar=true;
  try{new MutationObserver(function(){draw(bar)}).observe(bar,{childList:true,subtree:true})}catch(e){}
  return true;
 }
 var n=0;function tick(){if(attach())return;if(++n<40)setTimeout(tick,250)}
 tick();
 /* the bar is built only when a page opened wide is turned upright */
 var phone=window.matchMedia('(max-width:767px)'),turned=function(){if(phone.matches){n=0;tick()}};
 if(phone.addEventListener)phone.addEventListener('change',turned);else if(phone.addListener)phone.addListener(turned);
})();
