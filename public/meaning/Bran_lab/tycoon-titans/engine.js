/* Pure turn engine. Every change, including a storm result, is a replayable command. */
globalThis.Titans = (() => {
  'use strict';
  const D = globalThis.TitanData,
    tape = globalThis.TitanTape;
  // World IDs and security order are part of the save format. Append, never reorder.
  const eras = [
    ['Tech Tumble', 'Can your city ride out the big tech sell-off?', '2021-12-31', 8],
    [
      'AI Gold Rush',
      'Race through the chip boom. Try a basket against a single company.',
      '2022-12-31',
      8,
    ],
    [
      'Pandemic Panic',
      'Start just before the 2020 crash. Keep coins for the rebound.',
      '2019-12-31',
      16,
    ],
    [
      'Roblox Rush',
      'Join Roblox in its first public quarter. Brave a boom, a slide and a recovery.',
      '2021-03-31',
      16,
    ],
  ];
  const spy = tape.universe.findIndex(([ticker]) => ticker === 'SPY');
  const stockNames = tape.universe.map(([, name]) => name);
  const stocks = (s) => s.id >= 5;
  const era = (s) => eras[s.id - 5];
  const length = (s) => era(s)?.[3] ?? 16;
  const target = (s) => (length(s) === 8 ? 2200 : ([5000, 5400, 5700][s.id] ?? 5000));
  const winsNeeded = (s) => (length(s) === 8 ? 2 : 3);
  function stockRow(id, turn) {
    const start = tape.dates.indexOf(era({ id })[2]),
      pos = start + turn;
    const prices = tape.paths.map((row) => {
      // Each slice starts at 100 coins. A later listing opens at its first observation.
      const base = row[start] ?? row.find((v) => v !== null);
      return row[pos] === null ? null : round((100 * row[pos]) / base);
    });
    return { date: tape.dates[pos], prices };
  }
  const sectors = ['Harvest Foods', 'Volt Energy', 'Nova Chips', 'Cloud Cargo'];
  const lots = [
    {
      name: 'Sky Farm',
      cost: [0, 180, 380],
      earn: [0, 35, 66, 128],
      skill: 'Feeds the city and earns coins from the start.',
    },
    {
      name: 'Power Plant',
      cost: [200, 300, 570],
      earn: [0, 44, 87, 175],
      skill: 'Powers the Lab. Earn one extra research point each turn.',
    },
    {
      name: 'Chip Works',
      cost: [400, 520, 880],
      earn: [0, 80, 160, 295],
      skill: 'Fits a permanent auto shield on your tower.',
    },
    {
      name: 'Sky Port',
      cost: [600, 780, 1100],
      earn: [0, 135, 250, 434],
      skill: 'Connects your islands. All businesses earn 15% more.',
    },
  ];
  const tech = [
    ['Price Scanner', 2, 'See when a business sells below its usual price.'],
    ['Auto Pilot', 3, 'Invest 50 coins each turn in one pick. Buy more units at low prices.'],
    ['Chip Design', 4, 'Open the Chip Works building pad and its auto shield.'],
    ['Storm Grid', 5, 'Add one shield to stop storm clouds automatically.'],
    ['Sky Engines', 6, 'Open the Sky Port after holding two investments together.'],
    ['Turbo Teams', 7, 'Unlock the third level of every business.'],
  ];
  const worlds = [
    ['Sunrise Isles', 'A friendly start. Energy takes off, then chips take the lead.'],
    ['Crash Canyon', 'A wild boom and a deep freeze. Keep spare coins for the dip.'],
    ['Switchback Bay', 'The strongest industry keeps changing. Watch the news.'],
    ['World Tour', 'Replay 16 actual market days with four currency crates.'],
    ['Daily Harbor', 'Start at the latest saved rates. Check for fresh market days as they arrive.'],
    ...eras.map(([name, description]) => [name, description]),
  ];
  // Percent changes between weekly closes. Different sectors lead in different seasons.
  const paths = [
    [
      [3, 4, 3, -2, 5, 3, 2, -3, 1, 2, 6, 8, 4, 3, 2, 4],
      [9, 12, 8, 4, -15, -12, -5, 4, 9, 12, 4, -8, 2, 3, 5, 4],
      [-5, -6, -9, -6, 10, 15, 17, 12, 6, -8, -10, -9, 7, 12, 10, 7],
      [2, -4, 5, 8, -6, -4, 7, 6, 8, 7, 1, -4, 9, 7, 2, 10],
    ],
    [
      [2, -1, 3, 1, -4, -2, 1, 3, 6, 5, -2, 3, 3, 4, 3, 3],
      [12, 17, 6, 2, -22, -25, -12, 6, 10, 15, 5, 12, 4, -3, 6, 5],
      [21, 14, 24, 9, -28, -24, -17, -8, 5, 18, 12, 20, 10, 8, 5, 6],
      [9, 2, 4, 5, -10, -14, -11, 2, 9, 11, 18, 16, 7, 2, -3, 5],
    ],
    [
      [11, 13, 8, -3, -6, -6, 1, 2, 6, -2, 1, 2, 5, 12, 8, 4],
      [-9, -8, -4, 11, 15, 9, 12, 6, -10, -5, -9, -7, 3, 4, 12, 11],
      [4, -6, 3, -5, -12, -6, -10, 11, 15, 19, 16, 12, -10, -11, 3, 2],
      [1, -3, 4, -6, 1, 4, -5, 2, 1, -4, 8, 11, 19, 17, 6, 7],
    ],
  ];
  const bulletins = [
    [
      'A sunny spell fills orders for batteries.',
      'New chip orders arrive. Energy cools off.',
      'Airships take flight as cargo orders grow.',
      'City builders want chips and supplies.',
    ],
    [
      'Gadget fever sends crowds to chip shops.',
      'A freeze hits every port. Food is still needed.',
      'Ice melts and cargo routes reopen.',
      'The city starts building again.',
    ],
    [
      'A harvest festival brings hungry visitors.',
      'Cold nights put power in demand.',
      'Robots need a new generation of chips.',
      'Ports reopen for the big air race.',
    ],
  ];
  const total = (a) => a.reduce((x, y) => x + y, 0);
  const need = (condition) => {
    if (!condition) throw Error('Invalid game move');
  };
  const round = (n) => Math.round(n * 100) / 100;
  const real = (s) => s.id >= 3;
  const names = (s) => (stocks(s) ? stockNames : real(s) ? D.names : sectors);
  const built = (s) => s.level.filter(Boolean).length;
  const spread = (s) => s.units.filter((n) => n > 0).length;
  // Fractional slices can land a floating-point step below a half-cent after a top-up.
  // Keep the exact v1 rounding rules for existing worlds.
  const mark = (n) => Math.round(n * 100 + 1e-7) / 100;
  const value = (s, i) => (stocks(s) ? mark : round)(s.units[i] * s.prices[i]);
  const invested = (s) => round(total(s.units.map((_, i) => value(s, i))));
  const worth = (s) => round(s.cash + invested(s) + s.capital);
  const income = (s) =>
    Math.round(total(lots.map((l, i) => l.earn[s.level[i]])) * (s.level[3] ? 1.15 : 1));
  const strength = (s) =>
    Number(s.cash >= 150) +
    Number(spread(s) >= 2) +
    Number(spread(s) >= 3) +
    Number(!!s.level[2]) +
    Number(s.lab[3]);
  const rank = (s) => 1 + Math.floor((total(s.level) - 1 + s.lab.filter(Boolean).length + s.wins) / 3);
  const due = (s) => s.turn % 4 === 3;
  const done = (s) => s.turn === length(s);
  const guide = (s, i) => {
    const recent = s.history
      .slice(-5)
      .map((p) => p[i])
      .filter((v) => v !== null);
    return recent.length ? round(total(recent) / recent.length) : null;
  };
  const deal = (s, i) => s.prices[i] !== null && s.prices[i] <= guide(s, i) * 0.97;
  const lock = (s, i) => {
    if (i === 2 && !s.lab[2]) return 'Research Chip Design';
    if (i === 3 && !s.lab[4]) return 'Research Sky Engines';
    if (i === 3 && !s.flags.mix) return 'Hold two picks for a turn';
    if (s.level[i] === 2 && !s.lab[5]) return 'Research Turbo Teams';
    if (s.level[i] === 3) return 'Max level';
    return '';
  };
  const bulletin = (s) =>
    done(s)
      ? 'Season complete. Visit Worlds to play again.'
      : stocks(s)
        ? 'Each quarter jumps three months. Slices track past prices.'
        : real(s)
          ? 'One crate tracks a fixed amount of currency. Rates are in game coins.'
          : bulletins[s.id][Math.floor(s.turn / 4)];
  function start(id) {
    need(Number.isInteger(id) && worlds[id]);
    const row = stocks({ id })
      ? stockRow(id, 0)
      : id === 3
        ? D.rows.at(-17)
        : id === 4
          ? D.rows.at(-1)
          : null;
    const prices = row ? row.prices : [100, 100, 100, 100];
    const zeros = () => prices.map(() => 0),
      sprint = length({ id }) === 8;
    return {
      id,
      ...(stocks({ id }) ? { race: { units: zeros(), gain: zeros(), benchmark: 0 } } : {}),
      cash: sprint ? 800 : 500,
      capital: sprint ? 200 : 0,
      level: [1, sprint ? 1 : 0, 0, 0],
      lab: tech.map(() => false),
      turn: 0,
      points: sprint ? 4 : 1,
      units: zeros(),
      basis: zeros(),
      age: zeros(),
      prices,
      history: [prices],
      date: row?.date || null,
      auto: -1,
      streak: 0,
      wins: 0,
      blocked: 0,
      flags: {},
      last: null,
      stars: 0,
      best: 0,
    };
  }
  function buy(s, i, amount) {
    need(s.cash >= amount);
    if (deal(s, i) && s.lab[0]) s.flags.scout = true;
    if (stocks(s)) s.race.units[i] += amount / s.prices[spy];
    s.units[i] += amount / s.prices[i];
    s.basis[i] += amount;
    s.cash = round(s.cash - amount);
  }
  function close(s, stopped, row) {
    const wave = Math.ceil((s.turn + 1) / 4),
      clouds = 7 + 4 * wave;
    need(due(s) ? Number.isInteger(stopped) && stopped >= 0 && stopped <= clouds : stopped === null);
    let prices;
    if (real(s)) {
      if (stocks(s)) {
        need(row === null);
        row = stockRow(s.id, s.turn + 1);
      } else if (s.id === 3) {
        need(row === null);
        row = D.rows.at(-16 + s.turn);
      } else {
        need(Array.isArray(row) && row.length === 5);
        const [date, ...p] = row;
        need(
          typeof date === 'string' &&
            /^\d{4}-\d\d-\d\d$/.test(date) &&
            date > s.date &&
            date <= new Date().toISOString().slice(0, 10) &&
            new Date(date).toISOString().slice(0, 10) === date,
        );
        need(p.every((v) => Number.isFinite(v) && v >= 1 && v <= 1000 && v === round(v)));
        row = { date, prices: p };
      }
      prices = row.prices;
      s.date = row.date;
    } else {
      need(row === null);
      prices = s.prices.map((p, i) => round((p * (100 + paths[s.id][i][s.turn])) / 100));
    }
    const before = invested(s),
      shield = strength(s),
      gross = income(s);
    const leaks = due(s) ? clouds - stopped : 0;
    const lost = Math.round(gross * Math.min(0.75, leaks * 0.08));
    const bonus = due(s) && stopped >= Math.ceil(clouds * 0.75) ? wave * 60 : 0;
    if (bonus) s.wins++;
    if (due(s) && s.cash >= 150) s.flags.reserve = true;
    s.blocked += stopped || 0;
    if (stocks(s)) {
      // The rival buys and exits SPY with the same cash contributions and sale dates.
      s.units.forEach((units, i) => {
        if (!units) return;
        s.race.gain[i] = round(s.race.gain[i] + mark(units * prices[i]) - value(s, i));
        const mirror = s.race.units[i];
        s.race.benchmark = round(
          s.race.benchmark + mark(mirror * prices[spy]) - mark(mirror * s.prices[spy]),
        );
      });
    }
    s.prices = prices;
    s.history.push(prices);
    const delta = round(invested(s) - before);
    let reinvest = 0;
    // Only fictional company shares distribute a game dividend. FX has no yield.
    s.units.forEach((units, i) => {
      if (units === 0) return;
      if (++s.age[i] >= 3) s.flags.wait = true;
      if (!real(s)) {
        const payout = round(value(s, i) * 0.025);
        s.units[i] += payout / prices[i];
        reinvest = round(reinvest + payout);
      }
    });
    if (spread(s) >= 2) s.flags.mix = true;
    s.cash = round(s.cash + gross - lost + bonus);
    const points = s.level[1] ? 2 : 1;
    s.points += points;
    const order = s.auto >= 0 && s.cash >= 50;
    if (order) {
      buy(s, s.auto, 50);
      if (++s.streak >= 3) s.flags.plan = true;
    } else s.streak = 0;
    s.turn++;
    s.last = {
      gross,
      lost,
      bonus,
      delta,
      reinvest,
      points,
      order: order ? s.auto : -1,
      shield,
      stopped,
      clouds,
    };
    if (done(s)) {
      const goal = target(s);
      s.stars =
        Number(built(s) === 4) +
        Number(s.wins >= winsNeeded(s)) +
        Number((worth(s) >= goal && s.flags.wait && s.flags.mix) || false);
      s.best = worth(s);
    }
  }
  function move(s, cmd) {
    need(!done(s) && Array.isArray(cmd) && cmd.length === 3);
    const [action, i, n] = cmd;
    if (action === 'turn') {
      close(s, i, n);
      return;
    }
    const investing = ['buy', 'auto', 'sell'].includes(action);
    need(
      Number.isInteger(i) &&
        i >= 0 &&
        i < (action === 'lab' ? tech.length : investing ? s.prices.length : lots.length),
    );
    if (investing) need(s.prices[i] > 0);
    if (action !== 'buy') need(n === null);
    switch (action) {
      case 'build': {
        const cost = lots[i].cost[s.level[i]];
        need(!lock(s, i) && s.cash >= cost);
        s.cash = round(s.cash - cost);
        s.capital += cost;
        s.level[i]++;
        break;
      }
      case 'lab':
        need(!s.lab[i] && s.points >= tech[i][1]);
        s.points -= tech[i][1];
        s.lab[i] = true;
        break;
      case 'buy':
        need([50, 100, 250, 500].includes(n));
        buy(s, i, n);
        break;
      case 'sell':
        need(s.units[i] > 0);
        s.cash = round(s.cash + value(s, i));
        if (stocks(s)) s.race.units[i] = 0;
        s.units[i] = s.basis[i] = s.age[i] = 0;
        if (i === s.auto) {
          s.auto = -1;
          s.streak = 0;
        }
        break;
      case 'auto':
        need(s.lab[1]);
        s.auto = s.auto === i ? -1 : i;
        s.streak = 0;
        break;
      default:
        need(false);
    }
  }
  const fresh = () => ({
    version: 4,
    fund: TitanFund.fresh(),
    active: 0,
    slots: worlds.map(() => []),
    records: worlds.map(() => null),
  });
  function replay(id, log) {
    need(Array.isArray(log) && log.length <= 3000);
    const s = start(id);
    for (const cmd of log) move(s, cmd);
    return s;
  }
  function parse(text) {
    need(typeof text === 'string' && text.length <= 2000000);
    const save = JSON.parse(text);
    need([1, 2, 3, 4].includes(save?.version));
    const count = save.version === 1 ? 5 : worlds.length;
    need(Number.isInteger(save.active) && save.active >= 0 && save.active < count);
    for (const field of [save.slots, save.records]) need(Array.isArray(field) && field.length === count);
    save.slots.forEach((log, id) => replay(id, log));
    for (const r of save.records)
      need(
        r === null ||
          (Array.isArray(r) &&
            r.length === 2 &&
            Number.isInteger(r[0]) &&
            r[0] >= 0 &&
            r[0] <= 3 &&
            Number.isFinite(r[1]) &&
            r[1] >= 0 &&
            r[1] < 1e12),
      );
    const migrated = fresh();
    if (save.version >= 3) migrated.fund = TitanFund.parse(save.fund);
    migrated.active = save.active;
    save.slots.forEach((log, i) => {
      migrated.slots[i] = log;
      migrated.records[i] = save.records[i];
    });
    return migrated;
  }
  return {
    worlds,
    stocks,
    era,
    length,
    target,
    winsNeeded,
    spy,
    gain: (s) => round(total(s.race.gain)),
    lots,
    tech,
    names,
    real,
    built,
    spread,
    worth,
    value,
    invested,
    income,
    strength,
    rank,
    due,
    done,
    guide,
    deal,
    lock,
    bulletin,
    start,
    move,
    fresh,
    parse,
    replay,
  };
})();
