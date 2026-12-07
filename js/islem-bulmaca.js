// İşlem Bulmacası
// İşlemler (a ? b = c) soldan sağa ve yukarıdan aşağı dizilir, sayı kutularında kesişir
// ya da uç uca eklenir: "3 + ? = 13 × 2 = ?". Bazı sayılar "?" olur; kutuya dokunup
// 4 seçenekten doğrusunu seçince dolar. Her bulmaca adım adım çözülebilir olacak şekilde
// üretilir. +, −, × (çarpım tablosu 10×10'a kadar), sayılar 1–100. Süre 3 dakika.
window.IslemBulmaca=(()=>{
// Yazılar js/i18n.js içinde ('g.*' ortak, 'ib.*' bu oyun)
const t=(k,v)=>window.I18N.t(k,v);
const TIME=180,EQS=5,MINEQ=4,MAX=9,KEY='islem-bulmaca-rekor';
const SYM={'+':'+','-':'−','x':'×'};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const K=(r,c)=>r+','+c;
const best=()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}};
const saveBest=v=>{try{if(v>best()){localStorage.setItem(KEY,String(v));return true}}catch(e){}return false};
const mul=()=>Math.random()<.1?1:rnd(2,10);

let el=null,tick=null,endAt=0,score=0,done=0,mistakes=0,P=null,cur=null,busy=false;
const stop=()=>{if(tick){clearInterval(tick);tick=null}};

// ---- İşlem üretimi: p konumundaki sayı (0: a, 2: b, 4: c) v olsun ----
const makeEq=(p,v)=>{
for(const op of shuffle(['+','-','x'])){
let a,b,c;
if(p===0){a=v;
if(op==='+'){b=rnd(1,20);c=a+b}
else if(op==='-'){if(v<2)continue;b=rnd(1,Math.min(20,v-1));c=a-b}
else{if(v>10)continue;b=mul();c=a*b}}
else if(p===2){b=v;
if(op==='+'){a=rnd(1,20);c=a+b}
else if(op==='-'){c=rnd(1,20);a=b+c}
else{if(v>10)continue;a=mul();c=a*b}}
else{c=v;
if(op==='+'){if(v<2)continue;a=rnd(1,v-1);b=v-a}
else if(op==='-'){b=rnd(1,20);a=c+b}
else{const f=[];for(let x=1;x<=10;x++)if(v%x===0&&v/x<=10)f.push(x);
const g=f.filter(x=>x>1&&v/x>1);const pool=g.length?g:f;if(!pool.length)continue;a=pick(pool);b=v/a}}
if(a<=100&&b<=100&&c<=100&&a>=1&&b>=1&&c>=1)return{a,op,b,c};
}
return null;
};

// ---- Yerleştirme (d: 0 soldan sağa, 1 yukarıdan aşağı) ----
const tokens=e=>[e.a,e.op,e.b,'=',e.c];
const tryPlace=(cells,eqs,key,p,d,e)=>{
const [r,c]=key.split(',').map(Number),at=j=>[r+(d?j-p:0),c+(d?0:j-p)];
const g=cells.get(key);
// aynı yönde sadece uç uca eklenebilir: önceki işlemin sonucu yeni işlemin ilk sayısı olur
let chainBefore=false,chainAfter=false;
for(const[id,pos] of g.pos){
if(eqs[id].d!==d)continue;
if(p===0&&pos===4)chainBefore=true;
else if(p===4&&pos===0)chainAfter=true;
else return null;
}
const [br,bc]=at(-1),[ar,ac]=at(5);
if(!chainBefore&&cells.has(K(br,bc)))return null;
if(!chainAfter&&cells.has(K(ar,ac)))return null;
const keys=[];
for(let j=0;j<5;j++){
const [rr,cc]=at(j),k=K(rr,cc);keys.push(k);
if(j===p)continue;
if(cells.has(k))return null;
if(d===0?(cells.has(K(rr-1,cc))||cells.has(K(rr+1,cc))):(cells.has(K(rr,cc-1))||cells.has(K(rr,cc+1))))return null;
}
let r0=1e9,r1=-1e9,c0=1e9,c1=-1e9;
for(const k of [...cells.keys(),...keys]){const[x,y]=k.split(',').map(Number);r0=Math.min(r0,x);r1=Math.max(r1,x);c0=Math.min(c0,y);c1=Math.max(c1,y)}
if(r1-r0+1>MAX||c1-c0+1>MAX)return null;
return keys;
};
const put=(cells,eqs,e,d,keys)=>{
const id=eqs.length,t=tokens(e);
keys.forEach((k,j)=>{
const g=cells.get(k)||{t:j%2===0?'n':'o',v:t[j],pos:new Map()};
g.pos.set(id,j);cells.set(k,g);
});
eqs.push({...e,id,d,keys});
};

