/* Okla – phones: the same room between the header and the first thing of the page on every page (GAP px). Every kind
   of page starts differently (breadcrumbs, the cart's steps, the search band, our own page tops) and each had its own
   distance - from 1 px (the text touching the header) to 42 px. Once, just before the page is shown (and again when the
   width changes), the distance to the first visible text, picture or box is measured and the page's content box is
   moved by the difference. Pages without the shop's header (sign-in, registration) keep their own top. */
(function(){
 'use strict';
 if(window.__oklaTopGap)return;window.__oklaTopGap=true;
 var GAP=16,PHONE=window.matchMedia('(max-width:767px)');
 /* the first visible text, picture, field or box below the header: [element, top] */
 function first(hdr,below){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:function(n){
   if(n.nodeType===1&&(n===hdr||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(n.tagName)))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
  var n,best=null,bt=Infinity,k=0,curtain=document.documentElement.classList.contains('okla-curtain');
  for(n=w.nextNode();n&&k<1500;n=w.nextNode()){
   k++;var el=n.nodeType===3?n.parentElement:n,r=null;
   if(!el||el.closest('.sr-only,[hidden]'))continue;
   if(n.nodeType===3){if(!n.textContent.trim())continue;var rg=document.createRange();rg.selectNodeContents(n);r=rg.getBoundingClientRect()}
   else if(/^(IMG|INPUT|BUTTON|SVG|SELECT|TEXTAREA)$/i.test(n.tagName))r=n.getBoundingClientRect();
   else{var c=getComputedStyle(n);if(c.position==='fixed'){continue}if((c.borderTopStyle!=='none'&&c.borderTopWidth!=='0px')||(c.backgroundColor!=='rgba(0, 0, 0, 0)'&&c.backgroundColor!=='rgb(255, 255, 255)'))r=n.getBoundingClientRect();else continue}
   if(!r||r.height<4||r.width<8)continue;
   /* (under the loader's curtain everything is visibility:hidden - only the element's own opacity counts then) */
   var cs=getComputedStyle(el);if((!curtain&&cs.visibility==='hidden')||cs.opacity==='0')continue;
   if(el.closest('#header,#footer,footer'))continue;
   if(r.top>=below-1&&r.top<bt){bt=r.top;best=el;if(r.top<below+GAP*4)break}
  }
  return best?[best,bt]:null;
 }
 var moved=null;
 function fix(){
  var hdr=document.getElementById('header');
  /* only at the top of the page: further down the first thing under the (pinned) header is mid-page */
  if(!hdr||(window.scrollY||0)>2)return;
  /* the homepage under the blue navbar: its banner touches the bar, no gap */
  if(!PHONE.matches||(document.body.classList.contains('type-index')&&document.documentElement.classList.contains('okla-bb-nav'))){if(moved){moved.style.removeProperty('margin-top');moved=null}return}
  var h=hdr.getBoundingClientRect();if(!h.height||h.bottom<=0)return;
  var f=first(hdr,h.bottom);if(!f)return;
  /* only the first thing right under the header is aligned, by a small step (never content further down, never
     more than 40 px either way) */
  if(f[1]-h.bottom>80)return;
  /* the order steps (cart, delivery and payment, details) start with more air above their steps row */
  var gap=document.body.classList.contains('ordering-process')?30:GAP;
  var delta=Math.round(gap-(f[1]-h.bottom));if(Math.abs(delta)<1||Math.abs(delta)>40)return;
  /* the block of the page that holds it: the ancestor sitting next to the header's own branch */
  var t=f[0];while(t.parentElement&&!t.parentElement.contains(hdr))t=t.parentElement;
  if(!t||t===document.body||t===document.documentElement||t.matches('#footer,footer'))return;
  var cur=parseFloat(getComputedStyle(t).marginTop)||0;
  t.style.setProperty('margin-top',(cur+delta)+'px','important');moved=t;
 }
 function soon(){try{fix()}catch(e){}}
 /* just before the page is shown (okla loader), else at once */
 var q=window.__oklaBeforeReveal;if(q&&q.push)q.push(soon);else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',soon,{once:true});else soon();
 /* content that arrives a little later at the top (the cart's steps, a page's own top) */
 setTimeout(soon,1200);
 /* the width is first read at the first resize (reading it while the page was being put together forced an early layout
    of the whole page) */
 var lastW=-1;addEventListener('resize',function(){var w=innerWidth;if(lastW<0){lastW=w;soon();return}if(w!==lastW){lastW=w;soon()}},{passive:true});
})();
