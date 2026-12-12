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

// Öğrenilen dilin adı (kelime oyunlarında L: 'en' ya da 'es')
const LA={en:'İngilizce',es:'İspanyolca'},LSI={en:'İngilizcesi',es:'İspanyolcası'},LSINI={en:'İngilizcesini',es:'İspanyolcasını'};
const LN={en:'English',es:'Spanish'},LE={en:'inglés',es:'español'};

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
'game.gunler':{name:'Haftanın Günleri',desc:'İngilizce gün adlarını öğren: sonra hangi gün gelir, eksik gün, çeviri, yazılış ve dinleme. Süre 3 dakika.'},
'game.aylar':{name:'Aylar ve Mevsimler',desc:'İngilizce ay ve mevsim adlarını öğren: sıra, hangi ay hangi mevsimde, çeviri, yazılış ve dinleme. Süre 3 dakika.'},
'game.renkler':{name:'Renkler',desc:'İngilizce renk adlarını öğren: rengi bul, boyaları karıştır, nesnelerin rengi, çeviri, yazılış ve dinleme. Süre 3 dakika.'},
'game.dias':{name:'Haftanın Günleri',desc:'İspanyolca gün adlarını öğren: sonra hangi gün gelir, eksik gün, çeviri, yazılış ve dinleme. Süre 3 dakika.'},
'game.meses':{name:'Aylar ve Mevsimler',desc:'İspanyolca ay ve mevsim adlarını öğren: sıra, hangi ay hangi mevsimde, çeviri, yazılış ve dinleme. Süre 3 dakika.'},
'game.colores':{name:'Renkler',desc:'İspanyolca renk adlarını öğren: rengi bul, boyaları karıştır, nesnelerin rengi, çeviri, yazılış ve dinleme. Süre 3 dakika.'},
'game.disfraces':{name:'El baile de disfraces',desc:'Kitaptaki kelimeleri dinle (Türkçesi ve İspanyolcası), sonra harf bulmacasında bul. Süre 3 dakika.'},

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

'qz.question':'Soru','qz.skip':'Bu soruyu geç','qz.listen':'Dinle',
'qz.points':'puan','qz.answered':'soru cevapladım','qz.rightNow':'Şimdi doğru!',
'qz.best':({n})=>`Rekorum: ${n} puan`,
'df.intro':'Kitaptaki kelimeler: <i lang="es">Colega lee 1.4 – El baile de disfraces</i>. Önce kelimeleri dinle, sonra harf bulmacasında İspanyolcalarını bul. Her bulmacada 8 kelime var, süren 3 dakika!',
'df.tap':'Kelimeye dokun, İspanyolcasını dinle.',
'df.g.fam':'Aile','df.g.dis':'Kostüm balosu','df.g.rop':'Giysiler','df.g.cue':'Vücudumuz','df.g.cos':'Eşyalar ve yerler','df.g.col':'Renkler ve sıfatlar','df.g.ver':'Fiiller ve sözler',
'df.grid':'Harf bulmacası','df.hint':'Kelimenin ilk harfinden son harfine kadar sürükle ya da önce ilk, sonra son harfe dokun.',
'df.second':'Şimdi kelimenin son harfine dokun.','df.straight':'Harfler düz bir çizgide olmalı. Son harfe dokun.',
'df.miss':'Bu bir kelime değil, tekrar dene.','df.points':'kelime buldum','df.wordsBtn':'Kelime listesi',
'df.best':({n})=>`Rekorum: ${n} kelime`,
'qz.hintSpell':'Harflere dikkatle bak.','qz.hintListen':'Tekrar dinle.',

