// Sinematik bölümler: açılış perdesi, kaydırma motoru, "0" maskesi, yazı bandı,
// malzeme şeridi (gerçek motor planları), kavisli galeri, sayılar, final.
import { planPanels, planBars, planTiles } from './engine.js';

const NS = 'http://www.w3.org/2000/svg';
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const K = reduce ? 1 : 0.2; // sahne yumuşatma (60 fps'te kare başına; zamana göre ölçeklenir)
const FINE = !reduce && matchMedia('(pointer: fine)').matches;
const FONT = 'Bahnschrift, Arial Narrow, sans-serif';
const TONES = ['#EDE6DA', '#D8CCB8', '#C4B49C', '#E6D6BC'];
const $ = (id) => document.getElementById(id);
// Yenileyince en baştan başla (perde ve açılış yarıda kalmasın)
if ('scrollRestoration' in history && !location.hash) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

function el(name, attrs, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.append(e);
  return e;
}
function hatch(svg, id, size) {
  const pat = el('pattern', { id, patternUnits: 'userSpaceOnUse', width: size, height: size, patternTransform: 'rotate(45)' }, el('defs', {}, svg));
  el('rect', { width: size, height: size, fill: '#111317' }, pat);
  el('rect', { width: size / 8, height: size, fill: '#1a1d22' }, pat);
}
function text(parent, x, y, size, str, attrs = {}) {
  const t = el('text', { x, y, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': FONT, ...attrs }, parent);
  t.textContent = str;
  return t;
}
const job = (arr) => ({
  sheet: { length: 2800, width: 2070, grain: false },
  parts: arr.map(([l, w, q], i) => ({ label: String.fromCharCode(65 + i), length: l, width: w, quantity: q, grain: false })),
  kerf: 3.2, trim: 0, minOffcutLength: 200, minOffcutWidth: 100,
});

// ───────── Açılış perdesi
if (root.classList.contains('intro-on')) {
  setTimeout(() => root.classList.remove('hold'), 1250);
  setTimeout(() => { $('intro')?.remove(); root.classList.remove('intro-on'); }, 2200);
}

// ───────── Kelime kelime başlıklar
function split(node) {
  let i = 0;
  const walk = (n) => {
    for (const c of [...n.childNodes]) {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const t of c.textContent.split(/(\s+)/)) {
          if (!t) continue;
          if (/^\s+$/.test(t)) { frag.append(' '); continue; }
          const w = document.createElement('span');
          const s = document.createElement('span');
          w.className = 'w';
          s.textContent = t;
          s.style.setProperty('--i', i++);
          w.append(s);
          frag.append(w);
        }
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    }
  };
  walk(node);
}
document.querySelectorAll('[data-split]').forEach(split);

function countUp(b) {
  const to = +b.dataset.count, plus = 'plus' in b.dataset ? '+' : '';
  const t0 = performance.now(), dur = reduce ? 1 : 1600;
  const step = (now) => {
    const t = clamp((now - t0) / dur);
    b.textContent = Math.round(to * ease(t)).toLocaleString('en-US') + plus;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    const b = e.target.querySelector('[data-count]');
    if (b) countUp(b);
    io.unobserve(e.target);
  }
}, { threshold: 0.35 });
document.querySelectorAll('[data-split]:not([data-split=pin]), .numbers .n').forEach((n) => io.observe(n));

// ───────── Kaydırma motoru: her pinli bölüm 0..1 ilerleme alır, yumuşatılarak.
const scenes = [];
const addScene = (node, fn) => node && scenes.push({ node, fn, cur: null });
let vh = innerHeight;

// ───────── Yazı bandı
const mqRows = [...document.querySelectorAll('.mq-row')];
mqRows.forEach((r) => { const inn = r.firstElementChild; inn.innerHTML = inn.innerHTML.repeat(4); });
let mqW = [];
const measureMq = () => { mqW = mqRows.map((r) => r.firstElementChild.offsetWidth / 4); };
let mqx = scrollY;
function marquee(sy, k) {
  const v = sy - mqx;
  mqx += v * k;
  const skew = clamp(v * 0.025, -9, 9);
  mqRows.forEach((r, i) => {
    const w = mqW[i] || 1;
    const x = (mqx * 0.5 + i * w * 0.37) % w;
    r.style.transform = `translate3d(${i ? x - w : -x}px,0,0) skewX(${(i ? skew : -skew).toFixed(2)}deg)`;
  });
}

// ───────── "0" maskesi
function zoomScene() {
  const r = planPanels(job([[720, 560, 6], [716, 396, 8], [764, 540, 4], [400, 300, 6]]));
  const s = r.sheets[0], L = s.length, W = s.width, pad = 420;
  const svg = el('svg', { viewBox: `${-pad} ${-pad} ${L + 2 * pad} ${W + 2 * pad}`, preserveAspectRatio: 'xMidYMid slice' });
  const grid = el('g', { stroke: '#11131a', 'stroke-width': 2 }, svg);
  for (let x = -400; x <= L + 400; x += 100) el('line', { x1: x, y1: -pad, x2: x, y2: W + pad }, grid);
  for (let y = -400; y <= W + 400; y += 100) el('line', { x1: -pad, y1: y, x2: L + pad, y2: y }, grid);
  for (let x = 0; x <= L; x += 500) text(svg, x, -70, 34, String(x), { fill: '#3a3d44', 'letter-spacing': 4 });
  for (let y = 500; y <= W; y += 500) text(svg, -90, y, 34, String(y), { fill: '#3a3d44' });
  el('rect', { width: L, height: W, fill: '#0b0c0f', stroke: '#2a2c31', 'stroke-width': 4 }, svg);
  for (const o of s.offcuts) el('rect', { x: o.x + 6, y: o.y + 6, width: Math.max(0, o.length - 12), height: Math.max(0, o.width - 12), fill: 'none', stroke: 'rgba(242,239,233,.35)', 'stroke-width': 4, 'stroke-dasharray': '18 14' }, svg);
  for (const p of s.placements) {
    el('rect', { x: p.x, y: p.y, width: p.length, height: p.width, fill: '#101216', stroke: '#e8772e', 'stroke-width': 5 }, svg);
    const own = p.rotated ? [p.width, p.length] : [p.length, p.width];
    if (p.length > 260 && p.width > 120) text(svg, p.x + p.length / 2, p.y + p.width / 2, Math.min(58, p.width * 0.3), `${own[0]}×${own[1]}`, { fill: 'rgba(232,119,46,.6)', 'font-weight': 600 });
  }
  $('zscene').append(svg);
}
function zoomFrame(p) {
  const zp = clamp(p / 0.7);
  const sc = Math.pow(18, Math.pow(zp, 1.5));
  const cx = 310 + 190 * smooth(zp);
  $('zg').setAttribute('transform', `translate(${cx.toFixed(2)} 455) scale(${sc.toFixed(4)}) translate(-310 -455)`);
  $('zmask').style.opacity = 1 - clamp((zp - 0.86) / 0.14);
  $('zhint').style.opacity = 1 - clamp(zp * 6);
  const h = smooth(clamp((p - 0.58) / 0.3));
  const drift = clamp((p - 0.58) / 0.42); // sona kadar süren yavaş akış
  const scene = $('zscene');
  scene.style.transform = `scale(${(mix(0.82, 1.08, ease(zp)) + 0.12 * drift).toFixed(4)})`;
  scene.style.opacity = 1 - 0.55 * h;
  const head = document.querySelector('.zhead');
  head.style.opacity = h;
  head.style.transform = `translateY(${((1 - h) * 34 - 26 * drift).toFixed(2)}px)`;
  head.querySelector('h2').classList.toggle('in', h > 0.05);
}

