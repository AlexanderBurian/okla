/* OKLA – product description clips: a <video class="os-video" data-src="..."> in the description starts
   loading only when it comes near the screen, so the clips never slow the page down. */
(function(){
 function start(v){if(v.getAttribute('src'))return;v.src=v.getAttribute('data-src');v.muted=true;var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){})}
 function run(){
  var list=document.querySelectorAll('video.os-video[data-src]');if(!list.length)return;
  if(!('IntersectionObserver' in window)){for(var i=0;i<list.length;i++)start(list[i]);return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){start(e.target);io.unobserve(e.target)}})},{rootMargin:'400px 0px'});
  for(var j=0;j<list.length;j++)io.observe(list[j]);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