'gd.intro':({L})=>`Her soruda 4 ${LA[L]} gün adı var, doğrusunu seç. Bazen sonra gelen günü, bazen bir günün ${LSINI[L]}, bazen doğru yazılışını soracağım. İlk denemede bilirsen 1 puan. Süren 3 dakika!`,
'gd.week':'Haftanın günleri','gd.tap':'Bir güne dokun, nasıl okunduğunu dinle.',
'gd.h.after':'Bu günden sonra hangi gün gelir?','gd.h.before':'Bu günden önce hangi gün gelir?',
'gd.h.tomorrow':'Bugün bu gün. Yarın hangi gün?','gd.h.yesterday':'Bugün bu gün. Dün hangi gündü?',
'gd.h.missing':'Eksik günü bul.','gd.h.short':'Bu kısaltma hangi günün?',
'gd.h.translate':({L})=>`Bu günün ${LSI[L]} nedir?`,'gd.h.spell':'Hangisi doğru yazılmış?',
'gd.h.listen':'Dinle ve duyduğun günü seç.',
'gd.hintWeek':'Haftayı say:','gd.hintShort':'Kısaltma günün ilk 3 harfi.',

'ay.intro':({L})=>`Her soruda 4 ${LA[L]} ay ya da mevsim adı var, doğrusunu seç. Sonra gelen ayı, bir ayın hangi mevsimde olduğunu, ${LSINI[L]} ya da doğru yazılışını soracağım. İlk denemede bilirsen 1 puan. Süren 3 dakika!`,
'ay.months':'Aylar','ay.seasons':'Mevsimler','ay.tap':'Bir aya ya da mevsime dokun, nasıl okunduğunu dinle.',
'ay.picLabel':'Mevsim resmi',
'ay.h.after':'Bu aydan sonra hangi ay gelir?','ay.h.before':'Bu aydan önce hangi ay gelir?',
'ay.h.missing':'Eksik ayı bul.','ay.h.number':({n})=>`Yılın ${n}. ayı hangisi?`,
'ay.h.short':'Bu kısaltma hangi ayın?','ay.h.translate':({L})=>`Bu ayın ${LSI[L]} nedir?`,
'ay.h.spell':'Hangisi doğru yazılmış?','ay.h.listen':'Dinle ve duyduğunu seç.',
'ay.h.seasonOf':'Bu ay hangi mevsimde?','ay.h.seasonMonth':'Bu mevsimde hangi ay var?',
'ay.h.seasonPic':'Bu resim hangi mevsim?','ay.h.seasonTr':({L})=>`Bu mevsimin ${LSI[L]} nedir?`,
'ay.h.nextSeason':'Bu mevsimden sonra hangi mevsim gelir?',
'ay.hintOrder':'Sırayla say:','ay.hintShort':'Kısaltma ayın ilk 3 harfi.',
'ay.hintPic':'🌸 çiçekler, ☀️ sıcak güneş, 🍂 düşen yapraklar, ❄️ kar.',

'rk.intro':({L})=>`Her soruda 4 seçenek var. Bazen bir boyanın ${LA[L]} adını, bazen adı verilen rengi, bazen iki boya karışınca çıkan rengi soracağım. İlk denemede bilirsen 1 puan. Süren 3 dakika!`,
'rk.colors':'Renkler','rk.tap':'Bir renge dokun, nasıl okunduğunu dinle.',
'rk.swatch':({n})=>`${n}. renk`,
'rk.h.what':'Bu hangi renk?','rk.h.find':'Bu rengi bul.','rk.h.listen':'Dinle ve duyduğun rengi bul.',
'rk.h.translate':({L})=>`Bu rengin ${LSI[L]} nedir?`,'rk.h.spell':'Hangisi doğru yazılmış?',
'rk.h.mix':'Bu iki boyayı karıştırınca hangi renk olur?','rk.h.thing':'Bu hangi renk?',
'rk.hintSw':({v})=>`Bu ${v}. Tekrar dene.`,
'rk.hintThing':'Gerçeğini düşün.','rk.hintWhat':'Renge iyice bak.',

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
'game.gunler':{name:'Days of the Week',desc:'Learn the days in English: what comes next, the missing day, translating, spelling and listening. 3 minutes.'},
'game.aylar':{name:'Months and Seasons',desc:'Learn the months and seasons in English: order, which season a month is in, translating, spelling and listening. 3 minutes.'},
'game.renkler':{name:'Colors',desc:'Learn colors in English: find the color, mix paints, colors of things, translating, spelling and listening. 3 minutes.'},
'game.dias':{name:'Days of the Week',desc:'Learn the days in Spanish: what comes next, the missing day, translating, spelling and listening. 3 minutes.'},
'game.meses':{name:'Months and Seasons',desc:'Learn the months and seasons in Spanish: order, which season a month is in, translating, spelling and listening. 3 minutes.'},
'game.colores':{name:'Colors',desc:'Learn colors in Spanish: find the color, mix paints, colors of things, translating, spelling and listening. 3 minutes.'},
'game.disfraces':{name:'El baile de disfraces',desc:'Listen to the words from the book (with their meaning), then find them in a word search. 3 minutes.'},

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

