/* Okla category pages - a short definition of the category under its title and a longer "about" block under the
   products (SEO and orientation). Czech only (the other languages show none). A description written in Shoptet for
   the category (.category-perex) wins: then no intro is added here. The texts describe the kinds of products the
   category holds, never prices, stock or delivery. */
(function(){
 'use strict';
 if(window.__oklaCategorySeoV1)return;window.__oklaCategorySeoV1=true;
 var T={
  '/elektronicke-multitooly/':{
   intro:'Elektronické multitooly jsou kapesní zařízení a vývojové desky pro práci s digitálními protokoly, rádiovými signály a vlastními projekty – od Flipperu Zero po desky ESP32 s displejem. Hodí se pro kutily, vývojáře, studenty i technické nadšence, kteří chtějí zkoumat elektroniku kolem sebe nebo stavět vlastní zařízení. Vyberte si hotový multitool připravený k použití, nebo programovatelnou desku pro vlastní firmware.',
   title:'Co jsou elektronické multitooly',
   about:['Elektronický multitool spojuje v jednom zařízení několik nástrojů, které by jinak vyžadovaly samostatné přístroje: čtení a emulaci NFC a RFID, infračervený ovladač, práci se Sub-GHz rádiem nebo s piny GPIO. Typickým zástupcem je Flipper Zero, který je připravený k použití hned po vybalení.',
    'Druhou skupinu tvoří programovatelné desky a kapesní počítače s čipem ESP32 – LILYGO, M5Stack, Waveshare nebo výukové sady LAFVIN. Mají Wi-Fi a Bluetooth, často vlastní displej, klávesnici či otočný ovladač a hodí se pro vlastní firmware, IoT projekty a výuku programování v Arduino IDE nebo MicroPythonu.']
  },
  '/kapesni-platformy/':{
   intro:'Kapesní platformy jsou hotová přenosná zařízení s vlastním displejem, baterií a ovládáním, která zvládnou víc úloh najednou bez nutnosti programování. Patří sem například Flipper Zero pro práci s NFC, RFID a rádiovými signály nebo osciloskopický multimetr pro měření v terénu.',
   title:'Kapesní platformy',
   about:['Do této skupiny patří zařízení, která nosíte v kapse a používáte rovnou: Flipper Zero pro práci s NFC, RFID, infračerveným přenosem a Sub-GHz signály, nebo osciloskopický multimetr, který spojuje měření napětí a proudu se zobrazením průběhu signálu.',
    'Oproti vývojovým deskám mají kapesní platformy vlastní baterii, obal a ovládání, takže jsou vhodné pro diagnostiku v terénu, servis i experimenty bez stavění vlastního hardwaru.']
  },
  '/esp32-a-vyvojove-desky/':{
   intro:'Vývojové desky s čipem ESP32 jsou základ pro vlastní elektroniku, IoT projekty a výuku programování – s Wi-Fi, Bluetooth a často i s displejem, klávesnicí nebo otočným ovladačem. Programujete je v Arduino IDE, ESP-IDF nebo MicroPythonu a najdete tu desky pro začátečníky i hotové kapesní počítače pro pokročilé.',
   title:'ESP32 a vývojové desky',
   about:['ESP32 je oblíbený mikrokontrolér s Wi-Fi a Bluetooth, který programujete v Arduino IDE, ESP-IDF nebo MicroPythonu. Desky LILYGO, M5Stack a Waveshare k němu přidávají barevné AMOLED displeje, klávesnici, otočný ovladač nebo VGA výstup, takže z nich rychle postavíte ovladač, měřák, hodiny či kapesní počítač.',
    'Pro začátečníky jsou určené výukové sady jako LAFVIN ESP32-S3 Super Starter Kit s nepájivým polem, senzory a součástkami; zkušení vývojáři ocení hotové kapesní platformy typu T-Deck nebo Cardputer pro vlastní firmware.']
  },
  '/radiove-a-iot-moduly/':{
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
  '/merici-technika-a-naradi/':{
   intro:'Měřicí technika a nářadí pro dílnu, stavbu i domácnost – multimetry, vlhkoměry, hlukoměry, anemometry, teploměry, dálkoměry a další přístroje. Pomohou vám zkontrolovat elektroinstalaci, vlhkost zdiva, úniky tepla nebo rozměry místnosti a najít problém dřív, než se zvětší. Nabízíme přístroje značek ANENG, Benetech, HABOTEST, Wintact a TASI.',
   title:'Měřicí technika pro dílnu i domácnost',
   about:['Správně zvolený měřicí přístroj ušetří čas a odhalí problém dřív, než se zvětší. Multimetr a LCR pinzeta poslouží u elektroniky, vlhkoměr při kontrole dřeva a zdiva, IR teploměr a termokamera při hledání úniků tepla, laserový dálkoměr při zaměřování místností.',
    'Nabízíme přístroje značek ANENG, Benetech, HABOTEST, Wintact a TASI. Při výběru porovnejte rozsah a přesnost měření, typ sondy a způsob zobrazení – pro občasné domácí použití stačí jednodušší model, pro řemeslo se vyplatí přístroj s funkcí HOLD, podsvícením a vyšší přesností.']
  },
  '/elektricka-mereni/':{
   intro:'Přístroje pro elektrická měření – digitální multimetry a LCR pinzety pro kontrolu napětí, proudu, odporu i drobných součástek. Využijete je při opravách elektroniky, kontrole baterií a zdrojů i při stavbě vlastních obvodů.',
   title:'Elektrická měření',
   about:['Digitální multimetr je základní nástroj každého elektrikáře i kutila: měří stejnosměrné i střídavé napětí, proud, odpor, spojitost obvodu a často i kapacitu nebo frekvenci. Modely s funkcí True RMS měří správně i nesinusové průběhy.',
    'LCR měřicí pinzeta usnadní práci s SMD součástkami – stačí se dotknout a přístroj sám rozpozná, zda jde o rezistor, kondenzátor nebo cívku, a zobrazí hodnotu.']
  },
  '/vzdalenost--svetlo-a-zvuk/':{
   intro:'Laserové dálkoměry, luxmetry a hlukoměry pro rychlé měření vzdálenosti, intenzity osvětlení a hladiny hluku. Hodí se při rekonstrukci a plánování interiéru, při kontrole osvětlení pracoviště i při měření hluku v bytě nebo v provozu.',
   title:'Měření vzdálenosti, světla a zvuku',
   about:['Laserový dálkoměr změří vzdálenost na desítky metrů jedním stisknutím a umí dopočítat plochu či objem místnosti. Luxmetr ukáže, zda je pracoviště nebo učebna dostatečně osvětlená, a hlukoměr změří hladinu hluku v decibelech.',
    'Tyto přístroje využijete při rekonstrukci, plánování interiéru i při kontrole pracovního prostředí. Pro venkovní použití se hodí dálkoměr se zeleným laserem, který je na světle lépe vidět.']
  },
  '/teplota-a-termokamery/':{
   intro:'Bezkontaktní teploměry a termokamery pro měření teploty povrchů na dálku – od kontroly topení po hledání úniků tepla. Teplotu změříte během okamžiku a bez dotyku, i u horkých nebo těžko přístupných míst.',
   title:'Teplota a termokamery',
   about:['Infračervený teploměr změří teplotu povrchu během okamžiku a bez dotyku – hodí se pro kontrolu radiátorů, motorů, elektroinstalace nebo potravin. Termokamera zobrazí rozložení teploty na celé ploše, takže snadno najdete tepelné mosty a vlhká místa.',
    'Při výběru sledujte rozsah teplot, rozlišení snímače a nastavitelnou emisivitu, která zpřesní měření na různých materiálech.']
  },
  '/dilenske-naradi/':{
   intro:'Dílenské nářadí a přístroje pro servis a kontrolu – například tloušťkoměr laku pro posouzení karoserie. Pomohou při údržbě, opravách i při kontrole ojetého auta před koupí.',
   title:'Dílenské nářadí',
   about:['Tloušťkoměr laku změří vrstvu barvy na kovové karoserii a odhalí přelakované nebo tmelené díly. Je proto užitečný při koupi ojetého auta i v autoservisu.',
    'Do dílny se hodí přístroje, které jsou odolné, rychle ukáží výsledek a dají se nosit s sebou.']
  },
  '/vlhkost-a-kvalita-vody/':{
   intro:'Vlhkoměry dřeva a stavebních materiálů, testery kvality vody a pH metry pro stavbu, dílnu, zahradu i akvárium. Zjistíte, zda je dřevo dost suché, kde se ve zdi drží vlhkost nebo jakou kvalitu a kyselost má voda.',
   title:'Vlhkost a kvalita vody',
   about:['Vlhkoměr změří obsah vody ve dřevě, zdivu nebo omítce – poznáte, zda je palivové dřevo suché, zda lze stěnu malovat nebo kde se ve zdi drží vlhkost. Modely s externí sondou dosáhnou i do hloubky materiálu.',
    'Tester kvality vody ukáže hodnoty TDS, vodivost, salinitu a teplotu, pH metr kyselost vody v bazénu, akváriu nebo na zahradě. Pro přesné výsledky je dobré přístroj občas kalibrovat.']
  },
  '/proudeni-vzduchu/':{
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
  '/endoskopy-a-inspekcni-kamery/':{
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
  '/wi-fi-a-usb-endoskopy/':{
   intro:'Wi-Fi a USB endoskopy přenášejí obraz do telefonu, tabletu nebo počítače – jsou kompaktní a snadno přenosné. Obraz z kamery můžete rovnou uložit nebo poslat a tenká sonda se vejde i do úzkých otvorů.',
   title:'Wi-Fi a USB endoskopy',
   about:['Tyto endoskopy nemají vlastní displej, obraz zobrazí v aplikaci v telefonu nebo v počítači. Díky tomu jsou lehké a skladné a obraz můžete rovnou uložit nebo poslat.',
    'Wi-Fi model se k telefonu připojí bezdrátově přes aplikaci, USB model se zapojí kabelem. Tenká sonda se hodí do úzkých otvorů a odpadů.']
  },
  '/prakticke-vychytavky/':{
   intro:'Praktické vychytávky, které usnadní běžné úkoly doma, v kanceláři i na cestách – od kapesní tiskárny po bezdrátový přenos obrazu. Vybíráme malá zařízení, která se snadno ovládají a v praxi se opravdu používají.',
   title:'Praktické vychytávky',
   about:['V této kategorii jsou drobnosti, které ušetří čas: kapesní termotiskárna vytiskne štítky, poznámky nebo seznamy přímo z telefonu bez inkoustu, bezdrátový HDMI adaptér přenese obraz z telefonu či notebooku na televizi nebo projektor.',
    'Vybíráme zařízení, která jsou malá, snadno se ovládají a skutečně se v praxi používají.']
  },
  '/tisk-a-stitky/':{
   intro:'Kapesní termotiskárny pro tisk štítků, poznámek a seznamů přímo z telefonu – bez inkoustu a tonerů. Tisknou teplem na speciální papír a hodí se do domácnosti, kanceláře, školy i k organizaci skladu.',
   title:'Tisk a štítky',
   about:['Termotiskárna tiskne teplem na speciální papír, takže nepotřebuje inkoust ani toner. Připojí se k telefonu přes Bluetooth a tiskne z aplikace štítky na krabice, poznámky, seznamy nebo jednoduché obrázky.',
    'Je malá a lehká, proto ji využijete doma, v kanceláři, ve škole i při organizaci skladu.']
  },
  '/usb-rozbocovace-a-adaptery/':{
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
  '/prislusenstvi/':{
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
  if(!document.querySelector('.okla-cat-about')){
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
   two lines with the category's real starting price and a "Kup teď" button on the left; on the right the category's
   own best-selling products (their shop photos, each a link to the product). The products and the price come from the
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
  '/elektronicke-multitooly/':['Elektronické multitooly. Pro zvědavé hlavy.','Flipper, LILYGO a další multitooly již od {p}.','Od hotových zařízení po desky pro vlastní projekty.'],
  '/kapesni-platformy/':['Kapesní platformy. Laboratoř do kapsy.','Flipper Zero, Flipper ONE a LILYGO již od {p}.','Rádio, NFC, osciloskop i Linux v jednom zařízení.'],
  '/esp32-a-vyvojove-desky/':['ESP32 a vývojové desky. Postavte si vlastní.','Desky LILYGO, M5Stack a Waveshare již od {p}.','S displejem, klávesnicí nebo jako startovací sada.'],
  '/radiove-a-iot-moduly/':['Rádiové a IoT moduly. Ať si zařízení povídají.','LoRa moduly LILYGO již od {p}.','Pro senzory, měření na dálku i vlastní IoT projekty.'],
  '/chytra-elektronika/':['Chytrá elektronika. Pomocník na každý den.','Chytré brýle s překladem již od {p}.','Brýle, které hrají, překládají i fotí.'],
  '/chytre-bryle/':['Chytré brýle. Překladatel na nose.','Brýle s překladem a kamerou již od {p}.','Hudba, hovory a překlad přímo v obroučkách.'],
  '/merici-technika-a-naradi/':['Měřicí technika. Přesně na každou práci.','Multimetry, vlhkoměry a teploměry již od {p}.','Pro dílnu, stavbu i domácnost.'],
  '/elektricka-mereni/':['Elektrická měření. Bez dohadů.','Multimetry a testery součástek již od {p}.','Napětí, proud, součástky i USB nabíjení pod kontrolou.'],
  '/vzdalenost--svetlo-a-zvuk/':['Vzdálenost, světlo a zvuk. V číslech.','Dálkoměry, luxmetry a hlukoměry již od {p}.','Laserem na desítky metrů, světlo i hluk na displeji.'],
  '/teplota-a-termokamery/':['Teplota. Na dálku a hned.','Bezkontaktní teploměry již od {p}.','Radiátor, motor i jídlo změříte bez dotyku.'],
  '/dilenske-naradi/':['Dílenské nářadí. Na desetinu milimetru.','Posuvná měřítka a tloušťkoměry již od {p}.','Pro dílnu, modeláře i kontrolu laku auta.'],
  '/vlhkost-a-kvalita-vody/':['Vlhkost a voda. Víte, na čem jste.','Vlhkoměry a testery vody již od {p}.','Dřevo, zdivo, pH i kvalita vody.'],
  '/proudeni-vzduchu/':['Proudění vzduchu. Změřte vítr i průvan.','Digitální anemometry již od {p}.','Pro větrání, klimatizace i venkovní měření.'],
  '/mikroskopy/':['Mikroskopy. Svět zblízka.','Digitální mikroskopy již od {p}.','Pro děti, sběratele i opravy elektroniky.'],
  '/endoskopy-a-inspekcni-kamery/':['Endoskopy. Podívejte se, kam nevidíte.','Inspekční kamery s displejem i Wi-Fi již od {p}.','Do motoru, potrubí i za zeď.'],
  '/endoskopy-s-displejem/':['Endoskopy s displejem. Obraz hned v ruce.','Inspekční kamery s vlastním displejem již od {p}.','Bez telefonu, s kabelem až 5 m.'],
  '/wi-fi-a-usb-endoskopy/':['Wi-Fi endoskopy. Obraz v telefonu.','Endoskopy pro telefon již od {p}.','Kamera 5,5 mm na 5 m kabelu.'],
  '/prakticke-vychytavky/':['Praktické vychytávky. Malé věci, velká pomoc.','Huby, adaptéry a tiskárny již od {p}.','Do auta, k počítači i na cesty.'],
  '/tisk-a-stitky/':['Tisk a štítky. Kdykoli a kdekoli.','Kapesní termotiskárna již od {p}.','Štítky, poznámky i obrázky bez inkoustu.'],
  '/usb-rozbocovace-a-adaptery/':['USB a adaptéry. Víc portů, méně starostí.','USB huby a adaptéry již od {p}.','Pro notebook, tablet i CarPlay v autě.'],
  '/auto-diagnostika/':['Diagnostika auta. V telefonu.','OBD2 diagnostika již od {p}.','Chybové kódy a data z motoru přes Bluetooth.'],
  '/designove-gadgety/':['Designové gadgety. Na stůl i do pokoje.','Pixelové displeje a hodiny již od {p}.','Čas, animace i vlastní pixel art.'],
  '/pixelove-displeje-a-hodiny/':['Pixelové displeje. Retro, které baví.','Pixelové hodiny a displeje již od {p}.','Budík, animace i vlastní obrázky.'],
  '/projektory-a-obraz/':['Obraz bez kabelů. Z telefonu na televizi.','Bezdrátové HDMI adaptéry již od {p}.','Fotky, videa i prezentace na velké obrazovce.'],
  '/bezdratovy-prenos-obrazu/':['Bezdrátový přenos obrazu. Jednoduše.','Bezdrátové HDMI adaptéry již od {p}.','Zapojíte do HDMI a promítáte z telefonu.'],
  '/prislusenstvi/':['Příslušenství. Ať vše funguje naplno.','Moduly a spotřební materiál již od {p}.','Wi-Fi deska pro Flipper Zero i papír do tiskáren.'],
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
 function money(n,cur){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' '+cur}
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

 function build(){
  var lg=lang(),S=L[lg]||L.cs,t=T[base];
  var h1=document.querySelector('#content h1');
  var price=data.min?money(data.min,data.cur):'';
  var sec=el('section','okla-catban');sec.id='okla-catban';
  sec.setAttribute('aria-label',(h1?h1.textContent.trim():'')||'Kategorie');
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
  var pics=el('div','okla-catban__pics okla-catban__pics--'+data.picks.length);
  data.picks.forEach(function(p){
   var a=el('a','okla-catban__pic');a.href=p.href;a.setAttribute('aria-label',p.name);
   var im=el('img');im.src=p.src;im.alt='';im.width=423;im.height=318;im.decoding='async';
   /* a few shop photos have a mirror reflection on the floor under the product: the picture is cut where the
      product ends (the share of the picture's height, measured on the photos) */
   var cut=null;FLOOR.forEach(function(f){if(f[0].test(p.src))cut=f[1]});a.__cut=cut;
   if(cut){var g='linear-gradient(180deg,#000 0,#000 '+cut+'%,transparent '+(cut+0.8)+'%)';im.style.setProperty('-webkit-mask-image',g,'important');im.style.setProperty('mask-image',g,'important')}
   im.addEventListener('load',fit);
   a.appendChild(im);pics.appendChild(a);
  });
  sec.appendChild(pics);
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
 /* All the banner's products come out about as big as each other (the photos leave the product a different share of the
    picture: a coil of cable fills it, a small camera sits in a lot of white): each photo's product is measured (where it
    is not white), and every product is drawn so that its larger side is the same size - as large as the banner allows.
    None of them ever reaches out of the banner or near its edges (EDGE px stay free), nor into its neighbour (they are
    laid out in a row by their measured edges, not by their pictures' boxes). */
 var EDGE=32,ro=null;
 function measure(a){
  if(a.__box!==undefined)return;
  a.__box=null;
  var im=a.querySelector('img');if(!im)return;
  var t=new Image();t.crossOrigin='anonymous';
  t.onload=function(){
   try{
    var W=160,H=Math.max(1,Math.round(W*t.naturalHeight/t.naturalWidth)),c=document.createElement('canvas');c.width=W;c.height=H;
    var g=c.getContext('2d');g.drawImage(t,0,0,W,H);var d=g.getImageData(0,0,W,H).data;
    var x0=W,y0=H,x1=-1,y1=-1,ylim=a.__cut?Math.floor(H*a.__cut/100):H;
    for(var y=0;y<ylim;y++)for(var x=0;x<W;x++){var i=(y*W+x)*4;if(Math.min(d[i],d[i+1],d[i+2])<236&&d[i+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
    /* the photo is drawn with object-fit:contain in a 4:3 box: its place in the box */
    var bw=1,bh=1,ar=t.naturalWidth/t.naturalHeight;if(ar>4/3)bh=(4/3)/ar;else bw=ar/(4/3);
    if(x1>x0&&y1>y0)a.__box=[(1-bw)/2+bw*x0/W,(1-bh)/2+bh*y0/H,(1-bw)/2+bw*(x1+1)/W,(1-bh)/2+bh*(y1+1)/H];
   }catch(e){}
   fit();
  };
  t.onerror=function(){fit()};
  t.src=im.currentSrc||im.src;
 }
 function fit(){
  if(!banner||!banner.isConnected)return;
  edge();
  var br=banner.getBoundingClientRect(),box=banner.querySelector('.okla-catban__pics');if(!br.height||!box)return;
  var pics=[].slice.call(banner.querySelectorAll('.okla-catban__pic')),rows=[];
  pics.forEach(function(a){
   measure(a);
   var im=a.querySelector('img'),r=a.getBoundingClientRect();if(!im||!r.height||!r.width)return;
   var b=a.__box||[0,0,1,1];
   rows.push({im:im,b:b,r:r,w:(b[2]-b[0])*r.width,h:(b[3]-b[1])*r.height});
  });
  if(!rows.length)return;
  /* one size for all (each product's larger side), as large as the banner allows: the products stand in a row across
     the pictures' area (from its left edge to EDGE px off the banner's right edge), GAP px apart, on the banner's middle
     line, EDGE px free above and under them */
  /* (phones: the pictures stand above the text, so their own area is the frame, with a narrower margin) */
  var pb=box.getBoundingClientRect(),phone=!window.matchMedia('(min-width:768px)').matches,M=phone?10:EDGE;
  var left=phone?pb.left+M:pb.left,right=phone?pb.right-M:br.right-M,span=right-left,GAP=Math.max(phone?14:24,span*0.05);
  var top=phone?pb.top:br.top,height=phone?pb.height:br.height;
  var tw=0,th=0;rows.forEach(function(o){var u=1/Math.max(o.w,o.h);tw+=o.w*u;th=Math.max(th,o.h*u)});
  var S=Math.min((span-GAP*(rows.length-1))/tw,(height-2*(phone?4:M))/th);
  var x=left+(span-(tw*S+GAP*(rows.length-1)))/2,mid=top+height/2;
  rows.forEach(function(o){
   var k=Math.max(0.4,S/Math.max(o.w,o.h)),cx=o.r.left+o.r.width/2,cy=o.r.top+o.r.height/2;
   var pcx=o.r.left+o.r.width*(o.b[0]+o.b[2])/2,pcy=o.r.top+o.r.height*(o.b[1]+o.b[3])/2,w=o.w*k;
   var dx=(x+w/2)-cx-(pcx-cx)*k,dy=mid-cy-(pcy-cy)*k;x+=w+GAP;
   o.im.style.setProperty('transform','translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px) scale('+k.toFixed(3)+')','important');
   /* the picture's white beyond the product is cut away, so the enlarged picture never covers the text or "Kup teď"
      (nor takes their clicks) */
   var P=1.5,c=o.b.map(function(v){return Math.max(0,Math.min(100,v*100))});
   o.im.style.setProperty('clip-path','inset('+Math.max(0,c[1]-P).toFixed(1)+'% '+Math.max(0,100-c[2]-P).toFixed(1)+'% '+Math.max(0,100-c[3]-P).toFixed(1)+'% '+Math.max(0,c[0]-P).toFixed(1)+'%)','important');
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
 load().then(function(d){
  if(d){window.__oklaCatData=d;try{document.dispatchEvent(new CustomEvent('okla:catdata'))}catch(e){}}
  if(!d||!d.picks.length)return;
  data=d;place();
  var queued=false;
  try{new MutationObserver(function(){if(queued)return;queued=true;setTimeout(function(){queued=false;place()},60)}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true})}catch(e){}
 });
})();
