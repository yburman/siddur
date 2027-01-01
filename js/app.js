{
const $ = s => document.querySelector(s);
const view = $('#view'), tabs = $('#tabs'), sheet = $('#sheet'), toastEl = $('#toast');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ic = (d, cls = '') => `<svg class="svg ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  today: '<path d="M5 20.5V11a7 7 0 0 1 14 0v9.500zM5 16c3-1.800 5.500-1.300 7.500-.3S17 17 19 16"/><circle cx="12" cy="10.500" r="1.800"/>',
  library: '<path d="M12 6.500C10 5 7 4.700 4 5v13.500c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500V20"/>',
  options: '<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.300"/><circle cx="8.500" cy="17" r="2.300"/>',
  right: '<path d="M9 5l7 7-7 7"/>', left: '<path d="M15 5l-7 7 7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  mark: '<path class="fillable" d="M7 4.500h10V20l-5-3.800L7 20z"/>', focus: '<path d="M4 9V4.500h4.500M20 9V4.500h-4.500M4 15v4.500h4.500M20 15v4.500h-4.500"/>',
  psalms: '<path d="M7 4c-1 7 0 12 5 13 5-1 6-6 5-13M9.700 6v9.500M12 6v11M14.300 6v9.500M12 17v3M8.500 20.500h7"/>',
  candle: '<path d="M8 11h8v9.500H8zM5.500 20.500h13M12 11V8.700M12 3c1.700 2 2 3 2 3.900a2 2 0 0 1-4 0c0-.9.3-1.900 2-3.900z"/>',
  holiday: '<path d="M12 3l2.600 4.500h5.200L17.200 12l2.600 4.500h-5.200L12 21l-2.600-4.500H4.200L6.800 12 4.200 7.500h5.200z"/>',
  bless: '<path d="M6 4.500h12c0 5-1.500 8.500-6 9.500-4.500-1-6-4.500-6-9.500zM12 14v6M8 20.500h8M7 8.500h10"/>',
  day: '<circle cx="12" cy="12" r="4"/><path d="M12 3.500v2M12 18.500v2M3.500 12h2M18.500 12h2M6 6l1.400 1.400M16.600 16.600L18 18M18 6l-1.400 1.400M7.400 16.600L6 18"/>',
  bread: '<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.500-1 2.300-2 2.500V18H6v-4.500C5 13.300 4 12.500 4 11zM9 9.500l1 2M12.500 9l1 2.500M16 9.500l.8 2"/>',
  moon: '<path d="M19 14.500A7.500 7.500 0 1 1 10 5a6 6 0 0 0 9 9.500z"/>',
  down: '<path d="M6 9.500l6 6 6-6"/>',
  jump: '<g stroke="none"><circle cx="5" cy="6.500" r="2" fill="var(--gold)"/><circle cx="5" cy="12" r="2" fill="var(--blue)"/><circle cx="5" cy="17.500" r="2" fill="var(--plum)"/></g><path d="M10.500 6.500H20M10.500 12H20M10.500 17.500H17"/>',
  sun: '<path d="M3 18.500h18M6.500 18.500a5.500 5.500 0 0 1 11 0M12 5.500v3M4.500 10.500l2 1.700M19.500 10.500l-2 1.700M8 21.500h8"/>',
  way: '<circle cx="12" cy="12" r="8.500"/><path d="M15.800 8.200l-2.300 5.300-5.300 2.300 2.300-5.300z"/>',
  pin: '<path d="M12 21c4-4.500 6.500-7.700 6.500-11a6.500 6.500 0 0 0-13 0c0 3.300 2.500 6.500 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
  bolt: '<path d="M13 3.500L6 13.500h5.500L11 20.500l7-10h-5.500z"/>',
  stand: '<circle cx="12" cy="4.500" r="2"/><path d="M12 8v7M8.500 11h7M12 15l-2.500 6M12 15l2.500 6"/>', sit: '<circle cx="9" cy="4.500" r="2"/><path d="M9 8v6.500h6V21M9 10.500h4.500M5.500 9v9H9"/>', bow: '<circle cx="5.500" cy="9.500" r="2"/><path d="M8.500 9.500C12 7.500 15 9 15.500 12L16 21M10.500 9.500v5"/>',
  learn: '<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.700 2.200c-.9.5-1.300 1-1.300 2M12 16.600v.1"/>',
  people: '<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19c.3-4 2.500-6 5.500-6s5.200 2 5.500 6M15 5.800a3 3 0 0 1 0 5.400M17 13.500c2.200.7 3.400 2.500 3.500 5.500"/>'
};

/* ---------- State ---------- */
const DEFAULTS = { nusach: 'ash', minyan: 'alone', interlinear: true, english: true, translit: true, nekudot: true, notes: true, guide: true, size: 1, cal: 'auto', date: '', after: 'auto', afterDay: 0, isr: false, theme: 'auto', city: 'open', season: 'auto', natl: 'no', dew: 'auto', tefillin: 'auto', way: 'short', boruch: 'auto', ledavid: 'yes', mode: 'full', emerg: false, who: 'any' };
const zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return ''; } })();
const KEY = 'siddur.v1';
let S = { set: { ...DEFAULTS, isr: /Jerusalem|Tel_Aviv/.test(zone) }, marks: [], last: null, at: 0 };
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
{
  const old = read(KEY);
  if (old && old.set) S = { ...S, ...old, set: { ...S.set, ...old.set } };
}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private browsing: kept for this visit */ } };
const set = S.set;

/* The same things, kept in the reader's own private space so that they follow them between devices. */
let cloud = null;
const queue = new Map();
let pumping = false;
async function pump() {
  if (pumping || !cloud) return;
  pumping = true;
  while (queue.size) {
    const [id, val] = queue.entries().next().value;
    queue.delete(id);
    try { val === null ? await cloud.doc(id).delete() : await cloud.doc(id).set(val); } catch { /* still saved on this device */ }
  }
  pumping = false;
}
const push = (id, val) => { queue.set(id, val); pump(); };
let prefTimer, placeTimer;
function saveSettings() {
  S.at = Date.now();
  store();
  clearTimeout(prefTimer);
  prefTimer = setTimeout(() => push('settings', { ...S.set, at: S.at }), 800);
}
function savePlace() {
  store();
  clearTimeout(placeTimer);
  placeTimer = setTimeout(() => S.last && push('place', { ...S.last }), 4000);
}
const markId = m => 'mark-' + m.nus + '-' + m.id.replace(/[^a-z0-9]/gi, '-');
async function connect() {
  if (!window.claude || !claude.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const uid = db && user && await user.id();
    if (!uid) return;
    const col = db.collection('data/users/' + uid);
    const snap = await col.get();
    const docs = {};
    snap.docs.forEach(d => { docs[d.id] = d.data(); });
    let changed = false;
    if (docs.settings && docs.settings.at > S.at) {
      const { at, ...rest } = docs.settings;
      for (const k in DEFAULTS) if (k in rest) S.set[k] = rest[k];
      S.at = at;
      changed = true;
    }
    if (docs.place && (!S.last || docs.place.at > S.last.at)) { S.last = { ...docs.place }; changed = true; }
    for (const [id, m] of Object.entries(docs)) if (id.startsWith('mark-') && !S.marks.some(q => markId(q) === id)) {
      if (!(S.gone || []).includes(id)) { S.marks.push({ ...m }); changed = true; }
    }
    store();
    cloud = col;
    S.marks.forEach(m => { if (!docs[markId(m)]) push(markId(m), { ...m }); });
    (S.gone || []).forEach(id => { if (docs[id]) push(id, null); });
    pump();
    if (changed && route.name !== 'read') { theme(); render(true); }
  } catch { /* works from this device alone */ }
}

/* ---------- The day ---------- */
function clock() {
  Cal.setCity(set.city === 'walled');
  const t = new Date();
  let abs = Cal.absOf(t.getFullYear(), t.getMonth() + 1, t.getDate());
  const min = t.getHours() * 60 + t.getMinutes();
  if (set.afterDay && set.afterDay !== abs) { set.after = 'auto'; set.afterDay = 0; }
  if (set.cal === 'manual' && /^\d{4}-\d\d-\d\d$/.test(set.date)) { const [y, m, d] = set.date.split('-').map(Number); if (y > 1899 && y < 2200) abs = Cal.absOf(y, m, d); }
  const c = Cal.civil(abs), noon = new Date(c.y, c.m - 1, c.d, 12), off = -noon.getTimezoneOffset();
  const jan = -new Date(c.y, 0, 1).getTimezoneOffset(), jul = -new Date(c.y, 6, 1).getTimezoneOffset();
  const [lat, lon] = here() || ZONES[zone] || [40, Math.min(jan, jul) / 4];
  const sun = Cal.sun(c, lat, lon, off);
  const m = Service.moment(abs, min, sun, set.after === 'auto' ? '' : set.after);
  const day = Cal.day(m.heb, set.isr);
  // The last part of Yom Kippur belongs to Neilah
  if (day.yk && m.cur === 'mincha' && min >= sun.set - 75) m.cur = 'neilah';
  return { ...m, abs, min, sun, day };
}
// Where the reader is, if they chose to share it. Kept on this device only, and only for the time zone it was found in.
const here = () => (S.loc && S.loc.zone === zone ? S.loc.at : null);
function sunOn(abs) {
  const c = Cal.civil(abs), off = -new Date(c.y, c.m - 1, c.d, 12).getTimezoneOffset();
  const jan = -new Date(c.y, 0, 1).getTimezoneOffset(), jul = -new Date(c.y, 6, 1).getTimezoneOffset();
  return Cal.sun(c, ...(here() || ZONES[zone] || [40, Math.min(jan, jul) / 4]), off);
}
const zmanOf = abs => Zmanim.list(sunOn(abs), Cal.day(abs, set.isr), Cal.day(abs + 1, set.isr), set.isr);
const nextZman = now => (set.cal === 'manual' ? null : Zmanim.next([[-1440, zmanOf(now.abs - 1)], [0, zmanOf(now.abs)], [1440, zmanOf(now.abs + 1)]], now.min));
const hhmm = m => { m = Math.round(m); const h = Math.floor(m / 60) % 24; return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const opt = () => ({ isr: set.isr, nusach: set.nusach, minyan: set.minyan, city: set.city, season: set.season, natl: set.natl, dew: set.dew, boruch: set.boruch, ledavid: set.ledavid, tefillin: set.tefillin === 'yes' || (set.tefillin === 'auto' && !set.isr) });
function occasion(f) {
  const list = Cal.occasions(f, set.isr), p = f.shab ? Cal.parsha(f.abs, set.isr) : '';
  if (f.shab) list.unshift(p ? `Shabbat ${p}` : 'Shabbat');
  if (f.omer) list.push(`Day ${f.omer} of the Omer`);
  if (list.length) return list.slice(0, 2).join(' · ');
  if (f.dow === 5) return 'Eve of Shabbat';
  const w = Cal.parsha(f.abs + (6 - f.dow), set.isr);
  return w ? `Week of Parashat ${w}` : Cal.englishDate(f);
}
function greeting(f, now) {
  if (f.yt || f.rh) return f.rh ? 'Shana tova' : 'Chag sameach';
  if (f.yk) return 'Gmar chatima tova';
  if (f.shab) return 'Shabbat shalom';
  if (f.chm) return 'Moadim l’simcha';
  return now.min < 240 ? 'Good night' : now.min < 720 ? 'Good morning' : now.min < 1050 ? 'Good afternoon' : 'Good evening';
}
function serviceTitle(svc, abs) {
  const f = Cal.day(abs, set.isr);
  if (svc === 'maariv' && f.yk) return 'Kol Nidrei';
  if (svc === 'maariv' && f.shab) return 'Kabbalat Shabbat';
  return Service.ALL[svc][0];
}

/* ---------- Texts ---------- */
const books = {};
async function book(name) {
  if (books[name]) return books[name];
  const r = await fetch(`data/${name}.json`);
  if (!r.ok) throw new Error('text');
  return (books[name] = await r.json());
}

/* ---------- Routes ---------- */
// route: {name:'today'|'library'|'options'|'shelf'|'read', ...}
let route = { name: 'today' }, trail = [], ctx = null, focus = false;
const TOP = { today: 'Today', library: 'Library', options: 'Settings' };
function go(r, replace) {
  if (!replace) trail.push({ ...route, y: view.scrollTop });
  if (trail.length > 30) trail.shift();
  route = r;
  render();
  const h = '#' + (r.name === 'shelf' ? r.id : r.name);
  try { replace ? history.replaceState({ r }, '', h) : history.pushState({ r }, '', h); } catch { /* framed page without history */ }
}
function back() {
  const p = trail.pop() || { name: 'library' };
  focus = false;
  if (p.name === 'read' && p.ctx) ctx = p.ctx;
  route = p;
  render();
  view.scrollTop = p.y || 0;
  try { history.replaceState({ r: p }, '', '#' + (p.id || p.name)); } catch { /* as above */ }
}
addEventListener('popstate', e => {
  const r = e.state && e.state.r;
  if (sheet.open) sheet.close();
  focus = false;
  trail.pop();
  route = r || { name: TOP[location.hash.slice(1)] ? location.hash.slice(1) : 'today' };
  if (route.name === 'read' && !ctx) route = { name: 'today' };
  render();
});

function render(keep) {
  toastEl.classList.remove('on');
  const y = view.scrollTop;
  document.body.classList.toggle('focus', focus && route.name === 'read');
  drawTabs();
  ({ today: drawToday, library: drawLibrary, options: drawSettings, shelf: drawShelf, read: drawReader })[route.name](keep);
  if (route.name !== 'read') { view.scrollTop = keep ? y : 0; }
}
function drawTabs() {
  tabs.hidden = route.name === 'read';
  const cur = /^(zman|mizrach)$/.test(route.id) ? 'today' : route.name === 'shelf' ? 'library' : route.name;
  tabs.innerHTML = Object.entries(TOP).map(([k, t]) => `<button data-tab="${k}" ${cur === k ? 'aria-current="page"' : ''}>${ic(I[k])}<span>${t}</span></button>`).join('');
}
tabs.addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (b) go({ name: b.dataset.tab });
});

/* ---------- Today ---------- */
function lastInfo(now) {
  const l = S.last;
  if (!l || l.kind !== 'svc' || now.days[l.svc] !== l.abs) return null;
  return l;
}
function zmanCard(now) {
  const z = nextZman(now);
  if (!z && !zmanOf(now.abs).length) return '';
  return `<button class="zcard" data-shelf="zman"><span class="lead">${ic(I.sun)}</span><span class="txt"><small>${z ? `Next zman${z.w ? ` · ${z.w}` : ''}` : 'Zmanim'}</small><b>${z ? z.t : 'Times of the day'}</b></span>${z ? `<span class="at">${hhmm(z.at)}</span>` : ''}${ic(I.right)}</button>`;
}
function drawToday() {
  const now = clock(), f = now.day, l = lastInfo(now), others = Object.keys(f.yk ? { shacharit: 1, mincha: 1, neilah: 1, maariv: 1 } : Service.NAMES).filter(k => k !== now.cur);
  const n = Service.ALL[now.cur];
  view.innerHTML = `<div class="wrap today">${wayMini()}<header><p class="hdate" lang="he">${Cal.hebrewDate(f)}</p><h1>${greeting(f, now)}</h1><p class="occasion">${esc(occasion(f))}</p></header>
    ${zmanCard(now)}
    <button class="window" data-svc="${now.cur}" aria-label="Open ${serviceTitle(now.cur, now.days[now.cur])}, the current service">${Arch.big(now.cur, Cal.fromAbs(now.days.maariv).d)}<span class="label"><b>${serviceTitle(now.cur, now.days[now.cur])}</b><span lang="he">${n[1]}</span>${modeNow() === 'full' ? '' : `<i class="mode">${modeNow() === 'min' ? 'Emergency Minimum' : 'Speed Mode'}</i>`}</span></button>
    <div class="tiles">${others.map(k => `<button class="tile" data-svc="${k}">${Arch.small(k, Cal.fromAbs(now.days.maariv).d)}<span><b>${Service.ALL[k][0]}</b><span>${Service.ALL[k][2]}</span></span></button>`).join('')}</div>
    <button class="continue" data-continue><span><b>Continue davening</b><span>${l ? `${serviceTitle(l.svc, l.abs)} · ${esc(l.t)}` : `${serviceTitle(now.cur, now.days[now.cur])}, from the beginning`}</span></span>${ic(I.right)}</button></div>`;
  listen();
}

/* ---------- Library ---------- */
const HOLIDAYS = [
  ['rh', 'Rosh Hashanah', 'רֹאשׁ הַשָּׁנָה', 7, 1], ['yk', 'Yom Kippur', 'יוֹם כִּפּוּר', 7, 10], ['suk', 'Sukkot', 'סֻכּוֹת', 7, 15], ['chms', 'Chol HaMoed Sukkot', 'חֹל הַמּוֹעֵד סֻכּוֹת', 7, 17], ['sa', 'Shemini Atzeret', 'שְׁמִינִי עֲצֶרֶת', 7, 22],
  ['chan', 'Chanukah', 'חֲנֻכָּה', 9, 25], ['pur', 'Purim', 'פּוּרִים', 0, 14], ['pes', 'Pesach', 'פֶּסַח', 1, 15], ['chmp', 'Chol HaMoed Pesach', 'חֹל הַמּוֹעֵד פֶּסַח', 1, 17], ['shv', 'Shavuot', 'שָׁבוּעוֹת', 3, 6],
  ['rc', 'Rosh Chodesh', 'רֹאשׁ חֹדֶשׁ', -1, 0], ['fast', 'Fast days', 'תַּעֲנִית', -2, 0], ['av9', 'Tisha B’Av', 'תִּשְׁעָה בְּאָב', -3, 0]
];
const EXTRA = {
  suk: ['kiddushyt', 'sukkah', 'kiddushytday', 'lulav', 'hallel', 'hoshanot', 'musaf-yt', 'eruvtav', 'bentch'], chms: ['sukkah', 'lulav', 'hallel', 'hoshanot', 'musaf-yt', 'bentch'], sa: ['kiddushyt', 'kiddushytday', 'hallel', 'yizkor', 'geshem', 'musaf-yt', 'bentch'],
  chan: ['chanlight', 'hallel', 'bentch'], pur: ['megillah', 'bentch'], pes: ['kiddushyt', 'kiddushytday', 'hallel', 'tal', 'musaf-yt', 'omer', 'bentch'], chmp: ['hallel', 'musaf-yt', 'omer', 'bentch'], shv: ['kiddushyt', 'kiddushytday', 'hallel', 'musaf-yt', 'bentch'],
  rc: ['hallel', 'musaf-rc', 'barchinafshi', 'bentch'], fast: ['selichot', 'avinu'], av9: ['eicha', 'haftarah'],
  rh: ['nedarim', 'candles', 'kiddushrh', 'simanim', 'amida-rh', 'avinu', 'shofar', 'musaf-rh', 'kiddushytday', 'tashlich', 'ledavid', 'bentch'], yk: ['candlesyk', 'kolnidrei', 'amida-yk', 'avinu', 'yizkor', 'musaf-yk', 'neilah', 'neilahend', 'havdalahyt']
};
// A few prayers belong to the day before or after the holiday
const NEAR = { nedarim: -1, eruvtav: -1, havdalahyt: 1 };
function nextDay(id, m, d, from) {
  if (id.startsWith('chm') && set.isr) d--;
  if (id === 'rc') { let a = from; while (!Cal.day(a, set.isr).rc) a++; return a; }
  if (id === 'fast') { let a = from; while (!Cal.day(a, set.isr).fast) a++; return a; }
  if (id === 'av9') { let a = from; while (!Cal.day(a, set.isr).av9) a++; return a; }
  const y = Cal.fromAbs(from).y;
  for (const q of [y, y + 1]) {
    const a = Cal.toAbs(q, id === 'pur' ? (Cal.isLeap(q) ? 13 : 12) : m, id === 'pur' && set.city === 'walled' ? 15 : d);
    const span = { suk: 1, chms: set.isr ? 5 : 4, chan: 7, pes: 6, chmp: set.isr ? 4 : 3 }[id] || 0;
    if (a + span >= from) return Math.max(a, from);
  }
}
const longDate = a => { const c = Cal.civil(a); return new Date(c.y, c.m - 1, c.d).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }); };
const head = (t, he, bk) => `<header class="head">${bk ? `<button class="back" data-back aria-label="Back">${ic(I.left)}</button>` : ''}<h1>${t}</h1>${he ? `<p lang="he">${he}</p>` : ''}<div class="rule"></div></header>`;
const row = (attr, t, small, he) => `<button class="row" ${attr}><span class="txt"><b>${t}</b>${small ? `<small>${small}</small>` : ''}</span>${he ? `<span lang="he">${he}</span>` : ''}${ic(I.right)}</button>`;
const card = (attr, color, icon, title, small, he) => `<button class="row c-${color}" ${attr}><span class="lead">${icon}</span><span class="txt"><b>${title}</b><small>${small}</small></span>${he ? `<span lang="he">${he}</span>` : ''}${ic(I.right)}</button>`;
// The next ordinary weekday, so that the daily services can always be opened
function weekday(abs) { for (;;) { const f = Cal.day(abs, set.isr); if (!f.shab && !f.yt && !f.rh && !f.yk) return abs; abs++; } }
function drawLibrary() {
  const now = clock(), moon = Cal.fromAbs(now.days.maariv).d;
  const say = { shacharit: 'Morning, the longest of the three', mincha: 'Afternoon, before sunset', maariv: 'Evening, after dark' };
  const daily = Object.keys(say).map(k => card(`data-svc="${k}" data-abs="${weekday(now.days[k])}"`, 'arch', Arch.small(k, moon), Service.NAMES[k][0], say[k], Service.NAMES[k][1])).join('');
  const shelf = (id, c, i, title, small) => card(`data-shelf="${id}"`, c, ic(I[i]), title, small);
  view.innerHTML = `<div class="wrap">${head('Library', 'סִפְרִיָּה')}
    <section class="group"><h2>Every day</h2><div class="list shelf">${daily}${card('data-page="bentch"', 'clay', ic(I.bread), 'Birkat Hamazon', 'After a meal, with Shir Hamaalot and the zimun')}${card('data-page="bedtime" data-on="maariv"', 'blue', ic(I.moon), 'Bedtime Shema', 'The last words before sleep')}${shelf('zman', 'gold', 'sun', 'Zmanim', 'The times of the day, and what each is for')}${shelf('mizrach', 'clay', 'way', 'Facing Jerusalem', 'Which way to stand for the Amidah')}</div></section>
    <section class="group"><h2>Special days</h2><div class="list shelf">${shelf('shabbat', 'gold', 'candle', 'Shabbat', 'From candles to Havdalah')}${shelf('holidays', 'plum', 'holiday', 'Holidays', 'Festivals, fasts and Rosh Chodesh')}</div></section>
    <section class="group"><h2>More</h2><div class="list shelf">${shelf('psalms', 'blue', 'psalms', 'Psalms and Shema', 'All 150 psalms, and the Shema')}${shelf('blessings', 'sage', 'bless', 'Blessings', 'Food, travel, bedtime and more')}${shelf('learn', 'plum', 'learn', 'How davening works', 'Kaddish, minyan, customs and the calendar')}${shelf('bookmarks', 'clay', 'mark', 'Bookmarks', S.marks.length ? `${S.marks.length} saved` : 'Prayers you save')}</div></section></div>`;
}
const SHELF_HEAD = { mizrach: ['Facing Jerusalem', 'מִזְרָח'], zman: ['Zmanim', 'זְמַנֵּי הַיּוֹם'], psalms: ['Psalms and Shema', 'תְּהִלִּים וּשְׁמַע'], bookmarks: ['Bookmarks', 'סִימָנִיּוֹת'], shabbat: ['Shabbat', 'שַׁבָּת'], holidays: ['Holidays', 'חַגִּים וּמוֹעֲדִים'], blessings: ['Blessings', 'בְּרָכוֹת'], learn: ['How davening works', 'סֵדֶר הַתְּפִלָּה'] };
async function drawShelf(keep) {
  const id = route.id, y = view.scrollTop, me = route;
  const h = HOLIDAYS.find(q => q[0] === id);
  const g = id.startsWith('g:') && GUIDES.find(q => 'g:' + q.id === id);
  const top = h ? head(h[1], h[2], 1) : g ? head(g.t, g.h, 1) : head(...SHELF_HEAD[id], 1);
  const put = body => { if (route === me) { view.innerHTML = `<div class="wrap">${top}${body}</div>`; if (keep) view.scrollTop = y; } };
  if (id === 'zman') { put(zmanBody()); return; }
  if (id === 'mizrach') { put(wayBody()); listen(); return; }
  if (id === 'bookmarks') {
    put(S.marks.length ? `<div class="list">${[...S.marks].reverse().map(m => row(`data-mark="${esc(markId(m))}"`, esc(m.t), m.id.startsWith('ps:') ? 'Psalms' : m.nus === 'em' ? 'Edot HaMizrach' : 'Ashkenaz', esc(m.h || ''))).join('')}</div>` : `<div class="empty">${ic(I.mark)}<p>Tap the ribbon while you read and the prayer you are in will be kept here.</p></div>`);
    return;
  }
  if (id === 'psalms') {
    put(`<div class="group"><div class="list">${row('data-page="shema"', 'Shema', 'Morning and evening', 'שְׁמַע')}</div></div><div class="group"><h2>Psalms</h2><div class="grid">${Array.from({ length: 150 }, (_, i) => `<button data-psalm="${i + 1}" aria-label="Psalm ${i + 1}">${i + 1}</button>`).join('')}</div></div>`);
    return;
  }
  if (id === 'learn') { put(`<div class="list">${GUIDES.map(q => row(`data-shelf="g:${q.id}"`, q.t, q.small)).join('')}</div>`); return; }
  const now = clock();
  if (id === 'holidays') {
    const rows = HOLIDAYS.map(q => [q, nextDay(q[0], q[3], q[4], now.heb)]).sort((a, b) => a[1] - b[1]);
    put(`<div class="list">${rows.map(([q, a]) => row(`data-shelf="${q[0]}"`, q[1], (a === now.heb ? 'Today' : longDate(a)), q[2])).join('')}</div>`);
    return;
  }
  let b;
  try { b = await book(set.nusach); } catch { put(fail()); return; }
  if (g) { put(`<div class="article">${guideBody(g.body, b, now)}</div>`); return; }
  const pageRow = (p, abs, svc) => b.pages[p] ? row(`data-page="${p}" data-abs="${abs}" data-on="${svc}"`, b.pages[p].t, '', b.pages[p].h) : '';
  const svcRow = (s, abs) => row(`data-svc="${s}" data-abs="${abs}"`, s === 'shacharit' && Cal.day(abs, set.isr).musaf ? 'Shacharit and Musaf' : s === 'maariv' && Cal.day(abs, set.isr).shab && !Cal.day(abs, set.isr).yk ? 'Kabbalat Shabbat and Maariv' : s === 'maariv' && Cal.day(abs, set.isr).yk ? 'Kol Nidrei and Maariv' : Service.ALL[s][0], `${Service.ALL[s][2]} service`, Service.ALL[s][1]);
  const onOf = p => /^musaf|kedusha-mus|^geshem$|^tal$/.test(p) ? 'musaf' : /kiddushyt$|kiddushrh|kiddush$|candles|bedtime|omer|havdalah|simanim|kolnidrei|chanlight|eicha|veyiten/.test(p) ? 'maariv' : /^neilah/.test(p) ? 'neilah' : p === 'tashlich' ? 'mincha' : 'shacharit';
  if (h) {
    const abs = nextDay(h[0], h[3], h[4], now.heb);
    const date = `<p class="note">${longDate(abs)}${h[0] === 'fast' || h[0] === 'rc' ? ` · ${esc(occasion(Cal.day(abs, set.isr)).split(' · ')[0])}` : ''}. Evening services belong to the night before.</p>`;
    put(`${date}<div class="group"><h2>Services</h2><div class="list">${['maariv', 'shacharit', 'mincha', ...(id === 'yk' ? ['neilah'] : [])].map(s => svcRow(s, abs)).join('')}</div></div>${EXTRA[id] ? `<div class="group"><h2>For the day</h2><div class="list">${EXTRA[id].map(p => pageRow(p, abs + (NEAR[p] || 0), onOf(p))).join('')}</div></div>` : ''}`);
    return;
  }
  const sat = now.heb + ((6 - now.day.dow) % 7);
  put(SHELVES[id].map(([t, ids]) => `<div class="group"><h2>${t}</h2><div class="list">${ids.map(p => p[0] === '@' ? svcRow(p.slice(1).replace('+1', ''), sat + p.endsWith('+1')) : pageRow(p, id === 'shabbat' ? sat + (p === 'havdalah' || p === 'veyiten' ? 1 : 0) : now.heb, id === 'shabbat' ? onOf(p) : now.cur)).join('')}</div></div>`).join(''));
}
/* The times of the day, each with its explanation folded under it */
function zmanBody() {
  const now = clock(), L = zmanOf(now.abs), z = nextZman(now), auto = set.cal !== 'manual', loc = here();
  const past = at => auto && at <= now.min, isNext = q => z && z.shift === 0 && z.id === q.id;
  const src = s => srcLong(s.replace(/\bPH\b/, 'Peninei Halakhah, Prayer').replace(/\bPH /g, ''));
  const item = q => `<details class="zman${past(q.two ? Math.max(...q.two.map(x => x[1])) : q.at) ? ' past' : ''}${isNext(q) ? ' next' : ''}" name="zman"><summary><span class="txt"><b>${q.t}</b><small>${q.n}</small><bdi lang="he">${q.h}</bdi></span><span class="at">${isNext(q) ? '<i class="chip">Next</i>' : ''}${q.two ? q.two.map(([w, at]) => `<span>${hhmm(at)}<small>${w}</small></span>`).join('') : `<span>${hhmm(q.at)}</span>`}</span>${ic(I.down)}</summary><div>${q.d}${(q.also || []).length ? `<dl>${q.also.map(([k, at]) => `<div><dt>${k}</dt><dd>${hhmm(at)}</dd></div>`).join('')}</dl>` : ''}<p class="src">${src(q.s)}</p></div></details>`;
  const place = `<div class="zplace"><p>${loc ? 'Worked out for your location.' : `Estimated from your time zone${ZONES[zone] ? `, for ${esc(zone.split('/').pop().replace(/_/g, ' '))}` : ''}. Elsewhere in the zone it can be off by many minutes.`}</p><div class="modes"><button data-locate>${ic(I.pin)}${loc ? 'Update my location' : 'Use my location'}</button>${loc ? '<button data-unlocate>Stop using it</button>' : ''}</div><p class="src">Your location is kept only on this device.</p></div>`;
  if (!L.length) return `${place}<div class="empty">${ic(I.sun)}<p>The sun does not rise or set here today, so these times cannot be worked out. Ask a rabbi what to follow.</p></div>`;
  const hour = Math.round((now.sun.set - now.sun.rise) / 12);
  return `<p class="note">${longDate(now.abs)}. Tap a time to see what it is for.</p>${['Morning', 'Afternoon', 'Evening'].map(g => `<section class="group"><h2>${g}</h2><div class="list">${L.filter(q => q.g === g).map(item).join('')}</div></section>`).join('')}
    <details class="fold"><summary><span>What is a seasonal hour?</span>${ic(I.down)}</summary><p class="note">Jewish law divides the daylight into twelve equal parts, in summer and winter alike. Each part is a <i>shaah zmanit</i>, a seasonal hour. Today it is ${hour} minutes long, counted from sunrise to sunset.</p></details>
    ${place}<p class="est">Good to a minute or two at sea level, and a few more for dawn in a northern summer. Mountains, tall buildings and weather are not counted, so leave a few minutes to spare, and use your community’s calendar for Shabbat and fasts. No rabbi has reviewed this page.</p>`;
}
function locate() {
  const no = 'Your location is not available here';
  if (!navigator.geolocation) return toast(no);
  toast('Finding your location');
  navigator.geolocation.getCurrentPosition(p => {
    // About a kilometre is close enough for the times and the direction
    S.loc = { zone, at: [p.coords.latitude, p.coords.longitude].map(q => Math.round(q * 100) / 100) };
    store();
    if (route.name !== 'read') render(true);
    else if (ctx) { document.querySelectorAll('.face').forEach(q => { q.outerHTML = wayLine(); }); if (sheet.open && sheet.querySelector('.way')) waySheet(); }
    toast('Set for your location');
  }, e => toast(e.code === 1 ? 'Location is turned off for this app' : no), { maximumAge: 600000, timeout: 15000 });
}
/* ---------- Which way Jerusalem is ---------- */
// null: too little is known. {near}: the reader is in Jerusalem, or too close for a place rounded to a kilometre.
function wayOf() {
  const mine = here(), at = mine || ZONES[zone];
  if (!at) return null;
  const km = Way.km(at);
  if (mine && km < 5) return { near: true };
  // A time zone spans hundreds of miles, so close to Israel it says nothing about the direction
  if (!mine && km < 700) return null;
  const short = Way.short(at), flat = Way.flat(at);
  return { at, mine: !!mine, short, flat, b: set.way === 'flat' ? flat : short, two: Math.abs(Way.turn(short - flat + 180) - 180) >= 4 };
}
const deg = d => Math.round(d) % 360;
// The dial. The phone's compass turns everything in .spin; until it is on, north is at the top.
function rose(w, big) {
  const ring = big ? Array.from({ length: 72 }, (_, i) => `<path class="${i % 18 ? 'tick' : 'tick main'}" d="M50 ${i % 6 ? 7.5 : 6}V10" transform="rotate(${i * 5} 50 50)"/>`).join('') + ['N', 'E', 'S', 'W'].map((c, i) => `<g transform="rotate(${i * 90} 50 50)"><text x="50" y="20" class="${i ? '' : 'north'}">${c}</text></g>`).join('') : '<path class="nmark" d="M50 5v17"/>';
  const other = big && w && w.two ? `<path class="other" d="M50 50V24" transform="rotate(${set.way === 'flat' ? w.short : w.flat} 50 50)"/>` : '';
  const hand = w && !w.near ? `${other}<g class="hand" transform="rotate(${w.b} 50 50)">${big ? '<path d="M50 62V26"/><path class="tip" d="M50 12l6.500 16-6.500-3.500-6.500 3.500z"/>' : '<path class="tip" d="M50 14l17 56-17-11-17 11z"/>'}</g>` : `<path class="arch" d="M36 66V46a14 14 0 0 1 28 0v20z"/>`;
  return `<svg class="rose${big ? ' big' : ''}" viewBox="0 0 100 100" aria-hidden="true"><circle class="face-of" cx="50" cy="50" r="${big ? 46 : 47}"/><g class="spin" style="transform:rotate(${-compass.turned}deg)">${ring}${hand}</g>${big ? '<circle class="hub" cx="50" cy="50" r="2.200"/>' : ''}</svg>`;
}
const wayText = w => !w ? 'Set your location to see the way' : w.near ? 'You are in or near Jerusalem' : `Jerusalem is ${Way.word(w.b)} of here, ${deg(w.b)}° from north`;
function wayMini() {
  const w = wayOf();
  return `<button class="mini" data-shelf="mizrach" aria-label="Facing Jerusalem. ${wayText(w)}">${rose(w)}<span>Jerusalem</span></button>`;
}
function wayLine() {
  const w = wayOf();
  return `<button class="face" data-face>${rose(w)}<span>Face Jerusalem${w && !w.near ? `: <b>${Way.word(w.b)}</b>` : ''}</span></button>`;
}
function dial(w) {
  if (!w) return `<div class="way">${rose(null, true)}<p class="bear"><b>Where are you?</b><span>${ZONES[zone] ? 'Your time zone is too close to Jerusalem to tell the direction from it.' : 'Your time zone does not say enough.'} Use your location to see the way.</span></p></div>`;
  if (w.near) return `<div class="way">${rose(w, true)}<p class="bear"><b>You are in or near Jerusalem</b><span>Face the Temple Mount. This is too close for the dial to point to it.</span></p></div>`;
  return `<div class="way"><div class="dial"><i class="top" aria-hidden="true"></i>${rose(w, true)}</div><p class="bear"><b>${Way.word(w.b).replace(/^./, c => c.toUpperCase())}</b><span>${deg(w.b)}° clockwise from north</span></p><p class="turn" role="status"></p>
    <p class="hold"></p><div class="modes"><button data-compass>${ic(I.way)}Use my phone’s compass</button></div></div>`;
}
const wayPlace = w => `<div class="zplace"><p>${here() ? 'Worked out for your location.' : ZONES[zone] && w ? `Estimated from your time zone, for ${esc(zone.split('/').pop().replace(/_/g, ' '))}. Your own location is more exact.` : ''}</p><div class="modes"><button data-locate>${ic(I.pin)}${here() ? 'Update my location' : 'Use my location'}</button></div><p class="src">Your location is kept only on this device.</p></div>`;
function wayBody() {
  const w = wayOf();
  const two = !w || w.near || !w.two ? '' : `<section class="group"><h2>Which line to follow</h2><div class="list"><div class="set">${seg('way', [['short', `Over the globe, ${deg(w.short)}°`], ['flat', `On a flat map, ${deg(w.flat)}°`]])}<small>The arrow follows your choice, and the dotted line shows the other. Authorities differ, so follow your community or ask a rabbi.</small></div></div></section>`;
  return `<p class="note">For the Amidah, stand facing Jerusalem. For most of the rest you may face any way.</p>${dial(w)}${wayPlace(w)}${two}
    <details class="fold"><summary><span>Why are there two directions?</span>${ic(I.down)}</summary><p class="note"><b>Over the globe</b> is the shortest path, the way a plane flies. From North America it starts out toward the northeast. The Shulchan Aruch HaRav measures this way.</p><p class="note"><b>On a flat map</b> is the straight line you would draw on a wall map. From North America it runs close to due east. This is how the Levush is usually understood, and many people simply face east.</p><p class="note">The Aruch HaShulchan says you need not be exact: leaning a little toward the Land of Israel is enough, with your heart on Jerusalem.</p><p class="src">Shulchan Aruch HaRav, Orach Chayim 94:2; Mishnah Berurah 94:11; Aruch HaShulchan, Orach Chayim 94:8–9. How the Levush is understood is from Chabad.org and Hakirah, volume 11. The Levush itself was not checked.</p></details>
    <details class="fold"><summary><span>When you cannot face that way</span>${ic(I.down)}</summary><p class="note"><b>In a synagogue</b>, face the way everyone is standing. If that is not toward Jerusalem, turn only your head.</p><p class="note"><b>If you do not know the way</b>, direct your heart to your Father in Heaven. You do not repeat the prayer if you were wrong.</p><p class="note"><b>If you already began the wrong way</b>, keep your feet where they are and turn your face if you can. In a synagogue, some say to turn around to match everyone else.</p><p class="note"><b>In Israel</b>, face Jerusalem. <b>In Jerusalem</b>, face the Temple Mount.</p><p class="src">Shulchan Arukh, Orach Chayim 94:1–3; Mishnah Berurah 94:9–10; Peninei Halakhah, Prayer 17:3.</p></details>
    <p class="est">The dial allows for the gap between a compass’s north and true north. Metal, magnets and phone cases can throw a compass off. No rabbi has reviewed this page.</p>`;
}
function waySheet() {
  const w = wayOf();
  sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">Facing Jerusalem</h2><button class="icon" data-close aria-label="Close">${ic(I.close)}</button></div><div class="sheet-body">${dial(w)}${wayPlace(w)}</div>`;
  if (!sheet.open) sheet.showModal();
  listen();
}
/* The phone's compass. want: the reader turned it on. at: the last true heading, or null. turned: the same without jumps at north. */
const compass = { want: false, on: false, at: null, turned: 0, rough: false };
const EV = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation';
function heard(e) {
  if (!document.querySelector('.rose')) { removeEventListener(EV, heard); compass.on = false; return; }
  const ios = typeof e.webkitCompassHeading === 'number';
  if (ios ? e.webkitCompassAccuracy < 0 : e.alpha === null || !(e.absolute || EV === 'deviceorientationabsolute')) return;
  const w = wayOf();
  if (!w || w.near) return;
  const first = compass.at === null, side = (screen.orientation && screen.orientation.angle) || 0;
  compass.at = Way.turn((ios ? e.webkitCompassHeading : 360 - e.alpha) + side + Way.declination(w.at));
  compass.rough = ios && e.webkitCompassAccuracy > 25;
  compass.turned += Way.turn(compass.at - compass.turned + 180) - 180;
  if (first) S.compass = true, store();
  point(w);
}
function point(w) {
  document.querySelectorAll('.spin').forEach(q => { q.style.transform = `rotate(${-compass.turned}deg)`; });
  const box = document.querySelector('.way .dial');
  if (!box) return;
  const off = Way.turn(w.b - compass.at + 180) - 180, was = box.classList.contains('hit'), hit = Math.abs(off) <= (was ? 9 : 6);
  const say = (q, t) => { const el = box.parentNode.querySelector(q); if (el.textContent !== t) el.textContent = t; };
  box.classList.add('live');
  box.classList.toggle('hit', hit);
  say('.turn', hit ? 'You are facing Jerusalem' : Math.abs(off) > 150 ? 'Turn around' : off > 0 ? 'Turn right' : 'Turn left');
  say('.hold', compass.rough ? 'The compass is unsure. Move the phone in a figure eight.' : 'Hold the phone flat, with its top pointing away from you.');
  box.parentNode.querySelector('.modes').hidden = true;
}
// Called whenever a dial comes on the screen
function listen() {
  const hold = document.querySelector('.way .hold'), w = wayOf();
  if (hold) hold.textContent = 'North is at the top. Face north, then turn to follow the arrow.';
  // It worked here before, so try again. An iPhone may stay silent until the button is tapped, and then the button is still there.
  if (S.compass) compass.want = true;
  if (!compass.want) return;
  if (!compass.on) { addEventListener(EV, heard); compass.on = true; }
  if (compass.at !== null && w && !w.near) point(w);
}
async function startCompass() {
  const no = 'No compass was found on this device';
  if (typeof DeviceOrientationEvent === 'undefined') return toast(no);
  try {
    // An iPhone asks the reader first, and only after a tap
    if (DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return toast('The compass is turned off for this app');
  } catch { return toast(no); }
  compass.want = true;
  listen();
  setTimeout(() => { if (compass.at === null) { compass.want = compass.on = false; removeEventListener(EV, heard); toast(no); } }, 2500);
}
const fail = () => `<div class="wait"><p>The text did not load. Check your connection.</p><button class="btn" data-retry>Try again</button></div>`;

/* ---------- Reader ---------- */
// ctx: {kind:'svc'|'one'|'ps', svc, abs, on, ids, i, nus}
// mode: 'full' | 'speed' | 'min'. Left out, it follows Settings. A choice made while reading lasts for that service.
const modeNow = () => (set.mode !== 'speed' ? 'full' : set.emerg ? 'min' : 'speed');
const clockFor = (svc, abs) => { const now = clock(); return Speed.times(svc, { ...now, live: set.cal === 'auto' && now.days[svc] === abs && (svc !== 'shacharit' || !now.night) }); };
function openService(svc, abs, at, n, y, own, replace) {
  const mode = own || modeNow(), sp = mode === 'full' ? null : Speed.build(abs, svc, { ...opt(), who: set.who }, mode === 'min', clockFor(svc, abs).st);
  const ids = sp ? sp.ids : Service.pages(abs, svc, opt());
  let i = !at ? 0 : ids[n] && ids[n].id === at ? n : ids.findIndex(x => x.id === at);
  i = Math.max(0, i);
  ctx = { kind: 'svc', svc, abs, on: svc, ids, sp, mode, own, i, to: at && ids[i].id === at ? { i, y: y || 0 } : null };
  go({ name: 'read' }, replace);
}
function openPage(id, abs, on, nus) {
  const now = clock();
  ctx = { kind: 'one', abs: abs || now.heb, on: on || now.cur, ids: [{ id }], i: 0, nus };
  go({ name: 'read' });
}
function openPsalm(n) {
  ctx = { kind: 'ps', ids: Array.from({ length: 150 }, (_, i) => ({ id: 'ps:' + (i + 1) })), i: n - 1 };
  go({ name: 'read' });
}
const psTitle = n => [`Psalm ${n}`, `תהלים ${Cal.letters(n)}`];
// A title in the reader: the Hebrew name large, the English name small below it
const names = (tag, en, he) => he ? `<${tag} lang="he">${he}</${tag}><p class="eng">${en}</p>` : `<${tag}>${en}</${tag}>`;
function titleOf(b, id) {
  if (id.startsWith('ps:')) return psTitle(+id.slice(3));
  const p = b.pages[id];
  return [p.t, p.h];
}
// The part of the service a page belongs to. The repetition, a Kedushah or a Kaddish goes with whatever it follows.
function partOf(me, i) {
  if (me.sp) return me.ids[i].b;
  const id = me.ids[i].id, seq = me.ids;
  if (me.svc === 'neilah' && (id === 'ashrei' || id === 'mi-shab1')) return 'open';
  if (me.svc === 'shacharit' && id !== 'shabpsalms' && i < seq.findIndex(x => x.id === 'baruch')) return 'prep';
  if (i && /^kedusha|^halfkad$|^repeat$|^duchan$|^kaddishy$/.test(id)) return partOf(me, i - 1);
  // The full Kaddish closes the service, or closes Hallel or the Amidah when more is still to come
  if (i && id === 'kadshalem') return seq[i + 1] && !/^(close|home)$/.test(partOf(me, i + 1)) ? partOf(me, i - 1) : 'close';
  const p = PART_OF[id] || 'close';
  if (id === 'torahreturn' && PART_OF[seq[i - 1].id] === 'close') return 'close';
  if (i && id === 'avinu' && me.svc === 'neilah') return 'close';
  return p === 'welcome' && !Cal.day(me.abs, set.isr).shab ? 'open' : p;
}
const isWeekAmidah = id => /^amida-(sh|mi|ar)$/.test(id);
let watch = null;
async function drawReader() {
  const me = ctx, nus = me.nus || set.nusach, ps = me.kind === 'ps', svc = me.kind === 'svc';
  view.innerHTML = '<div class="wait"><p>Opening the page…</p></div>';
  view.scrollTop = 0;
  let b;
  try { b = await book(ps ? 'psalms' : nus); } catch { if (route.name === 'read' && ctx === me) view.innerHTML = `<div class="wrap">${head('Siddur', '', 1)}${fail()}</div>`; return; }
  if (route.name !== 'read' || ctx !== me) return;
  me.out = [];
  me.pose = '';
  const gaps = svc && !me.sp && set.guide && set.minyan === 'alone' ? leftOut(me) : {};
  const name = svc ? me.sp ? Service.ALL[me.svc][0] : serviceTitle(me.svc, me.abs) : ps ? 'Psalms' : 'Library';
  const section = (i, tag) => {
    const cur = me.ids[i], id = cur.id, [t0, h] = titleOf(b, id), t = cur.t || t0, o = { i, id, t, h, num: cur.num, subs: [], part: svc ? partOf(me, i) : '' };
    me.out.push(o);
    const body = ps ? (set.notes ? `<p class="note">${PSALM_NOTES[i]}</p>` : '') + psalmBody(b[i]) : pageBody(b, b.pages[id], cur, me, o, svc ? 'h4' : 'h2');
    return `<section class="sec" id="s${i}" data-id="${id}"><header class="title">${names(tag, t, h)}<div class="rule"></div>${ps ? '' : chips(b.pages[id], id, nus, me)}</header>${body}</section>${skipLine(gaps[i], b, o.gone)}`;
  };
  let body = '';
  if (svc) {
    const seen = new Set(), day = Cal.day(me.abs, set.isr);
    const intro = me.svc === 'maariv' && day.yk ? 'kolnidrei' : me.svc === 'maariv' && day.shab ? 'kabshab' : me.svc === 'shacharit' && day.shab ? 'shabshacharit' : me.svc;
    const other = clock().days[me.svc] !== me.abs;
    body = me.sp ? speedIntro(me, b, other) : `<header class="intro">${Arch.small(me.svc, Cal.fromAbs(me.abs).d)}${names('h1', name, Translit.display(Service.ALL[me.svc][1], set.nekudot))}${other ? `<p class="when">For ${longDate(me.svc === 'maariv' ? me.abs - 1 : me.abs)}</p>` : ''}${set.notes ? `<p class="note">${INTRO[intro]}</p>` : ''}${me.own ? '<div class="modes"><button data-mode="speed">Back to Speed Mode</button></div>' : ''}</header>${skipLine(gaps[-1], b)}`;
    for (let i = 0; i < me.ids.length;) {
      const p = partOf(me, i), P = PARTS[p];
      let inner = '', first = i;
      while (i < me.ids.length && partOf(me, i) === p) inner += section(i++, 'h3');
      body += `<div class="part c-${P.c}" data-first="${first}"><header class="band">${me.sp && me.ids[first].num ? `<span class="num" aria-label="Section ${me.ids[first].num} of ${me.sp.total}">${me.ids[first].num}</span>` : ''}${names('h2', P.t, Translit.display(P.h + (isWeekAmidah(me.ids[first].id) ? ' · שְׁמוֹנֶה עֶשְׂרֵה' : ''), set.nekudot))}${set.notes && !seen.has(p) ? `<p class="note">${P.n}</p>` : ''}</header><div class="page">${inner}</div></div>`;
      seen.add(p);
    }
    if (me.sp) body += speedOutro(me, b);
  } else body = `<div class="part"><div class="page">${section(me.i, 'h1')}</div></div>`;
  const has = ps || svc || me.out[0].subs.length > 1;
  const nb = (j, cls, word, icon) => me.ids[j] ? `<button class="${cls}" data-step="${j}">${cls === 'prev' ? ic(icon) : ''}<span><small>${word}</small><b>${titleOf(b, me.ids[j].id)[0]}</b></span>${cls === 'next' ? ic(icon) : ''}</button>` : `<button class="none" tabindex="-1" aria-hidden="true"></button>`;
  const end = `<button class="next" data-done><span><small>${svc ? 'Finished' : 'Done'}</small><b>${svc ? 'Back to Today' : 'Back to Library'}</b></span>${ic(I.right)}</button>`;
  view.innerHTML = `<div class="reader ${set.nekudot ? '' : 'nonik'} ${set.minyan === 'follow' ? 'follow' : ''}" style="--size:${set.size}">
    <div class="unfocus"><button class="icon" data-focus aria-label="Leave focus mode">${ic(I.close)}</button><span class="now"></span>${has ? `<button class="icon jump" data-contents aria-label="Jump to a part" aria-haspopup="dialog">${ic(I.jump)}</button>` : '<span></span>'}</div>
    <header class="bar"><div class="in"><span><button class="icon" data-back aria-label="Back">${ic(I.left)}</button><button class="icon" data-focus aria-label="Focus mode">${ic(I.focus)}</button></span>
      <div class="where"><b>${esc(name)}</b><span></span></div>
      <span><button class="icon" data-bookmark aria-label="Bookmark this prayer" aria-pressed="false">${ic(I.mark)}</button>${has ? `<button class="icon jump" data-contents aria-label="Jump to a part" aria-haspopup="dialog">${ic(I.jump)}</button>` : ''}</span></div>
      <div class="track" aria-hidden="true"><i></i><i></i></div></header>
    ${body}
    <nav class="step" aria-label="Pages">${ps ? nb(me.i - 1, 'prev', 'Previous', I.left) + (me.ids[me.i + 1] ? nb(me.i + 1, 'next', 'Next', I.right) : end) : end}</nav></div>`;
  me.at = -1;
  listen();
  const settle = () => { if (route.name === 'read' && ctx === me) { measure(); if (me.to) land(me.to); else where(); } };
  settle();
  if (watch) watch.disconnect();
  watch = new ResizeObserver(() => { if (route.name === 'read' && ctx === me) { measure(); progress(); } });
  watch.observe(view.firstElementChild);
  // Type that arrives late moves the lines, so settle on the same place again unless the reader has moved
  const y = view.scrollTop;
  if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (Math.abs(view.scrollTop - y) < 3) settle(); });
}
const barHeight = () => { const q = view.querySelector(focus ? '.unfocus' : '.bar'); return q ? q.offsetHeight : 0; };
const topOf = el => el.getBoundingClientRect().top - view.getBoundingClientRect().top + view.scrollTop;
// Where each prayer starts, and the colored line that shows how far along you are
function measure() {
  const me = ctx, bar = barHeight(), room = Math.max(1, view.scrollHeight - view.clientHeight);
  // The first prayer of a part starts with the part's colored heading
  me.tops = [...view.querySelectorAll('.sec')].map(q => topOf(me.kind === 'svc' && !q.previousElementSibling ? q.closest('.part') : q));
  const stops = [], parts = [...view.querySelectorAll('.part[data-first]')];
  parts.forEach((p, i) => {
    const c = `var(--${PARTS[me.out[+p.dataset.first].part].c})`, at = q => (100 * Math.min(1, Math.max(0, (topOf(q) - bar) / room))).toFixed(2) + '%';
    stops.push(`${c} ${i ? at(p) : '0%'} ${parts[i + 1] ? at(parts[i + 1]) : '100%'}`);
  });
  view.querySelector('.track').style.setProperty('--parts', stops.length ? `linear-gradient(90deg, ${stops.join(', ')})` : 'var(--gold)');
}
function land({ i, y = 0, sub }) {
  const el = sub === undefined ? null : view.querySelector(`#s${i}-${sub}`);
  const fold = el && el.closest('.zimun');
  if (fold) fold.open = true;
  const to = el ? topOf(fold || el) : ctx.kind === 'svc' ? ctx.tops[i] : 0;
  view.scrollTop = Math.max(0, to - barHeight() + (y || -10));
  where();
}
function jump(i, sub) { ctx.to = null; measure(); land({ i, sub }); savePos(); }
// Which prayer is under the reader's eyes now
function where() {
  const me = ctx, title = view.querySelector('.where span');
  if (!title || !me.tops) return;
  progress();
  let i = me.i;
  if (me.kind === 'svc') { const y = view.scrollTop + barHeight() + 60; i = 0; while (i + 1 < me.tops.length && me.tops[i + 1] <= y) i++; }
  const before = me.kind === 'svc' && me.tops[0] > view.scrollTop + barHeight() + 60, at = before ? 'intro' : i;
  if (at === me.at) return;
  me.at = at;
  me.i = i;
  const o = me.kind === 'svc' ? me.out[i] : me.out[0];
  const label = before ? '' : (o.num ? `${o.num} of ${me.sp.total} · ` : '') + o.t;
  title.textContent = label;
  view.querySelector('.now').textContent = label;
  view.querySelector('[data-bookmark]').setAttribute('aria-pressed', S.marks.some(m => m.id === o.id && (me.kind === 'ps' || m.nus === (me.nus || set.nusach))));
}
function savePos() {
  const me = ctx;
  if (!me || me.kind !== 'svc' || !me.tops || clock().days[me.svc] !== me.abs) return;
  S.last = { kind: 'svc', svc: me.svc, abs: me.abs, id: me.ids[me.i].id, i: me.i, t: me.out[me.i].t, ...(me.own ? { own: me.own } : {}), y: Math.max(0, Math.round(view.scrollTop + barHeight() - me.tops[me.i])), at: Date.now() };
  savePlace();
}
function toggleFocus() {
  // Hold on to the line being read while the notes around it come and go
  const y0 = view.getBoundingClientRect().top + barHeight();
  const el = [...view.querySelectorAll('.ph, .para > p, .sec')].find(q => !q.matches('.sec') && q.getBoundingClientRect().bottom > y0 + 4), was = el ? el.getBoundingClientRect().top - y0 : 0;
  const top = view.scrollTop < 40;
  focus = !focus;
  document.body.classList.toggle('focus', focus);
  if (el && !top) view.scrollTop += el.getBoundingClientRect().top - (view.getBoundingClientRect().top + barHeight()) - was;
  measure();
  where();
}
const clean = s => s.replace(/\s+/g, ' ').trim();
const joinHe = L => {
  // A lone letter such as "ve" or "ha" belongs to the next word
  let out = '';
  for (const w of L) out += (/(^| )[וּהשבלכמ][\u0591-\u05c7]*$/.test(out) ? '' : out && !out.endsWith('\u05be') ? ' ' : '') + w;
  return out;
};
const joinEn = L => clean(L.join(' ')).replace(/ ([,.;:!?])/g, '$1');
// A phrase without Hebrew is a blank, such as [insert name]. It shows even when English is off.
const blank = e => `<bdi class="put" dir="ltr">${esc(e)}</bdi>`;
function runOf(ps) {
  const out = [];
  let he = [];
  const flush = () => { if (he.length) out.push(esc(Translit.display(joinHe(he), set.nekudot))); he = []; };
  for (const [h, e] of ps) h ? he.push(h) : (flush(), out.push(blank(e)));
  flush();
  return out.join(' ');
}
function lines(ps) {
  const tl = set.translit, en = set.english;
  if (set.interlinear && (tl || en)) return `<div class="inter">${ps.map(([h, e]) => !h ? `<span class="ph fill">${blank(e)}</span>` : `<span class="ph${h.length > 90 ? ' long' : ''}"><span class="he" lang="he">${esc(Translit.display(h, set.nekudot))}</span>${tl ? `<span class="tl">${esc(Translit.phrase(h))}</span>` : ''}${en ? `<span class="en">${esc(e)}</span>` : ''}</span>`).join('')}</div>`;
  return `<p class="he" lang="he">${runOf(ps)}</p>${tl ? `<p class="tl">${esc(ps.map(x => x[0] ? Translit.phrase(x[0]) : x[1]).join(' '))}</p>` : ''}${en ? `<p class="en">${esc(joinEn(ps.map(x => x[1])))}</p>` : ''}`;
}
const WHO = { L: 'Leader', C: 'Congregation', A: 'All' };
function pageBody(b, p, cur, me, o_, tag) {
  const svc = me.kind === 'svc' ? (Service.inMusaf(me.ids, o_.i) ? 'musaf' : me.on) : /^musaf|kedusha-mus/.test(cur.id) ? 'musaf' : me.on;
  const o = { ...Cal.flags(me.abs, svc, opt()), ...cur.f };
  let zim = false; // inside the zimun, which folds away
  const out = [], gone = [], ten = set.guide && set.minyan === 'alone' ? { ...o, min: true, alone: false } : null;
  if (set.minyan === 'follow' && me.kind === 'svc' && FOLLOW[cur.id]) out.push(`<div class="cue">${ic(I.people)}<p>${FOLLOW[cur.id]}</p></div>`);
  if (set.notes && NOTES[cur.id]) out.push(`<p class="note">${NOTES[cur.id]}</p>`);
  const nus = me.nus || set.nusach, rule = set.guide && ruleOf(cur.id, nus);
  // The label under the title says how to begin. In focus mode the labels are hidden, so a change shows as a line of its own.
  if (rule) {
    const st = poseOf(rule.p);
    if (st && st !== me.pose && (st !== 'e' || me.pose === 's')) out.push(poseLine(st, st === 'e' ? 'You may sit' : rule.p, ' start'));
    if (st) me.pose = st;
  }
  const cues = rule ? (POSES[nus][cur.id] || []).filter(c => Cal.test(c.c, o)) : [];
  const cue = c => { cues.splice(cues.indexOf(c), 1); if (c.to !== 'b') me.pose = c.to; return poseLine(c.to, c.say); };
  if (rule && /^(amida-|musaf-|neilah$)/.test(cur.id)) out.push(wayLine());
  if (rule || me.sp) out.push(howTo(cur.id, nus, me));
  if (cur.id === 'bentch') out.push(zimunAsk(me));
  if (cur.id === 'newmonth') out.push(monthBody(me));
  if (/^(torah|torahshab|torahmi|haftarah|megillah)$/.test(cur.id)) out.push(readingBody(me, cur.id));
  let items = p.i.filter(i => Cal.test(i.c, o));
  if (cur.drop) { let off = !!cur.lead; items = items.filter(i => { if (i.hd) off = cur.drop.includes(i.hd); return !off; }); }
  if (ten) p.i.forEach(i => { if (i.hd && !Cal.test(i.c, o) && Cal.test(i.c, ten) && !gone.includes(i.hd)) gone.push(i.hd); });
  for (let n = 0; n < items.length; n++) {
    const i = items[n];
    if (cur.cut && i.hd === 'The priestly blessing') break;
    if (i.hd) {
      const nx = items[n + 1];
      if (!nx || nx.hd) continue; // nothing to say under this heading today
      const note = SUBS[`${cur.id}|${i.hd}`] || SUBS[i.hd];
      if (zim) { out.push('</div></details>'); zim = false; }
      if (cur.id === 'bentch' && i.hd === ZIMUN) {
        zim = true;
        out.push(`<details class="zimun" open ${me.zimun ? '' : 'hidden'}><summary><div class="sub" id="s${o_.i}-${o_.subs.length}">${names(tag, esc(i.hd), i.hh ? esc(i.hh) : '')}</div>${ic(I.down)}</summary><div>${set.notes && note ? `<p class="note">${note}</p>` : ''}`);
        o_.subs.push([i.hd, i.hh]);
        continue;
      }
      out.push(`<div class="sub" id="s${o_.i}-${o_.subs.length}">${names(tag, esc(i.hd), i.hh ? esc(i.hh) : '')}</div>${set.notes && note ? `<p class="note">${note}</p>` : ''}`);
      o_.subs.push([i.hd, i.hh]);
      const c = cues.find(c => c.h === i.hd);
      if (c) out.push(cue(c));
      else if (rule && nus === 'ash' && /Kaddish/.test(i.hd) && me.pose !== 's') { me.pose = 's'; out.push(poseLine('s', 'Stand')); }
    } else if (i.r) {
      const c = cues.find(c => c.r && i.r.startsWith(c.r));
      if (c) out.push(cue(c));
      if (set.notes && !(rule && POSE_SAID.test(i.r))) out.push(`<p class="rub">${esc(i.r)}</p>`); }
    else if (i.omer) out.push(omerBody(b, me));
    else if (i.a) out.push(`<details class="add"><summary>${esc(i.a)}${ic(I.down)}</summary><div class="para">${lines(i.p)}</div></details>`);
    else {
      // In the zimun the words for ten are always there, in brackets
      const zimun = cur.id === 'bentch' && i.s;
      const ps = i.p.filter(x => (zimun && x[2] === 'min') || Cal.test(x[2], o)).map(x => zimun && x[2] === 'min' ? [`(${x[0]})`, `(${x[1]})`] : x);
      if (!ps.length) continue;
      const para = ps => { if (ps.length) out.push(i.s ? `<div class="para spoken ${i.s}"><span class="who">${WHO[i.s]}</span>${lines(ps)}</div>` : `<div class="para">${lines(ps)}</div>`); };
      // A cue inside a paragraph goes right before the line it is about
      let from = 0;
      if (cues.length) {
        const at = []; let all = '';
        ps.forEach(x => { at.push(all.length); all += x[0].replace(/[^א-ת]/g, ''); });
        const pos = c => (c.m ? all.search(new RegExp(c.m)) : -1);
        for (const c of cues.filter(c => pos(c) >= 0).sort((a, b) => pos(a) - pos(b))) {
          const k = at.findLastIndex(q => q <= pos(c));
          para(ps.slice(from, k));
          out.push(cue(c));
          from = k;
        }
      }
      para(ps.slice(from));
    }
  }
  if (zim) out.push('</div></details>');
  o_.gone = gone;
  return out.join('');
}
/* Birkat Hamazon: the zimun shows only for someone who says they are part of one. Asked afresh at every meal. */
const ZIMUN = 'The zimun';
const zimunAsk = me => `<div class="ask"><b id="zq">Are you part of a zimun?</b><div class="seg" role="radiogroup" aria-labelledby="zq">${[['', 'No'], ['1', 'Yes']].map(([v, t]) => `<button role="radio" data-zimun="${v}" aria-checked="${!!me.zimun === !!v}">${t}</button>`).join('')}</div><small>Three or more who ate bread together.</small><button class="link" data-tozimun ${me.zimun ? '' : 'hidden'}>Go to the zimun</button></div>`;
function setZimun(on) {
  ctx.zimun = on;
  view.querySelectorAll('[data-zimun]').forEach(q => q.setAttribute('aria-checked', !!q.dataset.zimun === on));
  view.querySelector('[data-tozimun]').hidden = !on;
  const z = view.querySelector('.zimun');
  z.hidden = !on;
  z.open = true;
}
/* Beginner guidance: small labels under the title, and the details behind a tap */
const NEED = { all: 'Say it alone too', ten: 'Needs ten', cut: 'Shorter when alone', opt: 'Custom' };
const ruleOf = (id, nus) => { const r = RULES[id]; return r && nus === 'em' && r.em ? { ...r, ...r.em } : r; };
const levelOf = (me, id) => (me.sp ? Speed.info(id, { ...me.sp.day, nusach: set.nusach, who: set.who }) : null);
const levels = L => L.k.map(k => `<span class="chip lv-${k}">${Speed.LEVEL[k]}</span>`).join('');
function chips(p, id, nus, me) {
  const L = levelOf(me, id), r = ruleOf(id, nus), one = t => `<span class="chip">${t}</span>`;
  if (L) return `<div class="tags">${levels(L)}${set.guide && r && r.p ? one(r.p) : ''}</div>`;
  if (!set.guide || !r) return p.o ? one('Optional') : '';
  return `<div class="tags">${`<span class="chip need-${r.n}">${p.o ? 'Optional' : NEED[r.n]}</span>`}${r.p ? one(r.p) : ''}${r.v ? one(r.v) : ''}</div>`;
}
const poseLine = (to, say, cls = '') => `<p class="pose p-${to}${cls}">${ic(I[{ s: 'stand', t: 'sit', b: 'bow', e: 'sit' }[to]])}<span>${say}</span></p>`;
const SRC = s => {
  const k = s.split(' '), sa = k.filter(x => x.includes(':')), out = [];
  if (sa.length) out.push(`Shulchan Arukh, Orach Chayim ${sa.join(', ')}`);
  k.forEach((x, i) => { if (x === 'K') out.push(`Kitzur Shulchan Arukh ${k[i + 1]}`); });
  if (k.includes('Koren')) out.push('the instructions in the Koren siddur');
  if (k.includes('Print')) out.push('the instructions printed in the siddurim this app uses');
  if (k.includes('EM')) out.push('the instructions in the Edot HaMizrach text');
  return out.join('; ');
};
const whyHtml = L => (L ? `<p>${L.t}</p>${L.s ? `<p class="src">${srcLong(L.s)}</p>` : ''}` : '');
const srcLong = s => `Sources: ${s.replace(/\bSA\b/, 'Shulchan Arukh, Orach Chayim').replace(/\bMB\b/, 'Mishnah Berurah').replace(/\bBH\b/, 'Biur Halacha').replace(/\bKH\b/, 'Kaf HaChaim').replace(/\bPW\b/, 'Peninei Halakhah, Women’s Prayer').replace(/\b(SA|MB|KH|PW) /g, '')}.`;
function howTo(id, nus, me) {
  const r = ruleOf(id, nus), L = levelOf(me, id);
  if (L) return `<details class="how"><summary>${set.guide && r ? 'Why, and how to say it' : 'Why it is here'}${ic(I.down)}</summary><div>${whyHtml(L)}${set.guide && r ? `${r.d ? `<ul>${r.d.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<p><b>Without ten.</b> ${r.a}</p>` : ''}</div></details>`;
  if (!r) return '';
  return `<details class="how"><summary>How to say it${ic(I.down)}</summary><div>${r.d ? `<ul>${r.d.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<p><b>Without ten.</b> ${r.a}</p><p class="src">${r.s ? `Checked in ${SRC(r.s)}.` : 'No source was checked for this one. Follow your community.'}</p></div></details>`;
}
const skipBox = L => `<details class="skip"><summary>Left out when alone: ${L.map(esc).join(', ')}</summary><p>${L.length > 1 ? 'These need' : 'This needs'} ten people. You are not missing a duty: go straight on. To see ${L.length > 1 ? 'them' : 'it'}, choose “With a minyan” in Settings.</p></details>`;
const skipLine = (ids, b, more) => { const L = [...(more || []), ...(ids || []).map(id => b.pages[id].t)].filter((t, i, a) => a.indexOf(t) === i); return L.length ? skipBox(L) : ''; };
/* Speed Mode: the page that opens the service, and the lists that close it */
function speedIntro(me, b, other) {
  const sp = me.sp, min = me.mode === 'min', T = clockFor(me.svc, me.abs), o = { who: set.who, nusach: set.nusach }, note = Speed.notice(me.svc, T, hhmm, o);
  const count = min ? `${sp.total} section${sp.total === 1 ? '' : 's'}, in this order` : `${sp.base} essential section${sp.base === 1 ? '' : 's'}${sp.extra ? `, and ${sp.extra} for today` : ''}`;
  const runs = me.ids.map((x, i) => ({ ...x, i })).filter((x, k) => !k || me.ids[k - 1].b !== x.b);
  const plan = runs.map((x, k) => {
    const P = PARTS[x.b], to = runs[k + 1] ? runs[k + 1].i : me.ids.length, names = me.ids.slice(x.i, to).map(q => q.t || titleOf(b, q.id)[0]).filter((q, j, a) => a.indexOf(q) === j);
    return `<button class="c-${P.c}" data-goto="${x.i}"><i class="num">${x.num || ''}</i><span><b>${P.t}</b><small>${names.join(', ')}</small></span></button>`;
  }).join('');
  const today = T.st && set.cal === 'auto', L = today ? Speed.limits(me.svc, T, hhmm, me.ids) : [];
  return `<header class="intro speed"><p class="mode">${ic(I.bolt)}${min ? 'Emergency Minimum' : 'Speed Mode'}</p>${names('h1', Service.ALL[me.svc][0], Translit.display(Service.ALL[me.svc][1], set.nekudot))}<p class="count">${count}</p>${other ? `<p class="when">For ${longDate(me.svc === 'maariv' ? me.abs - 1 : me.abs)}</p>` : ''}
    ${note ? `<div class="alert ${note[0]}" role="note"><p>${note[1]}</p><p class="src">${srcLong(note[2])}</p>${/^(soon|gra)$/.test(T.st) && me.svc !== 'mincha' ? `<button class="btn" data-goto="${me.ids.findIndex(x => x.id === 'shema')}">Say the Shema now</button>` : ''}</div>` : ''}
    ${min ? `<div class="alert mid"><p>This is less than a service. It is for real need, not for every day. ${me.svc === 'shacharit' ? 'The sources let a person shorten Pesukei DeZimra in order to pray the Amidah with a minyan. When only time is short, opinions differ, so ask a rabbi.' : 'If you have a few minutes more, use Speed Mode.'}</p></div>` : ''}
    <div class="plan" aria-label="Sections">${plan}</div>
    ${L.length ? `<dl class="limits">${L.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="est">${here() ? 'Estimated for your location.' : 'Estimated from your time zone, and it can be off by many minutes.'} ${me.svc === 'shacharit' ? 'The two times are the Magen Avraham’s and the Vilna Gaon’s. ' : ''}Use a local calendar for exact times.</p>` : ''}
    <div class="modes">${min ? '<button data-mode="speed">Speed Mode</button>' : '<button data-mode="min">Emergency Minimum</button>'}<button data-mode="full">Full Siddur</button></div></header>`;
}
function speedOutro(me, b) {
  const sp = me.sp, parts = sp.parts.filter(t => partShown(me, b, t)), min = me.mode === 'min', ten = set.minyan !== 'alone', nm = id => b.pages[id].t;
  const link = (id, small) => row(`data-page="${id}" data-abs="${me.abs}" data-on="${/^musaf/.test(id) ? 'musaf' : me.svc}"`, nm(id), small || '', b.pages[id].h);
  const fold = (t, body, open) => `<details class="fold" ${open ? 'open' : ''}><summary><span>${t}</span>${ic(I.down)}</summary>${body}</details>`;
  const out = [];
  if (sp.later.length) out.push(fold('Still due, once you have time', `<p class="note">These are not optional. They are left for later only because they can still be done then.</p><div class="list">${sp.later.map(id => { const L = levelOf(me, id); return link(id, L ? L.t : ''); }).join('')}</div>`, true));
  const talk = sp.gone.filter(id => /^(ash-mi|uva|aleinu|tachanun|tachanun-mi|offer-mi|einkel)$/.test(id)).map(nm);
  if (ten) out.push(fold('Praying with the congregation', `<ul class="plainlist"><li>The congregation will also say prayers that are not shown here${talk.length ? `, such as ${talk.slice(0, 3).join(', ')}` : ''}. Stay, listen, and answer every Kaddish.</li><li>When everyone says Ashrei or Aleinu, say it with them. If they reach the first line of the Shema and you are not between Baruch She’amar and the Amidah, say that line with them too.</li><li>Try to say the Amidah at the same time as everyone. That is the main reason the sources allow Pesukei DeZimra to be shortened.</li><li>Leave time to answer Kedushah. If you are still in your own Amidah, stop and listen in silence.</li></ul><p class="src">${srcLong('SA 52:1, 65:2, 104:7, 109:1; MB 52:3, 65:9')}</p>`, true));
  else if (sp.alone.length) out.push(fold(`Left out because you are alone (${sp.alone.length})`, `<p class="note">These need ten. You are not missing a duty.</p><dl class="plainlist">${sp.alone.map(id => `<dt>${nm(id)}</dt><dd>${ruleOf(id, set.nusach).a}</dd>`).join('')}</dl>`));
  if (sp.gone.length || parts.length) out.push(fold(`${min ? 'What you are leaving out' : 'Left for the Full Siddur'} (${sp.gone.length + parts.length})`, `${min ? '' : `<p class="note"><span class="chip lv-cust">${Speed.LEVEL.cust}</span></p>`}<p class="note">${min ? 'Most of these are customary, and still important. An essential prayer is here only if its time has passed or it does not apply to you.' : 'Traditional prayers that belong to the service. Tap one to say it.'}${parts.length ? ` Also left out: ${parts.join(', ')}.` : ''}</p>${set.who === 'woman' && sp.gone.includes('tallit') ? '<p class="note">Tallit and tefillin are listed here because women are exempt from them (Shulchan Arukh, Orach Chayim 17:2, 38:3).</p>' : ''}<div class="list">${sp.gone.map(id => link(id, min ? Speed.LEVEL[/^(baruch|ashrei|nishmat|yishtabach)$/.test(id) ? 'short' : Service.TEN.has(id) ? 'min' : id === 'tallit' ? 'cust' : /^(yotzer|yotzershab|ahavah|geulah|shema|amida-\w+)$/.test(id) ? (set.who === 'woman' ? 'cust' : 'ess') : 'cust'] : '')).join('')}</div>`, min));
  out.push(`<p class="est">No rabbi has reviewed this. <button class="link" data-shelf="g:speed">How Speed Mode chooses, and its sources</button></p>`);
  return `<div class="outro">${out.join('')}</div>`;
}
// A left-out passage is named only on days when the full service has it
function partShown(me, b, t) {
  const o = Cal.flags(me.abs, me.svc, opt());
  return t === 'Yehi Chevod' || ['baruch', 'yishtabach'].some(id => b.pages[id].i.some(i => i.hd === t && Cal.test(i.c, o)));
}
// Pages a minyan would say, by the page they come after
function leftOut(me) {
  const all = Service.pages(me.abs, me.svc, { ...opt(), minyan: 'with' }), m = {};
  let j = 0;
  for (const x of all) if (me.ids[j] && me.ids[j].id === x.id && !(Service.TEN.has(x.id))) j++; else (m[j - 1] = m[j - 1] || []).push(x.id);
  return m;
}
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Shabbat'];
function monthBody(me) {
  let a = me.abs;
  while (!Cal.day(a, set.isr).mev) a++;
  const n = Cal.day(a, set.isr).next, { h, p, day } = n.molad, t = (h + 18) % 24, min = Math.floor(p / 18);
  const days = n.days.map(q => WEEK[((q % 7) + 7) % 7]), eve = h < 6;
  return `<p class="rub">${a === me.abs ? 'This Shabbat' : `On ${longDate(a)}`} we bless <b>${n.name}</b>, <span lang="he">${n.he}</span>. Rosh Chodesh is on ${days.join(' and ')}. The new moon in Jerusalem is on ${eve ? `the evening before ${WEEK[day]}` : WEEK[day]} at ${hhmm(t * 60 + min)}${p % 18 ? ` and ${p % 18} ${p % 18 === 1 ? 'part' : 'parts'}` : ''}.</p>`;
}
// What is read from the Torah that day, by chapter and verse
function readingBody(me, id) {
  const f = Cal.day(me.abs, set.isr), R = Readings.on(me.abs, set.isr), em = (me.nus || set.nusach) === 'em', mi = id === 'torahmi' || me.on === 'mincha';
  let list = (mi ? [R.mincha] : R.main).filter(r => r && !/^Erev /.test(r.n));
  if (id === 'megillah') return `<p class="rub">The scroll of Esther, all ten chapters. ${set.city === 'walled' ? 'In walled cities it is read on 15 Adar.' : 'Most places read it on 14 Adar. Jerusalem and other old walled cities read it on 15 Adar.'}</p>`;
  if (!mi && f.meg && !f.shab) list = [{ n: 'Purim', a: ['Exodus 17:8–10', 'Exodus 17:11–13', 'Exodus 17:14–16'] }];
  if (!list.length) return '';
  const hf = r => (em && r.s) || r.h;
  if (id === 'haftarah') { const h = list.map(hf).filter(Boolean)[0]; return h ? `<p class="rub">Today’s haftarah: ${h}${!em && list[0].s ? `. Sephardi custom: ${list[0].s}` : em && list[0].s ? `. Ashkenazi custom: ${list[0].h}` : ''}.</p>` : ''; }
  return list.map(r => `<details class="how"><summary>Today’s reading: ${esc(r.n)}${ic(I.down)}</summary><div><ol>${r.a.map(x => `<li>${x}</li>`).join('')}</ol>${r.m ? `<p><b>Maftir.</b> ${r.m}</p>` : ''}${hf(r) && !(mi && em && !f.av9 && !f.yk) ? `<p><b>Haftarah.</b> ${hf(r)}</p>` : ''}</div></details>`).join('');
}
/* Articles in the Library that are filled in from today's services */
function guideBody(html, b, now) {
  const svcs = ['maariv', 'shacharit', 'mincha', ...(Cal.day(now.heb, set.isr).yk ? ['neilah'] : [])], full = { ...opt(), minyan: 'with' };
  const each = f => svcs.map(s => { const x = f(Service.trace(now.days[s], s, full, b)); return x ? `<h3>${serviceTitle(s, now.days[s])}</h3>${x}` : ''; }).join('');
  return html.replace(/\{\{row:([\w-]+)\}\}/g, (_, id) => row(`data-page="${id}"`, b.pages[id].t, '', b.pages[id].h))
    .replace('{{kaddish}}', () => each(t => {
      const L = [];
      t.forEach((x, i) => x.kaddish.forEach(k => L.push(`<li><b>${esc(k.replace(/^The /, ''))}</b>, after ${esc(/kad/.test(x.id) ? t[i - 1].t : x.t)}</li>`)));
      return L.length ? `<ol>${L.join('')}</ol>` : '';
    }))
    .replace('{{today}}', () => each(t => `<ol class="walk">${t.map(x => `<li><span>${esc(x.t)}</span><i class="chip need-${RULES[x.id].n}">${NEED[RULES[x.id].n]}</i></li>`).join('')}</ol>`));
}
function omerBody(b, me) {
  const n = Cal.day(me.abs, set.isr).omer;
  if (!n) {
    let a = me.abs;
    while (Cal.day(a, set.isr).omer !== 1) a++;
    return `<p class="rub">The next count begins on the evening of ${longDate(a - 1)}.</p>`;
  }
  const w = Math.floor(n / 7), d = n % 7, s = (k, u) => `${k} ${u}${k === 1 ? '' : 's'}`;
  const en = `Today is ${s(n, 'day')}${w ? `, which is ${s(w, 'week')}${d ? ` and ${s(d, 'day')}` : ''}` : ''}, of the Omer.`;
  return `<div class="sub"><h2>Day ${n}</h2></div><div class="para">${lines([[b.omer[n - 1], en]])}</div>`;
}
function psalmBody(vs) {
  return vs.map(([h, e], i) => `<div class="verse"><div><p class="he" lang="he">${esc(Translit.display(h, set.nekudot))}</p>${set.translit ? `<p class="tl">${esc(Translit.phrase(h.replace('׃', '.')))}</p>` : ''}${set.english ? `<p class="en">${esc(e)}</p>` : ''}</div><span class="n" aria-hidden="true">${Cal.letters(i + 1).replace(/[׳״]/, '')}</span></div>`).join('').replaceAll('<div class="verse"><div>', '<div class="verse"><div class="para" style="margin:0">');
}
function progress() {
  const bar = view.querySelector('.track i + i');
  if (!bar || !ctx) return;
  const room = view.scrollHeight - view.clientHeight, part = room > 4 ? Math.min(1, view.scrollTop / room) : 1;
  bar.style.clipPath = `inset(0 ${(100 - 100 * Math.max(.01, part)).toFixed(2)}% 0 0)`;
}
let scrollTimer, frame = 0;
view.addEventListener('scroll', () => {
  if (route.name !== 'read' || !ctx || !ctx.tops) return;
  if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (route.name === 'read' && ctx) where(); });
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => { if (route.name === 'read') { where(); savePos(); } }, 400);
}, { passive: true });
function step(j) {
  ctx = { ...ctx, i: j, to: null, tops: null };
  render();
  view.focus({ preventScroll: true });
}
/* The little menu at the top right: every part in its color */
// The Hebrew name, then the English in parentheses. A blessing keeps its number in front.
function bothNames(t, h) {
  const [, n, en] = t.match(/^(\d+\. )?(.*)$/);
  return h ? `${n || ''}<bdi class="hn" lang="he">${esc(h)}</bdi> <span>(${esc(en)})</span>` : esc(t);
}
function contents() {
  const me = ctx, svc = me.kind === 'svc';
  let body;
  if (me.kind === 'ps') body = `<div class="grid">${me.ids.map((x, i) => `<button data-step="${i}" ${i === me.i ? 'aria-current="true"' : ''}>${i + 1}</button>`).join('')}</div>`;
  else if (!svc) body = me.out[0].subs.map((s, k) => me.out[0].id === 'bentch' && s[0] === ZIMUN && !me.zimun ? '' : `<button class="ls" data-jump="${me.out[0].i}" data-sub="${k}">${bothNames(...s)}</button>`).join('');
  else {
    const runs = [];
    me.out.forEach(o => { const l = runs[runs.length - 1]; l && l.part === o.part ? l.list.push(o) : runs.push({ part: o.part, list: [o] }); });
    body = runs.map(({ part, list }, r) => {
      const P = PARTS[part], here = list.some(o => o.i === me.i), am = list.some(o => isWeekAmidah(o.id));
      const more = list.length > 1 || list[0].subs.length > 1;
      return `<div class="lp c-${P.c}"><div class="lh"><button data-jump="${list[0].i}" ${here ? 'aria-current="true"' : ''}><i class="dot"></i><span><b>${P.t}</b>${am ? `<small>${AMIDAH_NAME}</small>` : !more && list[0].t !== P.t ? `<small>${bothNames(list[0].t, list[0].h)}</small>` : ''}</span></button>${more ? `<button class="icon" data-open="${r}" aria-expanded="false" aria-controls="lg${r}" aria-label="Show what is in ${P.t}">${ic(I.down)}</button>` : ''}</div>
        <div class="lb" id="lg${r}" hidden>${list.map(o => `<button class="ls" data-jump="${o.i}" ${o.i === me.i ? 'aria-current="true"' : ''}>${bothNames(o.t, o.h)}</button>${o.subs.length > 1 ? `<div class="chips">${o.subs.map((s, k) => `<button data-jump="${o.i}" data-sub="${k}">${bothNames(...s)}</button>`).join('')}</div>` : ''}`).join('')}</div></div>`;
    }).join('');
  }
  sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">${me.kind === 'ps' ? 'Go to a psalm' : 'Jump to'}</h2><button class="icon" data-close aria-label="Close">${ic(I.close)}</button></div><div class="sheet-body">${body}</div>`;
  sheet.showModal();
  const c = sheet.querySelector('.ls[aria-current], .grid [aria-current]');
  if (c) c.scrollIntoView({ block: 'nearest' });
}
sheet.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (e.target === sheet || (b && 'close' in b.dataset)) return sheet.close();
  if (!b) return;
  const d = b.dataset;
  if (d.step) { sheet.close(); step(+d.step); }
  else if ('locate' in d) locate();
  else if ('compass' in d) startCompass();
  else if (d.open) { const l = document.getElementById('lg' + d.open), was = l.hidden;
    sheet.querySelectorAll('.lb').forEach(q => { q.hidden = true; });
    sheet.querySelectorAll('[data-open]').forEach(q => q.setAttribute('aria-expanded', 'false'));
    l.hidden = !was;
    b.setAttribute('aria-expanded', was);
    if (was) b.closest('.lp').scrollIntoView({ block: l.offsetHeight > 300 ? 'start' : 'nearest' });
  }
  else if (d.jump) { sheet.close(); jump(+d.jump, d.sub === undefined ? undefined : +d.sub); }
});
let toastTimer;
function toast(t) {
  toastEl.textContent = t;
  toastEl.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('on'), 1800);
}
function bookmark(btn) {
  const id = ctx.ids[ctx.i].id, nus = ctx.nus || set.nusach, ps = ctx.kind === 'ps';
  const k = S.marks.findIndex(m => m.id === id && (ps || m.nus === nus));
  S.gone = S.gone || [];
  if (k >= 0) {
    const key = markId(S.marks[k]);
    S.marks.splice(k, 1);
    S.gone.push(key);
    push(key, null);
  } else {
    const [t, h] = titleOf(books[ps ? 'psalms' : nus], id), m = { id, nus, t, h, at: Date.now() };
    S.marks.push(m);
    S.gone = S.gone.filter(q => q !== markId(m));
    push(markId(m), m);
  }
  store();
  btn.setAttribute('aria-pressed', k < 0);
  toast(k < 0 ? 'Saved to Bookmarks' : 'Removed from Bookmarks');
}

