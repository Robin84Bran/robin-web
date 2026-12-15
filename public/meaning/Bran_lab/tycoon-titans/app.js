(() => {
  'use strict';
  const E = Titans,
    D = TitanData,
    by = (id) => document.getElementById(id),
    dialog = document.querySelector('dialog'),
    canvas = document.querySelector('canvas');
  const paths = {
    empire: 'M3 20V9h5v11M8 20V4h8v16M16 20V12h5v8M2 20h20M12 8v1m0 3v1',
    invest: 'M3 19V5m0 14h18M6 14l5-5 4 4 6-8m-5 0h5v5',
    lab: 'M9 3h6m-5 0v7l-6 9a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2l-6-9V3M8 15h8',
    worlds: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
    sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
    mute: 'M3 9h4l5-4v14l-5-4H3z M16 9l5 6m0-6-5 6',
    help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01',
    save: 'M4 3h12l5 5v13H3V3zM8 3v6h8V3M7 21v-7h10v7',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    shield: 'M12 2l9 4v5q0 7-9 11-9-4-9-11V6Z M8 12l3 3 5-6',
    flag: 'M4 22V4c6-5 10 4 16-1v11c-6 5-10-4-16 1',
    down: 'M6 9l6 6 6-6',
    right: 'M9 6l6 6-6 6',
    arrow: 'M3 12h18m-7-7 7 7-7 7',
    close: 'M5 5l14 14M5 19 19 5',
    plus: 'M12 4v16M4 12h16',
    lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
    bolt: 'M13 2L4 14h7l-1 8 10-12h-8z',
    check: 'M4 13l5 5L20 6',
    time: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 3',
    crown: 'M3 7l5 4 4-7 4 7 5-4-2 11H5zM6 21h12',
    pulse: 'M3 12h5l2-7 4 14 2-7h5',
    reset: 'M4 5v6h6M4 11a8 8 0 1 1 2 7',
    pause: 'M8 5v14M16 5v14',
    chest: 'M3 10l2-6h14l2 6v10H3zM3 11h18M10 10v4h4v-4',
    star: 'M12 3l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
    cloud: 'M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 1 1 0 8M13 12l-3 5h4l-3 5',
  };
  const ic = (name) =>
    `<svg class="ico" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const coin =
    '<svg viewBox="0 0 32 32" class="coin" aria-hidden="true"><circle cx="16" cy="17" r="15" fill="#b6690d"/><circle cx="16" cy="15" r="14" fill="#ffbd32" stroke="#ffe37d" stroke-width="2"/><circle cx="16" cy="15" r="10.5" fill="#f69c13" stroke="#cb710b"/><path d="m16 6 2.5 5.6 6 .8-4.5 4.4 1.2 6-5.2-3-5.2 3 1.2-6-4.5-4.4 6-.8Z" fill="#ffe887"/></svg>';
  const sprite = (i, lv = 1) =>
    `<span class="sprite" aria-hidden="true" style="--x:${(i * 100) / 3}%;--y:${lv > 1 ? 100 : 0}%"></span>`;
  const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 }),
    sign = (n) => (n > 0 ? '+' : '') + fmt(n);
  const pip = globalThis.assets?.pip || 'art/pip.webp';
  const button = (act, label, cls = '', off = false) =>
    `<button class="btn ${cls}" data-act="${act}" ${off ? 'disabled' : ''}>${label}</button>`;
  const square = (act, title, icon = act) =>
    `<button class="square" data-act="${act}" title="${title}" aria-label="${title}">${ic(icon)}</button>`;
  const link = (act, label) =>
    `<button class="shortcut" data-act="${act}">${label}${ic('right')}</button>`;
  const line = (name, v, cls = '') =>
    `<div class="statline"><span>${name}</span><strong class="${cls}">${v}</strong></div>`;
  const SAVE_SLOT = 'bran-tycoon-titans-v1';
  let book = E.fresh(),
    baseline = null,
    protectedSave = false,
    s,
    screen = '',
    sound = false,
    audio,
    battle = null,
    paused = false,
    marketRows = [],
    checking = false,
    pending = null,
    toastTimer,
    offer = 100;
  const X = TitanExchange({ game: () => s, modal, ic, fmt, sign, coin, line, link, button });
  const portfolio = TitanPortfolio({
    fund: () => book.fund,
    commit: (f) => {
      const next = { ...book, fund: f };
      if (JSON.stringify(next).length > 1999800) throw Error('full');
      book = next;
      save();
      controls();
    },
    warning: () => by('warning').textContent,
    modal,
    ic,
    fmt,
    sign,
    coin,
    line,
    link,
    button,
    token: X.token,
    chime,
  });
  const unit = () => (E.stocks(s) ? 'quarter' : E.real(s) ? 'day' : 'week'),
    world = () => E.worlds[s.id][0];
  function warn(msg) {
    by('warning').hidden = !msg;
    by('warning').textContent = msg;
  }
  try {
    baseline = localStorage.getItem(SAVE_SLOT);
    if (baseline !== null) book = E.parse(baseline);
  } catch {
    protectedSave = true;
    warn('Save unavailable. Playing in memory only. Use Save game to export your city.');
  }
  function select() {
    by('toast').classList.remove('on');
    X.reset();
    s = E.replay(book.active, book.slots[book.active]);
  }
  function stamp() {
    try {
      if (book.slots[s.id].some(([action]) => action === 'build'))
        localStorage.setItem('bran-mini-TycoonTitans-complete', 'true');
    } catch {}
  }
  function save(explicitRestore = false) {
    if (protectedSave && !explicitRestore) return false;
    try {
      if (localStorage.getItem(SAVE_SLOT) !== baseline) {
        protectedSave = true;
        warn('Another tab changed this save. Export this city or reload to use the newer one.');
        return;
      }
      const raw = JSON.stringify(book);
      localStorage.setItem(SAVE_SLOT, raw);
      baseline = raw;
      protectedSave = false;
      stamp();
      warn('');
      return true;
    } catch {
      warn('Your browser could not save. Export a copy before leaving.');
    }
  }
  function move(action, i, n = null) {
    const cmd = [action, i, n],
      log = book.slots[s.id];
    if (log.length >= 3000 || JSON.stringify(book).length > 1999800) {
      notice('Save full. Start a fresh world.');
      return false;
    }
    E.move(s, cmd);
    log.push(cmd);
    if (E.done(s)) {
      const best = book.records[s.id];
      if (!best || s.stars > best[0] || (s.stars === best[0] && s.best > best[1]))
        book.records[s.id] = [s.stars, s.best];
    }
    save();
    return true;
  }
  function chime(notes = [540, 820]) {
    if (!sound) return;
    try {
      audio = audio || new AudioContext();
      audio.resume();
      notes.forEach((hz, j) => {
        const osc = audio.createOscillator(),
          g = audio.createGain(),
          t = audio.currentTime + 0.08 * j;
        osc.frequency.value = hz;
        osc.type = 'sine';
        osc.connect(g).connect(audio.destination);
        g.gain.setValueAtTime(0.06, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.start(t);
        osc.stop(t + 0.25);
      });
    } catch {}
  }
  function notice(msg) {
    clearTimeout(toastTimer);
    by('toast').textContent = msg;
    by('toast').classList.add('on');
    toastTimer = setTimeout(() => by('toast').classList.remove('on'), 2500);
  }
  function modal(title, body, icon = 'crown', kind = '') {
    if (!kind.includes('portfolio')) portfolio.cancel();
    screen = title;
    by('sheet').innerHTML =
      `<div class="toolbar"><h2 id="dialogTitle">${ic(icon)}${title}</h2>${square('close', 'Close', 'close')}</div><div class="content ${kind}">${body}</div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    by('sheet').querySelector('.square').focus({ preventScroll: true });
  }
  function hide() {
    portfolio.cancel();
    screen = '';
    dialog.close();
  }
  const isOver = () => E.done(s);
  const rate = () => (s.id === 4 && marketRows.at(-1)?.date > s.date ? marketRows.at(-1) : null);
  function mission() {
    if (isOver())
      return ['Season complete', 'Check your stars and try another strategy.', 'results', 'See results'];
    if (E.stocks(s) && !E.spread(s))
      return [
        'Pick a team',
        'Own a slice of a company or try a basket of stocks. Can you beat Pip’s S&P 500 ETF?',
        'invest',
        'Find a stock or ETF',
      ];
    if (!s.level[1])
      return [
        'Power up',
        'Build a Power Plant to earn 44 more coins and double your research speed.',
        'lot:1',
        'Build Power Plant',
        200,
      ];
    if (!E.spread(s))
      return [
        'Buy a piece',
        E.real(s)
          ? 'Pick a currency crate. Watch its value change with real prices.'
          : 'Own part of a business. Hold it to grow your shares every week.',
        'invest',
        'Invest coins',
      ];
    if (!s.lab[0])
      return [
        'Find a bargain',
        'Unlock the Price Scanner to spot prices below their recent average.',
        'lab',
        'Visit Research',
      ];
    if (!s.flags.mix)
      return [
        'Spread your bets',
        'Hold two different picks for one turn to earn a shield and qualify for the Sky Port.',
        'invest',
        'Choose investments',
      ];
    if (!s.lab[1])
      return [
        'Build a habit',
        'Auto Pilot buys the same coin amount each turn, even when prices fall.',
        'lab',
        'Unlock Auto Pilot',
      ];
    if (s.auto < 0 && !s.flags.plan)
      return [
        'Set a course',
        'Choose one investment for Auto Pilot. Keep it going for three turns.',
        'invest',
        'Set up Auto Pilot',
      ];
    if (!s.lab[2])
      return [
        'Make chips',
        'Research Chip Design. Your new factory adds a shield for every storm.',
        'lab',
        'Visit Research',
      ];
    if (!s.level[2])
      return [
        'Tech boom',
        'Put your new blueprint to work. Build a Chip Works on the lower left pad.',
        'lot:2',
        'Build Chip Works',
        400,
      ];
    if (!s.lab[4])
      return ['Take flight', 'Research Sky Engines to open the final island.', 'lab', 'Visit Research'];
    if (!s.level[3])
      return [
        'Open the skies',
        'Build a Sky Port to boost all your business income by 15%.',
        'lot:3',
        'Build Sky Port',
        600,
      ];
    if (!s.flags.wait)
      return [
        'Time to grow',
        'Hold one pick for three turns. Give it time to change in value.',
        'invest',
        'Check investments',
      ];
    if (!s.lab[5])
      return [
        'Go bigger',
        'Unlock Turbo Teams to build your biggest businesses yet.',
        'lab',
        'Visit Research',
      ];
    return [
      'Chase three stars',
      'Upgrade your islands, defend the tower and grow your empire value.',
      'hq',
      'See season goals',
    ];
  }
  function controls() {
    by('nav').innerHTML = [
      ['home', 'empire', 'Empire'],
      ['invest', 'invest', 'Invest'],
      ['trips', 'time', 'Stocks'],
      ['lab', 'lab', 'Research'],
      ['worlds', 'worlds', 'Worlds'],
    ]
      .map(
        ([a, i, t]) =>
          `<button data-act="${a}" class="${a === 'home' ? 'current' : ''}" ${battle ? 'disabled' : ''}>${ic(i)}${t}</button>`,
      )
      .join('');
    by('tools').innerHTML =
      square('sound', sound ? 'Mute sound' : 'Turn sound on', sound ? 'sound' : 'mute') +
      (battle ? '' : square('save', 'Save game') + square('help', 'How to play'));
    by('saved').innerHTML =
      ic('save') + (protectedSave || !by('warning').hidden ? 'Export game' : 'Saved on this device');
  }
  function metric(label, text, icon, color = '', act = 'hq') {
    return `<button data-act="${act}" class="metric">${icon}<span><span class="label">${label}</span><span class="num ${color}">${text}</span></span></button>`;
  }
  function render() {
    controls();
    by('hud').innerHTML =
      `<button data-act="worlds" class="location"><span class="kicker">${ic('pin')}${E.stocks(s) ? 'History' : s.id === 4 ? 'Daily market' : s.id === 3 ? 'Market replay' : 'Scenario 0' + (s.id + 1)} <span>·</span> ${E.real(s) ? s.date : 'Level ' + E.rank(s)}</span><h2>${world()}${ic('down')}</h2></button>
 <div class="metrics">${metric('Coins', fmt(s.cash), coin, 'gold')}${metric('Per ' + unit(), '+' + fmt(E.income(s)), ic('invest'), 'lime')}${metric('Research', s.points, ic('lab'), 'cyan', 'lab')}${metric('Shields', E.strength(s) + '<small> / 5</small>', ic('shield'), 'purple', 'armor')}</div>`;
    by('pads').innerHTML =
      Sky.pads
        .map(([x, y], i) => {
          const lv = s.level[i],
            locked = E.lock(s, i);
          return `<button class="pad ${lv ? 'live' : locked ? 'locked' : 'open'}" data-act="lot:${i}" style="left:${x * 100}%;top:${y * 100}%"><span class="marker">${lv ? '' : ic(locked ? 'lock' : 'plus')}${E.lots[i].name}${lv ? `<b>Lv ${lv}</b>` : ''}</span></button>`;
        })
        .join('') +
      `<button class="pad hq" data-act="hq" style="left:50%;top:44%"><span class="marker"><b>${ic('crown')}</b>Titan HQ</span></button>`;
    const [title, body, act, label, cost] = mission(),
      turns = E.length(s),
      t = Math.min(turns, s.turn + 1),
      due = E.due(s),
      daily = s.id === 4 && !rate();
    by('side').innerHTML = `<div class="panel" id="mission">
 <div><div class="kicker">${ic('flag')}${isOver() ? 'Results' : 'Mission'}</div><img alt="" src="${pip}"><h3>${title}</h3><p>${body}</p></div>
 ${button(act, label + (cost ? ' ' + coin + ' ' + cost : ic('arrow')), 'main')}</div>
 <div class="panel" id="clock">
 <div class="between"><span class="num">${E.stocks(s) ? 'Qtr' : unit()} ${t}<small> / ${turns}</small></span>${link(isOver() ? 'results' : 'hq', isOver() ? 'Results' : 'Goals')}</div>
 <div class="slices">${Array.from({ length: turns }, (_, i) => `<i class="${i < s.turn ? 'filled' : i === s.turn ? 'now' : ''}"></i>`).join('')}</div>
 <div class="row smalltext">${ic('cloud')} ${isOver() ? s.wins + ' storms won' : due ? 'Storm incoming!' : 'Storm in ' + (3 - (s.turn % 4)) + ' ' + unit() + (s.turn % 4 === 2 ? '' : 's')}</div>
 ${button(isOver() ? 'worlds' : daily ? 'rates' : 'advance', isOver() ? 'Choose world' : daily ? (checking ? 'Checking rates…' : 'Check new rates') : due ? ic('shield') + ' Defend tower' : (rate() ? 'Use latest' : 'Next ' + unit()) + ' ' + ic('arrow'), due ? 'big main' : 'big', checking && daily)}
 </div>`;
    const stock = E.stocks(s);
    const feed = stock
      ? s.last
        ? X.news()
        : 'First quarter · Each slice starts at 100 coins'
      : E.real(s)
        ? D.source + ' · ' + s.date
        : E.bulletin(s);
    by('feed').innerHTML =
      `<div class="between"><div class="row"><span class="kicker">${ic('pulse')} ${stock ? 'Stocks & ETFs' : E.real(s) ? 'Market data' : 'Island news'}</span><span class="news soft">${feed}</span></div>${link('invest', stock ? 'See all picks' : 'Invest')}</div>
 <div class="market-list">${(stock ? X.lineup() : [0, 1, 2, 3])
   .map(
     (i) =>
       `<button data-act="pick:${i}" class="market-card">${asset(i)}<span><strong>${E.names(s)[i]}</strong>${quote(i)}${s.units[i] ? '<small class="owned gold">' + (s.auto === i ? 'Auto · ' : '') + 'Own ' + fmt(E.value(s, i)) + '</small>' : ''}</span>${ic('right')}</button>`,
   )
   .join('')}</div>`;
    Sky.draw(s, 0, null);
  }
  function asset(i) {
    return E.stocks(s)
      ? X.token(i)
      : E.real(s)
        ? `<span class="currency">${D.symbols[i]}</span>`
        : sprite(i);
  }
  function quote(i) {
    if (E.stocks(s)) return `<span class="smalltext">${fmt(s.prices[i])} ${X.change(i)}</span>`;
    const p = s.prices[i],
      prev = s.history.at(-2)?.[i],
      pct = prev ? Math.round((p / prev - 1) * 10000) / 100 : 0;
    return `<span class="smalltext">${fmt(p)} ${E.real(s) ? ' / crate' : ' / share'} ${prev ? `<b class="${pct < 0 ? 'red' : 'lime'}">${sign(pct)}%</b>` : ''}</span>`;
  }

  function lot(i) {
    const L = E.lots[i],
      lvl = s.level[i],
      locked = E.lock(s, i),
      cost = L.cost[lvl],
      afford = cost <= s.cash;
    const prompt = locked
      ? lvl === 3
        ? ''
        : button(i === 3 && s.lab[4] ? 'invest' : 'lab', locked + ic('arrow'), 'main')
      : button(
          'build:' + i,
          (lvl ? 'Upgrade' : 'Build') + ' ' + L.name + ' ' + coin + ' ' + cost,
          'main',
          !afford,
        );
    modal(
      L.name,
      `<div class="preview">${sprite(i, lvl + 1)}<div><div class="kicker">${lvl === 3 ? 'Max level' : lvl ? 'Level ' + lvl + ' → ' + (lvl + 1) : 'New business'}</div><h3>+${L.earn[Math.min(3, lvl + 1)]} per ${unit()}</h3><p>${L.skill}</p></div></div>
 ${line('Your coins', fmt(s.cash), 'gold')}${!locked ? line('Coins left after building', afford ? fmt(s.cash - cost) : fmt(cost - s.cash) + ' more needed', afford ? '' : 'gold') : ''}
 ${!locked && s.cash >= 150 && s.cash - cost < 150 ? '<p class="gold">This switches off your 150-coin shield. You can earn it back.</p>' : ''}
 ${isOver() ? button('results', 'See results') : prompt}`,
      'empire',
    );
  }
  function lab() {
    modal(
      'Research',
      `<div class="between"><span class="kicker">${ic('lab')} ${s.points} point${s.points === 1 ? '' : 's'}</span><span class="soft">+${s.level[1] ? 2 : 1} per ${unit()}</span></div>
 <div class="grid">${E.tech.map(([name, price, info], i) => `<div class="box"><h4>${ic(['invest', 'time', 'empire', 'shield', 'worlds', 'bolt'][i])}${name}</h4><p>${info}</p>${s.lab[i] ? `<strong class="lime">${ic('check')} Unlocked</strong>` : button('learn:' + i, 'Unlock · ' + price + ' pts', 'small ' + (s.points >= price ? 'main' : ''), s.points < price || isOver())}</div>`).join('')}</div>`,
      'lab',
    );
  }
  function lastMarket() {
    const a = s.last;
    if (!a) return '';
    const order = a.order,
      unitWord = E.stocks(s) ? 'slices' : E.real(s) ? 'crates' : 'shares';
    const receipt = ['Price change ' + sign(a.delta) + ' coins'];
    if (a.reinvest) receipt.push(fmt(a.reinvest) + ' in new shares');
    if (order >= 0) {
      const earlier = s.history.at(-2)[order];
      receipt.push(
        'Auto Pilot bought ' +
          fmt(50 / s.prices[order]) +
          ' ' +
          E.names(s)[order] +
          ' ' +
          unitWord +
          ' for 50. At the previous price, 50 bought ' +
          fmt(50 / earlier) +
          '.',
      );
    }
    return (
      '<div class="recap"><span class="label">Last ' +
      unit() +
      '</span>' +
      receipt.join(' · ') +
      '</div>'
    );
  }
  function trade(fresh = false) {
    if (E.stocks(s)) return X.trade('', fresh);
    modal(
      'Invest',
      `${button('trips', ic('time') + ' Real prices & replays · 108 picks', 'sub')}<div class="between"><span class="row gold">${coin} ${fmt(s.cash)} available</span><span>${fmt(E.invested(s))} invested</span></div>
 <p>${E.real(s) ? D.source + ' · ' + s.date + '. Crates change with exchange rates.' : E.bulletin(s) + ' Each week, shares pay a 2.5% game bonus that buys more shares.'}</p>
 <div class="grid">${E.names(s)
   .map(
     (
       name,
       i,
     ) => `<button class="box" data-act="pick:${i}"><div class="row">${asset(i)}<div><strong>${name}</strong><br>${quote(i)}</div></div>
 <div class="between"><span class="${s.units[i] ? 'gold' : 'soft'}">${s.units[i] ? 'Own ' + fmt(E.value(s, i)) + ' coins' : 'View pick'}${s.auto === i ? ' · Auto' : ''}</span>${s.lab[0] && E.deal(s, i) ? '<b class="lime">Dip</b>' : ic('right')}</div></button>`,
   )
   .join('')}</div>
 ${lastMarket()}<p class="smalltext">${s.lab[1] ? 'Auto Pilot buys 50 coins of one pick after each turn.' : 'Research Auto Pilot to invest on a schedule.'} ${s.flags.mix ? '' : 'Hold two picks together for a shield.'}</p>`,
      'invest',
    );
  }
  function pick(i) {
    const p = s.prices[i],
      v = E.value(s, i),
      diff = Math.round((v - s.basis[i]) * 100) / 100,
      avg = E.guide(s, i);
    const real = E.real(s),
      aut = s.auto === i,
      unitName = E.stocks(s) ? 'slices' : real ? 'crates' : 'shares';
    const history = s.history
      .slice(-5)
      .map((row) => row[i])
      .filter((x) => x !== null);
    modal(
      E.names(s)[i],
      `${
        E.stocks(s)
          ? X.chart(i)
          : `<div class="preview">${asset(i)}<div><h3>${fmt(p)} coins ${real ? 'per crate' : 'per share'}</h3>
 <p>${real ? fmt(D.amounts[i]) + ' ' + D.symbols[i] + ' in one crate. ' + D.source + ' · ' + s.date + '.' : 'Each week your shares earn 2.5% more shares. The price can still fall.'}</p></div></div>
 ${line('Recent prices', history.map(fmt).join(' → '))}`
      }
 ${s.lab[0] ? `<p class="hint">${ic('invest')} ${E.deal(s, i) ? 'Possible bargain!' : 'Price Scanner'} Average ${fmt(avg)} over ${history.length} price${history.length === 1 ? '' : 's'}. A low price can fall further.</p>` : ''}
 ${s.units[i] ? line(fmt(s.units[i]) + ' ' + unitName + ' · ' + s.age[i] + ' ' + unit() + (s.age[i] === 1 ? '' : 's') + ' held', fmt(v) + ' coins (' + sign(diff) + ')', diff >= 0 ? 'lime' : 'red') : ''}
 ${
   isOver()
     ? ''
     : `<div class="between"><strong>Choose amount</strong><span class="gold">${coin} ${fmt(s.cash)} left</span></div>
 <div class="choices">${[50, 100, 250, 500].map((n) => button('offer:' + i + ':' + n, n, offer === n ? 'selected' : '', s.cash < n)).join('')}</div>
 ${button('buy:' + i, offer > s.cash ? 'Earn more coins' : 'Invest ' + offer + ' · Get ' + fmt(offer / p) + ' ' + unitName, 'main', offer > s.cash)}
 <div class="row spread">${s.lab[1] ? button('auto:' + i, aut ? 'Stop Auto Pilot · ' + s.streak + ' buys' : 'Auto Pilot · 50 / ' + unit(), aut ? 'sub' : '') : button('lab', ic('lock') + ' Auto Pilot')}${v ? button('sell:' + i, 'Sell all · ' + fmt(v)) : ''}</div>
 <p class="smalltext">${s.lab[1] ? 'Auto Pilot invests after income and skips if coins run low. One plan at a time.' : 'Hold for three turns to earn the patience badge.'}${aut ? ' Selling stops your plan.' : ''}</p>`
 }
 ${link('back', 'All investments')}`,
      'invest',
    );
  }
  function armor() {
    modal(
      'Storm shields',
      `<div class="preview"><span class="big-icon purple">${ic('shield')}</span><div><h3>${E.strength(s)} / 5 charged</h3><p>More shields stop more clouds automatically. Check your power before a storm.</p></div></div>
 ${['Keep 150 coins', 'Hold two different picks', 'Hold three different picks', 'Build Chip Works', 'Research Storm Grid'].map((a, i) => line(a, [s.cash >= 150, E.spread(s) > 1, E.spread(s) > 2, s.level[2], s.lab[3]][i] ? ic('check') : '—', 'lime')).join('')}
 ${button('close', 'Back to the city', 'main')}`,
      'shield',
    );
  }
  function hq() {
    const goal = E.target(s),
      worth = E.worth(s);
    const stars = [
      E.built(s) === 4,
      s.wins >= E.winsNeeded(s),
      worth >= goal && s.flags.mix && s.flags.wait,
    ];
    const goals = [
      'Build all four businesses',
      'Win ' + E.winsNeeded(s) + ' storms · ' + s.wins + ' won',
      'Reach ' + fmt(goal) + ' value with Mix and Patience',
    ];
    modal(
      isOver() ? (s.stars === 3 ? 'Titan champion!' : 'Season complete') : 'Titan HQ',
      `<div class="between"><h3 class="gold">${fmt(worth)} value</h3><span class="starline">${stars.map((b) => '<span class="' + (b ? 'gold' : '') + '">★</span>').join('')}</span></div>
 <p>${fmt(s.cash)} coins + ${fmt(E.invested(s))} invested + ${fmt(s.capital)} spent building.</p>
 ${goals.map((g, i) => line(g, stars[i] ? ic('check') : '☆', 'gold')).join('')}
 ${E.stocks(s) ? X.ledger() + lastMarket() : ''}
 <div class="kicker">City badges</div>
 <div class="badges">${[
   ['mix', 'Mix', 'Hold two picks for a turn'],
   ['wait', 'Patience', 'Hold one for three turns'],
   ['scout', 'Scout', 'Buy a dip with the scanner'],
   ['plan', 'Planner', 'Three Auto Pilot buys in a row'],
   ['reserve', 'Ready', 'Enter a storm with 150 coins'],
 ]
   .map(
     ([flag, label, hint]) =>
       `<div class="${s.flags[flag] ? 'lime' : ''}">${ic(s.flags[flag] ? 'check' : 'lock')} <b>${label}</b> · ${hint}</div>`,
   )
   .join('')}</div>
 ${isOver() ? button('reset:' + s.id, 'Replay this world', 'main') + button('worlds', 'Choose another world') : button('armor', 'Check shields', 'sub') + button('close', 'Back to the city', 'main')}`,
      'crown',
    );
  }
  function worlds() {
    modal(
      'Worlds',
      `${button('trips', ic('time') + ' My portfolio & stock replays', 'sub')}<p>Each world saves separately. Pick up where you left off or replay a season to beat your record.</p>
 ${E.worlds
   .slice(0, 5)
   .map(([name, blurb], i) => {
     const run = E.replay(i, book.slots[i]),
       record = book.records[i];
     return `<div class="world ${i === s.id ? 'here' : ''}"><button data-act="world:${i}"><span class="label">${['Easy · 16 weeks', 'Wild · 16 weeks', 'Tactical · 16 weeks', 'Real rates · replay', 'Real rates · daily'][i]}${record ? ' · Best ' + record[0] + '★ · ' + fmt(record[1]) : ''}</span><h4>${name} ${i === s.id ? ' · Playing' : ''}${ic('right')}</h4><p>${blurb}${run.turn ? ' ' + run.turn + '/16 done.' : ''}</p></button>${book.slots[i].length ? square('reset:' + i, 'Restart ' + name, 'reset') : ''}</div>`;
   })
   .join('')}
 <p class="smalltext">${D.source} · through ${D.rows.at(-1).date}. Daily Harbor checks the ECB only when you ask. All businesses and rewards are fictional.</p>`,
      'worlds',
    );
  }
  function help() {
    modal(
      'How to play',
      `<div class="preview"><img src="${pip}" alt=""><div><h3>Hi, I’m Pip!</h3><p>Build a floating city in ${E.length(s)} turns. Grab three stars at Titan HQ to become a champion.</p></div></div>
 <p><b>Build.</b> Tap a pad or upgrade a business. Your farm already earns coins. Next ${unit()} pays you and advances the market.</p>
 <p><b>Invest.</b> Tap Stocks for your long-term portfolio or replay history. An ETF lets you own pieces of many companies at once. Check recent prices, spread your coins and save some for storms. A price can keep falling.</p>
 <p><b>Research.</b> Unlock new islands and Auto Pilot. It invests the same amount every turn so low prices buy more.</p>
 <p><b>Defend.</b> Every fourth turn, tap clouds or clear them all with a pulse. Shields help. Escaped clouds take part of that turn’s income.</p>
 <p class="smalltext">Virtual coins only. Stock trips use historical estimates from public SEC filings. Other city adventures use made-up companies or currencies. Real rates come from the European Central Bank. No purchases. F toggles fullscreen where supported. Space fires a pulse. P pauses.</p>
 ${link('source', 'How stock prices work')}${button('close', 'Let’s build', 'main')}`,
      'help',
    );
  }
  function storage() {
    modal(
      'Save game',
      `<p>Your portfolio and nine worlds live in this browser. Export JSON to keep them together or move to a new device.</p>
 ${button('export', ic('save') + ' Export JSON', 'main')}${button('import', 'Import JSON')}
 ${protectedSave ? '<p class="gold">Automatic saving is paused to protect your existing data. Export before leaving.</p>' : ''}
 ${button('reset:' + s.id, ic('reset') + ' Restart ' + world(), 'warn')}`,
      'save',
    );
  }
  function askReset(i) {
    modal(
      'Restart world?',
      `<p>This clears the current city in ${E.worlds[i][0]}. Your best result and all other worlds stay safe.</p>${button('restart:' + i, 'Restart this city', 'warn')}${button('close', 'Keep playing', 'main')}`,
      'reset',
    );
  }
  by('import').onchange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      if (file.size > 2000000) throw Error('large');
      const text = await file.text();
      const data = E.parse(text);
      const legacy = JSON.parse(text).version < 3;
      if (!dialog.open || screen !== 'Save game') return;
      pending = data;
      if (legacy) pending.fund = book.fund;
      modal(
        'Restore cities?',
        `<p>This file opens ${E.worlds[pending.active][0]} and replaces all nine local worlds. ${legacy ? 'This older file keeps your current portfolio. A v0.1 file has no stock trips.' : 'Your long-term portfolio will also be replaced.'} Export first to keep both games.</p>${button('restore', 'Replace local game', 'warn')}${button('close', 'Cancel', 'main')}`,
        'save',
      );
    } catch {
      if (screen === 'Save game')
        modal(
          'Can’t load file',
          '<p>Pick a valid Tycoon Titans v0.1, v0.2, v0.3 or v0.4 JSON export. Your cities are safe.</p>' +
            button('save', 'Back', 'main'),
          'save',
        );
    }
  };
  function exportGame() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(book)], { type: 'application/json' }));
    a.download = 'Tycoon-Titans-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function settle(stopped = null) {
    const row = rate();
    if (!move('turn', stopped, row ? [row.date, ...row.prices] : null)) {
      render();
      return;
    }
    const a = s.last;
    render();
    Sky.pop(-1);
    chime(a.bonus ? [540, 650, 860, 1080] : [590, 730]);
    if (stopped !== null) {
      modal(
        a.bonus ? 'Storm defeated!' : 'Storm passed',
        `<div class="preview"><img src="${pip}" alt=""><div><h3>${a.stopped} / ${a.clouds} stopped</h3><p>${a.bonus ? 'The city earned a defense bonus.' : 'Stop 75% for a win. Spare coins and a mix of picks power your shields.'}</p></div></div>
   ${line('Business income', '+' + a.gross)}${line('Cloud damage', a.lost ? '−' + a.lost : '0', 'red')}${line('Defense bonus', '+' + a.bonus, 'gold')}${line('Research', '+' + a.points, 'cyan')}${lastMarket()}
   ${button(isOver() ? 'results' : 'close', isOver() ? 'Season results' : 'Back to the city', 'main')}`,
        'shield',
      );
    } else {
      notice(
        '+' +
          a.gross +
          ' coins · +' +
          a.points +
          ' research' +
          (a.order >= 0 ? ' · Auto −50' : '') +
          (E.stocks(s) ? ' · Picks ' + sign(a.delta) : '') +
          (a.reinvest ? ' · +' + fmt(a.reinvest) + ' reinvested' : ''),
      );
    }
  }
  function briefing() {
    modal(
      'Storm ' + (1 + Math.floor(s.turn / 4)) + ' of ' + E.length(s) / 4,
      `<div class="preview"><span class="big-icon purple">${ic('cloud')}</span><div><h3>Protect Titan HQ!</h3><p>Tap the purple clouds before they reach your tower. Hit Pulse or Space to clear the sky every four seconds.</p></div></div>
 ${line('Automatic shields', E.strength(s) + ' / 5', 'purple')}<p>Stop 75% to win ${60 * Math.ceil((s.turn + 1) / 4)} coins. Each leak costs 8% of this turn’s income, up to 75%.</p>
 ${button('fight', ic('shield') + ' Start defense', 'main')}${button('armor', 'Check my shields')}`,
      'cloud',
    );
  }
  function battleHud() {
    if (!battle) return;
    const a = battle.snapshot();
    by('counter').textContent = a.stopped + ' / ' + a.total;
    by('timer').textContent = Math.ceil(a.remaining) + 's';
    by('fire').disabled = paused || a.cooldown > 0;
    by('fire').textContent = a.cooldown > 0 ? 'Pulse · ' + Math.ceil(a.cooldown) + 's' : 'Pulse!';
    by('pause').textContent = paused ? 'Resume' : 'Pause';
  }
  function fight() {
    hide();
    paused = false;
    by('toast').classList.remove('on');
    battle = TitanStorm.create({
      wave: Math.ceil((s.turn + 1) / 4),
      armor: E.strength(s),
      onHit: () => chime([820]),
      onFinish: ({ stopped }) => {
        battle = null;
        paused = false;
        by('map').classList.remove('play');
        document.body.classList.remove('defense');
        settle(stopped);
      },
    });
    by('map').classList.add('play');
    document.body.classList.add('defense');
    by('pads').innerHTML = '';
    controls();
    by('side').innerHTML =
      `<div class="panel combat"><div class="kicker">${ic('cloud')} Storm ${Math.ceil((s.turn + 1) / 4)} · <span id="timer"></span></div><h3 id="counter"></h3><p>Tap the clouds! Pulse clears the sky. ${E.strength(s)} shields online.</p><div class="row spread"><button class="btn main big" id="fire" data-act="pulse"></button><button class="btn" id="pause" data-act="pause"></button></div></div>`;
    battleHud();
    by('game').scrollIntoView({ block: 'center', behavior: 'instant' });
    canvas.focus();
  }
  canvas.addEventListener('click', (e) => {
    if (!battle || paused) return;
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    battle.tap((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    battleHud();
  });
  async function rates() {
    if (checking) return;
    checking = true;
    render();
    const current = s;
    try {
      const rows = await D.refresh();
      marketRows = rows;
      if (current === s && !screen && !battle) {
        if (rate()) notice('New prices ready · ' + rate().date);
        else
          modal(
            'Market caught up',
            `<p>${s.date} is the latest available day. Try again on a market day or play World Tour now.</p>${button('worlds', 'Explore worlds', 'main')}`,
            'worlds',
          );
      }
    } catch {
      if (current === s && !screen && !battle)
        modal(
          'Rates unavailable',
          `<p>Still using ${s.date}. No turn was spent. Try again later or replay saved rates in World Tour.</p>${button('worlds', 'Explore worlds', 'main')}`,
          'worlds',
        );
    } finally {
      checking = false;
      if (!battle) render();
    }
  }
  function act(code) {
    const [action, x, y] = code.split(':'),
      i = Number(x);
    if (action === 'sound') {
      sound = !sound;
      chime();
      controls();
      return;
    }
    if (battle) {
      if (action === 'pulse' && !paused) battle.pulse();
      if (action === 'pause') paused = !paused;
      battleHud();
      return;
    }
    if (action.startsWith('fund')) {
      portfolio.act(action, x, y);
      return;
    }
    switch (action) {
      case 'home':
      case 'close':
        hide();
        break;
      case 'lot':
        lot(i);
        break;
      case 'build':
        if (move('build', i)) {
          hide();
          render();
          Sky.pop(i);
          notice(E.lots[i].name + ' · Level ' + s.level[i]);
          chime([390, 520, 660, 780]);
        }
        break;
      case 'trips':
        X.clock(book);
        break;
      case 'source':
        X.source();
        break;
      case 'filter':
        X.tab(i);
        break;
      case 'clear':
      case 'invest':
      case 'back':
        trade(action !== 'back');
        break;
      case 'pick':
        offer = s.cash >= 100 ? 100 : 50;
        pick(i);
        break;
      case 'offer':
        offer = Number(y);
        pick(i);
        break;
      case 'buy':
      case 'sell':
      case 'auto':
        if (move(action, i, action === 'buy' ? offer : null)) {
          render();
          chime();
          if (E.stocks(s))
            X.trade(
              E.names(s)[i] +
                ' · ' +
                (action === 'buy'
                  ? offer + ' invested'
                  : action === 'sell'
                    ? 'Sold all'
                    : s.auto === i
                      ? 'Auto Pilot on'
                      : 'Auto Pilot off'),
            );
          else trade();
        }
        break;
      case 'lab':
        lab();
        break;
      case 'learn':
        if (move('lab', i)) {
          render();
          chime([620, 740, 990]);
          lab();
        }
        break;
      case 'help':
        help();
        break;
      case 'armor':
        armor();
        break;
      case 'hq':
      case 'results':
        hq();
        break;
      case 'worlds':
        worlds();
        break;
      case 'reset':
        askReset(i);
        break;
      case 'world':
      case 'restart':
        if (action === 'restart') book.slots[i] = [];
        book.active = i;
        select();
        save();
        hide();
        render();
        chime();
        if (E.stocks(s) && !book.slots[i].length) trade(true);
        else if (E.stocks(s) && isOver()) hq();
        break;
      case 'advance':
        if (s.id === 4 && !rate()) rates();
        else if (E.due(s)) briefing();
        else settle();
        break;
      case 'rates':
        rates();
        break;
      case 'fight':
        fight();
        break;
      case 'save':
        storage();
        break;
      case 'export':
        exportGame();
        break;
      case 'import':
        by('import').click();
        break;
      case 'restore':
        if (pending) {
          book = pending;
          pending = null;
          select();
          hide();
          const persisted = save(true);
          render();
          notice(persisted ? 'Cities restored' : 'Opened in memory only. Export before leaving.');
        }
        break;
    }
  }
  let downOnBackdrop = false;
  document.addEventListener('pointerdown', (e) => {
    downOnBackdrop = e.target === dialog;
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (b && !b.disabled) act(b.dataset.act);
    if (e.target === dialog && downOnBackdrop) hide();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) {
      portfolio.cancel();
      screen = '';
      pending = null;
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || dialog.open) return;
    if (e.key.toLowerCase() === 'f') {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.().catch(() => {});
    }
    if (battle && ['Space', 'KeyP', 'Escape'].includes(e.code)) {
      e.preventDefault();
      if (!e.repeat) act(e.code === 'Space' ? 'pulse' : 'pause');
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && battle) {
      paused = true;
      battleHud();
    }
  });
  function tick(dt) {
    if (battle && !paused) {
      battle.step(dt);
      battleHud();
    }
    Sky.draw(s, dt, battle);
  }
  let last = 0;
  function frame(t) {
    if (!document.hidden && !dialog.open && !paused && (battle || t - last > (Sky.reduced ? 250 : 33))) {
      tick(Math.min(0.08, (t - last) / 1000));
      last = t;
    }
    requestAnimationFrame(frame);
  }
  window.advanceTime = (ms) => {
    if (Number.isFinite(ms) && !paused) tick(Math.max(0, Math.min(ms, 60000)) / 1000);
  };
  window.render_game_to_text = () =>
    JSON.stringify({
      portfolio: portfolio.snapshot(),
      mode: battle ? 'storm' : isOver() ? 'complete' : 'city',
      world: world(),
      dialog: screen,
      turn: s.turn,
      unit: unit(),
      date: s.date,
      coins: s.cash,
      income: E.income(s),
      value: E.worth(s),
      points: s.points,
      shields: E.strength(s),
      research: E.tech.filter((_, i) => s.lab[i]).map((t) => t[0]),
      mission: mission()[0],
      axes: 'Map fractions from top left, x right and y down',
      lots: E.lots.map(({ name, cost }, i) => ({
        name,
        level: s.level[i],
        xy: Sky.pads[i],
        lock: E.lock(s, i),
        cost: cost[s.level[i]],
      })),
      turns: E.length(s),
      race: E.stocks(s) ? { picks: E.gain(s), spy: s.race.benchmark } : undefined,
      market: E.names(s)
        .map((name, i) => ({
          ticker: E.stocks(s) ? TitanTape.universe[i][0] : undefined,
          name,
          price: s.prices[i],
          owned: s.units[i],
          worth: E.value(s, i),
        }))
        .filter((p, i) => !E.stocks(s) || X.lineup().includes(i) || p.owned || i === E.spy),
      auto: s.auto,
      badges: s.flags,
      nextStorm: E.due(s),
      storm: battle?.snapshot(),
      paused,
      stars: s.stars,
      wins: s.wins,
      last: s.last,
      actions: Array.from(
        (dialog.open ? dialog : document).querySelectorAll('button[data-act]:not(:disabled)'),
      )
        .filter(
          (b) =>
            b.getClientRects().length &&
            (!battle || ['sound', 'pause', 'pulse'].includes(b.dataset.act)),
        )
        .map((b) => b.dataset.act),
    });
  select();
  stamp();
  render();
  requestAnimationFrame(frame);
})();
