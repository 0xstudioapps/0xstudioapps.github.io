// 0X Frame web pencere kesim hesaplayıcısı: seri + boşluk tablosu -> kesim listesi, alınacak boy, cam, aksesuar, boy çizimi.
// Hesap 0X Frame uygulamasının çekirdeğiyle aynı (engine.js, Kotlin/JS); her şey tarayıcıda olur, ölçüler bir yere gitmez.
// Boy sayfasının (bars.js) kardeşi: aynı sayı okuma, birim, yapıştırma ve paylaşım düzeni.
(() => {
  'use strict';
  const BASE = document.currentScript.src;
  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const T = C.strings;
  const UNIT = { mm: 1, cm: 10 };
  const FILLS = ['#E8C39E', '#B5D6A7', '#A9C8E8', '#E8A9A9', '#D4B5E8', '#F2D58A', '#9FD8CF', '#E8B98F', '#C9C9A3', '#B9C4D8'];
  const MAX_ROWS = 40;
  const MAX_DRAWN = 40;
  const $ = (id) => document.getElementById(id);
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
  const term = (name) => (C.terms && C.terms[name]) || name;
  const UN = C.unitNames || { mm: 'mm', cm: 'cm' };   // Arapçada مم / سم
  const uname = () => UN[unit];

  const rows = $('rows');
  let unit = C.unit;
  let engine = null;
  let systems = [];
  let system = null;

  // ---- sayılar -------------------------------------------------------------------------------
  function parse(s) {
    s = String(s).trim().replace(/,/g, '.');
    if (s === '') return NaN;
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const toMm = (s) => parse(s) * UNIT[unit];
  function count(s) {
    s = String(s).trim();
    return /^\d+$/.test(s) ? parseInt(s, 10) : NaN;
  }
  function show(mm, u = unit, digits) {
    const d = digits ?? (u === 'mm' ? 1 : 2);
    const f = 10 ** d;
    const s = String(Math.round((mm / UNIT[u]) * f) / f);
    return C.decimalComma ? s.replace('.', ',') : s;
  }
  const short = (mm) => show(mm, unit, unit === 'mm' ? 1 : 2);
  const dec = (v, d) => {
    const s = v.toFixed(d);
    return C.decimalComma ? s.replace('.', ',') : s;
  };

  // ---- seri ------------------------------------------------------------------------------------
  function sysName(s) { return (C.systems && C.systems[s.id]) || s.name; }
  function typeName(t) { return (C.types && C.types[t.id]) || t.name; }
  function fillSystems() {
    const sel = $('system');
    sel.textContent = '';
    for (const s of systems) {
      const o = document.createElement('option');
      o.value = s.id;
      o.textContent = sysName(s);
      sel.appendChild(o);
    }
  }
  function setSystem(id, resetOptions) {
    system = systems.find((s) => s.id === id) || systems[0];
    $('system').value = system.id;
    const meta = system.verified ? esc(T.badgeVerified) : `<span class="bad">${esc(T.badgeUnverified)}</span>`;
    $('sys-meta').innerHTML = `${meta}<br>${esc(T.brandNote)}`;
    const pvcLike = system.weldPerEnd > 0 || system.installGap > 0;
    $('gap-f').hidden = !pvcLike;
    $('weld-f').hidden = !pvcLike;
    if (resetOptions) {
      $('gap').value = show(system.installGap);
      $('weld').value = show(system.weldPerEnd);
    }
    for (const r of rows.children) fillTypes(r.querySelector('select'), r.querySelector('select').value);
    sizeNote();
  }
  function sizeNote() {
    const gap = toMm($('gap').value);
    const u = uname();
    $('size-note').textContent = system && gap > 0 && !$('gap-f').hidden ? fill(T.sizesAreOpenings, { u }) : fill(T.sizesAreFrames, { u });
  }
  function fillTypes(sel, want) {
    sel.textContent = '';
    for (const t of system.types) {
      const o = document.createElement('option');
      o.value = t.id;
      o.textContent = typeName(t);
      sel.appendChild(o);
    }
    sel.value = system.types.some((t) => t.id === want) ? want : system.types[0].id;
    sel.closest('.type').hidden = system.types.length < 2;
  }
  $('system').addEventListener('change', (e) => {
    setSystem(e.target.value, true);
    schedule(0);
  });

  // ---- pencere tablosu: ad, en, boy, adet + tip ----------------------------------------------------
  function addRow(p = {}, focus = false) {
    if (rows.children.length >= MAX_ROWS) return null;
    const row = document.createElement('div');
    row.className = 'row fr';
    row.innerHTML =
      `<input type="text" data-k="name" autocomplete="off" maxlength="24" aria-label="${esc(T.name)}">` +
      `<input type="text" data-k="w" inputmode="decimal" autocomplete="off" aria-label="${esc(T.width)}">` +
      `<input type="text" data-k="h" inputmode="decimal" autocomplete="off" aria-label="${esc(T.height)}">` +
      `<input type="text" data-k="q" inputmode="numeric" autocomplete="off" placeholder="1" aria-label="${esc(T.qty)}">` +
      `<button type="button" class="del" aria-label="${esc(T.remove)}">×</button>` +
      `<div class="type"><select aria-label="${esc(T.type)}"></select></div>`;
    const [n, w, h, q] = row.querySelectorAll('input');
    n.value = p.name || '';
    w.value = p.w > 0 ? show(p.w) : '';
    h.value = p.h > 0 ? show(p.h) : '';
    q.value = p.q > 0 ? String(p.q) : '';
    rows.appendChild(row);
    const last = rows.children.length > 1 ? rows.children[rows.children.length - 2].querySelector('select').value : '';
    fillTypes(row.querySelector('select'), p.type || last);
    relabel();
    if (focus) n.focus();
    return row;
  }
  function relabel() {
    [...rows.children].forEach((r, i) => {
      const n = r.querySelector('[data-k=name]');
      n.placeholder = '#' + (i + 1);
      n.style.boxShadow = `inset 5px 0 0 ${FILLS[i % FILLS.length]}`;
    });
  }
  function check(input) {
    const k = input.dataset.k;
    const s = input.value.trim();
    let bad = false;
    if (s && (k === 'w' || k === 'h')) bad = !(parse(s) > 0);
    if (s && k === 'q') bad = !(count(s) > 0);
    if (s && ['kerf', 'trim', 'gap', 'weld'].includes(input.id)) bad = !(parse(s) >= 0);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }
  rows.addEventListener('input', (e) => { check(e.target); schedule(); });
  rows.addEventListener('change', (e) => { if (e.target.tagName === 'SELECT') schedule(0); });
  rows.addEventListener('click', (e) => {
    const del = e.target.closest('.del');
    if (!del) return;
    const row = del.parentElement;
    if (rows.children.length > 1) row.remove();
    else row.querySelectorAll('input').forEach((i) => { i.value = ''; check(i); });
    relabel();
    schedule(0);
  });
  rows.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    const all = [...rows.querySelectorAll('input')];
    const i = all.indexOf(e.target);
    if (i < all.length - 1) all[i + 1].focus();
    else addRow({}, true);
  });
  // Excel ya da mesajdan yapıştırma: her satır bir pencere ("Salon 1400 1500 2", "1400x1500", sekmeli sütunlar).
  rows.addEventListener('paste', (e) => {
    const text = (e.clipboardData || window.clipboardData).getData('text');
    if (!/[\n\t]/.test(text.trim())) return;
    const parsed = text.split(/\r?\n/).map(parseLine).filter(Boolean);
    if (!parsed.length) return;
    e.preventDefault();
    let row = e.target.closest('.row');
    for (const p of parsed) {
      const empty = row && [...row.querySelectorAll('input')].every((i) => !i.value.trim());
      if (!row || !empty) row = addRow();
      if (!row) break;
      const [n, w, h, q] = row.querySelectorAll('input');
      n.value = p.name; w.value = p.w; h.value = p.h; q.value = p.q;
      [n, w, h, q].forEach(check);
      row = row.nextElementSibling;
    }
    schedule(0);
  });
  function parseLine(line) {
    const tokens = line.trim().split(/\t|;|\s*[x×X*]\s*|\s+/).filter(Boolean);
    const nums = [];
    const words = [];
    for (const t of tokens) (Number.isFinite(parse(t)) && nums.length < 3 ? nums : words).push(t);
    if (nums.length < 2) return null;
    return { name: words.join(' ').slice(0, 24), w: nums[0], h: nums[1], q: nums[2] && count(nums[2]) > 0 ? nums[2] : '' };
  }
  $('add').addEventListener('click', () => addRow({}, true));
  $('clear').addEventListener('click', () => {
    rows.textContent = '';
    for (let i = 0; i < 2; i++) addRow();
    rows.querySelector('input').focus();
    schedule(0);
  });
  for (const id of ['kerf', 'trim', 'gap', 'weld']) {
    $(id).addEventListener('input', (e) => { check(e.target); sizeNote(); schedule(); });
  }

  // ---- birim -------------------------------------------------------------------------------------
  function setUnit(u) {
    if (u === unit || !UNIT[u]) return;
    const fields = [$('kerf'), $('trim'), $('gap'), $('weld'), ...rows.querySelectorAll('[data-k=w],[data-k=h]')];
    for (const f of fields) {
      const v = parse(f.value);
      if (v >= 0) f.value = show(v * UNIT[unit], u);
    }
    unit = u;
    showUnit();
    schedule(0);
  }
  function showUnit() {
    for (const b of $('units').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.unit === unit ? 'true' : 'false');
    for (const el of document.querySelectorAll('[data-unit-label]')) el.textContent = uname();
    sizeNote();
  }
  $('units').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-unit]');
    if (b) setUnit(b.dataset.unit);
  });

  // ---- hesap -------------------------------------------------------------------------------------
  function opt(id, def) {
    const s = $(id).value.trim();
    if (s === '') return def;
    const v = toMm(s);
    return v >= 0 ? v : def;
  }
  function collect() {
    const openings = [];
    const incomplete = [];
    [...rows.children].forEach((r, i) => {
      const [n, w, h, q] = r.querySelectorAll('input');
      const W = toMm(w.value);
      const H = toMm(h.value);
      const Q = q.value.trim() === '' ? 1 : count(q.value);
      const label = n.value.trim() || '#' + (i + 1);
      if (W > 0 && H > 0 && Q > 0) {
        openings.push({ label, width: W, height: H, quantity: Q, type: r.querySelector('select').value, row: i });
      } else if (w.value.trim() || h.value.trim() || n.value.trim()) {
        incomplete.push(label);
      }
    });
    const pvcLike = !$('gap-f').hidden;
    return {
      incomplete,
      input: {
        system: system.id,
        kerf: Math.min(opt('kerf', 4), 20),
        trim: Math.min(opt('trim', 0), 200),
        installGap: pvcLike ? Math.min(opt('gap', system.installGap), 100) : system.installGap,
        weldPerEnd: pvcLike ? Math.min(opt('weld', system.weldPerEnd), 20) : system.weldPerEnd,
        openings,
      },
    };
  }
  let timer = 0;
  let shown = null;
  function schedule(delay = 250) {
    clearTimeout(timer);
    timer = setTimeout(run, delay);
  }
  function run() {
    if (!engine || !system) return;
    const c = collect();
    saveHash(c);
    if (!c.input.openings.length) return idle(T.needSizes, c.incomplete);
    try {
      shown = { r: engine.planFrame(c.input), c };
    } catch (err) {
      console.warn(err);
      return idle(T.error);
    }
    render();
  }
  function idle(message, incomplete = []) {
    shown = null;
    for (const id of ['r-bars', 'r-win', 'r-glass']) $(id).textContent = '–';
    $('out').textContent = '';
    $('cautions').textContent = '';
    const warn = incomplete.map((l) => `<p>${esc(fill(T.rowIncomplete, { a: l }))}</p>`).join('');
    $('warn').hidden = !warn;
    $('warn').innerHTML = warn;
    $('status').textContent = message || '';
  }

  // ---- sonuç -------------------------------------------------------------------------------------
  function limitText(detail) {
    // Çekirdek sınırı "en×boy" mm verir; kullanıcının biriminde yazılır.
    return detail.split('×').map((x) => (Number.isFinite(+x) ? show(+x, unit, unit === 'mm' ? 0 : 1) : x)).join(' × ') + ' ' + uname();
  }
  function problemText(p) {
    switch (p.kind) {
      case 'TOO_SMALL': return fill(T.problemSmall, { a: p.label, b: limitText(p.detail) });
      case 'TOO_LARGE': return fill(T.problemLarge, { a: p.label, b: limitText(p.detail) });
      case 'BAD_QUANTITY': return fill(T.problemQuantity, { a: p.label });
      case 'NON_POSITIVE_PIECE': return fill(T.problemPiece, { a: p.label, b: term(p.detail) });
      default: return fill(T.problemSeries, { a: p.label });
    }
  }
  function render() {
    if (!shown) return;
    const { r, c } = shown;
    $('status').textContent = '';
    $('r-bars').textContent = r.barCount;
    $('r-win').textContent = r.windowCount;
    $('r-glass').innerHTML = r.glassArea > 0 ? ltr(dec(r.glassArea, 2) + ' ' + T.m2) : '–';

    const warns = [
      ...r.problems.map((p) => problemText(p)),
      ...c.incomplete.map((l) => fill(T.rowIncomplete, { a: l })),
      ...r.unplaced.map((u) => fill(T.unplaced, { a: u.label, b: u.count })),
    ];
    $('warn').hidden = !warns.length;
    $('warn').innerHTML = warns.map((w) => `<p>${esc(w)}</p>`).join('');

    // Kesmeden önce bak: serinin uyarıları; kaynağı tam olmayan seride kırmızı not.
    let caut = '';
    if (!system.verified) caut += `<div class="fr-caution bad">${esc(T.notVerified)}</div>`;
    const items = [T.cautionTestPiece, ...r.cautions.map((k) => C.cautions[k]).filter(Boolean)];
    caut += `<div class="fr-caution"><b>${esc(T.checkBeforeCutting)}</b><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    $('cautions').innerHTML = r.profiles.length ? caut : '';

    let h = '';
    if (r.profiles.length) {
      h += `<h3>${esc(T.barsToBuy)}</h3><ul class="fr-buy">` +
        r.profiles.map((p) => `<li><span>${esc(term(p.name))}</span><b>${ltr(p.count + ' × ' + short(p.barLength) + ' ' + uname())}</b></li>`).join('') +
        '</ul>';
      h += `<h3>${esc(T.cutsTitle)}</h3><p class="fr-note">${esc(fill(T.cutsNote, { u: uname() }))}` +
        (c.input.weldPerEnd > 0 && system.material === 'PVC' ? ' ' + esc(T.weldIncluded) : '') + '</p>';
      for (const p of r.profiles) {
        h += `<p class="fr-prof">${esc(term(p.name))}</p><ul class="fr-table">`;
        for (const x of p.cuts) {
          const ang = x.cut === 'MITER' ? '45°' : '90°';
          h += `<li><span>${esc(term(x.piece))}<small>${esc(x.openings.join(', '))}</small></span>` +
            `<b>${ltr(ang + '  ' + short(x.length))}<span class="q">${ltr('× ' + x.quantity)}</span></b></li>`;
        }
        h += '</ul>';
      }
      h += `<h3>${esc(T.glassTitle)}</h3>`;
      if (r.glass.length) {
        h += `<p class="fr-note">${esc(fill(T.glassNote, { u: uname() }))}</p><ul class="fr-table">` +
          r.glass.map((g) => `<li><span>${esc(g.opening)} · ${esc(term(g.name))}</span><b>${ltr(short(g.width) + ' × ' + short(g.height))}<span class="q">${ltr('× ' + g.quantity)}</span></b></li>`).join('') +
          '</ul>';
      } else {
        h += `<p class="fr-note">${esc(T.noGlass)}</p>`;
      }
      h += `<h3>${esc(T.hardwareTitle)}</h3>`;
      if (r.accessories.length) {
        h += '<ul class="fr-table">' + r.accessories.map((a) => {
          const v = a.unit === 'METER' ? fill(T.meters, { a: dec(a.amount, 1) }) : String(Math.round(a.amount));
          return `<li><span>${esc(term(a.name))}</span><b>${ltr(v)}</b></li>`;
        }).join('') + '</ul>';
      } else {
        h += `<p class="fr-note">${esc(T.noHardware)}</p>`;
      }
      // Boy çizimleri uzun: katlanır bölümde, isteyen açar (sayfa telefonda kısa kalsın).
      h += `<details class="more"><summary>${esc(T.layoutsTitle)}</summary>${drawProfiles(r)}</details>`;
    }
    $('out').innerHTML = h;
  }
  function drawProfiles(r) {
    const px = Math.max(280, $('out').clientWidth || 600);
    let html = '';
    let drawn = 0;
    let hidden = 0;
    r.profiles.forEach((p, pi) => {
      const groups = [];
      for (const b of p.bars) {
        const key = b.pieces.map((x) => `${x.row},${x.piece},${x.start},${x.length}`).join('|') + '/' + b.length;
        const g = groups[groups.length - 1];
        if (g && g.key === key) g.n++;
        else groups.push({ key, b, n: 1 });
      }
      let index = 1;
      groups.forEach((g, gi) => {
        const from = index;
        const to = index + g.n - 1;
        index = to + 1;
        if (drawn >= MAX_DRAWN) { hidden += g.n; return; }
        drawn++;
        const title = term(p.name) + ' · ' + (g.n > 1 ? fill(T.barRange, { a: from, b: to, n: g.n }) : fill(T.barOne, { i: from }));
        html += `<figure class="sheet bar"><figcaption><b>${esc(title)}</b>` +
          `<span>${ltr(short(g.b.length) + ' ' + uname())} · ${esc(fill(T.usedOf, { p: Math.round(g.b.utilization * 100) + '%' }))}</span></figcaption>` +
          drawBar(g.b, px, `${pi}-${gi}`) +
          `<p class="list">${esc(g.b.pieces.map((x) => `${x.opening} ${short(x.length)}`).join(' · ') + (g.b.reusableOffcut ? ` · ${T.offcut} ${short(g.b.reusableOffcut)}` : ''))}</p></figure>`;
      });
    });
    if (hidden) html += `<p class="more-sheets">${esc(fill(T.moreBars, { n: hidden }))}</p>`;
    return html;
  }
  function drawBar(b, px, id) {
    const L = b.length;
    const k = px / L;
    const H = Math.max(34, Math.min(46, px / 14)) / k;
    const fs = Math.max(10, Math.min(13, px / 46)) / k;
    const sw = 1 / k;
    const cw = fs * 0.55;
    let h =
      `<svg viewBox="${-sw} ${-sw} ${L + 2 * sw} ${H + 2 * sw}" role="img" aria-hidden="true" style="direction:ltr">` +
      `<defs><pattern id="fh${id}" patternUnits="userSpaceOnUse" width="${6 / k}" height="${6 / k}" patternTransform="rotate(45)">` +
      `<rect width="${6 / k}" height="${6 / k}" style="fill:var(--board)"/>` +
      `<rect width="${1.6 / k}" height="${6 / k}" style="fill:var(--hatch)"/></pattern></defs>` +
      `<rect width="${L}" height="${H}" fill="url(#fh${id})" style="stroke:var(--faint);stroke-width:${sw}"/>`;
    for (const p of b.pieces) {
      const color = FILLS[p.row % FILLS.length];
      h += `<rect x="${p.start}" y="0" width="${p.length}" height="${H}" style="fill:${color};stroke:var(--part-line);stroke-width:${sw}"/>`;
      const along = p.length - 2 * cw;
      const lines = [p.opening, short(p.length)];
      let out = null;
      if (H >= fs * 2.6 && lines.every((s) => s.length * cw <= along)) out = lines;
      else if (lines[1].length * cw <= along) out = [lines[1]];
      if (out) {
        const dy = out.length === 2 ? [-0.62 * fs, 0.62 * fs] : [0];
        h += out.map((s, i) => `<text class="svg-label" x="${p.start + p.length / 2}" y="${H / 2 + dy[i]}" font-size="${fs}" text-anchor="middle" dominant-baseline="central">${esc(s)}</text>`).join('');
      }
    }
    return h + '</svg>';
  }
  let resizeTimer = 0;
  let lastWidth = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const w = $('out').clientWidth;
      if (Math.abs(w - lastWidth) > 40) { lastWidth = w; render(); }
    }, 200);
  });

  // ---- paylaşım bağlantısı -------------------------------------------------------------------
  const num = (mm) => String(Math.round(mm * 1000) / 1000);
  function saveHash(c) {
    const i = c.input;
    const p = i.openings.map((o) => [encodeURIComponent(o.label), num(o.width), num(o.height), o.quantity, o.type].join(',')).join(';');
    const h = `u=${unit}&s=${i.system}&k=${num(i.kerf)}&t=${num(i.trim)}&g=${num(i.installGap)}&w=${num(i.weldPerEnd)}&p=${p}`;
    try { history.replaceState(null, '', '#' + h); } catch (err) { /* dosyadan açılmış sayfa */ }
  }
  function loadHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    const q = {};
    for (const kv of raw.split('&')) {
      const i = kv.indexOf('=');
      if (i > 0) q[kv.slice(0, i)] = kv.slice(i + 1);
    }
    if (!q.p || !systems.some((s) => s.id === q.s)) return false;
    const openings = q.p.split(';').map((r) => {
      const f = r.split(',');
      let name = '';
      try { name = decodeURIComponent(f[0] || ''); } catch (err) { name = ''; }
      return { name: name.slice(0, 24), w: +f[1], h: +f[2], q: Math.min(999, Math.floor(+f[3]) || 1), type: f[4] || '' };
    }).filter((o) => o.w > 0 && o.h > 0).slice(0, MAX_ROWS);
    if (!openings.length) return false;
    unit = UNIT[q.u] ? q.u : C.unit;
    setup({ system: q.s, kerf: +q.k >= 0 ? +q.k : C.kerf, trim: +q.t >= 0 ? +q.t : 0, gap: +q.g, weld: +q.w, openings });
    return true;
  }
  function setup(d) {
    setSystem(d.system, true);
    $('kerf').value = show(d.kerf);
    $('trim').value = show(d.trim || 0);
    if (d.gap >= 0) $('gap').value = show(d.gap);
    if (d.weld >= 0) $('weld').value = show(d.weld);
    rows.textContent = '';
    for (const o of d.openings) addRow(o);
    if (rows.children.length < 2) addRow();
  }
  $('share').addEventListener('click', async () => {
    const url = location.href;
    const msg = $('share-msg');
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      msg.textContent = T.copied;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      msg.textContent = url;
    }
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  // ---- açılış --------------------------------------------------------------------------------
  (async () => {
    try {
      engine = await import(new URL('engine.js', BASE).href);
      systems = [...engine.frameSystems()];
    } catch (err) {
      console.warn(err);
      return idle(T.error);
    }
    fillSystems();
    for (const b of $('units').querySelectorAll('button')) b.textContent = UN[b.dataset.unit] || b.dataset.unit;
    if (!loadHash()) {
      const ex = C.example;
      unit = ex.unit || C.unit;
      setup({ system: ex.system, kerf: C.kerf, trim: 0, gap: -1, weld: -1, openings: ex.openings });
    }
    showUnit();
    lastWidth = $('out').clientWidth;
    run();
  })();
})();
