// The site: languages, stones pouring into the letters, live pictures of the modes
Object.assign(TEXT, {
  'Наверх': ['Нагору', 'Back to top'],
  'Головоломка с гранёными камнями\nдля телефона и планшета': ['Головоломка з гранованими каменями\nдля телефона й планшета', 'A puzzle of faceted stones\nfor phones and tablets'], 'Скоро в Google Play': ['Незабаром у Google Play', 'Coming soon to Google Play'],
  'Фигуры падают, вы собираете линии. Всем управляет одно кольцо под большим пальцем. Больше всего очков дают четыре линии сразу.': ['Фігури падають, ви збираєте лінії. Усім керує одне кільце під великим пальцем. Найбільше очок дають чотири лінії одразу.', 'Pieces fall and you fill the lines. One ring under your thumb controls it all. Four lines at once score the most.'],
  'В режиме эксперта поле крупнее, а подсказка только одна: следующая фигура.': ['У режимі експерта поле більше, а підказка лише одна: наступна фігура.', 'In Expert mode the board is larger, and you see only one piece ahead.'],
  'Ничего не падает, и торопиться некуда. Ставьте фигуры на поле 10 × 10, закрывайте ряды и столбцы. Чем дольше серия, тем больше очков.': ['Нічого не падає, і поспішати нікуди. Ставте фігури на поле 10 × 10, закривайте рядки й стовпці. Що довша серія, то більше очок.', 'Nothing falls and nothing hurries you. Place pieces on a 10 × 10 board and close rows and columns. The longer your streak, the higher the score.'],
  'На поле лежит бомба, и ходы на её таймере тают. Проведите через неё полную линию, пока там не ноль. Фигуры в лотке можно поворачивать.': ['На полі лежить бомба, і ходи на її таймері тануть. Проведіть через неї повну лінію, доки там не нуль. Фігури в лотку можна повертати.', 'There is a bomb on the board, and the moves on its timer run out. Fill a line through it before it reaches zero. You can turn the pieces in the tray.'],
  'На телефоне и на планшете': ['На телефоні й на планшеті', 'On your phone and tablet'], 'Политика конфиденциальности': ['Політика конфіденційності', 'Privacy policy'],
  'У планшета своя раскладка: поле больше, кнопки под большими пальцами. Игра работает без интернета и сама сохраняет незаконченную партию в каждом режиме.': ['У планшета своя розкладка: поле більше, кнопки під великими пальцями. Гра працює без інтернету й сама зберігає незакінчену партію в кожному режимі.', 'The tablet has its own layout, with a larger board and the buttons under your thumbs. The game works offline and keeps your unfinished game in every mode.']
});
{
const $ = id => document.getElementById(id), langs = [...document.querySelectorAll('#list button')];
function talk(to) {
  speak(to); $('tablet').src = `img/tablet-${lang}.webp`; $('phone').src = `img/phone-${lang}.webp`; $('privacy').href = 'privacy.html#' + lang;
  document.title = {en: 'Ollagem: block puzzle', uk: 'Ollagem: блокова головоломка', ru: 'Ollagem: блочная головоломка'}[lang]; for (const e of document.querySelectorAll('p[data-t]')) e.textContent = e.textContent.replace(/ × /g, '\u00a0×\u00a0'); $('now').textContent = LANGS[lang]; $('lang').setAttribute('aria-label', tr('Язык') + ': ' + LANGS[lang]); for (const b of langs) b.dataset.lang === lang ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
}
for (const b of langs) b.onclick = () => { talk(b.dataset.lang); menu(false); $('lang').focus({preventScroll: true}); };
const menu = on => { $('list').hidden = !on; $('lang').setAttribute('aria-expanded', on); };
$('lang').onclick = () => menu($('list').hidden);
addEventListener('pointerdown', e => { if (!e.target.closest('.langs')) menu(false); });
addEventListener('keydown', e => {
  if ($('list').hidden) return; if (e.key === 'Escape') { menu(false); $('lang').focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const i = langs.indexOf(document.activeElement); langs[(i + (e.key === 'ArrowDown' ? 1 : i < 0 ? 0 : -1) + langs.length) % langs.length].focus(); }
});

/* ---------- top line and the way back up ---------- */
const parts = [...document.querySelectorAll('header nav a')].map(a => [a, document.querySelector(a.getAttribute('href'))]);
const marks = [...document.querySelectorAll('.logo img')];
function scrolled() {
  const y = scrollY, line = innerHeight * .45; $('top').classList.toggle('on', y > 40); $('up').classList.toggle('on', y > innerHeight * .8);
  let at = 0;
  parts.forEach(([a, s], i) => { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) { a.setAttribute('aria-current', 'true'); at = i + 1; } else a.removeAttribute('aria-current'); });
  marks.forEach((m, i) => { m.classList.toggle('on', i === at); m.classList.toggle('past', i < at); });
}
addEventListener('scroll', scrolled, {passive: true}); addEventListener('resize', scrolled);
// links inside the page move it without touching the address: there the language may stand
for (const a of document.querySelectorAll('a[href^="#"]')) a.onclick = e => { e.preventDefault(); const to = document.querySelector(a.getAttribute('href')); scrollTo({top: to.id === 'start' ? 0 : to.getBoundingClientRect().top + scrollY - $('top').offsetHeight + 1, behavior: calm.matches ? 'auto' : 'smooth'}); };

