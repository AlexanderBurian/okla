/* "Nakupujte podle kategorie" over the homepage's category circles (in the page's language) */
(function(){
 'use strict';
 var T={cs:'Nakupujte podle kategorie',sk:'Nakupujte podľa kategórie',en:'Shop by category',hu:'Vásároljon kategóriák szerint'};
 function lang(){var l=(document.documentElement.getAttribute('data-okla-lang')||document.documentElement.lang||'cs').slice(0,2).toLowerCase();return T[l]?l:'cs'}
 function run(){
  var nav=document.getElementById('okla-cat-circles');if(!nav)return;
  var h=nav.querySelector(':scope>.okla-cc-title');
  if(!h){h=document.createElement('h2');h.className='okla-cc-title';nav.insertBefore(h,nav.firstChild)}
  var t=T[lang()];if(h.textContent!==t)h.textContent=t;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run,{once:true});
 [500,1500,4000].forEach(function(t){setTimeout(run,t)});
})();
