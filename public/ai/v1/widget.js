"use strict";(()=>{var LG=(function(){var v=null;try{v=localStorage.getItem("okla-lang")}catch(e){}if(!v){var mm=document.cookie.match(/(?:^|;\s*)okla-lang=(\w+)/);v=(window.OKLA_LANG||(mm&&mm[1])||(document.documentElement&&document.documentElement.getAttribute("data-okla-lang")))}return(["cs","en","sk","hu","ro"].indexOf(v)>=0)?v:"cs"})();var TXALL={cs:{title:"Okla.cz poradce",typing:"Pracuji na odpovědi",delivered:"Doručeno",placeholder:"Zeptejte se na produkty, nákup nebo dopravu…",inputLabel:"Napište dotaz",send:"Odeslat zprávu",disclaimer:"Odpovědi vytváří AI. Ověřte důležité informace a neposílejte osobní údaje.",info:"Informace o AI poradci",expand:"Zvětšit chat",shrink:"Zmenšit chat",close:"Zavřít chat",panel:"AI poradce Okla.cz",open:"Otevřít Okla.cz poradce",closeL:"Zavřít Okla.cz poradce",s1:"Pomozte mi vybrat elektroniku",s2:"Doporučte měřicí techniku pro projekt",s3:"Poraďte s dopravou a vrácením?",errLoad:"Odpověď se nepodařilo načíst.",errStream:"Server neposlal datový proud.",errEmpty:"Server neposlal odpověď.",errPre:"Omlouvám se, něco se nepovedlo: ",errRetry:" Zkuste dotaz odeslat znovu.",done:"Odpověď je hotová.",statusInfo:"Informace o AI poradci.",infoMsg:"Jsem **Okla.cz poradce**, virtuální asistent s umělou inteligencí.\n\n- Pomohu vám vybrat elektroniku podle použití, rozpočtu a požadovaných funkcí.\n- Vysvětlím vlastnosti produktů a poradím s informacemi o nákupu z dostupných podkladů.\n- Odpovídám jen na dotazy k Okla.cz, jejím produktům a nákupu.\n- Nemám přístup k vašim objednávkám ani zákaznickému účtu. S konkrétní objednávkou pomůže [info@okla.cz](mailto:info@okla.cz).\n\nMoje odpovědi mohou obsahovat chyby. Aktuální cenu, dostupnost a důležité parametry si ověřte na stránce produktu. Do chatu neposílejte osobní ani platební údaje.\n\n**S čím vám mohu pomoci?**"},en:{title:"Okla.cz Advisor",typing:"Working on a reply",delivered:"Delivered",placeholder:"Ask about products, ordering or delivery…",inputLabel:"Type your question",send:"Send message",disclaimer:"Answers are AI-generated. Verify important details and don't share personal data.",info:"About the AI advisor",expand:"Enlarge chat",shrink:"Shrink chat",close:"Close chat",panel:"Okla.cz AI advisor",open:"Open Okla.cz Advisor",closeL:"Close Okla.cz Advisor",s1:"Help me choose electronics",s2:"Recommend measuring gear for a project",s3:"Help with delivery and returns?",errLoad:"The reply could not be loaded.",errStream:"The server sent no data stream.",errEmpty:"The server sent no reply.",errPre:"Sorry, something went wrong: ",errRetry:" Please try sending the message again.",done:"The reply is ready.",statusInfo:"About the AI advisor.",infoMsg:"I am the **Okla.cz Advisor**, an AI-powered virtual assistant.\n\n- I help you choose electronics by use, budget and the features you need.\n- I explain product properties and help with purchase information from the available sources.\n- I only answer questions about Okla.cz, its products and shopping.\n- I have no access to your orders or customer account. For a specific order, [info@okla.cz](mailto:info@okla.cz) will help.\n\nMy answers may contain errors. Check the current price, availability and key specs on the product page. Do not send personal or payment data in the chat.\n\n**How can I help you?**"},sk:{title:"Okla.cz poradca",typing:"Pracujem na odpovedi",delivered:"Doručené",placeholder:"Spýtajte sa na produkty, nákup alebo dopravu…",inputLabel:"Napíšte otázku",send:"Odoslať správu",disclaimer:"Odpovede tvorí AI. Overte dôležité informácie a neposielajte osobné údaje.",info:"Informácie o AI poradcovi",expand:"Zväčšiť chat",shrink:"Zmenšiť chat",close:"Zavrieť chat",panel:"AI poradca Okla.cz",open:"Otvoriť Okla.cz poradcu",closeL:"Zavrieť Okla.cz poradcu",s1:"Pomôžte mi vybrať elektroniku",s2:"Odporučte meraciu techniku na projekt",s3:"Poradíte s dopravou a vrátením?",errLoad:"Odpoveď sa nepodarilo načítať.",errStream:"Server neposlal dátový tok.",errEmpty:"Server neposlal odpoveď.",errPre:"Ospravedlňujem sa, niečo sa nepodarilo: ",errRetry:" Skúste otázku odoslať znova.",done:"Odpoveď je hotová.",statusInfo:"Informácie o AI poradcovi.",infoMsg:"Som **Okla.cz poradca**, virtuálny asistent s umelou inteligenciou.\n\n- Pomôžem vám vybrať elektroniku podľa použitia, rozpočtu a požadovaných funkcií.\n- Vysvetlím vlastnosti produktov a poradím s informáciami o nákupe z dostupných podkladov.\n- Odpovedám len na otázky k Okla.cz, jej produktom a nákupu.\n- Nemám prístup k vašim objednávkam ani zákazníckemu účtu. S konkrétnou objednávkou pomôže [info@okla.cz](mailto:info@okla.cz).\n\nMoje odpovede môžu obsahovať chyby. Aktuálnu cenu, dostupnosť a dôležité parametre si overte na stránke produktu. Do chatu neposielajte osobné ani platobné údaje.\n\n**S čím vám môžem pomôcť?**"},hu:{title:"Okla.cz tanácsadó",typing:"Dolgozom a válaszon",delivered:"Kézbesítve",placeholder:"Kérdezzen a termékekről, a vásárlásról vagy a szállításról…",inputLabel:"Írja be a kérdést",send:"Üzenet küldése",disclaimer:"A válaszokat AI készíti. Ellenőrizze a fontos adatokat, és ne küldjön személyes adatokat.",info:"Információ az AI tanácsadóról",expand:"Csevegés nagyítása",shrink:"Csevegés kicsinyítése",close:"Csevegés bezárása",panel:"Okla.cz AI tanácsadó",open:"Okla.cz tanácsadó megnyitása",closeL:"Okla.cz tanácsadó bezárása",s1:"Segítsen elektronikát választani",s2:"Ajánljon mérőeszközt egy projekthez",s3:"Segít a szállításban és visszaküldésben?",errLoad:"A választ nem sikerült betölteni.",errStream:"A szerver nem küldött adatfolyamot.",errEmpty:"A szerver nem küldött választ.",errPre:"Elnézést, valami hiba történt: ",errRetry:" Kérjük, küldje el újra a kérdést.",done:"A válasz elkészült.",statusInfo:"Információ az AI tanácsadóról.",infoMsg:"Az **Okla.cz tanácsadó** vagyok, mesterséges intelligenciával működő virtuális asszisztens.\n\n- Segítek elektronikát választani felhasználás, költségkeret és a kívánt funkciók alapján.\n- Elmagyarázom a termékek tulajdonságait, és segítek a vásárlási információkkal az elérhető források alapján.\n- Csak az Okla.cz-vel, termékeivel és a vásárlással kapcsolatos kérdésekre válaszolok.\n- Nincs hozzáférésem a rendeléseihez vagy a vásárlói fiókjához. Konkrét rendelésben a [info@okla.cz](mailto:info@okla.cz) segít.\n\nA válaszaim hibákat tartalmazhatnak. Az aktuális árat, elérhetőséget és fontos paramétereket ellenőrizze a termék oldalán. Ne küldjön személyes vagy fizetési adatokat a csevegésben.\n\n**Miben segíthetek?**"},ro:{title:"Consultant Okla.cz",typing:"Pregătesc răspunsul",delivered:"Livrat",placeholder:"Întreabă despre produse, comandă sau livrare…",inputLabel:"Scrie întrebarea",send:"Trimite mesajul",disclaimer:"Răspunsurile sunt create de AI. Verifică informațiile importante și nu trimite date personale.",info:"Informații despre consultantul AI",expand:"Mărește chatul",shrink:"Micșorează chatul",close:"Închide chatul",panel:"Consultant AI Okla.cz",open:"Deschide consultantul Okla.cz",closeL:"Închide consultantul Okla.cz",s1:"Ajută-mă să aleg electronice",s2:"Recomandă aparate de măsură pentru un proiect",s3:"Mă ajuți cu livrarea și returnarea?",errLoad:"Răspunsul nu a putut fi încărcat.",errStream:"Serverul nu a trimis fluxul de date.",errEmpty:"Serverul nu a trimis niciun răspuns.",errPre:"Ne pare rău, ceva nu a mers: ",errRetry:" Te rugăm să trimiți întrebarea din nou.",done:"Răspunsul este gata.",statusInfo:"Informații despre consultantul AI.",infoMsg:"Sunt **consultantul Okla.cz**, un asistent virtual bazat pe inteligență artificială.\n\n- Te ajut să alegi electronice după utilizare, buget și funcțiile dorite.\n- Explic caracteristicile produselor și ajut cu informații despre cumpărare din sursele disponibile.\n- Răspund doar la întrebări despre Okla.cz, produsele sale și cumpărături.\n- Nu am acces la comenzile sau la contul tău. Pentru o comandă anume te ajută [info@okla.cz](mailto:info@okla.cz).\n\nRăspunsurile mele pot conține erori. Verifică prețul actual, disponibilitatea și parametrii importanți pe pagina produsului. Nu trimite date personale sau de plată în chat.\n\n**Cu ce te pot ajuta?**"}};var Tx=TXALL[LG]||TXALL.cs;var ye=Object.defineProperty;var ke=(o,a,l)=>a in o?ye(o,a,{enumerable:!0,configurable:!0,writable:!0,value:l}):o[a]=l;var D=(o,a,l)=>ke(o,typeof a!="symbol"?a+"":a,l);var Ee="assets/okla-support-portrait.webp";function Le(o,a){let{scriptSrc:l,apiUrl:d,assetBaseUrl:p,locationOrigin:u}=o,f;return p?f=new URL(p.endsWith("/")?p:`${p}/`,u):d?f=new URL(d.endsWith("/")?d:`${d}/`,u):l?f=new URL(".",l):f=new URL(u.endsWith("/")?u:`${u}/`),new URL(a,f).toString()}function ne(o){return Le(o,Ee)}function V(o){let a=o.dataset.fallbackClass||"robot-fallback",l=()=>{o.hidden=!0,o.parentElement?.classList.add(a)};o.addEventListener("error",l,{once:!0}),queueMicrotask(()=>{o.complete&&o.naturalWidth===0&&l()})}var Te=new Intl.DateTimeFormat("cs-CZ",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function oe(o){return Te.format(o)}function ie(o,a,l){let d=o.ownerDocument.createElement("time");return d.className=l,d.dateTime=a.toISOString(),d.textContent=oe(a),o.replaceChildren(d),d}function Ae(o){let a=o.createElement("div");a.className="typing-row",a.dataset.state="typing",a.setAttribute("role","status"),a.setAttribute("aria-live","polite"),a.setAttribute("aria-label",Tx.typing);let l=o.createElement("span");l.className="typing-dots",l.setAttribute("aria-hidden","true");for(let p=0;p<3;p+=1){let u=o.createElement("span");u.className="typing-dot",l.append(u)}let d=o.createElement("span");return d.className="typing-label",d.textContent=Tx.typing+"\u2026",a.append(l,d),a}var j=class{constructor(){D(this,"row")}show(a){return this.hide(),this.row=Ae(a.ownerDocument),a.append(this.row),this.row}hide(){this.row?.remove(),this.row=void 0}moveToEnd(a){this.row?.isConnected&&a.append(this.row)}isVisible(){return this.row?.isConnected??!1}},R=class{constructor(){D(this,"timer");D(this,"generation",0)}schedule(a,l=new Date,d=500){this.cancel();let p=this.generation;a.replaceChildren(),a.classList.remove("visible"),this.timer=setTimeout(()=>{if(p!==this.generation||!a.isConnected)return;let u=a.ownerDocument.createElement("span");u.className="receipt-check",u.setAttribute("aria-hidden","true"),u.textContent="\u2713";let f=a.ownerDocument.createElement("span");f.textContent=Tx.delivered;let x=a.ownerDocument.createElement("time");x.dateTime=l.toISOString(),x.textContent=oe(l),a.setAttribute("aria-label",Tx.delivered+" "+x.textContent),a.append(u,f,x),a.classList.add("visible"),this.timer=void 0},d)}cancel(){this.generation+=1,this.timer!==void 0&&clearTimeout(this.timer),this.timer=void 0}hasPendingTimer(){return this.timer!==void 0}};(()=>{let o="okla-ai-chat";if(document.querySelector(o))return;let a=["localhost","127.0.0.1"].includes(window.location.hostname),l=document.body.matches(".type-index, .type-category, .type-detail, .type-search, .type-manufacturer")||!!document.querySelector("#content .p-detail");var __okIsDetail=document.body.matches(".type-detail")||!!document.querySelector("#content .p-detail"),__okIsMobile=!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches);if(__okIsMobile&&(document.body.matches(".ordering-process, .in-kontakty, .type-cart")||/^\/(?:kosik|objednavka|objednavky|kontakt|kontakty|cart|checkout)(?:\/|$)/i.test(window.location.pathname)||__okIsDetail||!a&&!l))return;let p=document.currentScript,u=(p?.dataset.apiUrl||(p?.src?new URL(p.src).origin:"")).replace(/\/$/,""),f={scriptSrc:p?.src,apiUrl:p?.dataset.apiUrl||u,assetBaseUrl:p?.dataset.assetBaseUrl,locationOrigin:window.location.origin},x=ne(f),F=()=>{};customElements.get(o)||customElements.define(o,class extends HTMLElement{disconnectedCallback(){F()}});let B=document.createElement(o),m=B.attachShadow({mode:"open"});document.body.append(B);let se='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v6M12 7.5v.5"/></svg>',re='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>',le='<svg class="collapse-desktop-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6.5 9 5.5 5.5L17.5 9"/></svg>',ce='<svg class="mobile-close-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',de='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/></svg>',$='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 6A2.5 2.5 0 0 1 5 3.5h7A2.5 2.5 0 0 1 14.5 6v3A2.5 2.5 0 0 1 12 11.5H7.2L4 14.2A.55.55 0 0 1 3 13.8V11.4A2.5 2.5 0 0 1 2.5 9V6z"/><path d="M16 8.5h3A2.5 2.5 0 0 1 21.5 11v3a2.5 2.5 0 0 1-2 2.45V19a.55.55 0 0 1-.9.43L15.3 17H13a2.5 2.5 0 0 1-2.45-2H12A4 4 0 0 0 16 11v-2.5z"/></svg>';m.innerHTML=`
    <style>
      :host {
        all: initial;
        --okla-navy: #0d315f;
        --okla-blue: #074cb9;
        --okla-purple: #2275f7;
        --okla-purple-strong: #2b6dd4;
        --okla-purple-soft: #ece9fb;
        --okla-logo: linear-gradient(145deg, #0752c9 0%, #5137b4 55%, #7e2fa0 100%);
        --okla-text: #102f55;
        --okla-line: #d2deec;
        --okla-soft: #f3f6fa;
        font-family: "Open Sans", Arial, sans-serif;
        font-synthesis: none;
      }
      *, *::before, *::after { box-sizing: border-box; }
      button, textarea { font: inherit; }
      button { -webkit-tap-highlight-color: transparent; }
      .panel {
        position: fixed;
        z-index: 2147483000;
        right: max(22px, env(safe-area-inset-right));
        bottom: max(14px, env(safe-area-inset-bottom));
        display: grid;
        grid-template-rows: auto minmax(0, 1fr) auto;
        width: min(422px, calc(100vw - 20px));
        height: min(698px, calc(100dvh - 104px));
        min-height: 360px;
        overflow: hidden;
        color: var(--okla-text);
        background: #fff;
        border: 1px solid #c9d7e8;
        border-radius: 15px;
        box-shadow: 0 22px 56px rgba(24, 53, 91, .2), 0 4px 14px rgba(24, 53, 91, .08);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(16px) scale(.975);
        transform-origin: bottom right;
        transition: opacity .22s ease, transform .32s cubic-bezier(.16, 1, .3, 1), visibility 0s linear .32s;
      }
      .panel.open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateY(0) scale(1);
        transition: opacity .2s ease, transform .32s cubic-bezier(.16, 1, .3, 1), visibility 0s;
      }
      .panel.expanded { width: min(520px, calc(100vw - 20px)); }
      .topbar {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 0;
        padding: 10px 12px;
        color: var(--okla-navy);
        background: #fff;
        border-bottom: 1px solid var(--okla-line);
      }
      .topbar-group { display: flex; align-items: center; gap: 2px; }
      .brand-mini {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 116px;
        height: 30px;
        background: transparent;
        transform: translate(-50%, -50%);
        display: none;
      }
      .panel.chatting .brand-mini { display: block; }
      .brand-mini img { width: 100%; height: 100%; object-fit: contain; display: block; }
      .launcher img, .assistant-avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block; }
      .launcher .launcher-search-icon { display: none; width: 28px; height: 28px; margin: auto; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
      .launcher .launcher-desktop-icon { display: block; }
      .top-action {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        color: #55647d;
        border: 0;
        border-radius: 8px;
        background: transparent;
        cursor: pointer;
      }
      .top-action:hover, .top-action:active, .top-action:focus { background: transparent; color: #0858d6; }
      .top-action svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.85; stroke-linecap: round; stroke-linejoin: round; }
      /* the close button is a cross on PC too (no chevron) */
      .collapse .collapse-desktop-icon { display: none; }
      .mobile-close-icon { display: block; width: 20px; height: 20px; stroke-width: 2; }
      .messages {
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
        padding: 0 20px;
        background: #fff;
        scrollbar-width: thin;
        scrollbar-color: #bdcada transparent;
      }
      .welcome { display: flex; min-height: 100%; flex-direction: column; justify-content: center; padding: 28px 0 18px; }
      .welcome-brand { display: flex; align-items: center; justify-content: center; gap: 10px; }
      .welcome-logo {
        position: relative;
        width: 74px;
        height: 74px;
        flex: none;
        background: transparent;
      }
      .welcome-logo img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block; }
      .welcome-logo.robot-fallback::after { content: "OK"; position: absolute; inset: 0; display: grid; place-items: center; color: #fff; font-size: 15px; font-weight: 800; }
      .welcome-title { margin: 18px 0 0; text-align: center; color: #15181d; font-size: 25px; line-height: 1.05; font-weight: 820; letter-spacing: -.025em; }
      .welcome-input { margin-top: 24px; }
      .welcome-input .composer { border-color: #e4e9f1; box-shadow: 0 1px 3px rgba(16, 40, 80, .05); }
      .welcome-input .composer:focus-within { border-color: #085de4; box-shadow: inset 0 0 0 1px #085de4; }
      .suggestions { margin-top: 12px; }
      .suggestions-list { display: flex; flex-direction: column; }
      .suggested {
        display: flex;
        align-items: center;
        gap: 13px;
        width: 100%;
        padding: 16px 4px;
        color: #1b2740;
        text-align: left;
        border: 0;
        border-top: 1px solid #edf1f6;
        background: transparent;
        cursor: pointer;
        font-size: 15px;
        font-weight: 600;
        line-height: 1.3;
        border-radius: 10px;
        transition: color .14s ease, background-color .14s ease;
      }
      .suggested:first-child { border-top: 0; }
      .suggested svg { width: 22px; height: 22px; flex: none; color: #1b2740; fill: currentColor; stroke: none; transition: color .14s ease; }
      .suggested:hover { color: var(--okla-purple); }
      .suggested:hover svg { color: var(--okla-purple); }
      .conversation { padding-top: 20px; padding-bottom: 18px; }
      .message-row { display: flex; align-items: flex-start; gap: 9px; margin: 0 0 11px; animation: message-in .22s ease both; }
      .message-row.user { justify-content: flex-end; }
      .message-row.assistant { align-items: flex-end; margin-left: -16px; }
      .message-stack { display: flex; max-width: 84%; flex-direction: column; align-items: flex-end; }
      .assistant-stack { align-items: flex-start; }
      .assistant-avatar { position: relative; width: 30px; height: 30px; flex: 0 0 30px; background: transparent; }
      .assistant-avatar img { object-fit: cover; border-radius: 50%; }
      .bubble {
        min-height: 46px;
        max-width: 84%;
        padding: 12px 14px;
        color: #183758;
        border: 1px solid transparent;
        border-radius: 13px 13px 13px 4px;
        background: var(--okla-soft);
        font-size: 14px;
        line-height: 1.5;
        overflow-wrap: anywhere;
        white-space: pre-wrap;
      }
      .user .bubble { max-width: 100%; min-height: 0; color: #fff; border-color: transparent; border-radius: 13px 4px 13px 13px; background: linear-gradient(135deg, var(--okla-blue), var(--okla-purple)); }
      .assistant-stack .bubble { max-width: 100%; }
      .bubble a { color: #0648b0; font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }
      .bubble strong { font-weight: 720; color: #0f2d52; }
      .bubble .md-par { white-space: pre-wrap; }
      .bubble .md-par + .md-list, .bubble .md-list + .md-par { margin-top: 7px; }
      .bubble .md-list { margin: 4px 0 0; padding-left: 20px; }
      .bubble .md-list li { margin: 3px 0; white-space: normal; }
      .bubble ol.md-list { padding-left: 22px; }
      .bubble ol.md-list li::marker { font-weight: 700; color: #0648b0; }
      .bubble .md-list li + li { margin-top: 5px; }
      .bubble .md-list + .md-list { margin-top: 7px; }
      .delivery-slot { display: flex; width: 100%; height: 20px; align-items: flex-start; justify-content: flex-end; gap: 4px; padding: 4px 3px 0 0; color: #7b838e; font-size: 10.5px; line-height: 14px; white-space: nowrap; opacity: 0; transition: opacity .15s ease; }
      .delivery-slot.visible { opacity: 1; }
      .receipt-check { color: #687482; font-size: 12px; line-height: 13px; }
      .delivery-slot time, .assistant-time { font-variant-numeric: tabular-nums; }
      .assistant-time-slot { width: 100%; height: 18px; padding-top: 4px; color: #7b838e; font-size: 10.5px; line-height: 14px; text-align: left; }
      .assistant-time { display: block; }
      .typing-row { display: flex; height: 25px; align-items: center; gap: 8px; margin: -2px 0 11px; padding-left: 0; color: #747b86; font-size: 11.5px; line-height: 16px; animation: message-in .18s ease both; }
      .typing-dots { display: inline-flex; width: 31px; flex: 0 0 31px; align-items: center; gap: 5px; }
      .typing-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--okla-purple); animation: typing-pulse 1.05s infinite ease-in-out; }
      .typing-dot:nth-child(2) { animation-delay: .14s; }
      .typing-dot:nth-child(3) { animation-delay: .28s; }
      .typing-label { white-space: nowrap; }
      .composer-area { height: 139px; padding: 0 20px; background: #fff; border: 0; }
      .composer {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 36px;
        align-items: end;
        gap: 9px;
        width: 100%;
        height: 95px;
        padding: 10px 11px 12px 20px;
        border: 1px solid #557fc1;
        border-radius: 8px;
        background: #fff;
        box-shadow: none;
        transition: border-color .16s ease;
      }
      .composer:focus-within { border-color: #085de4; box-shadow: inset 0 0 0 1px #085de4; }
      textarea {
        appearance: none;
        -webkit-appearance: none;
        width: 100%;
        height: 72px;
        min-height: 72px;
        max-height: 72px;
        resize: none;
        overflow: auto;
        padding: 5px 0;
        color: var(--okla-text);
        border: 0 !important;
        outline: 0 !important;
        box-shadow: none !important;
        background: transparent;
        font-size: 14px;
        line-height: 1.45;
      }
      textarea:focus, textarea:focus-visible { border: 0 !important; outline: 0 !important; box-shadow: none !important; }
      textarea::placeholder { color: #7a899d; opacity: 1; }
      .send {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        color: #fff;
        border: 0;
        border-radius: 50%;
        background: var(--okla-blue);
        cursor: pointer;
        transition: background-color .16s ease, opacity .16s ease;
      }
      .composer:focus-within .send:not(:disabled), .send:hover:not(:disabled) { background: #0642a0; }
      .send:disabled { color: #fff; background: var(--okla-blue); opacity: .38; cursor: default; }
      .send svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
      .disclaimer { height: 14px; margin: 12px 0 0; color: #75869a; text-align: center; font-size: 10.5px; line-height: 14px; white-space: nowrap; }
      /* The launcher: a round button in the logo blue with a white speech bubble (PC and phones alike). */
      .launcher {
        position: fixed;
        z-index: 2147483001;
        right: max(22px, env(safe-area-inset-right));
        bottom: max(18px, env(safe-area-inset-bottom));
        width: 60px;
        height: 60px;
        padding: 0;
        overflow: visible;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        background: #0858d6;
        color: #fff;
        box-shadow: 0 4px 12px rgba(0, 0, 0, .16), 0 1px 3px rgba(0, 0, 0, .10);
        cursor: pointer;
        transition: background-color .18s ease, box-shadow .2s ease, transform .2s ease;
      }
      .launcher:hover { background: #0749b3; box-shadow: 0 6px 16px rgba(0, 0, 0, .18), 0 2px 4px rgba(0, 0, 0, .10); }
      .launcher:active { transform: scale(.96); }
      .panel.open + .launcher { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .16s ease, visibility 0s linear .16s; }
      .launcher img { border-radius: 50%; }
      .launcher .launcher-desktop-icon { display: none; }
      .launcher .launcher-search-icon {
        display: block; width: 28px; height: 28px;
        fill: #fff; stroke: none; overflow: visible;
      }
      .robot-fallback::after { content: "OK"; position: absolute; inset: 0; display: grid; place-items: center; color: var(--okla-purple); font-size: 11px; font-weight: 800; letter-spacing: .04em; }
      .mobile-glyph-fallback::after { content: "OK"; position: absolute; inset: 0; display: none; place-items: center; color: #fff; font-size: 15px; font-weight: 800; letter-spacing: .04em; }
      .brand-avatar.robot-fallback::after { font-size: 12px; }
      .launcher:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid #6296e9; outline-offset: 3px; }
      .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
      @keyframes typing-pulse { 0%, 60%, 100% { opacity: .32; transform: scale(.82); } 30% { opacity: 1; transform: scale(1); } }
      @keyframes message-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
      @media (min-width: 467px) and (max-width: 767px) { .launcher { bottom: calc(74px + env(safe-area-inset-bottom)); width: 48px; height: 48px; } .launcher .launcher-search-icon { width: 22px; height: 22px; } }
      @media (max-width: 466px) {
        .launcher {
          /* Phones: the same round button, 20% smaller, bottom right above the bottom bar; it slides in from the right edge. */
          right: max(16px, env(safe-area-inset-right));
          bottom: calc(74px + env(safe-area-inset-bottom));
          width: 45px;
          height: 45px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translateX(calc(100% + 24px));
          transition: opacity .2s ease, transform .5s cubic-bezier(.16, 1, .3, 1), visibility 0s linear .5s, box-shadow .22s ease;
        }
        :host(.mobile-launcher-visible) .launcher {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: none;
          transition: opacity .2s ease, transform .5s cubic-bezier(.16, 1, .3, 1), visibility 0s, box-shadow .22s ease;
        }
        .launcher:hover { transform: none; }
        .launcher:active { transform: scale(.96); }
        .launcher .launcher-search-icon { width: 21px; height: 21px; }
        .launcher.mobile-glyph-fallback::after { display: grid; }
        .panel.open + .launcher {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: scale(.8);
          transition: opacity .14s ease, transform .18s ease, visibility 0s linear .18s;
        }
        .panel {
          inset: 0;
          width: 100%;
          height: 100dvh;
          min-height: 0;
          max-height: none;
          border: 0;
          border-radius: 0;
          padding-top: env(safe-area-inset-top);
          padding-right: env(safe-area-inset-right);
          padding-bottom: env(safe-area-inset-bottom);
          padding-left: env(safe-area-inset-left);
          /* phones: a full-screen sheet that slides in from the right edge (and back out to it) */
          opacity: 1;
          transform: translateX(100%);
          transform-origin: center;
          transition: transform .42s cubic-bezier(.22, 1, .36, 1), visibility 0s linear .42s;
          will-change: transform;
          /* opaque below its own edge too: nothing of the page ever shows under it (an iPhone keyboard moving the view) */
          background: #fff;
          box-shadow: 0 100vh 0 0 #fff;
        }
        .panel.open {
          opacity: 1;
          transform: translateX(0);
          transition: transform .42s cubic-bezier(.22, 1, .36, 1), visibility 0s;
        }
        .expand { display: none; }
        .collapse .collapse-desktop-icon { display: none; }
        .collapse .mobile-close-icon { display: block; width: 22px; height: 22px; stroke-width: 2; }
        .collapse { width: 42px; height: 42px; }
        .messages { padding-inline: 20px; }
        .composer-area { padding-inline: 20px; }
        .disclaimer { font-size: 9.5px; letter-spacing: -.01em; }
      }
      @media (max-width: 767px) {
        .panel.expanded {
          inset: 0;
          width: 100%;
          height: 100dvh;
          min-height: 0;
          max-height: none;
          border: 0;
          border-radius: 0;
          padding-top: env(safe-area-inset-top);
          padding-bottom: env(safe-area-inset-bottom);
          padding-left: env(safe-area-inset-left);
          padding-right: env(safe-area-inset-right);
        }
      }

      /* Okla.cz desktop support portrait. Keep the existing launcher and mobile rules intact. */
      @media (min-width: 992px) and (hover: hover) and (pointer: fine) {
        .launcher { width: 81px; height: 81px; box-shadow: 0 2px 8px rgba(13, 49, 95, .15); }
        .launcher:hover { box-shadow: 0 4px 12px rgba(13, 49, 95, .23); }
        .launcher::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          border-radius: 50%;
          background: url("${new URL("okla-support-portrait.webp",x).href}") center / cover no-repeat;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; transition-delay: 0s !important; }
      }
    </style>
    <template id="welcome-template">
      <section class="welcome" aria-labelledby="okla-welcome-title">
        <div class="welcome-brand">
          <span class="welcome-logo" aria-hidden="true"><img data-robot-image src="${x}" alt=""></span>
        </div>
        <h2 class="welcome-title" id="okla-welcome-title">${Tx.title}</h2>
        <div class="welcome-input"></div>
        <div class="suggestions">
          <div class="suggestions-list">
            <button class="suggested" type="button">${$}<span>${Tx.s1}</span></button>
            <button class="suggested" type="button">${$}<span>${Tx.s2}</span></button>
            <button class="suggested" type="button">${$}<span>${Tx.s3}</span></button>
          </div>
        </div>
      </section>
    </template>
    <section class="panel" id="okla-panel" role="dialog" aria-modal="false" aria-label="${Tx.panel}" aria-hidden="true">
      <header class="topbar">
        <div class="topbar-group">
          <button class="top-action info-control" type="button" aria-label="${Tx.info}" title="${Tx.info}">${se}</button>
        </div>
        <span class="brand-mini" aria-hidden="true"><img src="https://cdn.myshoptet.com/usr/www.okla.cz/user/logos/okla-logo-2026-upload.png" alt=""></span>
        <div class="topbar-group">
          <button class="top-action expand" type="button" aria-label="${Tx.expand}" aria-pressed="false" title="${Tx.expand}">${re}</button>
          <button class="top-action collapse" type="button" aria-label="${Tx.close}" title="${Tx.close}">${le}${ce}</button>
        </div>
      </header>
      <div class="messages" id="okla-messages" role="log" aria-live="polite" aria-relevant="additions text"></div>
      <div class="composer-area">
        <form class="composer">
          <label class="sr-only" for="okla-input">${Tx.inputLabel}</label>
          <textarea id="okla-input" rows="1" maxlength="1200" placeholder="${Tx.placeholder}" aria-describedby="okla-disclaimer"></textarea>
          <button class="send" type="submit" aria-label="${Tx.send}" disabled>${de}</button>
        </form>
        <p class="disclaimer" id="okla-disclaimer">${Tx.disclaimer}</p>
      </div>
    </section>
    <button class="launcher" type="button" aria-label="${Tx.open}" aria-controls="okla-panel" aria-expanded="false">
      <img class="launcher-desktop-icon" data-robot-image src="${x}" alt="">
      <svg class="launcher-search-icon" viewBox="0 0 24 24" aria-hidden="true" shape-rendering="geometricPrecision"><path d="M12 3a9 9 0 1 0 0 18h9V12a9 9 0 0 0-9-9z"/></svg>
    </button>
    <div class="sr-only" id="okla-status" role="status" aria-live="assertive"></div>`;let v=m.querySelector(".panel"),S=m.querySelector(".launcher"),pe=m.querySelector(".info-control"),H=m.querySelector(".expand"),ue=m.querySelector(".collapse"),h=m.querySelector(".messages"),me=m.querySelector("#welcome-template"),C=m.querySelector("form"),b=m.querySelector("textarea"),q=m.querySelector(".send"),Y=m.querySelector(".composer-area"),he=m.querySelector(".disclaimer"),z=m.querySelector("#okla-status"),W=new R,k=new j;m.querySelectorAll("[data-robot-image], [data-mobile-assistant-image]").forEach(V);let O=[],E=!1,I=null,L,w=0,T=window.matchMedia("(max-width: 466px)"),J=!T.matches;function y(){if(!J){let e=Math.min(520,Math.max(320,window.innerHeight*.55));(!T.matches||window.scrollY>=e)&&(J=!0)}B.classList.toggle("mobile-launcher-visible",J);J&&window.removeEventListener("scroll",y)}window.addEventListener("scroll",y,{passive:!0}),T.addEventListener("change",y),y();function P(e){v.classList.toggle("open",e),v.setAttribute("aria-hidden",String(!e)),v.setAttribute("aria-modal",String(e&&T.matches)),S.setAttribute("aria-expanded",String(e)),S.setAttribute("aria-label",e?Tx.closeL:Tx.open),L!==void 0&&clearTimeout(L),document.documentElement.classList.toggle("okla-ai-open",e&&T.matches),e?T.matches||(L=setTimeout(()=>b.focus(),180)):T.matches||S.focus(),vv(),y()}function vv(){let e=window.visualViewport;if(!e||!T.matches||!v.classList.contains("open")){v.style.removeProperty("top"),v.style.removeProperty("height");return}v.style.top=e.offsetTop+"px",v.style.height=e.height+"px"}window.visualViewport&&(visualViewport.addEventListener("resize",vv),visualViewport.addEventListener("scroll",vv));function A(){h.scrollTop=h.scrollHeight}function be(e){try{let s=new URL(e,window.location.href);return["http:","https:","mailto:"].includes(s.protocol)?s.toString():void 0}catch{return}}function M(e){return e.replace(/-{2,}/g,"\u2014")}function X(e,s){let r=/\*\*([^*\n]+)\*\*|\[([^\]]+)\]\(([^)]+)\)|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?])/g,i=0;for(let t of s.matchAll(r)){let n=t.index??0;if(e.append(document.createTextNode(M(s.slice(i,n)))),t[1]!==void 0){let c=document.createElement("strong");X(c,t[1]),e.append(c)}else{let u=t[4]!==void 0?t[4]:t[3]??"",c=be(u);if(c){let g=document.createElement("a");g.textContent=t[4]!==void 0?oklaLinkLabel(c):M(t[2]??c),g.href=c,/^https?:/i.test(c)&&(g.target="_blank",g.rel="noopener noreferrer"),e.append(g)}else e.append(document.createTextNode(M(t[0])))}i=n+t[0].length}e.append(document.createTextNode(M(s.slice(i))))}function oklaLinkLabel(c){try{let l=new URL(c);if(/(^|\.)okla\.cz$/i.test(l.hostname)){let p=l.pathname.replace(/\/+$/,"");return p?"okla.cz"+(p.length>34?p.slice(0,32)+"…":p):"okla.cz"}return l.hostname.replace(/^www\./,"")}catch{return c}}let N=/^\s*[-•*]\s+/;function Z(e,s){e.replaceChildren();s=String(s).replace(/^#{1,4}\s+(.+?)\s*#*$/gm,"**$1**").replace(/\n{3,}/g,"\n\n");let r=s.split(`
`),i=0,OL=/^\s*\d+[.)]\s+/;for(;i<r.length;)if(N.test(r[i])||OL.test(r[i])){let o=OL.test(r[i]),R=o?OL:N,t=document.createElement(o?"ol":"ul");for(t.className="md-list"+(o?" md-ol":"");i<r.length&&R.test(r[i]);){let n=document.createElement("li");X(n,r[i].replace(R,"")),t.append(n),i+=1;for(;i<r.length&&r[i].trim()===""&&i+1<r.length&&R.test(r[i+1]);)i+=1}e.append(t)}else{let t=[];for(;i<r.length&&!N.test(r[i])&&!OL.test(r[i]);)t.push(r[i]),i+=1;for(;t.length&&t[t.length-1].trim()==="";)t.pop();for(;t.length&&t[0].trim()==="";)t.shift();if(t.length){let n=document.createElement("div");n.className="md-par",X(n,t.join(`
`)),e.append(n)}}}function ge(e,s=new Date){let r=document.createElement("div");r.className="message-row user";let i=document.createElement("div");i.className="message-stack";let t=document.createElement("div");t.className="bubble",t.textContent=e;let n=document.createElement("div");n.className="delivery-slot",n.setAttribute("aria-live","polite"),i.append(t,n),r.append(i),h.append(r),W.schedule(n,s),A()}function U(e=""){let s=document.createElement("div");s.className="message-row assistant";let r=document.createElement("span");r.className="assistant-avatar",r.setAttribute("aria-hidden","true");let i=document.createElement("img");i.src=new URL("okla-support-portrait.webp",x).href,i.alt="",i.dataset.robotImage="",r.append(i),V(i);let t=document.createElement("div");t.className="message-stack assistant-stack";let n=document.createElement("div");n.className="bubble",Z(n,e);let c=document.createElement("div");return c.className="assistant-time-slot",t.append(n,c),s.append(r,t),h.append(s),A(),{row:s,bubble:n,timeSlot:c}}function _(e,s=new Date){ie(e.timeSlot,s,"assistant-time")}function fe(){h.querySelectorAll(".suggested").forEach(e=>{e.addEventListener("click",()=>{Q(e.textContent||"")})})}function xe(){h.replaceChildren(me.content.cloneNode(!0)),h.classList.remove("conversation"),v.classList.remove("chatting");let e=h.querySelector(".welcome-input");e&&e.append(C),Y.hidden=!0,fe(),h.scrollTop=0}function G(){v.classList.contains("chatting")||(Y.hidden=!1,Y.insertBefore(C,he),h.querySelector(".welcome")&&h.replaceChildren(),h.classList.add("conversation"),v.classList.add("chatting"))}async function ve(e,s){if(!e.ok){let n=Tx.errLoad;try{n=(await e.json()).error||n}catch{}throw new Error(n)}if(!e.body)throw new Error(Tx.errStream);let r=e.body.getReader(),i=new TextDecoder,t="";for(;;){let{done:n,value:c}=await r.read();t+=i.decode(c,{stream:!n});let g=t.split(/\r?\n\r?\n/);t=g.pop()??"";for(let ee of g){let te=ee.match(/^event:\s*(.+)$/m)?.[1],ae=ee.match(/^data:\s*(.+)$/m)?.[1];if(!ae)continue;let K=JSON.parse(ae);if(te==="token"&&K.text&&s(K.text),te==="error")throw new Error(K.message||Tx.errLoad)}if(n)break}}async function Q(e){let s=e.trim();if(!s||E)return;let r=++w;E=!0,q.disabled=!0,b.disabled=!0,G(),ge(s,new Date);let i=O.slice(-12);O.push({role:"user",content:s}),b.value="",b.style.height="auto",k.show(h),z.textContent="",I=new AbortController;let t="",n=null;try{let c=await fetch(`${u}/api/chat`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({message:s,history:i,lang:LG,page:location.origin+location.pathname}),signal:I.signal});if(await ve(c,g=>{r===w&&(t+=g,n||(n=U(),k.moveToEnd(h)),Z(n.bubble,t),A())}),r!==w)return;if(!t)throw new Error(Tx.errEmpty);n||(n=U(t)),_(n,new Date),O.push({role:"assistant",content:t}),z.textContent=Tx.done}catch(c){if(r!==w||c.name==="AbortError")return;let g=c instanceof Error?c.message:Tx.errLoad;k.hide(),n||(n=U()),Z(n.bubble,Tx.errPre+g+Tx.errRetry),n.bubble.setAttribute("role","alert"),_(n,new Date),z.textContent=g}finally{if(k.hide(),r!==w)return;E=!1,b.disabled=!1,q.disabled=!b.value.trim(),I=null,b.focus(),A()}}function we(){if(E)return;G();let e=Tx.infoMsg,_IGNORE_OLD=`Jsem **Okla.cz poradce**, virtu\xE1ln\xED asistent s um\u011Blou inteligenc\xED.

- Pomohu v\xE1m vybrat elektroniku podle pou\u017Eit\xED, rozpo\u010Dtu a po\u017Eadovan\xFDch funkc\xED.
- Vysv\u011Btl\xEDm vlastnosti produkt\u016F a porad\xEDm s informacemi o n\xE1kupu z dostupn\xFDch podklad\u016F.
- Nem\xE1m p\u0159\xEDstup k va\u0161im objedn\xE1vk\xE1m ani z\xE1kaznick\xE9mu \xFA\u010Dtu. S konkr\xE9tn\xED objedn\xE1vkou pom\u016F\u017Ee [info@okla.cz](mailto:info@okla.cz).

Moje odpov\u011Bdi mohou obsahovat chyby. Aktu\xE1ln\xED cenu, dostupnost a d\u016Fle\u017Eit\xE9 parametry si ov\u011B\u0159te na str\xE1nce produktu. Do chatu nepos\xEDlejte osobn\xED ani platebn\xED \xFAdaje.

**S \u010D\xEDm v\xE1m mohu pomoci?**`,s=U(e);_(s,new Date),O.push({role:"assistant",content:e}),z.textContent=Tx.statusInfo,A()}S.addEventListener("click",()=>P(!v.classList.contains("open"))),pe.addEventListener("click",we),H.addEventListener("click",()=>{let e=v.classList.toggle("expanded");H.setAttribute("aria-pressed",String(e)),H.setAttribute("aria-label",e?Tx.shrink:Tx.expand),H.title=e?Tx.shrink:Tx.expand}),ue.addEventListener("click",()=>P(!1)),C.addEventListener("submit",e=>{e.preventDefault(),Q(b.value)}),b.addEventListener("input",()=>{q.disabled=E||!b.value.trim(),b.style.height="auto",b.style.height=`${Math.min(b.scrollHeight,72)}px`}),b.addEventListener("keydown",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),C.requestSubmit())}),m.addEventListener("keydown",e=>{e.key==="Escape"&&v.classList.contains("open")&&P(!1)}),F=()=>{w+=1,I?.abort(),W.cancel(),k.hide(),L!==void 0&&clearTimeout(L),window.removeEventListener("scroll",y),T.removeEventListener("change",y)},xe()})();})();

/* OKLA phones: the open chat always covers exactly the visible screen - with the iPhone keyboard up as well (the panel
   follows the visual viewport) - and the page under it does not scroll */
(function(){
 var mq=matchMedia('(max-width:767px)'),locked=false,watched=null;
 var st=document.createElement('style');st.textContent='html.okla-ai-lock,html.okla-ai-lock body{overflow:hidden!important;overscroll-behavior:none!important}';(document.head||document.documentElement).appendChild(st);
 function panel(){var h=document.querySelector('okla-ai-chat');return h&&h.shadowRoot&&h.shadowRoot.querySelector('.panel')}
 function fit(){
  var p=panel();if(!p)return;
  if(p!==watched){watched=p;new MutationObserver(fit).observe(p,{attributes:true,attributeFilter:['class']})}
  var open=p.classList.contains('open')&&mq.matches,vv=window.visualViewport;
  if(open&&vv){p.style.top=vv.offsetTop+'px';p.style.bottom='auto';p.style.height=vv.height+'px'}else{p.style.top='';p.style.bottom='';p.style.height=''}
  if(open!==locked){locked=open;document.documentElement.classList.toggle('okla-ai-lock',open)}
 }
 if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
 if(mq.addEventListener)mq.addEventListener('change',fit);
 (function wait(n){if(panel())fit();else if(n<120)setTimeout(function(){wait(n+1)},500)})(0);
})();
