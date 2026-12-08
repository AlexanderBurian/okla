/* OKLA – pictograms on one 24-unit grid, all vector (the solid ones as svg masks, never a scaled-down picture): rounded 1.8px strokes, generous negative space and currentColor.
   Shared by the PC category
   column's helpful links (okla_cat_facets.js) and the phone menu (okla_mobile_menu.js).
   window.oklaPicto(name, className) -> '<svg ...>' or '' for an unknown name. */
(function(){
 'use strict';
 var A={
  clipboard:'picto-clipboard.svg',truck:'picto-truck.svg',return:'picto-return.svg',shield:'picto-shield.svg',
  card:'picto-card.svg',chat:'picto-chat.svg',mail:'picto-mail.svg'
 };
 var P={
  "clipboard": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"4.5\" width=\"14\" height=\"16\" rx=\"2.5\"/><path d=\"M9 5V3.8c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3V5M9 10h6M9 14h6M9 18h3.5\"/></g>",
  "truck": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5.5h11v10H3zM14 9h3.8l3.2 3.6v2.9h-7zM5 18.5h.01M17.5 18.5h.01\"/><circle cx=\"5\" cy=\"18.5\" r=\"1.8\"/><circle cx=\"17.5\" cy=\"18.5\" r=\"1.8\"/></g>",
  "return": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 7H4v-4M4.5 7A8.5 8.5 0 1 1 3.7 16\"/><path d=\"m9 12 3-1.6 3 1.6v3.7l-3 1.7-3-1.7z\"/></g>",
  "shield": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.8 19 5.5v5.7c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V5.5z\"/><path d=\"m8.7 11.8 2.1 2.1 4.6-4.7\"/></g>",
  "card": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"2.5\"/><path d=\"M2.5 9.5h19M6 15h4\"/></g>",
  "chat": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20.5 11.5c0 4.5-3.8 8-8.5 8-1.4 0-2.7-.3-3.8-.8L3.5 21l1.4-4.3a7.6 7.6 0 0 1-1.4-4.4c0-4.4 3.8-7.8 8.5-7.8s8.5 3 8.5 7z\"/><path d=\"M8.2 12h.01M12 12h.01M15.8 12h.01\" stroke-width=\"2.5\"/></g>",
  "mail": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"5.5\" width=\"19\" height=\"13\" rx=\"2.5\"/><path d=\"m4.5 8 7.5 5.5L19.5 8\"/></g>",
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
