/* Okla.cz – brand page (/znacka/<brand>/, Shoptet "type-manufacturer-detail", shown with the category look):
   - the brand's word on top gets a product photo on its right (the brand's dearest product, the whole photo, no crop);
   - an empty place at the end of the last row of products is filled with one plain brand tile (logo, number of
     products, a link to all the shop's brands is not needed) so the grid lines run through to the end. */
(function(){
 'use strict';
 if(window.__oklaBrandPageV1)return;
 if(!document.body||!document.body.classList.contains('type-manufacturer-detail'))return;
 window.__oklaBrandPageV1=true;
 var base=window.__oklaAssetBase||'';
 var LOGOS={'aneng':'aneng.svg','benetech':'benetech.png','flipper devices':'flipper.svg','habotest':'habotest.svg','lafvin':'lafvin.png','lilygo':'lilygo-wordmark.webp','m5stack':'m5stack.svg','tasi':'tasi.png','wanbo':'wanbo.png','waveshare':'waveshare.png','wintact':'wintact.jpg','yesido':'yesido.png'};
 function price(card){var t=(card.querySelector('.price-final')||{}).textContent||'';var n=parseInt(t.replace(/[^\d]/g,''),10);return isNaN(n)?0:n}
 function plural(n){return n===1?'produkt':(n>=2&&n<=4?'produkty':'produktů')}
 function build(){
  var md=document.querySelector('#content .manufacturerDetail'),grid=document.querySelector('#content #products');
  if(!md||!grid)return false;
  var cards=[].slice.call(grid.querySelectorAll(':scope>.product'));
  var h1=md.querySelector('h1');var name=h1?h1.textContent.trim():'';
  /* intro: text on the left, photo on the right */
  if(!md.querySelector('.okla-bp__pic')&&cards.length){
   var top=cards.slice().sort(function(a,b){return price(b)-price(a)})[0];
   var img=top.querySelector('img');var link=top.querySelector('a.image, a[href]');
   if(img){
    var src=img.currentSrc||img.getAttribute('data-src')||img.src;
    var text=document.createElement('div');text.className='okla-bp__text';
    while(md.firstChild)text.appendChild(md.firstChild);
    var pic=document.createElement('a');pic.className='okla-bp__pic';pic.href=link?link.getAttribute('href'):'#';
    pic.setAttribute('aria-label',(img.getAttribute('alt')||name));
    var im=document.createElement('img');im.src=src;im.alt=img.getAttribute('alt')||name;im.decoding='async';
    pic.appendChild(im);md.appendChild(text);md.appendChild(pic);md.classList.add('okla-bp');
   }
  }
  /* the brand tile at the end of the grid */
  if(!grid.querySelector('.okla-bp__fill')){
   var f=document.createElement('div');f.className='okla-bp__fill';f.setAttribute('aria-hidden','true');
   var file=LOGOS[name.toLowerCase()];
   f.innerHTML=(file?'<img class="okla-bp__logo" src="'+base+'v91/img/brands/'+file+'" alt="">':'<span class="okla-bp__word">'+name.replace(/</g,'&lt;')+'</span>')+
    '<span class="okla-bp__count">'+cards.length+' '+plural(cards.length)+' '+name.replace(/</g,'&lt;')+' na Okla.cz</span>';
   grid.appendChild(f);
  }
  fit();
  return true;
 }
 /* show the tile only when the last row has empty places (it then spans them) */
 function fit(){
  var grid=document.querySelector('#content #products'),f=grid&&grid.querySelector('.okla-bp__fill');if(!f)return;
  var cols=getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length||1;
  var n=grid.querySelectorAll(':scope>.product').length,left=cols-(n%cols);
  if(n%cols===0||cols<3){f.style.display='none';return}
  f.style.display='';f.style.setProperty('grid-column','auto / span '+left,'important');
 }
 function start(){if(!build()){var k=0,t=setInterval(function(){if(build()||++k>40)clearInterval(t)},100)}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 window.addEventListener('resize',fit,{passive:true});
})();
