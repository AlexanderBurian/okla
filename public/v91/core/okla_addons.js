/* Okla – the add-ons ("Doporučujeme přidat k nákupu"): only real accessories of the product - things made for it or
   used up by it (the Flipper Zero's Wi-Fi devboard, the thermal printer's paper rolls), never other products of the
   same kind or anything else just to fill the row. A product without accessories offers nothing. Shared by the
   product page's add-on tiles (okla_cross_sell.js) and the cart's offers under each product (okla_cart_island.js).
   window.oklaAddons.pick(path, exclude, n) -> Promise of up to n accessories to offer with the product at path, leaving
   out the paths in exclude; only ones the shop has in stock that go straight to the cart (pid + priceId). null when
   there are none.
   Where they come from:
   - ACCESSORIES: the hand-made list (a product's address -> its accessories' addresses);
   - the shop's "Příslušenství" category: an accessory named after the product (e.g. "Flipper Zero …" for the Flipper
     Zero) is offered with it too, so a new microSD or case named so shows up without a change here. */
(function(){
 'use strict';
 if(window.oklaAddons)return;

 var ACCESSORIES={
  '/flipper-zero-kapesni-multitool-pro-elektroniku/':['/flipper-zero-wi-fi-devboard/'],
  '/x18-kapesni-termotiskarna-bila/':['/samolepici-termalni-papir-57-25-mm-5-roli/','/termalni-papir-pro-detske-fotoaparaty-57-25-mm-5-roli/']
 };
 /* the shop's accessories category (its listing's heading, as okla_live_catalog.js records it) */
 var ACC_CAT=/^p[řr][íi]slu[šs]enstv[íi]/i;

 function pathOf(u){try{return new URL(u,location.origin).pathname}catch(e){return ''}}
 function norm(p){p=pathOf(p)||p||'';if(p.charAt(p.length-1)!=='/')p+='/';return p}
 function lower(s){return String(s||'').toLowerCase().replace(/\s+/g,' ').trim()}
 /* the product's own name for matching: its first two words ("Flipper Zero", "X18 kapesní") */
 function key(name){var w=lower(name).replace(/[–—,(].*$/,'').split(' ').filter(Boolean);return w.length>=2?w.slice(0,2).join(' '):''}

 function current(at,exclude,n){
  n=n||3;
  var live=window.oklaLiveCatalog;
  if(!live||!live.ready)return Promise.resolve(null);
  return live.ready.then(function(){
   var cat=window.OKLA_V86_CATALOG||{},byPath={},me=null;
   Object.keys(cat).forEach(function(k){var p=cat[k];if(!p||!p.url)return;var u=norm(p.url);byPath[u]=p;if(u===at)me=p});
   var usable=function(p){return p&&p.live&&p.pid&&p.prc&&p.price&&p.available!==false};
   var out=[],seen={};seen[at]=1;(exclude||[]).forEach(function(u){seen[u]=1});
   function add(u){
    var p=byPath[u];if(out.length>=n||seen[u]||!usable(p))return;seen[u]=1;
    var note=String(p.shortDescription||'').replace(/\s+/g,' ').trim();if(note.length>60)note=note.slice(0,57).replace(/\s+\S*$/,'')+'…';
    out.push({pid:p.pid,prc:p.prc,name:p.name,note:note,price:p.price,href:u,img:p.image});
   }
   (ACCESSORIES[at]||[]).forEach(add);
   var k=me&&key(me.name);
   if(k)Object.keys(byPath).forEach(function(u){var p=byPath[u];if(p&&ACC_CAT.test(p.defaultCategory||'')&&lower(p.name).indexOf(k)===0)add(u)});
   return out.length?out:null;
  },function(){return null});
 }

 window.oklaAddons={
  pick:function(path,exclude,n){return current(norm(path),(exclude||[]).map(norm),n||3)}
 };
})();
