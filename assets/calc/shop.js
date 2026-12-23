// Kesimhanenin kendi sipariş bağlantısı: ad ve numara hesaplayıcının adresine (# sonrası) yazılır, bize hiçbir şey gelmez.
(function (root) {
  'use strict';
  const UNIT = { mm: 1, cm: 10, in: 25.4 };
  /** "+44 1234 567890", "0044…" -> "441234567890". Ülke kodu yoksa null: numara başka bir ülkeye giderdi. */
  function phone(s) {
    s = s.trim();
    if (!/^(\+|00)[\d\s().\/-]+$/.test(s)) return null;
    const d = s.replace(/\D/g, '').replace(/^00/, '');
    return /^[1-9]\d{7,14}$/.test(d) ? d : null;
  }
  const mail = (s) => (/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(s.trim()) ? s.trim() : null);
  function number(s) {
    s = s.trim().replace(',', '.');
    const m = s.match(/^(?:(\d+(?:\.\d+)?)[\s-]+)?(\d+)\/(\d+)$/);
    if (m && +m[3] > 0) return (m[1] ? +m[1] : 0) + +m[2] / +m[3];
    return /^(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const num = (mm) => String(Math.round(mm * 1000) / 1000);
  /** cut.js'in okuduğu alanlar: u birim, s levha, k testere payı (mm), n ad, w WhatsApp, m e-posta. */
  function link(origin, path, d) {
    return `${origin}${path}#u=${d.unit}&s=${num(d.l)}x${num(d.w)}&k=${num(d.kerf)}&n=${encodeURIComponent(d.name)}` +
      (d.phone ? `&w=${d.phone}` : '') + (d.mail ? `&m=${encodeURIComponent(d.mail)}` : '');
  }
  root.Shop = { phone, mail, number, link };
  if (typeof module !== 'undefined') { module.exports = root.Shop; return; }

  const C = JSON.parse(document.getElementById('calc-config').textContent);
  const S = C.strings;
  const ORIGIN = 'https://0xstudioapps.github.io';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const show = (mm, u) => { const f = u === 'in' ? 1000 : 100; const s = String(Math.round((mm / UNIT[u]) * f) / f); return C.decimalComma ? s.replace('.', ',') : s; };
  let unit = 'mm';
  let url = '';

  function setUnit(u) {
    for (const id of ['sl', 'sw', 'kerf']) { const v = number($(id).value) * UNIT[unit]; if (v >= 0) $(id).value = show(v, u); }
    unit = u;
    for (const b of document.querySelectorAll('#units button')) b.setAttribute('aria-pressed', String(b.dataset.unit === u));
    update();
  }
  function update() {
    const name = $('name').value.trim();
    const rawPhone = $('phone').value.trim();
    const rawMail = $('mail').value.trim();
    const p = phone(rawPhone);
    const m = mail(rawMail);
    const badPhone = rawPhone !== '' && !p;
    const badMail = rawMail !== '' && !m;
    const [l, w, kerf] = ['sl', 'sw', 'kerf'].map((id) => number($(id).value) * UNIT[unit]);
    $('phone').setAttribute('aria-invalid', String(badPhone));
    $('mail').setAttribute('aria-invalid', String(badMail));
    const sizes = l > 0 && w > 0 && kerf >= 0 && kerf <= 20;
    $('status').textContent = badPhone ? S.badPhone : badMail ? S.badMail : !sizes ? S.badSize : name && (p || m) ? '' : S.need;
    const ok = !!name && (p || m) && !badPhone && !badMail && sizes;
    $('out').hidden = !ok;
    if (!ok) return;
    const lang = $('lang').value;
    const T = window.SHOP_TEXTS[lang];
    const d = { unit, l, w, kerf, name, phone: p, mail: m };
    url = link(ORIGIN, C.paths[lang], d);
    $('link').textContent = url;
    $('open').href = link('', C.paths[lang], d); // denerken bulunduğun sitede kal
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(`${name}: ${T.invite}\n${url}`);
    const box = $('poster');
    box.lang = lang;
    box.dir = lang === 'ar' ? 'rtl' : 'ltr';
    box.querySelector('.n').textContent = name;
    box.querySelector('.h').textContent = T.invite;
    box.querySelector('.t').textContent = T.scan;
    box.querySelector('.q').innerHTML = window.QR.svg(url, 'QR');
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      $('msg').textContent = S.copied;
      setTimeout(() => { $('msg').textContent = ''; }, 2500);
    } catch (err) {
      $('msg').textContent = text;
    }
  }
  for (const [code, name] of Object.entries(C.languages)) $('lang').append(new Option(name, code, false, code === document.documentElement.lang));
  $('sl').value = show(C.sheet[0], 'mm');
  $('sw').value = show(C.sheet[1], 'mm');
  $('kerf').value = show(C.kerf, 'mm');
  for (const b of document.querySelectorAll('#units button')) b.addEventListener('click', () => setUnit(b.dataset.unit));
  for (const id of ['name', 'phone', 'mail', 'sl', 'sw', 'kerf', 'lang']) $(id).addEventListener('input', update);
  $('copy').addEventListener('click', () => copy(url));
  $('html').addEventListener('click', () => copy(`<a href="${esc(url)}">${esc(window.SHOP_TEXTS[$('lang').value].invite)}</a>`));
  $('print').addEventListener('click', () => window.print());
  setUnit('mm');
})(typeof window === 'undefined' ? {} : window);
