// Laminat parke hesaplayıcısı: oda (uzunluk × en − döşenmeyecek alan) + parke ölçüsü ve paketteki adet -> fire dahil
// alan, paket, parça; çevreden kapı genişlikleri düşülerek süpürgelik (metre ve boy), şilte rulosu ve maliyet.
// Paket alanı = boy × en × adet. Paket = yukarı yuvarla(alan × (1 + fire) / paket alanı). Süpürgelik ve şilte %5 paylı.
(() => {
  'use strict';
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const FT = 0.3048, IN = 25.4, M2_FT2 = 10.7639104;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let unit = C.unit; // 'm' (m, mm, m²) ya da 'ft' (ft, in, ft²)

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
  const imp = () => unit === 'ft';
  const toM = (v) => v * (imp() ? FT : 1);                 // oda ölçüsü, kapı, süpürgelik boyu
  const toMm = (v) => v * (imp() ? IN : 1);                // parke boyu ve eni
  const area2m2 = (v) => (imp() ? v / M2_FT2 : v);         // döşenmeyecek alan, şilte rulosu
  const areaOut = (m2, d) => (imp() ? `${dec(m2 * M2_FT2, d)} ft²` : `${dec(m2, d)} m²`);
  const lenOut = (m, d) => (imp() ? `${dec(m / FT, d)} ft` : `${dec(m, d)} m`);

  // ---- girişler ----
  function drawPlanks() {
    const sel = $('plank');
    for (const p of C.planks) { const o = document.createElement('option'); o.value = p.id; o.textContent = p.name; sel.appendChild(o); }
    sel.addEventListener('change', () => { const p = C.planks.find((x) => x.id === sel.value); if (p && p.l) setPlank(p); run(); });
    for (const id of ['pl', 'pw', 'pn']) $(id).addEventListener('input', () => { markPlank(); run(); });
  }
  function setPlank(p) {
    const k = imp() ? 1 / IN : 1, d = imp() ? 2 : 1;
    $('pl').value = trim(p.l * k, d); $('pw').value = trim(p.w * k, d); $('pn').value = String(p.n);
  }
  function markPlank() {
    const l = toMm(parse($('pl').value)), w = toMm(parse($('pw').value)), n = parse($('pn').value);
    const p = C.planks.find((x) => x.l && Math.abs(x.l - l) < 0.6 && Math.abs(x.w - w) < 0.6 && x.n === n);
    $('plank').value = p ? p.id : 'custom';
  }
  function drawPatterns() {
    const sel = $('pattern');
    C.patterns.forEach((p, i) => { const o = document.createElement('option'); o.value = String(i); o.textContent = p.name; sel.appendChild(o); });
    sel.addEventListener('change', () => { const p = C.patterns[+sel.value]; if (p) $('waste').value = trim(p.waste, 1); run(); });
  }
  function setUnit(u) {
    if (u === unit || (u !== 'm' && u !== 'ft')) return;
    const kb = u === 'ft' ? 1 / FT : FT, ks = u === 'ft' ? 1 / IN : IN, ka = u === 'ft' ? M2_FT2 : 1 / M2_FT2;
    for (const id of ['len', 'wid', 'doors', 'skirt']) { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * kb, 2); }
    for (const id of ['pl', 'pw']) { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * ks, u === 'ft' ? 2 : 1); }
    for (const id of ['open', 'roll']) { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * ka, u === 'ft' ? 0 : 2); }
    const pr = parse($('price').value); if (pr > 0) $('price').value = trim(pr / ka, 2);
    unit = u; showUnit(); markPlank(); run();
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-u="big"]')) el.textContent = imp() ? 'ft' : 'm';
    for (const el of document.querySelectorAll('[data-u="small"]')) el.textContent = imp() ? 'in' : 'mm';
    for (const el of document.querySelectorAll('[data-u="area"]')) el.textContent = imp() ? 'ft²' : 'm²';
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });
  for (const id of ['len', 'wid', 'open', 'doors', 'waste', 'skirt', 'roll', 'price']) $(id).addEventListener('input', run);

  // ---- hesap ----
  function run() {
    const warn = $('warn'); warn.hidden = true;
    const ids = ['r-packs', 'r-area', 'r-planks', 'r-skirt', 'r-roll', 'r-cost'];
    const clear = (msg) => { for (const id of ids) $(id).textContent = '–'; $('status').textContent = msg; };
    const L = toM(parse($('len').value)), W = toM(parse($('wid').value));
    const pl = toMm(parse($('pl').value)) / 1000, pw = toMm(parse($('pw').value)) / 1000, n = Math.round(parse($('pn').value));
    if (!(L > 0 && W > 0)) return clear(T.needRoom);
    if (!(pl > 0 && pw > 0 && n > 0)) return clear(T.needPlank);
    const o = parse($('open').value), open = o > 0 ? area2m2(o) : 0;
    const area = L * W - open;
    if (!(area > 0)) { clear(''); warn.textContent = T.openTooBig; warn.hidden = false; return; }
    if (pl < 0.2 || pw < 0.05 || pl > 3 || pw > 0.6) { warn.textContent = T.plankWarn; warn.hidden = false; }
    const w0 = parse($('waste').value), waste = w0 >= 0 && w0 <= 50 ? w0 : 0;
    const packArea = pl * pw * n;
    const need = area * (1 + waste / 100);
    const packs = Math.ceil(need / packArea - 1e-9);
    const d0 = parse($('doors').value), doors = d0 > 0 ? toM(d0) : 0;
    const perim = Math.max(0, 2 * (L + W) - doors);
    const sk0 = parse($('skirt').value), skirtLen = sk0 > 0 ? toM(sk0) : 0;
    const skirtM = perim * 1.05, skirtN = skirtLen > 0 ? Math.ceil(skirtM / skirtLen - 1e-9) : 0;
    const r0 = parse($('roll').value), roll = r0 > 0 ? area2m2(r0) : 0;
    const rolls = roll > 0 ? Math.ceil(area * 1.05 / roll - 1e-9) : 0;
    $('r-packs').textContent = String(packs);
    $('r-area').textContent = areaOut(packs * packArea, imp() ? 0 : 2);
    $('r-planks').textContent = String(packs * n);
    $('r-skirt').textContent = lenOut(skirtM, 1) + (skirtN ? ` · ${skirtN} ×` : '');
    $('r-roll').textContent = rolls ? String(rolls) : '–';
    const p = parse($('price').value);
    $('r-cost').textContent = p > 0 ? dec(packs * packArea * (imp() ? M2_FT2 : 1) * p, 2) : '–';
    $('status').textContent = fill(T.formula, {
      area: areaOut(area, imp() ? 0 : 2), waste: trim(waste, 1), need: areaOut(need, imp() ? 0 : 2),
      pack: areaOut(packArea, imp() ? 2 : 3), packs,
    });
    saveHash(waste);
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 1000) / 1000);
  function saveHash(waste) {
    const g = (id) => num(parse($(id).value) || 0);
    const p = parse($('price').value);
    const h = `u=${unit}&L=${g('len')}&W=${g('wid')}&o=${g('open')}&d=${g('doors')}&b=${g('pl')}x${g('pw')}x${g('pn')}`
      + `&t=${$('pattern').value}&w=${num(waste)}&s=${g('skirt')}&r=${g('roll')}` + (p > 0 ? `&p=${num(p)}` : '');
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    const b = (q.b || '').split('x').map(Number);
    if (!(+q.L > 0 && +q.W > 0) || b.length !== 3 || b.some((x) => !(x > 0))) return false;
    unit = q.u === 'ft' ? 'ft' : 'm';
    setup({ len: +q.L, wid: +q.W, open: +q.o || 0, doors: +q.d || 0, plank: { l: b[0], w: b[1], n: b[2] },
      pattern: C.patterns[+q.t] ? +q.t : 0, waste: +q.w >= 0 ? +q.w : 5, skirt: +q.s || 0, roll: +q.r || 0, price: +q.p > 0 ? +q.p : '' }, true);
    return true;
  }
  function setup(d, raw) {
    $('len').value = trim(d.len, 2); $('wid').value = trim(d.wid, 2);
    $('open').value = d.open ? trim(d.open, 2) : ''; $('doors').value = d.doors ? trim(d.doors, 2) : '';
    if (raw) { $('pl').value = trim(d.plank.l, 2); $('pw').value = trim(d.plank.w, 2); $('pn').value = String(d.plank.n); }
    else setPlank(C.planks.find((x) => x.id === d.plank) || C.planks[0]);
    $('pattern').value = String(d.pattern); $('waste').value = trim(d.waste, 1);
    $('skirt').value = d.skirt ? trim(d.skirt, 2) : ''; $('roll').value = d.roll ? trim(d.roll, 2) : '';
    $('price').value = d.price ? trim(d.price, 2) : '';
    markPlank();
  }
  $('share').addEventListener('click', async () => {
    const url = location.href, msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); msg.textContent = T.copied;
    } catch (err) { if (err && err.name === 'AbortError') return; msg.textContent = url; }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  drawPlanks(); drawPatterns();
  if (!loadHash()) {
    const us = C.imperialExample && /^en-US$/i.test(navigator.language || '');
    if (us) { unit = 'ft'; setup(C.imperialExample); } else setup(C.example);
  }
  showUnit(); run();
})();
