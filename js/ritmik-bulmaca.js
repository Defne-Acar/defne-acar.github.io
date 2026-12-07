// Ritmik Bulmaca
// Her ipucu bir ritmik sayma sorusu: "5'ten başlayarak 3'er 3'er ritmik sayarken 5. sayı nedir?"
// Başlangıç sayısı 1. sayıdır: 5, 8, 11, 14, 17 → cevap 17.
// Cevap sayının yazıyla bitişik hâli (17 → ONYEDİ) ve cevaplar bir çengel bulmacada kesişir.
// Soruya (hücre ya da ipucu) dokununca 4 yazılı cevap çıkar; doğrusu seçilince kelime
// bulmacaya yazılır. Tablet ve telefon için klavye yok. Süre 3 dakika;
// bir bulmaca bitince yenisi gelir. Puan = çözülen soru sayısı. Rekor bu cihazda saklanır.
window.RitmikBulmaca=(()=>{
const TIME=180,WORDS=5,MAXW=11,KEY='ritmik-bulmaca-rekor';
// Yazılar js/i18n.js içinde ('g.*' ortak, 'rb.*' bu oyun). Cevaplar seçili dilde sayı kelimeleri:
// 17 → ONYEDİ / SEVENTEEN / DIECISIETE (boşluksuz, büyük harf). MAXL: dile göre en uzun kelime.
const t=(k,v)=>window.I18N.t(k,v);
const lang=()=>window.I18N.lang;
const W={
tr:n=>{const O=['','BİR','İKİ','ÜÇ','DÖRT','BEŞ','ALTI','YEDİ','SEKİZ','DOKUZ'],T=['','ON','YİRMİ','OTUZ','KIRK','ELLİ','ALTMIŞ','YETMİŞ','SEKSEN','DOKSAN'];
return n===100?'YÜZ':T[Math.floor(n/10)]+O[n%10]},
en:n=>{const O=['','ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','ELEVEN','TWELVE','THIRTEEN','FOURTEEN','FIFTEEN','SIXTEEN','SEVENTEEN','EIGHTEEN','NINETEEN'],
T=['','','TWENTY','THIRTY','FORTY','FIFTY','SIXTY','SEVENTY','EIGHTY','NINETY'];
return n===100?'ONEHUNDRED':n<20?O[n]:T[Math.floor(n/10)]+O[n%10]},
es:n=>{const O=['','UNO','DOS','TRES','CUATRO','CINCO','SEIS','SIETE','OCHO','NUEVE','DIEZ','ONCE','DOCE','TRECE','CATORCE','QUINCE','DIECISÉIS','DIECISIETE','DIECIOCHO','DIECINUEVE',
'VEINTE','VEINTIUNO','VEINTIDÓS','VEINTITRÉS','VEINTICUATRO','VEINTICINCO','VEINTISÉIS','VEINTISIETE','VEINTIOCHO','VEINTINUEVE'],
T=['','','','TREINTA','CUARENTA','CINCUENTA','SESENTA','SETENTA','OCHENTA','NOVENTA'];
return n===100?'CIEN':n<30?O[n]:T[Math.floor(n/10)]+(n%10?'Y'+O[n%10]:'')}
};
const MAXL={tr:9,en:10,es:11};
const word=n=>W[lang()](n);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const best=()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}};
const saveBest=v=>{try{if(v>best()){localStorage.setItem(KEY,String(v));return true}}catch(e){}return false};

let el=null,tick=null,endAt=0,score=0,done=0,mistakes=0,P=null,cur=null,busy=false;
const stop=()=>{if(tick){clearInterval(tick);tick=null}};

// ---- Soru üretimi ----
const question=()=>{
for(;;){
const start=rnd(1,10),step=rnd(2,9),pos=rnd(3,8),ans=start+(pos-1)*step; // başlangıç 1. sayıdır: 5'ten 3'er → 5 (1.), 8 (2.) …
if(ans>100)continue;
const letters=[...word(ans)];
if(letters.length<3||letters.length>MAXL[lang()])continue;
const opts=new Set([ans]);
for(const v of [ans-step,ans+step,ans+(Math.random()<.5?1:-1),ans-1,ans+1,ans+2*step,ans-2*step])if(opts.size<4&&v>=1&&v<=100)opts.add(v);
return{start,step,pos,ans,letters,opts:[...opts].sort(()=>Math.random()-.5),
clue:t('rb.clue',{start,step,pos})};
}
};

