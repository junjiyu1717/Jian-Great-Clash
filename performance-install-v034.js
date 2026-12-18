'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
let h=fs.readFileSync('game.html','utf8');
function rep(a,b){assert(h.includes(a),'v034 missing '+a);h=h.replace(a,()=>b)}
rep('function localize30(){','let lastLocalLang34="ko";function localize30(){');
rep('const dict=new Map(langRows[0].slice(4)', 'if(lang[0]==="ko"&&lastLocalLang34==="ko")return;lastLocalLang34=lang[0];const dict=new Map(langRows[0].slice(4)');
rep("const contextObserver29=new MutationObserver(()=>contextActions29());contextObserver29.observe(document.body,{childList:true,subtree:true});","const contextObserver29=new MutationObserver(()=>contextActions29());contextObserver29.observe($('modalInner'),{childList:true,subtree:true});");
rep("function contextActions29(){const box=$('modalInner');if(!box)return;","function contextActions29(){const box=$('modalInner');if(!box||$('modal').classList.contains('hidden'))return;");
rep("function go(t){tab=t;query='';page=0;render()}","function go(t){if(tab===t&&!query&&!page)return;tab=t;query='';page=0;render()}");
rep("function render(){wallet();$('mode').textContent=user?'온라인 · '+user.name:'오프라인 체험판';$('nav').innerHTML=", "let navKey34='';function render(){wallet();const mode34=user?'온라인 · '+user.name:'오프라인 체험판';if($('mode').textContent!==mode34)$('mode').textContent=mode34;if(navKey34!==tab){navKey34=tab;$('nav').innerHTML=");
rep(".join('');let m=$('main');if(tab==='home')",".join('')}let m=$('main');if(tab==='home')");
for(const m of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(!/\bsrc\s*=|type=["']application\/json/.test(m[1]))new vm.Script(m[2]);}
fs.writeFileSync('game.html',h);console.log('Performance v034 syntax and anchors passed');
