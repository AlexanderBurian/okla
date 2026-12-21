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
 /* every brand gets a large picture on top: clean cut-outs without a background (no crop), [file, alt, height px on PC] */
 var C='v91/img/cut/',Bd='v91/img/brand/';
 var HERO={
  'lilygo':{tag:'ESP32 do kapsy',sub:'Kapesní počítače T-Deck, multitooly T-Embed s rádiem CC1101 a vývojové desky s AMOLED displeji.',
   imgs:[[C+'tembedcc.webp','LILYGO T-Embed CC1101',270],[C+'tdeckplus.webp','LILYGO T-Deck Plus',330],[C+'tdeck868.webp','LILYGO T-Deck Plus 868 MHz',290]]},
  'flipper devices':{tag:'Originální Flipper Zero',sub:'Kapesní multitool Flipper Zero, Wi-Fi Devboard, originální pouzdro, prototypovací desky a sady od výrobce Flipper Devices.',
   imgs:[[C+'wifidev.webp','Flipper Zero Wi-Fi Devboard',165],[Bd+'flipperzero.webp','Flipper Zero',235],[C+'flipperone.webp','Flipper ONE',150]]},
  'aneng':{tone:'grey',tag:'Měřicí přístroje do dílny',sub:'Multimetry, osciloskop s multimetrem, laserové dálkoměry, infračervené teploměry a LCR pinzeta.',
   imgs:[[C+'th104.webp','ANENG TH104',285],[Bd+'aneng616.webp','ANENG 616',360],[C+'g50.webp','ANENG G50',285]]},
  'fnirsi':{tag:'Testery a osciloskopy',sub:'USB tester FNB58, tester součástek LCR-P1, osciloskop 2C23T a bezkontaktní vlhkoměr WMT-10.',
   imgs:[[C+'lcrp1.webp','FNIRSI LCR-P1',220],[Bd+'2c23t.webp','FNIRSI 2C23T',360],[C+'fnb58.webp','FNIRSI FNB58',200]]},
  'benetech':{tone:'grey',tag:'Měření na stavbě i v dílně',sub:'Vlhkoměry dřeva, tloušťkoměr laku, hlukoměr, luxmetr a anemometr s oddělenou vrtulkou.',
   imgs:[[C+'gm8902.webp','Benetech GM8902',290],[Bd+'gm200a.webp','Benetech GM200A',340]]},
  'm5stack':{tag:'Moduly a kapesní počítače ESP32',sub:'Cardputer s klávesnicí, Meshtastic komunikátor, StickS3 a malé moduly Atom pro vlastní projekty.',
   imgs:[[Bd+'cardputeradv.webp','M5Stack Cardputer ADV',285]]},
  'wintact':{tone:'grey',tag:'Digitální anemometry',sub:'Anemometry WT87A a WT87B měří rychlost a teplotu proudícího vzduchu, WT87B i s Bluetooth.',
   imgs:[[Bd+'wt87b.webp','Wintact WT87B',360]]},
  'habotest':{tone:'grey',tag:'Vlhkoměr dřeva a materiálů',sub:'HABOTEST HT67 měří vlhkost dřeva i stavebních materiálů pomocí hrotů a ukáže ji na barevném displeji.',
   imgs:[[Bd+'ht67.webp','HABOTEST HT67',360]]},
  'tasi':{tone:'grey',tag:'Digitální hlukoměr',sub:'TASi TA650A měří hladinu hluku v dílně, na stavbě, ve zkušebně i doma.',
   imgs:[[Bd+'ta650a.webp','TASi TA650A',360]]},
  'mestek':{tone:'grey',tag:'Digitální anemometr',sub:'MESTEK AM10 měří rychlost a teplotu proudícího vzduchu, například u ventilace a klimatizace.',
   imgs:[[Bd+'am10.webp','MESTEK AM10',360]]},
  'qst express':{tone:'grey',tag:'Digitální posuvné měřítko',sub:'Lehké posuvné měřítko 150 mm z kompozitu s uhlíkovými vlákny a s digitálním displejem.',
   imgs:[[Bd+'qst.webp','QST EXPRESS posuvné měřítko',340]]},
  'kingbolen':{tag:'Diagnostika auta v mobilu',sub:'Bluetooth OBD2 diagnostika Ediag pro čtení a mazání chyb a servisní funkce v aplikaci.',
   imgs:[[Bd+'kingbolen.webp','KINGBOLEN Ediag',275]]},
  'onten':{tone:'grey',tag:'USB 3.0 huby',sub:'ONTEN OTN-8108 rozšíří počítač o 7 portů USB 3.0, v šedé a zelené barvě.',
   imgs:[[Bd+'onten8108.webp','ONTEN OTN-8108',260]]},
  'waveshare':{tag:'Vývojové desky s displejem',sub:'Deska ESP32-C3 s kulatým displejem pro hodinky, ukazatele a malé projekty.',
   imgs:[[Bd+'waveshare.webp','Waveshare ESP32-C3 s kulatým displejem',340]]},
  'yesido':{tone:'grey',tag:'Bezdrátový přenos obrazu',sub:'YESIDO TV15 přenese obraz z notebooku nebo mobilu bez kabelu na televizi či projektor.',
   imgs:[[Bd+'tv15.webp','YESIDO TV15',320]]},
  'lafvin':{tag:'Startovací sady ESP32',sub:'Sada ESP32-S3-WROOM s moduly, senzory a součástkami pro první projekty v Pythonu i C.',
   imgs:[['v91/img/brands/lafvin.png','LAFVIN',165]]}
 };
 function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function hero(md,grid,name,count){
  /* the hero words can live natively at the end of the brand's Shoptet description, in a hidden section */
  var nat=md.querySelector('[data-okla-native="brand-hero"]'),nh=null;
  if(nat){var nt=nat.querySelector('h2'),ns=nat.querySelector('p');nh={tag:nt?nt.textContent.trim():'',sub:ns?ns.textContent.trim():''};nat.parentNode.removeChild(nat)}
  var h=HERO[name.toLowerCase()];if(!h||document.querySelector('.okla-bp-hero'))return false;
  if(nh)h={tag:nh.tag||h.tag,sub:nh.sub||h.sub,imgs:h.imgs};
  var sec=document.createElement('section');sec.className='okla-bp-hero';sec.setAttribute('data-tone',h.tone||'dark');
  var pics='<div class="okla-bp-hero__pics okla-bp-hero__pics--'+h.imgs.length+'">'+h.imgs.map(function(i,k){return '<img class="okla-bp-hero__img" style="--h:'+i[2]+';z-index:'+(i[2]>=300?3:(k+1))+'" src="'+base+i[0]+'" alt="'+esc(i[1])+'" decoding="async">'}).join('')+'</div>';
  sec.innerHTML=pics+'<div class="okla-bp-hero__tx"><span class="okla-bp-hero__tag">'+esc(h.tag)+'</span><div class="okla-bp-hero__sub">'+esc(h.sub)+'</div>'+
   '<a class="okla-bp-hero__btn" href="#products">Zobrazit '+count+' '+plural(count)+'</a></div>';
  var h1=md.querySelector('h1');if(h1){h1.classList.add('okla-bp-hero__h1');var lg=LOGOS[name.toLowerCase()];if(lg&&name.toLowerCase()!=='lafvin'){var nm=h1.textContent.trim();h1.classList.add('okla-bp-hero__h1--logo');h1.innerHTML='<img class="okla-bp-hero__logo'+(lg==='waveshare.png'?' okla-bp-hero__logo--keep':'')+'" src="'+base+'v91/img/brands/'+lg+'" alt="" decoding="async"><span class="okla-bp-hero__sr">'+esc(nm)+'</span>'}sec.querySelector('.okla-bp-hero__tx').insertBefore(h1,sec.querySelector('.okla-bp-hero__tag'))}
  md.parentNode.insertBefore(sec,md);
  /* the brand's words go under the products */
  var about=document.createElement('section');about.className='okla-bp-about';
  about.innerHTML='<h2>O značce '+esc(name)+'</h2>';
  [].slice.call(md.querySelectorAll('p')).forEach(function(p){if(!p.nextElementSibling||p.nextElementSibling.tagName!=='UL')about.appendChild(p)});
  var after=document.querySelector('#content .listingControls')||grid;after.parentNode.insertBefore(about,after.nextSibling);
  md.classList.add('okla-bp--moved');
  sec.querySelector('.okla-bp-hero__btn').addEventListener('click',function(e){e.preventDefault();var t=document.querySelector('#content .category-header')||grid;window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-90,behavior:'smooth'})});
  return true;
 }
 function price(card){var t=(card.querySelector('.price-final')||{}).textContent||'';var n=parseInt(t.replace(/[^\d]/g,''),10);return isNaN(n)?0:n}
 function plural(n){return n===1?'produkt':(n>=2&&n<=4?'produkty':'produktů')}
 function build(){
  var md=document.querySelector('#content .manufacturerDetail'),grid=document.querySelector('#content #products');
  if(!md||!grid)return false;
  var cards=[].slice.call(grid.querySelectorAll(':scope>.product'));
  var h1=md.querySelector('h1');var name=h1?h1.textContent.trim():'';
  /* a native hero in the brand description (.okla-bh, written in Shoptet) is only styled; nothing is built or moved */
  var heroDone=!!md.querySelector('.okla-bh')||hero(md,grid,name,cards.length)||!!document.querySelector('.okla-bp-hero');
  /* intro: text on the left, photo on the right (brands without a large picture) */
  if(!heroDone&&!md.querySelector('.okla-bp__pic')&&cards.length){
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
 /* sorting re-renders the listing without a reload: put the brand tile back */
 function watch(){var c=document.getElementById('content');if(!c||!window.MutationObserver)return;var q=0;new MutationObserver(function(){clearTimeout(q);q=setTimeout(function(){var g=document.querySelector('#content #products');if(g&&!g.querySelector('.okla-bp__fill'))build()},120)}).observe(c,{childList:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();watch()},{once:true});else{start();watch()}
 window.addEventListener('resize',fit,{passive:true});
})();
