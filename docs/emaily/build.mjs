// Okla.cz – generátor e-mailů pro Shoptet. Pravidla: docs/emaily/PRAVIDLA_EMAILY.md
// node docs/emaily/build.mjs            -> out/*.html (fragmenty k vložení), nahled/*.html (náhledy), nahled/index.html
// node docs/emaily/build.mjs --tiny DIR -> náhledy staví z fragmentů, které prošly editorem TinyMCE v Shoptetu (DIR/*.html)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'out');
const PREV = path.join(HERE, 'nahled');
const BACKUP = path.resolve(HERE, '../../../../okla/Allegro_TVCmall_Handoff/eshop/zalohy/emaily');
const ICON_SHA = 'cf26f7e8556a1349a1c6f1b0932922de61a56c9f';
const PIK_SHA = '6c77cbe7dd56b51354fc7b937019d20fcb25d7eb';
// barevné piktogramy od uživatele (120×120, zobrazené 40–48 px), viz PRAVIDLA_EMAILY.md
const PIK = n => `https://cdn.jsdelivr.net/gh/AlexanderBurian/okla@${PIK_SHA}/public/v91/img/email/pikto-${n}.png`;
const ICON = n => `https://cdn.jsdelivr.net/gh/AlexanderBurian/okla@${ICON_SHA}/public/v91/img/email/linka-${n}.png`;
const WEB = 'https://www.okla.cz';

// ---------- tokeny ----------
const C = {
  ink: '#1d1d1f', text: '#1d1d1f', muted: '#4d4d4d', link: '#0859d8', cta: '#0859d8',
  card: '#f5f5f7',                             // karta produktu a souhrn jako v mobilním košíku
  line: '#dfe3e8',                              // tenké dělicí linky; modrý rámeček se nepoužívá nikde
  dash: '#cfd4db',                              // přerušovaná linka jako v mobilním košíku (1px dashed): nad podpisem a v boxu platby
  navy: '#00275a',                             // nadpisy sekcí a číslo objednávky v hlavičce (jednoduchá)
};
const FT = "'Open Sans',Arial,Helvetica,sans-serif";
const FH = "Roboto,'Open Sans',Arial,Helvetica,sans-serif";
const font = (size, lh, color = C.text, weight = 400, fam = FT) =>
  `font-family:${fam};font-size:${size}px;line-height:${lh}px;font-weight:${weight};color:${color}`;

// ---------- komponenty ----------
const T = (rows, extra = '') =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;${extra}">${rows}</table>`;
const a = (href, label, color = C.link, weight = 400) =>
  `<a href="${href}" style="color:${color};text-decoration:underline;font-weight:${weight}">${label}</a>`;

const pre = text =>
  `<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:#ffffff;opacity:0">${text}</div>`;

// hlavička jako u Alzy: logo vlevo nahoře, vpravo údaj k e-mailu (číslo objednávky, zásilky…) a pod ním doplněk
// (logo obalu Shoptetu se proto nahrazuje prázdným obrázkem, viz PRAVIDLA_EMAILY.md)
const LOGO = 'https://cdn.jsdelivr.net/gh/AlexanderBurian/okla@bd171dc234f7f8e33ce91e93eb5712024f795791/public/v91/img/email/logo-okla-email.png';
const meta = (main, sub = '') =>
  `<table class="okla-hdr" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr>` +
  `<td valign="middle" width="124" style="width:124px;padding:0 8px 14px 0;border-bottom:1px solid ${C.line}">` +
  `<a href="${WEB}/" style="display:block;text-decoration:none"><img src="${LOGO}" width="116" height="49" alt="Okla.cz" style="display:block;border:0;width:116px;height:49px"></a></td>` +
  `<td align="right" valign="middle" style="padding:0 0 14px;border-bottom:1px solid ${C.line};${font(15, 21, C.navy)}">${main}` +
  (sub ? `<br><span style="${font(13, 19, C.muted)}">${sub}</span>` : '') + `</td></tr></table>`;
const HDR_DEFAULT = meta(a(WEB + '/kontakt/', 'Zákaznická podpora', C.link, 700));
const HDR_SHOP = meta(`<span style="${font(13, 19, C.muted)}">Oznámení pro obchod</span>`);

// stav barevným textem jako u Alzy („Připravujeme“ oranžově): barva nese náladu, slovo význam
const STATUS = { prep: '#b35400', warn: '#b35400', ok: '#2f800a', info: '#0859d8', bad: '#c51718' };
const badge = (kind, text) => `<p style="margin:18px 0 0;${font(15, 21, STATUS[kind], 700)}">${text}</p>`;

const h1 = text => `<h1 style="margin:14px 0 10px;${font(24, 30, C.ink, 700, FH)}">${text}</h1>`;
const h2 = (text, line = true) => `<h2 style="margin:28px 0 12px;${line ? `padding:20px 0 0;border-top:1px solid ${C.line};` : ''}${font(19, 26, C.navy, 700, FH)}">${text}</h2>`;
// nadpis boxu s piktogramem vlevo (jako dlaždice u Alzy)
const h3i = (icon, text) => T(`<tr><td width="52" valign="middle" style="width:52px;padding:0 10px 10px 0"><img src="${PIK(icon)}" width="44" height="44" alt="" style="display:block;border:0;width:44px;height:44px"></td>` +
  `<td valign="middle" style="padding:0 0 10px;${font(16, 22, C.ink, 700)}">${text}</td></tr>`);
const h3 = text => `<p style="margin:0 0 6px;${font(15, 22, C.ink, 700)}">${text}</p>`;
const p = (html, o = {}) => `<p style="margin:${o.m || '0 0 12px'};${font(o.size || 15, o.lh || 23, o.color || C.text)}${o.center ? ';text-align:center' : ''}">${html}</p>`;
const small = (html, m = '0 0 12px') => p(html, { size: 13, lh: 19, color: C.muted, m });

// tlačítko jako na mobilním webu (košík „Pokračovat“): plná modrá kapsle přes celou šířku, výška 54 px
const btn = (href, label) =>
  T(`<tr><td style="padding:20px 0 8px">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate"><tr>` +
    `<td align="center" bgcolor="${C.cta}" style="background:${C.cta};border-radius:999px">` +
    `<a href="${href}" style="display:block;padding:17px 22px;${font(17, 20, '#ffffff', 700)};text-align:center;text-decoration:none;border-radius:999px">${label}</a>` +
    `</td></tr></table></td></tr>`);

// tři bílé dlaždice s modrým zaoblením; rámeček je na buňce, takže mají v řádku stejnou výšku
// dlaždice jako u Alzy: šedá plocha, piktogram vlevo, podtržený tučný odkaz vpravo.
// Hybridně: na šířku 3 vedle sebe, na mobilu pod sebou (media dotaz v bloku stylu; bez stylu 184 px na střed).
const tile = t =>
  `<div class="okla-t" style="display:inline-block;vertical-align:top;width:100%;max-width:184px;text-align:left">` +
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate"><tr><td style="padding:0 4px 8px">` +
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate"><tr>` +
  `<td width="56" bgcolor="${C.card}" valign="middle" style="width:56px;background:${C.card};border-radius:14px 0 0 14px;padding:10px 0 10px 12px">` +
  `<a href="${t.href}" style="display:block;text-decoration:none"><img src="${PIK(t.icon)}" width="44" height="44" alt="" style="display:block;border:0;width:44px;height:44px"></a></td>` +
  `<td bgcolor="${C.card}" valign="middle" style="background:${C.card};border-radius:0 14px 14px 0;padding:10px 10px 10px 8px;height:44px">` +
  `<a href="${t.href}" style="${font(14, 18, C.navy, 700)};text-decoration:underline">${t.label}</a></td>` +
  `</tr></table></td></tr></table></div>`;   // odkaz zvlášť v buňkách: TinyMCE zahodí <a> obalující tabulku
