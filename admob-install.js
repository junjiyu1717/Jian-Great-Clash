'use strict';
const fs=require('node:fs');
const p=__dirname+'/srvold.js';
let s=fs.readFileSync(p,'utf8');
const anchor='let u=usr(req);';
if(!s.includes("r==='admob/ssv'")){
 if(!s.includes(anchor))throw Error('Reward route anchor missing');
 s=s.replace(anchor,`if(r==='admob/ssv'&&req.method==='GET'){const event=await require('./admob-verify').verify(req.url.split('?')[1]||'');return respond(res,200,require('./admob-reward').grant(db,event))}let u=usr(req);if(r==='admob/token'&&req.method==='POST')return respond(res,200,require('./admob-reward').issue(db,u));`);
 fs.writeFileSync(p,s);
}
