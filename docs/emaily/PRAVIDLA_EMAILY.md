# Okla.cz – pravidla HTML e-mailů

Platí pro všechny e-maily, které posílá Shoptet: systémové akce, stavy objednávek, informační e-maily
a části šablon. Každý nový nebo upravený e-mail se staví z komponent níže a generuje se skriptem
`docs/emaily/build.mjs`, nikdy se nepíše ručně v editoru Shoptetu.

## 1. Jak Shoptet e-mail skládá (zjištěno 2026-12-15)

- **Obal** (`Nastavení → Emaily → Vzhled emailů`) dodává `<head>`, šedé pozadí, bílou kartu, logo
  (`email-logo.png`, 534×138, zobrazené na 200 px) a patičku „E-mail odeslán z Okla.cz“.
  Na obal se nedá sáhnout, volí se jen šablona:
  - **Moderna:** MJML, 600 px, responzivní; její CSS je bez `!important`, takže inline styly vyhrávají.
    **Používat tuto.**
  - **Gotika:** 800 px se stínovou grafikou. Přes `!important` vnucuje písmo Noto Sans, H1 18 px
    VERZÁLKAMI a tabulkám 13 px, čímž naše styly přebije. Nepoužívat.
- **Obsah** e-mailu je HTML v editoru TinyMCE 4.6 s filtrem `valid_elements: *[*]`. Tabulky, atributy
  i inline styly projdou. Ověřené chování:
  - Podmíněné komentáře `<!--[if mso]>` rozbije (vloží mezeru za `<!--`), proto **žádné MSO podmínky
    ani VML**.
  - Holý text a inline prvky v kořeni zabalí do `<p>`. Blokové proměnné (`#TEMPLATE.…#`, `#EMAIL.…#`)
    proto vkládej vždy do `<div>`.
  - `<style>` zachová, ale Gmail a část aplikací ho v těle zahodí. Smí jen *vylepšovat*, nikdy nést
    vzhled.
  - Diakritiku převede na pojmenované entity (`&aacute;`), což je v pořádku.
- **Proměnné** mají tvar `#NAZEV#`. Shoptet je dosazuje až při odeslání. **Používej jen proměnné, které
  už v dané akci v Shoptetu jsou** (záloha `zalohy/emaily/emaily_puvodni_*.json`); veřejný seznam
  neexistuje a jiná proměnná se nemusí nahradit.
- Bloky, které generuje Shoptet (`#TEMPLATE.orderContent#`, `#ABANDONED_CART#`, `#PRODUCT_RATING#`,
  `#FAVORITE_PRODUCT#`, `#SHOPTET_PAY_ONLINE_PAYMENT_BUTTON#`, `#ORDER_STOREFRONT_DETAIL_BUTTON#`,
  `#PASSWORD_LINK#`, `#ORDER_LINK#`, `#SHIPMENT_DETAIL_URL#`, `#QR_CODE#`), nestylujeme. Jen je obalíme
  a dáme jim prostor.
- Šablony jsou po jazycích (`dataLanguage=cs`). Tato sada je čeština; ostatní jazyky se upravují
  zvlášť.

## 2. Barvy (z `public/v91/core/okla_tokens.css`; upraveno podle zadání 2026-12-15)

E-mail je **bílý**. Struktura se dělá jednou světle šedou plochou `#f5f5f7` se zaoblením 14 px (jako mobilní košík okla.cz), nikdy rámečkem.

