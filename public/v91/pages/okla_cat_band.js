/* OKLA – a category's advice band (okla_cat_band.css): under the category head (its subcategory tiles), above the
   listing, a band across the content - the question this category's shoppers ask, three short points about the shop's
   AI adviser and a button that opens it (the chat in the corner, <okla-ai-chat>; without it, the contact page).
   The question is the category's own where it is known, otherwise a general one. Kept in place when the shop draws
   the content anew (filters, sorting). */
(function(){
 'use strict';
 if(window.__oklaCatBand)return;window.__oklaCatBand=true;
 /* removed everywhere (the owner's wish, 2026-12) */
 return;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 var TEXT={
  cs:{title:'Nevíte si rady s výběrem?',sub:'Zeptejte se našeho AI poradce. Zná parametry všech produktů v obchodě.',
      p:['Odpoví hned, i večer a o víkendu','Zná parametry všech produktů','Porovná modely za vás'],btn:'Zeptat se poradce'},
  sk:{title:'Neviete si rady s výberom?',sub:'Opýtajte sa nášho AI poradcu. Pozná parametre všetkých produktov v obchode.',
      p:['Odpovie hneď, aj večer a cez víkend','Pozná parametre všetkých produktov','Porovná modely podľa vašich potrieb'],btn:'Opýtať sa poradcu'},
  en:{title:'Not sure which one to choose?',sub:'Ask our AI adviser. It knows the specifications of every product in the shop.',
      p:['Answers at once, evenings and weekends too','Knows the specs of every product','Compares models for your needs'],btn:'Ask the adviser'},
  hu:{title:'Nem tudja, melyiket válassza?',sub:'Kérdezze AI tanácsadónkat. Ismeri a bolt összes termékének paramétereit.',
      p:['Azonnal válaszol, este és hétvégén is','Ismeri minden termék paramétereit','Összehasonlítja a modelleket az igényei szerint'],btn:'Kérdezze a tanácsadót'}
 };
 /* the category's own question (Czech shop only; the path of the top category, also on its subcategories) */
 var ASK=[
  ['/merici-pristroje/','Který měřák je ten pravý?'],
  ['/vyvojove-desky/','Kterou desku zvolit pro váš projekt?'],
  ['/endoskopy/','Jakou sondu a kabel zvolit?'],
  ['/chytra-elektronika/','Co všechno zvládnou chytré brýle?'],
  ['/pocitacove-prislusenstvi/','Kolik portů a jaké připojení potřebujete?'],
  ['/designove-gadgety/','Hledáte dárek, který potěší?'],
  ['/autoelektronika/','Bude to fungovat ve vašem autě?'],
  ['/mikroskopy/','Jaké zvětšení opravdu potřebujete?'],
  ['/flipper-zero/','Co všechno Flipper Zero zvládne?']
 ];
 /* line pictograms on a 48 grid, white with a light fill; the badges are filled with the band's middle colour, so the
    lines under them do not show through */
 var ICON=[
  /* a speech bubble (answers at once) with a clock badge (evenings, weekends) */
  "<path d='M9 9h23a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5H20l-7.5 6.2V30H9a5 5 0 0 1-5-5V14a5 5 0 0 1 5-5z' fill='currentColor' fill-opacity='.13'/><circle cx='13.5' cy='19.5' r='1.7' fill='currentColor' stroke='none'/><circle cx='20.5' cy='19.5' r='1.7' fill='currentColor' stroke='none'/><circle cx='27.5' cy='19.5' r='1.7' fill='currentColor' stroke='none'/><circle cx='36' cy='34' r='8.2' fill='#3a2f8e' /><circle cx='36' cy='34' r='8.2' fill='currentColor' fill-opacity='.16'/><path d='M36 29.6V34l3 2'/>",
  /* a tester with its screen and readings, a magnifier (specifications) */
  "<rect x='9' y='4.5' width='21' height='34' rx='3.5' fill='currentColor' fill-opacity='.13'/><rect x='12.5' y='8.5' width='14' height='10' rx='1.5'/><path d='M15 15.5l2.5-3 2.5 2 3-3.5'/><path d='M13 23.5h13M13 27.5h9M13 31.5h11'/><circle cx='34' cy='32' r='6.8' fill='#3a2f8e'/><circle cx='34' cy='32' r='6.8' fill='currentColor' fill-opacity='.16'/><path d='M39 37l4.5 4.5'/>",
  /* two devices of different size, arrows between them and a tick (comparison) */
  "<rect x='4.5' y='15' width='15' height='24' rx='3' fill='currentColor' fill-opacity='.13'/><rect x='7.5' y='18.5' width='9' height='6.5' rx='1'/><path d='M8 29.5h8M8 33h5.5'/><rect x='28.5' y='9' width='15' height='30' rx='3' fill='currentColor' fill-opacity='.13'/><rect x='31.5' y='12.5' width='9' height='8' rx='1'/><path d='M32 25h8M32 28.5h5.5'/><path d='M21.5 21h5M24.5 18.5l2.5 2.5-2.5 2.5M26.5 30h-5M23.5 27.5L21 30l2.5 2.5'/><circle cx='40.5' cy='8.5' r='6' fill='#3a2f8e'/><circle cx='40.5' cy='8.5' r='6' fill='currentColor' fill-opacity='.18'/><path d='M37.8 8.6l1.9 1.9 3.6-3.7'/>"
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
   ic.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+ICON[i]+'</svg>';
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
 /* PC: the band reaches the content's right edge over its border, as the category banner above it does (the border's
    width changes with the page's zoom, so it is read, not written in the CSS) - exactly to the island's edge, never
    past it (okla_cat_band.css lifts it over the island's outline, so no light line is left at its end) */
 function edge(sec){
  var c=document.getElementById('content');
  if(!c||!window.matchMedia('(min-width:768px)').matches||sec.parentNode!==c){sec.style.removeProperty('margin-right');return}
  var cs=getComputedStyle(c);
  sec.style.setProperty('margin-right',(-(parseFloat(cs.paddingRight)||0)-(parseFloat(cs.borderRightWidth)||0))+'px','important');
 }
 /* the content's inner edges for the page's layers (okla_category.css: the grey under the category's head reaches them) */
 function bleed(){
  var c=document.getElementById('content');if(!c)return;
  var cs=getComputedStyle(c),pc=window.matchMedia('(min-width:768px)').matches;
  c.style.setProperty('--okla-bleed-l',(parseFloat(cs.paddingLeft)||0)+'px');
  c.style.setProperty('--okla-bleed-r',((parseFloat(cs.paddingRight)||0)+(pc?(parseFloat(cs.borderRightWidth)||0):0))+'px');
 }
 function place(sec){
  var top=document.querySelector('#content .category-top');if(!top)return false;
  if(top.nextSibling!==sec)top.parentNode.insertBefore(sec,top.nextSibling);
  edge(sec);bleed();
  return true;
 }
 function run(){
  if(document.getElementById('okla-cat-band'))return true;
  if(!document.querySelector('#content .category-top'))return false;
  var sec=make();place(sec);
  window.addEventListener('resize',function(){edge(sec);bleed()});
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
