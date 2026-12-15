/* Okla.cz – phones: a search field on top of the Katalog panel. The bar's pictograms are drawn by okla_mobile_downbar.js;
   the bar's look (a floating rounded bar, the current item on a grey pill) is in okla_mobile_app.css. */
(function(){
 'use strict';
 if(window.__oklaMobileBarAppV1)return;window.__oklaMobileBarAppV1=true;
 /* Katalog: a search field under "Všechny kategorie" */
 function catSearch(){
  var o=document.getElementById('okla-v61-drawer');if(!o||o.classList.contains('okla-mm-open'))return;
  var body=o.querySelector('.okm61-drawer-body');if(!body||body.querySelector('.okla-cat-search'))return;
  var f=document.createElement('form');f.className='okla-cat-search';f.action='/vyhledavani/';f.method='get';f.setAttribute('role','search');
  f.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var q=document.createElement('input');q.type='search';q.name='string';q.placeholder='Hledat v katalogu…';q.setAttribute('aria-label','Hledat');f.appendChild(q);
  var t=body.querySelector('.okla-tb-cats-title');body.insertBefore(f,t?t.nextSibling:body.firstChild);
  if(window.oklaSearchDrop)window.oklaSearchDrop(f); /* the results over the whole screen, as in the header search */
 }
 document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('#okla-v61-bottom .okm61-bottom-action[data-okm61-kind="catalog"]');
  if(b)setTimeout(catSearch,0);
 });
})();