const layout=()=>{
for(let t=0;t<200;t++){
const cells=new Map(),eqs=[];
const a=rnd(2,20),first=makeEq(0,a);
const d0=rnd(0,1);
put(cells,eqs,first,d0,[0,1,2,3,4].map(j=>d0?K(j,0):K(0,j)));
let fails=0;
while(eqs.length<EQS&&fails<120){
const nums=[...cells].filter(([,g])=>g.t==='n');
const [key,g]=pick(nums),p=pick([0,2,4]),d=rnd(0,1);
const e=makeEq(p,g.v);
const keys=e&&tryPlace(cells,eqs,key,p,d,e);
if(!keys){fails++;continue}
put(cells,eqs,e,d,keys);
}
if(eqs.length>=MINEQ)return{cells,eqs};
}
return null;
};

// ---- Gizlenecek sayılar: 3. sınıf düzeyi için her işlemde TAM BİR "?" olur,
// yani her işlem kendi başına çözülür (başka işlemden sonuç taşımak gerekmez) ----
const solveOrder=(L,hidden)=>{
const known=new Set([...L.cells.keys()].filter(k=>L.cells.get(k).t==='n'&&!hidden.has(k)));
const order=[];let changed=true;
while(changed){changed=false;
for(const e of L.eqs){
const unk=[0,2,4].map(j=>e.keys[j]).filter(k=>!known.has(k));
if(unk.length===1){known.add(unk[0]);order.push([unk[0],e.id]);changed=true}
}}
return order.length===hidden.size?order:null;
};

const wrongOp=(e,p)=>{
const {a,op,b,c}=e,other=p===0?b:a;
if(p===4)return op==='+'?Math.abs(a-b):op==='-'?a+b:a+b;
if(op==='+')return c+other;
if(op==='-')return p===0?Math.abs(c-b):a+c;
return Math.abs(c-other);
};

const build=()=>{
for(let t=0;t<100;t++){
const L=layout();if(!L)continue;
for(let u=0;u<60;u++){
const hidden=new Set(L.eqs.map(e=>e.keys[pick([0,2,4])]));
if(L.eqs.some(e=>[0,2,4].filter(j=>hidden.has(e.keys[j])).length!==1))continue;
const order=solveOrder(L,hidden);
if(!order)continue;
const by=new Map(order);
const qs=new Map();
for(const k of hidden){
const v=L.cells.get(k).v,e=L.eqs[by.get(k)],p=e.keys.indexOf(k);
const o=new Set([v]);
for(const x of [wrongOp(e,p),v+1,v-1,v+2,v-2,v+10,v-10])if(o.size<4&&x>=1&&x<=100)o.add(x);
qs.set(k,{v,opts:shuffle([...o]),tried:new Set(),solved:false});
}
let r0=1e9,c0=1e9,r1=-1e9,c1=-1e9;
for(const k of L.cells.keys()){const[r,c]=k.split(',').map(Number);r0=Math.min(r0,r);c0=Math.min(c0,c);r1=Math.max(r1,r);c1=Math.max(c1,c)}
return{...L,qs,r0,c0,rows:r1-r0+1,cols:c1-c0+1};
}
}
return null;
};

