// Lazer kesim maliyet hesaplayıcısı: DXF (ya da hazır şekil) -> kesim boyu, delme, parça, net alan, süre, ağırlık, maliyet.
// Çekirdek, 0X Cut uygulamasındaki DxfReader.kt ve ShapeDxf.kt'nin (../CutPlan/engine) satır satır JavaScript karşılığıdır;
// tools/test_laser.js uygulamanın Kotlin testlerindeki sayıları aynen kontrol eder. Her şey tarayıcıda olur, dosya hiçbir yere gitmez.
// (Kotlin/JS derlemesi bu makinede çalışmadığı için motor sayfaya taşınarak değil, port edilerek konuldu.)
(() => {
  'use strict';
  const { PI, abs, atan, atan2, ceil, cos, sin, sqrt, tan, hypot, max, min } = Math;

  // ================= DxfReader =================
  const JOIN_TOLERANCE = 0.05;
  const IGNORED = new Set(['TEXT', 'MTEXT', 'DIMENSION', 'HATCH', 'POINT', 'SOLID', 'LEADER', 'MLEADER', 'MULTILEADER', 'ATTDEF', 'ATTRIB',
    'VIEWPORT', 'IMAGE', 'WIPEOUT', 'TOLERANCE', 'RAY', 'XLINE', '3DFACE', 'REGION', 'OLE2FRAME', 'TABLE']);
  const GEOMETRY = new Set(['LINE', 'ARC', 'CIRCLE', 'LWPOLYLINE', 'POLYLINE', 'ELLIPSE', 'SPLINE']);

  const toInt = (s) => { s = String(s).trim(); return /^[+-]?\d+$/.test(s) ? parseInt(s, 10) : null; };
  const toNum = (s) => { s = String(s).trim(); return /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s) ? parseFloat(s) : null; };

  class Ent {
    constructor(type, codes) { this.type = type; this.codes = codes; }
    str(c) { const f = this.codes.find((p) => p[0] === c); return f ? f[1] : null; }
    num(c, d = 0) { const s = this.str(c); const v = s === null ? null : toNum(s); return v === null ? d : v; }
    int(c, d = 0) { const s = this.str(c); const v = s === null ? null : toInt(s); return v === null ? d : v; }
    get layer() { const s = this.str(8); return s === null ? '' : s.trim(); }
  }

  function pairs(text) {
    const lines = String(text).split(/\r\n|\r|\n/);
    const out = [];
    let i = 0;
    while (i + 1 < lines.length) {
      const code = toInt(lines[i]);
      if (code === null) { i++; continue; }
      out.push([code, lines[i + 1].replace(/[\r\s]+$/, '')]);
      i += 2;
    }
    return out;
  }

  function sections(p) {
    const out = new Map();
    const add = (k, e) => { if (!out.has(k)) out.set(k, []); out.get(k).push(e); };
    let section = null;
    let i = 0;
    while (i < p.length) {
      if (p[i][0] !== 0) { i++; continue; }
      const type = p[i][1].trim();
      let j = i + 1;
      const codes = [];
      while (j < p.length && p[j][0] !== 0) { codes.push(p[j]); j++; }
      if (type === 'SECTION') {
        const f = codes.find((c) => c[0] === 2);
        section = f ? f[1].trim() : null;
        if (section === 'HEADER') add('HEADER', new Ent('HEADER', codes));
      } else if (type === 'ENDSEC') section = null;
      else if (type === 'EOF') return out;
      else if (section !== null) add(section, new Ent(type, codes));
      i = j;
    }
    return out;
  }

  // Doğrusal dönüşüm: x' = a x + b y + e, y' = c x + d y + f.
  class Tf {
    constructor(a, b, c, d, e, f) { this.a = a; this.b = b; this.c = c; this.d = d; this.e = e; this.f = f; }
    apply(p) { return { x: this.a * p.x + this.b * p.y + this.e, y: this.c * p.x + this.d * p.y + this.f }; }
    then(o) { // önce bu, sonra o
      return new Tf(o.a * this.a + o.b * this.c, o.a * this.b + o.b * this.d, o.c * this.a + o.d * this.c, o.c * this.b + o.d * this.d,
        o.a * this.e + o.b * this.f + o.e, o.c * this.e + o.d * this.f + o.f);
    }
    uniformScale() {
      const sx = hypot(this.a, this.c), sy = hypot(this.b, this.d);
      return abs(sx - sy) <= 1e-9 * max(1, sx) && abs(this.a * this.b + this.c * this.d) <= 1e-9 * max(1, sx * sy) ? sx : null;
    }
    static scale(sx, sy) { return new Tf(sx, 0, 0, sy, 0, 0); }
    static move(x, y) { return new Tf(1, 0, 0, 1, x, y); }
    static rotate(deg) { const r = deg * PI / 180; return new Tf(cos(r), -sin(r), sin(r), cos(r), 0, 0); }
  }

  const polyArea = (p) => {
    let s = 0;
    for (let k = 0; k < p.length; k++) { const a = p[k], b = p[(k + 1) % p.length]; s += a.x * b.y - b.x * a.y; }
    return abs(s) / 2;
  };
  const polyLength = (p, closed) => {
    let s = 0;
    for (let k = 1; k < p.length; k++) s += hypot(p[k].x - p[k - 1].x, p[k].y - p[k - 1].y);
    if (closed && p.length > 1) s += hypot(p[0].x - p[p.length - 1].x, p[0].y - p[p.length - 1].y);
    return s;
  };
  const box = (p) => {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const q of p) { a = min(a, q.x); b = min(b, q.y); c = max(c, q.x); d = max(d, q.y); }
    return [a, b, c, d];
  };
  const inside = (p, poly) => {
    let c = false;
    let j = poly.length - 1;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[j];
      if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) c = !c;
      j = i;
    }
    return c;
  };

  const mkPath = (pts, closed, length, exactArea = null) => ({ pts, closed, length, exactArea });
  const toContour = (p) => ({ pts: p.pts, closed: p.closed, length: p.length, area: p.exactArea !== null ? p.exactArea : polyArea(p.pts) });
  function transformed(p, t) {
    const q = p.pts.map((x) => t.apply(x));
    const s = t.uniformScale();
    return s !== null ? mkPath(q, p.closed, p.length * s, p.exactArea !== null ? p.exactArea * s * s : null) : mkPath(q, p.closed, polyLength(q, p.closed), null);
  }

  // Yay en çok 2 derecelik adımlarla noktalanır.
  function arcPts(cx, cy, r, a0, sweep) {
    const n = max(2, ceil(abs(sweep) / (PI / 90)));
    const out = [];
    for (let k = 0; k <= n; k++) { const a = a0 + sweep * k / n; out.push({ x: cx + r * cos(a), y: cy + r * sin(a) }); }
    return out;
  }

  // Bükümlü kenar: p'den q'ya, b = tan(açı/4). Dönen: [ara noktalar (q dahil), uzunluk].
  function bulgeSeg(p, q, b) {
    const chord = hypot(q.x - p.x, q.y - p.y);
    if (abs(b) < 1e-12 || chord === 0) return [[q], chord];
    const theta = 4 * atan(b);
    const r = chord / (2 * sin(abs(theta) / 2));
    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
    const h = sqrt(max(0, r * r - chord * chord / 4));
    const nx = -(q.y - p.y) / chord, ny = (q.x - p.x) / chord;
    const side = (b > 0 ? 1 : -1) * (abs(theta) > PI ? -1 : 1);
    const cx = mx + side * h * nx, cy = my + side * h * ny;
    const a0 = atan2(p.y - cy, p.x - cx);
    return [arcPts(cx, cy, r, a0, theta).slice(1), abs(theta) * r];
  }

  function poly(vs, bs, closed) {
    if (vs.length < 2) return null;
    const pts = [vs[0]];
    let len = 0;
    const last = closed ? vs.length : vs.length - 1;
    for (let k = 0; k < last; k++) {
      const [seg, l] = bulgeSeg(vs[k], vs[(k + 1) % vs.length], bs[k]);
      for (const s of seg) pts.push(s);
      len += l;
    }
    if (closed && pts.length > 1) pts.pop();
    return mkPath(pts, closed, len);
  }

  const inc = (m, k) => m.set(k, (m.get(k) || 0) + 1);

  function emit(ents, t, blocks, depth, out, st) {
    let i = 0;
    while (i < ents.length) {
      const e = ents[i];
      i++;
      if (GEOMETRY.has(e.type)) inc(st.layers, e.layer || '0');
      if (st.skip.has(e.layer.toUpperCase())) {
        if (e.type === 'POLYLINE') while (i < ents.length && ents[i].type !== 'SEQEND') i++;
        continue;
      }
      let local = null;
      switch (e.type) {
        case 'LINE': {
          const p = { x: e.num(10), y: e.num(20) }, q = { x: e.num(11), y: e.num(21) };
          local = mkPath([p, q], false, hypot(q.x - p.x, q.y - p.y));
          break;
        }
        case 'CIRCLE': {
          const r = e.num(40);
          const pts = arcPts(e.num(10), e.num(20), r, 0, 2 * PI); pts.pop();
          local = mkPath(pts, true, 2 * PI * r, PI * r * r);
          break;
        }
        case 'ARC': {
          const r = e.num(40);
          const a0 = e.num(50) * PI / 180, a1 = e.num(51) * PI / 180;
          let sweep = a1 - a0;
          while (sweep <= 0) sweep += 2 * PI;
          while (sweep > 2 * PI) sweep -= 2 * PI;
          local = mkPath(arcPts(e.num(10), e.num(20), r, a0, sweep), false, sweep * r);
          break;
        }
        case 'LWPOLYLINE': {
          const vs = [], bs = [];
          let x = null;
          for (const [c, v] of e.codes) {
            if (c === 10) x = toNum(v);
            else if (c === 20) { const y = toNum(v); if (x !== null && y !== null) { vs.push({ x, y }); bs.push(0); } x = null; }
            else if (c === 42) { if (bs.length) { const b = toNum(v); bs[bs.length - 1] = b === null ? 0 : b; } }
          }
          local = poly(vs, bs, (e.int(70) & 1) === 1);
          break;
        }
        case 'POLYLINE': {
          const flags = e.int(70);
          const vs = [], bs = [];
          while (i < ents.length && ents[i].type !== 'SEQEND') {
            const v = ents[i];
            if (v.type === 'VERTEX') { vs.push({ x: v.num(10), y: v.num(20) }); bs.push(v.num(42)); }
            i++;
          }
          if (i < ents.length) i++;
          if ((flags & (16 | 64)) !== 0) { inc(st.unsupported, 'POLYLINE-3D'); local = null; } else local = poly(vs, bs, (flags & 1) === 1);
          break;
        }
        case 'ELLIPSE': {
          const cx = e.num(10), cy = e.num(20), mx = e.num(11), my = e.num(21);
          const ratio = e.num(40, 1);
          const t0 = e.num(41, 0); let t1 = e.num(42, 2 * PI);
          while (t1 <= t0) t1 += 2 * PI;
          const full = abs((t1 - t0) - 2 * PI) < 1e-6;
          const n = max(16, ceil((t1 - t0) / (PI / 180)));
          const ax = hypot(mx, my), ang = atan2(my, mx);
          const pts = [];
          for (let k = 0; k <= n; k++) {
            const u = t0 + (t1 - t0) * k / n;
            const lx = ax * cos(u), ly = ax * ratio * sin(u);
            pts.push({ x: cx + lx * cos(ang) - ly * sin(ang), y: cy + lx * sin(ang) + ly * cos(ang) });
          }
          const p = full ? pts.slice(0, -1) : pts;
          local = mkPath(p, full, polyLength(p, full), full ? PI * ax * ax * ratio : null);
          break;
        }
        case 'SPLINE': {
          st.approximated++;
          const fit = [], ctl = [];
          let x = null, fx = null;
          for (const [c, v] of e.codes) {
            if (c === 10) x = toNum(v);
            else if (c === 20) { const y = toNum(v); if (x !== null && y !== null) ctl.push({ x, y }); x = null; }
            else if (c === 11) fx = toNum(v);
            else if (c === 21) { const y = toNum(v); if (fx !== null && y !== null) fit.push({ x: fx, y }); fx = null; }
          }
          const pts = fit.length ? fit : ctl;
          const closedS = (e.int(70) & 1) === 1;
          local = pts.length < 2 ? null : mkPath(pts, closedS, polyLength(pts, closedS));
          break;
        }
        case 'INSERT': {
          const nm = e.str(2);
          const b = nm === null ? undefined : blocks.get(nm.trim());
          if (!b || depth >= 8) { inc(st.unsupported, 'INSERT'); break; }
          const sx = e.num(41, 1), sy = e.num(42, 1);
          const cols = max(1, e.int(70, 1)), rows = max(1, e.int(71, 1));
          const cs = e.num(44), rs = e.num(45);
          for (let ci = 0; ci < cols; ci++) for (let ri = 0; ri < rows; ri++) {
            const inner = Tf.move(-b.bx, -b.by).then(Tf.scale(sx, sy)).then(Tf.move(ci * cs, ri * rs))
              .then(Tf.rotate(e.num(50))).then(Tf.move(e.num(10), e.num(20))).then(t);
            emit(b.ents, inner, blocks, depth + 1, out, st);
          }
          break;
        }
        case 'VERTEX': case 'SEQEND': break;
        default:
          if (IGNORED.has(e.type)) inc(st.ignored, e.type); else inc(st.unsupported, e.type);
      }
      if (local) out.push(transformed(local, t));
    }
  }

  function chain(open) {
    if (!open.length) return [];
    const tol = JOIN_TOLERANCE;
    const key = (p) => `${Math.round(p.x / tol)},${Math.round(p.y / tol)}`;
    const grid = new Map();
    const put = (k, v) => { if (!grid.has(k)) grid.set(k, []); grid.get(k).push(v); };
    open.forEach((p, k) => { put(key(p.pts[0]), [k, true]); put(key(p.pts[p.pts.length - 1]), [k, false]); });
    const used = new Array(open.length).fill(false);
    const near = (a, b) => hypot(a.x - b.x, a.y - b.y) <= tol;
    const find = (p) => {
      const kx = Math.round(p.x / tol), ky = Math.round(p.y / tol);
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        for (const [idx, start] of grid.get(`${kx + dx},${ky + dy}`) || []) {
          if (used[idx]) continue;
          const e = start ? open[idx].pts[0] : open[idx].pts[open[idx].pts.length - 1];
          if (near(e, p)) return [idx, start];
        }
      }
      return null;
    };
    const out = [];
    for (let s = 0; s < open.length; s++) {
      if (used[s]) continue;
      used[s] = true;
      let pts = open[s].pts.slice();
      let len = open[s].length;
      let closed = false;
      for (;;) {
        if (pts.length > 2 && near(pts[pts.length - 1], pts[0])) { closed = true; break; }
        const f = find(pts[pts.length - 1]);
        if (!f) break;
        const [idx, start] = f;
        used[idx] = true;
        const seg = start ? open[idx].pts : open[idx].pts.slice().reverse();
        for (let k = 1; k < seg.length; k++) pts.push(seg[k]);
        len += open[idx].length;
      }
      if (!closed) for (;;) {
        const f = find(pts[0]);
        if (!f) break;
        const [idx, start] = f;
        used[idx] = true;
        const seg = start ? open[idx].pts.slice().reverse() : open[idx].pts;
        pts = seg.slice(0, -1).concat(pts); // Kotlin: seg[n-2]..seg[0] sırayla başa eklenir
        len += open[idx].length;
        if (pts.length > 2 && near(pts[pts.length - 1], pts[0])) { closed = true; break; }
      }
      if (closed && pts.length > 1 && near(pts[pts.length - 1], pts[0])) pts = pts.slice(0, -1);
      out.push({ pts, closed, length: len, area: closed ? polyArea(pts) : 0 });
    }
    return out;
  }

  /** DXF metni -> kesim özeti (mm). Kotlin DxfReader.read ile aynı sonuç alanları. */
  function readDxf(text, ignoreLayers = []) {
    const secs = sections(pairs(text));
    const header = (secs.get('HEADER') || [])[0];
    let insunits = 0;
    if (header) {
      const i = header.codes.findIndex((c) => c[0] === 9 && c[1].trim() === '$INSUNITS');
      if (i >= 0 && header.codes[i + 1]) { const v = toInt(header.codes[i + 1][1]); if (v !== null) insunits = v; }
    }
    const UNITS = { 1: 25.4, 2: 304.8, 4: 1, 5: 10, 6: 1000, 3: 1609344, 8: 0.0000254, 9: 0.0254, 10: 914.4 };
    const unitMm = UNITS[insunits] || 1;
    const unitKnown = insunits in UNITS;

    const blocks = new Map();
    let cur = null;
    for (const e of secs.get('BLOCKS') || []) {
      if (e.type === 'BLOCK') {
        cur = { bx: e.num(10), by: e.num(20), ents: [] };
        const n = e.str(2);
        if (n !== null && n.trim()) blocks.set(n.trim(), cur);
      } else if (e.type === 'ENDBLK') cur = null;
      else if (cur) cur.ents.push(e);
    }

    const st = { skip: new Set(ignoreLayers.map((s) => String(s).toUpperCase())), ignored: new Map(), unsupported: new Map(), layers: new Map(), approximated: 0 };
    const paths = [];
    emit(secs.get('ENTITIES') || [], Tf.scale(unitMm, unitMm), blocks, 0, paths, st);

    const contours = [];
    const open = [];
    for (const p of paths) { if (p.closed) contours.push(toContour(p)); else open.push(p); }
    for (const c of chain(open)) contours.push(c);

    // İç içelik: çift derinlik parça, tek derinlik delik.
    const closed = contours.filter((c) => c.closed && c.pts.length >= 3);
    const boxes = closed.map((c) => box(c.pts));
    let parts = 0, net = 0;
    closed.forEach((c, i) => {
      const probe = c.pts[0];
      let depth = 0;
      closed.forEach((o, j) => {
        if (i === j || o.area <= c.area) return;
        const b = boxes[j];
        if (probe.x < b[0] || probe.x > b[2] || probe.y < b[1] || probe.y > b[3]) return;
        if (inside(probe, o.pts)) depth++;
      });
      if (depth % 2 === 0) { parts++; net += c.area; } else net -= c.area;
    });

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const c of contours) for (const p of c.pts) { minX = min(minX, p.x); minY = min(minY, p.y); maxX = max(maxX, p.x); maxY = max(maxY, p.y); }
    const obj = (m) => Object.fromEntries(m);
    return {
      cutLength: contours.reduce((s, c) => s + c.length, 0), pierces: contours.length, parts, netArea: max(0, net),
      minX, minY, maxX, maxY,
      width: contours.length ? maxX - minX : 0, height: contours.length ? maxY - minY : 0,
      openContours: contours.filter((c) => !c.closed).length,
      ignored: obj(st.ignored), unsupported: obj(st.unsupported), approximated: st.approximated,
      unitMm, unitKnown, contours, layers: obj(st.layers),
    };
  }

  // ================= ShapeDxf (plaka, disk/pul, flanş) =================
  const MIN_WEB = 0.1;           // delik ve kenar arasında en az et (mm)
  const LAYER = 'CUT';
  const fail = (error) => { const e = new Error(error); e.shapeError = error; throw e; };
  const need = (ok, error) => { if (!ok) fail(error); };
  const positive = (...v) => need(v.every((x) => Number.isFinite(x) && x > 0), 'SIZE');
  const optional = (...v) => need(v.every((x) => Number.isFinite(x) && x >= 0), 'SIZE');
  function apart(holes) {
    for (let i = 0; i < holes.length; i++) for (let j = i + 1; j < holes.length; j++) {
      const a = holes[i], b = holes[j];
      need(hypot(a.x - b.x, a.y - b.y) - (a.diameter + b.diameter) / 2 >= MIN_WEB, 'HOLES_OVERLAP');
    }
  }
  function fmt(v) {
    const n = Math.round(v * 1e6);
    if (n === 0) return '0.0';
    const a = abs(n);
    const whole = Math.floor(a / 1e6);
    let frac = String(a % 1e6).padStart(6, '0').replace(/0+$/, '');
    if (!frac) frac = '0';
    return (n < 0 ? '-' : '') + whole + '.' + frac;
  }
  function document_(outlines, holes) {
    let out = '';
    const pair = (code, value) => { out += code + '\r\n' + value + '\r\n'; };
    const num = (code, v) => pair(code, fmt(v));
    const point = (x, y) => { num(10, x); num(20, y); num(30, 0); };
    pair(0, 'SECTION'); pair(2, 'HEADER'); pair(9, '$ACADVER'); pair(1, 'AC1009'); pair(9, '$INSUNITS'); pair(70, '4'); pair(0, 'ENDSEC');
    pair(0, 'SECTION'); pair(2, 'ENTITIES');
    for (const o of outlines) {
      pair(0, 'POLYLINE'); pair(8, LAYER); pair(66, '1'); point(0, 0); pair(70, '1');
      for (const v of o) { pair(0, 'VERTEX'); pair(8, LAYER); point(v.x, v.y); if (v.bulge) num(42, v.bulge); }
      pair(0, 'SEQEND'); pair(8, LAYER);
    }
    for (const h of holes) { pair(0, 'CIRCLE'); pair(8, LAYER); point(h.x, h.y); num(40, h.diameter / 2); }
    pair(0, 'ENDSEC'); pair(0, 'EOF');
    return out;
  }
  const V = (x, y, bulge = 0) => ({ x, y, bulge });

  function plate(s) {
    const { width: w, height: h, cornerRadius: r = 0, cornerHole = 0, holeInset = 0, centreHole = 0 } = s;
    positive(w, h);
    optional(r, cornerHole, holeInset, centreHole);
    need(r < min(w, h) / 2, 'RADIUS');
    const holes = [];
    if (cornerHole > 0) {
      positive(holeInset);
      const e = holeInset, d = cornerHole;
      holes.push({ x: e, y: e, diameter: d }, { x: w - e, y: e, diameter: d }, { x: w - e, y: h - e, diameter: d }, { x: e, y: h - e, diameter: d });
    }
    if (centreHole > 0) holes.push({ x: w / 2, y: h / 2, diameter: centreHole });
    const dist = (x, y) => {
      const qx = abs(x - w / 2) - (w / 2 - r), qy = abs(y - h / 2) - (h / 2 - r);
      return hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r;
    };
    for (const hole of holes) need(-dist(hole.x, hole.y) - hole.diameter / 2 >= MIN_WEB, 'HOLE_EDGE');
    apart(holes);
    const b = tan(PI / 8);
    const v = r === 0 ? [V(0, 0), V(w, 0), V(w, h), V(0, h)]
      : [V(r, 0), V(w - r, 0, b), V(w, r), V(w, h - r, b), V(w - r, h), V(r, h, b), V(0, h - r), V(0, r, b)];
    return document_([v], holes);
  }
  function disc(s) {
    const { outer, inner = 0 } = s;
    positive(outer); optional(inner);
    need(inner === 0 || outer / 2 - inner / 2 >= MIN_WEB, 'INNER');
    const c = outer / 2;
    const holes = [{ x: c, y: c, diameter: outer }];
    if (inner > 0) holes.push({ x: c, y: c, diameter: inner });
    return document_([], holes);
  }
  function flange(s) {
    const { outer, inner = 0, boltCircle, holeCount, holeDiameter } = s;
    positive(outer, boltCircle, holeDiameter); optional(inner);
    need(Number.isInteger(holeCount) && holeCount >= 1, 'SIZE');
    need(inner === 0 || outer / 2 - inner / 2 >= MIN_WEB, 'INNER');
    const rb = boltCircle / 2, rh = holeDiameter / 2;
    need(outer / 2 - (rb + rh) >= MIN_WEB && (rb - rh) - inner / 2 >= MIN_WEB, 'BOLT_CIRCLE');
    if (holeCount >= 2) need(2 * rb * sin(PI / holeCount) - holeDiameter >= MIN_WEB, 'HOLES_OVERLAP');
    const c = outer / 2;
    const holes = [{ x: c, y: c, diameter: outer }];
    if (inner > 0) holes.push({ x: c, y: c, diameter: inner });
    const a0 = PI / 2 + PI / holeCount;
    for (let k = 0; k < holeCount; k++) { const a = a0 + 2 * PI * k / holeCount; holes.push({ x: c + rb * cos(a), y: c + rb * sin(a), diameter: holeDiameter }); }
    return document_([], holes);
  }
  /** {kind: 'plate'|'disc'|'flange', ...mm} -> {dxf} ya da {error: 'SIZE'|'RADIUS'|'HOLE_EDGE'|'HOLES_OVERLAP'|'INNER'|'BOLT_CIRCLE'}. */
  function buildShape(spec) {
    try {
      const f = { plate, disc, flange }[spec.kind];
      if (!f) return { error: 'SIZE' };
      return { dxf: f(spec) };
    } catch (e) {
      if (e && e.shapeError) return { error: e.shapeError };
      throw e;
    }
  }

  // ================= Maliyet =================
  const DENSITY = { steel: 7.85, stainless: 7.93, aluminium: 2.70, brass: 8.50, copper: 8.96, titanium: 4.51 };
  /**
   * r: readDxf sonucu. in: {thickness mm, density g/cm³, speed mm/dk, pierce sn, rate saat başı, price kg başı, minCharge, qty}.
   * Kesim maliyeti = dakika/60 × saatlik ücret; malzeme = dış kutu (en × boy × kalınlık) ağırlığı × kg fiyatı;
   * toplam = adet × (kesim + malzeme), en az asgari ücret; parça başı = toplam / adet.
   */
  function estimate(r, i) {
    const minutes = r.cutLength / i.speed + r.pierces * i.pierce / 60;
    const weight = r.netArea * i.thickness * i.density / 1e6;
    const boxWeight = r.width * r.height * i.thickness * i.density / 1e6;
    const cutCost = minutes / 60 * i.rate;
    const materialCost = boxWeight * i.price;
    const raw = i.qty * (cutCost + materialCost);
    const minApplied = raw < i.minCharge;
    const total = minApplied ? i.minCharge : raw;
    return { minutes, weight, boxWeight, cutCost, materialCost, total, perPiece: total / i.qty, minApplied };
  }

  const core = { readDxf, buildShape, estimate, DENSITY };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ================= Sayfa =================
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  const NS = 'http://www.w3.org/2000/svg';
  const MAX_FILE = 8 * 1024 * 1024;
  const FIELDS = ['pw', 'ph', 'pr', 'phd', 'pin', 'do', 'di', 'fo', 'fi', 'fb', 'fn', 'fh', 'thk', 'speed', 'pierce', 'rate', 'price', 'minc', 'qty'];

  let src = 'shape';        // 'shape' | 'dxf'
  let dxfText = null, dxfName = '';
  let skipLayers = new Set();

  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const dec = (v, d) => { const s = v.toFixed(d); return C.decimalComma ? s.replace('.', ',') : s; };
  const nf = (v) => (v >= 1000 ? dec(v, 0) : v >= 100 ? dec(v, 1) : dec(v, 2));
  const money = (v) => dec(v, 2);

  // malzeme
  const matEl = $('mat');
  for (const m of C.materials) { const o = document.createElement('option'); o.value = m.id; o.textContent = `${m.name} (${dec(DENSITY[m.id], 2)} g/cm³)`; matEl.appendChild(o); }

  function setSrc(s) {
    src = s;
    for (const b of $('src').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.src === s ? 'true' : 'false');
    $('panel-dxf').hidden = s !== 'dxf';
    $('panel-shape').hidden = s !== 'shape';
    run();
  }
  $('src').addEventListener('click', (e) => { const b = e.target.closest('button[data-src]'); if (b) setSrc(b.dataset.src); });
  function setShape(k) {
    for (const g of document.querySelectorAll('[data-shape]')) g.hidden = g.dataset.shape !== k;
    $('shape').value = k;
  }
  $('shape').addEventListener('change', () => { setShape($('shape').value); run(); });
  for (const id of [...FIELDS, 'mat']) $(id).addEventListener('input', run);
  $('mat').addEventListener('change', run);

  $('file').addEventListener('change', async () => {
    const f = $('file').files[0];
    if (!f) return;
    if (f.size > MAX_FILE) { dxfText = null; $('fname').textContent = ''; return run(T.tooBig); }
    try { dxfText = await f.text(); } catch (err) { dxfText = null; return run(T.readFail); }
    dxfName = f.name; skipLayers = new Set();
    $('fname').textContent = f.name;
    run();
  });

  function shapeSpec() {
    const v = (id) => { const s = String($(id).value).trim(); return s === '' ? 0 : parse(s); };
    switch ($('shape').value) {
      case 'disc': return { kind: 'disc', outer: v('do'), inner: v('di') };
      case 'flange': return { kind: 'flange', outer: v('fo'), inner: v('fi'), boltCircle: v('fb'), holeCount: v('fn'), holeDiameter: v('fh') };
      default: return { kind: 'plate', width: v('pw'), height: v('ph'), cornerRadius: v('pr'), cornerHole: v('phd'), holeInset: v('pin') };
    }
  }

  function draw(r) {
    const box_ = $('preview'); box_.textContent = '';
    if (!r || !r.contours.length) return;
    const W = 420, H = 260, pad = 14;
    const w = r.width || 1, h = r.height || 1;
    const s = min((W - 2 * pad) / w, (H - 2 * pad) / h);
    const ox = (W - w * s) / 2 - r.minX * s, oy = (H - h * s) / 2 + r.maxY * s;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', T.previewAlt);
    let step = 1;
    const total = r.contours.reduce((n, c) => n + c.pts.length, 0);
    if (total > 60000) step = ceil(total / 60000);
    let dClosed = '', dOpen = '';
    for (const c of r.contours) {
      let d = '';
      const last = c.pts.length - 1;
      c.pts.forEach((p, i) => {
        if (step > 1 && i % step && i !== last) return;
        d += `${d ? 'L' : 'M'}${(ox + p.x * s).toFixed(1)} ${(oy - p.y * s).toFixed(1)}`;
      });
      if (c.closed) dClosed += d + 'Z'; else dOpen += d;
    }
    const mk = (d, stroke, extra) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', stroke); p.setAttribute('stroke-width', '1.6');
      p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('vector-effect', 'non-scaling-stroke');
      if (extra) p.setAttribute('stroke-dasharray', extra);
      return p;
    };
    if (dClosed) svg.appendChild(mk(dClosed, 'currentColor'));
    if (dOpen) svg.appendChild(mk(dOpen, '#d9534f', '5 3'));
    box_.appendChild(svg);
  }

  function layerBoxes(r) {
    const el = $('layers'); el.textContent = '';
    const names = Object.keys(r.layers);
    el.hidden = names.length < 2;
    if (names.length < 2) return;
    const h = document.createElement('p'); h.className = 'fine'; h.textContent = T.layers; el.appendChild(h);
    for (const n of names) {
      const l = document.createElement('label'); l.className = 'chk';
      const c = document.createElement('input'); c.type = 'checkbox'; c.checked = !skipLayers.has(n.toUpperCase());
      c.addEventListener('change', () => { if (c.checked) skipLayers.delete(n.toUpperCase()); else skipLayers.add(n.toUpperCase()); run(); });
      l.append(c, ` ${n} (${r.layers[n]})`);
      el.appendChild(l);
    }
  }

  function run(notice) {
    const dash = ['r-len', 'r-pierce', 'r-parts', 'r-size', 'r-area', 'r-time', 'r-weight', 'r-cut', 'r-mat', 'r-total', 'r-each'];
    const warns = [];
    const clear = (msg) => {
      for (const id of dash) $(id).textContent = '–';
      $('preview').textContent = '';
      $('status').textContent = msg || ''; $('warn').hidden = true; $('layers').hidden = true;
    };
    $('status').textContent = '';
    let r = null;
    if (src === 'dxf') {
      if (notice) return clear(notice);
      if (!dxfText) return clear(T.needFile);
      try { r = readDxf(dxfText, [...skipLayers]); } catch (err) { console.warn(err); return clear(T.readFail); }
      layerBoxes(r);
    } else {
      $('layers').hidden = true;
      const b = buildShape(shapeSpec());
      if (b.error) return clear(T['err_' + b.error] || T.err_SIZE);
      r = readDxf(b.dxf);
    }
    if (!r.contours.length || !(r.cutLength > 0)) return clear(T.empty);

    const thickness = parse($('thk').value), speed = parse($('speed').value), pierce = parse($('pierce').value);
    const rate = parse($('rate').value), price = parse($('price').value), minc = parse($('minc').value), qty = parse($('qty').value);
    const dens = DENSITY[matEl.value];
    const bad = { thk: !(thickness > 0), speed: !(speed > 0), pierce: !(pierce >= 0), rate: !(rate >= 0), price: !(price >= 0), minc: !(minc >= 0), qty: !(qty >= 1 && Number.isInteger(qty)) };
    for (const k of Object.keys(bad)) $(k).setAttribute('aria-invalid', String(bad[k]));

    $('r-len').textContent = `${nf(r.cutLength)} mm`;
    $('r-pierce').textContent = String(r.pierces);
    $('r-parts').textContent = String(r.parts);
    $('r-size').textContent = `${nf(r.width)} × ${nf(r.height)} mm`;
    $('r-area').textContent = `${nf(r.netArea)} mm²`;
    draw(r);

    if (src === 'dxf') {
      if (!r.unitKnown) warns.push(T.warnUnit);
      else if (r.unitMm !== 1) warns.push(fill(T.infoUnit, { f: dec(r.unitMm, 4).replace(/0+$/, '').replace(/[.,]$/, '') }));
    }
    if (r.openContours) warns.push(fill(T.warnOpen, { n: r.openContours }));
    const un = Object.entries(r.unsupported);
    if (un.length) warns.push(fill(T.warnUnsupported, { list: un.map(([k, v]) => `${k} ×${v}`).join(', ') }));
    if (r.approximated) warns.push(fill(T.warnApprox, { n: r.approximated }));
    const ig = Object.entries(r.ignored);
    if (ig.length) warns.push(fill(T.infoIgnored, { list: ig.map(([k, v]) => `${k} ×${v}`).join(', ') }));
    if (r.parts === 0) warns.push(T.warnNoParts);

    if (Object.values(bad).some(Boolean)) {
      for (const id of ['r-time', 'r-weight', 'r-cut', 'r-mat', 'r-total', 'r-each']) $(id).textContent = '–';
      $('status').textContent = T.needInput;
    } else {
      const e = estimate(r, { thickness, density: dens, speed, pierce, rate, price, minCharge: minc, qty });
      $('r-time').textContent = e.minutes < 60 ? `${dec(e.minutes, 2)} min` : `${dec(e.minutes / 60, 2)} h`;
      $('r-weight').textContent = `${dec(e.weight, 3)} kg`;
      $('r-cut').textContent = money(e.cutCost);
      $('r-mat').textContent = money(e.materialCost);
      $('r-total').textContent = money(e.total);
      $('r-each').textContent = money(e.perPiece);
      $('status').textContent = e.minApplied ? T.minApplied : fill(T.formula, { qty, each: money(e.cutCost + e.materialCost), total: money(e.total), box: dec(e.boxWeight, 3) });
    }
    const w = $('warn');
    w.hidden = !warns.length;
    w.textContent = '';
    for (const t of warns) { const p = document.createElement('p'); p.textContent = t; w.appendChild(p); }
    saveHash();
  }

  // paylaşım (yalnız şekil ve ayarlar; DXF dosyası paylaşılmaz)
  function saveHash() {
    if (src !== 'shape') { try { history.replaceState(null, '', location.pathname); } catch (err) { /* dosyadan açıldı */ } return; }
    const q = ['k=' + $('shape').value, 'm=' + $('mat').value, ...FIELDS.map((id) => `${id}=${encodeURIComponent($(id).value)}`)];
    try { history.replaceState(null, '', '#' + q.join('&')); } catch (err) { /* dosyadan açıldı */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) { const i = kv.indexOf('='); if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
    if (!['plate', 'disc', 'flange'].includes(q.k) || !(q.m in DENSITY)) return false;
    setShape(q.k); matEl.value = q.m;
    for (const id of FIELDS) if (id in q && q[id].length < 20) $(id).value = q[id];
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

  // açılış: örnek değerler (hepsi örnektir, kendi makinenize göre değiştirin)
  const ex = C.example;
  for (const id of FIELDS) $(id).value = String(ex[id]).replace('.', C.decimalComma ? ',' : '.');
  matEl.value = ex.mat;
  setShape(ex.shape);
  if (!loadHash()) setShape(ex.shape);
  setSrc('shape');
})();
