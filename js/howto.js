// How to play: short steps with a moving picture. Every picture is a function of time, drawn with the stones of the game
{
const $ = id => document.getElementById('hw-' + id), cv = $('pic'), c = cv.getContext('2d'), PW = 360, PH = 372, art = {};
const E = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); }, mix = (a, b, x) => a + (b - a) * x;
const box = (x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.fill(); };
const disc = (x, y, r, f, s) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = 1; c.stroke(); } };
const text = (s, x, y, px, f, w = 600) => { c.font = `${w} ${px}px 'Golos Text',sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = f; c.fillText(s, x, y); };
const ICON = {left: 'M15.3 5.2L8.5 12l6.8 6.8', right: 'M8.7 5.2l6.8 6.8-6.8 6.8', down: 'M5.2 8.7l6.8 6.8 6.8-6.8', rot: 'M18.9 14.5A7.4 7.4 0 1 1 17.4 6.9L19.3 8.8M19.3 4.6v4.2h-4.2', drop: 'M6.2 6.2l5.8 5.8 5.8-5.8M6.2 12.4l5.8 5.8 5.8-5.8', pause: 'M8.7 5.7v12.6M15.3 5.7v12.6'};
const icon = (n, x, y, px, col) => { c.save(); c.translate(x - px / 2, y - px / 2); c.scale(px / 24, px / 24); c.strokeStyle = col; c.lineWidth = 2.6; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(ICON[n])); c.restore(); };
const AT = {33: ['a', 0], 27: ['c', 0], 22: ['c', 29], 11: ['c', 53]};
function gem(id, x, y, px, z = 1, a = 1) { const [s, sy] = AT[px], im = art[s]; if (!im || z <= 0) return; const k = art.k, n = px * z, d = (px - n) / 2; c.globalAlpha = a; c.drawImage(im, id * (px + 2) * k, sy * k, px * k, px * k, x + d, y + d, n, n); c.globalAlpha = 1; }
const finger = (x, y, on, a = 1) => { c.globalAlpha = a; disc(x, y, on ? 17 : 21, `rgba(237,237,237,${on ? .4 : .18})`, 'rgba(237,237,237,.8)'); c.globalAlpha = 1; };
const pill = (s, y, a) => { if (a <= 0) return; c.globalAlpha = a; c.font = "600 16px 'Golos Text',sans-serif"; const w = c.measureText(s).width + 40; box(180 - w / 2, y, w, 36, 18, 'rgba(18,18,18,.82)'); text(s, 180, y + 19, 16, '#ffc531'); c.globalAlpha = 1; };
const blink = (t, a, b) => E(t, a, a + .15) * (1 - E(t, b, b + .3));
const burnt = q => q <= 0 ? 1 : q < .4 ? 1 + .15 * q / .4 : Math.max(0, 1.15 * (1 - (q - .4) / .6));   // swells, then goes

/* ---------- Classic: rows are strings, a digit is a stone ---------- */
const at = (r, x) => r[x] === '.' ? -1 : +r[x];
function field(rows, H, ox, oy, st, px, o = {}) {
  const e = (st - px) / 2;
  for (let y = 0; y < H; y++) for (let x = 0; x < 10; x++) box(ox + x * st + e, oy + y * st + e, px, px, px / 6, o.ghost?.some(p => p[0] === x && p[1] === y) ? '#3c3c3c' : '#1e1e1e');
  o.under?.(); rows.forEach((r, i) => { const y = H - rows.length + i, z = o.z ? x => o.z(x, y) : () => 1, d = o.dy ? o.dy(y) : 0; for (let x = 0; x < 10; x++) if (at(r, x) >= 0) gem(at(r, x), ox + x * st + e, oy + (y + d) * st + e, px, z(x)); });
}
const piece = (p, id, x, y, ox, oy, st, px) => { for (const [i, j] of p) if (y + j >= 0) gem(id, ox + (x + i) * st + (st - px) / 2, oy + (y + j) * st + (st - px) / 2, px); };
const shift = (p, x, y) => p.map(([i, j]) => [i + x, j + y]);
function ring(dir, k) {
  const x = 180, y = 300, v = {left: [-1, 0], right: [1, 0], down: [0, 1]}[dir] || [0, 0]; disc(x, y, 60, 'rgba(50,50,50,.5)', 'rgba(143,143,143,.5)');
  for (const [n, a, b] of [['left', -1, 0], ['right', 1, 0], ['down', 0, 1]]) icon(n, x + a * 43, y + b * 43, dir === n ? 26 : 21, dir === n ? '#ffc531' : '#b5b5b5');
  disc(x + v[0] * 28 * k, y + v[1] * 28 * k, 25, '#4a4a4a', 'rgba(143,143,143,.6)'); finger(x + v[0] * 28 * k, y + v[1] * 28 * k, !!dir, .9);
}
const button = (n, x, y, r, on) => { disc(x, y, r, on ? '#3c3c3c' : '#282828'); icon(n, x, y, 24, on ? '#ededed' : '#b5b5b5'); };
const T = [[1, 0], [0, 1], [1, 1], [2, 1]], L = [[2, 0], [0, 1], [1, 1], [2, 1]], S = [[1, 0], [2, 0], [0, 1], [1, 1]], quarter = p => p.map(([x, y]) => [2 - y, x]);
const count = (t, a, step, n) => Math.min(n, Math.max(0, Math.floor((t - a) / step) + 1));
const C1 = t => {
  const l = count(t, .6, .22, 3), r = count(t, 1.9, .22, 4), d = count(t, 3.4, .08, 9), y = Math.min(7, Math.floor(Math.min(t, 3.4) / 1.1) + d), dir = t > .5 && t < 1.4 ? 'left' : t > 1.8 && t < 2.9 ? 'right' : t > 3.3 && t < 4.2 ? 'down' : null;
  const k = dir === 'left' ? E(t, .5, .6) : dir === 'right' ? E(t, 1.8, 1.9) : E(t, 3.3, 3.4), x = 3 - l + r;
  field(['.33.....1.', '.334...411'], 9, 60, 0, 24, 22, {ghost: x === 4 ? shift(T, 4, 7) : null}); piece(T, 5, x, Math.min(y, 7), 60, 0, 24, 22); ring(dir, k);
};
const C2 = t => {
  const n = (t > .9) + (t > 1.9), p = n === 0 ? L : n === 1 ? quarter(L) : quarter(quarter(L)), low = t > 3.2, y = low ? 6 : Math.min(2, Math.floor(t / 1.3));
  const hit = t > .85 && t < 1.05 || t > 1.85 && t < 2.05, hit2 = t > 3.15 && t < 3.4, k = E(t, 2.2, 3);
  field(['44........', '043.62333.'], 9, 60, 0, 24, 22, {ghost: n === 2 ? shift(p, 3, 6) : null}); piece(p, 1, 3, y, 60, 0, 24, 22);
  button('rot', 232, 286, 36, hit); button('drop', 140, 318, 30, hit2); finger(mix(240, 148, k), mix(296, 326, k), hit || hit2, .9);
};
const ROWS3 = ['.33.......', '1335.22.4.', '4466110.55', '0221554.33', '6611322.40', '5540066.12'];
const C3 = t => {
  const b = t - 1.75, gone = b > .6, y = t < 1.3 ? Math.floor(t / .45) : 10, I = [[7, 0], [7, 1], [7, 2], [7, 3]], hot = y => y >= 10, q = E(b, .45, .7);
  field(b < 0 ? ROWS3 : ROWS3.map((r, i) => i < 2 ? r : r.replace('.', '3')), 14, 60, 12, 24, 22, {ghost: b < 0 ? shift(I, 0, 10) : null, z: (x, y) => hot(y) && b >= 0 ? burnt((b - Math.abs(x - 7) * .03) / .3) : 1, dy: y => hot(y) || b < 0 ? 0 : 4 * q});
  if (b < 0) piece(I, 3, 0, y, 60, 12, 24, 22); pill(tr('Четыре линии') + ' · +800', 96, blink(b, .05, 1.8));
};
const C4 = t => {
  const land = t > 4.4, y = land ? 9 : Math.floor(t / .44) - 1, z = land ? Math.floor((t - 4.4) / .44) : -9;
  field(['.......66.', '.....64422', '.331150442'], 12, 30, 6, 30, 27, {ghost: land ? null : shift(S, 3, 9), under: () => text(num(12480), 180, 37, 28, '#ededed')});
  piece(S, 0, 3, y, 30, 6, 30, 27); if (z >= 0) piece([[0, 0], [1, 0], [0, 1], [1, 1]], 2, 4, z - 1, 30, 6, 30, 27);
  button('pause', 60, 36, 24); box(252, 12, 72, 48, 24, '#282828'); const nx = land ? T : [[0, 0], [1, 0], [0, 1], [1, 1]], w = land ? 3 : 2; for (const [i, j] of nx) gem(land ? 5 : 2, 288 - w * 6 + i * 12, 24.5 + j * 12, 11);
};

/* ---------- Arcade and Bomb: a board 10 x 7 and a list of moves; the pictures play the moves by the rules ---------- */
const BW = 10, BH = 7, CELL = 36, X0 = 0, TX = 12, TY = 268, P = {
  I: [[0, 0], [1, 0], [2, 0], [3, 0]], i: [[0, 0], [0, 1], [0, 2], [0, 3]], O: [[0, 0], [1, 0], [0, 1], [1, 1]], T: [[0, 0], [1, 0], [2, 0], [1, 1]], L: [[2, 0], [0, 1], [1, 1], [2, 1]], S: [[1, 0], [2, 0], [0, 1], [1, 1]], J: [[0, 0], [0, 1], [1, 1], [2, 1]]};
const span = p => [Math.max(...p.map(a => a[0])) + 1, Math.max(...p.map(a => a[1])) + 1];
const turned = p => { const h = span(p)[1]; return p.map(([x, y]) => [h - 1 - y, x]); };
const room = (b, p) => { for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) if (p.every(([i, j]) => x + i < BW && y + j < BH && b[(y + j) * BW + x + i] < 0)) return true; return false; };
const look = (b, p) => { if (room(b, p)) return 1; for (let i = 0; i < 3; i++) { p = turned(p); if (room(b, p)) return .5; } return 0; };   // 1 fits, .5 only after a turn, 0 not at all
function scene(o) {   // o: rows, tray, moves [slot, x, y, turns], bombs [x, y, timer], add
  let b = o.rows.join('').split('').map(v => v === '.' ? -1 : +v), tray = o.tray.map(([k, g]) => ({p: P[k], g})), bombs = (o.bombs || []).map(([x, y, t]) => ({i: y * BW + x, t})), combo = 0; const add = (o.add || []).slice(), steps = [];
  for (const [n, x, y, turns = 0] of o.moves) {
    const s = {b, tray, bombs, n, x, y, turns, fit: tray.map(q => look(b, q.p))}; let p = tray[n].p; for (let i = 0; i < turns; i++) p = turned(p);
    b = b.slice(); s.cells = p.map(([i, j]) => (y + j) * BW + x + i); s.cells.forEach(i => { b[i] = tray[n].g; }); s.p = p; s.after = b; s.lines = [];
    for (let r = 0; r < BH; r++) s.lines.push([...Array(BW)].map((_, i) => r * BW + i)); for (let q = 0; q < BW; q++) s.lines.push([...Array(BH)].map((_, i) => i * BW + q)); s.lines = s.lines.filter(l => l.every(i => b[i] >= 0));
    s.burn = new Set(s.lines.flat()); b = b.map((v, i) => s.burn.has(i) ? -1 : v); const safe = bombs.filter(q => s.burn.has(q.i)).length; bombs = bombs.filter(q => !s.burn.has(q.i)).map(q => ({...q, t: q.t - 1}));
    combo = s.lines.length ? combo + 1 : 0; s.gain = 40 + 100 * s.lines.length ** 2 * Math.max(1, combo) + 100 * safe; s.combo = combo; s.safe = safe; s.next = bombs; s.boom = bombs.find(q => q.t <= 0); s.open = b;
    tray = tray.filter((_, i) => i !== n); const [k, g] = add.shift() || ['O', 2]; tray.push({p: P[k], g}); s.trayNext = tray; s.fitNext = tray.map(q => look(b, q.p)); steps.push(s);
  }
  const PRE = .65, D = 2.1, len = s => s.turns * PRE + D + (s.burn.size ? .5 : 0); let total = 0; for (const s of steps) { s.at = total; total += len(s); }
  const draw = time => {
    const s = steps.filter(q => q.at <= time).pop(), pre = s.turns * PRE, all = time - s.at, t = all - pre, put = 1.35, down = t >= put, h = t - put, boomed = s.boom && h > .45, b = down ? s.after : s.b, bs = down ? s.next : s.bombs;
    const near = t > .85 && !down, sx = TX + s.n * 116 + 52, sy = TY + 52, [w, hh] = span(s.p), tx = X0 + (s.x + w / 2) * CELL, ty = (s.y + hh) * CELL + 30, k = E(t, .35, 1.1), fx = mix(sx, tx, k), fy = mix(sy, ty, k);
    c.save(); if (boomed && h < .85) c.translate(Math.sin(h * 70) * 5, Math.cos(h * 83) * 4);
    for (let i = 0; i < BW * BH; i++) {
      const x = X0 + i % BW * CELL + 1.5, y = Math.floor(i / BW) * CELL + 1.5, m = bs.find(q => q.i === i) || (down && s.bombs.find(q => q.i === i)), gone = down && s.burn.has(i) ? burnt((h - .1 - (i % BW + Math.floor(i / BW)) * .014) / .32) : 1, live = m && !(down && s.burn.has(i)) && !(boomed && m.t <= 0);
      box(x, y, 33, 33, 5, live ? m.t <= 3 ? '#ff4d6d' : '#6b2433' : near && s.cells.includes(i) ? '#3c3c3c' : near && s.burn.has(i) ? '#323232' : '#1e1e1e');
      if (m) { if (boomed && m.t <= 0) continue; if (art.a && gone > 0) { const n = 33 * gone, d = (33 - n) / 2; c.drawImage(art.a, 0, 59 * art.k, 33 * art.k, 33 * art.k, x + d, y + d, n, n); } if (live) { c.shadowColor = '#000'; c.shadowBlur = 4; text(m.t, x + 15.5, y + 21, 15, '#fff'); c.shadowBlur = 0; } }
      else if (b[i] >= 0) gem(b[i], x, y, 33, gone);
    }
    if (boomed && h < 1.05) { const q = (h - .45) / .6, r = 40 + 190 * E(q, 0, .6), x = X0 + (s.boom.i % BW + .5) * CELL, y = (Math.floor(s.boom.i / BW) + .5) * CELL, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(.3, '#ffe38a'); g.addColorStop(.6, '#ff9a3c'); g.addColorStop(1, 'rgba(255,154,60,0)'); c.globalAlpha = 1 - E(q, .35, 1); disc(x, y, r, g); c.globalAlpha = 1; }
    c.restore();
    if (boomed && h > .7) { c.fillStyle = `rgba(18,18,18,${.6 * E(h, .7, 1.2)})`; c.fillRect(0, 0, PW, 254); }
    box(0, TY - 12, PW, 116, 12, '#1e1e1e'); c.save(); c.beginPath(); c.rect(6, TY - 12, PW - 12, 116); c.clip();
    (down ? s.trayNext : s.tray).forEach((q, n) => {
      const dx = down && n >= s.n ? 116 * (1 - E(h, 0, .32)) : 0, x = TX + n * 116 + dx, me = !down && n === s.n, made = me ? count(all, .45, PRE, s.turns) : 0; let p = q.p; for (let i = 0; i < made; i++) p = turned(p);
      box(x, TY, 104, 92, 6, '#282828'); const fit = !o.spin ? 1 : me && made ? 1 : (down ? s.fitNext : s.fit)[n], [w, h2] = span(p);
      if (!(me && t > .3)) for (const [i, j] of p) gem(q.g, x + 52 - w * 12 + i * 24 + 1, TY + 46 - h2 * 12 + j * 24 + 1, 22, 1, [.3, .55, 1][fit * 2]); if (o.spin && w !== h2) icon('rot', x + 86, TY + 74, 20, ['#5a5a5a', '#ffc531', '#b5b5b5'][fit * 2]);
    }); c.restore();
    if (!down && t > .3) for (const [i, j] of s.p) { const z = E(t, .3, .45); gem(s.tray[s.n].g, Math.min(PW - w * CELL / 2, Math.max(w * CELL / 2, fx)) - w * CELL / 2 + i * CELL + 1.5, fy - hh * CELL - 30 * z + j * CELL + 1.5, 33, mix(.6, 1, z)); }
    const tap = all < pre && all % PRE > .4 && all % PRE < .55; finger(down ? tx : fx, down ? ty : fy, tap || (t > .25 && !down), down ? 1 - E(h, .1, .35) : E(all, 0, .2));
    if (s.lines.length) pill((s.safe ? tr('Обезврежено') + ' · ' : s.combo > 1 ? `${tr('Комбо')} ×${s.combo} · ` : '') + '+' + num(s.gain), 12, blink(h, .05, 1));
  };
  draw.len = total + (o.hold || .3); draw.steps = steps; return draw;
}
const A1 = scene({rows: ['..........', '..........', '..........', '..........', '3.........', '3.....11..', '33...5511.'], tray: [['L', 5], ['O', 2], ['i', 4]], moves: [[1, 2, 5], [0, 7, 3]], add: [['S', 6], ['T', 3]]});
const A2 = scene({rows: ['.......2..', '.......2..', '4......2..', '44.....2..', '333311...0', '6.........', '66.....4..'], tray: [['S', 3], ['i', 6], ['T', 5]], moves: [[2, 6, 4]], add: [['O', 0]], hold: .8});
const A3 = scene({rows: ['..........', '..........', '..........', '5.........', '444..11662', '00553...11', '336644....'], tray: [['I', 3], ['T', 5], ['O', 2]], moves: [[0, 6, 6], [0, 5, 5], [0, 3, 3]], add: [['L', 0], ['S', 1], ['i', 4]], hold: .6});
const B1 = scene({rows: ['..........', '..........', '..........', '......5...', '33...55...', '33..665..0', '3.44.650.0'], tray: [['O', 4], ['T', 2], ['L', 1]], bombs: [[5, 4, 3]], moves: [[0, 8, 0], [0, 1, 1], [0, 7, 2]], add: [['S', 3], ['O', 6], ['i', 5]], hold: 1.2});
const B2 = scene({rows: ['..........', '..........', '..........', '0.........', '00.1......', '332256...1', '3.22155.4.'], tray: [['O', 6], ['T', 4], ['L', 2]], bombs: [[2, 5, 4]], moves: [[1, 6, 5]], add: [['i', 0]], hold: .8});
const B3 = scene({spin: true, rows: ['3.551.1662', '315.5.6622', '11440.0.22', '.4440.0225', '55.6601331', '5566003.3.', '1.66.0.3.3'], tray: [['I', 3], ['O', 1], ['S', 2]], bombs: [[5, 5, 5]], moves: [[0, 5, 0, 1]], add: [['T', 5]], hold: .8});

const STEPS = {
  classic: [[C1, 5, 'Кольцо', 'Ведите палец влево или вправо, и фигура сдвинется. Вниз она падает быстрее.'], [C2, 4.4, 'Поворот и сброс', 'Стрелка по кругу поворачивает фигуру. Двойная стрелка сразу бросает её на дно.'], [C3, 4.4, 'Соберите линию', 'Полная линия исчезает. Больше всего очков дают четыре сразу. Каждые 10 линий игра ускоряется.'], [C4, 6.2, 'Режим эксперта', 'Поле крупнее, и видна только одна следующая фигура. Рекорд считается отдельно.']],
  arcade: [[A1, 0, 'Перетащите фигуру', 'Возьмите любую из трёх фигур и поставьте на поле. Поворачивать их здесь нельзя.'], [A2, 0, 'Соберите линию', 'Заполните ряд или столбец целиком, и он исчезнет. Два сразу дают больше очков.'], [A3, 0, 'Комбо', 'Убирайте линии несколько ходов подряд, и очки умножатся. Игра закончится, когда ни одну фигуру некуда поставить.']],
  bomb: [[B1, 0, 'Следите за таймером', 'Цифра на бомбе показывает, сколько ходов осталось. На нуле она взорвётся, и игра закончится.'], [B2, 0, 'Погасите бомбу', 'Соберите линию, которая проходит через бомбу. За это дают дополнительные очки.'], [B3, 0, 'Поворачивайте фигуры', 'Коснитесь фигуры в лотке, и она повернётся. Это не ход. Золотая стрелка: фигура войдёт только после поворота.']]
};
let mode = 'classic', n = 0, live = false, from = 0, scale = 1;
function paint(t) { const [f, d] = STEPS[mode][n]; c.setTransform(scale, 0, 0, scale, 0, 0); c.clearRect(0, 0, PW, PH); f(t % (f.len || d)); }
function frame(now) { if (!live) return; if (!from) from = now; paint(calm.matches ? 1.2 : (now - from) / 1000); if (!calm.matches) requestAnimationFrame(frame); }
function go(m, i) {
  const all = STEPS[m]; mode = m; n = Math.min(all.length - 1, Math.max(0, i)); from = 0; for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.m === m);
  $('name').textContent = tr(all[n][2]); $('text').textContent = tr(all[n][3]); $('go').textContent = tr(n < all.length - 1 ? 'Дальше' : 'Играть'); cv.setAttribute('aria-label', tr(all[n][2]));
  $('dots').innerHTML = all.map((_, i) => `<button data-i="${i}" aria-label="${tr('Шаг')} ${i + 1}" ${i === n ? 'aria-current="step"' : ''}><i></i></button>`).join(''); if (calm.matches) requestAnimationFrame(frame);
}
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.m, 0); };
$('dots').onclick = e => { const b = e.target.closest('button'); if (b) go(mode, +b.dataset.i); };
$('go').onclick = () => n < STEPS[mode].length - 1 ? go(mode, n + 1) : App.go(mode);
let sx = null; const root = document.getElementById('howto');
root.addEventListener('pointerdown', e => { sx = e.target.closest('button') ? null : e.clientX; });
root.addEventListener('pointerup', e => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 40) go(mode, n + (d < 0 ? 1 : -1)); });
addEventListener('keydown', e => { if (!live) return; if (e.code === 'ArrowRight') go(mode, n + 1); if (e.code === 'ArrowLeft') go(mode, n - 1); });
App.add('howto', {
  show() { live = true; go('classic', 0); if (!calm.matches) requestAnimationFrame(frame); }, hide() { live = false; },
  fit() { scale = App.px * {phone: 1, tall: 1.25, wide: 1.45}[App.mode]; cv.width = Math.round(PW * scale); cv.height = Math.round(PH * scale); const k = Math.min(3, Math.max(1, Math.ceil(scale - .01))); if (art.k !== k) { art.k = k; art.a = art.c = null; for (const s of ['a', 'c']) { const im = new Image(); im.onload = () => { if (art.k === k) { art[s] = im; if (live && calm.matches) paint(1.2); } }; im.src = `img/${s}_${k}x.png`; } } if (live && calm.matches) paint(1.2); }
});
window.Howto = {pic: (m, i, t) => { mode = m; n = i; paint(t); return cv; }, go, paint, STEPS, stop: () => { live = false; }};   // for tests
}
