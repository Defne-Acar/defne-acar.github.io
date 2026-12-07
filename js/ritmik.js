// Ritmik Sayma Oyunu
// 2–9 arasında bir sayı seçilir; seri o sayının 1–10 katlarıdır (6 → 6, 12 … 60),
// içinde rastgele 4 boşluk çıkar. Amaç: ritmik sayma ile çarpım tablosuna hazırlık.
// 1 dakika içinde doldurulan her doğru boşluk 1 puan. Rekorlar bu cihazda saklanır.
window.RitmikSayma=(()=>{
const LEN=10,BLANKS=4,TIME=60,KEY='ritmik-sayma-rekor';
let el=null,step=null,tick=null,endAt=0,score=0,series=0,mistakes=0,seq=null;

// Türkçe ekler: 2'şer, 3'er, 6'şar, 9'ar… / 2'lerde, 6'larda…
const ER={2:"'şer",3:"'er",4:"'er",5:"'er",6:"'şar",7:"'şer",8:"'er",9:"'ar"};
const DE={2:"'lerde",3:"'lerde",4:"'lerde",5:"'lerde",6:"'larda",7:"'lerde",8:"'lerde",9:"'larda"};
const er=n=>n+ER[n],de=n=>n+DE[n];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const best=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const saveBest=(s,v)=>{
try{const b=best();if(v>0&&!(b[s]>=v)){b[s]=v;localStorage.setItem(KEY,JSON.stringify(b));return true}}catch(e){}
return false;
};
const stop=()=>{if(tick){clearInterval(tick);tick=null}};

// Yeni seri: hep step, 2·step … 10·step; boşluklar her turda farklı yerlerde
let lastKey='';
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const newSeq=()=>{
const nums=Array.from({length:LEN},(_,i)=>(i+1)*step);
let idx,key;
do{idx=shuffle([...Array(LEN).keys()]).slice(0,BLANKS).sort((a,b)=>a-b);key=idx.join()}while(key===lastKey);
lastKey=key;
seq={nums,blank:new Set(idx),done:new Set()};
};

const pick=()=>{
stop();
const b=best();
el.innerHTML=`<div class="rs-card">
<h2 class="rs-h">Kaçar kaçar sayalım?</h2>
<p class="rs-p">Bir sayıya dokun, oyun hemen başlar. O sayının 10 katına kadar ritmik say. 6 seçersen 6, 12, 18 … 60. Boş kutulara doğru sayıyı tuşlarla yaz. Süren 1 dakika!</p>
<div class="rs-steps" aria-label="Sayma adımı">
${[2,3,4,5,6,7,8,9].map(n=>`<button type="button" class="rs-step${n===step?' on':''}" data-step="${n}" aria-label="${er(n)} say, ${b[n]?`rekor ${b[n]}`:'rekor yok'}">
<b>${n}</b><small>${b[n]?`Rekor ${b[n]}`:'Rekor yok'}</small></button>`).join('')}
</div>
</div>`;
};

// Boşluklar düğme; sayılar ekrandaki tuş takımıyla girilir (telefon/tablet klavyesi hiç açılmaz).
// Bilgisayarda klavyeden rakam ve Backspace de çalışır.
let vals={},cur=null;
const rowHtml=()=>seq.nums.map((n,i)=>seq.blank.has(i)
?`<button type="button" class="rs-cell rs-in" data-i="${i}" aria-label="${i+1}. sayı, boş"></button>`
:`<span class="rs-cell">${n}</span>`).join('');
const padHtml=()=>`<div class="rs-pad" aria-label="Sayı tuşları">${[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" class="rs-key" data-d="${d}">${d}</button>`).join('')}<button type="button" class="rs-key rs-del" data-del="1" aria-label="Sil">Sil</button><button type="button" class="rs-key rs-zero" data-d="0">0</button></div>`;

const play=()=>{
score=0;series=0;mistakes=0;newSeq();vals={};cur=null;
endAt=Date.now()+TIME*1000;
el.innerHTML=`<div class="rs-card">
<div class="rs-top">
<span class="rs-chip">${er(step)} sayıyoruz</span>
<span class="rs-score">Puan <b id="rs-score">0</b></span>
<span class="rs-time" id="rs-time">1:00</span>
</div>
<div class="rs-bar"><i id="rs-bar"></i></div>
<div class="rs-play">
<div class="rs-left"><div class="rs-row" id="rs-row">${rowHtml()}</div><p class="rs-hint" id="rs-hint">Sarı kutuya sayıyı yaz.</p></div>
${padHtml()}
</div>
<div class="rs-actions"><button type="button" class="rs-ghost" id="rs-skip">Bu seriyi geç</button><button type="button" class="rs-ghost" id="rs-quit">Bitir</button></div>
</div>`;
selectNext();
el.querySelector('.rs-card').scrollIntoView({block:'start'});
tick=setInterval(update,200);
update();
};

const update=()=>{
const ms=Math.max(0,endAt-Date.now()),s=Math.ceil(ms/1000);
const t=el.querySelector('#rs-time'),bar=el.querySelector('#rs-bar');
if(!t)return stop();
t.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
t.classList.toggle('low',s<=10);
bar.style.width=(ms/(TIME*10))+'%';
bar.classList.toggle('low',s<=10);
if(ms<=0)finish();
};

const cellEl=i=>el.querySelector(`.rs-in[data-i="${i}"]`);
const select=i=>{
cur=i;
el.querySelectorAll('.rs-in').forEach(b=>b.classList.toggle('cur',+b.dataset.i===i));
};
const selectNext=()=>{
const open=[...seq.blank].filter(i=>!seq.done.has(i)).sort((a,b)=>a-b);
if(!open.length)return;
select(open.find(i=>i>(cur??-1)&&!vals[i])??open.find(i=>!vals[i])??open[0]);
};
const paintCell=i=>{
const b=cellEl(i),v=vals[i]||'';
b.textContent=v;
b.setAttribute('aria-label',`${i+1}. sayı, ${v||'boş'}`);
};

const nextSeq=()=>{
newSeq();vals={};cur=null;
const row=el.querySelector('#rs-row');
if(!row)return;
row.classList.remove('win');
row.innerHTML=rowHtml();
selectNext();
};

const typeDigit=d=>{
if(cur===null||seq.done.has(cur))return;
const b=cellEl(cur);
let v=b.classList.contains('bad')?'':(vals[cur]||'');
b.classList.remove('bad');
if(v.length>=3||(v===''&&d===0))return;
vals[cur]=v+d;paintCell(cur);check(cur);
};
const erase=()=>{
if(cur===null||seq.done.has(cur))return;
const b=cellEl(cur);
vals[cur]=b.classList.contains('bad')?'':(vals[cur]||'').slice(0,-1);
b.classList.remove('bad');paintCell(cur);
};

const check=i=>{
const ans=seq.nums[i],v=vals[i]||'',b=cellEl(i);
if(v.length<String(ans).length)return;
const hint=el.querySelector('#rs-hint');
if(+v===ans){
seq.done.add(i);b.classList.remove('cur');b.classList.add('ok');b.disabled=true;
score++;el.querySelector('#rs-score').textContent=score;
if(seq.done.size===seq.blank.size){
series++;hint.textContent='Harika! Yeni seri geliyor…';cur=null;
el.querySelector('#rs-row').classList.add('win');
setTimeout(()=>{if(tick){nextSeq();hint.textContent='Sarı kutuya sayıyı yaz.'}},450);
}else{hint.textContent='Doğru!';selectNext()}
}else{
mistakes++;b.classList.add('bad');
hint.textContent=`Tekrar dene: ${er(step)} ${er(step)} artıyor.`;
}
};

const finish=()=>{
stop();
const rec=saveBest(step,score);
el.innerHTML=`<div class="rs-card rs-end">
<h2 class="rs-h">${score?'Süre doldu!':'Süre doldu'}</h2>
<p class="rs-big">${score}<small>puan</small></p>
${rec?'<p class="rs-rec">Yeni rekor!</p>':''}
<ul class="rs-stats"><li><b>${series}</b> seri tamamlandı</li><li><b>${mistakes}</b> hatalı deneme</li><li><b>${best()[step]||0}</b> ${de(step)} rekorum</li></ul>
<div class="rs-actions"><button type="button" class="rs-go" id="rs-again">Tekrar oyna</button><button type="button" class="rs-ghost" id="rs-pick">Başka sayı seç</button></div>
</div>`;
el.querySelector('#rs-again').focus();
};

const onClick=e=>{
const b=e.target.closest('button');if(!b)return;
if(b.dataset.step){step=+b.dataset.step;play()}
else if(b.id==='rs-again')play();
else if(b.id==='rs-pick')pick();
else if(b.id==='rs-skip'){nextSeq()}
else if(b.id==='rs-quit')finish();
else if(b.dataset.d!==undefined)typeDigit(+b.dataset.d);
else if(b.dataset.del)erase();
else if(b.dataset.i!==undefined&&!seq.done.has(+b.dataset.i))select(+b.dataset.i);
};
const onKey=e=>{
if(!tick||e.ctrlKey||e.metaKey||e.altKey)return;
if(/^[0-9]$/.test(e.key)){e.preventDefault();typeDigit(+e.key)}
else if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();erase()}
};

return{
mount(node){
el=node;step=null;
el.addEventListener('click',onClick);
document.addEventListener('keydown',onKey);
pick();
},
unmount(){
stop();
if(el){el.removeEventListener('click',onClick);document.removeEventListener('keydown',onKey)}
el=null;
}
};
})();
