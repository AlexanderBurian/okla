/* Okla – order steps 1 and 2 ("Doprava a platba", "Informace o Vás"). Phones/tablets: the bottom bar floats above the
      tab bar while its own place under the form is below the screen, with "‹ Zpět" on the left and "Pokračovat" /
      "Objednat" beside it, the same as where it settles; the review-request checkbox shows only once the bar reaches its
      own place. The bar gets .okla-co-float while it floats (okla_checkout_step2_extras.css). */
(function(){
 'use strict';
 if(window.__oklaStep2Extras)return;window.__oklaStep2Extras=true;

 function floatBar(){
  var nav=document.querySelector('.okla-step-nav');
  if(!nav||nav.__oklaFloat)return !!nav;
  if(!nav.querySelector('#submit-order,.next-step-finish,#orderFormButton,.next-step-forward'))return true;
  nav.__oklaFloat=true;
  var mark=document.createElement('div');
  mark.className='okla-co-float-mark';mark.setAttribute('aria-hidden','true');
  mark.style.cssText='height:1px;margin-top:-1px;pointer-events:none';
  nav.parentNode.insertBefore(mark,nav.nextSibling);
  var raf=0;
  function check(){raf=0;var floating=mark.getBoundingClientRect().top>window.innerHeight-2;
   if(nav.classList.contains('okla-co-float')!==floating)nav.classList.toggle('okla-co-float',floating)}
  function soon(){if(!raf)raf=requestAnimationFrame(check)}
  window.addEventListener('scroll',soon,{passive:true});window.addEventListener('resize',soon);
  setInterval(soon,1000);check();
  return true;
 }

 /* the review-request opt-out joins the other checkboxes above ("Nepřeji si odebírat newslettery", "Chci se
    registrovat"), in their look and with a shorter label - not under the order button. The same input, only moved
    within the order form, so Shoptet still receives it. */
 function moveConsent(){
  var c=document.querySelector('.okla-step-nav .consents'),fs=document.querySelector('form fieldset.stay-in-touch');
  if(!c||!fs)return !!document.querySelector('fieldset.stay-in-touch .consents');
  if(c.closest('form')!==fs.closest('form'))return true;
  fs.appendChild(c);
  var lab=c.querySelector('label');
  if(lab){var t=[].filter.call(lab.childNodes,function(n){return n.nodeType===3&&/hodnocen/i.test(n.textContent)})[0];
   if(t)t.textContent='Nechci žádost o hodnocení';}
  return true;
 }

 var tries=0;
 function boot(){var a=floatBar(),b=moveConsent();if((a&&b)||++tries>40)return;setTimeout(boot,250)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
