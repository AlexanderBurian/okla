/* Draws the particle backgrounds of the homepage picks block (okla_home_banners.css):
   public/v91/img/promo/picks-art-1..3.svg for the three tiles (465x300, the tile's 1.55:1) and picks-art-wide.svg for
   the wide slide. A seeded random, so every run writes the same files. Run: node tools/home_picks_art.js */
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'..','public','v91','img','promo');
let seed=817;
const rand=()=>(seed=seed*16807%2147483647)/2147483647;

function tile(i){
 const groups=['','','',''];let curves='';
 for(let k=0;k<1500;k++){
  const t=rand(),v=(rand()+rand()+rand()-1.5),x=173+t*330+v*34,y=265-210*t+Math.sin(7*t+i*.7)*40+v*(22+90*t);
  groups[rand()**3*4|0]+='M'+Math.round(x)+' '+Math.round(y)+'h.1';
 }
 for(let k=0;k<9;k++)curves+='<path d="M170 '+(320+k*3)+'Q240 '+(190+k*8)+' 331 '+(195+k*5)+'T510 '+(22+k*5)+'" stroke="#78fff2" opacity=".21" stroke-width=".6"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 465 300" fill="none"><defs><radialGradient id="g"><stop stop-color="#34ffe8" stop-opacity=".8"/><stop offset="1" stop-color="#22ffe5" stop-opacity="0"/></radialGradient></defs>'+
  '<ellipse cx="355" cy="158" rx="112" ry="172" transform="rotate(39 355 158)" fill="url(#g)"/>'+curves+
  groups.map((d,k)=>'<path stroke="'+['#a4fffe','#4dffe8','#a7fff5','#fff'][k]+'" stroke-width="'+[.9,1.3,1.55,1.9][k]+'" stroke-linecap="round" opacity="'+[.35,.55,.72,.86][k]+'" d="'+d+'"/>').join('')+'</svg>';
}

function wide(){
 const dots=[[],[],[]];
 for(let j=0;j<2600;j++){
  const t=rand(),r=(rand()+rand()+rand()-1.5),x=440+1080*t,y=355-305*t+75*Math.sin(t*7.9)+r*125;
  dots[Math.floor(rand()**3*3)].push('M'+Math.round(x)+' '+Math.round(y)+'h.1');
 }
 const trail=dots.map((g,i)=>'<path d="'+g.join('')+'" stroke="'+['#6dfff5','#a0fff0','#fff'][i]+'" stroke-width="'+[1,1.6,2.4][i]+'" opacity="'+[.43,.67,.91][i]+'" stroke-linecap="round"/>').join('');
 const orbit=Array.from({length:10},(_,i)=>'<ellipse cx="1000" cy="169" rx="'+(387+i*12)+'" ry="'+(95+i*5)+'" transform="rotate(-16 1000 169)" stroke="#aeffff" stroke-width=".9" opacity="'+(.31-.024*i).toFixed(3)+'"/>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 337" preserveAspectRatio="none" fill="none">'+orbit+trail+'</svg>';
}

[1,2,3].forEach(i=>fs.writeFileSync(path.join(out,'picks-art-'+i+'.svg'),tile(i-1)));
fs.writeFileSync(path.join(out,'picks-art-wide.svg'),wide());
console.log('written to',out);