// ---- Ekranlar ----
const intro=()=>{
stop();
el.innerHTML=`<div class="rs-card">
<h2 class="rs-h">${t('ib.title')}</h2>
<p class="rs-p">${t('ib.intro')}</p>
<div class="rb-ex"><b>${t('g.example')}</b> 3 + ? = 13 × 2 = ?<br>3 + <b>10</b> = 13, ${t('ib.then')} 13 × 2 = <b>26</b></div>
<div class="rs-actions"><button type="button" class="rs-go" id="ib-start">${t('g.start')}</button>${best()?`<span class="rb-best">${t('ib.best',{n:best()})}</span>`:''}</div>
</div>`;
};

const cellHtml=(r,c)=>{
const k=K(r+P.r0,c+P.c0),g=P.cells.get(k);
if(!g)return '<span class="rb-x"></span>';
if(g.t==='o')return `<span class="ib-cell op" aria-hidden="true">${g.v==='='?'=':SYM[g.v]}</span>`;
if(P.qs.has(k))return `<button type="button" class="ib-cell num hid" data-k="${k}" aria-label="${t('ib.empty')}">?</button>`;
return `<span class="ib-cell num">${g.v}</span>`;
};

const newPuzzle=()=>{
P=build();
const box=el.querySelector('#ib-board');
if(!P){box.innerHTML=`<p>${t('g.genFail')}</p>`;return}
const cells=[];for(let r=0;r<P.rows;r++)for(let c=0;c<P.cols;c++)cells.push(cellHtml(r,c));
box.innerHTML=`<div class="ib-grid" id="ib-grid" style="--cols:${P.cols};--rows:${P.rows}">${cells.join('')}</div>`;
el.querySelector('#ib-puz').textContent=done+1;
busy=false;
selectNext();
};

const play=()=>{
score=0;done=0;mistakes=0;
endAt=Date.now()+TIME*1000;
el.innerHTML=`<div class="rs-card">
<div class="rs-top">
<span class="rs-chip">${t('g.puzzle')} <b id="ib-puz">1</b></span>
<span class="rs-score">${t('g.score')} <b id="rs-score">0</b></span>
<span class="rs-time" id="rs-time">3:00</span>
</div>
<div class="rs-bar"><i id="rs-bar"></i></div>
<div class="ib-main">
<div class="ib-gridbox" id="ib-board"></div>
<div class="ib-side"><div class="rb-opts" id="ib-opts" aria-label="${t('g.options')}"></div><p class="rs-hint" id="rs-hint">${t('g.pickRight')}</p></div>
</div>
<div class="rs-actions"><button type="button" class="rs-ghost" id="ib-skip">${t('g.skipPuzzle')}</button><button type="button" class="rs-ghost" id="ib-quit">${t('g.quit')}</button></div>
</div>`;
newPuzzle();
el.querySelector('.rs-card').scrollIntoView({block:'start'});
tick=setInterval(update,200);update();
};

const update=()=>{
const ms=Math.max(0,endAt-Date.now()),s=Math.ceil(ms/1000);
const t=el&&el.querySelector('#rs-time'),bar=el&&el.querySelector('#rs-bar');
if(!t)return stop();
t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
t.classList.toggle('low',s<=20);bar.classList.toggle('low',s<=20);
bar.style.width=(ms/(TIME*10))+'%';
if(ms<=0)finish();
};

const finish=()=>{
stop();
const rec=saveBest(score);
el.innerHTML=`<div class="rs-card rs-end">
<h2 class="rs-h">${t('g.timeUp')}</h2>
<p class="rs-big">${score}<small>${t('ib.boxes')}</small></p>
${rec?`<p class="rs-rec">${t('g.newRecord')}</p>`:''}
<ul class="rs-stats"><li><b>${done}</b> ${t('g.puzzlesDone')}</li><li><b>${mistakes}</b> ${t('g.mistakes')}</li><li><b>${best()}</b> ${t('g.myRecord')}</li></ul>
<div class="rs-actions"><button type="button" class="rs-go" id="ib-again">${t('g.again')}</button></div>
</div>`;
el.querySelector('#ib-again').focus();
};

