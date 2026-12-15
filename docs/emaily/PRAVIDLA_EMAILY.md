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

## 2. Barvy (z `public/v91/core/okla_tokens.css`)

| Role | Hodnota | Použití |
|---|---|---|
| Nadpisy, hodnoty | `#212121` | H1, H2, tučné hodnoty, ceny |
| Text | `#4d4d4d` | odstavce (jako `body` webu) |
| Popisky | `#6e6e6e` | meta řádek, popisky v tabulkách, malý text (5,1 : 1 na bílé) |
| Odkaz / značka | `#0859d8` | odkazy, ikony |
| Hlavní tlačítko | `#0571de`, text `#ffffff` | jedno hlavní CTA na e-mail (4,75 : 1) |
| Dlaždice | `#eef0f3` | šedé dlaždice s ikonou (jako Alza) |
| Box | `#f5f6f8`, linka `#dfe3e8` | informační box (platba, kupón, přihlášení) |
| Úspěch | text `#2f6b00` na `#e9f3e1` | štítek „Přijato“, „Odesláno“, „Zaplaceno“ |
| Upozornění | text `#8a4100` na `#fdf0e3` | štítek „Čeká na platbu“, „Zrušeno“ |
| Cena | `#c51718` | jen cena v akci (kupón); jinak ceny `#212121` |

Zakázáno:
- `#0094e7` samotné;
- text na žluté jiný než černý;
- šedá světlejší než `#6e6e6e` pro text;
- barva jako jediný nositel informace (štítek má vždy i slovo).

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
- Rádius: tlačítko a box 8 px, dlaždice 10 px. Outlook pro Windows rohy nezaobluje, a to je
  přijatelné.

## 5. Komponenty (každý e-mail jen z nich)

1. **Preheader:** skrytý `div` s jednou větou, která se ukáže v náhledu schránky.
2. **Meta řádek:** vlevo „Objednávka č. **X**“, vpravo datum (`#6e6e6e`, 13 px). Jen u e-mailů
   k objednávce.
3. **Štítek stavu:** zaoblený, text i barva (úspěch nebo upozornění).
4. **H1 a úvodní odstavec:** oslovení „Dobrý den,“ a dvě až tři věty o tom, co se stalo a co bude dál.
5. **Hlavní tlačítko:** buňka `bgcolor` s odkazem uvnitř (funguje i bez CSS), min. výška 48 px,
   nejvýš jedno na e-mail.
6. **Dlaždice:** tři šedé dlaždice s ikonou 32 px a popiskem. Jsou to odkazy na rozcestník
   (sledování, moje objednávky, podpora…).
7. **H2 sekce** s linkou nahoře pro oddělení bloků.
8. **Info box:** šedý box pro platební údaje, kupón a přihlašovací údaje.
9. **Tabulka popisek–hodnota:** popisek `#6e6e6e` 13 px (šířka 120 px, v adresách 80 px), hodnota `#212121` 15 px.
10. **Podpis:** sdílená část `signature`, která je ve všech e-mailech stejná. Obsahuje pozdrav, tým,
    kontakt info@okla.cz a odkazy Doprava a platba · Reklamace · Vrácení zboží.

## 6. Obrázky a ikony

- Jen PNG nebo JPG s absolutní `https://` adresou, atributy `width` a `height`, `alt`
  a `style="display:block;border:0"`. Žádné SVG, žádné obrázky na pozadí, žádný text v obrázku.
- Ikony leží v repozitáři v `public/v91/img/email/*.png` (96×96, zobrazené na 32 px, modrá `#0859d8`
  na průhledném pozadí). Odkazují se přes jsDelivr s **pevným SHA commitu**, nikdy přes `@main`.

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

## 8. Tmavý režim

- Gmail a Outlook tmavý režim vynucují inverzí barev, kterou nejde vypnout. Proto:
  - text nikdy nepatří do obrázku;
  - ikony jsou středně modré na průhledném pozadí, takže jsou čitelné na bílé i na tmavé;
  - tlačítko má plnou modrou výplň s bílým textem a inverzi přežije;
  - štítky stavu mají světlou výplň a tmavý text, po inverzi naopak, a obojí je čitelné.
- Test: každý e-mail se v náhledu zobrazí i s filtrem `invert(1) hue-rotate(180deg)` (simulace
  Gmailu a Outlooku) a zkontroluje se čitelnost.
- **Logo** obalu nesmí mít průhledné pozadí s tmavými částmi: v tmavém režimu by na tmavém podkladu
  zmizelo. Pro e-maily se nahrává `docs/emaily/email-logo-bile-pozadi.png` (logo na bílém podkladu).
- Odkazy, které vkládá Shoptet, a patička obalu mají barvu Moderny `#f5756c`. Každý fragment proto končí
  blokem `<style>a:not([style]),a[style*="f5756c"]{color:#0859d8 !important}</style>`. Klienti, kteří
  `<style>` v těle čtou (Apple Mail, iOS, Thunderbird, Outlook.com), je přebarví na modrou; Gmail je
  nechá lososové. Naše vlastní odkazy mají barvu vždy inline.

## 9. Předměty

- Zákaznické: „Co se stalo – #WEBSITE_NAME#“, např. „Objednávka #ORDER_CODE# přijata – #WEBSITE_NAME#“.
  Krátké (do ~50 znaků bez proměnných), nejdůležitější slovo první.
- Pro obchod (admin): ponechat prefix `[#WEBSITE_NAME#]` kvůli filtrům ve schránce.

## 10. Postup změny

1. Uprav `docs/emaily/build.mjs`, pak spusť `node docs/emaily/build.mjs`. Vzniknou:
   - `docs/emaily/out/*.html`: fragment k vložení do Shoptetu;
   - `docs/emaily/nahled/*.html`: náhled v obalu Moderna s ukázkovými daty;
   - `docs/emaily/nahled/index.html`: galerie.
2. Zkontroluj náhled na 640, 375 a 320 px a v tmavém režimu (galerie `nahled/index.html`). Kontrola
   `lint` musí projít bez chyb. Hlídá proměnné mimo originál, `#0094e7`, MSO podmínky, flex/grid,
   obrázky bez rozměrů a `alt`, relativní odkazy, písmo pod 12 px a odkazy „zde“.
3. Test editorem: v otevřené šabloně v adminu spusť pro každý fragment `tinymce.activeEditor.setContent()`
   a `getContent()`, výsledek ulož do složky a spusť `node docs/emaily/build.mjs --tiny <složka>`.
   Náhled pak ukazuje přesně to, co Shoptet uloží. Původní obsah editoru vrať a stránku neukládej.
   (2026-12-15: všech 39 fragmentů prošlo beze změny struktury i proměnných.)
4. Před uložením do Shoptetu ulož zálohu původního obsahu (`zalohy/emaily/`).
5. Vlož fragment do editoru přes *Zdrojový kód* (ne vizuálně). Ulož a pošli si testovací objednávku.
