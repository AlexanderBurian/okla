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
 var FAQ=['a2-chytre-bryle-s-kamerou-a-ai-prekladem','aneng-616-digitalni-multimetr-6000-counts','aneng-aos03-osciloskopicky-multimetr','aneng-b60-laserovy-dalkomer-60-m','aneng-g50-zeleny-laserovy-dalkomer-50-m','aneng-gn702-lcr-merici-pinzeta','aneng-th06-bezkontaktni-ir-teplomer','aneng-th104-bezkontaktni-infracerveny-teplomer-s-barevnym-displejem-50-az-550-c','b313-inspekcni-kamera-se-dvema-objektivy-5-m','benetech-gm1010-digitalni-luxmetr','benetech-gm1351-digitalni-hlukomer','benetech-gm200a-tloustkomer-laku','benetech-gm605-vlhkomer-dreva-a-stavebnich-materialu','benetech-gm610-vlhkomer-dreva','benetech-gm620-vlhkomer-s-externi-sondou','benetech-gm8902-anemometr-s-oddelenou-sondou','detsky-digitalni-mikroskop-012-50-s-2-0-displejem-a-led-osvetlenim','ec02-a-mini-bezdratovy-adapter-carplay-a-android-auto','f220-wi-fi-endoskop-5-5-mm-5-m','f62-prekladove-chytre-bryle-cerne','flipper-one-otevreny-linuxovy-sitovy-multitool','flipper-zero-kapesni-multitool-pro-elektroniku','flipper-zero-wi-fi-devboard','fnirsi-2c23t-osciloskop-multimetr-a-generator-3v1','fnirsi-fnb58-usb-tester-rychleho-nabijeni','fnirsi-lcr-p1-tester-soucastek','fnirsi-wmt-10-bezkontaktni-vlhkomer-dreva-a-zdiva','habotest-ht67-meric-vlhkosti-materialu','hm020-digitalni-mikroskop-s-2-displejem','hw-300-digitalni-tloustkomer-laku-a-povlaku-0-2000-m-fe-nfe','id32-pixelovy-displej-a-stolni-budik','kingbolen-ediag-bluetooth-obd2-diagnostika-pro-android-a-ios','lafvin-esp32-s3-wroom-super-starter-kit','lilygo-fabgl-vga32-q127','lilygo-t-deck-plus-868-mhz-gps-u-blox-s-externi-antenou','lilygo-t-deck-plus-kapesni-esp32-komunikator','lilygo-t-display-s3-amoled','lilygo-t-dongle-s3-plus','lilygo-t-embed-cc1101-multifunkcni-esp32-s3','lilygo-t-embed-cc1101-plus-s-externimi-antenami-pruhledny','lilygo-t-encoder-pro-amoled','lilygo-t-lora-c6-868-mhz','m5stack-cardputer-adv-programovatelny-mini-pocitac','mestek-am10-digitalni-anemometr','mf-x41-tester-kvality-vody-4v1','mt10-digitalni-hrotovy-vlhkomer-dreva-a-papiru','nk-5001-pro-3v1-endoskop-5-5-mm','onten-8108-usb-3-0-hub-se-7-porty','p80-prumyslovy-endoskop-4-3-5-m','ph-04l-digitalni-ph-metr','qst-express-digitalni-posuvne-meritko-150-mm-z-kompozitu-s-uhlikovymi-vlakny','samolepici-termalni-papir-57-25-mm-5-roli','tasi-ta8151-digitalni-hlukomer','termalni-papir-pro-detske-fotoaparaty-57-25-mm-5-roli','usb-c-hub-5v1-se-2-usb-3-0-cteckou-sd-microsd-a-nabijecim-portem-usb-c','usb-digitalni-mikroskop-50-1000','waveshare-esp32-c3-s-0-71-kulatym-displejem','wintact-wt87a-digitalni-anemometr','wintact-wt87b-anemometr-s-merenim-prutoku','x18-kapesni-termotiskarna-bila','yesido-tv15-bezdratovy-hdmi-adapter'];
 /* @end */
 var base=window.__oklaAssetBase||'';
 function slug(){var m=location.pathname.match(/^\/([a-z0-9-]+)\/?$/);return m?m[1]:''}
 function has(){var s=slug();return !!s&&FAQ.indexOf(s)>-1}
 var data=null;
 function load(){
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
