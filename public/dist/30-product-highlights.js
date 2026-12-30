/* Okla.cz - key specifications, based exclusively on existing product content. */
(() => {
  "use strict";
  if (!document.body.classList.contains("type-product")) return;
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
    [/^rozliseni|^rozliseni snimace|citlivost snimace|^kamera|^senzor|^snimac/, "camera", 95],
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
    radio:'<path d="M12 12v9M8.5 21h7M8 16a5.7 5.7 0 0 1 0-8m8 0a5.7 5.7 0 0 1 0 8M4.6 18.5a9.5 9.5 0 0 1 0-13m14.8 0a9.5 9.5 0 0 1 0 13"/><circle cx="12" cy="12" r="1.7"/>',
    wave:'<rect x="2.5" y="4" width="19" height="15" rx="2.5"/><path d="M5 12h3l2-4 3.5 8 2-4H19M8 22h8"/>',
    gauge:'<path d="M4.2 19a10 10 0 1 1 15.6 0zM12 13l4-5M6 13h1m5-7v1m6 6h-1"/><circle cx="12" cy="13" r="1.5"/>',
    chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx=".7"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
    camera:'<rect x="3" y="5.5" width="18" height="14" rx="2"/><path d="M7.5 5.5 9 3h6l1.5 2.5"/><circle cx="12" cy="12.5" r="4"/><path d="M18 8.5h.1"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1"/>',
    signal:'<path d="M3 19V5m0 14h18M6 13h3V7h5v9h5v-6h2"/>',
    memory:'<rect x="3" y="6" width="18" height="12" rx="2"/><rect x="6" y="9" width="4" height="5" rx=".4"/><rect x="14" y="9" width="4" height="5" rx=".4"/><path d="M7 18v3m3-3v3m4-3v3m3-3v3"/>',
    wifi:'<path d="M2.5 8.3a15 15 0 0 1 19 0M5.7 12a10 10 0 0 1 12.6 0m-9.2 3.6a5 5 0 0 1 5.8 0"/><circle cx="12" cy="19" r="1.1"/>',
    nfc:'<rect x="3" y="5" width="12" height="15" rx="2"/><path d="m6.7 15 4.5-5v5M17 8q5 4 0 8m2.8-11q7 7 0 14"/>',
    screen:'<rect x="2.8" y="4" width="18.4" height="13" rx="2"/><path d="M12 17v4m-5 0h10M6.5 13.5h3"/>',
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
    sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2.5" fill="white"/><circle cx="15" cy="12" r="2.5" fill="white"/><circle cx="8" cy="18" r="2.5" fill="white"/>',
    tag:'<path d="M3 4h8.5L21 13.5 13.5 21 3 10.5Z"/><circle cx="7.5" cy="8" r="1.5"/>',
    detail:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h8M8 17h5"/>'
  };
  const makeIcon = kind => {
    const span = document.createElement("span");
    span.className = "okla-key-icon";
    span.setAttribute("aria-hidden","true");
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (art[kind] || art.detail) + '</svg>';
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