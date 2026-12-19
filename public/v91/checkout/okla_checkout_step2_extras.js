/* Okla – order step 2 ("Informace o Vás"), two small things:
   1. Phones/tablets: while the bottom bar floats over the form it carries only "Objednat" (the same as "Pokračovat" in
      the cart); "Zpět" and the review-request checkbox show when the bar reaches its own place under the form.
      The bar gets .okla-co-float while it floats (okla_checkout_step2_extras.css).
   2. "Nakupuji na firmu": the customer types only IČO and DIČ. The company name Shoptet requires is filled in from ARES
      by the IČO (and the DIČ too, when it is empty); the name field stays hidden and comes back only when ARES cannot
      find the IČO, so the customer can type it. */
(function(){
 'use strict';
 if(window.__oklaStep2Extras)return;window.__oklaStep2Extras=true;

 function floatBar(){
  var nav=document.querySelector('.okla-step-nav');
  if(!nav||nav.__oklaFloat)return !!nav;
  if(!nav.querySelector('#submit-order,.next-step-finish'))return true;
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

 function company(){
  var ico=document.getElementById('companyId'),name=document.getElementById('billCompany'),vat=document.getElementById('vatId');
  if(!ico||!name)return !!ico;
  if(ico.__oklaAres)return true;ico.__oklaAres=true;
  var group=name.closest('.form-group')||name.parentNode;
  function show(on){group.classList.toggle('okla-co-name-hidden',!on)}
  function set(el,v){if(!el||el.value===v)return;el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
  var last='',typedName=!!name.value,autoName='';
  show(false);
  name.addEventListener('input',function(e){if(e.isTrusted)typedName=true});
  function look(){
   var v=(ico.value||'').replace(/\s+/g,'');
   if(!/^\d{8}$/.test(v)||v===last)return;last=v;
   fetch('https://ares.gov.cz/ekonomicke-subjekty-v-be/rest/ekonomicke-subjekty/'+v,{headers:{Accept:'application/json'}})
    .then(function(r){if(!r.ok)throw r.status;return r.json()})
    .then(function(j){
     if(v!==(ico.value||'').replace(/\s+/g,''))return;
     if(!j||!j.obchodniJmeno)throw 'none';
     if(!typedName){autoName=j.obchodniJmeno;set(name,autoName)}
     if(vat&&!vat.value&&j.dic)set(vat,j.dic);
     show(typedName&&!name.value);
    })
    ['catch'](function(){if(v!==(ico.value||'').replace(/\s+/g,''))return;if(autoName&&name.value===autoName){autoName='';set(name,'')}if(!name.value)show(true)});
  }
  ico.addEventListener('input',look);ico.addEventListener('change',look);ico.addEventListener('blur',look);
  if(ico.value&&!name.value)look();
  /* sending without a name (ARES not reached): the field shows so Shoptet's own message has a place */
  var form=ico.form;if(form)form.addEventListener('submit',function(){var cb=document.getElementById('company-shopping');if((!cb||cb.checked)&&!name.value)show(true)},true);
  return true;
 }

 var tries=0;
 function boot(){var a=floatBar(),b=company();if((a&&b)||++tries>40)return;setTimeout(boot,250)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
