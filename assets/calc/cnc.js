// CNC kesme hızı ve devir (feeds & speeds) hesaplayıcısı: freze ve router için.
// Devir: metrik n = Vc×1000 / (π×D)  [Vc m/dk, D mm];  inç n = SFM×12 / (π×D)  [D in].
// İlerleme F = n × z × fz  (mm/dk ya da in/dk).  Talaş kaldırma Q = ap × ae × F  (mm³/dk ÷ 1000 = cm³/dk; inçte in³/dk).
// Talaş incelmesi (radyal): ae < D/2 ise katsayı = D / (2·√(D·ae − ae²)); aynı talaş kalınlığı için fz ve F bununla çarpılabilir.
// Mil sınırı verilir ve hesaplanan devir onu aşarsa devir sınıra iner; fz aynı kalır, F ve gerçek kesme hızı düşer.
(() => {
  'use strict';
  const MAXZ = 12;

  // ---- saf hesap (node testi de bunu kullanır) ----
  /** u: 'm' (Vc m/dk, D mm) ya da 'i' (SFM, D in). */
  function rpm(v, d, u) {
    if (!(v > 0) || !(d > 0)) return NaN;
    return u === 'i' ? v * 12 / (Math.PI * d) : v * 1000 / (Math.PI * d);
  }
  /** Verilen devirdeki gerçek kesme hızı (m/dk ya da SFM). */
  function speedAt(n, d, u) { return u === 'i' ? n * Math.PI * d / 12 : n * Math.PI * d / 1000; }
  /** Radyal talaş incelmesi katsayısı; ae yoksa ya da ae >= D/2 ise 1. */
  function thinning(d, ae) {
    if (!(d > 0) || !(ae > 0) || ae >= d / 2) return 1;
    return d / (2 * Math.sqrt(d * ae - ae * ae));
  }
  /** p: {u, vc, d, z, fz, max?, ap?, ae?}. Geçersiz girdide null. */
  function calc(p) {
    const { u, vc, d, z, fz } = p;
    if (!(vc > 0) || !(d > 0) || !(fz > 0) || !Number.isInteger(z) || z < 1 || z > MAXZ) return null;
    if (p.ae > d) return null;
    const ideal = rpm(vc, d, u);
    const limited = p.max > 0 && ideal > p.max;
    const n = limited ? p.max : ideal;
    const feed = n * z * fz;
    const ctf = thinning(d, p.ae);
    const mrr = p.ap > 0 && p.ae > 0 ? (u === 'i' ? p.ap * p.ae * feed : p.ap * p.ae * feed / 1000) : null;
    return { rpm: n, ideal, limited, feed, v: speedAt(n, d, u), ctf, feedThin: feed * ctf, fzThin: fz * ctf, mrr };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { rpm, speedAt, thinning, calc, MAXZ };
  if (typeof document === 'undefined') return;

  // ---- sayfa ----
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings, U = C.units;
  const IN = 25.4, FT = 3.28084;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let mode = C.mode === 'i' ? 'i' : 'm';
  const imp = () => mode === 'i';
  const auto = { v: true, f: true };        // kullanıcı elle yazana kadar Vc ve fz hazır değerden gelir

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const fix = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const dl = () => (imp() ? 4 : 3);           // uzunluk ondalığı
  const fzd = () => (imp() ? 5 : 3); // diş başı ilerleme ondalığı (0,000945 in gibi)

  // ---- malzeme ve takım ----
  const matEl = $('mat'), toolEl = $('tool');
  for (const m of C.materials) { const o = document.createElement('option'); o.value = m.id; o.textContent = m.name; matEl.appendChild(o); }
  for (const [id, name] of [['c', T.toolC], ['h', T.toolH]]) { const o = document.createElement('option'); o.value = id; o.textContent = name; toolEl.appendChild(o); }
  const mat = () => C.materials.find((x) => x.id === matEl.value) || C.materials[0];
  function presetV() { const v = mat().vc[toolEl.value === 'h' ? 'h' : 'c']; return imp() ? Math.round(v * FT / 5) * 5 : v; }
  function applyPresets() {
    if (auto.v) $('vc').value = trim(presetV(), 0);
    if (auto.f) { const d = parse($('d').value); $('fz').value = d > 0 ? trim(mat().k * d, fzd()) : ''; }
  }
  matEl.addEventListener('change', () => { auto.v = auto.f = true; applyPresets(); run(); });
  toolEl.addEventListener('change', () => { auto.v = true; applyPresets(); run(); });
  $('d').addEventListener('input', () => { applyPresets(); run(); });
  $('vc').addEventListener('input', () => { auto.v = false; run(); });
  $('fz').addEventListener('input', () => { auto.f = false; run(); });
  for (const id of ['z', 'max', 'ap', 'ae']) $(id).addEventListener('input', run);

  // ---- ölçü birimi ----
  function setMode(m) {
    if (m === mode || (m !== 'm' && m !== 'i')) return;
    const toI = m === 'i';
    const conv = (id, k, d) => { const v = parse($(id).value); if (v > 0) $(id).value = trim(v * k, d); };
    for (const id of ['d', 'ap', 'ae']) conv(id, toI ? 1 / IN : IN, toI ? 4 : 2);
    if (!auto.v) conv('vc', toI ? FT : 1 / FT, 0);
    if (!auto.f) conv('fz', toI ? 1 / IN : IN, toI ? 5 : 3);
    mode = m; applyPresets(); showMode(); run();
  }
  function showMode() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === mode ? 'true' : 'false');
    const u = U[mode];
    for (const el of document.querySelectorAll('[data-u]')) el.textContent = imp() ? 'in' : 'mm';
    for (const el of document.querySelectorAll('[data-uv]')) el.textContent = u.v;
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setMode(b.dataset.unit); });

  // ---- hesap ----
  function run() {
    const val = (id) => { const s = $(id).value.trim(); return s === '' ? null : parse(s); };
    const d = val('d'), z = val('z'), vc = val('vc'), fz = val('fz'), max = val('max'), ap = val('ap'), ae = val('ae');
    const need = { d, z, vc, fz }, opt = { max, ap, ae };
    for (const [id, x] of Object.entries(need)) $(id).setAttribute('aria-invalid', String(!(x > 0)));
    for (const [id, x] of Object.entries(opt)) $(id).setAttribute('aria-invalid', String(x !== null && !(x > 0)));
    const clear = (msg, warn) => {
      for (const id of ['r-rpm', 'r-feed', 'r-v', 'r-q']) $(id).textContent = '–';
      $('status').textContent = warn ? '' : msg;
      const w = $('warn'); w.hidden = !warn; w.textContent = warn || '';
    };
    if (Object.values(need).some((x) => !(x > 0)) || Object.values(opt).some((x) => x !== null && !(x > 0))) return clear(T.needInput);
    if (!Number.isInteger(z) || z > MAXZ) return clear('', T.flutesRange);
    if (ae !== null && ae > d) return clear('', T.aeTooBig);
    const r = calc({ u: mode, vc, d, z, fz, max: max || 0, ap: ap || 0, ae: ae || 0 });
    const u = imp() ? 'in' : 'mm', uu = U[mode], fd = imp() ? 1 : 0;
    $('r-rpm').textContent = String(Math.round(r.rpm));
    $('r-feed').textContent = `${fix(r.feed, fd)} ${uu.f}`;
    $('r-v').textContent = `${fix(r.v, 0)} ${uu.v}`;
    $('r-q').textContent = r.mrr === null ? '–' : `${fix(r.mrr, imp() ? 2 : 1)} ${uu.q}`;
    const lines = [fill(T.formula, { n: Math.round(r.rpm), z, fz: trim(fz, fzd()), u, f: fix(r.feed, fd), uf: uu.f })];
    if (r.ctf > 1) lines.push(fill(T.thin, { ae: trim(ae, dl()), u, f: fix(r.feedThin, fd), uf: uu.f, fz: trim(r.fzThin, fzd()) }));
    $('status').textContent = lines.join(' ');
    const w = $('warn');
    w.hidden = !r.limited;
    w.textContent = r.limited ? fill(T.limited, { ideal: Math.round(r.ideal), max: Math.round(max), v: fix(r.v, 0), uv: uu.v }) : '';
    saveHash({ d, z, vc, fz, max, ap, ae });
  }

  // ---- paylaşım ----
  const num = (x) => String(Math.round(x * 100000) / 100000);
  function saveHash(v) {
    let h = `u=${mode}&m=${matEl.value}&t=${toolEl.value}&d=${num(v.d)}&z=${v.z}&v=${num(v.vc)}&f=${num(v.fz)}`;
    for (const k of ['max', 'ap', 'ae']) if (v[k] !== null) h += `&${k}=${num(v[k])}`;
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    const d = +q.d, z = +q.z, v = +q.v, f = +q.f;
    if (!C.materials.some((m) => m.id === q.m) || (q.t !== 'c' && q.t !== 'h')) return false;
    if (!(d > 0) || !(v > 0) || !(f > 0) || !Number.isInteger(z) || z < 1 || z > MAXZ) return false;
    for (const k of ['max', 'ap', 'ae']) if (k in q && !(+q[k] > 0)) return false;
    mode = q.u === 'i' ? 'i' : 'm';
    matEl.value = q.m; toolEl.value = q.t;
    auto.v = auto.f = false;
    $('d').value = trim(d, dl()); $('z').value = String(z); $('vc').value = trim(v, 1); $('fz').value = trim(f, fzd());
    for (const k of ['max', 'ap', 'ae']) $(k).value = k in q ? trim(+q[k], k === 'max' ? 0 : dl()) : '';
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

  if (!loadHash()) {
    const e = C.example;
    matEl.value = e.mat; toolEl.value = e.tool;
    $('d').value = trim(e.d, dl()); $('z').value = String(e.z);
    $('ap').value = e.ap ? trim(e.ap, dl()) : ''; $('ae').value = e.ae ? trim(e.ae, dl()) : '';
    applyPresets();
  }
  showMode(); run();
})();