// ---- Bulmaca yerleştirme (d: 0 soldan sağa, 1 yukarıdan aşağı) ----
const K=(r,c)=>r+','+c;
const fits=(grid,L)=>{
const out=[],seen=new Set();
let r0=1e9,r1=-1e9,c0=1e9,c1=-1e9;
for(const k of grid.keys()){const [r,c]=k.split(',').map(Number);r0=Math.min(r0,r);r1=Math.max(r1,r);c0=Math.min(c0,c);c1=Math.max(c1,c)}
for(const [k,cell] of grid){
const [r,c]=k.split(',').map(Number);
L.forEach((ch,i)=>{
if(ch!==cell.ch)return;
for(const d of [0,1]){
if(cell.dirs.has(d))continue;
const sr=r-(d?i:0),sc=c-(d?0:i),id=`${sr},${sc},${d}`;
if(seen.has(id))continue;seen.add(id);
const at=j=>[sr+(d?j:0),sc+(d?0:j)];
const [br,bc]=at(-1),[ar,ac]=at(L.length);
if(grid.has(K(br,bc))||grid.has(K(ar,ac)))continue;
let ok=true;
for(let j=0;j<L.length&&ok;j++){
const [rr,cc]=at(j),g=grid.get(K(rr,cc));
if(g){if(g.ch!==L[j]||g.dirs.has(d))ok=false}
else if(d===0?(grid.has(K(rr-1,cc))||grid.has(K(rr+1,cc))):(grid.has(K(rr,cc-1))||grid.has(K(rr,cc+1))))ok=false;
}
if(!ok)continue;
const [er_,ec]=at(L.length-1);
if(Math.max(r1,er_)-Math.min(r0,sr)+1>MAXW||Math.max(c1,ec)-Math.min(c0,sc)+1>MAXW)continue;
out.push({r:sr,c:sc,d});
}
});
}
return out;
};

const build=()=>{
for(let t=0;t<300;t++){
const grid=new Map(),placed=[],used=new Set();
const put=(q,r,c,d)=>{
q.letters.forEach((ch,i)=>{const k=K(r+(d?i:0),c+(d?0:i));const g=grid.get(k)||{ch,dirs:new Set()};g.dirs.add(d);grid.set(k,g)});
placed.push({...q,r,c,d});used.add(q.ans);
};
put(question(),0,0,rnd(0,1));
let fails=0;
while(placed.length<WORDS&&fails<80){
const q=question();
if(used.has(q.ans)){fails++;continue}
const o=fits(grid,q.letters);
if(!o.length){fails++;continue}
const p=o[rnd(0,o.length-1)];put(q,p.r,p.c,p.d);
}
if(placed.length===WORDS)return finalize(placed);
}
return null;
};

