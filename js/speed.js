// Speed Mode: which prayers of a service it keeps, how each one is labelled, and the times that change the order.
// It only chooses from the pages that Service.pages gives for the day. No prayer text is stored or changed here.
//
// Sources, checked in the Sefaria texts: SA = Shulchan Arukh, Orach Chayim, with the Rema. MB = Mishnah Berurah. BH = Biur Halacha.
// KH = Kaf HaChaim (Sephardi). PH = Peninei Halakhah, Prayer. PW = Peninei Halakhah, Women's Prayer, which cites Yechaveh Da'at and Yabia Omer.
// The short Pesukei DeZimra: SA 52:1. Nishmat on Shabbat: MB 52:5. Shema and its times: SA 58:1, 58:6, 235:1, 235:3, 235:4.
// The Amidah and its times: SA 89:1, 233:1, 108:1, 108:2. Musaf: SA 286:1, 286:2. What needs ten: SA 55:1.
var Speed = (() => {
  const LEVEL = { ess: 'Essential obligation', short: 'Established shortened practice', cust: 'Customary / recommended', min: 'Minyan-dependent', cal: 'Calendar-dependent' };

  /* The main blocks. base: counted in “5 essential sections”   day: added by the calendar   side: shown without a number */
  const B = {
    'sp-wake': { base: 1, t: 'Morning and Torah blessings', h: 'בִּרְכוֹת הַשַּׁחַר וּבִרְכוֹת הַתּוֹרָה', c: 'gold', n: 'Thanks for waking, for the body and the soul, and the blessings to say before any words of Torah.' },
    'sp-songs': { base: 1, t: 'Pesukei DeZimra, shortened', h: 'פְּסוּקֵי דְזִמְרָה', c: 'clay', n: 'An opening blessing, Psalm 145 and a closing blessing: the core of the songs of praise.' },
    'sp-before': { base: 1, t: 'Blessings before the Shema', h: 'בִּרְכוֹת קְרִיאַת שְׁמַע', c: 'blue', n: 'Two blessings, on light and on love, that lead into the Shema.' },
    'sp-shema': { base: 1, t: 'The Shema', h: 'קְרִיאַת שְׁמַע', c: 'sage', n: 'All three paragraphs, and the blessing on redemption that closes them. Go from it straight into the Amidah.' },
    'sp-amS': { base: 1, t: 'Shacharit Amidah', h: 'עֲמִידָה לְשַׁחֲרִית', c: 'plum', n: 'The whole morning Amidah for today, with nothing taken out.' },
    'sp-amM': { base: 1, t: 'Mincha Amidah', h: 'עֲמִידָה לְמִנְחָה', c: 'plum', n: 'The whole afternoon Amidah for today, with nothing taken out.' },
    'sp-night': { base: 1, t: 'The evening Shema and its blessings', h: 'קְרִיאַת שְׁמַע שֶׁל עַרְבִית', c: 'blue', n: 'Two blessings, the three paragraphs of the Shema, and two blessings after it. The second is Hashkiveinu.' },
    'sp-amA': { base: 1, t: 'Maariv Amidah', h: 'עֲמִידָה לְעַרְבִית', c: 'plum', n: 'The whole evening Amidah for tonight, with nothing taken out.' },
    'sp-amN': { base: 1, t: 'Neilah Amidah', h: 'עֲמִידָה לִנְעִילָה', c: 'plum', n: 'The closing Amidah of Yom Kippur, whole.' },
    'sp-now': { base: 1, t: 'The Shema, now', h: 'קְרִיאַת שְׁמַע', c: 'sage', n: 'Say this first, before its time runs out. Mean by it to fulfil the mitzvah of the Shema.' },
    'sp-only': { base: 1, t: 'The Shema, without its blessings', h: 'קְרִיאַת שְׁמַע', c: 'sage', n: 'The time for its blessings has passed, so the three paragraphs are said alone.' },
    'sp-day': { day: 1, t: 'Added for today', h: 'לְמַעֲלַת הַיּוֹם', c: 'clay', n: 'Said because of today’s date. It does not appear on an ordinary day.' },
    'sp-musaf': { day: 1, t: 'Musaf', h: 'מוּסָף', c: 'plum', n: 'A second Amidah that belongs to today. It is an obligation of its own, not an opening or an extra.' },
    'sp-cong': { side: 1, t: 'With the congregation', h: 'עִם הַצִּבּוּר', c: 'sage', n: 'These need ten. Listen, and answer where the lines are marked for you.' },
    'sp-home': { side: 1, t: 'At home', h: 'בַּבַּיִת', c: 'gold', n: 'Not part of the service, but due today.' }
  };

  /* Each prayer: k labels, t why, s source.  w: the same when the reader is a woman   e: added in Edot HaMizrach   a: added in Ashkenaz */
  const X = {}, put = (ids, o) => ids.split(' ').forEach(id => { X[id] = o; });
  const TIMEBOUND = 'Women are exempt from mitzvot tied to a time, and may take this one on.';
  put('modeh', { k: ['ess'], t: 'Rabbinic blessings, and each depends on something. Al Netilat Yadayim goes with washing after a night’s sleep. Asher Yatzar goes with using the bathroom, and many say it on waking too. If you have already said one of them this morning, do not say it again.', s: 'SA 4:1, 6:2, 46:1; MB 4:3', e: 'Elohai Neshama belongs before the Amidah. The Kaf HaChaim does not say it afterwards.', es: 'KH 52:5', a: 'Elohai Neshama belongs before the Amidah, because opinions differ on saying it afterwards.', as: 'MB 52:9' });
  put('brachot', { k: ['ess'], t: 'Rabbinic blessings of thanks, said once a day. The custom is to say them all, even one that does not match your morning. If you were awake all night, some of them are in dispute, so ask. If you missed them, you can still say them later in the day.', s: 'SA 46:4, 46:8; MB 47:28, 47:30, 52:10', e: 'Many Sephardi women leave God’s name out of “she’asani kirtzono”, and many communities leave out “she’asah li kol tzorki” on Tisha B’Av and Yom Kippur.', es: 'PW 6:2, 6:4' });
  put('torahbl', { k: ['ess'], t: 'Said once a day, before any words of Torah. Women say them too.', s: 'SA 47:14', a: 'Many count this as a Torah obligation.', as: 'MB 47:1', e: 'In Sephardi practice this counts as rabbinic, so a doubtful blessing is not repeated.', es: 'SA 209:3; KH 47:2' });
  put('tallit', { k: ['ess'], t: 'For men, tefillin are a Torah obligation on weekdays, and should be on for the Shema and the Amidah. Say these blessings only if you are putting them on now. If they are not here and the time for the Shema is ending, do not wait for them.', s: 'SA 25:4, 37:2; MB 58:5' });
  put('baruch', { k: ['short'], t: 'The blessing that opens Pesukei DeZimra. The codes keep it even in the shortest form.', s: 'SA 52:1' });
  put('ashrei', { k: ['short'], t: 'Psalm 145, the heart of Pesukei DeZimra. If you can spare a few minutes more, add Psalm 150 and then Psalm 148 before Yishtabach: they come next in line.', s: 'SA 52:1' });
  put('nishmat', { k: ['short', 'cal'], t: 'Kept on Shabbat and festivals even when the psalms are shortened.', s: 'MB 52:5' });
  put('yishtabach', { k: ['short'], t: 'The blessing that closes Pesukei DeZimra. It is said only if Baruch She’amar was said, and not after the Amidah.', s: 'SA 52:1; MB 52:8' });
  const KSW = { k: ['cust'], t: 'Women are exempt from the Shema and the blessings before it, and may say them.', s: 'SA 70:1; MB 70:2', e: 'Rav Ovadia Yosef holds that Sephardi women do not say these blessings with God’s name. Other Sephardi authorities allow it.', es: 'PW 2:8' };
  put('yotzer yotzershab ahavah', { k: ['ess'], t: 'A rabbinic blessing. Its time ends with the fourth hour of the day, an hour after the time for the Shema.', s: 'SA 58:6', w: KSW });
  put('shema', { k: ['ess'], t: 'A Torah obligation, morning and evening. Opinions differ on whether the Torah asks for the first verse, the first paragraph or more. The third paragraph also fulfils the duty to recall the Exodus. Say all three.', s: 'SA 67:1; MB 67:2, 67:4', w: { k: ['cust'], t: 'Women are exempt from the Shema because it has a set time. It is right to say at least the first verse.', s: 'SA 70:1' } });
  put('geulah', { k: ['ess'], t: 'A rabbinic blessing on the Exodus. Go from it into the Amidah with no break.', s: 'SA 66:8', w: { k: ['cust'], t: 'Some hold that women are obligated in this blessing because it recalls the Exodus, and others that they are exempt.', s: 'MB 70:2', e: KSW.e, es: KSW.es } });
  put('arvit1 arvit2 arvitshab1 arvitshab2', { k: ['ess'], t: 'Rabbinic blessings around the evening Shema.', s: 'SA 235:1, 236:2', w: { ...KSW, t: 'Women are exempt from the evening Shema and the blessings before it. Opinions differ on the blessings after it.' } });
  put('amida-sh amida-shabday', { k: ['ess'], t: 'The Sages set this prayer for every morning. Women are obligated too: most authorities say in Shacharit and Mincha, and others say once a day.', s: 'SA 89:1, 106:2; MB 106:4; PW 2:5' });
  put('amida-mi amida-mishab', { k: ['ess'], t: 'The Sages set this prayer for every afternoon. Women are obligated too: most authorities say in Shacharit and Mincha, and others say once a day.', s: 'SA 233:1, 106:2; MB 106:4; PW 2:5' });
  put('amida-ar amida-shab', { k: ['ess'], t: 'The evening Amidah began as optional, and has long been accepted as an obligation.', s: 'MB 237:1', w: { k: ['cust'], t: 'Men took the evening Amidah on as an obligation, and women did not, so it stays optional. If you have not said an Amidah today, this can be the one.', s: 'PW 2:2, 2:5' } });
  const OWN = s => ({ k: ['ess', 'cal'], t: 'Today’s own Amidah, in place of the weekday one.', s });
  put('amida-yt', OWN('SA 487:1'));
  put('amida-rh', OWN('SA 582:1'));
  put('amida-yk', OWN('SA 607:1'));
  put('neilah', { k: ['ess', 'cal'], t: 'A fifth Amidah, said only as Yom Kippur ends. Try to finish it near sunset.', s: 'SA 623:2' });
  put('musaf-shab musaf-rc musaf-yt musaf-rh musaf-yk', { k: ['ess', 'cal'], t: 'Each person must say it, with or without a minyan. Its best time ends with the seventh hour, but it can be said all day. It cannot be made up tomorrow.', s: 'SA 286:1, 286:2', w: { k: ['cal'], t: 'Authorities differ on whether women are obligated in Musaf. Many say they are exempt and may say it. On Rosh Hashanah and Yom Kippur it is right to say it.', s: 'PW 2:9' } });
  /* With ten */
  put('barchu', { k: ['min'], t: 'A call to the congregation, and its answer. Bow and answer. Alone it is left out, and nothing takes its place.', s: 'SA 55:1' });
  put('halfkad kadshalem', { k: ['min'], t: 'One person says it. Your part is to listen and answer “Amen, yehei shemei raba”. In the middle of your own Amidah, stop and listen in silence instead.', s: 'SA 55:1, 56:1, 104:7' });
  put('repeat', { k: ['min'], t: 'The leader says it, not you. Listen, and answer Amen to each blessing.', s: 'SA 124:1, 124:4' });
  put('kedusha-sh kedusha-mi kedusha-shab kedusha-mus', { k: ['min'], t: 'Said together during the repetition. Answer with everyone, feet together. If you are still in your own Amidah, stop and listen in silence.', s: 'SA 55:1, 104:7, 125:2' });
  put('duchan', { k: ['min'], t: 'The kohanim bless the congregation. Face them, listen, and answer Amen.', s: 'SA 128:1, 128:23' });
  put('torah torahshab torahmi torahreturn', { k: ['min', 'cal'], t: 'A reading for the congregation, not a prayer each person says. Listen and follow along. Alone it is left out.', s: 'SA 135:1, 143:1' });
  put('haftarah', { k: ['min', 'cal'], t: 'Read to the congregation. Listen and answer Amen to its blessings.', s: 'SA 284:1' });
  put('vayechulu', { k: ['min', 'cal'], t: 'After the Friday night Amidah everyone says Vayechulu, and the leader adds one blessing. You also say Vayechulu in the Amidah and in Kiddush.', s: 'SA 268:7, 268:8' });
  put('geshem tal hayom', { k: ['min', 'cal'], t: 'Said with the leader’s repetition of Musaf. Listen and answer.', s: 'SA 114:1, 592:1' });
  put('kolnidrei', { k: ['min', 'cal'], t: 'A custom of the whole congregation, before the evening service. Say Shehecheyanu here if you did not say it over candles.', s: 'SA 619:1' });
  put('neilahend', { k: ['min', 'cal'], t: 'The whole congregation calls out these lines as the fast ends.', s: 'SA 623:6' });
  /* The day */
  const HALLELW = { k: ['cust', 'cal'], t: 'Women are exempt from Hallel, and may say it.', s: 'PW 2:9', e: 'Sephardi women say it without its blessing.', es: 'PW 2:9' };
  put('hallel', { k: ['ess', 'cal'], t: 'Full Hallel, an obligation on this day, alone or with others.', s: 'SA 488:1, 644:1, 683:1', w: HALLELW });
  const HALF = { k: ['cust', 'cal'], t: 'Today’s shorter Hallel is an established custom, not an obligation in the way full Hallel is.', s: 'SA 422:2; MB 422:12', a: 'The Rema says its blessing even alone. Others say it without, so it is best to say it with a minyan.', as: 'SA 422:2; MB 422:16', e: 'The Shulchan Arukh reports the custom of saying it without a blessing.', es: 'SA 422:2', w: HALLELW };
  const NATL = { k: ['cust', 'cal'], t: 'You chose in Settings to say Hallel on Israel’s national days. Communities differ on this, and on its blessing.', s: '' };
  put('lulav', { k: ['ess', 'cal'], t: 'A Torah obligation on the first day of Sukkot, and rabbinic on the other days. It can be done until sunset.', s: 'SA 652:1, 658:1', w: { k: ['cust', 'cal'], t: TIMEBOUND, s: 'SA 589:6', e: 'Sephardi women take it without the blessing.', es: 'PW 2:8' } });
  put('shofar', { k: ['ess', 'cal'], t: 'A Torah obligation to hear the shofar today. It can be heard all day, also without a minyan.', s: 'SA 585:2, 588:1', w: { k: ['cust', 'cal'], t: TIMEBOUND, s: 'SA 589:3, 589:6' } });
  put('megillah', { k: ['ess', 'cal'], t: 'Men and women must hear the Megillah, at night and again by day.', s: 'SA 687:1, 689:1' });
  put('eicha', { k: ['cust', 'cal'], t: 'The reading of Tisha B’Av, an established custom. It is kept because the day centers on it.', s: 'SA 559:2' });
  put('omer', { k: ['ess', 'cal'], t: 'Counted each night. Most authorities hold that today it is a rabbinic obligation.', s: 'SA 489:1; MB 489:14', w: { k: ['cust', 'cal'], t: TIMEBOUND, s: 'MB 489:3' } });
  put('candles', { k: ['ess', 'cal'], t: 'Every home must have a light for Shabbat. Light before sunset.', s: 'SA 263:2' });
  put('candlesyk', { k: ['cal'], t: 'Follow your family’s custom for Yom Kippur candles. The blessing Shehecheyanu here, or at Kol Nidrei, is said once.', s: 'SA 610:1, 619:1' });
  put('kiddush', { k: ['ess', 'cal'], t: 'Friday night Kiddush is a Torah obligation for men and women.', s: 'SA 271:2; MB 271:2' });
  put('kiddushyt kiddushrh', { k: ['ess', 'cal'], t: 'The Kiddush of the festival night. One person can say it for everyone.', s: 'SA 271:1, 473:1' });
  put('kiddushday kiddushytday', { k: ['ess', 'cal'], t: 'The daytime Kiddush, a rabbinic obligation before the meal.', s: 'SA 289:1; MB 289:3' });
  put('havdalah havdalahyt', { k: ['ess', 'cal'], t: 'Said over a cup, as well as the words added in the Amidah.', s: 'SA 294:1, 296:8', w: { k: ['ess', 'cal'], t: 'The Shulchan Arukh holds that women are obligated in Havdalah, and cites one who disagrees. The Rema prefers that they hear it from a man.', s: 'SA 296:8' } });
  put('chanlight', { k: ['ess', 'cal'], t: 'A rabbinic obligation for every home. Women are obligated too.', s: 'SA 671:1, 675:3' });
  put('sukkah', { k: ['ess', 'cal'], t: 'On the first night it is an obligation to eat bread in the sukkah. After that, meals are eaten there.', s: 'SA 639:3', w: { k: ['cust', 'cal'], t: 'Women are exempt from the sukkah, and may take it on.', s: 'SA 640:1' } });
  put('eruvtav', { k: ['ess', 'cal'], t: 'Must be done today, before the festival begins, if you will prepare for Shabbat on the festival.', s: 'SA 527:7' });

  const SEDER = { k: ['cust', 'cal'], t: 'Hallel in synagogue on the first nights of Pesach, before the Seder, is the custom of this tradition.', s: 'SA 487:4' };
  function info(id, o) {
    let x = X[id];
    if (id === 'hallel') x = o.svc === 'maariv' ? SEDER : o.fullHallel ? X.hallel : o.halfHallel ? HALF : NATL;
    if (!x) return null;
    if (o.who === 'woman' && x.w) x = x.w;
    const em = o.nusach === 'em', more = em ? x.e : x.a, src = em ? x.es : x.as;
    return { k: x.k, t: [x.t, more].filter(Boolean).join(' '), s: [x.s, more && src].filter(Boolean).join('; ') };
  }

  /* Parts of a page that the full siddur prints together with it, by nusach. lead: also what stands before the first heading */
  const CUT = {
    baruch: { drop: ['Hodu', 'Psalm 100', 'Psalms 92 and 93'] },
    ashrei: { drop: [], lead: true, t: 'Ashrei', gone: 'Yehi Chevod' },
    yishtabach: { drop: ['Psalm 130'] }
  };
  const HOME = /^(candles|candlesyk|kiddush\w*|havdalah\w*|chanlight|sukkah|eruvtav)$/, AM = { shacharit: 'sp-amS', mincha: 'sp-amM', maariv: 'sp-amA', neilah: 'sp-amN' };
  // The block that a page of the full service belongs to, or '' when Speed Mode leaves the page out
  function blockOf(id, svc, st, o) {
    if (o.who === 'woman' && id === 'tallit') return '';
    if (HOME.test(id)) return 'sp-home';
    if (/^musaf-|^geshem$|^tal$|^hayom$/.test(id)) return (st.am = 'sp-musaf');
    if (/^amida-|^neilah$/.test(id)) return (st.am = AM[svc]);
    if (/^(repeat|duchan|kedusha-\w+)$/.test(id)) return st.am || '';
    if (/^(lulav|shofar|megillah|eicha|omer)$/.test(id)) return 'sp-day';
    if (id === 'hallel') return svc === 'shacharit' || o.nusach === 'em' ? 'sp-day' : ''; // the Seder night: SA 487:4
    if (svc === 'shacharit') {
      if (/^(modeh|torahbl|tallit|brachot)$/.test(id)) return 'sp-wake';
      if (/^(baruch|ashrei|nishmat|yishtabach)$/.test(id)) return 'sp-songs';
      if (/^(barchu|yotzer|yotzershab|ahavah)$/.test(id)) return 'sp-before';
      if (/^(shema|geulah)$/.test(id)) return 'sp-shema';
    }
    if (svc === 'mincha' && id === 'tallit') return 'sp-day'; // Tisha B'Av
    if (svc === 'maariv') {
      if (/^(barchu|arvit1|arvitshab1|shema|arvit2|arvitshab2)$/.test(id) || (id === 'halfkad' && !st.am)) return 'sp-night';
      if (id === 'vayechulu') return o.ten ? st.am : '';
    }
    if (/^(kolnidrei|neilahend)$/.test(id)) return o.ten ? 'sp-cong' : '';
    if (/^(halfkad|kadshalem|torah|torahshab|torahmi|torahreturn|haftarah)$/.test(id)) return 'sp-cong';
    return '';
  }

  // opt: as for Service.pages, with who: 'any' | 'man' | 'woman'.  emerg: Emergency Minimum.  st: the state from times()
  function build(abs, svc, opt, emerg, st) {
    const f = Cal.day(abs, opt.isr), ten = opt.minyan !== 'alone', o = { ...opt, ten };
    const full = Service.pages(abs, svc, opt), s = { am: '' };
    let ids = full.map(x => { const b = blockOf(x.id, svc, s, o); return b && { ...x, ...(CUT[x.id] || {}), b }; });
    const later = [];
    if (emerg) ids = least(ids.filter(Boolean), svc, o, st, later);
    ids = ids.filter(Boolean);
    // Number the blocks to say. What needs ten and what is said at home stand beside them, without a number.
    let n = 0, last = '';
    ids.forEach(x => { if (x.b !== last) { last = x.b; if (!B[x.b].side) n++; } x.num = B[x.b].side ? 0 : n; });
    const runs = ids.filter((x, i) => !i || ids[i - 1].b !== x.b).map(x => x.b);
    const used = new Set([...ids.map(x => x.id), ...later]);
    const gone = full.filter((x, i, a) => !used.has(x.id) && a.findIndex(y => y.id === x.id) === i).map(x => x.id);
    const parts = Object.keys(CUT).filter(id => used.has(id)).flatMap(id => [CUT[id].gone, ...CUT[id].drop].filter(Boolean));
    const alone = ten ? [] : Service.skipped(abs, svc, opt).map(x => x.id).filter((id, i, a) => X[id] && a.indexOf(id) === i);
    return { ids, later, gone, parts, alone, day: { svc, fullHallel: f.fullHallel, halfHallel: f.halfHallel }, total: n, base: runs.filter(b => B[b].base).length, extra: runs.filter(b => B[b].day).length };
  }

  /* Emergency Minimum: the obligations that cannot wait, in the order the clock asks for. What can wait goes to later. */
  function least(ids, svc, o, st, later) {
    const woman = o.who === 'woman', get = re => ids.filter(x => re.test(x.id)), as = (L, b) => L.map(x => ({ ...x, b }));
    const wait = re => get(re).forEach(x => later.includes(x.id) || later.push(x.id));
    const am = ids.filter(x => /^sp-am/.test(x.b));
    let out;
    if (svc === 'shacharit') {
      const wake = get(woman ? /^(modeh|torahbl|brachot)$/ : /^(modeh|torahbl|tallit)$/), shema = get(/^shema$/), before = ids.filter(x => x.b === 'sp-before'), sh = ids.filter(x => x.b === 'sp-shema'), mus = ids.filter(x => x.b === 'sp-musaf');
      if (woman) out = [...wake, ...as(shema, 'sp-now').map(x => ({ ...x, b: 'sp-shema' })), ...am];
      else if (st === 'soon' || st === 'gra') out = [...as(shema, 'sp-now'), ...wake, ...before, ...sh, ...am];
      else if (st === 'late') out = [...wake, ...as(shema, 'sp-only'), ...am];
      else if (st === 'over') out = [...get(/^torahbl$/), ...as(shema, 'sp-only')];
      else out = [...wake, ...before, ...sh, ...am];
      if (woman && st === 'over') out = wake;
      if (woman) wait(/^musaf-/); else out.push(...mus);
      wait(/^(brachot|tallit|lulav|hallel|shofar|megillah|kiddushday|kiddushytday|eruvtav)$/);
    } else if (svc === 'maariv') {
      const night = ids.filter(x => x.b === 'sp-night');
      out = st === 'soon' && !woman ? [...as(get(/^shema$/), 'sp-now'), ...night, ...am] : [...night, ...am];
      wait(/^(candles|candlesyk|kiddush|kiddushyt|kiddushrh|havdalah|havdalahyt|chanlight|sukkah|omer|megillah|hallel)$/);
    } else {
      out = am;
      wait(/^tallit$/);
    }
    for (let i = later.length; i--;) if (out.some(x => x.id === later[i])) later.splice(i, 1);
    return out;
  }

  /* The clock. sun: from Cal.sun. The hours of the day are counted from sunrise to sunset (Vilna Gaon, a)
     or from 72 minutes before to 72 minutes after (Magen Avraham, b): MB 58:4, 233:4. */
  const SOON = 20;
  function times(svc, { min, sun, live }) {
    const H = (sun.set - sun.rise) / 12, H2 = (sun.set - sun.rise + 144) / 12, ma = sun.rise - 72;
    const T = { shema: [ma + 3 * H2, sun.rise + 3 * H], am: [ma + 4 * H2, sun.rise + 4 * H], noon: sun.noon, musaf: sun.rise + 7 * H, minG: sun.noon + H / 2, plag: sun.rise + 10.75 * H, set: sun.set, stars: sun.stars, mid: sun.noon + 720, dawn: sun.dawn + 1440, light: sun.dawn };
    let st = '';
    if (live) {
      if (svc === 'shacharit') st = min < T.light ? 'early' : min < T.shema[0] - SOON ? 'ok' : min < T.shema[0] ? 'soon' : min < T.shema[1] ? 'gra' : min < T.am[1] ? 'four' : min < T.noon ? 'late' : 'over';
      else if (svc === 'mincha') st = min < T.minG ? 'early' : min < T.set - SOON ? 'ok' : min < T.set ? 'soon' : min < T.stars - 15 ? 'dusk' : 'over';
      else if (svc === 'maariv') { const m = min < sun.dawn ? min + 1440 : min; st = m < T.plag ? 'early' : m < T.stars ? 'dusk' : m < T.mid ? 'ok' : m < T.dawn - SOON ? 'late' : 'soon'; }
    }
    return { ...T, st };
  }
  // What the clock means for this service, in words. hm: writes a time.  Returns [strength, text, source] or null
  function notice(svc, T, hm, o) {
    const woman = o.who === 'woman', em = o.nusach === 'em', two = a => `${hm(a[0])} (Magen Avraham) or ${hm(a[1])} (Vilna Gaon)`;
    if (svc === 'shacharit') {
      if (T.st === 'early') return ['mid', `It is not yet dawn. The Shema waits until there is light enough to recognize someone you know a little, and the Amidah is best at sunrise, about ${hm(T.noon - (T.set - T.noon))}.`, 'SA 58:1, 89:1'];
      if (woman && T.st !== 'late' && T.st !== 'over') return null;
      if (T.st === 'soon') return ['high', `The time for the Shema ends soon: about ${two(T.shema)}. Say the Shema now, all three paragraphs, and mean to fulfil the mitzvah. Then pray in order, and say it again with its blessings.`, 'SA 46:9, 58:4, 60:2; MB 46:31'];
      if (T.st === 'gra') return ['high', `By the earlier opinion the time for the Shema has passed. By the later one it ends at about ${hm(T.shema[1])}. Say the Shema now, then pray in order.`, 'MB 58:4, 46:31'];
      if (T.st === 'four') return ['mid', `The time for the Shema has passed. It is still said with its blessings until about ${hm(T.am[1])}, and the Amidah should be finished by then too.`, 'SA 58:6, 89:1; MB 89:5'];
      if (T.st === 'late') return ['high', `The fourth hour has passed. The Amidah may still be said until midday, about ${hm(T.noon)}.${woman ? '' : ` The Shulchan Arukh says the Shema is now read without its blessings.${em ? '' : ' If something you could not help delayed you, some rely on opinions that allow the blessings until midday. Ask a rabbi.'}`}`, woman ? 'SA 89:1' : 'SA 58:6, 89:1' + (em ? '' : '; BH 58:6')];
      if (T.st === 'over') return ['high', 'It is after midday, so the time for the Shacharit Amidah has passed. If you missed it by mistake or could not help it, say the Mincha Amidah, and then the Mincha Amidah a second time to make up for Shacharit.', 'SA 89:1, 108:1; MB 89:7'];
    }
    if (svc === 'mincha') {
      if (T.st === 'early') return ['mid', `Mincha begins half an hour after midday, at about ${hm(T.minG)}.`, 'SA 233:1'];
      if (T.st === 'soon') return ['high', `Sunset is at about ${hm(T.set)}. Try to finish the Amidah before then.`, 'MB 233:14'];
      if (T.st === 'dusk') return ['high', 'The sun has set. If you have not said Mincha, some authorities still allow it now, until about a quarter of an hour before nightfall. Begin at once.', 'MB 233:14'];
      if (T.st === 'over') return ['high', 'The time for Mincha has passed. If you missed it by mistake or could not help it, say the Maariv Amidah, and then the same Amidah again to make up for Mincha.', 'SA 108:2'];
    }
    if (svc === 'maariv') {
      if (T.st === 'early') return ['mid', `It is too early for Maariv. The evening Shema is said after nightfall, at about ${hm(T.stars)}.`, 'SA 235:1; MB 235:14'];
      if (T.st === 'dusk') return woman ? null : ['mid', `It is not yet dark. If you pray now, with a minyan for example, say the three paragraphs of the Shema again after nightfall, at about ${hm(T.stars)}.`, 'SA 235:1'];
      if (T.st === 'late') return woman ? null : ['mid', `It is past midnight. The evening Shema and Amidah should not be left this late, but they can still be said until dawn, about ${hm(T.dawn)}.`, 'SA 235:3'];
      if (T.st === 'soon') return woman ? null : ['high', `Dawn is at about ${hm(T.dawn)}, and the time for the evening Shema ends then. Say the Shema now, and then pray in order.`, 'SA 235:3'];
    }
    return null;
  }
  // The latest times, for the top of the page: [name, time]
  function limits(svc, T, hm, ids) {
    const both = a => `${hm(a[0])} or ${hm(a[1])}`, out = [];
    if (svc === 'shacharit') { out.push(['Shema by', both(T.shema)], ['Amidah by', both(T.am)]); if (ids.some(x => /^musaf-/.test(x.id))) out.push(['Musaf by', `${hm(T.musaf)}, or later today`]); }
    if (svc === 'mincha') out.push(['From', hm(T.minG)], ['Finish by', `${hm(T.set)}, sunset`]);
    if (svc === 'maariv') out.push(['Shema from', `${hm(T.stars)}, nightfall`], ['Best before', `${hm(T.mid)}, midnight`]);
    return out;
  }
  return { LEVEL, BLOCKS: B, info, build, times, notice, limits };
})();
if (typeof PARTS !== 'undefined') Object.assign(PARTS, Speed.BLOCKS);
if (typeof module !== 'undefined') module.exports = Speed;
