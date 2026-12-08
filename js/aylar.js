// Aylar ve Mevsimler: İngilizce (window.Aylar) ve İspanyolca (window.Meses).
// Soru çeşitleri: sonra / önce gelen ay, eksik ay, yılın kaçıncı ayı, kısaltma, çeviri,
// doğru yazılış, dinleme, ay hangi mevsimde, mevsimde hangi ay var, resimdeki mevsim,
// mevsim çevirisi, sonraki mevsim. Mevsimler Türkiye'deki gibi (kuzey yarım küre);
// İngilizcede İngiliz kullanımıyla "Autumn". Oyun işleyişi js/quiz.js'te,
// sesler js/aylar-ses.js ve js/meses-ses.js'te. Yazılar js/i18n.js ('qz.*', 'ay.*').
(()=>{
const {rnd,pick,shuffle,mod,esc,near,spell,gap}=Quiz;
const MONTHS={
tr:['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],
en:['January','February','March','April','May','June','July','August','September','October','November','December'],
es:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
};
const SEASONS={
tr:['İlkbahar','Yaz','Sonbahar','Kış'],
en:['Spring','Summer','Autumn','Winter'],
es:['primavera','verano','otoño','invierno']
};
const PIC=['🌸','☀️','🍂','❄️'];
const ALL=[0,1,2,3,4,5,6,7,8,9,10,11];
// ayın mevsimi: Aralık-Ocak-Şubat kış, Mart-Nisan-Mayıs ilkbahar…
const seasonOf=m=>m===11||m<2?3:Math.floor((m-2)/3);
const ordEn=n=>n+(n===1?'st':n===2?'nd':n===3?'rd':'th');
const ORD_ES=['primer','segundo','tercer','cuarto','quinto','sexto','séptimo','octavo','noveno','décimo','undécimo','duodécimo'];
const PACK={
en:{
key:'aylar-rekor',title:'Months and Seasons',clips:()=>window.AylarSes,
example:'Which season is July in? → <b>Summer</b>',
short:['Jan','Feb','Mar','Apr',null,'Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
wrong:{
January:['Januray','Janury','Jenuary','Januarry'],
February:['Febuary','Februray','Febrary','Feburary'],
March:['Marsh','Mach','Marchh','Merch'],
April:['Aprill','Apirl','Aprel','Apryl'],
May:['Mey','Mai','Maey','Mayy'],
June:['Jun','Joon','Juen','Juhne'],
July:['Juli','Jully','Juley','Julai'],
August:['Agust','Augest','Augst','Ogust'],
September:['Setember','Septembre','Septemper','Sebtember'],
October:['Octobre','Ocotber','Oktober','Octuber'],
November:['Novembre','Noveber','Novenber','Nowember'],
December:['Decembre','Desember','Decmber','Dicember'],
Spring:['Sprin','Spirng','Sprng','Spreeng'],
Summer:['Sumer','Sommer','Summar','Summmer'],
Autumn:['Autum','Atumn','Autamn','Otumn'],
Winter:['Wintar','Wintr','Whinter','Winder']
},
// m: ay sırası, s: mevsim sırası, d: kalın yazılmış kelime
q:{
after:(d)=>`What month comes after ${d}?`,
before:(d)=>`What month comes before ${d}?`,
number:(d,n)=>`Which is the <b>${ordEn(n)}</b> month of the year?`,
spell:()=>'Which one is spelled right?',
seasonOf:(d)=>`Which season is ${d} in?`,
seasonMonth:(d,s)=>`Which month is in <b>${SEASONS.en[s].toLowerCase()}</b>?`,
seasonPic:()=>'Which season is this?',
nextSeason:(d,s)=>`What season comes after <b>${SEASONS.en[s].toLowerCase()}</b>?`
}
},
es:{
key:'meses-rekor',title:'Los meses y las estaciones',clips:()=>window.MesesSes,
example:'¿En qué estación está julio? → <b>verano</b>',
short:['ene','feb','mar','abr',null,'jun','jul','ago','sep','oct','nov','dic'],
wrong:{
enero:['enerro','henero','enéro','eneru'],
febrero:['febreo','frebrero','febrerro','febrro'],
marzo:['marso','março','marzzo','marzó'],
abril:['abrill','avril','ábril','abriel'],
mayo:['mallo','maio','mayyo','máyo'],
junio:['junyo','hunio','júnio','junnio'],
julio:['juljo','hulio','júlio','julyo'],
agosto:['agusto','agostto','ajosto','agósto'],
septiembre:['septienbre','sectiembre','septiembrre','sebtiembre'],
octubre:['octobre','otubre','octubrre','octumbre'],
noviembre:['nobiembre','novienbre','noviempre','novembre'],
diciembre:['deciembre','diziembre','dicienbre','diciembr'],
primavera:['primabera','premavera','primaverra','primavira'],
verano:['berano','veranno','verrano','berrano'],
otoño:['otono','otoñio','ottoño','otóño'],
invierno:['imbierno','invierrno','inbierno','inviernno']
},
q:{
after:(d)=>`¿Qué mes viene después de ${d}?`,
before:(d)=>`¿Qué mes viene antes de ${d}?`,
number:(d,n)=>`¿Cuál es el <b>${ORD_ES[n-1]}</b> mes del año?`,
spell:()=>'¿Cuál está bien escrito?',
seasonOf:(d)=>`¿En qué estación está ${d}?`,
seasonMonth:(d,s)=>`¿Qué mes está en <b>${SEASONS.es[s]}</b>?`,
seasonPic:()=>'¿Qué estación es esta?',
// la primavera, el verano, el otoño, el invierno
nextSeason:(d,s)=>`¿Qué estación viene después ${s===0?'de la':'del'} <b>${SEASONS.es[s]}</b>?`
}
}
};

const game=lang=>{
const P=PACK[lang],M=MONTHS[lang],S=SEASONS[lang];
const seasonList=()=>[3,0,1,2].map(s=>`${S[s]}: ${[11,...ALL.slice(0,11)].filter(m=>seasonOf(m)===s).map(m=>P.short[m]||M[m]).join(', ')}`).join(' · ');
return Quiz({
key:P.key,p:'ay',lang,title:P.title,example:P.example,clips:P.clips,probe:M[4],
types:['after','before','missing','number','short','translate','translate','spell',
'seasonOf','seasonOf','seasonMonth','seasonPic','seasonTr','nextSeason'],
self:['after','before','number','spell','seasonOf','seasonMonth','seasonPic','nextSeason'],
introExtra:()=>`<div class="gd-week" aria-label="${window.I18N.t('ay.months')}">${M.map(w=>`<button type="button" class="gd-day" data-say="${w}" lang="${lang}">${w}</button>`).join('')}</div>
<div class="gd-week" aria-label="${window.I18N.t('ay.seasons')}">${S.map((w,i)=>`<button type="button" class="gd-day" data-say="${w}" lang="${lang}"><span aria-hidden="true">${PIC[i]}</span> ${w}</button>`).join('')}</div>`,
make(type){
let m=rnd(0,11);
const s=rnd(0,3);
switch(type){
case 'after':return{d:M[m],ans:M[mod(m+1,12)],opts:near(M,mod(m+1,12)),order:true};
case 'before':return{d:M[m],ans:M[mod(m-1,12)],opts:near(M,mod(m-1,12)),order:true};
case 'missing':{const g=rnd(1,2);return{seq:[0,1,2,3].map(i=>i===g?'?':M[mod(m+i,12)]),ans:M[mod(m+g,12)],opts:near(M,mod(m+g,12)),order:true}}
case 'number':return{n:m+1,ans:M[m],opts:near(M,m),order:true};
case 'short':if(m===4)m=rnd(5,11);return{d:P.short[m],ans:M[m],opts:near(M,m)};
case 'translate':{const src=Quiz.src(lang);return{d:MONTHS[src][m],src,ans:M[m],opts:near(M,m)}}
case 'spell':{const w=Math.random()<.75?M[m]:S[s];return{ans:w,opts:spell(w,P.wrong[w])}}
case 'listen':return Math.random()<.75?{ans:M[m],opts:near(M,m)}:{ans:S[s],opts:shuffle(S.slice())};
case 'seasonOf':return{d:M[m],ans:S[seasonOf(m)],opts:shuffle(S.slice()),seasons:true};
case 'seasonMonth':{
const ins=ALL.filter(i=>seasonOf(i)===s),outs=shuffle(ALL.filter(i=>seasonOf(i)!==s));
const ans=M[pick(ins)];
return{s,ans,opts:shuffle([ans,...outs.slice(0,3).map(i=>M[i])]),seasons:true}}
case 'seasonPic':return{pic:PIC[s],ans:S[s],opts:shuffle(S.slice())};
case 'seasonTr':{const src=Quiz.src(lang);return{d:SEASONS[src][s],src,ans:S[s],opts:shuffle(S.slice())}}
case 'nextSeason':return{s,ans:S[mod(s+1,4)],opts:shuffle(S.slice()),seasonOrder:true};
}
},
big(q){
const d=q.d&&`<b>${esc(q.d)}</b>`;
if(P.q[q.type]){
const txt=P.q[q.type](d,q.type==='number'?q.n:q.s);
return q.type==='seasonPic'?`<span class="ay-pic" role="img" aria-label="${window.I18N.t('ay.picLabel')}">${q.pic}</span><br>${txt}`:txt;
}
if(q.type==='missing')return q.seq.map(w=>w==='?'?gap:w).join(', ');
if(q.type==='short')return `<span class="gd-word">${esc(q.d)}</span>`;
if(q.type==='translate'||q.type==='seasonTr')return `<span class="gd-word" lang="${q.src}">${esc(q.d)}</span>`;
},
hint(q){
const t=k=>window.I18N.t(k);
if(q.order)return t('ay.hintOrder')+' '+M.join(', ');
if(q.seasons)return seasonList();
if(q.seasonOrder)return t('ay.hintOrder')+' '+S.join(' → ')+' → '+S[0];
if(q.type==='short')return t('ay.hintShort');
if(q.type==='seasonPic')return t('ay.hintPic');
return null;
}
});
};
window.Aylar=game('en');
window.Meses=game('es');
})();
