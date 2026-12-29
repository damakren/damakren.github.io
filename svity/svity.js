/* Світи Данила Макаренка: спільне для всіх сторінок.
   «i» — що це і що тут робити · «Світи» — перехід між світами · перша підказка в 3D-світах ·
   «Як купити» там, де її немає в самій сторінці.
   Новий світ: рядок у WORLDS, пояснення в INFO і картинка поруч із цим файлом (куля — kulia.py; без кулі стане звичайна картинка). Інші сторінки чіпати не треба. */
(function () {
'use strict';
var me = document.currentScript || document.querySelector('script[data-world]'), ds = me ? me.dataset : {};
var HERE = ds.world || 'tri', SITE = ds.site || 'https://damakren.github.io/', OWN = ds.own || SITE + 'svity/', INDEX = ds.index || '';
var root = document.documentElement, touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
function $(id) { return document.getElementById(id); }
function L() { return root.lang === 'en' ? 'en' : 'uk'; }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function keep(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function track(name) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'event/' + name, title: name, event: true }); } catch (e) {} }

/* ---------- світи ---------- */
var WORLDS = [
  { id: 'tri', pic: 'dorohy.jpg', orb: 'k-tri.webp',
    uk: { n: 'Три дороги', d: 'Роздоріжжя всіх книжок: вогонь, дорога й зорі. Обери, куди йти.', p: '', h: '#uk' },
    en: { n: 'Three Roads', d: 'The crossroads of all the books: a fire, a road and the stars. Pick your way.', p: '', h: '#en' } },
  { id: 'vohon', pic: 'vohon.jpg', orb: 'k-vohon.webp',
    uk: { n: 'Розмови біля вогню', d: 'Крішна, Сковорода й чоловік на мотоциклі. Шістнадцять питань до тебе.', p: 'rozmovy/', h: '' },
    en: { n: 'By the Fire', d: 'Krishna, a wandering philosopher and a man on a motorcycle. Sixteen questions for you.', p: 'fireside/', h: '' } },
  { id: 'horo', pic: 'horoskop.jpg', orb: 'k-horo.webp',
    uk: { n: 'Гороскоп 2027', d: 'Коло дванадцяти знаків. Впиши день народження й побач, яким буде твій рік.', p: 'horoskop2027/', h: '#uk' },
    en: { n: 'Daily Horoscope 2027', d: 'A circle of twelve signs. Enter your birthday and see how your year begins.', p: 'horoskop2027/', h: '#en' } },
  { id: 'shch', pic: 'shchedryk.jpg', orb: 'k-shch.webp', till: '2027-01-15', season: { uk: 'Новорічне', en: 'New Year' },
    uk: { n: 'Щедрик, якого видно', d: 'Шибка, пісок і пісня. Заспівай, і шибка намалює твою ноту.', p: 'shchedryk/', h: '#uk' },
    en: { n: 'Carol of the Bells, made visible', d: 'A windowpane, sand and a song. Sing, and the pane draws your note.', p: 'shchedryk/en/', h: '#en' } },
  { id: 'selo', pic: 'selo.jpg', orb: 'k-selo.webp',
    uk: { n: 'Щедре село', d: 'Картина, у яку можна зайти. Чотири пори року, і в кожної свої забави та пісні.', p: 'selo/', h: '' },
    en: { n: 'The Bountiful Village', d: 'A picture you can walk into: four seasons, each with games and songs of its own.', p: 'selo/en/', h: '' } },
  { id: 'sut', pic: 'k-sut.webp', orb: 'k-sut.webp',
    uk: { n: 'СУТЬ', d: 'Десять ночей біля вогню й питання, хто настроїв усе. Твір у роботі.', p: 'sut/', h: '' },
    en: { n: 'The Essence', d: 'Ten nights by the fire, and the question of who tuned it all. A work in progress.', p: 'sut/en/', h: '' } }
];
function url(w, l) { return SITE + w[l].p + INDEX + w[l].h; }

