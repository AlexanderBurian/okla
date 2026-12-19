/* Okla – homepage: the text about the shop (Shoptet's own welcome text, written in the admin) moves up, above Novinky, and gets a picture on the right: a hand holding a phone with the shop's mobile layout on its screen. */
(function(){
 'use strict';
 if(window.__oklaHomeWelcome)return;window.__oklaHomeWelcome=true;
 if(location.pathname!=='/'&&location.pathname!=='')return;
 var base=window.__oklaAssetBase||'';
 var tries=0;
 function run(){
  var card=document.querySelector('.okla-hp-welcome')||document.querySelector('.overall-wrapper>.welcome-wrapper .container>.welcome-wrapper');
  if(!card){if(++tries<60)setTimeout(run,250);return}
  card.classList.add('okla-hp-welcome');
  if(!card.querySelector('.okla-hp-welcome__phone')&&base){
   var img=document.createElement('img');
   img.className='okla-hp-welcome__phone';img.src=base+'v91/assets/okla-hand-phone.webp';
   img.alt='Okla.cz v mobilu';img.width=270;img.height=470;img.loading='lazy';img.decoding='async';
   card.appendChild(img);
  }
  var brands=document.getElementById('okla-news-v55')||document.getElementById('okla-brands-v1');
  if(!brands){if(++tries<60)setTimeout(run,250);return}
  if(card.nextElementSibling!==brands){
   var outer=card.closest('.overall-wrapper>.welcome-wrapper');
   /* okla_behavior.js removes every .welcome-wrapper inside #content (Shoptet's demo texts), so the card drops the class */
   card.classList.remove('welcome-wrapper','homepage-box');
   brands.parentNode.insertBefore(card,brands);
   if(outer&&!outer.querySelector('.welcome'))outer.remove();
  }
 }
 /* other homepage scripts move their sections in later (Flipper goes in right above Novinky), so the place is
    checked again for a while */
 var checks=0,iv=setInterval(function(){run();if(++checks>=30)clearInterval(iv)},500);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
