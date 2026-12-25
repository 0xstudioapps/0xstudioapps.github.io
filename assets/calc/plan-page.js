// Hazır plan sayfası: ölçüler -> parça listesi, 3B çizim, kanal yerleri, levha planı. Hesap ziyaretçinin tarayıcısında olur.
(async () => {
  'use strict';
  const BASE = document.currentScript.src;
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const $ = (id) => document.getElementById(id);
  const W = PlanWords;
  // Tarifli planlar (C.recipe) uygulamanın motoruyla çizilir; ilk 8 planın hesabı plans.js'te durur.
  let core = null;
  if (C.recipe) {
    try { core = await import(new URL('engine.js', BASE).href); } catch (err) { $('warn').hidden = false; $('warn').textContent = T.error; return; }
  }
  const P = core ? recipePlan() : Plans.PLANS[C.plan];
  function recipePlan() {
    const build = (v) => {
      const m = core.planRecipe({ recipe: C.recipe, values: v, board: v.board });
      return { ...m, allParts: m.parts, parts: m.parts.filter((p) => !p.ready), cells: m.possible ? m.cells : [0] };
    };
    const info = build({}), pick = (f) => Object.fromEntries(info.inputs.map((i) => [i.key, f(i)]));
    return { kind: info.kind, style: info.style, stock: info.stock, build, defaults: { ...pick((i) => i.value), board: 'birch' }, limits: pick((i) => [i.min, i.max]) };
  }
  const UNIT = { mm: 1, cm: 10, in: 25.4 };
  const FILLS = ['#E8C39E', '#B5D6A7', '#A9C8E8', '#E8A9A9', '#D4B5E8', '#F2D58A', '#9FD8CF', '#E8B98F', '#C9C9A3', '#B9C4D8'];
  const STOCK = P.stock || 'sheet', BAR = STOCK === 'wood' || STOCK === 'steel';
  // Satın alınan boy: levha (boy x en), kereste ya da çelik profil (yalnız boy); kumaşta top eni seçenektir.
  const SHEETS = { sheet: [[2440, 1220], [2500, 1250], [2800, 2070], [1525, 1525], [3050, 1525]], wood: [[4000], [3000], [5000], [2438.4], [3657.6], [4876.8]], steel: [[6000], [3000], [6096], [7315.2]], roll: [[0]] }[STOCK];
  if (C.sold) SHEETS.splice(0, SHEETS.length, BAR ? [C.sold[0]] : C.sold.slice(0, 2));
  const COUNT = W.COUNTS;
  const KERF = C.saw === false ? 0 : STOCK === 'steel' ? 2 : 3.2;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));

  let unit = C.unit;
  if (C.lang === 'en' && /^en-(US|CA)$/i.test(navigator.language || '')) unit = 'in';
  const v = { ...P.defaults, sheet: 0, pal: 0 };
  if (unit === 'in' && 'lum' in v) { v.lum = 1; v.sheet = 4; }
  if (unit === 'in' && core) {
    // İnç kullanan yuvarlak ölçülerle başlar (uygulamadaki startValues); boylar da ABD'deki gibi ayakla satılır.
    for (const [k, [lo, hi_]] of Object.entries(P.limits)) {
      if (k === 't' && v[k] === 18) v[k] = 18.256;
      else if (STOCK === 'steel' && k === 'k' && v[k] === 25) v[k] = 25.4;
      else if (hi_ >= 300 && v[k] >= 150) v[k] = Math.min(hi_, Math.max(lo, Math.round(v[k] / 25.4) * 25.4));
    }
    if (!C.sold) v.sheet = STOCK === 'steel' ? 2 : STOCK === 'wood' ? 4 : 0;
  }
  for (const el of document.querySelectorAll('[data-stock]')) el.hidden = !el.dataset.stock.split(' ').includes(BAR ? 'bar' : STOCK) || (!!C.stuff && el.dataset.stock === 'sheet') || (!!C.stuff && el.tagName === 'P');

  // ---- sayılar -------------------------------------------------------------------------------
  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (/^(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    const m = s.match(/^(?:(\d+)[\s-]+)?(\d+)\/(\d+)$/);
    return m && +m[3] > 0 ? (m[1] ? +m[1] : 0) + +m[2] / +m[3] : NaN;
  }
  /** mm -> geçerli birimde yazı; inç 1/32'ye kadar kesirli. */
  function show(mm, u = unit) {
    if (u !== 'in') {
      const s = String(Math.round((mm / UNIT[u]) * 10) / 10);
      return C.decimalComma ? s.replace('.', ',') : s;
    }
    let n = Math.round((mm / 25.4) * 32), d = 32;
    const w = Math.floor(n / 32);
    n -= w * 32;
    if (!n) return String(w);
    while (n % 2 === 0) { n /= 2; d /= 2; }
    return (w ? w + ' ' : '') + n + '/' + d;
  }

  // ---- alanlar -------------------------------------------------------------------------------
  const inputs = {};
  for (const [k, label] of C.fields) {
    const l = document.createElement('label');
    l.className = 'f';
    {
      l.innerHTML = `<span>${esc(label)}${COUNT.has(k) ? '' : ' (<i data-unit-label></i>)'}</span><input type="text" id="f-${k}" inputmode="${COUNT.has(k) ? 'numeric' : 'decimal'}" autocomplete="off">`;
      l.lastChild.addEventListener('input', () => { read(k); run(); });
      l.lastChild.addEventListener('blur', () => { write(k); });
    }
    $('dims').appendChild(l);
    inputs[k] = l.querySelector('input');
  }
  // Seçenekler: her biri bir derdi çözer, altında ne işe yaradığı yazar.
  for (const [k, label, opts] of C.choices) {
    const f = document.createElement('div');
    f.className = 'choice';
    f.innerHTML = `<span>${esc(label)}</span><div class="seg" role="group" aria-label="${esc(label)}">${opts.map(([val, name]) => `<button type="button" data-v="${val}">${esc(name)}</button>`).join('')}</div><p class="hint"></p>`;
    f.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { v[k] = +b.dataset.v; run(); } });
    f.dataset.k = k;
    $('choices').appendChild(f);
  }
  function drawChoices() {
    for (const [k, , opts] of C.choices) {
      const f = $('choices').querySelector(`[data-k=${k}]`);
      for (const b of f.querySelectorAll('button')) b.setAttribute('aria-pressed', +b.dataset.v === v[k] ? 'true' : 'false');
      f.querySelector('.hint').textContent = local(opts.find((o) => o[0] === v[k])[2]);
      for (const b of f.querySelectorAll('button')) b.textContent = local(opts.find((o) => o[0] === +b.dataset.v)[1]);
    }
    for (const [k, by, on] of C.off || []) if (inputs[k]) inputs[k].disabled = on === 'more' ? v[by] > 0 : v[by] === on;
  }
  // Renkler: çizim boyanır, altında odaya ne hava verdiği yazar.
  $('colors').innerHTML = C.palettes.map(([name, , a, b], i) => `<button type="button" data-i="${i}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${esc(name)}</button>`).join('');
  $('colors').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { v.pal = +b.dataset.i; run(); } });
  function drawColors() {
    const [, why, a, b] = C.palettes[v.pal];
    for (const x of $('colors').querySelectorAll('button')) x.setAttribute('aria-pressed', +x.dataset.i === v.pal ? 'true' : 'false');
    $('color-why').textContent = local(why);
    $('view').style.setProperty('--a', a);
    $('view').style.setProperty('--b', b);
  }
  const bad = new Map();
  function read(k) {
    const [lo, hi] = P.limits[k];
    const n = COUNT.has(k) ? Math.round(parse(inputs[k].value)) : parse(inputs[k].value) * UNIT[unit];
    const ok = n >= lo - 0.5 && n <= hi + 0.5;
    if (ok) { v[k] = COUNT.has(k) ? n : Math.round(n * 10) / 10; bad.delete(k); } else bad.set(k, [lo, hi]);
    inputs[k].setAttribute('aria-invalid', ok ? 'false' : 'true');
  }
  function write(k) {
    inputs[k].value = COUNT.has(k) ? v[k] : show(v[k]);
    inputs[k].setAttribute('aria-invalid', 'false');
    if (bad.delete(k)) run();
  }
  function drawUnits() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-unit-label]')) el.textContent = unit;
    const s = $('f-sheet');
    if (C.sold && unit === 'in') SHEETS[0] = SHEETS[0].map((x) => Math.round((BAR ? C.sold[0] : x) / 304.8) * 304.8); else if (C.sold) SHEETS[0] = BAR ? [C.sold[0]] : C.sold.slice(0, 2);
    s.innerHTML = SHEETS.map(([a, b], i) => `<option value="${i}">${show(a)}${b ? ' × ' + show(b) : ''} ${unit}</option>`).join('');
    s.value = v.sheet;
  }
  $('units').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-unit]');
    if (!b || b.dataset.unit === unit) return;
    unit = b.dataset.unit;
    drawUnits();
    for (const k in inputs) write(k);
    run();
  });
  $('f-sheet').addEventListener('change', (e) => { v.sheet = +e.target.value; run(); });
  $('f-board').innerHTML = ['birch', 'ply', 'mdf', 'chip'].map((b) => `<option value="${b}">${esc(T['board_' + b])}</option>`).join('');
  $('f-board').addEventListener('change', (e) => { v.board = e.target.value; run(); });

  // ---- bağlantı ------------------------------------------------------------------------------
  const KEYS = [...C.fields.map((f) => f[0]), ...C.choices.map((f) => f[0]), 'board', 'sheet', 'pal'];
  function save() {
    const h = '#u=' + unit + KEYS.filter((k) => v[k] !== undefined).map((k) => `&${k}=${v[k]}`).join('');
    try { history.replaceState(null, '', h); } catch (err) { /* dosyadan açılmış sayfa */ }
    for (const a of document.querySelectorAll('.langs a')) a.href = a.pathname + h;
  }
  function load() {
    const q = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
    if (UNIT[q.u]) unit = q.u;
    for (const k of KEYS) {
      if (!(k in q)) continue;
      if (k === 'board') { if (Plans.BOARD[q.board]) v.board = q.board; }
      else if (k === 'pal') { if (C.palettes[+q.pal]) v.pal = +q.pal; }
      else if (k === 'sheet') { if (SHEETS[+q.sheet]) v.sheet = +q.sheet; }
      else if (+q[k] >= P.limits[k][0] && +q[k] <= P.limits[k][1]) v[k] = +q[k];
    }
    if (v.board) $('f-board').value = v.board;
  }

  // ---- 3B çizim ------------------------------------------------------------------------------
  const A = (30 * Math.PI) / 180, E = (20 * Math.PI) / 180;
  const ca = Math.cos(A), sa = Math.sin(A), ce = Math.cos(E), se = Math.sin(E);
  const proj = (x, y, z) => [x * ca + y * sa, -(z * ce + (-x * sa + y * ca) * se)];
  function draw(m) {
    const [WD, D, H] = m.size;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, g = '';
    const poly = (pts, cls) => {
      const s = pts.map((p) => {
        const q = proj(...p);
        x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]);
        return q.map((n) => n.toFixed(1)).join();
      });
      return `<polygon class="${cls}" points="${s.join(' ')}"/>`;
    };
    if (core) {
      for (const b of m.boxes) {
        const own = b.free ? C.fills[b.part] : undefined;
        g += `<g data-part="${b.part}"${C.accent.includes(b.part) ? ' class="acc"' : ''}${own ? ` style="--c:${own}"` : ''}>` + b.faces.map((f) => poly(f.at, `face" style="--k:${Math.round(Math.abs(f.shade) * (f.shade < 0 ? 24 : 26))}%;--m:${f.shade < 0 ? '#000' : '#fff'}`)).join('') + '</g>';
      }
    } else for (const b of Plans.order(m.boxes)) {
      const { x, y, z, dx, dy, dz } = b, X = x + dx, Y = y + dy, Z = z + dz;
      g += `<g data-part="${b.part}"${C.accent.includes(b.part) ? ' class="acc"' : ''}>` + poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], 'top') + poly([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], 'side') +
        poly([[x, y, z], [X, y, z], [X, y, Z], [x, y, Z]], 'front') + '</g>';
    }
    // Çatı saçağı gibi sıfırın dışına taşan parçada ölçü çizgisi de oradan başlar.
    const low = (i) => (core ? Math.min(0, ...m.boxes.flatMap((b) => b.faces.flatMap((f) => f.at.map((c) => c[i])))) : 0), X = low(0), Y = low(1);
    // Ölçü çizgileri de çerçevenin içinde kalsın: bazı planda en öndeki köşede parça yoktur.
    poly([[X, Y, 0], [X + WD, Y, 0], [X + WD, Y + D, 0], [X, Y, m.tall || H]], 'none');
    const px = Math.max(280, $('view').clientWidth || 600), k = (x1 - x0) / (px * 0.8), fs = 14 * k, o = 16 * k;
    const line = (a, b, text, dx, dy, anchor) => {
      const p = proj(...a), q = proj(...b);
      return `<line class="dim" x1="${p[0] + dx}" y1="${p[1] + dy}" x2="${q[0] + dx}" y2="${q[1] + dy}" stroke-width="${1.2 * k}"/>` +
        `<text class="dimt" x="${(p[0] + q[0]) / 2 + dx * 1.35}" y="${(p[1] + q[1]) / 2 + dy * 1.35 + (dy ? fs * 0.7 : 0)}" font-size="${fs}" text-anchor="${anchor}" dominant-baseline="central">${esc(text)}</text>`;
    };
    g += line([X, Y, 0], [X + WD, Y, 0], show(WD), 0, o, 'middle') + line([X + WD, Y, 0], [X + WD, Y + D, 0], show(D), o * 0.7, o, 'start') + line([X, Y, 0], [X, Y, m.tall || H], show(m.tall || H), -o, 0, 'end');
    const pad = fs * Math.max(3.4, Math.max(show(m.tall || H).length, show(D).length) * 0.6);
    $('view').innerHTML = `<svg viewBox="${x0 - pad - o} ${y0 - o * 0.5} ${x1 - x0 + pad * 2 + o * 2} ${y1 - y0 + o * 4.6}" role="img" aria-label="${esc(C.name)} ${esc([WD, D, m.tall || H].map((n) => show(n)).join(' × '))} ${unit}">${g}</svg>`;
  }

  // ---- plana özel sayılar: uzunluklar seçilen birimde, kalanlar olduğu gibi ----
  const LEN = new Set(['high', 'rod', 'upmm']), num = (n) => (C.decimalComma ? String(n).replace('.', ',') : String(n));
  const FT = new Set(['trim', 'liner', 'metres', 'tape']);
  function words(m) {
    if (core) return W.planWords({ ...m, parts: m.allParts }, v, unit, C.lang, show);
    const o = {};
    for (const [k, x] of Object.entries(m.vars || {})) o[k] = LEN.has(k) ? show(x) + ' ' + unit : FT.has(k) ? (unit === 'in' ? Math.ceil(x / 0.3048) + ' ft' : num(x) + ' m') : num(x);
    if (o.kg && unit === 'in') o.kg = Math.round(m.vars.kg * 2.2046) + ' lb'; else if (o.kg) o.kg += ' kg';
    if (o.load && unit === 'in') o.load = Math.round((m.vars.load * 2.2046) / 10) * 10 + ' lb'; else if (o.load) o.load += ' kg';
    if (o.wood) o.wood = unit === 'in' ? Math.round(m.vars.wood * 35.31) + ' ft³' : o.wood + ' m³';
    if (o.bags) { o.bagv = unit === 'in' ? '1.5 ft³' : '50 L'; if (unit === 'in') o.bags = Math.ceil(m.vars.litres / 28.317 / 1.5); }
    if (o.litres) o.litres = unit === 'in' ? Math.round(m.vars.litres / 28.317) + ' ft³' : o.litres + ' L';
    return o;
  }
  // Metinlerin içindeki ölçüler de seçilen birimde ve o anki tasarımın sayılarıyla yazılır.
  const local = (s) => (unit === 'in' ? W.inchText(s, C.lang) : s);
