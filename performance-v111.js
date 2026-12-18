'use strict';
const fs=require('fs'),assert=require('assert/strict');const p=__dirname+'/srvold.js';let s=fs.readFileSync(p,'utf8');if(s.includes('pageCache111'))return;
const a="if(!route.startsWith('/api/'))return handler(req,res);";assert(s.includes(a));s=s.replace(a,a+"\n  if(req.method==='GET'&&route==='/api/probabilities')return handler(req,res);");
const old="function page(res,name){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(fs.readFileSync(path.join(__dirname,name)))}";
assert(s.includes(old));s=s.replace(old,"const pageCache111=new Map();function page(res,name){let item=pageCache111.get(name);if(!item){const raw=fs.readFileSync(path.join(__dirname,name));item={raw,gzip:require('node:zlib').gzipSync(raw)};pageCache111.set(name,item)}const gzip=/\\bgzip\\b/.test(res.req?.headers?.['accept-encoding']||'');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Vary':'Accept-Encoding',...(gzip?{'Content-Encoding':'gzip'}:{})});res.end(gzip?item.gzip:item.raw)}");
new (require('vm').Script)(s);fs.writeFileSync(p,s);console.log('Performance v1.1.1 syntax passed');
