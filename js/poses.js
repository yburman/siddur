
// Where to stand, sit and bow inside a prayer. How you begin each prayer is in rules.js, under p.
// h: after this heading   r: before this instruction   m: before the line with these Hebrew letters (no vowels, no spaces, ? as in a pattern)
// to: s stand | t sit | b bow, and stay standing | e either   c: only on these days, as in the prayer text
// Sources: the instructions printed in the two Edot HaMizrach siddurim and machzorim, in the Metsudah and Daat siddurim, and
// Shulchan Arukh, Orach Chayim with the Rema: 51:7, 56:1, 63:2, 131:1-2, 134:1-2, 146:4, 268:7, 296:6, 585:4, 690:1.
var POSES = (() => {
  const BOW = [
    { m: 'ברוךאתהיהוהאלהינוואלהיאבותינו', to: 'b', say: 'Bow at “Baruch”, and straighten at God’s name' },
    { m: 'ברוךאתהיהוהמגןאברהם', to: 'b', say: 'Bow again' },
    { m: 'מודיםאנחנולך', to: 'b', say: 'Bow at “Modim”' },
    { m: 'ברוךאתהיהוההטובשמך', to: 'b', say: 'Bow again' },
    { m: 'עו?שהה?שלוםבמרומיו', to: 'b', say: 'Take three steps back, and bow left, right and forward' }
  ];
  const AM = 'amida-sh amida-mi amida-ar amida-shab amida-shabday amida-mishab amida-yt amida-rh amida-yk neilah musaf-shab musaf-rc musaf-yt musaf-rh musaf-yk';
  const both = Object.fromEntries(AM.split(' ').map(k => [k, BOW]));
  const lift = { h: 'Lifting the Torah', to: 's', say: 'Stand, look at the writing, and bow a little' };
  const read = { r: 'Before the reading', to: 't', say: 'You may sit for the reading. Some stand' };
  const back = { h: 'Returning the Torah', to: 's', say: 'Stand until the ark closes' };
  const sea = 'אשרבחרתבאברם', meg = { r: 'The reader says these', to: 's', say: 'Stand for the blessings' };
  const ash = {
    ...both,
    shabpsalms: [{ h: 'Psalm 136', to: 's', say: 'Many stand for this psalm' }, { h: 'Psalm 33', to: 't', say: 'Sit' }],
    azyashir: [{ m: sea, to: 'e', say: 'You may sit from here. Many stay standing until after Barchu' }],
    geulah: [{ m: 'תהלותלאלעליון', to: 's', say: 'Stand. Some wait until “Tzur Yisrael”' }],
    tachanun: [{ h: 'For Monday and Thursday', to: 's', say: 'Stand for this passage' }, { h: 'Resting the head', to: 't', say: 'Sit, and lean your head on your arm' },
      { h: 'Guardian of Israel', to: 't', say: 'Lift your head, and stay seated' }, { m: 'ואנחנולאנדע', to: 's', say: 'Say the first three words sitting, then stand from “mah na’aseh”' }],
    selichot: [{ h: 'The Thirteen Attributes', to: 's', say: 'Stand', c: 'min' }, { h: 'Confession', to: 's', say: 'Stand' }],
    torah: [read, lift], torahshab: [read, lift], torahmi: [read, lift, back], returnshab: [back],
    aleinu: [{ m: 'ואנחנוכורעים', to: 'b', say: 'Bow, and straighten at “lifnei melech”' }],
    kabshab: [{ h: 'Psalm 29', to: 's', say: 'Stand' }],
    lecha: [{ m: 'בואיבשלום', to: 's', say: 'Stand, and turn to the door' }],
    megillah: [meg, { r: 'After the reading', to: 's', say: 'Stand for the blessing', c: 'min' }]
  };
  ash['tachanun-mi'] = ash.tachanun.slice(2);
  const vidui = [{ h: 'Psalm 25', to: 't', say: 'Sit' }];
  const em = {
    ...both,
    hodu: [{ r: 'Stand. Each line', to: 's', say: 'Stand. Each line is said twice' }, { m: 'הושיענויהוהאלהינווקבצנו', to: 't', say: 'You may sit' }],
    azyashir: [{ m: sea, to: 't', say: 'You may sit' }, { h: 'The Song of the Sea', to: 'e', say: 'Some stand for the Song' }],
    geulah: [{ m: 'תהילותלאלעליון', to: 's', say: 'Stand at the word “tehilot”' }],
    tachanun: vidui, 'tachanun-mi': vidui,
    selichot: [{ h: 'The Thirteen Attributes', to: 's', say: 'Stand', c: 'min' }],
    torah: [read], torahshab: [read], torahmi: [read, back],
    returnshab: [{ m: 'מזמורלדודהבוליהוה', to: 's', say: 'Stand until the ark closes' }],
    aleinu: [{ m: 'ואנחנומשתחוים', to: 'b', say: 'Bow, and straighten at “lifnei melech”' }],
    kabshab: [{ h: 'Psalm 29', to: 's', say: 'Stand, and turn to the west' }],
    arvitshab2: [{ m: 'ופרשעלינו', to: 's', say: 'Stand here to welcome Shabbat', c: 'shab' }],
    motz: [{ m: 'שובהיהוהעדמתי', to: 's', say: 'Stand' }],
    megillah: [meg, { r: 'After the reading', to: 's', say: 'Stand for the blessing' }],
    shofar: [{ r: 'Then come thirty sounds', to: 'e', say: 'Many sit for these blasts, and stand for those in Musaf' }],
    bedtime: [{ m: 'אנאיהוהאלהינוואלהיאבותינותבא', to: 's', say: 'Stand, with your head bowed' }]
  };
  return { ash, em };
})();
// Printed lines that only say what a cue here already says
var POSE_SAID = /^(Stand\.|Stand for this passage\.|Stand while the ark is open\.)$|^(Stand from here until|Stand and look at the writing|Stand here, and go|Stand before the last lines|Stand, and bow at|Stand\. Each line|Sit and lean your head|Sit\. In this tradition|Bend your knees at|Bow at “Modim”|Take three steps back\. Bow left)/;
// How a prayer begins: s stand | t sit | e either | '' keep as you are
var poseOf = p => /^Stand(,? or |,? some )/.test(p || '') ? (/^Stand,/.test(p) ? '' : 'e') : /^Stand/.test(p || '') ? 's' : /^Sit or stand/.test(p || '') ? 'e' : /^Sit/.test(p || '') ? 't' : '';
if (typeof module !== 'undefined') module.exports = { POSES, POSE_SAID, poseOf };
