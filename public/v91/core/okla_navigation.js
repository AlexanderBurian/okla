/* Okla V91: DOM-only breadcrumb enhancer; visual rules in standalone CSS. */
(function(){'use strict';
 /* Use a version-specific guard.  Older navigation helpers can still be
    present in Shoptet's cached page and must not prevent this repair pass. */
 if(window.__oklaBreadcrumbV91)return;window.__oklaBreadcrumbV91=true;
 
 function makeBullet(){
  var n=document.createElement('span');n.className='navigation-bullet ok91-generated-bullet ok91-normalized-bullet';n.setAttribute('aria-hidden','true');
  var span=document.createElement('span');span.className='ok91-chevron';span.textContent='>';n.appendChild(span);return n;
 }
 function normalizeBullet(bullet){
  if(!bullet)return;
  bullet.classList.add('ok91-normalized-bullet');
  bullet.setAttribute('aria-hidden','true');
  var children=[].slice.call(bullet.children);
  var chevron=children.length===1&&children[0].classList.contains('ok91-chevron')?children[0]:null;
  if(chevron&&chevron.textContent==='>')return;
  bullet.textContent='';
  chevron=document.createElement('span');chevron.className='ok91-chevron';chevron.textContent='>';bullet.appendChild(chevron);
 }
 function ensureBullets(nav){
  var items=[].slice.call(nav.querySelectorAll('[itemprop="itemListElement"]'));
  if(items.length<2)return;
  /* Shoptet puts the separator at the end of the preceding breadcrumb item.
     Preserve that native node; removing it breaks the account-page grid. */
  items.slice(0,-1).forEach(function(item){
   var bullet=[].slice.call(item.children).find(function(child){return child.classList&&child.classList.contains('navigation-bullet')});
   if(!bullet){bullet=makeBullet();item.appendChild(bullet)}
   normalizeBullet(bullet);
  });
 }
 function enhance(nav){
  ensureBullets(nav);
  if(!nav.__oklaBulletObserver){
   var queued=false;nav.__oklaBulletObserver=new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;ensureBullets(nav)})});
   nav.__oklaBulletObserver.observe(nav,{childList:true,subtree:true});
  }
 }
 function run(){document.querySelectorAll('.breadcrumbs').forEach(enhance)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run,{once:true});
 setTimeout(run,250);setTimeout(run,900);setTimeout(run,1800);
 if(window.MutationObserver){
  var queued=false;
  new MutationObserver(function(records){
   if(queued||!records.some(function(record){return Array.from(record.addedNodes).some(function(node){return node.nodeType===1&&((node.matches&&node.matches('.breadcrumbs'))||(node.querySelector&&node.querySelector('.breadcrumbs')))})}))return;
   queued=true;requestAnimationFrame(function(){queued=false;run()});
  }).observe(document.documentElement,{childList:true,subtree:true});
 }
})();
