// Kesimhanenin kendi bağlantısıyla açılan hesaplayıcı: müşteri ölçüleri yazar, planı görür, listeyi kesimhaneye kendi
// WhatsApp'ından ya da e-postasından gönderir. Bizde hiçbir şey durmaz. cut.js yalnız kesimhane bağlantısında yükler.
(function (root) {
  'use strict';
  const PLAN = 'https://0xstudioapps.github.io/plan/';
  const MAX_PLAN = 3000; // uygulamadaki PlanLink.MAX_LENGTH ile aynı
  const REASONS = { TOO_LARGE: 0, NO_STOCK: 1, NO_MATERIAL: 2 };
  const n = (mm) => Math.round(mm * 100) / 100;

  /** Uygulamanın bağlantı biçimi (CutPlan: data/PlanLink.kt), sayfası /plan/. */
  function planData(input, result, unit, name) {
    const groups = [];
    for (const s of result.sheets) {
      const P = s.placements.flatMap((p) => [p.part, n(p.x), n(p.y), n(p.length), n(p.width), p.rotated ? 1 : 0]);
      const key = P.join();
      const last = groups[groups.length - 1];
      if (last && last.key === key) last.g[1]++;
      else groups.push({ key, g: [0, 1, P, s.offcuts.flatMap((o) => [n(o.x), n(o.y), n(o.length), n(o.width)]), []] });
    }
    return {
      v: 1, n: name, u: unit, f: n(input.kerf), t: n(input.trim), b: 0, k: 's', e: 0,
      c: result.sheets.reduce((a, s) => a + s.cuts.length, 0),
      S: [['', n(input.sheet.length), n(input.sheet.width), input.sheet.grain ? 1 : 0]],
      P: input.parts.map((p) => [p.label, n(p.length), n(p.width), p.quantity, p.grain ? 16 : 0, '']),
      G: groups.map((x) => x.g),
      U: result.unplaced.map((u) => [u.label, u.count, REASONS[u.reason] || 0]),
    };
  }
  /** Eski tarayıcıda (CompressionStream yok) ya da plan büyükse null: mesajda liste yine tamdır. */
  async function planLink(data) {
    if (!data.G.length || typeof CompressionStream === 'undefined') return null;
    try {
      const packed = new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const bytes = new Uint8Array(await new Response(packed).arrayBuffer());
      let bin = '';
      for (const b of bytes) bin += String.fromCharCode(b);
      // Sonda kalan '-' mesajda bağlantının dışında kalabiliyor (Android WEB_URL). 'AA' fazladan bir boş bayt: açarken okunmaz.
      const link = PLAN + '#' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').replace(/[-_]$/, '$&AA');
      return link.length <= MAX_PLAN ? link : null;
    } catch (err) {
      return null;
    }
  }
  /** Mesajın kendisi okunur liste: kesimhane bağlantıya basmadan da ölçüleri görür. */
  function message(T, state, who, note, link) {
    const { input, result, unit, show } = state;
    const dims = (a, b) => `${show(a)} × ${show(b)} ${unit}`;
    const lines = [who ? `${T.msgTitle} · ${who}` : T.msgTitle, ''];
    input.parts.forEach((p, i) => lines.push(`${i + 1}. ${p.label}: ${dims(p.length, p.width)} (×${p.quantity})`));
    lines.push('', `${T.msgTotal}: ${input.parts.reduce((a, p) => a + p.quantity, 0)}`);
    if (result) lines.push(`${T.msgSheet}: ${dims(input.sheet.length, input.sheet.width)} (×${result.sheetCount})`);
    if (input.sheet.grain) lines.push(T.msgGrain);
    if (note) lines.push(`${T.msgNote}: ${note}`);
    if (link) lines.push('', `${T.msgPlan}: ${link}`);
    return lines.join('\n');
  }
  const waLink = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  const mailLink = (mail, subject, text) => `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  /** Uzun adres bazı e-posta programlarında açılmaz: sığmazsa önce plan bağlantısı düşer, liste kalır. */
  function fit(make, link, max) {
    const full = make(link);
    return link && full.length > max ? make(null) : full;
  }

  root.CutShop = { planData, planLink, message, waLink, mailLink, fit };
  if (typeof module !== 'undefined') { module.exports = root.CutShop; return; }

  // ---- sayfa -----------------------------------------------------------------------------------
  const CUT = window.CUT;
  const shop = CUT.shop;
  const lang = document.documentElement.lang;
  const T = window.SHOP_TEXTS[lang] || window.SHOP_TEXTS.en;
  const $ = (id) => document.getElementById(id);
  const fill = (s) => s.split('{shop}').join(shop.name);
  const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

  document.title = shop.name + ' · 0X Cut';
  document.querySelector('h1').textContent = shop.name;
  document.querySelector('.lead').textContent = fill(T.lead);
  for (const e of document.querySelectorAll('article, .related, .dl')) e.remove();
  const get = document.querySelector('.cta .btn');
  // Play raporu yalnız kaynak ve kampanyayı gösterir: kesimhaneden gelen müşteri kampanya adından ayrılır.
  get.href = get.href.replace('utm_medium%3Dcalculator', 'utm_medium%3Dshop').replace('utm_campaign%3Dcut_list_', 'utm_campaign%3Dshop_customer_');

  const field = (label, input) => el('label', { className: 'f' }, el('span', { textContent: label }), input);
  const who = el('input', { type: 'text', id: 'who', maxLength: 40, autocomplete: 'name' });
  const note = el('textarea', { id: 'note', maxLength: 400, rows: 3, placeholder: T.notePh });
  const send = el('div', { className: 'share' });
  const buttons = [];
  if (shop.phone) buttons.push(el('a', { className: 'btn', id: 'wa', target: '_blank', rel: 'noopener', textContent: T.sendWa }));
  if (shop.mail) buttons.push(el('a', { className: shop.phone ? 'btn ghost' : 'btn', id: 'mail', textContent: T.sendMail }));
  const copy = el('button', { type: 'button', className: 'btn ghost', textContent: T.copy });
  const done = el('small', {});
  done.setAttribute('aria-live', 'polite');
  send.append(...buttons, copy, done);
  const gap = el('p', { className: 'warn', hidden: true });
  const card = el('section', { className: 'card' }, el('h2', { textContent: fill(T.sendTitle) }), field(T.who, who), field(T.note, note), gap, send, el('p', { className: 'hint', textContent: fill(T.privacy) }));
  document.querySelector('.cta').before(card);
  $('share').parentNode.hidden = true;

  let plan = null;
  let turn = 0;
  let text = '';
  function links() {
    const state = CUT.state();
    const ready = state.ready;
    // Dil değişince kesimhane de yazılan parçalar da kalsın.
    for (const a of document.querySelectorAll('.langs a')) a.href = a.pathname + location.hash;
    gap.hidden = !state.missing.length;
    gap.textContent = T.missing.split('{n}').join(state.missing.join(', '));
    copy.disabled = !ready;
    for (const b of buttons) { if (!ready) b.removeAttribute('href'); b.setAttribute('aria-disabled', String(!ready)); }
    if (!ready) return;
    const make = (link) => message(T, state, who.value.trim(), note.value.trim().replace(/\s*\n\s*/g, ', '), link);
    text = make(plan);
    if (shop.phone) $('wa').href = fit((l) => waLink(shop.phone, make(l)), plan, 7000);
    if (shop.mail) $('mail').href = fit((l) => mailLink(shop.mail, T.msgTitle + (who.value.trim() ? ' · ' + who.value.trim() : ''), make(l)), plan, 1900);
  }
  /** Bağlantı düğmeye basılmadan hazırlanır: basınca beklenirse tarayıcı yeni pencereyi engeller. */
  async function changed() {
    const mine = ++turn;
    const state = CUT.state();
    plan = null;
    links();
    if (!state.ready || !state.result) return;
    const link = await planLink(planData(state.input, state.result, state.unit === 'in' ? 'inf' : state.unit, who.value.trim()));
    if (mine !== turn) return;
    plan = link;
    links();
  }
  let wait = 0;
  who.addEventListener('input', () => { clearTimeout(wait); links(); wait = setTimeout(changed, 300); });
  note.addEventListener('input', links);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      done.textContent = T.copied;
      setTimeout(() => { done.textContent = ''; }, 2500);
    } catch (err) {
      done.textContent = text; // panoya yazılamadı: liste ekranda, elle seçilir
    }
  });
  CUT.onChange = changed;
  changed();
})(typeof window === 'undefined' ? {} : window);
