/* Okla – a call to action by the shop-on-a-phone picture in the footer (okla_footer_bb.js), right of the phone
   (okla_footer_phone_cta.css): "Potřebujete poradit?" - our assistant answers at once, evenings and weekends too -
   a button that opens the assistant (the chat in the corner, <okla-ai-chat>), and the support e-mail under it.
   No arrow. When the chat is not on the page, the button goes to the contact page.
   Also on PC: the footer's "Jazyk webu" moves to the first column on the left.
   Shown in Czech, Slovak, English or Hungarian like the rest of the web. */
(function(){
 'use strict';
 if(window.__oklaFooterPhoneCta)return;window.__oklaFooterPhoneCta=true;
 var TEXT={
  cs:{title:'Potřebujete poradit?',text:'Zeptejte se našeho asistenta – odpoví hned, i večer a o víkendu.',btn:'Zeptat se asistenta',or:'nebo napište na'},
  sk:{title:'Potrebujete poradiť?',text:'Opýtajte sa nášho asistenta – odpovie hneď, aj večer a cez víkend.',btn:'Opýtať sa asistenta',or:'alebo napíšte na'},
  en:{title:'Need advice?',text:'Ask our assistant – it answers right away, evenings and weekends too.',btn:'Ask the assistant',or:'or write to'},
  hu:{title:'Segítség kell?',text:'Kérdezze asszisztensünket – azonnal válaszol, este és hétvégén is.',btn:'Kérdezze az asszisztenst',or:'vagy írjon ide:'}
 };
 var MAIL='podpora@okla.cz';
 function words(){var l=(window.oklaLang&&window.oklaLang.current)||window.OKLA_LANG||document.documentElement.getAttribute('data-okla-lang')||'cs';return TEXT[l]||TEXT.cs}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 /* open the assistant: its own launcher button inside <okla-ai-chat> (open shadow root) */
 function openChat(){
  var host=document.querySelector('okla-ai-chat'),root=host&&host.shadowRoot,launch=root&&root.querySelector('.launcher'),panel=root&&root.querySelector('.panel');
  if(!launch)return false;
  if(!(panel&&panel.classList.contains('open')))launch.click();
  return true;
 }
 function build(){
  var phone=document.getElementById('okla-footer-phone'),content=document.getElementById('okla-footer-content');
  if(!phone||!content)return false;
  var old=document.getElementById('okla-fpc');if(old&&old.getAttribute('data-v')==='2')return true;if(old)old.remove();
  var w=words();
  var box=el('div');box.id='okla-fpc';box.setAttribute('data-v','2');box.setAttribute('data-okla-i18n-skip','');
  var btn=el('a','okla-fpc__btn',w.btn);btn.href='/kontakt/';
  btn.addEventListener('click',function(e){if(openChat())e.preventDefault()});
  var mail=el('p','okla-fpc__mail');mail.append(document.createTextNode(w.or+' '));var a=el('a',null,MAIL);a.href='mailto:'+MAIL;mail.appendChild(a);
  box.append(el('strong','okla-fpc__title',w.title),el('span','okla-fpc__text',w.text),btn,mail);
  phone.parentNode.insertBefore(box,phone.nextSibling);
  return true;
 }
 var tries=0;(function again(){if(build()||++tries>40)return;setTimeout(again,250)})();

 /* PC: "Jazyk webu" (heading + the language buttons, okla_i18n.js) under the first column ("Nakupování") on the left,
    where there is room above the newsletter; phones keep it where the footer puts it */
 var pc=window.matchMedia?matchMedia('(min-width:992px)'):{matches:true,addListener:function(){}},home=null,busy=false;
 function placeLang(){
  if(busy)return;
  var links=document.getElementById('okla-footer-links'),head=links&&links.querySelector('.okla-lang-head'),lang=head&&head.nextElementSibling;
  if(!head||!lang||!lang.classList.contains('okla-lang'))return;
  var first=links.querySelector(':scope>.okla-footer-col');
  if(!home&&head.parentNode!==first)home=head.parentNode;
  var target=pc.matches?first:home;
  if(!target||head.parentNode===target)return;
  busy=true;target.append(head,lang);head.classList.toggle('okla-lang-head--left',target===first);busy=false;
 }
 (function wait(n){var links=document.getElementById('okla-footer-links');
  if(!links||!links.querySelector('.okla-lang')){if(n<40)setTimeout(function(){wait(n+1)},250);return}
  placeLang();
  if(window.MutationObserver)new MutationObserver(function(){if(!busy)setTimeout(placeLang,0)}).observe(links,{childList:true,subtree:true});
  if(pc.addEventListener)pc.addEventListener('change',placeLang);else pc.addListener(placeLang);
 })(0);
})();
