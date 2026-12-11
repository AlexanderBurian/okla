/* Okla category pages - a short definition of the category under its title and a longer "about" block under the
   products (SEO and orientation). Czech only (the other languages show none). A description written in Shoptet for
   the category (.category-perex) wins: then no intro is added here. The texts describe the kinds of products the
   category holds, never prices, stock or delivery. */
(function(){
 'use strict';
 if(window.__oklaCategorySeoV1)return;window.__oklaCategorySeoV1=true;
 var T={
  '/vyvojove-desky/':{
   intro:'Elektronické multitooly jsou kapesní zařízení a vývojové desky pro práci s digitálními protokoly, rádiovými signály a vlastními projekty – od Flipperu Zero po desky ESP32 s displejem. Hodí se pro kutily, vývojáře, studenty i technické nadšence, kteří chtějí zkoumat elektroniku kolem sebe nebo stavět vlastní zařízení. Vyberte si hotový multitool připravený k použití, nebo programovatelnou desku pro vlastní firmware.',
   title:'Co jsou elektronické multitooly',
   about:['Elektronický multitool spojuje v jednom zařízení několik nástrojů, které by jinak vyžadovaly samostatné přístroje: čtení a emulaci NFC a RFID, infračervený ovladač, práci se Sub-GHz rádiem nebo s piny GPIO. Typickým zástupcem je Flipper Zero, který je připravený k použití hned po vybalení.',
    'Druhou skupinu tvoří programovatelné desky a kapesní počítače s čipem ESP32 – LILYGO, M5Stack, Waveshare nebo výukové sady LAFVIN. Mají Wi-Fi a Bluetooth, často vlastní displej, klávesnici či otočný ovladač a hodí se pro vlastní firmware, IoT projekty a výuku programování v Arduino IDE nebo MicroPythonu.']
  },
  '/multitooly/':{
   intro:'Kapesní platformy jsou hotová přenosná zařízení s vlastním displejem, baterií a ovládáním, která zvládnou víc úloh najednou bez nutnosti programování. Patří sem například Flipper Zero pro práci s NFC, RFID a rádiovými signály nebo osciloskopický multimetr pro měření v terénu.',
   title:'Kapesní platformy',
   about:['Do této skupiny patří zařízení, která nosíte v kapse a používáte rovnou: Flipper Zero pro práci s NFC, RFID, infračerveným přenosem a Sub-GHz signály, nebo osciloskopický multimetr, který spojuje měření napětí a proudu se zobrazením průběhu signálu.',
    'Oproti vývojovým deskám mají kapesní platformy vlastní baterii, obal a ovládání, takže jsou vhodné pro diagnostiku v terénu, servis i experimenty bez stavění vlastního hardwaru.']
  },
  '/esp32/':{
   intro:'Vývojové desky s čipem ESP32 jsou základ pro vlastní elektroniku, IoT projekty a výuku programování – s Wi-Fi, Bluetooth a často i s displejem, klávesnicí nebo otočným ovladačem. Programujete je v Arduino IDE, ESP-IDF nebo MicroPythonu a najdete tu desky pro začátečníky i hotové kapesní počítače pro pokročilé.',
   title:'ESP32 a vývojové desky',
   about:['ESP32 je oblíbený mikrokontrolér s Wi-Fi a Bluetooth, který programujete v Arduino IDE, ESP-IDF nebo MicroPythonu. Desky LILYGO, M5Stack a Waveshare k němu přidávají barevné AMOLED displeje, klávesnici, otočný ovladač nebo VGA výstup, takže z nich rychle postavíte ovladač, měřák, hodiny či kapesní počítač.',
    'Pro začátečníky jsou určené výukové sady jako LAFVIN ESP32-S3 Super Starter Kit s nepájivým polem, senzory a součástkami; zkušení vývojáři ocení hotové kapesní platformy typu T-Deck nebo Cardputer pro vlastní firmware.']
  },
  '/lora-moduly/':{
   intro:'Rádiové a IoT moduly propojují elektroniku bezdrátově a rozšiřují vlastní projekty o komunikaci na krátkou i delší vzdálenost. Připojují se k vývojovým deskám, jako je ESP32, a slouží k přenosu dat ze senzorů, k dálkovému ovládání nebo k zapojení zařízení do chytré domácnosti.',
   title:'Rádiové a IoT moduly',
   about:['IoT moduly slouží k bezdrátovému přenosu dat mezi zařízeními a k připojení senzorů, spínačů nebo vlastních desek do sítě. Podle použití se liší frekvencí, dosahem a spotřebou – od Wi-Fi a Bluetooth pro domácnost po Sub-GHz rádio pro větší vzdálenosti.',
    'Moduly se obvykle připojují k vývojovým deskám, jako je ESP32, přes piny GPIO, sběrnici SPI nebo UART a programují se ve stejném prostředí jako samotná deska.']
  },
  '/chytra-elektronika/':{
   intro:'Chytrá elektronika usnadňuje každodenní komunikaci, práci i zábavu – překladová sluchátka a brýle, AI diktafon s přepisem nebo kapesní herní konzole. Zařízení se většinou spojují s telefonem přes Bluetooth, mají vlastní baterii a jsou dost malá na to, abyste je nosili stále s sebou.',
   title:'Chytrá elektronika do kapsy',
   about:['V kategorii najdete zařízení, která využívají umělou inteligenci a bezdrátové připojení k telefonu: překladová Bluetooth sluchátka a chytré brýle pomáhají na cestách v cizím jazyce, AI diktafon nahraje schůzku a převede ji na text.',
    'Pro volný čas je tu kapesní retro herní konzole. Společné mají kompaktní rozměry, vlastní baterii a jednoduché ovládání, takže je nosíte stále s sebou.']
  },
  '/chytre-bryle/':{
   intro:'Chytré brýle spojují brýlovou obrubu s reproduktory, mikrofonem a připojením k telefonu – pro hovory, hudbu a překlad bez sluchátek v uších. Zvuk slyšíte z nožiček brýlí a přitom vnímáte okolí, některé modely mají i kameru nebo podporu překladu přes aplikaci.',
   title:'Chytré brýle',
   about:['Chytré brýle se k telefonu připojují přes Bluetooth. Zvuk vychází z malých reproduktorů v nožičkách, takže slyšíte hudbu i okolí zároveň, a vestavěný mikrofon slouží k hovorům a hlasovým pokynům.',
    'Některé modely umí s aplikací v telefonu překládat rozhovor nebo mají kameru pro fotografie z pohledu nositele. Při výběru sledujte výdrž baterie, typ skel a funkce, které skutečně využijete.']
  },
  '/merici-pristroje/':{
   intro:'Měřicí technika a nářadí pro dílnu, stavbu i domácnost – multimetry, vlhkoměry, hlukoměry, anemometry, teploměry, dálkoměry a další přístroje. Pomohou vám zkontrolovat elektroinstalaci, vlhkost zdiva, úniky tepla nebo rozměry místnosti a najít problém dřív, než se zvětší. Nabízíme přístroje značek ANENG, Benetech, HABOTEST, Wintact a TASI.',
   title:'Měřicí technika pro dílnu i domácnost',
   about:['Správně zvolený měřicí přístroj ušetří čas a odhalí problém dřív, než se zvětší. Multimetr a LCR pinzeta poslouží u elektroniky, vlhkoměr při kontrole dřeva a zdiva, IR teploměr a termokamera při hledání úniků tepla, laserový dálkoměr při zaměřování místností.',
    'Nabízíme přístroje značek ANENG, Benetech, HABOTEST, Wintact a TASI. Při výběru porovnejte rozsah a přesnost měření, typ sondy a způsob zobrazení – pro občasné domácí použití stačí jednodušší model, pro řemeslo se vyplatí přístroj s funkcí HOLD, podsvícením a vyšší přesností.']
  },
  '/multimetry/':{
   intro:'Přístroje pro elektrická měření – digitální multimetry a LCR pinzety pro kontrolu napětí, proudu, odporu i drobných součástek. Využijete je při opravách elektroniky, kontrole baterií a zdrojů i při stavbě vlastních obvodů.',
   title:'Elektrická měření',
   about:['Digitální multimetr je základní nástroj každého elektrikáře i kutila: měří stejnosměrné i střídavé napětí, proud, odpor, spojitost obvodu a často i kapacitu nebo frekvenci. Modely s funkcí True RMS měří správně i nesinusové průběhy.',
    'LCR měřicí pinzeta usnadní práci s SMD součástkami – stačí se dotknout a přístroj sám rozpozná, zda jde o rezistor, kondenzátor nebo cívku, a zobrazí hodnotu.']
  },
  '/dalkomery/':{
   intro:'Laserové dálkoměry, luxmetry a hlukoměry pro rychlé měření vzdálenosti, intenzity osvětlení a hladiny hluku. Hodí se při rekonstrukci a plánování interiéru, při kontrole osvětlení pracoviště i při měření hluku v bytě nebo v provozu.',
   title:'Měření vzdálenosti, světla a zvuku',
   about:['Laserový dálkoměr změří vzdálenost na desítky metrů jedním stisknutím a umí dopočítat plochu či objem místnosti. Luxmetr ukáže, zda je pracoviště nebo učebna dostatečně osvětlená, a hlukoměr změří hladinu hluku v decibelech.',
    'Tyto přístroje využijete při rekonstrukci, plánování interiéru i při kontrole pracovního prostředí. Pro venkovní použití se hodí dálkoměr se zeleným laserem, který je na světle lépe vidět.']
  },
  '/infracervene-teplomery/':{
   intro:'Bezkontaktní teploměry a termokamery pro měření teploty povrchů na dálku – od kontroly topení po hledání úniků tepla. Teplotu změříte během okamžiku a bez dotyku, i u horkých nebo těžko přístupných míst.',
   title:'Teplota a termokamery',
   about:['Infračervený teploměr změří teplotu povrchu během okamžiku a bez dotyku – hodí se pro kontrolu radiátorů, motorů, elektroinstalace nebo potravin. Termokamera zobrazí rozložení teploty na celé ploše, takže snadno najdete tepelné mosty a vlhká místa.',
    'Při výběru sledujte rozsah teplot, rozlišení snímače a nastavitelnou emisivitu, která zpřesní měření na různých materiálech.']
  },
  '/tloustkomery/':{
   intro:'Dílenské nářadí a přístroje pro servis a kontrolu – například tloušťkoměr laku pro posouzení karoserie. Pomohou při údržbě, opravách i při kontrole ojetého auta před koupí.',
   title:'Dílenské nářadí',
   about:['Tloušťkoměr laku změří vrstvu barvy na kovové karoserii a odhalí přelakované nebo tmelené díly. Je proto užitečný při koupi ojetého auta i v autoservisu.',
    'Do dílny se hodí přístroje, které jsou odolné, rychle ukáží výsledek a dají se nosit s sebou.']
  },
  '/vlhkomery/':{
   intro:'Vlhkoměry dřeva a stavebních materiálů, testery kvality vody a pH metry pro stavbu, dílnu, zahradu i akvárium. Zjistíte, zda je dřevo dost suché, kde se ve zdi drží vlhkost nebo jakou kvalitu a kyselost má voda.',
   title:'Vlhkost a kvalita vody',
   about:['Vlhkoměr změří obsah vody ve dřevě, zdivu nebo omítce – poznáte, zda je palivové dřevo suché, zda lze stěnu malovat nebo kde se ve zdi drží vlhkost. Modely s externí sondou dosáhnou i do hloubky materiálu.',
    'Tester kvality vody ukáže hodnoty TDS, vodivost, salinitu a teplotu, pH metr kyselost vody v bazénu, akváriu nebo na zahradě. Pro přesné výsledky je dobré přístroj občas kalibrovat.']
  },
  '/anemometry/':{
   intro:'Digitální anemometry pro měření rychlosti a průtoku vzduchu – u větrání, klimatizace, rekuperace i venku. Většina modelů měří zároveň teplotu vzduchu a modely s oddělenou sondou dosáhnou i do potrubí.',
   title:'Proudění vzduchu',
   about:['Anemometr měří rychlost proudění vzduchu pomocí vrtulky, modely s výpočtem průtoku ukážou i množství vzduchu, které projde potrubím nebo vyústkou. Využijete jej při seřizování rekuperace, klimatizace a ventilátorů.',
    'Anemometr s oddělenou sondou dosáhne i do míst, kam se s celým přístrojem nevejdete; většina modelů měří současně teplotu vzduchu.']
  },
  '/mikroskopy/':{
   intro:'Digitální mikroskopy s displejem nebo připojením k počítači pro kontrolu pájení, drobných detailů a výuku. Obraz můžete vyfotit nebo nahrát, takže se hodí pro opravy elektroniky, sběratelství i školní pokusy.',
   title:'Digitální mikroskopy',
   about:['Digitální mikroskop zvětší drobné detaily a obraz zobrazí na vlastním displeji nebo v počítači, kde jej můžete vyfotit či nahrát. Hodí se pro kontrolu pájených spojů, opravy elektroniky, sběratelství i do školy.',
    'Při výběru sledujte rozsah zvětšení, osvětlení LED a způsob zobrazení – model s displejem je samostatný, USB mikroskop využije obrazovku počítače.']
  },
  '/endoskopy/':{
   intro:'Endoskopy a inspekční kamery pro pohled do míst bez přístupu – do potrubí, motoru, stěny nebo dutin. Kamera s LED přisvícením na ohebném kabelu ukáže, co se skrývá uvnitř, bez nutnosti cokoli rozebírat. Vybírat můžete z modelů s vlastním displejem i z modelů, které obraz posílají do telefonu.',
   title:'Endoskopy a inspekční kamery',
   about:['Inspekční kamera na ohebném kabelu ukáže, co se skrývá v odpadu, v motoru, za sádrokartonem nebo ve ventilaci, bez nutnosti cokoli rozebírat. Kamera má na konci LED přisvícení, takže vidí i ve tmě.',
    'Nabízíme endoskopy s vlastním displejem, které jsou ihned připravené k použití, i modely připojitelné k telefonu přes Wi-Fi nebo USB. Při výběru sledujte průměr sondy, délku kabelu a případně druhý boční objektiv pro pohled do stran.']
  },
  '/endoskopy-s-displejem/':{
   intro:'Endoskopy s vlastním displejem fungují samostatně, bez telefonu – zapnete a hned vidíte obraz. Jsou praktické pro řemeslníky, instalatéry a autoservisy, kde je potřeba rychle nahlédnout do potrubí, motoru nebo stěny.',
   title:'Endoskopy s displejem',
   about:['Endoskop s displejem má obrazovku přímo v rukojeti, takže nezávisí na telefonu ani aplikaci. Hodí se pro řemeslníky, autoservisy a všude tam, kde je potřeba rychle nahlédnout do potrubí, motoru nebo stěny.',
    'Některé modely mají dva objektivy – přední a boční – takže uvidíte i na stěny potrubí.']
  },
  '/wifi-endoskopy/':{
   intro:'Wi-Fi a USB endoskopy přenášejí obraz do telefonu, tabletu nebo počítače – jsou kompaktní a snadno přenosné. Obraz z kamery můžete rovnou uložit nebo poslat a tenká sonda se vejde i do úzkých otvorů.',
   title:'Wi-Fi a USB endoskopy',
   about:['Tyto endoskopy nemají vlastní displej, obraz zobrazí v aplikaci v telefonu nebo v počítači. Díky tomu jsou lehké a skladné a obraz můžete rovnou uložit nebo poslat.',
    'Wi-Fi model se k telefonu připojí bezdrátově přes aplikaci, USB model se zapojí kabelem. Tenká sonda se hodí do úzkých otvorů a odpadů.']
  },
  '/pocitacove-prislusenstvi/':{
   intro:'Praktické vychytávky, které usnadní běžné úkoly doma, v kanceláři i na cestách – od kapesní tiskárny po bezdrátový přenos obrazu. Vybíráme malá zařízení, která se snadno ovládají a v praxi se opravdu používají.',
   title:'Praktické vychytávky',
   about:['V této kategorii jsou drobnosti, které ušetří čas: kapesní termotiskárna vytiskne štítky, poznámky nebo seznamy přímo z telefonu bez inkoustu, bezdrátový HDMI adaptér přenese obraz z telefonu či notebooku na televizi nebo projektor.',
    'Vybíráme zařízení, která jsou malá, snadno se ovládají a skutečně se v praxi používají.']
  },
  '/termotiskarny/':{
   intro:'Kapesní termotiskárny pro tisk štítků, poznámek a seznamů přímo z telefonu – bez inkoustu a tonerů. Tisknou teplem na speciální papír a hodí se do domácnosti, kanceláře, školy i k organizaci skladu.',
   title:'Tisk a štítky',
   about:['Termotiskárna tiskne teplem na speciální papír, takže nepotřebuje inkoust ani toner. Připojí se k telefonu přes Bluetooth a tiskne z aplikace štítky na krabice, poznámky, seznamy nebo jednoduché obrázky.',
    'Je malá a lehká, proto ji využijete doma, v kanceláři, ve škole i při organizaci skladu.']
  },
  '/usb-adaptery/':{
   intro:'USB rozbočovače a adaptéry rozšíří počet portů a propojí zařízení s různými konektory. Přidají k notebooku nebo tabletu další USB, HDMI či čtečku karet a propojí například USB-C s USB-A.',
   title:'USB rozbočovače a adaptéry',
   about:['Rozbočovač přidá k notebooku nebo tabletu další porty USB, HDMI či čtečku karet, adaptér propojí zařízení s rozdílnými konektory, například USB-C a USB-A.',
    'Při výběru sledujte rychlost přenosu dat, podporu nabíjení a výstup obrazu.']
  },
  '/auto-diagnostika/':{
   intro:'Přístroje pro diagnostiku a kontrolu auta a motocyklu – pro kutily i servis. Pomohou odhalit závadu dřív, než se z ní stane drahá oprava, a hodí se i při kontrole ojetého vozu před koupí.',
   title:'Auto diagnostika',
   about:['Diagnostické přístroje pomohou odhalit závadu dřív, než se z ní stane drahá oprava: tester komprese prověří stav válců, tloušťkoměr laku odhalí přelakované díly a inspekční kamera nahlédne do motoru.',
    'Hodí se při kontrole ojetého vozu před koupí i při běžné údržbě v garáži.']
  },
  '/designove-gadgety/':{
   intro:'Designové gadgety, které ozdobí stůl a zároveň něco umí – pixelové displeje, hodiny a další chytré doplňky. Zaujmou vzhledem, mají praktickou funkci a jsou oblíbeným dárkem pro technické nadšence.',
   title:'Designové gadgety',
   about:['Designový gadget je předmět, který zaujme vzhledem a přitom má praktickou funkci. Pixelový displej ukazuje čas, animace i oznámení z telefonu a slouží jako budík, stylové hodiny doplní pracovní stůl nebo herní koutek.',
    'Jsou to také oblíbené dárky pro technické nadšence.']
  },
  '/pixelove-displeje-a-hodiny/':{
   intro:'Pixelové displeje a stolní hodiny s retro vzhledem – čas, animace a vlastní obrázky na stole. Nastavují se z aplikace v telefonu a hodí se na pracovní stůl, do herního koutku i jako dárek.',
   title:'Pixelové displeje a hodiny',
   about:['Pixelový displej skládá obraz z barevných bodů jako staré počítačové hry. Zobrazuje hodiny, budík, animace i vlastní obrázky a nastavuje se z aplikace v telefonu.',
    'Hodí se na pracovní stůl, do herního koutku i jako dárek.']
  },
  '/projektory-a-obraz/':{
   intro:'Projektory a příslušenství pro obraz – velký obraz doma i bezdrátový přenos z telefonu nebo notebooku na televizi. Promítnete film, prezentaci nebo fotky z dovolené bez zbytečných kabelů.',
   title:'Projektory a přenos obrazu',
   about:['Projektor promítne film nebo prezentaci na stěnu, bezdrátový HDMI adaptér přenese obraz z telefonu, tabletu či notebooku na televizi nebo projektor bez kabelu přes celou místnost.',
    'Při výběru sledujte rozlišení, jas a způsob připojení zdroje.']
  },
  '/bezdratovy-prenos-obrazu/':{
   intro:'Bezdrátové HDMI adaptéry pro přenos obrazu z telefonu nebo notebooku na televizi či projektor. Adaptér zapojíte do HDMI a obraz pošlete bez kabelu – pro prezentace, fotky i video na velké obrazovce.',
   title:'Bezdrátový přenos obrazu',
   about:['Bezdrátový HDMI adaptér zapojíte do televize nebo projektoru a obraz z telefonu, tabletu či notebooku na něj pošlete bez kabelu. Využijete ho pro prezentace, sdílení fotek nebo sledování videa na velké obrazovce.',
    'Při výběru zkontrolujte kompatibilitu s vaším telefonem a podporované rozlišení.']
  },
  '/flipper-zero/':{
   intro:'Příslušenství k elektronice z naší nabídky – spotřební materiál, moduly, adaptéry, baterie a napájení. Doplníte jím multitooly, vývojové desky i měřicí přístroje tak, aby vám dlouho sloužily.',
   title:'Příslušenství',
   about:['V příslušenství najdete věci, které k elektronice a měřicím přístrojům doplníte: spotřební materiál, rozšiřující moduly a adaptéry i baterie a zdroje napájení.',
    'Před nákupem si ověřte kompatibilitu s vaším zařízením – typ konektoru, napětí nebo rozměr.']
  },
  '/spotrebni-material/':{
   intro:'Spotřební materiál k elektronice a přístrojům – věci, které se při používání postupně spotřebovávají. Mějte je po ruce, aby vaše zařízení zůstalo v provozu.',
   title:'Spotřební materiál',
   about:['Spotřební materiál zajistí, že vaše zařízení zůstane v provozu – například papír do termotiskáren, náhradní hroty nebo další drobnosti potřebné při běžném používání.',
    'Před nákupem si ověřte, že materiál odpovídá typu vašeho zařízení.']
  },
  '/moduly-a-adaptery/':{
   intro:'Rozšiřující moduly a adaptéry k vývojovým deskám a elektronice. Přidají zařízení další funkce nebo konektory a propojí přístroje s rozdílnými rozhraními.',
   title:'Moduly a adaptéry',
   about:['Moduly rozšiřují vývojové desky a multitooly o další funkce, například bezdrátovou komunikaci nebo nové konektory, adaptéry propojí zařízení s rozdílnými rozhraními.',
    'U každého modulu zkontrolujte napájecí napětí a způsob připojení k vaší desce.']
  },
  '/baterie-a-napajeni/':{
   intro:'Baterie, akumulátory a zdroje napájení pro elektroniku a přístroje. Správné napájení prodlouží život zařízení a zajistí, že bude připravené, když ho potřebujete.',
   title:'Baterie a napájení',
   about:['Správné napájení prodlouží život zařízení. V této kategorii jsou baterie, akumulátory a zdroje pro přenosnou elektroniku a měřicí přístroje.',
    'Při výběru sledujte typ článku, napětí, kapacitu a konektor.']
  }
 };
 function lang(){var l=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)l=o}catch(e){}return l}
 function run(){
  if(!document.body.classList.contains('type-category'))return true;
  var p=location.pathname;if(p.charAt(p.length-1)!=='/')p+='/';
  /* the listing's further pages (/strana-N/) have the same head as the first one: the same intro, and the title
     without the shop's ", Strana N" (the page's own <title> keeps it) */
  p=p.replace(/strana-\d+\/$/,'');
  var h1=document.querySelector('#content h1');if(!h1)return false;
  [].forEach.call(h1.childNodes,function(n){if(n.nodeType===3&&/,\s*Strana\s+\d+/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/,\s*Strana\s+\d+\s*/i,'')});
  [].forEach.call(h1.querySelectorAll('*'),function(e){if(e.children.length===0&&/,\s*Strana\s+\d+/i.test(e.textContent))e.textContent=e.textContent.replace(/,\s*Strana\s+\d+\s*/i,'')});
  var t=T[p];if(!t||!/^cs/.test(lang()))return true;
  /* (Shoptet's "no products yet" box carries the same class: it is not a description) */
  var perex=document.querySelector('#content .category-perex:not(.empty-content)');
  var hasOwn=perex&&(perex.textContent||'').replace(/\s+/g,'').length>20;
  if(!hasOwn&&!document.querySelector('.okla-cat-intro')){
   var intro=document.createElement('p');intro.className='okla-cat-intro';intro.textContent=t.intro;
   var top=h1.closest('.category-top')||h1.parentNode;top.insertBefore(intro,h1.nextSibling);
  }
  /* the category's own longer text written in Shoptet (under the products) wins too: no second "about" block */
  var second=document.querySelector('#content .category__secondDescription');
  var hasOwnAbout=second&&(second.textContent||'').replace(/\s+/g,'').length>40;
  if(!hasOwnAbout&&!document.querySelector('.okla-cat-about')){
   var anchor=document.querySelector('#content .listingControls')||document.querySelector('#content .pagination-wrapper')||document.querySelector('#content #products')||document.querySelector('#content .products-block');
   if(!anchor)return false;
   var sec=document.createElement('section');sec.className='okla-cat-about';
   var h=document.createElement('h2');h.textContent=t.title;sec.appendChild(h);
   t.about.forEach(function(par){var el=document.createElement('p');el.textContent=par;sec.appendChild(el)});
   anchor.parentNode.insertBefore(sec,anchor.nextSibling);
  }
  return true;
 }
 var tries=0;(function tick(){if(run()||++tries>30)return;setTimeout(tick,150)})();
 /* Shoptet redraws the listing (with the title block) when the sorting, a filter or the page changes: add them again */
 var queued=false;
 try{new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run()})}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
})();