// ───────── Malzeme şeridi: her panel kendi gerçek planını kaydırdıkça çizer.
const mats = [];
function stat(dl, items) {
  dl.innerHTML = '';
  return items.map(([label, value, fmt]) => {
    const d = document.createElement('div');
    d.innerHTML = `<dt>${label}</dt><dd>–</dd>`;
    dl.append(d);
    return { dd: d.querySelector('dd'), value, fmt, last: '' };
  });
}
const showStats = (list, t) => list.forEach((s) => {
  const v = s.fmt(s.value * ease(t));
  if (v !== s.last) { s.dd.textContent = v; s.last = v; }
});

// Ortak çizimler: hem malzeme şeridi hem uygulamaya dalış aynı motoru, aynı çizimi kullanır
const int = (v) => String(Math.round(v)), pct = (v) => Math.round(v) + '%';
function sheetArt(r, id, ac = '#e8772e') {
  const s = r.sheets[0], L = s.length, W = s.width;
  const svg = el('svg', { viewBox: `-20 -20 ${L + 40} ${W + 40}`, role: 'img', 'aria-label': 'Cutting plan' });
  hatch(svg, id, 40);
  el('rect', { width: L, height: W, fill: `url(#${id})`, stroke: '#34363b', 'stroke-width': 4 }, svg);
  const offs = s.offcuts.map((o) => {
    const g = el('g', { opacity: 0 }, svg);
    el('rect', { x: o.x + 5, y: o.y + 5, width: Math.max(0, o.length - 10), height: Math.max(0, o.width - 10), fill: 'rgba(242,239,233,.05)', stroke: 'rgba(242,239,233,.6)', 'stroke-width': 10, 'stroke-dasharray': '40 30' }, g);
    if (o.length > 600 && o.width > 120) text(g, o.x + o.length / 2, o.y + o.width / 2, Math.min(52, o.width * 0.35), `OFFCUT KEPT · ${Math.round(o.length)}×${Math.round(o.width)}`, { fill: 'rgba(242,239,233,.75)' });
    return g;
  });
  const parts = [...s.placements].sort((a, b) => a.x - b.x || a.y - b.y).map((p) => {
    const g = el('g', {}, svg);
    const body = el('rect', { x: p.x, y: p.y, width: p.length, height: p.width, fill: TONES[p.part % 4], opacity: 0 }, g);
    const per = 2 * (p.length + p.width);
    const line = el('rect', { x: p.x, y: p.y, width: p.length, height: p.width, fill: 'none', stroke: ac, 'stroke-width': 14, 'stroke-dasharray': per, 'stroke-dashoffset': per }, g);
    const own = p.rotated ? [p.width, p.length] : [p.length, p.width];
    const tx = p.length > 300 && p.width > 140 ? text(g, p.x + p.length / 2, p.y + p.width / 2, Math.min(64, p.width * 0.3), `${own[0]}×${own[1]}`, { fill: '#1a1611', 'font-weight': 600, opacity: 0 }) : null;
    return { body, line, tx, per };
  });
  const n = parts.length;
  return {
    svg, s,
    draw(t) {
      parts.forEach((q, k) => {
        const a = clamp((t - (k / n) * 0.72) / 0.22);
        q.body.setAttribute('opacity', (a * 0.95).toFixed(3));
        q.line.setAttribute('stroke-dashoffset', (q.per * (1 - a)).toFixed(1));
        q.line.setAttribute('stroke', a >= 1 ? '#1a1611' : ac);
        q.line.setAttribute('stroke-width', a >= 1 ? 6 : 14);
        if (q.tx) q.tx.setAttribute('opacity', a.toFixed(3));
      });
      const o = clamp((t - 0.9) / 0.1);
      offs.forEach((g) => g.setAttribute('opacity', o.toFixed(3)));
    },
  };
}
function barsArt(r, id, ac = '#e8772e') {
  const BH = 300, GAP = 150, H = r.bars.length * (BH + GAP) - GAP;
  const svg = el('svg', { viewBox: `-20 -20 6040 ${H + 40}`, role: 'img', 'aria-label': 'Profile cutting plan' });
  hatch(svg, id, 60);
  const pieces = [], extras = [];
  let kept = 0;
  r.bars.forEach((b, i) => {
    const y = i * (BH + GAP);
    el('rect', { y, width: b.length, height: BH, fill: `url(#${id})`, stroke: '#34363b', 'stroke-width': 5 }, svg);
    b.pieces.forEach((p, j) => {
      const body = el('rect', { x: p.start, y, width: 0, height: BH, fill: TONES[p.part % 4] }, svg);
      const tx = p.length > 420 ? text(svg, p.start + p.length / 2, y + BH / 2, 110, String(p.length), { fill: '#1a1611', 'font-weight': 600, opacity: 0 }) : null;
      const cx = b.cuts[j];
      const cut = cx != null ? el('line', { x1: cx, y1: y - 40, x2: cx, y2: y + BH + 40, stroke: ac, 'stroke-width': 16, opacity: 0 }, svg) : null;
      pieces.push({ body, tx, cut, len: p.length });
    });
    if (b.reusableOffcut) {
      kept += b.reusableOffcut;
      const x0 = b.length - b.reusableOffcut;
      const g = el('g', { opacity: 0 }, svg);
      el('rect', { x: x0 + 12, y: y + 12, width: b.reusableOffcut - 24, height: BH - 24, fill: 'rgba(242,239,233,.05)', stroke: 'rgba(242,239,233,.6)', 'stroke-width': 12, 'stroke-dasharray': '50 36' }, g);
      text(g, x0 + b.reusableOffcut / 2, y + BH / 2, 100, `OFFCUT KEPT · ${b.reusableOffcut}`, { fill: 'rgba(242,239,233,.8)' });
      extras.push(g);
    }
  });
  const n = pieces.length;
  return {
    svg, kept,
    draw(t) {
      pieces.forEach((q, k) => {
        const a = clamp((t - (k / n) * 0.75) / 0.2);
        q.body.setAttribute('width', (q.len * ease(a)).toFixed(1));
        if (q.tx) q.tx.setAttribute('opacity', clamp(a * 2 - 1).toFixed(3));
        if (q.cut) q.cut.setAttribute('opacity', a >= 1 ? 1 : 0);
      });
      extras.forEach((g) => g.setAttribute('opacity', clamp((t - 0.88) / 0.12).toFixed(3)));
    },
  };
}
function tileArt(r, id, W, H, ac = '#e8772e', cutFill = '#2a2018') {
  const svg = el('svg', { viewBox: `-30 -30 ${W + 60} ${H + 60}`, role: 'img', 'aria-label': 'Tile layout' });
  hatch(svg, id, 50);
  el('rect', { width: W, height: H, fill: `url(#${id})`, stroke: '#34363b', 'stroke-width': 6 }, svg);
  const ox = r.originX, oy = r.originY;
  let dmax = 1;
  const tiles = r.tiles.map((t, i) => {
    const g = el('g', { opacity: 0 }, svg);
    for (const p of t.pieces) {
      el('rect', { x: p.x, y: p.y, width: p.w, height: p.h, fill: t.full ? TONES[(i * 7) % 4] : cutFill, stroke: t.full ? '#07080b' : ac, 'stroke-width': t.full ? 10 : 8 }, g);
    }
    const c = t.tile;
    const d = Math.hypot(c.x + c.w / 2 - ox, c.y + c.h / 2 - oy);
    dmax = Math.max(dmax, d);
    g.style.transformBox = 'fill-box';
    g.style.transformOrigin = 'center';
    return { g, d };
  });
  return {
    svg,
    draw(t) {
      tiles.forEach((q) => {
        const a = clamp((t - (q.d / dmax) * 0.7) / 0.25);
        q.g.setAttribute('opacity', a.toFixed(3));
        q.g.style.transform = `scale(${(0.7 + 0.3 * ease(a)).toFixed(3)})`;
      });
    },
  };
}