'qz.question':'Question','qz.skip':'Skip this question','qz.listen':'Listen',
'qz.points':'points','qz.answered':'questions answered','qz.rightNow':'Now you got it!',
'qz.best':({n})=>`My record: ${n} points`,
'df.intro':'Words from the book <i lang="es">Colega lee 1.4 – El baile de disfraces</i>. Listen to the words first, then find them in Spanish in the word search. Each puzzle has 8 words and you have 3 minutes!',
'df.tap':'Tap a word to hear it in Spanish.',
'df.g.fam':'Family','df.g.dis':'The costume ball','df.g.rop':'Clothes','df.g.cue':'The body','df.g.cos':'Things and places','df.g.col':'Colors and adjectives','df.g.ver':'Verbs and phrases',
'df.grid':'Word search','df.hint':'Drag from the first letter of a word to the last, or tap the first letter and then the last.',
'df.second':'Now tap the last letter of the word.','df.straight':'Letters must be in a straight line. Tap the last letter.',
'df.miss':"That's not a word, try again.",'df.points':'words found','df.wordsBtn':'Word list',
'df.best':({n})=>`My record: ${n} words`,
'qz.hintSpell':'Look closely at the letters.','qz.hintListen':'Listen again.',

'gd.intro':({L})=>`Each question has 4 day names in ${LN[L]}. Pick the right one. Sometimes you find the next day, sometimes how to say a day in ${LN[L]}, sometimes the right spelling. Right on the first try gets 1 point. You have 3 minutes!`,
'gd.week':'Days of the week','gd.tap':'Tap a day to hear how it sounds.',
'gd.h.after':'Which day comes after this one?','gd.h.before':'Which day comes before this one?',
'gd.h.tomorrow':'Today is this day. What day is tomorrow?','gd.h.yesterday':'Today is this day. What day was yesterday?',
'gd.h.missing':'Find the missing day.','gd.h.short':'Which day is this short for?',
'gd.h.translate':({L})=>`What is this day in ${LN[L]}?`,'gd.h.spell':'Which one is spelled right?',
'gd.h.listen':'Listen and pick the day you hear.',
'gd.hintWeek':'Count the week:','gd.hintShort':'It is the first 3 letters of the day.',

'ay.intro':({L})=>`Each question has 4 month or season names in ${LN[L]}. Pick the right one. You find the next month, the season a month is in, how to say it in ${LN[L]} or the right spelling. Right on the first try gets 1 point. You have 3 minutes!`,
'ay.months':'Months','ay.seasons':'Seasons','ay.tap':'Tap a month or a season to hear how it sounds.',
'ay.picLabel':'Season picture',
'ay.h.after':'Which month comes after this one?','ay.h.before':'Which month comes before this one?',
'ay.h.missing':'Find the missing month.','ay.h.number':({n})=>`Which is month number ${n}?`,
'ay.h.short':'Which month is this short for?','ay.h.translate':({L})=>`What is this month in ${LN[L]}?`,
'ay.h.spell':'Which one is spelled right?','ay.h.listen':'Listen and pick what you hear.',
'ay.h.seasonOf':'Which season is this month in?','ay.h.seasonMonth':'Which month is in this season?',
'ay.h.seasonPic':'Which season is this?','ay.h.seasonTr':({L})=>`What is this season in ${LN[L]}?`,
'ay.h.nextSeason':'Which season comes next?',
'ay.hintOrder':'Count in order:','ay.hintShort':'It is the first 3 letters of the month.',
'ay.hintPic':'🌸 flowers, ☀️ hot sun, 🍂 falling leaves, ❄️ snow.',

