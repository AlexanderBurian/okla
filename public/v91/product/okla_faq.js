/* Okla product page - "Časté dotazy": the fourth section under the product (after the description, the parameters and
   the reviews; okla_detail_tabs.js makes it a tab on PC and a row on phones). Concrete questions people really ask
   about the product, each in a smooth light grey box that opens to its answer; no question-mark icons. The answers
   are in the page from the start (only folded), and the same questions go to search engines as FAQPage data.
   The questions are native Shoptet content: a hidden section at the end of the product's description (below).
   window.oklaFaqHas() -> does this page have questions; window.oklaFaqMount(pane) fills the pane. */
(function(){
 'use strict';
 if(window.__oklaFaq)return;window.__oklaFaq=1;
 /* the questions written in Shoptet: a hidden section at the end of the product's description,
    <section data-okla-native="faq" hidden><h2>Časté dotazy</h2><div><h3>question</h3><p>answer</p>…</div>…</section>;
    read once and taken out of the description (the FAQ tab shows them). */
 var nat=null;
 function native(){
  if(nat)return nat;
  var sec=document.querySelector('[data-okla-native="faq"]');if(!sec)return null;
  var list=[].map.call(sec.querySelectorAll('h3'),function(h){
   var q=h.textContent.replace(/\s+/g,' ').trim(),ps=[],n=h.nextElementSibling;
   while(n&&n.tagName!=='H3'){if(n.tagName==='P'){var t=n.textContent.replace(/\s+/g,' ').trim();if(t)ps.push(t)}n=n.nextElementSibling}
   return q&&ps.length?[q,ps.join('\n\n')]:null;
  }).filter(Boolean);
  if(!list.length)return null;
  if(sec.parentNode)sec.parentNode.removeChild(sec);
  nat=list;return nat;
 }
 function has(){return !!native()}
 function load(){return native()?Promise.resolve(nat):Promise.reject(0)}
 if(has())load().then(seo,function(){});
 var NS='http://www.w3.org/2000/svg';
 function chev(){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class','okla-faq__chev');var p=document.createElementNS(NS,'path');p.setAttribute('d','m6 9 6 6 6-6');s.appendChild(p);return s}
 function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
 function render(pane,list){
  var box=el('div','okla-faq');
  list.forEach(function(qa,i){
   var item=el('div','okla-faq__item'),h=el('h3','okla-faq__h'),b=el('button','okla-faq__q');
   b.type='button';b.id='okla-faq-q'+i;b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','okla-faq-a'+i);
   b.appendChild(el('span','okla-faq__qt',qa[0]));b.appendChild(chev());h.appendChild(b);
   var a=el('div','okla-faq__a');a.id='okla-faq-a'+i;a.setAttribute('role','region');a.setAttribute('aria-labelledby',b.id);
   var inner=el('div','okla-faq__ai');String(qa[1]).split(/\n\n+/).forEach(function(par){inner.appendChild(el('p','',par))});
   a.appendChild(inner);item.appendChild(h);item.appendChild(a);box.appendChild(item);
   b.addEventListener('click',function(){var open=!item.classList.contains('is-open');item.classList.toggle('is-open',open);b.setAttribute('aria-expanded',open?'true':'false');try{b.blur()}catch(x){}});
  });
  pane.textContent='';pane.appendChild(box);
 }
 /* the same questions for search engines (FAQPage) */
 function seo(list){
  if(!list||!list.length||document.getElementById('okla-faq-ld'))return;
  var s=document.createElement('script');s.type='application/ld+json';s.id='okla-faq-ld';
  s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:list.map(function(qa){return {'@type':'Question',name:qa[0],acceptedAnswer:{'@type':'Answer',text:qa[1]}}})});
  (document.head||document.documentElement).appendChild(s);
 }
 window.oklaFaqHas=has;
 window.oklaFaqMount=function(pane){
  return load().then(function(list){if(list&&list.length)render(pane,list);return list},function(){return null});
 };
})();
