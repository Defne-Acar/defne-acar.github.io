// Haftanın Günleri: İngilizce (window.Gunler) ve İspanyolca (window.Dias).
// Soru çeşitleri: sonra / önce gelen gün, yarın / dün, eksik gün, kısaltma, çeviri
// (Türkçe → öğrenilen dil), doğru yazılış, dinleme. Oyun işleyişi js/quiz.js'te,
// sesler js/gunler-ses.js ve js/dias-ses.js'te. Yazılar js/i18n.js ('qz.*', 'gd.*').
(()=>{
const {rnd,mod,esc,near,spell,gap}=Quiz;
const NAMES={
tr:['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'],
en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
es:['lunes','martes','miércoles','jueves','viernes','sábado','domingo']
};
const PACK={
en:{
key:'gunler-rekor',title:'Days of the Week',clips:()=>window.GunlerSes,
example:'What day comes after Monday? → <b>Tuesday</b>',
short:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
wrong:[
['Munday','Mondey','Monady','Mondai'],
['Tusday','Teusday','Tuesdey','Thuesday'],
['Wensday','Wednsday','Wedensday','Wendesday'],
['Thursdey','Thrusday','Tursday','Thirsday'],
['Fryday','Firday','Fridey','Friiday'],
['Saterday','Saturdey','Satuday','Sattarday'],
['Sundey','Sonday','Sunnday','Sanday']
],
q:{
after:d=>`What day comes after ${d}?`,
before:d=>`What day comes before ${d}?`,
tomorrow:d=>`Today is ${d}. What day is tomorrow?`,
yesterday:d=>`Today is ${d}. What day was yesterday?`,
spell:()=>'Which one is spelled right?'
}
},
es:{
key:'dias-rekor',title:'Los días de la semana',clips:()=>window.DiasSes,
example:'¿Qué día viene después del lunes? → <b>martes</b>',
short:['lun','mar','mié','jue','vie','sáb','dom'],
wrong:[
['lunez','lúnes','lunis','lones'],
['martez','mártes','martis','marttes'],
['miercoles','miércolez','miérqoles','miércules'],
['juebes','juéves','jeves','hueves'],
['biernes','viérnes','viernez','viernnes'],
['sabado','sávado','sábato','zábado'],
['domigo','dommingo','dominggo','domíngo']
],
q:{
after:d=>`¿Qué día viene después del ${d}?`,
before:d=>`¿Qué día viene antes del ${d}?`,
tomorrow:d=>`Hoy es ${d}. ¿Qué día es mañana?`,
yesterday:d=>`Hoy es ${d}. ¿Qué día fue ayer?`,
spell:()=>'¿Cuál está bien escrito?'
}
}
};

const game=lang=>{
const P=PACK[lang],W=NAMES[lang];
return Quiz({
key:P.key,p:'gd',lang,title:P.title,example:P.example,clips:P.clips,probe:W[0],
types:['after','before','tomorrow','yesterday','missing','short','spell','translate','translate'],
self:['after','before','tomorrow','yesterday','spell'],
introExtra:()=>`<div class="gd-week" aria-label="${window.I18N.t('gd.week')}">${W.map(w=>`<button type="button" class="gd-day" data-say="${w}" lang="${lang}">${w}</button>`).join('')}</div>`,
make(type){
const d=rnd(0,6);
switch(type){
case 'after':case 'tomorrow':return{d:W[d],ans:W[mod(d+1,7)],opts:near(W,mod(d+1,7)),order:true};
case 'before':case 'yesterday':return{d:W[d],ans:W[mod(d-1,7)],opts:near(W,mod(d-1,7)),order:true};
case 'missing':{const g=rnd(1,2);return{seq:[0,1,2,3].map(i=>i===g?'?':W[mod(d+i,7)]),ans:W[mod(d+g,7)],opts:near(W,mod(d+g,7)),order:true}}
case 'short':return{d:P.short[d],ans:W[d],opts:near(W,d)};
case 'translate':{const s=Quiz.src(lang);return{d:NAMES[s][d],src:s,ans:W[d],opts:near(W,d)}}
case 'spell':return{ans:W[d],opts:spell(W[d],P.wrong[d])};
case 'listen':return{ans:W[d],opts:near(W,d)};
}
},
big(q){
const d=q.d&&`<b>${esc(q.d)}</b>`;
if(P.q[q.type])return P.q[q.type](d);
if(q.type==='missing')return q.seq.map(w=>w==='?'?gap:w).join(', ');
if(q.type==='short')return `<span class="gd-word">${esc(q.d)}</span>`;
if(q.type==='translate')return `<span class="gd-word" lang="${q.src}">${esc(q.d)}</span>`;
},
hint(q){
if(q.order)return window.I18N.t('gd.hintWeek')+' '+W.join(' → ');
if(q.type==='short')return window.I18N.t('gd.hintShort');
return null;
}
});
};
window.Gunler=game('en');
window.Dias=game('es');
})();