'rk.intro':({L})=>`Each question has 4 choices. Name a paint color in ${LN[L]}, find the color I name, or guess what two paints make when you mix them. Right on the first try gets 1 point. You have 3 minutes!`,
'rk.colors':'Colors','rk.tap':'Tap a color to hear how it sounds.',
'rk.swatch':({n})=>`color ${n}`,
'rk.h.what':'What color is this?','rk.h.find':'Find this color.','rk.h.listen':'Listen and find the color you hear.',
'rk.h.translate':({L})=>`What is this color in ${LN[L]}?`,'rk.h.spell':'Which one is spelled right?',
'rk.h.mix':'Mix these two paints. What color do you get?','rk.h.thing':'What color is it?',
'rk.hintSw':({v})=>`That is ${v}. Try again.`,
'rk.hintThing':'Think of the real thing.','rk.hintWhat':'Look closely at the color.',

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
'game.gunler':{name:'Los días de la semana',desc:'Aprende los días en inglés: qué día viene después, el día que falta, traducir, escribir y escuchar. 3 minutos.'},
'game.aylar':{name:'Los meses y las estaciones',desc:'Aprende los meses y las estaciones en inglés: el orden, en qué estación está cada mes, traducir, escribir y escuchar. 3 minutos.'},
'game.renkler':{name:'Los colores',desc:'Aprende los colores en inglés: busca el color, mezcla pinturas, colores de las cosas, traducir, escribir y escuchar. 3 minutos.'},
'game.dias':{name:'Los días de la semana',desc:'Aprende los días en español: qué día viene después, el día que falta, traducir, escribir y escuchar. 3 minutos.'},
'game.meses':{name:'Los meses y las estaciones',desc:'Aprende los meses y las estaciones en español: el orden, en qué estación está cada mes, traducir, escribir y escuchar. 3 minutos.'},
'game.colores':{name:'Los colores',desc:'Aprende los colores en español: busca el color, mezcla pinturas, colores de las cosas, traducir, escribir y escuchar. 3 minutos.'},
'game.disfraces':{name:'El baile de disfraces',desc:'Escucha las palabras del libro y búscalas en una sopa de letras. 3 minutos.'},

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

'qz.question':'Pregunta','qz.skip':'Saltar esta pregunta','qz.listen':'Escuchar',
'qz.points':'puntos','qz.answered':'preguntas respondidas','qz.rightNow':'¡Ahora sí!',
'qz.best':({n})=>`Mi récord: ${n} puntos`,
'df.intro':'Palabras del libro <i lang="es">Colega lee 1.4 – El baile de disfraces</i>. Primero escucha las palabras y luego búscalas en la sopa de letras. Cada sopa tiene 8 palabras y tienes 3 minutos.',
'df.tap':'Toca una palabra para escucharla.',
'df.g.fam':'La familia','df.g.dis':'El baile de disfraces','df.g.rop':'La ropa','df.g.cue':'El cuerpo','df.g.cos':'Cosas y lugares','df.g.col':'Colores y adjetivos','df.g.ver':'Verbos y frases',
'df.grid':'Sopa de letras','df.hint':'Arrastra desde la primera letra de la palabra hasta la última, o toca la primera y después la última.',
'df.second':'Ahora toca la última letra de la palabra.','df.straight':'Las letras deben estar en línea recta. Toca la última letra.',
'df.miss':'No es una palabra, inténtalo otra vez.','df.points':'palabras encontradas','df.wordsBtn':'Lista de palabras',
'df.best':({n})=>`Mi récord: ${n} palabras`,
'qz.hintSpell':'Mira bien las letras.','qz.hintListen':'Escucha otra vez.',

