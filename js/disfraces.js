// El baile de disfraces: İspanyolca harf bulmacası (kelime avı).
// Kelimeler "Colega lee 1.4 – El baile de disfraces" kitabından (Edelsa, ISBN 978-84-7711-644-8):
// aile, kostümler, giysiler, vücudun bölümleri, eşyalar, renkler, fiiller ve sözler.
// Söz öbekleri bulmacada boşluksuz yazılır (¡yo abro! → YOABRO).
// Açılışta kelime listesi: üstte Türkçesi (site dili İngilizceyse İngilizcesi), altında İspanyolcası;
// karta dokununca İspanyolcası okunur. Oyun: 3 dakika, her bulmacada 8 kelime, bulunan her kelime 1 puan.
// Harf seçimi: ilk harften son harfe sürükle ya da ilk harfe, sonra son harfe dokun.
// Sesler js/disfraces-ses.js'te, yazılar js/i18n.js'te ('df.*').
(()=>{
const WORDS=[
// [ispanyolca (artikelli, ses anahtarı), bulmacadaki yazılış (boşluksuz), türkçe, ingilizce, grup]
['el abuelo','ABUELO','dede','grandpa','fam'],
['la abuela','ABUELA','nine','grandma','fam'],
['mamá','MAMÁ','anne','mum','fam'],
['papá','PAPÁ','baba','dad','fam'],
['el baile','BAILE','balo, dans','ball, dance','dis'],
['el disfraz','DISFRAZ','kostüm','costume','dis'],
['los disfraces','DISFRACES','kostümler','costumes','dis'],
['el jardinero','JARDINERO','bahçıvan','gardener','dis'],
['la vampiresa','VAMPIRESA','kadın vampir','vampire (woman)','dis'],
['los ratones','RATONES','fareler','mice','dis'],
['la ropa','ROPA','giysiler','clothes','rop'],
['el vestido','VESTIDO','elbise','dress','rop'],
['el pantalón','PANTALÓN','pantolon','trousers','rop'],
['la camiseta','CAMISETA','tişört','T-shirt','rop'],
['los guantes','GUANTES','eldivenler','gloves','rop'],
['el sombrero','SOMBRERO','şapka','hat','rop'],
['el peto','PETO','tulum','dungarees','rop'],
['el pañuelo','PAÑUELO','eşarp, mendil','scarf, handkerchief','rop'],
['el parche','PARCHE','göz bandı','eye patch','rop'],
['la talla','TALLA','beden','size','rop'],
['la cabeza','CABEZA','baş','head','cue'],
['la nariz','NARIZ','burun','nose','cue'],
['las orejas','OREJAS','kulaklar','ears','cue'],
['el ojo','OJO','göz','eye','cue'],
['los bigotes','BIGOTES','bıyıklar','whiskers','cue'],
['el rabo','RABO','kuyruk','tail','cue'],
['la cintura','CINTURA','bel','waist','cue'],
['el rastrillo','RASTRILLO','tırmık','rake','cos'],
['la cuerda','CUERDA','ip','rope','cos'],
['las cuerdas','CUERDAS','ipler','ropes','cos'],
['el dormitorio','DORMITORIO','yatak odası','bedroom','cos'],
['verde','VERDE','yeşil','green','col'],
['negro','NEGRO','siyah','black','col'],
['rojo','ROJO','kırmızı','red','col'],
['rosa','ROSA','pembe','pink','col'],
['blancos','BLANCOS','beyaz (çoğul)','white (plural)','col'],
['grande','GRANDE','büyük','big','col'],
['preferida','PREFERIDA','en sevdiği','favourite','col'],
['gusta','GUSTA','hoşuna gidiyor','likes','ver'],
['disfrazarte','DISFRAZARTE','kostüm giymek (sen)','to dress up (you)','ver'],
['vamos','VAMOS','hadi, gidelim','let\'s go','ver'],
['lleva','LLEVA','giyiyor, taşıyor','wears, carries','ver'],
['juegas','JUEGAS','oynuyorsun','you play','ver'],
['tengo','TENGO','benim … var','I have','ver'],
['pongo','PONGO','giyiyorum, koyuyorum','I put on','ver'],
['puedo','PUEDO','yapabilirim','I can','ver'],
['¡yo abro!','YOABRO','ben açarım!','I\'ll open it!','ver'],
['y ahora','YAHORA','ve şimdi','and now','ver']
];
const GROUPS=['fam','dis','rop','cue','cos','col','ver'];
const SIZE=11,PER=8,TIME=180,KEY='disfraces-rekor';
const FILL='AAABCDEEEFGHIILLMNNOOOPRRSSTTUUVZ';
// sağa, aşağı, sağ-aşağı çapraz (çocuklar için hep soldan sağa / yukarıdan aşağı okunur)
const DIRS=[[0,1],[1,0],[1,1]];
const t=(k,v)=>window.I18N.t(k,v);
const {rnd,shuffle,esc}=Quiz;
const A=window.Ses(()=>window.DisfracesSes),say=A.say;
const best=()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}};
const saveBest=v=>{try{if(v>best()){localStorage.setItem(KEY,String(v));return true}}catch(e){}return false};
const tr=w=>window.I18N.lang==='en'?w[3]:w[2];

