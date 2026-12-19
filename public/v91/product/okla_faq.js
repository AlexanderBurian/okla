/* Okla product page - "Časté dotazy": the fourth section under the product (after the description, the parameters and
   the reviews; okla_detail_tabs.js makes it a tab on PC and a row on phones). Concrete questions people really ask
   about the product, each in a smooth light grey box that opens to its answer; no question-mark icons. The answers
   are in the page from the start (only folded), and the same questions go to search engines as FAQPage data.
   The questions of each product are one small file, v91/faq/<the product's address>.json ([[question, answer], ...]),
   fetched only on that product's page; FAQ lists the products that have one, so no other page asks for a file.
   window.oklaFaqHas() -> does this page have questions; window.oklaFaqMount(pane) fills the pane. */
(function(){
 'use strict';
 if(window.__oklaFaq)return;window.__oklaFaq=1;
 /* @faq-index */
 var FAQ=['aneng-616','aneng-aos03','aneng-b60','aneng-g50','aneng-gn702','aneng-th06','aneng-th104','benetech-gm1010','benetech-gm1351','benetech-gm200a','benetech-gm605','benetech-gm610','benetech-gm620','benetech-gm8902','chytre-bryle-a2','chytre-bryle-f62','detsky-digitalni-mikroskop-012-50-s-2-0-displejem-a-led-osvetlenim','ec02-a-mini-bezdratovy-adapter-carplay-a-android-auto','endoskop-f220','endoskop-nk-5001-pro','endoskop-p80','flipper-one','flipper-zero-multitool','flipper-zero-wi-fi-devboard','fnirsi-2c23t','fnirsi-fnb58','fnirsi-lcr-p1','fnirsi-wmt-10','habotest-ht67','inspekcni-kamera-b313','kingbolen-ediag','lafvin-esp32-s3-starter-kit','lilygo-fabgl-vga32','lilygo-t-deck-plus-868','lilygo-t-deck-plus','lilygo-t-display-s3-amoled','lilygo-t-dongle-s3-plus','lilygo-t-embed-cc1101-plus','lilygo-t-embed-cc1101','lilygo-t-encoder-pro','lilygo-t-lora-c6','m5stack-cardputer-adv','mestek-am10','mikroskop-hm020','onten-otn-8108','ph-metr-ph-04l','pixelovy-displej-id32','posuvne-meritko-qst-express','samolepici-termopapir-57x25','tasi-ta650a','termopapir-57x25','termotiskarna-x18','tester-vody-mf-x41','tloustkomer-hw-300','usb-c-hub-5v1','usb-mikroskop-1000x','vlhkomer-mt10','waveshare-esp32-c3','wintact-wt87a','wintact-wt87b','yesido-tv15'];
 /* @end */
 var base=window.__oklaAssetBase||'';
 function slug(){var m=location.pathname.match(/^\/([a-z0-9-]+)\/?$/);return m?m[1]:''}
 /* the questions written in Shoptet: a hidden section at the end of the product's description,
    <section data-okla-native="faq" hidden><h2>Časté dotazy</h2><div><h3>question</h3><p>answer</p>…</div>…</section>;
    read once and taken out of the description (the FAQ tab shows them). Without it, the file above is used. */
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
 function has(){if(native())return true;var s=slug();return !!s&&FAQ.indexOf(s)>-1}
 var data=null;
 function load(){
  if(!data&&native())data=Promise.resolve(nat);
  if(!data)data=fetch(base+'v91/faq/'+slug()+'.json',{mode:'cors'}).then(function(r){if(!r.ok)throw 0;return r.json()});
  return data;
 }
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
