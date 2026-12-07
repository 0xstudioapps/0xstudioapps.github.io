// Kereste hacmi hesaplayıcısı: satırlar = kalınlık + en + boy + adet -> m³, CFT (ft³) ve board feet (BF), fire ve fiyat.
// Metrik: kalınlık mm, en mm, boy m. İngiliz ölçüsü: kalınlık in (ABD çeyrek ölçüleri hızlı seçimle), en in, boy ft.
// Metrik: m³ = T/1000 × W/1000 × L × adet; ft³ = m³ × 35,3147; BF = ft³ × 12.  İngiliz: BF = T × W × L / 12 × adet; ft³ = BF / 12.
(() => {
  'use strict';
  const M3_FT3 = 35.3147;

  // ---- saf hesap (node testi de bunu kullanır) ----
  /** Tek satırın hacmi. mode: 'm' (mm, mm, m) ya da 'i' (in, in, ft). */
  function volumes(mode, t, w, l, n) {
    let m3, ft3, bf;
    if (mode === 'i') { bf = t * w * l / 12 * n; ft3 = bf / 12; m3 = ft3 / M3_FT3; }
    else { m3 = t / 1000 * w / 1000 * l * n; ft3 = m3 * M3_FT3; bf = ft3 * 12; }
    return { m3, ft3, bf };
  }
  /** Tüm satırlar + fire yüzdesi -> net ve fireli toplamlar. */
  function totals(mode, rows, wastePct) {
    const net = { m3: 0, ft3: 0, bf: 0 };
    for (const r of rows) { const v = volumes(mode, r.t, r.w, r.l, r.n); net.m3 += v.m3; net.ft3 += v.ft3; net.bf += v.bf; }
    const k = 1 + (wastePct > 0 ? wastePct : 0) / 100;
    return { net, total: { m3: net.m3 * k, ft3: net.ft3 * k, bf: net.bf * k } };
  }
  /** Toplam maliyet; unit: 'm3' | 'cft' | 'bf' (fiyat hangi birim başınaysa). */
  function cost(total, price, unit) {
    return price * (unit === 'm3' ? total.m3 : unit === 'cft' ? total.ft3 : total.bf);
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { volumes, totals, cost, M3_FT3 };
  if (typeof document === 'undefined') return;

  // ---- sayfa ----
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const IN = 25.4, FT = 0.3048;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let mode = C.mode === 'i' ? 'i' : 'm';

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const dec = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const imp = () => mode === 'i';
  const uT = () => (imp() ? 'in' : 'mm'), uL = () => (imp() ? 'ft' : 'm');

  // ---- satırlar ----
  const rowsEl = $('rows');
  function field(label, value, ph, mode_) {
    const el = document.createElement('input');
    el.type = 'text'; el.inputMode = mode_; el.autocomplete = 'off'; el.setAttribute('aria-label', label); el.placeholder = ph || label; el.value = value;
    el.addEventListener('input', () => { el._orig = null; run(); });
    return el;
  }
  function addRow(r) {
    const tr = document.createElement('div');
    tr.className = 'wrow';
    const th = field(T.thickness, r.t ? trim(r.t, 3) : '', T.thickness, 'decimal');
    const cell = document.createElement('div');
    cell.className = 'tcell';
    const qp = document.createElement('select');
    qp.className = 'qp'; qp.setAttribute('aria-label', T.quick);
    const o0 = document.createElement('option'); o0.value = ''; o0.textContent = T.quick; qp.appendChild(o0);
    for (const q of C.quarters) { const o = document.createElement('option'); o.value = String(q); o.textContent = `${Math.round(q * 4)}/4 (${trim(q, 2)} in)`; qp.appendChild(o); }
    qp.addEventListener('change', () => { if (qp.value) { th.value = trim(+qp.value, 3); qp.value = ''; run(); } });
    cell.append(th, qp);
    const w = field(T.width, r.w ? trim(r.w, 3) : '', T.width, 'decimal');
    const l = field(T.length, r.l ? trim(r.l, 3) : '', T.length, 'decimal');
    const n = field(T.qty, r.n ? String(r.n) : '', T.qty, 'numeric');
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'btn ghost del'; del.textContent = '×'; del.setAttribute('aria-label', T.remove);
    del.addEventListener('click', () => { tr.remove(); run(); });
    tr.append(cell, w, l, n, del);
    rowsEl.appendChild(tr);
    qp.hidden = !imp();
  }
  $('add').addEventListener('click', () => { addRow({ t: '', w: '', l: '', n: '' }); const i = rowsEl.lastChild.querySelector('input'); if (i) i.focus(); });
  for (const id of ['waste', 'price']) $(id).addEventListener('input', run);
  $('price-unit').addEventListener('change', run);

  function readRows() {
    return [...rowsEl.children].map((tr) => {
      const [t, w, l, n] = tr.querySelectorAll('input');
      return { t: parse(t.value), w: parse(w.value), l: parse(l.value), n: Math.round(parse(n.value)) };
    }).filter((r) => r.t > 0 && r.w > 0 && r.l > 0 && r.n > 0);
  }

  // ---- ölçü birimi ----
  function setMode(m) {
    if (m === mode || (m !== 'm' && m !== 'i')) return;
    // Değerler yeni birime çevrilir: mm <-> in, m <-> ft.
    const kT = m === 'i' ? 1 / IN : IN, kL = m === 'i' ? 1 / FT : FT;
    for (const tr of rowsEl.children) {
      const [t, w, l] = tr.querySelectorAll('input');
      const dT = m === 'i' ? 3 : 1, dL = 2;
      for (const [el, k, d] of [[t, kT, dT], [w, kT, dT], [l, kL, dL]]) {
        // Eski birime geri dönülürse yazılan ilk değer aynen gelir (mm -> in -> mm kayması olmaz).
        if (el._orig && el._orig.mode === m) { el.value = el._orig.text; el._orig = null; continue; }
        const v = parse(el.value);
        if (v > 0) { el._orig = { mode, text: el.value }; el.value = trim(v * k, d); }
      }
    }
    mode = m; showMode(); run();
  }
  function showMode() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === mode ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-u="t"]')) el.textContent = uT();
    for (const el of document.querySelectorAll('[data-u="l"]')) el.textContent = uL();
    for (const q of rowsEl.querySelectorAll('.qp')) q.hidden = !imp();
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setMode(b.dataset.unit); });

  // ---- hesap ----
  function run() {
    const body = $('res-body'); body.textContent = '';
    const clear = (msg) => { for (const id of ['r-m3', 'r-cft', 'r-bf', 'r-cost']) $(id).textContent = '–'; $('status').textContent = msg; };
    const rows = readRows();
    if (!rows.length) return clear(T.needRows);
    const w0 = parse($('waste').value), waste = w0 >= 0 && w0 <= 100 ? w0 : 0;
    const { net, total } = totals(mode, rows, waste);
    for (const r of rows) {
      const v = volumes(mode, r.t, r.w, r.l, r.n);
      const tr = document.createElement('tr');
      for (const c of [`${trim(r.t, 3)} × ${trim(r.w, 3)} ${uT()} × ${trim(r.l, 3)} ${uL()}`, String(r.n), dec(v.m3, 3), dec(v.ft3, 2), dec(v.bf, 2)]) {
        const td = document.createElement('td'); td.textContent = c; tr.appendChild(td);
      }
      body.appendChild(tr);
    }
    $('r-m3').textContent = `${dec(total.m3, 3)} m³`;
    $('r-cft').textContent = `${dec(total.ft3, 2)} CFT`;
    $('r-bf').textContent = `${dec(total.bf, 2)} BF`;
    const p = parse($('price').value);
    $('r-cost').textContent = p > 0 ? dec(cost(total, p, $('price-unit').value), 2) : '–';
    $('status').textContent = fill(waste > 0 ? T.formulaWaste : T.formula, { m3: dec(net.m3, 3), cft: dec(net.ft3, 2), bf: dec(net.bf, 2), waste: trim(waste, 1) });
    saveHash(rows, waste);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 1000) / 1000);
  function saveHash(rows, waste) {
    const p = parse($('price').value);
    const h = `u=${mode}&r=${rows.map((r) => `${num(r.t)}x${num(r.w)}x${num(r.l)}x${r.n}`).join('_')}&w=${num(waste)}&q=${$('price-unit').value}` + (p > 0 ? `&p=${num(p)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    const rows = (q.r || '').split('_').map((s) => s.split('x').map(Number)).filter((a) => a.length === 4 && a.every((x) => x > 0));
    if (!rows.length) return false;
    mode = q.u === 'i' ? 'i' : 'm';
    setup({ rows: rows.map(([t, w, l, n]) => ({ t, w, l, n })), waste: +q.w >= 0 ? +q.w : 0, priceUnit: ['m3', 'cft', 'bf'].includes(q.q) ? q.q : C.example.priceUnit, price: +q.p > 0 ? +q.p : '' });
    return true;
  }
  function setup(d) {
    $('waste').value = d.waste ? trim(d.waste, 1) : ''; $('price').value = d.price ? trim(d.price, 2) : '';
    $('price-unit').value = d.priceUnit;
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
  showMode(); run();
})();
