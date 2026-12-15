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

 /* Login (/login/), PC and phone alike, after the reference: the Okla logo on top, one narrow column in the middle
    ("Přihlásit se", a line with the registration link, one card, "Další možnosti přihlášení"), the legal line at the
    bottom. The card holds the way the visitor signed in last time on this device ("Naposledy použito"): a social
    provider as one blue "Pokračovat přes …" button, or the e-mail with just the password to type; with nothing
    remembered it holds the e-mail form. Everything else waits under "Další možnosti přihlášení".
    Shoptet's own form is moved into the column as it is (action, CSRF token, honeypot, validation, password
    toggle); the social buttons are okla_login_social.js's. */
 var LAST='oklaLastLogin';
 function lastGet(){try{var v=JSON.parse(localStorage.getItem(LAST)||'null');return v&&v.m?v:null}catch(e){return null}}
 function lastSet(v){try{localStorage.setItem(LAST,JSON.stringify(v))}catch(e){}}
 function mk(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function loginPage(){
  if(!/(^|\s)in-login(\s|$)/.test(document.body.className))return;
  var root=document.documentElement;
  if(root.classList.contains('okla-os-login-combo'))return;
  var form=document.getElementById('formLogin'),main=document.querySelector('main#content');
  if(!form||!main)return;
  var li=document.querySelector('.okla-li');
  if(!li){
   li=mk('div','okla-li');
   li.appendChild(mk('h1','okla-li__h','Přihlásit se'));
   var sub=mk('p','okla-li__sub','Přihlaste se, nebo si ');
   var reg=mk('a',null,'vytvořte účet');reg.href='/registrace/';reg.rel='nofollow';
   sub.appendChild(reg);sub.appendChild(document.createTextNode('.'));li.appendChild(sub);
   var card=mk('div','okla-li__card');li.appendChild(card);
   var more=mk('button','okla-li__more','Další možnosti přihlášení');more.type='button';more.setAttribute('aria-expanded','false');
   var opts=mk('div','okla-li__opts');opts.id='okla-li-opts';opts.hidden=true;more.setAttribute('aria-controls',opts.id);
   more.addEventListener('click',function(){var o=opts.hidden;opts.hidden=!o;more.setAttribute('aria-expanded',String(o));if(o)more.hidden=true});
   li.appendChild(more);li.appendChild(opts);
   main.parentNode.insertBefore(li,main.nextSibling);
   var lg=mk('p','okla-li__legal');
   lg.innerHTML='Přihlášením souhlasíte s <a href="/obchodni-podminky/">obchodními podmínkami</a> a <a href="/podminky-ochrany-osobnich-udaju/">zásadami ochrany osobních údajů</a>.';
   (document.querySelector('.overall-wrapper')||document.body).appendChild(lg);
   /* remember the way in: the e-mail on submit, the provider on its button */
   form.addEventListener('submit',function(){var em=form.querySelector('input[name="email"]');if(em&&em.value.trim())lastSet({m:'email',e:em.value.trim()})});
   li.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="/action/Social/login/"]');if(!a)return;var m=(a.getAttribute('href').match(/provider=([A-Za-z]+)/)||[])[1];if(m)lastSet({m:m})});
   /* the e-mail form: no "Nová registrace" (it is in the line above), Zapomenuté heslo under the password */
   var alt=form.querySelector('.alternative-links');
   if(alt)[].forEach.call(alt.querySelectorAll('a[href*="/registrace/"]'),function(x){x.remove()});
   var last=lastGet(),emailGroup=form.querySelector('#loginEmail')&&form.querySelector('#loginEmail').closest('.form-group');
   if(last&&last.m==='email'&&last.e&&emailGroup){
    card.classList.add('okla-li__card--last');card.appendChild(mk('span','okla-li__tag','Naposledy použito'));
    var who=mk('div','okla-li__who');who.appendChild(mk('span','okla-li__av',last.e.charAt(0).toUpperCase()));who.appendChild(mk('b',null,last.e));
    card.appendChild(who);
    form.querySelector('#loginEmail').value=last.e;emailGroup.classList.add('okla-li__hidden');
    card.appendChild(form);
    var other=mk('button','okla-li__opt okla-li__opt--plain','Přihlásit se jiným e-mailem');other.type='button';
    other.addEventListener('click',function(){
     emailGroup.classList.remove('okla-li__hidden');form.querySelector('#loginEmail').value='';who.remove();
     card.classList.remove('okla-li__card--last');var t=card.querySelector('.okla-li__tag');if(t)t.remove();other.remove();
     form.querySelector('#loginEmail').focus();
    });
    opts.appendChild(other);
   }else if(!(last&&last.m!=='email')){card.appendChild(form)}
   li.__last=last;
   main.classList.add('okla-li__hidden');
   root.classList.add('okla-li-on');
  }
  /* the social buttons (built by okla_login_social.js inside the form) move under "Další možnosti"; the one used
     last becomes the card */
  var wrap=document.querySelector('.okla-login-social-wrap');
  var opts2=li.querySelector('.okla-li__opts'),card2=li.querySelector('.okla-li__card');
  if(wrap&&wrap.parentNode!==opts2){
   var lst=li.__last;
   if(lst&&lst.m!=='email'){
    var btn=wrap.querySelector('.okla-social-'+lst.m.toLowerCase());
    if(btn){
     card2.classList.add('okla-li__card--last');card2.appendChild(mk('span','okla-li__tag','Naposledy použito'));
     var w2=mk('div','okla-li__who'),av=mk('span','okla-li__av okla-li__av--brand');
     var ic=btn.querySelector('svg');if(ic)av.appendChild(ic.cloneNode(true));
     w2.appendChild(av);w2.appendChild(mk('b',null,lst.m));card2.appendChild(w2);
     var go=mk('a','okla-li__go','Pokračovat přes '+lst.m);go.href=btn.getAttribute('href');go.rel='nofollow';card2.appendChild(go);
     btn.remove();
     /* the e-mail form goes under "Další možnosti" too */
     opts2.appendChild(form);
    }else if(!form.parentNode.closest('.okla-li')){card2.appendChild(form)}
   }
   opts2.insertBefore(wrap,opts2.firstChild);
  }
  /* a remembered provider that this page no longer offers: the e-mail form in the card */
  if(!form.closest('.okla-li')&&li.__last&&li.__last.m!=='email'&&!wrap)setTimeout(function(){if(!form.closest('.okla-li'))card2.appendChild(form)},2000);
 }
 var logoDone=false;
 function run(){
  if(!isAuth())return;
  if(!logoDone)logoDone=logoBar();
  simplifyRegistration();
  loginPage();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run,{once:true});
 [200,600,1400].forEach(function(t){setTimeout(run,t);});
 if(window.MutationObserver){
  var tries=0;
  var mo=new MutationObserver(function(){run();if(++tries>60)mo.disconnect();});
  mo.observe(document.documentElement,{childList:true,subtree:true});
 }
})();
