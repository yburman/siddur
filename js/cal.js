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
    f.pur = m === adar && d === 14;
    f.shushan = m === adar && d === 15;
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
    return f;
  }

  // Is Tachanun said on this day?
  function tachanun(f, em) {
    const { m, d, y } = f;
    if (f.shab || f.rc || f.chan || f.rh || f.yk || f.av9 || f.erev) return false;
    if (m === 1 || (m === 2 && (d === 18 || (em && d === 14)))) return false;
    if (m === 3 && d <= (em ? 12 : 8)) return false;
    if (m === 5 && d === 15) return false;
    if (m === 7 && d >= 9) return false;
    if (m === 11 && d === 15) return false;
    if ((m === 12 || m === 13) && (d === 14 || d === 15)) return false;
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
    const f = day(abs, opt.isr), p = day(abs - 1, opt.isr), n = day(abs + 1, opt.isr);
    const em = opt.nusach === 'em', { m, d } = f, night = service === 'maariv';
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
    let t = tachanun(f, em);
    if (t && service === 'mincha') t = f.dow !== 5 && (tachanun(n, em) || (n.erev === 'Rosh Hashanah' || n.erev === 'Yom Kippur'));
    if (night) t = false;
    o.tach = t;
    o.lam = em ? tachanun(f, em) : !(f.rc || f.chm || f.chan || f.av9 || ((m === 12 || m === 13) && (d === 14 || d === 15)) || f.erev === 'Pesach' || f.erev === 'Yom Kippur');
    o.full = f.fullHallel;
    o.festive = f.shab || f.yt || f.rh || f.rc || f.chm || !!f.chan || !tachanun(f, em);
    if (f.av9) o.festive = false;
    o.mus = f.musaf;
    o.motz = night && (p.shab || ((p.yt || p.rh || p.yk) && !f.yt && !f.rh && !f.shab));
    o.min = opt.minyan !== 'alone';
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
    const a = at(90.833), b = at(106.1);
    if (a === null) return { dawn: 300, rise: 360, noon: 720, set: 1080, rough: true };
    return { dawn: b === null ? noon - a - 72 : noon - b, rise: noon - a, noon, set: noon + a };
  }

  return { isLeap, toAbs, fromAbs, absOf, civil, monthDays, monthName, letters, hebrewDate, englishDate, parsha, day, tachanun, flags, test, occasions, sun, yearLength };
})();
if (typeof module !== 'undefined') module.exports = Cal;
