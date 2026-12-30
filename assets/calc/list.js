// /list/: bilgisayardaki programdan (SketchUp eklentisi) karekodla gelen parça listesi. Deneme: tools/test_list.js.
// Bağlantı, tarayıcıdaki hesaplayıcının (cut.js) biçimidir: "#u=mm&i=18 mm MDF&p=Ad,boy,en,adet;…", ölçüler hep mm.
// Bağlantıyı herkes yazabilir: yazılar yalnız textContent ile basılır, uymayan satır alınmaz.
(function (root) {
  'use strict';
  const MAX = 300;
  const plain = (s, max) => {
    try {
      return decodeURIComponent(s || '').replace(/[\u0000-\u001f\u007f;,]+/g, ' ').trim().slice(0, max);
    } catch (err) {
      return '';
    }
  };
  function open(hash) {
    const q = {};
    for (const kv of hash.replace(/^#/, '').split('&')) {
      const i = kv.indexOf('=');
      if (i > 0) q[kv.slice(0, i)] = kv.slice(i + 1);
    }
    const size = (s) => (/^\d{1,6}(\.\d{1,3})?$/.test(s || '') ? +s : 0);
    const parts = (q.p || '').split(';').slice(0, MAX).map((row) => {
      const [name, length, width, qty] = row.split(',');
      return { name: plain(name, 60) || 'Part', length: size(length), width: size(width), qty: /^[1-9]\d{0,3}$/.test(qty || '') ? +qty : 0 };
    }).filter((p) => p.length && p.width && p.qty);
    return parts.length ? { unit: q.u === 'in' ? 'in' : 'mm', about: plain(q.i, 80), parts } : null;
  }
  const show = (mm, unit) => String(unit === 'in' ? Math.round(mm / 25.4 * 1000) / 1000 : Math.round(mm * 10) / 10);
  /** 0X Cut'taki "Liste yapıştır" biçimi (PartImport.kt). */
  const text = (list) => list.parts.map((p) => [p.name, show(p.length, list.unit), show(p.width, list.unit), p.qty].join(';')).join('\n');
  if (typeof module !== 'undefined') module.exports = { open, show, text };
  if (typeof document === 'undefined') return;

  const $ = (id) => document.getElementById(id);
  const TEXTS = root.LIST_TEXTS;
  const wanted = (navigator.languages || [navigator.language || 'en']).map((l) => l.toLowerCase());
  const lang = wanted.map((l) => (l.startsWith('zh') ? 'zh-tw' : l.split('-')[0])).find((l) => TEXTS[l]) || 'en';
  const T = TEXTS[lang];
  const rtl = lang === 'ar' || lang === 'fa';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';

  const list = open(location.hash);
  $('title').dir = 'auto';  // "18 mm MDF" Arapça sayfada ters dönmesin
  $('title').textContent = list ? list.about || T.parts_list : T.broken;
  addEventListener('hashchange', () => location.reload());
  if (!list) return;
  document.title = `${T.parts_list} · 0X Cut`;
  const u = T.units[list.unit];
  const total = list.parts.reduce((n, p) => n + p.qty, 0);
  $('count').textContent = (list.about ? T.parts_list + ' · ' : '') + `${T.quantity}: ${total}`;
  $('copy').textContent = T.copy;
  $('get').textContent = T.get;
  $('own').textContent = T.own;
  $('own').href = T.cutPath + location.hash;
  $('path').textContent = ['0X Cut', T.new_job, T.job_type_sheets, T.paste_list].map((s) => s.replace(/ /g, '\u00a0')).join(rtl ? ' ← ' : ' → ');
  $('unit').textContent = T.unit.replace('{u}', u);
  $('privacy').textContent = T.privacy;
  // 0X Cut yalnız Android'de: başka cihazda liste tarayıcıdaki ücretsiz hesaplayıcıda dolu açılır.
  if (!/Android/i.test(navigator.userAgent)) {
    $('own').hidden = false;
    $('go').prepend($('own'));
    for (const id of ['get', 'path', 'unit']) $(id).hidden = true;
    $('copy').classList.add('ghost');
  }
  const row = (cells, tag) => {
    const tr = document.createElement('tr');
    cells.forEach((c, i) => {
      const td = document.createElement(tag);
      td.textContent = c;
      if (i) td.className = 'n';
      else if (tag === 'td') td.dir = 'auto';
      tr.append(td);
    });
    return tr;
  };
  $('parts').append(row([T.col_name, `${T.length} (${u})`, `${T.width} (${u})`, T.quantity], 'th'),
    ...list.parts.map((p) => row([p.name, show(p.length, list.unit), show(p.width, list.unit), p.qty], 'td')));

  function oldCopy(s) {
    const t = document.createElement('textarea');
    t.value = s;
    t.setAttribute('readonly', '');
    t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
  let timer = 0;
  $('copy').addEventListener('click', async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text(list));
    } catch (err) {
      ok = oldCopy(text(list));
    }
    $('copy').textContent = ok ? '✓ ' + T.copied : T.failed;
    clearTimeout(timer);
    timer = setTimeout(() => { $('copy').textContent = T.copy; }, 4000);
  });
  $('body').hidden = false;
})(typeof window !== 'undefined' ? window : globalThis);