const asked = location.hash.slice(1); talk(LANGS[asked] ? asked : undefined); scrolled();

/* ---------- big stones around the letters: picture, place in % of the screen, size, time of one sway ---------- */
$('stones').innerHTML = [[0, 9, 25, 10.5, 5], [5, 3.5, 66, 14, 6.4], [8, 18, 86, 7.5, 4.6], [6, 19, 47, 3.6, 5.6], [10, 22, 12, 4, 6], [3, 91, 27, 11, 5.8], [7, 97, 69, 13.5, 6.8], [11, 82, 86, 8, 5.2], [2, 78, 11, 4, 4.8], [6, 83, 49, 3.4, 6.2]]
  .map(([n, x, y, s, d]) => `<img class="big" src="img/stone-${n}.webp" alt="" style="left:${x}%;top:${y}%;--s:${s};--d:${d}s">`).join('');

/* ---------- stones pour into the two L, by the same grid as on the loading screen of the game ---------- */
const cv = $('rain'), cx = cv.getContext('2d'), word = $('word'), gem = new Image(), GLASS = [-4.5, 2.5], FLOOR = 1.5, POUR = 3200, G = 62;
const HEAPS = [[6, 7, 8, 6], [6, 8, 7, 6], [5, 7, 8, 7], [7, 8, 7, 5], [6, 7, 7, 5], [5, 7, 7, 6], [7, 8, 6, 5], [5, 6, 8, 7]], MISS = [[-11.5, 7.5], [-9.5, 7.5], [-8, 6.5], [1.5, 7.5], [8, 6.5], [10.5, 7.5], [13, 6.5]];
const pick = a => a[Math.floor(Math.random() * a.length)], mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
let drops = [], from = 0, box, dpr = 1, busy = false;
function plan() {
  const goal = mix(HEAPS).slice(0, 2), fill = goal.map(g => g.map(() => 0)), q = [], grid = {}, key = (x, y) => Math.round(x * 2) + ',' + Math.round(y * 2);
  for (;;) { const part = (g, c) => fill[g][c] / goal[g][c], low = Math.min(...goal.flatMap((h, g) => h.map((_, c) => part(g, c)))), open = goal.flatMap((h, g) => h.map((n, c) => [g, c]).filter(([, c]) => fill[g][c] < h[c] && part(g, c) <= low + .3)); if (!open.length) break; const [g, c] = pick(open); q.push([GLASS[g] + c + .5, FLOOR + fill[g][c]++ + .5]); }
  mix(MISS).slice(0, 4).forEach(([x, y], i) => q.splice(Math.floor(q.length * (i + .7) / 4), 0, [x, y + .5]));
  drops = q.map(([x, y], i) => { const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([u, v]) => grid[key(x + u, y + v)]), id = grid[key(x, y)] = pick([0, 1, 2, 3, 4, 5, 6].filter(v => !near.includes(v))); return {x, y, id, t: POUR * i / q.length}; });
}
function size() { const w = word.getBoundingClientRect(), h = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(h.width * dpr); cv.height = Math.round(h.height * dpr); box = {u: w.width / 324, x: w.left - h.left, y: w.top - h.top}; }
function rain(now) {
  if (!from) from = now; const ms = calm.matches ? 1e6 : now - from, u = box.u, cell = 12 * u, s = 11 * u; let moving = false; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
  for (const d of drops) {   // the middle of the word is 162, 90 on its own 324 x 180 sheet
    const e = (ms - d.t) / 1000; if (e < 0) { moving = true; continue; } const top = (box.y + 90 * u) / cell + 1, L = Math.sqrt(2 * (top - d.y) / G); let y = top - G * e * e / 2; if (e >= L) { const q = (e - L) / .22; y = d.y + (q < 1 ? .4 * 4 * q * (1 - q) : 0); if (q < 1) moving = true; } else moving = true;
    cx.drawImage(gem, d.id * 140, 0, 132, 132, box.x + (162 + d.x * 12) * u - s / 2, box.y + 90 * u - y * cell - s / 2, s, s);
  }
  if (moving) requestAnimationFrame(rain); else busy = false;
}
const pour = () => { if (busy) return; busy = true; from = 0; plan(); requestAnimationFrame(rain); };
gem.onload = () => { size(); pour(); }; gem.src = 'img/a_4x.png'; word.onclick = pour;
addEventListener('resize', () => { if (!drops.length) return; size(); if (!busy) { busy = true; requestAnimationFrame(rain); } });

