// 0X tanıtım sitesi açılış prototipi: ziyaretçi parça ölçüsünü yazar, levha gerçek 0X Cut motoruyla
// canlı kesilir, fire sayacı düşer. Her şey tarayıcıda; hiçbir ölçü sunucuya gitmez.
import { planPanels } from './engine.js';

const KERF = 3.2;
const MAX_Q = 60;
const MAX_PIECES = 150;
const MAX_ROWS = 4;
const MAX_DIM = 5000;
const SHOWN = 4;
// Renk az: levha koyu, parçalar sıcak nötr tonlar, tek vurgu turuncu kesim çizgisi.
const TONES = ['#EDE6DA', '#D8CCB8', '#C4B49C', '#E6D6BC'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';

const rows = [
  { q: 4, l: 1200, w: 600 },
  { q: 6, l: 580, w: 400 },
  { q: 6, l: 300, w: 250 },
];
const board = { l: 2800, w: 2070 };

// ---- düzenleyici -------------------------------------------------------------------------------
function int(s, max) {
  const v = parseInt(String(s).replace(/[^\d]/g, ''), 10);
  return Number.isFinite(v) ? Math.min(v, max) : 0;
}
function numInput(value, cls, label, onChange) {
  const i = document.createElement('input');
  i.className = 'num ' + cls;
  i.inputMode = 'numeric';
  i.value = value;
  i.setAttribute('aria-label', label);
  i.addEventListener('input', () => onChange(i.value));
  // Odaktayken tekerlek ölçüyü 10'ar (adette 1'er) değiştirir: kurcalamak kolay olsun.
  i.addEventListener('wheel', (e) => {
    if (document.activeElement !== i) return;
    e.preventDefault();
    const step = cls === 'q' ? 1 : 10;
    const v = Math.max(0, (parseInt(i.value, 10) || 0) + (e.deltaY < 0 ? step : -step));
    i.value = v;
    onChange(String(v));
  }, { passive: false });
  return i;
}
function drawRows() {
  const box = $('rows');
  box.textContent = '';
  rows.forEach((r, k) => {
    const row = document.createElement('div');
    row.className = 'row';
    const t = (s) => row.append(document.createTextNode(s));
    row.append(numInput(r.q, 'q', `Quantity, size ${k + 1}`, (v) => { r.q = int(v, MAX_Q); schedule(); }));
    t(' pcs of ');
    row.append(numInput(r.l, 'l', `Length, size ${k + 1}`, (v) => { r.l = int(v, MAX_DIM); schedule(); }));
    t(' × ');
    row.append(numInput(r.w, 'w', `Width, size ${k + 1}`, (v) => { r.w = int(v, MAX_DIM); schedule(); }));
    t(' mm');
    if (rows.length > 1) {
      const x = document.createElement('button');
      x.className = 'x';
      x.type = 'button';
      x.textContent = '×';
      x.setAttribute('aria-label', `Remove size ${k + 1}`);
      x.onclick = () => { rows.splice(k, 1); drawRows(); schedule(); };
      row.append(x);
    }
    box.append(row);
  });
  $('add').hidden = rows.length >= MAX_ROWS;
}
$('add').onclick = () => {
  rows.push({ q: 2, l: 450, w: 300 });
  drawRows();
  schedule();
  $('rows').lastChild.querySelector('.l').focus();
};
$('bl').addEventListener('input', (e) => { board.l = int(e.target.value, 6000); schedule(); });
$('bw').addEventListener('input', (e) => { board.w = int(e.target.value, 3000); schedule(); });

// ---- hesap --------------------------------------------------------------------------------------
const LETTERS = 'ABCD';
function input() {
  const parts = rows
    .map((r, k) => ({ label: LETTERS[k], length: r.l, width: r.w, quantity: r.q, grain: false }))
    .filter((p) => p.length > 0 && p.width > 0 && p.quantity > 0);
  return {
    sheet: { length: board.l, width: board.w, grain: false },
    parts, kerf: KERF, trim: 0, minOffcutLength: 200, minOffcutWidth: 100,
  };
}
/** "Elle düz sıralar": parçalar yazıldığı sırayla, döndürmeden soldan sağa dizilir; sığmayınca yeni sıra, yeni levha. */
function byHand(inp) {
  const L = inp.sheet.length, W = inp.sheet.width;
  let boards = 1, x = 0, y = 0, rowH = 0;
  for (const p of inp.parts) {
    if (p.length > L || p.width > W) return Infinity;
    for (let i = 0; i < p.quantity; i++) {
      if (x > 0 && x + p.length > L) { y += rowH + KERF; x = 0; rowH = 0; }
      if (y + p.width > W) { boards++; x = 0; y = 0; rowH = 0; }
      x += p.length + KERF;
      rowH = Math.max(rowH, p.width);
    }
  }
  return boards;
}

let timer = 0;
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(run, 280);
}
let gen = 0;
function run() {
  const my = ++gen;
  const inp = input();
  const pieces = inp.parts.reduce((s, p) => s + p.quantity, 0);
  if (!(inp.sheet.length > 0 && inp.sheet.width > 0)) return idle('Type a board size.');
  if (!pieces) return idle('Type at least one part.');
  if (pieces > MAX_PIECES) return idle(`Up to ${MAX_PIECES} pieces here — the app has no limit.`);
  let r;
  try { r = planPanels(inp); } catch (e) { return idle('Could not plan that. Check the sizes.'); }
  show(r, inp, byHand(inp), my);
}
function idle(msg) {
  gen++;
  $('boards').textContent = '';
  for (const id of ['s-boards', 's-waste', 's-off', 's-cuts']) $(id).textContent = '–';
  $('compare').textContent = msg;
}