| Role | Hodnota | Použití |
|---|---|---|
| Text | `#1d1d1f` | odstavce, hodnoty, ceny (stejně jako mobilní košík): text je černý |
| Nadpisy sekcí | `#00275a` | H2 („Vaše objednávka“…) a údaj v hlavičce vpravo, jako u Alzy |
| Popisky | `#4d4d4d` | meta řádek, popisky v tabulkách, malý text (téměř černá, 8,5 : 1) |
| Odkaz | `#0859d8` | odkazy, linkové ikony |
| Hlavní tlačítko | `#0859d8`, text `#ffffff`, kapsle (rádius 999 px), přes celou šířku, 17 px tučně | jako „Pokračovat“ v mobilním košíku; jedno na e-mail |
| Šedá plocha | `#f5f5f7`, rádius 14 px, bez rámečku | karty produktů, souhrn, dlaždice a info boxy (jako mobilní košík) |
| Cena celkem | `#0859d8`, 20 px tučně | jako „K úhradě“ v košíku |
| Dělicí linka | `#dfe3e8`, 1 px | pod meta řádkem a nad sekcemi |
| Přerušovaná linka | `1px dashed #cfd4db` (jako mobilní košík) | občas: nad podpisem a v boxu Platba převodem nad údaji k platbě |
| Stav | barevný tučný text 15 px nad H1, bez rámečku a výplně (jako „Připravujeme“ u Alzy) | oranžová `#b35400` Připravujeme / Čeká na platbu / Čeká na schválení; zelená `#2f800a` Odesláno / Zaplaceno / Schváleno; modrá `#0859d8` nové zprávy pro obchod; červená `#c51718` Zrušeno |

Zakázáno:
- **modrý rámeček (outline) kdekoli**: plochy jsou jen šedé `#f5f5f7` bez rámečku (rozhodnutí 2026-12-15);
- jiná šedá nebo barevná výplň než `#f5f5f7` a modré tlačítko;
- `#0094e7` samotné;
- text na žluté jiný než černý;
- šedý text světlejší než `#4d4d4d`;
- barva jako jediný nositel informace (štítek má vždy i slovo).

**Okla není plátce DPH** (admin: `isVatPayer: false`). V textech e-mailů se DPH nikdy nezmiňuje (žádné „cena s DPH“ ani „bez DPH“).

## 3. Písmo a velikosti

- Text: `'Open Sans',Arial,Helvetica,sans-serif`. Nadpisy: `Roboto,'Open Sans',Arial,Helvetica,sans-serif`.
  Webfonty se nenačítají; v Outlooku a Gmailu se uplatní Arial.
- H1 24/30 px 700, H2 17/24 px 700, text 15/23 px, malý text 13/19 px, popisky v tabulce 13 px.
  Nic menšího než 12 px.
- Tučně jen 700: Arial nemá 600 a dopadl by nepředvídatelně.
- Česká typografie:
  - nezlomitelná mezera po jednopísmenných předložkách a spojkách (`v&nbsp;`, `s&nbsp;`, `k&nbsp;`,
    `a&nbsp;`, `o&nbsp;`, `u&nbsp;`, `z&nbsp;`) a v číslech a částkách;
  - pomlčka `–`;
  - oslovení „vy/vaše“ s malým písmenem (jako na webu).

## 4. Rozvržení

- Obsah se vkládá do karty Moderny s vnitřním okrajem 20 px, tedy **560 px na PC a 280 px
  na nejužším mobilu (320 px)**. Vše musí fungovat plynule bez media queries.
- Pouze tabulky `role="presentation"` s `width="100%"`, `cellpadding="0" cellspacing="0" border="0"`.
  Žádný flex, grid, float, position ani záporné marginy.
- Mezery se dělají paddingem buněk. Marginy jen u `<p>` a nadpisů, a to vždy inline (obal Moderny
  dává `p` margin 13 px).
- Sloupce, které se mají na mobilu složit pod sebe: `<div style="display:inline-block;width:100%;max-width:270px;vertical-align:top">`
  (hybridní technika; Outlook je složí vždy, což nevadí).
- Řádek tří dlaždic zůstává vedle sebe i na mobilu (3 × ~88 px). Popisek má max. 2 řádky po ~11
  znacích.
- Rádius: tlačítko kapsle, box, dlaždice a karta produktu 14 px. Outlook pro Windows rohy nezaobluje, a to je
  přijatelné.

## 5. Komponenty (každý e-mail jen z nich)

