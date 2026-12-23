/* Okla languages: Czech (the shop's own language), English, Slovak, Hungarian and Romanian. The choice is made in the footer ("Jazyk webu") and remembered in the browser. A chosen language other than Czech is applied in place:
   its pack (okla_i18n_<lang>.js) translates the texts, field hints, labels and Shoptet's messages, and a second
   file (okla_i18n_texts_<lang>.js) the names, categories and short descriptions of the shop's goods; the long texts of one page (a product's
   description, an article, a legal page) are in i18n/<lang>/<page>.js and load only on that page. Content added later (the cart
   drawer, search suggestions, a redrawn cart) is translated as it appears. Prices stay in CZK. */
(function(){
 'use strict';
 if(window.__oklaI18nV1)return;
 window.__oklaI18nV1=true;

 var KEY='okla-lang';
 var LANGS=['cs','en','sk','hu','ro'];
 var LABEL={cs:'Čeština',en:'English',sk:'Slovenčina',hu:'Magyar',ro:'Română'};
 var HTML_LANG={cs:'cs',en:'en',sk:'sk',hu:'hu',ro:'ro'};
 var root=document.documentElement;
 /* the language packs live in v91/ (this file is in v91/core/) (the loader's asset base + v91/; the file's own address when it
    is loaded on its own) */
 var base=window.__oklaAssetBase?window.__oklaAssetBase+'v91/':(document.currentScript&&document.currentScript.src||'').split(/[?#]/)[0].replace(/[^/]*$/,'').replace(/core\/$/,'');

 /* pages that have a file of their own texts in i18n/<lang>/ (a new page's file is added to this list) */
 var PAGES=/*@pages*/'adapter-carplay-ec10-c adapter-usb-c-rj45 anemometry aneng-616 aneng-aos03 aneng-b60 aneng-g50 aneng-gn702 aneng-th06 aneng-th104 autoelektronika benetech-gm1010 benetech-gm1351 benetech-gm200a benetech-gm605 benetech-gm610 benetech-gm620 benetech-gm8902 chytra-elektronika chytre-bryle chytre-bryle-a2 chytre-bryle-f62 dalkomery digitalni-multimetry doprava-a-platba endoskop-f220 endoskop-nk-5001-pro endoskop-p80 endoskopy endoskopy-s-displejem esp32 flipper-one flipper-zero flipper-zero-full-set flipper-zero-multitool flipper-zero-pouzdro flipper-zero-prototypovaci-desky flipper-zero-wi-fi-devboard flipper-zero-wi-fi-sada fnirsi-2c23t fnirsi-fnb58 fnirsi-lcr-p1 fnirsi-wmt-10 habotest-ht67 hlukomery home hrotove-vlhkomery infracervene-teplomery inspekcni-kamera-b313 jak-nakupovat kapesni-osciloskopy kapesni-pocitace kingbolen-ediag kontakt kosik kvalita-vody lafvin-esp32-s3-starter-kit laserove-dalkomery lilygo-fabgl-vga32 lilygo-t-deck-plus lilygo-t-deck-plus-868 lilygo-t-display-s3-amoled lilygo-t-dongle-s3-plus lilygo-t-embed-cc1101 lilygo-t-embed-cc1101-plus lilygo-t-encoder-pro lilygo-t-lora-c6 lora-moduly m5stack-atom-voice m5stack-atoms3-lite m5stack-cardputer-adv m5stack-cardputer-mesh-kit m5stack-sticks3 m5stack-unit-ir merici-pristroje mestek-am10 mikroskop-370 mikroskop-hm020 mikroskopy multimetry multitooly nase-novinky nase-novinky_flipper-zero-co-vsechno-zvladne-kapesni-multitool nase-novinky_meridlo nase-novinky_nfc nase-novinky_usb-c nase-novinky_wifi o-nas obchodni-podminky onten-otn-8108 ph-metr-ph-04l pixelovy-displej-id32 pocitacove-prislusenstvi podminky-ochrany-osobnich-udaju podminky-reklamnich-akci posuvne-meritko-qst-express prodejni-sit prohlaseni-o-pristupnosti reklamace reklamacni-rad samolepici-termopapir-57x25 stav-objednavky tasi-ta650a termopapir-57-x-25-mm termopapir-57x25 termotiskarna-x18 termotiskarny tester-vody-mf-x41 tloustkomer-hw-300 tloustkomery tloustkomery-laku usb-adaptery usb-c-hub-5v1 usb-huby usb-mikroskop-1000x vlhkomer-mt10 vlhkomery vlhkomery-stavebnich-materialu vraceni-zbozi-a-odstoupeni vyhledavani vyvojove-desky vyvojove-desky-esp32-s3 waveshare-esp32-c3 wifi-endoskopy wintact-wt87a wintact-wt87b yesido-tv15 znacka_aneng znacka_benetech znacka_flipper-devices znacka_fnirsi znacka_habotest znacka_kingbolen znacka_lafvin znacka_lilygo znacka_m5stack znacka_mestek znacka_onten znacka_qst-express znacka_tasi znacka_waveshare znacka_wintact znacka_yesido'/*@end*/.split(' ');
 function pageSlug(){return location.pathname.replace(/\/strana-\d+\/?$/,'/').replace(/^\/|\/$/g,'').replace(/\//g,'_')||'home'}

 function valid(l){return LANGS.indexOf(l)!==-1}
 function stored(){
  var v=null;
  try{v=localStorage.getItem(KEY)}catch(e){}
  if(!valid(v)){var m=document.cookie.match(/(?:^|;\s*)okla-lang=(\w+)/);v=m?m[1]:'cs'}
  return valid(v)?v:'cs';
 }
 var lang=stored();
 window.OKLA_LANG=lang;
 root.setAttribute('data-okla-lang',lang);

 function choose(next){
  if(next===lang||!valid(next))return;
  try{localStorage.setItem(KEY,next)}catch(e){}
  document.cookie='okla-lang='+next+';path=/;max-age=31536000;samesite=lax';
  location.reload();
 }

 /* The pack of the chosen language; Czech needs none. */
 var PACK={units:false,words:{},dict:{},attr:{},messages:{},rules:[],attrRules:[],title:[],cardMore:'...'};
 /* the longer texts, for a card that shows only the beginning of one */
 var LONG=[];

 function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
 /* A name inside a label: a product, else a text the pack knows (a category). */
 function productName(cs){return own(PACK.dict,cs)?PACK.dict[cs]:cs}

 function addTexts(o){if(o)Object.keys(o).forEach(function(k){PACK.dict[k]=o[k];if(k.length>=60&&k.indexOf('<')<0)LONG.push(k)})}

 /* Country names in Czech, mapped to the chosen language through the browser's own names. */
 var REGIONS=null;
 function regions(){
  if(REGIONS)return REGIONS;
  REGIONS={};
  try{
   var cs=new Intl.DisplayNames(['cs'],{type:'region'}),to=new Intl.DisplayNames([HTML_LANG[lang]],{type:'region'});
   for(var a=65;a<91;a++)for(var b=65;b<91;b++){var c=String.fromCharCode(a,b);try{var n=cs.of(c);if(n&&n!==c)REGIONS[n]=to.of(c)}catch(e){}}
  }catch(e){}
  return REGIONS;
 }

 /* ---------- Texts with a number, a price or a name in them ("3 produkty", "Hodnocení 4,5 z 5, 2 recenzí",
    "Do košíku <product>"): the words come from the pack (PACK.words), the plural from the language's own rule ---------- */
 var MONTHS='ledna února března dubna května června července srpna září října listopadu prosince'.split(' ');
 function num(n){return lang==='en'?String(n).replace(',','.'):String(n)}
 function plural(key,n){
  var w=PACK.words[key];if(!w)return n;
  n=+n;
  var i=lang==='sk'?(n===1?0:n>1&&n<5?1:2):lang==='ro'?(n===1?0:n===0||(n%100>0&&n%100<20)?1:2):n===1?0:1;
  return n+' '+(w[i]||w[w.length-1]);
 }
 function part(x){var t=translateText(x);return t==null?x:t}
 function fill(key){var a=arguments;return (PACK.words[key]||'$1').replace(/\$(\d)/g,function(m,i){return a[+i]})}
 function day(d,m,y){try{return new Intl.DateTimeFormat(lang==='en'?'en-GB':HTML_LANG[lang],{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(+y,m,+d)))}catch(e){return d+'. '+(m+1)+'. '+y}}
 var FAMILIES=[
  [/^(\d+) produkt(?:y|ů)?$/,function(m,n){return plural('product',n)}],
  [/^(\d+) produkt(?:y|ů)? na Okle$/,function(m,n){return fill('atOkla',plural('product',n))}],
  [/^(\d+) produkt(?:y|ů)? k přidání$/,function(m,n){return fill('toAdd',plural('product',n))}],
  [/^(\d+) z (\d+) produktů$/,function(m,a,b){return fill('of',a,plural('product',b))}],
  [/^(\d+) položk(?:a|y)$|^(\d+) položek$/,function(m,a,b){return plural('item',a||b)}],
  [/^(\d+) hodnocení$/,function(m,n){return plural('rating',n)}],
  [/^([\d,]+) · (\d+) hodnocení$/,function(m,a,n){return num(a)+' · '+plural('rating',n)}],
  [/^(\d+) zákazní(?:k|ci|ků)$/,function(m,n){return plural('customer',n)}],
  [/^(\(?> ?)(\d+) ks(\)?)$/,function(m,a,n,b){return a+n+' '+fill('pcs')+b}],
  [/^(\d+) min čtení$/,function(m,n){return fill('read',n)}],
  [/^Hodnocení \((\d+)\)$/,function(m,n){return fill('ratings',n)}],
  [/^Průměrné hodnocení ([\d,]+) z 5$/,function(m,n){return fill('average',num(n))}],
  [/^Hodnocení ([\d,]+) z 5, (\d+) recenz\S+$/,function(m,a,n){return fill('rated',num(a),plural('review',n))}],
  [/^Hodnoceno (\d+)\. (\d+)\. (\d+)$/,function(m,d,o,y){return fill('ratedOn',day(d,o-1,y))}],
  [/^Přidejte své hodnocení: (\d)$/,function(m,n){return fill('addRating',n)}],
  [/^(?:(\S+) )?(\d+)\. (ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince) (\d{4})$/,function(m,p,d,o,y){return (p?part(p)+' ':'')+day(d,MONTHS.indexOf(o),y)}],
  [/^již za ([\d ]+ Kč)$/i,function(m,p){return fill('nowFor',p)}],
  [/^Již od ([\d ]+ Kč)\.$/,function(m,p){return fill('startsAt',p)}],
  [/^(.+), \+ ([\d ]+,-)$/,function(m,n,p){return part(n)+', + '+p}],
  [/^(.+) – (?:pohled|fotografie) (\d+)$/,function(m,n,i){return part(n)+' – '+fill('photo',i)}],
  [/^(.+) – hlavní pohled$/,function(m,n){return part(n)+' – '+fill('mainPhoto')}],
  [/^Zobrazit produkt (.+)$/,function(m,n){return fill('view',part(n))}],
  [/^(?:Do košíku|Přidat do košíku) (.+)$/,function(m,n){return fill('add',part(n))}],
  [/^(.+) (\||-) (okla(?:\.cz)?)$/i,function(m,n,d,o){return part(n)+' '+d+' '+o}]
 ];
 function family(key){for(var i=0;i<FAMILIES.length;i++){var m=key.match(FAMILIES[i][0]);if(m)return FAMILIES[i][1].apply(null,m)}return null}

 function translateText(t){
  var key=t.replace(/\s+/g,' ').trim();
  if(!key)return null;
  if(own(PACK.dict,key))return PACK.dict[key];
  for(var i=0;i<PACK.rules.length;i++){var m=key.match(PACK.rules[i][0]);if(m)return PACK.rules[i][1].apply(null,m)}
  var fam=family(key);if(fam!=null)return fam;
  /* A product's short description, whole or shortened on a product card (with or without "..."). */
  if(key.length>=40){
   var dots=/(\.\.\.|…)$/.test(key),head=key.replace(/(\.\.\.|…)$/,'');
   for(var j=0;j<LONG.length;j++){
    if(LONG[j].indexOf(head)!==0)continue;
    var s={cs:LONG[j],t:PACK.dict[LONG[j]]};
    if(s.cs.indexOf(head)===0){
     var want=Math.max(40,Math.round(s.t.length*head.length/s.cs.length));
     var cut=want>=s.t.length?s.t:s.t.slice(0,want).replace(/[\s,.;:]+\S*$/,'');
     return dots?cut+PACK.cardMore:cut;
    }
   }
  }
  var r=regions();
  if(own(r,key))return r[key];
  return null;
 }

 var done=new WeakMap();
 function doTextNode(n){
  var v=n.nodeValue;
  if(done.get(n)===v)return;
  var t=translateText(v);
  if(t!=null){
   v=v.match(/^\s*/)[0]+t+v.match(/\s*$/)[0];
   n.nodeValue=v;
  }
  done.set(n,v);
 }
 var ATTRS=['placeholder','aria-label','title','alt'];
 function doAttrs(el){
  for(var i=0;i<ATTRS.length;i++){
   var a=ATTRS[i],v=el.getAttribute(a);
   if(!v||!/[A-Za-zÀ-ž]/.test(v))continue;
   var k=v.trim(),t=null;
   if(own(PACK.attr,k))t=PACK.attr[k];
   else if(own(PACK.dict,k))t=PACK.dict[k];
   else{
    for(var j=0;j<PACK.attrRules.length;j++){var r=PACK.attrRules[j],m=k.match(r[0]);if(m){t=r[1]+productName(m[1])+(r[2]||'');break}}
    if(t==null)t=translateText(k);
   }
   if(t!=null&&t!==v)el.setAttribute(a,t);
  }
  if(el.tagName==='INPUT'&&(el.type==='submit'||el.type==='button')&&el.value&&own(PACK.dict,el.value.trim()))el.value=PACK.dict[el.value.trim()];
 }
 /* A paragraph with links or bold words inside is translated as one sentence: "Text <0>link</0> text." The elements
    themselves stay (their address, class and events), only the words around and in them change, and their order. */
 var UNIT_TAG=/^(P|LI|TD|TH|H[1-6]|FIGCAPTION|DT|DD|BLOCKQUOTE|SUMMARY|DIV|SPAN|A)$/,UNIT_IN=/^(A|STRONG|B|EM|I|BR|SPAN|SUP|SUB|U|SMALL|MARK|WBR|CODE)$/;
 var UNIT_OUT='form,.product,#products,.okla-buycard,.breadcrumbs,.subcategories,.okla-brandban,.listSorting,#okla-deals,#okla-flipper,[data-okla-i18n-skip]';
 function unitKey(el){
  if(!UNIT_TAG.test(el.tagName)||!el.firstElementChild)return null;
  var own=false,c;
  for(c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&/[A-Za-zÀ-ž]{2}/.test(c.nodeValue)){own=true;break}
  if(!own)return null;
  var all=el.getElementsByTagName('*');
  if(all.length>30)return null;
  for(var i=0;i<all.length;i++)if(!UNIT_IN.test(all[i].tagName))return null;
  if(!el.closest('#content')||el.closest(UNIT_OUT))return null;
  var n=0;
  function ser(x){
   var out='';
   for(var k=x.firstChild;k;k=k.nextSibling){
    if(k.nodeType===3)out+=k.nodeValue;
    else if(k.nodeType===1){var id=n++;out+=k.firstChild?'<'+id+'>'+ser(k)+'</'+id+'>':'<'+id+'/>'}
   }
   return out;
  }
  return ser(el).replace(/\s+/g,' ').trim();
 }
 function applyUnit(el,t){
  var els=Array.prototype.slice.call(el.getElementsByTagName('*')),seen={},re=/<(\/?)(\d+)(\/?)>/g,m;
  while((m=re.exec(t)))if(!m[1])seen[m[2]]=(seen[m[2]]||0)+1;
  for(var i=0;i<els.length;i++)if(seen[i]!==1)return false;
  if(Object.keys(seen).length!==els.length)return false;
  var parts=t.split(/(<\/?\d+\/?>)/),frag=document.createDocumentFragment(),kids=els.map(function(){return []}),top=[],cur=[top];
  parts.forEach(function(p){
   var x=p.match(/^<(\/?)(\d+)(\/?)>$/);
   if(!x){if(p)cur[cur.length-1].push(document.createTextNode(p));return}
   if(x[1]){if(cur.length>1)cur.pop();return}
   cur[cur.length-1].push(els[+x[2]]);
   if(!x[3])cur.push(kids[+x[2]]);
  });
  els.forEach(function(e,i){while(e.firstChild)e.removeChild(e.firstChild);kids[i].forEach(function(k){e.appendChild(k)});doAttrs(e)});
  while(el.firstChild)el.removeChild(el.firstChild);
  top.forEach(function(k){frag.appendChild(k)});el.appendChild(frag);
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode()))done.set(n,n.nodeValue);
  return true;
 }
 var SKIP=/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TEXTAREA|CODE|PRE)$/;
 function walk(node){
  if(node.nodeType===3){
   var p=node.parentElement;
   if(p&&!SKIP.test(p.tagName)&&!p.closest('[data-okla-i18n-skip]'))doTextNode(node);
   return;
  }
  if(node.nodeType!==1||SKIP.test(node.tagName)||node.hasAttribute('data-okla-i18n-skip'))return;
  doAttrs(node);
  if(node.tagName==='IFRAME'){frame(node);return}
  if(node.tagName==='INPUT')return;
  if(PACK.units){var uk=unitKey(node);if(uk&&own(PACK.dict,uk)&&applyUnit(node,PACK.dict[uk]))return}
  for(var c=node.firstChild;c;c=c.nextSibling)walk(c);
 }

 /* ---------- Shoptet's own messages ---------- */
 function translateMessages(){
  var m=window.shoptet&&window.shoptet.messages;
  if(!m||m.__oklaI18n)return;
  Object.keys(PACK.messages).forEach(function(k){
   if(k.indexOf('validator.')===0){if(m.validator)m.validator[k.slice(10)]=PACK.messages[k]}
   else m[k]=PACK.messages[k];
  });
  m.__oklaI18n=lang;
 }

 /* ---------- The switches: the flag in the header and "Jazyk webu" in the footer ---------- */
 var NS='http://www.w3.org/2000/svg';
 var FLAGS={
  hu:'<rect width="32" height="11" fill="#ce2939"/><rect y="10.6" width="32" height="10.8" fill="#fff"/><rect y="21.3" width="32" height="10.7" fill="#477050"/>',
  ro:'<rect width="11" height="32" fill="#002b7f"/><rect x="10.6" width="10.8" height="32" fill="#fcd116"/><rect x="21.3" width="10.7" height="32" fill="#ce1126"/>',
  cs:'<rect width="32" height="32" fill="#fff"/><rect y="16" width="32" height="16" fill="#e0112b"/><path d="M0 0 17 16 0 32Z" fill="#0b2540"/>',
  en:'<rect width="32" height="32" fill="#012169"/><path d="M-4 0 36 32M36 0-4 32" stroke="#fff" stroke-width="6"/><path d="M-4 0 36 32M36 0-4 32" stroke="#c8102e" stroke-width="2.4"/><path d="M16 0v32M0 16h32" stroke="#fff" stroke-width="9"/><path d="M16 0v32M0 16h32" stroke="#c8102e" stroke-width="5"/>',
  sk:'<rect width="32" height="11" fill="#fff"/><rect y="10.6" width="32" height="10.8" fill="#0646ab"/><rect y="21.3" width="32" height="10.7" fill="#ee1c25"/><path d="M6.5 8.5h11v9.2c0 4-3 6.3-5.5 7.3-2.5-1-5.5-3.3-5.5-7.3Z" fill="#ee1c25" stroke="#fff" stroke-width="1"/><path d="M11.3 10.6h1.4v2.4h2.4v1.3h-2.4v1.4h3.1v1.3h-3.1v2.6h-1.4V17H8.2v-1.3h3.1v-1.4H8.9V13h2.4Z" fill="#fff"/><path d="M7.6 21.2c1-1.6 2.5-1.7 3.2-.6.7-1.3 1.7-1.3 2.4 0 .7-1.1 2.2-1 3.2.6-1.4 1.5-3 2.6-4.4 3.2-1.4-.6-3-1.7-4.4-3.2Z" fill="#0646ab"/>'
 };
 var flagSeq=0;
 function flag(code){
  var id='okla-flag-'+code+'-'+(++flagSeq);
  var s=document.createElementNS(NS,'svg');
  s.setAttribute('viewBox','0 0 32 32');
  s.setAttribute('width','64');
  s.setAttribute('height','64');
  s.setAttribute('preserveAspectRatio','xMidYMid meet');
  s.setAttribute('shape-rendering','geometricPrecision');
  s.setAttribute('focusable','false');
  s.setAttribute('aria-hidden','true');
  s.setAttribute('class','okla-lang-flag');
  s.innerHTML='<defs><clipPath id="'+id+'"><circle cx="16" cy="16" r="16"/></clipPath></defs><g clip-path="url(#'+id+')">'+FLAGS[code]+'</g>';
  return s;
 }
 /* the PC header's flag menu (okla_header_template103.js) offers the same choice */
 window.oklaLang={current:lang,langs:LANGS.slice(),label:LABEL,flag:flag,choose:choose,
  /* a text read from the shop (okla_shop_info.js) in the chosen language; Czech, or a text without a translation, as it is */
  tr:function(t){if(lang==='cs')return t;var r=translateText(String(t||''));return r==null?t:r}};

 function footerSwitch(){
  var box=document.querySelector('#okla-footer-links .okla-lang');
  if(!box||box.hasAttribute('data-okla-lang-ready'))return !!box;
  box.setAttribute('data-okla-lang-ready','1');
  box.setAttribute('role','group');
  box.setAttribute('data-okla-i18n-skip','');
  box.setAttribute('aria-label','Jazyk webu · Language');
  box.replaceChildren();
  LANGS.forEach(function(code){
   var b=document.createElement('button');
   b.type='button';
   b.className='okla-lang-pill'+(code===lang?' is-current':'');
   b.setAttribute('aria-pressed',code===lang?'true':'false');
   b.setAttribute('lang',HTML_LANG[code]);
   b.appendChild(flag(code));
   var s=document.createElement('span');s.textContent=LABEL[code];b.appendChild(s);
   b.addEventListener('click',function(){choose(code)});
   box.appendChild(b);
  });
  return true;
 }

 /* The order's "choose a pickup point" window is the shop's own page in a frame; its texts are translated the same way. */
 function frame(f){
  if(f.__oklaI18n||!/pickupPointWidget/.test(f.getAttribute('src')||''))return;
  f.__oklaI18n=true;
  function go(){
   var d;try{d=f.contentDocument}catch(e){}
   if(!d||!d.body||d.__oklaI18n)return;
   d.__oklaI18n=true;d.documentElement.lang=HTML_LANG[lang];walkFrame(d.body);
   new MutationObserver(function(l){l.forEach(function(m){if(m.type==='characterData')doTextNode(m.target);else m.addedNodes.forEach(walkFrame)})}).observe(d.body,{childList:true,subtree:true,characterData:true});
  }
  f.addEventListener('load',go);go();
 }
 function walkFrame(n){if(n.nodeType===3)doTextNode(n);else if(n.nodeType===1&&!SKIP.test(n.tagName)){doAttrs(n);for(var c=n.firstChild;c;c=c.nextSibling)walkFrame(c)}}

 /* Texts written by the stylesheets: content:var(--okt<number>,"<Czech>"), numbered from 1 in this order. */
 var CSS_TEXTS=["1 recenze","Dbáme na vaše soukromí","Dostupnost","Filtrovat","Hodnoceno ","Od ","Odpovíme co nejdřív na váš e-mail.","Podle dostupnosti","Popis","Přidáno do košíku","Vaše hodnocení","Číst dál  ↗","Novinka","O produktu"," recenze"," recenzí"];

 /* ---------- Running it ---------- */
 var active=false,note='';
 /* a legal page in another language says first that only the Czech wording is binding */
 function legalNote(){
  var h=note&&document.querySelector('#content h1');if(!h)return;
  var p=document.createElement('p');p.className='okla-i18n-note';p.setAttribute('data-okla-i18n-skip','');p.setAttribute('role','note');p.textContent=note;
  p.style.cssText='margin:12px 0 20px;padding:12px 16px;border-radius:10px;background:var(--oks-grey,#eef0f3);color:#0b2540;font-size:15px;line-height:1.5';
  (h.closest('header')||h).insertAdjacentElement('afterend',p);
 }
 var queue=[],scheduled=false;
 function flush(){
  scheduled=false;
  var list=queue;queue=[];
  if(active)list.forEach(walk)
  footerSwitch();
 }
 function schedule(n){queue.push(n);if(!scheduled){scheduled=true;setTimeout(flush,0)}}

 function start(){
  if(!document.body){document.addEventListener('DOMContentLoaded',start,{once:true});return}
  if(active){
   root.lang=HTML_LANG[lang];
   CSS_TEXTS.forEach(function(t,i){var x=translateText(t);if(x!=null)root.style.setProperty('--okt'+(i+1),JSON.stringify(t.match(/^\s*/)[0]+x+t.match(/\s*$/)[0]))});
   translateMessages();
   walk(document.body);
   legalNote();
   PACK.title.forEach(function(r){document.title=document.title.replace(r[0],r[1])});
   /* A title the patterns did not cover is translated part by part ("Objednávka - informace o Vás - Okla"). */
   var whole=translateText(document.title);
   if(whole!=null)document.title=whole;
   else if(/ - /.test(document.title)){
    var parts=document.title.split(' - '),joined=parts.join(' - ');
    for(var i=parts.length-1;i>0;i--){var t=translateText(parts.slice(0,i).join(' - '));if(t!=null){joined=[t].concat(parts.slice(i)).join(' - ');break}}
    document.title=joined;
   }
  }
  if(active)Array.prototype.forEach.call(document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]'),function(m){var t=translateText(m.content||'');if(t!=null)m.content=t});
  footerSwitch();
  new MutationObserver(function(list){
   list.forEach(function(m){
    if(m.type==='characterData')schedule(m.target);
    else if(m.type==='attributes'){if(active)doAttrs(m.target)}
    else m.addedNodes.forEach(function(n){schedule(n)});
   });
  }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  /* Shoptet fills its messages after its own scripts load. */
  if(active){setTimeout(translateMessages,0);window.addEventListener('load',translateMessages)}
  root.classList.remove('okla-i18n-pending');
 }

 function load(file,done){
  var s=document.createElement('script');
  s.src=base+file+'?v=1';
  s.onload=s.onerror=done;
  (document.head||root).appendChild(s);
 }

 if(lang!=='cs'){
  /* The page is hidden for a moment so Czech texts do not flash before they are translated; never longer than 1.5 s. */
  root.classList.add('okla-i18n-pending');
  setTimeout(function(){root.classList.remove('okla-i18n-pending')},1500);
  var slug=pageSlug(),left=2;
  function ready(){
   if(--left)return;
   var pack=window.OKLA_I18N_PACKS&&window.OKLA_I18N_PACKS[lang],page=window.OKLA_I18N_PAGE;
   if(pack){Object.keys(PACK).forEach(function(k){if(pack[k]!=null)PACK[k]=pack[k]});active=true}
   addTexts(window.OKLA_I18N_TEXTS);
   if(page){note=page.__legal||'';delete page.__legal;addTexts(page);PACK.units=true}
   start();
  }
  if(PAGES.indexOf(slug)!==-1){left++;load('i18n/'+lang+'/'+slug+'.js',ready)}
  load('okla_i18n_'+lang+'.js',ready);
  load('okla_i18n_texts_'+lang+'.js',ready);
 }else start();

 window.OKLA_I18N={lang:lang,languages:LANGS.slice(),choose:choose,translate:translateText,unitKey:unitKey};
})();