// ---- çizim ve canlandırma -----------------------------------------------------------------------
function el(name, attrs, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.append(e);
  return e;
}
function sheetSvg(s, idx) {
  const L = s.length, W = s.width;
  const svg = el('svg', { viewBox: `0 0 ${L} ${W}`, role: 'img', 'aria-label': `Board ${idx + 1}: ${s.placements.length} parts` });
  const defs = el('defs', {}, svg);
  const pat = el('pattern', { id: 'h' + idx, patternUnits: 'userSpaceOnUse', width: 40, height: 40, patternTransform: 'rotate(45)' }, defs);
  el('rect', { width: 40, height: 40, fill: '#121418' }, pat);
  el('rect', { width: 5, height: 40, fill: '#1b1e23' }, pat);
  el('rect', { width: L, height: W, fill: `url(#h${idx})`, stroke: '#34363b', 'stroke-width': 4 }, svg);
  const fs = Math.max(L, W) / 46;
  const sw = Math.max(L, W) / 280;
  const offs = s.offcuts.map((o) => {
    const g = el('g', { opacity: 0 }, svg);
    el('rect', {
      x: o.x + sw / 2, y: o.y + sw / 2, width: Math.max(0, o.length - sw), height: Math.max(0, o.width - sw),
      fill: 'rgba(242,239,233,.05)', stroke: 'rgba(242,239,233,.6)', 'stroke-width': sw, 'stroke-dasharray': `${sw * 4} ${sw * 3}`,
    }, g);
    // Artığın üstüne küçük yazı: ziyaretçi "bu parça çöp değil, saklanır" diye anlasın.
    const size = Math.min(fs * 0.8, o.width * 0.38);
    if (o.length > size * 9 && size > fs * 0.35) {
      const t = el('text', {
        x: o.x + o.length / 2, y: o.y + o.width / 2, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central',
        fill: 'rgba(242,239,233,.75)', 'font-family': 'Bahnschrift, Arial Narrow, sans-serif', 'letter-spacing': size * 0.08,
      }, g);
      t.textContent = `OFFCUT KEPT · ${Math.round(o.length)}×${Math.round(o.width)}`;
    }
    return g;
  });
  const order = s.placements.map((p, i) => i).sort((a, b) => s.placements[a].x - s.placements[b].x || s.placements[a].y - s.placements[b].y);
  const parts = order.map((i) => {
    const p = s.placements[i];
    const g = el('g', {}, svg);
    const body = el('rect', { x: p.x, y: p.y, width: p.length, height: p.width, fill: TONES[p.part % TONES.length], opacity: 0 }, g);
    const per = 2 * (p.length + p.width);
    const line = el('rect', {
      x: p.x, y: p.y, width: p.length, height: p.width, fill: 'none', stroke: '#e8772e', 'stroke-width': sw * 1.4,
      'stroke-dasharray': per, 'stroke-dashoffset': per,
    }, g);
    const own = p.rotated ? [p.width, p.length] : [p.length, p.width];
    let text = null;
    const tall = p.width > p.length * 1.4;
    const span = tall ? p.width : p.length;
    const size = Math.min(fs, (tall ? p.length : p.width) * 0.32);
    if (span > size * 5.2 && size > fs * 0.45) {
      const cx = p.x + p.length / 2, cy = p.y + p.width / 2;
      text = el('text', {
        x: cx, y: cy, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central',
        fill: '#1a1611', 'font-family': 'Bahnschrift, Arial Narrow, sans-serif', 'font-weight': 600, opacity: 0,
        transform: tall ? `rotate(-90 ${cx} ${cy})` : '',
      }, g);
      text.textContent = `${own[0]}×${own[1]}`;
    }
    return { p, body, line, text, per, sw, area: p.length * p.width };
  });
  return { svg, parts, offs, area: L * W, offArea: s.offcuts.reduce((a, o) => a + o.length * o.width, 0) };
}

