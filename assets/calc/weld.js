// Kaynak hesaplayıcısı: dikiş kesiti -> kaynak metali, alınacak tel/elektrot, gaz, süre.
// Hesap 0X Join uygulamasıyla aynıdır (FrameApp data/Weld.kt); kesit çizimi data/WeldSketch.kt'nin aynısıdır.
// Kesit (mm²): köşe z²/2;  tek V (t−c)²·tan(α/2) + b·t;  çift V 2·((t−c)/2)²·tan(α/2) + b·t;
//              yarım V (t−c)²·tan(α)/2 + b·t;  ağızsız b·t.   kg = alan × fazlalık × metre × adet × yoğunluk / 1000.
(() => {
  'use strict';
  const RAD = Math.PI / 180;
  const PROCESS = {
    stick: { eff: 0.60, dep: 1.5, op: 0.30, gas: 0 },
    mig: { eff: 0.93, dep: 3.0, op: 0.40, gas: 15 },
    flux: { eff: 0.85, dep: 4.0, op: 0.40, gas: 15 },
    tig: { eff: 0.97, dep: 0.8, op: 0.30, gas: 8 },
  };
  const DENSITY = { steel: 7.85, stainless: 7.93, aluminium: 2.70 };
  const JOINTS = ['fillet', 'v', 'x', 'bevel', 'square'];

  // ---- saf hesap (node testi de bunu kullanır); ölçüler mm, boy metre ----
  function baseArea(p) {
    const { joint, leg, t, angle, gap, face } = p;
    if (joint === 'fillet') return leg > 0 ? leg * leg / 2 : null;
    if (joint === 'square') return t > 0 && gap > 0 ? gap * t : null;
    const top = joint === 'bevel' ? 70 : 120;
    if (!(t > 0) || !(angle > 0) || angle > top || !(gap >= 0) || !(face >= 0) || face >= t) return null;
    const d = t - face;
    if (joint === 'v') return d * d * Math.tan(angle / 2 * RAD) + gap * t;
    if (joint === 'x') return 2 * (d / 2) * (d / 2) * Math.tan(angle / 2 * RAD) + gap * t;
    if (joint === 'bevel') return d * d * Math.tan(angle * RAD) / 2 + gap * t;
    return null;
  }
  /** p: ölçüler + {len, seams, metal, excess (%), eff (0–1), dep (kg/saat), op (0–1), gas (L/dk)}. Eksik ya da anlamsızsa null. */
  function calc(p) {
    const base = baseArea(p);
    if (base === null || !(p.len > 0) || !Number.isInteger(p.seams) || p.seams < 1 || !(p.excess >= 0)) return null;
    if (!(p.eff > 0) || p.eff > 1 || !(p.dep > 0) || !(p.op > 0) || p.op > 1 || !(p.gas >= 0) || !DENSITY[p.metal]) return null;
    const area = base * (1 + p.excess / 100);
    const kg = area * p.len * p.seams * DENSITY[p.metal] / 1000;
    const arc = kg / p.dep;
    return { area, metal: kg, buy: kg / p.eff, arc, work: arc / p.op, gas: p.gas * arc * 60 };
  }
  function curve(a, b, push, steps = 12) {
    const r = [];
    for (let i = 0; i <= steps; i++) {
      const s = i / steps, k = 4 * s * (1 - s);
      r.push([a[0] + (b[0] - a[0]) * s + push[0] * k, a[1] + (b[1] - a[1]) * s + push[1] * k]);
    }
    return r;
  }
  /** Ölçekli kesit: {plates, weld, dims: [{a, b, key}]}; y yukarı doğru. */
  function sketch(p) {
    if (baseArea(p) === null) return null;
    const ex = p.excess / 400;
    if (p.joint === 'fillet') {
      const z = p.leg, pl = z * 1.1, off = z * 0.55, g = z * Math.min(0.12, 0.04 + ex);
      return {
        plates: [[[-pl - 1.6 * z, -pl], [3.2 * z, -pl], [3.2 * z, 0], [-pl - 1.6 * z, 0]], [[-pl, 0], [0, 0], [0, 2.7 * z], [-pl, 2.7 * z]]],
        weld: [[0, 0], ...curve([z, 0], [0, z], [g, g])],
        dims: [{ a: [0, -pl - off], b: [z, -pl - off], key: 'leg' }, { a: [-pl - off, 0], b: [-pl - off, z], key: 'leg' }],
      };
    }
    const { joint, t, angle } = p, g = p.gap / 2, groove = joint !== 'square', face = groove ? p.face : t;
    const side = (bevelled) => {
      if (!bevelled) return [[g, 0], [g, t]];
      const m = Math.tan((joint === 'bevel' ? angle : angle / 2) * RAD);
      if (joint === 'x') { const d = (t - face) / 2; return [[g + d * m, 0], [g, d], [g, d + face], [g + d * m, t]]; }
      return [[g, 0], [g, face], [g + (t - face) * m, t]];
    };
    const right = side(groove), left = side(groove && joint !== 'bevel').map(([x, y]) => [-x, y]);
    const open = Math.max(...right.map((q) => q[0]), ...left.map((q) => -q[0])), reach = Math.max(open + 0.8 * t, 1.6 * t);
    const cap = t * Math.min(0.16, 0.06 + ex), last = (a) => a[a.length - 1], off = t * 0.42;
    const top = curve(last(right), last(left), [0, cap]), bottom = curve(left[0], right[0], [0, -(joint === 'x' ? cap : cap * 0.45)]);
    const dims = [{ a: [reach + off, 0], b: [reach + off, t], key: 't' }];
    if (p.gap > 0) dims.push({ a: [-g, -off], b: [g, -off], key: 'gap' });
    if (groove) dims.push({ a: [last(left)[0], t + off], b: [last(right)[0], t + off], key: 'angle' });
    if (groove && face > 0) { const y = joint === 'x' ? (t - face) / 2 : 0; dims.push({ a: [-reach - off, y], b: [-reach - off, y + face], key: 'face' }); }
    return {
      plates: [[...left, [-reach, t], [-reach, 0]], [...right, [reach, t], [reach, 0]]],
      weld: [...right, ...top.slice(1), ...left.slice().reverse().slice(1), ...bottom.slice(1)], dims,
    };
  }
  /** "5", "5,5", "3/16", "1 1/2" -> sayı; anlaşılmazsa NaN. */
  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    const f = /^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(s);
    if (f) return +f[3] > 0 ? (+(f[1] || 0)) + f[2] / f[3] : NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { baseArea, calc, sketch, parse, PROCESS, DENSITY, JOINTS };
  if (typeof document === 'undefined') return;

  // ---- sayfa ----
  const C = JSON.parse(document.getElementById('calc-config').textContent), T = C.strings;
  const IN = 25.4, FT = 0.3048, LB = 0.45359237, CF = 28.316846592;
  const $ = (id) => document.getElementById(id);
  let mode = C.mode === 'i' ? 'i' : 'm';
  const imp = () => mode === 'i';
  const loc = (s) => (C.decimalComma ? s.replace('.', ',') : s);
  const trim = (v, d) => loc(String(Math.round(v * 10 ** d) / 10 ** d));
  const sig = (v) => trim(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : 3);
  /** Ölçü yazısı: inçte 1/32'nin katıysa kesir. */
  function size(mm) {
    if (!imp()) return trim(mm, 2);
    const v = mm / IN, n = Math.round(v * 32);
    if (n <= 0 || Math.abs(v * 32 - n) > 0.004) return trim(v, 4);
    let a = n % 32, b = 32; const w = (n - a) / 32;
    if (!a) return String(w);
    while (a % 2 === 0) { a /= 2; b /= 2; }
    return (w ? w + ' ' : '') + a + '/' + b;
  }
  for (const [id, list] of [['joint', JOINTS], ['process', Object.keys(PROCESS)], ['metal', Object.keys(DENSITY)]]) {
    for (const v of list) { const o = document.createElement('option'); o.value = v; o.textContent = T[id + '_' + v]; $(id).appendChild(o); }
  }
  const SIZES = ['leg', 't', 'gap', 'face'];
  const SHOWN = { fillet: ['leg'], v: ['t', 'angle', 'gap', 'face'], x: ['t', 'angle', 'gap', 'face'], bevel: ['t', 'angle', 'gap', 'face'], square: ['t', 'gap'] };
  // Yazılan metin değil, son geçerli değer (mm, m, kg/saat, L/dk) saklanır: birim değişince yuvarlama birikmez.
  const val = {};
  const show = {
    leg: size, t: size, gap: size, face: size, angle: (v) => trim(v, 1), len: (v) => trim(imp() ? v / FT : v, 3), seams: String,
    excess: (v) => trim(v, 1), eff: (v) => trim(v * 100, 1), op: (v) => trim(v * 100, 1),
    dep: (v) => trim(imp() ? v / LB : v, 2), gas: (v) => trim(imp() ? v * 60 / CF : v, 1),
  };
  const read = {
    leg: (v) => (imp() ? v * IN : v), angle: (v) => v, len: (v) => (imp() ? v * FT : v), seams: (v) => v, excess: (v) => v, eff: (v) => v / 100,
    op: (v) => v / 100, dep: (v) => (imp() ? v * LB : v), gas: (v) => (imp() ? v * CF / 60 : v),
  };
  read.t = read.gap = read.face = read.leg;
  const FIELDS = Object.keys(show);
  const fillAll = () => { for (const k of FIELDS) $(k).value = Number.isNaN(val[k]) ? '' : show[k](val[k]); };
  function applyProcess() { const p = PROCESS[$('process').value]; val.eff = p.eff; val.dep = p.dep; val.op = p.op; val.gas = p.gas; }
  function start() {
    const i = imp();
    Object.assign(val, { leg: i ? 3 * IN / 16 : 5, t: i ? 3 * IN / 8 : 10, angle: 60, gap: i ? IN / 16 : 2, face: i ? IN / 16 : 1, len: i ? 5 * FT : 2, seams: 4, excess: 10 });
    applyProcess();
  }
  for (const k of FIELDS) $(k).addEventListener('input', () => { val[k] = read[k](parse($(k).value)); run(); });
  let joint = 'fillet';
  $('joint').addEventListener('change', () => {
    const next = $('joint').value, wide = (j) => j === 'v' || j === 'x';
    if (next === 'bevel') val.angle = 45; else if (joint === 'bevel' && wide(next)) val.angle = 60;
    joint = next; fillAll(); run();
  });
  $('process').addEventListener('change', () => { applyProcess(); fillAll(); run(); });
  $('metal').addEventListener('change', run);
  $('units').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-unit]');
    if (!b || b.dataset.unit === mode) return;
    mode = b.dataset.unit; showMode(); fillAll(); run();
  });
  function showMode() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.unit === mode));
    const u = imp() ? { s: T.uIn, l: T.uFt, d: T.uLbh, g: T.uCfh } : { s: T.uMm, l: T.uM, d: T.uKgh, g: T.uLpm };
    for (const el of document.querySelectorAll('[data-u]')) el.textContent = u[el.dataset.u];
  }
  function time(h) {
    const m = Math.max(1, Math.round(h * 60));
    return m < 60 ? T.min.replace('{0}', m) : T.hm.replace('{0}', Math.floor(m / 60)).replace('{1}', m % 60);
  }
  function draw(p) {
    const s = sketch(p), svg = $('fig');
    if (!s) { svg.innerHTML = ''; return; }
    const all = [...s.plates.flat(), ...s.weld, ...s.dims.flatMap((d) => [d.a, d.b])], xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
    const W = 420, H = 230, px = 62, py = 34, w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    const k = Math.min((W - 2 * px) / w, (H - 2 * py) / h), x0 = (W - w * k) / 2 - Math.min(...xs) * k, y0 = (H + h * k) / 2 + Math.min(...ys) * k;
    const at = (q) => [x0 + q[0] * k, y0 - q[1] * k], d = (ps) => 'M' + ps.map((q) => at(q).map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
    let out = s.plates.map((q) => `<path d="${d(q)}" fill="#c3cad4" stroke="#8b95a3" stroke-linejoin="round"/>`).join('');
    out += `<path d="${d(s.weld)}" fill="#818cf8" stroke="#6366f1" stroke-linejoin="round"/>`;
    for (const m of s.dims) {
      const a = at(m.a), b = at(m.b), vert = Math.abs(a[0] - b[0]) < Math.abs(a[1] - b[1]);
      const tick = [a, b].map((q) => (vert ? `M${q[0] - 4},${q[1]}h8` : `M${q[0]},${q[1] - 4}v8`)).join('');
      const text = m.key === 'angle' ? trim(p.angle, 1) + '°' : size(p[m.key]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const pos = vert ? (mx < W / 2 ? [mx - 9, my + 5, 'end'] : [mx + 9, my + 5, 'start']) : (my < H / 2 ? [mx, my - 9, 'middle'] : [mx, my + 20, 'middle']);
      out += `<path d="M${a}L${b}${tick}" stroke="currentColor" stroke-opacity=".55" fill="none"/><text x="${pos[0]}" y="${pos[1]}" text-anchor="${pos[2]}" font-size="14" font-weight="600" fill="currentColor">${text}</text>`;
    }
    svg.innerHTML = out;
  }
  function run() {
    joint = $('joint').value;
    for (const k of ['leg', 't', 'angle', 'gap', 'face']) $(k).closest('.f').hidden = !SHOWN[joint].includes(k);
    const p = { ...val, joint, metal: $('metal').value };
    for (const k of FIELDS) $(k).setAttribute('aria-invalid', String(Number.isNaN(val[k])));
    draw(p);
    const r = calc(p);
    const put = (id, v) => { $(id).textContent = v; };
    if (!r) { for (const id of ['r-buy', 'r-metal', 'r-gas', 'r-arc', 'r-work', 'r-area']) put(id, '–'); $('status').textContent = T.needInput; return; }
    const wt = (kg) => (imp() ? `${sig(kg / LB)} ${T.uLb}` : `${sig(kg)} ${T.uKg}`);
    put('r-buy', wt(r.buy)); put('r-metal', wt(r.metal));
    put('r-gas', r.gas > 0 ? (imp() ? `${sig(r.gas / CF)} ${T.uFt3}` : `${sig(r.gas)} ${T.uL}`) : T.noGas);
    put('r-arc', time(r.arc)); put('r-work', time(r.work));
    put('r-area', imp() ? `${trim(r.area / IN / IN, 4)} ${T.uIn2}` : `${sig(r.area)} ${T.uMm2}`);
    $('status').textContent = joint === 'fillet' ? T.throat.replace('{a}', `${trim(imp() ? val.leg / Math.SQRT2 / IN : val.leg / Math.SQRT2, imp() ? 3 : 1)} ${imp() ? T.uIn : T.uMm}`) : '';
    save();
  }
  const HASH = { leg: 6, t: 6, angle: 3, gap: 6, face: 6, len: 6, seams: 0, excess: 3, eff: 4, dep: 5, op: 4, gas: 5 };
  function save() {
    const h = [`u=${mode}`, `j=${joint}`, `p=${$('process').value}`, `m=${$('metal').value}`, ...FIELDS.map((k) => `${k}=${Math.round(val[k] * 10 ** HASH[k]) / 10 ** HASH[k]}`)];
    try { history.replaceState(null, '', '#' + h.join('&')); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function load() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (!JOINTS.includes(q.get('j')) || !PROCESS[q.get('p')] || !DENSITY[q.get('m')]) return false;
    const next = {};
    for (const k of FIELDS) { next[k] = q.has(k) && q.get(k) !== '' ? Number(q.get(k)) : NaN; }
    if (!calc({ ...next, joint: q.get('j'), metal: q.get('m') })) return false;
    mode = q.get('u') === 'i' ? 'i' : 'm';
    $('joint').value = q.get('j'); $('process').value = q.get('p'); $('metal').value = q.get('m'); Object.assign(val, next); joint = q.get('j');
    return true;
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });
  if (!load()) { $('process').value = 'mig'; start(); }
  showMode(); fillAll(); run();
})();