const tiles = list =>
  `<div class="okla-tiles" style="margin:22px -4px 4px;font-size:0;line-height:0;text-align:center">${list.map(tile).join('')}</div>`;

// informační box: šedá plocha jako souhrn v košíku, volitelně piktogram vlevo
const box = (inner, m = '20px 0 0', icon = '') =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;margin:${m}"><tr>` +
  `<td bgcolor="${C.card}" style="background:${C.card};border-radius:14px;padding:16px 18px">` +
  (icon ? T(`<tr><td width="60" valign="top" style="width:60px;padding:0 12px 0 0"><img src="${PIK(icon)}" width="48" height="48" alt="" style="display:block;border:0;width:48px;height:48px"></td>` +
    `<td valign="top">${inner}</td></tr>`) : inner) +
  `</td></tr></table>`;
// piktogram nad nadpisem u e-mailů bez dlaždic a boxů
const hero = icon => `<div style="margin:18px 0 -8px"><img src="${PIK(icon)}" width="56" height="56" alt="" style="display:block;border:0;width:56px;height:56px"></div>`;

const kv = (rows, lw = 120) =>
  T(rows.map(([k, v]) =>
    `<tr><td width="${lw}" valign="top" style="width:${lw}px;padding:4px 12px 4px 0;${font(13, 21, C.muted)}">${k}</td>` +
    `<td valign="top" style="padding:4px 0;${font(15, 21, C.ink)};word-break:break-word">${v}</td></tr>`).join(''));

// blok generovaný Shoptetem: vždy v divu, aby ho editor nezabalil do <p>
const blk = (v, m = '0') => `<div style="margin:${m};${font(14, 20, C.ink)}">${v}</div>`;

// dva sloupce, které se na mobilu složí pod sebe (hybridní technika, bez media queries)
const cols2 = (x, y) =>
  `<div style="margin:0">` +
  `<div style="display:inline-block;width:100%;max-width:268px;vertical-align:top;margin:0 0 16px">${x}</div>` +
  `<div style="display:inline-block;width:100%;max-width:268px;vertical-align:top;margin:0 0 16px">${y}</div></div>`;

// odkazy, které vkládá Shoptet (bez vlastního stylu) a patička obalu, dostávají barvu Moderny #f5756c;
// kde klient čte <style> v těle (Apple Mail, iOS, Thunderbird), přebarvíme je na modrou Okla
// a QR kód Shoptetu (#QR_CODE#) zvětšíme na 200 px
// Seznam produktů (#TEMPLATE.orderContent#) skládá Shoptet (obal Moderna: sloupce .mj-column-per-23 / -77 / -50).
// Inline (platí všude, i v Gmailu): celý seznam v jedné šedé kartě jako souhrn v mobilním košíku.
// Styl (Apple Mail, iOS, Outlook.com, Thunderbird): každý produkt vlastní karta jako v 1. kroku košíku,
// souhrn (doprava, platba, cena celkem) jedna karta pod nimi a „Cena celkem“ velká modrá jako „K úhradě“.
const prodList = (v, m = '0') => `<div class="okla-oc" style="margin:${m};background:${C.card};border-radius:14px;padding:4px 16px 12px;${font(14, 20, C.ink)}">${v}</div>`;
const orderList = () => prodList('#TEMPLATE.orderContent#');
// opuštěný košík a hlídací pes: stejné karty produktů jako objednávka (Shoptet je skládá stejnými sloupci Moderny)
const card = v => prodList(v, '8px 0 0');
const OC = '.okla-oc';
const PROD = `${OC}>div[style*="font-size:11px"]`;            // řádek produktu (ostatní řádky ho nemají)
const SUMM = `${OC}>div:not([style*="font-size:11px"])`;       // doprava, platba, cena celkem
const ocCss =
  `${OC}{background:none !important;padding:0 !important}` +
  `${OC} td{border-top:0 !important}` +
  `${PROD}{background:${C.card};border-radius:14px;margin:0 0 8px !important;padding:12px 16px !important}` +
  `${OC} .mj-column-per-23{width:124px !important;max-width:124px !important}` +   // velký obrázek jako u Alzy
  `${OC} .mj-column-per-23 td{width:112px !important;padding:0 !important}` +
  `${OC} .mj-column-per-23 img{mix-blend-mode:multiply;filter:brightness(1.04);background:none !important}` +   // téměř bílé pozadí fotky zbělá a splyne   // jako košík: bílé pozadí fotky splyne s šedou kartou
  `${OC} .mj-column-per-77{width:calc(100% - 128px) !important;max-width:calc(100% - 128px) !important}` +
  `${OC} .mj-column-per-77 div{font-family:${FT} !important;font-size:13px !important;line-height:19px !important;color:${C.muted} !important}` +
  `${OC} .mj-column-per-77 strong,${OC} .mj-column-per-77 strong a{font-size:15px !important;line-height:20px !important;color:${C.ink} !important}` +
  `${OC} .mj-column-per-77 td[align="right"] div,${OC} .mj-column-per-77 td[align="right"] strong{font-size:18px !important;line-height:24px !important;color:${C.ink} !important}` +
  `${SUMM}{background:${C.card};margin:0 !important;padding:0 16px !important}` +
  `${PROD}+div:not([style*="font-size:11px"]){border-radius:14px 14px 0 0;padding-top:8px !important;margin-top:4px !important}` +
  `${OC}>div:last-of-type{border-radius:0 0 14px 14px;padding-bottom:12px !important}` +
  `${SUMM} div{font-family:${FT} !important;font-size:14px !important;line-height:20px !important;color:${C.ink} !important}` +
  `${OC}>div:last-of-type strong{font-size:20px !important;line-height:28px !important;color:${C.link} !important}` +
  `${OC}>div:last-of-type td+td div,${OC}>div:last-of-type tr+tr div{font-size:12px !important;line-height:17px !important;color:${C.muted} !important}`;
// jen světlá varianta: Apple Mail a iOS e-mail neztmaví (Gmail a Outlook ztmavují podle sebe, to obsah neovlivní)
const linkFix = `<style>:root{color-scheme:light only;supported-color-schemes:light only}a:not([style]),a[style*="f5756c"]{color:${C.link} !important}.okla-oc a:not([style]){color:${C.ink} !important}.okla-qr img{width:200px !important;height:auto !important;max-width:100% !important}body,div[style*="#F2F2F2"],div[style*="#f2f2f2"]{background-color:#fafafa !important}@media (max-width:480px){.okla-t{display:block !important;max-width:none !important}}${ocCss}</style>`;

const SIGN_INNER =
  `<p style="margin:0;${font(15, 23, C.text)}">S přáním pěkného dne,</p>` +
  `<p style="margin:0;${font(15, 23, C.ink, 700)}">Zákaznická podpora Okla.cz</p>` +
  `<p style="margin:12px 0 0;${font(13, 19, C.muted)}">Potřebujete poradit? Napište nám na ${a('mailto:info@okla.cz', 'info@okla.cz')} nebo přes ${a(WEB + '/kontakt/', 'kontaktní formulář')}.</p>` +
  `<p style="margin:6px 0 0;${font(13, 19, C.muted)}">${a(WEB + '/doprava-a-platba/', 'Doprava a&nbsp;platba')} &nbsp;·&nbsp; ${a(WEB + '/obchodni-podminky/', 'Obchodní podmínky')} &nbsp;·&nbsp; ${a(WEB + '/klient/objednavky/', 'Moje objednávky')}</p>`;
