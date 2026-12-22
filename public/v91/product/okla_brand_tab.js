/* OKLA – the product page's "Značka" tab. Shoptet fills it with the brand's description from the admin (Produkty ›
   Značky): the hero with the logo (.okla-bh), the text (.okla-bh-about) with its facts (dl.okla-bh-facts) and, for some
   brands, a hand-kept list of links. This shows that native content more compactly: the logo and name, the first
   paragraph, the facts, and the brand's other products as cards read from the live product index (so a new product of
   the brand shows up here by itself). No text of its own. */
(function(){
 'use strict';
 if(window.__oklaBrandTabV1)return;window.__oklaBrandTabV1=true;
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function price(n){return n==null||isNaN(n)?'':Math.round(n).toLocaleString('cs-CZ').replace(/ /g,' ')+' Kč'}
 function path(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 function own(brand){
  var cat=window.OKLA_V86_CATALOG||{},here=location.pathname,out=[],seen={};
  var m=[brand.toLowerCase().split(' ')[0]];
  Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.live||!p.url||!p.name)return;var n=p.name.toLowerCase();
   if(!m.some(function(x){return n.indexOf(x)===0}))return;var u=path(p.url);if(u===here||seen[u])return;seen[u]=1;out.push(p)});
  out.sort(function(a,b){return (b.available?1:0)-(a.available?1:0)||(b.price||0)-(a.price||0)});
  return out;
 }
 function card(p){
  return '<a class="okla-brand__card" href="'+esc(path(p.url))+'"><span class="okla-brand__pic">'+(p.image?'<img src="'+esc(p.image)+'" alt="" loading="lazy">':'')+'</span>'+
   '<span class="okla-brand__name">'+esc(p.name)+'</span><span class="okla-brand__row"><strong>'+price(p.price)+'</strong>'+(p.available===false?'<em class="is-out">Připravujeme</em>':'<em>Skladem</em>')+'</span></a>';
 }
 function oklaBrandUrl(b){var a=document.querySelector('a[href*="/znacka/"]');if(a){var m=(a.getAttribute('href')||'').match(/\/znacka\/[^/?#]+\//);if(m)return m[0]}return '/znacka/'+String(b).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'/'}
 function build(pane,brand){
  var burl=oklaBrandUrl(brand);
  var logo=pane.querySelector('.okla-bh__logo img');var logoSrc=logo?logo.getAttribute('src'):'';
  var adminP=pane.querySelector('.okla-bh-about p')||[].filter.call(pane.querySelectorAll('p'),function(x){return !x.closest('.okla-bh')})[0];
  var text=adminP?adminP.textContent.replace(/\s+/g,' ').trim():'';
  var facts=[].map.call(pane.querySelectorAll('.okla-bh-facts dt'),function(dt){var dd=dt.nextElementSibling;return [dt.textContent.trim(),dd&&dd.tagName==='DD'?dd.textContent.trim():'']}).filter(function(f){return f[0]&&f[1]});
  var adminLinks=[].slice.call(pane.querySelectorAll('li a[href]')).map(function(a){return {name:a.textContent.trim(),url:a.getAttribute('href')}});
  var h='<div class="okla-brand"><div class="okla-brand__head">'+
   (logoSrc?'<span class="okla-brand__logo"><img src="'+esc(logoSrc)+'" alt="'+esc(brand)+'"></span>':'<span class="okla-brand__logo okla-brand__logo--word">'+esc(brand)+'</span>')+
   '<div><span class="okla-brand__kicker">O značce</span><h2>'+esc(brand)+'</h2></div></div>'+
   '<div class="okla-brand__body"><p class="okla-brand__text">'+esc(text)+'</p>'+
   '<dl class="okla-brand__facts">'+facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd></div>'}).join('')+'<div class="okla-brand__count"><dt>V nabídce Okla.cz</dt><dd data-okla-brand-count>…</dd></div></dl></div>'+
   '<div class="okla-brand__more" hidden><h3>Další produkty '+esc(brand)+'</h3><div class="okla-brand__grid"></div>'+
   '<a class="okla-brand__all" href="'+burl+'">Vše od '+esc(brand)+'</a></div></div>';
  pane.innerHTML=h;
  var fill=function(){
   var list=own(brand),more=pane.querySelector('.okla-brand__more'),grid=pane.querySelector('.okla-brand__grid'),cnt=pane.querySelector('[data-okla-brand-count]');
   if(!list.length&&adminLinks.length){grid.innerHTML=adminLinks.filter(function(l){return path(l.url)!==location.pathname}).map(function(l){return '<a class="okla-brand__card okla-brand__card--text" href="'+esc(l.url)+'"><span class="okla-brand__name">'+esc(l.name)+'</span></a>'}).join('');
    more.hidden=!grid.children.length;if(cnt)cnt.textContent=adminLinks.length+' '+(adminLinks.length===1?'produkt':adminLinks.length<5?'produkty':'produktů');return}
   var n=list.length+1;if(cnt)cnt.textContent=n+' '+(n===1?'produkt':n<5?'produkty':'produktů');
   /* whole rows only: 4 or 8 cards on a computer (fewer than 4 stretch over the row), an even number on a phone */
   var phone=window.matchMedia&&matchMedia('(max-width:991px)').matches,k=list.length;
   if(phone){k=Math.min(k,6);if(k>1&&k%2)k--}else{k=k>=8?8:k>=4?4:k}
   grid.style.setProperty('--n',phone?2:Math.min(4,k));
   grid.innerHTML=list.slice(0,k).map(card).join('');more.hidden=!list.length;
  };
  fill();
  var live=window.oklaLiveCatalog;if(live&&live.ready)live.ready.then(fill,function(){});
  document.addEventListener('okla:catalog-updated',fill);
 }
 function run(){
  var pane=document.getElementById('manufacturerDescription');if(!pane||pane.getAttribute('data-okla-brand'))return !!pane;
  var nameEl=document.querySelector('[data-testid="tabBrand"] .tab-manufacturer-name, .tab-manufacturer-name');
  var brand=nameEl?nameEl.textContent.trim():'';if(!brand)return true;
  pane.setAttribute('data-okla-brand','1');
  try{build(pane,brand)}catch(e){}
  return true;
 }
 if(!run()){document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run)}
})();
