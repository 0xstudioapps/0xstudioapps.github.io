// 0X Tile web hesaplayıcısı: oda + karo -> kaç karo/kutu, döşeme çizimi, kesim listesi (0X Tile motoru, tarayıcıda).
// Levha ve boy sayfalarının kardeşi: aynı sayı okuma, birim, iş parçacığı ve paylaşım düzeni.
(() => {
  'use strict';
  const BASE = document.currentScript.src;
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const UNIT = { mm: 1, cm: 10, in: 25.4 };
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let unit = C.unit;

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    if (/^(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    const m = s.match(/^(?:(\d+(?:\.\d+)?)[\s-]+)?(\d+)\/(\d+)$/);
    if (m && +m[3] > 0) return (m[1] ? +m[1] : 0) + +m[2] / +m[3];
    return NaN;
  }
  const toMm = (s) => parse(s) * UNIT[unit];
  function show(mm, u = unit, digits) {
    const d = digits ?? (u === 'mm' ? 0 : u === 'cm' ? 1 : 2);
    const f = 10 ** d;
    const s = String(Math.round((mm / UNIT[u]) * f) / f);
    return C.decimalComma ? s.replace('.', ',') : s;
  }
  const dec = (v, d = 1) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };

  // ---- girişler ----
  const LEN = ['rl', 'rw', 'tl', 'tw'];
  for (const id of [...LEN, 'joint', 'perbox', 'breakage']) $(id).addEventListener('input', () => { markPreset(); schedule(); });
  for (const id of ['pattern', 'start']) $(id).addEventListener('change', () => schedule(0));

  function drawPresets() {
    const box = $('presets');
    box.textContent = '';
    for (const p of (unit === 'in' && C.presetsIn) || C.presets) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = (p.name ? p.name + ' · ' : '') + `${show(p.l)} × ${show(p.w)}`;
      b.dataset.l = p.l; b.dataset.w = p.w;
      b.addEventListener('click', () => { $('tl').value = show(p.l); $('tw').value = show(p.w); markPreset(); schedule(0); });
      box.appendChild(b);
    }
    markPreset();
  }
  function markPreset() {
    const l = toMm($('tl').value), w = toMm($('tw').value);
    for (const b of $('presets').children) b.setAttribute('aria-pressed', Math.abs(+b.dataset.l - l) < 1 && Math.abs(+b.dataset.w - w) < 1 ? 'true' : 'false');
  }
  function setUnit(u) {
    if (u === unit || !UNIT[u]) return;
    for (const id of LEN) { const v = parse($(id).value); if (v > 0) $(id).value = show(v * UNIT[unit], u); }
    unit = u; showUnit(); drawPresets(); schedule(0);
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-unit-label]')) el.textContent = unit;
    $('r-area-l').textContent = unit === 'in' ? 'ft²' : 'm²';
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });

  function collect() {
    const n = (id, def) => { const v = parse($(id).value); return v >= 0 ? v : def; };
    return {
      width: toMm($('rl').value), height: toMm($('rw').value),
      tileL: toMm($('tl').value), tileW: toMm($('tw').value),
      joint: Math.min(n('joint', 2), 20), pattern: $('pattern').value, start: $('start').value,
      perBox: Math.floor(n('perbox', 0)), breakage: Math.min(n('breakage', 5), 50), kerf: 2,
    };
  }

  // ---- hesap (ayrı iş parçacığında; olmazsa sayfada) ----
  let worker = null, noWorker = typeof Worker === 'undefined', busy = false, seq = 0, timer = 0, current = null, shown = null, engine = null;
  function schedule(delay = 300) { clearTimeout(timer); timer = setTimeout(run, delay); }
  function getWorker() {
    if (worker) return worker;
    try { worker = new Worker(new URL('worker.js', BASE), { type: 'module' }); } catch (err) { return null; }
    worker.onmessage = (e) => done(e.data);
    worker.onerror = (e) => { e.preventDefault(); if (worker) worker.terminate(); worker = null; busy = false; noWorker = true; if (current) onMain(current); };
    return worker;
  }
  async function onMain(msg) {
    try { engine = engine || (await import(new URL('engine.js', BASE).href)); done({ id: msg.id, result: engine.planTiles(msg.input) }); }
    catch (err) { done({ id: msg.id, error: String(err) }); }
  }
  function run() {
    const input = collect();
    saveHash(input);
    if (!(input.width > 0 && input.height > 0)) return idle(T.needRoom);
    if (!(input.tileL > 0 && input.tileW > 0)) return idle(T.needTile);
    if ((input.width * input.height) / ((input.tileL + input.joint) * (input.tileW + input.joint)) > 20000) return idle(T.tooBig, true);
    const msg = { id: ++seq, kind: 'tiles', input };
    current = msg;
    if (noWorker) return void onMain(msg);
    if (busy && worker) { worker.terminate(); worker = null; }
    const w = getWorker();
    if (!w) { noWorker = true; return void onMain(msg); }
    busy = true; w.postMessage(msg);
  }
  function done(d) {
    if (!current || d.id !== current.id) return;
    busy = false;
    if (d.error) { console.warn(d.error); return idle(T.error, true); }
    shown = { r: d.result, input: current.input };
    render();
  }
  function idle(message, warn = false) {
    shown = null;
    for (const id of ['r-buy', 'r-boxes', 'r-area', 'r-cut']) $(id).textContent = '–';
    $('plan').textContent = ''; $('extra').textContent = '';
    $('warn').hidden = !warn; $('warn').innerHTML = warn ? `<p>${esc(message)}</p>` : '';
    $('status').textContent = warn ? '' : message;
  }

  // ---- sonuç ----
  function render() {
    if (!shown) return;
    const { r, input } = shown;
    $('status').textContent = ''; $('warn').hidden = true;
    $('r-buy').textContent = r.tilesToBuy;
    $('r-boxes').textContent = r.boxes >= 0 ? r.boxes : '–';
    $('r-area').textContent = unit === 'in' ? dec(r.areaM2 * 10.7639, 1) : dec(r.areaM2, 2);
    $('r-cut').textContent = r.cutTiles;
    const saved = r.cutTiles - r.tilesForCuts;
    const cuts = r.cuts.map((c) => `${c.count} × ${show(c.length)}×${show(c.width)}${c.notched ? ' ' + T.notched : ''}`).join(' · ');
    $('extra').innerHTML =
      esc(fill(T.summary, { full: r.fullTiles, cut: r.cutTiles, need: r.tilesNeeded, buy: r.tilesToBuy, b: input.breakage })) +
      (saved > 0 ? ' ' + esc(fill(T.reuse, { n: saved })) : '') + '<br>' +
      esc(fill(T.materials, { adh: dec(r.adhesiveKg, 1), grout: dec(r.groutKg, 1) })) +
      (cuts ? '<br>' + esc(T.cutList) + ' ' + esc(cuts) : '');
    $('plan').innerHTML = drawPlan(r, input);
  }
  function drawPlan(r, input) {
    const W = input.width, H = input.height;
    const sw = Math.max(W, H) / 400;
    let h = `<figure class="sheet"><svg viewBox="${-sw} ${-sw} ${W + 2 * sw} ${H + 2 * sw}" role="img" aria-label="${esc(T.planLabel)}">`;
    for (const a of r.areas) h += `<rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" style="fill:var(--board);stroke:var(--faint);stroke-width:${sw}"/>`;
    for (const t of r.tiles) {
      if (t.gap) continue;
      for (const p of t.pieces) {
        h += `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" style="fill:${t.full ? '#A9C8E8' : '#F2D58A'};stroke:var(--part-line);stroke-width:${sw * 0.6}"/>`;
      }
    }
    h += '</svg>';
    if (r.tileCount > r.tiles.length) h += `<p class="more-sheets">${esc(T.partial)}</p>`;
    return h + `<figcaption><span><i style="color:#A9C8E8">■</i> ${esc(T.legendFull)} &nbsp; <i style="color:#F2D58A">■</i> ${esc(T.legendCut)}</span></figcaption></figure>`;
  }

  // ---- paylaşım ----
  const num = (v) => String(Math.round(v * 100) / 100);
  function saveHash(i) {
    const h = `u=${unit}&r=${num(i.width)}x${num(i.height)}&t=${num(i.tileL)}x${num(i.tileW)}&j=${num(i.joint)}&p=${i.pattern}&s=${i.start}&b=${i.perBox}&k=${num(i.breakage)}`;
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = kv.slice(i + 1); }
    const [rl, rw] = (q.r || '').split('x').map(Number), [tl, tw] = (q.t || '').split('x').map(Number);
    if (!(rl > 0 && rw > 0 && tl > 0 && tw > 0)) return false;
    unit = UNIT[q.u] ? q.u : C.unit;
    setup({ room: [rl, rw], tile: [tl, tw], joint: +q.j >= 0 ? +q.j : 2, pattern: q.p, start: q.s, perBox: +q.b > 0 ? +q.b : '', breakage: +q.k >= 0 ? +q.k : 5 });
    return true;
  }
  function setup(d) {
    $('rl').value = show(d.room[0]); $('rw').value = show(d.room[1]);
    $('tl').value = show(d.tile[0]); $('tw').value = show(d.tile[1]);
    $('joint').value = String(d.joint); $('perbox').value = d.perBox ? String(d.perBox) : '';
    $('breakage').value = String(d.breakage);
    if (['straight', 'half', 'third'].includes(d.pattern)) $('pattern').value = d.pattern;
    if (['auto', 'corner', 'center'].includes(d.start)) $('start').value = d.start;
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  if (!loadHash()) {
    const us = C.imperialExample && /^en-US$/i.test(navigator.language || '');
    if (us) { unit = 'in'; setup(C.imperialExample); } else setup(C.example);
  }
  showUnit(); drawPresets(); run();
})();