// Sayaç: hedefe yumuşakça akar.
const counters = {};
function tween(id, to, fmt) {
  const c = counters[id] || (counters[id] = { v: to, to, raf: 0 });
  c.to = to;
  if (reduce) { c.v = to; $(id).textContent = fmt(to); return; }
  cancelAnimationFrame(c.raf);
  const step = () => {
    c.v += (c.to - c.v) * 0.16;
    if (Math.abs(c.to - c.v) < 0.05) c.v = c.to;
    $(id).textContent = fmt(c.v);
    if (c.v !== c.to) c.raf = requestAnimationFrame(step);
  };
  step();
}
const pct = (v) => Math.round(v) + '%';
const whole = (v) => String(Math.round(v));

function show(r, inp, hand, my) {
  const box = $('boards');
  box.textContent = '';
  const shown = r.sheets.slice(0, SHOWN);
  box.className = 'boards n' + Math.min(shown.length, 4);
  const sheets = shown.map((s, i) => {
    const fig = document.createElement('figure');
    fig.className = 'sheet';
    fig.style.margin = '0';
    const d = sheetSvg(s, i);
    fig.append(d.svg);
    const cap = document.createElement('figcaption');
    cap.textContent = `Board ${i + 1} · ${s.length} × ${s.width} mm · ${Math.round(s.utilization * 100)}% used`;
    fig.append(cap);
    box.append(fig);
    return d;
  });
  if (r.sheets.length > SHOWN) {
    const more = document.createElement('p');
    more.className = 'more';
    more.textContent = `+ ${r.sheets.length - SHOWN} more boards`;
    box.append(more);
  }
  if (r.unplaced.length) {
    const w = document.createElement('p');
    w.className = 'warn';
    w.textContent = r.unplaced.map((u) => `Part ${u.label} is bigger than the board.`).join(' ');
    box.append(w);
  }

  // Son değerler (0X Cut'la aynı tanım): fire = 100 − kullanılan − saklanan artık.
  const total = r.totalArea || 1;
  const used = (r.usedArea / total) * 100;
  const off = Math.min((r.offcutArea / total) * 100, 100 - used);
  const waste = r.sheetCount ? Math.max(0, 100 - used - off) : 0;
  $('s-boards').textContent = r.sheetCount;
  $('s-cuts').textContent = r.cutCount;
  tween('s-off', 0, pct);
  tween('s-waste', 100, pct);
  compare(r, hand);

  const shownArea = sheets.reduce((a, d) => a + d.area, 0) || 1;
  const all = sheets.flatMap((d) => d.parts);
  const n = all.length;
  const stepMs = reduce ? 0 : Math.max(28, Math.min(150, 1700 / Math.max(n, 1)));
  const cutMs = reduce ? 0 : stepMs * 2.2;
  let placed = 0;
  all.forEach((it, k) => {
    setTimeout(() => {
      if (my !== gen) return;
      if (reduce) {
        it.line.setAttribute('stroke-dashoffset', 0);
      } else {
        it.line.animate([{ strokeDashoffset: it.per }, { strokeDashoffset: 0 }], { duration: cutMs, easing: 'linear', fill: 'forwards' });
      }
      setTimeout(() => {
        if (my !== gen) return;
        it.body.setAttribute('opacity', 1);
        if (!reduce) it.body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
        it.line.setAttribute('stroke', '#0b0c0f');
        it.line.setAttribute('stroke-width', it.sw * 0.7);
        if (it.text) it.text.setAttribute('opacity', 1);
        placed += it.area;
        // Gösterilen levhalarda henüz parça düşmeyen alan: fire sayacı her parçayla düşer.
        tween('s-waste', Math.max(waste, 100 - (placed / shownArea) * 100), pct);
      }, cutMs);
    }, k * stepMs);
  });
  setTimeout(() => {
    if (my !== gen) return;
    for (const d of sheets) for (const o of d.offs) {
      o.setAttribute('opacity', 1);
      if (!reduce) o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    }
    tween('s-off', off, pct);
    tween('s-waste', waste, pct);
  }, n * stepMs + cutMs + 120);
}

