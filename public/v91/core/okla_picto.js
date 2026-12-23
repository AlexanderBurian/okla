/* OKLA – shared pictograms: one image per meaning; the delivery vehicle is a generated transparent PNG.
   The unified set (v91/img/icons/okla-ikony, 2026-12-21) is ONE file per meaning, drawn as a mask in the text colour, so
   the size and the colour come from the place (CSS) and a meaning never gets a second drawing. Shared by the product's
   benefits and review summary (okla_detail.js), its buy box (okla_detail_layout.js), the PC category column's helpful
   links (okla_cat_facets.js) and the phone menu (okla_mobile_menu.js); the contact page's quick links use the same
   files from okla_contact.css. The old names (truck, return, shield, mail) point at the same files.
   window.oklaPicto(name, className) -> '<span ...>' / '<svg ...>' or '' for an unknown name. */
(function(){
 'use strict';
 var A={
  'hodnoceni-palec':'okla-ikony/hodnoceni-palec.svg','recenze-komentar':'okla-ikony/recenze-komentar.svg',
  'datum-kalendar':'okla-ikony/datum-kalendar.svg','zaruka-stit':'okla-ikony/zaruka-stit.svg',
  'doprava-auto':'okla-ikony/doprava-auto-generated.png','vraceni-sipky':'okla-ikony/vraceni-sipky.svg',
  'kontakt-obalka':'okla-ikony/kontakt-obalka.svg','napoveda-otaznik':'okla-ikony/napoveda-otaznik.svg',
  'objednavka-balik':'okla-ikony/objednavka-balik.svg','podminky-dokument':'okla-ikony/podminky-dokument.svg',
  truck:'okla-ikony/doprava-auto-generated.png',return:'okla-ikony/vraceni-sipky.svg',shield:'okla-ikony/zaruka-stit.svg',
  mail:'okla-ikony/kontakt-obalka.svg',
  clipboard:'picto-clipboard.svg',card:'picto-card.svg',chat:'picto-chat.svg'
 };
 var P={
  "tools": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m14.5 5.5 4-2-2 4 2 2 4-2-2 4a5 5 0 0 1-6.7 6.6L7 21l-4-4 3-6.8a5 5 0 0 1 6.5-6.7z\"/><path d=\"m5.5 16.5 2 2\"/></g>",
  "person": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4.5 21c.7-4.1 3.4-6.2 7.5-6.2s6.8 2.1 7.5 6.2\"/></g>",
  "star": "<path d=\"m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
};
 var base=window.__oklaAssetBase||'';
 if(!document.getElementById('okla-generated-picto-style')){
  var style=document.createElement('style');style.id='okla-generated-picto-style';
  style.textContent='.okla-picto--generated{display:inline-block;flex:none;width:1em;height:1em;background:currentColor;-webkit-mask:var(--okla-picto-image) center/contain no-repeat;mask:var(--okla-picto-image) center/contain no-repeat}';
  (document.head||document.documentElement).appendChild(style);
 }
 window.OKLA_PICTO=P;
 window.oklaPicto=function(n,cls){
  if(A[n])return '<span class="okla-picto okla-picto--generated '+(cls||'')+'" aria-hidden="true" style="--okla-picto-image:url(&quot;'+base+'v91/img/icons/'+A[n]+'&quot;)"></span>';
  return P[n]?'<svg class="okla-picto '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+P[n]+'</svg>':'';
 };
})();
