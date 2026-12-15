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
  const splits = Object.freeze([
    1.5, 2, 3, 4, 5, 7, 8, 10, 15, 20, 25, 50, 100, -1.5, -2, -3, -4, -5, -10, -20,
  ]);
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
  const fresh = () => ({ orders: [], marks: {}, reinvest: false });
  function choose(fund, reinvest) {
    ensure(typeof reinvest === 'boolean');
    return { ...fund, reinvest };
  }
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
    ensure(fund.reinvest === undefined || typeof fund.reinvest === 'boolean');
    const events = [];
    let dividends = 0,
      reinvested = 0,
      bonusIncome = 0;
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
        valid.has(ticker) &&
          dateOK(d) &&
          priceOK(p) &&
          (kind === 'income'
            ? Array.isArray(n)
            : kind === 'split'
              ? splits.includes(n)
              : Number.isSafeInteger(n)) &&
          (!date || d >= date),
      );
      ensure(traded[ticker]?.[0] !== d || traded[ticker][1] === p, 'conflict');
      traded[ticker] = [d, p];
      clock(d);
      let h = holdings[ticker];
      const previous = h?.through;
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
        if (!h)
          h = holdings[ticker] = { shares: 0, bonus: 0, basis: 0, since: d, date: d, price: p };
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
          h.bonus /= 2;
          h.basis -= cost;
        } else {
          delete holdings[ticker];
          if (plan?.ticker === ticker) plan = null;
        }
        const proceeds = before - (kind === 'half' ? value(h) : 0);
        ensure(n === proceeds && proceeds > 0);
        realized += n - cost;
        cash += n;
      } else if (kind === 'income') {
        // Replay only the facts used at settlement. Never trust a saved balance or payout.
        ensure(h && n.length && n.length <= 1000);
        let through = previous;
        for (const entry of n) {
          ensure(Array.isArray(entry) && entry.length === 4);
          const [ex, split, rate, close] = entry;
          ensure(dateOK(ex) && ex > through && ex <= d && validEvent(split, rate));
          ensure(close === 0 || (rate > 0 && priceOK(close) && (ex !== d || close === p)));
          through = ex;
          h.through = ex;
          h.shares *= split;
          h.bonus *= split;
          if (split !== 1) h.adjusted = d;
          const shares = h.shares;
          const paid = Math.round(shares * rate * 100 + 1e-7);
          const bonus = Math.round(h.bonus * rate * 100 + 1e-7);
          ensure(
            Number.isSafeInteger(paid) && Number.isFinite(shares) && shares > 0 && shares <= 1e13,
          );
          const added = close ? paid / close : 0;
          if (close) {
            h.shares += added;
            h.bonus += added;
            h.basis += paid;
            reinvested += paid;
          } else cash += paid;
          dividends += paid;
          bonusIncome += bonus;
          events.push({ ticker, date: ex, split, rate, shares, paid, bonus, added, close });
        }
      } else if (kind === 'split') {
        ensure(h && d > h.since);
        ensure(!h.adjusted || d > h.adjusted);
        h.adjusted = d;
        h.shares *= n > 0 ? n : 1 / -n;
        h.bonus *= n > 0 ? n : 1 / -n;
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
      // Price-only marks and preference changes leave room for late reports.
      // A transaction fixes the number of shares through that session.
      if (h && ['buy', 'auto', 'half', 'split'].includes(kind)) h.through = d;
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
        opened &&
          !Object.keys(holdings).length &&
          dateOK(fund.idleThrough) &&
          fund.idleThrough > date,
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
    ensure(
      Number.isSafeInteger(dividends) &&
        worth - deposits === realized + invested - basis + dividends,
    );
    return {
      cash,
      opened,
      date,
      holdings,
      plan,
      worth,
      invested,
      deposits,
      dividends,
      reinvested,
      bonusIncome,
      events,
      reinvest: fund.reinvest ?? false,
      realized,
      gain: worth - deposits,
    };
  }
  function parse(data) {
    account(data);
    return {
      orders: data.orders,
      marks: data.marks,
      reinvest: data.reinvest ?? false,
      ...(data.idleThrough ? { idleThrough: data.idleThrough } : {}),
    };
  }
  // Some feeds also encode a spin-off as a nonstandard multiplier.
  // Automate clear whole-number and simple fractional ratios only.
  function ordinary(split) {
    const r = split < 1 ? 1 / split : split;
    return [1, 2, 3, 4, 5, 8, 10].some((n) => Math.abs(r * n - Math.round(r * n)) < 0.00001);
  }
  const validEvent = (split, rate) =>
    Number.isFinite(split) &&
    split >= 0.0001 &&
    split <= 10000 &&
    ordinary(split) &&
    Number.isFinite(rate) &&
    rate >= 0 &&
    rate <= 100000 &&
    (rate > 0 || split !== 1);

  // Yahoo expresses distributions on the latest share basis. Restore the rate on
  // the ex-date, including any later splits in this same batch, exactly once.
  function settlements(events, since, d, rows, reinvest) {
    ensure(Array.isArray(events) && events.length <= 5000);
    const pending = [];
    let factor = 1,
      next = '';
    for (let i = events.length - 1; i >= 0; i--) {
      const { date, split, dividend } = events[i];
      ensure(typeof date === 'string' && (!next || next > date), 'invalid');
      next = date;
      if (date <= since) continue;
      if (date > d) {
        // The actions feed may be one session ahead of our price source.
        if (split !== 1 && dateOK(date)) {
          ensure(validEvent(split, dividend), 'complex');
          factor *= split;
        }
        continue;
      }
      ensure(ordinary(split), 'complex');
      ensure(dateOK(date) && validEvent(split, dividend), 'invalid');
      const rate = Number((dividend * factor).toPrecision(12));
      const execution = reinvest && rate ? rows.find((r) => r.date === date) : null;
      // Older than the price window? Never make up a reinvestment price.
      const close = execution ? Math.round(execution.price * 100) : 0;
      pending.push([date, split, rate, close]);
      factor *= split;
    }
    return pending.reverse();
  }
  function inspect(fund, ticker, rows, events = []) {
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
    const pending = settlements(events, h.through || h.date, d, rows, a.reinvest);
    // Confirm both sides of every split, including delayed reports that predate
    // an already saved mark. Never double shares against unchanged prices.
    const uncertain = pending.some(([ex, ratio]) => {
      if (ratio === 1) return false;
      const i = rows.findIndex((row) => row.date === ex);
      if (i < 1) return true;
      const change = (rows[i].price * ratio) / rows[i - 1].price;
      return change < 0.8 || change > 1.2 || (ex <= h.date && rows[i].price === rows[i - 1].price);
    });
    if (h.date === d) {
      ensure(h.price === p, 'conflict');
      return { d, p, pending, check: uncertain };
    }
    const bridge = rows.findIndex((row) => row.date === h.date);
    let check = uncertain || bridge < 0 || Math.round(rows[bridge]?.price * 100) !== h.price;
    const moves = rows.filter((r) => r.date > h.date);
    let previous = h.price / 100;
    const ratios = new Map(pending.map(([date, split]) => [date, split]));
    for (const row of moves) {
      previous /= ratios.get(row.date) || 1;
      if (row.price / previous < 0.68 || row.price / previous > 1.48) check = true;
      previous = row.price;
    }
    return { d, p, check, pending };
  }
  function update(fund, ticker, rows, action = 'mark', amount = 0, events = []) {
    const a = account(fund),
      old = a.holdings[ticker];
    const { d, p, check, pending } = inspect(fund, ticker, rows, events);
    ensure(!check || action === 'accept' || action === 'split', 'review');
    const result = { orders: [...fund.orders], marks: { ...fund.marks }, reinvest: a.reinvest };
    const append = (kind, n) => result.orders.push([kind, ticker, d, p, n]);
    if (old) result.marks[ticker] = [d, p];
    if (pending?.length) {
      ensure(action !== 'split', 'review');
      append('income', pending);
    }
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
      const h = { ...account(result).holdings[ticker], price: p };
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
  return { fresh, choose, parse, account, update, inspect, value, tickers, age, splits };
})();
