/* Doğum günü sürprizi: her yıl 13 Aralık'ta açılışta havai fişek + konfeti.
   Deneme için: adresin sonuna ?dogumgunu eklenir (her seferinde gösterir). */
(function(){
'use strict';
const q=new URLSearchParams(location.search).has('dogumgunu');
const d=new Date();
const today=d.getMonth()===11&&d.getDate()===13;
if(!today&&!q)return;
const key='bday-'+d.getFullYear();
let seen=false;try{seen=localStorage.getItem(key)==='1'}catch(e){}
const T={
tr:{h:'İyi ki doğdun Defne!',p:'Doğum günün kutlu olsun! Yeni yaşında bol bol öğren, bol bol eğlen.',b:'Teşekkürler!',c:'Kapat'},
en:{h:'Happy Birthday, Defne!',p:'Have a wonderful day! Learn lots and have lots of fun this year.',b:'Thank you!',c:'Close'},
es:{h:'¡Feliz cumpleaños, Defne!',p:'¡Que tengas un día maravilloso! Aprende mucho y diviértete mucho este año.',b:'¡Gracias!',c:'Cerrar'}
};
const tx=()=>T[(window.I18N&&window.I18N.lang)||'tr']||T.tr;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL=['#EE6A4C','#F5B83D','#5BB07D','#FF8FB1','#6EC1FF','#B48CFF','#FFFFFF'];
const R=(a,b)=>a+Math.random()*(b-a);

// Gün boyunca başlıkta süs + başlığa tebrik
document.body.classList.add('bday');
const bunting=document.createElement('div');
bunting.className='bunting';bunting.setAttribute('aria-hidden','true');
for(let i=0;i<24;i++){const f=document.createElement('i');f.style.setProperty('--c',COL[i%6]);f.style.setProperty('--r',(i%2?-4:4)+'deg');bunting.appendChild(f)}
document.body.prepend(bunting);

if(seen&&!q)return;
try{localStorage.setItem(key,'1')}catch(e){}

const ov=document.createElement('div');
ov.className='bday-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
const card=document.createElement('div');card.className='bday-card';
const h=document.createElement('h2'),p=document.createElement('p'),b=document.createElement('button');
b.type='button';
const fill=()=>{const t=tx();h.textContent='🎂 '+t.h+' 🎉';p.textContent=t.p;b.textContent=t.b;ov.setAttribute('aria-label',t.h)};
fill();card.append(h,p,b);ov.append(cv,card);document.body.appendChild(ov);b.focus();

let raf=0,alive=true;
const ctx=cv.getContext('2d');
let W=0,H=0,dpr=1;
const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
size();addEventListener('resize',size);
const rockets=[],sparks=[],conf=[];
function launch(){rockets.push({x:R(W*.15,W*.85),y:H,vy:-R(H*.014,H*.019),ty:R(H*.15,H*.45),c:COL[(Math.random()*6)|0]})}
function burst(x,y,c){
  const n=reduce?0:70,two=Math.random()<.4;
  for(let i=0;i<n;i++){const a=Math.PI*2*i/n,s=R(1.5,5.5);
    sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:two&&i%2?'#FFFFFF':c})}
}
function confetti(){for(let i=0;i<140;i++)conf.push({x:R(0,W),y:R(-H,0),vx:R(-1,1),vy:R(1.5,4),w:R(6,11),h:R(4,8),a:R(0,6.3),va:R(-.2,.2),c:COL[(Math.random()*6)|0]})}
let t=0;
function frame(){
  if(!alive)return;
  t++;
  ctx.clearRect(0,0,W,H);
  if(t%38===1&&t<700)launch();
  if(t%38===19&&t<700)launch();
  for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.y+=r.vy;r.vy*=.985;
    ctx.fillStyle=r.c;ctx.beginPath();ctx.arc(r.x,r.y,2.5,0,6.3);ctx.fill();
    if(r.y<=r.ty||r.vy>-2){burst(r.x,r.y,r.c);rockets.splice(i,1)}}
  for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.x+=s.vx;s.y+=s.vy;s.vx*=.98;s.vy=s.vy*.98+.06;s.l-=.012;
    if(s.l<=0){sparks.splice(i,1);continue}
    ctx.globalAlpha=s.l;ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(s.x,s.y,2.2,0,6.3);ctx.fill()}
  ctx.globalAlpha=1;
  for(let i=conf.length-1;i>=0;i--){const c=conf[i];c.x+=c.vx+Math.sin(c.a)*.8;c.y+=c.vy;c.a+=c.va;
    if(c.y>H+20){if(t<700){c.y=-20;c.x=R(0,W)}else{conf.splice(i,1);continue}}
    ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle=c.c;ctx.fillRect(-c.w/2,-c.h/2,c.w,c.h);ctx.restore()}
  raf=requestAnimationFrame(frame);
}
if(!reduce){confetti();raf=requestAnimationFrame(frame)}
const close=()=>{alive=false;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('keydown',onKey);ov.classList.add('out');setTimeout(()=>ov.remove(),400)};
const onKey=e=>{if(e.key==='Escape')close()};
addEventListener('keydown',onKey);
b.addEventListener('click',close);
ov.addEventListener('click',e=>{if(e.target===ov||e.target===cv)close()});
// dil değişirse kart da değişsin
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-lang]'))setTimeout(fill,0)});
})();
