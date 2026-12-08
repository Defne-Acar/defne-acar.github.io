// Kelime oyunları motoru (Günler, Aylar, Renkler; İngilizce ve İspanyolca).
// Süre 3 dakika, her soruda 4 seçenek, ilk denemede doğru bilinen soru 1 puan, rekor saklanır.
// Oyun dosyası sadece kelimeleri ve soru üretimini verir:
//   Quiz({key, p, lang, title, example, clips, probe, types, self, make, big, hint, ...})
//   p: i18n ön eki ('gd', 'ay', 'rk'); lang: öğrenilen dil ('en' ya da 'es')
//   self: büyük satırı zaten tam bir soru olan çeşitler; site dili öğrenilen dille aynıysa
//   bunların altındaki yardım satırı gösterilmez.
window.Quiz=cfg=>{
const t=(k,v)=>window.I18N.t(k,v);
const TIME=180;
const A=window.Ses(cfg.clips),say=A.say;
const best=()=>{try{return +localStorage.getItem(cfg.key)||0}catch(e){return 0}};
const saveBest=v=>{try{if(v>best()){localStorage.setItem(cfg.key,String(v));return true}}catch(e){}return false};
const L=cfg.lang;

let el=null,tick=null,endAt=0,score=0,asked=0,num=0,mistakes=0,Q=null,last='',busy=false;
const stop=()=>{if(tick){clearInterval(tick);tick=null}};

const make=()=>{
const types=A.has(cfg.probe)?[...cfg.types,'listen']:cfg.types;
let type;do type=Quiz.pick(types);while(type===last);
last=type;
return {type,tried:new Set(),wrong:0,...cfg.make(type)};
};

const intro=()=>{
stop();
el.innerHTML=`<div class="rs-card">
<h2 class="rs-h" lang="${L}">${cfg.title}</h2>
<p class="rs-p">${t(cfg.p+'.intro',{L})}</p>
${cfg.introExtra()}
<p class="gd-tip">${t(cfg.p+'.tap')}</p>
<div class="rb-ex"><b>${t('g.example')}</b> <span lang="${L}">${cfg.example}</span></div>
<div class="rs-actions"><button type="button" class="rs-go" id="qz-start">${t('g.start')}</button>${best()?`<span class="rb-best">${t('qz.best',{n:best()})}</span>`:''}</div>
</div>`;
};

const qHtml=q=>{
const hide=window.I18N.lang===L&&cfg.self.includes(q.type);
const help=hide?'':t(cfg.p+'.h.'+q.type,{n:q.n,L});
const big=q.type==='listen'?Quiz.listenBtn():cfg.big(q);
return `<p class="gd-big" lang="${L}">${big}</p>${help?`<p class="gd-help">${help}</p>`:''}`;
};

const paint=()=>{
el.querySelector('#qz-opts').innerHTML=Q.opts.map(v=>{
const no=Q.tried.has(v);
return cfg.opt?cfg.opt(Q,v,no)
:`<button type="button" class="rb-opt${no?' no':''}" data-opt="${v}" lang="${L}" ${no?'disabled':''}>${v}</button>`;
}).join('');
};

const next=()=>{
Q=make();busy=false;
el.querySelector('#qz-q').innerHTML=qHtml(Q);
el.querySelector('#qz-n').textContent=++num;
el.querySelector('#rs-hint').textContent=t('g.pickRight');
paint();
if(Q.type==='listen')say(Q.ans);
};

const play=()=>{
score=0;asked=0;num=0;mistakes=0;last='';
endAt=Date.now()+TIME*1000;
el.innerHTML=`<div class="rs-card">
<div class="rs-top">
<span class="rs-chip">${t('qz.question')} <b id="qz-n">1</b></span>
<span class="rs-score">${t('g.score')} <b id="rs-score">0</b></span>
<span class="rs-time" id="rs-time">3:00</span>
</div>
<div class="rs-bar"><i id="rs-bar"></i></div>
<div class="gd-q" id="qz-q" aria-live="polite"></div>
<div class="rb-opts gd-opts" id="qz-opts" aria-label="${t('g.options')}"></div>
<p class="rs-hint" id="rs-hint">${t('g.pickRight')}</p>
<div class="rs-actions"><button type="button" class="rs-ghost" id="qz-skip">${t('qz.skip')}</button><button type="button" class="rs-ghost" id="qz-quit">${t('g.quit')}</button></div>
</div>`;
next();
el.querySelector('.rs-card').scrollIntoView({block:'start'});
tick=setInterval(update,200);update();
};

const update=()=>{
const ms=Math.max(0,endAt-Date.now()),s=Math.ceil(ms/1000);
const tm=el&&el.querySelector('#rs-time'),bar=el&&el.querySelector('#rs-bar');
if(!tm)return stop();
tm.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
tm.classList.toggle('low',s<=20);bar.classList.toggle('low',s<=20);
bar.style.width=(ms/(TIME*10))+'%';
if(ms<=0)finish();
};

const finish=()=>{
stop();
const rec=saveBest(score);
el.innerHTML=`<div class="rs-card rs-end">
<h2 class="rs-h">${t('g.timeUp')}</h2>
<p class="rs-big">${score}<small>${t('qz.points')}</small></p>
${rec?`<p class="rs-rec">${t('g.newRecord')}</p>`:''}
<ul class="rs-stats"><li><b>${asked}</b> ${t('qz.answered')}</li><li><b>${mistakes}</b> ${t('g.mistakes')}</li><li><b>${best()}</b> ${t('g.myRecord')}</li></ul>
<div class="rs-actions"><button type="button" class="rs-go" id="qz-again">${t('g.again')}</button></div>
</div>`;
el.querySelector('#qz-again').focus();
};

// ortak ipuçları; oyuna özel olanlar cfg.hint'te
const hintFor=(q,v)=>{
const h=cfg.hint(q,v);
if(h!=null)return h;
if(q.type==='spell')return t('qz.hintSpell');
if(q.type==='listen')return t('qz.hintListen');
return '';
};

const choose=(v,btn)=>{
if(!Q||busy)return;
if(v===Q.ans){
busy=true;asked++;
if(!Q.wrong){score++;el.querySelector('#rs-score').textContent=score}
say(v);
el.querySelector('#qz-opts').innerHTML=`<p class="rb-solved" lang="${L}">${cfg.solved?cfg.solved(v):v}</p>`;
el.querySelector('#rs-hint').textContent=Q.wrong?t('qz.rightNow'):t('g.correct');
const now=Q;setTimeout(()=>{if(tick&&Q===now)next()},1100);
}else{
mistakes++;Q.wrong++;Q.tried.add(v);
// renk kutusu gibi yazısız seçeneklerde "X değil" yerine sadece ipucu (ör. "Bu blue.") ve sesi
el.querySelector('#rs-hint').textContent=Q.swatch?hintFor(Q,v):`${t('g.not',{v})} ${hintFor(Q,v)}`;
if(Q.swatch)say(v);
if(btn){btn.classList.add('no','shake');btn.disabled=true}
}
};

const onClick=e=>{
const b=e.target.closest('button');if(!b)return;
if(b.id==='qz-start'||b.id==='qz-again')return play();
if(b.id==='qz-quit')return finish();
if(b.id==='qz-skip'){if(!busy)next();return}
if(b.id==='qz-listen')return Q&&say(Q.ans);
if(b.dataset.say)return say(b.dataset.say);
if(b.dataset.opt)return choose(b.dataset.opt,b);
};

return{
mount(node){el=node;el.addEventListener('click',onClick);intro()},
unmount(){stop();A.close();if(el)el.removeEventListener('click',onClick);el=null;Q=null},
_test:{make,qHtml,hintFor}
};
};

