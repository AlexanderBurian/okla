/* OKLA – two cards at the end of a category's listing (okla_cat_duo.css), in the manner of the big shops' campaign
   cards: on the left a white card (a question, its answer marked, "… to dokáže.", "Více informací" to the first
   product, two small lines about the warranty and returns; the category's two picked products stand on the right of
   it, one before the other) and on the right a photo card (a professional technology photo - a lab, a data centre, a
   chip - darkened towards the bottom; a slogan with marked words and "Prohlédnout vše" back up to the listing).
   The texts, the products and the photo are the category's own: a hidden section in its second description in Shoptet
   (data-okla-native="duo"); this script only moves it into the two cards and dresses it. The photos are free stock
   photos (Unsplash licence: free for commercial use, no credit needed), served by Unsplash's own image CDN in the size
   the card needs. Czech shop only. Kept in place when the shop draws the content anew. */
(function(){
 'use strict';
 if(window.__oklaCatDuo)return;window.__oklaCatDuo=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;

 var SHOP_IMG='https://cdn.myshoptet.com/usr/www.okla.cz/user/shop/orig/';
 /* Unsplash's image CDN: in the width asked for, in the browser's best format; the card crops it (object-fit) */
 function photo(id,w){return 'https://images.unsplash.com/'+id+'?auto=format&w='+w+'&q=70'}

 function lang(){var l=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)l=o}catch(e){}return l.slice(0,2)}
 function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 /* a product photo (a link of the native section): if the shop renamed the photo, the product page's own one */
 function prodImg(a,cls){
  a.className=cls;a.tabIndex=-1;
  var im=a.querySelector('img');if(!im)return a;
  a.setAttribute('aria-label',im.alt||'Produkt');im.alt='';im.decoding='async';
  im.onerror=function(){im.onerror=null;fetch(a.href,{credentials:'omit'}).then(function(r){return r.text()}).then(function(h){var m=h.match(/property="og:image" content="[^"]*\/user\/shop\/[a-z_]+\/([^"?]+)/);if(m)im.src=SHOP_IMG+m[1]}).catch(function(){})};
  if(im.complete&&!im.naturalWidth&&im.src)im.onerror();
  return a;
 }
 /* a button standing in its own paragraph comes out of it */
 function btn(box){[].slice.call(box.querySelectorAll('p>a.okla-duo__btn')).forEach(function(a){var p=a.parentNode;if(p.children.length===1)p.parentNode.replaceChild(a,p)});return box}
 function toTop(e){
  var to=document.querySelector('#content .category-header')||document.querySelector('#content #products');
  if(!to)return;e.preventDefault();
  window.scrollTo({top:to.getBoundingClientRect().top+window.pageYOffset-110,behavior:'smooth'});
 }

 /* the cards from the category's own section (its second description in Shoptet): the texts, the products, the photo */
 function make(src){
  var tx=src.querySelector('.okla-duo__tx'),picks=src.querySelector('.okla-duo__picks'),stx=src.querySelector('.okla-duo__stx');
  if(!tx||!picks||!stx)return null;
  var list=[].slice.call(picks.querySelectorAll('a[href]'));if(!list.length)return null;
  var sec=el('section','okla-duo');sec.id='okla-cat-duo';sec.setAttribute('aria-label','Doporučujeme');sec.setAttribute('data-okla-i18n-skip','');
  [].slice.call(src.querySelectorAll('mark')).forEach(function(m){m.className='okla-duo__mark'});
  /* the white card: the text, and the products standing one before the other */
  var w=el('div','okla-duo__card okla-duo__card--white');
  var group=el('div','okla-duo__group okla-duo__group--'+Math.min(2,list.length));
  if(list[1])group.appendChild(prodImg(list[1],'okla-duo__pic okla-duo__pic--back'));
  group.appendChild(prodImg(list[0],'okla-duo__pic okla-duo__pic--front'));
  w.append(btn(tx),group);
  /* the photo card */
  var ph=el('div','okla-duo__card okla-duo__card--photo');
  var id=src.getAttribute('data-okla-photo');
  var img=el('img','okla-duo__photo');img.alt='';img.decoding='async';img.loading='lazy';
  if(id){img.src=photo(id,960);img.srcset=photo(id,640)+' 640w,'+photo(id,960)+' 960w,'+photo(id,1400)+' 1400w'}
  img.sizes='(min-width:992px) 50vw, 100vw';img.style.objectPosition=src.getAttribute('data-okla-focus')||'50% 50%';
  var shade=el('div','okla-duo__shade');shade.setAttribute('aria-hidden','true');
  btn(stx);
  [].slice.call(stx.querySelectorAll('a.okla-duo__btn[href="#products"]')).forEach(function(a){a.addEventListener('click',toTop)});
  ph.append(img,shade,stx);
  sec.append(w,ph);
  /* the second description it came from goes too when nothing else is in it */
  var box=src.parentNode;box.removeChild(src);if(!box.children.length&&!box.textContent.trim())box.parentNode.removeChild(box);
  return sec;
 }
 /* after the paging under the listing */
 function place(sec){
  var ctl=document.querySelector('#content .category-content-wrapper>.listingControls')||document.querySelector('#content #products');
  if(!ctl)return false;
  if(ctl.nextElementSibling!==sec)ctl.parentNode.insertBefore(sec,ctl.nextSibling);
  return true;
 }
 var sec=null,busy=false;
 function keep(){
  var content=document.getElementById('content');
  if(content&&window.MutationObserver){var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;if(!sec.isConnected||!sec.previousElementSibling||!sec.previousElementSibling.matches('.listingControls,#products'))place(sec)})}).observe(content,{childList:true,subtree:true})}
 }
 function run(){
  if(busy)return;busy=true;
  /* the two cards are gone (the owner's wish, 2026-12-20): only the category's hidden texts for them are taken out
     of its second description, so they never show there */
  [].slice.call(document.querySelectorAll('#content [data-okla-native="duo"]')).forEach(function(n){var box=n.parentNode;n.remove();if(box&&box.matches&&box.matches('.category__secondDescription')&&!box.children.length&&!box.textContent.trim())box.remove()});
  if(busy)return;
  var src=document.querySelector('#content [data-okla-native="duo"]');if(!src||lang()!=='cs')return;
  sec=make(src);if(!sec)return;
  var n=0;(function tick(){if(place(sec)){keep();return}if(++n<50)setTimeout(tick,200)})();
 }
 /* after the page has loaded, so the listing's own photos come first */
 if(document.readyState==='complete')setTimeout(run,300);else window.addEventListener('load',function(){setTimeout(run,300)});
})();