/* ---------- слова ---------- */
var UI = {
uk: { info: 'Що це і що тут робити', infoS: 'Що тут робити', worlds: 'Світи', worldsH: 'Світи Данила Макаренка', worldsP: 'Відкриваються просто тут, без реєстрації.',
  here: 'Ти зараз тут', close: 'Закрити', ok: 'Зрозуміло', other: 'Інші світи', kam: 'Спитати Камертона', open: 'Відчиняю…', alt: 'Цей світ англійською: By the Fire' },
en: { info: 'What this is and what to do here', infoS: 'What to do', worlds: 'Worlds', worldsH: 'Worlds by Danylo Makarenko', worldsP: 'They open right here, no sign-up.',
  here: 'You are here', close: 'Close', ok: 'Got it', other: 'Other worlds', kam: 'Ask the Tuning Fork', open: 'Opening…', alt: 'This world in Ukrainian: Розмови біля вогню' }
};
/* w — що це; s — кроки (третє — лише на свята); t — якщо щось не так */
var SEASON = Date.now() < Date.parse('2027-01-15');
var INFO = {
tri: {
uk: { w: 'Роздоріжжя, від якого розходяться книжки Данила Макаренка: вогонь під старою грушею, дорога на захід сонця й коло дванадцяти знаків на пагорбі. Довкола 24 картини, і за кожною питання до тебе.',
  s: [['Обери дорогу.', 'Унизу три кнопки: «Вогонь», «Дорога», «Зорі».'],
    ['Роззирнись.', 'Веди пальцем по екрану, і світ повернеться. Двома пальцями — ближче й далі.', 'Між вогнем і зорями знайди вікно, біля якого йде сніг.'],
    ['Торкнися картини.', 'За нею питання й уривок із книжки. «Слухати» прочитає вголос, «Надіслати другові» поділиться саме цією картиною.'],
    ['Знайди свій знак.', 'У «Зорях» впиши день народження й побач, яким він буде у 2027-му.'],
    ['Захотілося далі?', '«Книжки» вгорі: там усі видання. «Як купити» розкаже крок за кроком, зокрема як отримати книжку в Україні.']],
  t: ['Значок гучномовця вгорі вмикає й вимикає звук. Кнопка з рисками показує все списком.', 'Уривки читає штучний голос.'] },
en: { w: 'The crossroads where Danylo Makarenko’s books part ways: a fire under an old pear tree, a road into the sunset and a circle of twelve signs on a hill. There are 24 paintings around you, and each one has a question for you.',
  s: [['Pick a road.', 'Three buttons at the bottom: “The fire,” “The road,” “The stars.”'],
    ['Look around.', 'Drag across the screen and the world turns. Pinch to move closer or farther.', 'Between the fire and the stars, find the window where it’s snowing.'],
    ['Tap a painting.', 'You get a question and a passage from the book. “Listen” reads it aloud, “Send to a friend” shares that very painting.'],
    ['Find your sign.', 'In “The stars,” enter your birthday and see what kind of day it will be in 2027.'],
    ['Want the rest?', '“Books” at the top has every edition, and “How to buy” explains it step by step.']],
  t: ['The speaker button at the top turns the sound on and off. The button with lines shows everything as a list.', 'The passages are read by an AI voice.'] }
},
vohon: {
uk: { w: 'Нічний степ, вогонь і двоє, що говорять про головне: Крішна і Сковорода. Довкола шістнадцять картин із книжки «Як жити своє найкраще життя і нічого не робити». За кожною — іскра: питання до тебе й уривок їхньої розмови.',
  s: [['Роззирнись.', 'Веди пальцем по екрану, і світ повернеться довкола вогню. Двома пальцями — ближче й далі.'],
    ['Торкнися картини.', 'Відкриється іскра. Прочитай питання й не поспішай: відповідь у кожного своя.'],
    ['Іди від іскри до іскри.', '«Наступна іскра» веде далі, а лічильник унизу показує, скільки вже відкрито. За шістнадцятою чекає ще одна.'],
    ['Зачепило?', 'Натисни «Посилання» й надішли іскру тому, з ким хочеш про це поговорити.'],
    ['Захотілося дочитати?', '«Книжка» вгорі: там усі видання і як їх замовити, зокрема в Україну.']],
  t: ['Значок гучномовця вгорі вмикає й вимикає звук вогню. Кнопка з рисками показує всі іскри списком.'] },
en: { w: 'A night steppe, a fire and two who talk about what matters most: Krishna and Skovoroda, Ukraine’s wandering philosopher. Around them stand sixteen paintings from the book “Nothing to Do but Live.” Behind each one is a spark: a question for you and a piece of their conversation.',
  s: [['Look around.', 'Drag across the screen and the world turns around the fire. Pinch to move closer or farther.'],
    ['Tap a painting.', 'A spark opens. Read the question and take your time: everyone has their own answer.'],
    ['Go from spark to spark.', '“Next spark” takes you on, and the counter below shows how many you’ve opened. There’s one more waiting after the sixteenth.'],
    ['Did one hit home?', 'Tap “Link” and send the spark to someone you’d like to talk about it with.'],
    ['Want to read on?', '“The book” at the top has every edition and how to order it.']],
  t: ['The speaker button at the top turns the sound of the fire on and off. The button with lines shows all the sparks as a list.'] }
},
horo: {
uk: { w: 'Дванадцять знаків зодіаку стоять колом під зорями. Кожен каже, з чого почнеться його 2027-й, словами з книжки «Гороскоп 2027 на кожен день».',
  s: [['Впиши день народження', 'й натисни «Відкрити мій 2027». Побачиш свій знак і дізнаєшся, яким буде твій день народження: вдалим, звичайним чи складним.'],
    ['Увійди в коло.', 'Веди пальцем по екрану, щоб роззирнутися, і торкайся знаків: свого, маминого, чийого захочеш. Сонце з обличчям стоїть там, де воно сьогодні, і щодня посувається до наступного знака.'],
    ['Послухай або надішли.', 'У картці знака «Слухати» читає вголос, а «Надіслати другові» відкриє йому саме цей знак.'],
    ['А решта 364 дні?', 'Вони в книжці: кнопка «Книжка» вгорі. Як купити, розписано крок за кроком.']],
  t: ['Значок гучномовця вгорі вмикає й вимикає звук. Кнопка з рисками показує всі знаки списком.', 'Знаки озвучує штучний голос.'] },
en: { w: 'Twelve zodiac signs stand in a circle under the stars. Each one tells how its 2027 begins, in the words of the book “Daily Horoscope 2027.”',
  s: [['Enter your birthday', 'and tap “Open my 2027.” You’ll see your sign and what kind of day your birthday will be: good, ordinary or tricky.'],
    ['Enter the circle.', 'Drag to look around and tap the signs: yours, your mom’s, anyone’s. The Sun with a face stands where it is today, and every day it moves toward the next sign.'],
    ['Listen or send.', 'On a sign’s card, “Listen” reads aloud, and “Send to a friend” opens that very sign for them.'],
    ['And the other 364 days?', 'They’re in the book: tap “The book” at the top. How to buy it is explained step by step.']],
  t: ['The speaker button at the top turns the sound on and off. The button with lines shows all the signs as a list.', 'The signs are read by an AI voice.'] }
},
shch: {
uk: { w: 'Віконна шибка, а на ній пісок. Коли скло звучить, пісок тікає звідти, де воно тремтить, і лягає там, де тихо. Тому кожна нота має свій малюнок, і «Щедрика» можна побачити.',
  s: [['Подивись.', 'Увімкни звук, натисни «Побачити» і 31 секунду просто дивись.'],
    ['Знайди свою ноту.', 'Натисни «Заспівати», дозволь мікрофон і тягни «а-а-а» на одній висоті, доки не з’явиться «Є! Тримай…». Голос нікуди не надсилається.'],
    ['Не хочеш співати?', 'Обери «Складами» й торкайся складів. Або «Пальцем»: веди по лінії, і скло озветься на свої ноти.'],
    ['Візьми картку для друга.', 'На ній твоя нота й код. Друг наведе на код камеру телефону й знайде свою.'],
    ['Заспівай усю.', '«Увесь „Щедрик“ зі словами» підсвічує склад за складом, а за шибкою тим часом світлішає.'],
    ['Хочеш погратися?', 'Відкрий «Гру» й веди пальцем по шибці: пісок тікає туди, де тихо. З кожним тихим місцем шибка відтає, і за нею проступає картина. На дванадцятому прилетить ластівка зі сторінкою з книжки, а картину можна надіслати як листівку.']],
  t: ['Сторінка тебе не чує? Відкрий її в Chrome або Safari: усередині Facebook чи Instagram мікрофон буває недоступний.', 'Немає звуку на iPhone? Вимкни беззвучний режим.'] },
en: { w: 'A windowpane with sand on it. When the glass rings, the sand runs from the places that tremble and settles where the glass is still. That’s why every note has a picture of its own, and why you can see a song: “Carol of the Bells,” which Ukrainians call Shchedryk.',
  s: [['Watch.', 'Turn the sound on, tap “See it” and just look for 31 seconds.'],
    ['Find your note.', 'Tap “Sing,” allow the microphone and hold “aaah” on one pitch until you see “That’s it!” Your voice isn’t sent anywhere.'],
    ['Rather not sing?', 'Choose “By syllable” and tap the syllables. Or “By finger”: slide along the line, and the glass answers to its own notes.'],
    ['Take a card for a friend.', 'It has your note and a code. Your friend points a phone camera at the code and finds theirs.'],
    ['Sing it all.', '“The whole song, with words” lights up every syllable, and little by little it grows light behind the pane.'],
    ['Want to play?', 'Open “Game” and slide your finger over the pane: the sand runs to where it’s quiet. With every quiet place the glass thaws, and a picture shows through. At the twelfth, a swallow brings a page from a book you pick, and you can send the picture as a card.']],
  t: ['The page can’t hear you? Open it in Chrome or Safari: inside Facebook or Instagram the microphone may be unavailable.', 'No sound on an iPhone? Turn silent mode off.'] }
},
selo: {
uk: { w: 'Картина, у яку можна зайти. Тут минає цілий рік: узимку санчата й вертеп, навесні писанки, на Купала вінки й вогонь, у серпні Чумацький Шлях, восени весілля Свічки. І в кожного свята своя пісня.',
  s: [['Озирнися.', 'Проведи пальцем убік. Посередині забави, ліворуч майдан і майстерні, праворуч ярмарок і ватра. Унизу завжди лише те, що є саме тут.'],
    ['Обери пору року.', 'Слово над забавами каже, яка зараз пора. Торкнися його й обери іншу, і все село зміниться. А можна торкнутися й сонця в небі.'],
    ['Пограй.', 'За кожну забаву дістанеш гостинець, а кнопка «Далі» поведе тебе до наступної забави, до наступного свята й так через увесь рік.'],
    ['Навчися насправді.', 'Найдалі ліворуч — майстерні. Там коваль, гончар чи ткаля і зошити з вишивання, вузлів, писанки й інших справ: спершу пробуєш на екрані, а тоді робиш те саме своїми руками.'],
    ['Підсядь до ватри.', 'Найдалі праворуч горить ватра, вечірнє коло для дорослих: посидіти мовчки, настроїтися вдвох, послухати мотор, написати листа собі.'],
    ['Спустися в криницю.', 'П’ять знахідок, п’ять епох, а на дні жива Трипільська доба.'],
    ['Спитай зорі.', 'Відкрий «Мій 2027» і торкнися свого знака: побачиш, що обіцяє рік і яким буде твій день народження.'],
    ['Зазирни на ярмарок.', 'Він одразу праворуч від дороги. Там книжки, і в кожної двері у свій світ.'],
    ['Поклич друга.', 'На ярмарку торкнися «Привітати», і картина полетить від твого імені.']],
  t: ['Немає звуку на iPhone? Вимкни беззвучний режим.', 'Музика: народні пісні, Микола Леонтович, Микола Лисенко, суспільне надбання. Задум людський; картина, код і звук — ШІ.'] },
en: { w: 'A picture you can walk into, where a whole year goes by: a sled and carols in winter, painted eggs in spring, wreaths and a bonfire on Kupala Night, the Milky Way in August, the Candle’s Wedding in autumn. And every feast has a song of its own.',
  s: [['Look around.', 'Swipe sideways. The games are in the middle, the Maidan and the workshops on the left, the fair and the Vatra on the right. The row at the bottom always shows only what’s right here.'],
    ['Pick a season.', 'The word above the games names the season. Tap it, pick another, and the whole village changes. You can also tap the sun in the sky.'],
    ['Play.', 'Every game ends with a treat. Then the “Next” button takes you to the next game, the next holiday and on through the whole year.'],
    ['Learn the real thing.', 'The workshops are farthest to the left: a smith, a potter or a weaver, and books on embroidery, knots, pysanky and other crafts. You try it on the screen, then do the same with your own hands.'],
    ['Sit down by the fire.', 'The Vatra burns farthest to the right, an evening circle for grown-ups: sit in silence, tune to each other, listen to an engine, write a letter to yourself.'],
    ['Go down the well.', 'Five finds, five ages, and at the bottom the Trypillia age comes alive.'],
    ['Ask the stars.', 'Open “My 2027” and tap your sign: you’ll see what the year has for you and what kind of day your birthday will be.'],
    ['Drop by the fair.', 'It’s just to the right of the road. There are books, and each opens a world of its own.'],
    ['Invite a friend.', 'At the fair, tap “Greet,” and the picture flies off in your name.']],
  t: ['No sound on an iPhone? Turn silent mode off.', 'Music: folk songs, Mykola Leontovych, Mykola Lysenko, public domain. Human-imagined; the picture, the code and the sound by AI.'] }
},
sut: {
uk: { w: 'Тут живе Твір «СУТЬ. Хто настроїв ВСЕ»: десять ночей біля вогню, і в кожної своє питання. Щойно ніч буде готова, її можна буде прочитати просто тут.',
  s: [['Торкнися пластини.', 'Прозвучить нова нота, і пісок збіжиться туди, де пластина мовчить. Так звук креслить візерунки.'],
    ['Відкрий сувій.', 'Кожна смуга внизу — це ніч, і вона завдовжки зі справжню. Торкнися її: там питання, дослід, який можна зробити вдома, і що з цього вже доведено.'],
    ['Шукай світло.', 'Тепле вікно в смузі означає, що цю ніч уже можна читати.'],
    ['Не проґав виходу.', 'Унизу є посилання на сторінку автора в Amazon. Натисни там Follow, і Amazon напише сам.']],
  t: ['Немає звуку на iPhone? Вимкни беззвучний режим.', 'Задум людський; картина, код і звук — ШІ.'] },
en: { w: 'This is the home of “THE ESSENCE. Who Tuned It ALL”: ten nights by the fire, each with a question of its own. As soon as a night is ready, you can read it right here.',
  s: [['Tap the plate.', 'A new note sounds, and the sand runs to where the plate is silent. That’s how sound draws.'],
    ['Open a scroll.', 'Each band below is a night, as long as the real one. Tap it for a question, an experiment you can do at home, and what has been proven so far.'],
    ['Look for a light.', 'A warm window in a band means that night is ready to read.'],
    ['Know when it’s out.', 'There’s a link to the author’s Amazon page below. Tap Follow there, and Amazon will let you know.']],
  t: ['No sound on an iPhone? Turn silent mode off.', 'Human-imagined; the picture, the code and the sound by AI.'] }
},
hurtky: {
uk: { w: 'Це зошити Щедрого села. У кожному одна справжня навичка: спершу пробуєш її на екрані, а потім робиш те саме своїми руками.',
  s: [['Обери зошит.', 'Торкнися обкладинки, а тоді кнопки «Розгорнути зошит». На полиці вгорі стоять зошити до сьогоднішнього свята, а внизу зібрано всі гуртки за порами року.'],
    ['Спробуй.', 'На першій вкладці вправа. Роби те, що написано над малюнком, і зошит поставить оцінку, найвища — 12.'],
    ['Прочитай візерунок.', 'Торкнися будь-якої частини візерунка, знака чи квітки: вона засвітиться й розповість, що означає.'],
    ['Зроби вдома.', 'На другій вкладці написано, що приготувати і що робити крок за кроком. Коли вийде, натисни «Це вже зроблено!», і на обкладинці з’явиться зірка.'],
    ['Покажи другові.', 'Кнопка «Надіслати другові» малює картку з твоєю роботою і кодом. Друг наведе на код камеру телефона, і відкриється той самий зошит.']],
  t: ['Легше вчитися, коли справжня мотузка, голка чи склянка лежить поруч із телефоном.', 'Задум людський; код, малюнки і звук — ШІ.'] },
en: { w: 'These are the exercise books of the Bountiful Village. Each holds one real skill: you try it on the screen, then do the same with your own hands.',
  s: [['Pick a book.', 'Tap a cover, then the “Open the book” button. At the top of the shelf are the books for today’s feast, and below you’ll find all the workshops by season.'],
    ['Try it.', 'The first tab is an exercise. Do what it says above the picture, and the book will give you a mark. The top one is 12.'],
    ['Read the pattern.', 'Tap any part of a pattern, a sign or a flower: it lights up and tells you what it means.'],
    ['Make it at home.', 'The second tab tells you what to get ready and what to do, step by step. When it works, tap “I’ve made it!” and a star will appear on the cover.'],
    ['Show a friend.', 'The “Send to a friend” button draws a card with your work and a code. Your friend points a phone camera at the code, and the same book opens.']],
  t: ['It’s easier to learn with the real rope, needle or glass lying next to your phone.', 'Human-imagined; the code, the pictures and the sound by AI.'] }
},
vor: {
uk: { w: 'Тут розказано, як в Україні колись зазирали наперед: на Катерини, на Андрія, на Святвечір, на Маланку й на Купала. А поруч чотири забавки, у яких відповідають зорі.', s: [['Обери вечір.', 'Першим стоїть той, що настане найраніше.'], ['Прочитай, що тоді робили.', 'Це справжні звичаї, записані етнографами.'], ['Зіграй у забавку.', 'Пес, чоботи, вінок або цибулини приведуть тебе до одного з дванадцяти знаків.']], t: ['Задум людський; код і звук — ШІ.'] },
en: { w: 'This page tells how people in Ukraine once tried to glimpse the future: on St. Catherine’s Day, St. Andrew’s Eve, Christmas Eve, Malanka and Kupala Night. Beside the customs there are four games where the stars answer.', s: [['Choose an evening.', 'The one that comes soonest is first.'], ['Read what people did.', 'These are real customs written down by ethnographers.'], ['Play the game.', 'A dog, some boots, a wreath or twelve onions will lead you to one of the twelve signs.']], t: ['Human-imagined; the code and the sound by AI.'] }
},
ves: {
uk: { w: 'Це весільний коровай на всю Україну. У кожному з восьми шматків свій край, свій звичай і своя коротка забава.', s: [['Торкнися шматка.', 'Прочитаєш, що робили на весіллі в тому краю, і одразу спробуєш.'], ['Збери весь коровай.', 'Пройдений шматок прикрашається барвінком. Коли їх стане вісім, коровай можна поділити між дітьми.'], ['Подаруй листівку.', 'Впиши імена молодят і збережи картинку. Імена нікуди не йдуть із телефона.']], t: ['Звичаї записали етнографи, а ігри наша вигадка.', 'Задум людський; код, малюнки і звук — ШІ.'] },
en: { w: 'This is a wedding bread for all of Ukraine. Each of its eight slices holds one region, one custom and one short game.', s: [['Tap a slice.', 'You’ll read what people did at a wedding in that region, and then try it yourself.'], ['Collect the whole korovai.', 'A finished slice is decorated with periwinkle. When there are eight, you can share the bread among the children.'], ['Give a card.', 'Enter the couple’s names and save the picture. The names never leave your phone.']], t: ['The customs were written down by ethnographers; the games are our own.', 'Human-imagined; the code, the pictures and the sound by AI.'] }
},
krym: {
uk: { w: 'Це двір кримських татар, корінного народу України. Тут їхні свята стоять поруч із нашими, вариться кава й росте орьнек.', s: [['Подивися на два кола.', 'Зовні наші свята, усередині кримськотатарські. Торкнися свята, і побачиш, з яким воно перегукується.'], ['Звари каву.', 'Мелена кава, холодна вода, гарячий пісок. Знімай, коли піна підніметься над краєм.'], ['Склади свою родину.', 'Кожна квітка в орьнеку означає людину. Познач, хто у вас є, і збережи візерунок.']], t: ['Задум людський; код, малюнки і звук — ШІ.'] },
en: { w: 'This is a courtyard of the Crimean Tatars, an Indigenous people of Ukraine. Here their feasts stand beside ours, coffee is brewing and ornek is growing.', s: [['Look at the two rings.', 'Ukrainian feasts are on the outside, Crimean Tatar feasts on the inside. Tap one to see which feast answers it.'], ['Brew the coffee.', 'Ground coffee, cold water, hot sand. Take it off when the foam rises above the rim.'], ['Put your family together.', 'Each flower in ornek stands for a person. Mark who’s in your family and save the pattern.']], t: ['Human-imagined; the code, the pictures and the sound by AI.'] }
},
akord: {
uk: { w: 'Це гра для двох на одному телефоні: для пари, для друзів, для мами й доньки. Два дні народження дають акорд, а настроюєте його ви самі.',
  s: [['Впишіть два дні народження.', 'Імена можна не писати. Дати нікуди не йдуть із телефона.'],
    ['Послухайте.', 'Кути між Сонцем і планетами стають співзвуччями. Торкніться рядка, і почуєте його окремо.'],
    ['Настройтеся разом.', 'Покладіть телефон між собою. Кожен веде пальцем по своїй половині, доки звук не вирівняється, а візерунок не завмре.'],
    ['Збережіть картинку.', 'Візерунок складається з ваших дат і ваших співзвуч.']],
  t: ['Задум людський; код і звук — ШІ.'] },
en: { w: 'This is a game for two people on one phone: a couple, friends, a mother and her daughter. Two birthdays give you a chord, and you tune it yourselves.',
  s: [['Enter two birthdays.', 'Names are optional. The dates never leave your phone.'],
    ['Listen.', 'The angles between the Sun and the planets become musical intervals. Tap a line to hear it on its own.'],
    ['Tune together.', 'Put the phone between you. Each of you slides a finger on your own half until the sound goes smooth and the pattern stands still.'],
    ['Save the picture.', 'The pattern is made of your dates and your intervals.']],
  t: ['Human-imagined; the code and the sound by AI.'] }
},
pravyla: {
uk: { w: 'Тут коротко сказано, що в Щедрому селі гра, на що зважати вдома і що село знає про тебе.', s: [['Прочитай сторінку згори донизу.', 'На це піде хвилина.'], ['Щось не так?', 'Останній розділ каже, куди про це написати.']], t: [] },
en: { w: 'This page says in short what’s a game in the Bountiful Village, what to mind at home and what the village knows about you.', s: [['Read the page from top to bottom.', 'It takes a minute.'], ['Something wrong?', 'The last section says where to write about it.']], t: [] }
},
doshka: {
uk: { w: 'Це дошка, на якій люди продають, купують, пропонують поміч і просять про неї. Кожен папірець приколюють своїм знаком зодіаку.', s: [['Прочитай, що висить.', 'Угорі чотири оголошення господаря, а нижче три розділи. Нагальне й важливе висить першим.'], ['Відгукнися.', 'Торкнися папірця, а тоді «Відгукнутися». Твої слова й контакт побачить лише той, хто його приколов.'], ['Приколи своє.', 'Торкнися «Приколоти своє» і розкажи, що в тебе. Господар прочитає й приколе, а сторінка дасть номер, за яким ти побачиш відгуки.']], t: ['Домовилися? Відкрий «Моє оголошення» і торкнися «Збулося!». На дошці видно, скільки оголошень уже збулося.'] },
en: { w: 'This is a board where people sell, buy, offer a hand and ask for one. Every note is pinned with its owner’s zodiac sign.', s: [['Read what’s up.', 'The host’s four notices hang at the top, and three sections follow. Urgent and important ones come first.'], ['Reply.', 'Touch a note, then “Reply”. Only the person who pinned it will see your words and contact.'], ['Pin your own.', 'Touch “Pin your own” and say what you have. The host reads it and pins it up, and the page gives you a number that opens the replies.']], t: ['Made a deal? Open “My notice” and touch “It came true!”. The board shows how many notices have come true.'] }
},
skrynka: {
uk: { w: 'Це скринька, у яку кладуть листи до господаря села. Пошти питати не треба: відповідь прийде на цю саму сторінку.', s: [['Напиши листа.', 'Вибери, про що він, напиши кілька речень і торкнися «Далі».'], ['Покажи, що пише людина.', 'На малюнку стоять гуси, жаби, коти й глечики. Торкнися всіх, кого назвала сторінка, а тоді «Надіслати».'], ['Збережи номер.', 'Сторінка дасть номер із десяти літер і цифр. За ним прочитаєш відповідь у вкладці «Прочитати відповідь».']], t: ['Не видно малюнка? Торкнися «Не бачу малюнка», і сторінка попросить додати два числа.'] },
en: { w: 'This is the box for letters to the host of the village. There’s no need to ask for an email: the answer comes to this very page.', s: [['Write a letter.', 'Choose what it’s about, write a few sentences and tap “Next.”'], ['Show that a person is writing.', 'There are geese, frogs, cats and jugs in the picture. Tap all the ones the page names, then “Send.”'], ['Keep the number.', 'The page gives you a number of ten letters and digits. With it you’ll read the answer in the tab “Read an answer.”']], t: ['Can’t see the picture? Tap “I can’t see the picture,” and the page will ask you to add two numbers.'] }
}
};
/* на комп'ютері замість пальців — мишка */
var MOUSE = { uk: [['Веди пальцем по екрану', 'Тягни мишкою'], ['веди пальцем по шибці', 'веди мишкою по шибці'], ['Двома пальцями', 'Коліщатком'], ['Веди пальцем ліворуч', 'Веди мишкою ліворуч'], ['восьми дотиків', 'восьми клацань']], en: [['Drag across the screen', 'Drag with the mouse'], ['slide your finger over the pane', 'move the mouse over the pane'], ['Drag to look', 'Drag with the mouse to look'], ['Pinch to move', 'Scroll to move'], ['Slide your finger left', 'Move the mouse left'], ['eight taps', 'eight clicks']] };
function hand(x, l) { return touch ? x : MOUSE[l].reduce(function (t, m) { return t.replace(m[0], m[1]); }, x); }
/* перша підказка: роззирнись → торкнись → нагадати про «i» */
var COACH = {
uk: { drag: ['Веди пальцем по екрану, щоб роззирнутися', 'Потягни мишкою, щоб роззирнутися'], tap: { horo: ['А тепер торкнися знака', 'А тепер натисни на знак'], x: ['А тепер торкнися картини', 'А тепер натисни на картину'] }, end: 'Так відкривається кожна. Забудеш, що робити, — натисни «i» вгорі.', endHoro: 'Так відкривається кожен. Забудеш, що робити, — натисни «i» вгорі.' },
en: { drag: ['Drag across the screen to look around', 'Drag with the mouse to look around'], tap: { horo: ['Now tap a sign', 'Now click a sign'], x: ['Now tap a painting', 'Now click a painting'] }, end: 'Every one of them opens like this. If you forget what to do, tap “i” at the top.', endHoro: 'Every sign opens like this. If you forget what to do, tap “i” at the top.' }
};