1. **Preheader:** skrytý `div` s jednou větou, která se ukáže v náhledu schránky.
2. **Hlavička (jednoduchá):** vlevo nahoře logo okla.cz (116 × 49 px, odkaz na web), vpravo údaj
   k e-mailu: „Objednávka: **X**“ a pod ním „ze dne …“ nebo „zásilka …“. E-maily bez objednávky mají
   vpravo odkaz „Zákaznická podpora“, e-maily pro obchod šedé „Oznámení pro obchod“. Pod hlavičkou
   linka `#dfe3e8`. Generátor ji doplní do každého e-mailu sám (třída `okla-hdr`). Logo obalu Shoptetu
   se proto nahrazuje průhledným obrázkem 200 × 1 px (`email-logo-prazdne.png`), jinak by byla loga dvě.
3. **Stav:** barevné tučné slovo nad H1 (viz tabulka barev), barva nikdy sama bez slova.
4. **H1 a úvodní odstavec:** oslovení „Dobrý den,“ a dvě až tři věty o tom, co se stalo a co bude dál.
5. **Hlavní tlačítko:** modrá kapsle přes celou šířku jako na mobilním webu, buňka `bgcolor`
   s odkazem `display:block` uvnitř (funguje i bez CSS), výška 54 px, nejvýš jedno na e-mail.
6. **Dlaždice (jako u Alzy):** šedá plocha, barevný piktogram 44 px vlevo, vpravo tučný podtržený
   odkaz `#00275a` 14 px. Na šířku tři vedle sebe (max. 184 px), na mobilu pod sebou přes celou šířku
   (media dotaz v bloku stylu; Gmail ho nečte a dá je pod sebe po 184 px na střed). Odkaz je zvlášť
   na piktogramu a zvlášť na textu: TinyMCE odkaz obalující tabulku zahodí. **Vždy přesně tři dlaždice**
   (kvůli symetrii, pokyn uživatele). **Reklamace, vrácení zboží ani vrácení peněz nepropagovat**, jen
   v e-mailech, které jsou přímo o vrácení (žádost o vrácení, štítek pro vrácení). Sady:
   objednávka, všechny stavy včetně storna: Sledovat objednávku · Moje objednávky · Zákaznická podpora;
   odeslání: Moje objednávky · Doprava a platba · Zákaznická podpora (sledování je v tlačítku);
   žádost o vrácení: Vrácení zboží · Moje objednávky · Zákaznická podpora; registrace: Moje objednávky · Doprava
   a platba · Zákaznická podpora; opuštěný košík: Doprava a platba · Obchodní podmínky · Zákaznická podpora.
7. **H2 sekce** s linkou nahoře pro oddělení bloků.
8. **Info box:** šedá plocha s nadpisem, před kterým je piktogram 44 px (`h3i`): Platba převodem (05),
   Přihlašovací údaje (09), Jak postupovat (08), Sledování u dopravce (07), Faktura v příloze (04),
   Kupón má piktogram 56 px na střed. E-maily bez dlaždic a boxů mají
   piktogram 56 px nad nadpisem (`hero`): ověření e-mailu a newsletter (11), nové heslo (09), doklad (04).
9. **Tabulka popisek–hodnota:** popisek `#6e6e6e` 13 px (šířka 120 px, v adresách 80 px), hodnota `#212121` 15 px.
10. **Podpis:** sdílená část `signature`, ve všech e-mailech stejná: „S přáním pěkného dne,“ a tučně
    „Zákaznická podpora Okla.cz“, pod tím kontakt info@okla.cz a odkazy Doprava a platba · Obchodní podmínky ·
    Moje objednávky.
12. **Seznam produktů (jako 1. krok košíku na mobilu):** `#TEMPLATE.orderContent#` (a `#ABANDONED_CART#`,
    `#FAVORITE_PRODUCT#`) je obalený `<div class="okla-oc">` s šedou kartou `#f5f5f7`, rádius 14 px.
    Markup řádků skládá Shoptet, takže zbytek dělá blok `<style>`: každý produkt vlastní karta
    (obrázek 68 px bez bílého podkladu, `mix-blend-mode:multiply` jako v košíku, takže bílé pozadí fotky splyne s kartou; název 15 px tučně, popisky 13 px `#4d4d4d`, cena vpravo 18 px tučně),
    doprava, platba a souhrn jedna karta pod nimi, „Cena celkem“ modře 20 px. Produkt se pozná podle
    inline `font-size:11px` na řádku (souhrnné řádky ho nemají). Gmail styl nečte a ukáže celý seznam
    v jedné šedé kartě se standardními řádky Shoptetu.
