/* Okla.cz – product description clips: a <video class="os-video" data-src="..."> in the description starts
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

/* "Obsah balení": every item says how many pieces are in the box - "1×" is added where the description gives no
   count ("2x" is written as "2×"), and the count is set apart in bold. Items that already start with an amount
   ("5 rolí …") are left as they are. */
(function(){
 function qty(li){
  if(li.getAttribute('data-os-qty'))return;li.setAttribute('data-os-qty','1');
  var t=li.textContent.replace(/^\s+/,''),m=t.match(/^(\d+)\s*[x×]\s*/i);
  if(m){li.innerHTML=li.innerHTML.replace(/^\s*\d+\s*[x×]\s*/i,'');}
  else if(/^\d/.test(t))return;
  var b=document.createElement('b');b.className='os-qty';b.textContent=(m?m[1]:'1')+'×';
  li.insertBefore(b,li.firstChild);
 }
 function run(){var l=document.querySelectorAll('.os-box ul.os-chips > li');for(var i=0;i<l.length;i++)qty(l[i])}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
