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
 var tries=0;(function tick(){run();if(++tries<25)setTimeout(tick,tries<10?200:800)})();
})();