/* ---------- вигляд: кольори й шрифти кожен світ дає свої ---------- */
var I_INFO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6.6" r="1.5" class="f"/><path d="M12 11v7"/></svg>',
  I_RING = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.6"/><circle cx="12" cy="7.8" r="1.25" class="f"/><path d="M12 11.300v5.400"/></svg>',
  I_WORLD = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6"/><path d="M8.1 14.6c-3.4 2-5.6 3.8-5 4.7.8 1.2 6-1 11.500-4.700s9.200-7.700 8.400-8.900c-.6-.9-3.200-.2-6.600 1.500"/></svg>',
  I_KAM = '<svg class="kmf" viewBox="0 0 64 64" aria-hidden="true"><g class="km-v"><path d="M24 5v15a8 8 0 0 0 16 0V5" fill="none" stroke="#1b2a3c" stroke-width="8.500" stroke-linecap="round"/><path d="M24 5v15a8 8 0 0 0 16 0V5" fill="none" stroke="#dfe7ee" stroke-width="5" stroke-linecap="round"/></g><path d="M32 28v10" stroke="#1b2a3c" stroke-width="8"/><path d="M32 28v10" stroke="#c3ced8" stroke-width="4.500"/><rect x="10" y="37" width="44" height="23" rx="5" fill="#b9762f" stroke="#1b2a3c" stroke-width="2"/><path d="M13 41.500h38" stroke="#8c1d28" stroke-width="3" stroke-dasharray="3 2.500"/><circle cx="24" cy="51" r="4.600" fill="#1b2a3c"/><circle cx="40" cy="51" r="4.600" fill="#1b2a3c"/><circle cx="25" cy="50" r="1.900" fill="#ffe09a"/><circle cx="41" cy="50" r="1.900" fill="#ffe09a"/></svg>',
  I_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var CSS = [
'.sv,.sv-btns,.sv-irow,.sv-coach{--a:var(--gold);--on1:var(--on-gold);--in:var(--ink);--mu:var(--ink-dim);--ln:var(--line);--fd:var(--display);--fr:var(--serif);--fu:var(--ui);--bg:#0c0b18;--gl:rgba(12,10,22,.58)}',
'.sv-vohon{--a:var(--flame);--on1:#2a1606;--fd:var(--hand);--bg:#0a0c17;--gl:rgba(9,11,22,.62)}',
'.sv-shch{--a:var(--sand);--on1:#241604;--mu:var(--dim);--ln:#53578f;--fr:var(--read);--bg:#16173f;--gl:rgba(200,210,255,.06)}',
/* кнопки */
'.sv-btns{display:flex;gap:8px;pointer-events:auto;flex:none}',
'.sv-b{height:42px;border-radius:21px;border:1px solid var(--ln);background:var(--gl);color:var(--in);font:700 14px/1 var(--fu);display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0 14px 0 10px;cursor:pointer;white-space:nowrap;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
'.sv-b.i{width:42px;padding:0}',
'.sv-b svg,.sv-x svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.sv-b svg .f{fill:currentColor;stroke:none}',
'.sv-b.i svg{stroke-width:2.2;color:var(--a)}',
'.sv-b.i .kmf{width:34px;height:34px;stroke:none;fill:none;margin-top:-2px}.kmf{stroke:none}',
'.sv-b:active{background:var(--ln)}',
'.hud .sv-btns{order:1}.hud .btns{order:2}',
'@media(max-width:999px){.hud{flex-wrap:wrap;row-gap:8px!important}.hud .sv-btns{order:3;flex-basis:100%;justify-content:flex-end}body:has(#intro:not([hidden])) .hud .sv-btns{display:none}}',
'@media(max-width:560px){.hud .sv-b{height:38px}.hud .sv-b.i{width:38px}}',
'@media(max-width:365px){.bar .sv-btns{gap:5px}.bar .sv-b[data-sv=worlds]{width:42px;padding:0}.bar .sv-b[data-sv=worlds] span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}',
'.sv-irow{display:flex;flex-wrap:wrap;gap:8px}.sv-irow .btn{gap:7px}.sv-irow svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;flex:none;margin-left:-3px}.sv-irow svg .f{fill:currentColor;stroke:none}',
'@media(max-width:560px){.sv-irow{gap:6px}.sv-irow .btn{padding:0 11px;font-size:13.5px;gap:5px}.sv-irow svg{width:17px;height:17px}}@media(max-width:380px){.sv-irow{gap:5px}.sv-irow .btn{padding:0 9px;font-size:13px}}',
'body:has(#intro:not([hidden])) .foot{visibility:hidden}',
/* вікно */
'.sv{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--bg);color:var(--in);font:400 16px/1.5 var(--fr);overflow:auto;overscroll-behavior:contain;-webkit-text-size-adjust:100%}',
'.sv::backdrop{background:rgba(3,4,12,.74)}',
'.sv *{box-sizing:border-box}',
'.sv-in{padding:calc(env(safe-area-inset-top,0px) + 14px) max(18px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 24px) max(18px,env(safe-area-inset-left,0px));max-width:680px;margin:0 auto}',
'.sv.wide .sv-in{max-width:1060px}',
'.sv-top{display:flex;align-items:flex-start;gap:12px;justify-content:space-between}',
'.sv h2{margin:6px 0 0;font:600 clamp(27px,7.4vw,36px)/1.1 var(--fd);color:var(--a);outline:0;text-wrap:balance;text-shadow:none}.sv-vohon h2{font-weight:400}',
'.sv-x{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--ln);background:none;color:var(--in);display:grid;place-items:center;cursor:pointer}',
'.sv p{margin:12px 0 0;max-width:38em}.sv .sv-s{color:var(--mu);font:600 14px/1.45 var(--fu);margin-top:6px}',
'.sv-st{list-style:none;margin:20px 0 0;padding:0;display:grid;gap:14px;counter-reset:k}',
'.sv-st li{position:relative;padding-left:44px;min-height:30px;counter-increment:k}',
'.sv-st li::before{content:counter(k);position:absolute;left:0;top:-1px;width:30px;height:30px;border-radius:50%;border:1.5px solid var(--a);color:var(--a);font:700 14px/27px var(--fu);text-align:center}',
'.sv-st b{font:700 16px/1.4 var(--fu);color:var(--in)}',
'.sv-t{margin:20px 0 0;padding:14px 0 0;border-top:1px solid var(--ln);display:grid;gap:8px;font:500 14px/1.5 var(--fu);color:var(--mu)}.sv-t p{margin:0;max-width:none}',
'.sv-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}',
'.sv-go,.sv-al{min-height:48px;border-radius:24px;padding:0 22px;font:700 15px/1.2 var(--fu);cursor:pointer;border:1px solid var(--ln);background:none;color:var(--in);display:inline-flex;align-items:center;justify-content:center;text-decoration:none;text-align:center}',
'.sv-go{background:var(--a);border-color:var(--a);color:var(--on1)}',
'.sv :focus-visible,.sv-btns :focus-visible{outline:2px solid var(--a);outline-offset:3px}.sv h2:focus-visible{outline:0}',
/* світи — скляні кулі: у кожній свій світ */
'.sv-worlds{background:linear-gradient(rgba(6,8,24,.90),rgba(6,8,24,.70) 30%,rgba(6,8,24,.78) 70%,rgba(6,8,24,.94)),url(' + OWN + 'zala.webp) 50% 100%/cover,#070a1c}',
'.sv-ws{display:grid;gap:clamp(6px,1.6vh,16px);margin-top:clamp(12px,2.2vh,22px)}',
'.sv-w{display:grid;grid-template-columns:clamp(86px,13.4vh,150px) 1fr;grid-template-rows:1fr auto auto auto 1fr;column-gap:18px;align-items:center;color:#fff;text-decoration:none;border-radius:70px 22px 22px 70px}',
'.sv-w img{grid-row:1/-1;width:100%;height:auto;aspect-ratio:1;object-fit:cover;display:block;border-radius:50%;transition:transform .35s}',
'.sv-w b{grid-column:2;grid-row:2;font:600 clamp(22px,6vw,28px)/1.08 var(--fd);color:var(--a);text-wrap:balance}.sv-vohon .sv-w b{font-weight:400}',
'.sv-w span{grid-column:2;grid-row:3;font:400 15px/1.38 var(--fr);margin-top:4px;text-shadow:0 1px 6px #05060e}',
'.sv-w i{grid-column:2;grid-row:4;justify-self:start;margin-top:6px;font:700 12px/1.2 var(--fu);color:var(--a)}',
'.sv-w.me img{filter:saturate(.6) brightness(.72);box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--a)}.sv-w.me b,.sv-w.me span{opacity:.78}',
'a.sv-w:hover img{transform:scale(1.05)}a.sv-w:hover b{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em}',
'@media(min-width:620px){.sv-ws{grid-template-columns:1fr 1fr;gap:26px 30px}}',
'@media(min-width:900px){.sv-ws{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 26px}.sv-w{grid-template-columns:116px 1fr}.sv-w b{font-size:23px}}',
'@media(min-width:900px) and (min-height:780px){.sv-ws{gap:26px 18px;margin-top:24px}.sv-w{grid-template-columns:1fr;grid-template-rows:none;justify-items:center;align-content:start;text-align:center;border-radius:22px}.sv-w img{grid-row:auto;width:min(100%,166px)}.sv-w b,.sv-w span,.sv-w i{grid-column:1;grid-row:auto}.sv-w b{margin-top:12px;font-size:24px}.sv-w i{justify-self:center}}',
'@media(max-height:500px){.sv-w{grid-template-columns:96px 1fr}.sv-w span{font-size:14px}}',
'@media(min-width:760px) and (min-height:600px){.sv{margin:auto;width:min(92vw,720px);height:fit-content;max-height:90vh;border:1px solid var(--ln);border-radius:22px}.sv.wide{width:min(94vw,1100px)}.sv-in{padding:22px 30px 30px}.sv{font-size:17px}}',
/* двері: зала зі скляною кулею, у кулі — обраний світ; летимо всередину, а сторінка тим часом вантажиться. Куля на картині: центр 47,95 % × 33,98 %, півосі 25,5 % × 17,8 % */
'.sv-door{position:fixed;inset:0;z-index:5;overflow:hidden;background:#05060e;opacity:0;transition:opacity .28s}.sv-door.on{opacity:1}',
'.sv-hall{position:absolute;left:50%;width:max(100vw,66.67vh);aspect-ratio:2/3;margin-left:calc(max(100vw,66.67vh)*-.4795);top:min(0px,calc(42vh - max(100vw,66.67vh)*.5097));transform-origin:47.95% 33.98%;transform:scale(1)}',
'.sv-door.on .sv-hall{transform:scale(4.4);transition:transform 1.7s cubic-bezier(.55,.02,.75,.55)}',
'@media(orientation:landscape){.sv-door.on .sv-hall{transform:scale(2.7)}}',
'.sv-hall>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
'.sv-hall>.o{inset:auto;left:22.4%;top:16.1%;width:51.1%;height:35.75%;object-fit:fill}',
'.sv-door::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(5,6,14,.94),rgba(5,6,14,.5) 26%,rgba(5,6,14,0) 52%)}',
'.sv-door p{position:absolute;z-index:1;left:24px;right:24px;bottom:13%;margin:0 auto;max-width:none;text-align:center;font:600 clamp(32px,9vw,54px)/1.08 var(--fd);color:var(--a);text-wrap:balance;text-shadow:0 2px 18px #05060e}.sv-vohon .sv-door p{font-weight:400}',
'.sv-door small{display:block;margin-top:12px;font:600 15px/1.4 var(--fu);color:#fff}',
/* перша підказка */
'.sv-coach{box-sizing:border-box;position:fixed;left:50%;transform:translateX(-50%);z-index:6;width:max-content;max-width:min(90vw,480px);display:flex;align-items:center;gap:14px;padding:13px 20px 13px 16px;border-radius:26px;border:1px solid var(--a);background:rgba(8,8,18,.9);color:var(--in);font:600 16px/1.35 var(--fu);pointer-events:none;opacity:0;transition:opacity .35s;box-shadow:0 10px 40px rgba(0,0,0,.45)}',
'.sv-coach span{text-wrap:balance}.sv-coach.on{opacity:1}.sv-coach[hidden]{display:none!important}',
'.sv-coach s{position:relative;flex:none;width:46px;height:22px;text-decoration:none}.sv-coach s::before{content:"";position:absolute;left:4px;right:4px;top:10px;height:2px;border-radius:1px;background:var(--ln)}',
'.sv-coach s::after{content:"";position:absolute;left:0;top:3px;width:16px;height:16px;border-radius:50%;background:var(--a);animation:sv-drag 1.9s ease-in-out infinite alternate}',
'.sv-coach.tap s{width:26px;height:26px}.sv-coach.tap s::before{left:0;right:0;top:0;height:26px;border-radius:50%;background:none;border:2px solid var(--a);animation:sv-tap 1.5s ease-out infinite}.sv-coach.tap s::after{left:8px;top:8px;width:10px;height:10px;animation:none}',
'.sv-coach.end s{display:none}.sv-coach.end{padding-left:20px;text-align:center}',
'@keyframes sv-drag{to{transform:translateX(30px)}}@keyframes sv-tap{from{transform:scale(.4);opacity:1}to{transform:scale(1.25);opacity:0}}',
'body.sv-c .hint{display:none}',
  /* на телефоні перша підказка стоїть у небі, під значками, а не на вогнищі */
  '@media(max-width:759px) and (min-height:501px){.sv-coach{top:calc(env(safe-area-inset-top,0px) + 112px)!important;bottom:auto!important}}',
/* «Як купити» */
'.sv-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.sv-tabs button{border:1px solid var(--ln);background:none;color:var(--in);border-radius:20px;padding:10px 14px;font:700 14px/1.2 var(--fu);cursor:pointer}.sv-tabs [aria-selected=true]{background:var(--a);color:var(--on1);border-color:var(--a)}',
'.sv details{border:1px solid var(--ln);border-radius:14px;margin-top:12px}.sv summary{cursor:pointer;padding:14px 16px;font:700 16px/1.3 var(--fu);list-style:none;display:flex;justify-content:space-between;gap:10px}.sv summary::-webkit-details-marker{display:none}.sv summary::after{content:"+";color:var(--a);font-size:20px;line-height:1}.sv [open]>summary::after{content:"–"}',
'.sv details ol{margin:0;padding:0 18px 16px 38px;display:grid;gap:10px}.sv details b,.sv-g b{font:700 .95em var(--fu)}',
'@media(prefers-reduced-motion:reduce){.sv *,.sv-coach,.sv-coach *{animation:none!important;transition:none!important}.sv-coach s::after{left:15px}}'
].join('\n');
var st = el('style'); st.textContent = CSS; document.head.append(st);