const signBlock = inner => T(`<tr><td style="padding:24px 0 0;border-top:1px dashed ${C.dash}">${inner}</td></tr>`, 'margin:28px 0 0');
const SIGN = blk('#EMAIL.signature#');            // sdílená část „Podpis emailu“
const SIGN_STATIC = signBlock(SIGN_INNER);         // kde akce proměnnou podpisu nemá

const TILE = {
  track: (code, status = '') => ({ icon: '01-sledovat-objednavku', label: 'Sledovat objednávku', href: `${WEB}/stav-objednavky/?code=${code}${status ? '&amp;status=' + status : ''}` }),
  orders: { icon: '02-upravit-objednavku', label: 'Moje objednávky', href: `${WEB}/klient/objednavky/` },
  support: { icon: '12-zakaznicka-podpora', label: 'Zákaznická podpora', href: `${WEB}/kontakt/` },
  ret: { icon: '08-vraceni-zbozi', label: 'Vrácení zboží', href: `${WEB}/vraceni-zbozi-a-odstoupeni/` },
  claim: { icon: '10-zaruka', label: 'Reklamace', href: `${WEB}/reklamacni-rad/` },
  ship: { icon: '06-expedice', label: 'Doprava a platba', href: `${WEB}/doprava-a-platba/` },
  terms: { icon: '09-bezpecny-nakup', label: 'Obchodní podmínky', href: `${WEB}/obchodni-podminky/` },
};
const orderMeta = (code, date) => meta(`Objednávka:&nbsp;<strong>${code}</strong>`, date ? `ze dne ${date}` : '');
const addresses = (b = '#EMAIL.billingAddress#', s = '#EMAIL.shippingAddress#') =>
  h2('Fakturační a doručovací údaje') + cols2(h3('Fakturační údaje') + blk(b), h3('Doručovací údaje') + blk(s));
const fallbackLink = v => small(`Tlačítko nefunguje? Zkopírujte do prohlížeče tento odkaz:<br>${a(v, v)}`, '4px 0 12px');
const loginBox = (email = '#EMAIL#', pass = '#PASSWORD_LINK#') =>
  box(h3i('09-bezpecny-nakup', 'Přihlašovací údaje') + kv([['E-mail', email], ['Heslo', pass]], 80));
const end = html => html + linkFix;