function woodPanel() {
  const r = planPanels(job([[600, 400, 10], [800, 350, 6], [450, 300, 8]]));
  const a = sheetArt(r, 'mw');
  a.svg.setAttribute('aria-label', 'Wood cutting plan');
  $('art-wood').append(a.svg);
  const st = stat($('m-wood'), [['Boards', r.sheetCount, int], ['Used', r.utilization * 100, pct], ['Cuts', r.cutCount, int]]);
  mats.push((t) => { a.draw(t); showStats(st, t); });
  return a.s;
}

const BARS = (parts) => ({ stock: { length: 6000 }, parts: parts.map(([l, q], i) => ({ label: 'ABCD'[i], length: l, quantity: q })), kerf: 3, trim: 0, minOffcutLength: 300 });
function barsPanel() {
  const r = planBars(BARS([[1200, 8], [850, 10], [560, 8], [380, 12]]));
  const a = barsArt(r, 'mb');
  $('art-bars').append(a.svg);
  const st = stat($('m-bars'), [['Bars', r.barCount, int], ['Used', r.utilization * 100, pct], ['Offcut kept', a.kept / 1000, (v) => v.toFixed(1) + ' m']]);
  mats.push((t) => { a.draw(t); showStats(st, t); });
}

function bendPanel() {
  const a = formArt('mt', '#2dd4bf');
  $('art-bend').append(a.svg);
  const st = stat($('m-bend'), a.stats);
  mats.push((t) => { a.draw(t); showStats(st, t); });
}