// ---- Seçim ve cevap ----
const isKnown=k=>!P.qs.has(k)||P.qs.get(k).solved;
// şu an çözülebilir mi: içinde olduğu bir işlemin diğer iki sayısı biliniyor
const readyEq=k=>P.eqs.find(e=>e.keys.includes(k)&&[0,2,4].every(j=>e.keys[j]===k||isKnown(e.keys[j])));

const paint=()=>{
const eqKeys=new Set(P.eqs.filter(e=>e.keys.includes(cur)).flatMap(e=>e.keys));
const grid=el.querySelector('#ib-grid');
[...grid.children].forEach((node,i)=>{
const k=K(Math.floor(i/P.cols)+P.r0,i%P.cols+P.c0);
node.classList.toggle('inq',eqKeys.has(k));
node.classList.toggle('cur',k===cur);
});
const q=P.qs.get(cur);
el.querySelector('#ib-opts').innerHTML=q.solved?`<p class="rb-solved">${t('ib.right',{v:q.v})}</p>`
:q.opts.map(v=>`<button type="button" class="rb-opt${q.tried.has(v)?' no':''}" data-opt="${v}" ${q.tried.has(v)?'disabled':''}>${v}</button>`).join('');
};
const select=k=>{cur=k;paint()};
const selectNext=()=>{
const open=[...P.qs].filter(([,q])=>!q.solved).map(([k])=>k);
if(!open.length)return;
select(open.find(readyEq)||open[0]);
};

const hintFor=k=>{
const e=readyEq(k);
if(!e)return t('ib.firstOther');
const p=e.keys.indexOf(k),{a,op,b,c}=e,o=p===0?b:a;
if(p===4)return t('ib.howMuch',{x:`${a} ${SYM[op]} ${b}`});
if(op==='+')return t('ib.howMuch',{x:`${c} − ${o}`});
if(op==='-')return t('ib.howMuch',{x:p===0?`${c} + ${b}`:`${a} − ${c}`});
return t('ib.times',{o,c});
};

const choose=(v,btn)=>{
const q=P&&cur&&P.qs.get(cur);
if(!q||q.solved||busy)return;
if(v===q.v){
q.solved=true;score++;
const b=el.querySelector(`.ib-cell[data-k="${cur}"]`);
b.textContent=v;b.classList.remove('hid');b.classList.add('ok','pop');b.setAttribute('aria-label',t('ib.right',{v}));
el.querySelector('#rs-score').textContent=score;
el.querySelector('#rs-hint').textContent=t('g.correct');
paint();
if([...P.qs.values()].every(x=>x.solved)){
busy=true;done++;
el.querySelector('#rs-hint').textContent=t('g.puzzleDone');
el.querySelector('#ib-grid').classList.add('win');
setTimeout(()=>{if(tick)newPuzzle()},900);
}else{const now=P;setTimeout(()=>{if(tick&&P===now)selectNext()},600)}
}else{
mistakes++;q.tried.add(v);
el.querySelector('#rs-hint').textContent=`${t('g.not',{v})} ${hintFor(cur)}`;
if(btn){btn.classList.add('no','shake');btn.disabled=true}
}
};

const onClick=e=>{
const b=e.target.closest('button');if(!b)return;
if(b.id==='ib-start'||b.id==='ib-again')return play();
if(b.id==='ib-quit')return finish();
if(b.id==='ib-skip')return newPuzzle();
if(b.dataset.opt)return choose(+b.dataset.opt,b);
if(b.dataset.k&&P&&P.qs.has(b.dataset.k)){
select(b.dataset.k);
el.querySelector('#rs-hint').textContent=readyEq(b.dataset.k)?t('g.pickRight'):t('ib.firstOther');
}
};

return{
mount(node){el=node;el.addEventListener('click',onClick);intro()},
unmount(){stop();if(el)el.removeEventListener('click',onClick);el=null;P=null;cur=null}
};
})();
