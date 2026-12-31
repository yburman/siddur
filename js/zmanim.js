// The times of the day (zmanim): when each one falls, and what it is for.
// Sources, checked in the Sefaria texts: SA = Shulchan Arukh, Orach Chayim. MB = Mishnah Berurah. PH = Peninei Halakhah, Prayer.
// The hours of the day are counted from sunrise to sunset (the Vilna Gaon) unless a line says otherwise: MB 58:4, 233:4.
// The Magen Avraham's day runs from 72 minutes before sunrise to 72 minutes after sunset, as in Speed.times.
// Degrees of the sun below the horizon: dawn 16.1 is PH 11:2. For the others the sources give only a sign to look for, and the numbers are the usual ones of printed calendars (Hebcal, OU).
var Zmanim = (() => {
  // f and n: Cal.day for this date and the next. Times are minutes after local midnight. Returns the day's list, in order.
  // One entry: {id, g: group, t: English name, n: Hebrew name in English letters, h, at, two: [[label, time]…], also: [[label, time]…], d: the explanation, s: sources}
  function list(sun, f, n, isr) {
    if (sun.rough) return [];
    const H = (sun.set - sun.rise) / 12, ma = sun.rise - 72, H2 = (sun.set - sun.rise + 144) / 12, end = sun.set + 72;
    const hour = k => sun.rise + k * H, both = k => [['Magen Avraham', ma + k * H2], ['Vilna Gaon', hour(k)]];
    const out = [], put = (id, g, t, nm, h, at, d, s, more) => out.push({ id, g, t, n: nm, h, at, d, s, ...more });
    const erevPesach = f.erev === 'Pesach', minor = f.fast && !f.av9;

    put('dawn', 'Morning', 'Dawn', 'Alot HaShachar', 'עֲלוֹת הַשַּׁחַר', sun.dawn,
      `<p>The first light spreads in the east, well before the sun is seen. In Jewish law the day has begun, though most morning mitzvot wait a little longer.</p><p>Someone who must leave very early can already pray now. Otherwise wait for the next two times.</p>${minor ? '<p><b>Today is a fast.</b> It begins now.</p>' : ''}`,
      `SA 89:1, 89:8${minor ? ', 564:1' : ''}; PH 11:1, 11:2`, { also: [['72 minutes before sunrise, as others count', ma]] });
    if (sun.light !== null) put('light', 'Morning', 'Earliest Shema', 'Misheyakir', 'מִשֶּׁיַּכִּיר', sun.light,
      '<p>There is enough light to recognize someone you know slightly from about six feet away. From now on you can put on tallit and tefillin with their blessings, and say the morning Shema.</p><p>No source gives a number for this, so calendars differ by several minutes.</p>',
      'SA 18:3, 30:1, 58:1; PH 11:1, 11:3', { also: sun.light2 === null ? [] : [['A later, stricter estimate', sun.light2]] });
    put('rise', 'Morning', 'Sunrise', 'Netz HaChamah', 'הָנֵץ הַחַמָּה', sun.rise,
      '<p>The top edge of the sun appears. This is the best moment to begin the morning Amidah. Praying so that the Shema ends just before sunrise and the Amidah starts with it is called praying <i>vatikin</i>, and it is greatly praised.</p>', 'SA 58:1, 89:1; PH 11:1');
    put('shema', 'Morning', 'Latest Shema', 'Sof Zman Kriat Shema', 'סוֹף זְמַן קְרִיאַת שְׁמַע', null,
      '<p>The Torah says to say the Shema “when you rise”. The Sages took that as the first quarter of the day, which is three seasonal hours.</p><p>There are two times because the day can be measured in two ways. The Magen Avraham counts from dawn to nightfall, and the Vilna Gaon from sunrise to sunset. Aim for the earlier one.</p><p><b>If you missed it,</b> still say the Shema. Until the end of the fourth hour it keeps its blessings too.</p>',
      'SA 58:1, 58:6; MB 58:4', { two: both(3) });
    put('amidah', 'Morning', 'Latest Shacharit', 'Sof Zman Tefillah', 'סוֹף זְמַן תְּפִלָּה', null,
      '<p>The morning Amidah belongs to the first third of the day, which is four seasonal hours. The two times come from the same two ways of measuring the day.</p><p><b>If you missed it,</b> the Amidah can still be said until midday, though it is not the same as praying on time.</p>', 'SA 89:1; MB 58:4', { two: both(4) });
    if (erevPesach) {
      put('chametz', 'Morning', 'Stop eating chametz', 'Sof Zman Achilat Chametz', 'סוֹף זְמַן אֲכִילַת חָמֵץ', null,
        '<p>Today is the day before Pesach. Chametz may be eaten only in the first third of the day. It is good to follow the earlier time.</p>', 'SA 443:1; MB 443:8', { two: both(4) });
      put('burn', 'Morning', 'Finish with chametz', 'Sof Zman Biur Chametz', 'סוֹף זְמַן בִּעוּר חָמֵץ', null,
        `<p>By the start of the sixth hour all chametz must be sold, burned or otherwise gone, and given up in words.</p>${f.shab ? '<p><b>Today is Shabbat,</b> so the burning was done on Friday. Ask your rabbi what to do with anything left from the meal.</p>' : ''}`, `SA 443:1${f.shab ? ', 444:1' : ''}`, { two: both(5) });
    }
    put('noon', 'Afternoon', 'Midday', 'Chatzot', 'חֲצוֹת הַיּוֹם', sun.noon,
      `<p>The middle of the day, halfway between sunrise and sunset. It is rarely exactly 12:00. The morning Amidah can no longer be said after it.</p>${f.av9 ? '<p><b>Today is Tisha B’Av.</b> Until about now people sit low or on the floor, as mourners do.</p>' : ''}`, `SA 89:1${f.av9 ? ', 559:3' : ''}`);
    put('minG', 'Afternoon', 'Earliest Mincha', 'Mincha Gedolah', 'מִנְחָה גְּדוֹלָה', sun.noon + H / 2,
      '<p>Half an hour after midday. From now on Mincha can be said. The time follows the Temple, where the afternoon offering could be brought from this hour.</p>',
      'SA 233:1; MB 233:1', H < 59.5 ? { also: [['Half an hour by the clock. In winter seasonal hours are short, and many wait for this', sun.noon + 30]] } : {});
    if (f.musaf) put('musaf', 'Afternoon', 'Musaf by', 'Sof Zman Musaf', 'סוֹף זְמַן מוּסָף', hour(7),
      '<p>Musaf is said today, and it should not be left later than the seventh hour. If it was, it can still be said for the rest of the day.</p>', 'SA 286:1');
    put('minK', 'Afternoon', 'Preferred Mincha', 'Mincha Ketanah', 'מִנְחָה קְטַנָּה', hour(9.5),
      '<p>Two and a half seasonal hours before sunset. In the Temple the afternoon offering was usually brought at this hour, so the Shulchan Arukh calls it the main time for Mincha. Mincha said earlier still counts.</p>', 'SA 233:1; MB 233:1');
    put('plag', 'Afternoon', 'Plag HaMincha', '1¼ seasonal hours before sunset', 'פְּלַג הַמִּנְחָה', hour(10.75),
      `<p>One and a quarter seasonal hours before the end of the day. It is the earliest that Shabbat candles can be lit and Shabbat begun.</p><p>Some also pray Maariv from now on. They should have said Mincha before this time, and they say the Shema again after nightfall.</p>${f.chan ? '<p><b>Chanukah.</b> If you cannot light at the usual time, some allow lighting from now, with enough oil to last into the night.</p>' : ''}`,
      `SA 233:1, 235:1, 261:2, 263:4${f.chan ? ', 672:1' : ''}; MB 233:4`, { also: [['Counted to nightfall rather than sunset', end - 1.25 * H2]] });

    // Candles: before sunset when a holy day follows, or after nightfall when one follows another and only a flame already burning may be used
    const shabbatNext = n.shab;
    if (n.holy && (!f.holy || shabbatNext)) put('candles', 'Evening', 'Candle lighting', 'Hadlakat Nerot', 'הַדְלָקַת נֵרוֹת', sun.set - 18,
      `<p>Candles are lit a little before sunset, so that ${shabbatNext ? 'Shabbat' : 'the holiday'} begins while it is still day. 18 minutes before is common, and some communities light earlier. Follow yours.</p>${shabbatNext ? '<p>Never light after sunset. If the time has passed, leave the candles unlit.</p>' : ''}${f.holy ? '<p>Today is a festival, so take the fire from a flame already burning.</p>' : ''}`,
      'SA 261:2, 263:4; MB 261:23', { also: isr ? [['40 minutes before sunset, the custom of Jerusalem', sun.set - 40]] : [] });
    put('set', 'Evening', 'Sunset', 'Shkiat HaChamah', 'שְׁקִיעַת הַחַמָּה', sun.set,
      `<p>The top edge of the sun disappears. The Hebrew date changes in the evening, and this app moves to the new date now.</p><p>Finish Mincha before this. Some allow it for a few more minutes when there is no choice.</p><p>From here until nightfall is <i>bein hashmashot</i>, twilight, which may be day or night. The law treats it strictly both ways.</p>${n.av9 || n.yk ? `<p><b>${n.yk ? 'Yom Kippur' : 'The fast of Tisha B’Av'} begins this evening.</b> ${n.yk ? 'Stop eating and drinking a little before sunset.' : 'Eating and drinking stop at sunset.'}</p>` : ''}`, `SA 261:2${n.yk ? ', 608:1' : n.av9 ? ', 553:2' : ''}; MB 233:14, 261:23`);
    const ends = f.holy && !n.holy, name = f.shab ? 'Shabbat' : f.yk ? 'Yom Kippur' : 'The holiday';
    put('stars', 'Evening', 'Nightfall', 'Tzeit HaKochavim', 'צֵאת הַכּוֹכָבִים', sun.stars,
      `<p>Three small stars can be seen, and night has begun. This is the time for Maariv and the evening Shema${n.omer ? ', and for counting the Omer' : ''}.</p>${ends ? `<p><b>${name} ends</b> after this. Before doing any work, wait for the time your community uses.</p>` : ''}${n.holy && f.holy && !shabbatNext ? '<p><b>Candles for tonight</b> are lit after this, from a flame already burning.</p>' : ''}${minor || f.av9 ? '<p><b>The fast ends</b> now.</p>' : ''}<p>Opinions on the exact minute differ a great deal. The time here is when the sun is 8.5 degrees below the horizon, which many calendars use.</p>`,
      `SA 235:1, 293:2${n.omer ? ', 489:1' : ''}; MB 261:20, 261:23; PH 25:5`, { also: [['Rabbeinu Tam: 72 minutes after sunset', end]] });
    const seder = n.pes && n.d <= (isr ? 15 : 16);
    put('mid', 'Evening', 'Midnight', 'Chatzot HaLailah', 'חֲצוֹת הַלַּיְלָה', sun.noon + 720,
      `<p>The middle of the night, twelve hours after midday. Say the evening Shema before this. If you did not, it can still be said until dawn.</p>${seder ? '<p><b>Tonight is the Seder.</b> Eat the afikoman before this time.</p>' : ''}`, `SA 235:3${seder ? ', 477:1' : ''}`);
    return out.sort((a, b) => first(a) - first(b));
  }
  const first = z => (z.two ? Math.min(...z.two.map(q => q[1])) : z.at);
  // Every moment in the list, one for each opinion
  const moments = L => L.flatMap(z => (z.two ? z.two.map(([w, at]) => ({ id: z.id, t: z.t, w, at })) : [{ id: z.id, t: z.t, w: '', at: z.at }])).sort((a, b) => a.at - b.at);
  // The next one after now. days: [[minutes to add, list]…], for yesterday (whose midnight may still be ahead), today and tomorrow
  function next(days, min) {
    let best = null;
    for (const [shift, L] of days) for (const m of moments(L)) if (m.at + shift > min && (!best || m.at + shift < best.when)) best = { ...m, when: m.at + shift, shift };
    return best;
  }
  return { list, moments, next, first };
})();
if (typeof module !== 'undefined') module.exports = Zmanim;