function compare(r, hand) {
  const c = $('compare');
  c.textContent = '';
  if (!r.sheetCount) return;
  if (Number.isFinite(hand) && hand > r.sheetCount) {
    const saved = hand - r.sheetCount;
    c.innerHTML = `Cut by hand in straight rows: <b>${hand} boards</b>. 0X Cut needs <b>${r.sheetCount}</b> — ${saved} board${saved > 1 ? 's' : ''} saved.`;
  } else {
    // Elle de aynı sayıda levha çıkıyorsa kazanç artıkta: en büyük saklanan parçayı göster.
    let big = null;
    for (const s of r.sheets) for (const o of s.offcuts) if (!big || o.length * o.width > big.length * big.width) big = o;
    if (big) {
      c.innerHTML = `Straight rows fit too — but 0X Cut leaves the rest as one usable piece: <b>${Math.round(big.length)} × ${Math.round(big.width)} mm</b>.`;
    } else {
      c.textContent = 'Tight fit. Every millimetre is used.';
    }
  }
}

// ---- sahne: fareyle hafif eğim, yıldızlar ------------------------------------------------------
const tilt = $('tilt');
if (!reduce && matchMedia('(pointer: fine)').matches) {
  addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    tilt.style.setProperty('--ry', (-6 + x * 8).toFixed(2) + 'deg');
    tilt.style.setProperty('--rx', (14 - y * 8).toFixed(2) + 'deg');
  });
}
function stars() {
  const cv = $('stars');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = (cv.clientWidth || innerWidth) * dpr;
  cv.height = (cv.clientHeight || innerHeight) * dpr;
  const g = cv.getContext('2d');
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const count = Math.round((innerWidth * innerHeight) / 9000);
  for (let i = 0; i < count; i++) {
    const r = rnd() < 0.92 ? 0.6 : 1.2;
    g.globalAlpha = 0.15 + rnd() * 0.55;
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(rnd() * cv.width, rnd() * cv.height * 0.86, r * dpr, 0, Math.PI * 2);
    g.fill();
  }
}
addEventListener('resize', stars);
stars();

drawRows();
const wrap = document.querySelector(".hero-wrap");
new IntersectionObserver((es, o) => {
  if (!es.some((e) => e.isIntersecting)) return;
  o.disconnect();
  wrap.classList.add("go");
  setTimeout(run, reduce ? 0 : 700);
}, { threshold: 0.3 }).observe(wrap);
