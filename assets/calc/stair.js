// Merdiven hesaplayıcısı (düz merdiven): kat yüksekliği + hedef rıht + basamak derinliği -> rıht sayısı ve yüksekliği,
// toplam yatay uzunluk, eğim, konfor (2R + G, Blondel), yan çizim ve kesim listesi. Motor gerekmez (geometri).
// Diğer sayfalarla aynı sayı okuma, birim ve paylaşım düzeni.
(() => {
  'use strict';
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
  const withU = (mm) => `${show(mm)} ${unit}`;
  const dec = (v, d = 1) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };

  const LEN = ['rise', 'riser', 'going', 'width', 'nosing'];
  for (const id of LEN) $(id).addEventListener('input', run);
  $('closed').addEventListener('change', run);

  function setUnit(u) {
    if (u === unit || !UNIT[u]) return;
    for (const id of LEN) { const v = parse($(id).value); if (v >= 0 && $(id).value.trim() !== '') $(id).value = show(v * UNIT[unit], u, u === 'in' ? 3 : undefined); }
    unit = u; showUnit(); run();
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-unit-label]')) el.textContent = unit;
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setUnit(b.dataset.unit); });

  function collect() {
    const n = (id) => { const v = toMm($(id).value); return v >= 0 ? v : 0; };
    return { rise: toMm($('rise').value), riser: toMm($('riser').value), going: toMm($('going').value), width: n('width'), nosing: n('nosing'), closed: $('closed').value === '1' };
  }

  function run() {
    const i = collect(), warn = $('warn');
    warn.hidden = true; $('plan').textContent = ''; $('cuts').textContent = '';
    const clear = (msg) => { for (const id of ['r-n', 'r-h', 'r-run', 'r-angle']) $(id).textContent = '–'; $('status').textContent = msg; };
    if (!(i.rise > 0)) return clear(T.needRise);
    if (!(i.riser > 0) || !(i.going > 0)) return clear(T.needStep);
    const n = Math.max(2, Math.round(i.rise / i.riser));
    if (n > 200) return clear(T.tooMany);
    const h = i.rise / n, treads = n - 1, runLen = treads * i.going;
    const angle = Math.atan(h / i.going) * 180 / Math.PI, comfort = 2 * h + i.going;
    const diag = Math.hypot(i.rise, runLen);
    $('r-n').textContent = String(n);
    $('r-h').textContent = withU(h);
    $('r-run').textContent = withU(runLen);
    $('r-angle').textContent = dec(angle) + '°';
    const alt = [n - 1, n + 1].filter((k) => k >= 2).map((k) => fill(T.alt, { n: k, h: withU(i.rise / k) })).join(' · ');
    $('status').textContent = fill(T.summary, { treads, comfort: withU(comfort), diag: withU(diag) }) + (alt ? ' ' + T.altLead + ' ' + alt + '.' : '');

    // Kontroller: metrik sayfada yaygın ölçüler, inçte ABD konut yönetmeliği (IRC) sınırları.
    const L = unit === 'in' && C.limitsUS ? C.limitsUS : C.limits, msgs = [];
    if (h > L.riserMax) msgs.push(fill(T.riserHigh, { max: withU(L.riserMax) }));
    if (h < L.riserMin) msgs.push(fill(T.riserLow, { min: withU(L.riserMin) }));
    if (i.going < L.goingMin) msgs.push(fill(T.goingShort, { min: withU(L.goingMin) }));
    if (comfort < 600 || comfort > 650) msgs.push(fill(T.comfortOut, { v: withU(comfort), a: withU(600), b: withU(650) }));
    if (angle > 42) msgs.push(T.tooSteep);
    if (msgs.length) { warn.innerHTML = msgs.map((m) => `<p>${esc(m)}</p>`).join(''); warn.hidden = false; }

    // Kesim listesi: tahta kalınlığı düşülmeden; birleşim şekline göre ayarlanır.
    const parts = [fill(T.cutTreads, { n: treads, w: show(i.width || 0), d: show(i.going + i.nosing) })];
    if (i.closed) parts.push(fill(T.cutRisers, { n, w: show(i.width || 0), h: show(h) }));
    parts.push(fill(T.cutStringers, { l: show(diag + i.going) }));
    $('cuts').textContent = (i.width > 0 ? parts.join(' · ') : parts.slice(-1)[0]) + ` (${unit}). ` + T.cutNote;
    $('plan').innerHTML = draw(n, h, i.going, i.rise, runLen);
    saveHash(i);
  }

  function draw(n, h, g, H, runLen) {
    const pad = Math.max(H, runLen) * 0.07, W = runLen + g, sw = Math.max(H, W) / 300, fs = Math.max(H, W) / 28;
    let p = `M0 ${H}`;
    for (let k = 0; k < n; k++) {
      p += ` L${k * g} ${H - (k + 1) * h}`;
      if (k < n - 1) p += ` L${(k + 1) * g} ${H - (k + 1) * h}`;
    }
    const stepsPoly = p + ` L${runLen} ${H} Z`;
    let s = `<figure class="sheet"><figcaption><b>${esc(T.drawing)}</b><span>${esc(withU(H))} × ${esc(withU(runLen))}</span></figcaption>`;
    s += `<svg viewBox="${-pad} ${-pad} ${W + 2 * pad} ${H + 2 * pad}" role="img" aria-label="${esc(T.drawing)}">`;
    s += `<path d="${stepsPoly}" style="fill:var(--board);stroke:var(--part-line);stroke-width:${sw}"/>`;
    s += `<line x1="${-pad}" y1="${H}" x2="${W + pad}" y2="${H}" style="stroke:var(--faint);stroke-width:${sw}"/>`;
    s += `<line x1="${runLen}" y1="0" x2="${W + pad}" y2="0" style="stroke:var(--faint);stroke-width:${sw * 2}"/>`;
    s += `<line x1="0" y1="${H}" x2="${runLen}" y2="0" style="stroke:var(--accent);stroke-width:${sw};stroke-dasharray:${sw * 6} ${sw * 4}"/>`;
    s += `<text x="${runLen + g / 2}" y="${H / 2}" text-anchor="middle" style="fill:var(--muted);font-size:${fs}px">${esc(fill(T.riseLabel, { v: withU(H) }))}</text>`;
    s += `<text x="${runLen / 2}" y="${H + pad * 0.8}" text-anchor="middle" style="fill:var(--muted);font-size:${fs}px">${esc(fill(T.runLabel, { v: withU(runLen) }))}</text>`;
    return s + '</svg></figure>';
  }

  // ---- paylaşım ----
  const num = (v) => String(Math.round(v * 100) / 100);
  function saveHash(i) {
    const h = `u=${unit}&H=${num(i.rise)}&r=${num(i.riser)}&g=${num(i.going)}&w=${num(i.width)}&s=${num(i.nosing)}&c=${i.closed ? 1 : 0}`;
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const k = kv.indexOf('='); if (k > 0) q[kv.slice(0, k)] = kv.slice(k + 1); }
    if (!(+q.H > 0 && +q.r > 0 && +q.g > 0)) return false;
    unit = UNIT[q.u] ? q.u : C.unit;
    setup({ rise: +q.H, riser: +q.r, going: +q.g, width: +q.w >= 0 ? +q.w : 0, nosing: +q.s >= 0 ? +q.s : 0, closed: q.c !== '0' });
    return true;
  }
  function setup(d) {
    const v = (mm) => show(mm, unit, unit === 'in' ? 3 : undefined);
    $('rise').value = v(d.rise); $('riser').value = v(d.riser); $('going').value = v(d.going);
    $('width').value = d.width ? v(d.width) : ''; $('nosing').value = v(d.nosing || 0);
    $('closed').value = d.closed === false ? '0' : '1';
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
  showUnit(); run();
})();