// ---------- e-maily ----------
// kind: system | status | info | part ; id = id v Shoptetu ; aud: zakaznik | obchod
const E = [];
const add = (o) => {
  if (o.kind !== 'part' && !o.body.includes('okla-hdr')) {
    const hdr = o.aud === 'obchod' ? HDR_SHOP : HDR_DEFAULT;
    o.body = o.body.startsWith('<div style="display:none') ? o.body.replace(/^(<div style="display:none[^>]*>[\s\S]*?<\/div>)/, `$1${hdr}`) : hdr + o.body;
  }
  E.push(o);
};

add({ kind: 'system', id: 1, code: 'order', name: 'Oznámení o objednávce zákazníkovi', aud: 'zakaznik',
  subject: 'Objednávka #ORDER_CODE# přijata – #WEBSITE_NAME#',
  body: end(pre('Děkujeme, objednávku jsme přijali. Jakmile ji odešleme, dáme vám vědět.') +
    orderMeta('#ORDER_CODE#', '#ORDER_DATE#') + badge('prep', 'Připravujeme') + h1('Děkujeme za objednávku') +
    p('Dobrý den,<br>vaši objednávku jsme v&nbsp;pořádku přijali a&nbsp;připravujeme ji. Jakmile zásilku předáme dopravci, pošleme vám e-mail s&nbsp;odkazem na její sledování.') +
    tiles([TILE.track('#ORDER_CODE#'), TILE.orders, TILE.support]) +
    blk('#EMAIL[BILLING_METHOD=transfer].billingInfo#') +
    h2('Vaše objednávka', false) + orderList() +
    addresses() + SIGN) });

add({ kind: 'system', id: 27, code: 'orderAdmin', name: 'Oznámení o objednávce e-shopu', aud: 'obchod',
  subject: '[#WEBSITE_NAME#] Objednávka #ORDER_CODE#',
  body: end(meta(`Objednávka:&nbsp;<strong>#ORDER_LINK#</strong>`, 'ze dne #ORDER_DATE#') + badge('info', 'Nová objednávka') +
    h1('Nová objednávka na #WEBSITE_NAME#') + p('Přišla nová objednávka. Detail otevřete kliknutím na její číslo nahoře.') +
    blk('#EMAIL[BILLING_METHOD=transfer].billingInfo#') +
    h2('Obsah objednávky') + orderList() + addresses() + SIGN) });

add({ kind: 'system', id: 8, code: 'registration', name: 'Oznámení o registraci zákazníkovi', aud: 'zakaznik',
  subject: 'Vítejte na #WEBSITE_NAME# – registrace dokončena',
  body: end(pre('Váš účet na Okla.cz je připravený.') + badge('ok', 'Účet vytvořen') + h1('Vítejte na #WEBSITE_NAME#') +
    p('Dobrý den,<br>registrace proběhla úspěšně. Ve svém účtu uvidíte své objednávky a&nbsp;jejich stav a&nbsp;kontaktní údaje si tam můžete kdykoli upravit.') +
    loginBox() + btn('#LOGIN_URL#', 'Přejít do účtu') + tiles([TILE.orders, TILE.ship, TILE.support]) + SIGN) });

add({ kind: 'system', id: 46, code: 'registrationWithAuthorization', name: 'Oznámení o čekající autorizaci zákazníka', aud: 'zakaznik',
  subject: 'Registraci jsme přijali – #WEBSITE_NAME#',
  body: end(pre('Registraci jsme přijali, teď ji ještě schválíme.') + badge('warn', 'Čeká na schválení') + h1('Registraci jsme přijali') +
    p('Dobrý den,<br>registrace na #WEBSITE_NAME# proběhla úspěšně. Než se budete moci přihlásit, musíme ji ještě schválit. Jakmile se tak stane, pošleme vám e-mail.') + SIGN) });

add({ kind: 'system', id: 9, code: 'registrationAdmin', name: 'Oznámení o registraci e-shopu', aud: 'obchod',
  subject: '[#WEBSITE_NAME#] Oznámení o registraci zákazníka',
  body: end(badge('info', 'Nová registrace') + h1('Nová registrace zákazníka') + kv([['Skupina', '#CUSTOMER_GROUP#']]) +
    btn('#CUSTOMER_AUTHORIZATION_URL#', 'Schválit registraci') +
    p(a('#CUSTOMER_DELETE_URL#', 'Odstranit registraci'), { center: true, size: 14, lh: 20, m: '4px 0 0' }) +
    addresses() + SIGN) });

add({ kind: 'system', id: 23, code: 'registrationConfirmed', name: 'Oznámení schválené registrace zákazníka', aud: 'zakaznik',
  subject: 'Váš účet je schválený – #WEBSITE_NAME#',
  body: end(pre('Registraci jsme schválili, můžete se přihlásit.') + badge('ok', 'Schváleno') + h1('Váš účet je schválený') +
    p('Dobrý den,<br>vaši registraci na #WEBSITE_NAME# jsme schválili. Teď se můžete přihlásit a&nbsp;nakupovat. Kontaktní údaje si můžete kdykoli upravit ve svém účtu.') +
    loginBox() + btn('#LOGIN_URL#', 'Přihlásit se') + tiles([TILE.orders, TILE.ship, TILE.support]) + SIGN) });

add({ kind: 'system', id: 16, code: 'forgottenPassword', name: 'Zapomenuté heslo', aud: 'zakaznik',
  subject: 'Nastavení nového hesla – #WEBSITE_NAME#',
  body: end(pre('Nové heslo si nastavíte jedním kliknutím.') + hero('09-bezpecny-nakup') + h1('Nastavte si nové heslo') +
    p('Dobrý den,<br>obdrželi jsme žádost o&nbsp;nové heslo k&nbsp;vašemu účtu na #WEBSITE_NAME#. Pokračujte tlačítkem níže.') +
    btn('#REBUILD_URL#', 'Nastavit nové heslo') + fallbackLink('#REBUILD_URL#') +
    p('Pokud jste o&nbsp;nové heslo nežádali, tento e-mail ignorujte – vaše heslo zůstane beze změny.', { size: 14, lh: 21 }) + SIGN) });

add({ kind: 'system', id: 11, code: 'contact', name: 'Kontaktní formulář', aud: 'obchod',
  subject: '[#WEBSITE_NAME#] Kontaktní formulář',
  body: end(badge('info', 'Nová zpráva') + h1('Zpráva z kontaktního formuláře') +
    kv([['Jméno', '#FULL_NAME#'], ['E-mail', a('mailto:#EMAIL#', '#EMAIL#')], ['Zpráva', '#MESSAGE#']]) +
    btn('mailto:#EMAIL#', 'Odpovědět')) });

add({ kind: 'system', id: 10, code: 'productQuestion', name: 'Dotaz k produktu', aud: 'obchod',
  subject: '[#WEBSITE_NAME#] Dotaz k produktu',
  body: end(badge('info', 'Nový dotaz') + h1('Dotaz k produktu') +
    kv([['Produkt', a('#PRODUCT_URL#', '#PRODUCT_NAME#')], ['Telefon', '#PHONE#'], ['E-mail', a('mailto:#EMAIL#', '#EMAIL#')], ['Zpráva', '#MESSAGE#']]) +
    btn('mailto:#EMAIL#', 'Odpovědět')) });

for (const [id, code, name, what, label] of [
  [12, 'discussion', 'Diskuze', 'k produktu', ['Produkt', a('#PRODUCT_URL#', '#PRODUCT_NAME#')]],
  [53, 'articleDiscussion', 'Diskuze ke stránkám', 'ke stránce', ['Stránka', a('#ARTICLE_URL#', '#ARTICLE_TITLE#')]],
  [56, 'sectionArticleDiscussion', 'Diskuze k článkům', 'k článku', ['Článek', a('#ARTICLE_URL#', '#ARTICLE_TITLE#')]],
]) add({ kind: 'system', id, code, name, aud: 'obchod',
  subject: `[#WEBSITE_NAME#] Příspěvek ${what}`,
  body: end(badge('info', 'Nový příspěvek') + h1(`Nový příspěvek ${what}`) +
    kv([['Jméno', '#FULL_NAME#'], ['E-mail', '#EMAIL#'], label, ['Text', '#MESSAGE#']]) +
    blk('#TEMPLATE.discussionAdminFooter#', '20px 0 0')) });

add({ kind: 'system', id: 19, code: 'newsletterRegistration', name: 'Přihlášení k odběru newsletteru', aud: 'zakaznik',
  subject: 'Odběr novinek potvrzen – #WEBSITE_NAME#',
  body: end(pre('Přihlášení k odběru novinek je hotové.') + hero('11-email') + badge('ok', 'Přihlášeno') + h1('Děkujeme za přihlášení k odběru') +
    p('Dobrý den,<br>e-mail #EMAIL# jsme přidali do odběru novinek z&nbsp;#WEBSITE_NAME#.') +
    p(`Odběr můžete kdykoli zrušit: ${a('#UNSUBSCRIBE_URL#', 'odhlásit odběr novinek')}.`, { size: 14, lh: 21 }) + SIGN_STATIC) });

add({ kind: 'system', id: 17, code: 'discountCoupon', name: 'Slevový kupón', aud: 'zakaznik',
  subject: 'Slevový kupón na další nákup – #WEBSITE_NAME#',
  body: end(pre('Posíláme vám slevový kupón na další nákup.') + h1('Máte slevu na další nákup') +
    p('Dobrý den,<br>posíláme vám slevový kupón na další nákup na #WEBSITE_NAME#. Kód zadejte v&nbsp;košíku.') +
    box(`<img src="${PIK('15-refundace')}" width="56" height="56" alt="" style="display:block;border:0;width:56px;height:56px;margin:0 auto 6px">` +
      `<p style="margin:0;text-align:center;${font(13, 19, C.muted)}">Kód kupónu</p>` +
      `<p style="margin:4px 0 14px;text-align:center;${font(26, 34, C.ink, 700, FH)};letter-spacing:2px">#COUPON_CODE#</p>` +
      kv([['Sleva', '<strong>#COUPON_DISCOUNT#</strong>'], ['Platí od', '#COUPON_VALID_FROM#'], ['Platí do', '#COUPON_VALID_UNTIL#'], ['Použitelnost', '#COUPON_USABILITY#']], 100)) +
    btn(WEB + '/', 'Nakupovat na Okla.cz') + SIGN) });

add({ kind: 'system', id: 14, code: 'affiliateRegistrationAdmin', name: 'Oznámení o registraci affiliate partnera e-shopu', aud: 'obchod',
  subject: '[#WEBSITE_NAME#] Oznámení o registraci affiliate zákazníka',
  body: end(badge('info', 'Nový partner') + h1('Nový affiliate partner') + h2('Fakturační údaje') + blk('#EMAIL.affiliateBillingAddress#') + SIGN) });

add({ kind: 'system', id: 15, code: 'affiliateRegistration', name: 'Oznámení o registraci affiliate partnera zákazníkovi', aud: 'zakaznik',
  subject: 'Vítejte v affiliate programu – #WEBSITE_NAME#',
  body: end(pre('Registrace do affiliate programu je hotová.') + badge('ok', 'Registrace dokončena') + h1('Vítejte v affiliate programu') +
    p('Dobrý den,<br>registrace do affiliate programu #WEBSITE_NAME# proběhla úspěšně. Své údaje si můžete kdykoli upravit ve svém affiliate účtu.') +
    loginBox() + btn('#AFFILIATE_LOGIN_URL#', 'Přejít do affiliate účtu') +
    h2('Fakturační údaje') + blk('#EMAIL.affiliateBillingAddress#') + SIGN) });

add({ kind: 'system', id: 24, code: 'verifyEmail', name: 'Ověřit e-mail', aud: 'zakaznik',
  subject: 'Ověřte svůj e-mail – #WEBSITE_NAME#',
  body: end(pre('Potvrďte jedním kliknutím, že e-mail patří vám.') + hero('11-email') + h1('Ověřte svůj e-mail') +
    p('Dobrý den,<br>potvrďte prosím, že tato e-mailová adresa patří vám. Odkaz platí jeden den.') +
    btn('#VERIFICATION_URL#', 'Ověřit e-mail') + fallbackLink('#VERIFICATION_URL#') + SIGN) });

add({ kind: 'system', id: 31, code: 'productRatingRequest', name: 'Žádost o hodnocení produktu nebo obchodu zákazníkovi', aud: 'zakaznik',
  subject: 'Jak jste spokojeni s nákupem? – #WEBSITE_NAME#',
  body: end(pre('Ohodnoťte svůj nákup, pomůžete ostatním s výběrem.') + h1('Jak jste spokojeni s&nbsp;nákupem?') +
    p('Dobrý den,<br>před #DAYS_AFTER_ORDER# dny jste nakoupili na #WEBSITE_NAME#. Vaše hodnocení pomůže ostatním zákazníkům s&nbsp;výběrem a&nbsp;nám se zlepšovat.') +
    blk('#PRODUCT_RATING#', '8px 0 0') + p('Děkujeme, že si na to najdete chvilku.', { m: '20px 0 0' }) + SIGN_STATIC) });

add({ kind: 'system', id: 33, code: 'watchdog', name: 'Hlídací pes', aud: 'zakaznik',
  subject: 'Hlídací pes: změna u hlídaného produktu – #WEBSITE_NAME#',
  body: end(pre('U produktu, který hlídáte, nastala změna.') + badge('info', 'Hlídací pes') + h1('Změna u hlídaného produktu') +
    p('Dobrý den,<br>produkt, který hlídáte, je nyní <strong style="color:#212121">#FAVORITE_PRODUCT_ACTION#</strong>.') +
    card('#FAVORITE_PRODUCT#') + SIGN) });

add({ kind: 'system', id: 36, code: 'abandonedCart', name: 'Opuštěný košík', aud: 'zakaznik',
  subject: 'Váš košík na vás čeká – #WEBSITE_NAME#',
  body: end(pre('Zboží v košíku jsme vám uložili.') + h1('Váš košík na vás čeká') +
    p('Dobrý den,<br>nedávno jste si do košíku vložili zboží, ale objednávku jste nedokončili. Košík jsme vám uložili:') +
    card('#ABANDONED_CART#') + btn('#CART_URL#', 'Dokončit objednávku') +
    tiles([TILE.ship, TILE.terms, TILE.support]) + SIGN) });

add({ kind: 'system', id: 40, code: 'productRatingConfirm', name: 'Oznámení o přijatém hodnocení zákazníkovi', aud: 'zakaznik',
  subject: 'Děkujeme za hodnocení – #WEBSITE_NAME#',
  body: end(pre('Vaše hodnocení jsme obdrželi.') + badge('ok', 'Přijato') + h1('Děkujeme za hodnocení') +
    p('Dobrý den,<br>vaše hodnocení na #WEBSITE_NAME# jsme obdrželi. Pomůže ostatním zákazníkům s&nbsp;výběrem.') + SIGN) });

add({ kind: 'system', id: 50, code: 'requestForPayments', name: 'Výzva k platbě', aud: 'zakaznik',
  subject: 'Výzva k platbě – #WEBSITE_NAME#',
  body: end(pre('Objednávku můžete zaplatit online kartou.') + orderMeta('#ORDER_CODE#', '#ORDER_DATE#') + badge('warn', 'Čeká na platbu') +
    h1('Dokončete platbu') +
    p('Dobrý den,<br>objednávka č.&nbsp;<strong style="color:#212121">#ORDER_CODE#</strong> ze dne #ORDER_DATE# zatím není zaplacená. Zaplatit ji můžete online přes platební bránu tlačítkem níže.') +
    `<div style="margin:20px 0 8px;text-align:center">#SHOPTET_PAY_ONLINE_PAYMENT_BUTTON#</div>` +
    tiles([TILE.track('#ORDER_CODE#'), TILE.orders, TILE.support]) +
    h2('Vaše objednávka', false) + orderList() + SIGN_STATIC) });

const shipped = (orderVar, shipVar, detailVar) =>
  pre('Zásilku jsme předali dopravci. Můžete se těšit na doručení.') +
  meta(`Objednávka:&nbsp;<strong>${orderVar}</strong>`, `zásilka ${shipVar}`) + badge('ok', 'Odesláno') +
  h1('Vaše zásilka je na cestě') +
  p(`Dobrý den,<br>zásilku č.&nbsp;${shipVar} z&nbsp;objednávky č.&nbsp;${orderVar} jsme právě předali dopravci. Můžete se těšit na doručení.`) +
  btn(`${WEB}/stav-objednavky/?code=${orderVar}&amp;status=expedovano&amp;t=${shipVar}`, 'Sledovat zásilku') +
  box(h3i('07-sledovani-zasilky', 'Sledování u&nbsp;dopravce') + `<p style="margin:0;${font(14, 21, C.ink)};word-break:break-all">${detailVar}</p>`, '12px 0 0') +
  tiles([TILE.orders, TILE.ship, TILE.support]);

add({ kind: 'system', id: 52, code: 'sentShipment', name: 'Odeslaná zásilka', aud: 'zakaznik',
  subject: 'Zásilka je na cestě – #WEBSITE_NAME#',
  body: end(shipped('#ORDER_NUMBER#', '#SHIPMENT_NUMBER#', '#SHIPMENT_DETAIL_URL#') + SIGN) });

add({ kind: 'system', id: 68, code: 'sentReturnShipment', name: 'Odeslaný štítek zpětné zásilky', aud: 'zakaznik',
  subject: 'Štítek pro vrácení zásilky – #WEBSITE_NAME#',
  body: end(pre('Štítek pro vrácení zásilky najdete v příloze.') + meta(`Objednávka:&nbsp;<strong>#ORDER_NUMBER#</strong>`, 'zásilka #SHIPMENT_NUMBER#') +
    h1('Štítek pro vrácení zásilky') +
    p('Dobrý den,<br>k&nbsp;objednávce č.&nbsp;#ORDER_NUMBER# jsme pro vás připravili štítek pro vrácení zásilky. Najdete ho v&nbsp;příloze tohoto e-mailu.') +
    box(h3i('08-vraceni-zbozi', 'Jak postupovat') + kv([['1.', 'Štítek vytiskněte.'], ['2.', 'Nalepte ho na zásilku.'], ['3.', 'Zásilku předejte dopravci.']], 28) +
      `<p style="margin:10px 0 0;${font(13, 19, C.muted)}">Číslo zásilky: <strong style="color:${C.ink}">#SHIPMENT_NUMBER#</strong></p>`) + SIGN) });

add({ kind: 'system', id: 59, code: 'orderStorefrontDetail', name: 'Detail objednávky pro zákazníka', aud: 'zakaznik',
  subject: 'Detail objednávky #ORDER_CODE# – #WEBSITE_NAME#',
  body: end(pre('Odkaz na detail vaší objednávky.') + h1('Odkaz na vaši objednávku') +
    p('Dobrý den,<br>posíláme vám odkaz na detail vaší objednávky. Pokračujte tlačítkem níže.') +
    `<div style="margin:20px 0 8px;text-align:center">#ORDER_STOREFRONT_DETAIL_BUTTON#</div>` + SIGN) });

add({ kind: 'system', id: 62, code: 'orderWithdrawalCustomer', name: 'Oznámení o vrácení zboží pro zákazníka', aud: 'zakaznik',
  subject: 'Žádost o vrácení #ORDER_WITHDRAWAL_CODE# přijata – #WEBSITE_NAME#',
  body: end(pre('Vaši žádost o vrácení zboží jsme přijali.') + badge('ok', 'Přijato') + h1('Žádost o&nbsp;vrácení jsme přijali') +
    p('Dobrý den,<br>potvrzujeme, že jsme přijali vaši žádost o&nbsp;vrácení zboží (odstoupení od kupní smlouvy) podanou přes náš on-line formulář.') +
    tiles([TILE.ret, TILE.orders, TILE.support]) +
    h2('Souhrn žádosti') + blk('#TEMPLATE.orderWithdrawal#') + SIGN) });

add({ kind: 'system', id: 65, code: 'orderWithdrawalAdmin', name: 'Oznámení o vrácení zboží pro admina', aud: 'obchod',
  subject: '[#WEBSITE_NAME#] Vrácení produktů #ORDER_WITHDRAWAL_CODE#',
  body: end(badge('warn', 'Vrácení zboží') + h1('Nová žádost o&nbsp;vrácení #ORDER_WITHDRAWAL_CODE#') +
    h2('Souhrn žádosti') + blk('#TEMPLATE.orderWithdrawal#') + SIGN) });

// stavy objednávek (Shoptet: pole „Předmět“ a „Text“; proměnná podpisu tu není ověřená -> statický podpis)
add({ kind: 'status', id: '-3&id=1', code: 'status-vyrizena', name: 'Stav: Vyřízena', aud: 'zakaznik',
  subject: 'Platba přijata, faktura k objednávce – Okla.cz',
  body: end(pre('Platbu jsme přijali, fakturu najdete v příloze.') + orderMeta('#ORDER_CODE#', '') + badge('ok', 'Zaplaceno') +
    h1('Platbu jsme přijali') +
    p('Dobrý den,<br>děkujeme, platbu za objednávku č.&nbsp;<strong style="color:#212121">#ORDER_CODE#</strong> jsme přijali.') +
    box(h3i('04-faktura', 'Faktura v&nbsp;příloze') + p('Fakturu najdete v&nbsp;příloze tohoto e-mailu ve formátu PDF.', { size: 14, lh: 21, m: '0' })) +
    p('O&nbsp;odeslání zásilky vás budeme informovat dalším e-mailem.') +
    tiles([TILE.track('#ORDER_CODE#', 'platba%20prijata'), TILE.orders, TILE.support]) + SIGN_STATIC) });
add({ kind: 'status', id: '-2&id=2', code: 'status-vyrizuje-se', name: 'Stav: Vyřizuje se', aud: 'zakaznik',
  subject: 'Objednávku připravujeme – Okla.cz',
  body: end(pre('Vaši objednávku právě připravujeme.') + orderMeta('#ORDER_CODE#', '') + badge('prep', 'Připravujeme') +
    h1('Objednávku připravujeme') +
    p('Dobrý den,<br>vaši objednávku č.&nbsp;<strong style="color:#212121">#ORDER_CODE#</strong> právě připravujeme. Jakmile zásilku předáme dopravci, pošleme vám e-mail s&nbsp;odkazem na její sledování.') +
    tiles([TILE.track('#ORDER_CODE#', 'zpracovani'), TILE.orders, TILE.support]) + SIGN_STATIC) });
add({ kind: 'status', id: '-4&id=5', code: 'status-stornovana', name: 'Stav: Stornována', aud: 'zakaznik',
  subject: 'Objednávka byla zrušena – Okla.cz',
  body: end(pre('Vaše objednávka byla zrušena.') + orderMeta('#ORDER_CODE#', '') + badge('bad', 'Zrušeno') +
    h1('Objednávka byla zrušena') +
    p('Dobrý den,<br>objednávku č.&nbsp;<strong style="color:#212121">#ORDER_CODE#</strong> jsme zrušili. Máte-li k&nbsp;ní jakýkoli dotaz, rádi vám pomůžeme.') +
    tiles([TILE.track('#ORDER_CODE#', 'zruseno'), TILE.orders, TILE.support]) + SIGN_STATIC) });

// informační e-maily (posílají se ručně z objednávky)
add({ kind: 'info', id: 1, code: 'info-doklad', name: 'Informační: Odeslání dokladu', aud: 'zakaznik',
  subject: 'Doklad z Okla.cz',
  body: end(pre('V příloze posíláme doklad.') + hero('04-faktura') + h1('Posíláme vám doklad') +
    p('Dobrý den,<br>v&nbsp;příloze vám posíláme #DOCUMENT_TYPE# č.&nbsp;<strong style="color:#212121">#DOCUMENT_NUMBER#</strong>.') + SIGN) });
add({ kind: 'info', id: 10, code: 'info-dekujeme', name: 'Informační: Děkujeme za Váš nákup', aud: 'zakaznik',
  subject: 'Děkujeme za nákup – Okla.cz',
  body: end(pre('Kopii dokladu k nákupu najdete v příloze.') + hero('04-faktura') + h1('Děkujeme za nákup') +
    p('Dobrý den,<br>v&nbsp;příloze vám posíláme kopii dokladu k&nbsp;vašemu nákupu. Těšíme se na vaši další návštěvu.') + SIGN) });
add({ kind: 'info', id: 13, code: 'info-zasilka', name: 'Informační: Odeslaná zásilka', aud: 'zakaznik',
  subject: 'Zásilka je na cestě – #WEBSITE_NAME#',
  body: end(shipped('#ORDER_NUMBER#', '#SHIPMENT_NUMBER#', '#SHIPMENT_DETAIL_URL#') + SIGN) });

// části šablon (sdílené)
const L = 80;
add({ kind: 'part', id: 3, code: 'signature', name: 'Část: Podpis emailu', body: signBlock(SIGN_INNER) });
add({ kind: 'part', id: 7, code: 'billingAddress', name: 'Část: Fakturační údaje', body: kv([
  ['Jméno', '#FULL_NAME#'], ['Ulice', '#STREET# #HOUSE_NUMBER#'], ['Obec', '#ZIP# #CITY#'], ['Stát', '#COUNTRY#'],
  ['E-mail', '#EMAIL#'], ['Telefon', '#PHONE#'], ['Firma', '#COMPANY#'], ['IČ', '#COMPANY_ID#'], ['DIČ', '#VAT_ID#'], ['Okres', '#DISTRICT#'], ['Poznámka', '#REMARK#']], L) });
add({ kind: 'part', id: 4, code: 'shippingAddress', name: 'Část: Doručovací údaje', body: kv([
  ['Jméno', '#DELIVERY_FULL_NAME#'], ['Ulice', '#DELIVERY_STREET# #DELIVERY_HOUSE_NUMBER#'], ['Obec', '#DELIVERY_ZIP# #DELIVERY_CITY#'],
  ['Stát', '#DELIVERY_COUNTRY#'], ['Firma', '#DELIVERY_COMPANY#']], L) });
add({ kind: 'part', id: 18, code: 'affiliateBillingAddress', name: 'Část: Fakturační údaje affiliate partnera', body: kv([
  ['Jméno', '#FULL_NAME#'], ['Ulice', '#STREET#'], ['Obec', '#ZIP# #CITY#'], ['E-mail', '#EMAIL#'], ['Telefon', '#PHONE#'],
  ['Firma', '#COMPANY#'], ['IČ', '#COMPANY_ID#'], ['DIČ', '#VAT_ID#']], L) });
add({ kind: 'part', id: 21, code: 'billingInfo', name: 'Část: Informace pro platbu převodem', body:
  box(h3i('05-platba', 'Platba převodem') + p('Celkovou částku pošlete na náš účet s&nbsp;těmito údaji:', { size: 14, lh: 21, m: '0 0 8px' }) +
    `<div style="margin:12px 0 0;border-top:1px dashed ${C.dash};padding:10px 0 0">` +
    kv([['Číslo účtu', '<strong>#BANK_ACCOUNT#</strong>'], ['Variabilní symbol', '<strong>#VARIABLE_SYMBOL#</strong>']], 130) + `</div>`) +
  // QR nikdy nemá vlastní pozadí: leží přímo na bílém e-mailu pod boxem, bez šedé plochy, rámečku a filtrů
  `<div class="okla-qr" style="margin:16px 0 0;text-align:center">#QR_CODE#</div>` +
  `<p style="margin:6px 0 0;text-align:center;${font(13, 19, C.muted)}">QR kód naskenujte v&nbsp;aplikaci své banky.</p>` });
add({ kind: 'part', id: 22, code: 'changePasswordInfo', name: 'Část: Info o změně hesla', body:
  small(`Z&nbsp;bezpečnostních důvodů si prosím vygenerované heslo změňte na vlastní v&nbsp;${a('#ACCOUNT_SETTINGS_URL#', 'nastavení účtu')}.`, '12px 0 0') });

// ---------- kontrola pravidel ----------
const backup = JSON.parse(fs.readFileSync(path.join(BACKUP, 'emaily_puvodni_2026-12-15.json'), 'utf8'));
const origOf = e => {
  if (e.kind === 'system') return backup.system[e.id] && (backup.system[e.id].title + ' ' + backup.system[e.id].content);
  if (e.kind === 'part') return backup.parts[e.id] && backup.parts[e.id].content;
  if (e.kind === 'info') return backup.info[e.id] && (backup.info[e.id].subject + ' ' + backup.info[e.id].description);
  if (e.kind === 'status') return '#ORDER_CODE#'; // ověřeno ve šabloně Vyřízena
};
const varsOf = s => new Set((s.match(/#[A-Z][A-Za-z_.\[\]=]+#/g) || []));
function lint(e) {
  const errs = [];
  const all = (e.subject || '') + e.body;
  const orig = varsOf(origOf(e) || '');
  for (const v of varsOf(all)) if (!orig.has(v)) errs.push(`proměnná ${v} v originále této akce není`);
  if (/#0094e7/i.test(all)) errs.push('#0094e7');
  if (/<!--\[if/i.test(all)) errs.push('MSO podmínka');
  if (/display:\s*(flex|grid)|position:|float:/i.test(all)) errs.push('flex/grid/position/float');
  for (const m of all.matchAll(/<img\b[^>]*>/g)) if (!/width="\d+"/.test(m[0]) || !/height="\d+"/.test(m[0]) || !/alt="/.test(m[0]) || !/src="https:\/\//.test(m[0])) errs.push('img bez width/height/alt/https');
  for (const m of all.matchAll(/href="([^"]*)"/g)) if (!/^(https:\/\/|mailto:|#[A-Z_]+#)/.test(m[1])) errs.push('href ' + m[1]);
  for (const m of all.replace(/<style>[\s\S]*?<\/style>/g, '').matchAll(/font-size:(\d+)px/g)) if (+m[1] < 12 && m[1] !== '1') errs.push('font-size ' + m[1]);
  for (const m of all.matchAll(/color:(#[0-9a-f]{6})/gi)) if (['#999999', '#aaaaaa', '#acacac', '#cccccc'].includes(m[1].toLowerCase())) errs.push('světlá šedá ' + m[1]);
  if (/\b(zde|klikněte zde)\b<\/a>/i.test(all)) errs.push('odkaz „zde“');
  return errs;
}

// ---------- náhledy ----------
const SAMPLE = {
  '#WEBSITE_NAME#': 'Okla.cz', '#ORDER_CODE#': '2026000123', '#ORDER_NUMBER#': '2026000123', '#ORDER_DATE#': '15. 12. 2026',
  '#ORDER_LINK#': '<a href="#">2026000123</a>', '#EMAIL#': 'jan.novak@example.cz', '#PASSWORD_LINK#': '<a href="#">Nastavit heslo</a>',
  '#LOGIN_URL#': 'https://www.okla.cz/login/', '#REBUILD_URL#': 'https://www.okla.cz/login/?reset=ab12cd', '#VERIFICATION_URL#': 'https://www.okla.cz/overeni/?t=ab12cd',
  '#AFFILIATE_LOGIN_URL#': 'https://www.okla.cz/affiliate/', '#CART_URL#': 'https://www.okla.cz/kosik/', '#UNSUBSCRIBE_URL#': 'https://www.okla.cz/odhlaseni/',
  '#CUSTOMER_GROUP#': 'Registrovaní zákazníci', '#CUSTOMER_AUTHORIZATION_URL#': '#', '#CUSTOMER_DELETE_URL#': '#',
  '#FULL_NAME#': 'Jan Novák', '#MESSAGE#': 'Dobrý den, dodáváte i do Slovenska? Děkuji.', '#PHONE#': '+420 600 000 000',
  '#PRODUCT_NAME#': 'ANENG TH104 – infračervený teploměr', '#PRODUCT_URL#': 'https://www.okla.cz/aneng-th104/',
  '#ARTICLE_URL#': 'https://www.okla.cz/nase-novinky/', '#ARTICLE_TITLE#': 'Naše novinky',
  '#COUPON_CODE#': 'OKLA-7KQ2', '#COUPON_VALID_FROM#': '15. 12. 2026', '#COUPON_VALID_UNTIL#': '31. 1. 2027', '#COUPON_USABILITY#': 'jednorázový', '#COUPON_DISCOUNT#': '10 %',
  '#DAYS_AFTER_ORDER#': '14', '#FAVORITE_PRODUCT_ACTION#': 'skladem', '#SHIPMENT_NUMBER#': 'Z123456789',
  '#SHIPMENT_DETAIL_URL#': '<a href="#">https://tracking.dopravce.cz/Z123456789</a>', '#ORDER_WITHDRAWAL_CODE#': 'VR-0042',
  '#DOCUMENT_TYPE#': 'fakturu', '#DOCUMENT_NUMBER#': '2026000456',
  '#DELIVERY_FULL_NAME#': 'Jan Novák', '#DELIVERY_COMPANY#': '', '#DELIVERY_STREET#': 'Dlouhá', '#DELIVERY_HOUSE_NUMBER#': '12',
  '#DELIVERY_CITY#': 'Praha 1', '#DELIVERY_ZIP#': '110 00', '#DELIVERY_COUNTRY#': 'Česká republika',
  '#COMPANY#': '', '#COMPANY_ID#': '', '#VAT_ID#': '', '#STREET#': 'Dlouhá', '#HOUSE_NUMBER#': '12', '#CITY#': 'Praha 1', '#DISTRICT#': '',
  '#ZIP#': '110 00', '#COUNTRY#': 'Česká republika', '#REMARK#': '', '#BANK_ACCOUNT#': '123456789/0100', '#VARIABLE_SYMBOL#': '2026000123',
  '#QR_CODE#': '<img src="../qr-ukazka.png" width="120" height="120" alt="QR platba">',
  '#ACCOUNT_SETTINGS_URL#': 'https://www.okla.cz/klient/',
};
// bloky, které generuje Shoptet: napodobeniny podle náhledu obalu Moderna
const wrapperRaw = fs.readFileSync(path.join(BACKUP, 'wrapper_moderna_nahled.html'), 'utf8');
// Okla není plátce DPH (admin: isVatPayer false), Shoptet tedy řádky s DPH nevypíše – v ukázce je vynecháme
const oc = (() => { const i = wrapperRaw.indexOf('<h2>Obsah objednávky</h2>'); const s = wrapperRaw.indexOf('<p>', i) + 3; const t = wrapperRaw.indexOf('</p>\n    <h2>', s); return wrapperRaw.slice(s, t > 0 ? t : wrapperRaw.indexOf('<h2>', s)); })()
  .replace(/Cena bez DPH[^<]*<br\s*\/?>\s*DPH[^<]*<br\s*\/?>/, '');
const shoptetBtn = l => `<a href="#" style="display:inline-block;background:#008ddd;color:#fff;padding:12px 24px;border-radius:4px;font:bold 14px Arial;text-decoration:none">${l}</a>`;
const BLOCKS = {
  '#TEMPLATE.orderContent#': oc, '#ABANDONED_CART#': oc, '#FAVORITE_PRODUCT#': oc,
  '#PRODUCT_RATING#': '<p><a href="#" title="ANENG TH104">ANENG TH104 – infračervený teploměr</a> – <a href="#">Ohodnotit produkt</a></p><p><a href="#">Ohodnotit obchod</a></p>',
  '#SHOPTET_PAY_ONLINE_PAYMENT_BUTTON#': shoptetBtn('Zaplatit online'), '#ORDER_STOREFRONT_DETAIL_BUTTON#': shoptetBtn('Zobrazit objednávku'),
  '#TEMPLATE.orderWithdrawal#': '<table cellspacing="5"><tr><td>Objednávka:</td><td>2026000123</td></tr><tr><td>Produkty:</td><td>ANENG TH104 – 1 ks</td></tr><tr><td>Důvod:</td><td>Odstoupení bez udání důvodu</td></tr></table>',
  '#TEMPLATE.discussionAdminFooter#': '<p>[<a href="#">schválit</a>] [<a href="#">smazat</a>]</p>',
};
const parts = {};
function fill(html) {
  let s = html;
  s = s.replace(/#EMAIL\[BILLING_METHOD=transfer\]\.billingInfo#/g, parts.billingInfo || '');
  s = s.replace(/#EMAIL\.(\w+)#/g, (m, k) => parts[k] ?? m);
  for (const [k, v] of Object.entries(BLOCKS)) s = s.split(k).join(v);
  for (const [k, v] of Object.entries(SAMPLE)) s = s.split(k).join(v);
  return s;
}
function wrap(fragment, title) {
  // vložit obsah do karty Moderny místo ukázkového textu Shoptetu
  const i = wrapperRaw.indexOf('<h1>Objednávka na');
  const j = wrapperRaw.indexOf('</td>', wrapperRaw.indexOf('S přátelskými'));
  return wrapperRaw.slice(0, i).replace('<title>Okla.cz</title>', `<title>${title}</title>`)
    .replace(/https:\/\/cdn\.myshoptet\.com\/usr\/www\.okla\.cz\/user\/logos\/email-logo\.png[^"]*/, '../email-logo-prazdne.png') + fragment + wrapperRaw.slice(j);
}

// ---------- výstup ----------
const tinyDir = process.argv.includes('--tiny') ? process.argv[process.argv.indexOf('--tiny') + 1] : null;
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(PREV, { recursive: true });
let bad = 0;
const manifest = [];
for (const e of E) {
  const errs = lint(e);
  if (errs.length) { bad++; console.log('LINT', e.code, errs); }
  fs.writeFileSync(path.join(OUT, `${e.code}.html`), e.body);
  const used = tinyDir && fs.existsSync(path.join(tinyDir, `${e.code}.html`)) ? fs.readFileSync(path.join(tinyDir, `${e.code}.html`), 'utf8') : e.body;
  if (e.kind === 'part') parts[e.code] = fill(used);
  manifest.push({ ...e, used });
}
for (const m of manifest) {
  const frag = m.kind === 'part' ? fill(m.used) : fill(m.used);
  fs.writeFileSync(path.join(PREV, `${m.code}.html`), wrap(frag, m.name));
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest.map(({ used, body, ...r }) => r), null, 2));

// galerie: každý e-mail na 640 / 375 / 320 px (jen světlá varianta)
const opt = manifest.map(m => `<option value="${m.code}">${m.kind === 'part' ? '⋯ ' : ''}${m.name}${m.aud === 'obchod' ? ' (obchodu)' : ''}</option>`).join('');
fs.writeFileSync(path.join(PREV, 'index.html'), `<!doctype html><html lang="cs"><meta charset="utf-8"><title>Okla.cz – e-maily</title>
<style>body{margin:0;font:14px/1.4 'Open Sans',Arial,sans-serif;background:#e6ebf2;color:#212121}header{position:sticky;top:0;background:#fff;padding:12px 20px;border-bottom:1px solid #dfe3e8;display:flex;gap:16px;align-items:center;z-index:2}
select{font:inherit;padding:6px 8px;border:1px solid #c8cfd8;border-radius:8px;max-width:520px}main{display:flex;gap:20px;padding:20px;align-items:flex-start;overflow-x:auto}
figure{margin:0}figcaption{font-weight:700;margin:0 0 6px}iframe{border:0;background:#fff;box-shadow:0 0 7px rgba(0,0,0,.16);border-radius:8px}#subj{color:#4d4d4d}</style>
<header><strong>E-maily Okla.cz</strong><select id="s">${opt}</select><span id="subj"></span></header>
<main><figure><figcaption>PC (640 px)</figcaption><iframe id="a" width="640" height="1400"></iframe></figure>
<figure><figcaption>Mobil 375 px</figcaption><iframe id="b" width="375" height="1400"></iframe></figure>
<figure><figcaption>Mobil 320 px</figcaption><iframe id="c" width="320" height="1400"></iframe></figure></main>
<script>const M=${JSON.stringify(Object.fromEntries(manifest.map(m => [m.code, m.subject || ''])))};
const s=document.getElementById('s');function go(){const c=s.value;for(const i of 'abc')document.getElementById(i).src=c+'.html';document.getElementById('subj').textContent=M[c]?'Předmět: '+M[c]:'';location.hash=c}
s.onchange=go;if(location.hash)s.value=location.hash.slice(1);go();</script></html>`);
// postup vložení do Shoptetu (jeden řádek na e-mail)
const ADMIN = { system: id => `/admin/detail-emailu-systemove-akce/?id=${id}`, status: id => `/admin/sablony-emailu-objednavky-detail/?statusId=${id}`,
  info: id => `/admin/informacni-email-detail/?id=${id}`, part: id => `/admin/cast-sablony-detail/?id=${id}` };
const GROUP = { part: '1. Části šablon (sdílené, vložit první)', system: '2. Systémové akce', status: '3. Stavy objednávek', info: '4. Informační e-maily' };
let md = '# Vložení e-mailů do Shoptetu\n\nVygenerováno skriptem `build.mjs`. U každého řádku: otevřít adresu v adminu → Předmět přepsat → v editoru *Nástroje → Zdrojový kód* nahradit celý obsah souborem z `out/` → Uložit.\n' +
  '\n## 0. Vzhled obalu (nejdřív)\n\nhttps://www.okla.cz/admin/vzhled-emailu/ → šablona **Moderna** a jako logo pro e-maily nahrát `email-logo-prazdne.png` (průhledné 200 × 1 px). Logo okla.cz je v hlavičce každého e-mailu vlevo nahoře; bez této výměny by se nad ním ukázalo ještě staré logo obalu.\n';
for (const k of ['part', 'system', 'status', 'info']) {
  md += `\n## ${GROUP[k]}\n\n| E-mail | Admin | Předmět | Soubor |\n|---|---|---|---|\n`;
  for (const e of E.filter(x => x.kind === k)) md += `| ${e.name}${e.aud === 'obchod' ? ' *(obchodu)*' : ''} | https://www.okla.cz${ADMIN[k](e.id)} | ${e.subject ? '`' + e.subject + '`' : '–'} | \`out/${e.code}.html\` |\n`;
}
fs.writeFileSync(path.join(HERE, 'POSTUP_SHOPTET.md'), md);
console.log(`${E.length} e-mailů, lint chyb: ${bad}`);