/* ---------- Settings ---------- */
const seg = (key, list, val = set[key]) => `<div class="seg" role="radiogroup" aria-label="${key}">${list.map(([v, t]) => `<button role="radio" data-set="${key}" data-v="${v}" aria-checked="${String(val) === v}">${t}</button>`).join('')}</div>`;
const sw = (key, t, s) => `<div class="set" style="padding-top:0;padding-bottom:0"><button class="sw" role="switch" data-sw="${key}" aria-checked="${!!set[key]}"><span style="padding:12px 0"><b style="font-weight:500;font-size:18px">${t}</b><small>${s}</small></span><i></i></button></div>`;
const custom = (key, t, list, s) => `<div class="set"><b>${t}</b>${seg(key, list)}<small>${s}</small></div>`;
const MIN = { alone: 'Leaves out what needs ten people: Kaddish, Barchu, Kedushah and the Torah reading.', with: 'Adds Kaddish, Barchu, Kedushah and the Torah reading.', follow: 'For when you are still finding your way. Adds the same prayers, says what the leader is doing, and marks the lines you answer.' };
function drawSettings() {
  const now = clock(), c = Cal.civil(now.abs), iso = `${c.y}-${String(c.m).padStart(2, '0')}-${String(c.d).padStart(2, '0')}`;
  const pair = [['שְׁמַע יִשְׂרָאֵל', 'Hear, Israel:'], ['יְהֹוָה אֱלֹהֵֽינוּ', 'Adonai is our God,'], ['יְהֹוָה אֶחָד׃', 'Adonai is One.']];
  view.innerHTML = `<div class="wrap">${head('Settings', 'הַגְדָּרוֹת')}
  <section class="group"><h2>Prayer</h2><div class="list">
    <div class="set"><b>Nusach</b>${seg('nusach', [['ash', 'Ashkenaz'], ['em', 'Sephardi / Edot HaMizrach']])}<small>Each has its own words and its own order.</small></div>
    <div class="set"><b>How you are praying</b>${seg('minyan', [['alone', 'Alone'], ['with', 'With a minyan'], ['follow', 'Following a minyan']])}<small>${MIN[set.minyan]}</small></div></div></section>
  <section class="group"><h2>Length</h2><div class="list">
    <div class="set"><b>Which siddur</b>${seg('mode', [['full', 'Full Siddur'], ['speed', 'Speed Mode']])}<small>${set.mode === 'speed' ? 'Shows only the essential parts of each service, and everything today’s date adds. Customary prayers are listed at the end.' : 'Every prayer of the service.'} The full text is never changed. <button class="link" data-shelf="g:speed">How Speed Mode chooses</button></small></div>
    ${set.mode === 'speed' ? `${sw('emerg', 'Emergency Minimum', 'For when there is almost no time. It shows the obligations that cannot wait, in the order the hour calls for')}<div class="set"><b>Show obligations for</b>${seg('who', [['any', 'Everyone'], ['man', 'Men'], ['woman', 'Women']])}<small>Jewish law differs here on tefillin, the Shema, Musaf and Maariv. Everyone shows it all, with notes.</small></div>` : ''}</div></section>
  <section class="group"><h2>Text</h2><div class="list">
    ${sw('interlinear', 'Interlinear', 'The meaning sits under each Hebrew phrase')}${sw('english', 'English', 'Translation')}${sw('translit', 'Transliteration', 'Hebrew in English letters, modern pronunciation')}${sw('nekudot', 'Nekudot', 'Hebrew vowel marks')}${sw('notes', 'Explanations', 'What each prayer is about')}${sw('guide', 'Beginner guidance', 'When to stand, sit and bow, what to answer and what needs ten')}
    <div class="set"><b id="sz">Text size</b><div class="sizer"><span class="serif" style="font-size:18px" aria-hidden="true">א</span><input type="range" min="0.8" max="1.6" step="0.1" value="${set.size}" data-size aria-labelledby="sz"><span class="serif" style="font-size:32px" aria-hidden="true">א</span></div></div>
    <div class="sample ${set.nekudot ? '' : 'nonik'}" style="--size:${set.size}"><div class="para">${lines(pair)}</div></div></div></section>
  <section class="group"><h2>Calendar</h2><div class="list">
    <div class="set"><b>Date</b>${seg('cal', [['auto', 'Automatic'], ['manual', 'Manual']])}${set.cal === 'manual' ? `<input type="date" min="1900-01-01" max="2199-12-31" value="${iso}" data-date aria-label="Date">` : ''}<small style="margin-top:9px"><span lang="he" style="font-size:18px">${Cal.hebrewDate(now.day)}</span> · ${Cal.englishDate(now.day)}</small></div>
    <div class="set"><b>After sunset</b>${seg('after', [['auto', 'Automatic'], ['no', 'Not yet'], ['yes', 'Yes']])}<small>The Hebrew day begins at sunset${now.sun.rough ? '' : `, about ${hhmm(now.sun.set)} today. This is estimated from ${here() ? 'your location' : 'your time zone'}, so for exact times use a local calendar. <button class="link" data-shelf="zman">All zmanim</button>`}. Your choice here resets at midnight.</small></div>
    <div class="set"><b>Place</b>${seg('isr', [['true', 'Israel'], ['false', 'Diaspora']])}<small>Sets the length of festivals, the prayer for rain and the Torah portion.</small></div></div></section>
  <section class="group"><h2>Customs</h2><div class="list"><details class="set more"><summary><span><b>Where customs differ</b><small>Set these to match your family or synagogue</small></span>${ic(I.down)}</summary>
    ${custom('ledavid', 'Psalm 27, LeDavid', [['yes', 'To Shemini Atzeret'], ['yk', 'To Yom Kippur'], ['no', 'Not said']], 'It starts on 1 Elul.')}
    ${set.nusach === 'ash' ? custom('season', 'Tachanun returns', [['auto', 'By place'], ['short', 'Early'], ['long', 'Late']], 'After Shavuot: 9 or 13 Sivan. After Sukkot: 25 Tishrei or 1 Cheshvan. By place is late in Israel and early elsewhere.') : ''}
    ${set.nusach === 'ash' ? custom('dew', 'Dew in the summer Amidah', [['auto', 'By place'], ['yes', 'Say it'], ['no', 'Leave out']], 'By place means said in Israel and left out elsewhere.') : ''}
    ${set.nusach === 'ash' ? custom('boruch', 'Baruch Hashem Le’olam at night', [['auto', 'By place'], ['yes', 'Say it'], ['no', 'Leave out']], 'By place means left out in Israel and said elsewhere.') : ''}
    ${set.nusach === 'ash' ? custom('tefillin', 'Tefillin on Chol HaMoed', [['auto', 'By place'], ['yes', 'Worn'], ['no', 'Not worn']], 'The Shulchan Arukh says not to, and the Rema says to. By place means not worn in Israel and worn elsewhere.') : ''}
    ${custom('city', 'Purim', [['open', '14 Adar'], ['walled', '15 Adar']], '15 Adar is for Jerusalem and other cities walled in ancient times.')}
    ${custom('natl', 'Israel’s national days', [['no', 'No change'], ['yes', 'With Hallel']], 'With Hallel also leaves out Tachanun on Yom HaAtzmaut and Yom Yerushalayim. Some say it without a blessing.')}
  </details></div></section>
  <section class="group"><h2>Appearance</h2><div class="list"><div class="set">${seg('theme', [['auto', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']]).replace('margin-top', '')}</div></div></section>
  <section class="group"><h2>About</h2><div class="list"><div class="set about">
    <p>Customs differ. When your synagogue or teacher does something else, follow them. The order, conditions and explanations here have not been reviewed by a rabbi.</p>
    <p>Not included: the Torah portions themselves, Kinot, the full Selichot and Hoshanot, and the poems of the High Holiday machzor. The Library lists what is still <button class="link" data-shelf="g:open">to check with a rabbi</button>.</p>
    <p>Pages contain God’s name in Hebrew. Treat a printed copy with respect.</p>
    <p>Texts come from <a href="https://www.sefaria.org">Sefaria</a>. Ashkenaz: the Metsudah Siddur, Hebrew and English by Rabbi Avrohom Davis, 1981 (CC BY), and the Daat Siddur (public domain). Edot HaMizrach: the Shaliehsaboo edition (CC0). High Holidays and fasts, Ashkenaz: the Metsudah Machzor and Selichos (CC BY). High Holidays, Edot HaMizrach: Wikisource, in the edition of Mordechai Shaliach Tzibbur (CC BY-SA), and a Rosh Hashanah machzor whose licence Sefaria does not state. Yizkor: Wikipedia. The dates of the Torah readings: Hebcal’s leyning tables (BSD 2-Clause). Psalms: Tanach with Nikkud and the JPS 1917 translation (public domain).</p>
    <p>Changes made here: the Metsudah English is matched to the Hebrew phrase by phrase and lightly edited (“Adonai”, “Amen”, “Shabbat”), and is also used for Edot HaMizrach. Phrases it does not cover, the Kaddish, the explanations and the transliteration were made for this app.</p></div></div></section></div>`;
}
view.addEventListener('input', e => {
  if (e.target.matches('[data-size]')) {
    set.size = +e.target.value;
    view.querySelector('.sample').style.setProperty('--size', set.size);
    saveSettings();
  }
});
view.addEventListener('change', e => {
  if (e.target.matches('[data-date]') && e.target.value) { set.date = e.target.value; saveSettings(); render(true); }
});
function theme() {
  const r = document.documentElement;
  if (set.theme === 'auto') { if (r.dataset.mine) { delete r.dataset.theme; delete r.dataset.mine; } }
  else { r.dataset.theme = set.theme; r.dataset.mine = '1'; }
}

