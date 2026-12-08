// Renkler: İngilizce (window.Renkler) ve İspanyolca (window.Colores).
// Soru çeşitleri: boyanın rengi ne (renk kutusu → ad), rengi bul (ad → renk kutusu),
// çeviri, doğru yazılış, dinle ve rengi bul, renk karıştırma, nesnenin rengi (🍌 → yellow).
// Oyun işleyişi js/quiz.js'te, sesler js/renkler-ses.js ve js/colores-ses.js'te.
// Yazılar js/i18n.js ('qz.*', 'rk.*').
(()=>{
const {rnd,pick,shuffle,esc,spell,gap}=Quiz;
// Sıra her dilde aynı: kırmızı, mavi, sarı, yeşil, turuncu, mor, pembe, kahverengi, siyah, beyaz, gri
const HEX=['#E53935','#1E63D6','#FFD21F','#2E9E4F','#FF8A1F','#8E44AD','#FF8FC0','#8B5A2B','#1A1A1A','#FFFFFF','#9AA0A6'];
const NAMES={
tr:['Kırmızı','Mavi','Sarı','Yeşil','Turuncu','Mor','Pembe','Kahverengi','Siyah','Beyaz','Gri'],
en:['Red','Blue','Yellow','Green','Orange','Purple','Pink','Brown','Black','White','Grey'],
es:['rojo','azul','amarillo','verde','naranja','morado','rosa','marrón','negro','blanco','gris']
};
// karışımlar (sıra numaralarıyla): kırmızı+sarı=turuncu, mavi+sarı=yeşil, kırmızı+mavi=mor,
// kırmızı+beyaz=pembe, siyah+beyaz=gri
const MIX=[[0,2,4],[1,2,3],[0,1,5],[0,9,6],[8,9,10]];
// nesneler: emoji, soru, renk sırası (emoji her cihazda aynı renkte görünenlerden seçildi)
const PACK={
en:{
key:'renkler-rekor',title:'Colors',clips:()=>window.RenklerSes,
example:'Red + Yellow = ? → <b>Orange</b>',
what:'What color is this?',find:c=>`Find <b>${c.toLowerCase()}</b>.`,spellQ:'Which one is spelled right?',
wrong:[
['Rad','Redd','Rid','Ret'],['Blu','Bleu','Bloo','Bluee'],['Yelow','Yello','Yallow','Yeloww'],
['Gren','Grean','Grin','Greem'],['Orenge','Oranj','Orang','Ornage'],['Purpel','Purpul','Perple','Pruple'],
['Pinc','Pingk','Pinkk','Penk'],['Brawn','Broun','Browen','Brwon'],['Blak','Blck','Bleck','Blackk'],
['Wite','Whit','Wihte','Whyte'],['Grei','Grae','Greyy','Grrey']
],
things:[
['🍌','What color is a banana?',2],['🍓','What color is a strawberry?',0],
['🐸','What color is a frog?',3],['🥕','What color is a carrot?',4],
['🍇','What color are grapes?',5],['🍅','What color is a tomato?',0],
['🌽','What color is corn?',2],['🥦','What color is broccoli?',3],
['🍆','What color is an eggplant?',5],['🐘','What color is an elephant?',10],
['🐷','What color is a pig?',6],['🍫','What color is chocolate?',7],
['🐻','What color is a bear?',7],['⛄','What color is a snowman?',9],
['🌊','What color is the sea?',1],['🍊','What color is an orange?',4]
]
},
es:{
key:'colores-rekor',title:'Los colores',clips:()=>window.ColoresSes,
example:'rojo + amarillo = ? → <b>naranja</b>',
what:'¿De qué color es esto?',find:c=>`Busca el <b>${c}</b>.`,spellQ:'¿Cuál está bien escrito?',
wrong:[
['rogo','roho','rojjo','rrojo'],['asul','azúl','azull','hazul'],['amarilo','amarrillo','amariyo','hamarillo'],
['berde','verdde','verda','vérde'],['naranga','naramja','narranja','naranjja'],['morrado','moradu','morao','mórado'],
['rossa','roza','rrosa','rósa'],['marron','marón','marrónn','marrrón'],['negrro','nego','négro','negroo'],
['blanko','vlanco','blamco','blancco'],['griz','grís','griss','gries']
],
things:[
['🍌','¿De qué color es el plátano?',2],['🍓','¿De qué color es la fresa?',0],
['🐸','¿De qué color es la rana?',3],['🥕','¿De qué color es la zanahoria?',4],
['🍇','¿De qué color son las uvas?',5],['🍅','¿De qué color es el tomate?',0],
['🌽','¿De qué color es el maíz?',2],['🥦','¿De qué color es el brócoli?',3],
['🍆','¿De qué color es la berenjena?',5],['🐘','¿De qué color es el elefante?',10],
['🐷','¿De qué color es el cerdo?',6],['🍫','¿De qué color es el chocolate?',7],
['🐻','¿De qué color es el oso?',7],['⛄','¿De qué color es el muñeco de nieve?',9],
['🌊','¿De qué color es el mar?',1],['🍊','¿De qué color es la naranja?',4]
]
}
};

const game=lang=>{
const P=PACK[lang],C=NAMES[lang];
const hex=c=>HEX[C.indexOf(c)];
const blob=(c,cls='')=>`<span class="rk-blob ${cls}" style="--rk:${hex(c)}" aria-hidden="true"></span>`;
const opts=c=>shuffle([c,...shuffle(C.filter(x=>x!==c)).slice(0,3)]);
return Quiz({
key:P.key,p:'rk',lang,title:P.title,example:P.example,clips:P.clips,probe:C[0],
types:['what','what','find','find','translate','translate','spell','mix','thing','thing'],
self:['what','find','spell','thing'],
introExtra:()=>`<div class="rk-pal" aria-label="${window.I18N.t('rk.colors')}">${C.map(c=>`<button type="button" class="rk-pc" data-say="${c}" lang="${lang}">${blob(c)}<span>${c}</span></button>`).join('')}</div>`,
make(type){
const i=rnd(0,10),c=C[i];
switch(type){
case 'what':return{ans:c,opts:opts(c)};
case 'find':case 'listen':return{ans:c,opts:opts(c),swatch:true};
case 'translate':{const src=Quiz.src(lang);return{d:NAMES[src][i],src,ans:c,opts:opts(c)}}
case 'spell':return{ans:c,opts:spell(c,P.wrong[i])};
case 'mix':{const m=pick(MIX),ab=Math.random()<.5?[m[0],m[1]]:[m[1],m[0]];return{mix:ab.map(k=>C[k]),ans:C[m[2]],opts:opts(C[m[2]])}}
case 'thing':{const th=pick(P.things);return{pic:th[0],text:th[1],ans:C[th[2]],opts:opts(C[th[2]])}}
}
},
big(q){
switch(q.type){
case 'what':return `${blob(q.ans,'big')}<br>${P.what}`;
case 'find':return P.find(q.ans);
case 'translate':return `<span class="gd-word" lang="${q.src}">${esc(q.d)}</span>`;
case 'spell':return P.spellQ;
case 'mix':return `<span class="rk-mix">${blob(q.mix[0])} ${q.mix[0]} + ${blob(q.mix[1])} ${q.mix[1]} = ${gap}</span>`;
case 'thing':return `<span class="ay-pic" aria-hidden="true">${q.pic}</span><br>${q.text}`;
}
},
// renk kutuları (rengi bul / dinle sorularında seçenekler yazısız)
opt(q,v,no){
if(!q.swatch)return `<button type="button" class="rb-opt${no?' no':''}" data-opt="${v}" lang="${lang}" ${no?'disabled':''}>${v}</button>`;
return `<button type="button" class="rb-opt rk-sw${no?' no':''}" data-opt="${v}" style="--rk:${hex(v)}" aria-label="${window.I18N.t('rk.swatch',{n:q.opts.indexOf(v)+1})}" ${no?'disabled':''}></button>`;
},
solved:v=>`${blob(v)} ${v}`,
hint(q,v){
const t=(k,x)=>window.I18N.t(k,x);
if(q.swatch)return t('rk.hintSw',{v});
if(q.type==='mix')return MIX.map(m=>`${C[m[0]]} + ${C[m[1]]} = ${C[m[2]]}`).join(' · ');
if(q.type==='thing')return t('rk.hintThing');
if(q.type==='what')return t('rk.hintWhat');
return null;
}
});
};
window.Renkler=game('en');
window.Colores=game('es');
})();
