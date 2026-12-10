/* Okla – one short line about every category and subcategory (cs / sk / en / hu), shown in the header's category panel
   (okla_catbar.js): under each subcategory's name and beside the category's name. (Not on the category page's tiles.)
   window.oklaCatText(href) gives the line for the current language, or '' for a category without one (a new category
   simply shows its name until a line is added here). */
(function () {
  'use strict';
  if (window.oklaCatText) return;
  var T = {
    /* top categories */
    '/vyvojove-desky-a-moduly/': ['ESP32 desky, kapesní počítače a LoRa moduly', 'Dosky ESP32, vreckové počítače a moduly LoRa', 'ESP32 boards, pocket computers and LoRa modules', 'ESP32 lapok, zsebszámítógépek és LoRa modulok'],
    '/chytra-elektronika/': ['Chytré brýle s hovory, hudbou a překladem', 'Inteligentné okuliare s hovormi, hudbou a prekladom', 'Smart glasses with calls, music and translation', 'Okosszemüveg hívással, zenével és fordítással'],
    '/merici-pristroje/': ['Multimetry, vlhkoměry, teploměry a další měřidla', 'Multimetre, vlhkomery, teplomery a ďalšie meradlá', 'Multimeters, moisture meters, thermometers and more', 'Multiméterek, nedvességmérők, hőmérők és más mérők'],
    '/endoskopy-a-inspekcni-kamery/': ['Kamery do potrubí, motoru i dutin ve zdi', 'Kamery do potrubia, motora aj dutín v stene', 'Cameras for pipes, engines and wall cavities', 'Kamerák csövekbe, motorba és falüregekbe'],
    '/pocitacove-prislusenstvi/': ['USB huby, termotiskárny a HDMI adaptéry', 'USB huby, termotlačiarne a HDMI adaptéry', 'USB hubs, thermal printers and HDMI adapters', 'USB hubok, hőnyomtatók és HDMI adapterek'],
    '/designove-gadgety/': ['Pixelové displeje a hodiny na stůl', 'Pixelové displeje a hodiny na stôl', 'Pixel displays and desk clocks', 'Pixelkijelzők és asztali órák'],
    '/autoelektronika/': ['Bezdrátové CarPlay a OBD2 diagnostika auta', 'Bezdrôtové CarPlay a OBD2 diagnostika auta', 'Wireless CarPlay and OBD2 car diagnostics', 'Vezeték nélküli CarPlay és OBD2 autódiagnosztika'],
    '/flipper-zero-a-prislusenstvi/': ['Flipper Zero, sady a originální příslušenství', 'Flipper Zero, sady a originálne príslušenstvo', 'Flipper Zero, bundles and original accessories', 'Flipper Zero, csomagok és eredeti kiegészítők'],
    /* Vývojové desky a moduly */
    '/kapesni-pocitace-a-multitooly/': ['T-Deck, Cardputer, T-Embed a Flipper Zero', 'T-Deck, Cardputer, T-Embed a Flipper Zero', 'T-Deck, Cardputer, T-Embed and Flipper Zero', 'T-Deck, Cardputer, T-Embed és Flipper Zero'],
    '/vyvojove-desky-esp32/': ['Desky s displejem, startovací sady a dongly', 'Dosky s displejom, štartovacie sady a dongly', 'Boards with displays, starter kits and dongles', 'Kijelzős lapok, kezdőkészletek és donglek'],
    '/lora-a-radiove-moduly/': ['LoRa, Wi-Fi a Zigbee pro vlastní projekty', 'LoRa, Wi-Fi a Zigbee pre vlastné projekty', 'LoRa, Wi-Fi and Zigbee for your own projects', 'LoRa, Wi-Fi és Zigbee saját projektekhez'],
    /* Chytrá elektronika */
    '/chytre-bryle/': ['Hovory, hudba a překlad přímo v brýlích', 'Hovory, hudba a preklad priamo v okuliaroch', 'Calls, music and translation right in your glasses', 'Hívás, zene és fordítás a szemüvegben'],
    /* Měřicí přístroje */
    '/multimetry-a-elektricka-mereni/': ['Testery součástek, USB a elektrických veličin', 'Testery súčiastok, USB a elektrických veličín', 'Testers for components, USB and electrical values', 'Alkatrész-, USB- és villamosérték-mérők'],
    '/dalkomery-luxmetry-a-hlukomery/': ['Laserové dálkoměry, luxmetry a hlukoměry', 'Laserové diaľkomery, luxmetre a hlukomery', 'Laser distance meters, lux and sound meters', 'Lézeres távolságmérők, luxmérők és zajmérők'],
    '/infracervene-teplomery/': ['Bezkontaktní infračervené teploměry', 'Bezkontaktné infračervené teplomery', 'Non-contact infrared thermometers', 'Érintés nélküli infravörös hőmérők'],
    '/tloustkomery-a-posuvna-meritka/': ['Tloušťkoměry laku, posuvná měřítka a další', 'Hrúbkomery laku, posuvné meradlá a ďalšie', 'Paint thickness gauges, calipers and more', 'Lakkvastagság-mérők, tolómérők és mások'],
    '/vlhkomery/': ['Vlhkoměry dřeva, zdiva a stavebních materiálů', 'Vlhkomery dreva, muriva a stavebných materiálov', 'Moisture meters for wood, walls and building materials', 'Nedvességmérők fához, falhoz és építőanyagokhoz'],
    '/mereni-kvality-vody/': ['pH metry a testery kvality vody', 'pH metre a testery kvality vody', 'pH meters and water quality testers', 'pH-mérők és vízminőség-mérők'],
    '/anemometry/': ['Anemometry pro rychlost a průtok vzduchu', 'Anemometre pre rýchlosť a prietok vzduchu', 'Anemometers for air speed and flow', 'Anemométerek légsebességhez és légáramláshoz'],
    '/mikroskopy/': ['Digitální mikroskopy s displejem i k počítači', 'Digitálne mikroskopy s displejom aj k počítaču', 'Digital microscopes with a screen or for a PC', 'Digitális mikroszkópok kijelzővel vagy géphez'],
    /* Endoskopy */
    '/endoskopy-s-displejem/': ['Samostatné kamery s vlastní obrazovkou', 'Samostatné kamery s vlastnou obrazovkou', 'Standalone cameras with their own screen', 'Önálló kamerák saját kijelzővel'],
    '/wi-fi-a-usb-endoskopy/': ['Kamery k telefonu, tabletu nebo počítači', 'Kamery k telefónu, tabletu alebo počítaču', 'Cameras for your phone, tablet or computer', 'Kamerák telefonhoz, táblagéphez vagy géphez'],
    /* Počítačové příslušenství */
    '/termotiskarny-a-termopapir/': ['Kapesní termotiskárny na štítky a poznámky', 'Vreckové termotlačiarne na štítky a poznámky', 'Pocket thermal printers for labels and notes', 'Zseb-hőnyomtatók címkékhez és jegyzetekhez'],
    '/usb-huby-a-adaptery/': ['USB huby, čtečky karet a síťové adaptéry', 'USB huby, čítačky kariet a sieťové adaptéry', 'USB hubs, card readers and network adapters', 'USB hubok, kártyaolvasók és hálózati adapterek'],
    '/auto-diagnostika/': ['OBD2 diagnostika auta přímo v telefonu', 'OBD2 diagnostika auta priamo v telefóne', 'OBD2 car diagnostics right on your phone', 'OBD2 autódiagnosztika a telefonon'],
    /* Designové gadgety */
    '/pixelove-displeje-a-hodiny/': ['Pixelové hodiny a animace na pracovní stůl', 'Pixelové hodiny a animácie na pracovný stôl', 'Pixel clocks and animations for your desk', 'Pixelórák és animációk az asztalra'],
    /* Projektory a obraz */
    '/bezdratovy-prenos-obrazu/': ['Zrcadlení z mobilu a počítače na televizi', 'Zrkadlenie z mobilu a počítača na televízor', 'Mirroring from phone and computer to the TV', 'Tükrözés telefonról és gépről a tévére'],
    /* Příslušenství */
    '/spotrebni-material/': ['Termopapíry do tiskáren a fotoaparátů', 'Termopapiere do tlačiarní a fotoaparátov', 'Thermal paper for printers and instant cameras', 'Hőpapír nyomtatókhoz és fényképezőgépekhez'],
    '/moduly-a-adaptery/': ['Rozšiřující desky a adaptéry k zařízením', 'Rozširujúce dosky a adaptéry k zariadeniam', 'Add-on boards and adapters for your gear', 'Bővítőlapok és adapterek az eszközökhöz'],
    '/baterie-a-napajeni/': ['Baterie a napájení pro vaše zařízení', 'Batérie a napájanie pre vaše zariadenia', 'Batteries and power for your devices', 'Akkuk és tápellátás az eszközeihez']
  };
  var LANGS = ['cs', 'sk', 'en', 'hu'];
  function path(href) { try { return new URL(href, location.origin).pathname.replace(/\/?$/, '/'); } catch (e) { return String(href || ''); } }
  /* a category name saved in capitals in Shoptet ("PŘÍSLUŠENSTVÍ") shows as "Příslušenství" wherever category names
     stand: the left column, the breadcrumbs, the phone menus, the subcategory tiles */
  /* Shoptet stores this one category in capitals and can render it in several
     independent navigations.  Normalise the exact word in every visible text
     node, including category pills added after the initial page load. */
  function fixCaps(root) {
    root=root||document.body;if(!root)return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentNode&&n.parentNode.nodeName;
      return /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
    }}),n;
    while((n=w.nextNode()))if(n.nodeValue.indexOf('PŘÍSLUŠENSTVÍ')>=0)n.nodeValue=n.nodeValue.replace(/PŘÍSLUŠENSTVÍ/g,'Příslušenství');
  }
  /* the whole page once when it is in place, afterwards only what was added (the old way walked every text of the page
     again after each change - also during scrolling, when sliders and pictures keep changing the page) */
  var queued = false, pending = [];
  function flush() {
    queued = false;
    var list = pending; pending = [];
    list.forEach(function (n) {
      if (!n.isConnected) return;
      if (n.nodeType === 3) { if (n.nodeValue.indexOf('PŘÍSLUŠENSTVÍ') >= 0) n.nodeValue = n.nodeValue.replace(/PŘÍSLUŠENSTVÍ/g, 'Příslušenství'); }
      else if (n.nodeType === 1 && (n.textContent || '').indexOf('PŘÍSLUŠENSTVÍ') >= 0) fixCaps(n);
    });
  }
  function soon(node) { pending.push(node || document.body); if (!queued) { queued = true; requestAnimationFrame(flush); } }
  function all() { soon(document.body); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all, {once: true}); else all();
  window.addEventListener('load', all);
  if (window.MutationObserver) new MutationObserver(function (r) {
    for (var i = 0; i < r.length; i++) {
      if (r[i].type === 'characterData') soon(r[i].target);
      else for (var k = 0; k < r[i].addedNodes.length; k++) soon(r[i].addedNodes[k]);
    }
  }).observe(document.documentElement, {childList: true, characterData: true, subtree: true});

  window.oklaCatText = function (href) {
    var row = T[path(href)];
    if (!row) return '';
    var l = (window.oklaLang && window.oklaLang.current) || document.documentElement.getAttribute('data-okla-lang') || 'cs';
    var i = LANGS.indexOf(l);
    return row[i < 0 ? 0 : i] || row[0];
  };
})();