const finalize=placed=>{
const r0=Math.min(...placed.map(w=>w.r)),c0=Math.min(...placed.map(w=>w.c));
placed.forEach(w=>{w.r-=r0;w.c-=c0});
const starts=[...new Set(placed.map(w=>K(w.r,w.c)))].map(k=>k.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
const num=new Map(starts.map(([r,c],i)=>[K(r,c),i+1]));
const cells=new Map();let rows=0,cols=0;
const words=placed.map((w,id)=>{
const keys=w.letters.map((ch,i)=>{
const r=w.r+(w.d?i:0),c=w.c+(w.d?0:i),k=K(r,c);
rows=Math.max(rows,r+1);cols=Math.max(cols,c+1);
const cell=cells.get(k)||{ch,val:'',words:[],locked:false};cell.words.push(id);cells.set(k,cell);
return k;
});
return{...w,id,num:num.get(K(w.r,w.c)),keys,solved:false,tried:new Set()};
});
return{words,cells,rows,cols};
};

// ---- Ekranlar ----
const intro=()=>{
stop();
el.innerHTML=`<div class="rs-card">
<h2 class="rs-h">${t('rb.title')}</h2>
<p class="rs-p">${t('rb.intro')}</p>
<div class="rb-ex"><b>${t('g.example')}</b> ${t('rb.clue',{start:5,step:3,pos:5})}<br>5, 8, 11, 14, <b>17</b> → <span class="rb-ans">${word(17)}</span></div>
<div class="rs-actions"><button type="button" class="rs-go" id="rb-start">${t('g.start')}</button>${best()?`<span class="rb-best">${t('rb.best',{n:best()})}</span>`:''}</div>
</div>`;
};

const cellHtml=(r,c)=>{
const k=K(r,c),cell=P.cells.get(k);
if(!cell)return '<span class="rb-x"></span>';
const n=P.words.find(w=>w.keys[0]===k)?.num;
return `<button type="button" class="rb-cell" data-k="${k}" aria-label="${t('rb.cell',{n,r:r+1,c:c+1})}">${n?`<i>${n}</i>`:''}<span></span></button>`;
};
const clueList=d=>P.words.filter(w=>w.d===d).sort((a,b)=>a.num-b.num)
.map(w=>`<li><button type="button" class="rb-clue" data-w="${w.id}"><b>${w.num}</b><span>${w.clue}</span></button></li>`).join('');

const newPuzzle=()=>{
P=build();
const g=el.querySelector('#rb-board');
if(!P){g.innerHTML=`<p>${t('g.genFail')}</p>`;return}
const grid=[];for(let r=0;r<P.rows;r++)for(let c=0;c<P.cols;c++)grid.push(cellHtml(r,c));
// Dikeyde: soru, seçenekler, ipucu, bulmaca, ipuçları alt alta.
// Yatayda: bulmaca solda, geri kalanı sağda (css/style.css).
g.innerHTML=`<div class="rb-gridbox"><div class="rb-grid" id="rb-grid" style="--cols:${P.cols};--rows:${P.rows}">${grid.join('')}</div></div>
<div class="rb-side">
<p class="rb-q" id="rb-q" aria-live="polite"></p>
<div class="rb-opts" id="rb-opts" aria-label="${t('g.options')}"></div>
<p class="rs-hint" id="rs-hint">${t('g.pickRight')}</p>
<div class="rb-clues">
${P.words.some(w=>w.d===0)?`<h3>${t('rb.across')}</h3><ol>${clueList(0)}</ol>`:''}
${P.words.some(w=>w.d===1)?`<h3>${t('rb.down')}</h3><ol>${clueList(1)}</ol>`:''}
</div>
</div>`;
el.querySelector('#rb-puz').textContent=done+1;
busy=false;
const first=[...P.words].sort((a,b)=>a.num-b.num||a.d-b.d)[0];
select(first.id,first.keys[0]);
};

const play=()=>{
score=0;done=0;mistakes=0;
endAt=Date.now()+TIME*1000;
el.innerHTML=`<div class="rs-card">
<div class="rs-top">
<span class="rs-chip">${t('g.puzzle')} <b id="rb-puz">1</b></span>
<span class="rs-score">${t('g.score')} <b id="rs-score">0</b></span>
<span class="rs-time" id="rs-time">3:00</span>
</div>
<div class="rs-bar"><i id="rs-bar"></i></div>
<div class="rb-main" id="rb-board"></div>
<div class="rs-actions"><button type="button" class="rs-ghost" id="rb-skip">${t('g.skipPuzzle')}</button><button type="button" class="rs-ghost" id="rb-quit">${t('g.quit')}</button></div>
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
<p class="rs-big">${score}<small>${t('rb.solvedCount')}</small></p>
${rec?`<p class="rs-rec">${t('g.newRecord')}</p>`:''}
<ul class="rs-stats"><li><b>${done}</b> ${t('g.puzzlesDone')}</li><li><b>${mistakes}</b> ${t('g.mistakes')}</li><li><b>${best()}</b> ${t('g.myRecord')}</li></ul>
<div class="rs-actions"><button type="button" class="rs-go" id="rb-again">${t('g.again')}</button></div>
</div>`;
el.querySelector('#rb-again').focus();
};

// ---- Seçim ve yazma ----
const cellEl=k=>el.querySelector(`.rb-cell[data-k="${k}"]`);
const paint=()=>{
const w=P.words[cur.w];
el.querySelectorAll('.rb-cell').forEach(b=>{
const k=b.dataset.k;
b.classList.toggle('inw',w.keys.includes(k));
b.classList.toggle('cur',k===cur.k);
});
el.querySelectorAll('.rb-clue').forEach(b=>b.classList.toggle('on',+b.dataset.w===w.id));
el.querySelector('#rb-q').innerHTML=`<b>${w.num} ${w.d?t('rb.down'):t('rb.across')}</b>${w.clue}`;
el.querySelector('#rb-opts').innerHTML=w.solved
?`<p class="rb-solved">${t('rb.solved',{v:w.ans})}</p>`
:w.opts.map(v=>`<button type="button" class="rb-opt${w.tried.has(v)?' no':''}" data-opt="${v}" ${w.tried.has(v)?'disabled':''}>${word(v)}</button>`).join('');
};
const select=(id,k)=>{
cur={w:id,k:k||P.words[id].keys[0]};
paint();
};

const show=k=>{
const cell=P.cells.get(k),b=cellEl(k);
b.querySelector('span').textContent=cell.val;
b.classList.toggle('ok',cell.locked);
b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
};

const choose=(v,btn)=>{
const w=P&&cur&&P.words[cur.w];
if(!w||w.solved||busy)return;
if(v===w.ans){
w.solved=true;score++;
w.keys.forEach(k=>{const c=P.cells.get(k);c.val=c.ch;c.locked=true;show(k)});
el.querySelector('#rs-score').textContent=score;
el.querySelector(`.rb-clue[data-w="${w.id}"]`).classList.add('done');
el.querySelector('#rs-hint').textContent=t('rb.right',{v:w.ans,w:word(w.ans)});
paint();afterSolve();
}else{
mistakes++;w.tried.add(v);
const s=w.start,st=w.step;
el.querySelector('#rs-hint').textContent=`${t('g.not',{v})} ${t('rb.recount',{seq:`${s}, ${s+st}, ${s+2*st}`,pos:w.pos})}`;
if(btn){btn.classList.add('no','shake');btn.disabled=true}
}
};

const afterSolve=()=>{
if(P.words.every(w=>w.solved)){
if(busy)return;busy=true;done++;
el.querySelector('#rs-hint').textContent=t('g.puzzleDone');
el.querySelector('#rb-grid').classList.add('win');
setTimeout(()=>{if(tick)newPuzzle()},900);
return;
}
const w=P.words[cur.w];
if(w.solved){const n=P.words.find(x=>!x.solved);const now=P;setTimeout(()=>{if(tick&&P===now&&!n.solved)select(n.id,n.keys[0])},700)}
};

// ---- Olaylar ----
const onClick=e=>{
const b=e.target.closest('button');if(!b)return;
if(b.id==='rb-start'||b.id==='rb-again')return play();
if(b.id==='rb-quit')return finish();
if(b.id==='rb-skip')return newPuzzle();
if(b.dataset.opt)return choose(+b.dataset.opt,b);
if(b.dataset.w)return select(+b.dataset.w);
if(b.dataset.k){
const k=b.dataset.k,ids=P.cells.get(k).words;
let id=ids.includes(cur.w)?cur.w:ids[0];
if(cur.k===k&&ids.length>1)id=ids.find(x=>x!==cur.w);
const open=ids.map(x=>P.words[x]).filter(w=>!w.solved);
if(P.words[id].solved&&open.length)id=open[0].id;
select(id,k);
}
};
return{
mount(node){
el=node;
el.addEventListener('click',onClick);
intro();
},
unmount(){
stop();
if(el){el.removeEventListener('click',onClick);}
el=null;P=null;cur=null;
}
};
})();
