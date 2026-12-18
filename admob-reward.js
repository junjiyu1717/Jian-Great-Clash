'use strict';
const crypto=require('node:crypto');
const day=t=>new Date(t+9*3600000).toISOString().slice(0,10);
function issue(db,u,now=Date.now()){
 const ledger=db.adRewards??={tokens:{},transactions:{}};
 const date=day(now);
 if((u.p.adReward?.date===date?u.p.adReward.count:0)>=4)throw Error('오늘 광고 보상을 모두 받았습니다');
 for(const [k,v] of Object.entries(ledger.tokens))if(v.exp<now)delete ledger.tokens[k];
 const token=crypto.randomBytes(32).toString('hex');
 ledger.tokens[token]={uid:u.id,exp:now+1800000,date};
 return {token};
}
function grant(db,event,now=Date.now()){
 const ledger=db.adRewards??={tokens:{},transactions:{}};
 const key=crypto.createHash('sha256').update(event.transaction).digest('hex');
 if(Object.hasOwn(ledger.transactions,key))return {duplicate:true};
 if(!/^[a-f0-9]{64}$/.test(event.token))throw Error('Invalid token');
 const t=ledger.tokens[event.token],u=t&&db.users[t.uid];
 if(!t||!u||u.banned||t.exp<now||t.date!==day(now))throw Error('Expired reward');
 const n=u.p.adReward?.date===t.date?u.p.adReward.count:0;
 if(n>=4)throw Error('Daily cap');
 if(!Number.isSafeInteger(u.p.stones)||u.p.stones<0||u.p.stones>Number.MAX_SAFE_INTEGER-50)throw Error('Invalid balance');
 u.p.stones+=50;u.p.adReward={date:t.date,count:n+1};
 ledger.transactions[key]={uid:u.id,at:now};delete ledger.tokens[event.token];
 return {granted:50,count:n+1};
}
module.exports={issue,grant,day};