const all = (q) => [...document.querySelectorAll(q)], raw = C.raw && [C.raw.lead, ...C.raw.solved.flat(), ...C.raw.steps.flat(), ...C.raw.tips];
  const texts = [...all('.hero .lead'), ...all('.solve dt, .solve dd'), ...all('article ol b, article ol span'), ...all('article ul li')].map((el, i) => [el, raw ? raw[i] : el.textContent]);
  function drawTexts(m) {
    const w = words(m);
    for (const [el, raw] of texts) { const t = fill(local(raw), w); if (el.textContent !== t) el.textContent = t; }
  }

  // ---- parça listesi -------------------------------------------------------------------------
  const sheetPart = (p) => !!core || p.key !== 'slat';
  const section = (p) => `${show(p.t)} × ${show(p.w)}`;
  function list(m) {
    $('parts').innerHTML = `<thead><tr><th>${esc(T.part)}</th><th class="n">${esc(BAR ? T.length : T.size)} (${unit})</th>${STOCK === 'roll' ? '' : `<th class="n">${esc(BAR ? T.section : T.thick)}</th>`}<th class="n">${esc(T.qty)}</th></tr></thead><tbody>` +
      m.parts.map((p, i) => `<tr data-part="${p.key}" tabindex="0"><td><i style="background:${FILLS[i % FILLS.length]}"></i>${esc(C.parts[p.key])}</td><td class="n">${BAR ? show(p.l) : `${show(p.l)} × ${show(p.w)}`}</td>${STOCK === 'roll' ? '' : `<td class="n">${BAR ? section(p) : show(p.t)}</td>`}<td class="n">${p.q}</td></tr>`).join('') + '</tbody>';
    const slats = m.parts.filter((p) => !sheetPart(p)).reduce((a, p) => a + (p.l * p.q) / 1000, 0);
    const wheel = v.wheel > 0 ? 1 : 0;
    const vars = { screws: m.screws, records: m.records, led: m.led, slats: Math.ceil(slats * 1.05 * 10) / 10, legs: m.legs ? m.legs.n : 0, legh: m.legs ? show(m.legs.h) + ' ' + unit : '', wheel: wheel ? show(v.wheel) + ' ' + unit : '', ...words(m) };
if (core) $('hardware').innerHTML = C.hardware.filter(([when]) => W.needed(m, v, when)).map(([, s]) => `<li>${esc(fill(local(s), vars))}</li>`).join('');
    else $('hardware').innerHTML = C.hardware.filter(([when]) => !when || (when === 'legs' && m.legs.n) || (when === 'mid' && m.legs.n && m.legs.mid) || v[when] > 0 || (m.vars && m.vars[when] > 0)).map(([, s]) => `<li>${esc(fill(local(s), vars))}</li>`).join('');
  }
  document.addEventListener('pointerover', hi);
  document.addEventListener('focusin', hi);
  function hi(e) {
    const r = e.target.closest && e.target.closest('#parts tr[data-part]');
    const key = r ? r.dataset.part : null;
    $('view').classList.toggle('pick', !!key);
    for (const x of $('view').querySelectorAll('g[data-part]')) x.classList.toggle('on', x.dataset.part === key);
  }

  // ---- kanal ölçüleri (yalnız birbirine geçen planlarda) ---------------------------------------
  function slots(m) {
    const box = $('slots');
    if (!m.slots) return;
    const s = m.slots, one = (len, at, title, note) => {
      const d = v.d, k = len / Math.max(280, box.clientWidth || 600), fs = 12.5 * k;
      let g = `<rect class="front" x="0" y="0" width="${len}" height="${d}" stroke-width="${k}"/>`;
      at.forEach((a, i) => {
        g += `<rect class="slot" x="${a}" y="0" width="${s.width}" height="${s.depth}" stroke-width="${k}"/>` +
          `<text class="dimt" x="${a}" y="${-fs * (i % 2 && len < 260 * at.length ? 1.9 : 0.75)}" font-size="${fs}" text-anchor="start">${show(a)}</text>`;
      });
      return `<figure class="sheet"><figcaption><b>${esc(title)}</b><span>${esc(note)}</span></figcaption><svg viewBox="${-k} ${-fs * 2.9} ${len + fs * 3} ${d + fs * 3}" role="img" aria-label="${esc(title)}">${g}</svg></figure>`;
    };
    const note = fill(T.slotNote, { w: show(s.width), d: show(s.depth), u: unit });
    box.innerHTML = one(v.h, s.upright, `${C.parts.upright}: ${T.slotUpright}`, note) + one(v.w, s.shelf, `${C.parts.shelf}: ${T.slotShelf}`, note);
  }

  // ---- levha planı ---------------------------------------------------------------------------
  let worker = null, noWorker = typeof Worker === 'undefined', engine = null, seq = 0, timer = 0;
  const waiting = new Map();
  function done(d) {
    const f = waiting.get(d.id);
    waiting.delete(d.id);
    if (f) f(d);
  }
  async function main(msg) {
    try {
      engine = engine || (await import(new URL('engine.js', BASE).href));
      done({ id: msg.id, result: (msg.kind === 'bars' ? engine.planBars : engine.planPanels)(msg.input) });
    } catch (err) {
      done({ id: msg.id, error: String(err) });
    }
  }
  const open = new Map();
  function ask(input) {
    return new Promise((ok) => {
      const msg = { id: ++seq, kind: BAR ? 'bars' : 'panels', input };
      waiting.set(msg.id, (d) => { open.delete(msg.id); ok(d); });
      open.set(msg.id, msg);
      if (!noWorker && !worker) {
        try {
          worker = new Worker(new URL('worker.js', BASE), { type: 'module' });
          worker.onmessage = (e) => done(e.data);
          worker.onerror = (e) => { e.preventDefault(); worker = null; noWorker = true; for (const x of [...open.values()]) main(x); };
        } catch (err) { noWorker = true; }
      }
      if (noWorker) main(msg); else worker.postMessage(msg);
    });
  }
  function textIn(x, y, w, h, lines, fs, cls) {
    const tall = h > w * 1.4, along = tall ? h : w, across = tall ? w : h;
    for (const k of [1, 0.8, 0.62]) for (const ls of [lines, [lines[0].split(',')[0], ...lines.slice(1)], [lines.join(' ')], [lines[0].split(',')[0]]]) {
      const s = fs * k;
      if (across < s * (ls.length * 1.2 + 0.2) || ls.some((l) => (l.length + 1) * s * 0.55 > along)) continue;
      const cx = x + w / 2, cy = y + h / 2;
      return ls.map((l, i) => `<text class="${cls}" x="${cx}" y="${cy + (i - (ls.length - 1) / 2) * s * 1.2}" font-size="${s}" text-anchor="middle" dominant-baseline="central"${tall ? ` transform="rotate(-90 ${cx} ${cy})"` : ''}>${esc(l)}</text>`).join('');
    }
    return '';
  }
  function sheetSvg(s, rowOf, title) {
    const k = s.length / Math.max(280, $('sheets').clientWidth || 600), fs = 12.5 * k;
    let g = `<rect width="${s.length}" height="${s.width}" style="fill:var(--board);stroke:var(--faint);stroke-width:${k}"/>`;
    for (const o of s.offcuts) g += `<rect x="${o.x}" y="${o.y}" width="${o.length}" height="${o.width}" style="fill:var(--good-soft);stroke:var(--good);stroke-width:${k};stroke-dasharray:${4 * k} ${3 * k}"/>` + textIn(o.x, o.y, o.length, o.width, [T.offcut, `${show(o.length)}×${show(o.width)}`], fs * 0.9, 'svg-off');
    for (const p of s.placements) {
      const own = p.rotated ? [p.width, p.length] : [p.length, p.width];
      g += `<rect x="${p.x}" y="${p.y}" width="${p.length}" height="${p.width}" style="fill:${FILLS[rowOf[p.part] % FILLS.length]};stroke:var(--part-line);stroke-width:${k}"/>` + textIn(p.x, p.y, p.length, p.width, [p.label, `${show(own[0])}×${show(own[1])}`], fs, 'svg-label');
    }
    return `<svg viewBox="${-k} ${-k} ${s.length + 2 * k} ${s.width + 2 * k}" role="img" aria-label="${esc(title)}">${g}</svg>`;
  }
  let stamp = 0;
  function showCut(html, warn, need) {
    $('need').textContent = need;
    $('sheets').innerHTML = html;
    $('sheet-warn').hidden = !warn;
    $('sheet-warn').innerHTML = warn;
  }
  /** Boy kesimi: aynı kesitler bir arada; aynı kesilen boylar tek satırda, yanında kaç tane olduğu yazar. */
  async function bars(m) {
    const my = ++stamp, len = SHEETS[v.sheet][0], secs = [...new Set(m.parts.map(section))];
    const res = await Promise.all(secs.map((s) => {
      const rowOf = [], parts = [];
      m.parts.forEach((p, i) => { if (section(p) === s) { rowOf.push(i); parts.push({ label: C.parts[p.key], length: p.l, quantity: p.q }); } });
      return ask({ stock: { length: len }, parts, kerf: KERF, trim: 0, minOffcutLength: 300 }).then((d) => ({ s, d, rowOf }));
    }));
    if (my !== stamp) return;
    let html = '', warn = '';
    const need = [];
    for (const { s, d, rowOf } of res) {
      if (d.error) { warn += `<p>${esc(T.error)}</p>`; continue; }
      for (const u of d.result.unplaced) warn += `<p>${esc(fill(T.tooLong, { name: u.label }))}</p>`;
      if (d.result.barCount) need.push(fill(T.sheetsNeed, { n: d.result.barCount, t: `${show(len)} ${unit} (${s})` }));
      const same = new Map();
      for (const b of d.result.bars) { const k = b.pieces.map((p) => p.part + ':' + p.start).join(); same.has(k) ? same.get(k).n++ : same.set(k, { b, n: 1 }); }
      const k = len / Math.max(280, $('sheets').clientWidth || 600), H = 40 * k, fs = 12.5 * k;
      html += `<figure class="sheet"><figcaption><b>${esc(s)} ${unit}</b><span>${esc(fill(T.usedOf, { p: Math.round(d.result.utilization * 100) }))}</span></figcaption>`;
      for (const { b, n } of same.values()) {
        let g = `<rect width="${len}" height="${H}" style="fill:var(--board);stroke:var(--faint);stroke-width:${k}"/>`;
        for (const p of b.pieces) g += `<rect x="${p.start}" y="0" width="${p.length}" height="${H}" style="fill:${FILLS[rowOf[p.part] % FILLS.length]};stroke:var(--part-line);stroke-width:${k}"/>` + textIn(p.start, 0, p.length, H, [p.label, show(p.length)], fs, 'svg-label');
        if (b.reusableOffcut) g += textIn(len - b.leftover, 0, b.leftover, H, [`${T.offcut} ${show(b.reusableOffcut)}`], fs * 0.9, 'svg-off');
        html += `<div class="bar"><b>${n} ×</b><svg viewBox="${-k} ${-k} ${len + 2 * k} ${H + 2 * k}" role="img" aria-label="${esc(b.pieces.map((p) => p.label + ' ' + show(p.length)).join(', '))}">${g}</svg></div>`;
      }
      html += '</figure>';
    }
    showCut(html, warn, need.join(' + '));
    const main = m.parts.filter((p) => section(p) === secs[0]).map((p) => [encodeURIComponent(C.parts[p.key]).slice(0, 72), p.l, p.q].join(',')).join(';');
    $('to-calc').href = `${C.calc}#u=${unit}&b=${len}&k=${KERF}&t=0&p=${main}`;
  }
  /** Kumaş topu: yerleşim plans.js'te hesaplanır, burada yalnız çizilir. */
  function roll(m) {
    ++stamp;
    const R = m.roll, rowOf = [], pl = R.pieces.map((p) => {
      const i = m.parts.findIndex((q) => q.key === p.key), own = [m.parts[i].l, m.parts[i].w];
      rowOf[i] = i;
      return { part: i, label: C.parts[p.key], x: p.x, y: p.y, length: p.l, width: p.w, rotated: own[0] !== p.l };
    });
    const title = fill(T.rollTitle, { w: `${show(R.width)} ${unit}` }), used = R.pieces.reduce((a, p) => a + p.l * p.w, 0) / (R.width * R.length);
    showCut(`<figure class="sheet"><figcaption><b>${esc(title)}</b><span>${esc(fill(T.usedOf, { p: Math.round(used * 100) }))}</span></figcaption>${sheetSvg({ length: R.length, width: R.width, placements: pl, offcuts: [] }, rowOf, title)}</figure>`, '', words(m).metres);
    $('to-calc').parentNode.hidden = true;
  }
  async function sheets(m) {
    if (BAR) return bars(m);
    if (STOCK === 'roll') return roll(m);
    const my = ++stamp;
    const [L, WS] = SHEETS[v.sheet], grained = !C.stuff;
    const groups = [...new Set(m.parts.filter(sheetPart).map((p) => p.t))].sort((a, b) => b - a);
    const res = await Promise.all(groups.map((t) => {
      const rowOf = [], parts = [];
      m.parts.forEach((p, i) => {
        if (p.t !== t || !sheetPart(p)) return;
        rowOf.push(i);
        parts.push({ label: C.parts[p.key], length: p.l, width: p.w, quantity: p.q, grain: grained && t === v.t });
      });
      return ask({ sheet: { length: L, width: WS, grain: grained && t === v.t }, parts, kerf: KERF, trim: 0, minOffcutLength: 200, minOffcutWidth: 100 }).then((d) => ({ t, d, rowOf }));
    }));
    if (my !== stamp) return;
    let html = '', warn = '';
    const need = [];
    for (const { t, d, rowOf } of res) {
      if (d.error) { warn += `<p>${esc(T.error)}</p>`; continue; }
      for (const u of d.result.unplaced) warn += `<p>${esc(fill(T.tooLarge, { name: u.label }))}</p>`;
      if (d.result.sheetCount) need.push(fill(T.sheetsNeed, { n: d.result.sheetCount, t: `${show(t)} ${unit}` }));
      d.result.sheets.forEach((s, i) => {
        const title = fill(T.sheetTitle, { t: `${show(t)} ${unit}`, i: i + 1, n: d.result.sheetCount });
        html += `<figure class="sheet"><figcaption><b>${esc(title)}</b><span>${esc(fill(T.usedOf, { p: Math.round(s.utilization * 100) }))}</span></figcaption>${sheetSvg(s, rowOf, title)}</figure>`;
      });
    }
    showCut(html, warn, need.join(' + '));
    const top = groups.includes(v.t) ? v.t : groups[0], p = m.parts.filter((x) => x.t === top).map((x) => [encodeURIComponent(C.parts[x.key]).slice(0, 72), x.l, x.w, x.q].join(',')).join(';');
    $('to-calc').href = `${C.calc}#u=${unit}&s=${L}x${WS}&k=${KERF}&t=0&g=1&p=${p}`;
  }

  // ---- hepsi ---------------------------------------------------------------------------------
  let last = null;
  function run() {
    const msg = [];
    drawChoices();
    drawColors();
    for (const [k, [lo, hi_]] of bad) msg.push(fill(T.range, { name: C.fields.find((f) => f[0] === k)[1], a: COUNT.has(k) ? lo : show(lo), b: COUNT.has(k) ? hi_ : show(hi_) }));
    const m = P.build(v);
    if (Math.min(...m.cells) < 80) msg.push(T.tooLow);
    else {
      last = m;
      if (m.raised) msg.push(fill(T.raised, { n: m.cols, w: show(m.limit), u: unit }));
      if (m.clear > m.limit + 1) msg.push(fill(T.weak, { w: show(m.limit), u: unit }));
      if (C.warnIf && m.vars && m.vars[C.warnIf[0]] > 0) msg.push(C.warnIf[1]);
      draw(m);
      list(m);
      slots(m);
      drawTexts(m);
      clearTimeout(timer);
      timer = setTimeout(() => sheets(m), 150);
      save();
    }
    $('span').textContent = C.spanText ? fill(local(C.spanText), { c: show(m.clear), l: show(m.limit), u: unit, records: m.records, knee: m.knee ? show(m.knee) : '', ...words(m) }) : '';
    $('warn').hidden = !msg.length;
    $('warn').innerHTML = msg.map((s) => `<p>${esc(s)}</p>`).join('');
  }
  $('print').addEventListener('click', () => print());
  let rs = 0, lastW = innerWidth;
  addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (last && Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; draw(last); slots(last); sheets(last); } }, 200); });
  load();
  drawUnits();
  for (const k in inputs) write(k);
  run();
})();
