'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const loc=n=>path.join(__dirname,n),read=n=>fs.readFileSync(loc(n),'utf8'),write=(n,s)=>fs.writeFileSync(loc(n),s);
function rep(s,a,b){assert(s.includes(a),'Ops v029 anchor missing: '+a.slice(0,150));return s.replace(a,()=>b)}
let raw=read('data.json'),D=JSON.parse(raw),old=read('engine.js'),e=old,h=read('game.html'),s=read('srvold.js'),panel=read('admin-panel.html'),account=read('account-v016.js');
if(!D.opsVersion29){
 const themes=['','무속성','얼음','악마','신성','기계','우주','고대','비행','혼돈','우주','언데드','화염','혼돈','혼돈','혼돈'];
 const byFamily={'화염':'얼음','빙결':'화염','번개':'기계','광선':'금속','파동':'비행','회복':'언데드','시간':'혼돈','吸인':'우주','흡인':'우주'};
 for(const c of D.characters){const target=byFamily[c.family]||themes[c.t]||null;if(target)c.opsAffinity={target,bonus:1.25,resist:.8,immune:c.rank==='GOAT'?['slow','stop','weak']:c.rank==='울트라 레어'?['slow']:[]}}
 const specs=[['S1001','주말 자원 원정 I','S0010','weekend'],['S1002','주말 자원 원정 II','S0020','weekend'],['S1003','크리스마스 대격돌 I','S0010','christmas'],['S1004','크리스마스 대격돌 II','S0030','christmas']];
 for(const [id,name,source,eventId] of specs){const t=structuredClone(D.stages.find(x=>x.id===source));assert(t);Object.assign(t,{id,name,mode:'event',chapter:1,regionNumber:0,stageNumber:1,eventId,unlock:{previousStageId:null,requiredStoryStageId:'S0010'}});t.reward={gold:350,xp:250,firstClearStones:0,firstClearTicket:0};D.stages.push(t)}
 D.opsVersion29=true;const updated=JSON.stringify(D);h=rep(h,raw,updated);raw=updated;
}
if(!e.includes('function setOpsConfig(')){
const helper="const opsRanks=['일반','레어','슈퍼 레어','울트라 레어','GOAT'],opsOriginal=D.banners.map(b=>({id:b.id,rates:{...b.rankPercent},pool:b.pool.map(x=>({...x}))}));let opsConfig={rev:0,rates:{},difficulty:{},events:{}},opsRateSignature='';function setOpsConfig(o){opsConfig=o&&typeof o==='object'?o:{rev:0,rates:{},difficulty:{},events:{}};const sig=JSON.stringify(opsConfig.rates||{});if(sig===opsRateSignature)return;opsRateSignature=sig;for(const b of D.banners){const base=opsOriginal.find(x=>x.id===b.id),r=opsConfig.rates?.[b.id]||base.rates;b.rankPercent={...r};const totals={};for(const x of base.pool)totals[x.rank]=(totals[x.rank]||0)+x.percent;b.pool=base.pool.map(x=>({...x,percent:totals[x.rank]>0?x.percent/totals[x.rank]*(r[x.rank]||0):0}));for(const x of b.pool){delete x.probabilityNumerator;delete x.probabilityDenominator}}}function battleConfig(id){const s=S[id];return {percent:opsConfig.difficulty?.[id]??(s?.mode==='story'?opsConfig.difficulty?.['W'+s.chapter]:undefined)??100,legacy:false}}function eventOpen(id,ms=Date.now()){const st=typeof id==='string'?S[id]:id;if(!st?.eventId)return true;const o=opsConfig.events?.[st.eventId];if(o?.mode==='open')return true;if(o?.mode==='closed')return false;if(o?.mode==='scheduled')return ms>=o.start&&ms<o.end;const t=new Date(ms+32400000);return st.eventId==='weekend'?[0,6].includes(t.getUTCDay()):st.eventId==='christmas'&&t.getUTCMonth()===11&&t.getUTCDate()>=24&&t.getUTCDate()<=26}function affinity(attacker,defender,legacy=false){if(legacy)return 1;if(attacker.side===1&&defender.side===-1){const a=C[attacker.id]?.opsAffinity;return a?.target===E[defender.id]?.attribute?a.bonus:1}if(attacker.side===-1&&defender.side===1){const a=C[defender.id]?.opsAffinity;return a?.target===E[attacker.id]?.attribute?a.resist:1}return 1}function immune(unit,key,legacy=false){return !legacy&&unit.side===1&&!!C[unit.id]?.opsAffinity?.immune.includes(key)}";
 e=rep(e,'function fresh(){',helper+'function fresh(){');
 e=rep(e,'function battle(p,id,seed=1,practice=false){let s=S[id];','function battle(p,id,seed=1,practice=false,config=battleConfig(id)){let s=S[id];if(s){const f=Math.max(.1,Math.min(3,Number(config?.percent||100)/100));s={...s,worldBalanceFactor:s.worldBalanceFactor*f,enemyBaseHp:Math.max(1,Math.round(s.enemyBaseHp*f))}}');
 e=rep(e,'for(let v of targets){let d=dmg;','for(let v of targets){let d=dmg*affinity(u,v,!!config?.legacy);');
 e=rep(e,"if(ab.includes('slow')&&rand()<.4)v.slow=","if(ab.includes('slow')&&rand()<.4&&!immune(v,'slow',!!config?.legacy))v.slow=");
 e=rep(e,"&&rand()<(ab.includes('stop')?1:.25))v.stop=","&&rand()<(ab.includes('stop')?1:.25)&&!immune(v,'stop',!!config?.legacy))v.stop=");
 e=rep(e,"if(ab.includes('weak')&&rand()<.35)v.weak=","if(ab.includes('weak')&&rand()<.35&&!immune(v,'weak',!!config?.legacy))v.weak=");
 e=rep(e,'function reward(p,s){let r=s.reward;','function reward(p,s){if(s.eventId&&!p.cleared[s.id])p.stones+=15;let r=s.reward;');
 e=rep(e,'return {C,E,S,','return {C,E,S,setOpsConfig,battleConfig,eventOpen,affinity,immune,');
 new vm.Script(e);h=rep(h,old,e);
}
if(!s.includes("const Ops29=require('./ops-v029.js')")){
 s=rep(s,"const D=require('./data.json'),G=require('./engine.js')(D);","const D=require('./data.json'),G=require('./engine.js')(D);const Ops29=require('./ops-v029.js');");
 const at="r=route.slice(5),out={};";
 s=rep(s,at,at+"const cfg29=Ops29.publicConfig(db);G.setOpsConfig(cfg29);const presence=session(req);if(presence?.uid)Ops29.track(db,db.users[presence.uid]);if(r==='ops/config'&&req.method==='GET')return respond(res,200,cfg29);if(r==='admin/ops'){admin(req);rate(req,'ops-admin',45);return respond(res,200,Ops29.admin(db,a,req.method,G,D,audit,p=>!!process.env.ADMIN_PASSWORD&&eq(p,process.env.ADMIN_PASSWORD)))}if(req.method==='POST'&&!r.startsWith('admin/')&&!['register','login','logout','battle/finish','recovery/reset'].includes(r)){if(cfg29.maintenance.enabled)return respond(res,503,{error:cfg29.maintenance.message||'서버 점검 중'});if(Number(req.headers['x-jian-web-version']||0)<cfg29.minVersion)return respond(res,426,{error:cfg29.updateMessage||'최신 버전으로 새로고침해 주세요.'});if((r==='battle/start'||r==='action'&&a.type==='draw')&&cfg29.rev>0&&Number(req.headers['x-jian-ops-rev'])!==cfg29.rev)return respond(res,409,{error:'운영 설정이 변경되었습니다. 화면을 새로고침하고 다시 시도하세요.'})}");
 s=rep(s,'let u=usr(req);','let u=usr(req);Ops29.track(db,u);if(r.startsWith("ops/")){rate(req,"ops-player",45);return respond(res,200,Ops29.player(db,u,r,a,req.method,G))}');
 s=rep(s,"if(!s||!Object.hasOwn(G.S,a.id)||!G.unlocked(u.p,s)||u.p.energy<s.energy)","if(!s||!Object.hasOwn(G.S,a.id)||!G.eventOpen(s)||!G.unlocked(u.p,s)||u.p.energy<s.energy)");
 s=rep(s,"db.battles[id]={uid:u.id,id:s.id,seed,profile:","db.battles[id]={uid:u.id,id:s.id,seed,battleConfig:G.battleConfig(s.id),profile:");
 s=rep(s,"out={session:id,seed,profile:profile(u)}","out={session:id,seed,battleConfig:db.battles[id].battleConfig,profile:profile(u)}");
 s=rep(s,"let m=G.battle(v.profile,v.id,v.seed),i=0;","let m=G.battle(v.profile,v.id,v.seed,false,v.battleConfig||{legacy:true,percent:100}),i=0;");
 new vm.Script(s);
}
if(!h.includes('let battleConfig29=null;')){
 h=rep(h,'let seed=Date.now()>>>0;session=null;','let battleConfig29=null;let seed=Date.now()>>>0;session=null;');
 h=rep(h,'seed=r.seed;session=r.session','seed=r.seed;session=r.session;battleConfig29=r.battleConfig');
 h=rep(h,'match=G.battle(p,id,seed,practice);','match=G.battle(p,id,seed,practice,battleConfig29||G.battleConfig(id));');
 h=rep(h,'speed=speed%3+1;','speed=speed===1?2:1;');
 h=rep(h,'let max=Math.max(1,Math.ceil(arr.length/','arr=arr.filter(c=>!window.jianFavoritesOnly||p.favorites?.includes(c.id)).sort((a,b)=>Number(!!p.favorites?.includes(b.id))-Number(!!p.favorites?.includes(a.id)));let max=Math.max(1,Math.ceil(arr.length/');
}
if(!panel.includes("['ops29','운영 확장']")){
 panel=rep(panel,"['audit','감사 로그']","['ops29','운영 확장'],['audit','감사 로그']");
 panel=rep(panel,"else if(tab==='summon')summonManage();","else if(tab==='ops29')ops29Panel();else if(tab==='summon')summonManage();");
 const js=read('ops-admin-ui-v029.js');new vm.Script(js);panel=rep(panel,'</body>','<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body>');
}
if(!account.includes('db.ops29?.backups'))account=rep(account,'delete db.users[id];','for(const b of db.ops29?.backups||[])delete b.profiles[id];delete db.users[id];');
const sb={module:{exports:{}},globalThis:{}};vm.runInNewContext(e,sb);const G=sb.module.exports(D),p=G.fresh();
assert.equal(D.stages.filter(s=>s.eventId).length,4);assert.equal(D.characters.length,314);
const st=G.S.S0001,base=G.battle(p,st.id,2).b.enemyHp;G.setOpsConfig({rates:{},difficulty:{W1:50},events:{weekend:{mode:'closed'}}});assert.equal(G.battle(p,st.id,2).b.enemyHp,Math.round(base*.5));assert.equal(G.battle(p,st.id,2,false,{percent:100,legacy:false}).b.enemyHp,base);assert(!G.eventOpen('S1001'));
const b=D.banners[0],r={...b.rankPercent};r['일반']-=.1;r.GOAT+=.1;G.setOpsConfig({rates:{[b.id]:r},difficulty:{},events:{weekend:{mode:'open'}}});assert(G.eventOpen('S1001'));assert(Math.abs(b.pool.reduce((a,x)=>a+x.percent,0)-100)<1e-7);assert(Math.abs(b.pool.filter(x=>x.rank==='GOAT').reduce((a,x)=>a+x.percent,0)-r.GOAT)<1e-7);G.setOpsConfig({rates:{},difficulty:{},events:{}});
const c=D.characters.find(c=>c.opsAffinity&&D.enemies.some(e=>e.attribute===c.opsAffinity.target)),enemy=D.enemies.find(e=>e.attribute===c.opsAffinity.target);assert.equal(G.affinity({side:1,id:c.id},{side:-1,id:enemy.id}),1.25);assert.equal(G.affinity({side:-1,id:enemy.id},{side:1,id:c.id}),.8);
const test=G.fresh(),before=test.stones;G.reward(test,G.S.S1001);G.reward(test,G.S.S1001);assert.equal(test.stones,before+15);
new vm.Script(account);for(const m of panel.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
write('data.json',raw);write('engine.js',e);write('game.html',h);write('srvold.js',s);write('admin-panel.html',panel);write('account-v016.js',account);
console.log('Ops v0.29: 4 event stages, difficulty snapshot, rate totals, affinity, one-time event reward, server syntax verified');
