/* Okla category pages: the listing's further pages (/strana-N/) show the title without Shoptet's ", Strana N" (the
   page's own <title> keeps it). The category's texts are Shoptet's own (description and second description). */
(function(){
 'use strict';
 if(window.__oklaCategorySeoV1)return;window.__oklaCategorySeoV1=true;
 function run(){
  if(!document.body.classList.contains('type-category'))return true;
  var h1=document.querySelector('#content h1');if(!h1)return false;
  [].forEach.call(h1.childNodes,function(n){if(n.nodeType===3&&/,\s*Strana\s+\d+/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/,\s*Strana\s+\d+\s*/i,'')});
  [].forEach.call(h1.querySelectorAll('*'),function(e){if(e.children.length===0&&/,\s*Strana\s+\d+/i.test(e.textContent))e.textContent=e.textContent.replace(/,\s*Strana\s+\d+\s*/i,'')});
  return true;
 }
 var tries=0;(function tick(){if(run()||++tries>30)return;setTimeout(tick,150)})();
 /* Shoptet redraws the listing (with the title block) when the sorting, a filter or the page changes */
 var queued=false;
 try{new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run()})}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
})();

/* Okla category pages - a banner at the top of every category and subcategory, as on the big shops: a short headline,
   two lines with the category's real starting price and a "Kup teď" button on the left, white on a deep blue-violet
   night with a few snowflakes; on the right a lilac pod in a Christmas garland under a column of light, and on it the
   category's own best-selling products (their shop photos freed of their white, each a link to the product). The products and the price come from the
   shop itself (the category sorted by "Nejprodávanější"), so the banner never shows anything the category does not sell.
   The Czech texts are the category's own: a hidden section in its second description in Shoptet
   (data-okla-native="catban"), moved into the banner; the other languages get the category's name and the starting price.
   A category without products gets no banner. */
