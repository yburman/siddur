// Which pages make up each service on a given day.
var Service = (function () {
  const NAMES = { shacharit: ['Shacharit', 'שַׁחֲרִית', 'Morning'], mincha: ['Mincha', 'מִנְחָה', 'Afternoon'], maariv: ['Maariv', 'מַעֲרִיב', 'Evening'] };
  // Pages said only with ten
  const TEN = new Set(['barchu', 'kedusha-sh', 'kedusha-mi', 'kedusha-shab', 'kedusha-mus', 'halfkad', 'kadshalem', 'torah', 'torahreturn', 'torahshab', 'returnshab', 'communal']);

  function pages(abs, service, opt) {
    const f = Cal.day(abs, opt.isr), n = Cal.day(abs + 1, opt.isr), p = Cal.day(abs - 1, opt.isr);
    const em = opt.nusach === 'em', { m, d } = f;
    const high = f.rh || f.yk, holy = f.shab || f.yt || high, ten = opt.minyan !== 'alone';
    const o = Cal.flags(abs, service, opt), out = [];
    const add = (...ids) => ids.forEach(id => id && out.push(typeof id === 'string' ? { id } : id));
    const when = (c, ...ids) => { if (c) add(...ids); };
    const ledavid = m === 6 || (m === 7 && d <= (opt.isr ? 22 : 21));
    const avinu = !f.shab && ((f.ten && !f.erev) || (f.fast && !f.av9 && !em));
    const machzor = { id: 'machzor' };
    const amida = high ? machzor : f.yt ? 'amida-yt' : null;

    if (service === 'shacharit') {
      const letter = !holy && f.erev !== 'Pesach' && f.erev !== 'Yom Kippur' && !(f.chm && f.pes);
      if (em) {
        add('modeh', 'brachot', 'torahbl', 'tallit', 'korbanot', 'ketoret', 'hodu');
        when(holy || f.hr, 'shabpsalms');
        add('baruch', 'ashrei', 'halleluyah', 'azyashir');
      } else {
        add('modeh', 'torahbl', 'tallit', 'matovu', 'yigdal', 'brachot', 'korbanot', 'ps30', 'baruch');
        when(letter, 'todah');
        when(holy || f.hr, 'shabpsalms');
        add('ashrei', 'halleluyah', 'azyashir');
      }
      when(holy, 'nishmat');
      add('yishtabach', 'barchu', f.shab ? 'yotzershab' : 'yotzer', 'ahavah', 'shema', 'geulah');
      add(amida || (f.shab ? 'amida-shabday' : 'amida-sh'));
      if (!high) add(holy ? 'kedusha-shab' : 'kedusha-sh');
      when(f.suk && !f.shab, 'lulav');
      when(f.fullHallel || f.halfHallel, 'hallel');
      when(avinu, 'avinu');
      if (holy) {
        add('torahshab');
        when(f.shab && !em, 'communal');
        add('returnshab');
        if (!high) add(f.yt || f.chm ? 'musaf-yt' : 'musaf-shab', 'kedusha-mus');
        if (em) add('afterMusaf', 'kaveh', 'aleinu');
        else add('einkel', 'anim', 'aleinu', 'shiryom');
        when(f.rc, 'barchinafshi');
        when(ledavid, 'ledavid');
        when(f.shab, 'kiddushday');
      } else {
        when(o.tach, 'tachanun');
        when(!o.tach && em, 'yehishem');
        add('halfkad');
        const reads = o.mt || f.rc || f.chm || f.chan || f.pur || f.fast;
        when(reads, 'torah');
        if (em) {
          when(f.pur, 'megillah');
          add('uva', 'beit');
          when(reads, 'torahreturn');
          add('kadshalem');
          when(f.rc && !f.chm, 'musaf-rc', 'kedusha-mus');
          when(f.chm, 'musaf-yt', 'kedusha-mus');
          add('shiryom');
          when(f.rc, 'barchinafshi');
          add('kaveh', 'aleinu');
          when(ledavid, 'ledavid');
        } else {
          when(reads, 'torahreturn');
          when(f.pur, 'megillah');
          add('uva');
          when(f.rc && !f.chm, 'musaf-rc', 'kedusha-sh');
          when(f.chm, 'musaf-yt', f.hr ? 'kedusha-mus' : 'kedusha-sh');
          add('kadshalem', 'aleinu', 'shiryom');
          when(f.rc, 'barchinafshi');
          when(ledavid, 'ledavid');
          add('six');
        }
      }
    }

    if (service === 'mincha') {
      const plain = { id: 'kedusha-sh', cut: !o.fast };
      if (holy) {
        add('mi-shab1');
        add(amida || 'amida-mishab', em ? plain : 'kedusha-mi');
        when(f.shab && Cal.tachanun({ ...f, shab: false }, em) && (Cal.tachanun(n, em) || n.erev), 'tzidkat');
        when(high && !f.shab, 'avinu');
        add('kadshalem', 'aleinu');
      } else {
        add(em ? 'offer-mi' : 'ash-mi');
        when(f.fast, 'torah', 'torahreturn');
        add('amida-mi', em ? plain : 'kedusha-mi');
        when(avinu && o.tach, 'avinu');
        when(o.tach, 'tachanun-mi');
        add('kadshalem');
        when(em, 'ps67');
        add('aleinu');
      }
    }

    if (service === 'maariv') {
      if (holy) {
        when(f.chan, 'chanlight');
        add('candles');
        if (f.shab) {
          when(!f.yt && !high && !f.chm && !p.yt, 'kabshab', 'lecha');
          add('ps92');
          when(!em && !f.yt && !high && !f.chm && !f.chan, 'bameh');
        }
        add('barchu', 'arvitshab1', 'shema', 'arvitshab2');
        add(amida || 'amida-shab');
        when(f.shab, 'vayechulu');
        add('kadshalem');
        when(f.omer, 'omer');
        add('aleinu');
        when(ledavid && !em, 'ledavid');
        if (f.shab) {
          add('children', 'shalom', 'eshet');
        }
        when(!high, f.yt ? 'kiddushyt' : 'kiddush');
        when(f.suk, 'sukkah');
      } else {
        add(em ? 'arvit0' : 'vehu', 'barchu', 'arvit1', 'shema', 'arvit2');
        when(!em && !opt.isr && !p.shab && !p.yt && !f.chm, 'boruch');
        add('halfkad', 'amida-ar');
        // The Saturday night additions are left out when a festival falls in the coming week
        let feast = false;
        for (let i = 0; i < 6; i++) { const q = Cal.day(abs + i, opt.isr); if (q.yt || q.rh || q.yk) feast = true; }
        when(p.shab && !feast, 'motz');
        when(f.pur, 'megillah');
        add('kadshalem');
        when(em, 'shirlam');
        when(f.omer, 'omer');
        add('aleinu');
        when(ledavid && !em, 'ledavid');
        when(o.motz, 'havdalah');
        when(f.chan, 'chanlight');
      }
    }
    return out.filter(x => ten || !TEN.has(x.id));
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
    return { cur, heb, night, days: { shacharit: heb, mincha: heb, maariv: night || early ? heb : heb + 1 } };
  }
  return { NAMES, pages, moment, TEN };
})();
if (typeof module !== 'undefined') module.exports = Service;