/* ---------- кнопки ---------- */
function put(b, key) { b.setAttribute('data-svt', key); }
function button(kind, cls, key, icon, words) {
  var b = el('button', cls, icon + (words ? '<span data-svt="' + key + '"></span>' : '')); b.type = 'button'; b.setAttribute('data-sv', kind);
  if (!words) b.setAttribute('data-sva', key); return b;
}
function label() {
  var t = UI[L()];
  document.querySelectorAll('[data-svt]').forEach(function (e) { e.textContent = t[e.getAttribute('data-svt')]; });
  document.querySelectorAll('[data-sva]').forEach(function (e) { e.setAttribute('aria-label', t[e.getAttribute('data-sva')]); });
}
function buttons() {
  var hud = document.querySelector('.hud'), bar = document.querySelector('.bar'), box = el('div', 'sv-btns sv-' + HERE);
  box.append(button('kam', 'sv-b i', 'kam', I_KAM), button('info', 'sv-b i', 'info', I_INFO), button('worlds', 'sv-b', 'worlds', I_WORLD, true));
  box.addEventListener('keydown', function (e) { e.stopPropagation(); });
  if (hud) hud.insertBefore(box, hud.querySelector('.btns')); else if (bar) bar.insertBefore(box, bar.querySelector('.lang'));
  var rows = document.querySelectorAll('#intro .row'), last = rows[rows.length - 1], how = $('enterHow');
  if (last) {
    var r = el('div', 'sv-irow'); r.append(button('info', 'btn small', 'infoS', I_RING, true), button('worlds', 'btn small', 'worlds', I_WORLD, true));
    if (how) { how.classList.add('small'); r.prepend(how); }
    last.after(r);
  }
}

