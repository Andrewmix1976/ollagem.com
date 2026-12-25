// Languages. The Russian text is the key; every other language is one column below. Plural forms are split with |
const LANGS = {en: 'English', uk: 'Українська', ru: 'Русский'};
const TEXT = {   // Russian: [Ukrainian, English]
  'Загрузка': ['Завантаження', 'Loading'], 'Версия': ['Версія', 'Version'],
  'Игры ума': ['Ігри розуму', 'Brain Games'], 'Блочные головоломки': ['Блокові головоломки', 'Block puzzles'],
  'Классика': ['Класика', 'Classic'], 'Аркада': ['Аркада', 'Arcade'], 'Бомба': ['Бомба', 'Bomb'], 'Эксперт': ['Експерт', 'Expert'],
  'Фигуры падают': ['Фігури падають', 'Falling pieces'], 'Режим эксперта': ['Режим експерта', 'Expert mode'], 'Расставляйте фигуры': ['Розставляйте фігури', 'Place the pieces'], 'Гасите бомбы': ['Гасіть бомби', 'Defuse the bombs'],
  'Рекорды': ['Рекорди', 'Records'], 'Настройки': ['Налаштування', 'Settings'], 'Как играть': ['Як грати', 'How to play'], 'Играть': ['Грати', 'Play'], 'Продолжить игру': ['Продовжити гру', 'Continue'],
  'уровень': ['рівень', 'level'], 'очко|очка|очков': ['очко|очки|очок', 'point|points'], 'игра|игры|игр': ['гра|гри|ігор', 'game|games'],
  'Начать заново?': ['Почати знову?', 'Start over?'], 'Сохранена партия:': ['Збережена партія:', 'Saved game:'], 'Продолжить партию': ['Продовжити партію', 'Continue game'], 'Начать заново': ['Почати знову', 'Start over'], 'Отмена': ['Скасувати', 'Cancel'],
  'Пауза': ['Пауза', 'Pause'], 'Партия сохранена': ['Партію збережено', 'Game saved'], 'Продолжить': ['Продовжити', 'Resume'], 'В меню': ['До меню', 'Menu'], 'Ещё раз': ['Ще раз', 'Play again'],
  'На весь экран': ['На весь екран', 'Full screen'], 'Обычный экран': ['Звичайний екран', 'Exit full screen'], 'Браузер не разрешил': ['Браузер не дозволив', 'Blocked by the browser'],
  'Конец игры': ['Кінець гри', 'Game over'], 'Поле заполнено доверху': ['Поле заповнене доверху', 'The board is full'], 'Фигуру некуда поставить': ['Фігуру нікуди поставити', 'No room for any piece'], 'Бомба взорвалась': ['Бомба вибухнула', 'The bomb went off'], 'Время на таймере вышло': ['Час на таймері вийшов', 'The timer ran out'],
  'Новый рекорд': ['Новий рекорд', 'New record'], 'Рекорд!': ['Рекорд!', 'Record!'], 'Рекорд': ['Рекорд', 'Best'], 'Уровень': ['Рівень', 'Level'], 'Линии': ['Лінії', 'Lines'], 'Время': ['Час', 'Time'], 'Ходы': ['Ходи', 'Moves'], 'Лучшее комбо': ['Найкраще комбо', 'Best combo'], 'Обезврежено бомб': ['Знешкоджено бомб', 'Bombs defused'],
  'Вр.': ['Час', 'Time'], '4 лин.': ['4 лін.', 'Fours'], 'Ск.': ['Шв.', 'Speed'], 'Сл.': ['Наст.', 'Next'], 'Ур.': ['Рів.', 'Lvl'], 'Лин.': ['Лін.', 'Lines'], 'Бомб.': ['Бомб', 'Bombs'], 'Комбо': ['Комбо', 'Combo'], 'Ход.': ['Ход.', 'Moves'],
  'Четыре линии': ['Чотири лінії', 'Four lines'], 'Обезврежено': ['Знешкоджено', 'Defused'],
  'Следующие фигуры': ['Наступні фігури', 'Next pieces'], 'Следующая фигура': ['Наступна фігура', 'Next piece'], 'Кольцо: влево, вправо, вниз': ['Кільце: ліворуч, праворуч, вниз', 'Ring: left, right, down'], 'Повернуть': ['Повернути', 'Turn'], 'Бросить вниз': ['Кинути вниз', 'Drop'],
  'Поле': ['Поле', 'Board'], 'счёт': ['рахунок', 'score'], 'Фигура': ['Фігура', 'Piece'], 'войдёт после поворота': ['увійде після повороту', 'fits after a turn'], 'некуда поставить': ['нікуди поставити', 'no room'], 'R — повернуть': ['R — повернути', 'R to turn'],
  'Последние партии': ['Останні партії', 'Recent games'], 'Сегодня': ['Сьогодні', 'Today'], 'Вчера': ['Учора', 'Yesterday'], 'Первая партия не закончена': ['Першу партію не закінчено', 'First game in progress'], 'Ещё не играли': ['Ще не грали', 'Not played yet'], 'Сыграйте первую партию, и она появится здесь': ['Зіграйте першу партію, і вона з’явиться тут', 'Play your first game and it will show up here'],
  'Лучший уровень': ['Найкращий рівень', 'Best level'], 'По 4 линии сразу': ['По 4 лінії одразу', 'Four lines at once'], 'Сыграно': ['Зіграно', 'Played'], 'Время в игре': ['Час у грі', 'Time played'], 'Закрыть': ['Закрити', 'Close'], 'с': ['с', 's'], 'мин': ['хв', 'min'], 'ч': ['год', 'h'],
  'Конфиденциальность': ['Конфіденційність', 'Privacy'],
  'Звук': ['Звук', 'Sound'], 'Вибрация': ['Вібрація', 'Vibration'], 'Язык': ['Мова', 'Language'], 'Сбросить рекорды': ['Скинути рекорди', 'Reset records'], 'Сбросить рекорды?': ['Скинути рекорди?', 'Reset records?'], 'Сбросить': ['Скинути', 'Reset'], 'Рекорды сброшены': ['Рекорди скинуто', 'Records reset'],
  'Рекорды и статистика удалятся навсегда. Незаконченные партии останутся.': ['Рекорди та статистика зникнуть назавжди. Незакінчені партії залишаться.', 'Records and statistics will be deleted for good. Unfinished games will stay.'],
  'Телефон': ['Телефон', 'Phone'], 'Планшет': ['Планшет', 'Tablet'], 'Планшет набок': ['Планшет набік', 'Tablet, sideways'],
  // How to play
  'Дальше': ['Далі', 'Next'], 'Шаг': ['Крок', 'Step'],
  'Кольцо': ['Кільце', 'The ring'], 'Ведите палец влево или вправо, и фигура сдвинется. Вниз она падает быстрее.': ['Ведіть палець ліворуч або праворуч, і фігура зсунеться. Униз вона падає швидше.', 'Slide your finger left or right to move the piece. Slide down to make it fall faster.'],
  'Поворот и сброс': ['Поворот і скидання', 'Turn and drop'], 'Стрелка по кругу поворачивает фигуру. Двойная стрелка сразу бросает её на дно.': ['Стрілка по колу повертає фігуру. Подвійна стрілка одразу кидає її на дно.', 'The round arrow turns the piece. The double arrow drops it straight to the bottom.'],
  'Соберите линию': ['Зберіть лінію', 'Fill a line'], 'Полная линия исчезает. Больше всего очков дают четыре сразу. Каждые 10 линий игра ускоряется.': ['Повна лінія зникає. Найбільше очок дають чотири одразу. Кожні 10 ліній гра пришвидшується.', 'A full line disappears. Four at once score the most. The game speeds up every 10 lines.'],
  'Поле крупнее, и видна только одна следующая фигура. Рекорд считается отдельно.': ['Поле більше, і видно лише одну наступну фігуру. Рекорд рахується окремо.', 'The board is larger and you see only one piece ahead. It has its own record.'],
  'Перетащите фигуру': ['Перетягніть фігуру', 'Drag a piece'], 'Возьмите любую из трёх фигур и поставьте на поле. Поворачивать их здесь нельзя.': ['Візьміть будь-яку з трьох фігур і поставте на поле. Повертати їх тут не можна.', 'Take any of the three pieces and place it on the board. They cannot be turned here.'],
  'Заполните ряд или столбец целиком, и он исчезнет. Два сразу дают больше очков.': ['Заповніть ряд або стовпець повністю, і він зникне. Два одразу дають більше очок.', 'Fill a whole row or column and it disappears. Two at once score more.'],
  'Убирайте линии несколько ходов подряд, и очки умножатся. Игра закончится, когда ни одну фигуру некуда поставить.': ['Прибирайте лінії кілька ходів поспіль, і очки помножаться. Гра закінчиться, коли жодну фігуру нікуди поставити.', 'Clear lines several moves in a row to multiply your score. The game ends when no piece fits.'],
  'Следите за таймером': ['Стежте за таймером', 'Watch the timer'], 'Цифра на бомбе показывает, сколько ходов осталось. На нуле она взорвётся, и игра закончится.': ['Цифра на бомбі показує, скільки ходів лишилося. На нулі вона вибухне, і гра закінчиться.', 'The number on a bomb shows how many moves are left. At zero it goes off and the game ends.'],
  'Погасите бомбу': ['Погасіть бомбу', 'Defuse the bomb'], 'Соберите линию, которая проходит через бомбу. За это дают дополнительные очки.': ['Зберіть лінію, яка проходить через бомбу. За це дають додаткові очки.', 'Fill a line that runs through the bomb. You get extra points for it.'],
  'Поворачивайте фигуры': ['Повертайте фігури', 'Turn the pieces'], 'Коснитесь фигуры в лотке, и она повернётся. Это не ход. Золотая стрелка: фигура войдёт только после поворота.': ['Торкніться фігури в лотку, і вона повернеться. Це не хід. Золота стрілка: фігура увійде лише після повороту.', 'Tap a piece in the tray to turn it. It is not a move. A gold arrow means the piece fits only after a turn.']
};
let lang = store('lang');
// first launch: the language of the phone, English when there is no such translation yet
if (!LANGS[lang]) lang = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase()).find(l => LANGS[l]) || 'en';
const tr = s => lang === 'ru' ? s : TEXT[s] ? TEXT[s][lang === 'uk' ? 0 : 1] : (tr.miss.add(s), s); tr.miss = new Set();
const trn = (n, forms) => { const f = tr(forms).split('|'), r = new Intl.PluralRules(lang).select(n); return num(n) + '\u00a0' + (r === 'one' ? f[0] : r === 'few' ? f[1] : f[f.length - 1]); };
// texts written in the page itself: data-t, and data-l for labels of pictures and icons
function speak(to) {
  if (to) { lang = to; store('lang', to); } document.documentElement.lang = lang;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = tr(e.dataset.t);
  for (const e of document.querySelectorAll('[data-l]')) e.setAttribute(e.tagName === 'IMG' ? 'alt' : 'aria-label', tr(e.dataset.l));
}
speak();
