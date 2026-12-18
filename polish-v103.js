'use strict';
const fs=require('fs');const p=__dirname+'/game.html';let h=fs.readFileSync(p,'utf8');
if(h.includes('jian-polish-v103'))return;
const extra=`<style id="jian-polish-v103">button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}button:active{filter:brightness(.85);transform:scale(.98)}@media(prefers-reduced-motion:reduce){button{transition:none!important}}</style><script>
(()=>{let audio, last=0;function sound(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(65,t+.09);g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.13)}catch{}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const t=performance.now();if(t-last<65)return;last=t;if(/대포|출격|공격/.test(b.textContent)){sound();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{transform:'scale(.93)'},{transform:'scale(1)'}],{duration:140})}},true);
})();
</script>`;
h=h.replace('</body>',extra+'</body>');fs.writeFileSync(p,h);
const q=__dirname+'/release.html';if(fs.existsSync(q))fs.writeFileSync(q,fs.readFileSync(q,'utf8').replaceAll('v1.0.0','v1.0.3'));
