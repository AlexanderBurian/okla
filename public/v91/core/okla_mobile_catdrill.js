/* Okla – phones, the Katalog panel: tapping a category that has subcategories opens them right under it (the row
   stays, its arrow turns down, the list slides open below: "Zobrazit vše" first, then the subcategories with a product
   photo each - names from the shop's own menu, photos from okla_subcats.js). Tapping it again closes the list; opening
   another category closes the one open before. A category without subcategories goes straight to its page. */
(function(){
 'use strict';
 if(window.__oklaCatDrill)return;window.__oklaCatDrill=true;
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 function pathOf(h){try{return new URL(h,location.origin).pathname}catch(e){return String(h||'')}}
 var SV='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
 function chev(){var c=el('span','okm61-cat-row-chevron');c.innerHTML=SV+'<path d="m9 6 6 6-6 6"/></svg>';return c}

 function build(href,subs){
  var box=el('div','okla-cd-sub'),inner=el('div','okla-cd-sub__in'),list=el('div','okla-cd-sub__list');
  var all=el('a','okm61-cat-row okla-cd__all');all.href=href;all.append(el('span','okm61-cat-row-label','Zobrazit vše'),chev());list.appendChild(all);
  var imgs={};
  subs.forEach(function(s){
   var a=el('a','okm61-cat-row okla-cd__row');a.href=s.href;
   var ic=el('span','okm61-category-icon okla-cd__icon'),img=el('img');img.alt='';img.decoding='async';ic.appendChild(img);imgs[s.href]=img;
   a.append(ic,el('span','okm61-cat-row-label',s.label),chev());list.appendChild(a);
  });
  inner.appendChild(list);box.appendChild(inner);
  var S=window.oklaSubcats;
  if(S&&S.images)S.images(href,subs).then(function(map){
   Object.keys(imgs).forEach(function(h){var src=map&&map[h];if(src)imgs[h].src=src;else imgs[h].parentNode.classList.add('is-empty')});
  }).catch(function(){});
  return box;
 }
 function setOpen(row,on){
  var box=row.nextElementSibling;
  if(!box||!box.classList.contains('okla-cd-sub'))return;
  row.classList.toggle('is-expanded',on);row.setAttribute('aria-expanded',on?'true':'false');
  box.classList.toggle('is-open',on);
 }
 function toggle(row,href,subs){
  var list=row.parentNode;
  var box=row.nextElementSibling;
  if(!box||!box.classList.contains('okla-cd-sub')){box=build(href,subs);row.after(box);void box.offsetHeight}
  var on=!row.classList.contains('is-expanded');
  /* one category open at a time */
  [].slice.call(list.querySelectorAll(':scope > .okm61-cat-row.is-expanded')).forEach(function(r){if(r!==row)setOpen(r,false)});
  setOpen(row,on);
  if(on)setTimeout(function(){var r=row.getBoundingClientRect(),p=row.closest('.okm61-drawer-body')||row.closest('.okm61-drawer-panel');if(p&&r.top<p.getBoundingClientRect().top+8)row.scrollIntoView({block:'start',behavior:'smooth'})},40);
 }
 /* a category row of the Katalog panel (not the Menu panel) */
 document.addEventListener('click',function(e){
  if(e.button>0||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var row=e.target.closest&&e.target.closest('#okla-v61-drawer:not(.okla-mm-open) .okm61-drawer-body>.okm61-drawer-list>.okm61-cat-row');
  if(!row)return;
  var S=window.oklaSubcats;if(!S||!S.list)return;
  var href=pathOf(row.getAttribute('href')),subs=S.list(href);
  if(!subs||!subs.length)return;
  e.preventDefault();e.stopPropagation();
  toggle(row,href,subs);
 },true);
})();
