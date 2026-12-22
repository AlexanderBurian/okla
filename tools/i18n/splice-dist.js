/* put changed v91 JS/CSS sources into dist by exact replacement of the old minified text */
const fs=require('fs'),cp=require('child_process'),path=require('path');const es=require('C:/Users/OMEN/Desktop/OKLA.CZ/work_subcats_i18n/tools/node_modules/esbuild');
const calm=c=>c.replace(/font-weight:\s*(?:6[5-9]\d|[7-9]\d\d|bold(?:er)?)/gi,'font-weight:600').replace(/(font:\s*(?:italic\s+|normal\s+|oblique\s+)?)(?:6[5-9]\d|[7-9]\d\d|bold(?:er)?)(\s)/gi,'$1600$2').replace(/(--[\w-]*(?:fw|weight)[\w-]*:\s*)(?:6[5-9]\d|[7-9]\d\d|bold(?:er)?)/gi,'$1600');
const min=s=>es.transformSync(calm(s.replace(/^\ufeff/,'')),{loader:'js',minifyWhitespace:true,minifyIdentifiers:true,minifySyntax:false,legalComments:'none',charset:'utf8'}).code.replace(/\s+$/,'');
const ref=process.argv[2]||'HEAD';const n=s=>s.replace(/\r\n/g,'\n');
const files=cp.execSync(`git diff --name-only ${ref} -- public/v91`,{encoding:'utf8'}).trim().split('\n').filter(f=>f.endsWith('.js')&&!/okla_i18n_|\/i18n\//.test(f));
const D={};for(const d of fs.readdirSync('public/dist').filter(f=>f.endsWith('.js')))D[d]=fs.readFileSync('public/dist/'+d,'utf8');
for(const f of files){const o=min(n(cp.execSync(`git show ${ref}:${f}`,{encoding:'utf8',maxBuffer:1e8}))),w=min(n(fs.readFileSync(f,'utf8')));let hit=0;
 for(const d in D){const crlf=D[d].includes('\r\n'),s=n(D[d]);if(s.includes(o)){hit++;const r=s.replace(o,()=>w);new Function(r);D[d]=crlf?r.replace(/\n/g,'\r\n'):r;fs.writeFileSync('public/dist/'+d,D[d])}}
 console.log(hit?'ok ':'MISS',f)}
