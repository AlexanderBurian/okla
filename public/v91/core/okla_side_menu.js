/* OKLA – the left category menu's open category: each subcategory with a small photo in front of it, like the
   category's own tiles (the same pictures: window.oklaSubcats.images from okla_subcats.js, a product that stands for
   the subcategory, never the same one twice). Without the helper or a photo the row stays as it is. */
(function(){
 'use strict';
 if(window.__oklaSideMenu)return;window.__oklaSideMenu=true;
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return String(u||'')}}
 function run(){
  var api=window.oklaSubcats;if(!api||!api.images)return false;
  var done=false;
  document.querySelectorAll('#categories .categories.expanded').forEach(function(cat){
   var top=cat.querySelector(':scope>.topic>a[href]'),ul=cat.querySelector(':scope>ul');
   if(!top||!ul||ul.dataset.oklaSideImg)return;ul.dataset.oklaSideImg='1';done=true;
   var subs=[],links={};
   ul.querySelectorAll(':scope>li>a[href]').forEach(function(a){
    var h=path(a.getAttribute('href'));links[h]=a;subs.push({href:h,label:(a.textContent||'').replace(/\s+/g,' ').trim()});
    if(!a.querySelector('.okla-side-sub__img')){var s=document.createElement('span');s.className='okla-side-sub__img';s.setAttribute('aria-hidden','true');a.insertBefore(s,a.firstChild)}
    a.classList.add('okla-side-sub');
   });
   if(!subs.length)return;
   ul.classList.add('okla-side-subs');
   api.images(path(top.getAttribute('href')),subs).then(function(map){
    Object.keys(links).forEach(function(h){
     var holder=links[h].querySelector('.okla-side-sub__img');if(!holder)return;
     if(!map[h]){holder.classList.add('is-empty');return}
     var img=document.createElement('img');img.alt='';img.decoding='async';img.src=map[h];holder.appendChild(img);
    });
   });
  });
  return done;
 }
 /* the chevron opens and closes a category in place (owner, 2026-12-21): a button beside the category's link, so the
    link still leads to the category. A category whose subcategories the page did not list gets them from the
    shop's own header menu (#navigation .menu-item-<id>). */
 var LBL={cs:'Podkategorie',sk:'Podkategórie',en:'Subcategories',hu:'Alkategóriák',ro:'Subcategorii'};
 function toggles(){
  document.querySelectorAll('aside.sidebar-left #categories>.categories.expandable').forEach(function(cat){
   var topic=cat.querySelector(':scope>.topic');if(!topic||topic.querySelector(':scope>.okla-side-toggle'))return;
   var b=document.createElement('button');b.type='button';b.className='okla-side-toggle';
   b.setAttribute('aria-label',LBL[(document.documentElement.lang||'cs').slice(0,2)]||LBL.cs);
   b.setAttribute('aria-expanded',cat.classList.contains('expanded')?'true':'false');
   topic.appendChild(b);
  });
 }
 function subList(cat){
  var ul=cat.querySelector(':scope>ul');if(ul)return ul;
  var src=document.querySelector('#navigation .menu-item-'+cat.id.replace('cat-','')+'>ul.menu-level-2');if(!src)return null;
  ul=document.createElement('ul');
  src.querySelectorAll(':scope>li').forEach(function(li){
   var a=li.querySelector(':scope>div>a[href]')||li.querySelector('a[href]:not(.menu-image)');if(!a)return;
   var item=document.createElement('li'),link=document.createElement('a');
   link.href=a.getAttribute('href');link.textContent=(a.textContent||'').replace(/\s+/g,' ').trim();
   if(path(link.href)===location.pathname)item.className='active';
   item.appendChild(link);ul.appendChild(item);
  });
  if(!ul.children.length)return null;
  cat.appendChild(ul);return ul;
 }
 document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.okla-side-toggle');if(!b)return;
  e.preventDefault();e.stopPropagation();
  var cat=b.closest('.categories'),ul=cat&&subList(cat);if(!ul)return;
  var open=!cat.classList.contains('expanded');
  cat.classList.toggle('expanded',open);ul.classList.toggle('expanded',open);b.setAttribute('aria-expanded',open?'true':'false');
  if(open)run();
 },true);
 var tries=0;(function tick(){run();toggles();if(++tries<25)setTimeout(tick,tries<10?200:800)})();
})();
