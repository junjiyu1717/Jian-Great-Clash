'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),write=(n,s)=>fs.writeFileSync(path.join(__dirname,n),s);
const raw=read('data.json'),D=JSON.parse(raw),old=read('engine.js');let h=read('game.html'),e=old;
function rep(s,a,b){assert(s.includes(a),'Belly anchor missing: '+a.slice(0,100));return s.replace(a,()=>b)}
assert.equal(D.characters.length,314);
const id='J315',b=D.banners.find(b=>b.id==='B01'),c={...D.characters[0],id,name:'뱃살 찐유',rank:'울트라 레어',theme:b.name,forms:['뱃살 찐유'],ability:'3초마다 10% 확률로 2.5초간 공격 피해 무효화',attack:'뱃살 박치기',role:'방어형',hp:8500,atk:750,range:100,move:8,interval:2,prep:.4,hits:1,cost:650,cool:20,color:'#e8ae77',motif:'통통한 배',design:'통통한 배와 보호막'};
D.characters.push(c);D.allyAbilities[id]=['bellyGuard'];
const ur=b.pool.filter(x=>x.rank===c.rank),total=ur.reduce((a,x)=>a+x.percent,0),share=total/(ur.length+1);
for(const x of ur){x.percent*=ur.length/(ur.length+1);delete x.probabilityNumerator;delete x.probabilityDenominator}
b.pool.push({id,name:c.name,rank:c.rank,percent:share});
assert(Math.abs(b.pool.reduce((a,x)=>a+x.percent,0)-100)<1e-7);
e=rep(e,'revived:false','revived:false,guardUntil:0,guardNext:b.tick+90');
e=rep(e,'for(let u of b.units){if(u.hp<=0||u.stop>b.time)continue;','for(let u of b.units){if(u.hp<=0)continue;if(u.abilities.includes("bellyGuard")&&b.tick>=u.guardNext){u.guardNext+=90;if(rand()<.1)u.guardUntil=b.tick+75}if(u.stop>b.time)continue;');
e=rep(e,'for(let v of targets){let d=dmg','for(let v of targets){if(v.guardUntil>b.tick)continue;let d=dmg');
h=rep(h,old,e);h=rep(h,raw,JSON.stringify(D));
const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 205"><g stroke="#303442" stroke-width="4" stroke-linejoin="round"><path d="M90 145L82 183H105L116 145M124 145L135 183H158L150 145" fill="#3d4d68"/><ellipse cx="120" cy="120" rx="66" ry="55" fill="#e8ae77"/><path d="M60 95Q120 72 180 95L181 113Q120 98 59 113Z" fill="#f2bc46"/><circle cx="120" cy="49" r="34" fill="#e8ae77"/><path d="M88 42Q86 12 120 15Q154 12 152 42L132 29L113 35Z" fill="#303442"/></g><g fill="#303442"><circle cx="109" cy="49" r="4"/><circle cx="131" cy="49" r="4"/><circle cx="120" cy="139" r="3"/></g><path d="M110 61Q120 69 130 61" fill="none" stroke="#303442" stroke-width="3"/></svg>';
let art=read('character-art-v019.js');art=rep(art,'function render(c,f=0,outline=\'\'){','function render(c,f=0,outline=\'\'){if(c.id==="J315")return '+JSON.stringify(svg)+';');new vm.Script(art);
h=rep(h,'26*Math.max(0,u.hp/u.maxHp),3)}for(let f','26*Math.max(0,u.hp/u.maxHp),3);const states=[];if(u.guardUntil>b.tick){states.push(["#2689dc","방"]);g.save();g.strokeStyle="#38a4e8";g.lineWidth=2;g.beginPath();g.ellipse(x,ground-size*.4,size*.45,size*.48,0,0,7);g.stroke();g.restore()}else if(u.shield>0)states.push(["#2689dc","방"]);if(u.slow>b.time)states.push(["#8054b3","↓"]);if(u.stop>b.time)states.push(["#4c9ecf","Ⅱ"]);if(u.weak>b.time)states.push(["#d44b4b","−"]);if(u.abilities.includes("rage")&&u.hp/u.maxHp<.5)states.push(["#319c55","↑"]);states.forEach(([color,label],i)=>{let xx=x-states.length*7+i*14;g.fillStyle=color;g.fillRect(xx,ground+3,13,13);g.fillStyle="#fff";g.font="bold 10px sans-serif";g.textAlign="center";g.fillText(label,xx+6.5,ground+13)})}for(let f');
h=h.replaceAll('314종','315종').replaceAll('}/314','}/315');
new vm.Script(e);for(const m of h.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const sb={module:{exports:{}},globalThis:{}};vm.runInNewContext(e,sb);const G=sb.module.exports(D);
assert.equal(D.characters.length,315);assert(G.C.J315);assert.equal(D.allyAbilities.J315[0],'bellyGuard');
let found=false;for(let seed=1;seed<=10000&&!found;seed+=37){const p=G.fresh();p.units[id]={level:1,form:0};p.deck=[id];const m=G.battle(p,D.stages[0].id,seed,true);m.b.cash=1e9;assert(m.cmd('spawn',id));const u=m.b.units[0];u.x=m.b.stage.battlefieldLength-35;for(let i=0;i<90;i++)m.step();if(u.guardUntil===165){found=true;assert.equal(u.guardNext,180)}}
assert(found,'Guard activation not observed');
write('data.json',JSON.stringify(D));write('engine.js',e);write('game.html',h);write('character-art-v019.js',art);
console.log('Belly v031: 315 units, valid banner rates, deterministic 90-tick guard roll and 75-tick duration verified');