'gd.intro':({L})=>`Cada pregunta tiene 4 días en ${LE[L]}. Elige el correcto. A veces buscas el día siguiente, a veces cómo se dice un día en ${LE[L]} y a veces cómo se escribe. Si aciertas al primer intento, 1 punto. ¡Tienes 3 minutos!`,
'gd.week':'Días de la semana','gd.tap':'Toca un día para escuchar cómo suena.',
'gd.h.after':'¿Qué día viene después?','gd.h.before':'¿Qué día viene antes?',
'gd.h.tomorrow':'Hoy es este día. ¿Qué día es mañana?','gd.h.yesterday':'Hoy es este día. ¿Qué día fue ayer?',
'gd.h.missing':'Busca el día que falta.','gd.h.short':'¿De qué día es esta abreviatura?',
'gd.h.translate':({L})=>`¿Cómo se dice este día en ${LE[L]}?`,'gd.h.spell':'¿Cuál está bien escrito?',
'gd.h.listen':'Escucha y elige el día que oyes.',
'gd.hintWeek':'Cuenta la semana:','gd.hintShort':'Son las 3 primeras letras del día.',

'ay.intro':({L})=>`Cada pregunta tiene 4 meses o estaciones en ${LE[L]}. Elige el correcto. Buscas el mes siguiente, la estación de un mes, cómo se dice en ${LE[L]} o cómo se escribe. Si aciertas al primer intento, 1 punto. ¡Tienes 3 minutos!`,
'ay.months':'Meses','ay.seasons':'Estaciones','ay.tap':'Toca un mes o una estación para escuchar cómo suena.',
'ay.picLabel':'Dibujo de una estación',
'ay.h.after':'¿Qué mes viene después?','ay.h.before':'¿Qué mes viene antes?',
'ay.h.missing':'Busca el mes que falta.','ay.h.number':({n})=>`¿Cuál es el ${n}.º mes del año?`,
'ay.h.short':'¿De qué mes es esta abreviatura?','ay.h.translate':({L})=>`¿Cómo se dice este mes en ${LE[L]}?`,
'ay.h.spell':'¿Cuál está bien escrito?','ay.h.listen':'Escucha y elige lo que oyes.',
'ay.h.seasonOf':'¿En qué estación está este mes?','ay.h.seasonMonth':'¿Qué mes está en esta estación?',
'ay.h.seasonPic':'¿Qué estación es?','ay.h.seasonTr':({L})=>`¿Cómo se dice esta estación en ${LE[L]}?`,
'ay.h.nextSeason':'¿Qué estación viene después?',
'ay.hintOrder':'Cuenta en orden:','ay.hintShort':'Son las 3 primeras letras del mes.',
'ay.hintPic':'🌸 flores, ☀️ sol y calor, 🍂 hojas que caen, ❄️ nieve.',

'rk.intro':({L})=>`Cada pregunta tiene 4 opciones. A veces dices el nombre de una pintura en ${LE[L]}, a veces buscas el color que te digo y a veces adivinas qué color sale al mezclar dos. Si aciertas al primer intento, 1 punto. ¡Tienes 3 minutos!`,
'rk.colors':'Colores','rk.tap':'Toca un color para escuchar cómo suena.',
'rk.swatch':({n})=>`color ${n}`,
'rk.h.what':'¿Qué color es?','rk.h.find':'Busca este color.','rk.h.listen':'Escucha y busca el color que oyes.',
'rk.h.translate':({L})=>`¿Cómo se dice este color en ${LE[L]}?`,'rk.h.spell':'¿Cuál está bien escrito?',
'rk.h.mix':'Si mezclas estas dos pinturas, ¿qué color sale?','rk.h.thing':'¿De qué color es?',
'rk.hintSw':({v})=>`Ese es ${v}. Inténtalo otra vez.`,
'rk.hintThing':'Piensa en cómo es de verdad.','rk.hintWhat':'Mira bien el color.',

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
