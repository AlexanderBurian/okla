/* Okla product page - Alza's drop-down picker, 1:1: a white card with a soft shadow - a picture or a pictogram, a small
   grey label, the chosen value in bold and the chevron on the right; opened, its options are rows inside the card - the
   name in bold with the price difference in grey after it, the stock under it in its colour, the chosen one pale blue in
   a navy frame. One picker for the product's variants (okla_variants.js) and for the products to add to the purchase
   (okla_cross_sell.js, several can be chosen). Esc or a click outside closes it; only one is open at a time. */
(function(){
 'use strict';
 if(window.oklaDropdown)return;
 var TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
 var CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5l7 7 7-7"/></svg>';
 var all=[],seq=0;
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 document.addEventListener('click',function(e){all.forEach(function(d){if(d.isOpen()&&d.el.isConnected&&!d.el.contains(e.target))d.close()})});
 document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;all.forEach(function(d){if(d.isOpen()){d.close();try{d.head.focus()}catch(x){}}})});
 /* o: {cls, label, value, icon (a node), multi, options:[{key, name, diff, line, lineCls, thumb (a node), href,
    disabled, selected, cls, note, data:{}}], onPick(option, element, event)} */
 window.oklaDropdown=function(o){
  var root=el('div','okla-dd'+(o.cls?' '+o.cls:''));
  var head=el('button','okla-dd__head');head.type='button';head.setAttribute('aria-expanded','false');
  var icon=el('span','okla-dd__icon'),text=el('span','okla-dd__text'),value=el('span','okla-dd__value',o.value||'');
  text.append(el('span','okla-dd__label',o.label||''),value);
  var chev=el('span','okla-dd__chev');chev.innerHTML=CHEV;
  head.append(icon,text,chev);
  var list=el('div','okla-dd__list');list.id='okla-dd-'+(++seq);list.hidden=true;list.setAttribute('role','listbox');
  if(o.multi)list.setAttribute('aria-multiselectable','true');
  head.setAttribute('aria-controls',list.id);
  root.append(head,list);
  var api={el:root,head:head,list:list,
   isOpen:function(){return !list.hidden},
   open:function(){all.forEach(function(d){if(d!==api&&d.isOpen())d.close()});list.hidden=false;root.classList.add('is-open');head.setAttribute('aria-expanded','true')},
   close:function(){list.hidden=true;root.classList.remove('is-open');head.setAttribute('aria-expanded','false')},
   setValue:function(t){if(value.textContent!==t)value.textContent=t},
   setIcon:function(node){icon.replaceChildren();if(node)icon.appendChild(node);icon.hidden=!node},
   options:function(){return [].slice.call(list.children)},
   mark:function(opt,on){opt.classList.toggle('is-selected',!!on);opt.setAttribute('aria-selected',on?'true':'false')}
  };
  head.addEventListener('click',function(){if(api.isOpen())api.close();else api.open()});
  (o.options||[]).forEach(function(op){
   var a=el(op.href?'a':'button','okla-dd__opt'+(op.cls?' '+op.cls:''));
   if(op.href)a.href=op.href;else a.type='button';
   a.setAttribute('role','option');a.dataset.key=op.key;
   if(op.data)Object.keys(op.data).forEach(function(k){a.setAttribute('data-'+k,op.data[k])});
   if(op.disabled){a.classList.add('is-disabled');a.setAttribute('aria-disabled','true')}
   api.mark(a,op.selected);
   if(op.thumb){var th=el('span','okla-dd__othumb');th.appendChild(op.thumb);a.appendChild(th)}
   var body=el('span','okla-dd__obody'),top=el('span','okla-dd__otop');
   top.appendChild(el('span','okla-dd__oname',op.name));
   if(op.diff)top.appendChild(el('span','okla-dd__odiff',op.diff));
   body.appendChild(top);
   if(op.line||op.note){
    var ln=el('span','okla-dd__oline');
    if(op.line)ln.appendChild(el('span','okla-dd__ostock'+(op.lineCls?' '+op.lineCls:''),op.line));
    if(op.note)ln.appendChild(el('span','okla-dd__onote',op.note));
    body.appendChild(ln);
   }
   a.appendChild(body);
   /* several can be chosen: a tick box on the right says which are */
   if(o.multi){var mk=el('span','okla-dd__omark');mk.innerHTML=TICK;a.appendChild(mk)}
   a.addEventListener('click',function(e){
    if(op.disabled){e.preventDefault();return}
    if(o.onPick)o.onPick(op,a,e);
    if(!o.multi&&!op.href)api.close();
   });
   list.appendChild(a);
  });
  api.setIcon(o.icon||null);
  all=all.filter(function(d){return d.el.isConnected});all.push(api);
  return api;
 };
})();