/* Okla category pages - a banner at the top of every category and subcategory, as on the big shops: a short headline,
   two lines with the category's real starting price and a "Kup teď" button on the left, white on a deep blue-violet
   night with a few snowflakes; on the right a lilac pod in a Christmas garland under a column of light, and on it the
   category's own best-selling products (their shop photos freed of their white, each a link to the product). The products and the price come from the
   shop itself (the category sorted by "Nejprodávanější"), so the banner never shows anything the category does not sell.
   Czech texts are written for each category; the other languages get the category's name and the starting price.
   A category without products gets no banner. */
(function(){
 'use strict';
 if(window.__oklaCatBannerV1)return;window.__oklaCatBannerV1=true;
 var b=document.body;
 if(!b||!/(^|\s)type-category(\s|$)/.test(b.className))return;
 /* headline, first line ({p} = the starting price), second line */
 var T={
  '/vyvojove-desky/':['Vývojové desky a moduly. Postavte si vlastní.','ESP32 desky, kapesní počítače a LoRa již od {p}.','Od startovací sady po hotový kapesní počítač.'],
  '/multitooly/':['Kapesní počítače a multitooly. Laboratoř do kapsy.','T-Deck, Cardputer, T-Embed i Flipper již od {p}.','Rádio, NFC, klávesnice i displej v jednom zařízení.'],
  '/esp32/':['ESP32 a vývojové desky. Postavte si vlastní.','Desky LILYGO, M5Stack a Waveshare již od {p}.','S displejem, klávesnicí nebo jako startovací sada.'],
  '/lora-moduly/':['LoRa a rádiové moduly. Ať si zařízení povídají.','LoRa moduly LILYGO již od {p}.','Pro senzory, měření na dálku i vlastní IoT projekty.'],
  '/chytra-elektronika/':['Chytrá elektronika. Pomocník na každý den.','Chytré brýle s překladem již od {p}.','Brýle, které hrají, překládají i fotí.'],
  '/chytre-bryle/':['Chytré brýle. Překladatel na nose.','Brýle s překladem a kamerou již od {p}.','Hudba, hovory a překlad přímo v obroučkách.'],
  '/merici-pristroje/':['Měřicí přístroje. Přesně na každou práci.','Multimetry, vlhkoměry a teploměry již od {p}.','Pro dílnu, stavbu i domácnost.'],
  '/multimetry/':['Multimetry a elektrická měření. Bez dohadů.','Multimetry, osciloskopy a testery již od {p}.','Napětí, proud, součástky i USB nabíjení pod kontrolou.'],
  '/dalkomery/':['Dálkoměry, luxmetry a hlukoměry. V číslech.','Dálkoměry, luxmetry a hlukoměry již od {p}.','Laserem na desítky metrů, světlo i hluk na displeji.'],
  '/infracervene-teplomery/':['Infračervené teploměry. Na dálku a hned.','Bezkontaktní teploměry již od {p}.','Radiátor, motor i jídlo změříte bez dotyku.'],
  '/tloustkomery/':['Tloušťkoměry a měřítka. Na desetinu milimetru.','Posuvná měřítka a tloušťkoměry již od {p}.','Pro dílnu, modeláře i kontrolu laku auta.'],
  '/vlhkomery/':['Vlhkoměry. Víte, na čem jste.','Vlhkoměry dřeva a zdiva již od {p}.','Palivové dřevo, podlahy, omítky i zdivo.'],
  '/kvalita-vody/':['Kvalita vody. V číslech.','pH metry a testery vody již od {p}.','Akvária, bazény, pitná voda i hydroponie.'],
  '/anemometry/':['Anemometry. Změřte vítr i průvan.','Digitální anemometry již od {p}.','Pro větrání, klimatizace i venkovní měření.'],
  '/mikroskopy/':['Mikroskopy. Svět zblízka.','Digitální mikroskopy již od {p}.','Pro děti, sběratele i opravy elektroniky.'],
  '/endoskopy/':['Endoskopy. Podívejte se, kam nevidíte.','Inspekční kamery s displejem i Wi-Fi již od {p}.','Do motoru, potrubí i za zeď.'],
  '/endoskopy-s-displejem/':['Endoskopy s displejem. Obraz hned v ruce.','Inspekční kamery s vlastním displejem již od {p}.','Bez telefonu, s kabelem až 5 m.'],
  '/wifi-endoskopy/':['Wi-Fi endoskopy. Obraz v telefonu.','Endoskopy pro telefon již od {p}.','Kamera 5,5 mm na 5 m kabelu.'],
  '/pocitacove-prislusenstvi/':['Počítačové příslušenství. Malé věci, velká pomoc.','Huby, adaptéry a tiskárny již od {p}.','K notebooku, k televizi i na cesty.'],
  '/termotiskarny/':['Termotiskárny a termopapír. Kdykoli a kdekoli.','Kapesní termotiskárna a papír již od {p}.','Štítky, poznámky i obrázky bez inkoustu.'],
  '/usb-adaptery/':['USB huby a adaptéry. Víc portů, méně starostí.','USB huby a adaptéry již od {p}.','Pro notebook, tablet i síťové připojení.'],
  '/auto-diagnostika/':['Diagnostika auta. V telefonu.','OBD2 diagnostika již od {p}.','Chybové kódy a data z motoru přes Bluetooth.'],
  '/designove-gadgety/':['Designové gadgety. Na stůl i do pokoje.','Pixelové displeje a hodiny již od {p}.','Čas, animace i vlastní pixel art.'],
  '/pixelove-displeje-a-hodiny/':['Pixelové displeje. Retro, které baví.','Pixelové hodiny a displeje již od {p}.','Budík, animace i vlastní obrázky.'],
  '/autoelektronika/':['Autoelektronika. Chytřejší auto.','CarPlay adaptéry a OBD2 diagnostika již od {p}.','Bezdrátové CarPlay i chybové kódy motoru v telefonu.'],
  '/bezdratovy-prenos-obrazu/':['Bezdrátový přenos obrazu. Jednoduše.','Bezdrátové HDMI adaptéry již od {p}.','Zapojíte do HDMI a promítáte z telefonu.'],
  '/flipper-zero/':['Flipper Zero a příslušenství. Ať zvládne víc.','Flipper Zero, sady a doplňky již od {p}.','Wi-Fi Devboard, pouzdro i prototypovací desky.'],
  '/spotrebni-material/':['Spotřební materiál. Vždy po ruce.','Termální papír již od {p}.','Role 57 × 25 mm pro kapesní tiskárny a dětské fotoaparáty.'],
  '/moduly-a-adaptery/':['Moduly a adaptéry. Víc možností.','Rozšíření pro Flipper Zero již od {p}.','Wi-Fi deska pro vývoj a ladění.']
 };
 var L={
  cs:{from:'již od',only:'za',buy:'Kup teď'},
  sk:{from:'už od',only:'za',buy:'Kúp teraz',line:function(p){return 'Už od '+p+'.'}},
  en:{from:'from',only:'for',buy:'Shop now',line:function(p){return 'From '+p+'.'}},
  hu:{from:'',only:'',buy:'Vásárolj most',line:function(p){return 'Már '+p+'-tól.'}}
 };
 function lang(){var l=(document.documentElement.getAttribute('lang')||'cs').toLowerCase();try{var o=localStorage.getItem('okla-lang');if(o)l=o}catch(e){}return l.slice(0,2)}
 function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 var base=location.pathname.replace(/strana-\d+\/?$/,'').replace(/:[^/]+\/$/,'/');
 var data=null,banner=null;

 /* shop photos with a reflection under the product: [the photo, where the product ends (% of the height)] */
 var FLOOR=[[/lcr-p1-tester-soucastek---pohled-1\./,91.5],[/gm1010-digitalni-luxmetr---pohled-1\./,92.4],[/gm1351-digitalni-hlukomer---pohled-1\./,94.6]];
 /* the stage: a lilac pod in a Christmas garland (its picture's size; the ellipse of its top - centre and radii as
    shares of the picture, measured on it) */
 var POD={src:'v91/img/catban/okla-pod-xmas.webp',w:1400,h:467,cx:.488,cy:.3643,rx:.372,ry:.1979};
 /* categories where one product says it all: it stands on the pod alone (when the category has it). Endoscopes: the
    P80 - the B313's first photo shows its back, the circuit board, not the camera */
 var HERO=[[/^\/(flipper-zero|multitooly)\/$/,/flipper-one/],[/^\/(endoskopy|endoskopy-s-displejem)\/$/,/p80-/]];
 var SVGNS='http://www.w3.org/2000/svg';
 /* a six-armed crystal (a line drawing on a 48 grid) */
 var CRYSTAL='<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+
  [0,60,120,180,240,300].map(function(a){return '<g transform="rotate('+a+' 24 24)"><path d="M24 24V3.5M24 10.5l-4.6-4.2M24 10.5l4.6-4.2M24 16.5l-3.4-3M24 16.5l3.4-3"/><circle cx="24" cy="3.5" r=".9" fill="currentColor" stroke="none"/></g>'}).join('')+
  '<path d="M24 19.6l3.8 2.2v4.4L24 28.4l-3.8-2.2v-4.4z"/></g>';
 /* where the banner's few snowflakes lie (left %, top %, size px, opacity) - in its free places: the corners, the gap
    between the text and the stage, over the stage */
 var FLAKES=[[3.2,10,15,.5],[27,7,12,.4],[41.5,14,20,.62],[47,62,14,.45],[52.5,8,13,.5],[58,30,24,.55],[90.5,9,18,.6],[95.5,46,13,.45],[85.5,30,11,.38],[35.5,80,16,.42],[63.5,74,12,.4]];
 function money(n,cur){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' '+cur}
 /* the category's best sellers and its whole price range, from the shop's own listing */
 function load(){
  return fetch(base+'?order=bestseller',{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
   if(!html)return null;
   var doc=new DOMParser().parseFromString(html,'text/html');
   var cards=[].slice.call(doc.querySelectorAll('#products > .product'));
   if(!cards.length)return null;
   var seen={},picks=[];
   cards.forEach(function(c){
    if(picks.length>=6)return;
    var a=c.querySelector('a.image'),im=a&&a.querySelector('img'),nm=c.querySelector('a.name');
    if(!a||!im)return;
    var src=im.getAttribute('data-src')||im.getAttribute('data-lazy-src')||im.getAttribute('src')||'';
    if(!src||/^data:/.test(src)||seen[src])return;seen[src]=1;
    picks.push({href:a.getAttribute('href'),src:src.trim(),name:(nm?nm.textContent:im.getAttribute('alt')||'').replace(/\s+/g,' ').trim()});
   });
   var priceTxt=(cards[0].querySelector('.price-final')||{}).textContent||'';
   var cur=(priceTxt.replace(/\s+/g,' ').trim().match(/[^\d\s.,]+$/)||['Kč'])[0];
   var min=Number(((doc.getElementById('categoryMinValue')||{}).textContent||'').replace(/\D+/g,''));
   if(!min){min=Infinity;cards.forEach(function(c){var v=c.querySelector('[data-micro-price]');var n=v?Math.round(parseFloat(v.getAttribute('data-micro-price'))):0;if(n&&n<min)min=n});if(min===Infinity)min=0}
   var total=Number(((doc.querySelector('#content .listItemsTotal')||{}).textContent||'').replace(/\D+/g,''))||cards.length;
   /* the best sellers after the third are kept apart (the banner shows three): the cards at the end of the listing
      show them (okla_cat_duo.js) */
   var more=picks.splice(3);
   return {picks:picks,more:more,min:min,cur:cur,total:total};
  }).catch(function(){return null});
 }

 /* A product photo without its white: the shop's photos stand on white, the banner is dark. All the white goes: the
    white that reaches the photo's edges (with the product's soft shadow on it), and the white enclosed by the product -
    inside a coil of cable, between two parts - wherever it is the photo's own white (as white as the background, or
    walled in by the product's dark outline). The white of the product itself (a white case, a display's glare: lit,
    shaded, framed by a light outline) stays. Along every cut the half-white pixels become half-transparent and lose
    their white, so no light rim is left on the dark. The product is cut to its own outline. The larger photo the shop
    has is used (sharp in the banner), the listing's one if that fails.
    The cut-out is also measured, so the banner can leave out the products that do not stand well on the pod: a photo of
    several loose pieces (two views of a board, a kit spread out) or a tangle of cables (a cable fills little of its own
    outline). */
 function big(src){return src.replace(/\/user\/shop\/[a-z_]+\//,'/user/shop/big/').replace(/\?.*$/,'')}
 function cutout(src,cut,done,queue){
  var t=new Image();t.crossOrigin='anonymous';t.decoding='async';
  var tried=false;
  t.onerror=function(){if(tried){done(null);return}tried=true;t.src=src};
  t.onload=function(){queue(work)};
  function work(){
   try{
    var M=720,s=Math.min(1,M/Math.max(t.naturalWidth,t.naturalHeight)),W=Math.max(1,Math.round(t.naturalWidth*s)),H=Math.max(1,Math.round(t.naturalHeight*s));
    var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d');g.drawImage(t,0,0,W,H);
    var img=g.getImageData(0,0,W,H),d=img.data,N=W*H,bg=new Uint8Array(N),q=new Int32Array(N),qh=0,qt=0,i,x,y,p,o;
    var ylim=cut?Math.floor(H*cut/100):H;
    function mn(p){var o=p*4;return Math.min(d[o],d[o+1],d[o+2])}
    function sat(p){var o=p*4;return Math.max(d[o],d[o+1],d[o+2])-Math.min(d[o],d[o+1],d[o+2])}
    /* the background: white-ish (light and grey - the shadow under a product is light grey) reaching the edges */
    function soft(p){return mn(p)>=190&&sat(p)<=22}
    function push(p){if(!bg[p]&&soft(p)){bg[p]=1;q[qt++]=p}}
    for(x=0;x<W;x++){push(x);push((H-1)*W+x)}
    for(y=0;y<H;y++){push(y*W);push(y*W+W-1)}
    while(qh<qt){p=q[qh++];x=p%W;y=(p-x)/W;if(x>0)push(p-1);if(x<W-1)push(p+1);if(y>0)push(p-W);if(y<H-1)push(p+W)}
    for(y=ylim;y<H;y++)for(x=0;x<W;x++)bg[y*W+x]=1;
    /* the enclosed white: each patch of white not reached from the edges, with what walls it in */
    var seen=new Uint8Array(N);
    function white(p){return mn(p)>=214&&sat(p)<=16}
    for(i=0;i<N;i++){
     if(bg[i]||seen[i]||!white(i))continue;
     qh=0;qt=0;q[qt++]=i;seen[i]=1;var cs=0,bs=0,bn=0;
     while(qh<qt){
      p=q[qh++];x=p%W;y=(p-x)/W;cs+=mn(p);
      var nb=[x>0?p-1:-1,x<W-1?p+1:-1,y>0?p-W:-1,y<H-1?p+W:-1];
      for(var k=0;k<4;k++){var n=nb[k];if(n<0)continue;if(seen[n])continue;if(!bg[n]&&white(n)){seen[n]=1;q[qt++]=n}else if(!bg[n]){bs+=mn(n);bn++}}
     }
     if(qt<4)continue;
     var cm=cs/qt,bm=bn?bs/bn:255;
     /* the photo's white seen through the product: walled in by dark (a coil, a frame - a clear lens), or as white as
        the background itself */
     if((bm<150&&cm>=228)||(bm<165&&cm>=236)||(cm>=250.5&&bm<205)||(cm>=252&&bm<215))for(k=0;k<qt;k++)bg[q[k]]=1;
    }
    var x0=W,y0=H,x1=-1,y1=-1;
    /* the second ring in from a cut: a light, colourless pixel there is still the photo's white blended into the
       product's edge (a light rim on the dark) - it fades with how light it is; the product's own colours stay whole */
    var ring=new Uint8Array(N);
    for(y=0;y<H;y++)for(x=0;x<W;x++){i=y*W+x;if(bg[i])continue;
     if((x>0&&bg[i-1])||(x<W-1&&bg[i+1])||(y>0&&bg[i-W])||(y<H-1&&bg[i+W]))ring[i]=1}
    for(y=0;y<H;y++)for(x=0;x<W;x++){i=y*W+x;if(bg[i]||ring[i])continue;
     if(((x>0&&ring[i-1])||(x<W-1&&ring[i+1])||(y>0&&ring[i-W])||(y<H-1&&ring[i+W]))&&sat(i)<=18&&mn(i)>=226)ring[i]=2}
    for(y=0;y<H;y++)for(x=0;x<W;x++){
     i=y*W+x;o=i*4;
     if(bg[i]){d[o+3]=0;continue}
     /* on a cut (white next to it): as transparent as it is light, its colour freed of the white */
     var edge=ring[i];
     if(edge){
      var a=edge===1?Math.max(0,Math.min(1,(250-mn(i))/70)):Math.max(0,Math.min(1,(255-mn(i))/34));
      if(a<.04){d[o+3]=0;continue}
      for(k=0;k<3;k++)d[o+k]=Math.max(0,Math.min(255,Math.round((d[o+k]-(1-a)*255)/a)));
      d[o+3]=Math.round(a*255);
     }
    }
     /* Measure only visible product pixels after the background and its soft grey shadow have been removed. Tiny
        semi-transparent remnants must not make the crop wider or taller than the product itself. */
     x0=W;y0=H;x1=-1;y1=-1;
     for(y=0;y<H;y++)for(x=0;x<W;x++){
      o=(y*W+x)*4;if(d[o+3]<24)continue;
      if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
     }
    if(x1<x0||y1<y0){done(null);return}
    /* the measure: the solid pieces (8-connected) and how much of its own outline's box the product fills */
    var lab=new Uint8Array(N),sizes=[],tot=0;
    for(i=0;i<N;i++){
     if(lab[i]||d[i*4+3]<128)continue;
     qh=0;qt=0;q[qt++]=i;lab[i]=1;
     while(qh<qt){p=q[qh++];x=p%W;y=(p-x)/W;
      for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;var n2=yy*W+xx;if(!lab[n2]&&d[n2*4+3]>=128){lab[n2]=1;q[qt++]=n2}}}
     sizes.push(qt);tot+=qt;
    }
    var bigs=sizes.filter(function(v){return v>=tot*.1}).length,bits=sizes.filter(function(v){return v<tot*.1&&v>=tot*.0025}).length;
    var fill=tot/((x1-x0+1)*(y1-y0+1)),rim=0;
    /* cut off by the photo's edge (a cable running out of the picture): not whole */
    for(x=0;x<W;x++){if(d[x*4+3]>=128)rim++;if(ylim>=H&&d[((H-1)*W+x)*4+3]>=128)rim++}
    for(y=0;y<Math.min(H,ylim);y++){if(d[(y*W)*4+3]>=128)rim++;if(d[(y*W+W-1)*4+3]>=128)rim++}
    g.putImageData(img,0,0);
    var cw=x1-x0+1,ch=y1-y0+1,o2=document.createElement('canvas');o2.width=cw;o2.height=ch;
    o2.getContext('2d').drawImage(c,x0,y0,cw,ch,0,0,cw,ch);
    done({cv:o2,fill:fill,bigs:bigs,bits:bits,whole:bigs===1&&bits<=2&&fill>=.34&&rim<=3,rim:rim,score:fill-.15*(bigs-1)-.03*bits});
   }catch(e){done(null)}
  };
  t.src=big(src);
 }

 function build(){
  var lg=lang(),S=L[lg]||L.cs,t=T[base];
  var h1=document.querySelector('#content h1');
  var price=data.min?money(data.min,data.cur):'';
  var sec=el('section','okla-catban okla-catban--xmas');sec.id='okla-catban';
  sec.setAttribute('aria-label',(h1?h1.textContent.trim():'')||'Kategorie');
  /* the snowflakes */
  var fx=el('div','okla-catban__fx');fx.setAttribute('aria-hidden','true');
  FLAKES.forEach(function(f){
   var s=document.createElementNS(SVGNS,'svg');s.setAttribute('viewBox','0 0 48 48');s.setAttribute('class','okla-catban__flake');
   s.style.cssText='left:'+f[0]+'%;top:'+f[1]+'%;width:'+f[2]+'px;height:'+f[2]+'px;opacity:'+f[3]+';stroke-width:'+(48/f[2]*1.15).toFixed(2);
   s.innerHTML=CRYSTAL;fx.appendChild(s);
  });
  sec.appendChild(fx);
  var tx=el('div','okla-catban__tx');
  if(lg==='cs'&&t){
   tx.appendChild(el('p','okla-catban__h',t[0]));
   var l1=price?t[1].replace(data.total>1?'{p}':'již od {p}',data.total>1?price:'za '+price):t[1].replace(/ již od \{p\}/,'');
   tx.appendChild(el('p','okla-catban__l',l1));
   tx.appendChild(el('p','okla-catban__l',t[2]));
  }else{
   tx.appendChild(el('p','okla-catban__h',h1?h1.textContent.trim():''));
   if(price&&S.line)tx.appendChild(el('p','okla-catban__l',S.line(price)));
   else if(price)tx.appendChild(el('p','okla-catban__l','Již od '+price+'.'));
  }
  var btn=el('a','okla-catban__btn',S.buy);btn.href='#products';
  btn.addEventListener('click',function(e){
   var to=document.querySelector('#content .category-header')||document.querySelector('#content #products');
   if(!to)return;e.preventDefault();
   window.scrollTo({top:to.getBoundingClientRect().top+window.pageYOffset-110,behavior:'smooth'});
  });
  tx.appendChild(btn);
  sec.appendChild(tx);
  /* the stage: a glow behind the pod, a completely static column of light rising from its top, the pod, the light on
     its top, and the products standing on it */
  var st=el('div','okla-catban__stage');
  var halo=el('div','okla-catban__halo'),beam=el('div','okla-catban__beam'),pod=el('img','okla-catban__pod'),lit=el('div','okla-catban__lit');
  [halo,beam,lit].forEach(function(n){n.setAttribute('aria-hidden','true')});
  pod.src=(window.__oklaAssetBase||'')+POD.src;pod.alt='';pod.width=POD.w;pod.height=POD.h;pod.decoding='async';
  pod.addEventListener('load',fit);
  st.append(halo,beam,pod,lit);
  /* the products: the best sellers in their order, those that stand well on the pod (whole, compact - not a tangle of
     cables or a set of loose pieces), three at most; the next best sellers take the place of those left out. If none
     of them is whole, the most compact one stands there alone. */
  var cands=data.picks.concat(data.more||[]),res=[],left=cands.length;
  sec.__cands=res;
  /* the photos are downloaded all at once, but cut out one at a time with a pause between them: six cut-outs in a row
     held a phone's main thread for ~0.8 s, every tap waiting */
  var cutQueue=[],cutting=false;
  function nextCut(){var job=cutQueue.shift();if(!job){cutting=false;return}cutting=true;job();}
  function queueCut(job){cutQueue.push(job);if(!cutting)nextCut()}
  cands.forEach(function(p,ix){
   var cut=null;FLOOR.forEach(function(f){if(f[0].test(p.src))cut=f[1]});
   cutout(p.src,cut,function(r){res[ix]=r&&{src:p.src,fill:+r.fill.toFixed(3),bigs:r.bigs,bits:r.bits,rim:r.rim,whole:r.whole,cv:r.cv,score:r.score};if(--left===0)choose();setTimeout(nextCut,0)},queueCut);
  });
  function choose(){
   var ok=[],hero=null;HERO.forEach(function(h){if(h[0].test(base))hero=h[1]});
   if(hero)res.forEach(function(r,ix){if(r&&!ok.length&&hero.test(r.src))ok.push([cands[ix],r])});
   if(!ok.length)res.forEach(function(r,ix){if(r&&r.whole&&ok.length<3)ok.push([cands[ix],r])});
   if(!ok.length){var best=null;res.forEach(function(r,ix){if(r&&(!best||r.score>best[1].score))best=[cands[ix],r]});if(best)ok=[best]}
   ok.forEach(function(o){
    var p=o[0],a=el('a','okla-catban__pic is-ready');a.href=p.href;a.setAttribute('aria-label',p.name);
    var sh=el('span','okla-catban__shadow');sh.setAttribute('aria-hidden','true');
    var cv=o[1].cv;cv.className='okla-catban__img';cv.setAttribute('role','presentation');
    a.append(sh,cv);a.__cv=cv;st.appendChild(a);
   });
   fit();
  }
  sec.appendChild(st);
  return sec;
 }

 /* at the top of the category, before its title block; put back when the shop redraws the content */
 function place(){
  if(!data)return;
  var content=document.getElementById('content'),top=content&&content.querySelector('.category-top');
  if(!top)return;
  if(banner&&banner.isConnected&&banner.nextElementSibling===top)return;
  if(!banner)banner=build();
  top.parentNode.insertBefore(banner,top);
  if(!ro&&window.ResizeObserver){ro=new ResizeObserver(function(){fit()});ro.observe(banner)}
  fit();
 }
 /* The stage, measured: the pod is laid out by the CSS; from its picture the ellipse of its top is known, and on it
    the rest is placed - the column of light exactly as wide as the top and rising from it to the banner's top edge, the
    light on the top, and the products standing on it: the best seller in the middle, a little further back, the others
    in front of it on either side, a little smaller. All products come out about as big as each other (each one's larger
    side the same), as large as the banner allows: none ever reaches its top edge or the banner's right one (EDGE px
    stay free) nor out over the pod's ends. A product standing alone takes all that room, a little forward on the top. */
 var EDGE=14,ro=null;
 function px(n,v){n.style.setProperty(v[0],v[1].toFixed(1)+'px','important')}
 function fit(){
  if(!banner||!banner.isConnected)return;
  edge();
  var st=banner.querySelector('.okla-catban__stage'),pod=banner.querySelector('.okla-catban__pod');if(!st||!pod)return;
  var sr=st.getBoundingClientRect(),pr=pod.getBoundingClientRect(),br=banner.getBoundingClientRect();
  if(!pr.width||!sr.width)return;
  /* the CSS zoom of the page: lengths are set in the stage's own pixels */
  var z=sr.width/(st.offsetWidth||sr.width);
  var L0=(pr.left-sr.left)/z,T0=(pr.top-sr.top)/z,PW=pr.width/z,PH=pr.height/z;
  var cx=L0+PW*POD.cx,cy=T0+PH*POD.cy,rx=PW*POD.rx,ry=PH*POD.ry;
  var topY=(br.top-sr.top)/z,rightX=(br.right-sr.left)/z;
  var phone=!window.matchMedia('(min-width:768px)').matches,E=phone?12:EDGE;
  /* the column of light: from the banner's top (or a little above the stage on phones) down to the front edge of the
     pod's top, its bottom rounded like the ellipse */
  var beam=banner.querySelector('.okla-catban__beam'),lit=banner.querySelector('.okla-catban__lit'),halo=banner.querySelector('.okla-catban__halo');
  var bTop=phone?Math.max(topY,cy-rx*1.05):topY,beamRx=rx*1.14;
  [['left',cx-beamRx],['top',bTop],['width',2*beamRx],['height',cy+ry-bTop]].forEach(function(v){px(beam,v)});
  beam.style.setProperty('border-radius','0 0 50% 50% / 0 0 '+ry.toFixed(1)+'px '+ry.toFixed(1)+'px','important');
  [['left',cx-rx],['top',cy-ry],['width',2*rx],['height',2*ry]].forEach(function(v){px(lit,v)});
  [['left',cx-rx*1.45],['top',cy-rx*.95],['width',rx*2.9],['height',rx*1.6]].forEach(function(v){px(halo,v)});
  /* the products: the best seller in the middle (back), the second on the left, the third on the right (front) */
  var pics=[].slice.call(banner.querySelectorAll('.okla-catban__pic.is-ready'));
  [].slice.call(banner.querySelectorAll('.okla-catban__pic:not(.is-ready)')).forEach(function(a){a.style.setProperty('display','none','important')});
  if(!pics.length)return;
  var n=pics.length,items=pics.map(function(a){var w=a.__cv.width,h=a.__cv.height,m=Math.max(w,h);return {a:a,w:w/m,h:h/m}});
  /* where each stands: [its centre's x as a share of the radius, its foot's depth (-1 the back edge .. 1 the front),
     its size] */
  var spots=n===1?[[0,.36,1]]:n===2?[[-.4,.2,1],[.4,.2,1]]:[[0,-.2,1],[-.6,.36,.86],[.6,.36,.86]];
  var order=n===3?[1,0,2]:n===2?[0,1]:[0];  /* left to right: which product stands where */
  var lay=order.map(function(k){var o=items[k],sp=spots[k];return {o:o,sx:sp[0],foot:cy+ry*sp[1],k:sp[2]}});
  /* one size S (a product's larger side, before its spot's own share): the tallest must stay EDGE px under the top,
     the row must fit between the pod's ends (and EDGE px off the banner's right edge), neighbours apart */
  var S=Infinity;
  lay.forEach(function(l){S=Math.min(S,(l.foot-(topY+E))/(l.o.h*l.k))});
  /* the group may reach a little past the pod's top and its products overlap a little (the middle one stands behind),
     but never into the text (desktop: the text is beside the stage) nor past the right edge */
  var tx=banner.querySelector('.okla-catban__tx'),leftX=-Infinity;
  if(!phone&&tx){leftX=(tx.getBoundingClientRect().right-sr.left)/z+E}
  var GAP=n>1?-Math.round(rx*.05):0,span=Math.min(2*rx*1.12,(rightX-E)-Math.max(leftX,cx-rx*1.25)),tw=0;
  lay.forEach(function(l){tw+=l.o.w*l.k});
  S=Math.min(S,(span-GAP*(n-1))/tw,phone?250:380);
  /* across: the row is centred on the pod; each product as wide as it is, GAP apart */
  var x=cx-(tw*S+GAP*(n-1))/2;
  if(x+tw*S+GAP*(n-1)>rightX-E)x=rightX-E-(tw*S+GAP*(n-1));
  if(x<leftX)x=leftX;
  lay.forEach(function(l,i){
   var w=l.o.w*l.k*S,h=l.o.h*l.k*S,a=l.o.a;
   a.style.removeProperty('display');
   [['left',x],['top',l.foot-h],['width',w],['height',h]].forEach(function(v){px(a,v)});
   a.style.setProperty('z-index',String(n===3&&i===1?6:7),'important');
   x+=w+GAP;
  });
 }
 /* the banner reaches the content's right edge over its border, its top right corner rounded with the content's own
    (the border's width changes with the page's zoom, so it is read, not written in the CSS) */
 function edge(){
  var c=document.getElementById('content');
  if(!c||!window.matchMedia('(min-width:768px)').matches){['margin-right','margin-top','border-top-right-radius'].forEach(function(p){banner.style.removeProperty(p)});return}
  var cs=getComputedStyle(c),m=(parseFloat(cs.paddingRight)||0)+(parseFloat(cs.borderRightWidth)||0),rad=parseFloat(cs.borderTopRightRadius)||0;
  banner.style.setProperty('margin-right',(-m)+'px','important');
  /* over the top border too, so its rounded corner lies exactly on the content's */
  if(!banner.previousElementSibling)banner.style.setProperty('margin-top',(-(parseFloat(cs.borderTopWidth)||0)-(parseFloat(cs.paddingTop)||0))+'px','important');
  banner.style.setProperty('border-top-right-radius',rad+'px','important');
 }
 window.addEventListener('resize',function(){fit()});
 var placed=load().then(function(d){
  if(d){window.__oklaCatData=d;try{document.dispatchEvent(new CustomEvent('okla:catdata'))}catch(e){}}
  if(!d||!d.picks.length)return;
  data=d;place();
  var queued=false;
  try{new MutationObserver(function(){if(queued)return;queued=true;setTimeout(function(){queued=false;place()},60)}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
 });
 /* the page is shown with the banner already in place (it used to arrive after and push the whole listing down) */
 if(window.__oklaHold)window.__oklaHold(placed);
})();
