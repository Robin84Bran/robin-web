// Long-term holdings use real calendar dates. All money and marks are integer hundredths of a coin.
globalThis.TitanFund = (() => {
  'use strict';
  const tickers = TitanTape.universe.map((row) => row[0]);
  const valid = new Set(tickers);
  const day = 86400000,
    week = day * 7;
  const ensure = (ok, code = 'invalid') => {
    if (!ok) throw Error(code);
  };
  const buySizes = [5000, 10000, 25000, 50000, 100000];
  // Negative entries encode the reciprocal ratio. Only split orders can use fractions.
  const splits = Object.freeze([1.5, 2, 3, 4, 5, 7, 8, 10, 15, 20, 25, 50, 100, -1.5, -2, -3, -4, -5, -10, -20]);
  const nyHour = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    hourCycle: 'h23',
  });
  const closeTime = (d) => {
    const summer = Date.parse(d) + 20 * 3600000;
    return nyHour.format(summer) === '16' ? summer : summer + 3600000;
  };
  const dateOK = (d) =>
    typeof d === 'string' &&
    /^20\d\d-\d\d-\d\d$/.test(d) &&
    Number.isFinite(Date.parse(d)) &&
    new Date(d).toISOString().slice(0, 10) === d &&
    [1, 2, 3, 4, 5].includes(new Date(d).getUTCDay()) &&
    closeTime(d) <= Date.now();
  const priceOK = (p) => Number.isSafeInteger(p) && p >= 1 && p <= 100000000;
  const fresh = () => ({ orders: [], marks: {} });
  const age = (from, to) => Math.floor((Date.parse(to) - Date.parse(from)) / day);
  const value = (h) => Math.round(h.shares * h.price + 1e-7);
  const allowance = (opened, date) =>
    opened ? Math.floor((Date.parse(date) - Date.parse(opened)) / week) * 25000 : 0;
  function account(fund) {
    ensure(
      Array.isArray(fund?.orders) &&
        fund.orders.length <= 20000 &&
        fund.marks &&
        typeof fund.marks === 'object' &&
        !Array.isArray(fund.marks),
    );
    const holdings = {},
      traded = {};
    let opened = null,
      date = null,
      plan = null,
      cash = 500000,
      realized = 0;
    function clock(d) {
      if (!opened) opened = d;
      if (!date || d > date) {
        cash += allowance(opened, d) - (date ? allowance(opened, date) : 0);
        date = d;
      }
    }
    for (const row of fund.orders) {
      ensure(Array.isArray(row) && row.length === 5);
      const [kind, ticker, d, p, n] = row;
      ensure(
        valid.has(ticker) && dateOK(d) && priceOK(p) && (kind === 'split' ? splits.includes(n) : Number.isSafeInteger(n)) &&
          (!date || d >= date),
      );
      ensure(traded[ticker]?.[0] !== d || traded[ticker][1] === p, 'conflict');
      traded[ticker] = [d, p];
      clock(d);
      let h = holdings[ticker];
      if (h) {
        ensure(d > h.date || h.price === p);
        h.date = d;
        h.price = p;
      }
      if (kind === 'buy' || kind === 'auto') {
        ensure(buySizes.includes(n) && n <= cash);
        if (kind === 'auto') {
          ensure(plan?.ticker === ticker && age(plan.last, d) >= 7 && n === 10000);
          plan.last = d;
        }
        if (!h) h = holdings[ticker] = { shares: 0, basis: 0, since: d, date: d, price: p };
        h.shares += n / p;
        h.basis += n;
        cash -= n;
      } else if (kind === 'sell' || kind === 'half') {
        ensure(h);
        const before = value(h),
          cost = kind === 'half' ? Math.round(h.basis / 2) : h.basis;
        if (kind === 'half') {
          ensure(before >= 2 && h.basis >= 2);
          h.shares /= 2;
          h.basis -= cost;
        } else {
          delete holdings[ticker];
          if (plan?.ticker === ticker) plan = null;
        }
        const proceeds = before - (kind === 'half' ? value(h) : 0);
        ensure(n === proceeds && proceeds > 0);
        realized += n - cost;
        cash += n;
      } else if (kind === 'split') {
        ensure(h && d > h.since);
        ensure(!h.adjusted || d > h.adjusted);
        h.adjusted = d;
        h.shares *= n > 0 ? n : 1 / -n;
      } else if (kind === 'plan' || kind === 'stop') {
        ensure(h && n === 0);
        if (kind === 'plan') {
          ensure(plan?.ticker !== ticker);
          plan = { ticker, last: d };
        } else {
          ensure(plan?.ticker === ticker);
          plan = null;
        }
      } else ensure(false);
      ensure(Number.isSafeInteger(cash) && cash >= 0 && cash <= 1e13);
    }
    for (const [ticker, pair] of Object.entries(fund.marks)) {
      ensure(valid.has(ticker) && holdings[ticker] && Array.isArray(pair) && pair.length === 2);
      const [d, p] = pair,
        h = holdings[ticker];
      ensure(dateOK(d) && priceOK(p) && (d > h.date || (d === h.date && p === h.price)));
      h.date = d;
      h.price = p;
      clock(d);
    }
    if (fund.idleThrough !== undefined) {
      ensure(
        opened && !Object.keys(holdings).length && dateOK(fund.idleThrough) && fund.idleThrough > date,
      );
      clock(fund.idleThrough);
    }
    let invested = 0,
      basis = 0;
    for (const h of Object.values(holdings)) {
      ensure(Number.isFinite(h.shares) && h.shares > 0 && value(h) <= 1e13);
      invested += value(h);
      basis += h.basis;
    }
    const deposits = 500000 + allowance(opened, date),
      worth = cash + invested;
    ensure(worth - deposits === realized + invested - basis);
    return {
      cash,
      opened,
      date,
      holdings,
      plan,
      worth,
      invested,
      deposits,
      realized,
      gain: worth - deposits,
    };
  }
  function parse(data) {
    account(data);
    return {
      orders: data.orders,
      marks: data.marks,
      ...(data.idleThrough ? { idleThrough: data.idleThrough } : {}),
    };
  }
  // Never execute a stale, incomplete, conflicting or older session. A large discontinuity
  // needs a human decision. A split is never inferred from a price jump.
  function inspect(fund, ticker, rows) {
    const a = account(fund),
      h = a.holdings[ticker],
      last = rows.at(-1);
    ensure(valid.has(ticker) && last && dateOK(last.date), 'invalid');
    const d = last.date,
      p = Math.round(last.price * 100);
    ensure(priceOK(p));
    ensure(Date.now() - Date.parse(d) < 7 * day && (!a.date || d >= a.date), 'stale');
    if (!h) {
      const latestTrade = fund.orders.findLast((row) => row[1] === ticker);
      ensure(latestTrade?.[2] !== d || latestTrade[3] === p, 'conflict');
      return { d, p };
    }
    if (h.date === d) {
      ensure(h.price === p, 'conflict');
      return { d, p };
    }
    const bridge = rows.findIndex((row) => row.date === h.date);
    let check = bridge < 0 || Math.round(rows[bridge]?.price * 100) !== h.price;
    const moves = rows.filter((r) => r.date > h.date);
    let previous = h.price / 100;
    for (const row of moves) {
      if (row.price / previous < 0.68 || row.price / previous > 1.48) check = true;
      previous = row.price;
    }
    return { d, p, check };
  }
  function update(fund, ticker, rows, action = 'mark', amount = 0) {
    const a = account(fund),
      old = a.holdings[ticker];
    const { d, p, check } = inspect(fund, ticker, rows);
    ensure(!check || action === 'accept' || action === 'split', 'review');
    const result = { orders: [...fund.orders], marks: { ...fund.marks } };
    const append = (kind, n) => result.orders.push([kind, ticker, d, p, n]);
    if (old) result.marks[ticker] = [d, p];
    if (action === 'calendar') {
      ensure(ticker === 'SPY' && a.opened && !Object.keys(a.holdings).length);
      if (d === a.date) return fund;
      result.idleThrough = d;
    } else if (action === 'refresh') {
      ensure(old);
      if (a.plan?.ticker === ticker && age(a.plan.last, d) >= 7 && account(result).cash >= 10000)
        append('auto', 10000);
    } else if (action === 'mark') {
      ensure(old);
    } else if (action === 'buy') {
      ensure(buySizes.includes(amount));
      append('buy', amount);
    } else if (action === 'sell' || action === 'half') {
      ensure(old);
      const h = { ...old, price: p };
      append(action, value(h) - (action === 'half' ? value({ ...h, shares: h.shares / 2 }) : 0));
      if (action === 'sell') delete result.marks[ticker];
    } else if (action === 'plan' || action === 'stop') {
      append(action, 0);
    } else if (action === 'split' || action === 'accept') {
      ensure(check && old);
      if (action === 'split') append(action, amount);
    } else ensure(false);
    account(result);
    return result;
  }
  return { fresh, parse, account, update, inspect, value, tickers, age, splits };
})();
