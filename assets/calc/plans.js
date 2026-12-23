// 0X hazır planlar: ölçüler -> parçalar, 3B kutular, kanal yerleri. Tek kaynak: sayfadaki liste, kesim planı, çizim ve
// Pinterest görseli (0x-video/planlar) aynı kutulardan çıkar. Ölçüler mm; x sağa, y arkaya, z yukarı.
(function (root) {
  'use strict';

  // Eğilme sertliği E (N/mm²), damar rafın boyunca. Huş: UPM WISA 18 mm teknik föyü (10 048); diğerleri bilerek düşük alındı.
  const BOARD = { birch: 10000, ply: 5000, mdf: 2200, chip: 1600 };
  // Sınır: ilk sehim açıklığın 1/600'ü (0.02 inç / ayak); zamanla artan esneme için pay burada.
  const SAG = 600;
  /** Rafın iki dikme arasında taşıyabileceği en büyük temiz açıklık (mm). q: N/mm. */
  function maxSpan(board, t, depth, q) {
    return Math.cbrt((384 * BOARD[board] * depth * t * t * t) / 12 / (5 * q * SAG));
  }
  const r1 = (v) => Math.round(v);
  const range = (n) => Array.from({ length: n }, (_, i) => i);

  /** Modern: vidasız, birbirine geçen ızgara kitaplık. Dikmelerin önünde, rafların arkasında yarım derinlik kanal. */
  function gridShelf(p) {
    const { w, h, d, t, back = 6, board = 'birch' } = p;
    const side = 40, foot = p.base ? 60 : 110, top = 40;        // taşan uçlar; altı ya kapalı ya da robot süpürge girecek kadar yüksek
    const q = 0.4;                                              // dolu kitap rafı: yaklaşık 40 kg / metre
    const inner = w - 2 * side - t;
    const limit = maxSpan(board, t, d, q);
    const need = Math.max(1, Math.ceil((inner - 1e-6) / (limit + t)));
    const cols = Math.max(need, p.cols || 1);
    const rows = p.rows;
    const pitch = Math.floor(inner / cols + 1e-6), off = Math.floor((w - t - pitch * cols) / 2);   // gözler eşit; artan pay uçlarda
    const x = range(cols + 1).map((j) => off + pitch * j);
    const free = h - foot - top - (rows + 1) * t;
    const wt = range(rows).map((i) => (rows === 1 ? 1 : 1.2 - (0.4 * i) / (rows - 1)));   // altta yüksek, üstte alçak gözler
    const sum = wt.reduce((a, b) => a + b, 0);
    const z = [foot];
    let acc = 0;
    for (let i = 0; i < rows; i++) {
      acc += wt[i];
      z.push(i === rows - 1 ? h - top - t : r1(foot + (free * acc) / sum + (i + 1) * t));
    }
    const cells = range(rows).map((i) => z[i + 1] - z[i] - t);
    const boxes = [], add = (part, x0, y0, z0, dx, dy, dz) => boxes.push({ part, x: x0, y: y0, z: z0, dx, dy, dz });
    // Her katta bir renkli arka panel: süs değil, katı çapraz esnemeye karşı tutar.
    const panels = range(rows).map((i) => ({ col: (i * (cols - 1)) % cols, row: i }));
    const backs = new Map();
    for (const c of panels) {
      const pw = x[c.col + 1] - x[c.col] - 2, ph = z[c.row + 1] - z[c.row] - 2;
      add('back', x[c.col] + t / 2 + 1, d, z[c.row] + t / 2 + 1, pw, back, ph);
      const key = ph + 'x' + pw;
      backs.set(key, { key: 'back', l: Math.max(pw, ph), w: Math.min(pw, ph), q: (backs.get(key) || { q: 0 }).q + 1, t: back });
    }
    for (const zi of z) add('shelf', 0, 0, zi, w, d, t);
    if (p.base) for (const xj of x.slice(0, -1)) add('plinth', xj + t, 15, 0, pitch - t, t, foot);
    for (const xj of x) {
      add('upright', xj, 0, 0, t, d, foot);
      for (let i = 0; i < rows; i++) add('upright', xj, 0, z[i] + t, t, d, cells[i]);
      add('upright', xj, 0, z[rows] + t, t, d, h - z[rows] - t);
    }
    return {
      size: [w, d + back, h], boxes, cells, clear: Math.round(Math.max(...range(cols).map((j) => x[j + 1] - x[j] - t))),
      limit: Math.floor(limit), cols, raised: need > (p.cols || 1),
      parts: [{ key: 'upright', l: h, w: d, q: cols + 1, t }, { key: 'shelf', l: w, w: d, q: rows + 1, t }, ...(p.base ? [{ key: 'plinth', l: Math.max(pitch - t, foot), w: Math.min(pitch - t, foot), q: cols, t }] : []), ...backs.values()],
      slots: { width: t, depth: d / 2, upright: z, shelf: x },   // dikmede: alttan kanalın alt kenarı; rafta: soldan kanalın sol kenarı
      screws: panels.length * 8,
    };
  }

  /** Kutu toplayıcı: her çizilen parça aynı zamanda listeye düşer (boy damar yönünde). grain: 'x' | 'y' | 'z'. */
  function maker() {
    const boxes = [], list = new Map();
    const add = (part, x, y, z, dx, dy, dz, grain) => {
      boxes.push({ part, x, y, z, dx, dy, dz, grain });
      const s = { x: dx, y: dy, z: dz }, l = s[grain];
      const [t, w] = Object.keys(s).filter((k) => k !== grain).map((k) => s[k]).sort((a, b) => a - b);
      const key = [part, l, w, t].join();
      if (!list.has(key)) list.set(key, { key: part, l, w, q: 0, t });
      list.get(key).q++;
    };
    return { boxes, add, parts: () => [...list.values()] };
  }

  /** Vintage: alçak plak konsolu. Göz yüksekliği 12 inç plağa göre; bir gözün önünde çıtalı kapak. */
  function recordConsole(p) {
    const { w, d, ih, t, back = 6, board = 'birch' } = p, leg = p.base ? 80 : p.leg;
    const m = maker();
    // Dolu plak gözü: metrede yaklaşık 250 plak x 0,3 kg = 75 kg.
    const limit = maxSpan(board, t, d, 0.75);
    const need = Math.max(1, Math.ceil((w - t) / (limit + t) - 1e-6));
    const bays = Math.max(need, p.bays);
    const pitch = Math.floor((w - t) / bays), clear = pitch - t;
    const x = range(bays + 1).map((j) => (j === bays ? w - t : j * pitch));
    const z0 = leg, z1 = leg + t, z2 = z1 + ih, D = d - back;
    m.add('bottom', 0, 0, z0, w, D, t, 'x');
    x.forEach((xj, j) => m.add(j && j < bays ? 'divider' : 'side', xj, 0, z1, t, D, ih, 'z'));
    m.add('top', 0, 0, z2, w, d, t, 'x');
    m.add('back', 0, D, z0, w, back, ih + t, 'x');
    // Çıtalı kapak: gözün içine oturur, çıtalar öne bakar.
    const gap = 2, dw = clear - 2 * gap, dh = ih - 2 * gap, sw = 20, st = 10, step = 30;
    const n = Math.floor((dw - 10 + 10) / step), pad = (dw - (n * step - (step - sw))) / 2;
    m.add('door', x[0] + t + gap, st, z1 + gap, dw, t, dh, 'z');
    for (const i of range(n)) m.add('slat', x[0] + t + gap + pad + i * step, 0, z1 + gap, sw, st, dh, 'z');
    const mid = Math.max(0, Math.ceil((w - 160) / limit - 1e-6) - 1);   // ayaklar uçtan 80 mm içeride; uzun alt tabla ortadan da desteklenir
    if (p.base) {
      for (const y of [30, D - t]) m.add('plinthLong', 30, y, 0, w - 60, t, leg, 'x');
      for (const i of range(mid + 2)) m.add('plinthShort', Math.round(30 + ((w - 60 - t) * i) / (mid + 1)), 30 + t, 0, t, D - 30 - 2 * t, leg, 'y');
    }
    return { size: [w, d, z2 + t], boxes: m.boxes, cells: [ih], clear, limit: Math.floor(limit), cols: bays, raised: need > p.bays, parts: m.parts(),
      legs: { n: p.base ? 0 : 4, mid, h: leg, inset: 80 }, records: Math.floor(((clear * (bays - 1)) / 1000) * 250 / 10) * 10, screws: 0 };
  }

  /** Fütüristik: tablası ışık boşluğunun üstünde yüzen masa. LED şerit girintili çerçevenin dışına yapışır, kendisi görünmez. */
  function haloDesk(p) {
    const { w, d, h, t, riser = 1 } = p;
    const m = maker(), rec = 40, fr = 80, zt = h - t, zf = zt - t;      // rec: çerçevenin geri çekilmesi (ışık payı)
    for (const y of [rec, d - rec - fr]) m.add('frameLong', rec, y, zf, w - 2 * rec, fr, t, 'x');
    for (const x of [rec, w - rec - fr]) m.add('frameShort', x, rec + fr, zf, fr, d - 2 * rec - 2 * fr, t, 'y');
    for (const x of [0, w - t]) m.add('leg', x, 0, 0, t, d, zf, 'z');
    m.add('backPanel', t, d - 60 - t, zf - 380, w - 2 * t, t, 380, 'x');
    m.add('rail', t, 90, zf - 60, w - 2 * t, t, 60, 'x');
    m.add('top', 0, 0, zt, w, d, t, 'x');
    if (p.tray) m.add('tray', t, d - 60, zf - 380, w - 2 * t, 60, t, 'x');   // arka panelin arkasında kablo ve priz kanalı
    if (riser) {
      const rd = 240, rh = 100, y = d - rd, blocks = w > 1500 ? 3 : 2;
      for (const i of range(blocks)) m.add('block', Math.round(120 + ((w - 240 - 160) * i) / (blocks - 1)), y + 60, h, 160, t, rh, 'x');
      m.add('riser', 0, y, h + rh, w, rd, t, 'x');
    }
    // Ön kenar: tabla + çerçeve + dik kayıt birlikte çalışır; yük 30 kg/m, sınır açıklığın 1/400'ü.
    const E = BOARD[p.board || 'birch'], parts = [[300 * t, 1.5 * t, (300 * t ** 3) / 12], [fr * t, 0.5 * t, (fr * t ** 3) / 12], [t * 60, -30, (t * 60 ** 3) / 12]];
    const A = parts.reduce((a, q) => a + q[0], 0), yc = parts.reduce((a, q) => a + q[0] * q[1], 0) / A;
    const I = parts.reduce((a, q) => a + q[2] + q[0] * (q[1] - yc) ** 2, 0);
    return { tall: h, size: [w, d, h + (riser ? 100 + t : 0)], boxes: m.boxes, cells: [zf - 60], clear: w - 2 * t, limit: Math.floor(Math.cbrt((384 * E * I) / (5 * 0.3 * 400))), cols: 1, raised: false, parts: m.parts(),
      led: Math.ceil((2 * (w - 2 * rec) + 2 * (d - 2 * rec) + (riser ? w - 40 : 0)) / 100) / 10, knee: zf - 60, screws: 0 };
  }

  /** Atölye: tamamı levhadan çıkan tezgah. L ayakların içi boş olduğundan kayıtlar ve alt raf çentiksiz oturur. */
  function workbench(p) {
    const { w, d, h, t, wheel = 0 } = p;
    const m = maker(), o = 60, a = 100, ap = 120, lr = 90, fw = w - 2 * o, fd = d - 2 * o, top = h - 2 * t, zl = 150;
    const z0 = wheel, lh = top - wheel;
    for (const [x, sx] of [[o, 1], [o + fw, -1]])
      for (const [y, sy] of [[o, 1], [o + fd, -1]]) {
        m.add('legWide', sx > 0 ? x : x - a, sy > 0 ? y : y - t, z0, a, t, lh, 'z');
        m.add('legNarrow', sx > 0 ? x : x - t, sy > 0 ? y + t : y - a, z0, t, a - t, lh, 'z');
      }
    for (const [z, hh, k] of [[top - ap, ap, 'apron'], [zl, lr, 'rail']]) {
      for (const y of [o + t, o + fd - 2 * t]) m.add(k + 'Long', o + t, y, z, fw - 2 * t, t, hh, 'x');
      for (const x of [o + t, o + fw - 2 * t]) m.add(k + 'Short', x, o + 2 * t, z, t, fd - 4 * t, hh, 'y');
    }
    m.add('shelf', o + t, o + t, zl + lr, fw - 2 * t, fd - 2 * t, t, 'x');
    for (const i of [0, 1]) m.add('top', 0, 0, top + i * t, w, d, t, 'x');
    // Altı kapatan süpürgelikler (tekerleksizken) ve arkada alet düşürmeyen kenar.
    if (p.kick && !wheel) {
      for (const y of [o, o + fd - t]) m.add('kickLong', o + a, y, 0, fw - 2 * a, t, zl, 'x');
      for (const x of [o, o + fw - t]) m.add('kickShort', x, o + a, 0, t, fd - 2 * a, zl, 'y');
    }
    if (p.lip) m.add('lip', 0, d - t, h, w, t, 100, 'x');
    // Ortasına 200 kg: iki uzun kayıt paylaşır, sınır açıklığın 1/500'ü.
    const L = Math.sqrt((48 * BOARD[p.board || 'birch'] * 2 * ((t * ap ** 3) / 12)) / (2000 * 500));
    return { tall: h, size: [w, d, h + (p.lip ? 100 : 0)], boxes: m.boxes, cells: [top - ap - zl - lr - t], clear: fw - 2 * t, limit: Math.floor(L), cols: 1, raised: false, parts: m.parts(), screws: 0 };
  }

  /** Seramik: karo kaplı sehpa. Ölçü tam karoya yuvarlanır, kenarda kesik karo kalmaz; köşe boşluğunu bitiş profili doldurur. */
  function tileTable(p) {
    const { t, tile: s, joint: g, tt } = p, m = maker(), foot = 10;
    const cnt = (v) => Math.max(2, Math.round((v - 2 * tt + g) / (s + g))), len = (n) => n * s + (n - 1) * g;
    const nx = cnt(p.w), ny = cnt(p.d), nz = Math.max(2, Math.round((p.h - tt - foot) / (s + g)));
    const W = len(nx), D = len(ny), H = nz * (s + g);           // iskelet: karolar yüzeyine tam oturur (altta bir derz payı)
    const o = tt, z0 = foot, free = (part, x, y, z, dx, dy, dz) => m.boxes.push({ part, x, y, z, dx, dy, dz, free: 1 });
    m.add('top', o, o, z0 + H - t, W, D, t, 'x');
    const bot = p.open ? t : 0;
    if (p.open) m.add('bottom', o, o, z0, W, D, t, 'x');
    for (const y of p.open ? [o + D - t] : [o, o + D - t]) m.add('panelLong', o, y, z0 + bot, W, t, H - t - bot, 'x');
    const y0 = p.open ? o : o + t, dy = p.open ? D - t : D - 2 * t;
    for (const x of [o, o + W - t]) m.add('panelShort', x, y0, z0 + bot, t, dy, H - t - bot, 'y');
    const at = (i) => o + i * (s + g), up = (k) => z0 + g + k * (s + g);
    let tiles = 0;
    for (const i of range(nx)) for (const j of range(ny)) { free('tile', at(i), at(j), z0 + H, s, s, tt); tiles++; }
    for (const k of range(nz)) {
      for (const i of range(nx)) for (const y of p.open ? [o + D] : [0, o + D]) { free('tile', at(i), y, up(k), s, tt, s); tiles++; }
      for (const j of range(ny)) for (const x of [0, o + W]) { free('tile', x, at(j), up(k), tt, s, s); tiles++; }
    }
    // Bitiş profili: köşede kalan karo kalınlığı kadar boşluk.
    const ys = p.open ? [o + D] : [0, o + D];
    for (const y of ys) for (const x of [0, o + W]) free('trim', x, y, z0, tt, tt, H);
    for (const y of [0, o + D]) free('trim', 0, y, z0 + H, W + 2 * tt, tt, tt);
    for (const x of [0, o + W]) free('trim', x, o, z0 + H, tt, D, tt);
    const trim = ys.length * 2 * H + 2 * (W + 2 * tt) + 2 * D, area = (tiles * s * s) / 1e6;
    return { size: [W + 2 * tt, D + 2 * tt, H + tt + foot], boxes: m.boxes, cells: [H - t - bot], clear: W - 2 * t, limit: Math.floor(maxSpan(p.board || 'birch', t, D, 0.6)), cols: 1, raised: false, parts: m.parts(), screws: 0,
      vars: { tiles, spare: Math.ceil(tiles * 1.1), nx, ny, nz, trim: Math.ceil((trim * 1.1) / 100) / 10, glue: Math.ceil(area * 4 * 10) / 10, kg: Math.round(area * tt * 2.3) } };
  }

  /** Kereste kesitleri: 0 metrik (45 x 145, 90 x 90), 1 ABD (2x6 = 38 x 140, 4x4 = 89 x 89). */
  const LUM = [{ t: 45, b: 145, post: 90 }, { t: 38, b: 140, post: 89 }];
  /** Toprak: yükseltilmiş sebze yatağı. Toprağın yana ittiği tahtayı aralıklı iç dikmeler tutar. */
  function raisedBed(p) {
    const { w, d, rows } = p, L = LUM[p.lum], m = maker(), t = L.t, b = L.b, H = rows * b, c = p.seat ? t : 0;
    // Nemli toprağın yanal itmesi: K0 0,5 x 18 kN/m3 x derinlik, en alttaki tahta. E 7000 (ıslak iğne yapraklı), sınır açıklığın 1/200'ü.
    const q = 0.5 * 18e-6 * (H - b / 2) * b, limit = Math.cbrt((384 * 7000 * ((b * t ** 3) / 12)) / (5 * q * 200));
    const mids = (len) => Math.max(0, Math.ceil(len / Math.min(limit, 1200) - 1e-6) - 1);
    for (const r of range(rows)) {
      for (const y of [0, d - t]) m.add('long', 0, y, r * b, w, t, b, 'x');
      for (const x of [0, w - t]) m.add('short', x, t, r * b, t, d - 2 * t, b, 'y');
    }
    const ph = H - 60, P = L.post, nx = mids(w - 2 * t - 2 * P), ny = mids(d - 2 * t - 2 * P);
    const px = range(nx + 2).map((i) => Math.round(t + ((w - 2 * t - P) * i) / (nx + 1))), py = range(ny + 2).map((i) => Math.round(t + ((d - 2 * t - P) * i) / (ny + 1)));
    for (const x of px) for (const y of [py[0], py[ny + 1]]) m.add('post', x, y, 0, P, P, ph, 'z');
    for (const y of py.slice(1, -1)) for (const x of [px[0], px[nx + 1]]) m.add('post', x, y, 0, P, P, ph, 'z');
    if (p.seat) {
      const ov = 20, sw = b;                                     // oturma payı: tahta yatık durur, dışa 20 mm taşar
      for (const y of [-ov, d + ov - sw]) m.add('seatLong', -ov, y, H, w + 2 * ov, sw, t, 'x');
      for (const x of [-ov, w + ov - sw]) m.add('seatShort', x, sw - ov, H, sw, d + 2 * ov - 2 * sw, t, 'y');
    }
    m.boxes.push({ part: 'soil', x: t, y: t, z: ph, dx: w - 2 * t, dy: d - 2 * t, dz: 10, free: 1 });
    const vol = ((w - 2 * t) * (d - 2 * t) * (H - 50) - m.boxes.filter((x) => x.part === 'post').length * P * P * ph) / 1e6;
    const gap = Math.max((w - 2 * t - P * (nx + 2)) / (nx + 1), (d - 2 * t - P * (ny + 2)) / (ny + 1));
    return { tall: H + c, size: [w, d, H + c], boxes: m.boxes, cells: [H], clear: Math.round(gap), limit: Math.floor(limit), cols: nx + 1, raised: false, parts: m.parts(), screws: 0,
      vars: { litres: Math.round(vol / 10) * 10, bags: Math.ceil(vol / 50), high: H + c, liner: Math.ceil(((2 * (w + d)) / 1000) * 1.1 * 10) / 10, scr: rows * 4 * 2 * 2 + (nx * 2 + ny * 2) * rows * 2, wide: d > 1200 ? 1 : 0 } };
  }

  /** Metal: kutu profilden odunluk. İki yan çerçeve odunu yandan tutar, kiriş boyu yükten hesaplanır. */
  function logRack(p) {
    const { w, d, h, s, up } = p, wall = 2, m = maker(), z = up, sh = h - 260 - s, mid = Math.round((z + (p.shelf ? sh : h - s)) / 2);
    // Kuru meşe istifi yaklaşık 500 kg/m3; yükü iki alt kiriş paylaşır. Sınır açıklığın 1/300'ü.
    const I = (s ** 4 - (s - 2 * wall) ** 4) / 12, q = (500 * 9.81 * (d / 1000) * ((h - up - s) / 1000)) / 1000 / 2;
    const limit = Math.cbrt((384 * 210000 * I) / (5 * q * 300)), n = Math.max(1, Math.ceil((w - 2 * s) / limit - 1e-6));
    for (const x of [0, w - s]) {
      for (const y of [0, d - s]) m.add('upright', x, y, 0, s, s, h, 'z');
      for (const zz of [z, h - s]) m.add('cross', x, s, zz, s, d - 2 * s, s, 'y');
      m.add('cross', x, s, mid, s, d - 2 * s, s, 'y');
    }
    for (const y of [0, d - s]) m.add('rail', s, y, z, w - 2 * s, s, s, 'x');
    for (const i of range(n - 1)) for (const y of [0, d - s]) m.add('foot', Math.round(((w - s) * (i + 1)) / n), y, 0, s, s, z, 'z');
    m.add('rail', s, d - s, h - s, w - 2 * s, s, s, 'x');
    if (p.back) m.add('rail', s, d - s, mid, w - 2 * s, s, s, 'x');
    if (p.shelf) m.add('rail', s, 0, sh, w - 2 * s, s, s, 'x'), m.add('rail', s, d - s, sh, w - 2 * s, s, s, 'x');
    const parts = m.parts(), len = parts.reduce((a, x) => a + x.l * x.q, 0), area = s * s - (s - 2 * wall) ** 2, inside = p.shelf ? h - 260 - 2 * s - z : h - 2 * s - z;
    return { size: [w, d, h], boxes: m.boxes, cells: [(inside - s) / 2], clear: Math.round((w - 2 * s) / n), limit: Math.floor(limit), cols: n, raised: false, parts, screws: 0,
      vars: { wood: Math.round(((w - 2 * s) * d * inside) / 1e8) / 10, kg: Math.round((len * area * 7850) / 1e9), load: Math.round(((w - 2 * s) * d * inside * 500) / 1e9 / 10) * 10, feet: 4 + 2 * (n - 1), upmm: z } };
  }

  /** Kumaş: tam bolluk ve doğru etek payıyla perde. Kumaş topu üstünde yerleşim de burada hesaplanır. */
  function curtain(p) {
    const { w, h, ext, roll } = p, full = p.full / 10, seam = 15, side = 50, bottom = 160, topH = 80, k = 1 + p.shrink / 100;
    const rod = w + 2 * ext, drop = h - 10, flat = (rod * full) / 2;
    const cutL = Math.ceil((drop + bottom + topH) * k), cutW = Math.ceil((flat + 2 * side) * k);
    const pieces = [], parts = [];
    let length, turned = false, n = 1;
    if (cutL <= roll) {                                          // geniş top: kumaş yan yatar, dikişsiz tek parça
      turned = true; length = 2 * cutW;
      for (const i of [0, 1]) pieces.push({ key: 'panel', x: i * cutW, y: 0, l: cutW, w: cutL });
      parts.push({ key: 'panel', l: cutL, w: cutW, q: 2, t: 0 });
    } else {                                                     // en en kesilir; yarım en de sayılır
      const use = roll - 2 * seam;
      n = Math.ceil((cutW / use) * 2 - 1e-6) / 2;
      const whole = Math.floor(n), half = n > whole, drops = 2 * whole + (half ? 1 : 0);
      length = drops * cutL;
      range(2 * whole).forEach((i) => pieces.push({ key: 'width', x: i * cutL, y: 0, l: cutL, w: roll }));
      if (half) for (const i of [0, 1]) pieces.push({ key: 'half', x: 2 * whole * cutL, y: (i * roll) / 2, l: cutL, w: roll / 2 });
      if (whole) parts.push({ key: 'width', l: cutL, w: roll, q: 2 * whole, t: 0 });
      if (half) parts.push({ key: 'half', l: cutL, w: roll / 2, q: 2, t: 0 });
    }
    const boxes = [{ part: 'rod', x: -60, y: 55, z: h, dx: rod + 120, dy: 25, dz: 25, free: 1 }], c = Math.max(12, Math.round(rod / 90)), pw = rod / c;
    range(c).forEach((i) => boxes.push({ part: 'fold', x: i * pw, y: i % 2 ? 80 : 20, z: 10, dx: pw, dy: 34, dz: h - 12, free: 1 }));
    return { tall: h, size: [rod, 134, h + 25], boxes, cells: [h], clear: 0, limit: 1e9, cols: 1, raised: false, parts, screws: 0, roll: { width: roll, length, pieces },
      vars: { metres: Math.ceil(length / 100) / 10, rod, turned: turned ? 1 : 0, seams: turned ? 0 : 1, n, tape: Math.ceil(((flat * 2) / 1000 + 0.2) * 10) / 10, rings: 2 * Math.ceil(flat / full / 100) } };
  }

  const PLANS = {
    'tile-table': {
      kind: 'ceramic', style: 'modern', stock: 'sheet', build: tileTable,
      defaults: { w: 520, d: 520, h: 420, tile: 97, joint: 3, tt: 7, t: 18, open: 0, board: 'birch' },
      limits: { w: [250, 1300], d: [250, 900], h: [250, 800], tile: [45, 200], joint: [1.5, 8], tt: [4, 12], t: [15, 25], open: [0, 1] },
    },
    'raised-bed': {
      kind: 'garden', style: 'modern', stock: 'wood', build: raisedBed,
      defaults: { w: 1800, d: 900, rows: 3, lum: 0, seat: 1 },
      limits: { w: [600, 3600], d: [400, 1500], rows: [1, 6], lum: [0, 1], seat: [0, 1] },
    },
    'log-rack': {
      kind: 'metal', style: 'modern', stock: 'steel', build: logRack,
      defaults: { w: 1200, d: 350, h: 1700, s: 40, up: 120, back: 1, shelf: 1 },
      limits: { w: [400, 3000], d: [250, 500], h: [700, 2100], s: [25, 60], up: [80, 250], back: [0, 1], shelf: [0, 1] },
    },
    curtain: {
      kind: 'textile', style: 'vintage', stock: 'roll', build: curtain,
      defaults: { w: 1500, h: 2500, ext: 200, full: 20, roll: 3000, shrink: 5 },
      limits: { w: [400, 4000], h: [600, 3200], ext: [0, 500], full: [15, 25], roll: [1400, 3000], shrink: [0, 5] },
    },
    'record-console': {
      kind: 'furniture', style: 'vintage', build: recordConsole,
      defaults: { w: 1300, d: 400, ih: 350, leg: 200, t: 18, bays: 3, base: 0, back: 6, board: 'birch' },
      limits: { w: [600, 2400], d: [360, 500], ih: [330, 420], leg: [100, 300], t: [15, 25], bays: [2, 5], base: [0, 1] },
    },
    'halo-desk': {
      kind: 'furniture', style: 'future', build: haloDesk,
      defaults: { w: 1600, d: 700, h: 740, t: 18, riser: 1, tray: 1, board: 'birch' },
      limits: { w: [900, 2000], d: [550, 900], h: [680, 1100], t: [18, 25], riser: [0, 1], tray: [0, 1] },
    },
    workbench: {
      kind: 'workshop', style: 'modern', build: workbench,
      defaults: { w: 1500, d: 700, h: 900, t: 18, wheel: 0, kick: 1, lip: 1, board: 'birch' },
      limits: { w: [900, 2000], d: [500, 1000], h: [750, 1050], t: [18, 25], wheel: [0, 100], kick: [0, 1], lip: [0, 1] },
    },
    'grid-shelf': {
      kind: 'furniture', style: 'modern', build: gridShelf,
      defaults: { w: 1200, h: 1600, d: 280, t: 18, rows: 4, cols: 3, base: 1, back: 6, board: 'birch' },
      limits: { w: [400, 2400], h: [500, 2200], d: [200, 400], t: [12, 25], rows: [1, 7], cols: [1, 8], base: [0, 1] },
    },
  };

  /** Eksenlere paralel kutuları arkadan öne sıralar; bakış sağ-ön-üstten. */
  function order(boxes) {
    const n = boxes.length, e = 1e-6;
    const behind = (a, b) => a.x + a.dx <= b.x + e || a.y >= b.y + b.dy - e || a.z + a.dz <= b.z + e;
    const next = boxes.map(() => []), deg = new Array(n).fill(0);
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const ij = behind(boxes[i], boxes[j]), ji = behind(boxes[j], boxes[i]);
        if (ij === ji) continue;
        if (ij) { next[i].push(j); deg[j]++; } else { next[j].push(i); deg[i]++; }
      }
    const out = [], ready = range(n).filter((i) => !deg[i]), seen = new Set();
    while (out.length < n) {
      let i = ready.shift();
      if (i === undefined) i = range(n).find((k) => !seen.has(k));
      if (seen.has(i)) continue;
      seen.add(i);
      out.push(boxes[i]);
      for (const j of next[i]) if (--deg[j] === 0) ready.push(j);
    }
    return out;
  }

  root.Plans = { PLANS, BOARD, maxSpan, order };
  if (typeof module !== 'undefined') module.exports = root.Plans;
})(typeof self !== 'undefined' ? self : globalThis);