/* ---------- Taps ---------- */
view.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('back' in d) back();
  else if (d.svc) openService(d.svc, d.abs ? +d.abs : clock().days[d.svc]);
  else if ('continue' in d) {
    const now = clock(), l = lastInfo(now);
    if (l) openService(l.svc, l.abs, l.id, l.i, l.y, l.own);
    else openService(now.cur, now.days[now.cur]);
  } else if (d.shelf) go({ name: 'shelf', id: d.shelf });
  else if (d.page) openPage(d.page, +d.abs || 0, d.on);
  else if (d.psalm) openPsalm(+d.psalm);
  else if (d.mark) {
    const m = S.marks.find(q => markId(q) === d.mark);
    if (m) m.id.startsWith('ps:') ? openPsalm(+m.id.slice(3)) : openPage(m.id, 0, '', m.nus);
  } else if (d.step) step(+d.step);
  else if (d.mode) openService(ctx.svc, ctx.abs, '', 0, 0, d.mode === modeNow() ? '' : d.mode, true);
  else if ('done' in d) { focus = false; trail = []; go({ name: ctx.kind === 'svc' ? 'today' : 'library' }); }
  else if (d.goto) jump(+d.goto);
  else if ('zimun' in d) setZimun(!!d.zimun);
  else if ('tozimun' in d) jump(0, ctx.out[0].subs.findIndex(q => q[0] === ZIMUN));
  else if ('contents' in d) contents();
  else if ('bookmark' in d) bookmark(b);
  else if ('focus' in d) toggleFocus();
  else if ('retry' in d) render();
  else if ('locate' in d) locate();
  else if ('face' in d) waySheet();
  else if ('compass' in d) startCompass();
  else if ('unlocate' in d) { S.loc = null; store(); render(true); }
  else if (d.sw) { set[d.sw] = !set[d.sw]; saveSettings(); again(`[data-sw="${d.sw}"]`); }
  else if (d.set) {
    set[d.set] = d.v === 'true' ? true : d.v === 'false' ? false : d.v;
    if (d.set === 'cal' && d.v === 'manual' && !set.date) { const c = Cal.civil(clock().abs); set.date = `${c.y}-${String(c.m).padStart(2, '0')}-${String(c.d).padStart(2, '0')}`; }
    if (d.set === 'cal' && d.v === 'auto') set.date = '';
    if (d.set === 'after') { const t = new Date(); set.afterDay = d.v === 'auto' ? 0 : Cal.absOf(t.getFullYear(), t.getMonth() + 1, t.getDate()); }
    saveSettings();
    theme();
    again(`[data-set="${d.set}"][data-v="${d.v}"]`);
  }
});
function again(sel) { const open = !!view.querySelector('.more[open]'); render(true); if (open && view.querySelector('.more')) view.querySelector('.more').open = true; const q = view.querySelector(sel); if (q) q.focus({ preventScroll: true }); }
addEventListener('keydown', e => {
  if (route.name !== 'read' || sheet.open || !ctx || e.target.matches('input')) return;
  const go1 = ctx.kind === 'svc' ? jump : step;
  if (e.key === 'ArrowRight' && ctx.ids[ctx.i + 1]) go1(ctx.i + 1);
  if (e.key === 'ArrowLeft' && ctx.i > 0) go1(ctx.i - 1);
  if (e.key === 'Escape') { if (focus) toggleFocus(); else back(); }
});
// Keep the day right when the page is left open
let shown = '';
const tick = () => { const n = clock(), k = n.cur + n.heb + set.isr; if (k !== shown && route.name === 'today') { shown = k; render(true); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
setInterval(tick, 60000);

/* ---------- New versions ---------- */
// A phone keeps an installed page open for days, so look for a new version whenever the reader comes back to it.
// Once the new one is on the phone the page has to load again to show it. That never happens while a prayer is
// open: it waits for the reader to leave the prayer, then opens the same screen at the same place.
const RESUME = 'siddur.resume';
function keepFresh(sw) {
  let had = !!sw.controller, ready = false, looked = Date.now(), touched = 0, reg = null;
  sw.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; }).catch(() => { /* works online */ });
  const look = () => {
    if (!reg || document.hidden || Date.now() - looked < 30000) return;
    looked = Date.now();
    reg.update().catch(() => { /* no connection: look again next time */ });
  };
  const swap = () => {
    const at = document.activeElement;
    if (!ready || document.hidden || route.name === 'read' || sheet.open || Date.now() - touched < 1500 || (at && at.matches('input, select, textarea'))) return;
    // Without a note of the place, stay on this version until the app is next opened
    try { sessionStorage.setItem(RESUME, JSON.stringify({ route, trail: trail.filter(q => q.name !== 'read'), y: view.scrollTop })); } catch { ready = false; return; }
    ready = false;
    location.reload();
  };
  // The first visit also ends in a change of controller, but the page already matches it
  sw.addEventListener('controllerchange', () => { if (had) ready = true; had = true; swap(); });
  for (const t of ['pointerdown', 'keydown', 'scroll']) addEventListener(t, () => { touched = Date.now(); }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { look(); swap(); });
  addEventListener('online', look);
  setInterval(look, 900000);
  setInterval(swap, 1000);
}
// The screen that was open when a new version took over
function resumed() {
  let r = null;
  try { r = JSON.parse(sessionStorage.getItem(RESUME)); sessionStorage.removeItem(RESUME); } catch { /* start as usual */ }
  return r && r.route && (TOP[r.route.name] || r.route.name === 'shelf') ? r : null;
}

theme();
const was = resumed();
if (was) { route = was.route; trail = was.trail || []; }
else if (TOP[location.hash.slice(1)]) route = { name: location.hash.slice(1) };
render();
if (was) {
  const here = route, place = () => { if (route === here) view.scrollTop = was.y || 0; };
  place();
  // Some lists wait for the texts before they are drawn
  if (here.name === 'shelf') book(set.nusach).then(() => setTimeout(place), () => { /* the page says so itself */ });
  toast('Siddur is up to date');
}
try { history.replaceState({ r: route }, '', '#' + (route.id || route.name)); } catch { /* framed page without history */ }
connect();
// As an ordinary website the whole book is kept on the phone, so it opens without a connection
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.claude) keepFresh(navigator.serviceWorker);
}