/* ---------- вікно ---------- */
var box = null, view = '', opener = null;
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function make() {
  box = el('dialog', 'sv sv-' + HERE); document.body.append(box);
  box.addEventListener('close', function () { root.style.overflow = ''; view = ''; if (opener && opener.focus) opener.focus({ preventScroll: true }); });
  box.addEventListener('click', function (e) {
    if (e.target === box) { var r = box.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close(); return; }
    var b = e.target.closest('[data-do]'); if (b) { act(b.getAttribute('data-do')); return; }
    var a = e.target.closest('a.sv-w'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) { e.preventDefault(); leave(a); }
  });
}
function focus(q) { var e = box.querySelector(q); if (e) e.focus({ preventScroll: true }); }
function act(what) {
  if (what === 'close') box.close(); else if (what === 'worlds') show('worlds'); else if (what === 'kam') { box.close(); kam(function (k) { k.open(); }); }
  else if (what.indexOf('tab-') === 0) { gTab = what.slice(4); draw(); focus('[aria-selected=true]'); }
  else if (what.indexOf('gl-') === 0) { gLang = what.slice(3); draw(); box.scrollTop = 0; focus('h2'); }
}
function top(title, sub) {
  return '<div class="sv-top"><h2 tabindex="-1" autofocus>' + esc(title) + '</h2><button type="button" class="sv-x" data-do="close" aria-label="' + UI[L()].close + '">' + I_X + '</button></div>' + (sub ? '<p class="sv-s">' + esc(sub) + '</p>' : '');
}
function draw() {
  var l = L(), t = UI[l], h = '';
  if (view === 'info') {
    var i = INFO[HERE][l];
    h = top(t.info) + '<p>' + esc(i.w) + '</p><ol class="sv-st">' + i.s.map(function (s) { return '<li><b>' + esc(s[0]) + '</b> ' + esc(hand(s[1], l)) + (s[2] && SEASON ? ' ' + esc(s[2]) : '') + '</li>'; }).join('') + '</ol><div class="sv-t">' + i.t.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') +
      '</div><div class="sv-row"><button type="button" class="sv-go" data-do="close">' + t.ok + '</button><button type="button" class="sv-al" data-do="worlds">' + t.other + '</button><button type="button" class="sv-al" data-do="kam">' + t.kam + '</button></div>';
  } else if (view === 'worlds') {
    h = top(t.worldsH, t.worldsP) + '<div class="sv-ws">' + WORLDS.map(function (w) {
      var me = w.id === HERE, chip = me ? t.here : w.season && Date.now() < Date.parse(w.till) ? w.season[l] : '';
      var inner = '<img src="' + OWN + (w.orb || w.pic) + '" width="480" height="480" alt=""><b>' + esc(w[l].n) + '</b><span>' + esc(w[l].d) + '</span>' + (chip ? '<i>' + esc(chip) + '</i>' : '');
      return me ? '<div class="sv-w me" aria-current="page">' + inner + '</div>' : '<a class="sv-w" data-w="' + w.id + '" href="' + url(w, l) + '">' + inner + '</a>';
    }).join('') + '</div>' + (HERE === 'vohon' ? '<div class="sv-row"><a class="sv-al" href="' + url(WORLDS[1], l === 'uk' ? 'en' : 'uk') + '" lang="' + (l === 'uk' ? 'en' : 'uk') + '">' + t.alt + '</a></div>' : '');
  } else if (view === 'how') h = guide();
  box.innerHTML = '<div class="sv-in">' + h + '</div>'; box.classList.toggle('wide', view === 'worlds'); box.classList.toggle('sv-worlds', view === 'worlds');
}
function show(v) {
  if (!box) make(); view = v; draw(); box.scrollTop = 0; coachHide();
  if (!box.open) { opener = document.activeElement; root.style.overflow = 'hidden'; if (box.showModal) box.showModal(); else box.setAttribute('open', ''); try { document.dispatchEvent(new CustomEvent('svity:open')); } catch (e) {} }
  else focus('h2');
  track((v === 'info' ? 'i-' : v === 'worlds' ? 'svity-' : 'how-') + HERE + '-' + L());
}
/* перехід: летимо в кулю обраного світу, а сторінка тим часом вантажиться */
function leave(a) {
  var id = a.getAttribute('data-w'), w = WORLDS.filter(function (x) { return x.id === id; })[0], l = L(), d = el('div', 'sv-door');
  d.innerHTML = '<div class="sv-hall"><img src="' + OWN + 'zala.webp" alt=""><img class="o" src="' + OWN + (w.orb || w.pic) + '" alt=""></div><p role="status">' + esc(w[l].n) + '<small>' + UI[l].open + '</small></p>'; box.append(d);
  track('go-' + id + '-' + HERE); void d.offsetWidth; d.classList.add('on');
  setTimeout(function () { location.href = a.href; }, 300);
}
/* сторінка сама просить перейти: новорічне вікно в «Трьох дорогах» */
document.addEventListener('svity:go', function (e) { show('worlds'); var a = box.querySelector('[data-w="' + e.detail + '"]'); if (a) leave(a); });
/* поки вікно відкрите, клавіші належать йому, а не світові під ним */
window.addEventListener('keydown', function (e) { if (box && box.open) e.stopImmediatePropagation(); }, true);
window.addEventListener('pageshow', function (e) { if (e.persisted && box) { box.querySelectorAll('.sv-door').forEach(function (d) { d.remove(); }); if (box.open) box.close(); } });

