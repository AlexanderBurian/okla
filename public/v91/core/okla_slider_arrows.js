/* OKLA – the arrows of every row of cards (PC and tablets): each arrow's centre stands on the row's edge, half over
   the first (last) card and half outside it. The edge is measured here - the left edge of the first card and the right
   edge of the last one in view, with the row at rest - and handed to okla_card.css as --okla-arrow-l / --okla-arrow-r
   on the box the arrows are placed in. Rows: the shared slider (.okla-slider-shell), the homepage bands (.olg-row),
   the homepage tiles (#okla-explore); the cart (checkout) keeps its own. */
(function(){
 if(window.__oklaSliderArrows)return;window.__oklaSliderArrows=1;
 var ROWS=[
  {row:'.okla-slider-shell',box:'.okla-slider-controls',clip:'.okla-slider-viewport',prev:'.okla-slider-prev'},
  {row:'.olg-row',box:null,clip:'.olg-track',prev:'.olg-arrow--prev'},
  {row:'#okla-explore .oke-tiles-wrap',box:null,clip:'.oke-tiles',prev:'.oke-arrow--prev'},
  {row:'#okla-news-v55 .okn-row',box:null,clip:'.okn-grid',prev:'.okn-arrow--prev'}
 ];
 function place(row,d){
  var prev=row.querySelector(d.prev);if(!prev)return;
  var cb=prev.offsetParent;if(!cb||!prev.offsetWidth)return;
  var clip=row.querySelector(d.clip)||row;
  var c=clip.getBoundingClientRect(),cs=getComputedStyle(clip),z=cb.getBoundingClientRect();
  if(!c.width||!z.width)return;
  /* the cards' edges at rest: the clipping box's content edges */
  var l=c.left+parseFloat(cs.borderLeftWidth||0)+parseFloat(cs.paddingLeft||0),r=c.right-parseFloat(cs.borderRightWidth||0)-parseFloat(cs.paddingRight||0);
  /* the page zoom (--okla-dz on <html>): rects are zoomed, offsets inside cb are not */
  var k=cb.offsetWidth?z.width/cb.offsetWidth:1;
  var L=Math.round((l-z.left)/k*10)/10+'px',R=Math.round((z.right-r)/k*10)/10+'px';
  if(cb.style.getPropertyValue('--okla-arrow-l')!==L)cb.style.setProperty('--okla-arrow-l',L);
  if(cb.style.getPropertyValue('--okla-arrow-r')!==R)cb.style.setProperty('--okla-arrow-r',R);
 }
 var queued=0;
 function all(){queued=0;if(!matchMedia('(min-width:768px)').matches)return;
  ROWS.forEach(function(d){[].forEach.call(document.querySelectorAll(d.row),function(row){try{place(row,d)}catch(e){}})});
 }
 function soon(){if(!queued){queued=1;requestAnimationFrame(all)}}
 addEventListener('resize',soon,{passive:true});addEventListener('load',soon);
 if(window.ResizeObserver){var ro=new ResizeObserver(soon);ro.observe(document.documentElement)}
 new MutationObserver(function(m){for(var i=0;i<m.length;i++)if(m[i].addedNodes.length){soon();return}}).observe(document.documentElement,{childList:true,subtree:true});
 soon();
})();
