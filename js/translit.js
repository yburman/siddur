// Hebrew with vowels to Latin letters, in the modern pronunciation.
// The texts carry two extra marks that are never shown: U+0592 on a sounded sheva and U+05C7 for a short "o" kamatz.
var Translit = (function () {
  const CONS = { א: '', ב: 'v', ג: 'g', ד: 'd', ה: 'h', ו: 'v', ז: 'z', ח: 'ch', ט: 't', י: 'y', כ: 'ch', ך: 'ch', ל: 'l', מ: 'm', ם: 'm', נ: 'n', ן: 'n', ס: 's', ע: '', פ: 'f', ף: 'f', צ: 'tz', ץ: 'tz', ק: 'k', ר: 'r', ש: 'sh', ת: 't' };
  const HARD = { ב: 'b', כ: 'k', ך: 'k', פ: 'p', ף: 'p' };
  const VOW = { '\u05b1': 'e', '\u05b2': 'a', '\u05b3': 'o', '\u05b4': 'i', '\u05b5': 'e', '\u05b6': 'e', '\u05b7': 'a', '\u05b8': 'a', '\u05c7': 'o', '\u05b9': 'o', '\u05ba': 'o', '\u05bb': 'u' };
  const SHEVA = '\u05b0', DAGESH = '\u05bc', KAMATZ = '\u05b8', HOLAM = /[\u05b9\u05ba]/;
  // Stems in which kamatz is a short "o"
  const SHORT_O = [/^[ובלמכשה]*חכמ/, /^[ובלמכשה]*קדש[יךוםנה]/, /^[ובלמכש]*עז[יךוםנ]/, /^[ובלמכש]*אזנ/, /^[ובלמכש]*רחב[הו]/, /^[ובלמכש]*גדל[ךוהי]/, /^[ובלמכש]*קרבנ?/, /^[ובלמכש]*שרש[יו]/, /^[ובלמכש]*ארכ[הוי]/, /^[ובלמכש]*יפי/, /^[ובלמכש]*תכני/, /^[ובלמכשה]*חפנ/, /^[ובלמכש]*ערפ[םי]/, /^[ובלמכש]*מתנ[יך]/, /^[ובלמכש]*חרב[ןה]/, /^[ובלמכש]*עני[יךוםנ]/, /^[ובלמכש]*חלי[יו]/, /^[ובלמכש]*אמנמ/, /^ו?זכרנ[ויא]/, /^ו?כתבנו$/, /^ו?קראנו$/, /^ו?שמר(ני|נו|ה)$/, /^ו?עזר(נו|ני)$/];
  const FIX = { יטש: 'yitosh' };
  const strip = s => s.replace(/[^\u05d0-\u05ea]/g, '');
  const NAME = /^([ובלמכשה]*)(?:יהוה|אדני)$/;
  const CAPS = { yisrael: 1, yerushalayim: 1, tziyon: 1, avraham: 1, yitzchak: 1, yaakov: 1, moshe: 1, david: 1, elohim: 1, eloheinu: 1, elohai: 1, elohei: 1, elohecha: 1, eloheichem: 1, eloheihem: 1, aharon: 1, shabbat: 1, mitzrayim: 1, mitzraim: 1, adonai: 1, yah: 1 };

  function word(w) {
    const bare = strip(w);
    if (!bare) return '';
    if (FIX[bare]) return FIX[bare];
    const nm = bare.match(NAME);
    if (nm && (bare.endsWith('יהוה') || /דֹ?ו?נָ/.test(w.replace(/[\u0591-\u05af\u05bd]/g, '')))) {
      const isElohim = /יֱ|הֹוִ/.test(w.replace(/[\u0591-\u05af\u05bd]/g, ''));
      const pre = nm[1] ? word(w.slice(0, w.search(/[יא](?=[^א-ת]*[הד])/))).replace(/^([^s]*)[ae]$/, '$1') : '';
      return (pre ? pre + '’' : '') + (isElohim ? 'Elohim' : 'Adonai');
    }
    if (/ירושל/.test(bare) && /ם$/.test(bare)) {
      const i = w.indexOf('י');
      const pre = w.slice(0, i);
      let p = strip(pre) ? word(pre) : '';
      if (p && /ירוש/.test(bare) && /[\u05b4]$/.test(pre)) p = p.replace(/i$/, 'i');
      return p + 'Yerushalayim';
    }
    const L = [];
    for (const c of w) {
      if (/[א-ת]/.test(c)) L.push({ c, m: '' });
      else if (L.length) L[L.length - 1].m += c;
    }
    const shortWord = SHORT_O.some(r => r.test(bare));
    let out = '', prevSheva = false, shortUsed = false;
    const vowelOf = l => { for (const k of l.m) if (VOW[k]) return k; return ''; };
    for (let i = 0; i < L.length; i++) {
      const l = L[i], c = l.c, n = L[i + 1], p = L[i - 1], last = i === L.length - 1;
      const v = vowelOf(l), dag = l.m.includes(DAGESH), sheva = l.m.includes(SHEVA), forced = l.m.includes('\u0592');
      const pv = p ? vowelOf(p) : '', pBare = p && !pv && !p.m.includes(SHEVA);
      // Vav as a vowel
      if (c === 'ו') {
        const gap = p && (p.c === 'א' || p.c === 'ע') && out ? '’' : '';
        if (dag && !v && !sheva && (!p || pBare)) { out += gap + 'u'; prevSheva = false; continue; }
        if (v && HOLAM.test(v) && p && pBare && !(p.c === 'ו' && p.vowel)) { out += gap + 'o'; l.vowel = true; prevSheva = false; continue; }
        if (!v && !sheva && !dag && p && pv && (HOLAM.test(pv) || pv === '\u05bb')) continue;
        if (!v && !sheva && !dag && p && pBare && !last && !p.vowel) { out += 'o'; l.vowel = true; continue; } // dot missing in the source
        if (!v && !sheva && !dag && last && p && pBare && !p.vowel && p.c !== 'י') { out += 'o'; continue; }
      }
      const vavVowel = n && n.c === 'ו' && ((n.m.includes(DAGESH) && !vowelOf(n) && !n.m.includes(SHEVA)) || HOLAM.test(vowelOf(n)));
      if (c === 'י' && !v && !sheva && !dag && p && !vavVowel) {
        if (pv === '\u05b4') continue;
        if (pv === '\u05b5') { if (!last || true) out += 'i'; continue; }
        if (pv === '\u05b6') continue;
        if ((pv === KAMATZ || pv === '\u05c7') && n && n.c === 'ו' && i === L.length - 2) continue;
        if (pv === '\u05b7' || pv === KAMATZ || p.vowel || HOLAM.test(pv) || p.c === 'ו') { out += 'i'; continue; }
        continue;
      }
      if (!v && !sheva) {
        if (c === 'א') { if (!last && n && n.c === 'ו' && !vowelOf(n)) { } continue; }
        if (c === 'ה' && !(dag && last)) { if (last || pv) continue; }
        if (c === 'ו' && p && p.c === 'י' && last) { out += 'v'; continue; }
      }
      let s = dag && HARD[c] ? HARD[c] : CONS[c];
      if (c === 'ש') s = l.m.includes('\u05c2') ? 's' : 'sh';
      if (c === 'ה' && dag && last && !v) s = 'h';
      if (c === 'ש' && !l.m.includes('\u05c1') && !l.m.includes('\u05c2') && bare.includes('ישראל')) s = 's';
      if (c === 'ש' && !v && !sheva && n && n.c === 'ש') continue;
      if (c === 'ש' && p && p.c === 'ש' && !vowelOf(p)) s = 's';
      // Patach under a last guttural is said before it
      if (last && v === '\u05b7' && p && (c === 'ח' || c === 'ע' || (c === 'ה' && dag))) { out += (/a$/.test(out) ? '’a' : 'a') + (c === 'ח' ? 'ch' : c === 'ה' ? 'h' : ''); continue; }
      const glottal = c === 'א' || c === 'ע';
      let vs = v ? VOW[v] : '';
      if (v === KAMATZ) {
        const kol = /כל$/.test(bare) && c === 'כ' && n && n.c === 'ל' && i === L.length - 2;
        const hataf = n && n.m.includes('\u05b3');
        const closed = n && n.m.includes(SHEVA) && L[i + 2] && L[i + 2].m.includes(DAGESH) && /[בגדכפת]/.test(L[i + 2].c) && !l.m.includes('\u05bd');
        const stem = shortWord && !shortUsed && n && (n.m.includes(SHEVA) || n.m.includes(DAGESH)) && !/^[ובלמכשה]*(קדשו?|עזו)$/.test(bare.replace(/[וי]$/, m => m));
        if (kol || hataf || closed || stem) { vs = 'o'; shortUsed = true; }
      }
      if (glottal && vs && out) {
        const lc = out.slice(-1);
        s = '’';
      }
      // The familiar "-einu" ending, and Aramaic "-ei"
      if (v === '\u05b5' && n && ((n.c === 'נ' && i === L.length - 3 && L[i + 2].c === 'ו' && L[i + 2].m.includes(DAGESH)) || (n.c === 'ה' && i === L.length - 2 && n.m.includes(DAGESH)))) { out += s + 'ei'; prevSheva = false; if (n.c === 'ה') break; continue; }
      let isVocal = false;
      if (sheva && !v) {
        const same = n && n.c === c;
        isVocal = !last && (forced || i === 0 || (dag && !/[א-ת]/.test('') && i > 0 && !(HARD[c] && prevSheva)) || prevSheva || same || (i === 1 && p.c === 'ו' && false));
        if (dag && i > 0 && /[בגדכפת]/.test(c) && p && p.m.includes(SHEVA)) isVocal = !last;
        if (glottal && !isVocal && !last) s = '';
        vs = isVocal ? 'e' : '';
      }
      out += s + vs;
      prevSheva = sheva && !isVocal;
    }
    out = out.replace(/iy(?=$)/, 'i').replace(/chch/g, 'ch').replace(/^’/, '').replace(/ii/g, 'i').replace(/yi’/g, 'yi’');
    out = out.replace(/yisra’el/, 'yisrael').replace(/shabat/, 'shabbat');
    if (CAPS[out.replace(/’/g, '')]) out = out[0].toUpperCase() + out.slice(1);
    return out.replace(/^([vlbhmk][aei]?|she|sheb?e)(yisrael|tziyon|avraham|yitzchak|ya’akov|yaakov|moshe|david)$/, (m, a, b) => a + b[0].toUpperCase() + b.slice(1));
  }
  function phrase(t) {
    return t.split(/\s+/).map(tok => {
      const parts = tok.split('\u05be').map(p => p.split('/').map(q => word(q)).join('/')); // a slash is a choice: son/daughter
      const end = tok.match(/[.,;:?!]+$/);
      return parts.filter(Boolean).join('-') + (end ? end[0].replace(/:/g, '.') : '');
    }).filter(Boolean).join(' ');
  }
  // What the page shows: the two helper marks and accents are removed.
  const display = (t, vowels) => {
    t = t.replace(/[\u0591-\u05af\u05bd\u05c0\u034f\u200d]/g, '').replace(/\u05c7/g, '\u05b8');
    return vowels ? t : t.replace(/[\u05b0-\u05bc\u05bf\u05c1\u05c2\u05c4\u05c5]/g, '').replace(/\u05be/g, '־');
  };
  return { word, phrase, display };
})();
if (typeof module !== 'undefined') module.exports = Translit;
