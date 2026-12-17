# Sjednocená grafika OKLA (17. 12. 2026)

Větev `ui/unified-graphics-20261217`, založená na živém commitu `6a7e819f` (tip `ui/compact-price-tiles-20261216`). Na tom commitu běží web, `main` to není.

## Co se změnilo

Skript `node tools/unify/unify_tokens.js` (zkušební běh bez zápisu: `--dry`) upravil 128 ze 175 CSS souborů: všechna zdrojová CSS, která loader načítá, a všechny `public/dist/*.css`.

- **Barvy:** 409 → 176 různých hodnot, 1 600 záměn. Barvy, které se od kanonické liší o méně než ΔE2000 2,3 (okem téměř nerozlišitelné), dostaly kanonickou hodnotu. Mapování je v `tools/unify/colormap.json`. Bílá a černá se s odstíny nikdy neslučují a alfa kanál zůstává.
- **Zaoblení:** 63 → 54 hodnot. Lichá zaoblení jsem posunul na sudou škálu: 3→4, 5→6, 7→8, 9→8, 13→12, 17→16, 25→24 px.
- **Písmo:** 13 → 7 zápisů. Všechny varianty Open Sans jsou teď `"Open Sans",Arial,sans-serif`. Uvnitř `@font-face` zůstává jediný název.
- Mění se jen hodnoty deklarací, selektory ne.

**Ověření na živém webu.** Upravené CSS jsem podstrčil jen v prohlížeči, porovnal computed styles a udělal screenshoty. Testované stránky: hlavní stránka, kategorie `/merici-pristroje/` a detail produktu. U 1 748 + 1 179 + 835 prvků se nezměnila žádná šířka ani výška. Změny jsou jen v odstínech (např. #212121/#222 → #1d1d1f, #164194 → #0642a1, #d72828 → #d71920) a v zaoblení 9px → 8px. Žádné nové chyby při parsování CSS (kontrola přes esbuild).

## Pravidla pro další úpravy

| Účel | Hodnota |
|---|---|
| Primární modrá (CTA, odkazy) | `#0859d8`, hover `#0751c6`, tmavší `#0642a1` / `#053a8c` |
| Navy (nadpisy, tmavý text) | `#0b2540`, tmavší `#081d3a` / `#00275a` |
| Text | `#1d1d1f` (ne #1a1a1a / #212121 / #222) |
| Sekundární text | `#46556a`, `#56657a`, `#6b7280` |
| Linky a rámečky | `#e6ebf2`, `#cdd2da`, `#e5e5ea` |
| Světlá pozadí | `#eef0f3`, `#fbfbfb`, modré `#e8f0fc` |
| Hvězdičky / žlutá | `#ffd538` |
| Skladem / zelená | `#2f800a` |
| Cena / sleva / červená | `#d71920`, `#e0112b` |
| Zaoblení | 4 / 6 / 8 / 10 / 12 / 14 / 16 / 20 px, kruh `50%`, pilulka `999px` (karty a dlaždice 8–12 px) |
| Písmo | `"Open Sans",Arial,sans-serif` (Okla Roboto jen tam, kde je záměrně v kartách) |

**Nová CSS** používají jen hodnoty z této tabulky. Pokud je potřeba nová barva, přidej ji do `colormap.json` a pusť `unify_tokens.js`.

## Pozor

- `node tools/build.js` neodpovídá commitnutému `public/dist`. Už na `6a7e819f` dá rebuild jiný obsah v 7 bundlech (22-product-extras.css, 28-last.css/js, 19-shared.js, 21-polish.js, 26-checkout-skin.js, 29-home-magazine.js): v dist jsou pravidla, která ve zdrojích chybí. Proto skript upravuje zdroje i dist přímo a dist nepřestavuje. Před dalším rebuildem je potřeba ten rozdíl vyřešit, jinak rebuild část živého vzhledu smaže.
- Web načítá kód přes jsDelivr pin v Shoptetu. Změna se projeví až po commitu, pushi a přepnutí pinu na nový commit.