let el=null,tick=null,endAt=0,score=0,puzzles=0,P=null,anchor=null,drag=null;
const stop=()=>{if(tick){clearInterval(tick);tick=null}};

// Bulmaca: kelimeleri ızgaraya yerleştir, boşlukları rastgele harfle doldur
const build=()=>{
for(let tries=0;tries<50;tries++){
const g=Array.from({length:SIZE},()=>Array(SIZE).fill(''));
const pick=shuffle(WORDS.slice()).slice(0,PER).sort((a,b)=>b[1].length-a[1].length);
const placed=[];
let ok=true;
for(const w of pick){
const s=[...w[1]];let done=false;
for(let k=0;k<200&&!done;k++){
const [dr,dc]=DIRS[rnd(0,DIRS.length-1)];
const r=rnd(0,SIZE-1-dr*(s.length-1)),c=rnd(0,SIZE-1-dc*(s.length-1));
if(r<0||c<0)continue;
if(s.every((ch,i)=>{const x=g[r+dr*i][c+dc*i];return !x||x===ch})){
const cells=s.map((ch,i)=>{g[r+dr*i][c+dc*i]=ch;return (r+dr*i)*SIZE+c+dc*i});
placed.push({w,cells,found:false});done=true;
}
}
if(!done){ok=false;break}
}
if(!ok)continue;
for(const row of g)for(let c=0;c<SIZE;c++)if(!row[c])row[c]=FILL[rnd(0,FILL.length-1)];
placed.sort((a,b)=>WORDS.indexOf(a.w)-WORDS.indexOf(b.w));
return{g:g.flat(),words:placed,hits:new Set()};
}
return null;
};

const card=(w,cls='')=>`<button type="button" class="df-w${cls}" data-say="${esc(w[0])}"><span class="df-tr">${esc(tr(w))}</span><span class="df-es" lang="es">${esc(w[0])}</span></button>`;

const intro=()=>{
stop();
el.innerHTML=`<div class="rs-card">
<h2 class="rs-h" lang="es">El baile de disfraces</h2>
<p class="rs-p">${t('df.intro')}</p>
${GROUPS.map(gr=>`<h3 class="df-gh">${t('df.g.'+gr)}</h3><div class="df-list">${WORDS.filter(w=>w[4]===gr).map(w=>card(w)).join('')}</div>`).join('')}
<p class="gd-tip">${t('df.tap')}</p>
<div class="rs-actions"><button type="button" class="rs-go" id="df-start">${t('g.start')}</button>${best()?`<span class="rb-best">${t('df.best',{n:best()})}</span>`:''}</div>
</div>`;
};

const play=()=>{
score=0;puzzles=0;
endAt=Date.now()+TIME*1000;
el.innerHTML=`<div class="rs-card">
<div class="rs-top">
<span class="rs-chip">${t('g.puzzle')} <b id="df-n">1</b></span>
<span class="rs-score">${t('g.score')} <b id="rs-score">0</b></span>
<span class="rs-time" id="rs-time">3:00</span>
</div>
<div class="rs-bar"><i id="rs-bar"></i></div>
<div class="df-play">
<div class="df-grid" id="df-grid" role="grid" aria-label="${t('df.grid')}"></div>
<div class="df-side"><div class="df-list df-find" id="df-words"></div></div>
</div>
<p class="rs-hint" id="rs-hint" aria-live="polite">${t('df.hint')}</p>
<div class="rs-actions"><button type="button" class="rs-ghost" id="df-skip">${t('g.skipPuzzle')}</button><button type="button" class="rs-ghost" id="df-quit">${t('g.quit')}</button></div>
</div>`;
newPuzzle();
el.querySelector('.rs-card').scrollIntoView({block:'start'});
tick=setInterval(update,200);update();
};

const newPuzzle=()=>{
P=build();anchor=null;drag=null;
const grid=el.querySelector('#df-grid');
if(!P){grid.innerHTML=`<p>${t('g.genFail')}</p>`;return}
el.querySelector('#df-n').textContent=puzzles+1;
grid.style.setProperty('--n',SIZE);
grid.innerHTML=P.g.map((ch,i)=>`<span class="df-c" data-i="${i}" lang="es">${ch}</span>`).join('');
paintWords();
el.querySelector('#rs-hint').textContent=t('df.hint');
};

const paintWords=()=>{
el.querySelector('#df-words').innerHTML=P.words.map(x=>card(x.w,x.found?' ok':'')).join('');
};

const cellEls=()=>el.querySelectorAll('.df-c');
const mark=(cells,cls)=>{
const all=cellEls();
all.forEach(c=>c.classList.remove(cls));
cells.forEach(i=>all[i]&&all[i].classList.add(cls));
};

