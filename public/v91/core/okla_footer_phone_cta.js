/* Okla – a call to action at the shop-on-a-phone picture in the footer (okla_footer_bb.js), with an arrow drawn to it
   (okla_footer_phone_cta.css):
   - PC: "Okla.cz i v mobilu" - a QR code of the shop to scan with the phone, the arrow curving into the phone's screen;
   - phones: "Mějte Okla.cz po ruce" - "Přidat na plochu" (the browser's own install offer where it has one, otherwise
     two short lines on how to do it on an iPhone / on Android), the arrow pointing down at the phone.
   Shown in Czech, Slovak, English or Hungarian like the rest of the web. */
(function(){
 'use strict';
 if(window.__oklaFooterPhoneCta)return;window.__oklaFooterPhoneCta=true;
 var QR='M0 0h7v1h-7zM10 0h1v1h-1zM13 0h2v1h-2zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h3v1h-3zM14 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM13 2h2v1h-2zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h4v1h-4zM15 3h2v1h-2zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h4v1h-4zM13 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h2v1h-2zM12 5h2v1h-2zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM8 7h3v1h-3zM13 7h2v1h-2zM1 8h1v1h-1zM3 8h4v1h-4zM8 8h1v1h-1zM10 8h2v1h-2zM15 8h4v1h-4zM20 8h2v1h-2zM23 8h1v1h-1zM2 9h1v1h-1zM4 9h2v1h-2zM7 9h4v1h-4zM13 9h3v1h-3zM17 9h1v1h-1zM19 9h5v1h-5zM4 10h1v1h-1zM6 10h2v1h-2zM9 10h3v1h-3zM13 10h1v1h-1zM15 10h1v1h-1zM18 10h2v1h-2zM21 10h1v1h-1zM24 10h1v1h-1zM0 11h6v1h-6zM7 11h1v1h-1zM10 11h1v1h-1zM14 11h1v1h-1zM19 11h1v1h-1zM21 11h4v1h-4zM2 12h1v1h-1zM6 12h2v1h-2zM9 12h2v1h-2zM13 12h2v1h-2zM16 12h1v1h-1zM18 12h1v1h-1zM24 12h1v1h-1zM0 13h2v1h-2zM3 13h3v1h-3zM7 13h1v1h-1zM9 13h4v1h-4zM14 13h4v1h-4zM20 13h1v1h-1zM23 13h1v1h-1zM0 14h2v1h-2zM4 14h1v1h-1zM6 14h4v1h-4zM12 14h2v1h-2zM15 14h1v1h-1zM17 14h2v1h-2zM20 14h5v1h-5zM0 15h1v1h-1zM2 15h2v1h-2zM7 15h3v1h-3zM12 15h1v1h-1zM14 15h4v1h-4zM19 15h1v1h-1zM21 15h2v1h-2zM24 15h1v1h-1zM0 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM11 16h2v1h-2zM16 16h5v1h-5zM22 16h2v1h-2zM8 17h1v1h-1zM11 17h2v1h-2zM14 17h1v1h-1zM16 17h1v1h-1zM20 17h1v1h-1zM22 17h2v1h-2zM0 18h7v1h-7zM9 18h1v1h-1zM12 18h1v1h-1zM14 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h1v1h-1zM13 19h1v1h-1zM15 19h2v1h-2zM20 19h1v1h-1zM24 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM8 20h1v1h-1zM11 20h10v1h-10zM23 20h2v1h-2zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM8 21h1v1h-1zM10 21h1v1h-1zM14 21h2v1h-2zM18 21h1v1h-1zM23 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM9 22h1v1h-1zM11 22h1v1h-1zM14 22h1v1h-1zM16 22h2v1h-2zM20 22h5v1h-5zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM10 23h1v1h-1zM14 23h1v1h-1zM19 23h2v1h-2zM22 23h3v1h-3zM0 24h7v1h-7zM9 24h4v1h-4zM14 24h1v1h-1zM16 24h2v1h-2zM21 24h1v1h-1zM24 24h1v1h-1z';
 var TEXT={
  cs:{pcTitle:'Okla.cz i v mobilu',pcText:'Naskenujte kód a nakupujte z telefonu.',mTitle:'Mějte Okla.cz po ruce',mText:'Přidejte si obchod na plochu telefonu a otevřete ho jedním klepnutím.',mBtn:'Přidat na plochu',ios:'Klepněte dole na Sdílet a zvolte Přidat na plochu.',android:'Otevřete nabídku prohlížeče ⋮ a zvolte Přidat na plochu.',qr:'QR kód obchodu Okla.cz'},
  sk:{pcTitle:'Okla.cz aj v mobile',pcText:'Naskenujte kód a nakupujte z telefónu.',mTitle:'Majte Okla.cz poruke',mText:'Pridajte si obchod na plochu telefónu a otvorte ho jedným ťuknutím.',mBtn:'Pridať na plochu',ios:'Ťuknite dole na Zdieľať a zvoľte Pridať na plochu.',android:'Otvorte ponuku prehliadača ⋮ a zvoľte Pridať na plochu.',qr:'QR kód obchodu Okla.cz'},
  en:{pcTitle:'Okla.cz on your phone',pcText:'Scan the code and shop from your phone.',mTitle:'Keep Okla.cz at hand',mText:'Add the shop to your home screen and open it with one tap.',mBtn:'Add to home screen',ios:'Tap Share at the bottom and choose Add to Home Screen.',android:'Open the browser menu ⋮ and choose Add to Home screen.',qr:'QR code of the Okla.cz shop'},
  hu:{pcTitle:'Okla.cz a mobilon is',pcText:'Olvassa be a kódot, és vásároljon telefonról.',mTitle:'Legyen kéznél az Okla.cz',mText:'Tegye ki a boltot a kezdőképernyőre, és egy érintéssel megnyithatja.',mBtn:'Hozzáadás a kezdőképernyőhöz',ios:'Koppintson lent a Megosztás gombra, és válassza a Főképernyőhöz adás lehetőséget.',android:'Nyissa meg a böngésző menüjét ⋮, és válassza a Hozzáadás a kezdőképernyőhöz lehetőséget.',qr:'Az Okla.cz bolt QR-kódja'}
 };
 function words(){var l=window.OKLA_LANG||document.documentElement.getAttribute('data-okla-lang')||'cs';return TEXT[l]||TEXT.cs}
 /* a hand-drawn arrow: one soft curve with an open head */
 function arrow(cls,d,head){return '<svg class="'+cls+'" viewBox="0 0 120 90" aria-hidden="true" focusable="false"><path d="'+d+'"/><path d="'+head+'"/></svg>'}
 var installEvent=null;
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();installEvent=e});
 function build(){
  var phone=document.getElementById('okla-footer-phone'),content=document.getElementById('okla-footer-content');
  if(!phone||!content)return false;
  if(document.getElementById('okla-fpc'))return true;
  var w=words();
  var box=document.createElement('div');box.id='okla-fpc';box.setAttribute('data-okla-i18n-skip','');
  box.innerHTML=
   /* PC */
   '<div class="okla-fpc__pc">'+
    '<svg class="okla-fpc__qr" viewBox="-2 -2 29 29" role="img" aria-label="'+w.qr+'"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><path d="'+QR+'"/></svg>'+
    '<div class="okla-fpc__txt"><strong>'+w.pcTitle+'</strong><span>'+w.pcText+'</span></div>'+
    arrow('okla-fpc__arrow okla-fpc__arrow--pc','M6 80 C 30 82, 70 70, 88 22','M74 30 L88 20 L93 37')+
   '</div>'+
   /* phones */
   '<div class="okla-fpc__m">'+
    '<strong>'+w.mTitle+'</strong><span>'+w.mText+'</span>'+
    '<button type="button" class="okla-fpc__btn">'+w.mBtn+'</button>'+
    '<p class="okla-fpc__tip" hidden></p>'+
    arrow('okla-fpc__arrow okla-fpc__arrow--m','M20 8 C 10 40, 40 70, 82 80','M66 70 L83 80 L68 88')+
   '</div>';
  phone.parentNode.insertBefore(box,phone);
  /* okla_footer_bb.js keeps the phone's place in its own --okla-fp-left; the box on PC stands by it */
  var copyLeft=function(){var v=phone.style.getPropertyValue('--okla-fp-left');if(v)box.style.setProperty('--okla-fp-left',v)};
  copyLeft();try{new MutationObserver(copyLeft).observe(phone,{attributes:true,attributeFilter:['style']})}catch(e){}
  var btn=box.querySelector('.okla-fpc__btn'),tip=box.querySelector('.okla-fpc__tip');
  btn.addEventListener('click',function(){
   if(installEvent){var ev=installEvent;installEvent=null;try{ev.prompt()}catch(e){}return}
   var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
   tip.textContent=ios?w.ios:w.android;tip.hidden=!tip.hidden;
  });
  return true;
 }
 var tries=0;(function again(){if(build()||++tries>40)return;setTimeout(again,250)})();
})();
