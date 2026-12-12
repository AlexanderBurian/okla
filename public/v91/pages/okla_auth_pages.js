/* Okla – isolated, Alza-style auth pages. Injects a single centred Okla logo
   above the sign-in / sign-up card (the shop chrome is hidden in CSS), and
   simplifies the registration form: force an end-customer sign-up and drop the
   wholesale/customer-type choice and the optional company-billing section. The
   e-mail/password form, CSRF token and honeypot are left exactly as they are. */
(function(){
 'use strict';
 if(window.__oklaAuthPagesV1)return;window.__oklaAuthPagesV1=true;

 function isAuth(){return !!(document.body&&/(^|\s)in-(login|registrace)(\s|$)/.test(document.body.className));}
 function isReg(){return !!(document.body&&/(^|\s)in-registrace(\s|$)/.test(document.body.className));}

 /* Clone the shop logo into a clean bar above the card (the header itself is
    hidden by CSS; cloning keeps whatever logo the deployed version uses). */
 function logoBar(){
  if(document.querySelector('.okla-auth-top'))return true;
  var logo=document.querySelector('#header img[alt="Okla.cz"],#header img[alt*="okla" i],#header [class*="logo"] img,a[href="/"] img');
  var src=logo?(logo.getAttribute('src')||logo.getAttribute('data-src')||''):'';
  if(!src)return false;                 /* wait until the header logo is in the DOM */
  var cw=document.querySelector('#content-wrapper')||document.querySelector('main#content')||document.body;
  var bar=document.createElement('div');bar.className='okla-auth-top';
  var a=document.createElement('a');a.href='/';a.setAttribute('aria-label','Okla.cz');
  var img=document.createElement('img');img.src=src;img.alt='Okla.cz';
  a.appendChild(img);bar.appendChild(a);
  (cw.parentNode||document.body).insertBefore(bar,cw);
  return true;
 }

 /* Plain end-customer registration: select "Koncový zákazník", drop the type
    choice and the optional "Fakturační adresa / Nakupuji na firmu" company box. */
 function simplifyRegistration(){
  if(!isReg())return;
  var retail=document.querySelector('#retail,input[name="customerGroupId"][value="1"]');
  if(retail&&!retail.checked){retail.checked=true;try{retail.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}}
  /* Inline display:none — the theme sets display:grid!important on these
     fieldsets, so a class alone loses the specificity war. */
  function hide(el){if(!el)return;el.classList.add('okla-auth-hide');el.style.setProperty('display','none','important');}
  hide(document.querySelector('fieldset.co-registration'));
  var fsets=document.querySelectorAll('#register-form fieldset,form.registration-form fieldset');
  [].slice.call(fsets).forEach(function(fs){
   var h=fs.querySelector('h2,h3,legend');
   if(h&&/fakturačn[íi] adresa/i.test(h.textContent)){
    hide(fs);
    var cb=fs.querySelector('input[type="checkbox"]');
    if(cb&&cb.checked){cb.checked=false;try{cb.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}}
   }
  });
 }

 /* Login: the card is centred in the whole viewport (CSS pads the bottom by
    the logo bar height) and, on phones, scaled up as a whole from its 330 px
    design so it spans the full screen width (capped for small tablets). */
 function layoutLogin(){
  if(!/(^|\s)in-login(\s|$)/.test(document.body.className))return;
  var root=document.documentElement,bar=document.querySelector('.okla-auth-top');
  root.style.setProperty('--okla-auth-top-h',(bar?bar.offsetHeight:0)+'px');
  var vw=root.clientWidth||window.innerWidth;
  var z=vw<768?Math.min(vw/330,1.35):1;
  root.style.setProperty('--okla-auth-zoom',String(Math.max(z,0.8)));
 }


 /* PC login: the left half is a white wall with columns of our products drifting up without end (photos taken
    from the live home page, each product once, cached for the visit); the right half holds the sign-in card
    with the registration offer under it. Phones keep the plain card. Motion stops for "reduce motion". */
 function loginWall(){
  if(!/(^|\s)in-login(\s|$)/.test(document.body.className))return;
  if(document.documentElement.classList.contains('okla-os-login-combo'))return;
  if(!matchMedia('(min-width:992px)').matches||document.querySelector('.okla-login-wall'))return;
  var wall=document.createElement('div');wall.className='okla-login-wall';wall.setAttribute('aria-hidden','true');
  document.body.appendChild(wall);document.documentElement.classList.add('okla-lw-on');
  [].forEach.call(document.querySelectorAll('main#content button,main#content .btn'),function(b){b.style.removeProperty('border-radius');b.style.removeProperty('-webkit-border-radius')});
  var h1=document.querySelector('main#content .content-inner h1');if(h1)h1.textContent='Vítejte zpět';
  if(!document.querySelector('.okla-lw-legal')){var lg=document.createElement('p');lg.className='okla-lw-legal';
   lg.innerHTML='Přihlášením souhlasíte s <a href="/obchodni-podminky/">obchodními podmínkami</a> a <a href="/podminky-ochrany-osobnich-udaju/">zásadami ochrany osobních údajů</a>.';
   document.body.appendChild(lg);}
  function build(items){
   if(!items||items.length<6)return;
   var cols=3,frag=document.createDocumentFragment();
   for(var c=0;c<cols;c++){
    var col=document.createElement('div');col.className='okla-lw-col okla-lw-col--'+c;
    var run=document.createElement('div');run.className='okla-lw-run';
    var mine=items.filter(function(_,i){return i%cols===c});
    if(mine.length<4)mine=mine.concat(items.slice(0,4-mine.length));
    [0,1].forEach(function(){mine.forEach(function(it){
     var a=document.createElement('a');a.className='okla-lw-tile';a.href=it.h;a.tabIndex=-1;
     var img=document.createElement('img');img.src=it.s;img.alt='';img.decoding='async';img.loading='eager';
     a.appendChild(img);run.appendChild(a);
    })});
    col.appendChild(run);frag.appendChild(col);
   }
   wall.appendChild(frag);requestAnimationFrame(function(){wall.classList.add('is-ready')});
  }
  try{var c=sessionStorage.getItem('oklaLoginWall');if(c){build(JSON.parse(c));return}}catch(e){}
  fetch('/',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(html){
   var doc=new DOMParser().parseFromString(html,'text/html'),seen={},items=[];
   [].slice.call(doc.querySelectorAll('.products .product')).forEach(function(p){
    var m=p.querySelector('[data-micro-product-id]'),id=m&&m.getAttribute('data-micro-product-id');
    var img=p.querySelector('a.image img'),a=p.querySelector('a.image');
    var s=img&&(img.getAttribute('data-src')||img.getAttribute('src')||'').trim();
    if(!id||seen[id]||!s||/^data:/.test(s)||!a)return;seen[id]=1;items.push({s:s,h:a.getAttribute('href')});
   });
   items=items.slice(0,28);
   try{sessionStorage.setItem('oklaLoginWall',JSON.stringify(items))}catch(e){}
   build(items);
  }).catch(function(){});
 }
 /* the registration offer under the sign-in card (the plain "Nová registrace" link goes) */
 function loginRegister(){
  if(!/(^|\s)in-login(\s|$)/.test(document.body.className))return;
  if(document.documentElement.classList.contains('okla-os-login-combo')||document.querySelector('.okla-login-reg'))return;
  var inner=document.querySelector('main#content .content-inner');if(!inner||!inner.querySelector('#formLogin'))return;
  var box=document.createElement('div');box.className='okla-login-reg';
  var h=document.createElement('p');h.className='okla-login-reg__title';h.textContent='Ještě nemáte účet?';
  var t=document.createElement('p');t.className='okla-login-reg__text';t.textContent='Registrace zabere minutu. Uvidíte stav objednávek, faktury a rychleji vyřídíte reklamaci.';
  var a=document.createElement('a');a.className='okla-login-reg__btn';a.href='/registrace/';a.rel='nofollow';a.textContent='Vytvořit účet';
  box.appendChild(h);box.appendChild(t);box.appendChild(a);inner.appendChild(box);
  document.documentElement.classList.add('okla-lr-on');
 }
 var logoDone=false;
 function run(){
  if(!isAuth())return;
  if(!logoDone)logoDone=logoBar();
  simplifyRegistration();
  layoutLogin();
  loginRegister();
  loginWall();
 }
 window.addEventListener('resize',function(){if(isAuth())layoutLogin();});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run,{once:true});
 [200,600,1400].forEach(function(t){setTimeout(run,t);});
 if(window.MutationObserver){
  var tries=0;
  var mo=new MutationObserver(function(){run();if(++tries>60)mo.disconnect();});
  mo.observe(document.documentElement,{childList:true,subtree:true});
 }
})();
