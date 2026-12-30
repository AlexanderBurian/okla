/* Okla.cz - key specifications, based exclusively on existing product content. */
(() => {
  "use strict";
  if (!document.body.classList.contains("type-product")) return;
  // Inline only the small visual refinement; retain the stable desktop stylesheet.
  const visual = document.createElement("style");
  visual.id = "okla-key-flat-style";
  visual.textContent = "\n/* Flat highlight cards and standalone, transparent technical pictograms. */\n@layer okla-page-surfaces {\n  @media(min-width: 992px) {\n    body.type-product #content #description .okla-key-specs:not(#_#_#_#_#_#_#_#_#_#_#_#_#_#_) {\n      border: 0 !important;\n      padding-bottom: 4px !important;\n      .okla-key-grid {\n        gap: 10px !important;\n        grid-auto-rows: minmax(78px, auto) !important;\n      }\n      &[data-count=\"5\"] .okla-key-grid {\n        grid-template-rows: repeat(2, minmax(78px, 1fr)) !important;\n      }\n      .okla-key-card {\n        grid-template-columns: 39px minmax(0,1fr) 9px !important;\n        gap: 11px !important;\n        padding: 14px 14px !important;\n        border: 0 !important;\n        outline: none !important;\n        box-shadow: none !important;\n        border-radius: 9px !important;\n        background: #f3f5f7 !important;\n        text-decoration: none !important;\n        transition: background-color .15s ease !important;\n      }\n      .okla-key-card:hover {\n        background: #e9eef4 !important;\n      }\n      .okla-key-card:focus-visible {\n        background: #e9eef4 !important;\n        outline: 2px solid #0859d8 !important;\n        outline-offset: 2px !important;\n      }\n      .okla-key-icon {\n        width: 39px !important;\n        height: 39px !important;\n        color: #172436 !important;\n        background: transparent !important;\n        border: 0 !important;\n        border-radius: 0 !important;\n        box-shadow: none !important;\n        padding: 0 !important;\n      }\n      .okla-key-icon svg {\n        height: 34px !important;\n        width: 34px !important;\n        stroke-width: 1.65 !important;\n        overflow: visible !important;\n      }\n      .okla-key-copy { gap: 3px !important; }\n      .okla-key-label { font-size: 14px !important; color: #616d7a !important; }\n      .okla-key-value { font-size: 15.5px !important; font-weight: 700 !important; }\n      .okla-key-arrow {\n        border-top-width: 1.5px !important;\n        border-right-width: 1.5px !important;\n        border-color: #3e4b59 !important;\n        height: 7px !important;\n        width: 7px !important;\n      }\n      .okla-key-feature {\n        grid-template-columns: 42px minmax(0,1fr) 9px !important;\n        grid-template-rows: auto !important;\n        align-content: center !important;\n        gap: 12px !important;\n        padding: 18px !important;\n        background: #eef2f6 !important;\n      }\n      .okla-key-feature .okla-key-icon {\n        grid-column: 1 !important;\n        grid-row: 1 !important;\n        align-self: center !important;\n        height: 42px !important;\n        width: 42px !important;\n        color: #172436 !important;\n        margin: 0 !important;\n      }\n      .okla-key-feature .okla-key-icon svg { height: 39px !important; width: 39px !important; }\n      .okla-key-feature .okla-key-copy {\n        grid-column: 2 !important;\n        grid-row: 1 !important;\n        align-self: center !important;\n        gap: 5px !important;\n      }\n      .okla-key-feature .okla-key-value { font-size: 18px !important; line-height: 1.35 !important; }\n      .okla-key-feature .okla-key-arrow {\n        grid-column: 3 !important;\n        grid-row: 1 !important;\n      }\n    }\n  }\n  @media(min-width: 992px) and (max-width: 1199px) {\n    body.type-product #content #description .okla-key-specs:not(#_#_#_#_#_#_#_#_#_#_#_#_#_#_) {\n      .okla-key-card { grid-template-columns: 31px minmax(0,1fr) 7px !important; gap: 8px !important; padding: 12px 10px !important; }\n      .okla-key-feature { grid-template-columns: 35px minmax(0,1fr) 7px !important; padding: 14px 12px !important; }\n      .okla-key-icon { width: 31px !important; height: 31px !important; }\n      .okla-key-icon svg { width: 29px !important; height: 29px !important; }\n      .okla-key-feature .okla-key-icon { width: 35px !important; height: 35px !important; }\n      .okla-key-feature .okla-key-icon svg { width: 33px !important; height: 33px !important; }\n      .okla-key-label { font-size: 13px !important; }\n      .okla-key-value { font-size: 14px !important; }\n      .okla-key-feature .okla-key-value { font-size: 16px !important; }\n    }\n  }\n}\n";
  if (!document.getElementById(visual.id)) document.head.append(visual);
  const root = document.querySelector("#description");
  if (!root) return;
  const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const clean = e => (e?.textContent || "").replace(/\s+/g," ").trim();
  // Each entry: label matcher, pictogram, priority. No values are inferred.
  const rules = [
    [/^lora|sub.?ghz|rf transceiver|radiov[ey] modul|radiofrekvenc/, "radio", 100],
    [/^osciloskop$|sirka pasma|bandwidth/, "wave", 100],
    [/rozsah mereni|merici rozsah|mereny rozsah|^rozsah$|^mereni$|^zvetseni|opticke zvetseni|maximalni dosah/, "gauge", 99],
    [/^procesor|^cpu|mikrokontroler|^cipset|^soc|^cip$|^mcu/, "chip", 96],
    [/^rozliseni/, "pixels", 95],
    [/citlivost snimace|^kamera|^senzor|^snimac/, "camera", 95],
    [/^presnost|^odchylka|^tolerance/, "target", 92],
    [/^generátor|^generator|generator signalu/, "signal", 91],
    [/^pamet|^flash|^ram|^uloziste|^kapacita pameti/, "memory", 89],
    [/bezdratove|^wi.fi|^wifi|^bluetooth|^bezdratova komunikace/, "wifi", 88],
    [/^nfc|^rfid|^bezkontaktni/, "nfc", 86],
    [/^displej|^obrazovka|^panel|^lcd|^oled/, "screen", 85],
    [/^material|^mereny material|^povrch|^kompatibilita|^podporovane/, "layers", 82],
    [/^prumer sondy|^prumer kamery|^objektiv|^ohniskova|^zorne pole|^sonda/, "lens", 82],
    [/^napeti|^vstupni napeti|^max.*vstupni napeti|stejnosmerne napeti|stridave napeti|^vykon/, "bolt", 80],
    [/^proud|^odpor|^kapacita$|^mereni proudu/, "meter", 79],
    [/^frekvence|^rychlost|^vzorkovaci|^casova zakladna|^vertikalni citlivost/, "signal", 78],
    [/^teplota|^mereni teploty|teplotni rozsah|provozni teplota/, "temperature", 76],
    [/^vlhkost|^mereni vlhkosti|^relativni vlhkost/, "drop", 76],
    [/^napajeni|^baterie|^akumulator|^vydrz|^kapacita baterie/, "battery", 75],
    [/^rozhrani|^pripojeni|^konektor|^port|^usb|^vstup|^vystup/, "port", 74],
    [/^delka|^rozmery|^velikost|^sirka|^vyska|^tloustka|^prumer/, "ruler", 70],
    [/^hmotnost|^vaha/, "weight", 65],
    [/^kryti|^odolnost|^stupen ochrany|^ip kryti/, "shield", 65],
    [/^funkce|^rezim|^režim|^typ|^princip|^kanaly|^pocet kanalu/, "sliders", 63],
    [/^model|^oznaceni/, "tag", 20]
  ];
  // Original simple outline pictograms, consistently sized on a 24 px grid.
  const art = {
    radio:'<path d="M12 12.5V22m-4.5 0h9M8.2 15.1a5.4 5.4 0 0 1 0-7.7m7.6 0a5.4 5.4 0 0 1 0 7.7M4.6 18.3a10 10 0 0 1 0-14.2m14.8 0a10 10 0 0 1 0 14.2"/><circle cx="12" cy="11.3" r="1.7" fill="currentColor" stroke="none"/>',
    wave:'<rect x="2.5" y="3.5" width="19" height="15" rx="2"/><path d="M5 11h3l2.2-4 3.2 8 2-4H19M8.5 22h7M12 18.5V22"/>',
    gauge:'<path d="M4.1 19.8a10 10 0 1 1 15.8 0H4.1ZM12 12.6l4.4-4.3M5.5 13h1.8M12 5.8v1.8m4.7 5.4h1.8"/><circle cx="12" cy="12.6" r="1.65" fill="currentColor" stroke="none"/>',
    chip:'<rect x="4.8" y="4.8" width="14.4" height="14.4" rx="1.7"/><rect x="8.6" y="8.6" width="6.8" height="6.8" rx=".7"/><path d="M8 1.5v3.3m4-3.3v3.3m4-3.3v3.3M8 19.2v3.3m4-3.3v3.3m4-3.3v3.3M1.5 8h3.3M1.5 12h3.3m-3.3 4h3.3M19.2 8h3.3m-3.3 4h3.3m-3.3 4h3.3"/>',
    pixels:'<g fill="currentColor" stroke="none"><circle cx="4.5" cy="4.5" r="1.45"/><circle cx="9.5" cy="4.5" r="1.45"/><circle cx="14.5" cy="4.5" r="1.45"/><circle cx="19.5" cy="4.5" r="1.45"/><circle cx="4.5" cy="9.5" r="1.45"/><circle cx="9.5" cy="9.5" r="1.45"/><circle cx="14.5" cy="9.5" r="1.45"/><circle cx="19.5" cy="9.5" r="1.45"/><circle cx="4.5" cy="14.5" r="1.45"/><circle cx="9.5" cy="14.5" r="1.45"/><circle cx="14.5" cy="14.5" r="1.45"/><circle cx="19.5" cy="14.5" r="1.45"/><circle cx="4.5" cy="19.5" r="1.45"/><circle cx="9.5" cy="19.5" r="1.45"/><circle cx="14.5" cy="19.5" r="1.45"/><circle cx="19.5" cy="19.5" r="1.45"/></g>',
    camera:'<rect x="3" y="5.5" width="18" height="14" rx="2"/><path d="M7.5 5.5 9 3h6l1.5 2.5"/><circle cx="12" cy="12.5" r="4"/><path d="M18 8.5h.1"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1"/>',
    signal:'<path d="M3 19V5m0 14h18M6 13h3V7h5v9h5v-6h2"/>',
    memory:'<path d="M2 6h20v11H2zM5 17v3m3-3v3m3-3v3m3-3v3m3-3v3m3-3v3"/><rect x="4.8" y="9" width="4" height="5" rx=".5"/><rect x="10" y="9" width="4" height="5" rx=".5"/><rect x="15.2" y="9" width="4" height="5" rx=".5"/>',
    wifi:'<path d="M2 8.3a15.4 15.4 0 0 1 20 0M5.7 12.2a10.1 10.1 0 0 1 12.6 0m-9.4 3.9a5 5 0 0 1 6.2 0"/><circle cx="12" cy="20" r="1.35" fill="currentColor" stroke="none"/>',
    nfc:'<rect x="2.8" y="4.5" width="12" height="15" rx="1.8"/><path d="M6.5 15V9.2l4.7 5.8V9.2M16.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
    screen:'<rect x="2" y="3.7" width="20" height="14.5" rx="2.1"/><path d="M8.5 21h7M12 18.2V21M5.2 7.5h2.5"/><circle cx="12" cy="15.9" r=".65" fill="currentColor" stroke="none"/>',
    layers:'<path d="m12 3 10 5.2-10 5.3L2 8.2 12 3Zm-9 10 9 4.8 9-4.8M3 17.5l9 4.5 9-4.5"/>',
    lens:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5"/><path d="m12 2.5 1.8 4.9m7.2.9-5.3 1.8m2 8.7-5-3.5m-8.2 2.6 2.1-5.4M4 5.6l5.2 2.6"/>',
    bolt:'<path d="m13.5 2-9 12h6.2L9.6 22l10-12h-6.2L13.5 2Z"/>',
    meter:'<rect x="5" y="2.5" width="14" height="19" rx="3"/><rect x="8" y="5.5" width="8" height="5" rx="1"/><circle cx="12" cy="15.5" r="2.5"/><path d="M12 15.5l1-1.6M9 19h.1m6 0h.1"/>',
    temperature:'<path d="M9 14.8V5a3 3 0 0 1 6 0v9.8a5 5 0 1 1-6 0Z"/><path d="M12 8v9"/><circle cx="12" cy="18.2" r="1.7"/><path d="M18 6h3m-3 4h2"/>',
    drop:'<path d="M12 2C10 7 5 11 5 15.5a7 7 0 0 0 14 0C19 11 14 7 12 2Z"/><path d="M8.5 15.5a3.5 3.5 0 0 0 3.5 3.5"/>',
    battery:'<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M21 10v4M6 10v4m3-4v4m3-4v4m3-4v4"/>',
    port:'<path d="M12 22V3m-3 3 3-3 3 3m-3 6H7l-2-2m7 6h5l2-2"/><circle cx="5" cy="9" r="1.5"/><rect x="17.5" y="11.5" width="3" height="3" rx=".4"/>',
    ruler:'<path d="m3 16 13-13 5 5L8 21zM8 11l2 2m1-5 2 2m1-5 2 2m-11 7 2 2"/>',
    weight:'<path d="M6 8h12l3 13H3L6 8Z"/><circle cx="12" cy="5.5" r="2.5"/>',
    shield:'<path d="m12 2 8 3.5v6.2c0 4.4-3.2 7.7-8 10.3-4.8-2.6-8-5.9-8-10.3V5.5zM8.5 12l2.5 2.5 4.5-5"/>',
    sliders:'<path d="M3 6h3m5 0h10M3 12h10m5 0h3M3 18h2m5 0h11"/><circle cx="8.5" cy="6" r="2.5"/><circle cx="15.5" cy="12" r="2.5"/><circle cx="7.5" cy="18" r="2.5"/>',
    tag:'<path d="M3 4h8.5L21 13.5 13.5 21 3 10.5Z"/><circle cx="7.5" cy="8" r="1.5"/>',
    detail:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h8M8 17h5"/>'
  };
  const makeIcon = kind => {
    const span = document.createElement("span");
    span.className = "okla-key-icon";
    span.setAttribute("aria-hidden","true");
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + (art[kind] || art.detail) + '</svg>';
    return span;
  };
  const add = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value) node.textContent = value;
    return node;
  };
  function render() {
    if (root.querySelector(".okla-key-specs")) return true;
    const source = root.querySelector(".ok-summary .os-specs, .os-specs");
    if (!source) return false;
    const rows = [...source.querySelectorAll("dl > div, table tr")];
    const seen = new Set();
    const vals = [];
    rows.forEach((row,i) => {
      const dt = row.querySelector("dt,th") || (row.cells?.length === 2 ? row.cells[0] : null);
      const dd = row.querySelector("dd") || (row.cells?.length === 2 ? row.cells[1] : null);
      const label = clean(dt), value = clean(dd), key = normalize(label);
      if (!label || !value || label === value || seen.has(key) || label.length > 65 || value.length > 220 ||
          /^(vyrobce|znacka|kategorie|kod produktu|dostupnost|zaruka|ean|sku|obsah baleni)$/.test(key) ||
          /^(neuvedeno|neznam[eay]|n\/a|–|-)$/.test(normalize(value))) return;
      seen.add(key);
      const rule = rules.find(r => r[0].test(key));
      vals.push({label,value,row,i,kind:rule?.[1] || "detail",score:(rule?.[2] || 48) - (value.length > 110 ? 11 : 0)});
    });
    if (vals.length < 2) return false;
    const sorted = vals.sort((a,b) => b.score-a.score || a.i-b.i);
    const chosen = [], kinds = new Set();
    for (const v of sorted) {
      if (chosen.length >= 5) break;
      if (!kinds.has(v.kind) && v.kind !== "detail" && v.score > 25) {
        chosen.push(v); kinds.add(v.kind);
      }
    }
    for (const v of sorted) if (chosen.length < 5 && !chosen.includes(v)) chosen.push(v);
    if (chosen.length < 2) return false;
    const section = add("section","okla-key-specs");
    const title = add("h3","okla-key-title","Hlavní parametry");
    title.id = "okla-key-title";
    section.setAttribute("aria-labelledby",title.id);
    section.dataset.count = String(chosen.length);
    section.append(title);
    const grid = add("div","okla-key-grid");
    chosen.forEach((item,index) => {
      const target = item.row;
      if (!target.id) target.id = "okla-spec-row-" + item.i;
      const link = add("a","okla-key-card"+(index === 0 && chosen.length === 5 ? " okla-key-feature" : ""));
      link.href = "#" + target.id;
      link.title = item.label + ": " + item.value;
      const copy = add("span","okla-key-copy");
      copy.append(add("span","okla-key-label",item.label),add("strong","okla-key-value",item.value));
      link.append(makeIcon(item.kind),copy);
      const arrow = add("span","okla-key-arrow");
      arrow.setAttribute("aria-hidden","true");
      link.append(arrow);
      link.addEventListener("click", e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const more = root.querySelector("button.okla-sec-more[aria-expanded='false']");
        if (more && target.getBoundingClientRect().bottom > root.getBoundingClientRect().bottom - 55) more.click();
        requestAnimationFrame(() => {
          target.setAttribute("tabindex","-1");
          target.focus({preventScroll:true});
          target.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
          source.querySelectorAll(".okla-spec-target").forEach(el => el.classList.remove("okla-spec-target"));
          target.classList.add("okla-spec-target");
          setTimeout(() => target.classList.remove("okla-spec-target"),2400);
        });
      });
      grid.append(link);
    });
    section.append(grid);
    source.before(section);
    return true;
  }
  // The storefront's asynchronous description module moves the specs to
  // its summary. Follow that real section, without reordering other content.
  function sync() {
    const source = root.querySelector(".ok-summary .os-specs, .os-specs");
    const section = root.querySelector(".okla-key-specs");
    if (!section) { render(); return; }
    if (source && source.previousElementSibling !== section) source.before(section);
  }
  sync();
  const obs = new MutationObserver(sync);
  obs.observe(root,{childList:true,subtree:true});
  setTimeout(() => { sync(); obs.disconnect(); },12000);
})();