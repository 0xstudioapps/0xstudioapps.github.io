// Metal ağırlık hesaplayıcısı: malzeme + kesit + boy -> parça ağırlığı, toplam, metre ağırlığı, maliyet.
// Motor gerekmez (geometri); diğer sayfalarla aynı sayı okuma, birim ve paylaşım düzeni.
// Ağırlık (kg) = kesit alanı (mm²) × boy (m) × yoğunluk (g/cm³) / 1000.
(() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const IN = 25.4, FT = 0.3048, LB = 0.45359237;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let unit = C.unit; // 'mm' (mm, m, kg) ya da 'in' (in, ft, lb)
  let shape = C.example.shape;

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    if (/^(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    const m = s.match(/^(?:(\d+(?:\.\d+)?)[\s-]+)?(\d+)\/(\d+)$/);
    if (m && +m[3] > 0) return (m[1] ? +m[1] : 0) + +m[2] / +m[3];
    return NaN;
  }
  const dec = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const smart = (v) => dec(v, v < 10 ? 3 : v < 1000 ? 2 : 1);
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };

  // ---- kesit alanları (mm²) ----
  const AREA = {
    plate: (v) => v.t * v.w,
    round: (v) => Math.PI * v.d * v.d / 4,
    square: (v) => v.a * v.a,
    flat: (v) => v.w * v.t,
    hex: (v) => Math.sqrt(3) / 2 * v.s * v.s,
    tube: (v) => (2 * v.t < v.d ? Math.PI / 4 * (v.d * v.d - (v.d - 2 * v.t) ** 2) : NaN),
    rect: (v) => (2 * v.t < Math.min(v.a, v.b) ? v.a * v.b - (v.a - 2 * v.t) * (v.b - 2 * v.t) : NaN),
    angle: (v) => (v.t < Math.min(v.a, v.b) ? v.t * (v.a + v.b - v.t) : NaN),
    channel: (v) => (2 * v.t < v.h && v.t < v.b ? v.t * (v.h + 2 * v.b - 2 * v.t) : NaN),
  };
  const shapeOf = (id) => C.shapes.find((s) => s.id === id) || C.shapes[0];

  // ---- girişler ----
  function drawMaterials() {
    const sel = $('mat');
    for (const m of C.materials) {
      const o = document.createElement('option');
      o.value = m.id; o.textContent = m.rho ? `${m.name} · ${dec(m.rho, 2)}` : m.name;
      sel.appendChild(o);
    }
    sel.addEventListener('change', () => { const m = C.materials.find((x) => x.id === sel.value); if (m && m.rho) $('dens').value = dec(m.rho, 2); run(); });
    $('dens').addEventListener('input', () => { markMaterial(); run(); });
  }
  function markMaterial() {
    const r = parse($('dens').value);
    const m = C.materials.find((x) => x.rho && Math.abs(x.rho - r) < 0.005);
    $('mat').value = m ? m.id : 'custom';
  }
  function drawShapes() {
    const box = $('shapes');
    for (const s of C.shapes) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = s.name; b.dataset.id = s.id;
      b.addEventListener('click', () => { if (s.id !== shape) { shape = s.id; drawDims(); run(); } });
      box.appendChild(b);
    }
  }
  function drawDims(values) {
    const s = shapeOf(shape), box = $('dims'), old = {};
    for (const inp of box.querySelectorAll('input')) old[inp.dataset.k] = inp.value;
    box.textContent = '';
    for (const f of s.fields) {
      const l = document.createElement('label'); l.className = 'f';
      l.innerHTML = `<span></span><input type="text" inputmode="decimal" autocomplete="off">`;
      l.firstChild.textContent = `${f.label} (${unit})`;
      const inp = l.lastChild; inp.dataset.k = f.k; inp.id = 'd-' + f.k;
      inp.value = values && values[f.k] != null ? values[f.k] : (old[f.k] ?? '');
      inp.addEventListener('input', run);
      box.appendChild(l);
    }
    for (const b of $('shapes').children) b.setAttribute('aria-pressed', b.dataset.id === shape ? 'true' : 'false');
    // Levhada boy da kesit ölçüsüyle aynı birimde (2000 × 1000 mm); diğerlerinde boy metre ya da fit.
    $('len-f').hidden = !!s.fields.find((f) => f.k === 'l');
  }
  function setUnit(u) {
    if (u === unit || (u !== 'mm' && u !== 'in')) return;
    const k = u === 'in' ? 1 / IN : IN, kl = u === 'in' ? 1 / FT : FT;
    for (const inp of $('dims').querySelectorAll('input')) { const v = parse(inp.value); if (v > 0) inp.value = trim(v * k, u === 'in' ? 4 : 2); }
    const L = parse($('len').value); if (L > 0) $('len').value = trim(L * kl, 2);
    const p = parse($('price').value); if (p > 0) $('price').value = trim(u === 'in' ? p * LB : p / LB, 2);
    unit = u; showUnit(); drawDims(); run();
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    $('len-u').textContent = unit === 'in' ? 'ft' : 'm';
    $('r-perlen-l').textContent = unit === 'in' ? 'lb/ft' : 'kg/m';
    $('price-l').textContent = unit === 'in' ? T.pricePerLb : T.pricePerKg;
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });
  for (const id of ['len', 'qty', 'price']) $(id).addEventListener('input', run);

  // ---- hesap ----
  function collect() {
    const v = {}, mm = unit === 'in' ? IN : 1;
    for (const inp of $('dims').querySelectorAll('input')) v[inp.dataset.k] = parse(inp.value) * mm;
    const s = shapeOf(shape);
    const lenM = s.fields.find((f) => f.k === 'l') ? v.l / 1000 : parse($('len').value) * (unit === 'in' ? FT : 1);
    const q = parse($('qty').value);
    return { v, lenM, qty: q > 0 ? Math.floor(q) : 1, rho: parse($('dens').value), price: parse($('price').value) };
  }
  function run() {
    const i = collect(), warn = $('warn');
    warn.hidden = true;
    const clear = (msg) => { for (const id of ['r-piece', 'r-total', 'r-perlen', 'r-cost']) $(id).textContent = '–'; $('status').textContent = msg; };
    const s = shapeOf(shape);
    if (!(i.rho > 0)) return clear(T.needDensity);
    if (s.fields.some((f) => !(i.v[f.k] > 0))) return clear(T.needSizes);
    const area = AREA[shape](i.v);
    if (!(area > 0)) { clear(''); warn.textContent = T.wallTooThick; warn.hidden = false; return; }
    if (!(i.lenM > 0)) return clear(T.needLength);
    const kgPerM = area * i.rho / 1000, kg = kgPerM * i.lenM, total = kg * i.qty;
    const imp = unit === 'in';
    const w = (x) => (imp ? x / LB : x);
    $('r-piece').textContent = smart(w(kg)) + (imp ? ' lb' : ' kg');
    $('r-total').textContent = smart(w(total)) + (imp ? ' lb' : ' kg');
    $('r-perlen').textContent = smart(imp ? kgPerM * FT / LB : kgPerM);
    $('r-cost').textContent = i.price > 0 ? dec(w(total) * i.price, 2) : '–';
    $('status').textContent = fill(T.formula, {
      area: imp ? dec(area / (IN * IN), 4) + ' in²' : dec(area, 1) + ' mm²',
      len: imp ? trim(i.lenM / FT, 2) + ' ft' : trim(i.lenM, 3) + ' m',
      rho: dec(i.rho, 2), qty: i.qty,
    }) + (s.note ? ' ' + s.note : '');
    saveHash(i);
  }

  // ---- paylaşım ----
  const num = (v) => String(Math.round(v * 1000) / 1000);
  function saveHash(i) {
    const dims = shapeOf(shape).fields.map((f) => num(parse($('d-' + f.k).value))).join('x');
    const h = `u=${unit}&m=${$('mat').value}&r=${num(i.rho)}&s=${shape}&v=${dims}&l=${num(parse($('len').value) || 0)}&q=${i.qty}` + (i.price > 0 ? `&p=${num(i.price)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    if (!AREA[q.s] || !(+q.r > 0)) return false;
    const vals = (q.v || '').split('x').map(Number);
    const fields = shapeOf(q.s).fields;
    if (vals.length !== fields.length || vals.some((x) => !(x > 0))) return false;
    unit = q.u === 'in' ? 'in' : 'mm';
    const d = {}; fields.forEach((f, k) => { d[f.k] = vals[k]; });
    setup({ shape: q.s, rho: +q.r, dims: d, len: +q.l || '', qty: +q.q > 0 ? +q.q : 1, price: +q.p > 0 ? +q.p : '' });
    return true;
  }
  function setup(d) {
    shape = d.shape;
    $('dens').value = dec(d.rho, 2); markMaterial();
    const shown = {}; for (const k in d.dims) shown[k] = trim(d.dims[k], 4);
    drawDims(shown);
    $('len').value = d.len ? trim(d.len, 3) : '';
    $('qty').value = String(d.qty); $('price').value = d.price ? trim(d.price, 2) : '';
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  drawMaterials(); drawShapes();
  if (!loadHash()) {
    const us = C.imperialExample && /^en-US$/i.test(navigator.language || '');
    if (us) { unit = 'in'; setup(C.imperialExample); } else setup(C.example);
  }
  showUnit(); run();
})();
