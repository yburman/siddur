// Which pages make up each service on a given day, in order. Every Kaddish stands where it is said:
// either as its own page (halfkad, kadshalem) or at the end of the page it follows.
var Service = (function () {
  const NAMES = { shacharit: ['Shacharit', 'שַׁחֲרִית', 'Morning'], mincha: ['Mincha', 'מִנְחָה', 'Afternoon'], maariv: ['Maariv', 'מַעֲרִיב', 'Evening'] };
  // Neilah is said only on Yom Kippur, so it is not one of the three daily tiles
  const ALL = { ...NAMES, neilah: ['Neilah', 'נְעִילָה', 'Closing'] };
  // Pages said only with ten
  const TEN = new Set(['barchu', 'barchu2', 'repeat', 'kedusha-sh', 'kedusha-mi', 'kedusha-shab', 'kedusha-mus', 'halfkad', 'kadshalem', 'kaddishy', 'kadrab', 'torah', 'torahreturn', 'yehiratz', 'torahshab', 'torahmi', 'haftarah', 'newmonth', 'duchan', 'hoshanot', 'geshem', 'tal', 'gomel', 'hayom']);

  function pages(abs, service, opt) {
    Cal.setCity(opt.city === 'walled');
    const f = Cal.day(abs, opt.isr), n = Cal.day(abs + 1, opt.isr), p = Cal.day(abs - 1, opt.isr);
    const em = opt.nusach === 'em', { m, d } = f, { high, holy } = f, ten = opt.minyan !== 'alone';
    const o = Cal.flags(abs, service, opt), out = [], T = q => Cal.tachanun(q, em, opt);
    const add = (...ids) => ids.forEach(id => id && out.push(typeof id === 'string' ? { id } : id));
    const when = (c, ...ids) => { if (c) add(...ids); };
    const ledavid = opt.ledavid !== 'no' && (m === 6 || (m === 7 && d <= (opt.ledavid === 'yk' ? 10 : opt.isr ? 21 : 22)));
    const pesach1 = f.pes && d <= (opt.isr ? 15 : 16);
    // Avinu Malkeinu: the Ten Days and, for Ashkenaz, the lesser fasts. Ashkenaz leaves it out on Shabbat.
    const teno = f.ten && (f.erev !== 'Yom Kippur' || (!em && f.dow === 5));
    const avinu = (teno && (em || !f.shab)) || (f.fast && !f.av9 && !em);
    const natl = opt.natl && opt.natl !== 'no' && (f.atzmaut || f.yerushalayim);
    const amida = f.rh ? 'amida-rh' : f.yk ? 'amida-yk' : f.yt ? 'amida-yt' : null;
    const kohanim = opt.isr ? !(f.av9) : false;
    const priest = kohanim ? 'duchan' : null;
    // Av HaRachamim (Ashkenaz) stays out on joyful days, the four special Shabbatot, and most Shabbatot that bless a month
    const omerWeeks = m === 2 || (m === 1 && d > 22) || (m === 3 && d < 6);
    const avhar = !em && (f.yizkor || (f.shab && !f.yt && !high && !f.four && !f.rc && !f.chan && !f.chm && (omerWeeks || (T({ ...f, shab: false }) && !f.mev))));

    if (service === 'shacharit') {
      const letter = !holy && f.erev !== 'Pesach' && f.erev !== 'Yom Kippur' && !(f.chm && f.pes);
      if (em) {
        add('modeh', 'brachot', 'torahbl', 'tallit', 'korbanot', 'ketoret', 'hodu');
        when(holy || f.hr, 'shabpsalms');
        add('baruch', 'ashrei', 'halleluyah', 'azyashir');
      } else {
        add('modeh', 'torahbl', 'tallit', 'matovu', 'yigdal', 'brachot', 'akedah', 'korbanot', 'korbanot2');
        when(high, 'anim', 'shiryom', ledavid && 'ledavid');
        add('ps30', 'baruch');
        when(letter, 'todah');
        when(holy || f.hr || natl, 'shabpsalms');
        add('ashrei', 'halleluyah', 'azyashir');
      }
      when(holy, 'nishmat');
      add('yishtabach', 'barchu', f.shab ? 'yotzershab' : 'yotzer', 'ahavah', 'shema', 'geulah');
      add(amida || (f.shab ? 'amida-shabday' : 'amida-sh'), 'repeat');
      add(f.yk && !em ? 'kedusha-mus' : holy ? 'kedusha-shab' : 'kedusha-sh', priest);

      if (holy) {
        when(avinu, 'avinu');
        when(f.suk && !f.shab, 'lulav');
        when(f.fullHallel || f.halfHallel, 'hallel');
        when(em && f.suk, 'hoshanot');
        add('kadshalem');
        add('torahshab', 'haftarah');
        when(f.shab && !f.yk && !em, 'communal');
        when(f.mev, 'newmonth');
        when(f.yizkor, 'yizkor');
        when(avhar, 'avhar');
        when(f.rh && !f.shab, 'shofar');
        add('returnshab');
        if (!em && f.sa && d === 22) add('geshem');
        if (!em && f.pes && d === 15) add('tal');
        if (em && f.sa && d === 22) add('geshem');
        if (em && f.pes && d === 15) add('tal');
        add(f.rh ? 'musaf-rh' : f.yk ? 'musaf-yk' : f.yt || f.chm ? 'musaf-yt' : 'musaf-shab', 'repeat', 'kedusha-mus');
        when(f.rh && !f.shab, 'hayom');
        // Outside Israel kohanim bless on festivals; when it is also Shabbat, Ashkenaz customs differ, and only Yom Kippur keeps it here
        add(!opt.isr && (f.yk || f.yt || f.rh) && (em || !f.shab || f.yk) ? 'duchan' : priest);
        when(!em && f.suk, 'hoshanot');
        add('kadshalem');
        if (em) {
          when(f.yt || f.chm, 'festpsalm');
          when(f.rc, 'barchinafshi');
          when(f.yt || f.chm || f.rc, 'kaddishy');
          when(!f.yk, 'afterMusaf', 'kaveh', 'barchu2', 'aleinu');
          when(ledavid && !f.yk, 'ledavid');
        } else if (!high) {
          add('einkel', 'aleinu', 'shiryom');
          when(f.rc, 'barchinafshi', 'kaddishy');
          when(ledavid, 'ledavid');
          add('anim', 'kaddishy', 'adonolam');
        } else when(f.rh, 'einkel', 'aleinu', 'adonolam');
        when(f.yt || f.rh, 'kiddushytday');
        when(f.shab && !f.yk, 'kiddushday');
      } else {
        const hallel = f.fullHallel || f.halfHallel || natl;
        const extraMusaf = f.rc || f.chm;
        when(f.fast && !f.av9, 'selichot');
        when(avinu, 'avinu');
        when(o.tach, 'tachanun');
        when(!o.tach && em && !hallel, 'yehishem');
        when(f.suk, 'lulav');
        when(hallel, 'hallel');
        when(em && f.suk, 'hoshanot');
        // The full Kaddish follows Hallel when a Musaf is coming; otherwise a half Kaddish
        add(extraMusaf ? 'kadshalem' : 'halfkad');
        if (em) {
          when(o.reads, 'torah');
          when(f.av9, 'haftarah', 'eicha');
          when(f.meg, 'megillah');
          if (extraMusaf) {
            add('uva', 'beit', 'shiryom');
            when(o.reads, 'torahreturn');
            add('halfkad', f.chm ? 'musaf-yt' : 'musaf-rc', 'repeat', 'kedusha-mus', priest, 'kadshalem');
            when(f.chm, 'festpsalm');
            when(f.rc, 'barchinafshi');
            when(f.rc || f.chm, 'kaddishy');
          } else {
            add('uva', 'kadshalem');
            when(o.reads, 'torahreturn');
            add('beit', 'shiryom');
          }
          add('kaveh', 'barchu2', 'aleinu');
          when(ledavid, 'ledavid');
        } else {
          when(o.reads, 'torah');
          when(o.reads && o.tach && o.mt, 'yehiratz');
          when(f.av9, 'haftarah');
          when(o.reads, 'torahreturn');
          when(f.av9, 'eicha');
          when(f.meg, 'megillah');
          add('uva');
          if (extraMusaf) {
            add('halfkad', f.chm ? 'musaf-yt' : 'musaf-rc', 'repeat', f.hr ? 'kedusha-mus' : 'kedusha-sh', priest);
            when(f.suk, 'hoshanot');
          }
          add('kadshalem', 'aleinu');
          when(!f.av9, 'shiryom');
          when(f.rc, 'barchinafshi', 'kaddishy');
          when(f.chan, 'ps30');
          when(ledavid, 'ledavid');
          add('adonolam', 'six');
        }
        when(natl, 'atzmaut');
      }
      when(f.erev === 'Rosh Hashanah', 'nedarim');
      when(eruv(abs, opt.isr), 'eruvtav');
    }

    if (service === 'mincha') {
      const plain = { id: 'kedusha-sh', cut: !o.fast };
      if (holy) {
        const reading = f.shab || f.yk;
        if (!(f.yk && !em)) add('mi-shab1');
        when(reading, 'torahmi');
        when(f.yk, 'haftarah');
        when(reading, 'halfkad');
        add(amida || 'amida-mishab', 'repeat', f.yk && !em ? 'kedusha-mus' : em ? plain : 'kedusha-mi');
        when(f.shab && !high && T({ ...f, shab: false }) && (T(n) || n.erev), 'tzidkat');
        when(high && (em || !f.shab), 'avinu');
        add('kadshalem');
        when(em && f.shab, 'ps111', 'kaddishy');
        when(!(f.yk && !em), 'aleinu');
        when(f.rh && (d === 1 ? !f.shab : p.shab), 'tashlich');
      } else {
        when(f.av9, 'tallit');
        add(em ? 'offer-mi' : 'ash-mi');
        when(f.av9 && !em, 'shiryom');
        if (f.fast) { add('torah'); when(!em || f.av9, 'haftarah'); add('torahreturn', 'halfkad'); }
        add('amida-mi', 'repeat', em ? plain : 'kedusha-mi');
        when(f.fast, priest);
        when(avinu && (o.tach || f.fast) && f.dow !== 5, 'avinu');
        when(o.tach, 'tachanun-mi');
        when(!o.tach && em, 'yehishem');
        add('kadshalem');
        when(em, 'ps67');
        add('aleinu');
        }
    }

    if (service === 'neilah') {
      add(em ? 'elnora' : 'mi-shab1');
      when(em, 'ashrei', 'halfkad');
      add('neilah', 'repeat', em ? 'kedusha-shab' : 'kedusha-mus', em || opt.isr ? 'duchan' : null, 'avinu', 'neilahend', 'kadshalem');
    }

    if (service === 'maariv') {
      if (holy) {
        when(f.chan, 'chanlight');
        when(!f.yk, 'candles');
        when(f.yk, 'candlesyk', 'kolnidrei');
        if (f.shab) {
          when(!f.yt && !high && !f.chm && !p.yt && !p.rh, 'kabshab', 'lecha');
          add('ps92');
          when(!f.yt && !high && !f.chm && !p.yt && !p.rh && !f.chan, em ? 'madlikin' : 'bameh');
        }
        when(em && f.rh && d === 1, 'achot');
        when(em && f.yt, 'festpsalm');
        when(em, 'barchuv', 'halfkad');
        add('barchu', 'arvitshab1', 'shema', 'arvitshab2');
        add(amida || 'amida-shab');
        when(f.shab, 'vayechulu');
        when(f.yk, 'avinu');
        when(pesach1, 'hallel');
        add('kadshalem');
        when(em && f.shab, 'ps23', 'kaddishy');
        when(em, 'barchu2');
        when(f.omer, 'omer');
        add('aleinu');
        when(ledavid && !em, 'ledavid');
        when(!em, 'adonolam');
        if (f.shab && !f.yk) add('children', 'shalom', 'eshet');
        when(!f.yk, f.rh ? 'kiddushrh' : f.yt ? 'kiddushyt' : 'kiddush');
        when(f.rh, 'simanim');
        when(f.suk, 'sukkah');
      } else {
        const saturday = p.shab, lightAfter = p.holy;
        add(em ? 'arvit0' : 'vehu', 'barchu', 'arvit1', 'shema', 'arvit2');
        const boruch = opt.boruch === 'yes' || (opt.boruch !== 'no' && !opt.isr);
        when(!em && boruch && !p.holy && !f.chm, 'boruch');
        when(!em, 'halfkad'); // in Edot HaMizrach it closes the page before
        add('amida-ar');
        // Vihi Noam is left out when a festival falls on a weekday of the coming week
        let feast = false;
        for (let i = 0; i < 6; i++) { const q = Cal.day(abs + i, opt.isr); if (q.yt || q.high) feast = true; }
        when(saturday && !feast && !f.av9, 'motz');
        // After the evening reading the closing Kaddish leaves out its line about accepted prayers
        if (f.av9 || f.meg) {
          when(!em, { id: 'kadshalem', f: { tit: true } });
          add(f.av9 ? 'eicha' : 'megillah', 'veata', { id: 'kadshalem', f: { tit: em && !f.av9 } });
        } else add('kadshalem');
        when(em, 'shirlam', 'barchu2');
        when(f.omer, 'omer');
        add('aleinu');
        when(ledavid && !em, 'ledavid');
        if (f.av9) { /* Havdalah waits until the fast is over */ }
        else if (saturday) add('havdalah', 'veyiten');
        else when(lightAfter, 'havdalahyt');
        when(f.chan, 'chanlight');
      }
    }
    return out.filter(x => ten || !TEN.has(x.id));
  }
  // The day before a festival that runs into Shabbat
  function eruv(abs, isr) {
    const n = Cal.day(abs + 1, isr), h = q => q.yt || q.rh;
    if (!h(n) || h(Cal.day(abs, isr))) return false;
    for (let i = 1; i < 4; i++) { const q = Cal.day(abs + i, isr); if (q.dow === 6) return i > 1; if (!h(q)) return false; }
    return false;
  }
  // What this service leaves out when there is no minyan, in order
  function skipped(abs, service, opt) {
    const all = pages(abs, service, { ...opt, minyan: 'with' });
    return all.map((x, i) => ({ ...x, after: i ? all[i - 1].id : '' })).filter(x => TEN.has(x.id));
  }

  // Pages from the first Musaf page on use the words of Musaf (rain and dew change there, not at the morning Amidah)
  const inMusaf = (ids, i) => { const k = ids.findIndex(x => /^musaf-|^geshem$|^tal$/.test(x.id)); return k >= 0 && i >= k; };
  // Everything a person meets in a service, for the lists in the Library and for the tests: each page with the headings
  // that show on that day, and every Kaddish in its place
  const KAD = { halfkad: 'Half Kaddish', kadshalem: 'Full Kaddish', kaddishy: 'Mourner’s Kaddish', kadrab: 'Teachers’ Kaddish' };
  function trace(abs, service, opt, b) {
    const ids = pages(abs, service, opt), base = Cal.flags(abs, service, opt), mus = Cal.flags(abs, 'musaf', opt);
    return ids.map((x, i) => {
      const o = { ...(inMusaf(ids, i) ? mus : base), ...x.f }, p = b.pages[x.id], on = p.i.filter(q => Cal.test(q.c, o));
      const heads = on.filter((q, k) => q.hd && on[k + 1] && !on[k + 1].hd).map(q => q.hd);
      return { id: x.id, t: p.t, h: p.h, heads, kaddish: KAD[x.id] ? [KAD[x.id]] : heads.filter(q => /Kaddish/.test(q)) };
    });
  }

  // The service for a moment. now: {abs (civil), min}. Returns the current one and the day each service belongs to.
  function moment(abs, min, sun, after) {
    let night = min >= sun.set, cur;
    if (after === 'yes') night = true;
    if (after === 'no') night = false;
    const early = after !== 'yes' && min < sun.dawn;
    if (night || early) cur = 'maariv';
    else cur = min < sun.noon ? 'shacharit' : 'mincha';
    const heb = abs + (night ? 1 : 0);
    return { cur, heb, night, days: { shacharit: heb, mincha: heb, neilah: heb, maariv: night || early ? heb : heb + 1 } };
  }
  return { NAMES, ALL, pages, skipped, inMusaf, trace, moment, TEN };
})();
if (typeof module !== 'undefined') module.exports = Service;
