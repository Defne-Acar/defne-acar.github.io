{
const N='#22304A';
const art={
matematik:`<rect x="18" y="70" width="34" height="34" rx="7" fill="#FFF6E8"/><rect x="18" y="70" width="34" height="8" rx="4" fill="#fff" opacity=".6"/><text x="35" y="96" text-anchor="middle" font-size="24" font-family="Fredoka" font-weight="700" fill="${N}">2</text>
<rect x="88" y="70" width="34" height="34" rx="7" fill="#F5B83D"/><text x="105" y="96" text-anchor="middle" font-size="24" font-family="Fredoka" font-weight="700" fill="${N}">3</text>
<rect x="158" y="62" width="44" height="42" rx="9" fill="${N}"/><text x="180" y="92" text-anchor="middle" font-size="26" font-family="Fredoka" font-weight="700" fill="#FFF6E8">5</text>
<path d="M62 87h16M70 79v16" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M132 82h16M132 92h16" stroke="${N}" stroke-width="6" stroke-linecap="round"/>
<circle cx="40" cy="30" r="9" fill="#F5B83D"/><circle cx="182" cy="28" r="6" fill="#FFF6E8"/><path d="M110 18l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFF6E8"/>`,
ingilizce:`<path d="M30 20h110a16 16 0 0 1 16 16v34a16 16 0 0 1-16 16H70l-22 18 4-18H30a16 16 0 0 1-16-16V36a16 16 0 0 1 16-16z" fill="#FFF6E8"/><text x="85" y="66" text-anchor="middle" font-size="32" font-family="Fredoka" font-weight="700" fill="${N}">Hello!</text>
<rect x="150" y="76" width="30" height="30" rx="6" fill="#EE6A4C"/><text x="165" y="99" text-anchor="middle" font-size="22" font-family="Fredoka" font-weight="700" fill="${N}">A</text>
<rect x="184" y="64" width="30" height="30" rx="6" fill="#F5B83D" transform="rotate(8 199 79)"/><text x="199" y="87" text-anchor="middle" font-size="22" font-family="Fredoka" font-weight="700" fill="${N}" transform="rotate(8 199 79)">B</text>
<rect x="172" y="30" width="30" height="30" rx="6" fill="${N}" transform="rotate(-10 187 45)"/><text x="187" y="53" text-anchor="middle" font-size="22" font-family="Fredoka" font-weight="700" fill="#FFF6E8" transform="rotate(-10 187 45)">C</text>`,
ispanyolca:`<circle cx="180" cy="38" r="20" fill="#EE6A4C"/><g stroke="#EE6A4C" stroke-width="5" stroke-linecap="round"><path d="M180 4v6M206 38h6M148 38h6M198 18l4-4M158 18l-4-4M198 58l4 4"/></g>
<path d="M24 30h104a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H62l-20 16 3-16H24a16 16 0 0 1-16-16V46a16 16 0 0 1 16-16z" fill="#FFF6E8"/><text x="76" y="74" text-anchor="middle" font-size="32" font-family="Fredoka" font-weight="700" fill="${N}">¡Hola!</text>
<path d="M150 104c10-18 40-18 52 0" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/><circle cx="164" cy="88" r="5" fill="${N}"/><circle cx="188" cy="88" r="5" fill="${N}"/>`,
kitap:`<svg x="20" y="-6" width="130" height="130" viewBox="0 0 200 200"><use href="#book"/></svg>
<path d="M150 22h50a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12h-30l-14 12 2-12h-8a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" fill="#FFF6E8"/><circle cx="160" cy="46" r="5" fill="${N}"/><circle cx="175" cy="46" r="5" fill="${N}"/><circle cx="190" cy="46" r="5" fill="${N}"/>`,
hobiler:`<path d="M90 16c-44 0-72 26-72 52 0 24 22 40 44 34 14-4 10-18 24-18 16 0 12 22 34 18 22-4 36-22 36-40 0-26-28-46-66-46z" fill="#FFF6E8"/><circle cx="66" cy="44" r="10" fill="#EE6A4C"/><circle cx="98" cy="36" r="10" fill="#F5B83D"/><circle cx="128" cy="50" r="10" fill="#5BB07D"/><circle cx="48" cy="70" r="10" fill="#8FD3C7"/><circle cx="130" cy="78" r="9" fill="${N}"/>
<path d="M170 104l34-74" stroke="${N}" stroke-width="9" stroke-linecap="round"/><path d="M164 96c-8 8-6 16-14 16 12 4 22-2 24-10z" fill="#EE6A4C"/>
<path d="M196 92l6-12 6 12-12-6h12z" fill="#FFF6E8"/>`,
favoriler:`<path d="M110 104C70 78 52 58 52 40a24 24 0 0 1 58-12 24 24 0 0 1 58 12c0 18-18 38-58 64z" fill="#EE6A4C"/><path d="M76 30a14 14 0 0 0-12 12" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>
<path d="M190 52l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#F5B83D"/><path d="M30 70l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFF6E8"/><circle cx="196" cy="20" r="6" fill="#FFF6E8"/>`
};
const cats=[
{id:'matematik',name:'Matematik',sub:'Çalıştığım konular ve çözdüklerim',c:'#EE6A4C',intro:'Matematikte çalıştığım konular, çözdüğüm problemler ve rekorlarım burada.',plan:['Toplama & çıkarma','Çarpım tablosu','Kesirler','Saat okuma','Para hesabı','Zekâ bulmacaları'],works:false},
{id:'ingilizce',name:'İngilizce',sub:'Öğrendiğim kelimeler ve cümleler',c:'#8FD3C7',intro:'İngilizcede öğrendiğim kelimeleri, kurduğum cümleleri ve okuduklarımı paylaşıyorum.',plan:['Günün kelimesi','Renkler & sayılar','Hayvanlar','Kısa hikâyeler','Şarkılar','Kelime kartları']},
{id:'ispanyolca',name:'İspanyolca',sub:'Yeni öğrenmeye başladığım dil',c:'#F5B83D',intro:'İspanyolcada adım adım ilerliyorum. Öğrendiklerim burada.',plan:['Selamlaşma','Sayılar 1–20','Renkler','Aile','Yiyecekler','Kelime oyunu']},
{id:'kitap',name:'Kitap & Yorum',sub:'Okuduğum kitaplar ve yorumlarım',c:'#7CC496',intro:'Okuduğum kitaplar, verdiğim puanlar ve onlar hakkında düşündüklerim.',plan:['Okuduğum kitaplar','Kitap yorumlarım','Yıldız puanlarım','Okuma listem','Favori karakterler'],worksTitle:''},
{id:'hobiler',name:'Hobilerim',sub:'Yaptıklarım ve sevdiğim uğraşlar',c:'#F7A8B8',intro:'Yaptığım resimler, projelerim ve denediğim yeni şeyler.',plan:['Resim galerim','El işi projeleri','Müzik','Spor','Denemek istediklerim']},
{id:'favoriler',name:'Favorilerim',sub:'En sevdiğim şeyler',c:'#B9A8F0',intro:'En sevdiğim yemekler, hayvanlar, filmler ve oyunlar.',plan:['Yemekler','Hayvanlar','Filmler','Oyunlar','Renkler']}
];

const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const svg=(id,label)=>`<svg viewBox="0 0 220 120" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}>${art[id]}</svg>`;
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const grid=document.getElementById('grid'),sec=document.getElementById('sec');
const content={};

// "2026-12-07" -> "7 Aralık 2026" (yerel tarih; UTC kayması olmasın diye parçalayarak)
const fmtDate=s=>{
const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');
if(!m)return '';
return new Date(+m[1],+m[2]-1,+m[3]).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
};
const stars=n=>{
n=Math.max(0,Math.min(5,Math.round(+n||0)));
return n?`<span class="stars" role="img" aria-label="5 üzerinden ${n} yıldız">${'★'.repeat(n)}<span class="off">${'★'.repeat(5-n)}</span></span>`:'';
};
// Görsel yolu sadece site içindeki dosyalar olabilir (content/...).
const safeImg=p=>typeof p==='string'&&/^content\/[\w\-./]+\.(png|jpe?g|gif|webp|svg)$/i.test(p)&&!p.includes('..')?p:'';

// Dış bağlantı sadece https olabilir (ör. Goodreads sayfası)
const safeLink=u=>{try{const x=new URL(u);return x.protocol==='https:'?x.href:''}catch(e){return ''}};
const linkName=u=>/(^|\.)goodreads\.com$/.test(new URL(u).hostname)?'Goodreads\'te gör':'Bağlantıyı aç';

const card=it=>{
const img=safeImg(it.gorsel),link=safeLink(it.link);
return `<article class="item">${img?`<img src="${esc(img)}" alt="${esc(it.baslik)}" loading="lazy">`:''}
<div class="item-body"><h3>${esc(it.baslik)}</h3>
${it.yazar?`<p class="by">${esc(it.yazar)}</p>`:''}
${it.tarih||it.puan?`<div class="meta">${it.tarih?`<time datetime="${esc(it.tarih)}">${esc(fmtDate(it.tarih))}</time>`:''}${stars(it.puan)}</div>`:''}
${it.not?`<p class="note">${esc(it.not)}</p>`:''}
${link?`<a class="ext" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${linkName(link)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`:''}
</div></article>`;
};

const renderGrid=()=>{
grid.innerHTML=cats.map(c=>{
const n=(content[c.id]||[]).length;
return `<a class="tile" href="#${c.id}" style="--c:${c.c}">${svg(c.id)}<div><h2>${c.name}</h2><span>${c.sub}</span></div>${n?`<b class="count">${n} çalışma</b>`:''}</a>`;
}).join('');
};

// Oyunlar: her oyun kendi dosyasında (js/ritmik.js gibi), burada sadece kaydı var
const games={
'ritmik-sayma':{name:'Ritmik Sayma',cat:'matematik',desc:'2 ile 9 arasında bir sayı seç, serideki boşlukları 1 dakikada doldur.',mod:()=>window.RitmikSayma},
'ritmik-bulmaca':{name:'Ritmik Bulmaca',cat:'matematik',desc:'Ritmik sayma sorularını çöz, cevapları sayılarla çengel bulmacaya yaz. Süre 3 dakika.',mod:()=>window.RitmikBulmaca},
'islem-bulmacasi':{name:'İşlem Bulmacası',cat:'matematik',desc:'Toplama, çıkarma ve çarpma işlemleri kesişiyor. Boş kutuları doldur. Süre 3 dakika.',mod:()=>window.IslemBulmaca}
};
let live=null;
const gameCard=([id,g])=>`<a class="game" href="#${id}"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#22304A"/><path d="M19 15l14 9-14 9z" fill="#FFF6E8"/></svg><span><b>${g.name}</b><small>${g.desc}</small></span></a>`;

const showGame=(id,g)=>{
const c=cats.find(x=>x.id===g.cat);
document.title=g.name+' · Defne\'nin Öğrenme Merkezi';
sec.style.setProperty('--c',c.c);
sec.innerHTML=`<a class="back" href="#${c.id}">${arrow}${c.name}</a>
<div class="game-head"><h1>${g.name}</h1></div>
<div id="game-root"></div>`;
const m=g.mod();
if(m){live=m;m.mount(document.getElementById('game-root'))}
else document.getElementById('game-root').innerHTML='<div class="box empty"><h3>Oyun yüklenemedi</h3></div>';
};

const show=()=>{
if(live){live.unmount();live=null}
const id=location.hash.slice(1),c=cats.find(x=>x.id===id),g=games[id];
document.body.classList.toggle('in-sec',!!(c||g));
if(g)return showGame(id,g);
if(!c){document.title='Defne\'nin Öğrenme Merkezi';return}
document.title=c.name+' · Defne\'nin Öğrenme Merkezi';
sec.style.setProperty('--c',c.c);
const items=(content[c.id]||[]).slice().sort((a,b)=>String(b.tarih||'').localeCompare(String(a.tarih||'')));
const myGames=Object.entries(games).filter(([,g])=>g.cat===c.id);
const list=items.length
?`<div class="items">${items.map(card).join('')}</div>`
:`<div class="box empty"><svg viewBox="0 0 200 200" aria-hidden="true"><use href="#book"/></svg><h3>Henüz içerik yok</h3><p>Defne bu bölümü hazırlıyor. İlk çalışmasını eklediğinde burada görünecek.</p></div>`;
sec.innerHTML=`<a class="back" href="#">${arrow}Ana sayfa</a>
<div class="band"><div><h1>${c.name}</h1><p>${c.intro}</p></div>${svg(c.id,c.name)}</div>
<div class="plan"><div class="work">${myGames.length?`<h2 class="sub-h">Oyunlarım</h2><div class="games">${myGames.map(gameCard).join('')}</div>`:''}${c.works===false?'':`${(c.worksTitle??'Çalışmalarım')?`<h2 class="sub-h">${c.worksTitle??'Çalışmalarım'}</h2>`:''}${list}`}</div>
<div class="box"><h3>Bu bölümde neler olacak</h3><ul class="chips">${c.plan.map(p=>`<li>${p}</li>`).join('')}</ul></div></div>`;
};

// İçerik dosyaları <script> ile yüklenir; böylece index.html'e çift tıklayınca (file://)
// da çalışır. Her dosya şöyle başlar: Icerik("kitap", [ ... ]);
window.Icerik=(id,list)=>{content[id]=Array.isArray(list)?list.filter(x=>x&&typeof x==='object'&&x.baslik):[]};
const load=c=>new Promise(done=>{
const s=document.createElement('script');
s.src=`content/${c.id}.js?t=${Date.now()}`;
s.onload=()=>{if(!content[c.id])content[c.id]=[];done()};
s.onerror=()=>{content[c.id]=[];console.warn(`content/${c.id}.js okunamadı`);done()};
document.head.appendChild(s);
});

renderGrid();
show();
window.addEventListener('hashchange',()=>{show();window.scrollTo(0,0)});
// İçerik gelince yeniden çiz; oyun oynanıyorsa oyunu bozma
// works:false olan kategoride (Matematik) Çalışmalarım bölümü ve dosyası yok
Promise.all(cats.filter(c=>c.works!==false).map(load)).then(()=>{renderGrid();if(!games[location.hash.slice(1)])show()});
}
