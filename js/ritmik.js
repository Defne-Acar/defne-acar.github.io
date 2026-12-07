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
<p class="rs-p">Bir sayıya dokun, oyun hemen başlar. O sayının 10 katına kadar ritmik say. 6 seçersen 6, 12, 18 … 60. Boş kalan yerlere doğru sayıyı yaz. Süren 1 dakika!</p>
<div class="rs-steps" aria-label="Sayma adımı">
${[2,3,4,5,6,7,8,9].map(n=>`<button type="button" class="rs-step${n===step?' on':''}" data-step="${n}" aria-label="${er(n)} say, ${b[n]?`rekor ${b[n]}`:'rekor yok'}">
<b>${n}</b><small>${b[n]?`Rekor ${b[n]}`:'Rekor yok'}</small></button>`).join('')}
</div>
</div>`;
};

const rowHtml=()=>seq.nums.map((n,i)=>seq.blank.has(i)
?`<input class="rs-cell rs-in" id="rs-i${i}" data-i="${i}" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" aria-label="${i+1}. sayı">`
:`<span class="rs-cell">${n}</span>`).join('');

const play=()=>{
score=0;series=0;mistakes=0;newSeq();
endAt=Date.now()+TIME*1000;
el.innerHTML=`<div class="rs-card">
<div class="rs-top">
<span class="rs-chip">${er(step)} sayıyoruz</span>
<span class="rs-score">Puan <b id="rs-score">0</b></span>
<span class="rs-time" id="rs-time">1:00</span>
</div>
<div class="rs-bar"><i id="rs-bar"></i></div>
<div class="rs-row" id="rs-row">${rowHtml()}</div>
<p class="rs-hint" id="rs-hint">Boşluklara sayıları yaz.</p>
<div class="rs-actions"><button type="button" class="rs-ghost" id="rs-skip">Bu seriyi geç</button><button type="button" class="rs-ghost" id="rs-quit">Bitir</button></div>
</div>`;
focusNext();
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

const focusNext=()=>{
const next=[...el.querySelectorAll('.rs-in')].find(x=>!x.readOnly&&!x.value)||[...el.querySelectorAll('.rs-in')].find(x=>!x.readOnly);
if(next)next.focus({preventScroll:true});
};

const nextSeq=()=>{
newSeq();
const row=el.querySelector('#rs-row');
if(!row)return;
row.classList.remove('win');
row.innerHTML=rowHtml();
focusNext();
};

const check=inp=>{
const i=+inp.dataset.i,ans=seq.nums[i];
inp.value=inp.value.replace(/\D/g,'');
inp.classList.remove('bad');
if(inp.value.length<String(ans).length)return;
const hint=el.querySelector('#rs-hint');
if(+inp.value===ans){
inp.readOnly=true;inp.classList.add('ok');seq.done.add(i);
score++;el.querySelector('#rs-score').textContent=score;
if(seq.done.size===seq.blank.size){
series++;hint.textContent='Harika! Yeni seri geliyor…';
el.querySelector('#rs-row').classList.add('win');
setTimeout(()=>{if(tick)nextSeq();if(tick)hint.textContent='Boşluklara sayıları yaz.'},450);
}else{hint.textContent='Doğru!';focusNext()}
}else{
mistakes++;inp.classList.add('bad');
hint.textContent=`Tekrar dene: ${er(step)} ${er(step)} artıyor.`;
inp.select();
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
};
const onInput=e=>{if(e.target.classList.contains('rs-in'))check(e.target)};

return{
mount(node){
el=node;step=null;
el.addEventListener('click',onClick);
el.addEventListener('input',onInput);
pick();
},
unmount(){
stop();
if(el){el.removeEventListener('click',onClick);el.removeEventListener('input',onInput)}
el=null;
}
};
})();
