// Hebrew calendar, sun times and the day's prayer conditions.
// Dates are "absolute" day numbers (R.D.): day 1 is 1 January of year 1, and n % 7 is the weekday (0 = Sunday).
// Months count from Nisan = 1; Tishrei = 7; Adar (or Adar I) = 12; Adar II = 13.
var Cal = (function () {
  const EPOCH = -1373427;
  const mod = (a, b) => ((a % b) + b) % b;
  const isLeap = y => mod(7 * y + 1, 19) < 7;

  const memo = new Map();
  function elapsed(y) {
    if (memo.has(y)) return memo.get(y);
    const m = Math.floor((235 * y - 234) / 19);
    const parts = 12084 + 13753 * m;
    let d = 29 * m + Math.floor(parts / 25920);
    if (mod(3 * (d + 1), 7) < 3) d++;
    memo.set(y, d);
    return d;
  }
  function newYear(y) {
    const a = elapsed(y - 1), b = elapsed(y), c = elapsed(y + 1);
    const fix = c - b === 356 ? 2 : b - a === 382 ? 1 : 0;
    return EPOCH + b + fix;
  }
  const yearLength = y => newYear(y + 1) - newYear(y);
  function monthDays(m, y) {
    if ([2, 4, 6, 10, 13].includes(m)) return 29;
    if (m === 12 && !isLeap(y)) return 29;
    if (m === 8 && yearLength(y) % 10 !== 5) return 29;
    if (m === 9 && yearLength(y) % 10 === 3) return 29;
    return 30;
  }
  const lastMonth = y => (isLeap(y) ? 13 : 12);
  function toAbs(y, m, d) {
    let n = newYear(y) + d - 1;
    if (m < 7) {
      for (let i = 7; i <= lastMonth(y); i++) n += monthDays(i, y);
      for (let i = 1; i < m; i++) n += monthDays(i, y);
    } else for (let i = 7; i < m; i++) n += monthDays(i, y);
    return n;
  }
  function fromAbs(n) {
    let y = Math.floor((n - EPOCH) / 365.2468) - 1;
    while (newYear(y + 1) <= n) y++;
    let r = n - newYear(y), m = 7;
    while (r >= monthDays(m, y)) {
      r -= monthDays(m, y);
      m = m === lastMonth(y) ? 1 : m + 1;
    }
    return { y, m, d: r + 1 };
  }
  // Civil dates
  const absOf = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5) + 719163;
  function civil(n) {
    const t = new Date((n - 719163) * 864e5);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  const MONTHS = ['', 'Nisan', 'Iyar', 'Sivan', 'Tammuz', 'Av', 'Elul', 'Tishrei', 'Cheshvan', 'Kislev', 'Tevet', 'Shevat', 'Adar', 'Adar II'];
  const MONTHS_HE = ['', 'נִיסָן', 'אִיָּר', 'סִיוָן', 'תַּמּוּז', 'אָב', 'אֱלוּל', 'תִּשְׁרֵי', 'חֶשְׁוָן', 'כִּסְלֵו', 'טֵבֵת', 'שְׁבָט', 'אֲדָר', 'אֲדָר ב׳'];
  const monthName = (m, y) => (m === 12 && isLeap(y) ? 'Adar I' : MONTHS[m]);
  const monthNameHe = (m, y) => (m === 12 && isLeap(y) ? 'אֲדָר א׳' : MONTHS_HE[m]);
  function letters(n) {
    let s = '';
    n = n % 1000;
    while (n >= 400) { s += 'ת'; n -= 400; }
    if (n >= 100) { s += 'קרש'[Math.floor(n / 100) - 1]; n %= 100; }
    if (n === 15) s += 'טו';
    else if (n === 16) s += 'טז';
    else {
      if (n >= 10) { s += 'יכלמנסעפצ'[Math.floor(n / 10) - 1]; n %= 10; }
      if (n) s += 'אבגדהוזחט'[n - 1];
    }
    return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳';
  }
  const hebrewDate = h => `${letters(h.d)} ${monthNameHe(h.m, h.y)} ${letters(h.y)}`;
  const englishDate = h => `${h.d} ${monthName(h.m, h.y)} ${h.y}`;

  function parsha(abs, isr) {
    const h = fromAbs(abs), rh = newYear(h.y);
    let sat = rh;
    while (mod(sat, 7) !== 6) sat++;
    const row = PARSHA_YEARS[`${mod(rh, 7)}-${yearLength(h.y)}${isr ? 'i' : 'd'}`];
    const v = row && row[Math.round((abs - sat) / 7)];
    if (v === undefined || v < 0) return '';
    const i = v % 100;
    return v >= 100 ? `${PARSHA_NAMES[i]}–${PARSHA_NAMES[i + 1]}` : PARSHA_NAMES[i];
  }

  // A city whose walls are as old as Joshua keeps Purim a day later. Set from the reader's settings.
  let walled = false;
  const setCity = v => { walled = !!v; };

  // Everything about a Hebrew day that does not depend on the hour.
  function day(abs, isr) {
    const { y, m, d } = fromAbs(abs), dow = mod(abs, 7), leap = isLeap(y);
    const f = { abs, y, m, d, dow, shab: dow === 6, isr };
    const adar = leap ? 13 : 12, x = isr ? 0 : 1;
    f.pes = m === 1 && d >= 15 && d <= 21 + x;
    f.shv = m === 3 && d >= 6 && d <= 6 + x;
    f.suk = m === 7 && d >= 15 && d <= 21;
    f.sa = m === 7 && d >= 22 && d <= 22 + x;
    f.rh = m === 7 && d <= 2;
    f.yk = m === 7 && d === 10;
    f.mday = f.pes || f.suk ? d - 14 : f.shv ? d - 5 : f.sa ? d - 21 : 0;
    f.yt = f.shv || f.sa || (f.pes && (d <= 15 + x || d >= 21)) || (f.suk && d <= 15 + x);
    f.chm = (f.pes || f.suk) && !f.yt;
    f.hr = f.suk && d === 21;
    f.rc = (d === 1 && m !== 7) || d === 30;
    f.ten = m === 7 && d <= 10;
    const ch = abs - toAbs(m >= 9 && m <= 13 ? y : y, 9, 25);
    f.chan = ch >= 0 && ch < 8 ? ch + 1 : 0;
    f.pur = m === adar && d === (walled ? 15 : 14);
    f.shushan = !walled && m === adar && d === 15;
    // In a walled city with the 15th on Shabbat, the Megillah is read a day early
    f.meg = walled ? m === adar && (d === 14 ? dow === 5 : d === 15 && dow !== 6) : f.pur;
    f.omer = 0;
    const o = abs - toAbs(y, 1, 15);
    if (o >= 1 && o <= 49) f.omer = o;
    // Fasts, moved when they would fall on Shabbat
    const on = (mm, dd, back) => {
      const a = toAbs(y, mm, dd);
      return abs === (mod(a, 7) === 6 ? a + (back || 1) : a);
    };
    f.gedaliah = on(7, 3);
    f.tevet10 = m === 10 && d === 10;
    f.esther = on(adar, 13, -2);
    f.tammuz17 = on(4, 17);
    f.av9 = on(5, 9);
    f.fast = f.gedaliah || f.tevet10 || f.esther || f.tammuz17 || f.av9;
    f.leap = leap && (m >= 7 || false) && m <= 13;
    f.erev = m === 1 && d === 14 ? 'Pesach' : m === 3 && d === 5 ? 'Shavuot' : m === 6 && d === 29 ? 'Rosh Hashanah' : m === 7 && d === 9 ? 'Yom Kippur' : m === 7 && d === 14 ? 'Sukkot' : '';
    f.fullHallel = !!f.chan || f.suk || f.shv || f.sa || (f.pes && d <= 15 + x);
    f.halfHallel = !f.fullHallel && (f.pes || (f.rc && true));
    f.musaf = f.shab || f.rc || f.yt || f.chm || f.rh || f.yk;
    f.high = f.rh || f.yk;
    f.holy = f.shab || f.yt || f.high;
    // Yizkor: Yom Kippur and the last day of each festival
    f.yizkor = f.yk || (f.pes && d === 21 + x) || (f.shv && d === 6 + x) || (f.sa && d === 22);
    // Israel's national days, moved so that they and the day before do not touch Shabbat
    const iyar5 = mod(toAbs(y, 2, 5), 7);
    f.atzmaut = m === 2 && d === 5 + (iyar5 === 5 ? -1 : iyar5 === 6 ? -2 : iyar5 === 1 ? 1 : 0);
    f.yerushalayim = m === 2 && d === 28;
    if (f.shab) {
      // The Shabbat before a new month, except before Tishrei, and the four special portions
      const nx = fromAbs(abs + 7);
      f.mev = d >= 23 && d < 30 && (nx.d <= 7 || nx.d === 30) && m !== 6;
      if (f.mev) f.next = newMonthAfter(y, m);
      const nisan = toAbs(y, 1, 1), adar1 = toAbs(y, adar, 1), purim = toAbs(y, adar, 14);
      f.four = abs > adar1 - 7 && abs <= adar1 ? 'Shekalim' : abs >= purim - 7 && abs < purim ? 'Zachor' : abs > nisan - 7 && abs <= nisan ? 'HaChodesh' : abs > nisan - 14 && abs <= nisan - 7 ? 'Parah' : '';
      const av9 = toAbs(y, 5, 9), a9 = mod(av9, 7) === 6 ? av9 + 1 : av9;
      f.name4 = abs < a9 && abs >= a9 - 7 ? 'Chazon' : abs > a9 && abs <= a9 + 7 ? 'Nachamu' : m === 1 && d >= 8 && d <= 14 ? 'HaGadol' : m === 7 && d >= 3 && d <= 9 ? 'Shuva' : '';
    }
    return f;
  }

  // The month that starts after month m: its name, its Rosh Chodesh day or days, and the moment of the new moon (Jerusalem time)
  function newMonthAfter(y, m) {
    const len = monthDays(m, y), nm = m === lastMonth(y) ? 1 : m + 1, first = toAbs(y, nm, 1);
    // Count months from the molad of the first Tishrei: Monday, 5 hours and 204 parts after sunset
    const before = Math.floor((235 * y - 234) / 19), since = m >= 7 ? m - 6 : lastMonth(y) - 6 + m;
    const parts = 5 * 1080 + 204 + (before + since) * 765433 + 25920; // parts from the start of a Sunday, which begins at 6 PM on Saturday
    const day = mod(Math.floor(parts / 25920), 7), rest = mod(parts, 25920);
    return { m: nm, name: monthName(nm, y), he: monthNameHe(nm, y), days: len === 30 ? [first - 1, first] : [first], molad: { day, h: Math.floor(rest / 1080), p: rest % 1080 } };
  }

  // Is Tachanun said on this day? season: 'long' or 'short' for the weeks after Shavuot and Sukkot, or 'auto'
  function tachanun(f, em, o = {}) {
    const { m, d, y } = f;
    const long = em || (o.season === 'long' || (o.season !== 'short' && f.isr));
    if (o.natl && o.natl !== 'no' && (f.atzmaut || f.yerushalayim)) return false;
    if (f.shab || f.rc || f.chan || f.rh || f.yk || f.av9 || f.erev) return false;
    if (m === 1 || (m === 2 && (d === 18 || d === 14))) return false;
    if (m === 3 && d <= (long ? 12 : 8)) return false;
    if (m === 5 && d === 15) return false;
    if (m === 7 && d >= 9 && (long || d <= 24)) return false;
    if (m === 11 && d === 15) return false;
    if ((m === 12 || m === 13) && (d === 14 || d === 15)) return false;
    // In a walled city, when 15 Adar is Shabbat, the Purim meal is on Sunday the 16th
    if (walled && d === 16 && f.dow === 0 && m === (isLeap(y) ? 13 : 12)) return false;
    return true;
  }

  // Rain request: from 7 Cheshvan in Israel, from the evening of 4 or 5 December elsewhere, until Pesach.
  function rain(f) {
    const { m, d } = f;
    if (m === 7 || (m >= 2 && m <= 6) || (m === 1 && d >= 15)) return false;
    if (f.isr) return !(m === 8 && d < 7);
    const c = civil(f.abs), next = c.y + 1;
    const leap = next % 4 === 0 && (next % 100 !== 0 || next % 400 === 0);
    if (c.m >= 9) return c.m === 12 && c.d >= (leap ? 6 : 5);
    return true;
  }

  // Flags for the text of one page. service: shacharit | musaf | mincha | maariv
  function flags(abs, service, opt) {
    setCity(opt.city === 'walled');
    const f = day(abs, opt.isr), p = day(abs - 1, opt.isr), n = day(abs + 1, opt.isr);
    const em = opt.nusach === 'em', { m, d } = f, night = service === 'maariv', mi = service === 'mincha', T = q => tachanun(q, em, opt);
    const o = { isr: opt.isr, shab: f.shab, pes: f.pes, shv: f.shv, suk: f.suk, sa: f.sa, rh: f.rh, yt: f.yt, chm: f.chm, rc: f.rc, ten: f.ten, pur: f.pur, av9: f.av9, leap: f.leap };
    o.chan = !!f.chan;
    o.win = (m === 7 && (d > 22 || (d === 22 && (service === 'musaf' || service === 'mincha')))) || (m > 7) || (m === 1 && (d < 15 || (d === 15 && (night || service === 'shacharit'))));
    o.tal = rain(f);
    o.yv = f.rc || f.chm;
    o.fast = f.fast && !night;
    for (const k of ['esther', 'gedaliah', 'tevet10', 'tammuz17']) o[k] = f[k];
    o.f1 = f.fast && !f.av9;
    o.mt = f.dow === 1 || f.dow === 4;
    o['d' + (f.dow + 1)] = true;
    if (f.mday) o['mday' + f.mday] = true;
    // Mincha leaves Tachanun out on Friday and before a day without it, but not on the eves that only affect the morning
    let t = T(f);
    if (t && mi) t = f.dow !== 5 && (T(n) || n.erev === 'Rosh Hashanah' || n.erev === 'Yom Kippur' || (n.m === 2 && n.d === 14));
    if (night) t = false;
    o.tach = t;
    o.lam = em ? T(f) : !(f.rc || f.chm || f.chan || f.av9 || ((m === 12 || m === 13) && (d === 14 || d === 15)) || f.erev === 'Pesach' || f.erev === 'Yom Kippur' || (opt.natl && opt.natl !== 'no' && (f.atzmaut || f.yerushalayim)));
    o.full = f.fullHallel;
    o.festive = f.shab || f.yt || f.rh || f.rc || f.chm || !!f.chan || !T(f);
    if (f.av9) o.festive = false;
    o.mus = f.musaf;
    o.motz = night && (p.shab || ((p.yt || p.rh || p.yk) && !f.yt && !f.rh && !f.shab));
    o.min = opt.minyan !== 'alone';
    for (const k of ['hr', 'yk', 'high', 'holy', 'atzmaut', 'yerushalayim']) o[k] = f[k];
    o.night = night;
    o.mi = mi;
    o.after = night && p.holy && f.holy; // candles tonight come from a flame already burning
    o.p1 = f.pes && d === 15;
    o.ayk = night && p.yk; // the night after Yom Kippur
    o.neilah = service === 'neilah';
    // The full Kaddish drops its line about accepted prayers on Tisha B'Av, until Mincha
    o.tit = !(f.av9 && !mi);
    o.srav = !em && (night || (mi && !f.shab && !f.yk)); // Shalom Rav rather than Sim Shalom
    // "He makes the dew fall": Edot HaMizrach everywhere, Ashkenaz in Israel, unless set otherwise
    o.dew = !o.win && (em || (opt.dew === 'yes' || (opt.dew !== 'no' && opt.isr)));
    o.tef = !f.holy && !(f.chm && (em || !opt.tefillin)) && !(f.av9 && !mi && !em);
    o.reads = o.mt || f.rc || f.chm || !!f.chan || f.meg || f.pur || f.fast;
    o.alone = !o.min;
    return o;
  }
  const cache = new Map();
  function test(expr, o) {
    if (!expr) return true;
    let fn = cache.get(expr);
    if (!fn) {
      const toks = expr.match(/[a-z0-9]+|[&|!()]/g);
      let i = 0;
      const or = () => { let a = and(); while (toks[i] === '|') { i++; const l = a, r = and(); a = v => l(v) || r(v); } return a; };
      const and = () => { let a = not(); while (toks[i] === '&') { i++; const l = a, r = not(); a = v => l(v) && r(v); } return a; };
      const not = () => {
        const t = toks[i++];
        if (t === '!') { const x = not(); return v => !x(v); }
        if (t === '(') { const x = or(); i++; return x; }
        return v => !!v[t];
      };
      fn = or();
      cache.set(expr, fn);
    }
    return fn(o);
  }

  // What day is it, in words
  function occasions(f, isr) {
    const out = [], { m, d } = f;
    const n = ['', 'First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];
    if (f.rh) out.push('Rosh Hashanah');
    if (f.yk) out.push('Yom Kippur');
    if (f.hr) out.push('Hoshana Rabbah');
    else if (f.chm) out.push(`Chol HaMoed ${f.pes ? 'Pesach' : 'Sukkot'}`);
    else if (f.pes || f.suk) out.push(`${n[f.mday]} day of ${f.pes ? 'Pesach' : 'Sukkot'}`);
    if (f.shv) out.push('Shavuot');
    if (f.sa) out.push(isr ? 'Shemini Atzeret and Simchat Torah' : d === 22 ? 'Shemini Atzeret' : 'Simchat Torah');
    if (f.chan) out.push(`${n[f.chan]} day of Chanukah`);
    if (f.pur) out.push('Purim');
    if (f.shushan) out.push('Shushan Purim');
    if (f.meg && !f.pur) out.push('Megillah reading (Purim falls on Shabbat)');
    if (f.four) out.push(`Shabbat ${f.four}`);
    if (f.name4) out.push(`Shabbat ${f.name4}`);
    if (f.rc) {
      const nx = d === 30 ? fromAbs(f.abs + 1) : f;
      out.push(`Rosh Chodesh ${monthName(nx.m, nx.y)}`);
    }
    if (f.gedaliah) out.push('Fast of Gedaliah');
    if (f.tevet10) out.push('Fast of the Tenth of Tevet');
    if (f.esther) out.push('Fast of Esther');
    if (f.tammuz17) out.push('Fast of the 17th of Tammuz');
    if (f.av9) out.push('Tisha B’Av');
    if (m === 11 && d === 15) out.push('Tu BiShvat');
    if (m === 5 && d === 15) out.push('Tu B’Av');
    if (m === 2 && d === 18) out.push('Lag BaOmer');
    if (m === 2 && d === 14) out.push('Pesach Sheni');
    if (f.atzmaut) out.push('Yom HaAtzmaut');
    if (f.yerushalayim) out.push('Yom Yerushalayim');
    if (f.mev) out.push(`Blessing the month of ${f.next.name}`);
    if (f.erev) out.push(`Eve of ${f.erev}`);
    return out;
  }

  // Sunrise and sunset, in minutes after local midnight. From the NOAA equations; good to a minute or two.
  function sun(c, lat, lon, tzMinutes) {
    const rad = Math.PI / 180;
    const jd = absOf(c.y, c.m, c.d) + 1721424.5 + 0.5 - tzMinutes / 1440;
    const t = (jd - 2451545) / 36525;
    const L = mod(280.46646 + t * (36000.76983 + t * 0.0003032), 360), M = 357.52911 + t * (35999.05029 - 0.0001537 * t);
    const e = 0.016708634 - t * 0.000042037;
    const C = Math.sin(M * rad) * (1.914602 - 0.004817 * t) + Math.sin(2 * M * rad) * 0.019993 + Math.sin(3 * M * rad) * 0.000289;
    const lam = L + C - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * t) * rad);
    const eps = 23.4392911 - 0.0130042 * t + 0.00256 * Math.cos((125.04 - 1934.136 * t) * rad);
    const dec = Math.asin(Math.sin(eps * rad) * Math.sin(lam * rad));
    const v = Math.tan((eps / 2) * rad) ** 2;
    const eq = 4 / rad * (v * Math.sin(2 * L * rad) - 2 * e * Math.sin(M * rad) + 4 * e * v * Math.sin(M * rad) * Math.cos(2 * L * rad) - 0.5 * v * v * Math.sin(4 * L * rad) - 1.25 * e * e * Math.sin(2 * M * rad));
    const noon = 720 - 4 * lon - eq + tzMinutes;
    const at = z => {
      const q = Math.cos(z * rad) / (Math.cos(lat * rad) * Math.cos(dec)) - Math.tan(lat * rad) * Math.tan(dec);
      return Math.abs(q) > 1 ? null : 4 * Math.acos(q) / rad;
    };
    const a = at(90.833), b = at(106.1), c3 = at(98.5); // sunrise and sunset, dawn, three small stars
    const morning = z => { const q = at(z); return q === null ? null : noon - q; }; // light enough to recognize someone
    if (a === null) return { dawn: 300, rise: 360, noon: 720, set: 1080, stars: 1125, rough: true, light: null, light2: null };
    return { dawn: b === null ? noon - a - 72 : noon - b, rise: noon - a, noon, set: noon + a, stars: noon + (c3 === null ? a + 45 : c3), light: morning(101.5), light2: morning(100.2) };
  }

  return { isLeap, toAbs, fromAbs, absOf, civil, monthDays, monthName, letters, hebrewDate, englishDate, parsha, setCity, newMonthAfter, day, tachanun, flags, test, occasions, sun, yearLength };
})();
if (typeof module !== 'undefined') module.exports = Cal;
