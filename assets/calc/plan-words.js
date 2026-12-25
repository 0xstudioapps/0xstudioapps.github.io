// Hazır planların yazıları: {yer} doldurma, inç çevirisi, okunur sayılar. Uygulamadaki PlanTexts.kt ile aynı kurallar;
// tools/test_recipes.js ikisinin çıktısını karşılaştırır. Tarayıcıda da node'da da çalışır.
(function (root) {
  'use strict';
  const SCREWS = { 3.5: '#6', 4: '#8', 5: '#10', 6: '1/4', 8: '5/16' };
  const MM = /\d+(?:[.,]\d+)?(?:(?: × | to | and | or | ile |-)\d+(?:[.,]\d+)?)*\s?([mc])m(?!\p{L})/gu;
  const COUNTS = new Set(['rows', 'cols', 'bays', 'n', 'm', 'deg']);
  const word = (lang) => (lang === 'tr' ? { in: 'inç', ft: 'ft', m: 'm' } : { in: 'in', ft: 'ft', m: 'm' });

  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));

  /** Okunur kesir: 38 mm "1 1/2" olur. Adım, ölçü büyüdükçe irileşir. */
  function niceInch(mm, lean = 0.5) {
    const step = mm < 6 ? 32 : mm < 25 ? 8 : mm < 150 ? 4 : mm < 500 ? 2 : 1;
    let up = Math.max(1, Math.floor((mm / 25.4) * step + lean)), down = step;
    while (down > 1 && up % 2 === 0) { up /= 2; down /= 2; }
    const whole = Math.floor(up / down), rest = up % down;
    return [whole > 0 || !rest ? whole : null, rest ? `${rest}/${down}` : null].filter((x) => x !== null).join(' ');
  }

  /** Metindeki milimetreleri inçe çevirir: "4 × 40 mm" → "#8 × 1 1/2 in". Vida boyu aşağı yuvarlanır, tahtanın arkasından çıkmasın. */
  function inchText(text, lang) {
    const w = word(lang);
    return String(text)
      .replace(MM, (all, c) => {
        const numbers = all.match(/\d+(?:[.,]\d+)?/g).map((x) => parseFloat(x.replace(',', '.'))), k = c === 'c' ? 10 : 1;
        const screw = k === 1 && numbers.length === 2 && all.includes(' × ') && numbers[1] >= 20 ? SCREWS[numbers[0]] : undefined;
        let i = 0;
        return all.slice(0, -2).trimEnd().replace(/\d+(?:[.,]\d+)?/g, () => (i++ === 0 && screw ? screw : niceInch(numbers[i - 1] * k, screw && numbers[0] < 8 ? 0.3 : 0.5))) + ' ' + w.in;
      })
      .replace(/(\d+) kg (per metre)/g, (_, n) => `${Math.round(n * 0.672)} lb per foot`)
      .replace(/(\d+) kg\/m(?![\p{L}²³])/gu, (_, n) => `${Math.round(n * 0.672)} lb/ft`)
      .replace(/(\d+) kg(?!\p{L})/gu, (_, n) => `${Math.round(n * 2.2046)} lb`)
      .replaceAll('{glue} kg', '{glue} lb')
      .replace(/\{(led|slats)\} m(?!\p{L})/gu, (_, k) => `{${k}} ${w.ft}`);
  }

  /** Plana özel sayılar okunacak biçimde. show(mm): geçerli birimde yazı; m: planRecipe çıktısı; v: seçilen değerler. */
  function planWords(m, v, unit, lang, show) {
    const inch = unit === 'in', w = word(lang), symbol = inch ? w.in : unit, comma = lang === 'tr';
    const number = (x) => { const s = String(Math.round(x * 10) / 10); return comma ? s.replace('.', ',') : s; };
    const size = (mm) => show(mm) + ' ' + symbol;
    const weight = (kg, step) => (inch ? `${Math.round((kg * 2.2046) / step) * step} lb` : `${number(kg)} kg`);
    const out = { c: show(m.clear), l: show(m.limit), u: symbol, w: show(m.limit), n: String(m.cols) }, V = m.vars;
    for (const [key, x] of Object.entries(V)) {
      if (['high', 'rod', 'upmm', 'legHigh'].includes(key)) out[key] = size(x);
      else if (key === 'knee') out[key] = show(x);
      else if (['trim', 'liner', 'metres', 'tape'].includes(key)) out[key] = inch ? `${Math.ceil(x / 0.3048)} ${w.ft}` : `${number(x)} ${w.m}`;
      else if (key === 'kg') out[key] = weight(x, 1);
      else if (key === 'glue') out[key] = number(inch ? Math.ceil(x * 2.2046) : x);
      else if (key === 'led') out[key] = number(inch ? Math.ceil(x / 0.3048) : x);
      else if (key === 'load') out[key] = weight(x, 10);
      else if (key === 'wood') out[key] = inch ? `${Math.round(x * 35.31)} ft³` : `${number(x)} m³`;
      else if (key.startsWith('s_')) out[key] = size(inch ? x : Math.round(x));
      else if (key === 'litres') out[key] = inch ? `${Math.round(x / 28.317)} ft³` : `${number(x)} L`;
      else {
        const kind = key.startsWith('b_') && key.slice(2).includes('_') ? key.slice(2).split('_')[0] : '';
        out[key] = kind === 'm' ? (inch ? `${Math.ceil(x / 0.3048)} ${w.ft}` : `${number(Math.ceil(x * 10) / 10)} ${w.m}`)
          : kind === 'k' ? weight(Math.ceil(x), 1)
          : kind === 'l' ? (inch ? `${number(Math.ceil((x / 28.317) * 2) / 2)} ft³` : `${number(Math.ceil(x / 10) * 10)} L`)
          : number(x);
      }
    }
    out.legh = out.legHigh || '';
    if ('litres' in V && inch) out.bags = String(Math.ceil(V.litres / 28.317 / 1.5));
    out.bagv = inch ? '1.5 ft³' : '50 L';
    out.wheel = v.wheel > 0 ? size(v.wheel) : '';
    const slats = (m.parts.filter((p) => p.ready).reduce((a, p) => a + p.l * p.q, 0) / 1000) * 1.05;
    out.slats = number(inch ? Math.ceil(slats / 0.3048) : Math.ceil(slats * 10) / 10);
    return out;
  }

  /** Koşulu tutmayan alışveriş satırı (seçilmeyen tekerlek) yazılmaz. */
  const needed = (m, v, when) => !when || (when === 'mid' ? m.vars.legsMid > 0 && m.vars.legs > 0 : v[when] > 0 || m.vars[when] > 0);

  root.PlanWords = { fill, niceInch, inchText, planWords, needed, COUNTS };
  if (typeof module !== 'undefined') module.exports = root.PlanWords;
})(typeof self !== 'undefined' ? self : globalThis);
