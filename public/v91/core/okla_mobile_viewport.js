/* Okla – phones inside Safari/Chrome, private mode and in-app WebViews (Instagram, Facebook, etc.).
   Their browser chrome changes the visual viewport without always changing CSS 100vh. Publish the actually visible
   height as a CSS variable, keep safe-area support enabled and mark the software-keyboard state. Layout only: native
   scrolling, forms and browser history remain untouched. */
(function(){
 'use strict';
 if(window.__oklaMobileViewport)return;window.__oklaMobileViewport=true;
 var root=document.documentElement,vv=window.visualViewport,raf=0,maxHeight=0,last='';
 /* the measured size goes only to the full-screen layers that use it (they inherit it down), not to <html>: a property
    set on <html> made the browser recompute the style of every element of the page each time */
 var LAYERS='#okla-v61-drawer,.okla-gal,#okla-cart-modal,.okla-ro,.okla-langdlg,.okla-search-overlay,#colorbox,okla-ai-chat';
 var sheet=null;
 function publish(h,w){
  var css=':is('+LAYERS+'){--okla-vv-height:'+h+'px;--okla-vv-width:'+w+'px}';
  if(css===last)return;last=css;
  if(!sheet){sheet=document.createElement('style');sheet.id='okla-vv-vars';document.head.appendChild(sheet)}
  sheet.textContent=css;
 }
 function editable(el){return !!(el&&el.matches&&el.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]),textarea,select,[contenteditable="true"]'))}
 /* the page may run under the notch only on the phone layout, whose header keeps clear of it; a phone turned on its side
    gets the wide layout and Safari itself keeps that one beside the notch */
 function viewportMeta(){
  var m=document.querySelector('meta[name="viewport"]');if(!m)return;
  var c=m.getAttribute('content')||'',on=matchMedia('(max-width:767px)').matches,n=c.replace(/,?\s*viewport-fit=cover/,'')+(on?', viewport-fit=cover':'');if(n!==c)m.setAttribute('content',n);
 }
 function measure(){
  raf=0;
  if(!matchMedia('(max-width:767px)').matches){root.classList.remove('okla-vv-ready','okla-vv-keyboard');return}
  var h=Math.max(1,Math.round(vv&&vv.height||window.innerHeight||root.clientHeight));
  var w=Math.max(1,Math.round(vv&&vv.width||window.innerWidth||root.clientWidth));
  if(!editable(document.activeElement)&&h>maxHeight)maxHeight=h;
  var keyboard=editable(document.activeElement)&&maxHeight>0&&h<maxHeight-120;
  publish(h,w);
  if(root.classList.contains('okla-vv-keyboard')!==keyboard)root.classList.toggle('okla-vv-keyboard',keyboard);
  if(!root.classList.contains('okla-vv-ready'))root.classList.add('okla-vv-ready');
 }
 function schedule(){if(raf)return;raf=requestAnimationFrame(measure)}
 /* the first measurement once the page is shown: reading the viewport while the page was still being put together
    forced the browser to lay out the whole page early (and again after every later change); the layers that use the
    size are all closed when the page opens, and the CSS default (100dvh) holds until then */
 viewportMeta();
 (function first(){if(!window.__oklaRevealed&&document.documentElement.classList.contains('okla-curtain')){setTimeout(first,120);return}schedule()})();
 window.addEventListener('resize',schedule,{passive:true});
 window.addEventListener('orientationchange',function(){maxHeight=0;setTimeout(viewportMeta,80);setTimeout(schedule,80)},{passive:true});
 document.addEventListener('focusin',function(){setTimeout(schedule,60)},true);
 document.addEventListener('focusout',function(){setTimeout(schedule,180)},true);
 document.addEventListener('visibilitychange',schedule,{passive:true});
 if(vv){vv.addEventListener('resize',schedule,{passive:true});vv.addEventListener('scroll',schedule,{passive:true})}
})();
