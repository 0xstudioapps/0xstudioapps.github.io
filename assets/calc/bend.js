// Sac bükümü hesaplayıcısı: büküm payı (BA), büküm düşümü (BD), dış geri çekilme (OSSB) ve açınım (düz) boy.
// BA = A(rad) × (R + K×T);  OSSB = tan(A/2) × (R + T);  BD = 2×OSSB − BA;  açınım = Σ dış flanş boyları − Σ BD.
// Flanş boyları DIŞ ölçüdür (dış kalıp çizgisinde, iki dış yüzün kesiştiği köşeden köşeye).
// Açı 0 ile 179 derece arasında: tan(90°) sonsuz olduğundan 180° (hem, kapalı kıvrım) bu formülle hesaplanmaz; sayfa 180 ve üstünü açık bir iletiyle reddeder.
(() => {
  'use strict';
  const MAX_ANGLE = 179;

  // ---- saf hesap (node testi de bunu kullanır) ----
  /** Açı geçerli mi: 0 < A <= 179 derece. */
  function angleOk(a) { return Number.isFinite(a) && a > 0 && a <= MAX_ANGLE; }
  /** Tek bükümün BA, OSSB, BD değerleri. Geçersiz açıda null döner (sıfıra bölme ve tan(90°) patlaması yok). */
  function bend(t, r, k, aDeg) {
    if (!angleOk(aDeg) || !(t > 0) || !(r >= 0) || !(k >= 0 && k <= 0.5)) return null;
    const a = aDeg * Math.PI / 180;
    const ba = a * (r + k * t);
    const ossb = Math.tan(a / 2) * (r + t);
    return { ba, ossb, bd: 2 * ossb - ba };
  }
  /** flanges: dış boylar (2..8); angles: aralarındaki büküm açıları (flanges.length - 1 tane). */
  function flat(t, r, k, flanges, angles) {
    const bends = angles.map((a) => bend(t, r, k, a));
    if (bends.some((b) => !b)) return null;
    const sum = flanges.reduce((s, x) => s + x, 0);
    const bd = bends.reduce((s, b) => s + b.bd, 0);
    const ba = bends.reduce((s, b) => s + b.ba, 0);
    return { bends, sum, bd, ba, flat: sum - bd };
  }
  /** Yan görünüş: dış kalıp çizgisinin köşe noktaları. Her büküm aynı yöne döner. */
  function outline(flanges, angles) {
    const pts = [[0, 0]]; let h = 0, x = 0, y = 0;
    flanges.forEach((len, i) => {
      x += len * Math.cos(h); y += len * Math.sin(h); pts.push([x, y]);
      if (i < angles.length) h += angles[i] * Math.PI / 180;
    });
    return pts;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { bend, flat, outline, angleOk, MAX_ANGLE };
  if (typeof document === 'undefined') return;

  // ---- sayfa ----
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const IN = 25.4, MAXF = 8, MINF = 2;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let mode = C.mode === 'i' ? 'i' : 'm';
  const imp = () => mode === 'i';
  const uL = () => (imp() ? 'in' : 'mm');

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const dec = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const dd = () => (imp() ? 4 : 3);

  // ---- malzeme ----
  const matEl = $('mat');
  for (const m of C.materials) { const o = document.createElement('option'); o.value = m.id; o.textContent = `${m.name} (K ${trim(m.k, 2)})`; matEl.appendChild(o); }
  { const o = document.createElement('option'); o.value = 'custom'; o.textContent = T.matCustom; matEl.appendChild(o); }
  matEl.addEventListener('change', () => { const m = C.materials.find((x) => x.id === matEl.value); if (m) $('k').value = trim(m.k, 2); run(); });
  $('k').addEventListener('input', () => {
    const k = parse($('k').value);
    const m = C.materials.find((x) => Math.abs(x.k - k) < 1e-9);
    matEl.value = m ? m.id : 'custom'; run();
  });
  for (const id of ['t', 'r']) $(id).addEventListener('input', () => { $(id)._orig = null; run(); });

  // ---- flanşlar ----
  const rowsEl = $('rows');
  function input(label, value, ph, md) {
    const el = document.createElement('input');
    el.type = 'text'; el.inputMode = md; el.autocomplete = 'off'; el.setAttribute('aria-label', label); el.placeholder = ph || ''; el.value = value;
    el.addEventListener('input', () => { el._orig = null; run(); });
    return el;
  }
  function renumber() {
    [...rowsEl.children].forEach((tr, i) => {
      const last = i === rowsEl.children.length - 1;
      tr.querySelector('.lbl').textContent = fill(T.flange, { n: i + 1 });
      const [len, ang] = tr.querySelectorAll('input');
      len.setAttribute('aria-label', fill(T.flange, { n: i + 1 }));
      ang.hidden = last; ang.setAttribute('aria-label', fill(T.bendAfter, { n: i + 1 }));
    });
    $('add').disabled = rowsEl.children.length >= MAXF;
    for (const d of rowsEl.querySelectorAll('.del')) d.disabled = rowsEl.children.length <= MINF;
  }
  function addRow(len, ang) {
    const tr = document.createElement('div'); tr.className = 'rrow';
    const lbl = document.createElement('span'); lbl.className = 'lbl';
    const l = input('', len ? trim(len, dd()) : '', '', 'decimal');
    const a = input('', ang ? trim(ang, 2) : '', '90°', 'decimal');
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'btn ghost del'; del.textContent = '×'; del.setAttribute('aria-label', T.remove);
    del.addEventListener('click', () => { if (rowsEl.children.length > MINF) { tr.remove(); renumber(); run(); } });
    tr.append(lbl, l, a, del);
    rowsEl.appendChild(tr);
    renumber();
  }
  $('add').addEventListener('click', () => {
    if (rowsEl.children.length >= MAXF) return;
    const prev = rowsEl.lastChild.querySelectorAll('input')[1];
    if (!prev.value) prev.value = '90';
    addRow('', '90'); rowsEl.lastChild.querySelector('input').focus(); run();
  });

  // ---- ölçü birimi ----
  function lengthInputs() { return [$('t'), $('r'), ...[...rowsEl.children].map((tr) => tr.querySelector('input'))]; }
  function setMode(m) {
    if (m === mode || (m !== 'm' && m !== 'i')) return;
    const k = m === 'i' ? 1 / IN : IN, d = m === 'i' ? 4 : 3;
    for (const el of lengthInputs()) {
      // Eski birime geri dönülürse yazılan ilk değer aynen gelir.
      if (el._orig && el._orig.mode === m) { el.value = el._orig.text; el._orig = null; continue; }
      const v = parse(el.value);
      if (v >= 0) { el._orig = { mode, text: el.value }; el.value = trim(v * k, d); }
    }
    mode = m; showMode(); run();
  }
  function showMode() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === mode ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-u]')) el.textContent = uL();
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setMode(b.dataset.unit); });

  // ---- hesap ----
  const NS = 'http://www.w3.org/2000/svg';
  function draw(flanges, angles) {
    const box = $('profile'); box.textContent = '';
    const pts = outline(flanges, angles);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 360, H = 170, pad = 22, w = x1 - x0 || 1, h = y1 - y0 || 1;
    const s = Math.min((W - 2 * pad) / w, (H - 2 * pad) / h);
    const ox = (W - w * s) / 2 - x0 * s, oy = (H - h * s) / 2 + y1 * s;       // y yukarı olsun
    const P = pts.map(([x, y]) => [ox + x * s, oy - y * s]);
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', T.profileAlt);
    const line = document.createElementNS(NS, 'polyline');
    line.setAttribute('points', P.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' '));
    line.setAttribute('fill', 'none'); line.setAttribute('stroke', 'currentColor'); line.setAttribute('stroke-width', '3');
    line.setAttribute('stroke-linejoin', 'round'); line.setAttribute('stroke-linecap', 'round');
    svg.appendChild(line);
    P.forEach(([x, y], i) => {
      if (i === 0 || i === P.length - 1) return;
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', '3.5'); c.setAttribute('fill', 'var(--accent)');
      svg.appendChild(c);
    });
    flanges.forEach((len, i) => {
      const mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2;
      const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1], n = Math.hypot(dx, dy) || 1;
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', (mx - dy / n * 12).toFixed(1)); t.setAttribute('y', (my + dx / n * 12 + 4).toFixed(1));
      t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '11'); t.setAttribute('fill', 'currentColor');
      t.textContent = trim(len, imp() ? 3 : 1);
      svg.appendChild(t);
    });
    box.appendChild(svg);
  }
  function run() {
    const body = $('res-body'); body.textContent = '';
    const clear = (msg, warn) => {
      for (const id of ['r-flat', 'r-sum', 'r-bd', 'r-n']) $(id).textContent = '–';
      $('status').textContent = warn ? '' : msg; $('profile').textContent = '';
      const w = $('warn'); w.hidden = !warn; w.textContent = warn || '';
    };
    const t = parse($('t').value), r = parse($('r').value), k = parse($('k').value);
    const rows = [...rowsEl.children].map((tr) => { const [l, a] = tr.querySelectorAll('input'); return { l: parse(l.value), a: parse(a.value), last: a.hidden }; });
    const flanges = rows.map((x) => x.l), angles = rows.slice(0, -1).map((x) => x.a);
    $('t').setAttribute('aria-invalid', String(!(t > 0))); $('r').setAttribute('aria-invalid', String(!(r >= 0)));
    $('k').setAttribute('aria-invalid', String(!(k >= 0 && k <= 0.5)));
    if (!(t > 0) || !(r >= 0) || flanges.some((x) => !(x > 0)) || angles.some((a) => Number.isNaN(a))) return clear(T.needInput);
    if (!(k >= 0 && k <= 0.5)) return clear('', T.kRange);
    if (angles.some((a) => !angleOk(a))) return clear('', T.angleRange);
    const res = flat(t, r, k, flanges, angles);
    res.bends.forEach((b, i) => {
      const tr = document.createElement('tr');
      for (const c of [String(i + 1), `${trim(angles[i], 2)}°`, dec(b.ba, dd()), dec(b.bd, dd()), dec(b.ossb, dd())]) { const td = document.createElement('td'); td.textContent = c; tr.appendChild(td); }
      body.appendChild(tr);
    });
    const u = uL();
    $('r-sum').textContent = `${dec(res.sum, dd())} ${u}`; $('r-bd').textContent = `${dec(res.bd, dd())} ${u}`; $('r-n').textContent = String(angles.length);
    const w = $('warn');
    if (res.flat <= 0) { $('r-flat').textContent = '–'; w.hidden = false; w.textContent = T.flatNeg; } else { $('r-flat').textContent = `${dec(res.flat, dd())} ${u}`; w.hidden = true; }
    $('status').textContent = fill(T.formula, { sum: dec(res.sum, dd()), bd: dec(res.bd, dd()), flat: dec(res.flat, dd()), u });
    draw(flanges, angles);
    saveHash(t, r, k, flanges, angles);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 10000) / 10000);
  function saveHash(t, r, k, flanges, angles) {
    const h = `u=${mode}&t=${num(t)}&r=${num(r)}&k=${num(k)}&f=${flanges.map(num).join('_')}&a=${angles.map(num).join('_')}`;
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function setup(d) {
    mode = d.mode;
    $('t').value = trim(d.t, dd()); $('r').value = trim(d.r, dd()); $('k').value = trim(d.k, 3);
    const m = C.materials.find((x) => Math.abs(x.k - d.k) < 1e-9); matEl.value = m ? m.id : 'custom';
    rowsEl.textContent = '';
    d.flanges.forEach((f, i) => addRow(f, i < d.flanges.length - 1 ? d.angles[i] : ''));
    renumber();
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    const f = (q.f || '').split('_').map(Number), a = (q.a || '').split('_').map(Number);
    const t = +q.t, r = +q.r, k = +q.k;
    if (!(t > 0) || !(r >= 0) || !(k >= 0 && k <= 0.5) || f.length < MINF || f.length > MAXF || f.some((x) => !(x > 0)) || a.length !== f.length - 1 || a.some((x) => !angleOk(x))) return false;
    setup({ mode: q.u === 'i' ? 'i' : 'm', t, r, k, flanges: f, angles: a });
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

  if (!loadHash()) setup({ mode, ...C.example });
  showMode(); run();
})();