/* ---------- live pictures: the "How to play" scenes of the game, one after another, only while they are on the screen ---------- */
const seen = new Set(), pics = [...document.querySelectorAll('.pic')], len = m => Howto.STEPS[m].map(([f, d]) => f.len || d); let run = false;
function fit() { const w = pics[0].clientWidth || 360; App.px = Math.min(3, w / 360 * Math.min(2, devicePixelRatio || 1)); App.howto.fit(); for (const p of pics) { p.width = $('hw-pic').width; p.height = $('hw-pic').height; } }
function show(p, t) { const m = p.dataset.m, all = len(m), sum = all.reduce((a, b) => a + b, 0); let i = 0; t %= sum; while (t >= all[i]) t -= all[i++]; const c = p.getContext('2d'); c.clearRect(0, 0, p.width, p.height); c.drawImage(Howto.pic(m, i, t), 0, 0); }
const LEAD = {classic: 9.4, arcade: 0, bomb: 0};   // Classic opens with the four lines
function play(now) { for (const p of seen) show(p, Math.max(0, now / 1000 - p.since) + LEAD[p.dataset.m]); if (seen.size && !calm.matches) requestAnimationFrame(play); else run = false; }
const eye = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { e.target.since = performance.now() / 1000; seen.add(e.target); } else seen.delete(e.target); if (seen.size && !run) { run = true; requestAnimationFrame(play); } }, {rootMargin: '80px'});
// a still frame under every picture: before it starts, after a change of size, and always when motion is turned off
const still = () => { for (const p of pics) if (!seen.has(p) || calm.matches) show(p, LEAD[p.dataset.m] + 1); };
fit(); addEventListener('resize', () => { fit(); still(); }); for (const p of pics) eye.observe(p);
addEventListener('load', () => { still(); setTimeout(still, 500); });
}

// Firefox drags pictures whatever the styles say
addEventListener('dragstart', e => { if (e.target.closest && e.target.closest('img, canvas, svg')) e.preventDefault(); });
