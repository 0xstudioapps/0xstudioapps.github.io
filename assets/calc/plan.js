// 0X Cut'tan paylaşılan planı gösterir. Plan bağlantının "#" sonrasındadır (CutPlan: data/PlanLink.kt); tarayıcı o kısmı
// sunucuya göndermez. Bağlantıyı herkes yazabilir: içindeki her sayı denetlenir, her yazı kaçışlanır.
(function (root) {
  'use strict';
  const MAX_BYTES = 400000;
  const SHAPES = 4;

  // ---- açma ----------------------------------------------------------------------------------
  function bytes(b64) {
    const bin = atob(b64.replace(/-/g, '+').replace(/_/g, '/'));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  /** Ham deflate (RFC 1951). Tarayıcınınki (DecompressionStream) eski iPhone'larda yok; bu her yerde aynı çalışır. */
  function inflate(src) {
    const out = [];
    let pos = 0;
    let bit = 0;
    let left = 0;
    const need = (n) => {
      while (left < n) {
        if (pos >= src.length) throw new Error('eksik');
        bit |= src[pos++] << left;
        left += 8;
      }
      const v = bit & ((1 << n) - 1);
      bit >>>= n;
      left -= n;
      return v;
    };
    const table = (lengths) => {
      const count = new Array(16).fill(0);
      for (const l of lengths) count[l]++;
      count[0] = 0;
      const at = [0, 0];
      for (let i = 1; i < 15; i++) at[i + 1] = at[i] + count[i];
      const symbols = [];
      lengths.forEach((l, s) => { if (l) symbols[at[l]++] = s; });
      return { count, symbols };
    };
    const decode = (t) => {
      let code = 0;
      let first = 0;
      let index = 0;
      for (let l = 1; l < 16; l++) {
        code |= need(1);
        const c = t.count[l];
        if (code - c < first) return t.symbols[index + (code - first)];
        index += c;
        first = (first + c) << 1;
        code <<= 1;
      }
      throw new Error('bozuk');
    };
    const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
    const LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
    const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
    const DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
    let last = 0;
    while (!last) {
      last = need(1);
      const type = need(2);
      if (type === 3) throw new Error('bozuk');
      if (type === 0) {
        bit = 0;
        left = 0;
        const n = src[pos] | (src[pos + 1] << 8);
        pos += 4;
        if (!(pos + n <= src.length) || out.length + n > MAX_BYTES) throw new Error('eksik');
        for (let i = 0; i < n; i++) out.push(src[pos++]);
        continue;
      }
      let lit;
      let dist;
      if (type === 1) {
        const l = [];
        for (let i = 0; i < 288; i++) l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
        lit = table(l);
        dist = table(new Array(30).fill(5));
      } else {
        const nl = need(5) + 257;
        const nd = need(5) + 1;
        const nc = need(4) + 4;
        const order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        const cl = new Array(19).fill(0);
        for (let i = 0; i < nc; i++) cl[order[i]] = need(3);
        const ct = table(cl);
        const l = [];
        while (l.length < nl + nd) {
          const s = decode(ct);
          if (s < 16) l.push(s);
          else {
            const v = s === 16 ? l[l.length - 1] : 0;
            if (v === undefined) throw new Error('bozuk');
            for (let n = s === 16 ? 3 + need(2) : s === 17 ? 3 + need(3) : 11 + need(7); n > 0; n--) l.push(v);
          }
        }
        lit = table(l.slice(0, nl));
        dist = table(l.slice(nl, nl + nd));
      }
      for (;;) {
        const s = decode(lit);
        if (s === 256) break;
        if (s < 256) out.push(s);
        else {
          const n = LB[s - 257] + need(LX[s - 257]);
          const ds = decode(dist);
          const d = DB[ds] + need(DX[ds]);
          if (!(d <= out.length)) throw new Error('bozuk');
          for (let i = 0; i < n; i++) out.push(out[out.length - d]);
        }
        if (out.length > MAX_BYTES) throw new Error('büyük');
      }
    }
    return new Uint8Array(out);
  }

  // ---- denetim: bozuk ya da uydurma bağlantı null döner, yarım plan gösterilmez ----------------
  const str = (s) => (typeof s === 'string' ? s.slice(0, 80) : '');
  function size(v, min) {
    if (typeof v !== 'number' || !(v >= (min || 0)) || v > 1e7) throw new Error('ölçü');
    return v;
  }
  function whole(v, max) {
    if (!Number.isInteger(v) || v < 0 || v > max) throw new Error('sayı');
    return v;
  }
  function chunk(list, n, max) {
    if (!Array.isArray(list) || list.length % n || list.length / n > max) throw new Error('liste');
    const out = [];
    for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
    return out;
  }
  const many = (list, max) => chunk(list, 1, max).map((x) => x[0]);
  function parse(o) {
    if (!o || o.v !== 1 || (o.k !== 's' && o.k !== 'b')) throw new Error('sürüm');
    const bars = o.k === 'b';
    const plan = {
      bars, name: str(o.n), unit: ['mm', 'cm', 'in', 'inf'].includes(o.u) ? o.u : 'mm',
      kerf: size(o.f), trim: size(o.t), band: size(o.b), banding: bars ? 0 : size(o.e), cuts: whole(o.c, 1e6),
    };
    plan.stocks = many(o.S, 200).map((s) => ({ name: str(s[0]), length: size(s[1], 0.01), width: bars ? 0 : size(s[2], 0.01), grain: s[3] === 1 }));
    plan.parts = many(o.P, 2000).map((p, i) => {
      const f = whole(p[4], 32 * SHAPES - 1);
      return {
        no: i + 1, label: str(p[0]), length: size(p[1], 0.01), width: size(p[2]), qty: whole(p[3], 99999),
        edges: [f & 1, f & 2, f & 4, f & 8].map(Boolean), grain: !!(f & 16), shape: f >> 5, material: str(p[5]),
      };
    });
    const part = (i) => plan.parts[whole(i, plan.parts.length - 1)];
    plan.groups = many(o.G, 1000).map((g) => {
      const stock = plan.stocks[whole(g[0], plan.stocks.length - 1)];
      const out = { stock, count: whole(g[1], 99999) };
      if (bars) {
        out.pieces = chunk(g[2], 3, 5000).map((p) => ({ part: part(p[0]), start: size(p[1]), length: size(p[2], 0.01) }));
        out.leftover = size(g[3]);
        out.keep = g[4] === 1;
      } else {
        out.pieces = chunk(g[2], 6, 5000).map((p) => ({ part: part(p[0]), x: size(p[1]), y: size(p[2]), length: size(p[3], 0.01), width: size(p[4], 0.01), rotated: p[5] === 1, count: 1, outlines: [] }));
        out.offcuts = chunk(g[3], 4, 5000).map((c) => ({ x: size(c[0]), y: size(c[1]), length: size(c[2]), width: size(c[3]) }));
        for (const s of many(g[4], 5000)) {
          const p = out.pieces[whole(s[0], out.pieces.length - 1)];
          p.count = whole(s[1], 99);
          p.outlines = many(s[2], 99).map((t) => chunk(t, 2, 99).map((c) => [size(c[0]), size(c[1])]));
        }
      }
      return out;
    });
    plan.unplaced = many(o.U, 2000).map((u) => ({ label: str(u[0]), count: whole(u[1], 1e6), reason: whole(u[2], 2) }));
    if (!plan.groups.length) throw new Error('boş');
    return plan;
  }
  function open(hash) {
    const h = hash.replace(/^#/, '').replace(/[^\w-]/g, '');
    // 0X Cut 1.0.46'nın bağlantısı '-' ya da '_' ile bitebiliyordu; mesaj uygulaması o harfi bağlantının dışında bırakmış olabilir.
    for (const end of h.length % 4 === 3 ? ['', '-', '_'] : ['']) {
      try {
        return parse(JSON.parse(new TextDecoder().decode(inflate(bytes(h + end)))));
      } catch (err) {
        /* sıradaki */
      }
    }
    return null;
  }

  // ---- ölçü yazımı: uygulamadaki LengthUnit.format ile aynı -----------------------------------
  function decimal(v, digits, down) {
    const k = 10 ** digits;
    const n = down ? Math.floor(v * k + 1e-6) : Math.round(v * k);
    return String(n / k);
  }
  function fraction(v, down) {
    const in32 = v * 32;
    const exact = Math.abs(in32 - Math.round(in32)) < 0.01;
    const den = exact ? 32 : 16;
    const n = exact ? Math.round(in32) : down ? Math.floor(v * 16 + 1e-6) : Math.round(v * 16);
    let a = n % den;
    let b = den;
    while (a && a % 2 === 0) { a /= 2; b /= 2; }
    const w = Math.floor(n / den);
    return a ? (w ? w + ' ' : '') + a + '/' + b : String(w);
  }
  function format(unit, mm, down) {
    if (unit === 'mm') return decimal(mm, down ? 0 : 1, down);
    if (unit === 'cm') return decimal(mm / 10, down ? 1 : 2, down);
    return unit === 'in' ? decimal(mm / 25.4, 3, down) : fraction(mm / 25.4, down);
  }
  function kerf(unit, mm) {
    if (unit !== 'inf') return format(unit, mm);
    const near = (Math.round((mm / 25.4) * 32) / 32) * 25.4;
    return Math.abs(mm - near) < 0.05 ? format(unit, near) : format('in', mm);
  }

  const core = { open, inflate, parse, format, kerf };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = core;
    return;
  }

  // ---- sayfa ---------------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const FILLS = ['#E8C39E', '#B5D6A7', '#A9C8E8', '#E8A9A9', '#D4B5E8', '#F2D58A', '#9FD8CF', '#E8B98F', '#C9C9A3', '#B9C4D8'];
  const TEXTS = root.PLAN_TEXTS;
  const wanted = (navigator.languages || [navigator.language || 'en']).map((l) => l.toLowerCase());
  const lang = wanted.map((l) => (l.startsWith('zh') ? 'zh-tw' : l.split('-')[0])).find((l) => TEXTS[l]) || 'en';
  const T = TEXTS[lang];
  const rtl = lang === 'ar' || lang === 'fa';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  /** Android metni: "%1$s", "%2$d". Çoğulsa sayıya uyan biçim. */
  const t = (key, ...args) => {
    let s = T[key];
    if (typeof s === 'object') s = s[new Intl.PluralRules(lang).select(args[0])] || s.other;
    return s.replace(/%(?:(\d)\$)?[sd]/g, (_, i) => args[(i || 1) - 1]).replace(/%%/g, '%');
  };
  const ltr = (s) => '\u2066' + s + '\u2069';
  const pct = (v) => new Intl.NumberFormat(lang, { style: 'percent', numberingSystem: 'latn' }).format(v);

  const plan = open(location.hash);
  // Aynı sekmede başka bir plan açılırsa (mesajdan ikinci bağlantı) sayfa eskisinde kalmasın.
  addEventListener('hashchange', () => location.reload());
  $('promo').textContent = t('pdf_promo_title');
  $('own').textContent = t('own');
  $('own').href = (plan && plan.bars ? T.barsPath : T.cutPath);
  $('shop').textContent = T.shop;
  $('shop').href = T.shopPath;
  if (!plan) {
    $('title').textContent = t('broken');
    $('actions').hidden = true;
    return;
  }
  const u = plan.unit;
  const sym = T.units[u === 'inf' ? 'in' : u];
  const f = (mm, down) => format(u, mm, down);
  const dims = (a, b, down) => ltr(f(a, down) + ' × ' + f(b, down));
  const partDims = (p) => (plan.bars ? ltr(f(p.length)) : p.shape === 3 ? ltr('Ø ' + f(p.length)) : dims(p.length, p.width));
  const multi = new Set(plan.parts.map((p) => p.material.toLowerCase())).size > 1;
  const edgeText = (p) => {
    const names = p.shape === 0 ? ['edge_length_1', 'edge_length_2', 'edge_width_1', 'edge_width_2'] : p.shape === 3 ? ['edge_round'] : ['edge_base', null, 'edge_side_1', 'edge_side_2'];
    return names.filter((n, i) => n && p.edges[i]).map((n) => t(n)).join(p.shape === 0 ? ' ' : ', ');
  };
  const shapeText = (p) => (p.shape ? t(['', 'shape_right_triangle', 'shape_isosceles_triangle', 'shape_circle'][p.shape]) : '');
  const area = (p) => (p.part.shape === 3 ? (Math.PI * Math.min(p.length, p.width) ** 2) / 4 : p.part.shape ? p.outlines.reduce((a, o) => a + Math.abs(o.reduce((s, c, i) => { const n = o[(i + 1) % o.length]; return s + c[0] * n[1] - n[0] * c[1]; }, 0)) / 2, 0) : p.length * p.width);
  const used = (g) => (plan.bars ? g.pieces.reduce((a, p) => a + p.length, 0) / g.stock.length : g.pieces.reduce((a, p) => a + area(p), 0) / (g.stock.length * g.stock.width));

  document.title = t('text_title', plan.name || '0X Cut');
  $('title').textContent = document.title;
  const total = plan.groups.reduce((a, g) => a + g.count, 0);
  const full = plan.groups.reduce((a, g) => a + g.count * g.stock.length * (g.stock.width || 1), 0);
  const all = plan.groups.reduce((a, g) => a + g.count * used(g) * g.stock.length * (g.stock.width || 1), 0) / full;
  const facts = [t(plan.bars ? 'bars_used' : 'sheets_used', total) + ' · ' + t('summary_used', pct(all))];
  for (const s of plan.stocks) {
    const n = plan.groups.filter((g) => g.stock === s).reduce((a, g) => a + g.count, 0);
    facts.push(`${s.name} ${plan.bars ? ltr(f(s.length)) : dims(s.length, s.width)} × ${n}`);
  }
  facts.push(t('cut_count', plan.cuts));
  facts.push(t('kerf_value', ltr(kerf(u, plan.kerf) + ' ' + sym)));
  if (plan.trim > 0) facts.push(t(plan.bars ? 'bar_trim' : 'trim') + ': ' + ltr(f(plan.trim) + ' ' + sym));
  if (plan.banding > 0) facts.push(t('edge_banding_total', ltr(u.startsWith('in') ? decimal(plan.banding / 304.8, 1) + ' ' + T.units.ft : decimal(plan.banding / 1000, 1) + ' ' + T.units.m)));
  if (plan.band > 0) facts.push(t('band_note', ltr(f(plan.band) + ' ' + sym)));
  $('facts').innerHTML = facts.map((x) => `<li>${esc(x)}</li>`).join('');
  const why = ['unplaced_too_large', 'unplaced_no_stock', 'unplaced_no_material'];
  $('warn').innerHTML = plan.unplaced.map((x) => `<p>${esc(t(why[x.reason], x.label, x.count))}</p>`).join('');
  $('warn').hidden = !plan.unplaced.length;

  const head = ['#', t('col_name'), `${t('length')} (${sym})`, !plan.bars && `${t('width')} (${sym})`, t('quantity'), multi && t('col_material'), !plan.bars && plan.parts.some((p) => p.edges.some(Boolean)) && t('edge_banding')];
  const cells = (p) => [p.no, p.label + (shapeText(p) ? ` (${shapeText(p)})` : '') + (p.grain ? ` · ${t('text_grain')}` : ''), ltr(f(p.length)), head[3] && ltr(p.shape === 3 ? 'Ø' : f(p.width)), p.qty, multi && (p.material || t('any_material')), head[6] && edgeText(p)];
  const row = (tag, list) => '<tr>' + list.map((c, i) => (head[i] ? `<${tag}${i && i !== 1 && i < 5 ? ' class="n"' : ''}>${esc(c === false ? '' : c)}</${tag}>` : '')).join('') + '</tr>';
  $('parts-title').textContent = t('parts_list');
  $('parts').innerHTML = '<thead>' + row('th', head) + '</thead><tbody>' + plan.parts.map((p) => row('td', cells(p)).replace('<tr><td>', `<tr><td style="box-shadow:inset 5px 0 0 ${FILLS[(p.no - 1) % FILLS.length]}">`)).join('') + '</tbody>';

  // Yazı kutuya sığana kadar küçülür: telefonda yakınlaştırınca okunur. Çok küçükse yazılmaz, numara listede.
  function textIn(x, y, w, h, options, fs, cls) {
    const tall = h > w * 1.4;
    const along = tall ? h : w;
    const across = tall ? w : h;
    for (const k of [1, 0.8, 0.62, 0.48, 0.36]) {
      const s = fs * k;
      for (const lines of options) {
        if (across < s * (lines.length * 1.2 + 0.25) || lines.some((l) => (l.length + 1) * s * 0.55 > along)) continue;
        const cx = x + w / 2;
        const cy = y + h / 2;
        return lines.map((l, i) => `<text class="${cls}" x="${cx}" y="${cy + (i - (lines.length - 1) / 2) * s * 1.2}" font-size="${s}" text-anchor="middle" dominant-baseline="central"${tall ? ` transform="rotate(-90 ${cx} ${cy})"` : ''}>${esc(l)}</text>`).join('');
      }
    }
    return '';
  }
  function sheet(g, gi, px) {
    const L = g.stock.length;
    const W = g.stock.width;
    const k = px / L;
    const sw = 1 / k;
    const fs = Math.max(10.5, Math.min(14, px / 50)) / k;
    const line = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="band" stroke-width="${3 * sw}"/>`;
    let s = `<svg viewBox="${-sw} ${-sw} ${L + 2 * sw} ${W + 2 * sw}" role="img" direction="ltr"><defs><pattern id="h${gi}" patternUnits="userSpaceOnUse" width="${6 * sw}" height="${6 * sw}" patternTransform="rotate(45)"><rect width="${6 * sw}" height="${6 * sw}" style="fill:var(--board)"/><rect width="${1.6 * sw}" height="${6 * sw}" style="fill:var(--hatch)"/></pattern></defs><rect width="${L}" height="${W}" fill="url(#h${gi})" style="stroke:var(--faint);stroke-width:${sw}"/>`;
    for (const o of g.offcuts) {
      s += `<rect x="${o.x}" y="${o.y}" width="${o.length}" height="${o.width}" style="fill:var(--good-soft);stroke:var(--good);stroke-width:${sw};stroke-dasharray:${4 * sw} ${3 * sw}"/>`;
      s += textIn(o.x, o.y, o.length, o.width, [[f(o.length, true) + ' × ' + f(o.width, true)]], fs * 0.9, 'svg-off');
    }
    for (const p of g.pieces) {
      const style = `style="fill:${FILLS[(p.part.no - 1) % FILLS.length]};stroke:var(--part-line);stroke-width:${sw}"`;
      const box = [p.x, p.y, p.length, p.width];
      const blank = `<rect x="${p.x}" y="${p.y}" width="${p.length}" height="${p.width}"`;
      if (p.part.shape === 0) s += `${blank} ${style}/>`;
      else {
        s += `${blank} style="fill:none;stroke:var(--part-line);stroke-width:${sw};stroke-dasharray:${4 * sw} ${3 * sw}"/>`;
        if (p.part.shape === 3) s += `<ellipse cx="${p.x + p.length / 2}" cy="${p.y + p.width / 2}" rx="${p.length / 2}" ry="${p.width / 2}" ${style}/>`;
        else for (const o of p.outlines) s += `<polygon points="${o.map((c) => c.join(',')).join(' ')}" ${style}/>`;
      }
      if (p.part.shape === 0) {
        const [e1, e2, w1, w2] = p.part.edges;
        const d = 2 * sw;
        const [x1, y1, x2, y2] = [p.x + d, p.y + d, p.x + p.length - d, p.y + p.width - d];
        const side = p.rotated ? { t: w1, b: w2, l: e2, r: e1 } : { t: e1, b: e2, l: w1, r: w2 };
        if (side.t) s += line([x1, y1], [x2, y1]);
        if (side.b) s += line([x1, y2], [x2, y2]);
        if (side.l) s += line([x1, y1], [x1, y2]);
        if (side.r) s += line([x2, y1], [x2, y2]);
      }
      const tag = '#' + p.part.no;
      const labels = (size) => [[tag + ' ' + p.part.label, size], [tag + ' ' + p.part.label + ' · ' + size], [tag, size], [tag + ' · ' + size], [tag]];
      if (p.part.shape === 0) {
        // Uygulamadaki kural: ölçüler yazının okunduğu yönde sıralı; döndürülmüş parçada da hangi kenarın kaç olduğu belli.
        const tall = p.width > p.length * 1.4;
        s += textIn(...box, labels(tall ? f(p.width) + ' × ' + f(p.length) : f(p.length) + ' × ' + f(p.width)), fs, 'svg-label');
      } else if (p.part.shape === 3) s += textIn(...box, labels('Ø ' + f(p.part.length)), fs, 'svg-label');
      else for (const o of p.outlines) {
        // Üçgende yazı ağırlık merkezine: orada en az üçte bir boyunda bir dikdörtgen hep sığar.
        const xs = o.map((c) => c[0]);
        const ys = o.map((c) => c[1]);
        const w = (Math.max(...xs) - Math.min(...xs)) * 0.55;
        const h = (Math.max(...ys) - Math.min(...ys)) * 0.3;
        const mid = (v) => v.reduce((m, n) => m + n, 0) / v.length;
        s += textIn(mid(xs) - w / 2, mid(ys) - h / 2, w, h, [[tag + ' ' + f(p.part.length) + ' × ' + f(p.part.width)], [tag]], fs, 'svg-label');
      }
    }
    return s + '</svg>';
  }
  function bar(g, px) {
    const L = g.stock.length;
    const k = px / L;
    const h = 44 / k;
    const sw = 1 / k;
    let s = `<svg viewBox="${-sw} ${-sw} ${L + 2 * sw} ${h + 2 * sw}" role="img" direction="ltr"><rect width="${L}" height="${h}" style="fill:${g.keep ? 'var(--good-soft)' : 'var(--board)'};stroke:var(--faint);stroke-width:${sw}"/>`;
    for (const p of g.pieces) {
      s += `<rect x="${p.start}" y="0" width="${p.length}" height="${h}" style="fill:${FILLS[(p.part.no - 1) % FILLS.length]};stroke:var(--part-line);stroke-width:${sw}"/>`;
      s += textIn(p.start, 0, p.length, h, [['#' + p.part.no + ' ' + p.part.label, f(p.length)], ['#' + p.part.no, f(p.length)], [f(p.length)], ['#' + p.part.no]], 13 / k, 'svg-label');
    }
    return s + '</svg>';
  }
  function draw() {
    const box = $('sheets');
    const px = Math.max(300, box.clientWidth);
    box.innerHTML = plan.groups.map((g, i) => {
      const title = t(plan.bars ? 'pattern_header' : 'layout_header', i + 1, plan.groups.length) + ' · ' + t(plan.bars ? 'times_bars' : 'times_sheets', g.count);
      const info = `${g.stock.name} ${plan.bars ? ltr(f(g.stock.length)) : dims(g.stock.length, g.stock.width)} · ${t('summary_used', pct(used(g)))}`;
      const counts = new Map();
      for (const p of g.pieces) counts.set(p.part, (counts.get(p.part) || 0) + (p.count || 1));
      const list = plan.bars
        ? ltr(g.pieces.map((p) => f(p.length)).join(' + ')) + ' · ' + t(g.keep ? 'bar_leftover_keep' : 'bar_leftover_waste', ltr(f(g.leftover, true) + ' ' + sym))
        : [...counts].map(([p, n]) => `#${p.no} ${p.label} ${partDims(p)} ×${n}`).join(' · ');
      return `<figure class="sheet"><figcaption><b>${esc(title)}</b><span>${esc(info)}</span></figcaption>${plan.bars ? bar(g, px) : sheet(g, i, px)}<p class="list">${esc(list)}</p></figure>`;
    }).join('');
  }
  let width = 0;
  const fit = () => {
    if (Math.abs($('sheets').clientWidth - width) < 40) return;
    width = $('sheets').clientWidth;
    draw();
  };
  addEventListener('resize', fit);
  fit();

  $('print').textContent = t('print');
  $('print').addEventListener('click', () => print());
  $('csv').textContent = t('share_csv');
  $('csv').addEventListener('click', () => {
    // Virgüllü ülkelerde Excel ";" ayırıcı bekler. "=", "+", "-", "@" ile başlayan ad Excel'de formül sayılmasın.
    const comma = (1.5).toLocaleString(navigator.language).includes(',');
    const num = (mm) => { const s = format(u === 'inf' ? 'in' : u, mm); return comma ? s.replace('.', ',') : s; };
    const cell = (v) => { const s = String(v); const safe = /^[=+\-@\t]/.test(s) ? "'" + s : s; return /[",;\n]/.test(safe) ? '"' + safe.replace(/"/g, '""') + '"' : safe; };
    const lines = [[t('col_name'), `${t('length')} (${sym})`, `${t('width')} (${sym})`, t('quantity'), t('edge_banding'), t('follow_grain'), t('col_material'), t('shape')]];
    for (const p of plan.parts) lines.push([p.label, num(p.length), plan.bars ? '' : num(p.width), p.qty, edgeText(p), p.grain ? t('yes') : '', p.material, shapeText(p)]);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + lines.map((l) => l.map(cell).join(comma ? ';' : ',')).join('\r\n')], { type: 'text/csv' }));
    a.download = ((plan.name || 'plan').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').trim() || 'plan') + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
  $('privacy').textContent = t('privacy');
  $('body').hidden = false;
  fit();
})(typeof window !== 'undefined' ? window : globalThis);