function cncPanel(s) {
  const L = s.length, W = s.width;
  const svg = el('svg', { viewBox: `-60 -60 ${L + 120} ${W + 120}`, role: 'img', 'aria-label': 'CNC toolpath' });
  el('rect', { width: L, height: W, fill: '#0b0c0f', stroke: '#34363b', 'stroke-width': 4 }, svg);
  const order = [...s.placements].sort((a, b) => a.x - b.x || a.y - b.y);
  const f = (v) => v.toFixed(1);
  const lines = ['%', '(0X Cut - toolpath preview)', 'G21 G90 G17', 'M3 S18000', 'G0 Z5.0'];
  let d = '', travel = 'M0 0', len = 0;
  for (const p of order) {
    const x0 = p.x, y0 = p.y, x1 = p.x + p.length, y1 = p.y + p.width;
    el('rect', { x: x0, y: y0, width: p.length, height: p.width, fill: '#101216', stroke: '#24262b', 'stroke-width': 4 }, svg);
    travel += ` L${x0} ${y0}`;
    d += `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
    lines.push(`G0 X${f(x0)} Y${f(y0)}`, 'G1 Z-18.0 F600', `G1 X${f(x1)} F2400`, `G1 Y${f(y1)}`, `G1 X${f(x0)}`, `G1 Y${f(y0)}`, 'G0 Z5.0');
    len += 2 * (p.length + p.width);
  }
  lines.push('M5', 'G0 X0 Y0', 'M30', '%');
  el('path', { d: travel, fill: 'none', stroke: '#3a3d44', 'stroke-width': 5, 'stroke-dasharray': '16 18' }, svg);
  const path = el('path', { d, fill: 'none', stroke: '#e8772e', 'stroke-width': 12, 'stroke-linejoin': 'round' }, svg);
  const gl = el('radialGradient', { id: 'spg' }, el('defs', {}, svg));
  el('stop', { offset: '0', 'stop-color': '#ffb070', 'stop-opacity': '.9' }, gl);
  el('stop', { offset: '.35', 'stop-color': '#e8772e', 'stop-opacity': '.35' }, gl);
  el('stop', { offset: '1', 'stop-color': '#e8772e', 'stop-opacity': '0' }, gl);
  const glow = el('circle', { r: 150, fill: 'url(#spg)', opacity: 0 }, svg);
  const dot = el('circle', { r: 30, fill: '#fff', stroke: '#e8772e', 'stroke-width': 12, opacity: 0 }, svg);
  $('art-cnc').prepend(svg);
  const total = path.getTotalLength();
  path.setAttribute('stroke-dasharray', total);
  path.setAttribute('stroke-dashoffset', total);
  const pre = $('gcode');
  let shown = -1;
  const st = stat($('m-cnc'), [['Parts', order.length, (v) => String(Math.round(v))], ['Cut path', len / 1000, (v) => v.toFixed(1) + ' m'], ['G-code lines', lines.length, (v) => String(Math.round(v))]]);
  mats.push((t) => {
    const a = clamp(t / 0.95);
    path.setAttribute('stroke-dashoffset', (total * (1 - a)).toFixed(1));
    const pt = path.getPointAtLength(total * a);
    dot.setAttribute('cx', pt.x.toFixed(1));
    dot.setAttribute('cy', pt.y.toFixed(1));
    dot.setAttribute('opacity', a > 0 && a < 1 ? 1 : 0);
    glow.setAttribute('cx', pt.x.toFixed(1));
    glow.setAttribute('cy', pt.y.toFixed(1));
    glow.setAttribute('opacity', a > 0 && a < 1 ? (0.75 + 0.25 * Math.sin(a * 900)).toFixed(2) : 0);
    const nLines = Math.round(a * lines.length);
    if (nLines !== shown) {
      shown = nLines;
      const tail = lines.slice(Math.max(0, nLines - 26), nLines);
      pre.innerHTML = tail.map((l, i) => (i === tail.length - 1 ? `<span class="hot">${l}</span>` : l)).join('\n');
    }
    showStats(st, t);
  });
}

const matCache = [];
const matH3 = [...document.querySelectorAll('.mat')].map((m) => m.querySelector('h3'));
const matNav = [...document.querySelectorAll('#mat-nav li')];
let matOn = -1;
function matFrame(p, u) {
  // Şerit hiç durmaz: her panel ekrana girerken çizilmeye başlar, ortaya geldiğinde biter.
  const N = mats.length;
  const q = u * (N - 0.7);
  const sq = clamp(q, 0, N - 0.7);
  let pos;
  if (sq >= N - 1) pos = N - 1 + (sq - (N - 1)) * 0.18; // sonda yavaş süzülme, durak yok
  else { const i0 = Math.floor(sq), f = sq - i0; pos = i0 + 0.6 * f + 0.4 * smooth(f); }
  $('track').style.transform = `translate3d(${(-pos * 100).toFixed(3)}vw,0,0)`;
  for (let i = 0; i < N; i++) {
    const lp = clamp((q - i + 0.75) / 0.85);
    if (matCache[i] === lp) continue;
    matCache[i] = lp;
    mats[i](lp);
    matH3[i]?.classList.toggle('in', lp > 0.15);
  }
  const on = Math.min(N - 1, Math.round(pos));
  if (on !== matOn) { matOn = on; matNav.forEach((li, i) => li.classList.toggle('on', i === on)); }
}

// ───────── Kavisli galeri (gerçek ekran görüntüleri)
// Uygulamalar tek yerde: Form/Join adı değişince yalnız burası değişir
const PLAY = 'https://play.google.com/store/apps/details?id=';
const APPS = {
  cut: { color: '#e8772e', rgb: '232, 119, 46', name: '0X Cut', word: 'CUT', live: true, url: PLAY + 'com.zeroxstudio.cutplan', kicker: 'live on Google Play',
    t1: 'Cut more.', t2: 'Waste less.', h2: 'Cut more.<br><em>Waste less.</em>', lede: 'Cutting plans for panels and profiles, any material. Type your sizes, get the plan. Offline.' },
  form: { color: '#2dd4bf', rgb: '45, 212, 191', dark: '#0d2622', name: '0X Form', word: 'FORM', live: true, url: PLAY + 'com.zeroxstudio.layplan', kicker: 'live on Google Play',
    t1: 'Bend it', t2: 'right first.', h2: 'Bend it<br><em>right first.</em>', lede: 'Flat length, bend deduction and press brake force for sheet metal. Offline.' },
  join: { color: '#60a5fa', rgb: '96, 165, 250', name: '0X Join', word: 'JOIN', live: true, url: PLAY + 'com.zeroxstudio.frame', kicker: 'live on Google Play',
    t1: 'Weld it.', t2: 'Know the cost.', h2: 'Weld it.<br><em>Know the cost.</em>', lede: 'Weld wire, gas and arc time; window cut lists and glass orders. Offline.' },
};
const tint = (node, k) => { node.style.setProperty('--accent', APPS[k].color); node.style.setProperty('--rgb', APPS[k].rgb); };
const LOGO = '<rect x="205" y="330" width="210" height="250" rx="78" fill="none" stroke="#f2efe9" stroke-width="60"/><polygon points="505,300 585,300 825,610 745,610" fill="#f2efe9"/><polygon points="745,300 825,300 585,610 505,610" fill="#f2efe9"/>';
const CARDS = [
  ['cut-1.webp', 'cut', 'live on Google Play'], ['form-1.webp', 'form', 'live on Google Play'], ['join-1.webp', 'join', 'live on Google Play'], ['cutplan.png', 'cut', 'cutting plans', 1],
  ['cut-2.webp', 'cut', 'live on Google Play'], ['form-2.webp', 'form', 'live on Google Play'], ['join-2.webp', 'join', 'live on Google Play'], ['form.png', 'form', 'sheet metal bending', 1],
  ['cut-3.webp', 'cut', 'live on Google Play'], ['form-3.webp', 'form', 'live on Google Play'], ['join-3.webp', 'join', 'live on Google Play'], ['join.png', 'join', 'welds & windows', 1],
];
const cards = CARDS.map(([img, app, tag, icon]) => {
  const c = document.createElement('figure');
  const name = APPS[app].name;
  c.className = 'card' + (icon ? ' icon' : '');
  c.dataset.app = app;
  tint(c, app);
  c.tabIndex = 0;
  c.setAttribute('role', 'button');
  c.setAttribute('aria-label', `Open ${name}`);
  c.innerHTML = `<img src="assets/shots/${img}" alt="" draggable="false" decoding="async"><p><b>${name}</b> · ${tag}</p>`;
  $('ring').append(c);
  return c;
});
// Galerinin üstünde seçici: her uygulamanın başında 0X logosu
const pick = document.createElement('div');
pick.className = 'g-pick';
pick.setAttribute('role', 'group');
pick.setAttribute('aria-label', 'Open an app');
for (const k in APPS) {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.app = k;
  tint(b, k);
  b.innerHTML = `<svg viewBox="175 300 650 310" aria-hidden="true">${LOGO}</svg><span>${APPS[k].word}</span>`;
  pick.append(b);
}
document.querySelector('.g-head').append(pick);
let R = 800;
const layoutGallery = () => { R = clamp(innerWidth * 0.58, 380, 920); };
let spin = 0, spinV = 0, dragX = null;
function galleryFrame(p) {
  const step = 360 / cards.length;
  const rot = 40 - p * 300 + spin;
  $('ring').style.transform = `translateZ(${(R * 0.6).toFixed(0)}px)`;
  cards.forEach((c, i) => {
    let a = ((i * step + rot) % 360 + 540) % 360 - 180;
    if (Math.abs(a) > 100) { c.style.visibility = 'hidden'; return; }
    c.style.visibility = '';
    c.style.opacity = (1 - clamp((Math.abs(a) - 62) / 38)).toFixed(3);
    c.style.transform = `rotateY(${a.toFixed(2)}deg) translateZ(${(-R).toFixed(0)}px)`;
  });
}

// ───────── Final: Dünya'dan Mars'a
const ladderH2 = document.querySelector('.ladder h2');
const steps = [...document.querySelectorAll('#steps li')];
function finaleFrame(p) {
  const t = smooth(clamp(p / 0.95));
  const rim = [mix(90, 232, t), mix(160, 119, t), mix(255, 46, t)].map(Math.round).join(',');
  const ground = [mix(10, 22, t), mix(13, 11, t), mix(20, 7, t)].map(Math.round).join(',');
  const fin = $('finale'), pl = $('planet2'), giant = $('giant');
  fin.style.setProperty('--rim', `rgb(${rim})`);
  fin.style.setProperty('--ground', `rgb(${ground})`);
  pl.style.transform = `translateY(${((1 - t) * 22).toFixed(2)}vh)`;
  $('sky').style.setProperty('--glow', `rgba(${rim},${(0.18 + 0.14 * t).toFixed(3)})`);
  ladderH2.classList.toggle('in', p > 0.02);
  steps.forEach((li, i) => li.classList.toggle('on', p > 0.1 + i * 0.09));
  const g = clamp((p - 0.25) / 0.75);
  giant.style.setProperty('--gy', `${mix(0, -60, smooth(g)).toFixed(2)}%`);
  giant.style.setProperty('--go', (0.28 * g).toFixed(3));
  $('final-cta').classList.toggle('on', p > 0.62);
}

// ───────── Açılış: Dünya ufkunun arkasından dev 0X Studio doğar, kaydırınca üstünden uçulur
const openHint = document.querySelector('.opening .scroll-hint');
const born0 = performance.now() + (root.classList.contains('intro-on') ? 1300 : 250);
function openingFrame(p) {
  const b = reduce ? 1 : ease(clamp((performance.now() - born0) / 2600));
  const x = p * (0.6 + 0.4 * p);
  const g = $('giant0');
  g.style.setProperty('--gy', `${mix(0, -100, b).toFixed(2)}%`);
  g.style.setProperty('--gs', (1 + 1.4 * x * x).toFixed(3));
  g.style.setProperty('--go', (0.96 * b * (1 - x)).toFixed(3));
  $('planet0').style.transform = `translateY(${(x * 30).toFixed(2)}vh)`;
  openHint.style.opacity = (1 - clamp(x * 4)).toFixed(3);
  $('sky0').style.opacity = (1 - x * 0.7).toFixed(3);
  $('open-line').style.opacity = (clamp((b - 0.55) / 0.45) * (1 - clamp(x * 2.2))).toFixed(3);
}

// ───────── Kurulum
for (const build of [zoomScene, () => { const s = woodPanel(); barsPanel(); bendPanel(); cncPanel(s); }]) {
  try { build(); } catch (e) { console.error('[0x] scene build failed', e); }
}
layoutGallery();
addScene($('opening'), openingFrame);
addScene($('zoom'), zoomFrame);
addScene($('materials'), matFrame);
addScene($('gallery'), galleryFrame);
addScene($('finale'), finaleFrame);

const saw = $('saw');
const stars = $('stars');

// ───────── Fare: yalnız yıldızlar hafifçe kayar (paralaks)
const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
if (FINE) {
  addEventListener('pointermove', (e) => {
    ptr.x = e.clientX / innerWidth * 2 - 1;
    ptr.y = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });
}

// ───────── Yumuşak tekerlek: fare tekerleğinin 100 px'lik basamaklarını akışa çevirir
const smoothWheel = { on: false, y: scrollY, to: scrollY };
const maxY = () => Math.max(0, root.scrollHeight - innerHeight);
if (FINE) {
  addEventListener('wheel', (e) => {
    if (diveOpen) { e.preventDefault(); return; }
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
    if (!smoothWheel.on) smoothWheel.y = smoothWheel.to = scrollY;
    smoothWheel.to = clamp(smoothWheel.to + e.deltaY * unit, 0, maxY());
    smoothWheel.on = true;
  }, { passive: false });
  const stop = () => { smoothWheel.on = false; };
  addEventListener('keydown', stop);
  addEventListener('pointerdown', stop);
  addEventListener('touchstart', stop, { passive: true });
}
// Bir noktaya akarak git (malzeme menüsü vb.)
function glideTo(y) {
  y = clamp(y, 0, maxY());
  if (FINE) { if (!smoothWheel.on) smoothWheel.y = scrollY; smoothWheel.to = y; smoothWheel.on = true; }
  else scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
}
matNav.forEach((li, i) => li.addEventListener('click', () => {
  const sec = $('materials');
  const u = i / (mats.length - 0.7);
  glideTo(sec.offsetTop + u * (sec.offsetHeight - innerHeight) + 2);
}));

// ───────── Galeri: tutup çevir, bırakınca savrularak yavaşlar
const stage = document.querySelector('.g-stage');
let galleryLive = false;
if (stage && !reduce) {
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragX = e.clientX; spinV = 0; galleryLive = true;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('drag');
  });
  stage.addEventListener('pointermove', (e) => {
    if (dragX === null) return;
    const d = (dragX - e.clientX) * 0.22; // fareyle aynı yöne döner
    dragX = e.clientX; spin += d; spinV = clamp(d, -5, 5);
  });
  const up = () => { dragX = null; stage.classList.remove('drag'); };
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  const hint = document.createElement('p');
  hint.className = 'g-hint';
  hint.textContent = FINE ? 'Drag to spin · click an app to dive in' : 'Tap an app to dive in';
  stage.parentElement.append(hint);
}

// ───────── Uygulamaya dalış: adının başındaki 0X'in "0"ı büyür, içine girilir,
// uygulamanın kendi sinematiği oynar ve linkinde biter
// Hız rampaları: hızlı → ağır çekim → hızlı (araba kurgusu) ve hızlı girip yavaş oturan açılış
const FSF = (u) => 0.2 * u + 0.8 * (0.5 + 4 * Math.pow(u - 0.5, 3));
const OUT = (u) => 1 - Math.pow(1 - u, 3);
const CAM0 = { p: 1.2, rx: 0, ry: 0, rz: 0, tx: 0, ty: 0, s: 1 };
const camAt = (a, b, k) => { const c = {}; for (const n in CAM0) c[n] = mix(a[n] ?? CAM0[n], b[n] ?? CAM0[n], k); return c; };
const camCss = (c, H) => `perspective(${(c.p * H).toFixed(0)}px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) translate(${c.tx.toFixed(2)}%, ${c.ty.toFixed(2)}%) scale(${c.s.toFixed(3)})`;
// Her uygulamanın üç çekimi: asfalta yakın alçak çekim, yandan ağır çekim takip, tepeden açılış.
// Alt yazılar motorun gerçek sonuçları.
// 0X Form: U profil bükümü, uygulamanın Bend.kt formülüyle (çelik 2 mm, R2, K 0,44, 50/30/50, 1 m, V16). 1 mm = 40 birim.
function formArt(id, ac) {
  const T = 2, R = 2, K = 0.44, S = 40, a = Math.PI / 2;
  const ba = a * (R + K * T), bd = 2 * Math.tan(a / 2) * (R + T) - ba, flat = 130 - 2 * bd;
  const forceKn = 1.42 * 450 * T * T * 1 / 16;
  const svg = el('svg', { viewBox: '-2700 -2500 5400 3600', role: 'img', 'aria-label': 'Sheet metal bending' });
  hatch(svg, id, 60);
  el('rect', { x: -2700, y: 90, width: 5400, height: 520, fill: `url(#${id})`, stroke: '#34363b', 'stroke-width': 8 }, svg);
  const half = flat * S / 2, web = (30 - T) * S / 2;
  const ghost = el('rect', { x: -half, y: -T * S / 2, width: 2 * half, height: T * S, fill: 'none', stroke: 'rgba(242,239,233,.5)', 'stroke-width': 10, 'stroke-dasharray': '60 40', opacity: 0 }, svg);
  const fdim = el('g', { opacity: 0 }, svg);
  el('path', { d: `M${-half} 760 H${half} M${-half} 700 V820 M${half} 700 V820`, stroke: 'rgba(242,239,233,.7)', 'stroke-width': 10, fill: 'none' }, fdim);
  text(fdim, 0, 930, 190, `FLAT ${Math.round(flat)} mm`, { fill: '#f2efe9', 'font-weight': 600 });
  const clip = el('clipPath', { id: id + 'c' }, el('defs', {}, svg));
  const cr = el('rect', { x: 0, y: -2500, width: 0, height: 3000 }, clip);
  const g = el('g', { 'clip-path': `url(#${id}c)` }, svg);
  const part = el('path', { fill: 'none', stroke: '#D8CCB8', 'stroke-width': T * S, 'stroke-linejoin': 'round' }, g);
  const glow = [-web, web].map((x) => el('circle', { cx: x, cy: 0, r: 150, fill: ac, opacity: 0 }, svg));
  const dims = el('g', { opacity: 0 }, svg);
  const top = -(50 - T / 2) * S;
  el('path', { d: `M-1000 40 V${top} M1000 40 V${top} M-600 -420 H600`, stroke: ac, 'stroke-width': 12, fill: 'none' }, dims);
  text(dims, -1250, top / 2, 230, '50', { fill: ac, 'font-weight': 600 });
  text(dims, 1250, top / 2, 230, '50', { fill: ac, 'font-weight': 600 });
  text(dims, 0, -640, 230, '30', { fill: ac, 'font-weight': 600 });
  const press = el('g', { opacity: 0 }, svg);
  el('path', { d: 'M0 -2420 V-900 M-170 -1110 L0 -880 L170 -1110', stroke: '#f2efe9', 'stroke-width': 40, fill: 'none', 'stroke-linejoin': 'round' }, press);
  text(press, 560, -2260, 170, `${(forceKn / 9.80665).toFixed(1)} t/m`, { fill: '#f2efe9', 'font-weight': 600 });
  const L0 = half - web, L1 = (50 - T / 2) * S;
  return {
    svg,
    stats: [['Flat length', flat, (v) => v.toFixed(1) + ' mm'], ['Press force', forceKn / 9.80665, (v) => v.toFixed(1) + ' t/m'], ['Bends', 2, int]],
    caps: ['U channel · 2 mm steel', `${Math.round(flat)} mm flat length · 2 bends`, `${(forceKn / 9.80665).toFixed(1)} t press brake force · V16`],
    draw(t) {
      const h = 2700 * ease(clamp(t / 0.1));
      cr.setAttribute('x', -h); cr.setAttribute('width', 2 * h);
      const u = [clamp((t - 0.12) / 0.14), clamp((t - 0.27) / 0.14)];
      const th = u.map((k) => smooth(k) * Math.PI / 2), L = th.map((q) => mix(L0, L1, q / (Math.PI / 2)));
      part.setAttribute('d', `M${(-web - L[0] * Math.cos(th[0])).toFixed(1)} ${(-L[0] * Math.sin(th[0])).toFixed(1)} L${-web} 0 L${web} 0 L${(web + L[1] * Math.cos(th[1])).toFixed(1)} ${(-L[1] * Math.sin(th[1])).toFixed(1)}`);
      glow.forEach((c, i) => c.setAttribute('opacity', (0.55 * Math.sin(Math.PI * u[i])).toFixed(3)));
      const gh = clamp((t - 0.12) / 0.05);
      ghost.setAttribute('opacity', (0.8 * gh).toFixed(3)); fdim.setAttribute('opacity', gh.toFixed(3));
      dims.setAttribute('opacity', clamp((t - 0.47) / 0.15).toFixed(3));
      press.setAttribute('opacity', clamp((t - 0.82) / 0.12).toFixed(3));
    },
  };
}
// 0X Join: nervürlü plaka, 5 nervür × 2 yan = 10 köşe dikişi × 1 m, a 6 mm, MIG çelik (Weld.kt). 1 mm = 5 birim.
function joinArt(id, ac) {
  const leg = 6, seams = 10, area = leg * leg / 2 * 1.1, kg = area * 1 * seams * 7.85 / 1000;
  const wire = kg / 0.93, arcH = kg / 3.0, gas = 15 * arcH * 60;
  const svg = el('svg', { viewBox: '-60 -60 5120 3720', role: 'img', 'aria-label': 'Weld plan' });
  hatch(svg, id, 60);
  el('rect', { width: 5000, height: 3600, fill: `url(#${id})`, stroke: '#34363b', 'stroke-width': 10 }, svg);
  const defs = el('defs', {}, svg), beads = [], labels = [];
  [420, 1110, 1800, 2490, 3180].forEach((yc, i) => {
    el('rect', { x: 0, y: yc - 55, width: 5000, height: 110, fill: TONES[i % 4], stroke: '#34363b', 'stroke-width': 6 }, svg);
    for (const y0 of [yc - 125, yc + 55]) {
      const k = beads.length, cr = el('rect', { x: 0, y: y0 - 10, width: 0, height: 90 }, el('clipPath', { id: `${id}c${k}` }, defs));
      const g = el('g', { 'clip-path': `url(#${id}c${k})` }, svg);
      el('rect', { x: 0, y: y0, width: 5000, height: 70, rx: 30, fill: ac, opacity: 0.9 }, g);
      let d = '';
      for (let x = 20; x < 5000; x += 36) d += `M${x} ${y0 + 4}Q${x + 26} ${y0 + 35} ${x} ${y0 + 66}`;
      el('path', { d, fill: 'none', stroke: 'rgba(255,255,255,.5)', 'stroke-width': 7 }, g);
      const tip = el('g', { opacity: 0 }, svg);
      el('circle', { cx: 0, cy: y0 + 35, r: 170, fill: ac, opacity: 0.35 }, tip);
      el('circle', { cx: 0, cy: y0 + 35, r: 55, fill: '#fff' }, tip);
      beads.push({ cr, tip, s: 0.02 + i * 0.085 });
    }
    labels.push(text(svg, 260, yc, 72, `${leg} mm`, { fill: '#1a1611', 'font-weight': 600, opacity: 0 }));
  });
  return {
    svg,
    stats: [['Wire', wire, (v) => v.toFixed(2) + ' kg'], ['Gas', gas, (v) => Math.round(v) + ' L'], ['Arc time', arcH * 60, (v) => Math.round(v) + ' min']],
    caps: [`${seams} welds · ${leg} mm fillet`, `${wire.toFixed(2)} kg of MIG wire to buy`, `${Math.round(gas)} L of shielding gas`],
    draw(t) {
      beads.forEach((b) => {
        const p = clamp((t - b.s) / 0.085), x = 5000 * p;
        b.cr.setAttribute('width', x.toFixed(1));
        b.tip.setAttribute('opacity', p > 0 && p < 1 ? 1 : 0);
        b.tip.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
      });
      const o = clamp((t - 0.5) / 0.15).toFixed(3);
      labels.forEach((l) => l.setAttribute('opacity', o));
    },
  };
}
const DIVE_ART = {
  cut() {
    const r = planPanels(job([[900, 450, 4], [600, 400, 8], [500, 300, 6], [350, 250, 6]]));
    const a = sheetArt(r, 'dvw', APPS.cut.color);
    const parts = r.sheets.reduce((n, s) => n + s.placements.length, 0);
    return { ...a, stats: [['Boards', r.sheetCount, int], ['Used', r.utilization * 100, pct], ['Cuts', r.cutCount, int]],
      caps: [`${parts} parts · 4 sizes · ${r.sheetCount} board`, `${r.cutCount} cuts, in order`, `${pct(r.utilization * 100)} of the board used`],
      shots: [
        { a: { rx: 76, rz: -84, tx: 42, ty: 6, s: 3 }, b: { rx: 74, rz: -90, tx: -22, ty: 6, s: 3 }, ramp: FSF, mb: [9, 0] },
        { a: { ry: -52, rz: -6, tx: 26, s: 1.8 }, b: { ry: -40, rz: -10, tx: -22, s: 1.8 }, ramp: FSF, mb: [5, 0] },
        { a: { rx: 38, rz: -28, s: 2.3 }, b: {}, ramp: OUT },
      ] };
  },
  form() {
    const a = formArt('dvf', APPS.form.color);
    return { ...a, shots: [
      { a: { rx: 16, ry: -24, ty: 4, s: 0.82 }, b: { rx: 8, ry: -10, ty: 4, s: 1 }, ramp: FSF, mb: [5, 0] },
      { a: { ry: 62, tx: 30, s: 2.2 }, b: { ry: 58, tx: -30, s: 2.2 }, ramp: FSF, mb: [9, 0] },
      { a: { rx: 28, rz: -18, s: 1.7 }, b: {}, ramp: OUT },
    ] };
  },
  join() {
    const a = joinArt('dvj', APPS.join.color);
    return { ...a, shots: [
      { a: { rx: 62, rz: -8, tx: 30, s: 2.2 }, b: { rx: 58, rz: -4, tx: -24, s: 2.2 }, ramp: FSF, mb: [7, 0] },
      { a: { rx: 76, rz: -84, tx: 42, ty: 6, s: 3 }, b: { rx: 74, rz: -90, tx: -22, ty: 6, s: 3 }, ramp: FSF, mb: [9, 0] },
      { a: { rx: 38, rz: -28, s: 2.1 }, b: {}, ramp: OUT },
    ] };
  },
};
const dv = document.createElement('div');
dv.className = 'dive';
dv.setAttribute('role', 'dialog');
dv.setAttribute('aria-modal', 'true');
dv.innerHTML = `<svg class="dv-defs" width="0" height="0" aria-hidden="true"><filter id="dvmb" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0 0"/></filter></svg>
  <div class="dv-scene"><div class="dv-art"><div class="dv-cam"></div></div><div class="dv-vig"></div>
  <div class="dv-copy"><p class="kicker"></p><h2></h2><p class="lede"></p><dl class="mstats"></dl><div class="dv-go"></div></div></div>
  <svg class="dv-mask" aria-hidden="true"><g><path fill="#050608" fill-rule="evenodd" d="M-30000-30000H30000V30000H-30000Z M283,360 H337 A48,48 0 0 1 385,408 V502 A48,48 0 0 1 337,550 H283 A48,48 0 0 1 235,502 V408 A48,48 0 0 1 283,360 Z"/>${LOGO}<text class="dv-word" x="517" y="708" text-anchor="middle"></text></g></svg>
  <div class="dv-title" aria-hidden="true"><div><b></b><i></i></div></div>
  <div class="dv-lb dv-lt"></div><div class="dv-lb dv-lbt"><p class="dv-cap"></p></div><div class="dv-flash"></div>
  <button class="dv-close" type="button" aria-label="Back to the 0X family">×</button>`;
document.body.append(dv);
const dvQ = (sel) => dv.querySelector(sel);
const dvG = dvQ('.dv-mask g'), dvDark = dvQ('.dv-mask path'), dvWord = dvQ('.dv-word'), dvMask = dvQ('.dv-mask');
const dvScene = dvQ('.dv-scene'), dvArtBox = dvQ('.dv-art'), dvCam = dvQ('.dv-cam'), dvH2 = dvQ('.dv-copy h2'), dvGo = dvQ('.dv-go');
const dvBlur = dvQ('feGaussianBlur'), dvTitle = dvQ('.dv-title'), dvTitleB = dvQ('.dv-title b'), dvCap = dvQ('.dv-cap'), dvFlash = dvQ('.dv-flash');
const dvGlint = document.createElement('div');
dvGlint.className = 'dv-glint';
// Kurgu (ms): karar → logo ortaya → 0'a doğru yavaş itiş → 0'ın içine çarpma → 3 çekim, 2 başlık kartı → iniş
const TL = { black: 350, fly: 1250, push: 2150, zoom: 2750 };
const CUTS = [
  { k: 's', i: 0, t0: 2750, t1: 5250, d: [0, 0.45] },
  { k: 't', i: 0, t0: 5250, t1: 6050 },
  { k: 's', i: 1, t0: 6050, t1: 8150, d: [0.45, 0.8] },
  { k: 't', i: 1, t0: 8150, t1: 8950 },
  { k: 's', i: 2, t0: 8950, t1: 11050, d: [0.8, 1] },
];
const T_LAND = 11050, T_END = 12800;
const FLASH = [2750, 6050, 8950], SHAKE = [2750, 5250, 8150];
const artCache = {};
let diveOpen = false, dvT0 = 0, dvSrc = null, dvArt = null, dvSt = null, dvFrom = null, dvRaf = 0, dvApp = null, dvHold = null, dvTi = -1, dvCi = -1;
function openDive(key, src) {
  if (diveOpen || !APPS[key]) return;
  const app = APPS[key];
  diveOpen = true;
  smoothWheel.on = false;
  dvApp = app;
  dvArt = artCache[key] ??= DIVE_ART[key]();
  dvCam.replaceChildren(dvArt.svg, dvGlint);
  dvArt.draw(0);
  dv.setAttribute('aria-label', app.name);
  dv.dataset.app = key;
  dv.classList.remove('landed');
  tint(dv, key);
  dvQ('.dv-copy .kicker').textContent = `${app.name} · ${app.kicker}`;
  dvH2.innerHTML = app.h2;
  split(dvH2);
  dvQ('.dv-copy .lede').textContent = app.lede;
  dvSt = stat(dvQ('.dv-copy .mstats'), dvArt.stats);
  dvGo.innerHTML = app.live
    ? `<a class="cta" href="${app.url}">Get ${app.name} on Google Play</a>`
    : `<span class="dv-soon">Coming soon to Google Play</span><a class="dv-alt" href="tools/">Free calculators meanwhile →</a>`;
  dvGo.insertAdjacentHTML('beforeend', '<button type="button" class="dv-back">← All apps</button>');
  dvGo.querySelector('.dv-back').addEventListener('click', closeDive);
  dvWord.textContent = app.word;
  dvTi = dvCi = -1;
  // Başlangıç: tıklanan logonun (ya da kartın) tam üstünden kalkar
  const W = innerWidth, H = innerHeight;
  dvMask.setAttribute('viewBox', `0 0 ${W} ${H}`);
  dvSrc = src || null;
  const lg = src?.querySelector('svg') || null;
  if (lg) {
    const r = lg.getBoundingClientRect();
    dvFrom = { x: r.left + (310 - 175) / 650 * r.width, y: r.top + (455 - 300) / 310 * r.height, s: r.height / 310 };
  } else if (src) {
    const r = (src.querySelector('img') || src).getBoundingClientRect();
    const s0 = (r.width * 0.5) / 650;
    dvFrom = { x: r.left + r.width / 2 - 190 * s0, y: r.top + r.height / 2, s: s0 };
  } else dvFrom = { x: W / 2 - 190 * 0.1, y: H / 2, s: 0.1 };
  if (src) src.classList.add('dv-src');
  dvT0 = performance.now() - (reduce ? T_END : 0);
  cancelAnimationFrame(dvRaf);
  diveFrame(performance.now()); // ilk kare açılmadan önce yerinde olsun
  root.style.setProperty('--sbw', `${Math.max(0, innerWidth - root.clientWidth)}px`);
  root.classList.add('diving');
  dv.classList.add('open');
  dvQ('.dv-close').focus({ preventScroll: true });
}
const pulse = (list, t, len) => list.reduce((m, p) => (t >= p && t < p + len ? Math.max(m, 1 - (t - p) / len) : m), 0);
function diveFrame(now) {
  const t = dvHold ?? Math.min(T_END, now - dvT0);
  const W = innerWidth, H = innerHeight;
  // 1) önce her şey kararır: arkada sayfadan iz kalmaz
  const a = ease(clamp(t / TL.black));
  dvDark.setAttribute('fill-opacity', a.toFixed(3));
  dvScene.style.opacity = a.toFixed(3);
  // 2) logo ortaya uçar, kamera yavaşça 0'a kayar, sonra 0'ın içine çarparak girilir.
  //    (ax, ay) logodaki nokta, (px, py) ekrandaki yeri: büyürken yerinden kaymaz
  const s1 = Math.min(0.56 * W / 650, 0.4 * H / 445);
  let sc, ax = 310, ay = 455, px, py;
  if (t < TL.fly) {
    const f = smooth(clamp((t - TL.black) / (TL.fly - TL.black)));
    sc = dvFrom.s * Math.pow(s1 / dvFrom.s, f);
    px = mix(dvFrom.x, W / 2 - 190 * s1, f); py = mix(dvFrom.y, H / 2 - 67 * s1, f);
  } else {
    const k = smooth(clamp((t - TL.fly) / (TL.push - TL.fly)));
    sc = s1 * (1 + 0.22 * k);
    ax = mix(500, 310, k); px = W / 2; py = mix(H / 2 - 67 * s1, H / 2, k);
    const zp = clamp((t - TL.push) / (TL.zoom - TL.push));
    if (zp > 0) sc *= Math.pow(1.5 * Math.max(W / 150, H / 190) / sc, Math.pow(zp, 2.4));
  }
  dvG.setAttribute('transform', `translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${sc.toFixed(5)}) translate(${-ax} ${-ay})`);
  const zp = clamp((t - TL.push) / (TL.zoom - TL.push));
  dvWord.style.opacity = (clamp((t - 600) / 500) * (1 - clamp(zp * 4))).toFixed(3);
  dvMask.style.opacity = (1 - clamp((zp - 0.82) / 0.18)).toFixed(3);
  // 3) içeride: çekimler ve başlık kartları
  const shots = dvArt.shots;
  let art = t >= TL.push ? 1 : 0, cam = t >= TL.push ? camAt(shots[0].a, shots[0].a, 0) : null, bx = 0, by = 0, glint = -1, ti = -1, tv = 0, tdur = 1, ci = -1, cu = 0;
  let draw = t >= T_LAND ? 1 : null;
  for (const c of CUTS) {
    if (t < c.t0 || t >= c.t1) continue;
    const u = (t - c.t0) / (c.t1 - c.t0);
    if (c.k === 't') { art = 0; ti = c.i; tv = t - c.t0; tdur = c.t1 - c.t0; continue; }
    const sh = shots[c.i], k = sh.ramp(u);
    const spd = (sh.ramp(Math.min(1, u + 0.01)) - sh.ramp(Math.max(0, u - 0.01))) / 0.02;
    cam = camAt(sh.a, sh.b, k);
    const d = sh.d || c.d;
    draw = mix(d[0], d[1], k);
    if (sh.mb) { const m = Math.max(0, spd - 0.7); bx = sh.mb[0] * m; by = sh.mb[1] * m; }
    if (c.i !== 1) glint = u;
    ci = c.i; cu = u;
  }
  if (t >= T_LAND) cam = CAM0;
  if (t >= TL.push && t < CUTS[0].t0) draw = 0;
  dvArtBox.style.opacity = art;
  if (cam) dvCam.style.transform = camCss(cam, H);
  if (draw !== null) dvArt.draw(draw);
  if (bx + by > 0.3) { dvBlur.setAttribute('stdDeviation', `${bx.toFixed(1)} ${by.toFixed(1)}`); dvCam.style.filter = 'url(#dvmb)'; }
  else dvCam.style.filter = '';
  dvGlint.style.opacity = glint < 0 ? 0 : (Math.sin(Math.PI * glint) * 0.9).toFixed(3);
  if (glint >= 0) dvGlint.style.setProperty('--gx', `${(glint * 100).toFixed(1)}%`);
  // başlık kartı: çarparak gelir, ağır çekimde geri çekilir, kesmeyle biter
  if (ti !== dvTi) {
    dvTi = ti;
    if (ti >= 0) {
      const str = [dvApp.t1, dvApp.t2][ti];
      dvTitleB.textContent = str;
      dvTitleB.classList.toggle('acc', ti === 1);
      dvTitleB.style.fontSize = `${Math.min(0.9 * W / (str.length * 0.5), 0.22 * H, 220).toFixed(0)}px`;
    }
  }
  const slam = tv < 130 ? mix(1.55, 1, ease(tv / 130)) : mix(1, 0.94, (tv - 130) / (tdur - 130));
  dvTitle.style.opacity = ti < 0 ? 0 : Math.min(1, tv / 40, (tdur - tv) / 50).toFixed(3);
  dvTitle.style.setProperty('--ts', slam.toFixed(4));
  dvTitle.style.setProperty('--ln', ease(clamp((tv - 90) / 380)).toFixed(3));
  // sarsıntı ve flaş: 0'dan geçiş ve başlık çarpmaları
  const sh = 16 * Math.pow(pulse(SHAKE, t, 420), 3);
  const shk = sh > 0.2 ? `translate(${(sh * Math.sin(t * 0.094)).toFixed(1)}px, ${(sh * Math.cos(t * 0.131)).toFixed(1)}px)` : '';
  dvScene.style.transform = shk; dvTitle.style.transform = shk;
  dvFlash.style.opacity = (0.5 * Math.pow(pulse(FLASH, t, 220), 2)).toFixed(3);
  // sinema şeritleri ve alt yazı
  const lb = Math.min(smooth(clamp((t - 350) / 600)), 1 - smooth(clamp((t - T_LAND) / 700)));
  dv.style.setProperty('--lb', lb.toFixed(3));
  if (ci !== dvCi) { dvCi = ci; if (ci >= 0) dvCap.textContent = dvArt.caps[ci]; }
  dvCap.style.opacity = ci < 0 ? 0 : Math.min(1, cu * 8, (1 - cu) * 10).toFixed(3);
  // 4) iniş: çizim yerine kayar, yazılar ve link gelir
  const h = smooth(clamp((t - T_LAND - 150) / 800));
  dv.style.setProperty('--h', h.toFixed(3));
  dv.classList.toggle('landed', t >= T_LAND);
  dvH2.classList.toggle('in', t > T_LAND + 250);
  showStats(dvSt, clamp((t - T_LAND - 400) / 1200));
  dvGo.classList.toggle('on', t > T_LAND + 1050);
  if (t < T_END && diveOpen && dvHold === null) dvRaf = requestAnimationFrame(diveFrame);
}
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__dv = { at(ms) { if (!dvArt) return; dvHold = ms; diveFrame(0); }, play() { dvHold = null; dvRaf = requestAnimationFrame(diveFrame); } };
function closeDive() {
  if (!diveOpen) return;
  diveOpen = false;
  dvHold = null;
  cancelAnimationFrame(dvRaf);
  dv.classList.remove('open');
  root.classList.remove('diving');
  const src = dvSrc;
  setTimeout(() => { if (!diveOpen) src?.classList.remove('dv-src'); }, 380);
  src?.focus({ preventScroll: true });
}
dvQ('.dv-close').addEventListener('click', closeDive);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && diveOpen) closeDive(); }, true);
addEventListener('resize', () => { if (diveOpen) { dvMask.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`); cancelAnimationFrame(dvRaf); diveFrame(performance.now()); } });
pick.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) openDive(b.dataset.app, b); });
cards.forEach((c) => c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDive(c.dataset.app, c); } }));
// Kart: sürükleme değil, yerinde tık/dokunuş açar
if (stage) {
  let tap = null;
  stage.addEventListener('pointerdown', (e) => { tap = { x: e.clientX, y: e.clientY, card: e.target.closest('.card') }; });
  stage.addEventListener('pointerup', (e) => {
    if (tap?.card && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 7) openDive(tap.card.dataset.app, tap.card);
    tap = null;
  });
  stage.addEventListener('pointercancel', () => { tap = null; });
}

const born1 = born0 + 2700;
let last = performance.now(), lastSy = -1;
function frame(now) {
  const dt = Math.min(64, Math.max(1, now - last));
  last = now;
  const k = reduce ? 1 : 1 - Math.pow(1 - K, dt / 16.667);
  // 1) kaydırmayı ilerlet
  if (smoothWheel.on) {
    const kw = 1 - Math.pow(0.9, dt / 16.667);
    smoothWheel.y += (smoothWheel.to - smoothWheel.y) * kw;
    if (Math.abs(smoothWheel.to - smoothWheel.y) < 0.4) { smoothWheel.y = smoothWheel.to; smoothWheel.on = false; }
    scrollTo(0, smoothWheel.y);
  }
  // 2) imleç
  const kp = 1 - Math.pow(1 - 0.07, dt / 16.667);
  ptr.sx += (ptr.x - ptr.sx) * kp;
  ptr.sy += (ptr.y - ptr.sy) * kp;
  const ptrMoving = Math.abs(ptr.x - ptr.sx) + Math.abs(ptr.y - ptr.sy) > 0.002;
  // 3) önce hepsini ölç (okuma), sonra yaz: düzen yeniden hesaplaması kare başına bir kez
  const sy = scrollY;
  const rects = scenes.map((s) => s.node.getBoundingClientRect());
  if (sy !== lastSy) { lastSy = sy; saw.style.transform = `scaleX(${(sy / Math.max(1, maxY())).toFixed(4)})`; }
  if (dragX === null && spinV) { spin += spinV; spinV *= Math.pow(0.94, dt / 16.667); if (Math.abs(spinV) < 0.01) spinV = 0; }
  galleryLive = dragX !== null || spinV !== 0;
  scenes.forEach((s, i) => {
    const r = rects[i];
    const tgt = -r.top / Math.max(1, r.height - vh);
    const prev = s.cur;
    s.cur = s.cur === null ? tgt : s.cur + (tgt - s.cur) * k;
    if (Math.abs(tgt - s.cur) < 1e-4) s.cur = tgt;
    if (!(r.bottom > -vh * 0.3 && r.top < vh * 1.3)) return;
    const live = (s.fn === openingFrame && now < born1) || (s.fn === galleryFrame && galleryLive);
    if (s.cur !== prev || live || s.fresh !== true) { s.fresh = true; s.fn(clamp(s.cur), s.cur); }
    if (!reduce) {
      const enter = clamp(1 - r.top / vh), leave = clamp(1 - r.bottom / vh);
      const o = mix(0.2, 1, smooth(enter)) * (1 - 0.8 * smooth(leave));
      s.st ??= s.node.querySelector('.sticky');
      const os = o > 0.999 ? '' : o.toFixed(3);
      if (s.st && s.os !== os) { s.os = os; s.st.style.opacity = os; }
    }
  });
  marquee(sy, k);
  if (FINE) {
    if (ptrMoving) stars.style.transform = `translate3d(${(-ptr.sx * 10).toFixed(1)}px,${(-ptr.sy * 7).toFixed(1)}px,0)`;
  }
  requestAnimationFrame(frame);
}
addEventListener('resize', () => { vh = innerHeight; layoutGallery(); measureMq(); scenes.forEach((s) => { s.fresh = false; }); });
(document.fonts?.ready ?? Promise.resolve()).then(measureMq);
measureMq();
requestAnimationFrame(frame);
