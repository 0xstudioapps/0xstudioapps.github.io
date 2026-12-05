// Beton hesaplayıcısı: biçim + ölçüler -> hacim (fire dahil), karışıma göre çimento torbası, kum, çakıl, su, maliyet.
// Motor gerekmez; metal sayfasıyla aynı sayı okuma, birim ve paylaşım düzeni.
// Kuru hacim = yaş hacim × 1,54 (hacimsel karışım). Çimento 1440 kg/m³, kum 1600, çakıl 1500 kg/m³, su/çimento 0,5.
(() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const FT = 0.3048, IN = 0.0254, LB = 0.45359237, M3_FT3 = 35.3146667, M3_YD3 = 1.30795062, L_GAL = 3.78541178;
  const DRY = 1.54, RHO_CEM = 1440, RHO_SAND = 1600, RHO_GRAVEL = 1500, WC = 0.5;
  const PREMIX = [[80, 0.60], [60, 0.45], [40, 0.30]]; // ABD hazır torba: lb -> ft³ verim
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let unit = C.unit; // 'm' (m, cm, kg) ya da 'ft' (ft, in, lb)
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
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const shapeOf = (id) => C.shapes.find((s) => s.id === id) || C.shapes[0];
  // Alan birimi: büyük (m / ft) ya da küçük (cm / in).
  const fieldUnit = (f) => (f.small ? (unit === 'ft' ? 'in' : 'cm') : unit);
  const toM = (f, v) => v * (f.small ? (unit === 'ft' ? IN : 0.01) : (unit === 'ft' ? FT : 1));

  // ---- hacim (m³), ölçüler metre ----
  const VOL = {
    slab: (v) => v.l * v.w * v.t,
    rect: (v) => v.l * v.w * v.h,
    round: (v) => Math.PI * v.d * v.d / 4 * v.h,
  };

  // ---- girişler ----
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
      l.innerHTML = '<span></span><input type="text" inputmode="decimal" autocomplete="off">';
      l.firstChild.textContent = `${f.label} (${fieldUnit(f)})`;
      const inp = l.lastChild; inp.dataset.k = f.k; inp.id = 'd-' + f.k;
      inp.value = values && values[f.k] != null ? values[f.k] : (old[f.k] ?? '');
      inp.addEventListener('input', run);
      box.appendChild(l);
    }
    for (const b of $('shapes').children) b.setAttribute('aria-pressed', b.dataset.id === shape ? 'true' : 'false');
  }
  function drawMixes() {
    const sel = $('mix');
    for (const m of C.mixes) { const o = document.createElement('option'); o.value = m.id; o.textContent = m.name; sel.appendChild(o); }
    sel.value = C.example.mix;
    sel.addEventListener('change', run);
  }
  function drawBags() {
    const sel = $('bag'); sel.textContent = '';
    const list = unit === 'ft' ? [94] : C.bags;
    for (const b of list) { const o = document.createElement('option'); o.value = String(b); o.textContent = unit === 'ft' ? `${b} lb` : `${dec(b, b % 1 ? 1 : 0)} kg`; sel.appendChild(o); }
    sel.value = String(unit === 'ft' ? 94 : C.example.bag);
  }
  function setUnit(u) {
    if (u === unit || (u !== 'm' && u !== 'ft')) return;
    const s = shapeOf(shape);
    for (const f of s.fields) {
      const inp = $('d-' + f.k), v = parse(inp.value);
      if (!(v > 0)) continue;
      const k = f.small ? (u === 'ft' ? 1 / 2.54 : 2.54) : (u === 'ft' ? 1 / FT : FT);
      inp.value = trim(v * k, 2);
    }
    const p = parse($('price').value);
    if (p > 0) $('price').value = trim(u === 'ft' ? p / M3_YD3 : p * M3_YD3, 2);
    unit = u; showUnit(); drawDims(); drawBags(); run();
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    $('price-l').textContent = unit === 'ft' ? T.pricePerYd3 : T.pricePerM3;
    $('r-vol-l').textContent = unit === 'ft' ? T.volumeYd3 : T.volumeM3;
    $('r-water-l').textContent = unit === 'ft' ? T.waterGal : T.waterL;
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });
  for (const id of ['qty', 'waste', 'price']) $(id).addEventListener('input', run);
  $('bag').addEventListener('change', run);

  // ---- hesap ----
  function run() {
    const s = shapeOf(shape), warn = $('warn');
    warn.hidden = true;
    const ids = ['r-vol', 'r-cem', 'r-sand', 'r-gravel', 'r-water', 'r-cost'];
    const clear = (msg) => { for (const id of ids) $(id).textContent = '–'; $('status').textContent = msg; };
    const v = {};
    for (const f of s.fields) v[f.k] = toM(f, parse($('d-' + f.k).value));
    if (s.fields.some((f) => !(v[f.k] > 0))) return clear(T.needSizes);
    const q = parse($('qty').value), qty = q > 0 ? Math.floor(q) : 1;
    const w = parse($('waste').value), waste = w >= 0 && w <= 50 ? w : 0;
    const one = VOL[shape](v), net = one * qty, wet = net * (1 + waste / 100);
    // Kalınlık cm (in) ile girilir; 2 cm'den ince ya da 1 m'den kalın döşeme büyük ihtimalle birim hatası.
    if (s.fields.some((f) => f.k === 't') && (v.t > 1 || v.t < 0.02)) { warn.textContent = T.thickWarn; warn.hidden = false; }
    const mix = C.mixes.find((m) => m.id === $('mix').value) || C.mixes[0];
    const parts = mix.c + mix.s + mix.g, dry = wet * DRY;
    const cemKg = dry * mix.c / parts * RHO_CEM, sandM3 = dry * mix.s / parts, gravM3 = dry * mix.g / parts;
    const bagKg = unit === 'ft' ? 94 * LB : parse($('bag').value);
    const bags = Math.ceil(cemKg / bagKg - 1e-9);
    const waterL = cemKg * WC;
    const imp = unit === 'ft';
    $('r-vol').textContent = imp ? `${dec(wet * M3_YD3, 2)} yd³` : `${dec(wet, wet < 10 ? 3 : 2)} m³`;
    $('r-cem').textContent = `${bags}`;
    $('r-sand').textContent = imp ? `${dec(sandM3 * M3_FT3, 1)} ft³` : `${dec(sandM3, 2)} m³ · ${dec(sandM3 * RHO_SAND / 1000, 2)} t`;
    $('r-gravel').textContent = imp ? `${dec(gravM3 * M3_FT3, 1)} ft³` : `${dec(gravM3, 2)} m³ · ${dec(gravM3 * RHO_GRAVEL / 1000, 2)} t`;
    $('r-water').textContent = imp ? dec(waterL / L_GAL, 1) : String(Math.round(waterL));
    $('r-cem-l').textContent = fill(T.cementBags, { size: imp ? '94 lb' : `${dec(bagKg, bagKg % 1 ? 1 : 0)} kg` });
    const p = parse($('price').value);
    $('r-cost').textContent = p > 0 ? dec((imp ? wet * M3_YD3 : wet) * p, 2) : '–';
    let st = fill(T.formula, {
      net: imp ? `${dec(net * M3_FT3, 2)} ft³` : `${dec(net, 3)} m³`,
      qty, waste: trim(waste, 1), mix: mix.name,
    });
    if (imp) {
      const ft3 = wet * M3_FT3;
      st += ' ' + fill(T.premix, { b80: Math.ceil(ft3 / PREMIX[0][1] - 1e-9), b60: Math.ceil(ft3 / PREMIX[1][1] - 1e-9) });
    }
    $('status').textContent = st;
    saveHash(qty, waste);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 1000) / 1000);
  function saveHash(qty, waste) {
    const dims = shapeOf(shape).fields.map((f) => num(parse($('d-' + f.k).value))).join('x');
    const p = parse($('price').value);
    const h = `u=${unit}&s=${shape}&v=${dims}&q=${qty}&w=${num(waste)}&m=${$('mix').value}&b=${$('bag').value}` + (p > 0 ? `&p=${num(p)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    if (!VOL[q.s]) return false;
    const vals = (q.v || '').split('x').map(Number), fields = shapeOf(q.s).fields;
    if (vals.length !== fields.length || vals.some((x) => !(x > 0))) return false;
    unit = q.u === 'ft' ? 'ft' : 'm';
    const d = {}; fields.forEach((f, k) => { d[f.k] = vals[k]; });
    setup({ shape: q.s, dims: d, qty: +q.q > 0 ? +q.q : 1, waste: +q.w >= 0 ? +q.w : 5,
      mix: C.mixes.some((m) => m.id === q.m) ? q.m : C.example.mix, bag: +q.b > 0 ? +q.b : C.example.bag, price: +q.p > 0 ? +q.p : '' });
    return true;
  }
  function setup(d) {
    shape = d.shape;
    const shown = {}; for (const k in d.dims) shown[k] = trim(d.dims[k], 3);
    drawDims(shown); drawBags();
    $('qty').value = String(d.qty); $('waste').value = trim(d.waste, 1);
    $('mix').value = d.mix;
    if (unit !== 'ft' && C.bags.includes(d.bag)) $('bag').value = String(d.bag);
    $('price').value = d.price ? trim(d.price, 2) : '';
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  drawShapes(); drawMixes();
  if (!loadHash()) {
    const us = C.imperialExample && /^en-US$/i.test(navigator.language || '');
    if (us) { unit = 'ft'; setup(C.imperialExample); } else setup(C.example);
  }
  showUnit(); run();
})();