/* ---------- Ші-Камертон: помічник усіх світів. Його файл вантажиться аж тоді, коли його покличуть ---------- */
var kamS = null;
function kam(f) {
  if (window.KAMERTON) { if (f) f(window.KAMERTON); return; }
  if (!kamS) { kamS = el('script'); kamS.src = OWN + 'kam.js'; kamS.onerror = function () { kamS.remove(); kamS = null; }; document.head.append(kamS); }
  if (f) kamS.addEventListener('load', function () { if (window.KAMERTON) f(window.KAMERTON); });
}

/* ---------- «Як купити» (спільний текст із «Трьох доріг») ---------- */
var gTab = '', gLang = '';
function guide() {
  var g = window.GUIDE[gLang], ids = g.tabs.map(function (x) { return x.id; }); if (ids.indexOf(gTab) < 0) gTab = ids[0];
  var s = g[gTab], other = gLang === 'uk' ? ['en', 'In English'] : ['uk', 'Українською'];
  return top(g.title) + '<div class="sv-g"><p>' + g.lead + '</p><div class="sv-tabs" role="tablist">' + g.tabs.map(function (x) { return '<button type="button" role="tab" data-do="tab-' + x.id + '" aria-selected="' + (x.id === gTab) + '">' + x.label + '</button>'; }).join('') + '</div>' +
    (s.intro || []).map(function (p) { return '<p>' + p + '</p>'; }).join('') +
    (s.parts || []).map(function (p, k) { return '<details' + (k ? '' : ' open') + '><summary>' + p.title + '</summary><ol>' + p.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></details>'; }).join('') +
    (s.notes || []).map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><div class="sv-row"><button type="button" class="sv-go" data-do="close">' + UI[L()].ok + '</button><button type="button" class="sv-al" lang="' + other[0] + '" data-do="gl-' + other[0] + '">' + other[1] + '</button></div>';
}
function openGuide() {
  gLang = L(); gTab = gLang === 'uk' && HERE === 'vohon' ? 'ua' : '';
  if (window.GUIDE) { show('how'); return; }
  var s = el('script'); s.src = OWN + 'kupyty.js'; s.onload = function () { show('how'); }; s.onerror = function () { location.href = SITE + INDEX + '#' + L() + '-how'; }; document.head.append(s);
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-sv]'); if (!b) return; var k = b.getAttribute('data-sv'); e.preventDefault(); if (k === 'how') openGuide(); else if (k === 'kam') kam(function (K) { K.open(); }); else show(k);
});

