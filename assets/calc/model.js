// 3D çizimden parça listesi: STL ya da OBJ dosyası tarayıcıda okunur, hiçbir yere gönderilmez.
// Okuyucu 0X Cut'taki ModelImport.kt ile aynı yöntemdir: değen parçalar ayrılır, her katının boyu, eni ve kalınlığı ölçülür.
const MODEL = (() => {
  'use strict';
  const MAX_TRIANGLES = 300000, MAX_BYTES = 48 * 1024 * 1024;
  const UNITS = [['mm', 1], ['cm', 10], ['m', 1000], ['in', 25.4], ['ft', 304.8]];
  const BOARDS = [2.7, 3, 4, 5, 5.2, 6, 6.35, 8, 9, 9.525, 10, 11.9, 12, 12.7, 15, 15.875, 16, 18, 18.3, 19, 19.05, 20, 21, 22, 25, 25.4, 28, 30, 32, 36, 38, 38.1, 40];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (a) => { const l = Math.sqrt(dot(a, a)); return l < 1e-300 ? null : [a[0] / l, a[1] / l, a[2] / l]; };
  const across = (a, axis) => { const k = dot(a, axis); return unit([a[0] - axis[0] * k, a[1] - axis[1] * k, a[2] - axis[2] * k]); };

  // ---- dosya ---------------------------------------------------------------------------------
  function finite(v) {
    if (!Number.isFinite(v) || Math.abs(v) > 1e9) throw new Error('bad');
    return v;
  }
  function mesh() {
    return { xyz: [], owner: [], names: [], current: -1, yUp: false };
  }
  function add(m, a, b, c) {
    if (m.owner.length >= MAX_TRIANGLES) throw new Error('big');
    m.xyz.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    m.owner.push(m.current);
  }
  function readBinary(buf, m) {
    if (buf.byteLength < 84) return false;
    const d = new DataView(buf), n = d.getUint32(80, true);
    if (n === 0 || 84 + 50 * n !== buf.byteLength) return false;
    if (n > MAX_TRIANGLES) throw new Error('big');
    for (let i = 0; i < n; i++) {
      const p = [];
      for (let k = 0; k < 9; k++) p.push(finite(d.getFloat32(84 + 50 * i + 12 + 4 * k, true)));
      add(m, p.slice(0, 3), p.slice(3, 6), p.slice(6, 9));
    }
    return true;
  }
  const NAMELESS = /^(mesh|group|component|body|solid|object|cube|box|default|part|model)[ _.#:-]*\d*([_-]\d+)*$/i;
  /** Kopyaya eklenen numara düşer ("Side.001"), programın kendi verdiği ad ("Group12") ad sayılmaz. */
  function cleanName(raw) {
    const s = /^Mesh\d+ (\S+)( .*)? Model$/.exec(raw);
    const name = (s ? s[1] : raw).replace(/(\.\d{3}|[#:]\d+| ?\(\d+\))$/, '').trim().slice(0, 60);
    return NAMELESS.test(name) ? '' : name;
  }
  function readText(buf, m) {
    const text = new TextDecoder('utf-8').decode(buf), stl = [], vertices = [];
    let known = false;
    const numbers = (r) => { const p = r.split(/\s+/); return [0, 1, 2].map((i) => finite(p[i] === undefined || p[i] === '' ? NaN : Number(p[i]))); };
    for (const raw of text.split(/\r\n|\n|\r/)) {
      const line = raw.trim(), k = line.search(/\s/);
      if (k < 0) continue;
      const word = line.slice(0, k), rest = line.slice(k + 1).trim();
      if (word === 'vertex') {
        stl.push(numbers(rest));
        if (stl.length === 3) { add(m, stl[0], stl[1], stl[2]); stl.length = 0; known = true; }
      } else if (word === 'facet') stl.length = 0;
      else if (word === 'v') { vertices.push(numbers(rest)); m.yUp = true; }
      else if (word === 'o' || word === 'g') { m.names.push(cleanName(rest)); m.current = m.names.length - 1; }
      else if (word === 'f') {
        const p = rest.split(/\s+/).map((t) => { const i = parseInt(t, 10), v = vertices[i < 0 ? vertices.length + i : i - 1]; if (!v) throw new Error('bad'); return v; });
        for (let i = 1; i < p.length - 1; i++) add(m, p[0], p[i], p[i + 1]);
        known = true;
      }
    }
    return known;
  }

  // ---- parçalara ayırma ----------------------------------------------------------------------
  function split(m) {
    const p = m.xyz, n = m.owner.length;
    if (!n) return [];
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < n * 9; i++) { const d = i % 3; if (p[i] < lo[d]) lo[d] = p[i]; if (p[i] > hi[d]) hi[d] = p[i]; }
    const size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
    if (!(size > 0)) return [];
    const point = (c) => [p[c * 3], p[c * 3 + 1], p[c * 3 + 2]];
    const ids = new Map(), step = size * 1e-6, corner = new Int32Array(n * 3);
    for (let c = 0; c < n * 3; c++) {
      const key = Math.round((p[c * 3] - lo[0]) / step) + '|' + Math.round((p[c * 3 + 1] - lo[1]) / step) + '|' + Math.round((p[c * 3 + 2] - lo[2]) / step);
      let id = ids.get(key);
      if (id === undefined) { id = ids.size; ids.set(key, id); }
      corner[c] = id;
    }
    const normals = [];
    for (let t = 0; t < n; t++) normals.push(unit(cross(minus(point(t * 3 + 1), point(t * 3)), minus(point(t * 3 + 2), point(t * 3)))));
    const parent = new Int32Array(n).map((_, i) => i);
    const root = (i) => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; };
    const join = (a, b) => { parent[root(a)] = root(b); };
    const edges = new Map(), v = ids.size;
    for (let t = 0; t < n; t++) {
      const a = corner[t * 3], b = corner[t * 3 + 1], c = corner[t * 3 + 2];
      if (a === b || b === c || a === c) continue; // çizgiye dönmüş üçgen
      for (let k = 0; k < 3; k++) {
        const f = corner[t * 3 + k], g = corner[t * 3 + (k + 1) % 3], key = Math.min(f, g) * v + Math.max(f, g), list = edges.get(key);
        if (list) list.push(t * 3 + k); else edges.set(key, [t * 3 + k]);
      }
    }
    const third = (h) => ((h / 3) | 0) * 3;
    for (const list of edges.values()) {
      if (list.length === 2) join((list[0] / 3) | 0, (list[1] / 3) | 0);
      else if (list.length > 2 && list.length <= 64) {
        for (const h of list) {
          // Bir kenarda ikiden çok üçgen: aynı katının komşusu, içeriden en küçük açıdakidir.
          const t = third(h), a = point(h), e = unit(minus(point(t + (h + 1) % 3), a)), normal = normals[t / 3];
          if (!e || !normal) continue;
          const inward = across(minus(point(t + (h + 2) % 3), a), e);
          if (!inward) continue;
          let best = -1, bestAngle = Infinity;
          for (const o of list) {
            if (o === h || corner[o] === corner[h]) continue;
            const q = across(minus(point(third(o) + (o + 2) % 3), a), e);
            if (!q) continue;
            let angle = Math.atan2(-dot(q, normal), dot(q, inward));
            if (angle < 0) angle += 2 * Math.PI;
            if (angle < 1e-3) angle = 2 * Math.PI; // sırt sırta değen yüz: arası katı değil
            if (angle < bestAngle) { bestAngle = angle; best = o; }
          }
          if (best >= 0) join((h / 3) | 0, (best / 3) | 0);
        }
      }
    }
    const groups = new Map();
    for (let t = 0; t < n; t++) { const r = root(t), g = groups.get(r); if (g) g.push(t); else groups.set(r, [t]); }
    return [...groups.values()].filter((g) => g.length >= 4).map((g) => measure(m, g, size, point)).filter(Boolean);
  }

  function measure(m, triangles, size, point) {
    const directions = [], areas = [], origin = point(triangles[0] * 3);
    let volume = 0;
    for (const t of triangles) {
      const a = minus(point(t * 3), origin), b = minus(point(t * 3 + 1), origin), c = minus(point(t * 3 + 2), origin);
      volume += dot(a, cross(b, c)) / 6;
      const normal = cross(minus(b, a), minus(c, a)), area = Math.sqrt(dot(normal, normal)) / 2, u = unit(normal);
      if (!u) continue;
      const k = directions.findIndex((d) => Math.abs(dot(d, u)) > 0.9999);
      if (k >= 0) areas[k] += area;
      else if (directions.length < 200) { directions.push(u); areas.push(area); }
    }
    if (!directions.length) return null;
    const n = directions[areas.indexOf(areas.reduce((a, b) => Math.max(a, b)))];
    const u = unit(cross(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), w = cross(n, u), flat = [];
    let low = Infinity, high = -Infinity;
    for (const t of triangles) for (let k = 0; k < 3; k++) {
      const q = point(t * 3 + k), h = dot(q, n);
      low = Math.min(low, h); high = Math.max(high, h);
      flat.push([dot(q, u), dot(q, w)]);
    }
    const r = smallestRectangle(flat), thickness = high - low;
    if (!r || thickness < size * 1e-6 || Math.min(r[0], r[1]) < size * 1e-6) return null; // yüzey, katı değil
    const owner = m.owner[triangles[0]];
    return { name: owner >= 0 ? m.names[owner] : '', length: Math.max(r[0], r[1]), width: Math.min(r[0], r[1]), thickness, fill: Math.min(1, Math.abs(volume) / (r[0] * r[1] * thickness)), triangles };
  }

  /** Noktaları çevreleyen en küçük alanlı dikdörtgenin kenarları. */
  function smallestRectangle(points) {
    const sorted = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const chain = (list) => {
      const out = [];
      for (const q of list) { while (out.length >= 2 && turn(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop(); out.push(q); }
      out.pop();
      return out;
    };
    const hull = chain(sorted).concat(chain(sorted.slice().reverse()));
    if (hull.length < 3) return null;
    const lengths = hull.map((a, i) => { const b = hull[(i + 1) % hull.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); });
    const longest = Math.max(...lengths);
    let best = null;
    hull.forEach((a, i) => {
      if (lengths[i] < longest * 1e-3) return;
      const b = hull[(i + 1) % hull.length], x = (b[0] - a[0]) / lengths[i], y = (b[1] - a[1]) / lengths[i];
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const q of hull) { const s = q[0] * x + q[1] * y, t = -q[0] * y + q[1] * x; x0 = Math.min(x0, s); x1 = Math.max(x1, s); y0 = Math.min(y0, t); y1 = Math.max(y1, t); }
      if (!best || (x1 - x0) * (y1 - y0) < best[0] * best[1] * (1 - 1e-9)) best = [x1 - x0, y1 - y0];
    });
    return best;
  }

  // ---- sonuç ---------------------------------------------------------------------------------
  /** STL ve OBJ birim yazmaz: kalınlıklar hangi birimde bilinen levha kalınlıklarına oturuyorsa birim odur. */
  function guessUnit(solids) {
    let best = 'mm', top = -1;
    for (const [name, mm] of UNITS) {
      let sum = 0;
      for (const s of solids) {
        const t = s.thickness * mm, l = s.length * mm;
        if (l < 30 || l > 6500) continue;
        sum += BOARDS.some((b) => Math.abs(b - t) <= 0.06) ? 3 : t >= 2 && t <= 60 ? 1 : 0;
      }
      if (sum > top) { top = sum; best = name; }
    }
    return best;
  }
  /** ArrayBuffer -> { solids, unit, mesh } ya da { error: 'big' | 'bad' | 'empty' } */
  function read(buf) {
    if (buf.byteLength > MAX_BYTES) return { error: 'big' };
    let m = mesh();
    try {
      if (!readBinary(buf, m)) { m = mesh(); if (!readText(buf, m)) return { error: 'bad' }; }
    } catch (e) {
      return { error: e.message === 'big' ? 'big' : 'bad' };
    }
    const solids = split(m);
    return solids.length ? { solids, unit: guessUnit(solids), mesh: m } : { error: 'empty' };
  }
  /** Parçalar mm olarak; aynı ad ve ölçü birleşir. Kalından inceye, büyükten küçüğe. */
  function parts(model, unitName) {
    const mm = UNITS.find((u) => u[0] === unitName)[1], groups = new Map();
    const fifth = (v) => Math.round(v * mm * 5), tidy = (v) => Math.round(v * mm * 100) / 100;
    model.solids.forEach((s, i) => {
      const shaped = s.fill < 0.985, key = [s.name, fifth(s.length), fifth(s.width), fifth(s.thickness), shaped].join('|'), g = groups.get(key);
      if (g) g.solids.push(i);
      else groups.set(key, { name: s.name, length: tidy(s.length), width: tidy(s.width), thickness: tidy(s.thickness), shaped, solids: [i] });
    });
    return [...groups.values()].sort((a, b) => b.thickness - a.thickness || b.length * b.width - a.length * a.width);
  }
  const flat = (p) => p.thickness >= 1 && p.thickness <= 60 && p.width >= 2.5 * p.thickness;
  /** Kesim planı aracının bağlantısı (cut.js loadHash biçimi). */
  function planHash(list, u) {
    const num = (v) => String(Math.round(v * 1000) / 1000);
    return '#u=' + u + '&p=' + list.slice(0, 60).map((p) => [encodeURIComponent(p.name.slice(0, 24)), num(p.length), num(p.width), p.solids.length].join(',')).join(';');
  }
  /** Birden çok dosya (her parçası ayrı kaydedilmiş çizim) tek çizim gibi okunur; adı olmayan tek parçaya dosyanın adı verilir. */
  function readAll(files) {
    const all = { solids: [], mesh: { xyz: [], yUp: false } };
    for (const f of files) {
      const r = read(f.buf);
      if (r.error) return { error: r.error, file: f.name };
      const shift = all.mesh.xyz.length / 9;
      if (shift + r.mesh.owner.length > MAX_TRIANGLES) return { error: 'big', file: f.name };
      for (const v of r.mesh.xyz) all.mesh.xyz.push(v);
      all.mesh.yUp = r.mesh.yUp;
      for (const s of r.solids) {
        s.triangles = s.triangles.map((t) => t + shift);
        if (files.length > 1 && r.solids.length === 1 && !s.name) s.name = cleanName(f.name.replace(/\.[^.]+$/, ''));
        all.solids.push(s);
      }
    }
    if (!all.solids.length) return { error: 'empty' };
    all.unit = guessUnit(all.solids);
    return all;
  }
  /** Denemelik dolap, OBJ metni olarak: gerçek dosyayla aynı yoldan okunur. ABD ziyaretçisine inç ölçüleriyle. */
  function sample(names, inch) {
    const [side, bottom, shelf, rail, back, door] = names;
    let out = '', at = 1;
    const box = (name, x, y, z, dx, dy, dz) => {
      out += 'o ' + name + '\n';
      for (const k of [0, dz]) for (const [a, b] of [[0, 0], [dx, 0], [dx, dy], [0, dy]]) out += 'v ' + (x + a) + ' ' + (z + k) + ' ' + -(y + b) + '\n';
      for (const f of [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) out += 'f ' + f.map((i) => i + at).join(' ') + '\n';
      at += 8;
    };
    const [w, h, d, t, b, r, set] = inch ? [32, 30, 24, 0.75, 0.25, 4, 1] : [800, 720, 560, 18, 3, 100, 20], in2 = w - 2 * t;
    box(side, 0, 0, 0, t, d, h); box(side + '.001', w - t, 0, 0, t, d, h); box(bottom, t, 0, 0, in2, d, t);
    box(rail, t, 0, h - t, in2, r, t); box(rail + '.001', t, d - r, h - t, in2, r, t);
    box(shelf, t, set, h / 3, in2, d - set, t); box(shelf + '.001', t, set, h * 0.65, in2, d - set, t);
    box(back, t / 4, d, t / 4, w - t / 2, b, h - t / 2); box(door, w / 2 + t / 8, -t, t / 8, w / 2 - t / 4, t, h - t / 4);
    return new TextEncoder().encode(out).buffer;
  }
  return { read, readAll, parts, flat, planHash, cleanName, guessUnit, sample, UNITS };
})();
if (typeof module !== 'undefined') module.exports = MODEL;

if (typeof document !== 'undefined') (() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent), T = C.strings;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  const FILLS = ['#E8C39E', '#B5D6A7', '#A9C8E8', '#E8A9A9', '#D4B5E8', '#F2D58A', '#9FD8CF', '#E8B98F', '#C9C9A3', '#B9C4D8'];
  const MM = { mm: 1, cm: 10, in: 25.4 };
  let model = null, list = [], off = new Set(), names = {}, unit = /^en-US$/i.test(navigator.language || '') ? 'in' : 'mm', yaw = 0.6, pitch = 0.42;

  // ---- sayılar -------------------------------------------------------------------------------
  function show(mm) {
    const v = mm / MM[unit];
    if (unit === 'in') {
      const n = Math.round(v * 32), g = (a, b) => (b ? g(b, a % b) : a);
      if (Math.abs(v - n / 32) < 0.003 && n > 0) {
        const whole = Math.floor(n / 32), r = n % 32, d = g(r, 32);
        return r ? (whole ? whole + ' ' : '') + r / d + '/' + 32 / d : String(whole);
      }
    }
    const f = unit === 'mm' ? 10 : unit === 'cm' ? 100 : 1000, s = String(Math.round(v * f) / f);
    return C.decimalComma ? s.replace('.', ',') : s;
  }
  const keyOf = (p) => p.solids[0];
  const nameOf = (p, i) => names[keyOf(p)] ?? (p.name || fill(T.part, { n: i + 1 }));
  const chosen = () => list.map((p, i) => ({ ...p, name: nameOf(p, i) })).filter((p) => !off.has(keyOf(p)));

  // ---- dosya ---------------------------------------------------------------------------------
  const say = (text, bad) => { $('status').textContent = bad ? '' : text; $('warn').hidden = !bad; $('warn').textContent = bad ? text : ''; };
  function open(files, label) {
    say(T.reading);
    setTimeout(() => {
      const r = MODEL.readAll(files);
      if (r.error) { say((r.file && files.length > 1 ? r.file + ': ' : '') + T[r.error], true); return; }
      model = r; names = {}; yaw = 0.6; pitch = 0.42;
      $('file-unit').value = r.unit;
      const flat = MODEL.parts(r, r.unit);
      off = new Set(flat.filter((p) => !MODEL.flat(p)).map(keyOf));
      say(fill(T.found, { file: label, n: r.solids.length }));
      $('result').hidden = false;
      render();
      $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }
  async function take(files) {
    files = [...files].filter((f) => /\.(stl|obj)$/i.test(f.name));
    if (!files.length) { say(T.wrongType, true); return; }
    try {
      const all = [];
      for (const f of files) all.push({ name: f.name, buf: f.size > 48 * 1024 * 1024 ? new ArrayBuffer(48 * 1024 * 1024 + 1) : await f.arrayBuffer() });
      open(all, files.length === 1 ? files[0].name : fill(T.files, { n: files.length }));
    } catch (err) {
      say(T.bad, true);
    }
  }
  $('file').addEventListener('change', (e) => { take(e.target.files); e.target.value = ''; });
  $('sample').addEventListener('click', () => open([{ name: 'sample.obj', buf: MODEL.sample(T.sampleNames, unit === 'in') }], T.sampleLabel));
  const drop = $('drop');
  for (const type of ['dragenter', 'dragover']) drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add('over'); });
  for (const type of ['dragleave', 'drop']) drop.addEventListener(type, () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => { e.preventDefault(); take(e.dataTransfer.files); });

  // ---- liste ---------------------------------------------------------------------------------
  function render() {
    for (const b of document.querySelectorAll('#units button')) b.setAttribute('aria-pressed', String(b.dataset.unit === unit));
    list = MODEL.parts(model, $('file-unit').value);
    const box = $('groups');
    box.textContent = '';
    const groups = [];
    list.forEach((p, i) => {
      const g = groups.find((x) => Math.abs(x.t - p.thickness) < 0.2);
      if (g) g.rows.push([p, i]); else groups.push({ t: p.thickness, rows: [[p, i]] });
    });
    // Kesilmeyecek gibi duranlar (ayak, kulp) en alta.
    const boards = (g) => g.rows.some(([p]) => MODEL.flat(p));
    groups.sort((a, b) => boards(b) - boards(a));
    for (const g of groups) {
      const sec = el('section', 'thick'), head = el('div', 'thick-head');
      head.append(el('h3', '', fill(T.thick, { t: show(g.t), u: unit })));
      const go = el('a', 'btn', T.plan);
      go.target = '_blank'; go.rel = 'noopener';
      head.append(go);
      sec.append(head);
      const link = () => {
        const ok = g.rows.filter(([p]) => !off.has(keyOf(p))).map(([p, i]) => ({ ...p, name: nameOf(p, i) }));
        go.hidden = !ok.length;
        go.href = C.cutPath + MODEL.planHash(ok, unit);
      };
      const table = el('table', 'parts'), tb = el('tbody'), hr = el('tr');
      for (const h of ['', T.name, T.length, T.width, T.qty]) hr.append(el('th', '', h));
      const th = el('thead'); th.append(hr); table.append(th, tb);
      for (const [p, i] of g.rows) {
        const tr = el('tr'), pick = el('input'), dot = el('i', 'dot'), first = el('td'), nm = el('input'), cell = el('td');
        pick.type = 'checkbox'; pick.checked = !off.has(keyOf(p)); pick.setAttribute('aria-label', nameOf(p, i));
        dot.style.background = FILLS[i % FILLS.length];
        nm.type = 'text'; nm.value = nameOf(p, i); nm.maxLength = 24; nm.setAttribute('aria-label', T.name);
        const dim = () => tr.classList.toggle('off', !pick.checked);
        pick.addEventListener('change', () => { if (pick.checked) off.delete(keyOf(p)); else off.add(keyOf(p)); dim(); link(); draw(); });
        nm.addEventListener('input', () => { names[keyOf(p)] = nm.value.trim(); link(); });
        first.append(pick, dot); cell.append(nm);
        if (p.shaped) cell.append(el('small', '', T.shaped));
        tr.append(first, cell, el('td', 'n', show(p.length)), el('td', 'n', show(p.width)), el('td', 'n', String(p.solids.length)));
        dim(); tb.append(tr);
      }
      sec.append(table); link(); box.append(sec);
    }
    draw();
  }
  $('file-unit').addEventListener('change', render);
  $('units').addEventListener('click', (e) => { const u = e.target.dataset.unit; if (u) { unit = u; render(); } });

  function table(sep) {
    const clean = (s) => { const t = String(s).replace(/[\t\r\n]/g, ' ').replace(/^[=+@-]+/, ''); return sep !== '\t' && (t.includes(sep) || t.includes('"')) ? '"' + t.replace(/"/g, '""') + '"' : t; };
    const u = ' (' + unit + ')';
    const num = (mm) => { const s = String(Math.round((mm / MM[unit]) * 1000) / 1000); return C.decimalComma ? s.replace('.', ',') : s; };
    return [[T.name, T.length + u, T.width + u, T.thickness + u, T.qty], ...chosen().map((p) => [p.name, num(p.length), num(p.width), num(p.thickness), p.solids.length])].map((r) => r.map(clean).join(sep)).join('\r\n');
  }
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(table('\t')); $('copy-msg').textContent = T.copied; } catch (err) { $('copy-msg').textContent = ''; }
    setTimeout(() => { $('copy-msg').textContent = ''; }, 2500);
  });
  $('csv').addEventListener('click', () => {
    const a = el('a'), url = URL.createObjectURL(new Blob(['\ufeff' + table(C.decimalComma ? ';' : ',')], { type: 'text/csv;charset=utf-8' }));
    a.href = url; a.download = 'cut-list.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });

  // ---- 3D resim: derinlik tamponu, parça sınırlarında koyu çizgi --------------------------------
  const canvas = $('view');
  let pending = false;
  function draw() {
    if (pending || !model) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; paint(); });
  }
  function paint() {
    const ratio = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(canvas.clientWidth * ratio), H = Math.round(canvas.clientHeight * ratio);
    if (!W || !H) return;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const p = model.mesh.xyz, up = model.mesh.yUp, n = p.length / 3;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity], q = new Float64Array(n * 3);
    for (let i = 0; i < n * 3; i++) { const d = i % 3; if (p[i] < lo[d]) lo[d] = p[i]; if (p[i] > hi[d]) hi[d] = p[i]; }
    const mid = lo.map((v, d) => (v + hi[d]) / 2), radius = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
    const scale = (Math.min(W, H) / 2 - 8 * ratio) / radius * (W > H * 1.3 ? 1.12 : 1);
    for (let i = 0; i < n; i++) {
      const x = p[i * 3] - mid[0], a = p[i * 3 + 1] - mid[1], b = p[i * 3 + 2] - mid[2], y = up ? a : b, d = up ? -b : a;
      const x1 = x * cy + d * sy, d1 = d * cy - x * sy;
      q[i * 3] = W / 2 + x1 * scale; q[i * 3 + 1] = H / 2 - (y * cp + d1 * sp) * scale; q[i * 3 + 2] = (d1 * cp - y * sp) * scale;
    }
    const depth = new Float32Array(W * H).fill(Infinity), face = new Int32Array(W * H), rgb = [[0, 0, 0]], colors = new Uint8ClampedArray(W * H * 4);
    const dark = matchMedia('(prefers-color-scheme: dark)').matches, grey = dark ? [70, 76, 84] : [214, 217, 222], faces = new Map();
    list.forEach((part, i) => {
      const c = off.has(keyOf(part)) ? grey : [1, 3, 5].map((k) => parseInt(FILLS[i % FILLS.length].slice(k, k + 2), 16));
      for (const s of part.solids) for (const t of model.solids[s].triangles) {
        const a = t * 9, ax = q[a], ay = q[a + 1], az = q[a + 2], bx = q[a + 3], by = q[a + 4], bz = q[a + 5], ex = q[a + 6], ey = q[a + 7], ez = q[a + 8];
        const area = (bx - ax) * (ey - ay) - (by - ay) * (ex - ax);
        if (Math.abs(area) < 1e-9) continue;
        let nx = (by - ay) * (ez - az) - (bz - az) * (ey - ay), ny = (bz - az) * (ex - ax) - (bx - ax) * (ez - az), nz = area;
        const l = Math.hypot(nx, ny, nz) * (nz > 0 ? -1 : 1); nx /= l; ny /= l; nz /= l;
        const key = s + '|' + Math.round(nx * 40) + '|' + Math.round(ny * 40);
        let id = faces.get(key);
        if (!id) { const k = 0.6 + 0.4 * Math.max(0, -nx * 0.35 - ny * 0.75 - nz * 0.56); id = rgb.length; rgb.push(c.map((v) => v * k)); faces.set(key, id); }
        const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, ex) - 0.5)), x1 = Math.min(W - 1, Math.floor(Math.max(ax, bx, ex) - 0.5)), y0 = Math.max(0, Math.ceil(Math.min(ay, by, ey) - 0.5)), y1 = Math.min(H - 1, Math.floor(Math.max(ay, by, ey) - 0.5));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const px = x + 0.5, py = y + 0.5, u = ((bx - px) * (ey - py) - (by - py) * (ex - px)) / area, v = ((ex - px) * (ay - py) - (ey - py) * (ax - px)) / area, w = 1 - u - v;
          if (u < -1e-6 || v < -1e-6 || w < -1e-6) continue;
          const z = u * az + v * bz + w * ez, at = y * W + x;
          if (z < depth[at]) { depth[at] = z; face[at] = id; }
        }
      }
    });
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const at = y * W + x, f = face[at], line = (x + 1 < W && face[at + 1] !== f) || (y + 1 < H && face[at + W] !== f), k = at * 4;
      if (!f && !line) continue;
      const c = rgb[f], m = line ? 0.38 : 1;
      colors[k] = f ? c[0] * m : 90; colors[k + 1] = f ? c[1] * m : 84; colors[k + 2] = f ? c[2] * m : 78; colors[k + 3] = 255;
    }
    canvas.getContext('2d').putImageData(new ImageData(colors, W, H), 0, 0);
  }
  let from = null;
  canvas.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!from) return;
    yaw += (e.clientX - from[0]) * 0.01;
    if (e.pointerType === 'mouse') pitch = Math.max(-0.2, Math.min(1.45, pitch + (e.clientY - from[1]) * 0.008));
    from = [e.clientX, e.clientY];
    draw();
  });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { from = null; });
  canvas.addEventListener('keydown', (e) => { const k = { ArrowLeft: -0.15, ArrowRight: 0.15 }[e.key]; if (k) { yaw += k; e.preventDefault(); draw(); } });
  addEventListener('resize', draw);
})();
