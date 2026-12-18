'use strict';
const fs=require('fs'),assert=require('assert/strict');
const dp=__dirname+'/data.json',hp=__dirname+'/game.html';
const raw=fs.readFileSync(dp,'utf8'),d=JSON.parse(raw);let h=fs.readFileSync(hp,'utf8');
if(d.balanceV101)return;
assert(h.includes(raw),'Catalog mismatch');
const factors={'일반':[.95,.95],'레어':[.92,.92],'슈퍼 레어':[.90,.90],'울트라 레어':[.88,.85],'GOAT':[.85,.82]};
for(const c of d.characters){const f=factors[c.rank];assert(f,c.rank);c.hp=Math.max(1,Math.round(c.hp*f[0]));c.atk=Math.max(1,Math.round(c.atk*f[1]));}
for(const s of d.stages){const f=s.mode==='story'?1.25+.05*(s.chapter-1):s.difficulty>=9?2:s.difficulty>=7?1.8:1.65;s.enemyBaseHp=Math.round(s.enemyBaseHp*f);for(const w of s.waves){w.hpMultiplier*=f;w.attackMultiplier*=f;}}
d.balanceV101=true;
const next=JSON.stringify(d);fs.writeFileSync(dp,next);fs.writeFileSync(hp,h.replace(raw,()=>next));
console.log('Balance v1.0.1',d.characters.length,d.stages.length);
