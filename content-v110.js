'use strict';
const fs=require('fs'),assert=require('assert/strict');const dp=__dirname+'/data.json',hp=__dirname+'/game.html';const raw=fs.readFileSync(dp,'utf8'),d=JSON.parse(raw);let h=fs.readFileSync(hp,'utf8');if(d.contentV110)return;assert(h.includes(raw));
const clone=x=>JSON.parse(JSON.stringify(x));
const story=d.stages.filter(s=>s.mode==='story'&&s.chapter===8),extra=d.stages.filter(s=>s.mode!=='story');assert(story.length>=100&&extra.length>=50);
let n=Math.max(...d.stages.map(s=>Number(s.id.slice(1))).filter(Number.isFinite));let prev=story.at(-1).id;
for(let i=0;i<100;i++){const s=clone(story[i]);s.id='S'+String(++n).padStart(4,'0');s.chapter=9;s.region='차원의 붕괴';s.name='차원의 붕괴 · '+(i+1);s.unlock={...s.unlock,previousStageId:prev};prev=s.id;s.enemyBaseHp=Math.round(s.enemyBaseHp*1.1);for(const w of s.waves){w.hpMultiplier*=1.1;w.attackMultiplier*=1.1}d.stages.push(s)}
d.worlds.push({...clone(d.worlds.at(-1)),chapter:9,name:'차원의 붕괴'});
for(let i=0;i<50;i++){const s=clone(extra[i]);s.id='S'+String(++n).padStart(4,'0');s.name=(i<20?'크리스마스':i<40?'새해 대격돌':'초극난 도전')+' · '+(i<20?i+1:i<40?i-19:i-39);s.availability='always';d.stages.push(s)}
const names=['산타','빙결','눈사람','루돌프','선물','별빛','황금 용왕','새해','폭죽','달빛','차원 기사','공허 마법사','심연','시간 수호자','심연의 GOAT'];
let cnum=Math.max(...d.characters.map(c=>Number(c.id.slice(1))).filter(Number.isFinite));const pool=[];
for(let i=0;i<15;i++){const rank=i===14?'GOAT':i>=10?'울트라 레어':i>=5?'슈퍼 레어':'레어';const c=clone(d.characters.find(c=>c.rank===rank));c.id='J'+String(++cnum).padStart(3,'0');c.name=names[i]+' 유지안';c.forms=[c.name,names[i]+' 강화 유지안',names[i]+' 각성 유지안'];c.theme='시즌 대격돌';d.characters.push(c);d.allyAbilities[c.id]=[];pool.push(c)}
const ranks={'레어':50,'슈퍼 레어':35,'울트라 레어':14,'GOAT':1,'일반':0};const b=clone(d.banners[0]);b.id='B'+String(Math.max(...d.banners.map(x=>Number(x.id.slice(1))))+1).padStart(2,'0');b.name='시즌 대격돌';b.featuredCount=15;b.rankPercent=ranks;b.pool=pool.map(c=>{const count=pool.filter(x=>x.rank===c.rank).length;return{id:c.id,name:c.name,rank:c.rank,probabilityNumerator:ranks[c.rank],probabilityDenominator:100*count,percent:ranks[c.rank]/count}});d.banners.push(b);
d.contentV110=true;const next=JSON.stringify(d);h=h.replace(raw,()=>next);
h=h.replace('</body>',`<script id="jian-guide-v110">(()=>{const b=document.createElement('button');b.textContent='게임 도움말';b.style.cssText='position:fixed;right:8px;bottom:8px;z-index:50;font-size:12px;padding:6px';b.onclick=()=>{alert('1. 뽑기로 캐릭터 획득 → 저장소에서 사용\u005cn2. 편성에서 전투 캐릭터 선택\u005cn3. 스테이지 시작 후 자원이 모이면 출격\u005cn4. 골드와 XP로 캐릭터 및 기지 강화')};document.body.append(b)})();</script></body>`);
fs.writeFileSync(dp,next);fs.writeFileSync(hp,h);console.log('Content v1.1.0',d.characters.length,d.stages.length);
