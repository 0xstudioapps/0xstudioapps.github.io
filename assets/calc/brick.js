// Tuğla hesaplayıcısı: duvar (uzunluk × yükseklik − boşluk) + tuğla ölçüsü + derz -> tuğla adedi (fire dahil),
// m²'ye düşen adet, harç hacmi, karışıma göre çimento torbası ve kum, maliyet. Motor gerekmez; beton sayfasıyla aynı düzen.
// m² başına adet = 1 / ((boy + derz) × (yükseklik + derz)) × sıra. Harç = duvar hacmi − tuğla hacmi; kuru harç = yaş × 1,27.
(() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const FT = 0.3048, IN = 25.4, LB = 0.45359237, M3_FT3 = 35.3146667, M2_FT2 = 10.7639104;
  const DRY = 1.27, RHO_CEM = 1440, RHO_SAND = 1600;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let unit = C.unit; // 'm' (m, mm, kg) ya da 'ft' (ft, in, lb)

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
  const big = () => (unit === 'ft' ? 'ft' : 'm');
  const small = () => (unit === 'ft' ? 'in' : 'mm');
  const toM = (v) => v * (unit === 'ft' ? FT : 1);          // uzunluk, yükseklik
  const toMm = (v) => v * (unit === 'ft' ? IN : 1);         // tuğla ölçüsü, derz
  const area2m2 = (v) => (unit === 'ft' ? v / M2_FT2 : v);  // boşluk alanı

  // ---- girişler ----
  function drawBricks() {
    const sel = $('brick');
    for (const b of C.bricks) {
      const o = document.createElement('option');
      o.value = b.id; o.textContent = b.name; sel.appendChild(o);
    }
    sel.addEventListener('change', () => { const b = C.bricks.find((x) => x.id === sel.value); if (b && b.l) { setBrick(b); } run(); });
    for (const id of ['bl', 'bh', 'bw']) $(id).addEventListener('input', () => { markBrick(); run(); });
  }
  function setBrick(b) {
    const k = unit === 'ft' ? 1 / IN : 1, d = unit === 'ft' ? 3 : 1;
    $('bl').value = trim(b.l * k, d); $('bh').value = trim(b.h * k, d); $('bw').value = trim(b.w * k, d);
  }
  function markBrick() {
    const l = toMm(parse($('bl').value)), h = toMm(parse($('bh').value)), w = toMm(parse($('bw').value));
    const b = C.bricks.find((x) => x.l && Math.abs(x.l - l) < 0.6 && Math.abs(x.h - h) < 0.6 && Math.abs(x.w - w) < 0.6);
    $('brick').value = b ? b.id : 'custom';
  }
  function drawMortar() {
    const sel = $('ratio');
    for (const r of C.ratios) { const o = document.createElement('option'); o.value = String(r); o.textContent = `1:${r}`; sel.appendChild(o); }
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
    const kb = u === 'ft' ? 1 / FT : FT, ks = u === 'ft' ? 1 / IN : IN, ka = u === 'ft' ? M2_FT2 : 1 / M2_FT2;
    for (const id of ['len', 'hgt']) { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * kb, 2); }
    for (const id of ['bl', 'bh', 'bw', 'joint']) { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * ks, u === 'ft' ? 3 : 1); }
    const o = parse($('open').value); if (o > 0) $('open').value = trim(o * ka, 2);
    unit = u; showUnit(); drawBags(); markBrick(); run();
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-u="big"]')) el.textContent = big();
    for (const el of document.querySelectorAll('[data-u="small"]')) el.textContent = small();
    for (const el of document.querySelectorAll('[data-u="area"]')) el.textContent = unit === 'ft' ? 'ft²' : 'm²';
    $('r-per-l').textContent = unit === 'ft' ? T.perFt2 : T.perM2;
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });
  for (const id of ['len', 'hgt', 'open', 'joint', 'waste', 'price']) $(id).addEventListener('input', run);
  for (const id of ['wythes', 'bag']) $(id).addEventListener('change', run);

  // ---- hesap ----
  function run() {
    const warn = $('warn'); warn.hidden = true;
    const ids = ['r-bricks', 'r-per', 'r-mortar', 'r-cem', 'r-sand', 'r-cost'];
    const clear = (msg) => { for (const id of ids) $(id).textContent = '–'; $('status').textContent = msg; };
    const L = toM(parse($('len').value)), H = toM(parse($('hgt').value));
    const bl = toMm(parse($('bl').value)) / 1000, bh = toMm(parse($('bh').value)) / 1000, bw = toMm(parse($('bw').value)) / 1000;
    const jRaw = parse($('joint').value), j = jRaw >= 0 ? toMm(jRaw) / 1000 : 0;
    if (!(L > 0 && H > 0)) return clear(T.needWall);
    if (!(bl > 0 && bh > 0 && bw > 0)) return clear(T.needBrick);
    const o = parse($('open').value), open = o > 0 ? area2m2(o) : 0;
    const area = L * H - open;
    if (!(area > 0)) { clear(''); warn.textContent = T.openTooBig; warn.hidden = false; return; }
    if (j > 0.03) { warn.textContent = T.jointWarn; warn.hidden = false; }
    const rows = $('wythes').value === '2' ? 2 : 1;
    const w0 = parse($('waste').value), waste = w0 >= 0 && w0 <= 50 ? w0 : 0;
    const perM2 = rows / ((bl + j) * (bh + j));
    const net = area * perM2, count = Math.ceil(net * (1 + waste / 100) - 1e-9);
    const thick = rows === 2 ? 2 * bw + j : bw;
    const mortarWet = Math.max(0, area * thick - net * bl * bh * bw);
    const r = parse($('ratio').value) || 4, dry = mortarWet * DRY;
    const cemKg = dry / (1 + r) * RHO_CEM, sandM3 = dry * r / (1 + r);
    const imp = unit === 'ft';
    const bagKg = imp ? 94 * LB : parse($('bag').value);
    $('r-bricks').textContent = String(count);
    $('r-per').textContent = imp ? dec(perM2 / M2_FT2, 2) : dec(perM2, 1);
    $('r-mortar').textContent = imp ? `${dec(mortarWet * M3_FT3, 1)} ft³` : `${dec(mortarWet, 3)} m³`;
    $('r-cem').textContent = String(Math.ceil(cemKg / bagKg - 1e-9));
    $('r-cem-l').textContent = fill(T.cementBags, { size: imp ? '94 lb' : `${dec(bagKg, bagKg % 1 ? 1 : 0)} kg` });
    $('r-sand').textContent = imp ? `${dec(sandM3 * M3_FT3, 1)} ft³` : `${dec(sandM3, 2)} m³ · ${dec(sandM3 * RHO_SAND / 1000, 2)} t`;
    const p = parse($('price').value);
    $('r-cost').textContent = p > 0 ? dec(count * p, 2) : '–';
    $('status').textContent = fill(T.formula, {
      area: imp ? `${dec(area * M2_FT2, 1)} ft²` : `${dec(area, 2)} m²`,
      rows, net: Math.round(net), waste: trim(waste, 1),
    });
    saveHash(waste);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 1000) / 1000);
  function saveHash(waste) {
    const g = (id) => num(parse($(id).value) || 0);
    const p = parse($('price').value);
    const h = `u=${unit}&L=${g('len')}&H=${g('hgt')}&o=${g('open')}&b=${g('bl')}x${g('bh')}x${g('bw')}&j=${g('joint')}&r=${$('wythes').value}`
      + `&w=${num(waste)}&m=${$('ratio').value}&k=${$('bag').value}` + (p > 0 ? `&p=${num(p)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    const b = (q.b || '').split('x').map(Number);
    if (!(+q.L > 0 && +q.H > 0) || b.length !== 3 || b.some((x) => !(x > 0))) return false;
    unit = q.u === 'ft' ? 'ft' : 'm';
    setup({ len: +q.L, hgt: +q.H, open: +q.o || 0, brick: { l: b[0], h: b[1], w: b[2] }, joint: +q.j >= 0 ? +q.j : 10,
      rows: q.r === '2' ? 2 : 1, waste: +q.w >= 0 ? +q.w : 5, ratio: C.ratios.includes(+q.m) ? +q.m : C.example.ratio,
      bag: +q.k > 0 ? +q.k : C.example.bag, price: +q.p > 0 ? +q.p : '' }, true);
    return true;
  }
  function setup(d, raw) {
    drawBags();
    $('len').value = trim(d.len, 2); $('hgt').value = trim(d.hgt, 2); $('open').value = d.open ? trim(d.open, 2) : '';
    if (raw) { $('bl').value = trim(d.brick.l, 3); $('bh').value = trim(d.brick.h, 3); $('bw').value = trim(d.brick.w, 3); }
    else setBrick(C.bricks.find((x) => x.id === d.brick) || C.bricks[0]);
    $('joint').value = trim(d.joint, 3); $('wythes').value = String(d.rows);
    $('waste').value = trim(d.waste, 1); $('ratio').value = String(d.ratio);
    if (unit !== 'ft' && C.bags.includes(d.bag)) $('bag').value = String(d.bag);
    $('price').value = d.price ? trim(d.price, 2) : '';
    markBrick();
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  drawBricks(); drawMortar();
  if (!loadHash()) {
    const us = C.imperialExample && /^en-US$/i.test(navigator.language || '');
    if (us) { unit = 'ft'; setup(C.imperialExample); } else setup(C.example);
  }
  showUnit(); run();
})();
