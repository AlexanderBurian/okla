/* OKLA – a category's advice band (okla_cat_band.css): under the category head (its subcategory tiles), above the
   listing, a band across the content - the question this category's shoppers ask, three short points about the shop's
   AI adviser and a button that opens it (the chat in the corner, <okla-ai-chat>; without it, the contact page).
   The question is the category's own where it is known, otherwise a general one. Kept in place when the shop draws
   the content anew (filters, sorting). */
(function(){
 'use strict';
 if(window.__oklaCatBand)return;window.__oklaCatBand=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 var TEXT={
  cs:{title:'Nevíte si rady s výběrem?',sub:'Zeptejte se našeho AI poradce. Zná parametry všech produktů v obchodě.',
      p:['Odpoví hned, i večer a o víkendu','Zná parametry všech produktů','Porovná modely podle vašich potřeb'],btn:'Zeptat se poradce'},
  sk:{title:'Neviete si rady s výberom?',sub:'Opýtajte sa nášho AI poradcu. Pozná parametre všetkých produktov v obchode.',
      p:['Odpovie hneď, aj večer a cez víkend','Pozná parametre všetkých produktov','Porovná modely podľa vašich potrieb'],btn:'Opýtať sa poradcu'},
  en:{title:'Not sure which one to choose?',sub:'Ask our AI adviser. It knows the specifications of every product in the shop.',
      p:['Answers at once, evenings and weekends too','Knows the specs of every product','Compares models for your needs'],btn:'Ask the adviser'},
  hu:{title:'Nem tudja, melyiket válassza?',sub:'Kérdezze AI tanácsadónkat. Ismeri a bolt összes termékének paramétereit.',
      p:['Azonnal válaszol, este és hétvégén is','Ismeri minden termék paramétereit','Összehasonlítja a modelleket az igényei szerint'],btn:'Kérdezze a tanácsadót'}
 };
 /* the category's own question (Czech shop only; the path of the top category, also on its subcategories) */
 var ASK=[
  ['/merici-technika-a-naradi/','Který měřák je ten pravý?'],
  ['/elektronicke-multitooly/','Který multitool se vám hodí?'],
  ['/endoskopy-a-inspekcni-kamery/','Jakou sondu a délku kabelu zvolit?'],
  ['/chytra-elektronika/','Co všechno zvládnou chytré brýle?'],
  ['/prakticke-vychytavky/','Hledáte pomocníka do auta nebo domácnosti?'],
  ['/designove-gadgety/','Hledáte dárek, který potěší?'],
  ['/projektory-a-obraz/','Bude to fungovat s vaší televizí?'],
  ['/prislusenstvi/','Hodí se to k vašemu zařízení?']
 ];
 var ICON=[
  /* a speech bubble with a clock */
  '<path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9l-4.5 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z"/><circle cx="12" cy="11.5" r="3.6"/><path d="M12 9.6v2l1.3.9"/>',
  /* a spec sheet */
  '<rect x="4.5" y="2.5" width="15" height="19" rx="2"/><path d="M8 7.5h8M8 11.5h8M8 15.5h5"/>',
  /* two things weighed against each other */
  '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 6.5a3.2 3.2 0 0 0 6 0z"/><path d="M19 7l-3 6.5a3.2 3.2 0 0 0 6 0z"/>'
 ];
 function lang(){var l=(window.oklaLang&&window.oklaLang.current)||window.OKLA_LANG||document.documentElement.getAttribute('data-okla-lang')||'cs';return TEXT[l]?l:'cs'}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 function inCategory(p){
  if(location.pathname.indexOf(p)===0)return true;
  return !!document.querySelector('.breadcrumbs a[href*="'+p+'"],#navigation-breadcrumbs a[href*="'+p+'"]');
 }
 /* open the assistant: its own launcher inside <okla-ai-chat> (open shadow root) */
 function openChat(){
  var host=document.querySelector('okla-ai-chat'),root=host&&host.shadowRoot,launch=root&&root.querySelector('.launcher'),panel=root&&root.querySelector('.panel');
  if(!launch)return false;
  if(!(panel&&panel.classList.contains('open')))launch.click();
  return true;
 }

 function make(){
  var l=lang(),w=TEXT[l],title=w.title;
  if(l==='cs')for(var i=0;i<ASK.length;i++)if(inCategory(ASK[i][0])){title=ASK[i][1];break}
  var sec=el('section','okla-catband');sec.id='okla-cat-band';sec.setAttribute('aria-label',w.title);sec.setAttribute('data-okla-i18n-skip','');
  var text=el('div','okla-catband__text');
  text.append(el('h2','okla-catband__title',title),el('p','okla-catband__sub',w.sub));
  var list=el('ul','okla-catband__points');
  w.p.forEach(function(t,i){
   var li=el('li','okla-catband__point');
   var ic=el('span','okla-catband__icon');ic.setAttribute('aria-hidden','true');
   ic.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ICON[i]+'</svg>';
   li.append(ic,el('span','okla-catband__label',t));list.appendChild(li);
  });
  var btn=el('a','okla-catband__btn',w.btn);btn.href='/kontakt/';
  /* the assistant loads a moment after the page: a click before that waits for it (up to 4 s), then the contact page */
  btn.addEventListener('click',function(e){
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
   e.preventDefault();if(openChat())return;
   var t0=Date.now();(function wait(){if(openChat())return;if(Date.now()-t0<4000)setTimeout(wait,150);else location.href=btn.href})();
  });
  sec.append(text,list,btn);
  return sec;
 }
 function place(sec){
  var top=document.querySelector('#content .category-top');if(!top)return false;
  if(top.nextSibling!==sec)top.parentNode.insertBefore(sec,top.nextSibling);
  return true;
 }
 function run(){
  if(document.getElementById('okla-cat-band'))return true;
  if(!document.querySelector('#content .category-top'))return false;
  var sec=make();place(sec);
  /* the shop now and then writes the whole content anew (jQuery .html() on #content): the band goes back under the
     new category head */
  var content=document.getElementById('content');
  if(content&&window.MutationObserver){
   var mo=new MutationObserver(function(){if(!sec.isConnected||!sec.previousSibling||!sec.previousSibling.classList||!sec.previousSibling.classList.contains('category-top'))place(sec)});
   mo.observe(content,{childList:true});if(content.parentNode)mo.observe(content.parentNode,{childList:true});
  }
  return true;
 }
 var n=0;(function tick(){if(run())return;if(++n<60)setTimeout(tick,150)})();
})();
