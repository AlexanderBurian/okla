/* Okla homepage side art: a phone on the left; on the right one of four products, picked at random on every page
   load (Flipper Zero with its Wi-Fi module, A2 glasses, ANENG AOS03 meter, P80 endoscope), each with its price on a
   price tag. They sit in the page margins beside the white card and touch its edges. Shown only when both margins are
   wide enough. The price comes from the product page (cached for the session), so it never goes stale. */
(function(){
 'use strict';
 if(window.__oklaHomeSideV1)return;
 window.__oklaHomeSideV1=true;

 var MIN_MARGIN=260;
 var MAX_WIDTH=420;
 var SIDE_GUTTER=24;
 var ART_TOP_OFFSET=60;
 var RIGHT_GAP=12;
 var HAND_BOTTOM=1.4544;
 /* Lowest visible point of the hand, in widths of the art (see okla_home_side.css). */

 function block(id,side,html){
  var d=document.createElement('div');
  d.id=id;
  d.className='okla-side-art okla-side-art--'+side;
  d.innerHTML=html;
  document.body.appendChild(d);
  return d;
 }

 /* Měřicí technika (the category and its subcategories): both margins are a blue stage with podiums (the right one
    mirrored), the best measuring instruments standing on them (pictures composed with their shadows and reflections),
    a short heading, a line and "Kup teď" on top, as on the big shops; the page under them a light blue-grey */
 var STAGE=null; /* the stage of this page (STAGES below), found by measurePage() */
 function stageFor(){
  if(!document.body||!/(^|\s)type-category(\s|$)/.test(document.body.className))return null;
  for(var i=0;i<STAGES.length;i++){var p=STAGES[i].path;
   if(location.pathname.indexOf(p)===0||document.querySelector('.breadcrumbs a[href*="'+p+'"],#navigation-breadcrumbs a[href*="'+p+'"]'))return STAGES[i]}
  return null;
 }
 /* a category without products yet is a short page: no stage (it would stand far below the page) - the plain look of
    the text pages (white turning into the light grey-blue, the side pictures) */
 function emptyCategory(){return !!document.querySelector('#content .empty-content-category')}
 function measurePage(){STAGE=emptyCategory()?null:stageFor();return !!STAGE}
 function onProduct(){var b=document.body;return !!b&&(/(^|\s)type-(product|detail)(\s|$)/.test(b.className)||!!document.querySelector('#content .p-detail'))}
 function xmasFor(){
  var xs=STAGES.filter(function(s){return s.xmas});if(!xs.length)return null;
  for(var i=0;i<xs.length;i++){var p=xs[i].path;if(location.pathname.indexOf(p)===0||document.querySelector('.breadcrumbs a[href*="'+p+'"],#navigation-breadcrumbs a[href*="'+p+'"]'))return xs[i]}
  return xs[Math.floor(Math.random()*xs.length)];
 }
 function podBlock(id,side,img,kicker,title,sub){
  var base=window.__oklaAssetBase||'',href=STAGE.path+'?order=bestseller';
  /* a Christmas side with one product: its button goes straight to that product (it may come from another category) */
  var one=STAGE.xmas&&(STAGE.hot||[])[side==='left'?0:1];if(one&&one.length===1)href=one[0][4];
  var d=block(id,side,
   '<div class="okla-side-pod">'+
   '<div class="okla-side-pod__text"><strong class="okla-side-pod__title">'+title+'</strong>'+
   '<span class="okla-side-pod__sub">'+sub+'</span>'+
   '<a class="okla-side-pod__btn" href="'+href+'">Kup teď</a></div>'+
   /* the picture itself is no link; every product standing on it is one, to its own page (x, y, width, height in % of
      the picture) */
   '<div class="okla-side-pod__pic">'+
   '<img class="okla-side-pod__img" src="'+base+'v91/img/side/'+img+'" alt="" width="'+STAGE.w+'" height="'+STAGE.h+'" decoding="async">'+
   ((STAGE.hot||[])[side==='left'?0:1]||[]).map(function(h){return '<a class="okla-side-pod__hot" href="'+h[4]+'" style="left:'+h[0]+'%;top:'+h[1]+'%;width:'+h[2]+'%;height:'+h[3]+'%" aria-label="Zobrazit produkt"></a>'}).join('')+
   '</div>'+
   '</div>');
  d.classList.add('okla-side-art--pod');return d;
 }
 /* the page's background is the picture's own backdrop: its colour at the picture's edge, row by row (941 x 1671 px),
    laid behind the page at the picture's place and scale - deep blue above, a light blue under it - so the stages are
    part of the background, with no edge anywhere */
 /* the stages: per category its pictures (941 x 1671 or 1024 x 1536 px, the right one mirrored), the picture's backdrop
    colour at its edge row by row, the row where the picture starts to show (its mask: 24 %), the page's colour under the
    stages (a light tint of the stage's own colour), dark text where white would not read, the texts */
 var STAGES=[
  {path:'/merici-pristroje/',hot:[[[56.54,34.93,14.88,15.98,"/aneng-th104/"],[14.51,48.68,27.52,15.68,"/fnirsi-wmt-10/"],[67.0,58.97,23.27,15.68,"/fnirsi-lcr-p1/"],[45.32,67.53,14.13,18.67,"/aneng-b60/"]],[[31.3,34.33,9.46,16.58,"/mestek-am10/"],[63.55,47.48,15.52,16.88,"/tloustkomer-hw-300/"],[14.13,59.27,14.88,15.38,"/aneng-th06/"],[40.7,68.13,13.82,18.07,"/aneng-g50/"]]],img:['okla-measure-left.webp','okla-measure-right.webp'],w:941,h:1671,from:401,page:'#c8dcfd',
   bg:[[0,'#0055d1'],[84,'#015cd8'],[168,'#0160e2'],[252,'#0269e8'],[336,'#0770ec'],[420,'#0b77ef'],[504,'#117df3'],[588,'#1b88f8'],[672,'#2991f9'],[756,'#3c9efd'],[840,'#4ea9fc'],[924,'#62b3fe'],[1008,'#75bdfd'],[1092,'#88c5fc'],[1176,'#a3d3fe'],[1260,'#bbe0f9'],[1344,'#d9e4f9'],[1428,'#eaf3fc'],[1670,'#eaf3fc']],
   text:[['Přesné měření pro dílnu i domov','Teploměry, vlhkoměry a testery'],['Změřte vzdálenost i vítr','Dálkoměry a anemometry']]},
  {path:'/vyvojove-desky/',hot:[[[54.79,36.07,14.65,14.78,"/lilygo-t-deck-plus/"],[20.31,47.56,14.06,17.06,"/fnirsi-2c23t/"],[72.31,59.56,10.06,15.43,"/lilygo-t-embed-cc1101/"],[29.1,76.57,33.4,9.9,"/flipper-zero-multitool/"]],[[29.93,38.67,15.92,12.17,"/waveshare-esp32-c3/"],[63.96,49.18,17.38,15.43,"/lilygo-t-dongle-s3-plus/"],[12.3,60.34,29.49,14.65,"/m5stack-cardputer-adv/"],[28.22,75.46,36.33,11.0,"/flipper-one/"]]],img:['okla-multi-left.webp','okla-multi-right.webp'],w:1024,h:1536,from:369,page:'#f1d4ae',dark:true,
   bg:[[0,"#efa02b"],[64,"#f1a22f"],[128,"#f3a633"],[192,"#f2a836"],[256,"#f5ad3d"],[320,"#f7b142"],[384,"#f6b145"],[448,"#fab650"],[512,"#f9ba56"],[576,"#fbbf5f"],[640,"#fbc369"],[704,"#fbc772"],[768,"#fdcb7a"],[832,"#fdd086"],[896,"#fdd492"],[960,"#fdda9d"],[1024,"#fedca3"],[1088,"#fee1b0"],[1152,"#fce6bb"],[1216,"#fceacc"],[1280,"#fdf1dc"],[1344,"#fdefd9"],[1400,"#feefd9"],[1470,"#fff2df"],[1535,"#fdf1dc"]],
   text:[['Kapesní multitooly pro hackery i tvůrce','Flipper Zero, T-Deck a T-Embed'],['Celý počítač v jedné dlani','Flipper ONE, Cardputer a ESP32']]},
  {path:'/pocitacove-prislusenstvi/',hot:[[[50.88,38.48,23.63,12.11,"/kingbolen-ediag/"],[16.06,49.88,22.17,14.78,"/termotiskarna-x18/"],[73.63,60.71,11.52,14.45,"/ec02-a-mini-bezdratovy-adapter-carplay-a-android-auto/"],[32.03,72.83,32.42,14.45,"/onten-otn-8108/"]],[[28.37,38.09,17.87,12.5,"/yesido-tv15/"],[64.4,48.25,16.89,16.41,"/kingbolen-ediag/"],[11.23,60.9,19.73,14.26,"/ec02-a-mini-bezdratovy-adapter-carplay-a-android-auto/"],[40.43,70.61,28.52,16.67,"/usb-c-hub-5v1/"]]],img:['okla-gadget-left.webp','okla-gadget-right.webp'],w:1024,h:1536,from:369,page:'#f6d0be',dark:true,
   bg:[[0,"#c87350"],[64,"#c97451"],[128,"#cc7653"],[192,"#cf7a57"],[256,"#d27f5b"],[320,"#d4845d"],[384,"#d6865f"],[448,"#d98c64"],[512,"#dc9067"],[576,"#df946a"],[640,"#e49d73"],[704,"#e9a57a"],[768,"#edad83"],[832,"#f1b58c"],[896,"#f5c099"],[960,"#facaa3"],[1024,"#fbd1ad"],[1088,"#fddab8"],[1152,"#fde1c6"],[1216,"#fce9d4"],[1280,"#fdefe6"],[1344,"#fdece2"],[1400,"#faebe3"],[1470,"#faefec"],[1535,"#f8ebe7"]],
   text:[['Chytré drobnosti pro každý den','Termotiskárna, USB hub a diagnostika'],['Do auta, k televizi i k notebooku','CarPlay, HDMI a USB-C hub']]},
  /* Christmas (the categories without a stage of their own): a deep blue winter sky with snow, the supplied arch with
     its garland by the content (cut by its edge), the category's products standing on it - a contact shadow, no reflection */
  {path:'/chytra-elektronika/',xmas:true,hot:[[[48.05,62.96,49.41,19.47,"/chytre-bryle-a2/"]],[[2.54,67.71,51.66,14.91,"/chytre-bryle-f62/"]]],img:['okla-xmas-chytra-left.webp','okla-xmas-chytra-right.webp'],w:1024,h:1536,from:184,page:'#cfd3fb',
   bg:[[0,"#3243c4"],[64,"#3244c5"],[128,"#3345c6"],[192,"#3547c8"],[256,"#3649cb"],[320,"#384ccd"],[384,"#394ed0"],[448,"#3b4fd1"],[512,"#3b50d2"],[576,"#3b51d2"],[640,"#3d53d4"],[704,"#3f56d6"],[768,"#425ad8"],[832,"#445ddb"],[896,"#4660dd"],[960,"#4862de"],[1024,"#4862de"],[1088,"#4a64df"],[1152,"#4d67e0"],[1216,"#506ae2"],[1280,"#556ee3"],[1344,"#5972e5"],[1408,"#5c76e7"],[1472,"#5f78e8"],[1535,"#6079e8"]],
   text:[['Chytré brýle pod stromeček','A2 s kamerou a AI překladem'],['Překladatel přímo na nose','Brýle F62 s překladem a hudbou']]},
  {path:'/endoskopy/',xmas:true,hot:[[[49.9,36.98,47.56,46.55,"/endoskop-p80/"]],[[15.72,51.56,33.3,30.47,"/endoskop-f220/"],[2.44,63.15,29.79,21.16,"/inspekcni-kamera-b313/"]]],img:['okla-xmas-endo-left-clean.png','okla-xmas-endo-right-clean.png'],w:1024,h:1536,from:184,page:'#cfd3fb',
   bg:[[0,"#3243c4"],[64,"#3244c5"],[128,"#3345c6"],[192,"#3547c8"],[256,"#3649cb"],[320,"#384ccd"],[384,"#394ed0"],[448,"#3b4fd1"],[512,"#3b50d2"],[576,"#3b51d2"],[640,"#3d53d4"],[704,"#3f56d6"],[768,"#425ad8"],[832,"#445ddb"],[896,"#4660dd"],[960,"#4862de"],[1024,"#4862de"],[1088,"#4a64df"],[1152,"#4d67e0"],[1216,"#506ae2"],[1280,"#556ee3"],[1344,"#5972e5"],[1408,"#5c76e7"],[1472,"#5f78e8"],[1535,"#6079e8"]],
   text:[['Endoskop pod stromeček','Průmyslový endoskop P80'],['Podívejte se, kam nevidíte','Wi-Fi endoskop F220 a kamera B313']]},
  {path:'/designove-gadgety/',xmas:true,hot:[[[46.0,50.0,51.46,33.53,"/pixelovy-displej-id32/"]],[[7.52,71.03,40.72,11.2,"/flipper-one/"]]],img:['okla-xmas-gadget-left.webp','okla-xmas-gadget-right.webp'],w:1024,h:1536,from:184,page:'#cfd3fb',
   bg:[[0,"#3243c4"],[64,"#3244c5"],[128,"#3345c6"],[192,"#3547c8"],[256,"#3649cb"],[320,"#384ccd"],[384,"#394ed0"],[448,"#3b4fd1"],[512,"#3b50d2"],[576,"#3b51d2"],[640,"#3d53d4"],[704,"#3f56d6"],[768,"#425ad8"],[832,"#445ddb"],[896,"#4660dd"],[960,"#4862de"],[1024,"#4862de"],[1088,"#4a64df"],[1152,"#4d67e0"],[1216,"#506ae2"],[1280,"#556ee3"],[1344,"#5972e5"],[1408,"#5c76e7"],[1472,"#5f78e8"],[1535,"#6079e8"]],
   text:[['Pixelový dárek na stůl','Displej a budík ID32'],['Dárek pro kutily','Flipper ONE, otevřený linuxový multitool']]},
  {path:'/projektory-a-obraz/',xmas:true,hot:[[[52.54,52.08,44.92,31.64,"/yesido-tv15/"]],[[2.54,50.0,51.46,33.53,"/pixelovy-displej-id32/"]]],img:['okla-xmas-proj-left.webp','okla-xmas-proj-right.webp'],w:1024,h:1536,from:184,page:'#cfd3fb',
   bg:[[0,"#3243c4"],[64,"#3244c5"],[128,"#3345c6"],[192,"#3547c8"],[256,"#3649cb"],[320,"#384ccd"],[384,"#394ed0"],[448,"#3b4fd1"],[512,"#3b50d2"],[576,"#3b51d2"],[640,"#3d53d4"],[704,"#3f56d6"],[768,"#425ad8"],[832,"#445ddb"],[896,"#4660dd"],[960,"#4862de"],[1024,"#4862de"],[1088,"#4a64df"],[1152,"#4d67e0"],[1216,"#506ae2"],[1280,"#556ee3"],[1344,"#5972e5"],[1408,"#5c76e7"],[1472,"#5f78e8"],[1535,"#6079e8"]],
   text:[['Z telefonu na televizi','Bezdrátový HDMI adaptér YESIDO TV15'],['Obraz i na stole','Pixelový displej a budík ID32']]},
  {path:'/flipper-zero/',xmas:true,hot:[[[54.2,67.38,38.28,15.04,"/flipper-zero-wi-fi-devboard/"]],[[7.52,71.03,40.72,11.2,"/flipper-one/"]]],img:['okla-xmas-prisl-left.webp','okla-xmas-prisl-right.webp'],w:1024,h:1536,from:184,page:'#cfd3fb',
   bg:[[0,"#3243c4"],[64,"#3244c5"],[128,"#3345c6"],[192,"#3547c8"],[256,"#3649cb"],[320,"#384ccd"],[384,"#394ed0"],[448,"#3b4fd1"],[512,"#3b50d2"],[576,"#3b51d2"],[640,"#3d53d4"],[704,"#3f56d6"],[768,"#425ad8"],[832,"#445ddb"],[896,"#4660dd"],[960,"#4862de"],[1024,"#4862de"],[1088,"#4a64df"],[1152,"#4d67e0"],[1216,"#506ae2"],[1280,"#556ee3"],[1344,"#5972e5"],[1408,"#5c76e7"],[1472,"#5f78e8"],[1535,"#6079e8"]],
   text:[['Wi-Fi pro Flipper Zero','Wi-Fi devboard pro vývoj a ladění'],['Flipper ONE pod stromeček','Otevřený linuxový multitool']]}
 ];
 /* a long turn from one colour to another, mixed in OKLab (a perceptually even colour space: the lightness changes at
    the same pace all the way, so no step or band shows), many stops on a smootherstep curve: it leaves the first colour and arrives at the second with no slope at all, so where
    it meets the picture's own (lighter-going) colours there is no crease */
 function hex(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
 function toLin(v){v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4)}
 function toSrgb(v){v=v<=0.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-0.055;return Math.max(0,Math.min(255,Math.round(v*255)))}
 function oklab(c){var r=toLin(c[0]),g=toLin(c[1]),b=toLin(c[2]);
  var l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
  return [0.2104542553*l+0.7936177850*m-0.0040720468*s,1.9779984951*l-2.4285922050*m+0.4505937099*s,0.0259040371*l+0.7827717662*m-0.8086757660*s]}
 function rgb(L){var l=Math.pow(L[0]+0.3963377774*L[1]+0.2158037573*L[2],3),m=Math.pow(L[0]-0.1055613458*L[1]-0.0638541728*L[2],3),s=Math.pow(L[0]-0.0894841775*L[1]-1.2914855480*L[2],3);
  return [toSrgb(4.0767416621*l-3.3077115913*m+0.2309699292*s),toSrgb(-1.2684380046*l+2.6097574011*m-0.3413193965*s),toSrgb(-0.0041960863*l-0.7034186147*m+1.7076147010*s)]}
 function ease(stops,a,b,y0,y1,n){
  var A=oklab(hex(a)),B=oklab(hex(b));
  for(var i=0;i<=n;i++){var t=i/n,e=t*t*t*(t*(t*6-15)+10);
   var c=rgb(A.map(function(v,j){return v+(B[j]-v)*e}));
   stops.push('rgb('+c.join(',')+') '+(y0+(y1-y0)*t).toFixed(1)+'px')}
 }
 /* the backdrop is a layer of its own across the whole page width, placed in the same coordinates as the pictures
    (so its colours meet the picture's own backdrop exactly at any window size): white under the header, turning
    slowly into the stage's deep blue by the text, the picture's own colours row by row, then a slow turn into our grey
    (#eef0f3), the page's colour for the rest of the page */
 function podColour(row){
  var BG=STAGE.bg;
  for(var i=1;i<BG.length;i++){if(row<=BG[i][0]){var a=BG[i-1],b=BG[i],t=(row-a[0])/(b[0]-a[0]),A=hex(a[1]),B=hex(b[1]);
   return '#'+A.map(function(v,j){return ('0'+Math.round(v+(B[j]-v)*t).toString(16)).slice(-2)}).join('')}}
  return BG[BG.length-1][1];
 }
 function podBackground(el){
  var z=window.__oklaDZ||1,sy=window.pageYOffset;
  var img=el.querySelector('.okla-side-pod__img');if(!img)return;
  var ir=img.getBoundingClientRect(),ar=el.getBoundingClientRect();
  var hd=document.getElementById('header'),hb=hd?(hd.getBoundingClientRect().bottom+sy)/z:0;
  var top=(ir.top+sy)/z,h=ir.height/z,at=(ar.top+sy)/z,k=h/STAGE.h,BG=STAGE.bg;
  if(!(k>0))return;
  var end=top+h+700,stops=[];
  /* the header's white turns, slowly and evenly, into exactly the picture's own colour at the row where the picture starts
     to show (its darker top rows stay transparent, okla_home_side.css), then the picture's own colours follow - no
     darker band anywhere */
  var R=STAGE.from,from=podColour(R);
  ease(stops,'#ffffff',from,0,Math.max(320,top-hb+R*k),48);
  BG.forEach(function(p){if(p[0]>R)stops.push(p[1]+' '+(top-hb+p[0]*k).toFixed(1)+'px')});
  ease(stops,BG[BG.length-1][1],GREY,top-hb+h,end-hb,40);
  var bg=document.getElementById('okla-pod-backdrop');
  if(!bg){bg=document.createElement('div');bg.id='okla-pod-backdrop';bg.setAttribute('aria-hidden','true');document.body.insertBefore(bg,document.body.firstChild)}
  bg.style.top=hb+'px';bg.style.height=(end-hb)+'px';
  bg.style.backgroundImage='linear-gradient(180deg,'+stops.join(',')+')';
 }
 function buildPod(){
  var root=document.documentElement;
  root.classList.add('okla-measure-pod');root.style.setProperty('--okla-pod-page',STAGE.page);
  var l=podBlock('okla-side-left','left',STAGE.img[0],'',STAGE.text[0][0],STAGE.text[0][1]);
  var r=podBlock('okla-side-right','right',STAGE.img[1],'',STAGE.text[1][0],STAGE.text[1][1]);
  [l,r].forEach(function(d){if(STAGE.dark)d.classList.add('okla-side-art--pod-dark');if(STAGE.w/STAGE.h>0.6)d.classList.add('okla-side-art--pod-short');if(STAGE.xmas)d.classList.add('okla-side-art--pod-xmas')});
 }

 /* every other page in our grey (PC): under the header the page starts white and turns, slowly and evenly, into the grey -
    the same smootherstep in OKLab as on the stages above, so the header's white flows into the page with no edge. A layer
    of its own behind the page (okla-page-fade, okla_home_side.css), placed under the header in the page's coordinates. */
 var FADE=480,GREY='#eef0f3';
 function pageFade(){
  var root=document.documentElement,el=document.getElementById('okla-page-fade');
  var on=!root.classList.contains('okla-measure-pod')&&!root.classList.contains('okla-bd-fallback')&&!!window.matchMedia&&matchMedia('(min-width:992px)').matches&&
   /^rgba?\(238, 240, 243(, 1)?\)$/.test(getComputedStyle(root).backgroundColor);
  var hd=document.getElementById('header');
  if(!on||!hd||!document.body){if(el)el.remove();root.classList.remove('okla-page-fade');return}
  var z=window.__oklaDZ||1,hb=(hd.getBoundingClientRect().bottom+window.pageYOffset)/z;
  if(!el){
   var stops=[];ease(stops,'#ffffff',GREY,0,FADE,32);
   el=document.createElement('div');el.id='okla-page-fade';el.setAttribute('aria-hidden','true');
   el.style.height=FADE+'px';el.style.backgroundImage='linear-gradient(180deg,'+stops.join(',')+')';
   document.body.insertBefore(el,document.body.firstChild);
  }
  if(el.style.top!==hb+'px')el.style.top=hb+'px';
  root.classList.add('okla-page-fade');
 }

 function build(){
  if(document.getElementById('okla-side-left'))return;
  if(measurePage()){buildPod();return}
  /* the Christmas stages come in the rotation too: on a product page (the stage of the product's own category when it has
     one, otherwise one of them) 60 % of the time, on the other pages (not the homepage) 40 % */
  if(!isHome()&&!emptyCategory()&&(location.hash==='#okla-xmas'||Math.random()<(onProduct()?0.6:0.4))){STAGE=xmasFor();if(STAGE){buildPod();return}}
  /* Every page without its own category stage rotates the remaining side-art treatments. */
  var pick=shuffled(RIGHT.slice());
  var r=Math.random();
  if(!emptyCategory()){
   if(location.hash==='#okla-spot'||(location.hash!=='#okla-promo'&&r<0.25)){buildSpot();return}
   if(r<0.5||location.hash==='#okla-promo'){buildPromo();return}
  }
  block('okla-side-left','left',
   '<a class="okla-side-art__link" href="/obchodni-podminky/">'+
   '<div class="okla-side-art__img okla-side-art__img--phone" role="img" aria-label="Ruka s telefonem Okla.cz"></div>'+
   '</a>'+
   '<p class="okla-side-art__text">Záruka 24 měsíců na veškeré zboží. Reklamace vyřídíme rychle.</p>');
  renderRight(pick);
 }
 function isHome(){return location.pathname==='/'||location.pathname===''}
 /* The spotlight banner (as the big shops' tall product banners): white at the top turning into our blue towards the
    bottom, a three-line heading, three plain facts about the product (true ones, no prices or promises), the product's
    best picture at the bottom and "Více zde »". Only the products with the finest pictures; each margin a different one. */
 /* pictograms in front of the facts (plain line drawings in the heading's navy) */
 var ICON={
  radio:'<circle cx="12" cy="12" r="1.6"/><path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  nfc:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M9 9.5a4 4 0 0 1 0 5M12 8a6.5 6.5 0 0 1 0 8M15 6.8a8.5 8.5 0 0 1 0 10.4"/>',
  ir:'<rect x="7" y="2.5" width="10" height="19" rx="3"/><circle cx="12" cy="7" r="1.6"/><path d="M10 12h4M10 15.5h4"/>',
  touchless:'<path d="M5 12h4M15 12h4M12 5v4M12 15v4"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="12" r="9"/>',
  brick:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M9 14.3V19"/>',
  screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  rlc:'<path d="M2 12h4l1.5-4 3 8 3-8 3 8 1.5-4h4"/>',
  diode:'<path d="M3 12h6M15 12h6M9 7l6 5-6 5zM15 7v10"/>'
 };
 /* only products with tall pictures (the Flipper Zero, wide by nature, is stood up on its end) */
 var SPOTS=[
  {img:'flipperzero',turn:true,href:'/flipper-zero-multitool/',alt:'Flipper Zero',head:['Flipper Zero','do kapsy','každého kutila'],
   facts:[['radio','Sub-GHz rádio','ovladače a čidla'],['nfc','NFC a RFID','čtení i emulace'],['ir','Infra port','jeden ovladač na vše']]},
  {img:'wmt10',href:'/fnirsi-wmt-10/',alt:'FNIRSI WMT-10 vlhkoměr',head:['Vlhkost','dřeva a zdiva','bez vpichů'],
   facts:[['touchless','Bezkontaktní','přiložit a změřit'],['brick','Dřevo i zdivo','jeden přístroj'],['screen','Barevný displej','hodnota na první pohled']]},
  {img:'lcrp1',href:'/fnirsi-lcr-p1/',alt:'FNIRSI LCR-P1 tester součástek',head:['Změřte','každou','součástku'],
   facts:[['rlc','R, L, C','odpor, indukčnost, kapacita'],['diode','Diody a tranzistory','pozná je sám'],['screen','Barevný displej','výsledek hned']]}
 ];
 /* the page's own backdrop under the banners: the header's white turning, softly, into a light blue that stays behind
    the banners and the category circles, then turns slowly (smootherstep in OKLab) into our grey for the rest of the page
    (the banners have no box: they are part of it) */
 var SPOT_BLUE='#bbe0f9';
 function spotBackground(){
  var z=window.__oklaDZ||1,sy=window.pageYOffset,hd=document.getElementById('header'),hb=hd?(hd.getBoundingClientRect().bottom+sy)/z:0;
  var bg=document.getElementById('okla-pod-backdrop');
  if(!bg){bg=document.createElement('div');bg.id='okla-pod-backdrop';bg.setAttribute('aria-hidden','true');document.body.insertBefore(bg,document.body.firstChild)}
  /* the blue holds down to the lowest of the banners and the category circles, then fades out */
  var low=0;['okla-side-left','okla-side-right','okla-cat-circles'].forEach(function(id){var e=document.getElementById(id);if(e){var b=e.getBoundingClientRect();if(b.height)low=Math.max(low,(b.bottom+sy)/z)}});
  var hold=Math.max(520,Math.round(low-hb+24)),OUT=440;
  var stops=['#ffffff 0px','#ffffff 30px','#f3f9fe 110px','#e3f1fd 190px','#cfe7fb 280px','#c2e3fa 370px',SPOT_BLUE+' 460px',SPOT_BLUE+' '+hold+'px'];
  ease(stops,SPOT_BLUE,GREY,hold,hold+OUT,32);
  bg.style.top=hb+'px';bg.style.height=(hold+OUT)+'px';
  bg.style.backgroundImage='linear-gradient(180deg,'+stops.join(',')+')';
 }

 /* PC windows whose margins are too narrow for the side art (laptops, smaller monitors): the page keeps the same
    backdrop of every other page anyway - the header's white turning slowly and evenly into our grey (2026-12-17: these
    windows had no gradient at all; no blue there, by the owner's wish). A plain layer (#okla-pod-backdrop). */
 function fallbackBackground(){
  var root=document.documentElement;
  if(!window.matchMedia||!matchMedia('(min-width:992px)').matches||offPage()){dropFallback();return}
  var z=window.__oklaDZ||1,sy=window.pageYOffset,hd=document.getElementById('header'),hb=hd?(hd.getBoundingClientRect().bottom+sy)/z:0;
  var bg=document.getElementById('okla-pod-backdrop');
  if(!bg){bg=document.createElement('div');bg.id='okla-pod-backdrop';bg.setAttribute('aria-hidden','true');document.body.insertBefore(bg,document.body.firstChild)}
  bg.setAttribute('data-okla-fallback','1');root.classList.add('okla-bd-fallback');
  var fade=document.getElementById('okla-page-fade');if(fade)fade.remove();root.classList.remove('okla-page-fade');
  var stops=[];ease(stops,'#ffffff',GREY,0,FADE,32);
  bg.style.top=hb+'px';bg.style.height=FADE+'px';
  bg.style.backgroundImage='linear-gradient(180deg,'+stops.join(',')+')';
 }
 function dropFallback(){
  var bg=document.getElementById('okla-pod-backdrop');
  if(bg&&bg.getAttribute('data-okla-fallback'))bg.remove();
  document.documentElement.classList.remove('okla-bd-fallback');
 }
 function buildSpot(){
  document.documentElement.classList.add('okla-spot-page');document.documentElement.style.setProperty('--okla-spot-blue',SPOT_BLUE);
  var t=shuffled(SPOTS.slice());
  spotBlock('okla-side-left','left',t[0]);spotBlock('okla-side-right','right',t[1]);
  if(typeof layout==='function')layout();
 }
 function spotBlock(id,side,t){
  var base=window.__oklaAssetBase||'';
  var d=block(id,side,
   '<a class="okla-spot" href="'+t.href+'" aria-label="'+t.alt+'">'+
   '<strong class="okla-spot__head">'+t.head.join('<br>')+'</strong>'+
   '<span class="okla-spot__facts">'+t.facts.map(function(f){return '<span class="okla-spot__fact"><svg class="okla-spot__ic" viewBox="0 0 24 24" aria-hidden="true">'+ICON[f[0]]+'</svg><b>'+f[1]+'</b><span>'+f[2]+'</span></span>'}).join('')+'</span>'+
   '<span class="okla-spot__pic'+(t.turn?' okla-spot__pic--turn':'')+'"><img class="okla-spot__img" src="'+base+'v91/img/side/promo/'+t.img+'.webp" alt="" decoding="async"></span>'+
   '<span class="okla-spot__btn">Více zde »</span>'+
   '</a>');
  d.classList.add('okla-side-art--promo','okla-side-art--spot');
  return d;
 }
 /* The promo (homepage, both margins), laid out one to one like the big shops' side banners: an upright rectangle -
    a yellow head ("výběr okla" and the category in two big lines), under it two narrower products side by side (the
    right one lower) and a wide one across the whole width, never over each other, each with its price in a yellow
    bubble at its top corner (the shop's current price, read live - no discounts are claimed), and "Kup teď" (the
    category's best sellers). Each margin a different category, the products picked at random. */
 var PROMO_THEMES=[
  {title:'Vývojové desky a moduly',head:['Kapesní','počítače'],path:'/vyvojove-desky/',items:[['flipperzero','/flipper-zero-multitool/','Flipper Zero',5290,2.36],['flipperone','/flipper-one/','Flipper ONE',13990,2.29],['tdeck','/lilygo-t-deck-plus/','LILYGO T-Deck Plus',2890,0.64],['cardputer','/m5stack-cardputer-adv/','M5Stack Cardputer ADV',990,1.36],['tembed','/lilygo-t-embed-cc1101/','LILYGO T-Embed CC1101',2590,0.40],['waveshare','/waveshare-esp32-c3/','Waveshare ESP32-C3 s kulatým displejem',789,0.86]]},
  {title:'Měřicí přístroje',head:['Měřicí','přístroje'],path:'/merici-pristroje/',items:[['wmt10','/fnirsi-wmt-10/','FNIRSI WMT-10 bezkontaktní vlhkoměr dřeva a zdiva',1189,0.99],['lcrp1','/fnirsi-lcr-p1/','FNIRSI LCR-P1 tester součástek',1289,0.83],['th104','/aneng-th104/','ANENG TH104 bezkontaktní infračervený teploměr',489,0.50]]},
  {title:'Počítačové příslušenství',head:['Počítačové','příslušenství'],path:'/pocitacove-prislusenstvi/',items:[['x18','/termotiskarna-x18/','X18 kapesní termotiskárna',389,1.00],['yesido','/yesido-tv15/','YESIDO TV15 bezdrátový HDMI adaptér',1189,0.95],['onten','/onten-otn-8108/','ONTEN 8108 USB 3.0 hub se 7 porty',589,1.52],['usbc','/usb-c-hub-5v1/','USB-C hub 5v1 se 2× USB 3.0 a čtečkou SD',389,1.15]]}
 ];
 function buildPromo(){
  var t=shuffled(PROMO_THEMES.slice());
  promoBlock('okla-side-left','left',t[0]);promoBlock('okla-side-right','right',t[1]);
  if(typeof layout==='function')layout();
 }
 function promoBlock(id,side,t){
  /* two narrower products side by side at the top, a wide one across the whole width under them */
  var base=window.__oklaAssetBase||'',all=shuffled(t.items.slice());
  /* the pair at the top: two products of a like shape, so they come out about as big as each other */
  var wide=all.filter(function(x){return x[4]>=1.25}),narrow=all.filter(function(x){return x[4]<1.25}),items;
  if(narrow.length>=2){
   /* every pair, the closest in shape first; one picked at random among those nearly as close as the best */
   var pairs=[];for(var i=0;i<narrow.length;i++)for(var j=i+1;j<narrow.length;j++)pairs.push([narrow[i],narrow[j],Math.abs(narrow[i][4]-narrow[j][4])]);
   var best=Math.min.apply(null,pairs.map(function(q){return q[2]}));
   var pick=shuffled(pairs.filter(function(q){return q[2]<=Math.max(.2,best+.03)}))[0],a=pick[0],b=pick[1];
   var rest=all.filter(function(x){return x!==a&&x!==b}).sort(function(x,y){return y[4]-x[4]});
   items=[a,b,wide.length?wide[0]:rest[0]];
  }else items=all.slice(0,3).sort(function(x,y){return x[4]-y[4]});
  var d=block(id,side,
   '<div class="okla-promo">'+
   '<div class="okla-promo__head"><span class="okla-promo__kicker">výběr okla</span><span class="okla-promo__plate"><strong class="okla-promo__title">'+t.head[0]+'<br>'+t.head[1]+'</strong></span></div>'+
   '<div class="okla-promo__items">'+items.map(function(x,i){
    return '<a class="okla-promo__item okla-promo__item--'+(i+1)+'" href="'+x[1]+'" aria-label="'+x[2]+'">'+
     '<span class="okla-promo__pic"><img class="okla-promo__img" src="'+base+'v91/img/side/promo/'+x[0]+'.webp" alt="" decoding="async">'+
     '<span class="okla-promo__price" aria-hidden="true"><span class="okla-side-price__value">'+price(x[3])+'</span></span></span></a>';
   }).join('').replace(/^(<a[\s\S]*?<\/a><a[\s\S]*?<\/a>)/,'<div class="okla-promo__row">$1</div>')+'</div>'+
   '<a class="okla-promo__btn" href="'+t.path+'?order=bestseller">Kup teď</a>'+
   '</div>');
  d.classList.add('okla-side-art--promo');
  [].forEach.call(d.querySelectorAll('.okla-promo__item'),function(a){refreshPrice(a,{href:a.getAttribute('href')},function(){a.remove()})});
  return d;
 }
 function shuffled(list){for(var i=list.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=list[i];list[i]=list[j];list[j]=t}return list}
 /* Shows the first product of the list that the shop still sells (known from this session); when its page is gone,
    the next one takes its place. The Flipper Zero is the last resort. */
 function renderRight(list){
  var known={};try{known=JSON.parse(sessionStorage.getItem('okla-side-gone')||'{}')}catch(e){}
  list=list.filter(function(x){return known[x.href]!==false});
  if(!list.length)list=RIGHT.filter(function(x){return x.key==='flipper'});
  var v=list[0],old=document.getElementById('okla-side-right');
  if(old)old.remove();
  var right=block('okla-side-right','right',
   '<a class="okla-side-art__link" href="'+v.href+'" aria-label="'+v.alt+'">'+
   '<div class="okla-side-art__stage okla-side-art__stage--'+v.key+'">'+v.pictures+
   '<span class="okla-side-price" aria-hidden="true"><span class="okla-side-price__label">jen za</span><span class="okla-side-price__value">'+price(v.price)+'</span></span>'+
   '</div>'+
   '</a>'+
   '<p class="okla-side-art__text">'+v.text+'</p>');
  right.setAttribute('data-product',v.key);
  if(typeof layout==='function')layout();
  refreshPrice(right,v,function(){
   try{known[v.href]=false;sessionStorage.setItem('okla-side-gone',JSON.stringify(known))}catch(e){}
   if(v.key!=='flipper')renderRight(list.slice(1));
  });
 }

 /* Right-side products. Prices are the shop's current ones; refreshPrice() replaces them with the live price. */
 var RIGHT=[
  {key:'flipper',href:'/flipper-zero-multitool/',alt:'Flipper Zero',price:5290,
   pictures:'<div class="okla-side-art__img okla-side-art__img--wifi" role="img" aria-label="Wi-Fi modul pro Flipper Zero"></div>'+
            '<div class="okla-side-art__img okla-side-art__img--flipper" role="img" aria-label="Flipper Zero"></div>',
   text:'Flipper Zero: kapesní multitool pro kutily, elektroniku i experimenty.'},
  {key:'glasses',href:'/chytre-bryle-a2/',alt:'A2 chytré brýle s kamerou a AI překladem',price:2089,
   pictures:'<div class="okla-side-art__img okla-side-art__product" role="img" aria-label="A2 chytré brýle s kamerou a AI překladem"></div>',
   text:'Chytré brýle A2: kamera a AI překlad v lehkých brýlích.'},
  {key:'meter',href:'/aneng-aos03/',alt:'ANENG AOS03 osciloskopický multimetr',price:3789,
   pictures:'<div class="okla-side-art__img okla-side-art__product" role="img" aria-label="ANENG AOS03 osciloskopický multimetr"></div>',
   text:'ANENG AOS03: osciloskop a multimetr v jednom přístroji.'},
  {key:'endoscope',href:'/endoskop-p80/',alt:'P80 průmyslový endoskop',price:789,
   pictures:'<div class="okla-side-art__img okla-side-art__product" role="img" aria-label="P80 průmyslový endoskop"></div>',
   text:'Průmyslový endoskop P80: 4,3" displej a 5m kabel.'}
 ];
 /* 1490 -> "1 490,-" (the shop's own price format) */
 function price(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+',-'}
 function refreshPrice(el,v,unavailable){
  var key='okla-side-price:'+v.href,cached=null;
  try{cached=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){}
  function show(n){var t=el.querySelector('.okla-side-price__value');if(t&&n>0)t.textContent=price(n)}
  if(cached&&cached.t>Date.now()-3600000){if(cached.gone){if(unavailable)unavailable()}else show(cached.p);return}
  if(!window.fetch)return;
  /* from the shop's live index first (no download of the whole product page) */
  (window.oklaCatalogFind?window.oklaCatalogFind(v.href):Promise.resolve(null)).then(function(p){
   if(p&&p.price>0){try{sessionStorage.setItem(key,JSON.stringify({p:p.price,t:Date.now()}))}catch(e){}show(p.price);return}
   page();
  });
  function page(){fetch(v.href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   /* the product's own offer (not the other product cards on its page) */
   var doc=new DOMParser().parseFromString(html,'text/html');
   var form=doc.querySelector('#product-detail-form');
   var priceEl=form&&form.querySelector('[itemprop="price"]');
   var n=priceEl?parseFloat(priceEl.getAttribute('content')):NaN;
   /* only a product the shop no longer has is skipped (a sold-out one keeps its place and price) */
   var out=!form||!(n>0);
   try{sessionStorage.setItem(key,JSON.stringify(out?{gone:true,t:Date.now()}:{p:n,t:Date.now()}))}catch(e){}
   if(out){if(unavailable)unavailable();return}
   show(n);
  }).catch(function(){})}
 }

 /* Search, contacts, the cart and checkout pages, the account pages (login, registration, forgotten password,
    the customer account) and the "page not found" page have no side art. */
 var OFF_PAGE_CLASSES=['in-vyhledavani','in-kontakty','ordering-process','in-login','in-registrace','in-zapomenute-heslo','in-404'];
 function offPage(){
  if(/^\/(kosik|objednavka|stav-objednavky|reklamace|klient|login|registrace|zapomenute-heslo)(\/|$)/i.test(location.pathname))return true;
  if(/^\/(obchodni-podminky|podminky-ochrany-osobnich-udaju|reklamacni-rad|vraceni-zbozi-a-odstoupeni|podminky-reklamnich-akci|prohlaseni-o-pristupnosti|doprava-a-platba)(\/|$)/i.test(location.pathname))return true;
  for(var i=0;i<OFF_PAGE_CLASSES.length;i++){if(document.body.classList.contains(OFF_PAGE_CLASSES[i]))return true}
  return /(^|\s)in-klient/.test(document.body.className);
 }

 /* the art (its pictures and the live price, which reads a whole product page) is made only where it can be shown: a
    wide enough window on a page that has it - never on phones */
 function wanted(){return window.matchMedia('(min-width:768px)').matches&&!offPage()}
 function layout(){layoutArt();pageFade();fadeEdges()}
 /* PC, every page but the homepage: where the page under the header is white, the content's white island would melt into
    it - it gets the shop's fine outline there, fading out as the page turns grey (the same rate as the white). The white
    is read from the page's own backdrop layer (or the root's gradient on the legal pages); the island is the outermost
    white box of the content. */
 var EDGE_BOXES=['#content-wrapper','#content-wrapper .content-wrapper-in','main#content','#content .cart-inner'];
 function whiteness(c){var m=c.match(/\d+(\.\d+)?/g);if(!m)return 0;var v=Math.min(+m[0],+m[1],+m[2]);return Math.max(0,Math.min(1,(v-238)/17))}
 function fadeBand(){
  var lay=['okla-page-fade','okla-pod-backdrop'].map(function(i){return document.getElementById(i)}).filter(function(e){return e&&e.getBoundingClientRect().height>0})[0];
  var src,top,scale;
  if(lay){var r=lay.getBoundingClientRect();src=lay.style.backgroundImage;top=r.top;scale=r.height/(parseFloat(lay.style.height)||r.height)}
  else{src=getComputedStyle(document.documentElement).backgroundImage;top=-window.pageYOffset;scale=1}
  if(!/linear-gradient/.test(src||''))return null;
  var out=[],re=/rgba?\([^)]*\)\s+(-?[\d.]+)px/g,m;
  while((m=re.exec(src)))out.push([top+parseFloat(m[1])*scale,whiteness(m[0])]);
  return out.length&&out[0][1]>0.9?out:null;
 }
 function fadeEdges(){
  var old=document.querySelectorAll('.okla-fade-edge');
  var band=!isHome()&&window.matchMedia&&matchMedia('(min-width:992px)').matches?fadeBand():null;
  var box=null;
  if(band)for(var i=0;i<EDGE_BOXES.length&&!box;i++){var c=document.querySelector(EDGE_BOXES[i]);if(c&&getComputedStyle(c).backgroundColor==='rgb(255, 255, 255)'&&c.getBoundingClientRect().height>0)box=c}
  [].forEach.call(old,function(e){if(e.parentNode!==box)e.remove()});
  if(!box)return;
  var r=box.getBoundingClientRect();
  var P=24,stops=band.map(function(s){return 'rgba(0,0,0,'+s[1].toFixed(3)+') '+((s[0]-r.top+P)/(r.height+2*P)*100).toFixed(3)+'%'});
  var edge=box.querySelector(':scope>.okla-fade-edge');
  if(!edge){edge=document.createElement('div');edge.className='okla-fade-edge';edge.setAttribute('aria-hidden','true');box.appendChild(edge);
   if(getComputedStyle(box).position==='static')box.style.position='relative'}
  edge.style.setProperty('--okla-edge-r',getComputedStyle(box).borderRadius);
  var mask='linear-gradient(180deg,'+stops.join(',')+')';
  if(edge.style.webkitMaskImage!==mask){edge.style.webkitMaskImage=mask;edge.style.maskImage=mask}
 }
 function layoutArt(){
  var left=document.getElementById('okla-side-left');
  var right=document.getElementById('okla-side-right');
  var card=document.querySelector('#content-wrapper');
  if((!left||!right)&&wanted()){build();left=document.getElementById('okla-side-left');right=document.getElementById('okla-side-right')}
  if(!left||!right)return;
  /* Everything is computed in the units of the proportionally zoomed page
     (window.__oklaDZ); the art itself is zoomed the same way in CSS. */
  var z=window.__oklaDZ||1;
  /* phones and pages without the art first: nothing is measured there (measuring lays the whole page out), and the
     art is switched off only when it is on */
  if(!card||!window.matchMedia('(min-width:768px)').matches||offPage()){
   if(left.classList.contains('is-on'))left.classList.remove('is-on');
   if(right.classList.contains('is-on'))right.classList.remove('is-on');
   if(card&&card.style.minHeight)card.style.minHeight='';
   return;
  }
  var viewport=document.documentElement.clientWidth/z;
  var c0=card.getBoundingClientRect();
  var c={left:c0.left/z,right:c0.right/z,top:c0.top/z};
  var sx=window.pageXOffset/z,sy=window.pageYOffset/z;
  var leftSpace=c.left;
  var rightSpace=viewport-c.right;
  var space=Math.min(leftSpace,rightSpace);
  if(space<MIN_MARGIN){
   left.classList.remove('is-on');right.classList.remove('is-on');
   if(card)card.style.minHeight='';
   fallbackBackground();
   return;
  }
  dropFallback();
  var width=Math.min(MAX_WIDTH,Math.floor((space-SIDE_GUTTER)*0.9));
  var top=c.top+sy+ART_TOP_OFFSET;
  left.style.width=width+'px';
  left.style.left=(c.left+sx-width)+'px';
  left.style.top=top+'px';
  right.style.width=width+'px';
  right.style.left=(c.right+sx+RIGHT_GAP)+'px';
  right.style.top=top+'px';
  left.classList.add('is-on');
  right.classList.add('is-on');
  /* the promo: 24 px from the content, about a third as wide as it is high, as high as nine tenths of the homepage's first island (the banners and
     the category circles), level with its top */
  if(left.classList.contains('okla-side-art--promo')){
   var isl=document.querySelector('#content .banners-row'),circ=document.getElementById('okla-cat-circles');
   var ir=(isl||card).getBoundingClientRect(),ib=(circ||isl||card).getBoundingClientRect();
   var spot=left.classList.contains('okla-side-art--spot');
   var ph=Math.round(Math.max(420,(ib.bottom-ir.top)/z)*0.9),GAP=24,pw=Math.min(spot?220:190,Math.round(ph*(spot?0.36:0.31)),Math.floor(space-2*GAP));
   /* a fixed upright rectangle (as the big shops' side banners: about 1 : 3) */
   left.style.width=right.style.width=pw+'px';left.style.height=right.style.height=Math.round(pw*(spot?3.1:3))+'px';left.style.maxHeight=right.style.maxHeight='';
   left.style.top=right.style.top=(ir.top/z+sy)+'px';
   left.style.left=(c.left+sx-pw-GAP)+'px';right.style.left=(c.right+sx+GAP)+'px';
   card.style.minHeight='';
   if(spot)spotBackground();
   return;
  }
  /* the podium stage: level with the content's top, its cut side under the content's edge, its own height */
  if(left.classList.contains('okla-side-art--pod')){
   /* the picture takes two thirds of the margin, by the content (its cut podium side 16 px under the content; the
      outer third is the page's backdrop, into which its outer edge fades); it starts 260 px under the content's top,
      so the page above it can turn from the header's white into the blue slowly */
   /* on a laptop the whole page is drawn smaller (window.__oklaDZ < 1): there the stage takes nearly the whole margin
      instead of two thirds, so the products do not come out too small */
   var UNDER=STAGE.xmas?4:16,DROP=z<0.95?170:260,pw=Math.ceil(space*(z<0.95?0.97:2/3)+UNDER);
   /* laptops: the margin is narrow, so the stage picture is drawn larger than it (up to 1.9x, about 440 px), anchored
      at the content's edge; its outer side runs out past the window's edge, where it fades into the backdrop anyway */
   var big=z<0.95?Math.min(1.9,Math.max(1,440/pw)):1;
   /* the Christmas stages much larger: the arch and its products fill the margin by the content (they take the
      picture's inner 57 %, kept inside the window), the rest of the picture runs out past the window's edge */
   if(STAGE.xmas)big=Math.max(1,Math.min(2.2,(space+UNDER-4)/(0.6*pw)));
   else{
    /* the category stages larger, growing away from the content (the inner edge stays where it is): on a PC into the
       empty margin outside the picture, up to 1.45x; on a laptop up to 1.15x more - but never so far that the outermost
       product (the hot areas) comes closer than 32 px to the window's edge (on a narrow laptop margin the picture is drawn
       smaller instead, so no product is ever cut). The pictures are 1024 px wide, drawn at most about 450 px, so they
       stay sharp. */
    var out=0,EDGE=32;
    ((STAGE.hot||[])[0]||[]).forEach(function(h){out=Math.max(out,1-h[0]/100)});
    ((STAGE.hot||[])[1]||[]).forEach(function(h){out=Math.max(out,(h[0]+h[2])/100)});
    var fit=(space+UNDER-EDGE)/((out||0.8)*pw);
    big=Math.max(0.8,Math.min(z<0.95?big*1.15:1.45,fit));
   }
   left.style.setProperty('--okla-pod-k',big.toFixed(3));right.style.setProperty('--okla-pod-k',big.toFixed(3));
   left.style.width=pw+'px';right.style.width=pw+'px';
   left.style.top=right.style.top=(c.top+sy+DROP)+'px';
   left.style.left=(c.left+sx-pw+UNDER)+'px';
   right.style.left=(c.right+sx-UNDER)+'px';
   card.style.minHeight='';
   podBackground(left);
   return;
  }
  card.style.minHeight=Math.ceil(ART_TOP_OFFSET+HAND_BOTTOM*width)+'px';
  /* Category pages: the sidebar is a column of separate boxes, so the hand may run under the "Kategorie" box only.
     Both pictures start level with the boxes' top, and are made smaller (never larger than 0.9) until the hand's arm
     meets the box's edge at least 48px above the box's bottom (the arm crosses the edge between 33% and 77% of the
     picture's height = 1.458 art widths). The CSS clips the hand at that edge (okla_sidebar_clean.css). */
  var box=document.body.classList.contains('type-category')&&document.querySelector('#content-wrapper aside.sidebar-left .box-categories');
  if(box){
   var b=box.getBoundingClientRect(),boxH=b.height/z,boxTop=b.top/z+sy;
   var s=Math.max(.5,Math.min(.9,(boxH-48)/(1.458*width)));
   [left,right].forEach(function(el){el.style.top=boxTop+'px';el.style.setProperty('--okla-cat-art-s',s.toFixed(3))});
  }
 }

 var frame=0;
 function schedule(){
  if(frame)return;
  frame=requestAnimationFrame(function(){frame=0;layout()});
 }

 function start(){
  if(!document.body)return;
  layout();
  window.addEventListener('resize',schedule);
  /* The card moves when the header grows (the category bar is added after this script) or anything above it changes
     height. A ResizeObserver re-places the art in the same frame, before it is painted, so the art never shows at an
     old position first and then jumps. 'load' stays as a safety net (it changes nothing when the art is already in
     place, e.g. where the page is not being rendered and the observer has not run yet). */
  if(window.ResizeObserver){
   var ro=new ResizeObserver(function(){layout()});
   [document.getElementById('header'),document.getElementById('content-wrapper'),document.body].forEach(function(el){if(el)ro.observe(el)});
  }
  window.addEventListener('load',layout);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
 else start();
})();