/* ---------- перша підказка в 3D-світі ---------- */
var co = null, step = 0;
function coachHide() { if (co) { co.classList.remove('on'); document.body.classList.remove('sv-c'); } }
function coach() {
  var intro = $('intro'), card = $('card'), scene = $('scene'); if (!intro || !card || !scene || read('sv-coach-' + HERE)) return;
  function tried() { var n = $('countN'); return !n || n.textContent !== '0'; }        // чи відкрито вже хоч одну картину
  if ($('countN') && tried()) return;
  var layers = ['card', 'list', 'book', 'guide'].map($).filter(Boolean), down = null, moved = 0, timer = 0, end = false;
  function free() { return intro.hidden && layers.every(function (x) { return x.hidden; }) && !(box && box.open); }
  function say(text, cls) {
    if (!co) { co = el('div', 'sv-coach sv-' + HERE); co.setAttribute('role', 'status'); document.body.append(co); }
    var f = document.querySelector('.foot'); co.style.bottom = (f ? f.offsetHeight : 60) + 12 + 'px'; co.className = 'sv-coach sv-' + HERE + ' ' + cls; co.innerHTML = '<s aria-hidden="true"></s><span>' + esc(text) + '</span>';
    void co.offsetWidth; co.classList.add('on'); document.body.classList.add('sv-c');
  }
  function next() {
    clearTimeout(timer);
    if (end) return;
    if (!free()) { coachHide(); return; }
    var t = COACH[L()], k = touch ? 0 : 1;
    if (step === 0) step = 1;
    if (step === 1) say(t.drag[k], '');
    else if (step === 2) say((t.tap[HERE] || t.tap.x)[k], 'tap');
    else { say(HERE === 'horo' ? t.endHoro : t.end, 'end'); end = true; keep('sv-coach-' + HERE, '1'); track('coach-' + HERE); timer = setTimeout(coachHide, 7000); }
  }
  function later() { clearTimeout(timer); timer = setTimeout(next, 700); }
  if (scene.width === 300 && scene.height === 150) return;             // без 3D світ відкривається списком, там підказка не потрібна
  scene.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY]; moved = 0; });
  scene.addEventListener('pointermove', function (e) { if (!down || step !== 1) return; moved += Math.abs(e.clientX - down[0]) + Math.abs(e.clientY - down[1]); down = [e.clientX, e.clientY]; if (moved > 60) { step = 2; coachHide(); later(); } });
  ['pointerup', 'pointercancel'].forEach(function (k) { scene.addEventListener(k, function () { down = null; }); });
  var mo = new MutationObserver(function () { if (end) { if (!free()) coachHide(); return; } if (!card.hidden) step = tried() ? 3 : 2; if (free()) later(); else { clearTimeout(timer); coachHide(); } });
  [intro].concat(layers).forEach(function (x) { mo.observe(x, { attributes: true, attributeFilter: ['hidden'] }); });
}
function whenReady(f) {                                                 // світ готовий, коли сховався екран завантаження
  var l = $('loader'); if (!l || l.hidden) { f(); return; }
  var mo = new MutationObserver(function () { if (l.hidden) { mo.disconnect(); f(); } }); mo.observe(l, { attributes: true, attributeFilter: ['hidden'] });
}

