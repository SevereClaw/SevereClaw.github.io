/* ================= ДАННЫЕ — меняй здесь ================= */
const SOCIAL = [
  { name:"Telegram", note:"@SevereSilence",  url:"https://t.me/SevereSilence", icon:"tg" },
  { name:"Telegram", note:"@gagavrodi",      url:"https://t.me/gagavrodi", icon:"tg" },
  { name:"Telegram", note:"канал по приглашению", url:"https://t.me/+FiJmSWn3zg9hMTEy", icon:"tg" },
  { name:"YouTube",  note:"@SevereClaw",     url:"https://www.youtube.com/@SevereClaw", icon:"yt" },
  { name:"TikTok",   note:"@severeclaw3",    url:"https://www.tiktok.com/@severeclaw3", icon:"tt" },
  { name:"Discord",  note:"сервер",          url:"https://discord.gg/wXXveqKku5", icon:"ds" },
  { name:"Discord",  note:"мой профиль",     url:"https://discord.com/users/326495406970109962", icon:"ds" },
  { name:"Steam",    note:"SevereClaw",      url:"https://steamcommunity.com/id/SevereClaw/", icon:"st" },
  { name:"GitHub",   note:"SevereClaw",      url:"https://github.com/SevereClaw", icon:"gh" },
];
const GH = "https://github.com/SevereClaw/";
const PROJECTS = [
  { repo:"MidnightClips", title:"MidnightClips", style:"p4", tags:"Windows · запись · Persona 4",
    text:"Запись игровых клипов в жёлто-чёрном стиле Persona 4: держит в памяти последние секунды экрана и по Alt+F10 сохраняет клип. Галерея, обрезка, сжатие под Discord и отправка в канал." },
  { repo:"CyberCall", title:"CyberCall", style:"cyber", tags:"Discord · Vencord · киберпанк",
    text:"Входящий звонок Discord в киберпанк-стиле: панель с глитч-анимацией поверх игр, свой рингтон, кнопки «Принять / Отклонить» и горячие клавиши. Плагин для Vencord." },
  { repo:"DiscordPhoenixP3R", title:"Discord Phoenix P3R", style:"p3", tags:"Discord · мод · Persona 3",
    text:"Мод для Discord Phoenix в цветах Persona 3 Reload: «Тёмный час», заставка с луной при запуске и обновления вместе с самим Discord. Форк Discord Phoenix Patcher." },
  { repo:"ShinriTrackerP3R", title:"Shinri Tracker P3R", style:"p3", tags:"Windows · Shinri Trial · Persona 3",
    text:"Тема для Shinri Tracker в стиле Persona 3 Reload: лунные часы при запуске, переходы между страницами и панель в игре, похожая на меню паузы. Обновляется сама." },
  { repo:"NekoBoxP3R", title:"NekoBox P3R", style:"p3", tags:"Windows · VPN · Persona 3",
    text:"Сборка VPN-клиента NekoBox в стиле Persona 3: своя тема, значок, большая кнопка «Подключиться» и упрощённый режим." },
  { repo:"StealYourVoice", title:"Steal Your Voice", style:"p5", tags:"Windows · звук · Persona 5",
    text:"Панель управления Voicemeeter в стиле Persona 5 Royal: микрофон, шумодав, компрессор, индикаторы уровня и то, что уходит в запись." },
  { repo:"AttackOnShadow", title:"Attack On Shadow", style:"p3", tags:"Windows · клавиатура · Persona 3",
    text:"Приложение для клавиатуры Attack Shark K85 без официального драйвера: слои, Rapid Trigger, калибровка, картинки на клавишах и автопрофили для игр." },
  { repo:"Doulander", title:"Doulander", style:"p5", tags:"Windows · Android · загрузчик",
    text:"Скачивание видео и музыки с YouTube, VK, TikTok и ещё 1000+ сайтов. Тема «Phantom» в духе Persona 5, галерея скачанного и обрезка.",
    extra:[{label:"Android", url:GH+"Doulander-android/releases/latest"}] },
  { repo:"MP3-Player", title:"MP3 Плеер", style:"p3", tags:"Windows · Android · музыка",
    text:"Плеер-виджет для рабочего стола в виде MP3-плеера: скины (и 3D), тексты песен, радио, статус в Discord.",
    extra:[{label:"Android", url:GH+"MP3-Player-Android/releases/latest"}] },
  { repo:"DiscordMonitror", title:"Music → Discord", style:"p3", tags:"Windows · Discord",
    text:"Показывает в статусе Discord, что ты слушаешь: VLC, MP3 Плеер, YouTube в браузере. Обложки, текст песни строчками, свои шаблоны." },
  { repo:"TVPhone", title:"TVPhone", style:"p3", tags:"Windows · Android · scrcpy",
    text:"Экран Android-телефона в окне на ПК по Wi-Fi, без проводов и командной строки. Обновляется сама." },
  { repo:"CyberDirStart", title:"CyberDirStat", style:"cyber", tags:"Windows · диск · киберпанк",
    text:"Форк WinDirStat с неоновой темой «Киберпанк»: светящаяся карта занятого места, неоновая диаграмма и сканер вместо Pac-Man." },
];
const DISCORD_ID = "326495406970109962";
let FRIENDS = [
  { id:"952898114321281084", name:"" },
  { id:"552120303153578015", name:"" },
  { id:"813521412165861397", name:"" },
  { id:"839747625887465482", name:"" },
  { id:"985113810266386432", name:"" },
  { id:"983770743198347294", name:"" },
];
const GH_USER = "SevereClaw";
/* свои картинки для игр, которых нет в Steam (название — как в Discord) */
const GAME_ART = {
  "osu!":       { background: "art/osu.jpg",        header: "art/osu-s.jpg" },
  "NekoBoxP3R": { background: "art/nekoboxp3r.jpg", header: "art/nekoboxp3r-s.jpg" },
  "Shinri Trial":   { background: "art/shinri.jpg", header: "art/shinri-s.jpg", bar: "art/shinri-bar.png", icon: "art/shinri-icon.png" },
  "Shinri Tracker": { background: "art/shinri.jpg", header: "art/shinri-s.jpg", bar: "art/shinri-bar.png", icon: "art/shinri-icon.png" },
  "Roblox":         { bar: "art/roblox-bar.png" },   // режим не узнан — своя картинка; узнанные режимы берут обложку от бота
};
const ownArt = name => GAME_ART[Object.keys(GAME_ART).find(k => k.toLowerCase() === String(name || "").toLowerCase())];
const NTFY_TOPIC = "sc-site-u1bacv0rngvi2x";   // этот же топик стоит в config.json бота
const SITE_URL = "https://severeclaw.github.io/";

/* ================= общее ================= */
const ICONS = {
  tg:'<svg viewBox="0 0 24 24"><path d="M2 11.5 21.5 3.6c.8-.3 1.5.2 1.2 1.4l-3.3 15.6c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6.8 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.1-1.6z"/></svg>',
  yt:'<svg viewBox="0 0 24 24"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm7 3.5v7l6-3.5-6-3.5z"/></svg>',
  ds:'<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4.5 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
  st:'<svg viewBox="0 0 24 24"><path d="M7 7h10a6 6 0 0 1 6 6v1a5 5 0 0 1-8.6 3.4L13 16h-2l-1.4 1.4A5 5 0 0 1 1 14v-1a6 6 0 0 1 6-6zm0 3v1.5H5.5v2H7V15h2v-1.5h1.5v-2H9V10H7zm9.5 1a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm2.5 2.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
  tt:'<svg viewBox="0 0 24 24"><path d="M14 3h3c.3 2 1.7 3.6 4 4v3c-1.6 0-3-.5-4-1.2V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 3 2.8z"/></svg>',
  gh:'<svg viewBox="0 0 24 24"><path d="M8 4 2 12l6 8 1.6-1.2L4.5 12l5.1-6.8zm8 0-1.6 1.2 5.1 6.8-5.1 6.8L16 20l6-8z"/></svg>',
};
const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const $ = id => document.getElementById(id);
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
                set(k,v){ try { localStorage.setItem(k,v); } catch(e){} },
                del(k){ try { localStorage.removeItem(k); } catch(e){} } };
const FIRST_VISIT = !store.get('vid');
/* кто из «Домашних» сейчас на сайте: личная ссылка ?k=<id на shinrireviews или ник> или кнопка «это я?» на карточке */
const myVictim = () => { try { return JSON.parse(store.get('myShinri') || 'null'); } catch(e){ return null; } };
const isMyVictim = v => { const m = myVictim(); if (!m || !v) return false;
  return (m.id && v.id && String(m.id) === String(v.id)) || (!!m.nick && String(v.nick || '').trim().toLowerCase() === m.nick.toLowerCase()); };
(() => { const k = new URLSearchParams(location.search).get('k'); if (!k) return;
  store.set('myShinri', JSON.stringify({ id: k.trim(), nick: k.trim() })); })();   // подходит и id профиля, и ник   // до того, как ниже заведём гостю id
function toast(t){ const el=$('toast'); el.textContent=t; el.classList.add('on'); clearTimeout(toast.h); toast.h=setTimeout(()=>el.classList.remove('on'),4000); }

/* раздел просмотрен, когда дошёл до середины экрана. Доля видимой площади не годится:
   раздел в несколько экранов высотой никогда не набрал бы и 20% */
const SEC_SEEN = { rootMargin: '-35% 0px -35% 0px', threshold: 0 };

/* ================= секреты для гостей: найденные хранятся в браузере гостя, в разделе «Секреты» — подсказки ================= */
const SECRETS = [
  ["upupu",   "🐻", "У-пу-пу",            "Нашёл того, кто живёт в углу",          "Кто-то смеётся «у-пу-пу». Набери его смех — или постучи пять раз по смерти внизу"],
  ["nagi",    "🍀", "Абсолютная удача",    "Посмотрел мне в глаза",                 "Задержи курсор на моём лице. Подольше"],
  ["dark",    "🌕", "Тёмный час",          "Зашёл между 00:00 и 01:00",             "Часы внизу считают до какого-то часа. Приходи, когда дойдут до нуля"],
  ["bday",    "🎂", "Именинник",           "Зашёл 16 декабря",                      "Загляни в мой день рождения"],
  ["tree",    "🎄", "Ёлочка, гори!",       "Зажёг все шары на ёлке",                "С декабря по январь наверху стоит ёлка. Шары на ней мигают, а должны гореть"],
  ["june15",  "📼", "Пятнадцатое июня",    "Узнал, какой сегодня день",             "What day is it?"],
  ["p3",      "🌑", "Тёмный час наступил", "Задержался на Persona 3",              "Наведи на игру про Тёмный час и не убирай курсор"],
  ["moon",    "🔴", "Красная луна",        "Задержался на Тёмном часе",            "Часы внизу считают до Тёмного часа. Задержи на них курсор"],
  ["konami",  "🎮", "Старая школа",        "Ввёл код Konami",                       "↑ ↑ ↓ ↓ … ты знаешь, как дальше"],
  ["despair", "🖤", "Отчаяние",            "Напечатал «отчаяние»",                  "Чем глубже это, тем ярче надежда. Напечатай это слово"],
  ["hope",    "🤍", "Надежда",             "Напечатал «надежда»",                   "А теперь — противоположное"],
  ["name",    "👆", "Назойливый",          "Тыкнул в моё имя 10 раз",               "Моё имя наверху не любит, когда в него тыкают. Раз десять"],
  ["source",  "🧾", "Читатель исходников", "Нашёл слово в коде страницы",           "Посмотри, из чего сделана страница (Ctrl+U), и напечатай найденное"],
  ["console", "🛠️", "Хакер",               "Вызвал меня из консоли",                "Загляни туда, куда смотрят разработчики (F12)"],
  ["sound",   "🔊", "Меломан",             "Переключил звук интерфейса",            "Ромб внизу слева умеет звучать"],
  ["ask",     "💬", "Любопытный",          "Открыл анонимный вопрос",               "Спроси меня о чём-нибудь"],
  ["explore", "🗺️", "Исследователь",       "Пролистал все разделы сайта",           "Пройди сайт сверху донизу"],
  ["stay",    "⏳", "Не тороплюсь",        "Провёл на сайте 10 минут",              "Побудь здесь подольше"],
  ["regular", "🏠", "Свой человек",        "Заходил в 5 разных дней",               "Возвращайся. Пять разных дней"],
  ["persona", "🃏", "Я — это ты",          "Призвал Персону",                       "Напечатай, кого призывают в Persona"],
  ["afk",     "💤", "Заснул",              "Ничего не делал 2 минуты",              "Оставь сайт в покое. Совсем"],
  ["away",    "👀", "Не уходи",            "Ушёл на другую вкладку и вернулся",     "Посмотри на название вкладки, когда уйдёшь"],
  ["y2009",   "📟", "Назад в 2009",        "Тыкнул в год внизу 7 раз",              "Год внизу помнит кое-что старое. Семь раз"],
  ["spin",    "🌀", "Голова кругом",       "Покрутил мою аватарку",                 "Покрути мою аватарку: семь раз подряд"],
  ["dust",    "🧹", "Пылесос",             "Смахнул пыль курсором с 8 карточек",     "Первый заход помнишь? Пыль можно было смахнуть самому"],
  ["okabe",   "📱", "Штайнс;Гейт",          "Призвал безумного учёного",              "El Psy… а дальше ты знаешь"],
  ["saber",   "⚔️", "Король рыцарей",       "Поймал Сейбер в самом низу",             "Долистай до самого низа и не моргай. Поймай её"],
  ["wander",  "🗡️", "Странник",             "Остановил того, кто ходит по низу",      "Иногда по низу экрана кто-то проходит. Тыкни в него"],
  ["copy",    "👀", "Попался",              "Выделил текст — и за тобой подсмотрели", "Выдели какой-нибудь текст на сайте"],
  ["daniel",  "🎉", "С днём рождения, Дэниел", "Напечатал «daniel»",              "Кое-кто ждёт, что ты назовёшь его по имени. Торт уже со свечами"],
  ["melty",   "🌙", "Актриса снова",        "Напечатал «melty»",                      "Кровь тает от одного слова. Напечатай его"],
  ["victim",  "🩸", "Домашний",             "Увидел свою сцену",                      "Только для тех, кого я убивал. Найди себя в «Домашних»"],
  ["guest",   "🖐", "Оставил след",         "Отметился в гостях сайта",               "Есть место, где можно оставить свою аватарку"],
  ["flawless","⚖️", "Безупречный суд",      "Выиграл суд без единого промаха",        "Суд можно выиграть чисто. Ни одной ошибки"],
  ["master",  "👑", "Абсолютный сыщик",    "Нашёл все остальные секреты",           "Найди всё остальное"],
];
/* «Суд над секретом»: если гость застрял, по экрану плывут утверждения; [жёлтое] — слабое место, в него стреляют — и появляется правда */
const TRIAL = {
  upupu:   ["Тот, кто смеётся в углу, [никогда не покажется]", "Напечатай на клавиатуре «упупу» (или upupu) — прямо на странице. Или пять раз быстро нажми «Memento mori» в самом низу.", "Смех в углу", "Набери|«упупу»|прямо|на странице"],
  nagi:    ["Моё лицо на сайте — [просто картинка]", "Наведи курсор на мою аватарку наверху и держи его там. Сначала ничего не будет — подожди пару секунд.", "Взгляд в глаза", "Наведи курсор|на мою аватарку|и подержи"],
  dark:    ["На этот сайт [можно заходить когда угодно]", "Зайди на сайт между 00:00 и 01:00 по своим часам.", "Полночь", "Зайди|между полуночью|и часом ночи"],
  bday:    ["16 декабря — [самый обычный день]", "Зайди на сайт 16 декабря — это мой день рождения.", "16 декабря", "Зайди|16 декабря —|в мой день рождения"],
  tree:    ["Ёлка наверху — [просто украшение]", "С 1 декабря по 31 января наверху стоит ёлка. Нажми на каждый из шести шаров — и она загорится.", "Шары на ёлке", "Зажги|все шары|на новогодней ёлке"],
  june15:  ["Какой сегодня день — [совершенно неважно]", "Зайди на сайт 15 июня.", "15 июня", "Зайди на сайт|15 июня"],
  p3:      ["Игры в блоке «Сейчас» — [это просто текст]", "Когда я играю в Persona 3, наведи курсор на неё в блоке «Сейчас» наверху и не убирай.", "Persona 3 на виду", "Наведи|на Persona 3|в блоке «Сейчас»"],
  moon:    ["Часы в самом низу [просто тикают]", "Наведи курсор на часы «до тёмного часа» в самом низу страницы и подержи.", "Часы до Тёмного часа", "Наведи|на часы|в самом низу"],
  konami:  ["Стрелки на клавиатуре [здесь ни к чему]", "Нажми на клавиатуре по очереди: ↑ ↑ ↓ ↓ ← → ← → B A.", "↑↑↓↓←→←→BA", "Набери|↑↑↓↓←→←→|B A"],
  despair: ["Печатать на этой странице [бесполезно]", "Напечатай на клавиатуре слово «отчаяние» (или despair) — не в поле ввода, а прямо на странице.", "Слово «отчаяние»", "Набери|слово|«отчаяние»"],
  hope:    ["После отчаяния [ничего не остаётся]", "Напечатай прямо на странице слово «надежда» (или hope).", "Слово «надежда»", "Набери|слово|«надежда»"],
  name:    ["Моё имя наверху [нельзя нажать]", "Нажми на моё имя наверху 10 раз подряд, быстро.", "Имя ×10", "Нажми|на моё имя|10 раз|подряд"],
  source:  ["В коде страницы [нет ничего интересного]", "Открой код страницы (Ctrl+U) и найди комментарий со словом. Это «memento» — напечатай его на сайте.", "Слово в коде", "Открой|код страницы|и найди|комментарий"],
  console: ["Консоль браузера — [не для гостей]", "Открой консоль (F12 → Console), напиши severe() и нажми Enter.", "severe()", "Открой консоль|и напиши|severe()"],
  sound:   ["Ромб внизу слева — [просто украшение]", "Нажми на ромб внизу слева — он включает звук интерфейса.", "Ромб звука", "Нажми|на ромб|внизу слева"],
  ask:     ["Мне [нельзя задать вопрос]", "Нажми «Спросить анонимно» под моим ником наверху.", "Анонимный вопрос", "Задай|мне|анонимный вопрос"],
  explore: ["Чтобы всё увидеть, [хватит первого экрана]", "Пролистай сайт до самого низа — так, чтобы на экране побывал каждый раздел.", "Весь сайт до низа", "Пролистай|сайт|до самого низа"],
  stay:    ["Здесь [нечего делать дольше минуты]", "Побудь на сайте 10 минут — вкладка должна быть открыта на виду.", "10 минут", "Побудь|на сайте|10 минут"],
  regular: ["Сюда [достаточно зайти один раз]", "Заходи на сайт в 5 разных дней.", "5 разных дней", "Заходи|в 5|разных дней"],
  persona: ["Персону [отсюда не призвать]", "Напечатай прямо на странице слово «персона» (или persona).", "Слово «персона»", "Набери|слово|«персона»"],
  afk:     ["Сайт ждёт, что ты [всё время что-то делаешь]", "Ничего не трогай 2 минуты: ни мышь, ни клавиатуру.", "2 минуты покоя", "Ничего|не трогай|2 минуты"],
  away:    ["Если уйти на другую вкладку, [ничего не изменится]", "Переключись на другую вкладку, посмотри на название этой и вернись.", "Другая вкладка", "Уйди|на другую вкладку|и вернись"],
  y2009:   ["Год в самом низу — [просто цифры]", "Нажми на год в самом низу страницы 7 раз подряд.", "Год внизу ×7", "Нажми|на год внизу|7 раз"],
  spin:    ["Моя аватарка [стоит на месте]", "Нажми на мою аватарку наверху 7 раз подряд, быстро.", "Аватарка ×7", "Нажми|на аватарку|7 раз|подряд"],
  dust:    ["Пыль [исчезает сама]", "Смахни курсором пыль с 8 карточек — води мышью по пыльной карточке. Пыль снова: открой сайт с ?dust в адресе.", "Пыль курсором", "Смахни|пыль курсором|с 8 карточек"],
  okabe:   ["El Psy… — [это ничего не значит]", "Напечатай прямо на странице «elpsykongroo» (или «эльпсиконгру»).", "El Psy Kongroo", "Набери|«elpsykongroo»|на странице"],
  saber:   ["В самом низу страницы [никого нет]", "Долистай до самого низа и подожди — кто-то выглянет. Успей нажать на неё.", "Самый низ", "Долистай|до низа|и подожди|гостью"],
  wander:  ["По низу экрана [никто не ходит]", "Иногда по низу экрана проходит странник. Нажми на него, пока не ушёл.", "Странник внизу", "Поймай|странника|внизу экрана"],
  copy:    ["Если выделить текст, [никто не увидит]", "Выдели мышью любой текст на сайте.", "Выделенный текст", "Выдели|мышью|любой текст"],
  daniel:  ["Имя на торте [никому не нужно]", "Напечатай прямо на странице «daniel».", "Имя на торте", "Набери|«daniel»|на странице"],
  melty:   ["Melty Blood — [это просто старая игра]", "Напечатай прямо на странице «melty» (или «мелти»).", "Слово «melty»", "Набери|«melty»|на странице"],
  victim:  ["«Домашние» — [это не про тебя]", "Если я убивал тебя в Shinri Trial — найди свой ник в «Домашних» и нажми «это я?».", "Кнопка «это я?»", "Найди|свой ник|в «Домашних»"],
  guest:   ["В «Гостях сайта» [никто не отмечается]", "Отметься в «Гостях сайта» через Discord или Telegram — один клик, видно только ник и аватарку.", "Отметка в гостях", "Отметься|в «Гостях сайта»|одним кликом"],
  flawless: ["Суд [невозможно выиграть без ошибок]", "Созови суд в «Секретах», выбери верную пулю и попади в жёлтое с первого выстрела — ни одной потерянной жизни.", "Чистый выстрел", "Выиграй суд|не потеряв|ни одной жизни"],
};
const truthGot = () => { try { return JSON.parse(store.get('secTruth') || '{}') || {}; } catch(e){ return {}; } };
const secGot = () => { try { return JSON.parse(store.get('secrets') || '{}') || {}; } catch(e){ return {}; } };
function secret(id){
  const got = secGot(); if (got[id] || !SECRETS.some(x => x[0] === id)) return;
  got[id] = Date.now(); store.set('secrets', JSON.stringify(got));
  const s = SECRETS.find(x => x[0] === id);
  setTimeout(() => toast(`${s[1]} Секрет найден: ${s[2]}`), id === 'master' ? 4300 : 0);
  if (id !== 'master' && SECRETS.every(x => x[0] === 'master' || got[x[0]])) secret('master');
  renderSecrets(); dispatchEvent(new CustomEvent('secret', { detail: id }));
}
function renderSecrets(){
  const box = $('secList'); if (!box) return;
  const got = secGot(), tr = truthGot(), n = SECRETS.filter(x => got[x[0]]).length;
  $('secN').textContent = `${n} из ${SECRETS.length}`;
  box.innerHTML = SECRETS.map(([id, icon, title, desc, hint]) => got[id]
    ? `<div class="bd on" title="${esc(desc + " · найдено " + new Date(got[id]).toLocaleDateString("ru-RU", { day: "numeric", month: "long" }))}"><span class="ic">${icon}</span><div class="t"><b>${esc(title)}</b><small>${esc(desc)}</small></div></div>`
    : tr[id] && TRIAL[id] ? `<div class="bd lk tru" title="Правда, добытая на суде"><span class="ic">🔒</span><div class="t"><b>??? <em>правда</em></b><small>${esc(TRIAL[id][1])}</small></div></div>`
    : `<div class="bd lk" title="${esc(hint)}"><span class="ic">🔒</span><div class="t"><b>???</b><small>${esc(hint)}</small></div>${TRIAL[id] ? `<button class="sec-tr" type="button" data-trial="${id}" title="Созвать суд над этим секретом">⚖ суд</button>` : ""}</div>`).join("");
  const all = $('secTrial'); if (all) all.disabled = !SECRETS.some(([id]) => !got[id] && TRIAL[id]);
}

/* ================= разметка ================= */
$('social').innerHTML = SOCIAL.map(s => `<a class="row" href="${esc(s.url)}" target="_blank" rel="noopener">
  ${ICONS[s.icon]||''}<div class="t"><b>${esc(s.name)}</b><small>${esc(s.note)}</small></div><span class="ar">→</span></a>`).join('');

/* у этих программ есть своя страница (/<адрес>/), собирается из tools/programs.js */
const PAGES = { "MidnightClips":"midnightclips", "CyberCall":"cybercall", "StealYourVoice":"stealyourvoice", "AttackOnShadow":"attackonshadow", "Doulander":"doulander", "MP3-Player":"mp3-player", "DiscordMonitror":"music-discord", "TVPhone":"tvphone", "CyberDirStart":"cyberdirstat", "DarkHourLogin":"darkhourlogin", "DiscordPhoenixP3R":"discord-phoenix", "ShinriTrackerP3R":"shinri-tracker", "LunaShot":"lunashot", "AntiDoubleClick":"antidoubleclick", "Hello-CleanUp":"hello-cleanup" };
function cardHTML(p){
  const page = PAGES[p.repo];
  const dl = p.auto ? `<a href="${GH+esc(p.repo)}/releases" target="_blank" rel="noopener">Релизы</a>`
                    : `<a href="${GH+esc(p.repo)}/releases/latest" target="_blank" rel="noopener">Скачать</a>`;
  const links = (page ? [`<a href="${page}/">Подробнее</a>`] : []).concat(dl)
    .concat((p.extra||[]).map(e => `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.label)}</a>`))
    .concat([`<a href="${GH+esc(p.repo)}" target="_blank" rel="noopener">Код</a>`]).join('');
  return `<article class="pj ${esc(p.style)}" data-repo="${esc(p.repo)}">${page ? `<a class="cover" href="${page}/" tabindex="-1" aria-hidden="true"><img src="art/apps/${page}/card.jpg" width="800" height="420" alt="" loading="lazy" decoding="async"></a>` : ''}<h3>${page ? `<a href="${page}/">${esc(p.title)}</a>` : esc(p.title)}</h3><p>${esc(p.text)}</p><div class="tags">${esc(p.tags)}</div><div class="upd"></div><button class="rate" data-rw="${esc(p.repo)}"><span class="s">☆☆☆☆☆</span><span class="n">оставить отзыв</span></button><div class="lk">${links}</div></article>`;
}
$('grid').innerHTML = PROJECTS.map(cardHTML).join('');

/* Новые публичные репозитории добавляются на сайт сами: всё, чего нет в PROJECTS выше,
   берётся из GitHub (описание, язык, темы). Чтобы переписать текст карточки — добавь репозиторий в PROJECTS.
   Не показываются: форки, архивные, сам сайт, профиль, а также репозитории из HIDE_REPOS.
   «Что-то-android» не получает своей карточки, а становится кнопкой «Android» у основной программы. */
const HIDE_REPOS = [];   // сюда — имена репозиториев, которые не надо показывать
const ANDROID_RE = /^(.+?)[-_. ]?android$/i;
function autoStyle(x){
  const t = ((x.topics||[]).join(' ') + ' ' + (x.desc||'') + ' ' + x.name).toLowerCase();
  if (/persona.?5|\bp5r?\b|phantom/.test(t)) return 'p5';
  if (/persona.?4|\bp4g?\b/.test(t)) return 'p4';
  if (/cyber|киберпанк|neon|неон/.test(t)) return 'cyber';
  return 'p3';
}
function addAutoProjects(list){
  const lc = s => String(s).toLowerCase();
  const known = new Set(PROJECTS.map(p => lc(p.repo)));
  const hidden = new Set(HIDE_REPOS.map(lc).concat([lc(GH_USER), lc(GH_USER + '.github.io'), '.github']));
  const shown = list.filter(x => !x.fork && !x.archived && !hidden.has(lc(x.name)));
  const names = new Set(shown.map(x => lc(x.name)).concat([...known]));
  const companion = x => { const m = x.name.match(ANDROID_RE); return m && names.has(lc(m[1])) ? m[1] : null; };
  const grid = $('grid');
  shown.forEach(x => {
    if (known.has(lc(x.name)) || companion(x)) return;
    const tags = [x.lang].concat((x.topics||[]).slice(0, 3)).filter(Boolean).join(' · ') || 'GitHub';
    const p = { repo: x.name, title: x.name.replace(/[-_]+/g, ' '), style: autoStyle(x), tags, auto: true,
                text: x.desc || 'Описание скоро появится, подробности — в репозитории.' };
    if (x.homepage && /^https?:\/\//.test(x.homepage)) p.extra = [{ label: 'Сайт', url: x.homepage }];
    PROJECTS.push(p); known.add(lc(x.name));
    grid.insertAdjacentHTML('beforeend', cardHTML(p));
    const card = grid.lastElementChild; card.classList.add('in');
  });
  shown.forEach(x => {   // кнопка «Android» у основной программы
    const base = companion(x); if (!base) return;
    const p = PROJECTS.find(q => lc(q.repo) === lc(base)); if (!p) return;
    p.extra = p.extra || [];
    if (p.extra.some(e => lc(e.url).includes('/' + lc(x.name) + '/'))) return;
    p.extra.push({ label: 'Android', url: GH + x.name + '/releases' });
    const card = [...grid.querySelectorAll('.pj')].find(c => lc(c.dataset.repo) === lc(p.repo));
    if (card) card.outerHTML = cardHTML(p);
  });
  setTimeout(() => { try { renderRatings(); renderPrograms(); } catch(e){} });
}


/* когда обновлялись репозитории: один запрос к GitHub, ответ живёт в браузере 15 минут */
function agoLong(t){
  const m = (Date.now() - t) / 60000;
  if (m < 2) return "только что";
  if (m < 60) return Math.round(m) + " мин назад";
  const h = m / 60; if (h < 24) return Math.round(h) + " ч назад";
  const d = Math.round(h / 24);
  if (d === 1) return "вчера";
  if (d < 31) return d + " " + (d%10===1 && d%100!==11 ? "день" : [2,3,4].includes(d%10) && ![12,13,14].includes(d%100) ? "дня" : "дней") + " назад";
  return new Date(t).toLocaleDateString('ru-RU', {day:'numeric', month:'long', year:'numeric'});
}
async function repoDates(){
  let list = null, cached = null;
  try { cached = JSON.parse(store.get('repoList') || 'null'); } catch(e){}
  if (cached && Date.now() - cached.at < 15*60000) list = cached.repos;
  if (!list){
    try {
      const r = await fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed&type=owner`);
      if (r.ok){
        list = (await r.json()).filter(x => !x.private).map(x => ({ name: x.name, desc: x.description || '', lang: x.language || '',
          topics: x.topics || [], pushed: x.pushed_at, fork: x.fork, archived: x.archived, homepage: x.homepage || '' }));
        store.set('repoList', JSON.stringify({at: Date.now(), repos: list}));
      }
    } catch(e){}
  }
  if (!list && cached) list = cached.repos;   // GitHub ограничил запросы — показываем последний удачный список
  if (!list) return;
  addAutoProjects(list);
  const data = Object.fromEntries(list.map(x => [x.name.toLowerCase(), x.pushed]));
  const grid = $('grid');
  const cards = [...grid.querySelectorAll('.pj')];
  cards.forEach(c => {
    const t = data[c.dataset.repo.toLowerCase()]; if (!t) return;
    const ts = new Date(t).getTime(), el = c.querySelector('.upd');
    el.textContent = "обновлён " + agoLong(ts);
    el.title = new Date(ts).toLocaleString('ru-RU', {day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit'});
    el.classList.toggle('fresh', Date.now() - ts < 24*3600*1000);
    c.dataset.ts = ts;
  });
  cards.sort((a, b) => (+b.dataset.ts || 0) - (+a.dataset.ts || 0)).forEach(c => grid.appendChild(c));   // свежие сверху
}
repoDates();
setInterval(repoDates, 5*60000);

// анимации идут только у того, что на экране (или рядом): остальные разделы спят — см. .asleep в site.css
const sleepIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('asleep', !e.isIntersecting)), { rootMargin: '150px 0px' }) : null;
if (sleepIO) document.querySelectorAll('.wrap > header,main > section').forEach(el => sleepIO.observe(el));

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.1});
document.querySelectorAll('.rv').forEach((el,i) => { el.style.transitionDelay = (i%4)*80+'ms'; io.observe(el); });

/* ================= статус ================= */
const ST_NAME = {online:"в сети", idle:"отошёл", dnd:"не беспокоить", offline:"не в сети"};
const KIND = {0:["Играет","var(--acc)"],1:["Стримит","#a78bfa"],2:["Слушает","#4ade80"],3:["Смотрит","#ff6b7d"],5:["Соревнуется","#ffd36b"],vpn:["VPN","#8b9dff"]};
/* карточка VPN из Music → Discord — не игра, какой бы вид ей ни дал Discord */
const isVpn = a => !!a && (a.vpn || /^nekoboxp3r$/i.test(String(a.name||"").trim()));
const isGame = a => a.type === 0 && !isVpn(a);
let P = null;
function asset(a, img){
  if (!img) return "";
  if (img.startsWith("mp:")) return "https://media.discordapp.net/" + img.slice(3);
  if (img.startsWith("spotify:")) return "https://i.scdn.co/image/" + img.slice(8);
  return a.application_id ? `https://cdn.discordapp.com/app-assets/${a.application_id}/${img}.png` : "";
}
const fmt = ms => { ms = Math.max(0, ms/1000|0); const h=ms/3600|0, m=(ms%3600)/60|0, s=ms%60;
  return (h? h+":"+String(m).padStart(2,'0') : m) + ":" + String(s).padStart(2,'0'); };
const defAv = id => `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(id) >> 22n) % 6n)}.png`;
const userAv = (u, size=128) => u && u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=${size}` : defAv(u ? u.id : "0");

/* ===== Shinri Trial: статус из Shinri Tracker (shinrireviews.com/tracker) =====
   Трекер сам ставит Discord-статус (своё приложение Discord), бот кладёт его в presence.json как обычную активность.
   Шаблоны трекера по умолчанию:
     матч:   details «{стадия} · раунд {раунд} · сервер {сервер}», state «{персонаж} · UID {uid}» (или «{персонаж} · {стадия}»)
     глава:  «Глава {глава}. {название_главы}»
     хаб:    details «{хаб}», state «UID {uid} · ур. {ур} · пати из {пати}»
     поиск:  «В очереди {очередь} · пати из {пати}», «Ищет игру», «Игра найдена», «Принимает матч»…
     картинка: large_image — портрет персонажа (shinrireviews.com/rpc/avatar/…png), small_image — значок трекера.
   В настройках трекера должен быть включён «Discord-статус», иначе он ничего не шлёт.
   Сам Shinri Trial — режим Garry's Mod, поэтому карточку «Garry's Mod» на время Shinri прячем. */
const SHINRI_APP = "1580218962858483734";
const SHINRI_URL = "https://shinrireviews.com";
const isShinri = a => !!a && (a.application_id === SHINRI_APP || /shinri/i.test(String(a.name || "")));
const isGmod = a => !!a && /garry'?s\s*mod|^gmod$/i.test(String(a.name || ""));
const SH_STAGES = ["Подготовка к суду","Подготовка","Расследование","Классный суд","Голосование","Казнь","Конец раунда","Конец игры","День","Ночь","Игра",
  "Preparation","Investigation","Class trial","Voting","Execution","End of round","End of game","Day","Night","Game"];
const SH_STATUS = /^(В матче|In a match|Итоги матча|Match results|Ищет игру|Looking for a game|В хабе|In the hub|Игра найдена|Match found|Принимает матч|Accepting the match|Матч начинается|Match starting|Все приняли, загрузка|Everyone accepted, loading|В Shinri Trial|In Shinri Trial|В главном меню|In the main menu)$/i;
/* персонажи Shinri Trial (id и имена — как в самом трекере) и фраза для карточки, когда играю за него.
   Фразы короткие и в духе персонажа; поменять — просто перепиши текст в кавычках. */
const SHINRI_CHARS = [
  ["character1_1","Макото Наэги","Makoto Naegi","Даже в самой безнадёжной ситуации я выберу надежду.","Это не так! Давайте разберём улики ещё раз.","Я не забуду. Ради них — иду дальше."],
  ["character1_2","Бьякуя Тогами","Byakuya Togami","Побеждает тот, кто рождён побеждать. То есть я.","Ваши доводы жалки. Я уже знаю ответ.","Слабые отсеиваются. Так устроен мир."],
  ["character1_3","Киётака Ишимару","Kiyotaka Ishimaru","Порядок и дисциплина — основа любого расследования! И не бегать по коридорам!","Тишина в зале суда! Говорим по очереди!","Правила нарушены… и за это платят."],
  ["character1_4","Мондо Овада","Mondo Owada","Мужик держит своё слово. Точка.","Кто врёт — тому лучше признаться сейчас.","Слово мужика… не спасло его."],
  ["character1_5","Чихиро Фуджисаки","Chihiro Fujisaki","Я тоже хочу стать сильнее… по-настоящему.","М-можно я скажу? Кажется, я понял…","Не смотрите… пожалуйста, не смотрите."],
  ["character1_6","Кёко Киригири","Kyoko Kirigiri","Улики не лгут. Лгут только люди.","Противоречие. Вот здесь. Объясни его.","Правда найдена. Цена у неё всегда высокая."],
  ["character1_7","Саяка Майзоно","Sayaka Maizono","Я немного экстрасенс. Шучу — просто интуиция.","Я вижу, когда вы лжёте. Почти всегда.","Я хотела выжить. Просто выжить."],
  ["character1_8","Селестия Люденберг","Celestia Ludenberg","Жизнь — это ставка. А я не проигрываю.","Ваша ставка проиграна. Вскрываем карты.","Ставка сделана. Проигравший платит."],
  ["character1_9","Джунко Эношима","Junko Enoshima","Надежда? Как скучно. Отчаяние куда интереснее!","Голосуйте! Ошибка — это же так волнующе!","Отчаяние! Какое прекрасное отчаяние!"],
  ["character1_10","Токо Фукава","Toko Fukawa","Н-не смотри на меня так… я всё запишу в роман.","Я з-запомнила каждое ваше слово!","Т-только бы не меня… только бы не меня."],
  ["character1_11","Аой Асахина","Aoi Asahina","После суда — пончики! Это не обсуждается!","Подождите, я запуталась! Кто где был?!","Нет… так не должно было закончиться."],
  ["character1_12","Сакура Огами","Sakura Ogami","Сила без чести ничего не стоит.","Говорите честно. Я выслушаю каждого.","Я приму этот исход с достоинством."],
  ["character1_13","Хифуми Ямада","Hifumi Yamada","Это не картинки, это высокое искусство!","Сюжетный поворот! Убийца среди нас!","Это не та концовка, которую я хотел."],
  ["character1_14","Леон Кувата","Leon Kuwata","Бейсбол? Не, я вообще-то в музыканты собирался.","Да я тут вообще ни при чём, ясно?!","Стойте! Я не хочу так!"],
  ["character1_15","Ясухиро Хагакурэ","Yasuhiro Hagakure","Мои предсказания сбываются на тридцать процентов. Гарантированно!","Мой хрустальный шар говорит… что это ты!","Этого я не предсказывал. Совсем."],
  ["character1_16","Мукуро Икусаба","Mukuro Ikusaba","Солдат не задаёт вопросов. Солдат выполняет задачу.","Цель обнаружена. Жду приказа.","Солдаты не плачут. Солдаты идут дальше."],
  ["character1_17","Джунко Эношима","Junko Enoshima","Надежда? Как скучно. Отчаяние куда интереснее!","Голосуйте! Ошибка — это же так волнующе!","Отчаяние! Какое прекрасное отчаяние!"],
  ["character2_1","Хаджимэ Хината","Hajime Hinata","Кто я на самом деле? Разберусь после суда.","Стоп. Здесь что-то не сходится.","Я должен понять, ради чего всё это."],
  ["character2_2","Нагито Комаэда","Nagito Komaeda","Чем глубже отчаяние, тем ярче надежда, правда ведь?","Пусть надежда сразится с отчаянием прямо здесь!","Какое прекрасное отчаяние… ради надежды."],
  ["character2_3","Гандам Танака","Gundham Tanaka","Мои Четыре Тёмных Дэва чуют ложь за версту!","Смертные! Ваша ложь не укроется от Повелителя!","Даже Тёмный Повелитель склоняет голову."],
  ["character2_4","Фуюхико Кузурю","Fuyuhiko Kuzuryu","Ещё раз назовёшь меня мелким — пожалеешь.","Хватит юлить. Говори, кто это сделал.","Якудза не забывает. Никогда."],
  ["character2_5","Ибуки Миода","Ibuki Mioda","Ибуки сейчас зажжёт так, что стены задрожат!","Ибуки слушает! Фальшь слышно за километр!","Эта песня… закончилась слишком рано."],
  ["character2_6","Сония Невермайнд","Sonia Nevermind","Как принцесса, я обязана докопаться до истины!","Как принцесса, я требую честного суда!","Королевство скорбит вместе со мной."],
  ["character2_7","Чиаки Нанами","Chiaki Nanami","Давай пройдём это вместе. Как в кооперативе.","Это как головоломка. Осталась одна деталь.","Гейм овер… но мы продолжим."],
  ["character2_8","Микан Цумики","Mikan Tsumiki","П-простите! Я сейчас всё перевяжу!","П-простите, можно я тоже скажу?!","Я… я ничего не смогла сделать."],
  ["character2_9","Пеко Пекояма","Peko Pekoyama","Я лишь клинок. Решать не мне.","Клинок не лжёт. Лжёт тот, кто его держит.","Я исполнила свой долг до конца."],
  ["character2_10","Махиру Коизуми","Mahiru Koizumi","Улыбнитесь! Хотя бы для фото.","Фото не врут. Смотрите внимательнее.","Этот кадр я не хотела бы делать."],
  ["character2_11","Аканэ Овари","Akane Owari","Сначала поесть, потом драться. Или наоборот!","Короче, кто виноват? Говори прямо!","Я голодная… и мне совсем не весело."],
  ["character2_12","Хиёко Сайонджи","Hiyoko Saionji","Ну и кто тут самый глупый? Сейчас узнаем!","Ну что, кто тут самый тупой? Голосуем!","Ха… ха… это не смешно."],
  ["character2_13","Бьякуя Тогами","Byakuya Togami","Кем бы я ни был — сегодня я ваш лидер.","Как лидер, я веду этот суд.","Я сохраню их имена. Это мой долг."],
  ["character2_14","Нэкомару Нидай","Nekomaru Nidai","Тренируешь тело — тренируешь дух! ВПЕРЁД!","Командный дух! Ищем правду ВСЕ ВМЕСТЕ!","Тренер не бросает свою команду."],
  ["character2_15","Тэрутэру Ханамура","Teruteru Hanamura","Подаю блюдо дня — улики под соусом!","Улика подана горячей, прошу к столу!","Последнее блюдо… его никто не заказывал."],
  ["character2_16","Казуичи Сода","Kazuichi Soda","Дайте гаечный ключ — починю что угодно. Кроме этого суда.","Да я тут вообще ни при чём, честно!","Я хочу домой… просто хочу домой."],
  ["character3_1","Шуичи Сайхара","Shuichi Saihara","Правда может ранить. Но я всё равно её найду.","Я нашёл противоречие. Выслушайте меня.","Правда спасла нас… но не всех."],
  ["character3_2","Кокичи Ома","Kokichi Oma","Это была ложь! …Или нет? Нишиши.","Это ложь! А может, правда. Угадаешь?","Скучный финал. Нишиши… не смешно."],
  ["character3_3","K1-B0","K1-B0","Я не робот-пылесос! Это роботофобия!","Мои датчики фиксируют ложь!","Даже у роботов есть что-то вроде сердца."],
  ["character3_4","Кайто Момота","Kaito Momota","Я — Лучистый Космонавт! Смотрите на звёзды!","Верь в меня, который верит в тебя!","Звёзды видят всё. Я тоже."],
  ["character3_5","Рантаро Амами","Rantaro Amami","Я просто путешествую. Не обращайте внимания.","Не спешите с голосованием. Подумайте.","Мы ещё увидимся. Надеюсь."],
  ["character3_6","Корекиё Шингуджи","Korekiyo Shinguji","Люди так прекрасны… особенно когда лгут.","Как интересно… кто же из вас?","Красота человеческой природы… во всей её жестокости."],
  ["character3_7","Гонта Гокухара","Gonta Gokuhara","Гонта хочет быть настоящим джентльменом!","Гонта не понимает… но Гонта верит друзьям!","Гонта… хотел быть джентльменом."],
  ["character3_8","Каэде Акамацу","Kaede Akamatsu","Сыграем это вместе — с первой ноты до последней.","Давайте сыграем по нотам: по порядку, с начала.","Мелодия оборвалась… но её услышали."],
  ["character3_9","Маки Харукава","Maki Harukawa","Ещё слово — и я тебя… просто проигнорирую.","Не трать моё время. Говори по делу.","Я не плачу. Просто не плачу."],
  ["character3_10","Тенко Чабашира","Tenko Chabashira","Мальчишки, держитесь подальше! Ня-ха!","Мальчишки опять всё запутали! Хья!","Сила духа… сейчас она нужна как никогда."],
  ["character3_11","Миу Ирума","Miu Iruma","Гений-изобретатель на связи! Можете аплодировать.","Мой мозг уже всё решил! Поспевайте!","Гении тоже… бывает, ошибаются."],
  ["character3_12","Химико Юмено","Himiko Yumeno","Магия отнимает много сил… Посплю после суда.","Ня… магия подсказывает мне ответ.","Не надо сейчас магии. Просто тишина."],
  ["character3_13","Кируми Тоджо","Kirumi Tojo","Позвольте мне позаботиться об этом. Это моя работа.","Позвольте мне упорядочить факты.","Служба окончена. С достоинством."],
  ["character3_14","Цумуги Широганэ","Tsumugi Shirogane","Я совершенно обычная. Просто очень, очень обычная.","Как в сюжете: все улики уже на виду!","Какой… драматичный финал."],
  ["character3_15","Анджи Ёнага","Angie Yonaga","Атуа видит всё — и он подсказывает мне ответ!","Атуа шепчет мне имя виновного!","Атуа так решил. Ня-ха-ха…"],
  ["character3_16","Рёма Хоши","Ryoma Hoshi","Мне нечего терять. Поэтому я и не боюсь.","Я выслушал всех. Теперь моя очередь.","Я знаю, каково это. Держитесь."],
  ["character4_1","Комару Наэги","Komaru Naegi","Я не героиня… но сдаваться не собираюсь!","Я не детектив… но тут что-то не так!","Я буду сильной. Ради брата."],
  ["character4_2","Джатаро Кемури","Jataro Kemuri","Не смотрите на меня, я не достоин даже взгляда…","Все грязные… кроме того, кто врёт громче всех.","Вот видите… всё всегда кончается так."],
  ["character4_3","Масару Даймон","Masaru Daimon","Кто тут главный? Я, конечно!","Я главный, значит, я и решаю!","Не так… это не по правилам!"],
  ["character4_4","Нагиса Шингецу","Nagisa Shingetsu","Всё просчитано. Почти всё.","Логика проста. Виновный очевиден.","Расчёт был верным. Но легче не стало."],
  ["character4_5","Котоко Уцуги","Kotoko Utsugi","Взрослые такие скучные. Давайте играть!","Взрослые всегда врут. Кто из вас?","Ну вот, опять всё испортили."],
  ["character4_6","Монака Това","Monaca Towa","Отчаяние — это просто ещё одна игра.","Отчаяние — лучшая игра! Голосуем?","Какой чудесный, чудесный финал!"],
  ["character5_1","Рёко Отонаши","Ryoko Otonashi","Запишу это, чтобы не забыть.","Подождите, я запишу… чтобы не забыть.","Я… уже забываю, почему мне грустно."],
  ["character10_1","Монокума","Monokuma","Упупупу! Начинаем классный суд!","Голосуйте, голосуйте! Упупупу!","Время наказания! Упупупу!"],
  ["character10_2","Монотаро","Monotaro","Я старший брат! Наверное.","Старший брат следит за судом!","Наказание! Это я придумал? Наверное."],
  ["character10_3","Моноске","Monosuke","Тут я самый ответственный, ясно?","Порядок! Выкладывайте улики, живо!","Правила есть правила. Ничего личного."],
  ["character10_4","Монодам","Monodam","…Монодам. Наблюдает. Молча.","…Наблюдаю. Голосуйте честно.","…Монодам. Запомнит."],
  ["character10_5","Монокид","Monokid","Хей-хей! Рок-н-ролл, детка!","Хей-хей! Голосование — это рок!","Финальный аккорд, детка!"],
  ["character10_6","Монофани","Monophanie","Ах, у меня от вас голова кружится!","Ах, какой волнующий суд!","Ах, я сейчас упаду в обморок!"],
  ["character10_7","Мономи","Monomi","Давайте жить дружно и любить друг друга!","Давайте не ссориться! Ну пожалуйста!","Нет-нет-нет! Так нельзя!"],
  ["skin_1_2_2","Кагуя Тогами","Kaguya Togami","Побеждает та, кто рождена побеждать. То есть я.","Ваши доводы жалки. Я уже знаю ответ.","Слабые отсеиваются. Так устроен мир."],
  ["skin2_4_1","Фуюко Кузурю","Fuyuko Kuzuryu","Ещё раз назовёшь меня мелкой — пожалеешь.","Хватит юлить. Говори, кто это сделала.","Якудза не забывает. Никогда."],
  ["skin2_9_1","Рэй Пекояма","Rei Pekoyama","Я лишь клинок. Решать не мне.","Клинок не лжёт. Лжёт тот, кто его держит.","Я исполнила свой долг до конца."],
];
// фраза под стадию: Классный суд и Голосование — своя, Казнь — своя, остальное — основная
const shQuote = (info, stage) => !info ? "" : /суд|trial|голосов|voting/i.test(stage || "") ? info.trial : /казн|execution/i.test(stage || "") ? info.exec : info.quote;
const shNorm = t => String(t || "").toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]+/g, " ").trim();
function shinriChar(key){
  const k = shNorm(key); if (!k) return null;
  const id = String(key).trim().toLowerCase();
  let c = SHINRI_CHARS.find(c => c[0] === id) || SHINRI_CHARS.find(c => shNorm(c[1]) === k || shNorm(c[2]) === k);
  if (!c){                                        // одно имя или фамилия («Комаэда», «Kirigiri»), если оно не общее у двоих
    const hit = SHINRI_CHARS.filter(c => (shNorm(c[1]) + " " + shNorm(c[2])).split(" ").includes(k));
    if (new Set(hit.map(c => c[1])).size === 1) c = hit[0];
  }
  return c ? { id: c[0], name: c[1], en: c[2], quote: c[3], trial: c[4] || c[3], exec: c[5] || c[3] } : null;
}
// Лобби: «Лобби #4» / «Хаб 4» → «Лобби #4»; адрес и онлайн — из списка, который приносит бот (shinri.servers)
function shHubKey(name){
  const t = String(name || "").replace(/[«»"]/g, "").trim();
  const m = t.match(/(?:#|№)\s*(\d+)/) || t.match(/(?:лобби|lobby|хаб|hub)\s*(\d+)/i) || t.match(/^(\d+)$/);
  return m ? "Лобби #" + +m[1] : t;
}
function shHubSrv(name){
  const list = (ACT && ACT.shinri && ACT.shinri.servers && ACT.shinri.servers.list) || [];
  const k = shHubKey(name);
  return list.find(x => x.name === k) || null;
}
const shJoin = srv => srv && /^[\d.]+:\d+$/.test(srv.addr) ? "steam://connect/" + srv.addr : "";
function shinriParse(a){
  const o = { phase: null, stage: null, round: null, server: null, char: null, uid: null, lvl: null, party: null, queue: null,
              chapter: null, chapterName: null, hub: null, status: null, players: null, extra: [] };
  const lines = [a.details, a.state, a.assets && a.assets.large_text, a.assets && a.assets.small_text]
    .filter(t => typeof t === "string" && t.trim());
  const take = (k, v) => { if (v != null && v !== "" && o[k] == null) o[k] = String(v).trim(); };
  const seen = new Set();
  lines.forEach((line, li) => line.split(/\s+[·•|]\s+/).forEach(raw => {
    const p = raw.trim(); if (!p || seen.has(p.toLowerCase())) return; seen.add(p.toLowerCase());
    let m;
    if ((m = p.match(/^(?:раунд|round)\s*(\d+)/i))) return take("round", m[1]);
    if ((m = p.match(/^(?:сервер|server)\s+(.+)/i))) return take("server", m[1]);
    if ((m = p.match(/^UID\s*:?\s*(\S+)/i))) return take("uid", m[1]);
    if ((m = p.match(/^(?:ур\.?|уровень|lvl|level)\s*(\d+)/i))) return take("lvl", m[1]);
    if ((m = p.match(/^(?:пати из|party of)\s*(\d+)/i))) return take("party", m[1]);
    if ((m = p.match(/^(?:в очереди|in queue)\s*(.*)$/i))){ o.phase = o.phase || "queue"; return take("queue", m[1] || "…"); }
    if ((m = p.match(/^(?:игроков|players)\s*:?\s*(\d+)/i))) return take("players", m[1]);
    if ((m = p.match(/^(?:глава|chapter)\s*(\d+)\.?\s*(.*)$/i))){ take("chapter", m[1]); return take("chapterName", m[2]); }
    if (SH_STATUS.test(p)) return take("status", p);
    const st = SH_STAGES.find(s => s.toLowerCase() === p.toLowerCase());
    if (st) return take("stage", st);
    if (/shinri\s*(tracker|reviews)/i.test(p)) return;          // подпись значка трекера
    // остальное: в строке матча (state) первым идёт персонаж, в хабе — название хаба
    if (li === 0 && !o.stage && /(раунд|round)\s*\d/i.test(a.details || "")) return take("stage", p);   // незнакомое название стадии
    if (li === 0 && !o.hub && a.state && /UID/i.test(a.state) && /(ур\.|lvl)/i.test(a.state)) return take("hub", p);
    if (!o.char && li <= 2) return take("char", p);
    o.extra.push(p);
  }));
  // имя персонажа из адреса портрета, если в тексте его нет
  const img = String((a.assets && a.assets.large_image) || "");
  const fm = img.match(/\/rpc\/avatar\/([^/?#]+?)(?:\.png)?(?:[?#]|$)/i);
  let charFromImg = false;
  const fromImg = fm ? shinriChar(decodeURIComponent(fm[1])) : null;
  if (!o.char && fromImg){ o.char = fromImg.name; charFromImg = true; }
  else if (!o.char && fm && !/^(skin|character)/i.test(fm[1])){ o.char = decodeURIComponent(fm[1]).replace(/[_-]+/g, " "); charFromImg = true; }
  else if (o.char && /^(character|skin)\d|^skin_/i.test(o.char) && shinriChar(o.char)) o.char = shinriChar(o.char).name;
  o.info = shinriChar(o.char) || fromImg;
  if (o.stage || o.round || o.chapter || o.char && o.server) o.phase = "match";
  else if (/матч|match|загрузка|loading/i.test(o.status || "")) o.phase = "match";
  else if (o.queue != null || /ищет|looking|найдена|found|принимает|accepting/i.test(o.status || "")) o.phase = o.phase || "queue";
  else if (o.hub || /хаб|hub/i.test(o.status || "")) o.phase = "hub";
  else o.phase = o.phase || "menu";
  if (o.phase !== "match" && o.char){ if (!charFromImg) o.extra.unshift(o.char); o.char = null; }   // в хабе/меню это не персонаж
  return o;
}
function shinriImg(a){
  const big = asset(a, a.assets && a.assets.large_image), small = asset(a, a.assets && a.assets.small_image);
  const icon = (ownArt("Shinri Trial") || {}).icon || "";
  return { big: big || small || icon, badge: big ? (small || icon) : "" };
}
const SH_STAGE_CLS = { "подготовка к суду":"prep", "подготовка":"prep", "preparation":"prep", "расследование":"inv", "investigation":"inv",
  "классный суд":"trial", "class trial":"trial", "голосование":"vote", "voting":"vote", "казнь":"exec", "execution":"exec",
  "конец раунда":"end", "end of round":"end", "конец игры":"end", "end of game":"end", "день":"day", "day":"day", "ночь":"night", "night":"night" };
function shinriHTML(a){
  const s = a.shinri, cls = s.phase === "match" ? (SH_STAGE_CLS[String(s.stage || "").toLowerCase()] || "inv") : "end";
  const live = a.live || {};
  // в лобби вся карточка — «Зайти ко мне»: Steam откроет игру и подключит к этому лобби
  const tag = a.join ? `a href="${esc(a.join)}" title="Зайти ко мне в лобби (откроется Steam)"`
    : a.url ? `a href="${esc(a.url)}" target="_blank" rel="noopener" title="${esc(a.linkTitle || "")}"` : "div";
  const por = `<div class="por">${a.img ? `<img class="p" src="${esc(a.img)}" alt=""${a.fb ? ` data-fb="${esc(a.fb)}"` : ""} onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.remove()">` : ""}${a.badge ? `<img class="bd" src="${esc(a.badge)}" alt="" onerror="this.remove()">` : ""}</div>`;
  const stageSince = live.stage_since || null, matchSince = live.match_since || (a.ts && a.ts.start) || null;
  let stg = "";
  if (s.phase === "match"){
    const name = s.stage || "Матч";
    stg = `<div class="stg"><b>${esc(name)}${s.round ? " · раунд " + esc(s.round) : ""}</b>`
      + (stageSince ? `<span class="clk" data-since="${stageSince}"></span>` : "")
      + (matchSince ? `<small class="tm2" data-since="${matchSince}" data-pre="матч идёт "></small>` : "") + `</div>`;
  } else if (matchSince) stg = `<div class="stg"><small class="tm2" data-since="${matchSince}" data-pre="уже "></small></div>`;
  const chips = a.chips.filter(([c, t]) => !(s.phase === "match" && (t === s.stage || /^раунд /.test(t))));
  return `<${tag} class="shm s-${cls} rv in">${por}<div class="t"><em>Shinri Trial · ${esc(a.label)}${a.url && !a.join ? " ↗" : ""}</em>
    <strong>${esc(a.title)}</strong>${a.quote ? `<q class="qt">${esc(a.quote)}</q>` : ""}${stg}
    ${chips.length ? `<div class="chips">${chips.map(([c,t]) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
    ${a.join ? `<span class="shjoin">▶ Зайти ко мне</span>` : ""}</div></${a.url || a.join ? "a" : "div"}>`;
}
function shinriCard(a){
  const s = shinriParse(a), im = shinriImg(a);
  const label = { match: "В матче", queue: "Ищет игру", hub: "В лобби", menu: "В игре" }[s.phase];
  let title, chips = [], quote = "";
  if (s.phase === "match"){
    title = s.char ? "Играет за " + s.char : (s.status || "Идёт матч");
    if (s.char && s.info) quote = shQuote(s.info, s.stage);
    if (s.stage) chips.push(["hot", s.stage]);
    if (s.round) chips.push(["", "раунд " + s.round]);
    if (s.chapter) chips.push(["", "глава " + s.chapter + (s.chapterName ? ". " + s.chapterName : "")]);
    if (s.players) chips.push(["", s.players + " игроков"]);
    if (s.server) chips.push(["", "сервер " + s.server]);
  } else if (s.phase === "queue"){
    title = s.queue && s.queue !== "…" ? "В очереди " + s.queue : (s.status || "Ищет игру");
  } else if (s.phase === "hub"){
    title = s.hub ? shHubKey(s.hub) : (s.status || "В лобби");
    var srv = s.hub ? shHubSrv(s.hub) : null;
    if (srv && srv.max) chips.push(["", srv.players + " из " + srv.max + " в лобби"]);
  } else title = s.status || a.details || "В главном меню";
  if (s.phase !== "match" && s.status && s.status !== title) chips.push(["hot", s.status]);
  if (s.lvl) chips.push(["", "ур. " + s.lvl]);
  if (s.party && +s.party > 1) chips.push(["", "пати из " + s.party]);
  s.extra.forEach(t => chips.push(["", t]));
  const url = s.uid ? `${SHINRI_URL}/p/${encodeURIComponent(s.uid)}` : `${SHINRI_URL}/`;
  const join = s.phase === "hub" && srv ? shJoin(srv) : "";
  return { kind: 0, app: "Shinri Trial · " + label, label, live: a.shinri || null, title, chips, quote, img: im.big, badge: im.badge, fb: (ownArt("Shinri Trial") || {}).header, ts: a.timestamps, url, join,
           linkTitle: s.uid ? "Профиль на Shinri Reviews" : "Shinri Reviews", shinri: s };
}



/* ===== бот выключен: показываем последнее известное, а не пустой блок ===== */
let STALE_P = null;
function lastSeenItems(){
  const out = [];
  const u = STALE_P && STALE_P.user, at = STALE_P && STALE_P.at;
  if (u && at && u.discord_status !== 'offline'){            // что было в статусе в момент последнего обновления
    const acts = (u.activities || []).filter(a => a.type !== 4);
    const sh = acts.find(isShinri), game = acts.find(isGame), mus = acts.find(a => a.type === 2 && a.details), vid = acts.find(a => a.type === 3);
    if (sh){ const s = shinriParse(sh); const im = shinriImg(sh);
      out.push({ t: at, k: "Играл", app: "Shinri Trial", title: s.phase === "match" && s.char ? "Shinri Trial — за " + s.char : "Shinri Trial",
        sub: s.phase === "match" ? [s.stage, s.round ? "раунд " + s.round : ""].filter(Boolean).join(" · ") : "", img: im.big, fb: (ownArt("Shinri Trial") || {}).icon }); }
    else if (game) out.push({ t: at, k: "Играл", app: game.name, title: game.roblox && game.roblox.name ? game.roblox.name : game.name,
      sub: game.roblox ? "Roblox" : (game.details || ""), img: (game.roblox && game.roblox.icon) || asset(game, game.assets && game.assets.large_image) || (game.art && game.art.header) || (ownArt(game.name) || {}).header || "" });
    if (mus) out.push({ t: at - 1, k: "Слушал", app: mus.name, title: mus.details, sub: mus.state || "", img: asset(mus, mus.assets && mus.assets.large_image) });
    if (vid && (vid.details || vid.state)) out.push({ t: at - 2, k: "Смотрел", app: vid.name, title: vid.details || vid.state, sub: vid.details ? vid.state || "" : "", img: asset(vid, vid.assets && vid.assets.large_image) });
  }
  const m = ACT && ACT.shinri && ACT.shinri.matches && ACT.shinri.matches[0];
  if (m) out.push({ t: m.end, k: "Играл", app: "Shinri Trial", title: "Shinri Trial" + (m.char ? " — за " + m.char : ""),
    sub: [m.round ? "дошёл до " + m.round + " раунда" : "", hm(Math.max(1, Math.round((m.end - m.start) / 60000)))].filter(Boolean).join(" · "),
    img: shAvatar(m.charId || (shinriChar(m.char) || {}).id), fb: (ownArt("Shinri Trial") || {}).icon });
  const tr = ((ACT && ACT.music && ACT.music.tracks) || []).find(x => x && x.title && !isLyric(x.title) && !isVideoFile(x.title, x.artist));
  if (tr) out.push({ t: tr.time, k: "Слушал", app: tr.app || "музыка", title: tr.title, sub: tr.artist || "", img: tr.cover || "" });
  // самое свежее — первым; одинаковые (статус и запись о том же матче) не повторяем
  const seen = new Set();
  return out.filter(x => x.t && x.title).sort((a, b) => b.t - a.t).filter(x => { const k = x.k + x.title; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 2);
}
function renderLastSeen(){
  const box = $('acts'); if (!box || !STALE_P) return;
  const items = lastSeenItems();
  const note = '<div class="idle-msg">Сейчас нет связи с моим компьютером — показываю последнее, что видел.</div>';
  if (!items.length){ box.innerHTML = '<div class="idle-msg">Сейчас нет связи с моим компьютером, поэтому не видно, что я делаю.</div>'; return; }
  box.innerHTML = items.map((a, i) => {
    const img = a.img || a.fb ? `<img src="${esc(a.img || a.fb)}" alt=""${a.fb && a.img ? ` data-fb="${esc(a.fb)}"` : ""} onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.remove()">` : "";
    return `<div class="act last rv in" style="--k:var(--faint)">${img}<div class="t"><em>${i ? "До этого" : "Последний раз"} · ${esc(a.k.toLowerCase())} · ${esc(ago(a.t))}</em>
      <strong>${esc(a.title)}</strong>${a.sub ? `<p>${esc(a.sub)}</p>` : ""}</div></div>`;
  }).join("") + note;
  const first = items[0];
  $('playing').classList.remove('on');
}

/* ===== «Могу ли я поговорить»: по Discord-статусу, игре и голосовому ===== */
function talkState(){
  if (!P) return null;
  const st = P.discord_status || "offline", acts = P.activities || [];
  const sh = acts.find(a => a.type !== 4 && isShinri(a)), shs = sh ? shinriParse(sh) : null;
  const game = acts.find(isGame), voice = VOICE && VOICE.people && VOICE.people.some(p => p.me);
  const stream = acts.some(a => a.type === 1) || (VOICE && VOICE.people && VOICE.people.some(p => p.me && p.stream));
  const DM = `https://discord.com/users/${DISCORD_ID}`;
  if (st === "offline") return { t: "не в сети — напиши, отвечу позже", c: "#8492a6", url: DM };
  if (st === "dnd") return { t: "не беспокоить — отвечу позже", c: "#f23f43" };
  if (stream) return { t: "стримлю — отвечу после", c: "#a78bfa", live: true };
  if (shs && shs.phase === "match"){
    const hot = /суд|trial|голосов|voting|казнь|execution/i.test(shs.stage || "");
    return { t: hot ? "в разгаре суда — не отвечу" : "в матче — не отвечу", c: hot ? "#ff4d6d" : "#ffb020", live: true };
  }
  if (shs && (shs.phase === "queue" || shs.phase === "hub")) return { t: "между матчами — отвечу быстро", c: "#ffd36b", url: DM };
  if (game) return { t: `играю в ${game.roblox && game.roblox.name ? game.roblox.name : game.name} — отвечу позже`, c: "#ffb020", live: true };
  if (voice) return { t: "в голосовом — можно позвать", c: "#66e0ff", url: DM };
  if (st === "idle") return { t: "отошёл — отвечу, когда вернусь", c: "#f0b232", url: DM };
  return { t: "свободен — пиши", c: "#23a55a", url: DM, live: true };
}
function renderTalk(){
  const el = $('talk'); if (!el) return;
  const s = talkState();
  if (!s){ el.hidden = true; return; }
  el.hidden = false; el.textContent = s.t; el.style.setProperty('--tk', s.c); el.classList.toggle('live', !!s.live);
  if (s.url){ el.href = s.url; el.title = "Написать в Discord"; } else { el.removeAttribute('href'); el.title = ""; }
}
function renderNow(){
  if (!P) return;
  try { renderTalk(); } catch(e){}
  const u = P.discord_user || {};
  $('nm').textContent = u.global_name || u.username || "SevereClaw";
  $('av').src = userAv(u, 256);
  const st = P.discord_status || "offline";
  $('st').className = st;
  const custom = (P.activities||[]).find(a => a.type === 4);
  $('stt').textContent = ST_NAME[st] + (custom && custom.state ? " · " + custom.state : "");
  (P.activities||[]).forEach(a => { if (isGame(a) && ownArt(a.name)) a.art = Object.assign({}, a.art, ownArt(a.name), { hero: null, appid: "own:" + a.name }); });
  const shinri = (P.activities||[]).find(a => a.type !== 4 && isShinri(a));
  const games = (P.activities||[]).filter(isGame);
  setGameBg(shinri ? { name: "Shinri Trial", art: Object.assign({}, ownArt("Shinri Trial"), { hero: null, appid: "own:Shinri Trial" }) }
                   : games.find(g => g.art) || games[0]);
  // не играю, но слушаю музыку или что-то смотрю — на фоне тихо крутятся ролики
  const acts0 = (P.activities || []).filter(a => a.type !== 4 && !isVpn(a));
  setChillBg(!shinri && !games.length && P.discord_status !== 'offline' &&
    acts0.some(a => (a.type === 2 || a.type === 3) && !isPaused(a)));
  const shCard = shinri ? shinriCard(shinri) : null;
  if (shCard){
    const s = shCard.shinri;
    $('playing').textContent = "Сейчас играет в Shinri Trial" + (s.phase === "match" && s.char ? " за " + s.char : "");
  }
  const acts = (P.activities||[]).filter(a => a.type !== 4 && a.type !== 2 && !(shinri && (a === shinri || isGmod(a))))
    .sort((x,y) => isVpn(x) - isVpn(y)).map(a => ({
    kind:isVpn(a) ? "vpn" : a.type, title:a.details || a.name,
    sub:[a.details ? a.state : "", a.details ? "" : a.state].filter(Boolean).join(" · ") || (a.details ? a.name : (a.source === 'steam' ? "в Steam" : "")),
    img: (a.roblox && (a.roblox.icon || a.roblox.thumb)) || asset(a, a.assets && a.assets.large_image) || (a.art && a.art.header) || "", ts:a.timestamps, app:a.name,
    url: a.roblox && a.roblox.url ? a.roblox.url : a.type === 3 && (a.details || a.state) ? videoUrl(a) : null,
    linkTitle: a.roblox && a.roblox.url ? "Открыть в Roblox" : null, paused: isPaused(a) })).map(x => x.paused ? Object.assign(x, { title: unpause(x.title) || x.title, sub: unpause(x.sub) }) : x);
  if (shCard) acts.unshift(shCard);
  const box = $('acts');
  renderMusic();
  if (!acts.length){ box.innerHTML = (P.activities||[]).some(a => a.type === 2) ? "" : `<div class="idle-msg">${st === "offline" ? "Сейчас не в сети." : "Сейчас ничего не запущено."}</div>`; return; }
  box.innerHTML = acts.map(a => {
    if (a.shinri) return shinriHTML(a);
    let [label,color] = KIND[a.kind] || ["Занят","#66e0ff"];
    if (a.paused) label = ({3:"⏸ Смотрел", 2:"⏸ Слушал", 1:"⏸ Стримил"})[a.kind] || label;
    let img = a.img ? `<img src="${esc(a.img)}" alt=""${a.fb ? ` data-fb="${esc(a.fb)}"` : ""} onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.remove()">` : "";
    if (a.badge) img = `<div class="pic">${img}<img class="bd" src="${esc(a.badge)}" alt="" onerror="this.remove()"></div>`;
    const chips = a.chips && a.chips.length ? `<div class="chips">${a.chips.map(([c,t]) => `<span${c?` class="${c}"`:""}>${esc(t)}</span>`).join("")}</div>` : "";
    const bar = !a.paused && a.ts && a.ts.start && a.ts.end ? `<div class="bar"><u data-s="${a.ts.start}" data-e="${a.ts.end}"></u></div>` : "";
    const tm = !a.paused && a.ts && a.ts.start ? `<div class="tm" data-s="${a.ts.start}" ${a.ts.end?`data-e="${a.ts.end}"`:""}></div>` : "";
    const tag = a.url ? `a href="${esc(a.url)}" target="_blank" rel="noopener" title="${esc(a.linkTitle || "Открыть видео")}"` : 'div';
    return `<${tag} class="act rv in" style="--k:${color}">${img}<div class="t"><em>${label} · ${esc(a.app)}${a.url ? ' ↗' : ''}</em>
      <strong>${esc(a.title)}</strong>${a.quote?`<q class="qt">${esc(a.quote)}</q>`:""}${a.sub?`<p>${esc(a.sub)}</p>`:""}${chips}${bar}${tm}</div></${a.url ? 'a' : 'div'}>`;
  }).join('');
  tickNow();
}
function tickNow(){
  const now = Date.now();
  document.querySelectorAll('.bar u').forEach(b => b.style.width = Math.min(100,(now-b.dataset.s)/(b.dataset.e-b.dataset.s)*100)+"%");
  document.querySelectorAll('.tm').forEach(t => t.textContent = t.dataset.e
    ? fmt(now - t.dataset.s) + " / " + fmt(t.dataset.e - t.dataset.s) : "уже " + fmt(now - t.dataset.s));
  document.querySelectorAll('.shm .clk').forEach(t => t.textContent = fmt(now - t.dataset.since));
  document.querySelectorAll('.shm .tm2').forEach(t => t.textContent = (t.dataset.pre || "") + fmt(now - t.dataset.since));
}
setInterval(tickNow, 1000);

/* фон игры */
let bgKey = "", bgFront = "gbA";
const loadImg = url => new Promise(ok => { if (!url) return ok(false); const i = new Image(); i.onload = () => ok(i.naturalWidth > 300); i.onerror = () => ok(false); i.src = url; });
/* ===== тема под игру: акцентный цвет всего сайта ===== */
const ACC_DEFAULT = "#66e0ff";
const GAME_THEME = [                     // свои цвета для игр; остальные — по цвету арта игры
  [/shinri/i, "#f0c040"],                // Shinri Trial / Shinri Tracker — золото
  [/^roblox$/i, "#3ddc84"],              // Roblox — зелёный
  [/^osu!?$/i, "#ff66aa"],
  [/persona\s*3/i, "#4aa8ff"], [/persona\s*4/i, "#ffd23f"], [/persona\s*5/i, "#ff2a3c"],
  [/garry'?s\s*mod/i, "#4fa3ff"],
];
const accCache = new Map();
// цвет арта: средний цвет самых насыщенных пикселей, подтянутый до читаемой яркости на тёмном фоне
function artColor(url){
  if (!url) return Promise.resolve(null);
  if (accCache.has(url)) return Promise.resolve(accCache.get(url));
  return new Promise(ok => {
    const im = new Image(); im.crossOrigin = "anonymous";
    im.onload = () => { let c = null;
      try {
        const cv = document.createElement('canvas'); cv.width = cv.height = 40;
        const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 40, 40);
        const d = x.getImageData(0, 0, 40, 40).data, px = [];
        for (let i = 0; i < d.length; i += 4){ const r = d[i], g = d[i+1], b = d[i+2], mx = Math.max(r,g,b), mn = Math.min(r,g,b);
          if (mx > 40) px.push([r, g, b, (mx - mn) / mx * mx]); }
        px.sort((a, b) => b[3] - a[3]);
        const top = px.slice(0, Math.max(20, px.length / 6 | 0));
        if (top.length && top[0][3] > 30){ const m = [0,1,2].map(k => top.reduce((s, p) => s + p[k], 0) / top.length); c = readable(m); }
      } catch(e){}                          // картинка без CORS — цвет не узнать
      accCache.set(url, c); ok(c); };
    im.onerror = () => { accCache.set(url, null); ok(null); };
    im.src = url;
  });
}
function readable([r, g, b]){              // HSL: насыщенность ≥ .55, светлота .62–.7
  r/=255; g/=255; b/=255; const mx = Math.max(r,g,b), mn = Math.min(r,g,b), l0 = (mx+mn)/2, dd = mx - mn;
  let h = 0; if (dd){ h = mx === r ? ((g-b)/dd) % 6 : mx === g ? (b-r)/dd + 2 : (r-g)/dd + 4; h *= 60; if (h < 0) h += 360; }
  const s = Math.max(.55, dd ? dd / (1 - Math.abs(2*l0 - 1)) : 0), l = Math.min(.7, Math.max(.62, l0));
  return `hsl(${Math.round(h)} ${Math.round(s*100)}% ${Math.round(l*100)}%)`;
}
let accKey = null;
async function setTheme(game){
  const name = game ? String(game.name || "") : "";
  const art = game && game.art ? (game.art.header || game.art.background) : null;
  const key = name + "|" + (art || "");
  if (key === accKey) return; accKey = key;
  let c = null;
  if (game){ const t = GAME_THEME.find(([re]) => re.test(name)); c = t ? t[1] : await artColor(art); }
  if (accKey !== key) return;
  themeLock = c || null;
  if (c) paint(c, hueShift(c, 42), 1.8); else { paint(...(isDarkHour() ? DARK_HOUR : PALETTES[palIdx]), 2.4); }
}

/* ===== живая палитра: два цвета темы (--acc и --acc2) плавно перетекают друг в друга.
   Пока я ни во что не играю — сайт сам медленно переходит между палитрами в духе Persona;
   запустил игру — всё мягко уходит в её цвета. */
const PALETTES = [         // Persona 3 Reload: лунная синева, море, лаванда
  ["#3ad5ff", "#2f6bff"],   // лунный голубой → лазурь
  ["#5ee0ff", "#8a7dff"],   // аква → лаванда
  ["#1fb6ff", "#14e0c4"],   // глубокая синь → бирюза
  ["#8fdcff", "#3a7bff"],   // светлое небо → синий
  ["#45a8ff", "#b48cff"],   // синий → сиреневый
];
// «Тёмный час» (00:00–01:00): зелёная луна, как в P3
const DARK_HOUR = ["#4dff9e", "#d4ff5a"];
const isDarkHour = () => new Date().getHours() === 0;
let themeLock = null, palIdx = 0;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
function toRgb(c){ const x = toRgb.cx || (toRgb.cx = document.createElement('canvas').getContext('2d')); x.fillStyle = '#000'; x.fillStyle = c;
  const v = x.fillStyle; if (v[0] === '#') return [1,3,5].map(i => parseInt(v.slice(i, i+2), 16)); return (v.match(/[\d.]+/g) || [0,0,0]).slice(0,3).map(Number); }
function hueShift(c, deg){
  let [r, g, b] = toRgb(c).map(v => v/255); const mx = Math.max(r,g,b), mn = Math.min(r,g,b), l = (mx+mn)/2, d = mx - mn;
  let h = 0, s = d ? d / (1 - Math.abs(2*l - 1)) : 0;
  if (d){ h = mx === r ? ((g-b)/d) % 6 : mx === g ? (b-r)/d + 2 : (r-g)/d + 4; h *= 60; }
  return `hsl(${Math.round((h + deg + 360) % 360)} ${Math.round(Math.max(.6, s)*100)}% ${Math.round(Math.min(.72, Math.max(.6, l))*100)}%)`;
}
function paint(a, b, sec){
  const r = document.documentElement.style;
  r.setProperty('--tdur', (REDUCED ? 0 : sec) + 's');
  r.setProperty('--acc', a); r.setProperty('--acc2', b);
}
setInterval(() => {
  const dh = isDarkHour();
  document.documentElement.classList.toggle('dark-hour', dh);
  if (themeLock || REDUCED || document.hidden) return;
  if (dh){ paint(...DARK_HOUR, 4); return; }
  palIdx = (palIdx + 1) % PALETTES.length;
  paint(...PALETTES[palIdx], 7);
}, 11000);
document.documentElement.classList.toggle('dark-hour', isDarkHour());
paint(...(isDarkHour() ? DARK_HOUR : PALETTES[0]), 0);       // сразу в палитру P3R (или «Тёмного часа»)

/* ===== фон-видео (без звука), пока я слушаю музыку или смотрю что-то, но не играю ===== */
const BG_CLIPS = ["art/bg/bg1", "art/bg/bg2", "art/bg/bg3", "art/bg/bg4", "art/bg/bg5", "art/bg/bg6", "art/bg/bg7"];
let chillOn = false, chillIdx = Math.floor(Math.random() * BG_CLIPS.length);
// широкие ролики на обычном экране обрезаются по бокам — держим в кадре главное
const BG_POS = { "art/bg/bg6": "18% 50%" };
function chillLoad(v, c, play){
  v.poster = c + ".jpg"; v.style.objectPosition = BG_POS[c] || "";
  const lite = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  if (lite){ v.removeAttribute('src'); v.load(); return; }            // экономия трафика / без движения — только картинка
  v.src = c + ".mp4"; if (play) v.play().catch(() => {});
}
function setChillBg(on){
  const w = $('bgvw'), v = $('bgv'); if (!w || !v || on === chillOn) return;
  chillOn = on;
  if (on){
    const c = BG_CLIPS[chillIdx];
    chillLoad(v, c, true); w.classList.add('on');
    setTheme({ name: "", art: { header: c + ".jpg" } });                 // акцент сайта — под ролик
  } else {
    w.classList.remove('on');
    setTimeout(() => { if (!chillOn){ v.pause(); v.removeAttribute('src'); v.load(); } }, 1700);
  }
}
// ролик кончился — плавно следующий
$('bgv') && $('bgv').addEventListener('ended', () => {
  const v = $('bgv'); if (!chillOn) return;
  chillIdx = (chillIdx + 1) % BG_CLIPS.length;
  v.classList.add('sw');
  setTimeout(() => { chillLoad(v, BG_CLIPS[chillIdx], true); setTheme({ name: "", art: { header: BG_CLIPS[chillIdx] + ".jpg" } });
    v.addEventListener('playing', () => v.classList.remove('sw'), { once: true }); setTimeout(() => v.classList.remove('sw'), 1500); }, 450);
});
document.addEventListener('visibilitychange', () => { const v = $('bgv'); if (v && chillOn && v.src) document.hidden ? v.pause() : v.play().catch(() => {}); });

async function setGameBg(game){
  setTheme(game);
  const art = game && game.art;
  const key = art ? String(art.appid || art.background || "") : "";
  $('playing').classList.toggle('on', !!game);
  if (game) $('playing').textContent = "Сейчас играет в " + (game.roblox && game.roblox.name ? game.roblox.name + " (Roblox)" : game.name);
  if (key === bgKey) return;
  bgKey = key;
  const front = $(bgFront), back = $(bgFront === "gbA" ? "gbB" : "gbA");
  if (!art){ front.classList.remove('on'); back.classList.remove('on'); return; }
  let url = null;
  for (const u of [art.hero, art.background, art.header]) { if (await loadImg(u)) { url = u; break; } }
  if (bgKey !== key) return;
  if (!url){ front.classList.remove('on'); return; }
  back.style.backgroundImage = `url("${url.replace(/"/g,'%22')}")`;
  back.classList.add('on'); front.classList.remove('on');
  bgFront = back.id;
}

/* друзья */
function friendLine(d){
  const sh = (d.activities||[]).find(x => x.type !== 4 && isShinri(x));
  if (sh){ const s = shinriParse(sh);
    return [KIND[0], "Shinri Trial" + (s.phase === "match" ? (s.char ? " · за " + s.char : " · в матче") + (s.stage ? " · " + s.stage : "")
                                       : s.phase === "queue" ? " · ищет игру" : s.phase === "hub" ? " · в лобби" : "")]; }
  const a = (d.activities||[]).find(x => x.type !== 4 && !isVpn(x)) || (d.activities||[]).find(x => x.type !== 4);
  if (a) return [KIND[isVpn(a) ? "vpn" : a.type] || ["Занят","#66e0ff"], a.name + (a.details ? " · " + a.details : "")];
  const c = (d.activities||[]).find(x => x.type === 4);
  return [null, c && c.state ? c.state : ST_NAME[d.discord_status || "offline"]];
}
function renderFriend(f, i, d){
  const u = d && d.discord_user;
  const name = f.name || (u && (u.global_name || u.username)) || "Друг #" + (i+1);
  let line = "Discord", k = null, st = "unknown";
  if (d){ st = d.discord_status || "offline"; const [kk, l] = friendLine(d); line = kk ? kk[0] + ": " + l : l; k = kk && kk[1]; }
  $('fr' + i).innerHTML = `<div class="ava"><img src="${esc(u ? userAv(u) : defAv(f.id))}" alt=""><i class="${st}"></i></div>
    <div class="t"><b>${esc(name)}</b><small class="${k?'k':''}" ${k?`style="--k:${k}"`:''}>${esc(line)}</small></div><span class="ar">→</span>`;
}
let frKey = "";
function buildFriends(list){
  const key = JSON.stringify(list);
  if (key === frKey) return;
  frKey = key; FRIENDS = list;
  $('fr').innerHTML = FRIENDS.length ? FRIENDS.map((f,i) => `<a class="row" id="fr${i}" href="https://discord.com/users/${esc(f.id)}" target="_blank" rel="noopener"></a>`).join('')
    : `<div class="idle-msg" style="margin:0;padding:14px">Пока пусто.</div>`;
  FRIENDS.forEach((f,i) => renderFriend(f, i, null));
}
buildFriends(FRIENDS);

/* ================= гости ================= */
const VIA = { discord:["Discord","ds"], telegram:["Telegram","tg"], steam:["Steam","st"] };
const SRC = { tg:"Telegram", ds:"Discord", vk:"VK", tt:"TikTok", yt:"YouTube", steam:"Steam", gh:"GitHub", search:"поиск", direct:"напрямую", other:"с других сайтов" };
function ago(t){
  const s = (Date.now() - t)/1000;
  if (s < 90) return "только что";
  if (s < 3600) return Math.round(s/60) + " мин назад";
  if (s < 86400) return Math.round(s/3600) + " ч назад";
  return new Date(t).toLocaleDateString('ru-RU', {day:'numeric', month:'short'});
}
function renderGuests(v){
  const list = (v && v.guests) || [];
  $('gl').innerHTML = list.length ? list.slice(0, 40).map(g => {
    const [vn, vi] = VIA[g.via] || ["", ""];
    return `<a class="g" ${g.url?`href="${esc(g.url)}" target="_blank" rel="noopener"`:''} data-tip="${esc(g.name)} · ${esc(vn)} · ${esc(ago(g.time))}" style="animation-delay:-${(Math.random()*4).toFixed(2)}s">
      <img src="${esc(g.avatar || "")}" alt="" onerror="this.src='https://cdn.discordapp.com/embed/avatars/0.png'">
      ${vi ? `<span class="via">${ICONS[vi]}</span>` : ""}</a>`;
  }).join('') : `<div class="gempty">${'<i></i>'.repeat(6)}<span>Здесь пока пусто — твоя аватарка может стать первой</span></div>`;
  const n = $('gN'); if (n) n.textContent = list.length ? `Уже отметились: ${list.length}` : '';
  if (v && v.stats){
    GUEST_STATS = v.stats;
    const s = v.stats, src = Object.entries(s.bySourceToday || {}).sort((a,b) => b[1]-a[1]).slice(0,4)
      .map(([k,n]) => `${esc(SRC[k] || k)} ${n}`).join(' · ');
    const w = s.who || {}, wn = (w.friend||0) + (w.acq||0) + (w.stranger||0);
    const who = wn ? `<br>Ответили, кто они мне: друзья <b>${w.friend||0}</b> · знакомые <b>${w.acq||0}</b> · незнакомцы <b>${w.stranger||0}</b>` : '';
    $('gs').innerHTML = `Сегодня заходили <b>${s.today||0}</b> · всего <b>${s.total||0}</b>${src ? ' · ' + src : ''}${who}`;
  }
}
renderGuests(null);

/* События для бота (заходы, отзывы, вопросы, отметки). С 16.12.2026 ntfy.sh не принимает сообщения
   со страниц других сайтов, поэтому они идут в вебхук Discord: его адрес бот кладёт в presence.json
   (site.inbox), сам читает сообщения оттуда и сразу стирает. multipart/form-data — без лишнего
   предварительного запроса, и так же работает sendBeacon, когда страницу закрывают. */
let inboxReady, inboxUrl = null;
const inboxP = new Promise(ok => { inboxReady = ok; });
setTimeout(() => inboxReady(null), 20000);            // бот давно не публиковал адрес — не ждём вечно
function setInbox(url){ if (url && /^https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(url)){ inboxUrl = url; inboxReady(url); } }
function inboxBody(payload){
  const fd = new FormData();
  fd.append('payload_json', JSON.stringify({ content: JSON.stringify(payload).slice(0, 1990), username: 'severeclaw.github.io', allowed_mentions: { parse: [] } }));
  return fd;
}
const evId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
async function ntfy(payload, beacon){
  if (store.get('me') === '1' && /^(visit|leave)$/.test(payload.t)) return;      // мои собственные заходы не считаем
  payload = Object.assign({ e: evId() }, payload);
  const url = inboxUrl || await inboxP;
  if (!url) return;
  if (beacon && navigator.sendBeacon && navigator.sendBeacon(url, inboxBody(payload))) return;
  for (let i = 0; i < 3; i++){
    try {
      const r = await fetch(url, { method: "POST", body: inboxBody(payload), keepalive: !!beacon });
      if (r.status !== 429) return;
      const w = +(r.headers.get('retry-after') || 1); await new Promise(ok => setTimeout(ok, Math.min(5, w) * 1000 + 200));
    } catch(e){ return; }                               // Discord недоступен (например, без VPN) — молча
  }
}
/* откуда пришёл гость: ссылка с ?from=, адрес предыдущей страницы или встроенный браузер приложения.
   source.how — как поняли: link (?from=), ref (адрес страницы), app (браузер внутри Telegram/Discord/VK/Steam) */
function source(){
  const q = new URLSearchParams(location.search).get('from');
  if (q){ source.how = "link"; return SRC[q] ? q : "other"; }
  let h = ""; try { h = new URL(document.referrer).hostname; } catch(e){}
  if (h === location.hostname) return null;
  const u = navigator.userAgent;
  // встроенные браузеры приложений чаще всего не сообщают, с какой страницы пришли
  const app = window.TelegramWebviewProxy || /Telegram/i.test(u) ? "tg" : /Discord/i.test(u) ? "ds" : /VKAndroidApp|vkclient/i.test(u) ? "vk"
    : /Valve Steam|Steam Client/i.test(u) ? "steam" : /musical_ly|TikTok|BytedanceWebview/i.test(u) ? "tt" : "";
  if (h){
    source.how = "ref";
    if (/(^|\.)t\.me$|telegram/.test(h)) return "tg";
    if (/discord/.test(h)) return "ds";
    if (/(^|\.)vk\.(com|ru)$|vkontakte|vk\.me$/.test(h)) return "vk";
    if (/tiktok/.test(h)) return "tt";
    if (/youtube|youtu\.be/.test(h)) return "yt";
    if (/steam/.test(h)) return "steam";
    if (/github/.test(h)) return "gh";
    if (/google|yandex|bing|duckduckgo|ya\.ru/.test(h)) return "search";
    if (!app) return "other";
  }
  if (app){ source.how = "app"; return app; }
  return "direct";
}
function browser(){
  const u = navigator.userAgent;
  return /YaBrowser|Yowser/.test(u) ? "Яндекс" : /SamsungBrowser/.test(u) ? "Samsung" : /OPR\/|Opera/.test(u) ? "Opera" : /Edg\//.test(u) ? "Edge"
    : /Telegram/i.test(u) || window.TelegramWebviewProxy ? "Telegram" : /Discord/i.test(u) ? "Discord" : /VKAndroidApp|vkclient/i.test(u) ? "VK"
    : /Valve Steam|Steam Client/i.test(u) ? "Steam"
    : /Firefox|FxiOS/.test(u) ? "Firefox" : /Chrome|CriOS/.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : "?";
}
function device(){
  const u = navigator.userAgent;
  return /Android/.test(u) ? "Android" : /iPhone|iPad/.test(u) ? "iOS" : /Windows/.test(u) ? "Windows" : /Mac/.test(u) ? "Mac" : /Linux/.test(u) ? "Linux" : "?";
}
/* ?me=1 — это я: мои заходы не считаются и не приходят в Discord (?me=0 — снова считать) */
(function(){ const me = new URLSearchParams(location.search).get('me'); if (me === '1' || me === '0'){ store.set('me', me); toast(me === '1' ? 'Твои заходы больше не считаются' : 'Заходы снова считаются'); } })();
/* примерно откуда гость: страна и город по IP (сам IP никуда не уходит — только названия).
   Основной сервис отдаёт по-русски, запасной — по-английски. Ждём не дольше 2,5 с; на сессию запоминаем.
   vpn: пояс браузера не совпадает с поясом по IP — скорее всего VPN или прокси, и место — не настоящее */
async function geo(){
  try { const c = JSON.parse(sessionStorage.getItem('geo') || 'null'); if (c) return c; } catch(e){}
  const get = (u, t = 2500) => Promise.race([fetch(u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null), new Promise(ok => setTimeout(() => ok(null), t))]);
  let g = null;
  const a = await get('https://ipwho.is/?lang=ru&fields=success,country,country_code,region,city,timezone');
  if (a && a.success) g = { cc: a.country_code, country: a.country, region: a.region, city: a.city, tzg: a.timezone && a.timezone.id };
  else {
    const b = await get('https://get.geojs.io/v1/ip/geo.json');
    if (b && b.country_code) g = { cc: b.country_code, country: b.country, region: b.region, city: b.city, tzg: b.timezone };
  }
  if (!g) return null;
  // сравниваем смещение от UTC сейчас: разные названия поясов с одним временем — не VPN
  const off = z => { try { const p = new Intl.DateTimeFormat('en-US', { timeZone: z, timeZoneName: 'longOffset' }).formatToParts(new Date()).find(x => x.type === 'timeZoneName');
    const m = /GMT([+-])(\d{2}):?(\d{2})?/.exec(p && p.value || ''); return m ? (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +(m[3] || 0)) : (p && p.value === 'GMT' ? 0 : null); } catch(e){ return null; } };
  const og = g.tzg ? off(g.tzg) : null;
  g.vpn = og !== null && og !== -new Date().getTimezoneOffset();
  delete g.tzg;
  try { sessionStorage.setItem('geo', JSON.stringify(g)); } catch(e){}
  return g;
}

(async function logVisit(){
  const src = source();
  if (!src) return;
  const last = +store.get('visitAt') || 0;
  if (Date.now() - last < 30*60*1000) return;          // одного человека считаем раз в полчаса
  store.set('visitAt', Date.now());
  let vid = store.get('vid'); const back = !!vid;
  if (!vid){ vid = Math.random().toString(36).slice(2, 12); store.set('vid', vid); }
  let ref = ""; try { ref = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch(e){}
  let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch(e){}
  trackStay(vid);
  ntfy({ t:"visit", src, dev:device(), br:browser(), mob: matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600,
    scr: screen.width + "x" + screen.height, back, vid, lang:(navigator.language||"").slice(0,5), tz, ref: ref === location.hostname ? "" : ref,
    how: source.how || "", at: location.hash.slice(1, 20), geo: await geo() });
})();

/* что гость делал на сайте: сколько пробыл (только пока вкладка открыта), какие разделы видел,
   что нажимал, как далеко долистал — уходит боту, когда страницу сворачивают или закрывают */
function trackStay(vid){
  const t0 = Date.now(); let shown = 0, since = document.hidden ? 0 : t0, depth = 0, sentAt = 0;
  const seen = new Set(), clicks = [];
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) seen.add(e.target.id); }), SEC_SEEN);
  document.querySelectorAll('main section[id]').forEach(s => io2.observe(s));
  addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; if (h > 0) depth = Math.max(depth, Math.round(scrollY / h * 100)); }, { passive: true });
  document.addEventListener('click', e => {
    const el = e.target.closest('a[href], button'); if (!el || clicks.length >= 12) return;
    let label = (el.querySelector('b')?.textContent || el.textContent || '').replace(/\s+/g, ' ').trim();
    const card = el.closest('.pj'); if (card) label += ' · ' + (card.querySelector('h3')?.textContent || card.dataset.repo);
    const row = el.closest('.row'); if (row) label = (row.querySelector('b')?.textContent || '') + ' ' + (row.querySelector('small')?.textContent || '');
    if (label) clicks.push(label.slice(0, 46));
  }, true);
  const send = () => {
    if (since){ shown += Date.now() - since; since = 0; }
    if (Date.now() - sentAt < 15000 || shown < 3000) return;
    sentAt = Date.now();
    ntfy({ t: "leave", vid, dur: shown, seen: [...seen], clicks: [...new Set(clicks)], depth }, true);
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) send(); else since = Date.now(); });
  addEventListener('pagehide', send);
}


/* опрос «кто ты мне» — только при первом заходе */
(function whoAsk(){
  if (store.get('whoAsked')) return;
  const el = $('ask');
  const thanks = { friend: "Рад тебя видеть!", acq: "Привет, знакомый!", stranger: "Добро пожаловать, незнакомец!" };
  setTimeout(() => { el.classList.add('on'); el.querySelector('.opts button').focus(); }, 1200);
  function close(a){
    store.set('whoAsked', a || 'skip');
    el.classList.remove('on');
    if (a){ ntfy({ t:"who", a, vid: store.get('vid') || "", src: source() || "direct", dev: device() }); toast(thanks[a]); }
  }
  el.addEventListener('click', e => { const b = e.target.closest('[data-who]'); if (b) close(b.dataset.who); else if (e.target === el) close(''); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && el.classList.contains('on')) close(''); });
})();

/* отметки: Discord (OAuth, только «identify») и Telegram (Login Widget). Отметку можно убрать тем же входом. */
let SITE = {};
const signed = () => store.get('signedVia');
function tgWidget(el, onauth){
  const s = document.createElement('script');
  s.async = true; s.src = "https://telegram.org/js/telegram-widget.js?22";
  s.setAttribute('data-telegram-login', SITE.telegramBot);
  s.setAttribute('data-size', 'medium'); s.setAttribute('data-radius', '0');
  s.setAttribute('data-userpic', 'false'); s.setAttribute('data-onauth', onauth);
  el.innerHTML = ''; el.appendChild(s);
}
function discordGo(kind){
  const st = kind + Math.random().toString(36).slice(2, 10);
  store.set('oauthState', st);
  location.href = "https://discord.com/oauth2/authorize?" + new URLSearchParams({
    client_id: SITE.discordClientId, response_type: "code", redirect_uri: SITE_URL, scope: "identify", state: st, prompt: "none" });
}
// Steam: официальный вход Steam (OpenID). Steam отдаёт сайту только номер профиля; бот сверяет подпись у самого Steam
function steamGo(kind){
  const back = SITE_URL + "?steam=" + kind;
  location.href = "https://steamcommunity.com/openid/login?" + new URLSearchParams({
    "openid.ns": "http://specs.openid.net/auth/2.0", "openid.mode": "checkid_setup", "openid.return_to": back, "openid.realm": SITE_URL,
    "openid.identity": "http://specs.openid.net/auth/2.0/identifier_select", "openid.claimed_id": "http://specs.openid.net/auth/2.0/identifier_select" });
}
function renderSign(){
  const box = $('sign'); if (!SITE.discordClientId && !SITE.telegramBot) return;
  const via = signed(), key = (via || '-') + (SITE.discordClientId ? 'd' : '') + (SITE.telegramBot ? 't' : '') + 's';
  if (box.dataset.k === key) return; box.dataset.k = key;
  const safe = `<ul class="gsafe">
      <li class="ok">Видно только <b>ник и аватарку</b> — они встанут в этот ряд</li>
      <li class="no">Ни почты, ни пароля, ни телефона, ни переписок, ни серверов, ни друзей: Discord, Telegram и Steam дают сайту только «кто ты» — это видно на их же странице входа</li>
      <li class="no">Сайт не может ничего писать или делать от твоего имени</li>
      <li class="ok">Ключ входа одноразовый и нигде не хранится. Передумаешь — отметку можно убрать здесь же</li></ul>`;
  if (via){
    box.innerHTML = `<div class="gcta done"><div class="gcta-h"><b>✓ Ты в гостях</b><small>Спасибо за след! Аватарка появляется в ряду через минуту-другую.</small></div>
      <details class="grm"><summary>Убрать мою отметку</summary><p>Чтобы никто другой не мог тебя удалить, подтверди, что это ты — тем же входом:</p>
        <div class="gbtns">${SITE.discordClientId ? `<button class="btn" id="dsRm" type="button">${ICONS.ds}Убрать через Discord</button>` : ''}<button class="btn" id="stRm" type="button">${ICONS.st}Убрать через Steam</button>${SITE.telegramBot ? '<span id="tgRm"></span>' : ''}</div></details></div>`;
    if (SITE.discordClientId) $('dsRm').onclick = () => discordGo('rm');
    $('stRm').onclick = () => steamGo('rm');
    if (SITE.telegramBot) box.querySelector('.grm').addEventListener('toggle', e => { const el = $('tgRm'); if (e.target.open && el && !el.firstChild) tgWidget(el, 'onTgRemove(user)'); });
    return;
  }
  box.innerHTML = `<div class="gcta"><div class="gcta-h"><b>Оставь след — это один клик</b><small>Твоя аватарка встанет в ряд выше, а я узнаю о твоём визите. Бонус — секрет 🖐 в «Секретах».</small></div>
    <div class="gbtns">${SITE.discordClientId ? `<button class="btn btn-ds" id="dsBtn" type="button">${ICONS.ds}Отметиться через Discord</button>` : ''}<button class="btn btn-st" id="stBtn" type="button">${ICONS.st}Отметиться через Steam</button>${SITE.telegramBot ? '<span id="tgW"></span>' : ''}</div>${safe}</div>`;
  if (SITE.discordClientId) $('dsBtn').onclick = () => discordGo('dc');
  $('stBtn').onclick = () => steamGo('in');
  if (SITE.telegramBot) tgWidget($('tgW'), 'onTgAuth(user)');
}
function signedIn(via){ store.set('signedVia', via); store.set('gPrompt', 'done'); secret('guest'); renderSign(); }
window.onTgAuth = user => { ntfy({ t: "login", via: "telegram", user, vid: store.get('vid') || "" }); signedIn('telegram'); toast("Отметил! Аватарка появится в гостях через минуту."); };
window.onTgRemove = user => { ntfy({ t: "logout", via: "telegram", user }); store.del('signedVia'); renderSign(); toast("Готово — отметка убрана. Через минуту исчезнет из списка."); };
(function oauthReturn(){
  const q = new URLSearchParams(location.search);
  const code = q.get('code'), st = q.get('state');
  if (!code && !q.get('error')) return;
  history.replaceState(null, "", location.pathname + location.hash);
  if (q.get('error')) return toast("Ничего не отправлено — вход отменён.");
  if (!st || st !== store.get('oauthState')) return toast("Не получилось, попробуй ещё раз.");
  store.del('oauthState');
  if (st.startsWith('rm')){ ntfy({ t: "logout", via: "discord", code }); store.del('signedVia'); toast("Готово — отметка убрана. Через минуту исчезнет из списка."); }
  else { ntfy({ t: "login", via: "discord", code, vid: store.get('vid') || "" }); signedIn('discord'); toast("Отметил! Аватарка появится в гостях через минуту."); }
  setTimeout(() => { renderSign(); $('guests').scrollIntoView(); }, 300);
})();
// вернулись из Steam: передаём боту ответ Steam как есть — бот сам спросит Steam, настоящий ли он
(function steamReturn(){
  const q = new URLSearchParams(location.search), kind = q.get('steam');
  if (!kind) return;
  const oid = {}; for (const [k, v] of q) if (k.startsWith('openid.')) oid[k] = v.slice(0, 600);
  history.replaceState(null, "", location.pathname + location.hash);
  if (oid['openid.mode'] !== 'id_res') return toast("Ничего не отправлено — вход отменён.");
  if (kind === 'rm'){ ntfy({ t: "logout", via: "steam", oid }); store.del('signedVia'); toast("Готово — отметка убрана. Через минуту исчезнет из списка."); }
  else { ntfy({ t: "login", via: "steam", oid, vid: store.get('vid') || "" }); signedIn('steam'); toast("Отметил! Аватарка появится в гостях через минуту."); }
  setTimeout(() => { renderSign(); $('guests').scrollIntoView(); }, 300);
})();
// ненавязчиво, один раз: гость побыл на сайте и долистал до середины — предложить отметиться
(() => {
  if (store.get('gPrompt') || signed()) return;
  let act = 0, deep = false, shown = false;
  addEventListener('scroll', () => { if (scrollY + innerHeight > document.body.scrollHeight * .5) deep = true; }, { passive: true });
  const t = setInterval(() => {
    if (document.hidden) return;
    if (++act < 75 || !deep || shown || (!SITE.discordClientId && !SITE.telegramBot)) return;
    if (document.querySelector('#trial.on,.vegg.on,#kscene.on,#vidm.on,#askm.on')) return;
    const g = $('guests'), r = g && g.getBoundingClientRect(); if (r && r.top < innerHeight && r.bottom > 0) return;   // раздел и так на экране
    shown = true; clearInterval(t); store.set('gPrompt', '1');
    const el = document.createElement('div'); el.className = 'gprompt'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Оставить след');
    el.innerHTML = `<b>🖐 Оставишь след?</b><small>Один клик — и твоя аватарка в гостях. Видно только ник и аватарку.</small>
      <div><button type="button" class="go">Отметиться</button><button type="button" class="no">Не сейчас</button></div>`;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    const close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 400); };
    el.querySelector('.no').onclick = close;
    el.querySelector('.go').onclick = () => { close(); $('guests').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => { const c = document.querySelector('.gcta'); if (c){ c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); } }, 700); };
    setTimeout(() => el.isConnected && close(), 20000);
  }, 1000);
})();


/* ================= музыка и игры ================= */
const q = (...p) => encodeURIComponent(p.filter(Boolean).join(' ').trim());
const musicUrl = (title, artist) => `https://music.youtube.com/search?q=${q(title, artist)}`;
function videoUrl(a){
  const title = a.details || a.state, chan = a.details ? a.state : null;
  if (/rutube/i.test([a.name, a.details, a.state].join(' '))) return `https://rutube.ru/search/?query=${q(title)}`;
  return `https://www.youtube.com/results?search_query=${q(title, chan)}`;
}
let ACT = null, GUEST_STATS = null;
const hm = min => { min = Math.round(min); const h = Math.floor(min/60), m = min%60; return h ? (m ? `${h} ч ${m} мин` : `${h} ч`) : `${m} мин`; };
const hrs = min => (min/60).toLocaleString('ru-RU', {maximumFractionDigits: min < 600 ? 1 : 0}) + ' ч';
const tipEl = () => $('tip');
function tipOn(e, html){ const t = tipEl(); t.innerHTML = html; t.classList.add('on'); tipMove(e); }
function tipMove(e){ const t = tipEl(); const x = Math.min(e.clientX + 14, innerWidth - t.offsetWidth - 8); t.style.left = x+'px'; t.style.top = (e.clientY + 16)+'px'; }
function tipOff(){ tipEl().classList.remove('on'); }
document.addEventListener('mouseover', e => { const el = e.target.closest('[data-tip-html]'); if (el) tipOn(e, el.dataset.tipHtml); });
document.addEventListener('mousemove', e => { if (e.target.closest('[data-tip-html]')) tipMove(e); });
document.addEventListener('mouseout', e => { if (e.target.closest('[data-tip-html]') && !e.relatedTarget?.closest?.('[data-tip-html]')) tipOff(); });

function cover(url, cls){ return url ? `<img src="${esc(url)}" alt="" onerror="this.outerHTML='<div class=&quot;nocov ${cls||''}&quot;>♪</div>'">` : `<div class="nocov">♪</div>`; }
const isLyric = t => typeof t === 'string' && /^\s*[♪♫🎵🎶]/.test(t);
/* видео, открытые в плеере (клипы Medal, записи экрана и т.п.), — не музыка: в «Музыку» их не пускаем */
const VIDEO_RE = /\.(mp4|m4v|mkv|webm|mov|avi|wmv|flv|ts|3gp)\b|^medal\s*tv|^(clip|replay|recording|запись)[\s_-]*\d/i;
const isVideoFile = (...ts) => ts.some(t => typeof t === 'string' && VIDEO_RE.test(t.trim()));
const PAUSE_RE = /⏸|на паузе|paused|пауза/i;
const isPaused = a => !!a && [a.details, a.state].some(t => typeof t === 'string' && PAUSE_RE.test(t));
const unpause = t => typeof t === 'string' ? t.replace(/^\s*(⏸\uFE0F?\s*)?(на паузе|paused|пауза)\s*[•·:|—-]?\s*/i, '').replace(/^\s*⏸\uFE0F?\s*/, '').trim() || null : t;
/* ===== текст песни под «Сейчас слушаю» =====
   Берётся в браузере гостя из открытой базы LRCLIB (у нас не хранится). Со временем строк — караоке: текущая строка
   подсвечена и держится посередине; без времени — просто текст, его можно листать. Текста нет — блока нет. */
const Lyrics = (() => {
  const API = 'https://lrclib.net/api/search?', LEAD = 200;             // строка загорается чуть раньше голоса
  const el = document.createElement('div'); el.className = 'lyr'; el.hidden = true; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Текст песни');
  el.innerHTML = `<div class="lbg"></div><div class="lh"><b>Текст песни</b><small></small><button type="button" aria-expanded="true"></button></div><div class="lv"><div class="ll"></div></div>`;
  const bg = el.querySelector('.lbg'), view = el.querySelector('.lv'), list = el.querySelector('.ll'), note = el.querySelector('small'), btn = el.querySelector('button');
  const cache = new Map();
  let key = '', data = null, cur = null, idx = null, timer = 0, skew = 0, shut = store.get('lyrOff') === '1';

  const norm = x => String(x || '').toLowerCase().replace(/ё/g, 'е').replace(/[’'`"«»]/g, '').replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // «Песня (Official Video)», «Песня feat. Кто-то» → «Песня»
  const clean = t => String(t || '').replace(/\s*[([](?:official|lyrics?|audio|video|mv|m\/v|hd|hq|4k|visuali[sz]er|клип|премьера|текст|feat\.?|ft\.?|prod\.?)(?![\p{L}])[^)\]]*[)\]]/giu, '').replace(/\s+(?:feat|ft)\.?\s.+$/i, '').trim();
  const people = a => String(a || '').replace(/\s+-\s+topic$/i, '').split(/\s*(?:,|;|&|\/|\bfeat\.?|\bft\.?|\s[xх]\s)\s*/i).map(norm).filter(Boolean);
  function parse(lrc){
    const out = [];
    for (const row of String(lrc || '').split(/\r?\n/)){
      const tags = [...row.matchAll(/\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)]; if (!tags.length) continue;
      const text = row.replace(/\[[^\]]*\]/g, '').replace(/<\d[\d:.]*>/g, '').trim();
      for (const m of tags) out.push({ t: (+m[1] * 60 + parseFloat(m[2].replace(':', '.'))) * 1000, s: text });
    }
    out.sort((a, b) => a.t - b.t);
    const l = out.filter((x, i) => x.s || (i && out[i - 1].s));             // подряд идущие проигрыши — один
    if (!l.some(x => x.s)) return null;
    if (l[0].t > 3000) l.unshift({ t: 0, s: '' });
    return l;
  }
  // Музыка Persona: в файлах стоит композитор или «Persona 3 Reload OST», а в базе — певица. Считаем их одним исполнителем
  const PERSONA = /persona|ペルソナ|atlus|アトラス|meguro|目黒|lotus juice|yumi kawamura|川村ゆみ|shihoko hirata|平田志穂子|azumi takahashi|高橋あず美|inaizumi|kitajoh|喜多條|kozuka|小塚|^lyn\b/i;
  // в базе бывают тексты, где время половины строк сбито в одну точку: по ним не поспеть
  const crowded = l => { const n = l.filter((x, i) => i && x.s && l[i - 1].s && x.t - l[i - 1].t < 450).length; return n > 4 && n > l.length * .2; };
  function pick(found, title, artists, dur, ours){
    const nt = norm(title), best = { sync: null, plain: null };
    for (const r of Array.isArray(found) ? found : []){
      if (!r || norm(clean(r.trackName)) !== nt) continue;
      const ra = people(r.artistName), kin = ours && (PERSONA.test(r.artistName || '') || PERSONA.test(r.albumName || '')); if (!kin && !artists.some(a => ra.some(b => a === b || (a.length > 3 && b.length > 3 && (a.includes(b) || b.includes(a)))))) continue;
      if (r.instrumental) continue;
      const off = dur && r.duration ? Math.abs(r.duration * 1000 - dur) : 0;
      if (!artists.length && !(dur && off <= 2500)) continue;             // исполнителя не знаем — верим только совпавшей длине
      if (r.syncedLyrics && off <= 3500 && (!best.sync || off < best.sync.off)){ const lines = parse(r.syncedLyrics); if (lines && !crowded(lines)) best.sync = { off, lines }; }   // другая версия песни — время строк не сойдётся
      if (!best.plain && (r.plainLyrics || r.syncedLyrics)) best.plain = { text: String(r.plainLyrics || r.syncedLyrics.replace(/\[[^\]]*\]/g, '')).trim() };
    }
    return best.sync || (best.plain && best.plain.text ? best.plain : null);
  }
  async function find(t){
    let title = clean(t.title), artist = t.artist;
    const m = !artist && /^(.+?)\s+[—–-]\s+(.+)$/.exec(title); if (m){ artist = m[1]; title = m[2]; }
    const arts = people(artist), dur = t.start && t.end ? t.end - t.start : 0;
    const ours = !arts.length || PERSONA.test(artist) || PERSONA.test(t.album || '');
    if (!title || (!arts.length && !dur)) return null;                   // без исполнителя легко показать чужой текст
    const ask = async p => { const r = await fetch(API + new URLSearchParams(p), { signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined }); if (!r.ok) throw new Error('LRCLIB ' + r.status); return pick(await r.json(), title, arts, dur, ours); };
    let failed = null;
    let got = arts.length ? await ask({ track_name: title, artist_name: String(artist).split(/,|;|&/)[0].trim() }) : null;
    const also = async p => { if (got && got.lines) return; const x = await ask(p).catch(e => { failed = e; return null; }); if (x && (x.lines || !got)) got = x; };
    if (arts.length) await also({ q: `${arts[0]} ${title}` });
    if (ours){
      await also({ track_name: title }); await also({ q: 'persona ' + title });
      const ap = title.replace(/\b(it|that|what|let)s\b/gi, "$1's").replace(/\b(do|ca|wo|is|did)nt\b/gi, "$1n't"); if (ap !== title) await also({ q: ap });      // «Its Going Down Now»
      // «Песня -Revelations Arrange-»: слова как у оригинала, а время строк другое
      const base = title.replace(/\s*[-–~][^-–~]{3,}[-–~]\s*$/, '').trim();
      if (!got && base && base !== title){ const x = await askBase(base).catch(e => { failed = e; return null; }); if (x) got = x; }
    }
    if (!got && failed) throw failed;                                    // база не ответила — это не «текста нет», спросим ещё раз
    return got;
  }
  async function askBase(base){
    const r = await fetch(API + new URLSearchParams({ q: base })); if (!r.ok) throw new Error('LRCLIB ' + r.status);
    const x = pick(await r.json(), base, ['persona'], 0, true); if (!x) return null;
    return x.lines ? { text: x.lines.map(l => l.s).join('\n') } : x;
  }
  // часы гостя могут спешить: сверяемся с сервером сайта, иначе строки не попадут в песню
  let clock = null;
  const syncClock = () => clock = clock || (async () => { try { const a = Date.now(), r = await fetch('robots.txt?t=' + a, { method: 'HEAD', cache: 'no-store' }), b = Date.now(), d = Date.parse(r.headers.get('date'));
    if (d){ const s = d + 500 - (a + b) / 2; if (Math.abs(s) > 1500) skew = s; } } catch(e){} })();

  /* Гость пролистал ниже панели — строки летают по сайту: сама строка — по свободному полю сбоку (на узком экране —
     ближе к низу), а за содержимым крупным контуром плывёт она же. Нажатиям не мешает; «Скрыть» в панели выключает и это. */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mkLayer = c => { const d = document.createElement('div'); d.className = 'lfly ' + c; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); return d; };
  const front = mkLayer('front'), back = mkLayer('back');
  let side = 1, lastY = .5;
  const away = () => !el.hidden && el.isConnected && el.getBoundingClientRect().bottom < 50;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const gone = d => { if (d.classList.contains('bye')) return; d.classList.add('bye'); setTimeout(() => d.remove(), 900); };
  const land = () => [front, back].forEach(l => [...l.children].forEach(gone));
  function fly(text, ms){
    if (still || shut || document.hidden || !text || !away()) return;
    const W = document.documentElement.clientWidth, H = innerHeight, life = Math.max(1600, Math.min(7000, ms));
    [...front.children].forEach(gone);                                   // прежняя строка улетает
    const f = document.createElement('div'), gap = (W - 832) / 2 - 34, wide = gap >= 170;
    side = -side;
    let y; do y = rnd(.16, .7); while (Math.abs(y - lastY) < .16); lastY = y;
    f.className = 'lf' + (wide ? '' : ' low');
    f.style.cssText = wide ? `width:${Math.min(side < 0 ? gap : gap - 40, 380)}px;top:${Math.round(y * H)}px;${side < 0 ? 'left:22px' : 'right:70px;text-align:right'};--dx:${side * -14}px;--rt:${(side * rnd(1, 4)).toFixed(1)}deg`
      : `bottom:${Math.round(rnd(74, 74 + H * .06))}px;--dx:${side * 22}px;--rt:${(side * rnd(.5, 2)).toFixed(1)}deg`;
    f.style.setProperty('--life', life + 900 + 'ms');
    // буквы слетаются по одной; длинную строку собираем словами
    const long = text.length > 44; let n = 0;
    text.split(/\s+/).forEach((w, i) => { if (i) f.append(' ');
      const ws = document.createElement('span'); ws.className = 'w';
      (long ? [w] : Array.from(w)).forEach(c => { const s = document.createElement('i'); s.textContent = c;
        s.style.cssText = `--x:${rnd(-46, 46).toFixed(0)}px;--y:${rnd(-34, 46).toFixed(0)}px;--r:${rnd(-50, 50).toFixed(0)}deg;--d:${Math.min(n++ * (long ? 70 : 22), 900)}ms`; ws.append(s); });
      f.append(ws); });
    front.append(f); setTimeout(() => gone(f), life + 500);
    if (back.children.length > 1) gone(back.firstElementChild);
    const g = document.createElement('div'); g.className = 'lg'; g.textContent = text;
    g.style.cssText = `top:${Math.round(rnd(.12, .72) * 100)}%;--from:${side < 0 ? '18vw' : '-30vw'};--to:${side < 0 ? '-30vw' : '18vw'};--rt:${rnd(-5, 5).toFixed(1)}deg;--life:${life + 3500}ms`;
    back.append(g); setTimeout(() => g.remove(), life + 3500);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) land(); }).observe(el);     // вернулся к панели

  function build(){
    idx = null; note.textContent = data.lines ? '' : 'без синхронизации'; el.classList.toggle('plain', !data.lines);
    list.style.transform = '';
    list.innerHTML = data.lines ? data.lines.map(x => x.s ? `<p>${esc(x.s)}</p>` : '<p class="gap" aria-hidden="true"><i></i><i></i><i></i></p>').join('')
      : data.text.split(/\n/).map(s => s.trim() ? `<p>${esc(s.trim())}</p>` : '<br>').join('');
    view.scrollTop = 0;
  }
  function place(force){
    clearTimeout(timer);
    if (!data || !cur || el.hidden) return;
    el.classList.toggle('pause', !!cur.paused);
    if (!data.lines || shut) return;
    const L = data.lines, rows = list.children;
    let i = idx == null ? 0 : idx, pos = null;
    if (!cur.paused && cur.start){
      pos = Date.now() + skew - cur.start + LEAD;
      if (cur.end && pos > cur.end - cur.start + 4000){ el.hidden = true; return; }     // песня кончилась, следующую ещё не прислали
      i = 0; while (i + 1 < L.length && L[i + 1].t <= pos) i++;
    }
    if (i !== idx || force === true){
      for (let k = 0; k < rows.length; k++){ rows[k].classList.toggle('on', k === i); rows[k].classList.toggle('past', k < i); }
      const r = rows[i]; list.style.transform = `translateY(${Math.round(view.clientHeight / 2 - r.offsetTop - r.offsetHeight / 2)}px)`;
      if (i !== idx && idx !== null && pos != null) fly(L[i].s, L[i + 1] ? L[i + 1].t - pos : 5000);
      idx = i;
    }
    if (pos != null) timer = setTimeout(place, Math.max(60, Math.min(5000, (L[i + 1] ? L[i + 1].t : pos + 5000) - pos)));
  }
  function show(){
    btn.textContent = shut ? 'Показать' : 'Скрыть'; btn.setAttribute('aria-expanded', !shut); view.hidden = shut;
    if (el.hidden || !data) return;
    list.classList.add('jump'); place(true); void list.offsetHeight; list.classList.remove('jump');      // без пролёта через всю песню
  }
  btn.onclick = () => { shut = !shut; store.set('lyrOff', shut ? '1' : '0'); if (shut) land(); show(); };
  addEventListener('resize', () => place(true));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) place(); });
  let next = 0;
  function update(t, after){
    clearTimeout(next);
    if (!t){ cur = null; key = ''; data = null; clearTimeout(timer); el.hidden = true; land(); return; }
    cur = t; if (t.paused) land();
    if (after && el.previousElementSibling !== after){ const y = view.scrollTop; after.after(el); view.scrollTop = y; }
    // песня кончается — сразу спросить, что дальше, а не ждать очередной проверки
    if (t.end && !t.paused){ const w = t.end - Date.now() - skew + 5000; if (w > 0 && w < 36e5) next = setTimeout(() => { if (!document.hidden) loadGist(); }, w); }
    const k = [norm(t.title), norm(t.artist)].join('|');
    if (k === key){ if (data){ if (el.hidden && !(t.end && Date.now() + skew > t.end + 4000)){ el.hidden = false; show(); } else place(); } return; }
    key = k; data = null; el.hidden = true; clearTimeout(timer); land();
    if (!cache.has(k)){ if (cache.size > 30) cache.clear(); cache.set(k, find(t).catch(e => { cache.delete(k); if (key === k) key = ''; console.warn('текст песни:', e.message); return null; })); }   // сеть подвела — спросим в следующий раз
    Promise.all([cache.get(k), syncClock()]).then(([d]) => { if (key !== k || !d || !cur) return;
      data = d; bg.style.backgroundImage = https(cur.cover) ? `url("${cur.cover.replace(/["\\\n]/g, encodeURIComponent)}")` : '';
      build(); el.hidden = false; show(); });
  }
  const https = u => /^https:\/\//.test(u || '');
  return { update, _test: { parse, pick, clean, people, find } };
})();
function renderMusic(){
  const box = $('music'); if (!box) return;
  let now = P && P.discord_status !== 'offline' ? (P.activities||[]).find(a => a.type === 2) : null;
  // трек по времени давно кончился, а новых данных нет (бот не смог обновить статус) — это уже не «сейчас»
  if (now && now.timestamps && now.timestamps.end && Date.now() > now.timestamps.end + 90000) now = null;
  if (now && isVideoFile(now.details, now.state, now.assets && now.assets.large_text)) now = null;
  if (now){                                   // строки текста песни (♪ …) не показываем
    const lt = now.assets && now.assets.large_text;
    const title = !isLyric(now.details) && now.details ? now.details : (lt && !isLyric(lt) ? lt : null);
    const paused = isPaused(now);
    let sub = !isLyric(now.state) && now.state ? now.state : null;
    if (paused) sub = unpause(sub);
    now = title ? Object.assign({}, now, { details: unpause(title) || title, state: sub, paused }) : (sub ? Object.assign({}, now, { details: sub, state: null, paused }) : null);
  }
  // пауза не новый трек: убираем «⏸ На паузе ·» и склеиваем подряд идущие повторы одного трека
  const tracks = [];
  for (const t0 of ((ACT && ACT.music && ACT.music.tracks) || [])){
    if (!t0 || !t0.title || isLyric(t0.title) || isVideoFile(t0.title, t0.artist)) continue;
    const t = Object.assign({}, t0, { title: unpause(t0.title) || t0.title, artist: unpause(t0.artist) });
    const prev = tracks[tracks.length - 1];
    if (prev && prev.title === t.title && (prev.artist || '') === (t.artist || '')) continue;
    tracks.push(t);
  }
  let card = '';
  if (now){
    const t = now.timestamps;
    const bar = !now.paused && t && t.start && t.end ? `<div class="bar"><u data-s="${t.start}" data-e="${t.end}"></u></div><div class="tm" data-s="${t.start}" data-e="${t.end}"></div>` : '';
    card = `<a class="track" href="${musicUrl(now.details || now.state, now.details ? now.state : '')}" target="_blank" rel="noopener" title="Открыть в YouTube Music"><div>${cover(asset(now, now.assets && now.assets.large_image))}</div><div class="t">
      ${now.paused ? `<em class="past">⏸ Слушал · ${esc(now.name)}</em>` : `<em><span class="eq"><i></i><i></i><i></i></span>Сейчас слушаю · ${esc(now.name)}</em>`}
      <strong>${esc(now.details || now.state)}</strong>${now.details && now.state ? `<p>${esc(now.state)}</p>` : ''}${bar}</div></a>`;
  } else if (tracks[0]){
    const t = tracks[0];
    card = `<a class="track" href="${musicUrl(t.title, t.artist)}" target="_blank" rel="noopener" title="Открыть в YouTube Music"><div>${cover(t.cover)}</div><div class="t"><em class="past">Последний трек · ${esc(ago(t.time))}</em>
      <strong>${esc(t.title)}</strong>${t.artist ? `<p>${esc(t.artist)}</p>` : ''}</div></a>`;
  }
  const list = now ? tracks.filter((t,i) => !(i === 0 && t.title === (now.details || now.state))) : tracks.slice(1);   // в списке — то, что было до трека в карточке
  const hist = list.length ? `<div class="hist">${list.slice(0,10).map(t => `<a class="hi" href="${musicUrl(t.title, t.artist)}" target="_blank" rel="noopener" title="Открыть в YouTube Music">${cover(t.cover)}<div class="t"><b>${esc(t.title)}</b>${t.artist?`<small>${esc(t.artist)}</small>`:''}</div><time>${new Date(t.time).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</time></a>`).join('')}</div>` : '';
  if (!card && !hist){ box.innerHTML = ''; box._h = ''; Lyrics.update(null); return; }
  const html = `<div class="sub">Музыка${tracks.length ? `<small>сегодня ${tracks.length >= 10 ? '10+' : tracks.length} ${tracks.length === 1 ? 'трек' : tracks.length < 5 ? 'трека' : 'треков'}</small>` : ''}</div>${card}${hist}`;
  if (box._h !== html){ box._h = html; box.innerHTML = html; }          // тот же трек — не трогаем: текст песни не дёргается
  Lyrics.update(now && now.details ? { title: now.details, artist: now.state || '', album: (now.assets && now.assets.large_text) || '', cover: asset(now, now.assets && now.assets.large_image), start: now.timestamps && now.timestamps.start, end: now.timestamps && now.timestamps.end, paused: now.paused } : null, box.querySelector('.track'));
  tickNow();
}
function renderGames(){
  const box = $('games'); if (!box || !ACT || !ACT.games) return;
  const rbxSet = new Set(ACT.games.roblox || []);    // режимы Roblox (их название вместо «Roblox»)
  const gImg = g => {                                // картинка игры: своя → от бота (Steam, обложка режима Roblox) → запасная Roblox
    if (g === 'Другие игры') return `<svg class="gother" viewBox="0 0 48 22" aria-hidden="true"><defs><linearGradient id="goG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d2a6e"/><stop offset="1" stop-color="#050d26"/></linearGradient></defs>
      <rect width="48" height="22" fill="url(#goG)"/><rect x="4" y="5" width="9" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-opacity=".35" transform="rotate(-10 8.5 11)"/><rect x="7" y="4" width="9" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-opacity=".6" transform="rotate(-4 11.5 10)"/>
      <path d="M24 7.5h12a5 5 0 0 1 4.7 3.3l1.6 4.6a2.3 2.3 0 0 1-3.7 2.5L35.8 15h-11.6l-2.8 2.9a2.3 2.3 0 0 1-3.7-2.5l1.6-4.6A5 5 0 0 1 24 7.5z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M25.5 10v3M24 11.5h3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="34.5" cy="10.6" r=".9" fill="currentColor"/><circle cx="36.6" cy="12.6" r=".9" fill="currentColor"/></svg>`;
    const fb = rbxSet.has(g) || /^roblox$/i.test(g) ? "art/roblox-bar.png" : "";
    // нет картинки от бота — берём из моего списка Steam по названию (Dying Light 2: Stay Human = Dying Light 2 Stay Human)
    const nrm = x => String(x || '').toLowerCase().replace(/[^a-zа-яё0-9]/g, '');
    const st = !art[g] && ((ACT.steam && ACT.steam.games) || []).find(x => nrm(x.name) === nrm(g));
    const src = ownArt(g)?.bar || ownArt(g)?.header || art[g] || (st && (st.img || (st.appid && steamHeader(st.appid)))) || fb;
    return src ? `<img src="${esc(src)}" alt=""${fb && src !== fb ? ` data-fb="${fb}"` : ""} onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.remove()">` : "";
  };
  const days = (ACT.games.days || []).map(d => { const games = {};
    Object.entries(d.games || {}).forEach(([g, m]) => { const k = gameName(g); games[k] = Math.round(((games[k] || 0) + m) * 10) / 10; });
    return Object.assign({}, d, { games }); }), art = ACT.games.art || {};
  const tot = {}; let all = 0;
  days.forEach(d => Object.entries(d.games).forEach(([g, m]) => { tot[g] = (tot[g]||0) + m; all += m; }));
  if (all < 1){ box.innerHTML = ''; return; }
  const top = Object.entries(tot).sort((a,b) => b[1]-a[1]);
  const shown = top.slice(0, 6), rest = top.slice(6).reduce((s, [,m]) => s + m, 0);
  if (rest > 0) shown.push(['Другие игры', rest]);
  const max = shown[0][1];
  const today = days[days.length-1];
  const todayMin = Object.values(today.games).reduce((a,b) => a+b, 0);
  const perDay = g => days.map(d => d.games[g] || 0);
  const wd = d => new Date(d + 'T12:00:00').toLocaleDateString('ru-RU', {weekday:'short'});
  const bars = shown.map(([g, m]) => {
    const pd = g === 'Другие игры' ? [] : perDay(g);
    const tip = `<b>${esc(g)}</b><br>${hm(m)} за 7 дней${pd.length ? `<br>сегодня: ${hm(pd[6])}` : ''}`;
    return `<div class="gb" data-tip-html="${esc(tip)}"><div class="nm">${gImg(g)}<span>${esc(g)}</span></div>
      <div class="tr"><div class="fl" style="width:${Math.max(1.5, m/max*100)}%"></div></div><div class="v">${hrs(m)}</div></div>`;
  }).join('');
  const dayTot = days.map(d => Object.values(d.games).reduce((a,b) => a+b, 0));
  const dmax = Math.max(...dayTot, 1);
  const cols = days.map((d,i) => {
    const list = Object.entries(d.games).sort((a,b) => b[1]-a[1]).slice(0,4).map(([g,m]) => `${esc(g)} — ${hm(m)}`).join('<br>');
    const tip = `<b>${new Date(d.date+'T12:00:00').toLocaleDateString('ru-RU',{weekday:'long', day:'numeric', month:'long'})}</b><br>${dayTot[i] ? hm(dayTot[i]) + '<br>' + list : 'не играл'}`;
    return `<div class="gd${i === 6 ? ' today' : ''}" data-tip-html="${esc(tip)}"><u style="height:${dayTot[i] ? Math.max(3, dayTot[i]/dmax*100) : 0}%"></u></div>`;
  }).join('');
  box.innerHTML = `<div class="sub">Игры за неделю</div>
    <div class="gtot"><div><b>${hrs(all)}</b><small>за 7 дней</small></div><div><b>${hrs(todayMin)}</b><small>сегодня</small></div><div><b>${top.length}</b><small>${top.length === 1 ? 'игра' : top.length < 5 ? 'игры' : 'игр'}</small></div></div>
    <div class="gbars">${bars}</div>
    <div class="sub" style="margin:26px 0 0"><small>часы по дням · наведи на столбик</small></div>
    <div class="gdays">${cols}</div><div class="glab">${days.map(d => `<span>${wd(d.date)}</span>`).join('')}</div>`;
}

/* Shinri Trial: последний матч и мои персонажи (бот считает матчи по статусу Shinri Tracker) */
// портреты персонажей лежат в art/chars/<id>.jpg (старый адрес shinrireviews.com/rpc/avatar больше не работает);
// нет файла — подставляется общая картинка Shinri. Новый портрет: просто положи art/chars/<id>.jpg
const shAvatar = id => id ? `art/chars/${encodeURIComponent(id)}.jpg` : "";
const shFb = () => (ownArt("Shinri Trial") || {}).header || "";
const shImg = (id, cls="") => `<img${cls} src="${esc(shAvatar(id) || shFb())}" alt="" data-fb="${esc(shFb())}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.remove()">`;
const nMatch = n => n + " " + (n%10===1 && n%100!==11 ? "матч" : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? "матча" : "матчей");
let achTab = store.get('achTab') || 'all';
/* телефоны: у длинных списков Shinri видны первые карточки, остальное — под кнопкой (прячет css, класс fold).
   Раскрытое помним до перезагрузки: блок перерисовывается сам, когда бот приносит новое */
const shOpen = new Set();
const foldBtn = (key, n, keep, what, total = n) => n > keep + 1 ? `<button class="btn foldbtn" type="button" data-foldb="${key}" data-more="Показать ${what} · ${total} ↓"></button>` : "";
function shFold(box){
  box.querySelectorAll('[data-foldb]').forEach(b => {
    const list = b.previousElementSibling, key = b.dataset.foldb;
    const set = () => { const on = shOpen.has(key); list.classList.toggle('fold', !on);
      b.textContent = on ? "Свернуть ↑" : b.dataset.more; b.setAttribute('aria-expanded', on); };
    set();
    b.onclick = () => {
      const open = !shOpen.has(key), y = b.getBoundingClientRect().top;
      open ? shOpen.add(key) : shOpen.delete(key); set();
      if (!open) scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });   // свернул — кнопка остаётся под пальцем
    };
  });
}
let shPeriod = store.get('shPeriod') === 'week' ? 'week' : 'month';
const starsHTML = r => `<span class="stars">${[1,2,3,4,5].map(i => `<i class="${i <= Math.round(r) ? 'on' : ''}">★</i>`).join('')}</span>`;
function shProfileHTML(p){
  if (!p) return "";
  const r = p.rating;
  const kv = [p.level != null ? [p.level, "уровень"] : null, p.games ? [p.games, "игр в трекере"] : null, p.reviewCount ? [p.reviewCount, "отзывов"] : null].filter(Boolean);
  const ch = (p.characters || []).slice(0, 6);
  const card = `<a class="shp" href="${esc(p.url || SHINRI_URL + "/")}" target="_blank" rel="noopener" title="Профиль на Shinri Reviews">
    <div class="rt">${r ? `<b>${esc(String(r.avg).replace('.', ','))}</b><div>${starsHTML(r.avg)}<small style="display:block">${esc(r.count)} ${r.count%10===1&&r.count%100!==11?'оценка':[2,3,4].includes(r.count%10)&&![12,13,14].includes(r.count%100)?'оценки':'оценок'}</small></div>` : `<small>оценок пока нет</small>`}</div>
    <div class="kv">${kv.map(([v, l]) => `<div><b>${esc(v)}</b><small>${l}</small></div>`).join("")}</div>
    ${ch.length ? `<div class="ch">${ch.map(c => `<span>${esc(c.name)}<b>${esc(c.n)}</b></span>`).join("")}</div>` : ""}</a>`;
  const rv = (p.reviews || []).filter(x => x.text).slice(0, 4);
  const list = rv.length ? `<div class="shr">${rv.map(x => `<article><header>${starsHTML(x.rating)}<b>${esc(x.author || "игрок")}</b>${x.at ? `<time>${esc(ago(x.at))}</time>` : ""}</header><p>${esc(x.text)}</p></article>`).join("")}</div>` : "";
  return `<div class="sub" style="margin-top:26px">Shinri Reviews<small>что про меня пишут игроки</small></div>${card}${list}`;
}
function renderShinri(){
  const box = $('shinriBox'); if (!box) return;
  const S = ACT && ACT.shinri;
  const prof = shProfileHTML(S && S.profile);
  const none = !S || (!(S.matches || []).length && !prof);
  $('shinri').style.display = none ? 'none' : '';
  if (none){ box.innerHTML = ''; return; }
  let last = "", hist = "";
  if ((S.matches || []).length){
    const [m, ...prev] = S.matches;
    const info = m.char ? shinriChar(m.charId || m.char) || shinriChar(m.char) : null;
    const dur = Math.max(1, Math.round((m.end - m.start) / 60000));
    const facts = [m.round ? "дошёл до " + m.round + " раунда" : "", m.chapter ? "глава " + m.chapter + (m.chapterName ? ". " + m.chapterName : "") : "", hm(dur),
                   (m.chars || []).filter(n => n !== m.char && shinriChar(n)).length ? "ещё за: " + m.chars.filter(n => n !== m.char && shinriChar(n)).join(", ") : ""].filter(Boolean).join(" · ");
    const url = m.uid ? `${SHINRI_URL}/p/${encodeURIComponent(m.uid)}` : SHINRI_URL + "/";
    last = `<a class="track" href="${esc(url)}" target="_blank" rel="noopener" title="${m.uid ? "Профиль на Shinri Reviews" : "Shinri Reviews"}">
      <div>${shImg(m.charId || (info && info.id))}</div><div class="t"><em class="past">Последний матч · ${esc(ago(m.end))}</em>
      <strong>${esc(m.char || "Матч в Shinri Trial")}</strong>${info ? `<q class="qt">${esc(info.quote)}</q>` : ""}${facts ? `<p>${esc(facts)}</p>` : ""}</div></a>`;
    hist = prev.length ? `<div class="hist">${prev.slice(0, 4).map(x => `<a class="hi" href="${esc(x.uid ? `${SHINRI_URL}/p/${encodeURIComponent(x.uid)}` : SHINRI_URL + "/")}" target="_blank" rel="noopener">${shImg(x.charId || (shinriChar(x.char) || {}).id)}<div class="t"><b>${esc(x.char || "персонаж неизвестен")}</b><small>${esc([x.round ? "раунд " + x.round : "", hm(Math.max(1, Math.round((x.end - x.start) / 60000)))].filter(Boolean).join(" · "))}</small></div><time>${esc(ago(x.end))}</time></a>`).join("")}</div>` : "";
  }
  const per = shPeriod === 'week' && S.week ? S.week : { chars: S.chars || [], total: S.total || {} };
  // только персонажи: в лобби трекер пишет на месте персонажа ник игрока, его не показываем
  const isCh = c => !!shinriChar(c.id || c.name) || !!shinriChar(c.name);
  const chars = (per.chars || []).filter(c => isCh(c) && (c.matches > 0 || c.min >= 5));
  const max = Math.max(...chars.map(c => c.matches), 1);
  const tog = S.week ? `<span class="shtg"><button data-shp="week" class="${shPeriod === 'week' ? 'on' : ''}">7 дней</button><button data-shp="month" class="${shPeriod !== 'week' ? 'on' : ''}">${S.days || 30} дней</button></span>` : "";
  const grid = (S.chars || []).length ? `<div class="sub" style="margin-top:26px">Мои персонажи<small>${per.total && per.total.matches ? nMatch(per.total.matches) + " · " + hrs(per.total.min || 0) : "нет матчей"}</small>${tog}</div>
    ${chars.length ? `<div class="chg">${chars.slice(0, 9).map((c, i) => { const q = (shinriChar(c.id || c.name) || {}).quote || "";
      return `<div class="cc${i < 3 ? " top t" + (i + 1) : ""}" style="--i:${i};--w:${(c.matches / max * 100).toFixed(1)}%">
      <div class="ph">${shImg(c.id || (shinriChar(c.name) || {}).id)}<span class="rk">${String(i + 1).padStart(2, "0")}</span>${i === 0 ? `<span class="crown">👑</span>` : ""}${q ? `<q>${esc(q)}</q>` : ""}<i class="shn"></i></div>
      <div class="t"><b>${esc(c.name)}</b><small>${esc(nMatch(c.matches) + " · " + hm(c.min))}</small><i class="bar"><u></u></i></div></div>`; }).join("")}</div>` : `<div class="idle-msg">За 7 дней матчей не было.</div>`}` : "";
  // лобби: где сижу чаще всего и где сейчас; «Зайти» — через Steam
  const now = S.hubNow && S.hubNow.name;
  const hubs = (S.hubs || []).slice();
  if (now && !hubs.some(h => h.name === now)) hubs.unshift({ name: now, min: 0, visits: 1 });
  const hmax = Math.max(...hubs.map(h => h.min), 1);
  const lobbies = hubs.length ? `<div class="sub" style="margin-top:26px">Мои лобби<small>${now ? "сейчас в " + esc(now) : "куда захожу чаще всего"}</small></div>
    <div class="shc shl">${hubs.slice(0, 6).map(h => { const srv = shHubSrv(h.name), j = shJoin(srv), on = h.name === now;
      const sub = [h.min ? hm(h.min) : "", h.visits ? h.visits + " " + (h.visits%10===1 && h.visits%100!==11 ? "заход" : [2,3,4].includes(h.visits%10) && ![12,13,14].includes(h.visits%100) ? "захода" : "заходов") : "", srv && srv.max ? srv.players + "/" + srv.max + " онлайн" : ""].filter(Boolean).join(" · ");
      return `<${j ? `a href="${esc(j)}" title="Зайти в ${esc(h.name)} (откроется Steam)"` : "div"} class="c${on ? " now" : ""}"><span class="lb">#${esc(h.name.replace(/\D/g, "") || "?")}</span>
        <div class="t"><b>${esc(h.name)}</b><small>${esc(sub)}</small></div>${on ? `<em class="me">я тут${j ? " · ▶ зайти" : ""}</em>` : j ? `<em>▶ зайти</em>` : ""}<i style="width:${h.min / hmax * 100}%"></i></${j ? "a" : "div"}>`; }).join("")}</div>` : "";
  // оружие из хроники: обычно уже по-русски («Молоток»), иногда — внутренний id игры (dro_trap_explosive)
  const shWeapon = w => { w = String(w || "").trim(); if (!w) return "";
    if (!/^[a-z0-9_]+$/i.test(w)) return w.toLowerCase();
    const k = w.toLowerCase();
    return /trap/.test(k) ? (/explos/.test(k) ? "взрывная ловушка" : "ловушка") : /katana|yamato|sword|blade/.test(k) ? "меч"
      : /knife/.test(k) ? "нож" : /axe/.test(k) ? "топор" : /gun|pistol|rifle|revolver/.test(k) ? "огнестрел" : /poison/.test(k) ? "яд" : "оружие"; };
  // «Домашние»: кого я убивал в матчах (бот считает по хроникам Shinri Reviews)
  // кого не показываю в «Домашних» (ник без значков вокруг, в нижнем регистре)
  const hmHide = ["мирия"], hmKey = n => String(n || "").toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
  const K = S.kills, kl = ((K && K.list) || []).filter(v => !/паден|fall/i.test(String(v.weapon || '')) && !hmHide.includes(hmKey(v.nick)));   // падение не считаем (хроника путает, кто виноват)
  const nKill = n => n + " " + (n%10===1 && n%100!==11 ? "раз" : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? "раза" : "раз");
  const pl3 = (n, a, b, c) => n%10===1 && n%100!==11 ? a : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? b : c;
  const hmTag = (v, cls, inner) => { const url = v.id ? `${SHINRI_URL}/p/${encodeURIComponent(v.id)}` : "";
    const mine = isMyVictim(v);
    return `<${url ? `a href="${esc(url)}" target="_blank" rel="noopener" title="Профиль ${esc(v.nick)} на Shinri Reviews"` : "div"} class="${cls}${mine ? " mine" : ""}" data-kid="${esc(v.id || "")}" data-knick="${esc(v.nick)}" data-kn="${esc(v.n)}">${inner}<span class="hm-me" role="button" tabindex="0" data-me title="${mine ? "Это больше не я" : "Отметить, что это мой ник"}">${mine ? "это ты" : "это я?"}</span></${url ? "a" : "div"}>`; };
  const hmPh = v => `<span class="hm-ph">${shImg(v.charId || (shinriChar(v.char) || {}).id)}</span>`;
  const top3 = kl.slice(0, 3), rest = kl.slice(3, 12);
  const homies = kl.length ? `<div class="homies" data-tune>
    <div class="hm-tape" aria-hidden="true"><span>${"МЕСТО ПРЕСТУПЛЕНИЯ · НЕ ВХОДИТЬ · ДОМАШНИЕ · ".repeat(6)}</span></div>
    <div class="hm-head">
      <div class="hm-title"><b>Домашние</b><small>кого я убивал в матчах Shinri Trial</small></div>
      <div class="hm-stats"><span><b>${K.total}</b>${pl3(K.total, "убийство", "убийства", "убийств")}</span><span><b>${K.victims || kl.length}</b>${pl3(K.victims || kl.length, "жертва", "жертвы", "жертв")}</span><span><b>${K.matches}</b>${pl3(K.matches, "матч", "матча", "матчей")}</span></div>
      <span class="hm-eq" title="Наведи на список — заиграет музыка"><i></i><i></i><i></i><i></i><i></i></span>
    </div>
    <div class="hm-top n${top3.length}">${top3.map((v, i) => hmTag(v, `hm-p r${i + 1}`, `
      <span class="hm-rank">${String(i + 1).padStart(2, "0")}</span>${hmPh(v)}
      <b>${esc(v.nick)}</b>
      <em>×${esc(v.n)} <small>${pl3(v.n, "раз", "раза", "раз")}</small></em>
      <small>${esc([v.char ? "был " + v.char : "", shWeapon(v.weapon)].filter(Boolean).join(" · "))}</small>
      <small class="hm-when">${v.last ? esc(ago(v.last)) : ""}${v.as ? ` · я был ${esc(v.as)}` : ""}</small>`)).join("")}</div>
    ${rest.length ? `<div class="hm-list">${rest.map((v, i) => hmTag(v, "hm-r", `<span class="hm-n">#${i + 4}</span>${hmPh(v)}
      <div class="t"><b>${esc(v.nick)}</b><small>${esc([v.char ? "был " + v.char : "", shWeapon(v.weapon), v.last ? ago(v.last) : ""].filter(Boolean).join(" · "))}</small></div><em>×${esc(v.n)}</em>`)).join("")}</div>${foldBtn("homies", rest.length, 3, "всех", top3.length + rest.length)}` : ""}
    <div class="hm-hint">♪ наведи на список — тихо заиграет музыка · выключить звук — ромб внизу слева</div>
  </div>` : "";
  // Суды: как часто я был убийцей и вычисляли ли меня (по хроникам Shinri Reviews)
  const T = K && K.trials;
  const pl = (n, a, b, c) => n + " " + (n%10===1 && n%100!==11 ? a : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? b : c);
  // Суды в духе классного суда: звание по доле побегов, шкала вердикта, трибуны со счётчиками-слотами, штамп вердикта
  let trials = "";
  if (T && T.rounds){
    const esc_ = T.escaped || 0, cau = T.caught || 0, ak = T.asKiller || 0, pct = ak ? Math.round(esc_ / ak * 100) : 0;
    const RANKS = [
      [0, "🐑", "Невинная овечка", "Скучно! Хоть бы кого-нибудь убил… у-пу-пу."],
      [1, "🔪", "Неуклюжий злодей", "Пу-пу-пу… тебя раскусили быстрее, чем ты спрятал нож!"],
      [30, "🎭", "Подозреваемый", "Половина на половину. Отчаяние обожает неопределённость!"],
      [60, "🧠", "Мастермайнд", "Ох-ох, класс снова голосует не за того. Восхитительно!"],
      [85, "👑", "Ультимативный убийца", "Идеальное преступление! Даже я аплодирую… у-пу-пу!"]];
    const rk = !ak ? RANKS[0] : RANKS.filter((r, i) => i && pct >= r[0]).pop() || RANKS[1];
    const avgV = T.rounds ? (T.votes / T.rounds).toFixed(1).replace(/\.0$/, "").replace(".", ",") : "0";
    const susP = T.rounds ? Math.round((T.suspected || 0) / T.rounds * 100) : 0;
    const verdict = !ak ? "" : esc_ >= cau ? `<div class="tr-stamp ok">Невиновен</div>` : `<div class="tr-stamp bad">Виновен</div>`;
    const slot = (v, cls, cap) => `<div class="tr-k ${cls}"><b class="slot" data-v="${esc(v)}">${esc(v)}</b><small>${cap}</small></div>`;
    trials = `<div class="trial">
      <div class="tr-head"><div class="tr-title"><b>Классный суд</b><small>${pl(T.rounds, "суд", "суда", "судов")} в ${nMatch(T.matches)} · по хроникам Shinri Reviews</small></div>${verdict}</div>
      <div class="tr-rank"><span class="ic">${rk[1]}</span><div><em>звание</em><b>${rk[2]}</b><q>${rk[3]}</q></div></div>
      ${ak ? `<div class="tr-bar" style="--n:${pct / 100}"><div class="tr-ends"><span class="l"><b>${esc_}</b>ушёл</span><span class="r"><b>${cau}</b>вычислили</span></div><div class="tr-line"><s></s><i></i></div><i></i><u><b>${pct}%</b>побегов</u></div>` : ""}
      <div class="tr-stand">
        ${slot(ak, "", "раз был убийцей")}
        ${slot(esc_, "ok", "ушёл безнаказанным")}
        ${slot(cau, "bad", "меня вычислили")}
        ${slot(T.framed || 0, "", "казнили невиновным")}
        ${slot(avgV, "", "голосов против меня за суд")}
        ${slot(susP + "%", "", "судов под подозрением")}
      </div>
    </div>`;
  }
  // С кем чаще всего попадаю в один матч; персонаж не известен — плашка с первой буквой ника, а не общая картинка игры
  const mateImg = v => { const id = v.charId || (shinriChar(v.char) || {}).id;
    return id ? shImg(id) : `<span class="ini" aria-hidden="true">${esc([...String(v.nick || "?").replace(/^[^\p{L}\p{N}]+/u, "") || "?"][0].toUpperCase())}</span>`; };
  const ml = (K && K.mates) || [];
  const mates = ml.length ? `<div class="sub" style="margin-top:26px">С кем играю<small>чаще всего в одном матче</small></div>
    <div class="shc shk shm8">${ml.slice(0, 8).map(v => `<a class="c" href="${esc(SHINRI_URL + "/p/" + encodeURIComponent(v.id))}" target="_blank" rel="noopener" title="Профиль ${esc(v.nick)} на Shinri Reviews">${mateImg(v)}
      <div class="t"><b>${esc(v.nick)}</b><small>${esc([nMatch(v.n) + " вместе", v.char ? "был " + v.char : "", v.last ? ago(v.last) : ""].filter(Boolean).join(" · "))}</small></div><em>×${esc(v.n)}</em><i style="width:${v.n / ml[0].n * 100}%"></i></a>`).join("")}</div>${foldBtn("mates", Math.min(ml.length, 8), 4, "всех")}` : "";
  // персонаж недели — крупно, с портретом во весь блок
  const wk = S.week && (S.week.chars || []).find(c => c.matches > 0 && isCh(c));
  let hero = "";
  if (wk){
    const inf = shinriChar(wk.id || wk.name) || shinriChar(wk.name);
    const pid = wk.id || (inf && inf.id), src = shAvatar(pid) || shFb();
    const share = S.week.total && S.week.total.matches ? Math.round(wk.matches / S.week.total.matches * 100) : 0;
    const letters = [...wk.name].map((ch, i) => ch === " " ? `<span class="sp"> </span>` : `<span style="--i:${i}">${esc(ch)}</span>`).join("");
    const mq = esc((wk.name + " · ").toUpperCase().repeat(6));
    hero = `<div class="shw">
      <div class="bgp" style="background-image:url('${esc(src)}')"></div><i class="stripes"></i><div class="mq" aria-hidden="true"><span>${mq}</span><span>${mq}</span></div>
      <i class="dots"></i><i class="sweep"></i><span class="crn c1"></span><span class="crn c2"></span><span class="crn c3"></span><span class="crn c4"></span>
      <div class="pw"><img class="por" src="${esc(src)}" alt="" data-fb="${esc(shFb())}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.remove()"><img class="por gl" src="${esc(src)}" alt="" aria-hidden="true"></div>
      <div class="t"><em><b class="star">★</b> Персонаж недели</em><strong>${letters}</strong>${inf ? `<q data-q="${esc(inf.quote)}">${esc(inf.quote)}</q>` : ""}
      <div class="kv"><div><b data-cnt="${esc(wk.matches)}">${esc(wk.matches)}</b><small>${nMatch(wk.matches).replace(/^\d+ /, "")} за 7 дней</small></div><div><b data-min="${esc(wk.min)}">${esc(hm(wk.min))}</b><small>в игре</small></div>
      ${share ? `<div class="ring" style="--p:${share}"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="100"/></svg><div><b data-cnt="${share}" data-suf="%">${share}%</b><small>всех матчей недели</small></div></div>` : ""}</div></div></div>`;
  }
  // достижения: полученные — цветные, остальные — серые с прогрессом
  // свои достижения сайта сверх тех, что считает бот: по тем же данным (убийства, суды, соигроки, лобби, часы)
  const KT = (K && K.trials) || {}, wkT = (S.week && S.week.total) || {}, chN = (S.chars || []).filter(isCh).length;
  const weapN = new Set(kl.map(v => String(v.weapon || '').toLowerCase()).filter(Boolean)).size;
  const killCh = new Set(kl.map(v => String(v.char || '').toLowerCase()).filter(Boolean)).size;
  const topVictim = kl.reduce((m, v) => Math.max(m, v.n || 0), 0);
  const topCh = (S.chars || []).filter(isCh).reduce((m, c) => Math.max(m, c.matches || 0), 0);
  const EXTRA = [
    ["🩸", "Первая кровь", "Убить кого-то в матче", K ? K.total || 0 : 0, 1, "kill"],
    ["🔪", "Серийный убийца", "10 убийств", K ? K.total || 0 : 0, 10, "kill"],
    ["☠️", "Мясник", "30 убийств", K ? K.total || 0 : 0, 30, "kill"],
    ["📒", "Список жертв", "Убить 10 разных игроков", K ? K.victims || kl.length : 0, 10, "kill"],
    ["🎭", "Идеальное преступление", "Уйти безнаказанным после убийства", KT.escaped || 0, 1, "trial"],
    ["🕶️", "Мастер алиби", "Уйти безнаказанным 5 раз", KT.escaped || 0, 5, "trial"],
    ["⛓️", "Пойман с поличным", "Меня вычислили на суде", KT.caught || 0, 1, "trial"],
    ["🥀", "Козёл отпущения", "Казнён невиновным", KT.framed || 0, 1, "trial"],
    ["🗳️", "Главный подозреваемый", "20 голосов против меня", KT.votes || 0, 20, "trial"],
    ["⚖️", "Завсегдатай суда", "Пройти 25 судов", KT.rounds || 0, 25, "trial"],
    ["🤝", "Старый знакомый", "10 матчей с одним и тем же игроком", ((K && K.mates) || [])[0] ? K.mates[0].n : 0, 10, "people"],
    ["👥", "Душа компании", "Играть с 8 разными людьми", ((K && K.mates) || []).length, 8, "people"],
    ["🧭", "Бродяга", "Побывать в 5 разных лобби", (S.hubs || []).length, 5, "people"],
    ["📅", "Неделя в деле", "20 матчей за 7 дней", wkT.matches || 0, 20, "match"],
    ["🕰️", "Ветеран", "50 часов в Shinri за месяц", Math.floor(((S.total || {}).min || 0) / 60), 50, "match"],
    ["🎎", "Весь класс", "Сыграть за 25 разных персонажей", chN, 25, "match"],
    // ещё: убийства
    ["🪓", "Палач", "50 убийств", K ? K.total || 0 : 0, 50, "kill"],
    ["👁️", "Легенда класса", "100 убийств", K ? K.total || 0 : 0, 100, "kill"],
    ["🗡️", "Мастер оружия", "Убивать 3 разными орудиями", weapN, 3, "kill"],
    ["🧰", "Арсенал", "Убивать 6 разными орудиями", weapN, 6, "kill"],
    ["🎯", "Личная вендетта", "Убить одного игрока 3 раза", topVictim, 3, "kill"],
    ["😈", "Заклятый враг", "Убить одного игрока 5 раз", topVictim, 5, "kill"],
    ["🕸️", "Охота на всех", "Убить 25 разных игроков", K ? K.victims || kl.length : 0, 25, "kill"],
    ["🧥", "Маскарад", "Убивать за 3 разных персонажей", killCh, 3, "kill"],
    // суды
    ["🃏", "Первое злодейство", "Стать убийцей на суде", KT.asKiller || 0, 1, "trial"],
    ["🔁", "Рецидивист", "Быть убийцей на 10 судах", KT.asKiller || 0, 10, "trial"],
    ["💨", "Неуловимый", "Уйти безнаказанным 10 раз", KT.escaped || 0, 10, "trial"],
    ["👑", "Ультимативный убийца", "Уходить в 85% судов (от 5 судов убийцей)", (KT.asKiller || 0) >= 5 ? Math.round((KT.escaped || 0) / KT.asKiller * 100) : 0, 85, "trial"],
    ["😇", "Вне подозрений", "10 судов без единого голоса против", Math.max(0, (KT.rounds || 0) - (KT.suspected || 0)), 10, "trial"],
    ["📣", "Всеобщая мишень", "50 голосов против меня", KT.votes || 0, 50, "trial"],
    ["🏛️", "Ветеран суда", "Пройти 100 судов", KT.rounds || 0, 100, "trial"],
    // люди
    ["💞", "Неразлучные", "25 матчей с одним и тем же игроком", ((K && K.mates) || [])[0] ? K.mates[0].n : 0, 25, "people"],
    ["🎉", "Большая компания", "Играть с 20 разными людьми", ((K && K.mates) || []).length, 20, "people"],
    ["🗺️", "Кочевник", "Побывать в 10 разных лобби", (S.hubs || []).length, 10, "people"],
    // матчи
    ["🌱", "Разогрев", "5 матчей за неделю", wkT.matches || 0, 5, "match"],
    ["🔥", "Без выходных", "40 матчей за неделю", wkT.matches || 0, 40, "match"],
    ["📈", "Сотня за месяц", "100 матчей за 30 дней", (S.total || {}).matches || 0, 100, "match"],
    ["🌙", "Затворник", "100 часов в Shinri за месяц", Math.floor(((S.total || {}).min || 0) / 60), 100, "match"],
    ["💘", "Мейн", "50 матчей за одного персонажа", topCh, 50, "match"],
    ["🎨", "Универсал", "5 персонажей по 5+ матчей", (S.chars || []).filter(c => isCh(c) && (c.matches || 0) >= 5).length, 5, "match"],
  ].map(([icon, title, desc, cur, goal, cat]) => ({ icon, title, desc, done: cur >= goal, progress: [Math.min(cur, goal), goal], cat }));
  const botT = new Set((S.achievements || []).map(a => a.title));
  const ach = (S.achievements || []).concat(EXTRA.filter(a => !botT.has(a.title))).sort((a, b) => (b.done - a.done) || ((b.at || 0) - (a.at || 0)) || (b.progress[0] / b.progress[1] - a.progress[0] / a.progress[1]));
  const got = ach.filter(a => a.done).length;
  // вкладки по темам: бот присылает достижения про матчи, свои — с пометкой темы
  const ACH_TABS = [["all", "Все"], ["match", "Матчи"], ["kill", "Убийства"], ["trial", "Суды"], ["people", "Люди"]];
  // редкость — по тому, насколько трудна цель
  const TIER = [["br", "Бронза"], ["sv", "Серебро"], ["gd", "Золото"], ["pt", "Платина"]];
  ach.forEach(a => { if (!a.cat) a.cat = "match"; const g = (a.progress || [0, 1])[1] || 1;
    a.tier = a.tier != null ? a.tier : g <= 3 ? 0 : g <= 10 ? 1 : g <= 30 ? 2 : 3; });
  if (!ACH_TABS.some(([k]) => k === achTab)) achTab = "all";
  const achIn = achTab === "all" ? ach : ach.filter(a => a.cat === achTab);
  const achTabs = `<div class="shtg achtg">${ACH_TABS.map(([k, n]) => { const l = k === "all" ? ach : ach.filter(a => a.cat === k);
    return l.length ? `<button data-acht="${k}" class="${k === achTab ? "on" : ""}">${n} <small>${l.filter(a => a.done).length}/${l.length}</small></button>` : ""; }).join("")}</div>`;
  const pct = ach.length ? Math.round(got / ach.length * 100) : 0;
  const achHead = `<div class="achhd"><div class="ring" style="--p:${pct}"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="100"/></svg><b>${pct}%</b></div>
    <div class="ah-t"><b>${got} <small>из ${ach.length}</small></b><span>достижений открыто</span></div>
    <div class="ah-tiers">${TIER.map(([c, n], i) => { const l = ach.filter(a => a.tier === i); return `<span class="tc ${c}"><i></i>${n} <b>${l.filter(a => a.done).length}/${l.length}</b></span>`; }).join("")}</div></div>`;
  const near = a => !a.done && a.progress[0] / a.progress[1] >= .75;
  const badges = ach.length ? `<div class="sub" style="margin-top:26px">Достижения<small>${got} из ${ach.length}</small></div>${achHead}${achTabs}
    <div class="shach">${achIn.map((a, i) => `<div class="bd t${a.tier}${a.done ? " on" : ""}${near(a) ? " near" : ""}" style="--i:${Math.min(i, 30)}" title="${esc(a.desc + (a.done && a.at ? " · получено " + new Date(a.at).toLocaleDateString("ru-RU", { day: "numeric", month: "long" }) : ` · ${a.progress[0]} из ${a.progress[1]}`))}">
      <span class="ic"><i>${a.icon}</i></span><div class="t"><b>${esc(a.title)}</b><small>${esc(a.desc)}</small>
      ${a.done ? `<em class="tl">${TIER[a.tier][1]}${a.at ? " · " + new Date(a.at).toLocaleDateString("ru-RU", { day: "numeric", month: "short" }) : ""}</em>`
        : `<i class="pg"><u style="width:${Math.round(a.progress[0] / a.progress[1] * 100)}%"></u></i><em class="pn">${a.progress[0]} / ${a.progress[1]}${near(a) ? " · почти!" : ""}</em>`}</div></div>`).join("")}</div>${foldBtn("ach", achIn.length, 6, "все достижения")}` : "";
  const tot = S.total || {};
  $('shN').innerHTML = tot.matches ? `${nMatch(tot.matches)} · ${hrs(tot.min || 0)}<em class="wide"> за ${esc(S.days || 30)} дней</em>` : "";
  const html = `${last}${hist}${hero}${grid}${homies}${trials}${mates}${lobbies}${badges}${prof}`;
  if (box.dataset.h === html) return;          // ничего не изменилось — не трогаем (под курсором может играть музыка «Домашних»)
  box.dataset.h = html; box.innerHTML = html; shFold(box); trialAnim(box); shwAnim(box); chgAnim(box);
  box.querySelectorAll('[data-shp]').forEach(b => b.onclick = () => { shPeriod = b.dataset.shp; store.set('shPeriod', shPeriod); renderShinri(); });
  box.querySelectorAll('[data-acht]').forEach(b => b.onclick = () => { achTab = b.dataset.acht; store.set('achTab', achTab); renderShinri(); });
}


/* YouTube: последние ролики канала (их приносит бот) */
function renderYouTube(){
  const y = ACT && ACT.youtube, vids = (y && y.videos) || [];
  $('youtube').style.display = vids.length ? '' : 'none';
  if (!vids.length) return;
  const url = v => v.short ? `https://www.youtube.com/shorts/${encodeURIComponent(v.id)}` : `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
  const views = n => n == null ? '' : ' · ' + n.toLocaleString('ru-RU') + ' ' + (n%10===1 && n%100!==11 ? 'просмотр' : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? 'просмотра' : 'просмотров');
  const card = (v, big) => `<a class="yv${big ? ' big' : ''}" href="${url(v)}" target="_blank" rel="noopener">
    <div class="th" style="background-image:url('https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/${big ? 'hqdefault' : 'mqdefault'}.jpg')"><span class="pl"></span>${v.short ? '<span class="sh">Shorts</span>' : ''}</div>
    <div class="t"><b>${esc(v.title)}</b><small>${v.published ? agoLong(v.published) : esc(v.publishedText || '')}${views(v.views)}</small></div></a>`;
  $('yt').innerHTML = card(vids[0], true) + (vids.length > 1 ? `<div class="ys">${vids.slice(1, 4).map(v => card(v, false)).join('')}</div>` : '');
}


/* Аниме «Смотрю»: список с Shikimori или AniList (его приносит бот) */
function renderAnime(){
  const a = ACT && ACT.anime, list = ((a && a.list) || []).filter(x => x && x.title);
  $('anime').style.display = list.length ? '' : 'none';
  if (!list.length) return;
  $('anN').textContent = list.length;
  const safe = u => /^https:\/\//.test(u || '') ? u : '';
  const eps = x => { const top = x.total || x.aired;
    return (x.ep ? `${x.ep} серия` : 'начинаю') + (top ? ` из ${top}` : '') + (x.ongoing ? ` · онгоинг${x.aired && x.total && x.total !== x.aired ? ', вышло ' + x.aired : ''}` : ''); };
  $('anList').innerHTML = list.slice(0, 12).map(x => { const top = x.total || x.aired, k = top ? Math.min(1, x.ep / top) : 0, u = safe(x.url), img = safe(x.img);
    return `<${u ? `a href="${esc(u)}" target="_blank" rel="noopener"` : 'div'} class="ac">
      <div class="po">${img ? `<img src="${esc(img)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<span class="ph">${esc(x.title.slice(0, 1))}</span>${x.ongoing ? '<i class="og">онгоинг</i>' : ''}</div>
      <div class="t"><b title="${esc(x.title)}">${esc(x.title)}</b>${x.alt ? `<small class="al">${esc(x.alt)}</small>` : ''}<small>${esc(eps(x))}</small>
      ${top ? `<span class="pr" role="img" aria-label="Просмотрено ${x.ep} из ${top}"><i style="width:${(k * 100).toFixed(1)}%"></i></span>` : ''}</div></${u ? 'a' : 'div'}>`; }).join('');
  const prof = safe(a.url), name = a.src === 'anilist' ? 'AniList' : 'Shikimori';
  $('anNote').innerHTML = `Список берётся с ${prof ? `<a href="${esc(prof)}" target="_blank" rel="noopener">${name}</a>` : name}${a.checked ? ', обновлён ' + esc(ago(a.checked)) : ''}.`
    + (a.stats && a.stats.completed ? ` <button class="anMore" type="button" data-anp>Просмотрено: ${a.stats.completed} →</button>` : '');
}

/* Боковая панель «Просмотрено»: статистика и список досмотренного */
let anpTab = store.get('anpTab') || 'all';
const KIND_SHORT = { tv: 'TV', tv_short: 'TV', movie: 'Фильм', ova: 'OVA', ona: 'ONA', special: 'Спешл', tv_special: 'Спешл', music: 'Клип' };
function renderAnimePanel(){
  const a = ACT && ACT.anime, st = a && a.stats;
  const has = !!(st && (st.completed || st.watching));
  $('anTab').hidden = !has; if (!has){ closeAnp(); return; }
  $('anTabN').textContent = st.completed;
  const safe = u => /^https:\/\//.test(u || '') ? u : '', name = a.src === 'anilist' ? 'AniList' : 'Shikimori';
  const prof = safe(a.profile || a.url); $('anpProf').textContent = prof ? name + ' ↗' : ''; if (prof) $('anpProf').href = prof; else $('anpProf').removeAttribute('href');
  const n = x => (+x || 0).toLocaleString('ru-RU');
  const tile = (v, l) => `<div class="anS"><b>${v}</b><small>${l}</small></div>`;
  const tiles = tile(n(st.completed), plural(st.completed, 'тайтл досмотрен', 'тайтла досмотрено', 'тайтлов досмотрено'))
    + tile(n(st.episodes), plural(st.episodes, 'серия', 'серии', 'серий'))
    + tile('≈' + n(st.hours), `${plural(st.hours, 'час', 'часа', 'часов')}${st.hours >= 48 ? ' · ' + Math.round(st.hours / 24) + ' дн.' : ''}`)
    + tile(st.avg != null ? '★ ' + String(st.avg).replace('.', ',') : '—', st.scored ? `средняя оценка · ${st.scored}` : 'оценок нет');
  const segs = [['completed', 'Досмотрено', st.completed], ['watching', 'Смотрю', st.watching], ['onHold', 'Отложено', st.onHold], ['dropped', 'Брошено', st.dropped], ['planned', 'В планах', st.planned]].filter(x => x[2]);
  const sum = segs.reduce((s, x) => s + x[2], 0) || 1;
  const bar = `<div class="anBar" role="img" aria-label="${segs.map(x => x[1] + ' ' + x[2]).join(', ')}">${segs.map(x => `<i class="s-${x[0]}" style="flex:${x[2] / sum}"></i>`).join('')}</div>
    <div class="anLeg">${segs.map(x => `<span><i class="s-${x[0]}"></i>${x[1]} <b>${n(x[2])}</b></span>`).join('')}</div>`;
  const kinds = (st.kinds || []).length > 1 ? `<div class="anK">${st.kinds.map(k => `<span>${esc(k.name)} <b>${k.n}</b></span>`).join('')}</div>` : '';
  const pr = safe(a.profile), more = pr ? pr + (a.src === 'anilist' ? '/animelist' : '/list/anime') : safe(a.doneUrl || a.url);
  $('anpBody').innerHTML = `<div class="anSt">${tiles}</div>${bar}${kinds}
    <div class="anF"><div class="anT" role="tablist" aria-label="Что показать"></div>
      <div class="anQ"><input id="anpQ" type="search" placeholder="Найти в списке…" autocomplete="off" aria-label="Найти в списке" value="${esc(anpQ)}">
      <select id="anpS" aria-label="Порядок">${ANP_SORT.filter(([k]) => k !== 'score' || anpAll().some(x => x.score)).map(([k, t]) => `<option value="${k}"${k === anpSort ? ' selected' : ''}>${t}</option>`).join('')}</select></div></div>
    <div class="anL" id="anpL"></div>
    ${more ? `<a class="anAll" href="${esc(more)}" target="_blank" rel="noopener">Весь список на ${name} →</a>` : ''}`;
  renderAnpList();
}
/* список в панели: фильтр по статусу, поиск, порядок — перерисовывается без пересборки панели */
const ANP_ST = [['all', 'Все'], ['c', 'Просмотрено'], ['w', 'Смотрю'], ['h', 'Отложено'], ['d', 'Брошено'], ['p', 'В планах']];
const ANP_MARK = { c: ['✓', 'просмотрено'], w: ['▶', 'смотрю'], h: ['⏸', 'отложено'], d: ['✕', 'брошено'], p: ['☆', 'в планах'] };
const ANP_SORT = [['recent', 'Недавние'], ['abc', 'По алфавиту'], ['year', 'По году'], ['score', 'По оценке']];
let anpSort = store.get('anpSort') || 'recent', anpQ = '';
if (!['all', 'c', 'w', 'h', 'd', 'p'].includes(anpTab)) anpTab = 'all';
// весь список со статусами; со старой версии бота — только досмотренное
function anpAll(){ const a = ACT && ACT.anime; if (!a) return [];
  return a.all || (a.done || []).map(x => Object.assign({ st: 'c', total: x.ep }, x)); }
function renderAnpList(){
  const L = $('anpL'); if (!L) return;
  const all = anpAll(), cnt = { all: all.length }; for (const x of all) cnt[x.st] = (cnt[x.st] || 0) + 1;
  if (anpTab !== 'all' && !cnt[anpTab]) anpTab = 'all';
  const T = L.parentNode.querySelector('.anT');
  T.innerHTML = ANP_ST.filter(([k]) => cnt[k]).map(([k, t]) => `<button type="button" role="tab" data-anpt="${k}" class="st-${k}${k === anpTab ? ' on' : ''}" aria-selected="${k === anpTab}">${t} <small>${cnt[k]}</small></button>`).join('');
  const q = anpQ.trim().toLocaleLowerCase('ru');
  let list = all.filter(x => (anpTab === 'all' || x.st === anpTab) && (!q || (x.title + ' ' + (x.alt || '')).toLocaleLowerCase('ru').includes(q)));
  const byT = (x, y) => x.title.localeCompare(y.title, 'ru');
  if (anpSort === 'abc') list = list.slice().sort(byT);
  else if (anpSort === 'year') list = list.slice().sort((x, y) => (y.year || 0) - (x.year || 0) || byT(x, y));
  else if (anpSort === 'score') list = list.slice().sort((x, y) => (y.score || 0) - (x.score || 0) || byT(x, y));
  const safe = u => /^https:\/\//.test(u || '') ? u : '';
  const row = x => { const u = safe(x.url), img = safe(x.img), tag = u ? `a href="${esc(u)}" target="_blank" rel="noopener"` : 'div', m = ANP_MARK[x.st] || ANP_MARK.w;
    const prog = x.st === 'c' ? (x.total || x.ep ? (x.total || x.ep) + ' эп.' : '') : x.st === 'p' || (x.st === 'd' && x.ep) ? (x.total ? x.total + ' эп.' : '') : (x.ep || 0) + (x.total ? ' из ' + x.total : '') + ' эп.';
    const meta = [KIND_SHORT[x.kind] || '', x.year || '', prog].filter(Boolean).join(' · ');
    const k = x.total && x.st !== 'c' && x.st !== 'p' ? Math.min(1, (x.ep || 0) / x.total) : 0;
    return `<${tag} class="anR st-${esc(x.st)}"><span class="po">${img ? `<img src="${esc(img)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<i class="mk" title="${m[1]}">${m[0]}</i></span>
      <span class="tx"><b title="${esc(x.title)}">${esc(x.title)}</b><small><span class="sl">${m[1]}${x.st === 'd' && x.ep ? ' на ' + x.ep + '-й' : ''}</span>${meta ? ' · ' + esc(meta) : ''}</small>
      ${k ? `<span class="pr" role="img" aria-label="Просмотрено ${x.ep} из ${x.total}"><i style="width:${(k * 100).toFixed(1)}%"></i></span>` : ''}</span>${x.score ? `<em>★ ${x.score}</em>` : ''}</${u ? 'a' : 'div'}>`; };
  L.innerHTML = list.length ? list.map(row).join('') : `<p class="anE">${q ? 'Ничего не нашлось.' : 'Тут пока пусто.'}</p>`;
}
document.addEventListener('input', e => { if (e.target.id === 'anpQ'){ anpQ = e.target.value; renderAnpList(); } });
document.addEventListener('change', e => { if (e.target.id === 'anpS'){ anpSort = e.target.value; store.set('anpSort', anpSort); renderAnpList(); } });
function openAnp(){ renderAnimePanel(); if ($('anTab').hidden) return; const p = $('anp'); p.hidden = false; requestAnimationFrame(() => p.classList.add('on')); $('anTab').setAttribute('aria-expanded', 'true'); $('anpX').focus({ preventScroll: true }); }
function closeAnp(){ const p = $('anp'); if (p.hidden) return; p.classList.remove('on'); $('anTab').setAttribute('aria-expanded', 'false'); setTimeout(() => { if (!p.classList.contains('on')) p.hidden = true; }, 300); }
$('anTab').onclick = () => $('anp').classList.contains('on') ? closeAnp() : openAnp();
$('anpX').onclick = closeAnp;
document.addEventListener('click', e => {
  if (e.target.closest('[data-anp]')){ openAnp(); return; }
  const t = e.target.closest('[data-anpt]'); if (t){ anpTab = t.dataset.anpt; store.set('anpTab', anpTab); renderAnpList(); return; }
  if ($('anp').classList.contains('on') && !e.target.closest('#anp,#anTab')) closeAnp();
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeAnp(); });


/* в голосовом: я и друзья из списка; остальные — числом */
let VOICE = null;
function renderVoice(){
  const v = VOICE, box = $('voice'); if (!box) return;
  if (!v || !v.people || !v.people.length){ box.innerHTML = ''; return; }
  const av = p => p.avatar ? `https://cdn.discordapp.com/avatars/${p.id}/${p.avatar}.png?size=64` : defAv(p.id);
  const st = p => [p.stream ? '<span class="live">LIVE</span>' : '', p.deaf ? '<i>🔇 не слышит</i>' : p.mute ? '<i>микрофон выкл.</i>' : ''].join('');
  const others = v.others > 0 ? `<span class="vo">и ещё ${v.others}</span>` : '';
  box.innerHTML = `<div class="voice"><div class="vh"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>
    <div><b>В голосовом · ${esc(v.channel)}</b><small class="tm" data-s="${v.since}"></small></div></div>
    <div class="vp">${v.people.map(p => `<span class="vm${p.me ? ' me' : ''}"><img src="${esc(av(p))}" alt="">${esc(p.me ? 'я' : p.name)}${st(p)}</span>`).join('')}${others}</div></div>`;
  tickNow();
}

/* Telegram: последние посты каналов, новые первыми */
const TG_SHOW = 6;
let tgAll = false, tgCards = [];
// раскладка «кирпичиками»: каждая следующая карточка уходит в самую короткую колонку,
// так нет пустых дыр рядом с высокими постами, а новые остаются сверху
function tgLayout(){
  const box = $('tgl'), n = tgCols = Math.max(1, Math.floor((box.clientWidth + 14) / 334));
  box.innerHTML = '<div class="tgc"></div>'.repeat(n);
  const cols = [...box.children];
  tgCards.forEach(h => {
    const col = cols.reduce((a, b) => b.offsetHeight < a.offsetHeight ? b : a);
    col.insertAdjacentHTML('beforeend', h);
  });
}
let tgCols = 0;
addEventListener('resize', () => {
  const n = Math.max(1, Math.floor(($('tgl').clientWidth + 14) / 334));
  if (n !== tgCols && tgCards.length){ tgCols = n; tgLayout(); }
});
/* фото постов: копии от бота (telegram-media.json) — ссылки Telegram через несколько дней протухают */
let TGM = {}, tgmV = null, tgmBusy = false;
async function loadTgMedia(){
  const v = ACT && ACT.tgMediaV;
  if (!v || v === tgmV || tgmBusy || !gistId) return;
  tgmBusy = true;
  try { const t = await rawFile(gistId, 'telegram-media.json'); if (t){ TGM = (JSON.parse(t).m) || {}; tgmV = v; renderTelegram(); } } catch(e){}
  tgmBusy = false;
}
const tgImg = (key, url) => TGM[key] || url;
/* аватарка канала: ссылка от бота тоже протухает — тогда своя копия из art/tg/, а если и её нет — значок Telegram */
const tgAvLocal = ch => `art/tg/${encodeURIComponent(ch || '')}.webp`;
window.tgAvFail = img => { const alt = img.dataset.alt; if (alt && !img.src.endsWith(alt)){ img.dataset.alt = ''; img.src = alt; return; }
  const s = document.createElement('span'); s.className = 'noav'; s.innerHTML = ICONS.tg; img.replaceWith(s); };
/* ссылки в тексте поста: карточка сама ссылка, вложить <a> нельзя — кликабельный span */
const tgLinks = t => esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,!?;:)»"'])/g, u => `<span class="tl" data-href="${u}" role="link" tabindex="0">${u}</span>`);
document.addEventListener('click', e => { const l = e.target.closest('.tp .tl'); if (!l) return; e.preventDefault(); e.stopPropagation();
  window.open(l.dataset.href.replace(/&amp;/g, '&'), '_blank', 'noopener'); }, true);
/* музыка из канала: сам файл Telegram сайтам не отдаёт — играем 30-секундное превью из iTunes */
function tgMusicInfo(p){
  if (p.audio && p.audio.title) return { title: p.audio.title, artist: p.audio.artist || '', yt: /^[\w-]{11}$/.test(p.audio.yt || '') ? p.audio.yt : '' };
  if ((p.photos && p.photos.length) || p.photo || !p.text) return null;
  const t = p.text.replace(/^♪\s*/, '');
  const m = /^([^\n—]{1,80}) — ([^\n]{2,120})$/.exec(t);
  return m ? { title: m[1].trim(), artist: m[2].trim() } : null;
}
const tgMusicCache = {};
function tgMusic(p){
  const mi = tgMusicInfo(p); if (!mi) return '';
  const k = mi.title + '|' + mi.artist;
  return `<div class="tmu${mi.yt ? ' yt' : ''}" data-k="${esc(k)}" data-t="${esc(mi.title)}" data-a="${esc(mi.artist)}"${mi.yt ? ` data-yt="${mi.yt}"` : ''}>
    <div class="cv">${mi.yt ? `<img src="https://i.ytimg.com/vi/${mi.yt}/mqdefault.jpg" alt="" loading="lazy"><div class="ytbox"></div>` : '<i>♪</i>'}</div>
    <div class="mi"><b>${esc(mi.title)}</b><small>${esc(mi.artist)}</small>
      <div class="pl"><button type="button" class="pp" aria-label="Слушать превью" disabled><svg viewBox="0 0 24 24"><path class="i-play" d="M8 5v14l11-7z"/><path class="i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>
      <span class="bar"><i></i></span><em>ищу превью…</em></div></div></div>`;
}
function itunesFind(title, artist){
  const key = title + '|' + artist;
  if (tgMusicCache[key]) return tgMusicCache[key];
  return tgMusicCache[key] = new Promise(res => {
    const cb = 'itcb' + Math.random().toString(36).slice(2), sc = document.createElement('script');
    const done = v => { delete window[cb]; sc.remove(); clearTimeout(to); res(v); };
    const to = setTimeout(() => done(null), 8000);
    const norm = x => (x || '').toLowerCase().replace(/[’'`"«»]/g, '').replace(/\(.*?\)|\[.*?\]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    window[cb] = d => {
      const nt = norm(title), arts = artist.split(/,|&| feat\.? | x /i).map(norm).filter(Boolean);
      const ok = ((d && d.results) || []).filter(r => r.previewUrl && norm(r.trackName).startsWith(nt) && arts.some(a => norm(r.artistName).includes(a) || a.includes(norm(r.artistName))));
      done(ok[0] || null);
    };
    sc.onerror = () => done(null);
    sc.src = `https://itunes.apple.com/search?term=${encodeURIComponent(artist.split(',')[0] + ' ' + title)}&media=music&entity=song&limit=15&callback=${cb}`;
    document.head.appendChild(sc);
  });
}
let tmuAudio = null, tmuCur = null;
/* трек целиком: встроенный плеер YouTube (видео бот нашёл сам), виден маленьким окошком на месте обложки */
let ytApi = null, ytP = null, ytEl = null, ytTick = 0;
const ytLoad = () => ytApi || (ytApi = new Promise(res => {
  const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { prev && prev(); res(window.YT); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
}));
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function ytStop(){ if (ytP && ytEl){ try { ytP.pauseVideo(); } catch(e){} ytEl.classList.remove('play'); } }
async function ytToggle(el){
  if (tmuAudio && !tmuAudio.paused){ tmuAudio.pause(); tmuCur && tmuCur.classList.remove('play'); }
  if (ytEl === el && ytP){ const st = ytP.getPlayerState(); if (st === 1 || st === 3){ ytP.pauseVideo(); el.classList.remove('play'); } else { ytP.playVideo(); el.classList.add('play'); } return; }
  ytStop(); if (ytP){ try { ytP.destroy(); } catch(e){} ytP = null; }
  if (ytEl && ytEl !== el){ ytEl.classList.remove('on', 'play'); ytEl.querySelector('.bar i').style.width = '0'; ytEl.querySelector('em').textContent = 'целиком · YouTube'; }
  ytEl = el; el.classList.add('on', 'load'); el.querySelector('em').textContent = 'загружаю…';
  const YT = await ytLoad(); if (ytEl !== el) return;
  const box = el.querySelector('.ytbox'); box.innerHTML = '<div></div>';
  ytP = new YT.Player(box.firstChild, { videoId: el.dataset.yt, width: 112, height: 63,
    playerVars: { autoplay: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, iv_load_policy: 3 },
    events: {
      onReady: e => { e.target.setVolume(70); e.target.playVideo(); },
      onStateChange: e => { if (ytEl !== el) return; el.classList.toggle('play', e.data === 1 || e.data === 3); if (e.data === 1) el.classList.remove('load');
        if (e.data === 0){ el.classList.remove('play'); el.querySelector('.bar i').style.width = '0'; } },
      // встраивание запрещено или видео удалено — играем превью из iTunes
      onError: () => { if (ytEl !== el) return; el.classList.remove('on', 'load', 'play', 'yt'); delete el.dataset.yt; ytP = null; el.querySelector('em').textContent = 'ищу превью…';
        el.querySelector('.pp').disabled = true; el.removeAttribute('data-on'); tmuInit(); }
    } });
  clearInterval(ytTick);
  ytTick = setInterval(() => { if (!ytP || ytEl !== el || !ytP.getDuration) return; const d = ytP.getDuration() || 0, t = ytP.getCurrentTime() || 0;
    if (d){ el.querySelector('.bar i').style.width = (t / d * 100) + '%'; el.querySelector('em').textContent = `${mmss(t)} / ${mmss(d)}`; } }, 500);
}
function tmuInit(){
  document.querySelectorAll('#tgl .tmu:not([data-on])').forEach(el => {
    el.dataset.on = '1';
    if (el.dataset.yt){ el.querySelector('em').textContent = 'целиком · YouTube'; el.querySelector('.pp').disabled = false; return; }
    itunesFind(el.dataset.t, el.dataset.a).then(r => {
      const em = el.querySelector('em'), btn = el.querySelector('.pp');
      if (!r){ el.classList.add('none'); em.textContent = 'превью нет · слушать в Telegram'; return; }
      el.dataset.src = r.previewUrl;
      if (r.artworkUrl100) el.querySelector('.cv').innerHTML = `<img src="${esc(r.artworkUrl100.replace('100x100', '300x300'))}" alt="" loading="lazy">`;
      em.textContent = 'превью 0:30'; btn.disabled = false;
    });
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest('.tmu .pp'); if (!b) return; e.preventDefault(); e.stopPropagation();
  const el = b.closest('.tmu');
  if (el.dataset.yt){ ytToggle(el); return; }
  if (!el.dataset.src) return;
  ytStop();
  if (!tmuAudio){ tmuAudio = new Audio(); tmuAudio.volume = .7;
    tmuAudio.addEventListener('timeupdate', () => { if (tmuCur) tmuCur.querySelector('.bar i').style.width = (tmuAudio.currentTime / (tmuAudio.duration || 30) * 100) + '%'; });
    tmuAudio.addEventListener('ended', () => { if (tmuCur){ tmuCur.classList.remove('play'); tmuCur.querySelector('.bar i').style.width = '0'; } }); }
  if (tmuCur === el && !tmuAudio.paused){ tmuAudio.pause(); el.classList.remove('play'); return; }
  if (tmuCur && tmuCur !== el){ tmuCur.classList.remove('play'); tmuCur.querySelector('.bar i').style.width = '0'; }
  if (tmuCur !== el){ tmuAudio.src = el.dataset.src; }
  tmuCur = el; tmuAudio.play().then(() => el.classList.add('play')).catch(() => {});
}, true);

/* фото протухло, а копии от бота нет — показываем официальную вставку поста от Telegram: там картинка всегда свежая */
const tgEmb = new Set();
const tgEmbUrl = u => { const m = /^https:\/\/t\.me\/(?:s\/)?([\w]{4,})\/(\d+)/.exec(u || ''); return m ? `https://t.me/${m[1]}/${m[2]}?embed=1&dark=1&userpic=false` : null; };
function tgEmbed(card){
  const src = tgEmbUrl(card && card.getAttribute('href')); if (!src || card.classList.contains('emb')) return;
  tgEmb.add(card.getAttribute('href'));
  const d = document.createElement('div'); d.className = 'tpe';
  d.innerHTML = `<iframe src="${esc(src)}" title="Пост в Telegram" loading="lazy" scrolling="no" onload="setTimeout(()=>this.parentNode.classList.add('ok'),2000)"></iframe>`;
  card.querySelectorAll(':scope > .ph,:scope > .phs,:scope > p').forEach(e => e.remove());
  card.querySelector('.hd').after(d); card.classList.add('emb');
}
window.tgPhFail = img => { const c = img.closest('.tp'); if (tgEmbUrl(c && c.getAttribute('href'))) tgEmbed(c); else { img.parentNode.classList.add('nf'); img.remove(); } };
// вставка сама сообщает свою высоту
addEventListener('message', e => {
  if (e.origin !== 'https://t.me') return;
  let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch(_){ return; }
  if (!d || d.event !== 'resize' || !(d.height > 0)) return;
  document.querySelectorAll('.tpe iframe').forEach(f => { if (f.contentWindow === e.source){ f.style.height = Math.ceil(d.height) + 'px'; f.parentNode.classList.add('ok'); } });
});
function tgPhotos(p){
  const ph = (p.photos && p.photos.length ? p.photos : p.photo ? [p.photo] : []).slice(0, 4);
  const one = (u, i) => `<div class="ph"><img src="${esc(tgImg(`${p.id}#${i}`, u))}" alt="" loading="lazy" onerror="tgPhFail(this)"></div>`;
  if (ph.length < 2) return ph.map(one).join('');
  return `<div class="phs n${ph.length}">${ph.map(one).join('')}</div>`;
}
function renderTelegram(){
  const chans = (ACT && ACT.telegram) || [];
  // новая программа присылает posts; старая — один post (+ texts)
  loadTgMedia();
  const list = chans.flatMap(c => (c.posts || [c.post, ...(c.texts || [])]).filter(Boolean).map(p => ({ c, p })))
    .sort((a, b) => (b.p.date || 0) - (a.p.date || 0));
  $('telegram').style.display = list.length ? '' : 'none';
  if (!list.length) return;
  const shown = tgAll ? list : list.slice(0, TG_SHOW);
  tgCards = shown.map(({ c, p }) =>
    `<a class="tp" href="${esc(p.url)}" target="_blank" rel="noopener">
      <div class="hd"><img src="${esc(c.avatar ? tgImg('avatar:' + c.channel, c.avatar) : tgAvLocal(c.channel))}" data-alt="${esc(tgAvLocal(c.channel))}" alt="" onerror="tgAvFail(this)"><div><b>${esc(c.title)}</b><small>@${esc(c.channel)}</small></div></div>
      ${tgPhotos(p)}
      ${tgMusic(p) || (p.text ? `<p>${tgLinks(p.text)}</p>` : '')}
      <div class="ft"><span>${p.date ? agoLong(p.date) : ''}${p.views ? ' · ' + esc(p.views) + ' просм.' : ''}</span><span>Открыть в Telegram ↗</span></div></a>`);
  tgLayout();
  tmuInit();
  if (tgEmb.size) document.querySelectorAll('#tgl .tp').forEach(c => { if (tgEmb.has(c.getAttribute('href'))) tgEmbed(c); });
  const more = $('tgMore');
  more.hidden = list.length <= TG_SHOW;
  more.textContent = tgAll ? 'Свернуть' : `Показать ещё (${list.length - TG_SHOW})`;
}
$('tgMore').onclick = () => { tgAll = !tgAll; renderTelegram(); if (!tgAll) $('telegram').scrollIntoView({ behavior: 'smooth' }); };

/* Steam: во что играл за 2 недели */
const steamHeader = id => `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${encodeURIComponent(id)}/header.jpg`;
function imgNext(img){                 // следующая запасная картинка, а если их нет — пустое место
  const rest = (img.dataset.alt || '').split(' ').filter(Boolean);
  if (rest.length){ img.dataset.alt = rest.slice(1).join(' '); img.src = rest[0]; }
  else { img.onerror = null; img.style.visibility = 'hidden'; }
}
function renderSteam(){
  const s = ACT && ACT.steam, box = $('steam'); if (!box) return;
  const g = (s && s.games) || [];
  if (!g.length){ box.innerHTML = ''; return; }
  const max = Math.max(...g.map(x => x.h2w), .1);
  const h = n => n.toLocaleString('ru-RU', {maximumFractionDigits: n < 10 ? 1 : 0}) + ' ч';
  const sum = g.reduce((a, x) => a + x.h2w, 0);
  const A = (ACT && ACT.achievements) || null, ach = x => A && x.appid && A.games[x.appid];
  const achLine = x => { const a = ach(x); return a ? `<small class="ach" title="${a.done} из ${a.total} достижений"><i style="--p:${a.pct}%"></i>🏆 ${a.pct}% · ${a.done}/${a.total}</small>` : ''; };
  const recent = A && (A.recent || []).length ? `<div class="sub" style="margin-top:22px">Последние достижения</div><div class="sach">${A.recent.map(r => `<a href="${r.appid ? `https://steamcommunity.com/stats/${esc(r.appid)}/achievements` : esc(s.profile)}" target="_blank" rel="noopener" data-tip-html="${esc(`<b>${esc(r.name)}</b>${r.desc ? '<br>' + esc(r.desc) : ''}<br>${esc(r.game)} · ${new Date(r.at).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}`)}">${r.icon ? `<img src="${esc(r.icon)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">` : '<img alt="" style="visibility:hidden">'}<div class="t"><b>${esc(r.name)}</b><small>${esc(r.game)}</small></div><time>${esc(ago(r.at))}</time></a>`).join('')}</div>` : '';
  box.innerHTML = `<div class="sub">Steam за 2 недели<small>${h(sum)} всего${s.profile ? ` · <a href="${esc(s.profile)}" target="_blank" rel="noopener" style="color:var(--dim)">профиль ↗</a>` : ''}</small></div>
    <div class="st">${g.map(x => `<a class="sg" href="${x.appid ? `https://store.steampowered.com/app/${esc(x.appid)}` : esc(s.profile)}" target="_blank" rel="noopener" data-tip-html="${esc(`<b>${esc(x.name)}</b><br>за 2 недели: ${h(x.h2w)}<br>всего: ${h(x.total)}`)}">
      ${x.img || x.logo || x.appid ? `<img src="${esc(x.img || x.logo || steamHeader(x.appid))}" data-alt="${esc([x.logo, x.appid ? steamHeader(x.appid) : ''].filter(u => u && u !== (x.img || x.logo)).join(' '))}" alt="" onerror="imgNext(this)">` : '<img alt="" style="visibility:hidden">'}
      <div class="t"><b>${esc(x.name)}</b><div class="tr"><u style="width:${Math.max(2, x.h2w/max*100)}%"></u></div>${achLine(x)}</div>
      <div class="v"><b>${h(x.h2w)}</b><small>всего ${h(x.total)}</small></div></a>`).join('')}</div>${recent}`;
}


/* лента изменений: последние коммиты из публичных репозиториев */
// сам сайт и CyberSite здесь не показываем: про сайт — Update log
const ownRepo = r => ['cybersite', `${GH_USER}.github.io`.toLowerCase()].includes(String(r || '').toLowerCase());
function renderCommits(){
  const list = ((ACT && ACT.commits) || []).filter(c => c && c.repo && !ownRepo(c.repo));
  $('changes').style.display = list.length ? '' : 'none';
  if (!list.length) return;
  const colors = {};
  PROJECTS.forEach(p => colors[p.repo.toLowerCase()] = p.style === 'p5' ? '#ff4a5f' : p.style === 'cyber' ? '#ff4ddb' : p.style === 'p4' ? '#ffd400' : '');
  $('cm').innerHTML = list.map(c => {
    const col = colors[c.repo.toLowerCase()];
    return `<a class="ci" href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc(new Date(c.time).toLocaleString('ru-RU'))}">
      <span class="rp"${col ? ` style="color:${col}"` : ''}>${esc(c.repo)}</span><span class="ms">${esc(c.msg)}<code>${esc(c.sha)}</code></span><time>${agoLong(c.time)}</time></a>`;
  }).join('');
}


/* программы: последняя версия, скачивания, «что нового», описание из README (всё кладёт бот в activity.json) */
let BOT_ALIVE = false;
const plural = (n, a, b, c) => n%10===1 && n%100!==11 ? a : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? b : c;
function renderPrograms(){
  const pr = (ACT && ACT.programs) || {};
  const by = Object.fromEntries(Object.entries(pr).map(([k, v]) => [k.toLowerCase(), v]));
  const run = new Set(BOT_ALIVE ? ((ACT && ACT.running) || []).map(x => x.toLowerCase()) : []);
  document.querySelectorAll('#grid .pj').forEach(c => {
    const k = (c.dataset.repo || '').toLowerCase(), x = by[k];
    const p = PROJECTS.find(q => q.repo.toLowerCase() === k);
    if (x && x.desc && p && p.auto && /^Описание скоро/.test(p.text)){ p.text = x.desc; const el = c.querySelector('p'); if (el) el.textContent = x.desc; }
    let box = c.querySelector('.rel');
    if (!box){ box = document.createElement('div'); box.className = 'rel'; (c.querySelector('.upd') || c.querySelector('.tags')).after(box); }
    const html = x && x.tag ? `<div class="rv1"><a class="ver" href="${esc(x.url || GH + c.dataset.repo + '/releases')}" target="_blank" rel="noopener" title="${esc(new Date(x.at).toLocaleString('ru-RU'))}">${esc(x.tag)}</a><span>${esc(agoLong(x.at))}</span>${x.downloads ? `<span class="dl" title="все версии вместе">⬇ ${x.downloads.toLocaleString('ru-RU')} ${plural(x.downloads, 'скачивание', 'скачивания', 'скачиваний')}</span>` : ''}</div>`
      + ((x.notes || []).length ? `<details class="wn"><summary>Что нового</summary><ul>${x.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></details>` : '') : '';
    if (box.dataset.h !== html){ box.dataset.h = html; box.innerHTML = html; }
    c.classList.toggle('running', run.has(k));
  });
}

/* «сейчас открыто»: какие из моих программ запущены на ПК прямо сейчас */
function renderRunning(){
  const box = $('running'); if (!box) return;
  const list = BOT_ALIVE ? ((ACT && ACT.running) || []) : [];
  if (!list.length){ box.innerHTML = ''; return; }
  const title = n => (PROJECTS.find(p => p.repo.toLowerCase() === n.toLowerCase()) || {}).title || n.replace(/[-_]+/g, ' ');
  box.innerHTML = `<div class="run"><span class="lb"><i></i>Сейчас открыто у меня</span>${list.map(n => `<a href="#projects" data-go="${esc(n)}">${esc(title(n))}</a>`).join('')}</div>`;
  box.querySelectorAll('[data-go]').forEach(a => a.onclick = e => {
    const c = [...document.querySelectorAll('#grid .pj')].find(x => x.dataset.repo.toLowerCase() === a.dataset.go.toLowerCase());
    if (!c) return; e.preventDefault(); c.scrollIntoView({ behavior: 'smooth', block: 'center' }); c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');
  });
}

/* карта активности за год: сколько играл каждый день (как у GitHub) */
function renderYear(){
  const box = $('year'); if (!box) return;
  const Y = (ACT && ACT.year) || {};
  const ds = d => d.toLocaleDateString('sv-SE');
  const vals = Object.values(Y).filter(v => v > 0);
  if (!vals.length){ box.innerHTML = ''; return; }
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const start = new Date(today); start.setDate(start.getDate() - 364);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));      // с понедельника
  const lvl = m => !m ? 0 : m < 30 ? 1 : m < 90 ? 2 : m < 180 ? 3 : 4;
  let cells = '', months = '', lastM = -1, col = 0, total = 0, daysOn = 0, best = ['', 0], streak = 0, cur = 0;
  for (const d = new Date(start); d <= today; d.setDate(d.getDate() + 1)){
    const k = ds(d), m = Y[k] || 0, row = (d.getDay() + 6) % 7;
    if (row === 0){ col++; if (d.getMonth() !== lastM && d.getDate() <= 7){ lastM = d.getMonth(); months += `<span style="grid-column:${col}">${d.toLocaleDateString('ru-RU', {month:'short'}).replace('.', '')}</span>`; } }
    if (m > 0){ total += m; daysOn++; cur++; if (m > best[1]) best = [k, m]; } else if (k !== ds(today)) cur = 0;
    streak = Math.max(streak, cur);
    const tip = `<b>${d.toLocaleDateString('ru-RU', {weekday:'short', day:'numeric', month:'long', year:'numeric'})}</b><br>${m ? hm(m) + ' в играх' : 'не играл'}`;
    cells += `<i class="l${lvl(m)}${k === ds(today) ? ' td' : ''}" style="grid-column:${col};grid-row:${row + 1}" data-tip-html="${esc(tip)}"></i>`;
  }
  const since = Object.keys(Y).sort()[0];
  box.innerHTML = `<div class="sub">Активность за год<small>часы в играх по дням${since ? ' · считаю с ' + new Date(since + 'T12:00:00').toLocaleDateString('ru-RU', {day:'numeric', month:'long'}) : ''}</small></div>
    <div class="gtot"><div><b>${hrs(total)}</b><small>за год</small></div><div><b>${daysOn}</b><small>${plural(daysOn, 'день', 'дня', 'дней')} с игрой</small></div><div><b>${streak}</b><small>${plural(streak, 'день', 'дня', 'дней')} подряд — рекорд</small></div>${best[1] ? `<div><b>${hrs(best[1])}</b><small>рекорд за день · ${new Date(best[0] + 'T12:00:00').toLocaleDateString('ru-RU', {day:'numeric', month:'short'})}</small></div>` : ''}</div>
    <div class="yh"><div class="ym" style="grid-template-columns:repeat(${col},1fr)">${months}</div><div class="yg" style="grid-template-columns:repeat(${col},1fr)">${cells}</div>
    <div class="yl">меньше <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> больше</div></div>`;
}


/* TikTok: официальный блок профиля, грузится, только когда до него долистали */
(function tiktok(){
  const box = $('ttBox'); let done = false;
  function load(){
    if (done) return; done = true;
    box.insertAdjacentHTML('afterbegin', `<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@severeclaw3" data-unique-id="severeclaw3" data-embed-type="creator" style="max-width:780px;min-width:288px"><section><a target="_blank" rel="noopener" href="https://www.tiktok.com/@severeclaw3">@severeclaw3</a></section></blockquote>`);
    const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.tiktok.com/embed.js';
    sc.onerror = () => { box.querySelector('blockquote')?.remove(); box.querySelector('.ph').firstChild.textContent = 'TikTok не загрузился (возможно, он заблокирован у тебя без VPN). '; };
    document.body.appendChild(sc);
    // когда TikTok подставил свой iframe — убираем заглушку
    const mo = new MutationObserver(() => { if (box.querySelector('iframe')){ box.querySelector('.ph')?.remove(); mo.disconnect(); } });
    mo.observe(box, { childList: true, subtree: true });
    setTimeout(() => { if (!box.querySelector('iframe')){ const ph = box.querySelector('.ph'); if (ph) ph.firstChild.textContent = 'TikTok не загрузился (возможно, он заблокирован у тебя без VPN). '; box.querySelector('blockquote')?.remove(); } }, 15000);
  }
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)){ load(); o.disconnect(); } }, { rootMargin: '400px' }).observe(box);
})();


/* ================= отзывы о программах ================= */
let REVIEWS = [];
const starStr = n => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
const pl = (n, a, b, c) => n%10===1 && n%100!==11 ? a : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? b : c;
function revOf(repo){ return REVIEWS.filter(r => r.repo.toLowerCase() === repo.toLowerCase()); }
function renderRatings(){
  document.querySelectorAll('.pj .rate').forEach(b => {
    const list = revOf(b.dataset.rw);
    if (!list.length){ b.querySelector('.s').textContent = '☆☆☆☆☆'; b.querySelector('.n').textContent = 'оставить отзыв'; return; }
    const avg = list.reduce((a, r) => a + r.stars, 0) / list.length;
    b.querySelector('.s').textContent = starStr(avg);
    b.querySelector('.n').textContent = `${avg.toFixed(1).replace('.', ',')} · ${list.length} ${pl(list.length, 'отзыв', 'отзыва', 'отзывов')}`;
  });
}
let rwRepo = null, rwStars = 0;
function openReviews(repo){
  rwRepo = repo; rwStars = 0;
  const p = PROJECTS.find(x => x.repo === repo);
  $('rwT').textContent = (p ? p.title : repo) + ' · отзывы';
  const list = revOf(repo);
  const avg = list.length ? list.reduce((a, r) => a + r.stars, 0) / list.length : 0;
  $('rwAvg').innerHTML = list.length ? `<b>${starStr(avg)}</b> ${avg.toFixed(1).replace('.', ',')} из 5 · ${list.length} ${pl(list.length, 'отзыв', 'отзыва', 'отзывов')}` : 'Отзывов пока нет. Будь первым.';
  $('rwList').innerHTML = list.map(r => `<div class="rwi"><div class="top"><span class="s">${starStr(r.stars)}</span><b>${esc(r.name)}</b><time>${new Date(r.time).toLocaleDateString('ru-RU', {day:'numeric', month:'long', year:'numeric'})}</time></div><p>${esc(r.text)}</p>${r.reply && r.reply.text ? `<div class="rwr"><b>SevereClaw ответил</b><p>${esc(r.reply.text)}</p></div>` : ''}</div>`).join('');
  const sent = store.get('rw:' + repo.toLowerCase());
  $('rwF').innerHTML = sent ? '<div class="done">Ты уже оставил отзыв на эту программу. Он появится здесь после проверки.</div>' : `
    <div class="lb">Твой отзыв</div>
    <div class="pick" id="rwPick">${[1,2,3,4,5].map(n => `<button data-n="${n}" aria-label="${n} из 5">★</button>`).join('')}</div>
    <input id="rwName" maxlength="40" placeholder="Имя (можно не писать)">
    <textarea id="rwText" maxlength="600" placeholder="Что понравилось, что нет, чего не хватает"></textarea>
    <div class="row2"><small>Отзыв появится после проверки</small><button class="send" id="rwSend" disabled>Отправить</button></div>`;
  if (!sent){
    const upd = () => { $('rwSend').disabled = !(rwStars && $('rwText').value.trim().length >= 3); };
    $('rwPick').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; rwStars = +b.dataset.n;
      $('rwPick').querySelectorAll('button').forEach(x => x.classList.toggle('on', +x.dataset.n <= rwStars)); upd(); };
    $('rwText').oninput = upd;
    $('rwSend').onclick = () => {
      let vid = store.get('vid'); if (!vid){ vid = Math.random().toString(36).slice(2, 12); store.set('vid', vid); }
      ntfy({ t:"review", repo: rwRepo, stars: rwStars, text: $('rwText').value.trim(), name: $('rwName').value.trim(), vid });
      store.set('rw:' + rwRepo.toLowerCase(), Date.now());
      $('rwF').innerHTML = '<div class="done">Спасибо! Отзыв появится здесь после проверки.</div>';
    };
  }
  $('rwm').classList.add('on');
}
function closeReviews(){ $('rwm').classList.remove('on'); }
document.addEventListener('click', e => { const b = e.target.closest('.pj .rate'); if (b) openReviews(b.dataset.rw); });
// со страницы программы: /?review=<репозиторий>#projects — сразу окно отзыва (когда загрузятся уже оставленные)
{ const repo = new URLSearchParams(location.search).get('review'), p = repo && PROJECTS.find(x => x.repo.toLowerCase() === repo.toLowerCase()) || PAGES[repo] && { repo };
  if (p){ history.replaceState(null, '', location.pathname + location.hash); const s = Date.now(), w = setInterval(() => { if (!ACT && Date.now() - s < 3500) return;
    clearInterval(w); $('ask').classList.remove('on'); openReviews(p.repo); }, 200); } }
$('rwX').onclick = closeReviews;
$('rwm').addEventListener('click', e => { if (e.target === $('rwm')) closeReviews(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('rwm').classList.contains('on')) closeReviews(); });

/* ================= данные из gist (их кладёт бот) ================= */
const PFILE = "presence.json", VFILE = "visitors.json", AFILE = "activity.json", RFILE = "reviews.json", STALE = 12*60*1000;
let gistId = store.get('presenceGist');
// Сам список gist — запрос к API GitHub (60 в час на IP без входа, через VPN их делят многие),
// поэтому он делается редко. Файлы читаются по прямой ссылке, у неё такого лимита нет.
let apiLimited = false, lastFind = 0;
async function findGist(){
  lastFind = Date.now();
  let r;
  try { r = await fetch(`https://api.github.com/users/${GH_USER}/gists?per_page=100`, { cache: "no-store" }); } catch(e){ return null; }
  apiLimited = r.status === 403 || r.status === 429;
  if (!r.ok) return null;
  const list = (await r.json()).filter(g => g.files && g.files[PFILE])
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  const id = list.length ? list[0].id : null;
  if (id) store.set('presenceGist', id); else store.del('presenceGist');
  return id;
}
function noStatus(msg){ $('stt').textContent = msg; $('acts').innerHTML = ""; }
const rawFile = (id, f) => fetch(`https://gist.githubusercontent.com/${GH_USER}/${id}/raw/${f}?t=${Date.now()}`, { cache: "no-store" })
  .then(r => r.ok ? r.text() : null).catch(() => null);
async function loadGist(){
  try {
    if (!gistId && Date.now() - lastFind > 60000) gistId = await findGist();
    if (!gistId) return noStatus(apiLimited ? "GitHub временно ограничил запросы, статус появится через несколько минут" : "статус пока не настроен");
    let [pTxt, vTxt, aTxt, rTxt] = await Promise.all([rawFile(gistId, PFILE), rawFile(gistId, VFILE), rawFile(gistId, AFILE), rawFile(gistId, RFILE)]);
    if (pTxt === null){                                  // запасной путь: через API, как раньше
      const r = await fetch(`https://api.github.com/gists/${gistId}`).catch(() => null);
      if (r && r.ok){ const f = (await r.json()).files || {}; pTxt = f[PFILE]?.content ?? null; vTxt = f[VFILE]?.content ?? null; aTxt = f[AFILE]?.content ?? null; rTxt = f[RFILE]?.content ?? null; }
      else if (r && (r.status === 403 || r.status === 429)) apiLimited = true;
    }
    if (pTxt === null){                                  // gist удалён или заменён новым
      if (Date.now() - lastFind > 60000){ const fresh = await findGist(); if (fresh && fresh !== gistId){ gistId = fresh; return loadGist(); } }
      return noStatus(apiLimited ? "GitHub временно ограничил запросы, статус появится через несколько минут" : "статус недоступен");
    }
    const data = JSON.parse(pTxt);
    SITE = data.site || {};
    setInbox(SITE.inbox);
    if (Array.isArray(SITE.friends)) buildFriends(SITE.friends.filter(f => /^\d{17,20}$/.test(f.id)));
    renderSign();
    const alive = data.bot !== false && Date.now() - data.updated < STALE;
    BOT_ALIVE = alive;
    if (!alive && Date.now() - lastFind > 10*60000){     // вдруг программа пишет уже в другой gist
      const fresh = await findGist();
      if (fresh && fresh !== gistId){ gistId = fresh; return loadGist(); }
    }
    VOICE = alive ? (data.voice || null) : null; renderVoice();
    const users = data.users || {};
    // вкладка с этим же сайтом (расширение браузера шлёт её в статус Discord) — не «Смотрел»: иначе виден заголовок «…у-пу-пу, ты куда?»
    const ownSite = x => x && x.type !== 4 && /severeclaw\.github\.io|у-пу-пу, ты куда/i.test([x.name, x.details, x.state, x.url, x.assets && x.assets.large_text, x.assets && x.assets.small_text].filter(Boolean).join(' '));
    Object.values(users).forEach(u => { if (u && Array.isArray(u.activities)) u.activities = u.activities.filter(x => !ownSite(x)); });
    const off = u => u && Object.assign({}, u, {discord_status:"offline", activities:[]});
    P = alive ? users[DISCORD_ID] : off(users[DISCORD_ID]);
    if (P) renderNow(); else noStatus("статус недоступен");
    if (P && !alive){
      const t = new Date(data.updated), same = t.toDateString() === new Date().toDateString();
      $('stt').textContent = "статус не обновлялся с " + (same ? "" : t.toLocaleDateString('ru-RU',{day:'numeric',month:'short'}) + " ") + t.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
      STALE_P = { user: users[DISCORD_ID], at: data.updated };
      renderLastSeen();
    } else STALE_P = null;
    FRIENDS.forEach((f,i) => renderFriend(f, i, users[f.id] ? (alive ? users[f.id] : off(users[f.id])) : null));
    if (vTxt) renderGuests(JSON.parse(vTxt));
    if (rTxt){ try { const rj = JSON.parse(rTxt); REVIEWS = (rj.reviews || []).filter(r => r && r.repo && r.stars >= 1 && r.stars <= 5); ASKS = rj.asks || []; rxTake(rj.reacts); } catch(e){} renderRatings(); renderQA(); }
    if (aTxt){ const first = !ACT; ACT = JSON.parse(aTxt); if (first && P) renderNow(); renderMusic(); renderGames(); renderShinri(); renderMoments(); renderAnime(); renderAnimePanel(); renderYouTube(); renderTelegram(); renderSteam(); renderCommits(); }
    renderPrograms(); renderRunning(); renderYear();
    if (STALE_P) renderLastSeen();
    updatesReady.then(() => Bell.update());
  } catch(e){ console.warn('loadGist', e); }
}

/* ===== обо мне: возраст считается сам по дате рождения, 16 декабря — праздник ===== */
(() => {
  const BORN = [2005, 11, 16];                         // 16 декабря 2005
  const now = new Date(), y = now.getFullYear();
  let age = y - BORN[0]; if (now.getMonth() < BORN[1] || (now.getMonth() === BORN[1] && now.getDate() < BORN[2])) age--;
  const word = age % 10 === 1 && age % 100 !== 11 ? 'год' : [2,3,4].includes(age % 10) && ![12,13,14].includes(age % 100) ? 'года' : 'лет';
  $('age').textContent = `${age} ${word}`;
  const bd = $('bday'), today = now.getMonth() === BORN[1] && now.getDate() === BORN[2];
  let next = new Date(y, BORN[1], BORN[2]); if (next < new Date(y, now.getMonth(), now.getDate())) next = new Date(y + 1, BORN[1], BORN[2]);
  const days = Math.round((next - new Date(y, now.getMonth(), now.getDate())) / 864e5);
  if (today){
    bd.classList.add('today'); bd.innerHTML = '<b>🎂 ДР</b>сегодня!';
    if (!sessionStorage.getItem('bdToast')){ try { sessionStorage.setItem('bdToast', 1); } catch(e){} setTimeout(() => toast(`🎂 Сегодня у Максима день рождения — ${age}!`), 1200); }
  } else bd.title = `16 декабря · через ${days} ${days % 10 === 1 && days % 100 !== 11 ? 'день' : [2,3,4].includes(days % 10) && ![12,13,14].includes(days % 100) ? 'дня' : 'дней'}`;
})();

/* ===== Persona 5: звуки интерфейса и резкие переходы между разделами =====
   Звуки синтезируются прямо в браузере (Web Audio), файлов нет. Браузер разрешает звук только после
   первого нажатия на странице — до этого всё тихо. Кнопка внизу слева выключает звук (запоминается). */
const P5 = (() => {
  let on = store.get('snd') !== '0', ac = null, lastHover = 0, lastEl = null;
  const ctx = () => {
    if (!ac){ try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return null; } }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac.state === 'running' ? ac : null;
  };
  const env = (a, t, peak, dur) => { const g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + .004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); g.connect(a.destination); return g; };
  const tone = (a, t, type, f1, f2, peak, dur) => { const o = a.createOscillator(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); o.connect(env(a, t, peak, dur)); o.start(t); o.stop(t + dur + .02); };
  const noise = (a, t, f1, f2, peak, dur) => {
    const n = a.createBufferSource(), b = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    n.buffer = b; n.connect(f); f.connect(env(a, t, peak, dur)); n.start(t);
  };
  // P3R: мягкие стеклянные колокольчики и «вода» вместо резких щелчков
  const bell = (a, t, f, peak, dur) => { tone(a, t, 'sine', f, f * .998, peak, dur); tone(a, t, 'sine', f * 2.01, f * 2, peak * .35, dur * .6); tone(a, t + .09, 'sine', f, f, peak * .25, dur); };
  const SOUNDS = {
    hover:  (a, t) => { bell(a, t, 2093, .035, .18); },
    select: (a, t) => { bell(a, t, 1568, .05, .3); bell(a, t + .07, 2349, .045, .4); },
    swoosh: (a, t) => { noise(a, t, 300, 2200, .07, .45); noise(a, t + .25, 2600, 500, .05, .5); bell(a, t + .38, 1760, .05, .5); bell(a, t + .46, 2637, .04, .6); },
    toggle: (a, t) => { bell(a, t, 1319, .06, .25); bell(a, t + .08, 1976, .05, .35); },
    miss:   (a, t) => { tone(a, t, 'sawtooth', 190, 70, .06, .35); noise(a, t, 900, 200, .05, .22); },
    lose:   (a, t) => { tone(a, t, 'sawtooth', 220, 55, .07, 1.1); tone(a, t + .12, 'square', 110, 40, .03, 1); },
    shot:   (a, t) => { noise(a, t, 5000, 400, .14, .16); bell(a, t + .02, 196, .09, .35); bell(a, t + .16, 2637, .05, .5); },
  };
  function play(k){ if (!on) return; const a = ctx(); if (a) try { SOUNDS[k](a, a.currentTime); } catch(e){} }

  // щелчки при наведении и нажатии
  const HOVER = 'nav a,.chip,.row,.pj,.btn,.act,.track,.shp,.sach a,.run a,.sg,.ci,.hi,button,#snd';
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const el = e.target.closest(HOVER); if (!el || el === lastEl) return; lastEl = el;
    const t = performance.now(); if (t - lastHover < 45) return; lastHover = t; play('hover');
  }, { passive: true });
  document.addEventListener('pointerout', e => { if (lastEl && !lastEl.contains(e.relatedTarget)) lastEl = null; }, { passive: true });
  document.addEventListener('pointerdown', () => ctx(), { passive: true });             // «разбудить» звук первым нажатием
  document.addEventListener('click', e => { const el = e.target.closest('a[href],button'); if (el && !el.closest('nav') && el.id !== 'snd') play('select'); }, true);

  // кнопка звука
  const btn = $('snd');
  const ICON_ON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1A9 9 0 0 0 14 3.2z"/></svg>';
  const ICON_OFF = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm17.6 3 2.2-2.2-1.4-1.4-2.2 2.2-2.2-2.2-1.4 1.4 2.2 2.2-2.2 2.2 1.4 1.4 2.2-2.2 2.2 2.2 1.4-1.4z"/></svg>';
  const sync = () => { btn.innerHTML = on ? ICON_ON : ICON_OFF; btn.classList.toggle('off', !on); btn.title = on ? 'Звук интерфейса: вкл' : 'Звук интерфейса: выкл'; btn.setAttribute('aria-pressed', on); };
  btn.onclick = () => { on = !on; store.set('snd', on ? '1' : '0'); sync(); secret('sound'); if (on){ ctx(); setTimeout(() => play('toggle'), 30); } dispatchEvent(new Event('sndchange')); };
  sync();

  // переход между разделами: полоса через экран с названием раздела, прыжок под ней, заголовок «влетает»
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wipe = $('p5w'); let busy = false;
  function go(sec, name){
    const h = sec.querySelector('h2');
    const land = () => { if (h){ h.classList.remove('slam'); void h.offsetWidth; h.classList.add('slam'); } };
    if (REDUCE || busy){ sec.scrollIntoView({ behavior: 'instant' }); land(); return; }
    busy = true; play('swoosh');
    const vis = [...document.querySelectorAll('nav a[href^="#"]')].filter(a => !a.hidden);
    const idx = vis.findIndex(a => a.getAttribute('href') === '#' + sec.id) + 1;
    wipe.querySelector('b').textContent = name;
    wipe.querySelector('small').textContent = `${String(idx).padStart(2, '0')} / ${String(vis.length).padStart(2, '0')}`;
    wipe.querySelectorAll('.bb').forEach(b => b.remove());
    for (let k = 0; k < 16; k++){                               // пузырьки по ходу волны
      const b = document.createElement('span'), r = 6 + Math.random() * 22;
      b.className = 'bb'; b.style.cssText = `width:${r}px;height:${r}px;left:${10 + Math.random() * 80}%;top:${35 + Math.random() * 60}%;animation-delay:${(.15 + Math.random() * .35).toFixed(2)}s`;
      wipe.appendChild(b);
    }
    wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go');
    setTimeout(() => { sec.scrollIntoView({ behavior: 'instant' }); history.replaceState(null, '', '#' + sec.id); }, 430);
    setTimeout(land, 520);
    setTimeout(() => { wipe.classList.remove('go'); busy = false; }, 1050);
  }
  document.querySelectorAll('nav a[href^="#"],.toprog').forEach(a => a.addEventListener('click', e => {
    const sec = document.getElementById(a.getAttribute('href').slice(1)); if (!sec) return;
    e.preventDefault(); go(sec, a.textContent.trim());
  }));
  return { play, go, isOn: () => on };
})();

/* ===== «Домашние»: музыка, пока курсор над списком =====
   Играет тихо и по кругу без паузы на стыке (Web Audio: точки повтора ищутся по самому звуку),
   уходит/возвращается плавно и продолжает с того места, где остановилась. Звук выключен — молчит.
   На телефоне — включается и выключается касанием списка. Список «дышит» в такт. */
const HomieTune = (() => {
  const URL_ = 'audio/homies.mp3?v=1', VOL = .18;
  let ac = null, buf = null, loading = null, cur = null, startAt = 0, offset = 0, loopA = 0, loopB = 0, an = null, data = null, raf = 0, touchOn = false;
  let px = -1, py = -1;
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch'){ px = e.clientX; py = e.clientY; } }, { passive: true });
  const isOver = () => { if (document.body.classList.contains('kgone')) return false; if (touchOn) return true; if (px < 0) return false; const el = document.elementFromPoint(px, py); return !!(el && el.closest('.homies')); };
  const ctx = () => { if (!ac){ try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return null; } } return ac; };
  async function load(){
    if (buf) return buf;
    const a = ctx(); if (!a) throw 0;
    loading = loading || fetch(URL_).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => a.decodeAudioData(b, ok, no))).then(b => {
      // где реально начинается и кончается звук — чтобы повтор был без щелчка и тишины
      const ch = b.getChannelData(0), thr = .004; let s = 0, e = ch.length - 1;
      while (s < ch.length && Math.abs(ch[s]) < thr) s++;
      while (e > s && Math.abs(ch[e]) < thr) e--;
      loopA = s / b.sampleRate; loopB = (e + 1) / b.sampleRate;
      return buf = b;
    });
    return loading;
  }
  const pos = () => cur ? loopA + ((ac.currentTime - startAt) % (loopB - loopA)) : offset;
  async function play(){
    if (!P5.isOn() || cur) return;
    try { await load(); } catch(e){ return; }
    if (ac.state === 'suspended') await ac.resume().catch(() => {});
    if (ac.state !== 'running' || cur || !isOver()) return;          // браузер ещё не разрешил звук (нужно первое нажатие на странице)
    const g = ac.createGain(), s = ac.createBufferSource();
    an = Object.assign(ac.createAnalyser(), { fftSize: 256, smoothingTimeConstant: .75 });   // до громкости — «пульс» не зависит от того, как тихо играет
    data = data || new Uint8Array(an.frequencyBinCount);
    s.buffer = buf; s.loop = true; s.loopStart = loopA; s.loopEnd = loopB;
    s.connect(an); an.connect(g); g.connect(ac.destination);
    const from = Math.max(loopA, Math.min(loopB - .05, offset || loopA));
    g.gain.setValueAtTime(0.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(VOL, ac.currentTime + .6);
    s.start(0, from); startAt = ac.currentTime - (from - loopA);
    cur = { s, g, an };
    document.querySelectorAll('.homies').forEach(h => h.classList.add('hm-on'));
    beat();
  }
  function stop(){
    if (!cur) return;
    offset = pos();
    const { s, g } = cur; cur = null;
    g.gain.cancelScheduledValues(ac.currentTime); g.gain.setValueAtTime(Math.max(.0001, g.gain.value), ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + .7);
    setTimeout(() => { try { s.stop(); s.disconnect(); g.disconnect(); } catch(e){} }, 800);
    document.querySelectorAll('.homies').forEach(h => { h.classList.remove('hm-on'); h.style.setProperty('--beat', 0); });
  }
  function beat(){                                   // басы → --beat (0…1): подсветка и «пульс» списка
    cancelAnimationFrame(raf);
    const step = () => {
      if (!cur) return;
      an.getByteFrequencyData(data);
      let sum = 0; for (let i = 1; i < 9; i++) sum += data[i];
      const v = Math.min(1, Math.max(0, (sum / 8 - 110) / 120));
      document.querySelectorAll('.homies').forEach(h => { h.style.setProperty('--beat', v.toFixed(3)); h.classList.add('hm-on'); });   // список мог перерисоваться
      raf = requestAnimationFrame(step);
    };
    step();
  }
  // наведение: список перерисовывается, поэтому смотрим, где курсор на самом деле (:hover)
  let chk = 0;
  const recheck = () => { clearTimeout(chk); chk = setTimeout(() => { if (isOver()) play(); else stop(); }, 60); };
  document.addEventListener('pointerover', e => { if (e.pointerType !== 'touch'){ px = e.clientX; py = e.clientY; recheck(); } }, { passive: true });
  document.addEventListener('pointerout', e => { if (e.pointerType !== 'touch' && cur) recheck(); }, { passive: true });
  document.addEventListener('pointerdown', e => {
    const a = ctx(); if (a && a.state === 'suspended') a.resume().catch(() => {});
    const h = e.target.closest && e.target.closest('.homies');
    if (e.pointerType === 'touch'){ if (h && !e.target.closest('a,.foldbtn')){ touchOn = !cur; touchOn ? play() : stop(); } return; }
    if (h) setTimeout(recheck, 30);                               // первое нажатие разрешило звук — сразу заиграть
  }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden){ touchOn = false; stop(); } });
  addEventListener('sndchange', () => { if (!P5.isOn()) stop(); else recheck(); });
  setInterval(() => {
    if (!cur) return;
    if (touchOn){                                              // на телефоне: список ушёл с экрана — замолкаем
      const h = document.querySelector('.homies'), r = h && h.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight){ touchOn = false; stop(); }
    } else if (!isOver()) stop();                              // страховка: курсор ушёл, а событие потерялось
  }, 1000);
  addEventListener('scroll', () => { if (cur || px >= 0) recheck(); }, { passive: true });   // прокрутка колёсиком: список уехал из-под курсора / приехал под него
  return { play, stop, state: () => ({ over: isOver(), playing: !!cur, loaded: !!buf, audio: ac && ac.state, loop: [loopA, loopB] }) };
})();

/* ===== совместимость: какой у гостя браузер и что в нём не будет работать на полную =====
   Проверяем сами возможности (а не только название): звук, память, цвета, размытие, наведение, Steam, Discord.
   Если важное не работает — через пару секунд снизу карточка с объяснением и советом (закрыл — больше не показываем,
   пока набор проблем тот же). Полный список ✓/✗ — по ссылке «Проверить браузер» в подвале. */
const Compat = (() => {
  const ua = navigator.userAgent;
  const ver = re => { const m = ua.match(re); return m ? m[1].split('.')[0] : ''; };
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  const inapp = /Telegram|TelegramBot/i.test(ua) || (/iPhone|Android/.test(ua) && typeof window.TelegramWebviewProxy !== 'undefined') ? 'Telegram'
    : /Discord/i.test(ua) ? 'Discord' : /VKAndroidApp|vkclient|VKCOM/i.test(ua) ? 'ВКонтакте' : /Instagram/i.test(ua) ? 'Instagram'
    : /FBAN|FBAV/i.test(ua) ? 'Facebook' : /TikTok|musical_ly|BytedanceWebview/i.test(ua) ? 'TikTok' : /; wv\)/.test(ua) ? 'приложения' : '';
  const name = /YaBrowser/.test(ua) ? 'Яндекс Браузер ' + ver(/YaBrowser\/([\d.]+)/) : /SamsungBrowser/.test(ua) ? 'Samsung Internet ' + ver(/SamsungBrowser\/([\d.]+)/)
    : /OPR\//.test(ua) ? 'Opera ' + ver(/OPR\/([\d.]+)/) : /Edg\//.test(ua) ? 'Edge ' + ver(/Edg\/([\d.]+)/)
    : /Firefox\//.test(ua) ? 'Firefox ' + ver(/Firefox\/([\d.]+)/) : /FxiOS/.test(ua) ? 'Firefox (iOS)'
    : /CriOS/.test(ua) ? 'Chrome (iOS)' : /Chrome\//.test(ua) ? 'Chrome ' + ver(/Chrome\/([\d.]+)/)
    : /Safari\//.test(ua) ? 'Safari ' + ver(/Version\/([\d.]+)/) : 'неизвестный браузер';
  const browser = inapp ? `встроенный браузер ${inapp}` : name.trim();
  const sup = (p, v) => { try { return CSS.supports(p, v); } catch(e){ return false; } };
  const storeOk = (() => { try { localStorage.setItem('_c', '1'); localStorage.removeItem('_c'); return true; } catch(e){ return false; } })();
  const openHint = inapp ? 'Открой сайт в обычном браузере: меню ⋯ (или ↗) → «Открыть в браузере».' : '';
  // sev: 2 — важное (показываем карточку), 1 — заметное (карточка, если не одно), 0 — просто к сведению
  const checks = [
    { id: 'inapp', ok: !inapp, sev: 2, title: 'Обычный браузер', bad: `Ты во встроенном браузере ${inapp}: там часто не работают звук, вход через Discord и Telegram, ролики TikTok и кнопка «Зайти» в Steam. ${openHint}` },
    { id: 'audio', ok: !!(window.AudioContext || window.webkitAudioContext), sev: 2, title: 'Звук', bad: 'Браузер не умеет Web Audio: не будет звуков интерфейса и музыки в «Домашних».' },
    { id: 'colors', ok: sup('color', 'color-mix(in srgb, red, blue)') && !!(window.CSS && CSS.registerProperty), sev: 1, title: 'Живые цвета', bad: 'Браузер устарел для живой палитры: цвета будут переключаться рывком, часть подсветок пропадёт. Обнови браузер.' },
    { id: 'store', ok: storeOk, sev: 1, title: 'Память браузера', bad: 'Сайт не может ничего запомнить (приватный режим или запрет данных сайтов): звук, опрос и прочее будут сбрасываться.' },
    { id: 'io', ok: 'IntersectionObserver' in window, sev: 1, title: 'Появление блоков', bad: 'Нет IntersectionObserver: блоки появятся без анимации, часть счётчиков не обновится. Обнови браузер.' },
    { id: 'blur', ok: sup('backdrop-filter', 'blur(2px)') || sup('-webkit-backdrop-filter', 'blur(2px)'), sev: 0, title: 'Стекло под меню', bad: 'Меню будет без размытия фона.' },
    { id: 'hover', ok: matchMedia('(hover: hover)').matches, sev: 0, title: 'Наведение курсором', bad: 'На сенсорном экране нет наведения: музыку «Домашних» включай касанием списка.' },
    { id: 'steam', ok: !mobile && !inapp, sev: 0, title: 'Кнопка «Зайти ко мне» (Steam)', bad: mobile ? 'Работает только на компьютере с установленным Steam.' : 'Во встроенном браузере ссылки steam:// не открываются.' },
    { id: 'motion', ok: !matchMedia('(prefers-reduced-motion: reduce)').matches, sev: 0, title: 'Анимации', bad: 'В системе включено «уменьшить движение» — анимации и переходы отключены (это твоя настройка).' },
    { id: 'discord', ok: null, sev: 1, title: 'Discord доступен', bad: 'Discord у тебя не открывается (часто — без VPN): не получится отметиться через Discord, и я не узнаю о твоём заходе. Отметься через Telegram или включи VPN.' },
  ];
  // Discord: доступен ли вообще (через него сайт сообщает мне о гостях и через него вход)
  const discordP = fetch('https://discord.com/api/v10/gateway', { signal: AbortSignal.timeout ? AbortSignal.timeout(7000) : undefined, cache: 'no-store' })
    .then(r => r.ok).catch(() => false).then(ok => { checks.find(c => c.id === 'discord').ok = ok; return ok; });

  const box = $('compat');
  const problems = minSev => checks.filter(c => c.ok === false && c.sev >= minSev);
  function render(full){
    const list = full ? checks : problems(1);
    box.innerHTML = `<div class="cmp-h"><span class="cmp-ic">${full ? 'ⓘ' : '!'}</span><div><b>${full ? 'Твой браузер' : 'Сайт работает не на полную'}</b><small>${esc(browser)}${mobile ? ' · телефон' : ''}</small></div>
        <button type="button" class="cmp-x" aria-label="Закрыть">×</button></div>
      <ul>${list.map(c => `<li class="${c.ok === false ? 'no' : c.ok ? 'ok' : 'wait'}"><span>${c.ok === false ? '✗' : c.ok ? '✓' : '…'}</span><div><b>${esc(c.title)}</b>${c.ok === false ? `<small>${esc(c.bad)}</small>` : ''}</div></li>`).join('')}</ul>
      ${full ? '' : `<div class="cmp-f"><button type="button" class="cmp-more">Все проверки</button><button type="button" class="cmp-ok">Понятно</button></div>`}`;
    box.hidden = false; requestAnimationFrame(() => box.classList.add('on'));
    const key = problems(1).map(c => c.id).join(',');
    const close = () => { box.classList.remove('on'); setTimeout(() => { box.hidden = true; }, 350); if (!full) store.set('compatSeen', key); };
    box.querySelector('.cmp-x').onclick = close;
    const ok = box.querySelector('.cmp-ok'); if (ok) ok.onclick = close;
    const more = box.querySelector('.cmp-more'); if (more) more.onclick = () => { store.set('compatSeen', key); render(true); };
  }
  // сама карточка — если есть важное или несколько заметных проблем, и этот набор ещё не закрывали
  setTimeout(async () => {
    await Promise.race([discordP, new Promise(ok => setTimeout(ok, 7500))]);
    const p = problems(1), key = p.map(c => c.id).join(',');
    if (!p.length || store.get('compatSeen') === key) return;
    if (!p.some(c => c.sev >= 2) && p.length < 2 && p[0].id !== 'discord') return;
    // не поверх опроса «Кто ты мне?»: сначала его закрывают, потом — карточка
    const ask = $('ask');
    while (ask && ask.classList.contains('on')) await new Promise(ok => setTimeout(ok, 400));
    await new Promise(ok => setTimeout(ok, 600));
    render(false);
  }, 3500);
  $('cmpOpen').onclick = async () => { render(true); await discordP; if (!box.hidden) render(true); };
  return { browser, mobile, inapp, checks };
})();

/* ===== навигация: подсветка текущего раздела, скрытые разделы не показываем ===== */
(() => {
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
  const sync = () => {
    links.forEach((a, i) => { a.hidden = !secs[i] || secs[i].style.display === 'none'; });
    let n = 0;                                   // номера разделов — подряд, без дыр от скрытых
    document.querySelectorAll('main > section').forEach(sec => { const sp = sec.querySelector('h2 > span'); if (sp && sec.style.display !== 'none') sp.textContent = String(++n).padStart(2, '0'); });
  };
  sync(); new MutationObserver(sync).observe(document.querySelector('main'), { attributes: true, subtree: true, attributeFilter: ['style'] });
  let cur = null;
  const io2 = new IntersectionObserver(es => {
    const vis = secs.filter(s => s && s.getBoundingClientRect().top < innerHeight * .4 && s.getBoundingClientRect().bottom > 80);
    const s = vis[vis.length - 1] || null; if (!s || s === cur) return; cur = s;
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + s.id));
    const a = links.find(a => a.classList.contains('on')), w = a && a.parentElement;
    if (a && w && w.scrollWidth > w.clientWidth) w.scrollTo({ left: a.offsetLeft - w.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
  }, { threshold: [0, .25, .5, .75, 1], rootMargin: '-60px 0px 0px 0px' });
  secs.forEach(s => s && io2.observe(s));
  addEventListener('scroll', () => { if (scrollY < 40 && cur){ cur = null; links.forEach(a => a.classList.remove('on')); } }, { passive: true });
})();

/* ===== телефоны: длинные блоки свёрнуты, «Показать всё» ===== */
(() => {
  const BOXES = [['grid', 980, 'проекты'], ['gl', 360, 'гостей'], ['cm', 480, 'изменения'], ['tgl', 520, 'посты'], ['fr', 300, 'друзей'], ['qaList', 520, 'вопросы'], ['mom', 640, 'моменты']];
  const mq = matchMedia('(max-width:640px)'), opened = new Set();
  function apply(){
    BOXES.forEach(([id, max, what]) => {
      const el = $(id); if (!el) return;
      el.classList.add('clampbox'); el.style.setProperty('--clamp', max + 'px');
      let btn = el.nextElementSibling && el.nextElementSibling.classList.contains('clampbtn') ? el.nextElementSibling : null;
      const need = mq.matches && !opened.has(id) && el.scrollHeight > max + 140;
      el.classList.toggle('clamped', need);
      if (need && !btn){
        btn = document.createElement('button'); btn.className = 'btn clampbtn'; btn.type = 'button';
        btn.textContent = 'Показать все ' + what + ' ↓';
        btn.onclick = () => { opened.add(id); el.classList.remove('clamped'); btn.remove(); };
        el.after(btn);
      } else if (!need && btn) btn.remove();
    });
  }
  let t = null; const later = () => { clearTimeout(t); t = setTimeout(apply, 120); };
  BOXES.forEach(([id]) => { const el = $(id); if (el) new MutationObserver(later).observe(el, { childList: true, subtree: true }); });
  mq.addEventListener ? mq.addEventListener('change', later) : mq.addListener(later);
  addEventListener('load', later); later();
})();


/* ===== обои при наведении на аватарку ===== */
(() => {
  const ava = document.querySelector('.now .ava'), box = $('nagi'); if (!ava || !box) return;
  const q = box.querySelector('q'), eyes = [...box.querySelectorAll('canvas.eye')];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let t = null, loaded = false, raf = 0, t0 = 0;
  const preload = () => { if (loaded) return; loaded = true; const i = new Image(); i.src = 'art/nagito.jpg'; };

  // Глаза: настоящая гипно-спираль поверх радужки. Две спирали (светлая и тёмная) крутятся,
  // кольца «втягиваются» внутрь, блик стоит на месте, края растушёваны в рисунок.
  function drawEye(cv, time, k){
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const w = Math.max(8, Math.round(r.width * dpr)), h = Math.max(8, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
    const x = cv.getContext('2d'), cx = w / 2, cy = h / 2, R = Math.hypot(cx, cy);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h);
    x.save(); x.translate(cx, cy); x.scale(1, h / w);              // круг в эллипс радужки
    const rr = w / 2;
    // основа радужки
    let g = x.createRadialGradient(0, 0, 0, 0, 0, rr);
    g.addColorStop(0, '#0d1a1f'); g.addColorStop(.18, '#40585e'); g.addColorStop(.6, '#8ea8ad'); g.addColorStop(1, '#2f4247');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, rr, 0, Math.PI * 2); x.fill();
    // скорость: рывок в начале, потом гипнотически ровно, с лёгким «дыханием»
    const since = (time - t0) / 1000;
    const speed = 1.1 + 5 * Math.exp(-since * 1.8) + .35 * Math.sin(time / 900);
    const ph = (time / 1000) * speed * k;
    const turns = 5.2, step = .06;
    const spiral = (off, col, lw) => {
      x.beginPath();
      for (let a = 0; a <= turns * Math.PI * 2; a += step){
        const rad = rr * (a / (turns * Math.PI * 2)) ;
        const ang = a + ph + off;
        const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
        a === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      }
      x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.stroke();
    };
    spiral(0, 'rgba(214,236,240,.9)', rr * .085);
    spiral(Math.PI, 'rgba(18,34,40,.75)', rr * .07);
    // зрачок-точка с отливом
    g = x.createRadialGradient(0, 0, 0, 0, 0, rr * .2);
    g.addColorStop(0, 'rgba(230,250,255,.9)'); g.addColorStop(.35, 'rgba(120,150,156,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, rr * .2, 0, Math.PI * 2); x.fill();
    // холодное свечение, пульсирует
    const pulse = .25 + .2 * Math.sin(time / 520 * k);
    g = x.createRadialGradient(0, 0, rr * .2, 0, 0, rr);
    g.addColorStop(0, `rgba(150,235,255,${pulse})`); g.addColorStop(1, 'rgba(150,235,255,0)');
    x.globalCompositeOperation = 'screen'; x.fillStyle = g; x.beginPath(); x.arc(0, 0, rr, 0, Math.PI * 2); x.fill();
    // неподвижный блик
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(-rr * .38, -rr * .4, rr * .13, rr * .09, -.5, 0, Math.PI * 2); x.fill();
    // растушёвка края: тёмное веко сверху, мягкое исчезновение по контуру
    g = x.createRadialGradient(0, 0, rr * .62, 0, 0, rr);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(-rr, -rr, rr * 2, rr * 2);
    x.restore();
  }
  function loop(time){
    eyes.forEach((cv, i) => drawEye(cv, time, i ? 1.18 : 1));
    raf = box.classList.contains('on') && !still ? requestAnimationFrame(loop) : 0;
  }

  // «Неожиданно»: при наведении ничего не происходит — случайные 0.5–1.5 с тишины, и только потом рывок.
  const open = () => {
    if (q){ const r = ava.getBoundingClientRect(), low = r.bottom > innerHeight * .55; q.style.top = low ? '14vh' : ''; q.style.bottom = low ? 'auto' : ''; }
    box.classList.remove('out'); void box.offsetWidth;            // перезапуск анимаций появления
    box.classList.add('on'); document.body.classList.add('nagi'); secret('nagi');
    t0 = performance.now(); if (!raf) raf = requestAnimationFrame(loop);
    if (navigator.vibrate) try { navigator.vibrate(30); } catch(e){}
  };
  const close = () => {
    clearTimeout(t);
    if (!box.classList.contains('on')) return;
    box.classList.remove('on'); box.classList.add('out'); document.body.classList.remove('nagi');
    setTimeout(() => box.classList.remove('out'), 400);
  };
  const arm = () => { clearTimeout(t); preload(); t = setTimeout(open, still ? 150 : 500 + Math.random() * 1000); };
  ava.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') arm(); });
  ava.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') close(); });
  // телефон: нажатие на аватарку — ждём и показываем, любое нажатие — убираем
  ava.addEventListener('click', e => { if (matchMedia('(hover:none)').matches){ e.stopPropagation(); box.classList.contains('on') ? close() : arm(); } });
  document.addEventListener('click', () => { if (matchMedia('(hover:none)').matches) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('load', () => setTimeout(preload, 4000));
})();


/* ===== «Спросить анонимно»: вопрос уходит боту через ntfy, на сайте — только вместе с ответом ===== */
function openAsk(){
  secret('ask');
  const sentAt = +store.get('askAt') || 0, wait = 10 * 60000 - (Date.now() - sentAt);
  $('askF').innerHTML = wait > 0 ? `<div class="done">Вопрос отправлен. Следующий можно задать через ${Math.ceil(wait / 60000)} мин.</div>` : `
    <textarea id="askText" maxlength="500" placeholder="О чём хочешь спросить? Имя не нужно"></textarea>
    <div class="row2"><small>Без имени и ника. Ответ появится в «Вопросах и ответах».</small><button class="send" id="askSend" disabled>Отправить</button></div>`;
  if (wait <= 0){
    const t = $('askText'); t.oninput = () => { $('askSend').disabled = t.value.trim().length < 3; };
    $('askSend').onclick = () => {
      let vid = store.get('vid'); if (!vid){ vid = Math.random().toString(36).slice(2, 12); store.set('vid', vid); }
      ntfy({ t: "ask", text: t.value.trim(), vid });
      store.set('askAt', Date.now());
      $('askF').innerHTML = '<div class="done">Спасибо! Вопрос у меня. Если отвечу — он появится на сайте.</div>';
    };
    setTimeout(() => t.focus(), 50);
  }
  $('askm').classList.add('on');
}
const closeAsk = () => $('askm').classList.remove('on');
$('askBtn').onclick = openAsk; $('qaAsk').onclick = openAsk; $('askX').onclick = closeAsk;
$('askm').addEventListener('click', e => { if (e.target === $('askm')) closeAsk(); });
let ASKS = [];
function renderQA(){
  const list = (ASKS || []).filter(a => a && a.q && a.a);
  $('qa').style.display = list.length ? '' : 'none';
  $('qaList').innerHTML = list.slice(0, 12).map(a => `<div class="qai"><div class="q">${esc(a.q)}</div><div class="a"><b>Ответ</b>${esc(a.a)}</div><time>${esc(ago(a.at || a.qt))}</time></div>`).join('');
}

/* ===== «Моменты»: клипы MidnightClips из канала Discord (их приносит бот) ===== */
// ссылки Discord подписаны и живут ~сутки: просроченные не показываем
const clipAlive = c => { try { const ex = new URL(c.url, location.href).searchParams.get('ex'); return !ex || parseInt(ex, 16) * 1000 > Date.now() + 5 * 60000; } catch(e){ return false; } };
function clipTitle(c){ return c.kind === 'montage' ? 'Монтаж' : c.game || 'Клип'; }
function clipSub(c){
  return [c.hub && !c.char ? 'в хабе · ' + c.hub : '', c.char ? 'за ' + c.char : '', c.stage, c.round ? 'раунд ' + c.round : '', c.time ? ago(c.time) : ''].filter(Boolean).join(' · ');
}
// Превью клипа — кадр-картинка от медиапрокси Discord (несколько КБ) вместо самого видео:
// раньше сайт ради превью тянул начало каждого ролика, и с девятью клипами страница грузилась долго.
function clipThumb(c){
  let u = c.proxy || "";
  if (!u && /^https:\/\/cdn\.discordapp\.com\/attachments\//.test(c.url || "")) u = c.url.replace("https://cdn.discordapp.com/", "https://media.discordapp.net/");
  if (!/^https:\/\/media\.discordapp\.net\//.test(u)) return "";
  return u + (u.includes("?") ? "&" : "?") + "format=webp&width=480&height=270";
}
// кадр не отдался — тогда видео, но грузится только когда превью на экране
function clipThumbFail(img){
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'none'; v.dataset.src = img.dataset.v + '#t=1';
  img.replaceWith(v); clipLazy(v);
}
const clipIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ const v = e.target; clipIO.unobserve(v); v.preload = 'metadata'; v.src = v.dataset.src; } }), { rootMargin: '200px' }) : null;
function clipLazy(v){ if (clipIO) clipIO.observe(v); else { v.preload = 'metadata'; v.src = v.dataset.src; } }
// ?join=IP:порт — кнопка «Зайти» из Discord (Discord пускает в кнопки только http-ссылки): открываем Steam
(() => { const j = new URLSearchParams(location.search).get('join');
  if (!j || !/^[\d.]{7,15}:\d{2,5}$/.test(j)) return;
  history.replaceState(null, '', location.pathname + location.hash);
  setTimeout(() => { location.href = 'steam://connect/' + j; try { toast('Открываю Steam — подключение к лобби…'); } catch(e){} }, 300); })();
let momCat = store.get('momCat') || 'all';
const clipCat = c => c.cat || (c.game === 'Shinri Trial' ? 'shinri' : 'games');
function renderMoments(){
  const alive = ((ACT && ACT.clips) || []).filter(c => c && c.url && clipAlive(c));
  $('moments').style.display = alive.length || shotList().length ? '' : 'none';
  $('momNote').hidden = !alive.length; renderShots();
  // вкладки — когда есть клипы и из Shinri, и из других игр (у них разные каналы в Discord)
  const n = { all: alive.length, shinri: alive.filter(c => clipCat(c) === 'shinri').length };
  n.games = n.all - n.shinri;
  const tabs = n.shinri && n.games;
  if (!tabs || !n[momCat]) momCat = 'all';
  $('momTabs').innerHTML = tabs ? [['all', 'Все'], ['shinri', 'Shinri Trial'], ['games', 'Другие игры']].map(([k, t]) =>
    `<button type="button" role="tab" data-cat="${k}" class="${k === momCat ? 'on' : ''}" aria-selected="${k === momCat}">${t}<small>${n[k]}</small></button>`).join('') : '';
  $('momTabs').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; momCat = b.dataset.cat; store.set('momCat', momCat); renderMoments(); };
  const list = momCat === 'all' ? alive : alive.filter(c => clipCat(c) === momCat);
  $('mom').innerHTML = list.slice(0, 9).map((c, i) => {
    const info = c.char ? shinriChar(c.charId || c.char) || shinriChar(c.char) : null;
    const face = c.char ? shImg(c.charId || (info && info.id)) : "";
    const th = clipThumb(c);
    return `<button class="mc" type="button" data-clip="${i}"><div class="pv">${th ? `<img class="th" src="${esc(th)}" alt="" loading="lazy" decoding="async" data-v="${esc(c.url)}" onerror="clipThumbFail(this)">` : `<video data-src="${esc(c.url)}#t=1" muted playsinline preload="none"></video>`}<span class="play"></span>
      ${face ? `<span class="chr">${face}</span>` : ""}${c.hub ? `<span class="hub" title="Хаб, в котором я сидел">${esc(c.hub)}</span>` : ""}<span class="rx" data-rx="c:${esc(c.id)}" hidden></span></div><div class="t"><b>${esc(clipTitle(c))}</b><small>${esc(clipSub(c))}</small></div></button>`;
  }).join('');
  $('mom').querySelectorAll('video[data-src]').forEach(clipLazy); paintReacts();
  $('mom').onclick = e => { const b = e.target.closest('[data-clip]'); if (b) openClip(list[+b.dataset.clip]); };
}
/* ===== «Моменты»: реакции гостей =====
   Ключ — «s:<снимок>» или «c:<клип>». Счётчики приходят в reviews.json, своё нажатие уходит боту (ntfy) и видно сразу:
   пока бот не назвал его среди принятых (seen), прибавляем сами. Не принял за 10 минут — больше не прибавляем. */
const RX = [['fire', '🔥', 'Огонь'], ['lol', '😂', 'Смешно'], ['dead', '💀', 'Умер']];
let REACTS = null, rxMine = {};
try { rxMine = JSON.parse(store.get('rx')) || {}; } catch(e){}
const rxTimers = new Map(), rxNow = k => (rxMine[k] && rxMine[k].r) || '';
function rxSave(){ const ks = Object.keys(rxMine); if (ks.length > 500) ks.sort((a, b) => rxMine[a].at - rxMine[b].at).slice(0, ks.length - 500).forEach(k => delete rxMine[k]); store.set('rx', JSON.stringify(rxMine)); }
// r — что стоит сейчас, base — что уже учёл бот, sent — что отправлено и ещё не принято
function rxTake(data){
  REACTS = data && data.counts && typeof data.counts === 'object' ? { counts: data.counts, seen: Array.isArray(data.seen) ? data.seen : [] } : null;
  if (REACTS) Object.entries(rxMine).forEach(([k, m]) => {
    const i = (m.sent || []).findLastIndex(x => REACTS.seen.includes(x.e));
    if (i >= 0){ m.base = m.sent[i].r; m.sent = m.sent.slice(i + 1); }
    if ((m.sent || []).length && Date.now() - m.at > 600000){ m.base = m.r; m.sent = []; }
  });
  rxSave(); paintReacts();
}
function rxCount(k){
  const c = (REACTS && Object.hasOwn(REACTS.counts, k) && REACTS.counts[k]) || {}, m = rxMine[k], out = {};
  RX.forEach(([r]) => { const n = (+c[r] || 0) + (m ? (m.r === r) - (m.base === r) : 0); out[r] = Math.max(m && m.r === r ? 1 : 0, n); });
  return out;
}
function setReact(k, r){
  const m = rxMine[k] || (rxMine[k] = { r: '', base: '', sent: [], at: 0 });
  m.r = m.r === r ? '' : r; m.at = Date.now(); rxSave(); paintReacts();
  clearTimeout(rxTimers.get(k));                       // передумал — уйдёт только последнее
  rxTimers.set(k, setTimeout(() => rxSend(k), 700));
}
function rxSend(k, beacon){
  clearTimeout(rxTimers.get(k)); rxTimers.delete(k);
  const m = rxMine[k]; if (!m || m.r === (m.sent.length ? m.sent.at(-1).r : m.base)) return;
  let vid = store.get('vid'); if (!vid){ vid = Math.random().toString(36).slice(2, 12); store.set('vid', vid); }
  const e = evId(); m.sent.push({ e, r: m.r }); m.at = Date.now(); rxSave();
  ntfy({ t: 'react', k, r: m.r, vid, e }, beacon);
}
addEventListener('pagehide', () => [...rxTimers.keys()].forEach(k => rxSend(k, true)));
// [data-rx] на карточке — только счётчики, в открытом снимке или клипе — кнопки
function paintReacts(){
  document.querySelectorAll('[data-rx]').forEach(el => {
    const k = el.dataset.rx, c = REACTS && k ? rxCount(k) : null, btn = el.classList.contains('rxs');
    const list = c ? RX.filter(([r]) => btn || c[r]) : []; el.hidden = !list.length;
    const html = list.map(([r, ic, t]) => btn ? `<button type="button" data-r="${r}" class="${rxNow(k) === r ? 'on' : ''}" aria-pressed="${rxNow(k) === r}" aria-label="${t}: ${c[r]}" title="${t}"><i>${ic}</i>${c[r] || ''}</button>` : `<span>${ic} ${c[r]}</span>`).join('');
    if (el._h === html) return;
    const f = btn && el.contains(document.activeElement) && document.activeElement.dataset.r;   // фокус с клавиатуры не теряем
    el._h = html; el.innerHTML = html; if (f) el.querySelector(`[data-r="${f}"]`).focus();
  });
}
['shotR', 'vidR'].forEach(id => { $(id).onclick = e => { const b = e.target.closest('[data-r]'); if (b) setReact($(id).dataset.rx, b.dataset.r); }; });

/* ===== «Моменты»: скриншоты, отправленные на сайт из LunaShot =====
   Список приходит в activity.json, картинки лежат пачками в отдельных gist: превью — в shots.json, большие — по одной (shot-<id>.txt).
   Превью грузим, когда раздел рядом с экраном, и только для показанных снимков; большую — когда её открыли. */
const gameName = g => /^shinri\s*(tracker|trial)$/i.test(g) ? 'Shinri Trial' : g;   // статус трекера называется «Shinri Tracker»
const shotPacks = () => { const s = ACT && ACT.shots; return s ? s.packs || [{ gist: s.gist, v: s.v }] : []; };   // раньше gist был один
const shotList = () => { const packs = shotPacks().map(p => p && /^[\da-f]{8,64}$/i.test(p.gist || '') ? p : null);
  return ((ACT && ACT.shots && ACT.shots.list) || []).filter(x => x && /^[\da-f]{6,64}$/.test(x.id) && packs[x.p || 0]).map(x => ({ ...x, game: gameName(x.game), pack: packs[x.p || 0] })); };
const SHOT_STEP = 12, NO_GAME = 'Остальное';
let shotGame = '', shotShow = SHOT_STEP;
const shotKind = s => s.game || NO_GAME, shotPick = () => shotList().filter(s => !shotGame || shotKind(s) === shotGame);
const shotWho = s => s.char ? 'За ' + s.char : s.game || '', shotName = s => s.text || shotWho(s) || 'Скриншот';   // text — подпись из LunaShot
const jpg = u => /^data:image\/(jpeg|png|webp);base64,[\w+/=\s]+$/.test(u || '') ? u : '';
let shotBusy = false, shotNear = false, shotCur = null;
const shotFull = new Map(), shotThumbs = {}, shotV = new Map();      // shotV: gist → версия, превью из которой уже загружены
async function loadShotThumbs(){
  if (!shotNear || shotBusy) return;
  shotBusy = true;
  const need = [...new Map(shotPick().slice(0, shotShow).map(s => [s.pack.gist, s.pack])).values()].filter(p => shotV.get(p.gist) !== p.v);
  await Promise.all(need.map(async p => { try { const t = await rawFile(p.gist, 'shots.json'); if (t){ Object.assign(shotThumbs, JSON.parse(t).m); shotV.set(p.gist, p.v); paintShots(); } } catch(e){ console.warn('shots', e); } }));
  shotBusy = false;
  if (need.length && need.every(p => shotV.get(p.gist) === p.v)) loadShotThumbs();      // пока грузили, могли открыть ещё
}
function paintShots(){ $('shots').querySelectorAll('.sc').forEach(b => { const u = jpg(shotThumbs[b.dataset.shot]), i = b.querySelector('img'); if (u && !i.src){ i.onload = () => i.classList.add('ok'); i.src = u; } }); }
function renderShots(){
  const all = shotList(), box = $('shotsBox'); box.hidden = !all.length; if (!all.length) return;
  $('shotsN').textContent = all.length;
  // вкладки по играм, у которых снимков больше — раньше; «Остальное» в конце
  const n = new Map(); all.forEach(s => n.set(shotKind(s), (n.get(shotKind(s)) || 0) + 1));
  if (!n.has(shotGame) || n.size < 2) shotGame = '';
  const games = [...n].sort((a, b) => (a[0] === NO_GAME) - (b[0] === NO_GAME) || b[1] - a[1]);
  const tabs = n.size > 1 ? [['', all.length, 'Все'], ...games.map(([g, k]) => [g, k, g])].map(([g, k, t]) => `<button type="button" role="tab" data-g="${esc(g)}" class="${g === shotGame ? 'on' : ''}" aria-selected="${g === shotGame}">${esc(t)}<small>${k}</small></button>`).join('') : '';
  if (box._t !== tabs){ box._t = tabs; $('shotTabs').innerHTML = tabs; }
  const l = shotPick(), left = l.length - shotShow;
  const html = l.slice(0, shotShow).map(s => `<button type="button" class="sc" data-shot="${s.id}" aria-label="${esc('Открыть снимок: ' + shotName(s))}"><img alt=""><span class="rx" data-rx="s:${s.id}" hidden></span><span class="cap"><b>${esc(shotName(s))}</b><small>${esc([s.text && shotWho(s), s.time && ago(s.time)].filter(Boolean).join(' · '))}</small></span></button>`).join('');
  if (box._h !== html){ box._h = html; $('shots').innerHTML = html; paintShots(); paintReacts(); }
  $('shotMore').hidden = left <= 0; $('shotMore').textContent = `Показать ещё ${Math.min(left, SHOT_STEP)}`;
  if (!box._io){ box._io = true; const near = () => { shotNear = true; loadShotThumbs(); };
    'IntersectionObserver' in window ? new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)){ o.disconnect(); near(); } }, { rootMargin: '600px' }).observe(box) : near(); }
  loadShotThumbs();
}
$('shotTabs').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; shotGame = b.dataset.g; shotShow = SHOT_STEP; renderShots(); [...$('shotTabs').children].find(x => x.dataset.g === shotGame).focus({ preventScroll: true }); };
$('shotMore').onclick = () => { const was = shotShow; shotShow += SHOT_STEP; renderShots(); const c = $('shots').children[was]; if (c) c.focus({ preventScroll: true }); };
// листаем в пределах выбранной игры; из уведомления мог открыться снимок другой
const shotRow = id => { const l = shotPick(); return l.some(s => s.id === id) ? l : shotList(); };
async function openShot(id){
  const l = shotRow(id), k = l.findIndex(s => s.id === id), s = l[k]; if (!s) return;
  shotCur = id; const v = $('shotV'), t = jpg(shotThumbs[id]);
  $('shotT').textContent = shotName(s); $('shotR').dataset.rx = 's:' + id; paintReacts();
  const when = s.time ? new Date(s.time).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '';
  const cap = [s.text && shotWho(s), s.char && s.game, when].filter(Boolean).join(' · '); $('shotS').textContent = cap;
  $('shotP').hidden = k <= 0; $('shotNx').hidden = k >= l.length - 1;
  v.alt = 'Скриншот: ' + shotName(s); $('shotm').classList.add('on');
  if (shotFull.has(id)){ v.classList.remove('wait'); v.src = shotFull.get(id); return; }
  v.classList.add('wait'); if (t) v.src = t; else v.removeAttribute('src');
  const u = jpg(await rawFile(s.pack.gist, `shot-${id}.txt`)); if (shotCur !== id) return;
  if (!u){ $('shotS').textContent = cap + ' · большая картинка не загрузилась'; v.classList.remove('wait'); return; }
  shotFull.set(id, u); v.classList.remove('wait'); v.src = u;
}
function closeShot(){ shotCur = null; $('shotm').classList.remove('on'); }
function stepShot(d){ const l = shotRow(shotCur), n = l[l.findIndex(s => s.id === shotCur) + d]; if (n) openShot(n.id); }
$('shots').addEventListener('click', e => { const b = e.target.closest('[data-shot]'); if (b) openShot(b.dataset.shot); });
$('shotX').onclick = closeShot; $('shotP').onclick = () => stepShot(-1); $('shotNx').onclick = () => stepShot(1);
$('shotm').addEventListener('click', e => { if (e.target === $('shotm')) closeShot(); });
addEventListener('keydown', e => { if (!shotCur) return; if (e.key === 'Escape') closeShot(); else if (e.key === 'ArrowLeft') stepShot(-1); else if (e.key === 'ArrowRight') stepShot(1); });
function openClip(c){
  if (!c) return;
  $('vidT').textContent = clipTitle(c); $('vidR').dataset.rx = 'c:' + c.id; paintReacts();
  const info = c.char ? shinriChar(c.charId || c.char) || shinriChar(c.char) : null;
  $('vidS').textContent = clipSub(c) + (info ? ' — «' + shQuote(info, c.stage) + '»' : '');
  const v = $('vidV'); v.poster = clipThumb(c) || ''; v.preload = 'auto'; v.src = c.url; v.play().catch(() => {});
  $('vidm').classList.add('on');
}
function closeClip(){ const v = $('vidV'); v.pause(); v.removeAttribute('src'); v.load(); $('vidm').classList.remove('on'); }
$('vidX').onclick = closeClip;
$('vidm').addEventListener('click', e => { if (e.target === $('vidm')) closeClip(); });
addEventListener('keydown', e => { if (e.key === 'Escape'){ if ($('vidm').classList.contains('on')) closeClip(); if ($('askm').classList.contains('on')) closeAsk(); } });


/* ===== пасхалка: набери «upupu» (или «упупу»), на телефоне — 5 раз нажми «Memento mori» внизу ===== */
(() => {
  const SPIRAL = (cx, cy, r, cls) => { let d = ""; for (let a = 0; a <= 4.5 * Math.PI * 2; a += .25){ const rr = r * a / (4.5 * Math.PI * 2);
    d += (a ? "L" : "M") + (cx + Math.cos(a) * rr).toFixed(1) + " " + (cy + Math.sin(a) * rr).toFixed(1); }
    return `<g class="sp ${cls}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#cfe9ee"/><path d="${d}" fill="none" stroke="#163039" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx - r * .35}" cy="${cy - r * .4}" r="${r * .14}" fill="#fff"/></g>`; };
  const el = document.createElement('div'); el.id = 'peek'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="say"></div><svg viewBox="0 0 200 200">
    <path d="M100 18C52 18 22 58 22 104c0 30 10 56 26 78 10-8 18-6 26 2 8-9 17-9 26 0 9-9 18-9 26 0 8-8 16-10 26-2 16-22 26-48 26-78 0-46-30-86-78-86z" fill="#070b14" stroke="#1d3a4a" stroke-width="2"/>
    ${SPIRAL(74, 92, 20, "")}${SPIRAL(128, 92, 20, "sp2")}
    <path d="M66 132q34 22 68 0" fill="none" stroke="#cfe9ee" stroke-width="3" stroke-linecap="round"/>
    <path d="M74 136l5 9 6-7 6 8 6-8 6 8 6-8 6 7 5-9" fill="none" stroke="#cfe9ee" stroke-width="2" stroke-linejoin="round"/></svg>`;
  document.body.appendChild(el);
  const LINES = ["у-пу-пу… нашёл меня?", "у-пу-пу… а ты упорный", "тише… я тут живу", "у-пу-пу! снова ты?"];
  let busy = false, n = +store.get('peekN') || 0;
  function peek(){
    if (busy) return; busy = true;
    el.querySelector('.say').textContent = LINES[n++ % LINES.length]; store.set('peekN', n); secret('upupu');
    el.classList.remove('go'); el.classList.add('on');
    setTimeout(() => { el.classList.add('go'); el.classList.remove('on'); setTimeout(() => { el.classList.remove('go'); busy = false; }, 400); }, 3200);
  }
  // по буквам: латиница и та же клавиша в русской раскладке (u = г, p = з) и «упупу»
  let buf = "";
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
    if (e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-6);
    if (/upupu$|гзгзг$|упупу$/.test(buf)){ buf = ""; peek(); }
  });
  const mm = document.querySelector('footer b'); let taps = 0, tt = null;
  if (mm) mm.addEventListener('click', () => { taps++; clearTimeout(tt); tt = setTimeout(() => taps = 0, 1500); if (taps >= 5){ taps = 0; peek(); } });
})();


/* ===== 15 июня: при каждом заходе — «What day is it? — The 15th… of June.» =====
   Дата — по часам посетителя. Посмотреть в любой день: открыть сайт с ?june15 */
(() => {
  const d = new Date(), test = /[?&]june15\b/.test(location.search);
  if (!test && !(d.getMonth() === 5 && d.getDate() === 15)) return;
  const box = document.createElement('div'); box.id = 'j15'; box.setAttribute('role', 'dialog');
  box.innerHTML = `<video src="art/june15.mp4" poster="art/june15.jpg" playsinline preload="auto"></video>
    <button class="x" type="button" aria-label="Закрыть">×</button><button class="snd" type="button" hidden>🔊 Со звуком</button>`;
  document.body.appendChild(box);
  const v = box.querySelector('video'), snd = box.querySelector('.snd');
  const close = () => { box.classList.remove('on'); v.pause(); setTimeout(() => box.remove(), 500); removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); };
  addEventListener('keydown', key);
  box.querySelector('.x').onclick = close;
  v.addEventListener('ended', () => setTimeout(close, 700));
  snd.onclick = () => { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); snd.hidden = true; };
  requestAnimationFrame(() => box.classList.add('on')); secret('june15');
  // сначала со звуком; если браузер не разрешает звук без нажатия — без звука и кнопка «Со звуком»
  v.play().catch(() => { v.muted = true; snd.hidden = false; v.play().catch(() => { snd.hidden = false; }); });
})();

/* ================= Update log: журнал обновлений сайта =================
   Записи лежат в updates.json (новые сверху), как добавить — в README. Отсюда же колокольчик берёт «Сайт обновился». */
let UPDATES = [], upAll = false;
const UP_KIND = { new: 'Новое', better: 'Лучше', fix: 'Исправлено' }, UP_SHOW = 4;
async function loadUpdates(){
  try {
    const r = await fetch('updates.json', { cache: 'no-cache' }); if (!r.ok) return;
    const l = await r.json(); if (!Array.isArray(l)) return;
    UPDATES = l.filter(u => u && u.v && u.at && Array.isArray(u.items)).sort((a, b) => new Date(b.at) - new Date(a.at)); renderUpdates();
  } catch(e){ console.warn('updates.json', e); }
}
function renderUpdates(){
  const n = UPDATES.length; $('updates').style.display = n ? '' : 'none'; if (!n) return;
  $('upV').textContent = 'версия ' + UPDATES[0].v;
  $('upFoot').hidden = false; $('upFoot').textContent = 'Версия ' + UPDATES[0].v;
  const box = $('upl'), open = new Set([...box.querySelectorAll('.up[open]')].map(d => d.dataset.v)), first = !box.firstElementChild;
  box.innerHTML = UPDATES.slice(0, upAll ? n : UP_SHOW).map((u, i) => `<details class="up" data-v="${esc(u.v)}"${(first ? i === 0 : open.has(String(u.v))) ? ' open' : ''}><summary><span class="vr">${esc(u.v)}</span><b>${esc(u.title)}</b><time datetime="${esc(u.at)}">${new Date(u.at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</time></summary>
    <ul>${u.items.map(x => { const k = UP_KIND[x.k] ? x.k : 'new'; return `<li><em class="${k}">${UP_KIND[k]}</em><span>${x.to && $(x.to) ? `<a href="#${esc(x.to)}">${esc(x.t)}</a>` : esc(x.t)}</span></li>`; }).join('')}</ul></details>`).join('');
  $('upMore').hidden = n <= UP_SHOW; $('upMore').textContent = upAll ? 'Свернуть' : `Вся история (${n})`;
}
$('upMore').onclick = () => { upAll = !upAll; renderUpdates(); if (!upAll) $('updates').scrollIntoView({ block: 'start', behavior: 'instant' }); };
// переход к разделу — той же волной, что и из меню
function goSec(id){ const s = $(id); if (!s || s.style.display === 'none') return false;
  const a = document.querySelector(`nav a[href="#${id}"]`), h = s.querySelector('h2'); P5.go(s, a ? a.textContent.trim() : h ? h.childNodes[1].textContent.trim() : ''); return true; }
$('upl').addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a){ e.preventDefault(); if (!goSec(a.getAttribute('href').slice(1))) toast('Этого раздела сейчас нет на странице'); } });
$('upFoot').onclick = () => goSec('updates');
const updatesReady = loadUpdates();
setInterval(() => { if (!document.hidden) loadUpdates().then(() => Bell.update()); }, 10 * 60000);     // вышло обновление, пока гость на сайте

/* ================= колокольчик: что конкретно обновилось на сайте =================
   Лента собирается из тех же данных, что и разделы (их приносит бот), сервер для этого не нужен.
   Что гость уже видел, помнит его браузер (bellSeen); выключенные темы — bellOff.
   Первый раз «новым» считается то, что появилось за последние 3 дня. */
const Bell = (() => {
  const DAY = 864e5, KEEP = 30 * DAY, FIRST = 3 * DAY, MAX = 40;
  const KINDS = [["prog", "Новые версии программ"], ["site", "Обновления сайта"], ["clip", "Клипы и скриншоты в «Моментах»"], ["yt", "Видео на YouTube"], ["tg", "Посты в Telegram"],
    ["shinri", "Матчи и достижения в Shinri"], ["rev", "Отзывы обо мне и программах"], ["qa", "Ответы на вопросы"], ["anime", "Аниме"], ["steam", "Достижения Steam"], ["git", "Правки в коде программ"]];
  const json = (k, d) => { try { const v = JSON.parse(store.get(k)); return v == null ? d : v; } catch(e){ return d; } };
  let off = new Set(json('bellOff', ['git'])), mem = json('bellSeen', null), seen = new Set(mem && mem.ids || []);
  let list = [], hot = new Set(), known = null, setup = false;
  const btn = $('bell'), pan = $('bellp'), box = $('bellL'), num = $('bellN');
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const save = () => store.set('bellSeen', JSON.stringify({ base: mem.base, ids: [...seen].slice(-900) }));
  const fresh = e => e.at >= mem.base && !seen.has(e.id);
  const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; };
  const B = s => `<b>${esc(s)}</b>`;
  const names = (a, n = 3) => { a = [...new Set(a.filter(Boolean))]; return a.slice(0, n).map(B).join(', ') + (a.length > n ? ` и ещё ${a.length - n}` : ''); };
  const li = a => a.slice(0, 3).map(x => `<i class="li">${esc(cut(x, 140))}</i>`).join('') + (a.length > 3 ? `<i>и ещё ${a.length - 3}</i>` : '');
  // из описания релиза — только само новое, без «скачай и запусти», номеров сборок и шагов установки
  const NOISE = /^(скача|как (запустить|установить)|какой файл|установка|чтобы перенести|настройки хранятся|сборка из|если стоит|новое[.:]?$|что нового|x86|\d+[.)] )/i;
  const notes = r => (r.notes || []).filter(t => t && !NOISE.test(t.trim()) && !(t.length < 45 && /\d+\.\d+/.test(t)));
  const https = u => /^https:\/\//.test(u || '') ? u : '';

  // одно событие: id, kind — тема, at — когда, g — с чем объединять (в пределах дня), x — данные
  function collect(){
    const out = [], add = (kind, id, at, g, x) => { at = +new Date(at || 0); if (at && at <= Date.now() + 6e5 && Date.now() - at < KEEP) out.push({ kind, id, at, g, x }); };
    const A = ACT || {}, S = A.shinri || {}, an = A.anime || {};
    Object.entries(A.programs || {}).forEach(([repo, r]) => r && r.tag && !ownRepo(repo) && add('prog', `p:${repo}:${r.tag}`, r.at, '', { repo, ...r }));
    (A.commits || []).forEach(c => { if (!c || !c.repo || /^merge\b/i.test(c.msg || '')) return;
      if (!ownRepo(c.repo)) add('git', 'c:' + c.sha, c.time, 'git:' + c.repo, c); });      // правки самого сайта — из журнала, а не из коммитов
    UPDATES.forEach(u => add('site', 'u:' + u.v, u.at, '', u));
    (A.clips || []).forEach(c => c && c.url && clipAlive(c) && add('clip', 'v:' + c.id, c.posted || c.time, 'clip', c));
    shotList().forEach(s => add('clip', 'sh:' + s.id, s.time, 'shot', s));
    ((A.youtube || {}).videos || []).forEach(v => add('yt', 'y:' + v.id, v.published, '', v));
    (A.telegram || []).forEach(c => (c.posts || [c.post]).filter(Boolean).forEach(p => add('tg', 't:' + (p.id || p.url), p.date, '', { c, p })));
    (S.matches || []).forEach(m => add('shinri', 'm:' + m.start, m.end, 'match', m));
    (S.achievements || []).forEach(a => a.done && add('shinri', 'a:' + a.id, a.at, 'ach', a));
    ((S.profile || {}).reviews || []).forEach(r => add('rev', `r:${r.author}:${r.at}`, r.at, '', r));
    (REVIEWS || []).forEach(r => add('rev', 'pr:' + r.id, r.time, '', r));
    (ASKS || []).forEach(a => a && a.q && a.a && add('qa', 'q:' + a.id, a.at || a.qt, '', a));
    (an.list || []).forEach(x => add('anime', `w:${x.title}:${x.ep || 0}`, x.updated, '', { ...x, now: true }));
    (an.done || []).forEach(x => add('anime', 'd:' + x.title, x.updated, 'done', x));
    ((A.achievements || {}).recent || []).forEach(a => add('steam', `s:${a.appid}:${a.name}`, a.at, 'steam', a));
    return out.sort((a, b) => b.at - a.at);
  }
  // похожее за один день — одной строкой: «3 новых клипа», а не три уведомления
  function group(evs){
    const m = new Map();
    evs.forEach(e => { const k = e.g ? e.g + '|' + new Date(e.at).toDateString() : e.id; m.has(k) ? m.get(k).push(e) : m.set(k, [e]); });
    return [...m.values()].slice(0, MAX);
  }
  const card = repo => [...document.querySelectorAll('#grid .pj')].find(c => (c.dataset.repo || '').toLowerCase() === repo.toLowerCase());
  const title = repo => (PROJECTS.find(p => p.repo.toLowerCase() === repo.toLowerCase()) || {}).title || repo;
  const face = x => { const i = x.char ? shinriChar(x.charId || x.char) || shinriChar(x.char) : null; return x.char ? shAvatar(x.charId || (i && i.id)) || '' : ''; };
  // как показать: ic — значок, img — картинка поверх него, html — текст, sec/el — куда вести, run — что открыть
  function view(g){
    const { kind, x, g: gk } = g[0], n = g.length, xs = g.map(e => e.x);
    if (kind === 'prog') return { ic: '⬇', img: PAGES[x.repo] ? `art/apps/${PAGES[x.repo]}/card.jpg` : '', html: `Вышла новая версия ${B(title(x.repo))} ${esc(x.tag)}${li(notes(x).slice(0, 3))}`, sec: 'projects', el: () => card(x.repo) };
    if (kind === 'site') return { ic: '✦', html: `Обновление сайта ${esc(x.v)}: ${B(x.title)}${li(x.items.map(i => i.t))}`, sec: 'updates',
      el: () => { const i = UPDATES.indexOf(x); if (i >= UP_SHOW && !upAll){ upAll = true; renderUpdates(); } const d = [...document.querySelectorAll('#upl .up')].find(q => q.dataset.v === String(x.v)); if (d) d.open = true; return d; } };
    if (kind === 'git') return { ic: '⌨', html: `${n} ${pl(n, 'правка', 'правки', 'правок')} в коде ${B(title(x.repo))}${li(xs.map(c => c.msg))}`, sec: 'changes', el: () => $('cm') };
    if (gk === 'shot') return { ic: '📷', img: face(x), html: (n > 1 ? `${n} ${pl(n, 'новый скриншот', 'новых скриншота', 'новых скриншотов')} в «Моментах»` : 'Новый скриншот в «Моментах»') + (n === 1 && x.text ? ': ' + B(x.text) : xs.some(s => s.char || s.game) ? ': ' + names(xs.map(s => s.char || s.game)) : ''),
      sec: 'moments', el: () => $('shots'), run: n === 1 ? () => openShot(x.id) : null };
    if (kind === 'clip') return { ic: '🎬', img: face(x), html: (n > 1 ? `${n} ${pl(n, 'новый клип', 'новых клипа', 'новых клипов')} в «Моментах»: ` : 'Новый клип в «Моментах»: ') + names(xs.map(c => clipTitle(c))) + (xs.some(c => c.char) ? ` · за ${esc([...new Set(xs.map(c => c.char).filter(Boolean))].slice(0, 3).join(', '))}` : ''),
      sec: 'moments', el: () => $('mom'), run: n === 1 ? () => openClip(x) : null };
    if (kind === 'yt') return { ic: '▶', img: `https://i.ytimg.com/vi/${encodeURIComponent(x.id)}/default.jpg`, html: `${x.short ? 'Новый Shorts' : 'Новое видео'} на YouTube: ${B(x.title)}`, sec: 'youtube', el: () => $('yt') };
    if (kind === 'tg') return { ic: '✈', img: tgAvLocal(x.c.channel), html: `Новый пост в Telegram ${B(x.c.title || x.c.channel)}${x.p.text ? `<i>${esc(cut(x.p.text, 120))}</i>` : (x.p.photos || []).length || x.p.photo ? '<i>Фото</i>' : ''}`,
      sec: 'telegram', el: () => [...document.querySelectorAll('#tgl .tp')].find(a => a.getAttribute('href') === x.p.url) };
    if (gk === 'match'){ const ch = xs.map(m => m.char); return { ic: '⚖', img: face(xs.find(m => m.char) || {}), html: (n > 1 ? `Сыграл ${n} ${pl(n, 'матч', 'матча', 'матчей')} в Shinri Trial` : 'Сыграл матч в Shinri Trial') + (ch.some(Boolean) ? ' за ' + names(ch) : ''), sec: 'shinri', el: () => $('shinriBox').firstElementChild }; }
    if (gk === 'ach') return { ic: esc(x.icon || '🏆'), html: (n > 1 ? `Открыл ${n} ${pl(n, 'достижение', 'достижения', 'достижений')} в Shinri: ` : 'Открыл достижение в Shinri: ') + names(xs.map(a => a.title)) + (n === 1 && x.desc ? `<i>${esc(x.desc)}</i>` : ''), sec: 'shinri', el: () => document.querySelector('#shinri .achhd') };
    if (kind === 'rev' && x.repo) return { ic: esc((x.name || '★').slice(0, 1).toUpperCase()), html: `Новый отзыв на ${B(title(x.repo))}${x.name ? ' от ' + B(x.name) : ''}, ${starStr(x.stars)}${x.text ? `<i>${esc(cut(x.text, 120))}</i>` : ''}`, run: () => openReviews(x.repo) };
    if (kind === 'rev') return { ic: esc([...(x.author || '★')][0].toUpperCase()), html: `Новый отзыв обо мне на Shinri Reviews от ${B(x.author || 'игрока')}${x.rating ? ', ' + starStr(x.rating) : ''}${x.text ? `<i>${esc(cut(x.text, 120))}</i>` : ''}`, sec: 'shinri', el: () => document.querySelector('#shinri .shp') };
    if (kind === 'qa') return { ic: '💬', html: `Ответил на вопрос: ${B(cut(x.q, 90))}<i>${esc(cut(x.a, 120))}</i>`, sec: 'qa', el: () => $('qaList') };
    if (gk === 'done') return { ic: '✓', img: https(x.img), html: (n > 1 ? `Досмотрел ${n} аниме: ` : 'Досмотрел аниме ') + names(xs.map(a => a.title)), run: openAnp };
    if (kind === 'anime') return { ic: '▶', img: https(x.img), html: x.ep ? `Смотрю ${B(x.title)}: ${esc(x.ep)} серия${x.total ? ' из ' + esc(x.total) : ''}` : `Начинаю смотреть ${B(x.title)}`, sec: 'anime', el: () => $('anList') };
    return { ic: '🏆', img: https(x.icon), html: `${n > 1 ? `${n} ${pl(n, 'новое достижение', 'новых достижения', 'новых достижений')}` : 'Новое достижение'} в Steam: ${names(xs.map(a => a.name))} · ${esc([...new Set(xs.map(a => a.game))].slice(0, 2).join(', '))}`, sec: 'steam', el: () => $('steam') };
  }
  const pic = v => `<span class="av">${v.ic}${v.img ? `<img src="${esc(v.img)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</span>`;
  // новость при госте — карточкой под колокольчиком: не закрывает страницу, нажатие ведёт туда же, куда строка в списке
  const pop = document.createElement('div'); pop.id = 'bellt'; pop.className = 'bellp'; pop.setAttribute('role', 'status'); document.body.append(pop);
  let popH = 0, popG = null;
  const hush = () => { clearTimeout(popH); pop.classList.remove('on'); };
  const later = () => { clearTimeout(popH); popH = setTimeout(hush, 7000); };
  function say(g){
    const v = view(g); popG = g;
    pop.innerHTML = `<button type="button" class="bi new">${pic(v)}<span class="tx">${v.html.split('<i')[0]}</span></button>`;
    place(pop); pop.classList.add('on'); later();
  }
  pop.onmouseenter = () => clearTimeout(popH); pop.onmouseleave = later;
  pop.onclick = e => { if (!e.target.closest('.bi')) return; hush(); popG.forEach(x => seen.add(x.id)); save(); draw(); follow(view(popG)); };
  function draw(){
    const evs = list.filter(e => !off.has(e.kind)), n = group(evs.filter(fresh)).length;
    num.hidden = !n; num.textContent = n > 9 ? '9+' : n;
    btn.setAttribute('aria-label', n ? `Уведомления: ${n} ${pl(n, 'новое', 'новых', 'новых')}` : 'Уведомления');
    if (!isOpen()) return;
    $('bellT').textContent = setup ? 'О чём уведомлять' : 'Уведомления'; $('bellS').setAttribute('aria-pressed', setup);
    let html;
    if (setup) html = KINDS.map(([k, t]) => `<label class="bset"><span>${t}</span><input type="checkbox" role="switch" data-k="${k}"${off.has(k) ? '' : ' checked'}></label>`).join('')
      + '<p class="bnote">Настройки и отметки о прочитанном хранятся только в твоём браузере.</p>';
    else {
      const gs = group(evs); pan._go = gs.map(view);
      html = gs.map((g, i) => { const v = pan._go[i];
        return `<button type="button" class="bi${g.some(e => hot.has(e.id)) ? ' new' : ''}" data-i="${i}">${pic(v)}<span class="tx">${v.html}<time>${agoLong(g[0].at)}</time></span></button>`; }).join('')
        || `<div class="bempty">${ACT ? 'Пока ничего нового. Загляни позже.' : 'Загружаю новости…'}</div>`;
    }
    if (box._h !== html){ box._h = html; box.innerHTML = html; }
  }
  function ring(){ btn.classList.remove('ring'); void btn.offsetWidth; btn.classList.add('ring'); }
  function read(){ list.forEach(e => { if (off.has(e.kind)) return; if (fresh(e)) hot.add(e.id); seen.add(e.id); }); if (mem) save(); }
  // пришли данные (раз в 30 секунд): пересобрать ленту, о появившемся при госте — сказать сразу
  function update(){
    if (!ACT) return;
    list = collect();
    if (!mem){ mem = { base: Date.now() - FIRST }; save(); }
    const add = known ? list.filter(e => !known.has(e.id) && fresh(e) && !off.has(e.kind)) : [];
    const first = !known; known = new Set([...(known || []), ...list.map(e => e.id)]);
    if (isOpen() && !setup) read();
    draw();
    if (add.length && !isOpen()){ ring(); say(group(add)[0]); }
    else if (first && !num.hidden) ring();
  }
  // панель — под колокольчиком; меню ещё внизу экрана и места мало — над ним
  function place(pan){
    const r = btn.getBoundingClientRect(), H = innerHeight, below = H - r.bottom - 20, up = below < 300 && r.top > below, h = Math.min(560, up ? r.top - 20 : below);
    pan.style.setProperty('--bh', h + 'px'); pan.style.setProperty('--br', Math.max(8, document.documentElement.clientWidth - r.right) + 'px');
    pan.style.setProperty('--bt', (up ? Math.max(8, r.top - 8 - Math.min(h, pan.offsetHeight)) : r.bottom + 8) + 'px');
  }
  ['scroll', 'resize'].forEach(t => addEventListener(t, () => { if (isOpen()) place(pan); if (pop.classList.contains('on')) place(pop); }, { passive: true }));
  function open(){ hush(); setup = false; hot = new Set(); btn.setAttribute('aria-expanded', 'true'); if (mem) read(); pan.hidden = false; draw(); place(pan); box.scrollTop = 0; requestAnimationFrame(() => pan.classList.add('on')); }
  function close(){ if (!isOpen()) return; btn.setAttribute('aria-expanded', 'false'); pan.classList.remove('on'); setTimeout(() => { if (!isOpen()) pan.hidden = true; }, 200); }
  function follow(v){
    close(); if (v.run) return v.run();
    const own = $(v.sec), sec = own && own.closest('main > section'); if (!sec || sec.style.display === 'none') return;
    goSec(sec.id);
    setTimeout(() => { const el = v.el && v.el(); if (!el || !el.offsetWidth) return;
      const r = el.getBoundingClientRect(), c = el.closest('.clamped'); if (c && r.top > c.getBoundingClientRect().bottom - 60) return;   // на телефоне свёрнуто — остаёмся у заголовка раздела
      scrollTo({ top: Math.max(0, r.top + scrollY - (r.height < innerHeight * .7 ? (innerHeight - r.height) / 2 : 90)), behavior: 'instant' });
      el.classList.remove('bhl'); void el.offsetWidth; el.classList.add('bhl'); setTimeout(() => el.classList.remove('bhl'), 1900); }, 460);
  }
  btn.onclick = () => isOpen() ? close() : open();
  $('bellS').onclick = () => { setup = !setup; if (!setup && mem) read(); draw(); place(pan); box.scrollTop = 0; };
  box.addEventListener('click', e => { const b = e.target.closest('.bi'); if (b) follow(pan._go[+b.dataset.i]); });
  box.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; e.target.checked ? off.delete(k) : off.add(k); store.set('bellOff', JSON.stringify([...off])); box._h = null; draw();
    const again = box.querySelector(`[data-k="${k}"]`); if (again) again.focus(); });
  document.addEventListener('pointerdown', e => { if (isOpen() && !e.target.closest('#bell,#bellp')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()){ close(); btn.focus(); } });
  addEventListener('storage', e => { if (e.key === 'bellSeen'){ const m = json('bellSeen', null); if (m){ mem = m; (m.ids || []).forEach(i => seen.add(i)); draw(); } } });   // прочитал в другой вкладке
  return { update };
})();

loadGist();
setInterval(() => { if (!document.hidden) loadGist(); }, 30000);          // вкладка в фоне — не качаем; вернулся — обновится сразу
document.addEventListener('visibilitychange', () => { if (!document.hidden) loadGist(); });

/* ================= подсветка карточек за курсором и полоска прокрутки ================= */
(function shine(){
  const SEL = '.pj,.row,.act,.track,.sg,.sach a,.hi,.shp,.ci,.btn,.shc .c,.sg,.run a';
  addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest(SEL); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  const bar = document.createElement('div'); bar.id = 'prog'; document.body.appendChild(bar);
  let q = false;
  const upd = () => { q = false; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener('scroll', () => { if (!q){ q = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
})();

/* ===== Новый год: с 1 декабря по 31 января, по часам посетителя =====
   Включается и убирается само. 1 января — салют: в полночь на открытой странице или при первом заходе в этот день.
   Посмотреть всё это в любой день: открыть сайт с ?newyear */
let XMAS = false;
(() => {
  const root = document.documentElement, test = /[?&]newyear\b/.test(location.search), COL = ['#ff5a6e','#ffd36b','#4ade80','#66e0ff'], STEP = 132;
  function garland(){
    let wire = 'M0 2', lamps = '';
    for (let x = 0, n = 0; x < innerWidth; x += STEP){
      wire += `q${STEP/2} 26 ${STEP} 0`;
      for (const t of [1/6, 1/2, 5/6]){ // точки на той же дуге, что и провод
        lamps += `<ellipse cx="${x + STEP*t}" cy="${2 + 52*t*(1-t) + 6}" rx="3.8" ry="6" style="color:${COL[n % 4]};animation-delay:${-(n % 4)*.6}s"/>`; n++;
      }
    }
    $('garland').innerHTML = `<path d="${wire}"/>${lamps}`;
  }
  /* салют: один раз за год в этом браузере; нажатиям не мешает */
  let shown = false;
  function salute(year){
    if (shown || document.hidden) return;       // вкладка в фоне — подождём, пока её откроют
    if (!store.get('whoAsked')) return;         // новый гость: сначала ответит на «Кто ты мне?»
    shown = true;
    if (!test) try { if (localStorage.getItem('nySalute') === String(year)) return; localStorage.setItem('nySalute', year); } catch(e){}
    const box = document.createElement('div'), LEN = 18000; box.id = 'nyfw'; box.setAttribute('role', 'status');
    box.innerHTML = `<canvas aria-hidden="true"></canvas><p>С Новым<b>${year}</b>годом!</p>`;
    document.body.appendChild(box); requestAnimationFrame(() => box.classList.add('on'));
    setTimeout(() => box.classList.add('sky'), 7000);                  // надпись уходит раньше салюта
    setTimeout(() => box.classList.remove('on'), LEN); setTimeout(() => box.remove(), LEN + 1200);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = box.firstChild, x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), t0 = performance.now();
    let W, H, last = t0, next = 0, rockets = [], sparks = [];
    const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineCap = 'round'; };
    const boom = r => { const n = W < 600 ? 45 : 80, pw = 130 + Math.random() * 130, c2 = COL[Math.random() * 4 | 0];
      for (let i = 0; i < n; i++){ const a = i / n * 6.283, v = pw * (.35 + Math.random() * .65);
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 1.1 + Math.random() * .9, col: i % 3 ? r.col : c2 }); } };
    size(); addEventListener('resize', size);
    (function frame(now){
      if (!box.isConnected){ removeEventListener('resize', size); return; }
      requestAnimationFrame(frame);
      const dt = Math.min(.04, Math.max(0, now - last) / 1000), T = now - t0; last = now;
      x.globalCompositeOperation = 'destination-out'; x.globalAlpha = Math.min(1, dt * 7); x.fillRect(0, 0, W, H);   // хвосты тают, страница под ними видна
      x.globalCompositeOperation = 'lighter'; x.lineWidth = 2.2;
      if (T > next && T < LEN - 2500){ next = T + 280 + Math.random() * 520;
        rockets.push({ x: W * (.12 + Math.random() * .76), y: H, top: H * (.12 + Math.random() * .38), col: COL[Math.random() * 4 | 0] }); }
      const line = (p, nx, ny, a) => { x.globalAlpha = a; x.strokeStyle = p.col; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(nx, ny); x.stroke(); p.x = nx; p.y = ny; };
      rockets = rockets.filter(r => { line(r, r.x, r.y - Math.max(120, (r.y - r.top) * 2.6) * dt, .8); if (r.y > r.top + 4) return true; boom(r); return false; });
      sparks = sparks.filter(p => { p.t += dt; const k = 1 - 1.5 * dt; p.vx *= k; p.vy = p.vy * k + 70 * dt;
        line(p, p.x + p.vx * dt, p.y + p.vy * dt, Math.max(0, 1 - p.t / p.life)); return p.t < p.life; });
    })(t0);
  }
  function tick(){
    const d = new Date(), m = d.getMonth(), on = test || m === 11 || m === 0;
    if (on !== XMAS){ XMAS = on; root.classList.toggle('xmas', on); if (on) garland(); }
    if (!on) return;
    let text, left = '';
    if (m !== 0){
      const y = d.getFullYear() + 1, s = Math.max(0, Math.ceil((new Date(y, 0, 1) - d) / 1000)), p = n => String(n).padStart(2, '0');
      text = `До Нового ${y} года`;
      left = (s >= 86400 ? Math.floor(s / 86400) + ' д ' : '') + [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map(p).join(':');
    } else text = d.getDate() === 7 ? 'С Рождеством!' : `С Новым ${d.getFullYear()} годом!`;
    $('nyText').textContent = text; $('nyLeft').textContent = left;
    if (test || (m === 0 && d.getDate() === 1)) salute(d.getFullYear() + (m ? 1 : 0));
  }
  addEventListener('resize', () => { if (XMAS) garland(); });
  // секрет: зажечь все шары на ёлке. Кто нашёл — у того она горит всегда
  const tree = $('nytree'), balls = [...tree.querySelectorAll('circle')];
  if (secGot().tree){ tree.classList.add('done'); balls.forEach(b => b.classList.add('lit')); }
  tree.addEventListener('click', e => {
    const b = e.target.closest('circle'); if (!b || b.classList.contains('lit')) return;
    b.classList.add('lit');
    if (balls.every(x => x.classList.contains('lit'))){ tree.classList.add('done', 'flash'); secret('tree'); }
  });
  tick(); setInterval(tick, 1000);
})();

/* ================= частички, зимой — снег ================= */
(function dust(){
  const c = $('dust'), x = c.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let W, H, ps = [], mx = 0, my = 0;
  const dpr = Math.min(2, devicePixelRatio || 1);
  function size(){
    W = innerWidth; H = innerHeight; c.width = W*dpr; c.height = H*dpr; c.style.width = W+'px'; c.style.height = H+'px';
    x.setTransform(dpr,0,0,dpr,0,0);
    const n = Math.round(Math.min(110, W*H/14000));
    while (ps.length < n) ps.push(mk(true));
    ps.length = n;
  }
  function mk(any){
    const bub = Math.random() < .22;             // часть частиц — пузырьки, всплывающие как в толще воды
    return { x: Math.random()*W, y: any ? Math.random()*H : H + 10, r: bub ? Math.random()*3 + 1.8 : Math.random()*1.6 + .3,
             vy: -(Math.random()*.25 + (bub ? .25 : .05)), vx: (Math.random()-.5)*.08, a: Math.random()*.6 + .15, bub,
             tw: Math.random()*Math.PI*2, ts: Math.random()*.02 + .005, z: Math.random()*.8 + .2 };
  }
  addEventListener('resize', size); size();
  addEventListener('pointermove', e => { mx = e.clientX/W - .5; my = e.clientY/H - .5; });
  let fr = 0, last = 0, c1 = [102,224,255], c2 = [123,140,255];
  // свечение крупных частиц — готовая картинка на каждый цвет: shadowBlur на каждой частице и каждом кадре слишком дорог
  const glows = new Map();
  const lighter = cc => cc.map(v => Math.round(v + (255 - v) * .35));
  function glow(cc){
    const k = cc.join(); let g = glows.get(k); if (g) return g;
    if (glows.size > 8) glows.clear();
    const R = 12, lt = lighter(cc); g = document.createElement('canvas'); g.width = g.height = R * 2 * dpr;
    const q = g.getContext('2d'); q.scale(dpr, dpr); q.fillStyle = `rgb(${lt})`; q.shadowColor = `rgba(${cc},.9)`; q.shadowBlur = 8;
    q.beginPath(); q.arc(R, R, 2, 0, 6.283); q.fill();
    glows.set(k, g); return g;
  }
  const rgbOf = v => (String(v).match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  (function frame(now = 0){
    requestAnimationFrame(frame);
    if (now - last < 12) return;                 // на мониторах 120–240 Гц хватит и 60 кадров
    last = now;
    if (fr++ % 30 === 0){ const cs = getComputedStyle(document.documentElement); const a = rgbOf(cs.getPropertyValue('--acc')), b = rgbOf(cs.getPropertyValue('--acc2'));
      if (a.length === 3) c1 = a; if (b.length === 3) c2 = b; }
    x.globalAlpha = 1; x.clearRect(0,0,W,H); x.lineWidth = 1;
    const s1 = `rgb(${c1})`, f1 = `rgb(${lighter(c1)})`, f2 = `rgb(${lighter(c2)})`;
    for (const p of ps){
      if (XMAS){
        p.y += .3 + p.z * .9; p.x += Math.sin(p.tw) * .3; p.tw += p.ts;
        if (p.y > H + 20){ p.y = -20; p.x = Math.random() * W; }
        x.globalAlpha = Math.min(.9, p.a + .15); x.fillStyle = '#fff'; x.beginPath(); x.arc(p.x - mx*30*p.z, p.y - my*30*p.z, .8 + p.z * 2, 0, 6.283); x.fill();
        continue;
      }
      p.y += p.vy; p.x += p.vx; p.tw += p.ts;
      if (p.y < -10 || p.x < -10 || p.x > W+10) Object.assign(p, mk(false));
      const px = p.x - mx*30*p.z + (p.bub ? Math.sin(p.tw * 3) * 3 : 0), py = p.y - my*30*p.z;
      const al = p.a * (.55 + .45*Math.sin(p.tw));
      if (p.bub){
        const rr = p.r * p.z * 1.8;
        x.globalAlpha = al * .8; x.strokeStyle = s1; x.beginPath(); x.arc(px, py, rr, 0, 6.283); x.stroke();
        x.globalAlpha = al * .7; x.fillStyle = '#fff'; x.beginPath(); x.arc(px - rr * .35, py - rr * .35, rr * .28, 0, 6.283); x.fill();
        continue;
      }
      x.globalAlpha = al; const r = p.r * p.z * 1.6;
      if (p.r > 1.4){ const h = 12 * Math.max(.6, r / 2); x.drawImage(glow(p.z > .6 ? c2 : c1), px - h, py - h, h * 2, h * 2); continue; }
      x.fillStyle = p.z > .6 ? f2 : f1; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill();
    }
  })();
})();

/* часы и год */
function tick(){
  const n = new Date(), m = new Date(n); m.setHours(24,0,0,0);
  let s = Math.floor((m - n)/1000);
  const h = String(Math.floor(s/3600)).padStart(2,'0'); s %= 3600;
  $('dh').textContent = `${h}:${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
}
tick(); setInterval(tick, 1000);
$('yr').textContent = new Date().getFullYear();


/* ===== секреты: что ловим сами ===== */
(() => {
  renderSecrets();
  const d = new Date();
  if (d.getMonth() === 11 && d.getDate() === 16) secret('bday');
  const dark = () => { if (new Date().getHours() === 0) secret('dark'); };
  dark(); setInterval(dark, 60000);
  // разные дни заходов
  const day = d.toISOString().slice(0, 10); let days = [];
  try { days = JSON.parse(store.get('secDays') || '[]'); } catch(e){}
  if (!days.includes(day)){ days = days.concat(day).slice(-10); store.set('secDays', JSON.stringify(days)); }
  if (days.length >= 5) secret('regular');
  // 10 минут на открытой вкладке
  let vis = 0; setInterval(() => { if (!document.hidden && (vis += 5) >= 600) secret('stay'); }, 5000);
  // слова и код Konami
  const KON = ['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'];
  let buf = "", kon = [];
  const RU = { "вуызфшк": "despair", "рщзу": "hope", "ьуьутещ": "memento", "зукыщтф": "persona" };   // набрано английскими буквами в русской раскладке
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
    const k = e.key.toLowerCase();
    kon = kon.concat(k === 'и' ? 'b' : k === 'ф' ? 'a' : k).slice(-10);
    if (kon.join() === KON.join()){ secret('konami'); fx('rainbow', 5000); }
    if (k.length !== 1) return;
    buf = (buf + k).slice(-12);
    for (const [ru, en] of Object.entries(RU)) if (buf.endsWith(ru)) buf += "|" + en;
    if (/(despair|отчаяние)$/.test(buf)){ secret('despair'); fx('despair', 3500, 'Отчаяние'); }
    if (/(hope|надежда)$/.test(buf)){ secret('hope'); fx('hope', 3000, 'Надежда'); }
    if (/(persona|персона)$/.test(buf)){ buf = ''; secret('persona'); fx('persona', 2600, 'PERSONA!'); }
    if (/(memento|мементо)$/.test(buf)) secret('source');
  });
  // имя наверху — 10 нажатий подряд
  const h1 = document.querySelector('header h1'); let taps = 0, tt = null;
  if (h1) h1.addEventListener('click', () => { taps++; clearTimeout(tt); tt = setTimeout(() => taps = 0, 2500); if (taps >= 10){ taps = 0; secret('name'); } });
  // все видимые разделы
  const seen = new Set();
  const io3 = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; seen.add(e.target.id);
    if ([...document.querySelectorAll('main section[id]')].filter(s => s.offsetParent !== null || s.style.display !== 'none').every(s => seen.has(s.id))) secret('explore'); }), SEC_SEEN);
  document.querySelectorAll('main section[id]').forEach(s => io3.observe(s));
  // консоль
  window.severe = () => { secret('console'); return "у-пу-пу… теперь ты хакер. Остальные секреты — на сайте."; };
  console.log("%cSevereClaw%c\nНашёл консоль? Набери severe() и нажми Enter.", "font:700 22px Oswald,sans-serif;color:#66e0ff", "color:#9ab;font-size:13px");
})();

/* ===== пасхалки-фоны: навёл и подержал — экран моргает, и на фоне появляется арт =====
   Persona 3 в «Сейчас» — арт P3; плашка «Тёмный час» наверху — красная луна */
(() => {
  const box = document.createElement('div'); box.id = 'p3bg'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<div class="img"></div><div class="scan"></div><div class="blk"></div><q></q>';
  document.body.appendChild(box);
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const isP3 = el => /persona\s*3|p3\s*r\b|persona®\s*3/i.test((el.textContent || '') + ' ' + (el.getAttribute('data-tip-html') || '') + ' ' + (el.title || ''));
  const EGGS = [
    { find: t => { const now = t.closest('#now'), el = now && t.closest('.act,.sg,.row,.hi,.track,.gm,.g,[data-tip-html],[title]');
        return el && now.contains(el) && isP3(el) ? el : null; },
      img: 'art/p3.webp', pos: '62% 30%', q: 'Memento mori.', sec: 'p3', cls: '' },
    { find: t => t.closest('.dhtag,#dh'), img: 'art/moon.webp', pos: '50% 40%', q: 'Тёмный час наступил.', sec: 'moon', cls: 'red' },
  ];
  const loaded = new Set();
  const preload = src => { if (!loaded.has(src)){ loaded.add(src); new Image().src = src; } };
  let cur = null, t = null;
  const open = egg => { box.className = egg.cls; void box.offsetWidth;
    box.querySelector('.img').style.backgroundImage = `url(${egg.img})`; box.querySelector('.img').style.backgroundPosition = egg.pos;
    box.querySelector('q').textContent = egg.q;
    box.classList.add('on'); document.body.classList.add('p3on'); secret(egg.sec);
    if (navigator.vibrate) try { navigator.vibrate([20, 40, 20]); } catch(e){} };
  const close = () => { clearTimeout(t); cur = null; if (!box.classList.contains('on')) return;
    box.classList.remove('on'); box.classList.add('out'); document.body.classList.remove('p3on');
    setTimeout(() => box.classList.remove('out'), 400); };
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || !e.target.closest) return;
    let hit = null, egg = null;
    for (const g of EGGS){ const el = g.find(e.target); if (el){ hit = el; egg = g; break; } }
    if (e.target.closest('#now,header,footer')) EGGS.forEach(g => preload(g.img));
    if (hit === cur) return;
    close();
    if (hit){ cur = hit; t = setTimeout(() => open(egg), still ? 150 : 400 + Math.random() * 900); }
  });
  document.addEventListener('pointerleave', close);
})();

/* ================= своя полоса прокрутки: наклонная плашка P3 справа, тянется мышью ================= */
(() => {
  if (!matchMedia('(pointer:fine)').matches) return;            // на телефонах — системная
  document.documentElement.classList.add('csb');
  const bar = document.createElement('div'); bar.id = 'sbar'; bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<i class="tr"></i><b class="th"></b><u class="pc"></u>';
  document.body.appendChild(bar);
  const th = bar.querySelector('.th'), pct = bar.querySelector('.pc');
  let q = false, hideT = null, drag = null;
  const geo = () => { const H = document.documentElement.scrollHeight, h = innerHeight, track = bar.clientHeight;
    const len = Math.max(48, track * h / H); return { H, h, track, len, max: H - h }; };
  const upd = () => { q = false; const g = geo();
    bar.classList.toggle('none', g.max <= 2);
    const k = g.max > 0 ? scrollY / g.max : 0;
    th.style.height = g.len + 'px'; th.style.transform = `translateY(${(g.track - g.len) * k}px)`;
    pct.textContent = Math.round(k * 100) + '%'; pct.style.transform = `translateY(${(g.track - g.len) * k + g.len / 2 - 7}px)`; };
  const wake = () => { bar.classList.add('act'); clearTimeout(hideT); hideT = setTimeout(() => drag || bar.classList.remove('act'), 1200); };
  addEventListener('scroll', () => { wake(); if (!q){ q = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd); new ResizeObserver(upd).observe(document.body); upd();
  th.addEventListener('pointerdown', e => { e.preventDefault(); th.setPointerCapture(e.pointerId); drag = { y: e.clientY, s: scrollY }; bar.classList.add('drag'); });
  th.addEventListener('pointermove', e => { if (!drag) return; const g = geo();
    scrollTo({ top: drag.s + (e.clientY - drag.y) * g.max / Math.max(1, g.track - g.len), behavior: 'instant' }); });
  const end = () => { drag = null; bar.classList.remove('drag'); wake(); };
  th.addEventListener('pointerup', end); th.addEventListener('pointercancel', end);
  bar.addEventListener('pointerdown', e => { if (e.target.closest('.th')) return; const g = geo(), r = bar.getBoundingClientRect();
    scrollTo({ top: (e.clientY - r.top - g.len / 2) / Math.max(1, g.track - g.len) * g.max, behavior: 'smooth' }); });
})();

/* ===== мелкие пасхалки: эффекты на весь экран, сон, вкладка, 2009, аватарка ===== */
function fx(kind, ms, word){
  const h = document.documentElement; h.classList.remove('fx-' + kind); void h.offsetWidth; h.classList.add('fx-' + kind);
  if (word){ const w = document.createElement('div'); w.className = 'fxw fxw-' + kind; w.textContent = word; document.body.appendChild(w); setTimeout(() => w.remove(), ms); }
  clearTimeout(fx['t' + kind]); fx['t' + kind] = setTimeout(() => h.classList.remove('fx-' + kind), ms);
}
(() => {
  // сон: 2 минуты без движения — экран гаснет, Монокума шепчет; любое движение — проснулся
  let idleT = null, asleep = false;
  const z = document.createElement('div'); z.id = 'zzz'; z.setAttribute('aria-hidden', 'true'); z.innerHTML = '<b>Z</b><b>z</b><b>z</b><small>ты ещё тут?</small>'; document.body.appendChild(z);
  const wakeUp = () => { if (asleep){ asleep = false; z.classList.remove('on'); }
    clearTimeout(idleT); idleT = setTimeout(() => { if (document.hidden) return; asleep = true; z.classList.add('on'); secret('afk'); }, 120000); };
  ['pointermove', 'keydown', 'scroll', 'touchstart', 'wheel'].forEach(ev => addEventListener(ev, wakeUp, { passive: true })); wakeUp();
  // вкладка: ушёл — название зовёт обратно
  const T = document.title; let wasAway = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden){ wasAway = true; document.title = '…у-пу-пу, ты куда?'; }
    else { document.title = T; if (wasAway) secret('away'); }
  });
  // год внизу — 7 нажатий: 2009
  const yr = $('yr'); let yt = 0, yT = null;
  if (yr){ yr.style.cursor = 'default'; yr.addEventListener('click', () => { yt++; clearTimeout(yT); yT = setTimeout(() => yt = 0, 2000);
    if (yt >= 7){ yt = 0; secret('y2009'); yr.textContent = '2009'; yr.classList.add('y09'); toast('📟 2009 — год, когда вышла Persona 3 Portable'); setTimeout(() => { yr.textContent = new Date().getFullYear(); yr.classList.remove('y09'); }, 5000); } }); }
  // аватарка: 7 нажатий подряд — крутится
  const av = $('av'); let at = 0, aT = null;
  const avBox = document.querySelector('.now .ava');
  if (av && avBox) avBox.addEventListener('click', () => { at++; clearTimeout(aT); aT = setTimeout(() => at = 0, 1800);
    if (at >= 7){ at = 0; secret('spin'); av.classList.remove('spin'); void av.offsetWidth; av.classList.add('spin'); setTimeout(() => av.classList.remove('spin'), 1600); } });
})();

/* ================= полный экран: по первому нажатию или клавише (браузер не даёт включить без действия гостя) =================
   Вышел сам (Esc) — больше в этот заход не включаем */
(() => {
  const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!req || /[?&]nofs\b/.test(location.search)) return;
  let off = false; try { off = sessionStorage.getItem('fsOff') === '1'; } catch(e){}
  if (off) return;
  const go = e => {
    if (e.type === 'keydown' && (e.key === 'Escape' || e.key === 'F11' || e.ctrlKey || e.metaKey || e.altKey)) return;
    if (e.type === 'pointerdown' && e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest('a[target="_blank"]')) return;   // ссылка в новой вкладке — не мешаем
    stop();
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    try { const p = req.call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch(err){}
  };
  const stop = () => { removeEventListener('pointerdown', go, true); removeEventListener('keydown', go, true); };
  addEventListener('pointerdown', go, true); addEventListener('keydown', go, true);
  const ch = () => { if (!document.fullscreenElement && !document.webkitFullscreenElement){ try { sessionStorage.setItem('fsOff', '1'); } catch(e){} } };
  document.addEventListener('fullscreenchange', ch); document.addEventListener('webkitfullscreenchange', ch);
})();

/* ================= пыль и туман на карточках =================
   Первый заход: в пыли примерно половина карточек (достижения, ссылки, проекты, игры…).
   Дальше пыль ложится на то, чего гость ещё не видел: новые карточки, появившиеся с прошлого раза или прямо сейчас.
   Что очищено — запоминается в браузере (dustSeen), неочищенное остаётся пыльным до следующего захода.
   Листаешь вниз — пыль с поднявшихся карточек тает туманом; курсором её можно смахнуть. ?dust — как в первый раз */
(() => {
  const test = /[?&]dust\b/.test(location.search);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches && !test) return;
  const CARDS = '.chg .cc,.shach .bd,.pj,.list > a,.list > .row,.row,.shc .c,.sg,.hi,.shtr .k,.mc,.sc,.qa > *,.cm > *,.tgl > *,.guests > *,.sach a,.hm-p,.hm-r';
  const LIVE = '#acts,#running,#voice,#music,.playing,#secrets,nav,footer,header';    // то, что меняется само каждую минуту, не пылим
  let seen = new Set(), dirty = new Set();
  try { if (!test){ seen = new Set(JSON.parse(store.get('dustSeen') || '[]')); dirty = new Set(JSON.parse(store.get('dustDirty') || '[]')); } } catch(e){}
  const first = test || FIRST_VISIT;
  // старые гости, у которых прогресса ещё нет: первые секунды просто запоминаем всё как увиденное
  const baselineUntil = !first && !store.get('dustSeen') ? performance.now() + 9000 : 0;
  let saveT = null;
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => {
    store.set('dustSeen', JSON.stringify([...seen].slice(-2500))); store.set('dustDirty', JSON.stringify([...dirty].slice(-600))); }, 400); };
  const keyOf = el => { let sec = (el.closest('section[id]') || {}).id || '';
    if (sec === 'shinri') sec = 'now';                       // раньше Shinri был внутри «Сейчас»: у старых гостей карточки запомнены так
    const t = (el.querySelector('h3,b,strong') || el).textContent || '';
    return sec + ':' + t.replace(/[\d.,:;%×\/·+\-—–()]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 70).toLowerCase(); };

  let dusty = [], swept = +store.get('dustSwept') || 0, hinted = false;
  const hint = document.createElement('div'); hint.id = 'dusthint'; hint.className = 'gone'; document.body.appendChild(hint);
  const showHint = txt => { if (hinted) return; hinted = true; hint.textContent = txt; hint.classList.remove('gone'); setTimeout(() => hint.classList.add('gone'), 7000); };

  function dustOn(el){
    if (el.querySelector(':scope > .dustl')) return;
    if (getComputedStyle(el).position === 'static') el.classList.add('dpos');
    const l = document.createElement('i'); l.className = 'dustl'; l.setAttribute('aria-hidden', 'true');
    l.style.setProperty('--fx', (Math.random() * 100).toFixed(0) + '%'); l.style.setProperty('--fd', (5 + Math.random() * 5).toFixed(1) + 's');
    l.style.setProperty('--dl', (-Math.random() * 6).toFixed(1) + 's'); l.innerHTML = '<i class="fog"></i>';
    el.appendChild(l); el.classList.add('dcard'); el.dataset.dk = keyOf(el); dusty.push(el); if (sleepIO) sleepIO.observe(l);
  }
  // найти карточки, решить, какие пылить
  function scan(){
    const now = performance.now(); let added = 0;
    document.querySelectorAll(CARDS).forEach(el => {
      if (el.dataset.dscan || el.offsetWidth < 40 || el.offsetHeight < 24 || el.closest(LIVE)) return;
      el.dataset.dscan = 1;
      const k = keyOf(el); if (k.length < 4) return;
      if (dirty.has(k)){ dustOn(el); added++; return; }                       // не дочистил в прошлый раз
      if (seen.has(k)) return;
      if (now < baselineUntil){ seen.add(k); return; }
      // первый заход — половина; потом — всё новое
      if (first && Math.random() >= .5){ seen.add(k); return; }
      dirty.add(k); dustOn(el); added++;
    });
    if (added){ save(); showHint(first ? (matchMedia('(pointer:fine)').matches ? 'Тут пыльно… листай вниз или смахни курсором' : 'Тут пыльно… листай вниз')
                                       : 'Пока тебя не было, тут появилось новое — оно в пыли'); }
    else save();
  }
  function clean(el, byHand, delay){
    dusty = dusty.filter(x => x !== el);
    const k = el.dataset.dk || keyOf(el); dirty.delete(k); seen.add(k); save();
    const l = el.querySelector(':scope > .dustl'); if (!l || l.classList.contains('off')) return;
    setTimeout(() => {
      l.classList.add('off'); el.classList.remove('dcard');
      const r = el.getBoundingClientRect(), n = Math.min(16, 6 + Math.round(r.width * r.height / 9000));
      for (let i = 0; i < n; i++){ const p = document.createElement('b'); p.className = 'dspk';
        p.style.left = (Math.random() * 100) + '%'; p.style.top = (Math.random() * 100) + '%';
        p.style.setProperty('--tx', ((Math.random() - .5) * 90 + (byHand ? byHand.vx * 6 : 0)).toFixed(0) + 'px');
        p.style.setProperty('--ty', (-20 - Math.random() * 60 + (byHand ? byHand.vy * 4 : 0)).toFixed(0) + 'px');
        p.style.animationDelay = (Math.random() * .25).toFixed(2) + 's'; l.appendChild(p); }
      setTimeout(() => { if (sleepIO) sleepIO.unobserve(l); l.remove(); el.classList.remove('dpos'); }, 1700);
    }, delay || 0);
    if (byHand){ store.set('dustSwept', ++swept); if (swept >= 8) secret('dust'); }
  }
  // листаешь — карточки, поднявшиеся выше 65% экрана, очищаются по очереди (только когда гость сам листает)
  let q = false, lastY = scrollY, moved = 0;
  const onScroll = () => { q = false; moved += Math.abs(scrollY - lastY); lastY = scrollY; if (moved < 30) return;
    const line = innerHeight * .65; let i = 0;
    dusty.slice().forEach(el => { if (!el.isConnected){ dusty = dusty.filter(x => x !== el); return; }
      const r = el.getBoundingClientRect(); if (r.top < line && r.bottom > -200) clean(el, null, (i++) * 90); });
    if (dusty.length === 0) hint.classList.add('gone'); };
  addEventListener('scroll', () => { if (!q){ q = true; requestAnimationFrame(onScroll); } }, { passive: true });
  let lx = null, ly = null;
  addEventListener('pointermove', e => {
    if (lx !== null){ const vx = e.clientX - lx, vy = e.clientY - ly;
      if (Math.hypot(vx, vy) > 9){ const c = e.target.closest && e.target.closest('.dcard'); if (c) clean(c, { vx: Math.max(-6, Math.min(6, vx / 4)), vy: Math.max(-6, Math.min(6, vy / 4)) }); } }
    lx = e.clientX; ly = e.clientY; }, { passive: true });
  // карточки приходят с сервера и перерисовываются — смотрим, что появилось
  setTimeout(() => { scan(); setInterval(scan, 3000); }, 2200);
})();

/* ===== пасхалки с гифками: Окабе (набрать «El Psy Kongroo»), Сейбер в самом низу, Странник по низу экрана, подглядывание за выделением ===== */
(() => {
  const mk = (id, html) => { const el = document.createElement('div'); el.id = id; el.setAttribute('aria-hidden', 'true'); el.innerHTML = html; document.body.appendChild(el); return el; };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Окабе: звонок с телефона и измеритель расхождения ---
  const ok = mk('okabe', '<div class="dm"></div><img src="" alt=""><q></q>');
  const okLines = ["Это я. Да… Организация уже вышла на меня.", "Всё идёт по воле Врат Штейна.", "El Psy Kongroo."];
  let okBusy = false;
  function okabe(){
    if (okBusy) return; okBusy = true; secret('okabe');
    const img = ok.querySelector('img'); if (!img.getAttribute('src')) img.src = 'art/egg/okabe.webp';
    const dm = ok.querySelector('.dm'), q = ok.querySelector('q'), target = '1.048596';
    ok.classList.add('on');
    let n = 0; const roll = setInterval(() => { n++;
      dm.innerHTML = [...target].map((c, i) => `<b>${c === '.' ? '.' : n > 10 + i * 3 ? c : Math.floor(Math.random() * 10)}</b>`).join('');
      if (n > 10 + target.length * 3) clearInterval(roll); }, 55);
    okLines.forEach((l, i) => setTimeout(() => { q.textContent = l; q.classList.remove('in'); void q.offsetWidth; q.classList.add('in'); }, 700 + i * 2300));
    setTimeout(() => { ok.classList.remove('on'); clearInterval(roll); setTimeout(() => okBusy = false, 700); }, 700 + okLines.length * 2300 + 600);
  }
  const RUL = "йцукенгшщзхъфывапролджэячсмитьбю", ENL = "qwertyuiop[]asdfghjkl;'zxcvbnm,.";
  let kb = "";
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
    let k = e.key.toLowerCase(); const i = RUL.indexOf(k); const en = i >= 0 ? ENL[i] : k;
    if (k === ' ') return;
    kb = (kb + en).slice(-14);
    if (/elpsykongroo$/.test(kb)){ kb = ""; okabe(); }
  });
  // русскими словами: отдельный хвост
  let kr = ""; addEventListener('keydown', e => { if (e.key.length !== 1 || e.key === ' ') return; kr = (kr + e.key.toLowerCase()).slice(-14); if (/эльпсиконгру$/.test(kr)){ kr = ""; okabe(); } });

  // --- Сейбер: выглядывает снизу, когда долистали до самого низа ---
  const sb = mk('saber', '<img src="" alt="">'); sb.removeAttribute('aria-hidden');
  let sbT = null, sbShown = 0;
  addEventListener('scroll', () => {
    if (scrollY + innerHeight < document.documentElement.scrollHeight - 8 || sb.classList.contains('on') || Date.now() - sbShown < 25000) return;
    if (Math.random() > .6) { sbShown = Date.now() - 15000; return; }      // не каждый раз — «не моргай»
    const img = sb.querySelector('img'); if (!img.getAttribute('src')) img.src = 'art/egg/saber.gif';
    sbShown = Date.now(); sb.style.right = (8 + Math.random() * 40) + 'vw'; sb.classList.add('on');
    clearTimeout(sbT); sbT = setTimeout(() => sb.classList.remove('on'), 2600);
  }, { passive: true });
  sb.addEventListener('click', () => { if (!sb.classList.contains('on')) return; clearTimeout(sbT); sb.classList.add('got'); secret('saber');
    setTimeout(() => sb.classList.remove('on', 'got'), 1800); });

  // --- Странник: раз за заход, через 1–2 минуты, проходит по низу экрана ---
  const wd = mk('wander', '<img src="" alt=""><q></q>'); wd.removeAttribute('aria-hidden');
  function walk(){
    if (document.hidden || document.body.classList.contains('p3on')) return setTimeout(walk, 20000);
    const img = wd.querySelector('img'); if (!img.getAttribute('src')) img.src = 'art/egg/wanderer.gif';
    const ltr = Math.random() < .5; wd.classList.toggle('ltr', ltr); wd.classList.remove('stop', 'run');
    void wd.offsetWidth; wd.classList.add('on');
    setTimeout(() => wd.classList.remove('on'), 16500);
  }
  if (!still) setTimeout(walk, 60000 + Math.random() * 60000);
  wd.addEventListener('click', () => { if (!wd.classList.contains('on') || wd.classList.contains('stop')) return;
    const x = wd.getBoundingClientRect().left; wd.style.setProperty('--x', x + 'px'); wd.classList.add('stop');
    wd.querySelector('q').textContent = 'Ты… меня видишь?!'; secret('wander');
    setTimeout(() => { wd.classList.remove('stop'); wd.classList.add('run'); }, 1600);
    setTimeout(() => wd.classList.remove('on', 'run'), 2600); });

  // --- выделил текст — из-за края выглядывает и подсматривает ---
  const pk = mk('peekr', '<img src="" alt=""><q>Копируешь? 👀</q>');
  let pkT = null, pkLast = 0;
  document.addEventListener('selectionchange', () => {
    const t = String(getSelection() || '').trim(); if (t.length < 12 || Date.now() - pkLast < 30000) return;
    pkLast = Date.now(); const img = pk.querySelector('img'); if (!img.getAttribute('src')) img.src = 'art/egg/peek.gif';
    pk.classList.add('on'); secret('copy'); clearTimeout(pkT); pkT = setTimeout(() => pk.classList.remove('on'), 3200);
  });
})();

/* ===== «Домашние»: жертва нажала «это я?» (или навела на свой ник) — резкая склейка: экран чёрный, сразу идёт видео,
   ник уезжает в угол и остаётся на виду. Своя ссылка (?k=…) — видео по наведению на ник. Пропустить — кнопкой или Esc. */
(() => {
  const box = $('shinriBox'); if (!box) return;
  const sc = document.createElement('div'); sc.id = 'kscene'; sc.setAttribute('role', 'dialog'); sc.setAttribute('aria-label', 'Сцена');
  sc.innerHTML = `<video playsinline preload="none" poster="art/kill.jpg"><source src="art/kill.webm" type='video/webm; codecs="av01.0.08M.08"'><source src="art/kill.mp4" type="video/mp4"></video>
    <div class="kbars"><i></i><i></i></div><div class="knick"><b></b><small></small></div>
    <button class="kskip" type="button">Пропустить ›</button><button class="ksnd" type="button" hidden>🔊 Со звуком</button>`;
  document.body.appendChild(sc);
  const v = sc.querySelector('video'), nick = sc.querySelector('.knick'), skip = sc.querySelector('.kskip'), snd = sc.querySelector('.ksnd');
  let t = null, open = false, kicked = false, rest = '';
  // заранее подгружаем: навёл на карточку — только начало, навёл на «это я?» — по-настоящему (чтобы после нажатия пошло без паузы)
  function warm(full){
    if (open) return;
    if (full) v.preload = 'auto'; else if (v.preload === 'none') v.preload = 'metadata';
    if (!kicked && v.readyState === 0){ kicked = true; v.load(); }
  }
  function play(card){
    if (open) return; open = true; secret('victim'); clearTimeout(t); HomieTune.stop();
    const r = (card.querySelector('b') || card).getBoundingClientRect(), n = +card.dataset.kn || 1;
    nick.querySelector('b').textContent = card.dataset.knick;
    nick.querySelector('small').textContent = `убит SevereClaw · ×${n} ${n%10===1 && n%100!==11 ? 'раз' : [2,3,4].includes(n%10) && ![12,13,14].includes(n%100) ? 'раза' : 'раз'}`;
    // ник стартует ровно с карточки, потом уезжает в левый нижний угол
    nick.style.setProperty('--x0', r.left + 'px'); nick.style.setProperty('--y0', r.top + 'px'); nick.style.setProperty('--w0', r.width + 'px');
    // видео — сразу, прямо в нажатии: так браузер разрешает звук; не разрешил — без звука и кнопка «Со звуком»
    v.preload = 'auto'; v.currentTime = 0; v.muted = false; snd.hidden = true;
    const p = v.play(); if (p) p.catch(() => { if (!open) return; v.muted = true; snd.hidden = false; v.play().catch(() => {}); });
    sc.classList.remove('out', 'fly'); sc.classList.add('on'); document.body.classList.add('kgone');
    requestAnimationFrame(() => requestAnimationFrame(() => { if (open) sc.classList.add('fly'); }));
  }
  function close(){
    if (!open) return; open = false; v.pause();
    rest = nick.querySelector('b').textContent;     // курсор остался на нике — не запускать снова, пока не уведёт
    sc.classList.remove('fly'); sc.classList.add('out'); document.body.classList.remove('kgone');
    setTimeout(() => { if (!open) sc.classList.remove('on', 'out'); }, 900);
  }
  skip.onclick = close; v.addEventListener('ended', () => setTimeout(close, 400));
  snd.onclick = () => { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); snd.hidden = true; };
  addEventListener('keydown', e => { if (e.key === 'Escape' && open) close(); });

  // кнопка «это я?» — запоминаем ник и сразу запускаем; «это ты» — снять отметку
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-me]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const c = b.closest('[data-knick]'), who = { id: c.dataset.kid, nick: c.dataset.knick };
    if (isMyVictim(who)){ store.del('myShinri'); toast('Ладно, это не ты.'); }
    else { store.set('myShinri', JSON.stringify({ id: who.id || '', nick: who.nick })); play(c); }
    box.dataset.h = ''; renderShinri();
  }, true);
  box.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-me]')){ e.preventDefault(); e.target.click(); } });
  box.addEventListener('pointerover', e => { const c = e.target.closest('[data-knick]'); if (c) warm(!!e.target.closest('[data-me]')); });
  box.addEventListener('focusin', e => { if (e.target.matches('[data-me]')) warm(true); });
  box.addEventListener('pointerdown', e => { if (e.target.closest('[data-me]')) warm(true); });

  // свой ник: мышь — подержать на нём курсор; телефон — нажать на свою карточку
  document.addEventListener('pointerover', e => { if (rest && !(e.target.closest && e.target.closest('.mine'))) rest = ''; });
  box.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return;
    const c = e.target.closest('.mine'); if (!c || e.target.closest('[data-me]') || c.dataset.knick === rest) return;
    clearTimeout(t); t = setTimeout(() => { if (c.matches(':hover')) play(c); }, 650); });
  box.addEventListener('pointerout', e => { const c = e.target.closest('.mine'); if (c && !c.contains(e.relatedTarget)) clearTimeout(t); });
  box.addEventListener('click', e => { const c = e.target.closest('.mine'); if (!c || e.target.closest('[data-me]') || matchMedia('(hover:hover)').matches) return;
    e.preventDefault(); play(c); });
  addEventListener('load', () => setTimeout(() => { if (myVictim()) warm(true); }, 3000));
})();

/* ===== «Суд над секретом»: гость застрял — сайт медленно превращается в зал суда (3D: камера летает между выступающими,
   буквы утверждений слетаются в воздухе). В утверждении есть [жёлтое] слабое место — стреляй правдой куда хочешь:
   пуля летит медленно, промах (не по жёлтому) — минус жизнь, всего их 3. F (или ▶▶ на телефоне) — ускорить, со звуком перемотки.
   Попал — правда появляется и остаётся в «Секретах». Застрял = уже видел «Секреты» и ~1.5 минуты активно не находит новых. ?trial — сразу. */
(() => {
  const test = /[?&]trial\b/.test(location.search);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FILL = ["Секреты — это выдумка.", "Здесь всё и так на виду.", "Никто ничего не прятал.", "Подсказки только путают.", "Искать дальше бессмысленно.", "Ты уже всё нашёл.", "Тут нечего искать.", "Это обычный сайт."];
  const FLOOR = 300, P = 900, LIFE = 5.4, GAP = 4.7, MAXN = 12, BUL = 1.15, FF = 3, SLOW = .35, NLIFE = 2.8, QB = .3;
  // круг трибун: центр зала, радиус, полуразмер коробки зала
  const RC = -600, RR = 720, ROOM = 2600;
  // [файл, ширина, высота картинки, высота спрайта в мире — чтобы головы были одного размера]
  const SPK = [['nagito', 520, 860, 620], ['k5', 359, 1100, 1500], ['k3', 257, 578, 940], ['shiki', 294, 1100, 1478], ['k7', 504, 1100, 1500], ['k4', 458, 1100, 1350], ['k6', 357, 1100, 1500]]
    .map(([n, iw, ih, h], i, a) => { const th = i * 2 * Math.PI / a.length;
      return { img: `art/court/${n}.webp`, w: Math.round(h * iw / ih), th, x: RR * Math.sin(th), z: RC - RR * Math.cos(th) }; });
  const NOISE = ['Нет!', 'Неправда!', 'Чушь!', 'Враньё!', 'Не слушай!', 'Это ложь!', 'Хватит!', 'Да кто поверит?!', 'Бред!', 'Тишина!'];
  const box = document.createElement('div'); box.id = 'trial';
  box.innerHTML = `<div class="tr-dim"></div><div class="tr-stage"><div class="tr-world">
      ${'<div class="tr-room tr-sc"></div>'.repeat(8)}${'<div class="tr-wall tr-sc"></div>'.repeat(8)}<div class="tr-floor tr-sc"></div>
      ${SPK.map((k, i) => `<div class="tr-spk tr-sc" data-i="${i}" style="width:${k.w}px;background-image:url(${k.img})"></div><div class="tr-pod tr-sc"></div>`).join('')}
    </div></div><div class="tr-stage tr-top"><div class="tr-world tr-words"></div></div><div class="tr-scan"></div><div class="tr-flash"></div>
    <div class="tr-hud"><div class="tr-tag"><b>СУД</b><span>над секретом</span></div>
      <div class="tr-lives" role="img" aria-label="Жизни: 3 из 3"><small>ЖИЗНИ</small><i></i><i></i><i></i></div>
      <button class="tr-x" type="button" aria-label="Выйти из суда" title="Выйти (Esc)">×</button>
      <div class="tr-focus" role="img" aria-label="Фокус"><small>ФОКУС</small><i><b></b></i></div>
      <div class="tr-help"><kbd>ЛКМ</kbd> пуля в <b>жёлтое</b> · <kbd>ПКМ</kbd> сбить <em>шум</em> · <kbd>F</kbd> быстрее · <kbd>Пробел</kbd> фокус · <kbd>Esc</kbd> выйти</div>
      <button class="tr-ffb" type="button" aria-label="Ускорить (держать)">▶▶</button><button class="tr-fcb" type="button" aria-label="Фокус — замедлить (держать)">◎</button><div class="tr-ff">▶▶ ×${FF}</div><div class="tr-ff tr-sl">◎ ФОКУС</div>
      <div class="tr-barrel" role="radiogroup" aria-label="Пули правды"><small>ПУЛИ ПРАВДЫ <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> / колёсико</small><div class="slots"></div></div></div>
    <div class="tr-ret"></div>
    <div class="tr-final" role="dialog" aria-label="Финальный удар"><small>ФИНАЛЬНЫЙ УДАР</small><p class="lie"></p><em>Собери правду — нажимай куски по порядку</em><div class="fw"></div><div class="fl"></div><i class="ft"><b></b></i></div>
    <div class="tr-truth" role="dialog" aria-label="Правда"><div class="tr-rank"><b></b><small></small></div><small>ПРАВДА</small><b></b><p></p><button type="button">Понял</button></div>`;
  document.body.appendChild(box);
  const q = c => box.querySelector(c), world = q('.tr-world'), words = q('.tr-words'), truth = q('.tr-truth'), ret = q('.tr-ret'), lifeEl = q('.tr-lives');
  const spkEl = [...box.querySelectorAll('.tr-spk')], podEl = [...box.querySelectorAll('.tr-pod')];
  const floor = q('.tr-floor'), fin = q('.tr-final'), fbar = q('.tr-focus');
  // зал — замкнутая коробка вокруг круга трибун: камера крутится на 360°, и пустоты за краем нет нигде.
  // Каждая стена — 4 полосы: огромную плоскость, которая уходит за камеру, браузер иногда не рисует целиком.
  const SEG = 4, SW = 2 * ROOM / SEG;
  const wall = (els, side, img) => els.forEach((w, n) => {
    const k = n >> 2 ? 1 : 0, j = n % SEG, off = -ROOM + SW * (j + .5);   // k — какая из двух стен, off — центр полосы вдоль стены
    const [x, z, ry] = side === 'z' ? [k ? -off : off, RC + (k ? ROOM : -ROOM), k ? 180 : 0] : [k ? ROOM : -ROOM, RC + (k ? off : -off), k ? -90 : 90];
    w.style.width = SW + 2 + 'px';   // +2 — без щелей на стыках
    w.style.backgroundPosition = img ? `${-(SW * j) - (7200 - 2 * ROOM) / 2}px 0` : `${-(SW * j)}px 0`;
    w.style.transform = `translate3d(${x}px,-420px,${z}px) rotateY(${ry}deg) translate(-50%,-50%)`;
  });
  wall([...box.querySelectorAll('.tr-room')], 'z', true); wall([...box.querySelectorAll('.tr-wall')], 'x', false);
  floor.style.transform = `translate3d(0px,${FLOOR}px,${RC}px) rotateX(90deg) translate(-50%,-50%)`;

  // ----- кто застрял -----
  let armed = test || store.get('secArm') === '1', stuck = 0, lastAct = Date.now();
  const sec = document.getElementById('secrets');
  if (sec && !armed) new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)){ armed = true; store.set('secArm', '1'); io.disconnect(); } }, { threshold: .3 }).observe(sec);
  ['pointermove', 'keydown', 'scroll', 'pointerdown'].forEach(k => addEventListener(k, () => lastAct = Date.now(), { passive: true }));
  addEventListener('secret', () => { stuck = 0; });
  const busy = () => document.hidden || document.querySelector('#kscene.on,#j15,#vidm.on,#askm.on,.vegg.on,#okabe.on,#p3bg.on,#zzz.on,.fxw')
    || /\b(kgone|nagi|p3on)\b/.test(document.body.className);
  function pick(){
    const got = secGot(), tr = truthGot();
    const open = SECRETS.map(x => x[0]).filter(id => !got[id] && TRIAL[id]);
    const fresh = open.filter(id => !tr[id]), pool = fresh.length ? fresh : open;
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }

  // ----- звук перемотки плёнки (пока зажата F) -----
  const Tape = (() => { let ac = null, nodes = null;
    function on(){
      if (!P5.isOn() || nodes) return;
      try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      const t = ac.currentTime, b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (.6 + .4 * Math.sin(i / 37));
      const n = ac.createBufferSource(); n.buffer = b; n.loop = true;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 2.2;
      const lfo = ac.createOscillator(); lfo.frequency.value = 13; const lg = ac.createGain(); lg.gain.value = 1100; lfo.connect(lg); lg.connect(bp.frequency);
      const w = ac.createOscillator(); w.type = 'sawtooth'; w.frequency.setValueAtTime(260, t); w.frequency.exponentialRampToValueAtTime(610, t + .35);
      const v = ac.createOscillator(); v.frequency.value = 27; const vg = ac.createGain(); vg.gain.value = 30; v.connect(vg); vg.connect(w.frequency);
      const wl = ac.createBiquadFilter(); wl.type = 'lowpass'; wl.frequency.value = 1500; const wg = ac.createGain(); wg.gain.value = .22;
      const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.085, t + .1);
      n.connect(bp); bp.connect(g); w.connect(wl); wl.connect(wg); wg.connect(g); g.connect(ac.destination);
      const src = [n, lfo, w, v]; src.forEach(o => o.start(t)); nodes = { g, src };
    }
    function off(){
      if (!nodes) return; const { g, src } = nodes; nodes = null; const t = ac.currentTime;
      g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(.0001, g.gain.value), t); g.gain.exponentialRampToValueAtTime(.0001, t + .14);
      setTimeout(() => src.forEach(o => { try { o.stop(); } catch(e){} }), 220);
    }
    return { on, off };
  })();

  // ----- камера -----
  const lerp = (a, b, k) => a + (b - a) * k, clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const eo = k => 1 - Math.pow(1 - k, 3), rnd = (a, b) => a + Math.random() * (b - a);
  const look = (x, y, z, L, roll) => { const dx = L[0] - x, dy = L[1] - y, dz = L[2] - z;
    return { x, y, z, yaw: Math.atan2(dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)), roll: roll || 0 }; };
  const mix = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), yaw: lerp(A.yaw, B.yaw, k), pitch: lerp(A.pitch, B.pitch, k), roll: lerp(A.roll, B.roll, k) });
  const TAU = 2 * Math.PI, near = (a, ref) => a + Math.round((ref - a) / TAU) * TAU;   // ближайший к ref тот же угол — камера не крутится лишний круг
  // перелёт по дуге вокруг центра зала, а не напрямик через него
  const arc = (A, B, k) => { const m = mix(A, B, k), a1 = Math.atan2(A.x, A.z - RC), a2 = near(Math.atan2(B.x, B.z - RC), a1);
    const r = lerp(Math.hypot(A.x, A.z - RC), Math.hypot(B.x, B.z - RC), k), a = lerp(a1, a2, k); m.x = r * Math.sin(a); m.z = RC + r * Math.cos(a); return m; };
  const startCam = () => look(0, -300, RC + 1900, [0, -120, RC]);
  let cam = startCam(), shot = null, shake = 0;
  function aim(A, B, swoop, dur){ const from = Object.assign({}, cam);
    A = Object.assign({}, A, { yaw: near(A.yaw, from.yaw) }); B = Object.assign({}, B, { yaw: near(B.yaw, A.yaw) });
    shot = { from, A, B, t0: camT, swoop, dur }; }
  // кадр на говорящего: камера из-за центра круга, с противоположной стороны, смотрит на его трибуну
  function shotFor(i){
    const S = SPK[i], u = [Math.sin(S.th), -Math.cos(S.th)], r = [Math.cos(S.th), Math.sin(S.th)];
    const k = still ? .3 : 1, side = Math.random() < .5 ? -1 : 1, L = [S.x - u[0] * 30, -150, S.z - u[1] * 30];
    const d = rnd(60, 220), lat = side * rnd(40, 150) * k, push = rnd(120, 200) * k;
    const A = look(-u[0] * d + r[0] * lat, rnd(-260, -80), RC - u[1] * d + r[1] * lat, L, rnd(-.07, .07) * k);
    const B = look(A.x + u[0] * push - r[0] * lat * .2, A.y + rnd(-30, 30), A.z + u[1] * push - r[1] * lat * .2, L, A.roll + rnd(-.05, .05) * k);
    return [A, B];
  }
  function camUpdate(){
    if (shot){ const lt = camT - shot.t0;
      cam = lt < shot.swoop ? arc(shot.from, shot.A, eo(lt / shot.swoop)) : mix(shot.A, shot.B, clamp((lt - shot.swoop) / Math.max(.01, shot.dur - shot.swoop))); }
    let { x, y, z, yaw, pitch, roll } = cam;
    if (shake > 0){ x += rnd(-1, 1) * 24 * shake; y += rnd(-1, 1) * 18 * shake; roll += rnd(-1, 1) * .04 * shake; }
    words.style.transform = world.style.transform = `translateZ(${P}px) rotateZ(${roll}rad) rotateX(${-pitch}rad) rotateY(${yaw}rad) translate3d(${-x}px,${-y}px,${-z}px)`;
    const face = `rotateY(${-yaw}rad)`;
    const pk = 1 - 90 / RR;   // трибуна чуть ближе к центру, перед персонажем
    SPK.forEach((S, i) => {
      // кто оказался вплотную к камере на перелёте — растворяется, а не закрывает пол-экрана
      const o = clamp((Math.hypot(S.x - x, S.z - z) - 430) / 260).toFixed(2);
      const lit = box.classList.contains('lit'), key = lit + o;
      if (spkEl[i]._o !== key){ spkEl[i]._o = key; spkEl[i].style.opacity = podEl[i].style.opacity = lit ? o : ''; }
      spkEl[i].style.transform = `translate3d(${S.x}px,${FLOOR}px,${S.z}px) ${face} translate(-50%,-100%)`;
      podEl[i].style.transform = `translate3d(${S.x * pk}px,${FLOOR}px,${RC + (S.z - RC) * pk}px) ${face} translate(-50%,-100%)`;
    });
    return face;
  }

  // ----- утверждения -----
  // барабан: верная пуля и две чужие правды
  let barrel = [], sel = 0, wrongB = 0;
  const slots = q('.tr-barrel .slots');
  function loadBarrel(){
    const others = Object.keys(TRIAL).filter(k => k !== cur && k !== 'flawless').sort(() => Math.random() - .5).slice(0, 2);
    barrel = [cur, ...others].sort(() => Math.random() - .5); sel = 0;
    slots.innerHTML = barrel.map((k, i) => `<button type="button" role="radio" data-b="${i}"><i>${i + 1}</i>${esc(TRIAL[k][2])}</button>`).join('');
    pickB(0);
  }
  function pickB(i){ sel = (i + barrel.length) % barrel.length;
    slots.querySelectorAll('button').forEach((b, j) => { b.classList.toggle('on', j === sel); b.setAttribute('aria-checked', j === sel); });
    if (state === 'play') P5.play('hover'); }
  let slowMoUntil = 0, lines = [], simT = 0, camT = 0, nextAt = 0, made = 0, weakAt = 1, cur = null, state = 'off', lives = 3, bullet = null, raf = 0, last = 0, ffKey = false, ffBtn = false, endT = null;
  let litT = 0, qbs = [], noiseAt = 0, hush = 0, focus = 1, fKey = false, fBtn = false, lastSpk = -1, dirSpk = 1, F = null;
  // noise: фиолетовый выкрик пролетает поперёк кадра; over — утверждение, которое он закрывает
  function mkLine(text, weak, C, noise, over){
    const el = document.createElement('div'); el.className = 'tr-l' + (weak ? ' weak' : '') + (noise ? ' noise' : '');
    let html = '';
    for (const part of text.split(/(\[.+?\])/)){ if (!part) continue;
      const w = /^\[.*\]$/.test(part), str = w ? part.slice(1, -1) : part;
      if (w) html += '<span class="tr-w">';
      for (const ch of str) html += ch === ' ' ? ' ' : `<i>${esc(ch)}</i>`;
      if (w) html += '</span>'; }
    el.innerHTML = html; words.appendChild(el);   // свой слой с той же камерой — текст всегда поверх зала
    // висит перед камерой (её конечной точкой кадра) — всегда целиком на экране; дальше/ближе — по ширине текста
    const side = Math.random() < .5 ? -1 : 1, W = innerWidth, H = innerHeight;
    const D = Math.max(700, Math.min(3400, Math.max(P * el.offsetWidth / (.68 * W), P * el.offsetHeight / (.42 * H))));
    const f = [Math.sin(C.yaw), 0, -Math.cos(C.yaw)], r = [Math.cos(C.yaw), 0, Math.sin(C.yaw)];
    const hw = D * W / (2 * P), hh = D * H / (2 * P), yc = C.y + Math.tan(C.pitch) * D + hh * rnd(-.42, -.12);
    const at = (lat, d) => [C.x + f[0] * d + r[0] * lat, yc, C.z + f[2] * d + r[2] * lat];
    const drift = hw * .12 * (still ? .3 : 1);
    let P0 = at(-side * drift, D), P1 = at(side * drift, D * .93);
    if (noise){
      if (over){   // поперёк жёлтого: чуть ближе к камере, в той же точке, где утверждение будет в середине пролёта
        const k = clamp((simT - over.t0 + NLIFE / 2) / LIFE), c = [0, 1, 2].map(j => lerp(over.P0[j], over.P1[j], k));
        const dd = Math.max(500, Math.hypot(c[0] - C.x, c[2] - C.z) - 160), hw2 = dd * W / (2 * P) + el.offsetWidth * dd / P;
        const b = [c[0] - f[0] * 160, c[1] + rnd(-25, 25), c[2] - f[2] * 160];
        P0 = [b[0] - r[0] * hw2 * side, b[1], b[2] - r[2] * hw2 * side]; P1 = [b[0] + r[0] * hw2 * side, b[1] + rnd(-40, 40), b[2] + r[2] * hw2 * side];
      } else { const d = rnd(900, 1500), w2 = d * W / (2 * P) + el.offsetWidth * d / (2 * P), y2 = C.y + Math.tan(C.pitch) * d + d * H / (2 * P) * rnd(-.5, .3);
        P0 = [C.x + f[0] * d - r[0] * w2 * side, y2, C.z + f[2] * d - r[2] * w2 * side]; P1 = [C.x + f[0] * d + r[0] * w2 * side, y2 + rnd(-60, 60), C.z + f[2] * d + r[2] * w2 * side]; }
    }
    const L = { el, t0: simT, weak, noise, life: noise ? NLIFE : LIFE, P0, P1, tilt: noise ? rnd(-12, 12) : rnd(-6, 6), letters: [...el.querySelectorAll('i')].map((e, k) => ({ e, k,
      dx: rnd(-700, 700), dy: rnd(-420, 420), dz: rnd(450, 1100), r: rnd(-200, 200), ox: rnd(-500, 500), oy: rnd(-300, 300), oz: rnd(-900, -300), st: -1, w: !!e.closest('.tr-w') })) };
    lines.push(L); return L;
  }
  // шум несётся быстро у краёв и зависает посередине — как раз над жёлтым
  const sweep = k => .5 + 4 * Math.pow(k - .5, 3);
  const posAt = L => { const k = L.noise ? sweep(clamp((simT - L.t0) / L.life)) : clamp((simT - L.t0) / L.life); return [0, 1, 2].map(j => lerp(L.P0[j], L.P1[j], k)); };
  function lineUpdate(L, face){
    const lt = simT - L.t0, LIFE = L.life, c = posAt(L);
    L.el.style.transform = `translate3d(${c[0]}px,${c[1]}px,${c[2]}px) ${face} rotateZ(${L.tilt}deg) translate(-50%,-50%)`;
    if (L.hit) return;
    const n = L.letters.length;
    for (const c of L.letters){ if (c.dead) continue;
      const pin = still || L.noise ? clamp(lt / (L.noise ? .25 : .4)) : eo(clamp((lt - c.k * Math.min(.035, 1.1 / n)) / .55));
      const pout = still || L.noise ? clamp((lt - LIFE + .4) / .4) : clamp((lt - (LIFE - .7) - (n - c.k) * .006) / .6);
      if (pin >= 1 && pout <= 0){ if (c.st !== 1){ c.st = 1; c.e.style.transform = ''; c.e.style.opacity = ''; } continue; }
      c.st = 0;
      if (pout > 0){ const e = pout * pout;
        c.e.style.transform = still ? '' : `translate3d(${c.ox * e}px,${c.oy * e}px,${c.oz * e}px) rotate(${c.r * e}deg)`; c.e.style.opacity = 1 - pout; }
      else { const e = 1 - pin;
        c.e.style.transform = still ? '' : `translate3d(${c.dx * e}px,${c.dy * e}px,${c.dz * e}px) rotate(${c.r * e}deg)`; c.e.style.opacity = pin; }
    }
  }
  // чаще — к соседу по кругу (камера плавно обходит зал), иногда — рывок через зал
  function nextSpk(){
    if (lastSpk < 0) return lastSpk = Math.floor(Math.random() * SPK.length);
    if (Math.random() < .2) dirSpk = -dirSpk;
    const step = Math.random() < .65 ? 1 : 2 + Math.floor(Math.random() * (SPK.length - 3));
    return lastSpk = (lastSpk + dirSpk * step + SPK.length * 4) % SPK.length;
  }
  function spawn(){
    const isWeak = made % 3 === weakAt, spk = nextSpk();
    const fill = FILL[Math.floor(Math.random() * FILL.length)];
    const [A, B] = shotFor(spk); aim(A, B, made === 0 ? (still ? .8 : 2.6) : (still ? .5 : 1.05), LIFE);
    mkLine(isWeak ? TRIAL[cur][0] : fill, isWeak, B);
    spkEl.forEach((e, i) => e.classList.toggle('talk', i === spk));
    made++; nextAt = simT + GAP;
  }

  function spawnNoise(){
    if (lines.filter(L => L.noise && !L.hit).length >= 2) return;
    const W = lines.find(L => L.weak && !L.hit && simT - L.t0 > .5 && simT - L.t0 < LIFE - NLIFE * .6);
    mkLine(NOISE[Math.floor(Math.random() * NOISE.length)], false, shot ? shot.B : cam, true, W && Math.random() < .7 ? W : null);
  }

  // ----- стрельба -----
  function fire(tx, ty){
    if (state !== 'play' || bullet) return;
    const b = document.createElement('div'); b.className = 'tr-bul'; b.innerHTML = `<i></i><span>${esc(TRIAL[barrel[sel]][2])}</span>`; box.appendChild(b);
    const sx = innerWidth / 2, sy = innerHeight + 30;
    const ang = Math.atan2(ty - sy, tx - sx) * 180 / Math.PI;
    bullet = { el: b, id: barrel[sel], sx, sy, tx, ty, t0: simT, ang, flip: Math.abs(ang) > 90 ? ' scaleY(-1)' : '' };
    P5.play('shot');
  }
  // быстрый выстрел (ПКМ) — только по шуму, жизни не стоит
  function quick(tx, ty){
    if (state !== 'play' || qbs.length >= 3) return;
    const b = document.createElement('div'); b.className = 'tr-qb'; box.appendChild(b);
    const sx = innerWidth / 2 + rnd(-40, 40), sy = innerHeight + 20;
    // захват: если в момент выстрела курсор на шуме — пуля догонит именно его
    qbs.push({ el: b, sx, sy, tx, ty, t0: simT, lock: noiseAt2(tx, ty, 16), ang: Math.atan2(ty - sy, tx - sx) * 180 / Math.PI }); P5.play('toggle');
  }
  // прямоугольник видимых букв строки на экране
  function rectOf(L, pick, minOp){
    const rs = L.letters.filter(c => !c.dead && pick(c) && +getComputedStyle(c.e).opacity > minOp).map(c => c.e.getBoundingClientRect());
    if (!rs.length) return null;
    return { left: Math.min(...rs.map(r => r.left)), right: Math.max(...rs.map(r => r.right)), top: Math.min(...rs.map(r => r.top)), bottom: Math.max(...rs.map(r => r.bottom)) };
  }
  const noiseAt2 = (x, y, pad) => lines.find(L => { if (!L.noise || L.hit) return false; const u = rectOf(L, () => true, .3); return u && inRect(u, x, y, pad); });
  function shatter(L, pick){
    L.letters.forEach(c => { if (!pick(c) || c.dead) return; c.dead = true; c.e.style.transition = 'transform .9s cubic-bezier(.2,.7,.3,1), opacity .9s';
      c.e.style.transform = `translate3d(${rnd(-500, 500)}px,${rnd(-400, 300)}px,${rnd(200, 700)}px) rotate(${rnd(-300, 300)}deg)`; c.e.style.opacity = 0; });
  }
  function qbUpdate(){
    qbs = qbs.filter(B => { const k = clamp((simT - B.t0) / QB);
      B.el.style.transform = `translate(${lerp(B.sx, B.tx, k)}px,${lerp(B.sy, B.ty, k)}px) rotate(${B.ang}deg) scale(${lerp(1.1, .6, k)})`;
      if (k < 1) return true;
      B.el.remove(); const N = noiseAt2(B.tx, B.ty, 18) || (B.lock && !B.lock.hit && lines.includes(B.lock) ? B.lock : null);
      if (N){ N.hit = true; shatter(N, () => true); hush++; pop('tr-boom q', '', B.tx, B.ty, 600); pop('tr-mis hush', 'Тихо!', B.tx, B.ty, 800); P5.play('select'); }
      else pop('tr-spark', '', B.tx, B.ty, 450);
      return false; });
  }
  function bulletUpdate(){
    const B = bullet, k = clamp((simT - B.t0) / BUL), x = lerp(B.sx, B.tx, k), y = lerp(B.sy, B.ty, k);
    B.el.style.transform = `translate(${x}px,${y}px) rotate(${B.ang}deg) scale(${lerp(1.25, .6, k)})${B.flip}`;
    if (k < 1) return;
    B.el.remove(); bullet = null;
    // шум поверх цели глушит пулю правды
    const N = noiseAt2(B.tx, B.ty, 6);
    if (N){ N.hit = true; shatter(N, () => true); miss(B.tx, B.ty, 'Заглушили!'); return; }
    const hitL = lines.find(L => { if (!L.weak || L.hit) return false; const u = rectOf(L, c => c.w, .55); return u && inRect(u, B.tx, B.ty, 24); });
    if (hitL && B.id === cur) win(hitL, B.tx, B.ty);
    else if (hitL){ wrongB++; miss(B.tx, B.ty, 'Не та правда!'); }   // попал в слабое место, но чужой правдой
    else miss(B.tx, B.ty);
  }
  const inRect = (r, x, y, pad) => x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
  function pop(cls, text, x, y, ms){ const el = document.createElement('div'); el.className = cls; if (text) el.textContent = text;
    if (x != null){ el.style.left = x + 'px'; el.style.top = y + 'px'; } box.appendChild(el); setTimeout(() => el.remove(), ms); return el; }
  function setLives(){ lifeEl.querySelectorAll('i').forEach((e, i) => e.classList.toggle('off', i >= lives)); lifeEl.setAttribute('aria-label', `Жизни: ${lives} из 3`); }
  function miss(x, y, why){
    lives--; setLives(); P5.play('miss'); shake = 1;
    pop('tr-spark', '', x, y, 600); pop('tr-mis', lives ? (why || 'Мимо!') : '', x, y, 900);
    box.classList.remove('hurt'); void box.offsetWidth; box.classList.add('hurt');
    if (navigator.vibrate) try { navigator.vibrate([40, 30, 40]); } catch(e){}
    if (!lives){ state = 'lost'; setFF(false); P5.play('lose'); pop('tr-lost', 'Суд проигран', null, null, 2600);
      lines.forEach(L => L.el.classList.add('fade')); endT = setTimeout(end, 2700); }
  }
  function win(L, x, y){
    state = 'won'; setFF(false); L.hit = true;
    pop('tr-boom', '', x, y, 700); shake = .7;
    shatter(L, c => c.w);
    lines.forEach(o => { if (o !== L) o.el.classList.add('fade'); });
    qbs.forEach(B => B.el.remove()); qbs = [];
    // камера — рывком к разбитому утверждению
    const Lp = posAt(L), f = [Math.sin(cam.yaw), -Math.cos(cam.yaw)];
    const A = look(Lp[0] - f[0] * 520, Lp[1] + 40, Lp[2] - f[1] * 520, Lp, rnd(-.08, .08)); aim(A, look(A.x + f[0] * 120, A.y, A.z + f[1] * 120, Lp, A.roll), .45, 3);
    if (navigator.vibrate) try { navigator.vibrate(30); } catch(e){}
    const tr = truthGot(); tr[cur] = Date.now(); store.set('secTruth', JSON.stringify(tr)); renderSecrets();
    const won = { lives, t: simT, L };
    cutIn(x, y);
    endT = setTimeout(() => finalStart(ok => vote(() => reveal(won, ok))), still ? 300 : 1900);
  }

  // ----- попадание: трещина по экрану из точки удара, замедление и врезка «НЕТ, ЭТО НЕ ТАК!» -----
  function cutIn(x, y){
    if (!still) slowMoUntil = performance.now() + 900;
    const W = innerWidth, H = innerHeight, rays = [];
    for (let i = 0; i < 11; i++){ const a = i / 11 * Math.PI * 2 + rnd(-.2, .2); let px = x, py = y, d = `M${x} ${y}`;
      for (let k = 0; k < 4; k++){ const l = rnd(60, 220); px += Math.cos(a + rnd(-.35, .35)) * l; py += Math.sin(a + rnd(-.35, .35)) * l; d += ` L${px.toFixed(0)} ${py.toFixed(0)}`; }
      rays.push(`<path d="${d}"/>`); }
    const rings = [40, 90, 150].map(r => `<circle cx="${x}" cy="${y}" r="${r + rnd(-10, 10)}"/>`).join('');
    const cr = pop('tr-crack', '', null, null, 1700);
    cr.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${rays.join('')}${rings}</svg>`;
    const ava = ($('av') && $('av').src) || '';
    const ci = pop('tr-cut', '', null, null, still ? 900 : 1600);
    ci.innerHTML = `<div class="band"><i class="lines"></i>${ava ? `<img src="${esc(ava)}" alt="">` : ''}<b>НЕТ, ЭТО НЕ ТАК!</b></div>`;
    P5.play('swoosh');
  }

  // ----- голосование: три барабана с портретами крутятся и останавливаются на «ЛОЖЬ» -----
  function vote(after){
    if (still){ after(); return; }
    const el = pop('tr-vote', '', null, null, 4200);
    const faces = SPK.map(k => k.img), N = 14;
    const reel = r => { const seq = []; for (let i = 0; i < N; i++) seq.push(faces[(i * 3 + r * 2) % faces.length]);
      return `<div class="rl"><div class="st" style="--n:${N}">${seq.map(f => `<i style="background-image:url(${f})"></i>`).join('')}<i class="lie">ЛОЖЬ</i></div></div>`; };
    el.innerHTML = `<small>ГОЛОСОВАНИЕ</small><div class="rls">${reel(0)}${reel(1)}${reel(2)}</div><b class="vd">Виновна: ЛОЖЬ</b>`;
    const sts = [...el.querySelectorAll('.st')];
    requestAnimationFrame(() => requestAnimationFrame(() => sts.forEach((st, i) => { st.style.transitionDuration = (1.1 + i * .45) + 's'; st.classList.add('go'); })));
    sts.forEach((st, i) => setTimeout(() => { P5.play('hover'); st.parentNode.classList.add('stop'); }, 1100 + i * 450));
    setTimeout(() => { el.classList.add('done'); P5.play('select'); shake = .4; }, 1100 + 2 * 450 + 250);
    setTimeout(after, 3300);
  }

  // ----- финальный удар: правда рассыпана кусками предложения, собрать их по порядку -----
  // правда для финального удара — короткая фраза, куски через «|» (четвёртое поле TRIAL)
  const truthPieces = id => String(TRIAL[id][3] || 'Правда|всегда|рядом').split('|').map(t => t.trim()).filter(Boolean);
  function finalStart(after){
    const parts = truthPieces(cur), lie = TRIAL[cur][0];
    fin.querySelector('.lie').innerHTML = esc(lie).replace(/\[(.+?)\]/g, '<s>$1</s>');
    fin.querySelector('.fw').innerHTML = parts.map(() => '<span></span>').join(' ');
    const order = parts.map((_, i) => i).sort(() => Math.random() - .5);
    const fl = fin.querySelector('.fl'), rows = Math.ceil(order.length / 2);
    fl.innerHTML = order.map(i => `<button type="button" data-i="${i}" style="--d:${(-Math.random() * 3).toFixed(2)}s">${esc(parts[i])}</button>`).join('');
    // два столбца с дрожанием — куски не налезают друг на друга
    [...fl.children].forEach((b, k) => { b.dataset.x = ((k % 2 ? 72 : 28) + rnd(-8, 8)).toFixed(1); b.dataset.y = (((k >> 1) + .5) / rows * 100 + rnd(-6, 6)).toFixed(1); });
    const dur = still ? 25000 : Math.min(16000, 6000 + 1700 * parts.length);
    F = { parts, pos: 0, t0: performance.now(), dur, after, done: false };
    state = 'final'; fin.className = 'tr-final on'; P5.play('swoosh');
    requestAnimationFrame(() => [...fl.children].forEach(b => { b.style.left = b.dataset.x + '%'; b.style.top = b.dataset.y + '%'; }));
  }
  function finalTry(btn){
    if (!F || F.done || !btn) return;
    if (+btn.dataset.i === F.pos){
      btn.classList.add('used'); const sl = fin.querySelectorAll('.fw span')[F.pos]; sl.textContent = F.parts[F.pos]; sl.classList.add('on');
      F.pos++; P5.play('hover'); if (F.pos >= F.parts.length) finalEnd(true);
    } else {
      F.t0 -= 1200; P5.play('miss');   // не тот кусок — съедает время
      btn.classList.remove('bad'); void btn.offsetWidth; btn.classList.add('bad');
    }
  }
  function finalEnd(ok){
    if (!F || F.done) return; F.done = true;
    fin.classList.add(ok ? 'ok' : 'fail');
    if (!ok) fin.querySelectorAll('.fw span').forEach((sl, i) => { if (!sl.textContent){ sl.textContent = F.parts[i]; sl.classList.add('late'); } });
    P5.play(ok ? 'select' : 'lose'); if (ok){ shake = .5; box.classList.remove('flash'); void box.offsetWidth; box.classList.add('flash'); }
    const after = F.after;
    endT = setTimeout(() => { fin.classList.remove('on'); after(ok); }, ok ? 900 : 1400);
  }
  function reveal(won, ok){
    // ранг: S — без промахов и быстро, A — без промахов, B — одна ошибка, C — на последней жизни; не собрал слово — на ступень ниже
    const order = 'SABC';
    let rank = won.lives === 3 ? (won.t < 22 ? 'S' : 'A') : won.lives === 2 ? 'B' : 'C';
    if (!ok) rank = order[Math.min(3, order.indexOf(rank) + 1)];
    const best = store.get('trialBest'), rec = !best || order.indexOf(rank) < order.indexOf(best);
    if (rec) store.set('trialBest', rank);
    store.set('trialWins', (+store.get('trialWins') || 0) + 1);
    const rk = truth.querySelector('.tr-rank'); rk.className = 'tr-rank r' + rank;
    rk.querySelector('b').textContent = rank;
    rk.querySelector('small').textContent = (ok ? '' : 'удар мимо · ') + (rec ? (best ? 'новый рекорд!' : 'первый суд') : 'рекорд: ' + best);
    const id = cur, s = SECRETS.find(x => x[0] === id);
    won.L.el.classList.add('fade');
    truth.querySelector(':scope > b').textContent = `${s[1]} Секрет «???»`; truth.querySelector(':scope > p').textContent = TRIAL[id][1];
    truth.classList.add('on'); P5.play('select'); state = 'won';
    if (won.lives === 3 && ok) setTimeout(() => secret('flawless'), 700);
    endT = setTimeout(end, 16000);
  }

  // ----- ускорение -----
  function setFF(on){ on = on && state === 'play' && !box.classList.contains('slow'); box.classList.toggle('ff', on); on ? Tape.on() : Tape.off(); }
  const ffSync = () => setFF(ffKey || ffBtn);

  // ----- кадр -----
  function frame(now){
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
    // фокус: пока зажат пробел, время течёт медленнее, а шкала тает; отпустил — копится снова
    const slow = state === 'play' && (fKey || fBtn) && focus > 0;
    if (slow !== box.classList.contains('slow')){ box.classList.toggle('slow', slow); if (slow) P5.play('swoosh'); ffSync(); }
    focus = slow ? Math.max(0, focus - dt / 3.2) : Math.min(1, focus + dt / 10);
    fbar.style.setProperty('--f', focus.toFixed(3)); fbar.classList.toggle('empty', focus < .02);
    const sp = (slow ? SLOW : box.classList.contains('ff') ? FF : 1) * (now < slowMoUntil ? .18 : 1);
    camT += dt * sp; shake = Math.max(0, shake - dt * 2.4);
    if (state === 'final' && F && !F.done){ const k = clamp((now - F.t0) / F.dur); fin.style.setProperty('--t', (1 - k).toFixed(3)); if (k >= 1) finalEnd(false); }
    if (state === 'play'){
      simT += dt * sp;
      if (made > 0 && simT >= noiseAt){ spawnNoise(); noiseAt = simT + rnd(1.3, 2.6); }
      if (made < MAXN && simT >= nextAt) spawn();
      else if (made >= MAXN && simT >= nextAt + LIFE - GAP + .3 && !bullet){ state = 'timeout'; setFF(false); pop('tr-lost late', 'Правда ускользнула…', null, null, 2200); endT = setTimeout(end, 2300); }
      if (bullet) bulletUpdate();
      if (qbs.length) qbUpdate();
    }
    const face = camUpdate();
    lines = lines.filter(L => { if (state === 'play' && simT - L.t0 > L.life + .1){ L.el.remove(); return false; } lineUpdate(L, face); return true; });
  }
  // ----- двери зала: заставка начала и конца суда -----
  const doors = document.createElement('div'); doors.id = 'trdoors'; doors.setAttribute('aria-hidden', 'true');
  doors.innerHTML = '<i class="dl"><u></u></i><i class="dr"><u></u></i><div class="dt"><small></small><b></b><em></em></div>';
  document.body.appendChild(doors);
  const D_RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let doorT = [], closing = false;
  function curtain(kind, top, title, sub, mid, done){
    doorT.forEach(clearTimeout); doorT = [];
    doors.querySelector('small').textContent = top; doors.querySelector('b').textContent = title; doors.querySelector('em').textContent = sub;
    doors.className = 'on ' + kind; void doors.offsetWidth; doors.classList.add('shut'); P5.play('swoosh');
    doorT.push(setTimeout(() => { doors.classList.add('txt'); P5.play('select'); }, 520));
    doorT.push(setTimeout(() => { mid && mid(); }, 1700));
    doorT.push(setTimeout(() => { doors.classList.remove('txt'); doors.classList.add('open'); P5.play('swoosh'); }, 1900));
    doorT.push(setTimeout(() => { doors.className = ''; done && done(); }, 2700));
  }
  function start(want){
    const id = want && TRIAL[want] && !secGot()[want] ? want : pick(); if (!id || state !== 'off' || closing) return;
    if (D_RM){ begin(id); state = 'play'; return; }
    state = 'intro';
    curtain('in', 'Классный суд', 'НАЧИНАЕТСЯ!', 'Все — в зал суда. Найди ложь.', () => begin(id), () => { if (state === 'intro'){ state = 'play'; last = performance.now(); } });
  }
  function begin(id){
    cur = id; stuck = 0; lives = 3; setLives(); wrongB = 0; loadBarrel(); made = 0; simT = camT = 0; nextAt = .7; weakAt = 1 + Math.floor(Math.random() * 2); lines = []; bullet = null;
    qbs = []; noiseAt = 3.5; hush = 0; focus = 1; lastSpk = -1; F = null; fin.className = 'tr-final';
    cam = startCam(); shot = null;
    state = 'intro'; box.classList.add('on'); P5.play('swoosh');
    requestAnimationFrame(() => box.classList.add('court'));
    clearTimeout(litT); litT = setTimeout(() => box.classList.add('lit'), 3600);   // зал проявился — дальше прозрачность спрайтов ведёт камера
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function wipe(){
    clearTimeout(endT); state = 'off'; ffKey = ffBtn = false; setFF(false); Tape.off();
    fKey = fBtn = false; F = null; clearTimeout(litT); box.classList.remove('court', 'lit', 'ff', 'hurt', 'slow', 'flash');
    spkEl.concat(podEl).forEach(e => { e.style.opacity = ''; e._o = null; }); truth.classList.remove('on'); fin.classList.remove('on');
  }
  function clean(){ box.classList.remove('on'); cancelAnimationFrame(raf);
    lines.forEach(L => L.el.remove()); lines = []; if (bullet){ bullet.el.remove(); bullet = null; } qbs.forEach(B => B.el.remove()); qbs = []; }
  function end(){
    if (state === 'off' || closing) return;
    const how = state; clearTimeout(endT);
    if (D_RM){ wipe(); setTimeout(() => { if (state === 'off') clean(); }, 900); return; }
    closing = true; state = 'ending'; setFF(false);
    const sub = how === 'won' ? 'Правда восторжествовала' : how === 'lost' ? 'Приговор: казнь. У-пу-пу…' : how === 'timeout' ? 'Правда ускользнула…' : 'Заседание прервано';
    curtain('out ' + (how === 'won' ? 'good' : how === 'lost' || how === 'timeout' ? 'bad' : ''), 'Классный суд', 'ОКОНЧЕН', sub,
      () => { wipe(); clean(); }, () => { closing = false; });
  }

  // ----- ввод -----
  slots.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) pickB(+b.dataset.b); });
  box.addEventListener('wheel', e => { if (state !== 'play') return; e.preventDefault(); pickB(sel + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
  box.addEventListener('contextmenu', e => e.preventDefault());
  box.addEventListener('pointerdown', e => {
    if (e.target.closest('button,.tr-truth,.tr-barrel,.tr-final')) return;
    if (e.button === 2){ e.preventDefault(); quick(e.clientX, e.clientY); return; }
    if (e.button !== 0) return; e.preventDefault();
    // на телефоне правой кнопки нет: тап по шуму — быстрый выстрел
    if (e.pointerType !== 'mouse' && noiseAt2(e.clientX, e.clientY, 14)){ quick(e.clientX, e.clientY); return; }
    fire(e.clientX, e.clientY);
  });
  fin.addEventListener('click', e => { const b = e.target.closest('.fl button'); if (b && !b.classList.contains('used')) finalTry(b); });
  box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse'){ ret.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; ret.classList.add('on'); } });
  box.addEventListener('pointerleave', () => ret.classList.remove('on'));
  q('.tr-x').onclick = end; truth.querySelector('button').onclick = end;
  const ffb = q('.tr-ffb');
  ffb.addEventListener('pointerdown', e => { e.preventDefault(); ffBtn = true; ffSync(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => ffb.addEventListener(k, () => { ffBtn = false; ffSync(); }));
  const fcb = q('.tr-fcb');
  fcb.addEventListener('pointerdown', e => { e.preventDefault(); fBtn = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => fcb.addEventListener(k, () => { fBtn = false; }));
  addEventListener('keydown', e => {
    if (state === 'off') return;
    if (e.key === 'Escape'){ end(); return; }
    if (e.key === ' ' || e.code === 'Space'){ e.preventDefault(); fKey = true; return; }
    if (state === 'final') return;
    // ускорение — F (по коду клавиши, в любой раскладке). Не Shift: в Firefox Shift + ПКМ всегда открывает меню браузера, сайт его не отменит
    if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey && !ffKey){ ffKey = true; ffSync(); }
    if (state === 'play' && /^[123]$/.test(e.key)) pickB(+e.key - 1);
    if (state === 'play' && /^[qeйу]$/i.test(e.key)) pickB(sel + (/^[eу]$/i.test(e.key) ? 1 : -1));
  });
  addEventListener('keyup', e => { if (e.code === 'KeyF'){ ffKey = false; ffSync(); } if (e.key === ' ' || e.code === 'Space') fKey = false; });
  addEventListener('blur', () => { ffKey = ffBtn = fKey = fBtn = false; ffSync(); });

  setInterval(() => {
    if (!armed || state !== 'off' || document.hidden || Date.now() - lastAct > 25000 || busy()) return;
    if (++stuck >= (store.get('secTruthSeen') ? 75 : 90)){ store.set('secTruthSeen', '1'); stuck = 0; askTrial(); }
  }, 1000);
  if (test) setTimeout(start, 1500);
  // перед автозапуском — спросить. «Потом» — ещё 3 минуты тишины; дважды отказался — в этот заход больше не предлагаем
  let asked = null, declines = 0;
  function askTrial(){
    if (asked || declines >= 2 || !pick()) return;
    asked = document.createElement('div'); asked.id = 'trask'; asked.setAttribute('role', 'dialog');
    asked.innerHTML = `<span class="bear">🐻</span><div><b>Застрял, да? У-пу-пу…</b><small>Могу созвать суд — там подскажут один секрет.</small>
      <div class="bt"><button type="button" class="go">⚖ Начать суд</button><button type="button" class="no">Потом</button></div></div>`;
    document.body.appendChild(asked); requestAnimationFrame(() => asked.classList.add('on'));
    const close = yes => { if (!asked) return; const a = asked; asked = null; clearTimeout(a._t); a.classList.remove('on'); setTimeout(() => a.remove(), 400);
      if (yes) start(); else { declines++; stuck = -180; } };
    asked.querySelector('.go').onclick = () => close(true); asked.querySelector('.no').onclick = () => close(false);
    asked._t = setTimeout(() => close(false), 15000);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-trial],#secTrial'); if (!b || b.disabled) return;
    e.preventDefault(); start(b.dataset.trial || null);
  });
  window.__trial = { start, end, cutIn, vote, askTrial, state: () => ({ state, lives, cur, simT, made, lines: lines.length, weakAge: (lines.find(L => L.weak) || {}).t0 != null ? simT - lines.find(L => L.weak).t0 : null, sel: barrel[sel],
    focus, hush, noise: lines.filter(L => L.noise && !L.hit).length, final: F && { parts: F.parts, pos: F.pos, done: F.done }, yaw: cam.yaw }) };
})();

/* ===== видео-пасхалки по слову: «daniel» — торт со свечами, «melty» — опенинг Melty Blood ===== */
function videoEgg({ id, name, src, words, secretId }){
  const box = document.createElement('div'); box.id = id; box.className = 'vegg'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', name);
  box.innerHTML = `<div class="bg" style="background-image:url(${src}.jpg)"></div><video playsinline preload="none" poster="${src}.jpg"><source src="${src}.webm" type='video/webm; codecs="vp9,opus"'><source src="${src}.mp4" type="video/mp4"></video>
    <button class="x" type="button" aria-label="Закрыть">×</button><button class="snd" type="button" hidden>🔊 Со звуком</button>`;
  document.body.appendChild(box);
  const v = box.querySelector('video'), snd = box.querySelector('.snd');
  let open = false;
  function show(){
    if (open || document.querySelector('.vegg.on')) return; open = true; secret(secretId);
    v.preload = 'auto'; v.currentTime = 0; v.muted = false; snd.hidden = true;
    const p = v.play(); if (p) p.catch(() => { if (!open) return; v.muted = true; snd.hidden = false; v.play().catch(() => {}); });
    box.classList.remove('out'); box.classList.add('on');
  }
  function close(){ if (!open) return; open = false; v.pause(); box.classList.add('out'); setTimeout(() => { if (!open) box.classList.remove('on', 'out'); }, 500); }
  box.querySelector('.x').onclick = close;
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('bg')) close(); });
  v.addEventListener('ended', () => setTimeout(close, 600));
  snd.onclick = () => { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); snd.hidden = true; };
  let buf = '';
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && open){ close(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
    buf = (buf + e.key.toLowerCase()).slice(-12);
    if (words.test(buf)){ buf = ''; show(); }
  });
}
// daniel: и в русской раскладке («вфтшуд»), и по-русски
videoEgg({ id: 'dan', name: 'С днём рождения', src: 'art/egg/daniel', words: /(daniel|вфтшуд|даниэль|дэниел)$/, secretId: 'daniel' });
// melty: и в русской раскладке («ьуден»), и «мелти»
videoEgg({ id: 'melty', name: 'Melty Blood', src: 'art/egg/melty', words: /(melty|ьуден|мелти)$/, secretId: 'melty' });

/* «Классный суд»: при первом появлении цифры крутятся, как слот-машина голосования, потом падает штамп вердикта */
let trialDone = false;
function trialAnim(box){
  const el = box.querySelector('.trial'); if (!el) return;
  if (trialDone || matchMedia('(prefers-reduced-motion: reduce)').matches){ el.classList.add('done'); return; }
  const io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); trialDone = true;
    el.classList.add('go');
    el.querySelectorAll('.slot').forEach((b, i) => { const fin = b.dataset.v, t0 = performance.now(), dur = 700 + i * 160;
      (function spin(now){ if (now - t0 >= dur){ b.textContent = fin; b.classList.add('hit'); return; }
        b.textContent = fin.replace(/\d/g, () => Math.floor(Math.random() * 10)); requestAnimationFrame(spin); })(t0); });
    setTimeout(() => el.classList.add('done'), 700 + 6 * 160 + 200);
  }, { threshold: .35 });
  io.observe(el);
}

/* «Персонаж недели»: появление (буквы, печать цитаты, счётчики), наклон за курсором, редкие глитчи портрета */
function shwAnim(box){
  const el = box.querySelector('.shw'); if (!el) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still){ el.classList.add('in', 'still'); return; }
  const io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect();
    el.classList.add('in');
    // счётчики
    el.querySelectorAll('[data-cnt],[data-min]').forEach(b => { const isMin = b.hasAttribute('data-min'), fin = +(b.dataset.cnt || b.dataset.min) || 0, suf = b.dataset.suf || '', t0 = performance.now(), dur = 1100;
      (function step(now){ const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = Math.round(fin * e);
        b.textContent = isMin ? hm(v) : v + suf; if (k < 1) requestAnimationFrame(step); })(t0); });
    // цитата печатается
    const q = el.querySelector('q[data-q]');
    if (q){ const full = q.dataset.q; q.textContent = ''; q.classList.add('typing'); let i = 0;
      setTimeout(function type(){ q.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(type, 22 + Math.random() * 30); else q.classList.remove('typing'); }, 650); }
  }, { threshold: .3 });
  io.observe(el);
  // наклон и параллакс за курсором
  el.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); el.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
  el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); });
  // редкий глитч портрета
  (function glitch(){ if (!el.isConnected) return; setTimeout(() => { if (!el.isConnected) return;
    el.classList.add('glt'); setTimeout(() => el.classList.remove('glt'), 260); glitch(); }, 3500 + Math.random() * 5000); })();
}

/* «Мои персонажи»: карточки влетают по очереди, полоски заполняются, каждая карточка наклоняется за курсором */
function chgAnim(box){
  const g = box.querySelector('.chg'); if (!g) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches){ g.classList.add('in', 'still'); return; }
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)){ io.disconnect(); g.classList.add('in'); } }, { threshold: .15 });
  io.observe(g);
  g.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const c = e.target.closest('.cc'); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); c.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
  g.addEventListener('pointerout', e => { const c = e.target.closest('.cc'); if (c && !c.contains(e.relatedTarget)){ c.style.setProperty('--mx', 0); c.style.setProperty('--my', 0); } });
}

/* ================= «Итоги 2026»: слайды на весь экран и картинка, чтобы поделиться =================
   Кнопка в шапке видна с 1 декабря по 31 января, ссылка severeclaw.github.io/#2026 работает всегда.
   До Нового года цифры живые (от бота), потом — снимок RC_SNAP: иначе в итоги 2026-го попал бы 2027-й.
   Обновить снимок: в консоли сайта JSON.stringify(recapData()) — и вставить сюда вместе с датой RC_DATE. */
const RC_DATE = "25 декабря";
const RC_SNAP = {"programs":18,"releases":545,"downloads":5518,"top":[["StealYourVoice",90],["MidnightClips",83],["MP3-Player",76],["CyberSite",73],["DiscordMonitror",44]],"games":112,"level":74,"rating":{"avg":4.63,"count":67},"chars":[["character3_2","Кокичи Ома",26],["character2_2","Нагито Комаэда",10],["character3_15","Анджи Ёнага",10],["character2_13","Бьякуя Тогами",8]],"kills":35,"chron":62,"trial":[11,11,0],"mates":[["~Мирия~",29,"character3_9"],["SirSancho[ST]",18,"character1_2"],["MB|Matracina",8,"character3_2"]],"gmod":2810,"anime":[50,2111,853],"visits":139};
function recapData(){
  const R = JSON.parse(JSON.stringify(RC_SNAP)), A = ACT;
  if (Date.now() >= new Date(2027, 0, 1).getTime()) return R;
  R.live = !!A;
  if (GUEST_STATS && GUEST_STATS.total) R.visits = Math.max(R.visits, GUEST_STATS.total);
  if (!A) return R;
  const P = Object.entries(A.programs || {}).filter(([, p]) => p.count > 0);
  if (P.length){
    R.programs = P.length; R.releases = P.reduce((s, [, p]) => s + p.count, 0); R.downloads = P.reduce((s, [, p]) => s + (p.downloads || 0), 0);
    R.top = P.sort((a, b) => b[1].count - a[1].count).slice(0, 5).map(([n, p]) => [n, p.count]);
  }
  const S = A.shinri || {}, pr = S.profile, K = S.kills;
  if (pr && pr.games){ R.games = pr.games; R.level = pr.level; R.rating = pr.rating || R.rating;
    const ch = (pr.characters || []).filter(c => c.id && c.name).slice(0, 4).map(c => [c.id, c.name, c.n]); if (ch.length) R.chars = ch; }
  if (K && K.total){ R.kills = K.total; R.chron = K.matches;
    if (K.trials) R.trial = [K.trials.asKiller || 0, K.trials.caught || 0, K.trials.escaped || 0];
    const m = (K.mates || []).slice(0, 3).map(v => [v.nick, v.n, v.charId || (shinriChar(v.char) || {}).id || ""]); if (m.length) R.mates = m; }
  const g = ((A.steam || {}).games || []).find(x => /garry/i.test(x.name)); if (g && g.total) R.gmod = Math.round(g.total);
  const an = (A.anime || {}).stats; if (an && an.completed) R.anime = [an.completed, an.episodes, an.hours];
  return R;
}
(() => {
  const nf = n => Number(n || 0).toLocaleString('ru-RU'), num = (n, cls = "") => `<b class="rc-n ${cls}" data-n="${esc(n)}">${nf(n)}</b>`;
  const name = r => (PROJECTS.find(p => p.repo.toLowerCase() === r.toLowerCase()) || {}).title || r;
  const btn = $('rcOpen'), now = new Date();
  const LINK = SITE_URL + '#2026';
  if (btn) btn.hidden = !(now >= new Date(2026, 11, 1) && now < new Date(2027, 1, 1));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DUR = 8000;
  let el = null, R = null, i = 0, n = 0, t0 = 0, spent = 0, hold = false, raf = 0, back = null, inerted = [], card = null;

  const rating = () => R.rating ? String(R.rating.avg).replace('.', ',') : "";
  function slides(){
    const [k, caught, esc_] = R.trial, top = R.top[0][1], c = R.chars[0], ci = shinriChar(c[0]) || {}, [an, ep, h] = R.anime;
    const found = SECRETS.filter(x => secGot()[x[0]]).length;
    const kv = (v, l) => `<div>${typeof v === 'number' ? num(v) : `<b>${esc(v)}</b>`}<small>${l}</small></div>`;
    return [
      { c: '#66e0ff', cls: 'cover', h: `<em>SevereClaw · итоги года</em><strong class="rc-year">2026</strong><p>Год, в котором появились этот сайт и все мои программы.</p>` },
      { c: '#3d7bff', h: `<em>Код</em>${num(R.programs, 'big')}<h3>${plural(R.programs, 'программа', 'программы', 'программ')} за год</h3><p>Начал с Doulander 25 октября. Остальные — следом, меньше чем за два месяца.</p>
          <div class="rc-kv">${kv(R.releases, plural(R.releases, 'релиз', 'релиза', 'релизов'))}${kv(R.downloads, plural(R.downloads, 'скачивание', 'скачивания', 'скачиваний'))}</div><p class="rc-note">Скачивания — вместе с автообновлениями.</p>` },
      { c: '#ffd400', h: `<em>Код</em><h3>Чаще всего обновлял</h3><ol class="rc-bars">${R.top.map(([r, v], j) => `<li style="--w:${v / top * 100}%;--j:${j}"><span>${esc(name(r))}</span><b>${nf(v)}</b><i></i></li>`).join('')}</ol><p class="rc-note">Число релизов на GitHub.</p>` },
      { c: '#f0c040', bg: 'art/shinri.jpg', h: `<em>Главная игра</em><h3 class="xl">Shinri Trial</h3>
          <div class="rc-kv">${kv(R.games, plural(R.games, 'игра', 'игры', 'игр') + ' в трекере')}${kv(R.level, 'уровень')}${R.rating ? kv(rating() + ' ★', nf(R.rating.count) + ' ' + plural(R.rating.count, 'оценка', 'оценки', 'оценок')) : ''}</div>
          <p>Это режим Garry's Mod. В самом Garry's Mod у меня ${nf(R.gmod)} ч в Steam.</p><p class="rc-note">За всё время: Shinri Reviews и Steam по годам не делят.</p>` },
      { c: '#b98cff', cls: 'char', por: c[0], h: `<em>Любимый персонаж</em><h3 class="xl">${esc(c[1])}</h3>${ci.quote ? `<q>${esc(ci.quote)}</q>` : ''}
          <p>${num(c[2])} ${plural(c[2], 'игра', 'игры', 'игр')} за него</p><div class="rc-row">${R.chars.slice(1).map(x => `<span>${shImg(x[0])}<small>${esc(x[1])}<b>${nf(x[2])}</b></small></span>`).join('')}</div><p class="rc-note">По данным Shinri Reviews за всё время.</p>` },
      { c: '#ff2e88', h: `<em>Классный суд</em>${num(R.kills, 'big')}<h3>${plural(R.kills, 'убийство', 'убийства', 'убийств')}</h3>
          <div class="rc-kv">${kv(k, 'раз судили как убийцу')}${kv(caught, 'раз вычислили')}${kv(esc_, 'раз ушёл безнаказанным')}</div>
          <p>${!k ? 'До суда дело не дошло.' : !esc_ ? 'Ни разу не ушёл от суда. У-пу-пу…' : 'Иногда правда так и не находится. У-пу-пу…'}</p><p class="rc-note">По хроникам ${nf(R.chron)} ${plural(R.chron, 'матча', 'матчей', 'матчей')} Shinri Trial.</p>` },
      { c: '#ff7a59', h: `<em>Компания</em><h3>С кем играл чаще всего</h3><div class="rc-pod">${R.mates.map((m, j) => `<div class="p${j + 1}">${shImg(m[2])}<b>${esc(m[0])}</b><small>${nf(m[1])} ${plural(m[1], 'матч', 'матча', 'матчей')} вместе</small></div>`).join('')}</div><p>Спасибо, что были рядом. Даже когда голосовали против меня.</p>` },
      { c: '#ff66aa', h: `<em>Аниме</em>${num(an, 'big')}<h3>досмотрено до конца</h3><div class="rc-kv">${kv(ep, plural(ep, 'серия', 'серии', 'серий'))}${kv(h, plural(h, 'час', 'часа', 'часов'))}${kv(Math.round(h / 24), plural(Math.round(h / 24), 'сутки', 'суток', 'суток') + ' без сна')}</div><p>Из новинок 2026 года — «Киберпанк: Бегущие по краю 2».</p><p class="rc-note">Весь мой список на Shikimori за всё время.</p>` },
      { c: '#3ddc84', h: `<em>Этот сайт</em>${num(R.visits, 'big')}<h3>${plural(R.visits, 'заход', 'захода', 'заходов')} гостей</h3><p>Сайту меньше года: он появился 13 августа.</p>
          <div class="rc-you"><small>А ты нашёл</small><b>${found} из ${SECRETS.length}</b><small>${found === SECRETS.length ? 'секретов. Все! Уважаю.' : found ? 'секретов. Остальные ещё ждут.' : 'секретов. Поищи, они тут есть.'}</small></div>` },
      { c: '#66e0ff', cls: 'end', h: `<em>2026 · всё</em><h3 class="xl">С Новым годом!</h3><div class="rc-sum">${sum().map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join('')}</div>
          <div class="rc-act"><button type="button" class="btn" data-rc="share">Поделиться картинкой</button><button type="button" class="btn" data-rc="copy">Скопировать ссылку</button><button type="button" class="btn" data-rc="again">Ещё раз</button></div>
          ${R.live ? '' : `<p class="rc-note">Цифры на ${RC_DATE}.</p>`}` },
    ];
  }
  const sum = () => [[nf(R.programs), plural(R.programs, 'программа', 'программы', 'программ')], [nf(R.releases), plural(R.releases, 'релиз', 'релиза', 'релизов')], [nf(R.downloads), plural(R.downloads, 'скачивание', 'скачивания', 'скачиваний')],
    [nf(R.kills), plural(R.kills, 'убийство', 'убийства', 'убийств') + ' в Shinri'], [nf(R.anime[0]), 'аниме досмотрено'], [nf(R.visits), plural(R.visits, 'заход', 'захода', 'заходов') + ' на сайт']];

  function count(root){
    if (still) return;
    root.querySelectorAll('[data-n]').forEach(b => { const to = +b.dataset.n; if (to < 2) return; const s = performance.now();
      const f = x => { if (!b.isConnected) return; const p = Math.min(1, (x - s) / 1100), e = 1 - Math.pow(1 - p, 4); b.textContent = nf(Math.round(to * e)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  }
  function show(j){
    i = Math.max(0, Math.min(n - 1, j)); spent = 0; t0 = performance.now();
    el.querySelectorAll('.rc-s').forEach((s, x) => { s.classList.toggle('on', x === i); s.setAttribute('aria-hidden', x !== i); s.inert = x !== i; });
    el.querySelectorAll('.rc-bar i').forEach((b, x) => b.style.setProperty('--p', x < i ? 1 : 0));
    const s = el.querySelectorAll('.rc-s')[i]; el.style.setProperty('--rc', s.dataset.c); s.scrollTop = 0; count(s);
    el.querySelector('.rc-prev').disabled = !i; el.querySelector('.rc-next').disabled = i === n - 1;
  }
  const go = d => { if (i + d < 0 || i + d >= n) return; P5.play('swoosh'); show(i + d); };
  function tick(now){
    if (!el) return; raf = requestAnimationFrame(tick);
    if (!hold && !document.hidden) spent += Math.min(100, now - t0); t0 = now;
    if (still || i === n - 1) return el.querySelectorAll('.rc-bar i')[i].style.setProperty('--p', 1);      // последний слайд и «без анимаций» — листают сами
    el.querySelectorAll('.rc-bar i')[i].style.setProperty('--p', Math.min(1, spent / DUR));
    if (spent >= DUR) show(i + 1);
  }
  function open(){
    if (el) return; R = recapData(); card = null; back = document.activeElement;
    const list = slides(); n = list.length;
    el = document.createElement('div'); el.id = 'recap'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Итоги 2026 года');
    el.innerHTML = `<div class="rc-bar" aria-hidden="true">${list.map(() => '<i></i>').join('')}</div><button type="button" class="rc-x" aria-label="Закрыть">×</button>
      ${list.map(s => `<div class="rc-s ${s.cls || ''}" data-c="${s.c}">${s.bg ? `<div class="rc-bg" style="background-image:url('${s.bg}')"></div>` : ''}${s.por ? `<div class="rc-por">${shImg(s.por)}</div>` : ''}<div class="rc-t">${s.h}</div></div>`).join('')}
      <button type="button" class="rc-prev" aria-label="Назад">‹</button><button type="button" class="rc-next" aria-label="Дальше">›</button>
      ${still ? '' : `<div class="rc-snow" aria-hidden="true">${Array.from({ length: 36 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;--s:${(2 + Math.random() * 4).toFixed(1)}px;--d:${(7 + Math.random() * 9).toFixed(1)}s;--o:${(-Math.random() * 16).toFixed(1)}s;--x:${(Math.random() * 80 - 40).toFixed(0)}px"></i>`).join('')}</div>`}`;
    document.body.appendChild(el);
    inerted = [...document.body.children].filter(x => x !== el && x.id !== 'toast' && !x.inert); inerted.forEach(x => x.inert = true);
    document.documentElement.classList.add('rc-on');
    el.addEventListener('click', e => {
      const a = e.target.closest('[data-rc]');
      if (a) return void ({ share, copy, again: () => show(0) })[a.dataset.rc]();
      if (e.target.closest('.rc-x')) return close();
      if (e.target.closest('.rc-prev')) return go(-1);
      if (e.target.closest('.rc-next')) return go(1);
      if (held) return;                                                    // держал палец — читал, а не листал
      go(e.clientX < innerWidth * .3 ? -1 : 1);
    });
    let down = 0, held = false;
    el.addEventListener('pointerdown', () => { hold = true; down = performance.now(); held = false; });
    const up = () => { if (hold) held = performance.now() - down > 350; hold = false; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
    show(0); el.querySelector('.rc-next').focus({ preventScroll: true });
    requestAnimationFrame(() => el && el.classList.add('on')); t0 = performance.now(); raf = requestAnimationFrame(tick);
    draw().then(b => card = b).catch(() => {});                            // картинка заранее: «Поделиться» требует ответа сразу после нажатия
  }
  function close(){
    if (!el) return; const x = el; el = null; cancelAnimationFrame(raf); hold = false;
    inerted.forEach(e => e.inert = false); document.documentElement.classList.remove('rc-on');
    x.classList.remove('on'); setTimeout(() => x.remove(), 350);
    if (location.hash === '#2026') history.replaceState(null, '', location.pathname + location.search);
    if (back && back.focus) back.focus({ preventScroll: true });
  }
  // пока открыты итоги, клавиши — только их: слова-пасхалки и прокрутка под ними не срабатывают
  addEventListener('keydown', e => {
    if (!el) return; e.stopPropagation();
    if (e.key === 'Escape'){ e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight'){ e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft'){ e.preventDefault(); go(-1); }
  }, true);

  async function draw(){
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    await Promise.all(['600 80px Oswald', '500 34px Rubik', '400 34px Rubik'].map(f => document.fonts.load(f, 'Итоги 2026').catch(() => {})));
    const por = await new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = shAvatar(R.chars[0][0]); });
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#0b2b45'); bg.addColorStop(.5, '#070b18'); bg.addColorStop(1, '#101a4a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.save(); g.transform(1, 0, -.18, 1, 0, 0); g.fillStyle = 'rgba(102,224,255,.07)'; for (let x = 0; x < W + 400; x += 180) g.fillRect(x, 0, 70, H); g.restore();
    const text = (s, x, y, f, c, max) => { g.font = f; g.fillStyle = c; let z = +f.match(/(\d+)px/)[1]; while (max && g.measureText(s).width > max && z > 16){ z -= 2; g.font = f.replace(/\d+px/, z + 'px'); } g.fillText(s, x, y); };
    text('SEVERECLAW · ИТОГИ ГОДА', 72, 118, '600 38px Oswald', '#66e0ff'); text('2026', 64, 392, '600 274px Oswald', '#f2fbff');
    if (por){ g.save(); g.beginPath(); g.moveTo(700, 90); g.lineTo(1010, 90); g.lineTo(970, 420); g.lineTo(660, 420); g.closePath(); g.clip(); g.drawImage(por, 655, 80, 360, 360); g.restore();
      g.strokeStyle = '#66e0ff'; g.lineWidth = 5; g.beginPath(); g.moveTo(700, 90); g.lineTo(1010, 90); g.lineTo(970, 420); g.lineTo(660, 420); g.closePath(); g.stroke(); }
    sum().forEach(([v, l], j) => { const x = 72 + (j % 2) * 480, y = 490 + Math.floor(j / 2) * 200;
      g.fillStyle = 'rgba(110,170,255,.09)'; g.fillRect(x, y, 456, 176); g.fillStyle = '#66e0ff'; g.fillRect(x, y, 6, 176);
      text(v, x + 32, y + 98, '600 88px Oswald', '#f2fbff', 400); text(l, x + 32, y + 146, '400 32px Rubik', '#a3b1c6', 400); });
    text('Главная игра', 72, 1142, '400 30px Rubik', '#a3b1c6'); text('Shinri Trial', 72, 1196, '600 48px Oswald', '#f0c040', 440);
    text('Любимый персонаж', 552, 1142, '400 30px Rubik', '#a3b1c6'); text(R.chars[0][1], 552, 1196, '600 48px Oswald', '#f0c040', 456);
    text('severeclaw.github.io', 72, 1286, '500 34px Rubik', '#66e0ff');
    return new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(), 'image/png'));
  }
  async function share(){
    try { card = card || await draw(); } catch(e){ return toast('Картинка не получилась. Скопируй ссылку.'); }
    const file = new File([card], 'severeclaw-2026.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches){
      try { return void await navigator.share({ files: [file], text: 'Итоги 2026 — ' + LINK }); } catch(e){ if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(card); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast('Картинка сохранена.');
  }
  function copy(){ (navigator.clipboard ? navigator.clipboard.writeText(LINK) : Promise.reject()).then(() => toast('Ссылка скопирована.'), () => toast(LINK)); }

  if (btn) btn.onclick = open;
  const byHash = () => { if (location.hash === '#2026') open(); };
  addEventListener('hashchange', byHash);
  // по ссылке: ждём свежие цифры от бота, но не дольше 4 секунд
  if (location.hash === '#2026'){ const s = Date.now(), w = setInterval(() => { if (ACT || Date.now() - s > 4000){ clearInterval(w); byHash(); } }, 150); }
})();