// a'dan b'ye düz çizgi (yatay, dikey ya da çapraz) üzerindeki hücreler; düz değilse null
const line=(a,b)=>{
const ar=Math.floor(a/SIZE),ac=a%SIZE,br=Math.floor(b/SIZE),bc=b%SIZE;
const dr=Math.sign(br-ar),dc=Math.sign(bc-ac),n=Math.max(Math.abs(br-ar),Math.abs(bc-ac));
if(!(ar===br||ac===bc||Math.abs(br-ar)===Math.abs(bc-ac)))return null;
return Array.from({length:n+1},(_,i)=>(ar+dr*i)*SIZE+ac+dc*i);
};

const check=cells=>{
if(!cells||cells.length<2)return false;
const key=cells.join(','),rev=cells.slice().reverse().join(',');
const hit=P.words.find(x=>!x.found&&(x.cells.join(',')===key||x.cells.join(',')===rev));
const hint=el.querySelector('#rs-hint');
if(!hit){
hint.textContent=t('df.miss');
const all=cellEls();cells.forEach(i=>{all[i].classList.add('bad');setTimeout(()=>all[i]&&all[i].classList.remove('bad'),400)});
return true;
}
hit.found=true;score++;
hit.cells.forEach(i=>P.hits.add(i));
el.querySelector('#rs-score').textContent=score;
mark([...P.hits],'hit');
paintWords();
say(hit.w[0]);
hint.innerHTML=`${t('g.correct')} <b lang="es">${esc(hit.w[0])}</b> = ${esc(tr(hit.w))}`;
if(P.words.every(x=>x.found)){
puzzles++;
hint.textContent=t('g.puzzleDone');
const now=P;setTimeout(()=>{if(tick&&P===now)newPuzzle()},1600);
}
return true;
};

const cellAt=e=>{
const x=document.elementFromPoint(e.clientX,e.clientY);
const c=x&&x.closest&&x.closest('.df-c');
return c&&el.contains(c)?+c.dataset.i:null;
};

// Sürükleme ya da iki dokunuş
const onDown=e=>{
const i=cellAt(e);if(i==null||!P)return;
e.preventDefault();
drag={start:i,end:i,moved:false};
mark(anchor!=null?line(anchor,i)||[i]:[i],'sel');
};
const onMove=e=>{
if(!drag)return;
const i=cellAt(e);if(i==null||i===drag.end)return;
drag.end=i;drag.moved=true;
mark(line(drag.start,i)||[drag.start],'sel');
};
const onUp=()=>{
if(!drag)return;
const d=drag;drag=null;
if(d.moved&&d.start!==d.end){anchor=null;check(line(d.start,d.end));mark([],'sel');return}
// dokunuş: ilk dokunuş başlangıç, ikinci dokunuş bitiş
if(anchor==null||anchor===d.start){
if(anchor===d.start){anchor=null;mark([],'sel');return}
anchor=d.start;mark([anchor],'sel');
el.querySelector('#rs-hint').textContent=t('df.second');
return;
}
const a=anchor;anchor=null;
const cells=line(a,d.start);
if(!cells){anchor=d.start;mark([anchor],'sel');el.querySelector('#rs-hint').textContent=t('df.straight');return}
check(cells);mark([],'sel');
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
stop();P=null;drag=null;anchor=null;
const rec=saveBest(score);
el.innerHTML=`<div class="rs-card rs-end">
<h2 class="rs-h">${t('g.timeUp')}</h2>
<p class="rs-big">${score}<small>${t('df.points')}</small></p>
${rec?`<p class="rs-rec">${t('g.newRecord')}</p>`:''}
<ul class="rs-stats"><li><b>${puzzles}</b> ${t('g.puzzlesDone')}</li><li><b>${best()}</b> ${t('g.myRecord')}</li></ul>
<div class="rs-actions"><button type="button" class="rs-go" id="df-again">${t('g.again')}</button><button type="button" class="rs-ghost" id="df-words-btn">${t('df.wordsBtn')}</button></div>
</div>`;
el.querySelector('#df-again').focus();
};

const onClick=e=>{
const b=e.target.closest('button');if(!b)return;
if(b.id==='df-start'||b.id==='df-again')return play();
if(b.id==='df-words-btn')return intro();
if(b.id==='df-quit')return finish();
if(b.id==='df-skip'){if(P)newPuzzle();return}
if(b.dataset.say)return say(b.dataset.say);
};

window.Disfraces={
mount(node){
el=node;
el.addEventListener('click',onClick);
el.addEventListener('pointerdown',onDown);
window.addEventListener('pointermove',onMove);
window.addEventListener('pointerup',onUp);
window.addEventListener('pointercancel',onUp);
intro();
},
unmount(){
stop();A.close();
if(el){el.removeEventListener('click',onClick);el.removeEventListener('pointerdown',onDown)}
window.removeEventListener('pointermove',onMove);
window.removeEventListener('pointerup',onUp);
window.removeEventListener('pointercancel',onUp);
el=null;P=null;drag=null;anchor=null;
},
_test:{build,line,WORDS}
};
})();
