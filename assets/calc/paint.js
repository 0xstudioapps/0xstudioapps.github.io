// Boya hesaplayıcısı: oda (uzunluk, en, yükseklik) − kapı ve pencere (standart ölçü × adet) -> duvar ve/veya tavan
// alanı; kat sayısı ve yayılma oranıyla litre (fire dahil), astar, ülkedeki kova boylarından en az artıran kova
// takımı ve maliyet. Litre = alan × kat ÷ yayılma × (1 + fire). Kova takımı: toplam ≥ ihtiyaç, en az artık, sonra en az kova.
(() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const FT = 0.3048, M2_FT2 = 10.7639104, GAL = 3.785411784;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let unit = C.unit; // 'm' (m, m², L) ya da 'ft' (ft, ft², gal)

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    if (/^(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    return NaN;
  }
  const dec = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const imp = () => unit === 'ft';
  const toM = (v) => v * (imp() ? FT : 1);
  const areaOut = (m2) => (imp() ? `${dec(m2 * M2_FT2, 0)} ft²` : `${dec(m2, 1)} m²`);
  const volOut = (l) => (imp() ? `${dec(l / GAL, 2)} gal` : `${dec(l, 1)} L`);
  const doorM2 = () => (imp() ? 3 * 7 / M2_FT2 : C.door[0] * C.door[1]);
  const winM2 = () => (imp() ? 4 * 4 / M2_FT2 : C.window[0] * C.window[1]);
  // Kova boyları litre; ft modunda galon takımı (quart, 1 gal, 5 gal).
  const cans = () => (imp() ? [0.25 * GAL, GAL, 5 * GAL] : C.cans);
  const canName = (l) => (imp() ? (Math.abs(l - 0.25 * GAL) < 0.01 ? 'qt' : `${trim(l / GAL, 2)} gal`) : `${trim(l, 2)} L`);

  /** Toplamı ihtiyaca yeten kova takımı: artık en küçük kovadan azsa en az kova (sonra en az artık); değilse en az artık. */
  function pick(need) {
    const sizes = cans().slice().sort((a, b) => b - a);
    const small = sizes[sizes.length - 1];
    let best = null;
    const counts = new Array(sizes.length).fill(0);
    const key = (over, n) => (over < small - 1e-9 ? [0, n, over] : [1, over, n]);
    const less = (a, b) => { for (let i = 0; i < 3; i++) { if (a[i] < b[i] - 1e-9) return true; if (a[i] > b[i] + 1e-9) return false; } return false; };
    function rec(i, total, n) {
      if (i === sizes.length) {
        if (total + 1e-9 < need) return;
        const k = key(total - need, n);
        if (!best || less(k, best.key)) best = { key: k, counts: counts.slice() };
        return;
      }
      const max = Math.ceil(Math.max(0, need - total) / sizes[i] - 1e-9);
      for (let k = Math.min(max, 60); k >= 0; k--) { counts[i] = k; rec(i + 1, total + k * sizes[i], n + k); }
      counts[i] = 0;
    }
    rec(0, 0, 0);
    if (!best) return null;
    return sizes.map((s, i) => ({ size: s, n: best.counts[i] })).filter((x) => x.n > 0);
  }

  // ---- girişler ----
  function setUnit(u) {
    if (u === unit || (u !== 'm' && u !== 'ft')) return;
    const kb = u === 'ft' ? 1 / FT : FT;
    for (const id of ['len', 'wid', 'hgt']) { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * kb, 2); }
    const cov = parse($('cov').value); if (cov > 0) $('cov').value = trim(u === 'ft' ? cov * M2_FT2 * GAL : cov / M2_FT2 / GAL, u === 'ft' ? 0 : 1);
    const pr = parse($('price').value); if (pr > 0) $('price').value = trim(u === 'ft' ? pr * GAL : pr / GAL, 2);
    unit = u; showUnit(); run();
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-u="big"]')) el.textContent = imp() ? 'ft' : 'm';
    for (const el of document.querySelectorAll('[data-u="cov"]')) el.textContent = imp() ? 'ft²/gal' : 'm²/L';
    for (const el of document.querySelectorAll('[data-u="vol"]')) el.textContent = imp() ? 'gal' : 'L';
    $('door-size').textContent = imp() ? '3 × 7 ft' : `${trim(C.door[0], 2)} × ${trim(C.door[1], 2)} m`;
    $('win-size').textContent = imp() ? '4 × 4 ft' : `${trim(C.window[0], 2)} × ${trim(C.window[1], 2)} m`;
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });
  for (const id of ['len', 'wid', 'hgt', 'doors', 'wins', 'cov', 'waste', 'price']) $(id).addEventListener('input', run);
  for (const id of ['surface', 'coats', 'primer']) $(id).addEventListener('change', run);

  // ---- hesap ----
  function run() {
    const warn = $('warn'); warn.hidden = true;
    const ids = ['r-area', 'r-paint', 'r-cans', 'r-primer', 'r-primer-cans', 'r-cost'];
    const clear = (msg) => { for (const id of ids) $(id).textContent = '–'; $('status').textContent = msg; };
    const L = toM(parse($('len').value)), W = toM(parse($('wid').value)), H = toM(parse($('hgt').value));
    const surf = $('surface').value; // walls, both, ceiling
    if (!(L > 0 && W > 0) || (surf !== 'ceiling' && !(H > 0))) return clear(T.needRoom);
    const nd = Math.max(0, Math.round(parse($('doors').value) || 0)), nw = Math.max(0, Math.round(parse($('wins').value) || 0));
    const walls = surf === 'ceiling' ? 0 : 2 * (L + W) * H - nd * doorM2() - nw * winM2();
    if (surf !== 'ceiling' && !(walls > 0)) { clear(''); warn.textContent = T.openTooBig; warn.hidden = false; return; }
    const ceil = surf === 'walls' ? 0 : L * W;
    const area = walls + ceil;
    const c0 = parse($('cov').value);
    if (!(c0 > 0)) return clear(T.needCov);
    const covM2L = imp() ? c0 / M2_FT2 / GAL : c0;
    if (covM2L < 4 || covM2L > 20) { warn.textContent = T.covWarn; warn.hidden = false; }
    const coats = Math.max(1, +$('coats').value || 2);
    const w0 = parse($('waste').value), waste = w0 >= 0 && w0 <= 50 ? w0 : 0;
    const paintL = area * coats / covM2L * (1 + waste / 100);
    const primerL = $('primer').value === '1' ? area / covM2L * (1 + waste / 100) : 0;
    const set = pick(paintL), pset = primerL > 0 ? pick(primerL) : null;
    const txt = (s) => (s ? s.map((x) => `${x.n} × ${canName(x.size)}`).join(' + ') : '–');
    $('r-area').textContent = areaOut(area);
    $('r-paint').textContent = volOut(paintL);
    $('r-cans').textContent = txt(set);
    $('r-primer').textContent = primerL > 0 ? volOut(primerL) : '–';
    $('r-primer-cans').textContent = primerL > 0 ? txt(pset) : '–';
    const p = parse($('price').value);
    const bought = set ? set.reduce((a, x) => a + x.n * x.size, 0) : 0;
    $('r-cost').textContent = p > 0 ? dec((imp() ? bought / GAL : bought) * p, 2) : '–';
    $('status').textContent = fill(T.formula, { walls: areaOut(walls), ceil: areaOut(ceil), coats, cov: imp() ? `${trim(c0, 0)} ft²/gal` : `${trim(c0, 1)} m²/L`, waste: trim(waste, 1), paint: volOut(paintL) });
    saveHash(waste);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 1000) / 1000);
  function saveHash(waste) {
    const g = (id) => num(parse($(id).value) || 0);
    const p = parse($('price').value);
    const h = `u=${unit}&L=${g('len')}&W=${g('wid')}&H=${g('hgt')}&d=${g('doors')}&n=${g('wins')}&s=${$('surface').value}`
      + `&c=${$('coats').value}&v=${g('cov')}&a=${$('primer').value}&w=${num(waste)}` + (p > 0 ? `&p=${num(p)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    if (!(+q.L > 0 && +q.W > 0)) return false;
    unit = q.u === 'ft' ? 'ft' : 'm';
    setup({ len: +q.L, wid: +q.W, hgt: +q.H || 0, doors: +q.d || 0, wins: +q.n || 0, surface: ['walls', 'both', 'ceiling'].includes(q.s) ? q.s : 'walls',
      coats: [1, 2, 3].includes(+q.c) ? +q.c : 2, cov: +q.v > 0 ? +q.v : C.example.cov, primer: q.a === '1' ? 1 : 0, waste: +q.w >= 0 ? +q.w : 10, price: +q.p > 0 ? +q.p : '' });
    return true;
  }
  function setup(d) {
    $('len').value = trim(d.len, 2); $('wid').value = trim(d.wid, 2); $('hgt').value = d.hgt ? trim(d.hgt, 2) : '';
    $('doors').value = String(d.doors); $('wins').value = String(d.wins);
    $('surface').value = d.surface; $('coats').value = String(d.coats); $('cov').value = trim(d.cov, 1);
    $('primer').value = String(d.primer); $('waste').value = trim(d.waste, 1); $('price').value = d.price ? trim(d.price, 2) : '';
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
    if (us) { unit = 'ft'; setup(C.imperialExample); } else setup(C.example);
  }
  showUnit(); run();
})();
