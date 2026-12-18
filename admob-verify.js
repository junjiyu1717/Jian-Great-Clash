'use strict';
const crypto=require('node:crypto');
let keys,expires=0;
async function verify(raw){
 const i=raw.indexOf('&signature=');
 if(i<0)throw Error('Missing signature');
 const signed=raw.slice(0,i),tail=new URLSearchParams(raw.slice(i+1)),q=new URLSearchParams(signed);
 if(tail.getAll('signature').length!==1||tail.getAll('key_id').length!==1||[...tail.keys()].length!==2)throw Error('Invalid signature fields');
 if(!keys||Date.now()>expires){const r=await fetch('https://www.gstatic.com/admob/reward/verifier-keys.json',{signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error('Verifier unavailable');keys=(await r.json()).keys;expires=Date.now()+3600000;}
 const key=keys.find(k=>String(k.keyId)===tail.get('key_id'));
 if(!key||!crypto.verify('sha256',Buffer.from(signed),key.pem,Buffer.from(tail.get('signature'),'base64url')))throw Error('Invalid signature');
 for(const k of ['ad_unit','transaction_id','custom_data','timestamp'])if(q.getAll(k).length!==1)throw Error('Invalid callback field');
 if(q.get('ad_unit')!=='7414765518'||!q.get('transaction_id')||!Number.isFinite(Number(q.get('timestamp')))||Math.abs(Date.now()-Number(q.get('timestamp')))>86400000)throw Error('Invalid reward callback');
 return {transaction:q.get('transaction_id'),token:q.get('custom_data'),timestamp:Number(q.get('timestamp'))};
}
module.exports={verify};
