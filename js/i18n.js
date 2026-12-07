// Dil desteği: Türkçe, İngilizce, İspanyolca.
// Seçim cihazda saklanır (localStorage "dil"), tüm sayfalarda ve sonraki ziyaretlerde geçerli olur.
// Kullanım: I18N.t('anahtar', {degisken}) ; HTML'de data-i18n="anahtar" (yazı) ve data-i18n-aria="anahtar" (aria-label).
// Defne'nin kendi yazdıkları (content/*.js) çevrilmez.
window.I18N=(()=>{
const LANGS=['tr','en','es'],KEY='dil';

// Türkçe ekler: 3'er, 6'şar… / 3'ten, 6'dan… / 3'lerde, 6'larda…
const ER={2:"'şer",3:"'er",4:"'er",5:"'er",6:"'şar",7:"'şer",8:"'er",9:"'ar"};
const ABL={1:"'den",2:"'den",3:"'ten",4:"'ten",5:"'ten",6:"'dan",7:"'den",8:"'den",9:"'dan",10:"'dan"};
const DE={2:"'lerde",3:"'lerde",4:"'lerde",5:"'lerde",6:"'larda",7:"'lerde",8:"'lerde",9:"'larda"};
const er=n=>n+ER[n];
const ord=n=>n+(n%10===1&&n!==11?'st':n%10===2&&n!==12?'nd':n%10===3&&n!==13?'rd':'th');

const D={
tr:{
'locale':'tr-TR',
'lang.label':'Dil',
'app.title':"Defne'nin Öğrenme Merkezi",
'app.hello':'Merhaba, ben Defne! Burada öğrendiklerimi, çalıştığım konuları ve sevdiğim şeyleri paylaşıyorum. Hoş geldin!',
'app.home':'Defne Acar Learning Center, ana sayfa',
'app.cats':'Kategoriler',
'app.footer':"Bu içeriklerde Defne'nin hayal gücü çalıştı",
'app.back':'Ana sayfa',
'app.games':'Oyunlarım',
'app.works':'Çalışmalarım',
'app.plan':'Bu bölümde neler olacak',
'app.empty':'Henüz içerik yok',
'app.emptyP':'Defne bu bölümü hazırlıyor. İlk çalışmasını eklediğinde burada görünecek.',
'app.count':({n})=>`${n} çalışma`,
'app.stars':({n})=>`5 üzerinden ${n} yıldız`,
'app.goodreads':"Goodreads'te gör",
'app.link':'Bağlantıyı aç',
'app.gameFail':'Oyun yüklenemedi',

'cat.matematik':{name:'Matematik',sub:'Çalıştığım konular ve çözdüklerim',intro:'Matematikte çalıştığım konular, çözdüğüm problemler ve rekorlarım burada.',plan:['Toplama & çıkarma','Çarpım tablosu','Kesirler','Saat okuma','Para hesabı','Zekâ bulmacaları']},
'cat.ingilizce':{name:'İngilizce',sub:'Öğrendiğim kelimeler ve cümleler',intro:'İngilizcede öğrendiğim kelimeleri, kurduğum cümleleri ve okuduklarımı paylaşıyorum.',plan:['Günün kelimesi','Renkler & sayılar','Hayvanlar','Kısa hikâyeler','Şarkılar','Kelime kartları']},
'cat.ispanyolca':{name:'İspanyolca',sub:'Yeni öğrenmeye başladığım dil',intro:'İspanyolcada adım adım ilerliyorum. Öğrendiklerim burada.',plan:['Selamlaşma','Sayılar 1–20','Renkler','Aile','Yiyecekler','Kelime oyunu']},
'cat.kitap':{name:'Kitap & Yorum',sub:'Okuduğum kitaplar ve yorumlarım',intro:'Okuduğum kitaplar, verdiğim puanlar ve onlar hakkında düşündüklerim.',plan:['Okuduğum kitaplar','Kitap yorumlarım','Yıldız puanlarım','Okuma listem','Favori karakterler']},
'cat.hobiler':{name:'Hobilerim',sub:'Yaptıklarım ve sevdiğim uğraşlar',intro:'Yaptığım resimler, projelerim ve denediğim yeni şeyler.',plan:['Resim galerim','El işi projeleri','Müzik','Spor','Denemek istediklerim']},
'cat.favoriler':{name:'Favorilerim',sub:'En sevdiğim şeyler',intro:'En sevdiğim yemekler, hayvanlar, filmler ve oyunlar.',plan:['Yemekler','Hayvanlar','Filmler','Oyunlar','Renkler']},

'game.ritmik-sayma':{name:'Ritmik Sayma',desc:'2 ile 9 arasında bir sayı seç, serideki boşlukları 1 dakikada doldur.'},
'game.ritmik-bulmaca':{name:'Ritmik Bulmaca',desc:'Ritmik sayma sorularını çöz, cevapları sayılarla çengel bulmacaya yaz. Süre 3 dakika.'},
'game.islem-bulmacasi':{name:'İşlem Bulmacası',desc:'Toplama, çıkarma ve çarpma işlemleri kesişiyor. Boş kutuları doldur. Süre 3 dakika.'},

'g.score':'Puan','g.quit':'Bitir','g.again':'Tekrar oyna','g.start':'Başla',
'g.timeUp':'Süre doldu!','g.newRecord':'Yeni rekor!','g.mistakes':'hatalı deneme','g.myRecord':'rekorum',
'g.puzzle':'Bulmaca','g.puzzlesDone':'bulmaca tamamlandı','g.skipPuzzle':'Bu bulmacayı geç',
'g.pickRight':'Doğru cevabı seç.','g.correct':'Doğru!','g.puzzleDone':'Bulmaca tamam! Yenisi geliyor…',
'g.genFail':'Bulmaca oluşturulamadı, tekrar dene.','g.options':'Cevap seçenekleri','g.example':'Örnek:',
'g.not':({v})=>`${v} değil.`,

'rs.title':'Kaçar kaçar sayalım?',
'rs.intro':'Bir sayıya dokun, oyun hemen başlar. O sayının 10 katına kadar ritmik say. 6 seçersen 6, 12, 18 … 60. Boş kutulara doğru sayıyı tuşlarla yaz. Süren 1 dakika!',
'rs.steps':'Sayma adımı',
'rs.stepLabel':({n,rec})=>`${er(n)} say, ${rec?`rekor ${rec}`:'rekor yok'}`,
'rs.rec':({r})=>`Rekor ${r}`,'rs.noRec':'Rekor yok',
'rs.cell':({i,v})=>`${i}. sayı, ${v||'boş'}`,
'rs.keys':'Sayı tuşları','rs.del':'Sil',
'rs.chip':({n})=>`${er(n)} sayıyoruz`,
'rs.hint':'Sarı kutuya sayıyı yaz.','rs.skip':'Bu seriyi geç','rs.newSeries':'Harika! Yeni seri geliyor…',
'rs.retry':({n})=>`Tekrar dene: ${er(n)} ${er(n)} artıyor.`,
'rs.points':'puan','rs.series':'seri tamamlandı',
'rs.recordFor':({n})=>`${n}${DE[n]} rekorum`,
'rs.other':'Başka sayı seç',

'rb.title':'Sayılarla çengel bulmaca',
'rb.intro':'Her soru bir ritmik sayma sorusu. Bir soruya dokun, altında 4 cevap çıkar. Doğru cevabı seçince bulmacaya yazılır ve yeşile döner. Süren 3 dakika!',
'rb.clue':({start,step,pos})=>`${start}${ABL[start]} başlayarak ${er(step)} ${er(step)} ritmik sayarken ${pos}. sayı nedir?`,
'rb.best':({n})=>`Rekorum: ${n} soru`,
'rb.cell':({n,r,c})=>`${n?n+'. soru, ':''}satır ${r}, sütun ${c}`,
'rb.across':'Soldan sağa','rb.down':'Yukarıdan aşağı',
'rb.solved':({v})=>`Çözüldü: ${v}`,
'rb.right':({v,w})=>`Doğru! ${v}: ${w}`,
'rb.recount':({seq,pos})=>`Tekrar say: ${seq}, … ${pos}. sayıyı bul.`,
'rb.solvedCount':'soru çözdüm',

'ib.title':'İşlemlerle çapraz bulmaca',
'ib.intro':'İşlemler soldan sağa ve yukarıdan aşağı gider, kesiştikleri yerde aynı sayıyı paylaşır. Bir "?" kutusuna dokun, 4 seçenekten doğrusunu seç. Süren 3 dakika!',
'ib.then':'sonra',
'ib.best':({n})=>`Rekorum: ${n} kutu`,
'ib.empty':'Boş kutu',
'ib.right':({v})=>`Doğru: ${v}`,
'ib.firstOther':'Önce kesişen işlemdeki "?" kutusunu bul.',
'ib.howMuch':({x})=>`${x} kaç eder?`,
'ib.times':({o,c})=>`${o} kere kaç ${c} eder?`,
'ib.boxes':'kutu doldurdum'
},

en:{
'locale':'en-GB',
'lang.label':'Language',
'app.title':"Defne's Learning Center",
'app.hello':"Hi, I'm Defne! Here I share what I learn, the topics I study and the things I love. Welcome!",
'app.home':'Defne Acar Learning Center, home',
'app.cats':'Categories',
'app.footer':"Defne's imagination was at work in these pages",
'app.back':'Home',
'app.games':'My games',
'app.works':'My work',
'app.plan':'Coming to this section',
'app.empty':'Nothing here yet',
'app.emptyP':'Defne is getting this section ready. Her first piece will show up here.',
'app.count':({n})=>n===1?'1 entry':`${n} entries`,
'app.stars':({n})=>`${n} out of 5 stars`,
'app.goodreads':'See on Goodreads',
'app.link':'Open link',
'app.gameFail':"Couldn't load the game",

'cat.matematik':{name:'Math',sub:'Topics I study and problems I solve',intro:'The math topics I study, the problems I solve and my records are here.',plan:['Addition & subtraction','Times tables','Fractions','Telling time','Money','Brain teasers']},
'cat.ingilizce':{name:'English',sub:"Words and sentences I've learned",intro:'I share the English words I learn, the sentences I make and what I read.',plan:['Word of the day','Colors & numbers','Animals','Short stories','Songs','Flashcards']},
'cat.ispanyolca':{name:'Spanish',sub:"A language I've just started learning",intro:"I'm learning Spanish step by step. Here's what I've learned.",plan:['Greetings','Numbers 1–20','Colors','Family','Food','Word game']},
'cat.kitap':{name:'Books & Reviews',sub:"Books I've read and my reviews",intro:"The books I've read, the stars I gave them and what I think about them.",plan:["Books I've read",'My reviews','My star ratings','My reading list','Favorite characters']},
'cat.hobiler':{name:'My Hobbies',sub:'Things I make and love doing',intro:'The pictures I draw, my projects and new things I try.',plan:['My art gallery','Craft projects','Music','Sports','Things I want to try']},
'cat.favoriler':{name:'My Favorites',sub:'My favorite things',intro:'My favorite foods, animals, movies and games.',plan:['Foods','Animals','Movies','Games','Colors']},

'game.ritmik-sayma':{name:'Skip Counting',desc:'Pick a number from 2 to 9 and fill the gaps in the row in 1 minute.'},
'game.ritmik-bulmaca':{name:'Skip Counting Crossword',desc:'Solve skip counting questions and put the answers into a number word crossword. 3 minutes.'},
'game.islem-bulmacasi':{name:'Math Crossword',desc:'Addition, subtraction and multiplication cross each other. Fill in the empty boxes. 3 minutes.'},

'g.score':'Score','g.quit':'Finish','g.again':'Play again','g.start':'Start',
'g.timeUp':"Time's up!",'g.newRecord':'New record!','g.mistakes':'wrong tries','g.myRecord':'my record',
'g.puzzle':'Puzzle','g.puzzlesDone':'puzzles completed','g.skipPuzzle':'Skip this puzzle',
'g.pickRight':'Pick the right answer.','g.correct':'Correct!','g.puzzleDone':'Puzzle done! Here comes a new one…',
'g.genFail':"Couldn't make a puzzle, try again.",'g.options':'Answer choices','g.example':'Example:',
'g.not':({v})=>`Not ${v}.`,

'rs.title':'What shall we count by?',
'rs.intro':'Tap a number and the game starts right away. Count up to 10 times that number: pick 6 and you count 6, 12, 18 … 60. Type the missing numbers with the keys. You have 1 minute!',
'rs.steps':'Counting step',
'rs.stepLabel':({n,rec})=>`Count by ${n}s, ${rec?`record ${rec}`:'no record'}`,
'rs.rec':({r})=>`Record ${r}`,'rs.noRec':'No record',
'rs.cell':({i,v})=>`number ${i}, ${v||'empty'}`,
'rs.keys':'Number keys','rs.del':'Delete',
'rs.chip':({n})=>`Counting by ${n}s`,
'rs.hint':'Type the number in the yellow box.','rs.skip':'Skip this row','rs.newSeries':'Great! Here comes a new row…',
'rs.retry':({n})=>`Try again: it goes up by ${n} each time.`,
'rs.points':'points','rs.series':'rows completed',
'rs.recordFor':({n})=>`my record for ${n}s`,
'rs.other':'Pick another number',

'rb.title':'Number word crossword',
'rb.intro':'Each clue is a skip counting question. Tap a question and 4 answers appear below it. Pick the right one and it is written into the puzzle in green. You have 3 minutes!',
'rb.clue':({start,step,pos})=>`Starting at ${start} and counting by ${step}s, what is the ${ord(pos)} number?`,
'rb.best':({n})=>`My record: ${n} questions`,
'rb.cell':({n,r,c})=>`${n?'question '+n+', ':''}row ${r}, column ${c}`,
'rb.across':'Across','rb.down':'Down',
'rb.solved':({v})=>`Solved: ${v}`,
'rb.right':({v,w})=>`Correct! ${v}: ${w}`,
'rb.recount':({seq,pos})=>`Count again: ${seq}, … find the ${ord(pos)} number.`,
'rb.solvedCount':'questions solved',

'ib.title':'Math crossword',
'ib.intro':'The sums run across and down and share the same number where they cross. Tap a "?" box and pick the right one of 4 choices. You have 3 minutes!',
'ib.then':'then',
'ib.best':({n})=>`My record: ${n} boxes`,
'ib.empty':'Empty box',
'ib.right':({v})=>`Correct: ${v}`,
'ib.firstOther':'First find the "?" in the crossing sum.',
'ib.howMuch':({x})=>`What is ${x}?`,
'ib.times':({o,c})=>`${o} times what makes ${c}?`,
'ib.boxes':'boxes filled'
},

es:{
'locale':'es-ES',
'lang.label':'Idioma',
'app.title':'El Centro de Aprendizaje de Defne',
'app.hello':'¡Hola, soy Defne! Aquí comparto lo que aprendo, los temas que estudio y las cosas que me gustan. ¡Te doy la bienvenida!',
'app.home':'Defne Acar Learning Center, inicio',
'app.cats':'Categorías',
'app.footer':'En estos contenidos trabajó la imaginación de Defne',
'app.back':'Inicio',
'app.games':'Mis juegos',
'app.works':'Mis trabajos',
'app.plan':'Lo que habrá en esta sección',
'app.empty':'Todavía no hay contenido',
'app.emptyP':'Defne está preparando esta sección. Su primer trabajo aparecerá aquí.',
'app.count':({n})=>n===1?'1 entrada':`${n} entradas`,
'app.stars':({n})=>`${n} de 5 estrellas`,
'app.goodreads':'Ver en Goodreads',
'app.link':'Abrir enlace',
'app.gameFail':'No se pudo cargar el juego',

'cat.matematik':{name:'Matemáticas',sub:'Temas que estudio y problemas que resuelvo',intro:'Aquí están los temas de matemáticas que estudio, los problemas que resuelvo y mis récords.',plan:['Suma y resta','Tablas de multiplicar','Fracciones','Leer la hora','Dinero','Acertijos']},
'cat.ingilizce':{name:'Inglés',sub:'Palabras y frases que aprendí',intro:'Comparto las palabras que aprendo en inglés, las frases que construyo y lo que leo.',plan:['Palabra del día','Colores y números','Animales','Cuentos cortos','Canciones','Tarjetas de palabras']},
'cat.ispanyolca':{name:'Español',sub:'Un idioma que empecé a aprender',intro:'Aprendo español paso a paso. Aquí está lo que aprendí.',plan:['Saludos','Números del 1 al 20','Colores','Familia','Comida','Juego de palabras']},
'cat.kitap':{name:'Libros y reseñas',sub:'Libros que leí y mis reseñas',intro:'Los libros que leí, las estrellas que les di y lo que pienso de ellos.',plan:['Libros que leí','Mis reseñas','Mis estrellas','Mi lista de lectura','Personajes favoritos']},
'cat.hobiler':{name:'Mis pasatiempos',sub:'Lo que hago y lo que me gusta',intro:'Mis dibujos, mis proyectos y las cosas nuevas que pruebo.',plan:['Mi galería de dibujos','Manualidades','Música','Deportes','Cosas que quiero probar']},
'cat.favoriler':{name:'Mis favoritos',sub:'Mis cosas favoritas',intro:'Mis comidas, animales, películas y juegos favoritos.',plan:['Comidas','Animales','Películas','Juegos','Colores']},

'game.ritmik-sayma':{name:'Conteo rítmico',desc:'Elige un número del 2 al 9 y completa los huecos de la serie en 1 minuto.'},
'game.ritmik-bulmaca':{name:'Crucigrama rítmico',desc:'Resuelve preguntas de contar de x en x y escribe las respuestas en un crucigrama de números. 3 minutos.'},
'game.islem-bulmacasi':{name:'Crucigrama de operaciones',desc:'Sumas, restas y multiplicaciones se cruzan. Completa las casillas vacías. 3 minutos.'},

'g.score':'Puntos','g.quit':'Terminar','g.again':'Jugar otra vez','g.start':'Empezar',
'g.timeUp':'¡Se acabó el tiempo!','g.newRecord':'¡Nuevo récord!','g.mistakes':'intentos fallidos','g.myRecord':'mi récord',
'g.puzzle':'Crucigrama','g.puzzlesDone':'crucigramas completados','g.skipPuzzle':'Saltar este crucigrama',
'g.pickRight':'Elige la respuesta correcta.','g.correct':'¡Correcto!','g.puzzleDone':'¡Crucigrama completo! Viene otro…',
'g.genFail':'No se pudo crear el crucigrama, inténtalo otra vez.','g.options':'Opciones de respuesta','g.example':'Ejemplo:',
'g.not':({v})=>`No es ${v}.`,

'rs.title':'¿De cuánto en cuánto contamos?',
'rs.intro':'Toca un número y el juego empieza enseguida. Cuenta hasta 10 veces ese número: si eliges 6, cuentas 6, 12, 18 … 60. Escribe los números que faltan con las teclas. ¡Tienes 1 minuto!',
'rs.steps':'Paso para contar',
'rs.stepLabel':({n,rec})=>`Contar de ${n} en ${n}, ${rec?`récord ${rec}`:'sin récord'}`,
'rs.rec':({r})=>`Récord ${r}`,'rs.noRec':'Sin récord',
'rs.cell':({i,v})=>`número ${i}, ${v||'vacío'}`,
'rs.keys':'Teclas numéricas','rs.del':'Borrar',
'rs.chip':({n})=>`De ${n} en ${n}`,
'rs.hint':'Escribe el número en la casilla amarilla.','rs.skip':'Saltar esta serie','rs.newSeries':'¡Genial! Viene otra serie…',
'rs.retry':({n})=>`Inténtalo otra vez: sube de ${n} en ${n}.`,
'rs.points':'puntos','rs.series':'series completadas',
'rs.recordFor':({n})=>`mi récord con el ${n}`,
'rs.other':'Elegir otro número',

'rb.title':'Crucigrama de números',
'rb.intro':'Cada pista es una pregunta de contar de x en x. Toca una pregunta y aparecen 4 respuestas. Elige la correcta y se escribe en el crucigrama en verde. ¡Tienes 3 minutos!',
'rb.clue':({start,step,pos})=>`Empezando en ${start} y contando de ${step} en ${step}, ¿cuál es el ${pos}.º número?`,
'rb.best':({n})=>`Mi récord: ${n} preguntas`,
'rb.cell':({n,r,c})=>`${n?'pregunta '+n+', ':''}fila ${r}, columna ${c}`,
'rb.across':'Horizontales','rb.down':'Verticales',
'rb.solved':({v})=>`Resuelto: ${v}`,
'rb.right':({v,w})=>`¡Correcto! ${v}: ${w}`,
'rb.recount':({seq,pos})=>`Cuenta otra vez: ${seq}, … busca el ${pos}.º número.`,
'rb.solvedCount':'preguntas resueltas',

'ib.title':'Crucigrama de operaciones',
'ib.intro':'Las operaciones van en horizontal y en vertical y comparten el número donde se cruzan. Toca una casilla "?" y elige la respuesta correcta entre 4. ¡Tienes 3 minutos!',
'ib.then':'luego',
'ib.best':({n})=>`Mi récord: ${n} casillas`,
'ib.empty':'Casilla vacía',
'ib.right':({v})=>`Correcto: ${v}`,
'ib.firstOther':'Primero busca el "?" de la operación que se cruza.',
'ib.howMuch':({x})=>`¿Cuánto es ${x}?`,
'ib.times':({o,c})=>`¿${o} por cuánto da ${c}?`,
'ib.boxes':'casillas completadas'
}
};

let lang='tr';
try{const s=localStorage.getItem(KEY);if(LANGS.includes(s))lang=s}catch(e){}
const subs=[];

const t=(k,v={})=>{
const s=D[lang][k]??D.tr[k];
if(s===undefined){console.warn('çeviri yok:',k);return k}
return typeof s==='function'?s(v):s;
};

// data-i18n / data-i18n-aria olan sabit HTML parçalarını güncelle
const apply=()=>{
document.documentElement.lang=lang;
document.querySelectorAll('[data-i18n]').forEach(n=>{n.textContent=t(n.dataset.i18n)});
document.querySelectorAll('[data-i18n-aria]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.i18nAria)));
document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
};

const set=l=>{
if(!LANGS.includes(l)||l===lang)return;
lang=l;
try{localStorage.setItem(KEY,l)}catch(e){}
apply();
subs.forEach(f=>f());
};

document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b)set(b.dataset.lang)});

return{get lang(){return lang},t,set,apply,on:f=>subs.push(f)};
})();