// Yardımcılar
Quiz.rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
Quiz.pick=a=>a[Quiz.rnd(0,a.length-1)];
Quiz.shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Quiz.rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
Quiz.mod=(i,n)=>(i%n+n)%n;
Quiz.esc=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
// Çeviri sorusunda kelime hangi dilden gelsin: site dili (öğrenilen dil değilse), yoksa Türkçe
Quiz.src=lang=>{const ui=window.I18N.lang;return ui!==lang&&['tr','en','es'].includes(ui)?ui:'tr'};
// Yakın komşulardan 4 seçenek (günler, aylar): i doğru cevabın sırası, n toplam
Quiz.near=(words,i)=>{
const n=words.length,o=new Set([i]);
for(const x of Quiz.shuffle([i+1,i-1,i+2,i-2,i+3,i-3]))if(o.size<4)o.add(Quiz.mod(x,n));
return Quiz.shuffle([...o].map(k=>words[k]));
};
// Yanlış yazılışlardan 3'ü + doğrusu
Quiz.spell=(w,wrong)=>Quiz.shuffle([w,...Quiz.shuffle(wrong.slice()).slice(0,3)]);
Quiz.listenBtn=()=>`<button type="button" class="gd-listen" id="qz-listen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>${window.I18N.t('qz.listen')}</button>`;
Quiz.gap='<span class="gd-gap">?</span>';
