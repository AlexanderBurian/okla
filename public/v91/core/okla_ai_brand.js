/* Okla AI widget branding bridge. The deployed widget has its own multilingual
   shadow DOM, so branding is changed without replacing that newer runtime. */
(function(){
'use strict';
if(window.__oklaAiBrandV91)return;
window.__oklaAiBrandV91=true;
var base=window.__oklaAssetBase||'';
function logo(){return typeof window.oklaShopLogoUrl==='function'?window.oklaShopLogoUrl():'https://cdn.myshoptet.com/usr/www.okla.cz/user/logos/okla-logo-2026-upload.png'}
var avatar=base+'ai/v1/assets/okla-support-portrait.webp';

function patch(host){
 var root=host&&host.shadowRoot;
 if(!root||root.querySelector('style[data-okla-brand-patch]'))return false;
 var style=document.createElement('style');
 style.setAttribute('data-okla-brand-patch','');
 style.textContent=''
  +'.brand-mini{display:block!important;width:116px!important;height:30px!important;background:transparent!important}'
  +'.brand-mini img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important}'
  +'.welcome-brand,.welcome-title{display:none!important}'
  +'.welcome{justify-content:center!important;padding-top:30px!important}'
  +'.welcome-input{margin-top:0!important}'
  +'.assistant-avatar{overflow:visible!important;border-radius:0!important;background:transparent!important}'
  +'.assistant-avatar img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;border-radius:50%!important}'
  +'textarea{font-size:16px!important}'
  +'@media(max-width:767px){.panel:not(.open)+.launcher{bottom:calc(var(--okla-mobile-bottom-clearance,68px) + 8px)!important}.panel.open{max-height:var(--okla-vv-height,100dvh)!important}:host(.okla-ai-product-mobile) .panel:not(.open)+.launcher{display:none!important}}';
 root.appendChild(style);

 function apply(){
  var brand=root.querySelector('.brand-mini img');
  if(brand&&brand.getAttribute('src')!==logo()){brand.removeAttribute('srcset');brand.src=logo();brand.removeAttribute('hidden')}
  var welcome=root.querySelector('.welcome');
  if(welcome){welcome.removeAttribute('aria-labelledby');welcome.setAttribute('aria-label','Okla.cz')}
  root.querySelectorAll('.welcome-brand,.welcome-title').forEach(function(node){node.remove()});
  root.querySelectorAll('.assistant-avatar img').forEach(function(img){
   if(img.getAttribute('src')!==avatar){img.src=avatar;img.removeAttribute('hidden')}
  });
 }
 apply();
 new MutationObserver(apply).observe(root,{childList:true,subtree:true});
 return true;
}

function scan(){
 var host=document.querySelector('okla-ai-chat');
 if(!host)return false;
 host.classList.toggle('okla-ai-product-mobile',matchMedia('(max-width:767px)').matches&&!!document.body&&document.body.matches('.type-detail,.type-product'));
 return patch(host);
}
if(!scan()&&window.MutationObserver){
 var observer=new MutationObserver(function(){if(scan())observer.disconnect()});
 observer.observe(document.documentElement,{childList:true,subtree:true});
}
/* A hidden launcher remains the widget's single source of truth. Explicit AI
   triggers can still open it on a phone product page without showing the
   floating bot pictogram. */
document.addEventListener('click',function(e){
 var trigger=e.target&&e.target.closest&&e.target.closest('[data-okla-ai-open],.okla-ai-trigger,a[href="#okla-ai-chat"],a[href="#okla-ai"]');
 if(!trigger)return;
 var host=document.querySelector('okla-ai-chat'),root=host&&host.shadowRoot,launcher=root&&root.querySelector('.launcher'),panel=root&&root.querySelector('.panel');
 if(!launcher)return;
 e.preventDefault();
 if(!(panel&&panel.classList.contains('open')))launcher.click();
});
window.addEventListener('resize',scan,{passive:true});
})();

/* The chat button steps aside (an open chat stays open):
   - on the homepage until the visitor has scrolled a little (once shown, it stays);
   - while search, the Katalog / Menu panel, the added-to-cart panel, the login popup or the hover cart is open. */
(function(){
 if(window.__oklaAiAwayV1)return;window.__oklaAiAwayV1=true;
 var root=document.documentElement,isHome=!!(document.body&&document.body.classList.contains('type-index')),scrolledOnce=!isHome;
 /* Phones: while away the round button waits just outside the right edge, with the same motion as its reveal,
    so when it may show (after a little scrolling, or when a panel closes) it slides in from the right. */
 var CSS=':host(.okla-ai-away) .panel:not(.open)+.launcher{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .16s ease,visibility 0s linear .16s!important}'+
  '@media (max-width:466px){:host(.okla-ai-away) .panel:not(.open)+.launcher{transform:translateX(calc(100% + 24px))!important;transition:opacity .2s ease,transform .5s cubic-bezier(.16,1,.3,1),visibility 0s linear .5s!important}}';
 function overlayOpen(){
  var b=document.body;
  if(root.classList.contains('okla-m-lock')||root.classList.contains('okla-m-sdrop-on')||root.classList.contains('okla-search-open')||root.classList.contains('okla-cm-lock'))return true;
  if(b&&(b.classList.contains('okla-v61-locked')||b.classList.contains('login-window-visible')))return true;
  var cp=document.getElementById('okla-cart-preview');if(cp&&cp.classList.contains('is-open'))return true;
  return false;
 }
 function update(){
  var host=document.querySelector('okla-ai-chat');if(!host)return;
  var sr=host.shadowRoot;
  if(sr&&!sr.querySelector('style[data-okla-ai-away]')){var st=document.createElement('style');st.setAttribute('data-okla-ai-away','');st.textContent=CSS;sr.appendChild(st)}
  if(!scrolledOnce&&window.scrollY>=Math.min(520,Math.max(320,window.innerHeight*.55)))scrolledOnce=true;
  host.classList.toggle('okla-ai-away',!scrolledOnce||overlayOpen());
 }
 var queued=false;function soon(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;update()})}
 window.addEventListener('scroll',soon,{passive:true});
 new MutationObserver(soon).observe(root,{attributes:true,attributeFilter:['class']});
 function watchBody(){if(document.body)new MutationObserver(soon).observe(document.body,{attributes:true,attributeFilter:['class'],childList:true})}
 if(document.body)watchBody();else document.addEventListener('DOMContentLoaded',watchBody,{once:true});
 document.addEventListener('click',function(){setTimeout(soon,0)},true);
 var cpWatched=false;
 setInterval(function(){
  var cp=document.getElementById('okla-cart-preview');
  if(cp&&!cpWatched){cpWatched=true;new MutationObserver(soon).observe(cp,{attributes:true,attributeFilter:['class']})}
 },1000);
 update();
})();
