// Oyunlarda kayıtlı kelime sesleri (ör. js/gunler-ses.js, js/aylar-ses.js: {kelime: base64 m4a}).
// Tarayıcının sesli okuması (speechSynthesis) kullanılmaz: bazı cihazlarda okuma bitince
// "pat" diye tık sesi çıkarıyor. Burada sesler Web Audio ile çalınır: yumuşakça başlar ve
// biter, oyun açıkken ses kanalı açık kalır.
// Kullanım: const s=Ses(()=>window.GunlerSes); s.has('Monday'); s.say('Monday'); s.close();
window.Ses=clips=>{
let ctx=null,out=null,cur=null;
const bufs={};
const AC=()=>window.AudioContext||window.webkitAudioContext;
const has=w=>!!(AC()&&clips()&&clips()[w]);
const b64=s=>{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u.buffer};
const audio=()=>{
if(!ctx){const A=AC();ctx=new A();out=ctx.createGain();out.connect(ctx.destination)}
if(ctx.state==='suspended')ctx.resume().catch(()=>{});
};
const buf=w=>bufs[w]||(bufs[w]=new Promise(ok=>{
try{const p=ctx.decodeAudioData(b64(clips()[w]),ok,()=>ok(null));if(p&&p.catch)p.catch(()=>ok(null))}catch(e){ok(null)}
}));
const hush=()=>{
if(!cur)return;
const {src,g}=cur;cur=null;
try{const n=ctx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+.04);src.stop(n+.05)}catch(e){}
};
const say=w=>{
if(!has(w))return;
try{audio()}catch(e){return}
const c=ctx;
buf(w).then(b=>{
if(!b||ctx!==c)return;
hush();
const src=ctx.createBufferSource(),g=ctx.createGain();
src.buffer=b;src.connect(g);g.connect(out);
const n=ctx.currentTime;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(1,n+.01);
src.start(n);cur={src,g};
src.onended=()=>{if(cur&&cur.src===src)cur=null};
});
};
const close=()=>{hush();if(ctx){const c=ctx;ctx=null;setTimeout(()=>c.close().catch(()=>{}),100)}for(const k in bufs)delete bufs[k]};
return{has,say,close};
};
