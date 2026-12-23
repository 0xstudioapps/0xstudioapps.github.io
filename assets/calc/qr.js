// Karekod: bayt modu, hata düzeltme M, sürüm 1–20 (666 bayta kadar). Ölçüt: ISO/IEC 18004. Deneme: tools/test_shop.js.
(function (root) {
  'use strict';
  const EC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
  const BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
  const LOG = new Array(256).fill(0);
  const EXP = [];
  for (let i = 0, x = 1; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x = x & 128 ? (x << 1) ^ 0x11d : x << 1;
  }
  const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

  function remainder(data, n) {
    let g = [1];
    for (let i = 0; i < n; i++) g = [...g, 0].map((c, j) => c ^ (j ? mul(g[j - 1], EXP[i]) : 0));
    const r = [...data, ...new Array(n).fill(0)];
    for (let i = 0; i < data.length; i++) if (r[i]) { const f = r[i]; for (let j = 0; j <= n; j++) r[i + j] ^= mul(g[j], f); }
    return r.slice(data.length);
  }
  /** Sürümde veri ve hata düzeltme için kalan modül sayısı (sabit desenler çıkınca). */
  function rawBits(v) {
    let n = (16 * v + 128) * v + 64;
    if (v > 1) {
      const a = Math.floor(v / 7) + 2;
      n -= (25 * a - 10) * a - 55;
      if (v > 6) n -= 36;
    }
    return n;
  }
  const capacity = (v) => Math.floor(rawBits(v) / 8) - EC[v - 1] * BLOCKS[v - 1];

  /** [[true, false…]…]: satır satır, kenar boşluğu yok. mask verilmezse en düşük cezalı maske. Sığmazsa null. */
  function qr(text, forced) {
    const bytes = [...new TextEncoder().encode(text)];
    let v = 1;
    const need = () => Math.ceil((4 + (v < 10 ? 8 : 16) + bytes.length * 8) / 8);
    while (v <= EC.length && need() > capacity(v)) v++;
    if (v > EC.length) return null;

    // veri: mod, uzunluk, baytlar, bitiş, dolgu
    const bits = [];
    const put = (value, n) => { for (let i = n - 1; i >= 0; i--) bits.push((value >> i) & 1); };
    put(4, 4);
    put(bytes.length, v < 10 ? 8 : 16);
    for (const b of bytes) put(b, 8);
    const total = capacity(v);
    put(0, Math.min(4, total * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let p = 0xec; data.length < total; p ^= 0xec ^ 0x11) data.push(p);

    // bloklar: kısa olanlar önce; sonra bayt bayt iç içe
    const nb = BLOCKS[v - 1];
    const short = Math.floor(total / nb);
    const blocks = [];
    for (let i = 0, at = 0; i < nb; i++) {
      const n = short + (i >= nb - (total % nb) ? 1 : 0);
      blocks.push(data.slice(at, at + n));
      at += n;
    }
    const checks = blocks.map((b) => remainder(b, EC[v - 1]));
    const words = [];
    for (const set of [blocks, checks]) for (let i = 0; i <= short + EC[v - 1]; i++) for (const b of set) if (i < b.length) words.push(b[i]);

    const size = 17 + 4 * v;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fixed = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, on) => { if (x >= 0 && y >= 0 && x < size && y < size) { m[y][x] = !!on; fixed[y][x] = true; } };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
      for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(cx + x, cy + y, d !== 2 && d !== 4); }
    }
    if (v > 1) {
      const n = Math.floor(v / 7) + 2;
      const step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
      const at = [6];
      for (let p = size - 7; at.length < n; p -= step) at.splice(1, 0, p);
      at.forEach((cy, i) => at.forEach((cx, j) => {
        if ((i === 0 && (j === 0 || j === n - 1)) || (i === n - 1 && j === 0)) return;
        for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
      }));
    }
    if (v > 6) {
      let r = v;
      for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25);
      const b = (v << 12) | r;
      for (let i = 0; i < 18; i++) { const a = size - 11 + (i % 3); const c = Math.floor(i / 3); set(a, c, (b >> i) & 1); set(c, a, (b >> i) & 1); }
    }
    const format = (mask) => {
      let r = mask; // M düzeyinin biçim bitleri 00
      for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >> 9) * 0x537);
      const b = ((mask << 10) | r) ^ 0x5412;
      const bit = (i) => (b >> i) & 1;
      for (let i = 0; i < 6; i++) set(8, i, bit(i));
      set(8, 7, bit(6));
      set(8, 8, bit(7));
      set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
      set(8, size - 8, true);
    };
    format(0);
    let k = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let i = 0; i < size; i++) for (let j = 0; j < 2; j++) {
        const x = right - j;
        const y = ((right + 1) & 2) === 0 ? size - 1 - i : i;
        if (!fixed[y][x] && k < words.length * 8) { m[y][x] = !!((words[k >> 3] >> (7 - (k & 7))) & 1); k++; }
      }
    }
    const MASKS = [
      (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
      (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
    ];
    const apply = (i) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASKS[i](x, y)) m[y][x] = !m[y][x]; };
    const penalty = () => {
      let p = 0;
      let dark = 0;
      const lines = [...m, ...m.map((_, x) => m.map((row) => row[x]))];
      for (const l of lines) {
        const s = l.map((c) => (c ? 1 : 0)).join('');
        for (const run of s.match(/0+|1+/g)) if (run.length >= 5) p += run.length - 2;
        for (let i = 0; i + 11 <= size; i++) { const t = s.slice(i, i + 11); if (t === '10111010000' || t === '00001011101') p += 40; }
      }
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        if (m[y][x]) dark++;
        if (x && y && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x] && m[y][x] === m[y - 1][x - 1]) p += 3;
      }
      return p + 10 * Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size));
    };
    let best = forced;
    if (best === undefined) {
      let low = Infinity;
      for (let i = 0; i < 8; i++) { apply(i); format(i); const p = penalty(); if (p < low) { low = p; best = i; } apply(i); }
    }
    apply(best);
    format(best);
    return m;
  }
  /** Tek yol olarak SVG: baskıda satır aralarında ince beyaz çizgi kalmaz. Çevrede 4 modül boşluk. */
  function svg(text, label) {
    const m = qr(text);
    if (!m) return '';
    let d = '';
    m.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x]) { const s = x; while (row[x + 1]) x++; d += `M${s} ${y}h${x - s + 1}v1h-${x - s + 1}z`; } });
    const n = m.length + 8;
    return `<svg viewBox="-4 -4 ${n} ${n}" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  }
  root.QR = { matrix: qr, svg };
  if (typeof module !== 'undefined') module.exports = root.QR;
})(typeof window === 'undefined' ? {} : window);
