// Koni (kesik koni) açınımı: daire dilimi. 0X Form'daki Roll.kt ile aynı hesap.
// tan(a) = (D − d) / (2H);  kıvrılan sacın değişmeyen yeri kalınlığın ortası, kenar saca dik: Dm = D ∓ T × cos(a) (dış çap −, iç çap +).
// Dış yay R = Dm / (2 sin a);  iç yay r = dm / (2 sin a);  dilim açısı = 360° × sin a.  Çaplar eşitse silindir: π × Dm.
(() => {
  'use strict';

  // ---- saf hesap (node testi de bunu kullanır) ----
  function cone(D, d, H, T, inside) {
    if (!(D > 0) || !(d >= 0) || !(H > 0) || !(T > 0)) return null;
    const big = Math.max(D, d), small = Math.min(D, d);
    const rise = (big - small) / 2, slant = Math.hypot(rise, H), sin = rise / slant;
    const off = T * (H / slant) * (inside ? 1 : -1);
    const Dm = big + off;
    if (!(Dm > 0)) return null;
    if (sin < 1e-4) return { cylinder: true, width: Math.PI * Dm, height: H, area: Math.PI * Dm * H };
    const outer = Dm / (2 * sin), inner = small === 0 ? 0 : Math.max(0, small + off) / (2 * sin);
    const angle = 360 * sin, half = angle * Math.PI / 360;
    const width = half >= Math.PI / 2 ? 2 * outer : 2 * outer * Math.sin(half);
    const bottom = half <= Math.PI / 2 ? inner * Math.cos(half) : outer * Math.cos(half);
    return { cylinder: false, outer, inner, angle, half, slant: outer - inner, chord: 2 * outer * Math.sin(half), width, height: outer - bottom, area: half * (outer * outer - inner * inner) };
  }
  /** Dilimin SVG yolu; (x0, y0) sığdığı dikdörtgenin sol üstü, s ölçek. */
  function path(f, x0, y0, s) {
    const cx = x0 + f.width / 2 * s, cy = y0 + f.outer * s, R = f.outer * s, r = f.inner * s, big = f.angle > 180 ? 1 : 0;
    const p = (q, sign) => `${(cx + sign * q * Math.sin(f.half)).toFixed(2)} ${(cy - q * Math.cos(f.half)).toFixed(2)}`;
    return `M${p(R, -1)} A${R.toFixed(2)} ${R.toFixed(2)} 0 ${big} 1 ${p(R, 1)} ` +
      (r > 0 ? `L${p(r, 1)} A${r.toFixed(2)} ${r.toFixed(2)} 0 ${big} 0 ${p(r, -1)} Z` : `L${cx.toFixed(2)} ${cy.toFixed(2)} Z`);
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { cone, path };
  if (typeof document === 'undefined') return;

  // ---- sayfa ----
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const IN = 25.4, IDS = ['D', 'd', 'H', 'T'];
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  let mode = C.mode === 'i' ? 'i' : 'm';
  const imp = () => mode === 'i';
  const uL = () => (imp() ? 'in' : 'mm');
  const parse = (s) => { s = String(s).trim().replace(/,/g, '.'); return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN; };
  const trim = (v, d) => { const s = String(Math.round(v * 10 ** d) / 10 ** d); return C.decimalComma ? s.replace('.', ',') : s; };
  const len = (v) => trim(v, imp() ? 3 : 1);
  const el = (id) => $('i-' + id);

  function setMode(m) {
    if (m === mode || (m !== 'm' && m !== 'i')) return;
    const k = m === 'i' ? 1 / IN : IN;
    for (const id of IDS) {
      const e = el(id);
      // Eski birime geri dönülürse yazılan ilk değer aynen gelir.
      if (e._orig && e._orig.mode === m) { e.value = e._orig.text; e._orig = null; continue; }
      const v = parse(e.value);
      if (v >= 0) { e._orig = { mode, text: e.value }; e.value = trim(v * k, m === 'i' ? 4 : 2); }
    }
    mode = m; showMode(); run();
  }
  function showMode() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.unit === mode));
    for (const e of document.querySelectorAll('[data-u]')) e.textContent = uL();
  }
  $('units').addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) setMode(b.dataset.unit); });
  for (const id of IDS) el(id).addEventListener('input', () => { el(id)._orig = null; run(); });
  $('side').addEventListener('change', run);

  function draw(f) {
    const box = $('flat'); box.textContent = '';
    if (!f) return;
    const W = 420, top = 24, side = 62, s = Math.min((W - 2 * side) / f.width, 230 / f.height), w = f.width * s, h = f.height * s, x = (W - w) / 2;
    const H = top + h + 48;
    const text = (px, py, value, anchor) => `<text x="${px.toFixed(1)}" y="${py.toFixed(1)}" text-anchor="${anchor || 'middle'}" font-size="13" font-weight="600" fill="currentColor">${value}</text>`;
    const line = (a, b, c, d) => `<path d="M${a.toFixed(1)} ${b.toFixed(1)} L${c.toFixed(1)} ${d.toFixed(1)}" stroke="currentColor" stroke-width="1" opacity=".6"/>`;
    let out = `<rect x="${x.toFixed(1)}" y="${top}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1" opacity=".25"/>`;
    const shape = f.cylinder ? `M${x} ${top} h${w} v${h} h${-w} Z` : path(f, x, top, s);
    out += `<path d="${shape}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>`;
    if (!f.cylinder) {
      const band = (f.outer - f.inner) * s, hole = `r ${len(f.inner)}`;
      out += text(W / 2, top - 7, `R ${len(f.outer)}`);
      if (band > 22) out += text(W / 2, top + band / 2 + 5, `${trim(f.angle, 2)}°`);
      if (f.inner * s > hole.length * 6) out += text(W / 2, top + band + 16, hole);
    }
    const yb = top + h + 26, xr = x + w + 9;
    out += line(x, yb, x + w, yb) + line(x, yb - 4, x, yb + 4) + line(x + w, yb - 4, x + w, yb + 4) + text(W / 2, yb + 16, len(f.width));
    out += line(xr, top, xr, top + h) + line(xr - 4, top, xr + 4, top) + line(xr - 4, top + h, xr + 4, top + h) + text(xr + 7, top + h / 2 + 5, len(f.height), 'start');
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" direction="ltr"></svg>`;
    const svg = box.firstChild; svg.setAttribute('aria-label', T.figAlt); svg.innerHTML = out;
  }

  function run() {
    const v = {}; for (const id of IDS) { v[id] = parse(el(id).value); el(id).setAttribute('aria-invalid', String(!(id === 'd' ? v[id] >= 0 : v[id] > 0))); }
    const inside = $('side').value === 'i', f = cone(v.D, v.d, v.H, v.T, inside), u = uL();
    const set = (id, value) => { $(id).textContent = value; };
    draw(f);
    for (const id of ['r-R', 'r-r', 'r-a', 'r-s', 'r-b', 'r-c']) set(id, '–');
    if (!f) { set('status', T.needInput); return; }
    set('r-b', `${len(f.width)} × ${len(f.height)} ${u}`);
    if (f.cylinder) { set('status', fill(T.cylinder, { w: len(f.width), h: len(f.height), u })); } else {
      set('r-R', `${len(f.outer)} ${u}`); set('r-r', `${len(f.inner)} ${u}`); set('r-a', `${trim(f.angle, 2)}°`); set('r-s', `${len(f.slant)} ${u}`); set('r-c', `${len(f.chord)} ${u}`);
      set('status', fill(f.inner > 0 ? T.mark : T.markFull, { R: len(f.outer), r: len(f.inner), c: len(f.chord), u }) + (f.angle > 180 ? ' ' + T.larger : ''));
    }
    const num = (x) => String(Math.round(x * 10000) / 10000);
    try { history.replaceState(null, '', `#u=${mode}&D=${num(v.D)}&d=${num(v.d)}&H=${num(v.H)}&T=${num(v.T)}&s=${inside ? 'i' : 'o'}`); } catch (err) { /* dosyadan açılmış sayfa */ }
  }

  function setup(q) { mode = q.mode; for (const id of IDS) el(id).value = trim(q[id], 4); $('side').value = q.inside ? 'i' : 'o'; }
  function loadHash() {
    const q = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
    if (!cone(+q.D, +q.d, +q.H, +q.T, q.s === 'i')) return false;
    setup({ mode: q.u === 'i' ? 'i' : 'm', D: +q.D, d: +q.d, H: +q.H, T: +q.T, inside: q.s === 'i' });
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

  if (!loadHash()) setup({ mode, inside: false, ...C.example });
  showMode(); run();
})();