13. **Pozadí obalu:** Moderna má kolem karty šedou `#F2F2F2` a pod kartou patičku „E-mail odeslán
    z Okla.cz“. Rozvržení i stín karty (jde dolů) zůstávají, jak je dává Shoptet; blok stylu jen zesvětlí
    šedou na `#fafafa`. Gmail styl nečte a nechá `#F2F2F2`.
11. **QR platba:** `#QR_CODE#` v bloku `<div class="okla-qr">` **pod** šedým boxem „Platba převodem“, přímo na bílém
    e-mailu, s popiskem. **QR kód nikdy nemá vlastní pozadí** (pokyn uživatele 2026-12-15): žádná šedá plocha, rámeček,
    podložka ani filtr. Blok `<style>` ho jen zvětší na 200 px.
    Shoptet QR (i `#BANK_ACCOUNT#`) vyplní, jen když má měna CZK v `Nastavení → Měny → CZK` vyplněný bankovní účet
    a IBAN. Bez nich je QR i číslo účtu prázdné (stav 2026-12-15).

## 6. Obrázky a ikony

- Jen PNG nebo JPG s absolutní `https://` adresou, atributy `width` a `height`, `alt`
  a `style="display:block;border:0"`. Žádné SVG, žádné obrázky na pozadí, žádný text v obrázku.
- **Piktogramy** jsou barevné 3D ikony od uživatele (`D:\Okla-retro-15-piktogramu.zip`, 512 px):
  `public/v91/img/email/pikto-NN-nazev.png`, oříznuté a zmenšené na 120×120, zobrazené 40–56 px,
  přes jsDelivr s pevným SHA (`@6c77cbe…`). 01 sledovat objednávku, 02 upravit objednávku (= Moje
  objednávky), 03 stornovat objednávku, 04 faktura, 05 platba, 06 expedice (= Doprava a platba),
  07 sledování zásilky, 08 vrácení zboží, 09 bezpečný nákup, 10 záruka (= Reklamace), 11 e-mail,
  12 zákaznická podpora, 13 výměna zboží, 14 termín doručení, 15 refundace.
  - 03, 13 a 14 zatím nikde nejsou: Shoptet nemá zákaznické storno, výměnu ani termín doručení
    jako proměnnou. Odkaz na neexistující funkci se nevymýšlí.
  - Linkové ikony `linka-*.png` a plné `ikona-*.png` se už nepoužívají.
- **Logo** je aktuální logo webu „okla.cz“ s obloukem, v hlavičce vlevo nahoře:
  `public/v91/img/email/logo-okla-email.png` (348×148 na bílém podkladu, zobrazené 116×49, jsDelivr
  `@bd171dc…`). „Logo pro e-maily“ v Shoptetu se nahradí průhledným `docs/emaily/email-logo-prazdne.png`.
  Staré logo se čtverečkem (`email-logo.png`) se nepoužívá; `email-logo-okla.png` je záloha pro případ,
  že by se hlavička vracela do obalu.

## 7. Odkazy

- Vždy absolutní `https://www.okla.cz/…`. Proměnné URL (`#LOGIN_URL#`, `#CART_URL#`…) přímo
  v `href`.
- Bez měřicích parametrů. Odkaz musí mít popisek, který dává smysl i bez okolí (ne „zde“).
- Stránky, které existují (ověřeno 200):
  - `/stav-objednavky/?code=…`
  - `/kontakt/`
  - `/doprava-a-platba/`
  - `/reklamacni-rad/`
  - `/vraceni-zbozi-a-odstoupeni/`
  - `/obchodni-podminky/`
  - `/klient/objednavky/` (přesměruje na přihlášení)
  - `/kosik/`

