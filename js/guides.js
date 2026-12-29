// "How davening works": short articles in the Library. {{kaddish}} and {{today}} are filled in from the services themselves.
var GUIDES = (() => {
  const T = (heads, rows) => `<div class="tbl"><table><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const L = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const D = a => `<dl>${a.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>`;
  return [
    { id: 'three', t: 'Mincha and Maariv', h: 'מִנְחָה וּמַעֲרִיב', small: 'Why they are built differently', body: `
<p>Mincha is the short afternoon service, and Maariv opens the new Jewish day at night. They share the Amidah, the full Kaddish and Aleinu. Almost everything around the Amidah differs, so one cannot stand in for the other.</p>
${T(['', 'Mincha', 'Maariv'], [
      ['When', 'Afternoon, from about half an hour after midday until sunset', 'Night, after dark. Some begin a little earlier'],
      ['Opens with', 'Ashrei', 'Vehu Rachum (Ashkenaz) or a set of verses (Edot HaMizrach), on weeknights'],
      ['Barchu', 'Never', 'Yes, with ten'],
      ['Shema', 'Never. The Torah asks for it “when you lie down and when you rise”', 'Yes, with two blessings before and two after'],
      ['Half Kaddish', 'After Ashrei, before the Amidah', 'After the blessings of Shema, before the Amidah'],
      ['Torah reading', 'On Shabbat, Yom Kippur and public fasts', 'Never as part of the regular service'],
      ['Repetition and Kedushah', 'Yes, with ten', 'Never. On Friday night one blessing takes its place'],
      ['Tachanun', 'On ordinary days', 'Never. It is not said at night'],
      ['Avinu Malkeinu', 'In the Ten Days, and for Ashkenaz on fasts', 'Only on the night of Yom Kippur'],
      ['The last blessing of the Amidah', 'Ashkenaz: Shalom Rav, but Sim Shalom on fasts and in some customs on Shabbat', 'Ashkenaz: Shalom Rav'],
      ['Only here', 'The leader’s Aneinu on fasts, Tzidkatcha on Shabbat', 'Counting the Omer, Vihi Noam after Shabbat, Eicha, the night Megillah']
    ])}
<h2>Must not be in Mincha</h2>${L(['Barchu, the Shema and its blessings', 'Baruch Hashem Le’olam', 'The count of the Omer'])}
<h2>Must not be in Maariv</h2>${L(['Ashrei at the start', 'The leader’s repetition and Kedushah', 'Tachanun and Tzidkatcha', 'The Torah reading and the priestly blessing'])}
<p class="src">Shulchan Arukh, Orach Chayim 131:3, 233:1, 235:1, 237:1, 292:1 and 566:1, and the order printed in the Koren siddur.</p>` },

    { id: 'kaddish', t: 'The four Kaddishim', h: 'קַדִּישׁ', small: 'Their full texts, who says each, and where', body: `
<p>Kaddish praises God’s name and asks for a world where everyone knows it. It never mentions death. It is always said with ten, and everyone answers “Amen, yehei shemei raba mevarach”.</p>
<div class="list">{{row:halfkad}}{{row:kadshalem}}{{row:kaddishy}}{{row:kadrab}}</div>
${T(['Kaddish', 'Who says it', 'What it marks'], [
      ['Half, Chatzi', 'The leader', 'A step from one part of the service to the next'],
      ['Full, Shalem or Titkabal', 'The leader', 'The end of the main prayers. It asks that they be accepted'],
      ['Mourner’s, Yatom or Yehe Shelama', 'Mourners and those marking a yahrzeit', 'After psalms and Aleinu'],
      ['Teachers’, D’Rabbanan or Al Yisrael', 'Mourners, or whoever learned', 'After words of the Sages']
    ])}
<h2>Where they stand today</h2>{{kaddish}}
<h2>When it changes</h2>${L([
      'Without ten, every Kaddish is left out and nothing takes its place.',
      'In the Ten Days, Ashkenaz doubles one word: “le’eila le’eila mikol”. Edot HaMizrach customs differ on this.',
      'On Tisha B’Av, from the night until Mincha, the full Kaddish leaves out “Titkabal”.',
      'After the night Megillah reading, Ashkenaz leaves “Titkabal” out of the last Kaddish, since it was already said.',
      'When Hallel is said without Musaf, as on Chanukah, a half Kaddish follows it. When Musaf is coming, a full Kaddish follows it.'
    ])}
<h2>Ashkenaz and Sephardi wording</h2>${L([
      'Edot HaMizrach adds “veyatzmach purkanei vikarev meshichei”, that God bring salvation and the Messiah.',
      'Edot HaMizrach has a longer list of blessings in “Yehei shelama”.',
      'Ashkenaz answers “Berich Hu”. Edot HaMizrach answers “Amen” there.',
      'Edot HaMizrach says a Kaddish before the second Barchu at the end of Shacharit and Maariv.'
    ])}
<p class="src">Shulchan Arukh, Orach Chayim 55:1, 56:1 to 56:3 and 559:4, and the texts of the Koren, Metsudah and Edot HaMizrach siddurim.</p>` },

    { id: 'alone', t: 'With ten and alone', h: 'מִנְיָן וְיָחִיד', small: 'What to say, and what to leave out', body: `
<p>A minyan is ten adult Jews. Orthodox communities count ten men, and others count women too. Some prayers are said to a congregation or answered by one, so they need ten. Everything else you say in full, alone, at any time that fits.</p>
${T(['Prayer', 'With ten', 'Alone'], [
      ['Barchu', 'Leader calls, everyone answers', 'Left out'],
      ['Every Kaddish', 'Said and answered', 'Left out'],
      ['The Shema and its blessings', 'Said by everyone', 'Said in full. Ashkenaz adds “El melech ne’eman”'],
      ['The Amidah', 'Quietly by everyone, then repeated', 'Quietly, once'],
      ['Kedushah', 'In the leader’s repetition', 'Left out. Go on with “Atah kadosh”'],
      ['“Kadosh” before Shema', 'Said by everyone', 'Said. Some prefer to chant it like Torah'],
      ['“Kadosh” in Uva LeTzion', 'Said by everyone', 'Said'],
      ['Priestly blessing', 'By kohanim or the leader', 'Left out'],
      ['Tachanun', 'With the Thirteen Attributes where that is the custom', 'Said, without the Attributes'],
      ['Avinu Malkeinu', 'Leader and congregation', 'May be said'],
      ['Hallel', 'With its blessings on full Hallel days', 'Said too. On Rosh Chodesh customs differ about the blessing'],
      ['Torah reading and haftarah', 'Read with blessings', 'Left out. You may read them without the blessings'],
      ['Musaf', 'Quietly, then repeated', 'Quietly, once'],
      ['After Vayechulu on Friday night', 'One blessing in place of a repetition', 'Vayechulu only'],
      ['Birkat HaGomel', 'Said before ten', 'Wait for ten'],
      ['Zimun with “our God”', 'When ten ate together', 'With three to nine, the shorter form. Alone, none'],
      ['Megillah', 'Best with ten', 'Read, without the closing blessing']
    ])}
<h2>In this app</h2><p>Choose Alone, With a minyan or Following a minyan in Settings. The service changes by itself. When you pray alone, a small line shows what was left out at that point.</p>
<h2>Today’s services, page by page</h2>{{today}}
<p class="src">Shulchan Arukh, Orach Chayim 55:1, 59:3, 69:1, 132:1, 143:1, 192:1, 219:3, 268:7 and 268:8, 284:1, 422:2, 565:5 and 690:18.</p>` },

    { id: 'nusach', t: 'Ashkenaz and Sephardi', h: 'נֻסַּח', small: 'Two orders, side by side', body: `
<p>Both traditions pray the same services with the same main blessings. The words, the order and the songs around them differ. Pray in the way of your family or your synagogue.</p>
${T(['', 'Ashkenaz', 'Edot HaMizrach'], [
      ['Hodu', 'After Baruch She’amar', 'Before Baruch She’amar'],
      ['Psalm 100', 'Left out on Shabbat, festivals, Chol HaMoed Pesach and the eves of Pesach and Yom Kippur', 'Printed among the morning psalms'],
      ['Tefillin blessings', 'One on the arm and one on the head', 'One for both'],
      ['Second blessing before Shema', 'Ahavah Rabbah in the morning', 'Ahavat Olam, morning and night'],
      ['Kedushah in Shacharit', 'Nekadesh', 'Nakdishach. In Musaf, Keter'],
      ['Summer Amidah', '“He makes the dew fall” in Israel only', 'Said everywhere'],
      ['A good year', 'One text, with a change for rain', 'Two different texts, summer and winter'],
      ['Tachanun', 'Rests the head, Psalm 6. Longer on Monday and Thursday', 'Opens with confession and the Thirteen Attributes, Psalm 25'],
      ['Weekday Torah reading', 'The scroll returns before Uva LeTzion', 'The scroll returns after Uva LeTzion'],
      ['End of Shacharit', 'Aleinu, then the psalm of the day', 'Psalm of the day, Kaveh, Barchu again, then Aleinu'],
      ['Half Hallel', 'With a blessing', 'Without a blessing in this text'],
      ['Mincha', 'Begins with Ashrei', 'Begins with Psalm 84 and the daily offering, and adds Psalm 67'],
      ['Weeknight Maariv', 'Baruch Hashem Le’olam in most places outside Israel', 'Not said. Psalm 121 comes near the end'],
      ['Friday night', 'Aleinu and Adon Olam close the service', 'Psalm 23 and Barchu again, then Aleinu'],
      ['Avinu Malkeinu on fasts', 'Said', 'Not said in this text'],
      ['Avinu Malkeinu on Shabbat', 'Left out', 'Said in this text. Some leave it out'],
      ['Selichot', 'From the week of Rosh Hashanah', 'All of Elul'],
      ['Yizkor', 'Four times a year', 'A Hashkavah for each person instead'],
      ['Fast-day Mincha', 'Haftarah on every public fast', 'Haftarah on Tisha B’Av only, in this text']
    ])}
<h2>Differences inside each tradition</h2>${L([
      'Moroccan, Syrian, Iraqi, Yemenite and Spanish-Portuguese communities differ from each other. This app follows one printed Edot HaMizrach text.',
      'Many Hasidic Ashkenazi communities pray Nusach Sefard, which is a third order and is not in this app.',
      'In Israel, Ashkenazim follow the customs of the Vilna Gaon in many places: no Baruch Hashem Le’olam, dew in summer, and the priestly blessing every day.',
      'Tefillin on Chol HaMoed, the days without Tachanun and Psalm 27 can be set in Settings, under Customs.'
    ])}
<p class="src">Koren (Ashkenaz), Metsudah (Ashkenaz) and the Edot HaMizrach text used here, compared page by page. Shulchan Arukh, Orach Chayim 60:1, 270:1, 422:2.</p>` },

    { id: 'year', t: 'What changes with the calendar', h: 'לוּחַ', small: 'Rain, dew, Hallel, Tachanun and more', body: `
<p>The app reads the Hebrew date, sunset where you are, and whether you chose Israel or the Diaspora. A prayer that does not belong today is not shown.</p>
${T(['Words', 'When'], [
      ['Mashiv haruach, wind and rain', 'From Musaf of Shemini Atzeret until Musaf of the first day of Pesach'],
      ['Morid hatal, dew', 'In summer: Edot HaMizrach everywhere, Ashkenaz in Israel'],
      ['Tal umatar, asking for rain', 'Israel: from the night of 7 Cheshvan. Elsewhere: from the evening of 4 December, or 5 December before a civil leap year. Both until Pesach'],
      ['Yaaleh VeYavo', 'Rosh Chodesh, festivals, Chol HaMoed and the High Holidays, in the Amidah and in Birkat Hamazon'],
      ['Al HaNissim', 'All of Chanukah, and Purim. In a walled city such as Jerusalem, on 15 Adar'],
      ['Aneinu', 'On public fasts. The leader says it as its own blessing in the repetition, and others say it inside Shema Koleinu'],
      ['Nachem', 'At Mincha of Tisha B’Av'],
      ['The Ten Days', '“The holy King”, “the King of justice”, and four short lines in the Amidah'],
      ['Full Hallel', 'Sukkot and Simchat Torah, Chanukah, the first days of Pesach, and Shavuot'],
      ['Half Hallel', 'Rosh Chodesh and the other days of Pesach'],
      ['No Hallel', 'Rosh Hashanah, Yom Kippur and Purim'],
      ['Musaf', 'Shabbat, festivals, Chol HaMoed and Rosh Chodesh'],
      ['Avinu Malkeinu', 'The Ten Days, and public fasts for Ashkenaz'],
      ['Psalm 27', 'From 1 Elul through Shemini Atzeret, or as you set it'],
      ['The Omer', 'Forty-nine nights from the second night of Pesach']
    ])}
<h2>Days without Tachanun</h2>${L(['Shabbat, festivals and Rosh Chodesh', 'All of Nisan', 'Pesach Sheni, 14 Iyar, and Lag BaOmer', 'From 1 Sivan until after Shavuot', 'Tisha B’Av and Tu B’Av', 'The eves of Rosh Hashanah and Yom Kippur', 'From Yom Kippur until after Sukkot', 'Chanukah and Tu BiShvat', '14 and 15 Adar, in both Adars'])}
<p>Mincha also leaves it out on the afternoon before most of these days.</p>
<h2>The four special Shabbatot</h2>${L(['Shekalim, on or before Rosh Chodesh Adar', 'Zachor, before Purim', 'Parah, after Purim', 'HaChodesh, on or before Rosh Chodesh Nisan'])}<p>Each adds its own reading and haftarah.</p>
<h2>What the app cannot know</h2>${L(['A bridegroom or a brit milah in the room, when Tachanun is skipped', 'A house of mourning', 'Added prayers in a drought', 'Exact local times. Use a local calendar for candle lighting and the last time for Shema'])}
<p class="src">Shulchan Arukh, Orach Chayim 114:1, 117:1, 131:6 and 131:7, 422, 489:1, 490:4, 557:1, 565:1, 566:1, 582:1, 584:1, 644:1, 682:1, 683:1, 685 and 693, and the Koren siddur.</p>` },

    { id: 'speed', t: 'How Speed Mode chooses', h: 'סֵדֶר מְקֻצָּר', small: 'What it keeps, what it leaves out, and why', body: `
<p>Speed Mode shows the parts of a service that the codes treat as essential, or that they keep even when the service is shortened. Turn it on in Settings, under Length. The Full Siddur stays as it is.</p>
<p>It is meant for days when time is short. The Shulchan Arukh shortens Pesukei DeZimra so that a latecomer can say the Amidah with the congregation. It does not present this as the usual way to pray.</p>
<h2>What it keeps</h2>
${T(['Service', 'Sections'], [
      ['Shacharit', '1. Morning and Torah blessings. 2. Baruch She’amar, Ashrei, Yishtabach. 3. The blessings before the Shema. 4. The Shema and the blessing after it. 5. The Shacharit Amidah'],
      ['Mincha', '1. The Mincha Amidah'],
      ['Maariv', '1. The evening Shema with its four blessings. 2. The Maariv Amidah']
    ])}
<p>The calendar adds to this: Nishmat on Shabbat and festivals, Hallel, lulav, shofar, the Megillah, Musaf, the Omer, and what is due at home, such as Kiddush, Havdalah and Chanukah candles. The Amidah is always the whole one for that service and that day, with every line the season adds.</p>
<h2>What the labels mean</h2>${D([
      ['Essential obligation', 'It must be said or done when it applies. Some are from the Torah, such as the Shema and tefillin. Many are from the Sages, such as the Amidah. Each prayer says which.'],
      ['Established shortened practice', 'Kept in the short form that the codes describe: Baruch She’amar, Ashrei and Yishtabach.'],
      ['Customary / recommended', 'Said in the Full Siddur. Speed Mode lists these at the end of the service.'],
      ['Minyan-dependent', 'Said only with ten. Your part is to listen and answer.'],
      ['Calendar-dependent', 'Here because of today’s date.']
    ])}
<h2>Emergency Minimum</h2><p>It keeps only what cannot wait, and changes order by the clock. If the time for the Shema is about to end, the Shema comes first. After the fourth hour of the day the Shema stands without its blessings. After midday the morning Amidah is no longer shown. What can still be done later today is listed under “Still due”.</p><p>There is no agreed minimum prayer. The Talmud has a short weekday Amidah, Havinenu, for real emergencies. It is not said in the season of asking for rain or at the end of Shabbat, and the Mishnah Berurah reports that it is no longer in use, so it is not offered here.</p>
<h2>Where authorities differ</h2>${L([
      'Skipping at all. The Shulchan Arukh and the Rema allow it to pray with a minyan. The Kaf HaChaim, following the Kabbalists, leans toward saying everything in order even when late. Many Sephardi communities take this seriously, so ask yours.',
      'Alone and in a hurry. The rule was written for joining a congregation. Using it alone is less clear.',
      'The next psalms to add. After Ashrei come Psalm 150 and then Psalm 148. Some count all of Psalms 145 to 150 as the core.',
      'The end of the time for the Shema. The Magen Avraham counts the hours from dawn, and the Vilna Gaon from sunrise. Both times are shown.',
      'The blessings of the Shema after the fourth hour. The Shulchan Arukh leaves them out. The Rambam allows them all day, and some later authorities allow them until midday, above all after a delay that could not be helped.',
      'Nightfall. The time shown is when three small stars can be seen. Some wait 72 minutes after sunset.',
      'Women. Most authorities obligate women in the Amidah of Shacharit and Mincha, and others in one prayer a day. Women are exempt from the Shema and tefillin. Musaf is disputed, and Maariv is optional. Rav Ovadia Yosef holds that Sephardi women do not say the blessings of Pesukei DeZimra and the Shema with God’s name, and other Sephardi authorities disagree.'
    ])}
<p>No rabbi has reviewed Speed Mode. Bring your own case to one, above all if you mean to use it often.</p>
<p class="src">Shulchan Arukh, Orach Chayim 46:9, 52:1, 55:1, 58:1 to 58:6, 60:2, 65:2, 70:1, 89:1, 106:2, 108:1, 110:1, 233:1, 235:1 to 235:4 and 286:1 to 286:2, with the Rema. Mishnah Berurah 46:31, 52:1 to 52:10, 58:4, 58:5, 70:2, 106:4 and 233:14. Biur Halacha 58:6 and 110:1. Kaf HaChaim 52:2, 52:4, 52:5 and 58:25. Peninei Halakhah, Prayer 14:5, and Women’s Prayer 2:2 to 2:9.</p>` },

    { id: 'words', t: 'Words to know', h: 'מִלִּים', small: 'Chazzan, minyan, nusach and more', body: D([
      ['Amidah', 'The standing prayer at the center of every service. Also called Shemoneh Esrei.'],
      ['Aliyah', 'Being called up to the Torah.'],
      ['Baruch Hu uvaruch Shemo', '“Blessed is He and blessed is His name.” Said when the leader says God’s name in a blessing.'],
      ['Bimah', 'The table where the Torah is read.'],
      ['Chazzan', 'The leader of the prayers. Also called the shaliach tzibbur, the congregation’s messenger.'],
      ['Chol HaMoed', 'The days in the middle of Pesach and Sukkot.'],
      ['Haftarah', 'A reading from the Prophets after the Torah.'],
      ['Kavanah', 'Meaning what you say.'],
      ['Kohen', 'A descendant of Aaron. Kohanim give the priestly blessing.'],
      ['Machzor', 'The prayer book for a festival, with its poems.'],
      ['Maftir', 'The last short reading, and the person called for it.'],
      ['Minhag', 'A custom of a family or a community.'],
      ['Minyan', 'Ten adult Jews praying together.'],
      ['Motzaei Shabbat', 'Saturday night, when Shabbat has ended.'],
      ['Musaf', 'An added Amidah on days that had an added offering.'],
      ['Nusach', 'A tradition’s version of the prayers. Also its melody.'],
      ['Piyut', 'A poem added to the service.'],
      ['Yahrzeit', 'The yearly date of a death.'],
      ['Yom Tov', 'A festival day on which work is not done.']
    ]) },

    { id: 'open', t: 'Still to check with a rabbi', h: 'שְׁאֵלוֹת', small: 'What this app is not sure of, or leaves out', body: `
<p>No rabbi has reviewed this app. The points below were not settled by the sources used for it.</p>
<h2>Not sure</h2>${L([
      'Which Kaddish Edot HaMizrach communities say on the night of Tisha B’Av.',
      'Whether Edot HaMizrach reads a haftarah at Mincha on the lesser fasts, and says Aleinu after Mincha on Yom Kippur.',
      'Where the Hoshanot come in the Edot HaMizrach order. They are placed after Hallel here.',
      'The Edot HaMizrach haftarah blessings on festivals. The festival ending here is taken from the Ashkenaz text.',
      'Where the psalm of the day and Psalm 27 are said on Rosh Hashanah and Yom Kippur.',
      'Whether kohanim outside Israel bless the congregation when a festival falls on Shabbat, in Ashkenaz.',
      'When Edot HaMizrach communities wear tefillin on Tisha B’Av.',
      'Some places where people stand by custom only, such as Vehu Rachum at Maariv in Ashkenaz, and whether Edot HaMizrach communities rise for Barchu at night.',
      'The choices, labels and time warnings of Speed Mode and Emergency Minimum, above all when praying alone.',
      'English phrases, transliteration and explanations written for this app.'
    ])}
<h2>Not in the app</h2>${L([
      'The Torah and haftarah portions themselves. Their chapter and verse are shown.',
      'The poems of the High Holidays, the Avodah of Yom Kippur, and the full Selichot of each day.',
      'Kinot for Tisha B’Av, the full Hoshanot, Akdamut, and the Edot HaMizrach prayers for rain and dew.',
      'Prayers for a government, a state and its soldiers, which every community words differently.',
      'Services for a house of mourning, a wedding and a brit milah.'
    ])}
<p>Bring this list to a rabbi or a printed siddur of your community.</p>` }
  ];
})();
if (typeof module !== 'undefined') module.exports = { GUIDES };
