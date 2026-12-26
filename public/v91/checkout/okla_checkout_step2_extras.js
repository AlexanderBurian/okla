/* Okla – order steps 1 and 2 ("Doprava a platba", "Informace o Vás"): the review-request opt-out joins the other
   checkboxes. The bottom bar itself is CSS only (okla_checkout_step2_extras.css). */
(function(){
 'use strict';
 if(window.__oklaStep2Extras)return;window.__oklaStep2Extras=true;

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
 function boot(){if(moveConsent()||++tries>40)return;setTimeout(boot,250)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