## 8. Jen světlá varianta

- E-maily mají jedinou, pevnou bílou variantu; tmavá se nenavrhuje ani netestuje (rozhodnutí 2026-12-15).
- Blok stylu začíná `:root{color-scheme:light only;supported-color-schemes:light only}`. Apple Mail
  a iOS pak e-mail neztmaví. Gmail a Outlook ztmavují podle nastavení uživatele samy a obsah e-mailu
  jim to zakázat neumí; proto logo leží na bílém podkladu a text nikdy není v obrázku.
- Odkazy, které vkládá Shoptet, a patička obalu mají barvu Moderny `#f5756c`. Blok stylu je přebarví
  na `#0859d8` (Apple Mail, iOS, Thunderbird, Outlook.com); Gmail je nechá lososové. Naše vlastní
  odkazy mají barvu vždy inline.

## 9. Předměty

- Zákaznické: „Co se stalo – #WEBSITE_NAME#“, např. „Objednávka #ORDER_CODE# přijata – #WEBSITE_NAME#“.
  Krátké (do ~50 znaků bez proměnných), nejdůležitější slovo první.
- Pro obchod (admin): ponechat prefix `[#WEBSITE_NAME#]` kvůli filtrům ve schránce.

## 10. Postup změny

1. Uprav `docs/emaily/build.mjs`, pak spusť `node docs/emaily/build.mjs`. Vzniknou:
   - `docs/emaily/out/*.html`: fragment k vložení do Shoptetu;
   - `docs/emaily/nahled/*.html`: náhled v obalu Moderna s ukázkovými daty;
   - `docs/emaily/nahled/index.html`: galerie.
2. Zkontroluj náhled na 640, 375 a 320 px (galerie `nahled/index.html`). Kontrola
   `lint` musí projít bez chyb. Hlídá proměnné mimo originál, `#0094e7`, MSO podmínky, flex/grid,
   obrázky bez rozměrů a `alt`, relativní odkazy, písmo pod 12 px a odkazy „zde“.
3. Test editorem: v otevřené šabloně v adminu spusť pro každý fragment `tinymce.activeEditor.setContent()`
   a `getContent()`, výsledek ulož do složky a spusť `node docs/emaily/build.mjs --tiny <složka>`.
   Náhled pak ukazuje přesně to, co Shoptet uloží. Původní obsah editoru vrať a stránku neukládej.
   (2026-12-15: všech 39 fragmentů prošlo beze změny struktury i proměnných.)
4. Před uložením do Shoptetu ulož zálohu původního obsahu (`zalohy/emaily/`).
5. Vlož fragment do editoru přes *Zdrojový kód* (ne vizuálně). Ulož a pošli si testovací objednávku.

## 11. Stav v Shoptetu (2026-12-15)

- Obal **Moderna** je aktivní (dříve Gotika). „Logo pro e-maily“ je průhledné `email-logo-prazdne.png` (200 × 1):
  Shoptet umí logo jen uprostřed (Moderna i Gotika mají buňku loga 200 px na střed), ale logo musí být
  **vždy vlevo nahoře a údaje vpravo** (pokyn uživatele). Logo okla.cz je proto v hlavičce obsahu každého e-mailu. Původní stav: `Allegro_TVCmall_Handoff/eshop/zalohy/emaily/`.
- Uloženo a ověřeno zpětným načtením: 27 systémových e-mailů, 6 částí šablon, stav Vyřízena,
  3 informační e-maily. Stavy Vyřizuje se (`?statusId=-2&id=2`) a Stornována (`?statusId=-4&id=5`)
  založené na pokyn uživatele, bez příloh.
- Jak se ukládá: systémové e-maily POST na stránku detailu (`X-Inertia`, FormData `dataLanguage, sendIndividual=0,
  code, content, title, action=update, __csrf__`); části, stavy a informační e-maily přes formulář stránky
  a odkaz „Uložit“ (`a.submit-js`), přímý POST vrací 403. Obsah vždy nejdřív projde `tinymce.setContent/getContent`.