(function(){
 'use strict';
 if(window.__oklaCatBannerV1)return;window.__oklaCatBannerV1=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 var L={
  cs:{from:'již od',only:'za',buy:'Kup teď'},
  sk:{from:'už od',only:'za',buy:'Kúp teraz',line:function(p){return 'Už od '+p+'.'}},
  en:{from:'from',only:'for',buy:'Shop now',line:function(p){return 'From '+p+'.'}},
  hu:{from:'',only:'',buy:'Vásárolj most',line:function(p){return 'Már '+p+'-tól.'}}
 };
 function lang(){var l=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)l=o}catch(e){}return l.slice(0,2)}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 var base=location.pathname.replace(/strana-\d+\/?$/,'').replace(/:[^/]+\/$/,'/');
 var data=null,banner=null;

 /* shop photos with a reflection under the product: [the photo, where the product ends (% of the height)] */
 var FLOOR=[[/lcr-p1-tester-soucastek---pohled-1\./,91.5],[/gm1010-digitalni-luxmetr---pohled-1\./,92.4],[/gm1351-digitalni-hlukomer---pohled-1\./,94.6]];
 /* the stage: a lilac pod in a Christmas garland (its picture's size; the ellipse of its top - centre and radii as
    shares of the picture, measured on it) */
 var POD={src:'v91/img/catban/okla-pod-xmas.webp',w:1400,h:467,cx:.488,cy:.3643,rx:.372,ry:.1979};
 /* categories where one product says it all: it stands on the pod alone (when the category has it). Endoscopes: the
    B313; development boards: the StickS3 and the Flipper One, side by side */
 var HERO=[[/^\/(flipper-zero|multitooly)\/$/,[/flipper-one/]],[/^\/(endoskopy|endoskopy-s-displejem)\/$/,[/b313-/]],[/^\/vyvojove-desky\/$/,[/m5stack-sticks3/,/flipper-one/]]];
 /* photos that cannot be cut out cleanly (a white USB plug on the white background) never stand on the pod */
 var SKIP=[/ec10-c-/];
 /* photos the automatic cut-out cannot do cleanly (the Yesido TV15's silver rim is nearly white, so part of it went
    with the background): our own clean cut-outs (v91/img/cut) stand on the pod in their place */
 var PRECUT=[[/yesido-tv15---/,'tv15']];
 var SVGNS='http://www.w3.org/2000/svg';
 /* a six-armed crystal (a line drawing on a 48 grid) */
  [0,60,120,180,240,300].map(function(a){return '<g transform="rotate('+a+' 24 24)"><path d="M24 24V3.5M24 10.5l-4.6-4.2M24 10.5l4.6-4.2M24 16.5l-3.4-3M24 16.5l3.4-3"/><circle cx="24" cy="3.5" r=".9" fill="currentColor" stroke="none"/></g>'}).join('')+
  '<path d="M24 19.6l3.8 2.2v4.4L24 28.4l-3.8-2.2v-4.4z"/></g>';
 /* where the banner's few snowflakes lie (left %, top %, size px, opacity) - in its free places: the corners, the gap
    between the text and the stage, over the stage */
 function money(n,cur){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' '+cur}
 /* the category's best sellers and its whole price range, from the shop's own listing */
 function load(){
  return fetch(base+'?order=bestseller',{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   if(!html)return null;
   var doc=new DOMParser().parseFromString(html,'text/html');
   var cards=[].slice.call(doc.querySelectorAll('#products > .product'));
   if(!cards.length)return null;
   var seen={},picks=[];
   cards.forEach(function(c){
    if(picks.length>=6)return;
    var a=c.querySelector('a.image'),im=a&&a.querySelector('img'),nm=c.querySelector('a.name');
    if(!a||!im)return;
    var src=im.getAttribute('data-src')||im.getAttribute('data-lazy-src')||im.getAttribute('src')||'';
    if(!src||/^data:/.test(src)||seen[src])return;seen[src]=1;
    picks.push({href:a.getAttribute('href'),src:src.trim(),name:(nm?nm.textContent:im.getAttribute('alt')||'').replace(/\s+/g,' ').trim()});
   });
   var priceTxt=(cards[0].querySelector('.price-final')||{}).textContent||'';
   var cur=(priceTxt.replace(/\s+/g,' ').trim().match(/[^\d\s.,]+$/)||['Kč'])[0];
   var min=Number(((doc.getElementById('categoryMinValue')||{}).textContent||'').replace(/\D+/g,''));
   if(!min){min=Infinity;cards.forEach(function(c){var v=c.querySelector('[data-micro-price]');var n=v?Math.round(parseFloat(v.getAttribute('data-micro-price'))):0;if(n&&n<min)min=n});if(min===Infinity)min=0}
   var total=Number(((doc.querySelector('#content .listItemsTotal')||{}).textContent||'').replace(/\D+/g,''))||cards.length;
   /* the best sellers after the third are kept apart (the banner shows three): the cards at the end of the listing
      show them (okla_cat_duo.js) */
   var more=picks.splice(3);
   return {picks:picks,more:more,min:min,cur:cur,total:total};
  }).catch(function(){return null});
 }

 /* A product photo without its white: the shop's photos stand on white, the banner is dark. All the white goes: the
    white that reaches the photo's edges (with the product's soft shadow on it), and the white enclosed by the product -
    inside a coil of cable, between two parts - wherever it is the photo's own white (as white as the background, or
    walled in by the product's dark outline). The white of the product itself (a white case, a display's glare: lit,
    shaded, framed by a light outline) stays. Along every cut the half-white pixels become half-transparent and lose
    their white, so no light rim is left on the dark. The product is cut to its own outline. The larger photo the shop
    has is used (sharp in the banner), the listing's one if that fails.
    The cut-out is also measured, so the banner can leave out the products that do not stand well on the pod: a photo of
    several loose pieces (two views of a board, a kit spread out) or a tangle of cables (a cable fills little of its own
    outline). */
 function big(src){return src.replace(/\/user\/shop\/[a-z_]+\//,'/user/shop/big/').replace(/\?.*$/,'')}
 function cutout(src,cut,done,queue){
  var pre=null;PRECUT.forEach(function(k){if(k[0].test(src))pre=k[1]});
  if(pre){
   var u=new Image();u.crossOrigin='anonymous';u.decoding='async';
   u.onerror=function(){pre=null;go()};
   u.onload=function(){queue(function(){
    try{var cv=document.createElement('canvas');cv.width=u.naturalWidth;cv.height=u.naturalHeight;cv.getContext('2d').drawImage(u,0,0);
     done({cv:cv,fill:.7,bigs:1,bits:0,whole:true,rim:0,score:.7})}catch(e){done(null)}
   })};
   u.src=(window.__oklaAssetBase||'')+'v91/img/cut/'+pre+'.webp';
   return;
  }
  go();
  function go(){
  var t=new Image();t.crossOrigin='anonymous';t.decoding='async';
  var tried=false;
  t.onerror=function(){if(tried){done(null);return}tried=true;t.src=src};
  t.onload=function(){queue(work)};
  function work(){
   try{
    var M=720,s=Math.min(1,M/Math.max(t.naturalWidth,t.naturalHeight)),W=Math.max(1,Math.round(t.naturalWidth*s)),H=Math.max(1,Math.round(t.naturalHeight*s));
    var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.drawImage(t,0,0,W,H);
    var img=g.getImageData(0,0,W,H),d=img.data,N=W*H,bg=new Uint8Array(N),q=new Int32Array(N),qh=0,qt=0,i,x,y,p,o;
    var ylim=cut?Math.floor(H*cut/100):H;
    function mn(p){var o=p*4;return Math.min(d[o],d[o+1],d[o+2])}
    function sat(p){var o=p*4;return Math.max(d[o],d[o+1],d[o+2])-Math.min(d[o],d[o+1],d[o+2])}
    /* the background: white-ish (light and grey - the shadow under a product is light grey) reaching the edges */
    function soft(p){return mn(p)>=190&&sat(p)<=22}
    /* it spreads only where the colour runs on smoothly: a light grey part of the product (a USB plug's metal, a white
       panel) begins with a step and is left alone, while the soft shadow fades in gently and goes with the white */
    function push(p,f){if(!bg[p]&&soft(p)&&(f===undefined||Math.abs(mn(p)-mn(f))<=7)){bg[p]=1;q[qt++]=p}}
    for(x=0;x<W;x++){push(x);push((H-1)*W+x)}
    for(y=0;y<H;y++){push(y*W);push(y*W+W-1)}
    while(qh<qt){p=q[qh++];x=p%W;y=(p-x)/W;if(x>0)push(p-1,p);if(x<W-1)push(p+1,p);if(y>0)push(p-W,p);if(y<H-1)push(p+W,p)}
    for(y=ylim;y<H;y++)for(x=0;x<W;x++)bg[y*W+x]=1;
    /* the enclosed white: each patch of white not reached from the edges, with what walls it in */
    var seen=new Uint8Array(N);
    function white(p){return mn(p)>=214&&sat(p)<=16}
    for(i=0;i<N;i++){
     if(bg[i]||seen[i]||!white(i))continue;
     qh=0;qt=0;q[qt++]=i;seen[i]=1;var cs=0,bs=0,bn=0,rx0=W,rx1=-1,ry0=H,ry1=-1,rmin={},rmax={},cmin={},cmax={};
     while(qh<qt){
      p=q[qh++];x=p%W;y=(p-x)/W;cs+=mn(p);if(x<rx0)rx0=x;if(x>rx1)rx1=x;if(y<ry0)ry0=y;if(y>ry1)ry1=y;
      if(!(y in rmin)||x<rmin[y])rmin[y]=x;if(!(y in rmax)||x>rmax[y])rmax[y]=x;if(!(x in cmin)||y<cmin[x])cmin[x]=y;if(!(x in cmax)||y>cmax[x])cmax[x]=y;
      var nb=[x>0?p-1:-1,x<W-1?p+1:-1,y>0?p-W:-1,y<H-1?p+W:-1];
      for(var k=0;k<4;k++){var n=nb[k];if(n<0)continue;if(seen[n])continue;if(!bg[n]&&white(n)){seen[n]=1;q[qt++]=n}else if(!bg[n]){bs+=mn(n);bn++}}
     }
     if(qt<4)continue;
     var cm=cs/qt,bm=bn?bs/bn:255;
     /* a solid white shape (a display - tilted too -, a label, a white panel: each row and each column of it is white
        nearly all the way across, text on it aside) is the product itself, not the photo seen through it: a gap in a
        coil or a frame is never that solid. A small one (a strap hole in a corner) is a window onto the background
        and goes, and so does a big one, which is the photo's own white inside a thin frame drawn round it */
     var bw=rx1-rx0+1,bh=ry1-ry0+1,sr=0,sc=0,kk;for(kk in rmin)sr+=rmax[kk]-rmin[kk]+1;for(kk in cmin)sc+=cmax[kk]-cmin[kk]+1;
     if(qt>=N*.015&&qt<=N*.3&&bw<W*.75&&bh<H*.75&&qt/sr>=.7&&qt/sc>=.7)continue;
     /* the photo's white seen through the product: walled in by dark (a coil, a frame - a clear lens), or as white as
        the background itself */
     if((bm<150&&cm>=228)||(bm<165&&cm>=236)||(cm>=250.5&&bm<205)||(cm>=252&&bm<215))for(k=0;k<qt;k++)bg[q[k]]=1;
    }
    var x0=W,y0=H,x1=-1,y1=-1;
    /* the second ring in from a cut: a light, colourless pixel there is still the photo's white blended into the
       product's edge (a light rim on the dark) - it fades with how light it is; the product's own colours stay whole */
    var ring=new Uint8Array(N);
    for(y=0;y<H;y++)for(x=0;x<W;x++){i=y*W+x;if(bg[i])continue;
     if((x>0&&bg[i-1])||(x<W-1&&bg[i+1])||(y>0&&bg[i-W])||(y<H-1&&bg[i+W]))ring[i]=1}
    for(y=0;y<H;y++)for(x=0;x<W;x++){i=y*W+x;if(bg[i]||ring[i])continue;
     if(((x>0&&ring[i-1])||(x<W-1&&ring[i+1])||(y>0&&ring[i-W])||(y<H-1&&ring[i+W]))&&sat(i)<=18&&mn(i)>=226)ring[i]=2}
    for(y=0;y<H;y++)for(x=0;x<W;x++){
     i=y*W+x;o=i*4;
     if(bg[i]){d[o+3]=0;continue}
     /* on a cut (white next to it): as transparent as it is light, its colour freed of the white */
     var edge=ring[i];
     if(edge){
      var a=edge===1?Math.max(0,Math.min(1,(250-mn(i))/70)):Math.max(0,Math.min(1,(255-mn(i))/34));
      if(a<.04){d[o+3]=0;continue}
      for(k=0;k<3;k++)d[o+k]=Math.max(0,Math.min(255,Math.round((d[o+k]-(1-a)*255)/a)));
      d[o+3]=Math.round(a*255);
     }
    }
     /* Measure only visible product pixels after the background and its soft grey shadow have been removed. Tiny
        semi-transparent remnants must not make the crop wider or taller than the product itself. */
     x0=W;y0=H;x1=-1;y1=-1;
     for(y=0;y<H;y++)for(x=0;x<W;x++){
      o=(y*W+x)*4;if(d[o+3]<24)continue;
      if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
     }
    if(x1<x0||y1<y0){done(null);return}
    /* the measure: the solid pieces (8-connected) and how much of its own outline's box the product fills */
    var lab=new Uint8Array(N),sizes=[],tot=0;
    for(i=0;i<N;i++){
     if(lab[i]||d[i*4+3]<128)continue;
     qh=0;qt=0;q[qt++]=i;lab[i]=1;
     while(qh<qt){p=q[qh++];x=p%W;y=(p-x)/W;
      for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;var n2=yy*W+xx;if(!lab[n2]&&d[n2*4+3]>=128){lab[n2]=1;q[qt++]=n2}}}
     sizes.push(qt);tot+=qt;
    }
    var bigs=sizes.filter(function(v){return v>=tot*.1}).length,bits=sizes.filter(function(v){return v<tot*.1&&v>=tot*.0025}).length;
    var fill=tot/((x1-x0+1)*(y1-y0+1)),rim=0;
    /* cut off by the photo's edge (a cable running out of the picture): not whole */
    for(x=0;x<W;x++){if(d[x*4+3]>=128)rim++;if(ylim>=H&&d[((H-1)*W+x)*4+3]>=128)rim++}
    for(y=0;y<Math.min(H,ylim);y++){if(d[(y*W)*4+3]>=128)rim++;if(d[(y*W+W-1)*4+3]>=128)rim++}
    g.putImageData(img,0,0);
    var cw=x1-x0+1,ch=y1-y0+1,o2=document.createElement('canvas');o2.width=cw;o2.height=ch;
    o2.getContext('2d').drawImage(c,x0,y0,cw,ch,0,0,cw,ch);
    done({cv:o2,fill:fill,bigs:bigs,bits:bits,whole:bigs===1&&bits<=2&&fill>=.34&&rim<=3,rim:rim,score:fill-.15*(bigs-1)-.03*bits});
   }catch(e){done(null)}
  };
  t.src=big(src);
  }
 }

 function build(){
  var lg=lang(),S=L[lg]||L.cs,nat=document.querySelector('#content [data-okla-native="catban"]');
  var h1=document.querySelector('#content h1');
  var price=data.min?money(data.min,data.cur):'';
  var sec=el('section','okla-catban');sec.id='okla-catban';
  sec.setAttribute('aria-label',(h1?h1.textContent.trim():'')||'Kategorie');
  var tx=el('div','okla-catban__tx');
  if(lg==='cs'&&nat){
   /* the category's own texts (a hidden section in its second description in Shoptet); the first line gets the
      starting price before its full stop */
   [].slice.call(nat.querySelectorAll('p')).forEach(function(p){
    if(p.classList.contains('okla-catban__l--price')&&price)p.textContent=p.textContent.replace(/\.?\s*$/,(data.total>1?' již od ':' za ')+price+'.');
    if(p.classList.contains('okla-catban__h')&&!p.querySelector('.okla-catban__acc')){var m=p.textContent.match(/^([^.]+\.)\s*(.*)$/);if(m&&m[2]){p.textContent='';p.appendChild(el('span','okla-catban__acc',m[1]));p.appendChild(document.createTextNode(' '+m[2]))}}
    tx.appendChild(p);
   });
   var box=nat.parentNode;box.removeChild(nat);if(!box.children.length&&!box.textContent.trim())box.parentNode.removeChild(box);
  }else{
   tx.appendChild(el('p','okla-catban__h',h1?h1.textContent.trim():''));
   if(price&&S.line)tx.appendChild(el('p','okla-catban__l',S.line(price)));
   else if(price)tx.appendChild(el('p','okla-catban__l','Již od '+price+'.'));
  }
  var btn=el('a','okla-catban__btn',S.buy);btn.href='#products';
  btn.addEventListener('click',function(e){
   var to=document.querySelector('#content .category-header')||document.querySelector('#content #products');
   if(!to)return;e.preventDefault();
   window.scrollTo({top:to.getBoundingClientRect().top+window.pageYOffset-110,behavior:'smooth'});
  });
  tx.appendChild(btn);
  sec.appendChild(tx);
  /* the stage: a glow behind the pod, a completely static column of light rising from its top, the pod, the light on
     its top, and the products standing on it */
  var st=el('div','okla-catban__stage');
  /* the pod's picture is not shown: it only gives the floor (the ellipse of its top) the products stand on */
  var pod=el('img','okla-catban__pod');pod.setAttribute('aria-hidden','true');
  pod.src=(window.__oklaAssetBase||'')+POD.src;pod.alt='';pod.width=POD.w;pod.height=POD.h;pod.decoding='async';
  pod.addEventListener('load',fit);
  st.append(pod);
  /* the products: the best sellers in their order, those that stand well on the pod (whole, compact - not a tangle of
     cables or a set of loose pieces), three at most; the next best sellers take the place of those left out. If none
     of them is whole, the most compact one stands there alone. */
  var cands=data.picks.concat(data.more||[]),res=[],left=cands.length;
  sec.__cands=res;
  /* the photos are downloaded all at once, but cut out one at a time with a pause between them: six cut-outs in a row
     held a phone's main thread for ~0.8 s, every tap waiting */
  var cutQueue=[],cutting=false;
  function nextCut(){var job=cutQueue.shift();if(!job){cutting=false;return}cutting=true;job();}
  function queueCut(job){cutQueue.push(job);if(!cutting)nextCut()}
  cands.forEach(function(p,ix){
   var cut=null;FLOOR.forEach(function(f){if(f[0].test(p.src))cut=f[1]});
   cutout(p.src,cut,function(r){res[ix]=r&&{src:p.src,fill:+r.fill.toFixed(3),bigs:r.bigs,bits:r.bits,rim:r.rim,whole:r.whole,cv:r.cv,score:r.score};if(--left===0)choose();setTimeout(nextCut,0)},queueCut);
  });
  function choose(){
   var ok=[],hero=null;HERO.forEach(function(h){if(h[0].test(base))hero=h[1]});
   if(hero)hero.forEach(function(h){var hit=-1;res.forEach(function(r,ix){if(hit<0&&r&&h.test(r.src))hit=ix});if(hit>=0)ok.push([cands[hit],res[hit]])});
   if(!ok.length)res.forEach(function(r,ix){if(r&&r.whole&&ok.length<3&&!SKIP.some(function(k){return k.test(r.src)}))ok.push([cands[ix],r])});
   if(!ok.length){var best=null;res.forEach(function(r,ix){if(r&&(!best||r.score>best[1].score))best=[cands[ix],r]});if(best)ok=[best]}
   ok.forEach(function(o){
    var p=o[0],a=el('a','okla-catban__pic is-ready');a.href=p.href;a.setAttribute('aria-label',p.name);
    var sh=el('span','okla-catban__shadow');sh.setAttribute('aria-hidden','true');
    var cv=o[1].cv;cv.className='okla-catban__img';cv.setAttribute('role','presentation');
    a.append(sh,cv);a.__cv=cv;st.appendChild(a);
   });
   fit();
  }
  sec.appendChild(st);
  return sec;
 }

 /* at the top of the category, before its title block; put back when the shop redraws the content */
 function place(){
  if(!data)return;
  var content=document.getElementById('content'),top=content&&content.querySelector('.category-top');
  if(!top)return;
  /* inside the title island, under the title and its description, before the subcategories (as on Best Buy) */
  var before=top.querySelector(':scope>ul.subcategories')||top.querySelector(':scope>.products-top-wrapper')||top.querySelector(':scope>.ok-category-info');
  if(banner&&banner.isConnected&&banner.parentNode===top&&banner.nextElementSibling===before)return;
  if(!banner)banner=build();
  top.insertBefore(banner,before||null);
  if(!ro&&window.ResizeObserver){ro=new ResizeObserver(function(){fit()});ro.observe(banner)}
  fit();
 }
 /* The stage, measured: the pod is laid out by the CSS; from its picture the ellipse of its top is known, and on it
    the rest is placed - the column of light exactly as wide as the top and rising from it to the banner's top edge, the
    light on the top, and the products standing on it: the best seller in the middle, a little further back, the others
    in front of it on either side, a little smaller. All products come out about as big as each other (each one's larger
    side the same), as large as the banner allows: none ever reaches its top edge or the banner's right one (EDGE px
    stay free) nor out over the pod's ends. A product standing alone takes all that room, a little forward on the top. */
 var EDGE=14,ro=null;
 function px(n,v){n.style.setProperty(v[0],v[1].toFixed(1)+'px','important')}
 function fit(){
  if(!banner||!banner.isConnected)return;
  var st=banner.querySelector('.okla-catban__stage'),pod=banner.querySelector('.okla-catban__pod');if(!st||!pod)return;
  var sr=st.getBoundingClientRect(),pr=pod.getBoundingClientRect(),br=banner.getBoundingClientRect();
  if(!pr.width||!sr.width)return;
  /* the CSS zoom of the page: lengths are set in the stage's own pixels */
  var z=sr.width/(st.offsetWidth||sr.width);
  var L0=(pr.left-sr.left)/z,T0=(pr.top-sr.top)/z,PW=pr.width/z,PH=pr.height/z;
  var cx=L0+PW*POD.cx,cy=T0+PH*POD.cy,rx=PW*POD.rx,ry=PH*POD.ry;
  var topY=(br.top-sr.top)/z,rightX=(br.right-sr.left)/z;
  var phone=!window.matchMedia('(min-width:768px)').matches,E=phone?12:EDGE;
  /* the column of light: from the banner's top (or a little above the stage on phones) down to the front edge of the
     pod's top, its bottom rounded like the ellipse */
  /* the products: the best seller in the middle (back), the second on the left, the third on the right (front) */
  var pics=[].slice.call(banner.querySelectorAll('.okla-catban__pic.is-ready'));
  [].slice.call(banner.querySelectorAll('.okla-catban__pic:not(.is-ready)')).forEach(function(a){a.style.setProperty('display','none','important')});
  if(!pics.length)return;
  var n=pics.length,items=pics.map(function(a){var w=a.__cv.width,h=a.__cv.height,m=Math.max(w,h);return {a:a,w:w/m,h:h/m}});
  /* where each stands: [its centre's x as a share of the radius, its foot's depth (-1 the back edge .. 1 the front),
     its size] */
  var spots=n===1?[[0,.36,1]]:n===2?[[-.4,.2,1],[.4,.2,1]]:[[0,-.2,1],[-.6,.36,.86],[.6,.36,.86]];
  var order=n===3?[1,0,2]:n===2?[0,1]:[0];  /* left to right: which product stands where */
  var lay=order.map(function(k){var o=items[k],sp=spots[k];return {o:o,sx:sp[0],foot:cy+ry*sp[1],k:sp[2]}});
  /* one size S (a product's larger side, before its spot's own share): the tallest must stay EDGE px under the top,
     the row must fit between the pod's ends (and EDGE px off the banner's right edge), neighbours apart */
  var S=Infinity;
  lay.forEach(function(l){S=Math.min(S,(l.foot-(topY+E))/(l.o.h*l.k))});
  /* the group may reach a little past the pod's top and its products overlap a little (the middle one stands behind),
     but never into the text (desktop: the text is beside the stage) nor past the right edge */
  var tx=banner.querySelector('.okla-catban__tx'),leftX=-Infinity;
  if(!phone&&tx){leftX=(tx.getBoundingClientRect().right-sr.left)/z+E}
  var GAP=n>1?-Math.round(rx*.05):0,span=Math.min(2*rx*1.12,(rightX-E)-Math.max(leftX,cx-rx*1.25)),tw=0;
  lay.forEach(function(l){tw+=l.o.w*l.k});
  S=Math.min(S,(span-GAP*(n-1))/tw,phone?250:380);
  /* across: the row is centred on the pod; each product as wide as it is, GAP apart */
  var x=cx-(tw*S+GAP*(n-1))/2;
  if(x+tw*S+GAP*(n-1)>rightX-E)x=rightX-E-(tw*S+GAP*(n-1));
  if(x<leftX)x=leftX;
  lay.forEach(function(l,i){
   var w=l.o.w*l.k*S,h=l.o.h*l.k*S,a=l.o.a;
   a.style.removeProperty('display');
   [['left',x],['top',l.foot-h],['width',w],['height',h]].forEach(function(v){px(a,v)});
   a.style.setProperty('z-index',String(n===3&&i===1?6:7),'important');
   x+=w+GAP;
  });
 }
 /* the banner reaches the content's right edge over its border, its top right corner rounded with the content's own
    (the border's width changes with the page's zoom, so it is read, not written in the CSS) */
 window.addEventListener('resize',function(){fit()});
 var placed=load().then(function(d){
  if(d){window.__oklaCatData=d;try{document.dispatchEvent(new CustomEvent('okla:catdata'))}catch(e){}}
  if(!d||!d.picks.length)return;
  data=d;place();
  var queued=false;
  try{new MutationObserver(function(){if(queued)return;queued=true;setTimeout(function(){queued=false;place()},60)}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
 });
 /* the page is shown with the banner already in place (it used to arrive after and push the whole listing down) */
 if(window.__oklaHold)window.__oklaHold(placed);
})();

/* Category pages on PC, laid out like Best Buy's (owner, 2026-12-21): the breadcrumbs above the title, the number of
   products after it, and above the cards one row - the quick filters as chips on the left (the same links as the
   panel's), "Řadit podle" with a menu on the right (it presses the shop's own sorting buttons, which stay in the page) */
(function(){
 'use strict';
 if(window.__oklaCatBB)return;window.__oklaCatBB=1;
 var b=document.body;if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
 function ensure(){
  var top=document.querySelector('#content .category-top');if(!top)return;
  var w=document.querySelector('.overall-wrapper>.breadcrumbs-wrapper');
  if(w){w.classList.add('okla-cat-crumbs');top.insertBefore(w,top.firstChild)}
  var h=top.querySelector(':scope>h1'),t=document.querySelector('#content .listItemsTotal strong');
  if(h&&t){var c=top.querySelector(':scope>.okla-cat-count');if(!c){c=el('span','okla-cat-count');h.parentNode.insertBefore(c,h.nextSibling)}var v='('+t.textContent.trim()+')';if(c.textContent!==v)c.textContent=v}
  var hd=document.querySelector('#content #category-header');if(!hd)return;
  var bar=hd.querySelector(':scope>.okla-cat-bar');
  if(!bar){bar=el('div','okla-cat-bar');bar.appendChild(el('div','okla-cat-bar__chips'));hd.insertBefore(bar,hd.firstChild)}
  var src=document.querySelector('aside .okla-facets__chips'),chips=bar.firstChild;
  var sig=src?src.innerHTML:'';
  if(chips.__sig!==sig){chips.__sig=sig;chips.textContent='';if(src)[].forEach.call(src.children,function(a){var k=a.cloneNode(true);k.removeAttribute('id');chips.appendChild(k)})}
  var btns=[].slice.call(hd.querySelectorAll('.listSorting__control'));
  var sel=bar.querySelector('select');
  if(btns.length){
   if(!sel){
    var lab=el('label','okla-cat-sort');lab.appendChild(el('span','okla-cat-sort__l','Řadit podle:'));
    sel=el('select','okla-cat-sort__s');sel.addEventListener('change',function(){var o=sel.options[sel.selectedIndex],btn=o&&document.getElementById(o.value);if(btn)btn.click()});
    lab.appendChild(sel);bar.appendChild(lab);
   }
   var opts=btns.map(function(x){return x.id+'|'+x.textContent.trim()}).join(',');
   if(sel.__opts!==opts){sel.__opts=opts;sel.textContent='';btns.forEach(function(x){var o=el('option','',x.textContent.trim());o.value=x.id;sel.appendChild(o)})}
   btns.forEach(function(x,i){if(x.classList.contains('listSorting__control--current'))sel.selectedIndex=i});
  }
 }
 /* the row of circles under the banner, always as full as it can be (owner, 2026-12-21): after the category's own
    subcategories come the shop's own filters - its "Typ" values, its brands, then its other parameter values - each a
    circle linking to that filtered listing, its picture the first product of that listing */
 var circDone=false;
 function circles(){
  if(circDone)return;
  var top=document.querySelector('#content .category-top'),filters=document.querySelector('#filters');
  if(!top||!filters)return;
  circDone=true;
  var ul=top.querySelector(':scope>ul.subcategories');
  if(!ul){ul=el('ul','subcategories with-image okla-subcats');var bn=top.querySelector(':scope>#okla-catban');top.insertBefore(ul,bn?bn.nextSibling:top.querySelector(':scope>.ok-category-info'))}
  var have={};[].forEach.call(ul.querySelectorAll('li .text'),function(t){have[t.textContent.trim().toLowerCase()]=1});
  var first=ul.querySelector('li'),liCls=first?first.className:'col-xs-6 col-sm-6 col-lg-3 col-xl-3';
  function group(sel){return [].slice.call(filters.querySelectorAll(sel))}
  var secs=group('.filter-section-parametric'),typ=secs.filter(function(x){var h=x.querySelector('h4');return h&&/^typ$/i.test(h.textContent.trim())});
  var order=typ.concat(group('.filter-section-manufacturer'),secs.filter(function(x){return typ.indexOf(x)<0}));
  var cand=[];
  order.forEach(function(sec){[].forEach.call(sec.querySelectorAll('input[data-url]'),function(i){
   var lab=filters.querySelector('label[for="'+CSS.escape(i.id)+'"]'),c=lab&&lab.querySelector('.filter-count');
   var name=lab?lab.textContent.replace(c?c.textContent:'','').replace(/\s+/g,' ').trim():i.value;
   if(!name||/^(ano|ne|n\/?a)$/i.test(name)||have[name.toLowerCase()])return;have[name.toLowerCase()]=1;
   cand.push({name:name,url:i.getAttribute('data-url')});
  })});
  /* as many as one row holds (PC); phones keep only the subcategories */
  var w=ul.getBoundingClientRect().width,li0=first&&first.getBoundingClientRect().width||120,gap=parseFloat(getComputedStyle(ul).columnGap)||14;
  var cap=window.matchMedia('(min-width:992px)').matches?Math.max(0,Math.floor((w+gap)/(li0+gap))):0;
  cand.slice(0,Math.max(0,cap-ul.children.length)).forEach(function(c){
   var li=el('li',liCls),a=el('a');a.href=c.url;
   var im=el('span','image okla-subcats__img'),img=el('img');img.alt='';img.width=140;img.height=100;img.loading='lazy';img.className='is-photo';
   im.appendChild(img);a.append(im,el('span','text',c.name));li.appendChild(a);ul.appendChild(li);
   var key='okla-circ:'+c.url,src=null;try{src=sessionStorage.getItem(key)}catch(e){}
   if(src){img.src=src;return}
   fetch(c.url,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
    var d=new DOMParser().parseFromString(t,'text/html'),p=d.querySelector('#products .product img');
    var u=p&&(p.getAttribute('data-src')||p.getAttribute('src'));
    if(u){img.src=u;try{sessionStorage.setItem(key,u)}catch(e){}}else li.remove();
   }).catch(function(){li.remove()});
  });
  if(!ul.children.length)ul.remove();
 }
 /* the end of the listing as on Best Buy: "12 z 28 produktů" over the shop's own "Načíst další" button, then a row
    of the shop's best sellers (its own "Top 10 produktů" list) in the site's normal product slider */
 function bottom(){
  var lc=document.querySelector('#content .category-content-wrapper>.listingControls'),t=document.querySelector('#content .listItemsTotal strong');
  if(lc&&t){
   var n=document.querySelectorAll('#products>.product').length,tot=+(t.textContent.replace(/\D+/g,''))||n;
   var st=lc.querySelector(':scope>.okla-cat-shown');if(!st){st=el('p','okla-cat-shown');lc.insertBefore(st,lc.firstChild)}
   var txt=Math.min(n,tot)+' z '+tot+' produktů';if(st.textContent!==txt)st.textContent=txt;
  }
  /* the shop's best sellers (its own "Top 10 produktů" list, in its order) as the site's normal product slider: the
     shop's own cards (taken from the homepage and this listing) in window.__oklaSliderFor, like every other row */
  var cw=document.querySelector('#content .category-content-wrapper'),box=document.querySelector('.box-topProducts .top-products');
  if(!cw||!box||popDone||typeof window.__oklaSliderFor!=='function')return;
  var want=[].slice.call(box.querySelectorAll(':scope>li a.top-products-content[href]')).map(function(a){return path(a.getAttribute('href'))});
  if(want.length<4)return;
  popDone=true;
  var sec=el('section','okla-cat-pop'),heading=el('div','homepage-group-title h4 okla-slider-heading','Nejprodávanější na Okle');
  sec.appendChild(heading);
  var after=cw.querySelector(':scope>.listingControls');cw.insertBefore(sec,after?after.nextSibling:null);
  Promise.all([cards('/'),cards(location.pathname.replace(/strana-\d+\/?$/,''))]).then(function(ls){
   var by={};ls.forEach(function(l){l.forEach(function(c){var u=c.getAttribute('data-okla-url');if(u&&!by[u])by[u]=c})});
   var list=want.map(function(u){return by[u]}).filter(Boolean);
   if(list.length<4){sec.remove();return}
   var group=el('div','products products-block');list.forEach(function(c){group.appendChild(c)});
   sec.appendChild(group);
   window.__oklaSliderFor(group,heading);
   if(!sec.isConnected){var w=document.querySelector('#content .category-content-wrapper');if(w)w.appendChild(sec)}
  });
 }
 var popDone=false;
 function path(h){try{return new URL(h,location.origin).pathname}catch(e){return ''}}
 /* a page's product cards, ready for a row (ids dropped, lazy pictures given their address) */
 function cards(url){
  return fetch(url,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   var doc=new DOMParser().parseFromString(html||'','text/html');
   return [].slice.call(doc.querySelectorAll('.products .product')).filter(function(c){return !c.closest('.products-inline,#productsTop')}).map(function(c){
    var n=document.importNode(c,true),a=n.querySelector('a.name[href]')||n.querySelector('a.image[href]');
    n.removeAttribute('id');n.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});
    n.querySelectorAll('img').forEach(function(im){var d=im.getAttribute('data-src')||im.getAttribute('data-lazy-src');if(d&&(!im.getAttribute('src')||/^data:/.test(im.getAttribute('src'))))im.setAttribute('src',d)});
    if(a)n.setAttribute('data-okla-url',path(a.getAttribute('href')));
    return n;
   });
  }).catch(function(){return []});
 }
 var q=false;function later(){if(q)return;q=true;setTimeout(function(){q=false;try{ensure()}catch(e){}try{circles()}catch(e){}try{bottom()}catch(e){}},30)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
 try{new MutationObserver(later).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
})();
