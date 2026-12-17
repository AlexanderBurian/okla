/* OKLA – sjednocení grafických hodnot (barvy, zaoblení, písmo) ve zdrojových CSS i v public/dist/*.css.

   Proč: 147 načítaných CSS souborů používalo 409 různých barev, 63 zaoblení a 13 zápisů písma; řada z nich
   se lišila jen nepatrně (např. #1a1a1a / #1d1d1f / #212121, zaoblení 9px vedle 8px). Skript nahradí:
   - barvy, které jsou od kanonické barvy vzdálené méně než ΔE2000 2,3 (okem téměř nerozlišitelné) – tools/unify/colormap.json;
     bílá a černá se nikdy neslučují s odstíny; alfa kanál (#rrggbbaa) zůstává;
   - lichá zaoblení na sudou škálu (3→4, 5→6, 7→8, 9→8, 13→12, 17→16, 25→24 px);
   - zápisy písma Open Sans na jeden: "Open Sans",Arial,sans-serif (ne v @font-face, tam musí zůstat jediný název).
   Mění jen hodnoty deklarací (ne selektory). dist se záměrně NEpřestavuje (node tools/build.js), protože
   commitnuté bundly obsahují pravidla, která ve zdrojích chybí – stejná záměna se proto aplikuje přímo i na dist.

   Použití: node tools/unify/unify_tokens.js [--dry] */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..','..'),PUB=path.join(ROOT,'public');
const DRY=process.argv.includes('--dry');
const CMAP=JSON.parse(fs.readFileSync(path.join(__dirname,'colormap.json'),'utf8'));
const RMAP={'3px':'4px','5px':'6px','7px':'8px','9px':'8px','13px':'12px','17px':'16px','25px':'24px'};
const FONT='"Open Sans",Arial,sans-serif';
const FONT_VARIANTS=new Set(['"Open Sans",sans-serif',"'Open Sans',Arial,sans-serif",'"Open Sans", "Segoe UI", Arial, sans-serif',
 "'Open Sans',system-ui,sans-serif","'Open Sans','Segoe UI',Arial,sans-serif",'"Open Sans", Arial, sans-serif',"'Open Sans', Arial, sans-serif"]);
const COLOR_PROP=/^(--[\w-]+|color|background(-color|-image)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|box-shadow|text-shadow|fill|stroke|caret-color|accent-color|text-decoration(-color)?|column-rule(-color)?|filter|mask|-webkit-text-fill-color|-webkit-tap-highlight-color|scrollbar-color|stop-color)$/i;
const RADIUS_PROP=/^border(-(top|bottom|start|end)-(left|right|start|end))?-radius$/i;

function full(h){h=h.toLowerCase();if(h.length===4||h.length===5)h='#'+[...h.slice(1)].map(c=>c+c).join('');return h}
function mapColors(v,st){return v.replace(/#[0-9a-fA-F]{3,8}\b/g,m=>{
 if(![4,5,7,9].includes(m.length))return m;
 const f=full(m),rgb=f.slice(0,7),a=f.slice(7),to=CMAP[rgb];
 if(!to)return m; st.color++; return to+a})}
function mapRadius(v,st){return v.replace(/(^|[\s/])(\d+px)(?=$|[\s/!])/g,(m,p,x)=>RMAP[x]?(st.radius++,p+RMAP[x]):m)}

function transform(css,st){
 // declarations: property:value up to ; or } (values never contain { } ;  in these files except url/strings handled by [^;{}])
 return css.replace(/((?:[{;]|\*\/)\s*)(-{0,2}[A-Za-z][\w-]*)(\s*:\s*)([^;{}]*)/g,(m,pre,prop,colon,val,off)=>{
  let v=val;
  if(COLOR_PROP.test(prop))v=mapColors(v,st);
  if(RADIUS_PROP.test(prop))v=mapRadius(v,st);
  if(/^font-family$/i.test(prop)&&!/@font-face\s*\{\s*$/.test(css.slice(Math.max(0,off-40),off+pre.length))){const t=v.replace(/\s*!important\s*$/,''),imp=v.slice(t.length);if(FONT_VARIANTS.has(t.trim())){st.font++;v=FONT+imp}}
  return pre+prop+colon+v});
}

function loadedCssSources(){
 const src=fs.readFileSync(path.join(PUB,'zapati_firsthalf.js'),'utf8'),a=src.indexOf('/*@bundles*/'),b=src.indexOf('/*@end*/');
 const box={};vm.createContext(box);vm.runInContext(src.slice(a,b)+'\nthis.BUNDLES=BUNDLES;',box);
 const out=new Set();for(const bb of box.BUNDLES)for(const f of bb.slice(1).flat())if(typeof f==='string'&&f.endsWith('.css'))out.add(f);
 return [...out];
}
const files=[...loadedCssSources(),...fs.readdirSync(path.join(PUB,'dist')).filter(f=>f.endsWith('.css')).map(f=>'dist/'+f)];
const tot={color:0,radius:0,font:0};let changed=0;
for(const f of files){
 const p=path.join(PUB,f);if(!fs.existsSync(p))continue;
 const css=fs.readFileSync(p,'utf8'),st={color:0,radius:0,font:0},out=transform(css,st);
 if(out!==css){changed++;if(!DRY)fs.writeFileSync(p,out)}
 for(const k in tot)tot[k]+=st[k];
}
console.log((DRY?'[dry] ':'')+'files changed: '+changed+' / '+files.length+'; replacements – colors: '+tot.color+', radii: '+tot.radius+', fonts: '+tot.font);
