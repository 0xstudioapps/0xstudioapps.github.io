// İnşaat demiri hesaplayıcısı (BBS benzeri): satırlar = çap + kesim boyu + adet. Her çap için ağırlık (kg/m = d² ÷ 162),
// toplam boy, parçaları ticari çubuklara (12 m) yerleştirerek alınacak çubuk sayısı ve fire (büyükten küçüğe ilk uyan),
// alınan çubukların ağırlığı ve maliyet. Ölçüler metrik (mm, m, kg).
(() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const dec = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const kgPerM = (d) => d * d / 162;

  // ---- satırlar ----
  const rowsEl = $('rows');
  function addRow(r) {
    const tr = document.createElement('div');
    tr.className = 'rrow';
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', T.diameter);
    for (const d of C.diameters) { const o = document.createElement('option'); o.value = String(d); o.textContent = `Ø${d}`; sel.appendChild(o); }
    sel.value = String(r.d);
    const len = document.createElement('input');
    len.type = 'text'; len.inputMode = 'decimal'; len.autocomplete = 'off'; len.setAttribute('aria-label', T.cutLength); len.value = r.l ? trim(r.l, 3) : '';
    len.placeholder = T.cutLength;
    const qty = document.createElement('input');
    qty.type = 'text'; qty.inputMode = 'numeric'; qty.autocomplete = 'off'; qty.setAttribute('aria-label', T.qty); qty.value = r.n ? String(r.n) : '';
    qty.placeholder = T.qty;
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'btn ghost del'; del.textContent = '×'; del.setAttribute('aria-label', T.remove);
    del.addEventListener('click', () => { tr.remove(); run(); });
    for (const el of [sel, len, qty]) el.addEventListener(el === sel ? 'change' : 'input', run);
    tr.append(sel, len, qty, del);
    rowsEl.appendChild(tr);
  }
  $('add').addEventListener('click', () => { addRow({ d: C.diameters[2] || 10, l: '', n: '' }); const i = rowsEl.lastChild.querySelector('input'); if (i) i.focus(); });
  for (const id of ['stock', 'price']) $(id).addEventListener('input', run);

  function readRows() {
    return [...rowsEl.children].map((tr) => {
      const [sel, len, qty] = tr.querySelectorAll('select, input');
      return { d: +sel.value, l: parse(len.value), n: Math.round(parse(qty.value)) };
    }).filter((r) => r.l > 0 && r.n > 0);
  }

  /** Bir çapın parçalarını stok boyundaki çubuklara yerleştirir (büyükten küçüğe, ilk uyan). */
  function pack(pieces, stock) {
    const bins = [];
    let long = 0;
    for (const p of pieces.slice().sort((a, b) => b - a)) {
      if (p > stock + 1e-9) {
        // Çubuktan uzun parça: bindirmeyle birden fazla çubuk; tam çubuklar ve kalan parça ayrı.
        long++;
        let rest = p;
        while (rest > stock + 1e-9) { bins.push(0); rest -= stock; }
        if (rest > 1e-9) place(rest);
        continue;
      }
      place(p);
    }
    function place(p) {
      const i = bins.findIndex((free) => free + 1e-9 >= p);
      if (i >= 0) bins[i] -= p; else bins.push(stock - p);
    }
    return { bars: bins.length, waste: bins.reduce((a, b) => a + b, 0), long };
  }

  // ---- hesap ----
  function run() {
    const warn = $('warn'); warn.hidden = true;
    const body = $('res-body'); body.textContent = '';
    const clear = (msg) => { for (const id of ['r-kg', 'r-bars', 'r-waste', 'r-cost']) $(id).textContent = '–'; $('status').textContent = msg; };
    const stock = parse($('stock').value);
    if (!(stock > 0)) return clear(T.needStock);
    const rows = readRows();
    if (!rows.length) return clear(T.needRows);
    const byD = new Map();
    for (const r of rows) { const a = byD.get(r.d) || []; for (let i = 0; i < Math.min(r.n, 20000); i++) a.push(r.l); byD.set(r.d, a); }
    let kg = 0, kgBought = 0, bars = 0, wasteM = 0, totalM = 0, long = 0;
    for (const d of [...byD.keys()].sort((a, b) => a - b)) {
      const pieces = byD.get(d);
      const len = pieces.reduce((a, b) => a + b, 0);
      const p = pack(pieces, stock);
      const w = len * kgPerM(d), wb = p.bars * stock * kgPerM(d);
      kg += w; kgBought += wb; bars += p.bars; wasteM += p.waste; totalM += len; long += p.long;
      const tr = document.createElement('tr');
      for (const c of [`Ø${d}`, String(pieces.length), `${dec(len, 1)} m`, `${dec(w, 1)} kg`, String(p.bars), fill(T.pct, { v: dec(100 * p.waste / (p.bars * stock), 1) })]) {
        const td = document.createElement('td'); td.textContent = c; tr.appendChild(td);
      }
      body.appendChild(tr);
    }
    if (long) { warn.textContent = fill(T.longWarn, { n: long, stock: trim(stock, 2) }); warn.hidden = false; }
    $('r-kg').textContent = kg >= 1000 ? `${dec(kg / 1000, 3)} t` : `${dec(kg, 1)} kg`;
    $('r-bars').textContent = String(bars);
    $('r-waste').textContent = fill(T.pct, { v: dec(100 * wasteM / (bars * stock), 1) });
    const pr = parse($('price').value);
    $('r-cost').textContent = pr > 0 ? dec(kgBought * pr, 0) : '–';
    $('status').textContent = fill(T.formula, { kg: dec(kg, 1), bought: dec(kgBought, 1), bars, stock: trim(stock, 2) });
    saveHash(stock, rows);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 1000) / 1000);
  function saveHash(stock, rows) {
    const p = parse($('price').value);
    const h = `s=${num(stock)}&r=${rows.map((r) => `${r.d}x${num(r.l)}x${r.n}`).join('_')}` + (p > 0 ? `&p=${num(p)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    const rows = (q.r || '').split('_').map((s) => s.split('x').map(Number)).filter((a) => a.length === 3 && a[1] > 0 && a[2] > 0 && C.diameters.includes(a[0]));
    if (!(+q.s > 0) || !rows.length) return false;
    setup({ stock: +q.s, price: +q.p > 0 ? +q.p : '', rows: rows.map(([d, l, n]) => ({ d, l, n })) });
    return true;
  }
  function setup(d) {
    $('stock').value = trim(d.stock, 2); $('price').value = d.price ? trim(d.price, 2) : '';
    rowsEl.textContent = '';
    for (const r of d.rows) addRow(r);
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  if (!loadHash()) setup(C.example);
  run();
})();
