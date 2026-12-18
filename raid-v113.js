'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const p=__dirname+'/game.html';let h=fs.readFileSync(p,'utf8');if(h.includes('jian-raid113'))return;
const script=`<script id="jian-raid113">(()=>{
window.raid113=function(){const stages=D.stages.filter(s=>s.name.startsWith('초극난 도전'));modal('<h2>보스 도전</h2><p>기존 초극난 스테이지에 도전하고 정식 전투 보상을 획득하세요.</p>'+stages.map(s=>'<button onclick="stageInfo(\\\''+s.id+'\\\')">'+esc(s.name)+'</button>').join(''))};
window.awaken113=function(){const list=Object.entries(p.units).filter(([id,u])=>C[id]&&C[id].forms.length>=4);modal('<h2>캐릭터 각성</h2><p>레벨 60부터 기존 4차 진화 가능</p>'+list.map(([id,u])=>'<div class="panel">'+esc(C[id].name)+' · Lv.'+u.level+' <button '+(u.level<60||u.form===3?'disabled':'')+' onclick="evolve(\\\''+id+'\\\',3)">각성</button></div>').join(''))};
const old=render;render=function(){old();if(tab==='home'){const box=document.createElement('div');box.className='row';box.innerHTML='<button onclick="raid113()">보스 도전</button><button onclick="awaken113()">캐릭터 각성</button>';$('main').append(box)}};render();
})();</script>`;
assert(h.includes('</body>'));h=h.replace('</body>',script+'</body>');for(const m of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(!/\bsrc\s*=|type=["']application\/json/.test(m[1]))new vm.Script(m[2]);fs.writeFileSync(p,h);console.log('Raid access v1.1.3 syntax passed');
