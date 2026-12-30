// How each prayer is said, and what changes without a minyan.
// n: all (said alone too) | ten (only with ten) | cut (said alone, with a part left out) | opt (custom, or optional)
// p: how to hold yourself as it begins (changes inside a prayer are in poses.js)   em: what differs in Edot HaMizrach   v: whose voice   d: what to do   a: what to do when alone   s: where the rule was checked
// Sources: "55:1" is Shulchan Arukh, Orach Chayim 55:1 with the Rema; "K 20" is Kitzur Shulchan Arukh 20; "Koren" and "EM" are
// the printed instructions in the Koren (Ashkenaz) siddur and in the Edot HaMizrach text this app uses.
var RULES = (() => {
  const R = {}, put = (ids, r) => ids.split(' ').forEach(id => { R[id] = { ...R[id], ...r }; });
  const KAD = 'Only the person saying Kaddish speaks. Everyone else listens and answers Amen, and above all the line “Yehei shemei raba”, said with full attention.';
  // The Rema (56:1) says to stand. The Ari, the Ben Ish Chai and Rav Ovadiah Yosef: whoever is sitting may stay seated.
  const KADEM = t => [KAD, 'In this tradition many who are sitting stay seated, and many who are standing stay standing. Stand for the Kaddish before Barchu on Friday night. In an Ashkenazi synagogue, stand as they do.', t];
  const AMEN = 'Listen to the end of the blessing before you answer Amen.';
  const AM = {
    n: 'all', p: 'Stand, feet together', v: 'Whisper it yourself',
    d: ['Take three steps back and three forward, then stand with your feet together until the end.', 'Whisper, so that you hear yourself and your neighbor does not.', 'Bow at the start and end of the first blessing, and at the start and end of Thanks: bend at “Baruch”, bow at “Atah”, and stand straight at God’s name.', 'Do not talk or walk in the middle. At the end take three steps back and bow left, right and forward.'],
    a: 'You say all of it, once. Only the leader’s repetition and Kedushah are left out.', s: '95:1 101:2 113:1 121:1 123:1 Koren'
  };
  const REP = 'If you are alone there is no repetition and no Kedushah. In the third blessing just go on with “Atah kadosh”.';
  const KED = {
    n: 'ten', p: 'Stand, feet together', v: 'Answer the leader', d: ['The leader says the lines marked Leader. You say the lines marked All or Congregation aloud.', 'Rise on your toes at each “kadosh”, and at “baruch” and “yimloch”.', 'Say nothing else until it ends.'],
    a: REP, s: '55:1 125:1 125:2'
  };
  const TOR = {
    n: 'ten', p: 'Stand until the reading', v: 'Listen, and answer the blessings',
    d: ['Stand when the ark is open and while the scroll is carried or lifted. You may sit during the reading itself, though some stand.', 'Each person called up says a blessing before and after. Answer Amen.', 'Follow the reading in a Chumash, and do not talk.'],
    a: 'There is no Torah reading and no blessings over it. You can read the portion for yourself.', s: '143:1 146:4 K 23'
  };
  const SHEMA_B = { n: 'all', p: 'Sit', v: 'Quietly', d: ['The leader says the last line of each blessing aloud.', 'Do not stop to talk between here and the end of the Amidah.'], a: 'You say it in full.', s: '66:8 Koren' };

  /* Getting ready */
  put('modeh', { n: 'all', p: 'On waking', v: 'Quietly', d: ['Say “Modeh Ani” in bed, before washing: it does not contain God’s name.', 'Then wash your hands and say the blessings.'], a: 'You say it in full. Most people say this at home.', s: '4:1 46:1 Koren' });
  put('torahbl', { n: 'all', p: 'Sit or stand', v: 'Quietly', d: ['Say it before learning any Torah today. Once a day is enough.'], a: 'You say it in full.', s: '47:1' });
  put('tallit', { n: 'opt', p: 'Stand', v: 'Quietly', d: ['The tallit goes on first, then the arm tefillin, then the head tefillin.', 'Tefillin are not worn on Shabbat or festivals. On Chol HaMoed customs differ: see Settings, Customs.'], a: 'The same, alone or with others.', s: '8:1 31:1 31:2 Koren' });
  put('matovu yigdal adonolam', { n: 'opt', p: 'Sit or stand', v: 'Often sung together', d: ['A custom, not an obligation. If you are late, begin with the blessings.'], a: 'You may say it alone.', s: 'Koren' });
  put('brachot', { n: 'all', p: 'Stand', v: 'Leader aloud, you quietly', d: ['Each blessing is one short line. With others, answer Amen to the leader’s and still say your own.'], a: 'You say all of them.', s: '46:1 Koren' });
  put('akedah korbanot korbanot2 ketoret', { n: 'opt', p: 'Sit or stand', v: 'Quietly', d: ['Customs differ on how much to say. The passage of the daily offering is the center of it.', 'If time is short, go on to the songs of praise.'], a: 'You may say all of it alone, without the Kaddish at the end.', s: 'Koren' });
  put('hodu', { n: 'all', p: 'Sit', v: 'Quietly', d: ['Go at your own pace.', 'Stand for “Hashem melech”, then you may sit again.'], a: 'You say it in full.' });
  put('ps30', { n: 'opt', p: 'Sit or stand', v: 'Quietly', a: 'You may say it alone, without the Kaddish after it.', s: 'Koren' });
  /* Songs of praise */
  put('baruch', { n: 'all', p: 'Stand', v: 'Quietly, or with the leader', d: ['Hold the two front fringes if you wear a tallit, and kiss them at the end.', 'From here until after the Amidah, do not talk.'], a: 'You say it in full.', s: '51:4 Koren' });
  put('todah', { n: 'all', p: 'Stand', v: 'Quietly', a: 'You say it in full.', s: 'Koren' });
  put('shabpsalms halleluyah', { n: 'all', p: 'Sit', v: 'Quietly, leader ends each psalm', a: 'You say it in full.' });
  put('ashrei', { n: 'all', p: 'Sit', v: 'Quietly, or aloud together', d: ['Slow down at “Poteach et yadecha”, You open Your hand. It is the line this psalm is said for.'], a: 'You say it in full.', s: '51:7 Koren' });
  put('azyashir', { n: 'all', p: 'Stand', v: 'Quietly', d: ['Stand from “Vayevarech David” until “Atah hu Hashem ha’Elokim”. Many Ashkenazim stay standing until after Barchu.'], a: 'You say it in full.', s: '51:7 Print' });
  put('nishmat', { n: 'all', p: 'Sit or stand', v: 'Quietly', d: ['Many Ashkenazim stand here, and some sit. Do what those around you do.'], a: 'You say it in full.', s: 'Print' });
  put('yishtabach', { n: 'all', p: 'Stand', v: 'Leader ends aloud', a: 'You say it in full, and go straight on to the first blessing before Shema.', s: '54:1 54:3' });
  /* Shema */
  put('barchu', { n: 'ten', p: 'Stand and bow', v: 'Answer the leader', d: ['The leader calls “Barchu” and bows. You answer “Baruch Adonai hamevorach le’olam va’ed” and bow too.'], a: 'Skip it. Nothing takes its place: go straight on.', s: '55:1 69:1 Koren' });
  put('barchu2', { n: 'ten', p: 'Stand and bow', v: 'Answer the leader', d: ['The call is repeated for anyone who came late.'], a: 'Skip it.', s: '69:1 EM' });
  put('barchuv', { n: 'opt', p: 'Sit or stand', v: 'Quietly', a: 'You may say these verses alone.', s: 'EM' });
  put('yotzer yotzershab', { ...SHEMA_B, d: ['Everyone says “Kadosh, kadosh, kadosh” here. Most people sit.', ...SHEMA_B.d], em: { d: ['The “Kadosh, kadosh, kadosh” here is said sitting. If you are standing, sit down for it.', ...SHEMA_B.d] }, a: 'You say it in full. Because of its “Kadosh”, some opinions prefer that a person alone chant those verses with the Torah melody.', s: '59:3 Koren' });
  put('ahavah arvit1 arvitshab1', SHEMA_B);
  put('shema', { n: 'all', p: 'Sit', v: 'First line aloud, the rest quietly', d: ['If you are sitting, do not stand up for it. If you are standing, you may stay standing.', 'Cover your eyes with your right hand for the first line, and mean each word.', 'Say “Baruch shem” in a whisper.', 'In the morning, those who wear a tallit kiss the fringes at the word “tzitzit”.'], a: 'You say all three paragraphs. Alone, Ashkenaz adds “El melech ne’eman” before the first line. Edot HaMizrach repeats the last words.', s: '61:3 61:4 61:5 63:1 63:2 Koren' });
  put('geulah', { n: 'all', p: 'Sit, then stand near the end', v: 'Quietly', d: ['Go from “ga’al Yisrael” straight into the Amidah, with no pause.'], a: 'You say it in full.', s: '66:8 Koren' });
  put('arvit2 arvitshab2', { ...SHEMA_B, d: ['Go from here into the Amidah without talking.'], s: '236:2' });
  put('arvitshab2', { em: { d: ['Stand from “Ufros aleinu” on Friday night, to welcome the added holiness of Shabbat.', 'Go from here into the Amidah without talking.'] } });
  put('boruch', { n: 'opt', p: 'Sit or stand', v: 'Quietly', d: ['The Rema calls it a nice custom to stand for these verses. Many sit.', 'Said in most Ashkenazi communities outside Israel, and not in Israel. Some leave it out everywhere: see Settings, Customs.'], a: 'You may say it alone.', s: '236:2' });
  put('arvit0 vehu', { n: 'all', p: 'Stand', v: 'Quietly', d: ['Opens Maariv on weekday nights only.'], em: { p: 'Sit or stand' }, a: 'You say it in full.', s: '237:1' });
  /* Amidah */
  put('amida-sh amida-mi amida-ar amida-shab amida-shabday amida-mishab amida-yt amida-rh amida-yk neilah musaf-shab musaf-rc musaf-yt musaf-rh musaf-yk', AM);
  put('amida-ar amida-shab', { a: 'You say all of it. Maariv has no repetition and no Kedushah, with or without ten.', s: '95:1 101:2 113:1 237:1' });
  put('amida-mi amida-mishab', { s: '95:1 101:2 113:1 124:1' });
  put('amida-sh', { s: '89:1 95:1 101:2 113:1 124:1' });
  put('musaf-shab musaf-rc musaf-yt', { s: '95:1 101:2 286:1' });
  put('musaf-rh', { s: '591:1 592:1' });
  put('amida-yk musaf-yk', { s: '607:1 95:1' });
  put('neilah', { s: '623:1 623:2 623:3' });
  put('repeat', { n: 'ten', p: 'Stand, or sit and listen', v: 'Leader aloud, you answer', d: ['The leader says the whole Amidah again. Do not say it along: listen to each blessing.', 'At God’s name in a blessing say “Baruch Hu uvaruch Shemo”, and at its end say Amen.', 'At Modim bow and say the short Modim quietly.'], a: 'There is no repetition. When you finish your Amidah, go on.', s: '124:1 124:3 124:4 124:5 K 20' });
  put('kedusha-sh kedusha-mi kedusha-shab kedusha-mus', KED);
  put('duchan', { n: 'ten', p: 'Stand and face the kohanim', v: 'Listen, and answer Amen', d: ['Stand in front of the kohanim, not behind them, and do not look at their hands.', 'Answer Amen after each of the three verses.'], a: 'Left out.', s: '128:1 128:23 128:24' });
  /* After the Amidah */
  put('avinu', { n: 'opt', p: 'Stand, ark open', v: 'Some lines after the leader', d: ['The leader says the middle lines one at a time and everyone repeats them.', 'Customs differ on whether it is said on Shabbat.'], a: 'You may say it alone, straight through.', s: '584:1 602:1 Koren' });
  put('tachanun tachanun-mi', { n: 'cut', p: 'Sit, head on your arm', v: 'Quietly', d: ['Rest your forehead on your arm only where there is a Torah scroll. Elsewhere just sit.', 'Use the left arm, or in the morning the arm without tefillin.', 'It is not said on happy days, at night, or in a house of mourning. The app checks the date for you.', 'It is also skipped with a bridegroom, or at a brit milah. The app cannot know that.'], a: 'You say it without the Thirteen Attributes, which need ten. You may read those verses as from the Torah.', s: '131:1 131:2 131:6 131:7 134:1 565:5' });
  put('tachanun tachanun-mi', { em: { p: 'Stand, then sit for Psalm 25', d: ['Stand for the confession. Sit from Psalm 25 on.', 'In this tradition the head is not laid on the arm.', ...R.tachanun.d.slice(2)] } });
  put('tachanun', { p: 'Sit. Monday and Thursday, stand first' });
  put('yehishem', { n: 'all', p: 'Sit or stand', v: 'Quietly', a: 'You say it.', s: 'EM' });
  put('selichot', { n: 'cut', p: 'Stand for the Attributes', v: 'Leader and congregation', d: ['Everyone says the Thirteen Attributes aloud together.', 'Longer poems change with each fast and community. They are in a separate Selichot booklet.'], a: 'You say it without the Thirteen Attributes.', s: '566:4 565:5 Koren' });
  put('halfkad', { n: 'ten', p: 'Stand', v: 'Leader aloud, you answer', d: [KAD, 'Ashkenazim stand for every Kaddish.', 'The leader says this one. It marks the step from one part of the service to the next.'], em: { p: 'Stand, or stay seated', d: KADEM('The leader says this one. It marks the step from one part of the service to the next.') }, a: 'Skip it and go on.', s: '55:1 56:1' });
  put('kadshalem', { n: 'ten', p: 'Stand', v: 'Leader aloud, you answer', d: [KAD, 'Ashkenazim stand for every Kaddish.', 'The leader says this one, because it asks that the prayers just said be accepted.'], em: { p: 'Stand, or stay seated', d: KADEM('The leader says this one, because it asks that the prayers just said be accepted.') }, a: 'Skip it and go on.', s: '55:1 56:1' });
  put('kaddishy', { n: 'ten', p: 'Stand', v: 'Mourners aloud, you answer', d: [KAD, 'Ashkenazim stand for every Kaddish.', 'Mourners say it, and those marking a yahrzeit. If there are none, many communities leave it out or have one person say it.'], em: { p: 'Stand, or stay seated', d: KADEM('Mourners say it, and those marking a yahrzeit. If there are none, many communities leave it out or have one person say it.') }, a: 'Skip it. Kaddish is never said without ten.', s: '55:1 56:1' });
  put('kadrab', { n: 'ten', p: 'Stand', v: 'Mourners aloud, you answer', d: [KAD, 'Ashkenazim stand for every Kaddish.', 'It is said after words of the Sages, and adds a prayer for teachers and students.'], em: { p: 'Stand, or stay seated', d: KADEM('It is said after words of the Sages, and adds a prayer for teachers and students.') }, a: 'Skip it.', s: '55:1 56:1' });
  put('lulav', { n: 'all', p: 'Stand', v: 'Quietly', d: ['Lulav in the right hand, etrog in the left with its stem up. Say the blessing, turn the etrog over, and wave.', 'It is not taken on Shabbat.'], a: 'The same, alone or with others.', s: '651:8 658:1 658:2' });
  put('hallel', { n: 'all', p: 'Stand', v: 'Leader and congregation', d: ['Say the blessing before and after.', 'On Rosh Chodesh and the last days of Pesach, two passages are left out: “half Hallel”.', 'Many Edot HaMizrach communities do not say a blessing over half Hallel.'], a: 'You say it alone too. On Rosh Chodesh some authorities have a person alone leave out the blessing. Ask what your community does.', s: '422:2 490:4 644:1 683:1' });
  put('hoshanot', { n: 'ten', p: 'Walk around the bimah', v: 'Answer the leader', d: ['Hold the lulav and etrog and walk around once. On Hoshana Rabbah, seven times.', 'On Shabbat the scroll stays in the ark and nobody walks.'], a: 'The circling is left out. Some say the words.', s: '660:1' });
  /* Torah */
  put('torah torahshab torahmi', TOR);
  put('torah', { s: '134:2 135:1 143:1 146:4 K 23' });
  put('torahshab', { s: '282:1 143:1 146:4' });
  put('torahmi', { s: '292:1 143:1' });
  put('torahreturn', { n: 'ten', p: 'Stand until the ark closes', v: 'Answer the leader', a: 'Left out.', s: '149:1 Koren' });
  put('returnshab', { n: 'cut', p: 'Sit, then stand for the scroll', v: 'Answer the leader', a: 'You say Ashrei and go on to Musaf. What goes with the scroll is left out.', s: 'Koren' });
  put('yehiratz', { n: 'ten', p: 'Stand', v: 'Leader aloud, answer Amen', d: ['Said on Mondays and Thursdays when Tachanun is said.'], a: 'Left out.', s: 'K 23 Koren' });
  put('haftarah', { n: 'ten', p: 'Sit', v: 'Listen, and answer Amen', d: ['One person reads a chapter of the Prophets with these blessings. You may follow it quietly.'], a: 'You may read the chapter, without the blessings.', s: '284:1' });
  put('newmonth', { n: 'ten', p: 'Stand', v: 'With the leader', a: 'Left out.', s: 'Koren' });
  put('communal', { n: 'cut', p: 'Stand', v: 'Quietly', a: 'You say only the first paragraph. The other two bless the congregation in front of you.', s: 'Koren' });
  put('avhar', { n: 'opt', p: 'Stand', v: 'Quietly', a: 'You may say it alone.', s: 'Koren' });
  put('yizkor', { n: 'opt', p: 'Stand', v: 'Quietly', d: ['Many people whose parents are both living go outside for these minutes.', 'Add the names of those you remember, and give charity afterwards, not on the day itself.'], a: 'Many say it alone, without Kaddish. Ask your rabbi.', s: '621:6' });
  put('geshem tal', { n: 'ten', p: 'Stand, ark open', v: 'Listen to the leader', a: 'Left out. The words in your Amidah still change today.', s: '114:1 114:2' });
  put('gomel', { n: 'ten', p: 'Stand', v: 'You aloud, others answer', d: ['Said within a few days of coming through danger, usually at the Torah.'], a: 'Wait until there are ten.', s: '219:1 219:3' });
  put('megillah', { n: 'all', p: 'Stand for the blessings, then sit', v: 'Listen to every word', d: ['It is read from a scroll, at night and again by day.', 'Answer Amen to the reader’s blessings, and do not talk until the end.'], a: 'Try hard to hear it with ten. If you cannot, it is read alone, and the closing blessing is left out.', s: '690:1 690:18 692:1 EM' });
  put('shofar', { n: 'all', p: 'Stand', em: { p: 'Stand for the blessings' }, v: 'Listen, no talking', d: ['Answer Amen to both blessings and say nothing until the last blast.', 'It is not sounded on Shabbat.'], a: 'You may hear it without a minyan. Someone who knows how can blow it for you.', s: '585:1 585:2 588:1 588:5' });
  put('hayom', { n: 'ten', p: 'Stand', v: 'Together', d: ['Said after each set of blasts in the leader’s repetition.'], a: 'Left out, since there is no repetition.', s: '592:1' });
  /* Closing */
  put('uva', { n: 'all', p: 'Sit', v: 'Quietly', d: ['Answer the “Kadosh” verse with everyone, then say its Aramaic quietly.'], a: 'You say it in full. The Rema notes that a person alone may say its Aramaic too.', s: '132:1' });
  put('beit ps67 ps23 ps111 festpsalm', { n: 'all', p: 'Sit or stand', v: 'Quietly', a: 'You say it in full.', s: 'EM' });
  put('kaveh', { n: 'all', p: 'Sit or stand', v: 'Quietly', a: 'You say it, without the Kaddish after it.', s: 'EM' });
  put('shirlam', { n: 'all', p: 'Sit or stand', v: 'Quietly', a: 'You say the psalm, without the Kaddish after it.', s: 'EM' });
  put('shiryom barchinafshi ledavid', { n: 'all', p: 'Sit or stand', v: 'Quietly', a: 'You say the psalm, without the Kaddish after it.', s: 'Koren' });
  put('einkel', { n: 'all', p: 'Sit or stand', v: 'Often sung together', a: 'You say it, without the Kaddish after it.', s: 'Koren' });
  put('aleinu', { n: 'all', p: 'Stand', v: 'Quietly, or together', d: ['Bow at “va’anachnu kor’im umishtachavim”, and stand straight again at “lifnei melech”.'], em: { d: ['Bow at “va’anachnu mishtachavim”, and stand straight again at “lifnei melech”.'] }, a: 'You say it in full, without the Kaddish after it.', s: '132:2 Koren' });
  put('six', { n: 'opt', p: 'Sit or stand', v: 'Quietly', a: 'You may say it alone.', s: 'Koren' });
  put('anim', { n: 'opt', p: 'Stand, ark open', v: 'Line by line with the leader', a: 'You may say it alone. Many do not.', s: 'Koren' });
  put('afterMusaf', { n: 'opt', p: 'Sit or stand', v: 'Quietly', a: 'You may say it alone, without the Kaddish.', s: 'EM' });
  put('ash-mi offer-mi mi-shab1', { n: 'all', p: 'Sit', v: 'Quietly', d: ['Mincha can be said from half an hour after midday until sunset.', 'Ashrei opens Mincha, never Maariv.'], a: 'You say it, without the half Kaddish.', s: '233:1 Koren' });
  put('tzidkat', { n: 'all', p: 'Stand', v: 'Quietly', d: ['Left out on days when Tachanun would be left out on a weekday.'], a: 'You say it alone too.', s: '292:2' });
  put('motz veata', { n: 'all', p: 'Sit or stand', v: 'Quietly', d: ['Vihi Noam is left out when a festival falls on a weekday of the coming week.'], a: 'You say it alone too.', s: '295:1' });
  put('motz', { em: { p: 'Stand for the first verses' } });
  put('veata', { d: ['Said after Eicha on Tisha B’Av and after the Megillah on Purim.'], s: '559:2 693:1' });
  put('veyiten', { n: 'opt', p: 'Sit', v: 'Quietly', a: 'You may say it at home.', s: '295:1' });
  put('omer', { n: 'all', p: 'Stand', v: 'Blessing, then the number', d: ['Count after dark. Do not say tonight’s number aloud before the blessing.', 'If you missed a whole day, keep counting on later nights without the blessing.'], a: 'Each person counts for themselves.', s: '489:1 489:4 489:8' });
  put('eicha', { n: 'all', p: 'Sit low', v: 'Listen to the reader', a: 'You may read it alone.', s: '559:2 559:3' });
  /* Shabbat evening */
  put('kabshab lecha ps92', { n: 'all', p: 'Sit', v: 'Sung together', a: 'You may say all of it alone. It is a custom from Safed, not an obligation.', s: 'Koren' });
  put('kabshab', { p: 'Sit, then stand for Psalm 29' });
  put('lecha', { p: 'Sit or stand', d: ['Stand for the last verse, turn to the entrance, and bow to each side to welcome Shabbat.'], em: { p: 'Stand, facing west', d: ['Bow to each side at the last verse to welcome Shabbat.'] } });
  put('ps92', { p: 'Sit or stand' });
  put('bameh madlikin', { n: 'opt', p: 'Sit', v: 'Quietly', a: 'You may read it alone, without the Kaddish.', s: '270:1' });
  put('achot elnora', { n: 'opt', p: 'Sit or stand', v: 'Sung together', a: 'You may sing it alone.', s: 'EM' });
  put('vayechulu', { n: 'cut', p: 'Stand', v: 'Together, aloud', d: ['Stand and say Vayechulu with someone else if you can.', 'The leader then says one blessing in place of a repetition.'], a: 'You may say Vayechulu. The blessing that follows needs a regular minyan.', s: '268:7 268:8 268:10' });
  put('tashlich', { n: 'opt', p: 'Stand by water', v: 'Quietly', a: 'You may go alone.', s: '583:2' });
  put('kolnidrei', { n: 'ten', p: 'Stand', v: 'With the leader, quietly', d: ['It is said before sunset, three times.'], a: 'Left out. Say Shehecheyanu if you did not say it over candles.', s: '619:1' });
  put('neilahend', { n: 'cut', p: 'Stand, ark open', v: 'Aloud, together', d: ['“Shema” once, “Baruch shem” three times, “Adonai hu haElohim” seven times. Then the shofar.'], a: 'Many say these lines alone too. The shofar is not required.', s: '623:6' });
  put('nedarim', { n: 'all', p: 'You stand, three judges sit', v: 'Aloud', d: ['Three adults act as a court. You need three people, not ten.'], a: 'It cannot be done alone. Kol Nidrei covers it in part.', s: 'K 67' });
  put('eruvtav', { n: 'all', p: 'Before the festival', v: 'Aloud', d: ['Set aside bread and a cooked food, so that you may prepare for Shabbat on the festival.'], a: 'One person does it for the whole home.', s: '527:1' });
  put('atzmaut', { n: 'opt', p: 'Sit or stand', v: 'As your community does', d: ['Practices differ widely: Hallel with a blessing, without one, or not at all. Choose in Settings, Customs.'], a: 'Ask your rabbi.' });
  put('sukkah', { n: 'all', p: 'Sit', v: 'Aloud', a: 'The same, alone or with others.', s: '643:1' });
  /* Home */
  put('candles candlesyk', { n: 'all', p: 'Stand', v: 'Quietly', d: ['For Shabbat, light first, cover your eyes and say the blessing. Light before sunset.', 'For a festival, many say the blessing first.'], a: 'The same, alone or with others. It is not said at a service.', s: '263:5 610:1' });
  put('children shalom eshet zemirot', { n: 'opt', p: 'At the table', v: 'Aloud or sung', a: 'You may sing them alone.' });
  put('kiddush kiddushyt kiddushday kiddushrh kiddushytday', { n: 'all', p: 'Stand or sit', em: { p: 'Stand, then sit to drink' }, v: 'One person aloud', d: ['Customs differ on standing or sitting. Follow your family.', 'One person says it and the others answer Amen, listen, and drink a little.', 'Eat bread or cake soon after, in the same place.'], a: 'You say it for yourself.', s: '271:1 289:1' });
  put('simanim', { n: 'opt', p: 'At the table', v: 'Aloud', a: 'A custom you can keep alone.', s: '583:1' });
  put('havdalah havdalahyt', { n: 'all', p: 'Stand', em: { p: 'Sit' }, v: 'One person aloud', d: ['The order is wine, spices, fire, separation.', 'Do not eat or work before it. If you must work, say “Baruch hamavdil bein kodesh lechol” first.'], a: 'You say it for yourself.', s: '296:1 296:6 299:10' });
  put('chanlight', { n: 'all', p: 'Stand', v: 'Aloud', d: ['Light at nightfall. On Friday, light before the Shabbat candles.', 'Start with the newest candle.'], a: 'Each home lights.', s: '676:1 679:1' });
  put('bentch', { n: 'all', p: 'Sit', v: 'Quietly, or one aloud', d: ['Say it where you ate.', 'With three who ate bread together, begin with the zimun: tap Yes at the top. With ten, God’s name is added to it.'], a: 'You say all of it and leave out the zimun.', s: '184:1 192:1' });
  put('almichya borei food sights mitzvot travel asher', { n: 'all', p: 'Any', v: 'Quietly', a: 'The same, alone or with others.' });
  put('bedtime', { n: 'all', p: 'In or by your bed', v: 'Quietly', d: ['Say HaMapil close to sleep, and do not talk after it.'], a: 'Said alone.', s: '239:1' });
  put('levana', { n: 'opt', p: 'Stand outdoors', v: 'Aloud', d: ['Best said with others after Shabbat ends, but one person may say it.'], a: 'You may say it alone, without Kaddish.', s: '426:1 426:2' });
  return R;
})();
if (typeof module !== 'undefined') module.exports = { RULES };