buttons(); label(); whenReady(coach);
new MutationObserver(function () { label(); if (box && box.open) draw(); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
window.SVITY = { show: show, how: openGuide, worlds: WORLDS, kam: kam, here: HERE, name: function () { return (WORLDS.filter(function (w) { return w.id === HERE; })[0] || ({ ves: { uk: { n: 'Весілля' }, en: { n: 'The Wedding' } }, krym: { uk: { n: 'Кримський двір' }, en: { n: 'The Crimean Courtyard' } }, vor: { uk: { n: 'Як колись ворожили' }, en: { n: 'How They Told Fortunes' } }, akord: { uk: { n: 'Акорд двох' }, en: { n: 'A Chord for Two' } }, pravyla: { uk: { n: 'Правила й застереження' }, en: { n: 'Rules and Good to Know' } }, skrynka: { uk: { n: 'Скринька для листів' }, en: { n: 'The Letterbox' } }, doshka: { uk: { n: 'Дошка оголошень' }, en: { n: 'The Notice Board' } } })[HERE] || { uk: { n: 'Гуртки Щедрого села' }, en: { n: 'Workshops in the Bountiful Village' } })[L()].n; }, info: function () { var l = L(), i = INFO[HERE][l]; return { w: i.w, s: i.s.map(function (x) { return [x[0], hand(x[1], l)]; }) }; } };
})();
