// Separate from the city clock. No background polling, price requests or trades on load.
globalThis.TitanPortfolio = ({
  fund,
  commit,
  warning,
  modal,
  ic,
  fmt,
  sign,
  coin,
  line,
  link,
  button,
  token,
  chime,
}) => {
  const F = TitanFund,
    roster = TitanTape.universe,
    by = (id) => document.getElementById(id);
  const money = (c) => fmt(c / 100),
    movement = (c) => sign(c / 100),
    color = (c) => (c >= 0 ? 'lime' : 'red');
  const qty = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 6 });
  const account = () => F.account(fund());
  const name = (ticker) => roster[F.tickers.indexOf(ticker)][1];
  const splitLabel = (n) => {
    if (Math.abs(n) === 1.5) return n > 0 ? '3 for 2' : '2 for 3';
    return n > 0 ? n + ' for 1' : '1 for ' + -n;
  };
  const errors = {
    offline: 'Couldn’t reach the market. Check your connection and try again.',
    stale: 'This price is too old. Try again after the next US market close.',
    conflict: 'Two prices disagree for the same day. Your saved price stays in place.',
    invalid: 'This price didn’t pass our checks. Try again later.',
    limited: 'The price service needs a break. Try again in a minute.',
    review: 'Big price move or gap. Open this pick to check it.',
    full: 'This save is full. Export a copy before making changes.',
  };
  const message = (e) => errors[e.message] || errors.offline;
  let controller = null,
    view = '',
    selected = '',
    series = null,
    offer = 10000;
  let filter = 'All',
    search = '',
    group = '';
  function cancel() {
    controller?.abort();
    controller = null;
    view = '';
    selected = '';
    series = null;
  }
  function show(page, label, html, icon = 'chest', cls = '') {
    view = page;
    modal(
      label,
      (warning() ? `<p class="fund-note gold">${warning()}</p>` : '') + html,
      icon,
      'portfolio ' + cls,
    );
  }
  function snapshot() {
    if (!view) return;
    const a = account();
    return {
      page: view,
      ticker: selected,
      date: a.date,
      coins: a.cash / 100,
      worth: a.worth / 100,
      gain: a.gain / 100,
      plan: a.plan,
      positions: Object.entries(a.holdings).map(([ticker, h]) => ({
        ticker,
        date: h.date,
        shares: h.shares,
        price: h.price / 100,
        cost: h.basis / 100,
        value: F.value(h) / 100,
      })),
    };
  }
  function card(ticker, h, a) {
    const i = F.tickers.indexOf(ticker),
      v = F.value(h),
      gain = v - h.basis;
    return `<button data-act="fundPick:${ticker}" class="ticker">${token(i)}
    <span class="company"><strong>${name(ticker)}</strong><small>${ticker} · ${h.date}</small>${a.plan?.ticker === ticker ? '<small class="cyan">Auto Pilot</small>' : ''}</span>
    <span class="ticker-price">${money(v)}<small><b class="${color(gain)}">${movement(gain)}</b></small></span>${ic('right')}</button>`;
  }
  const privacy =
    'Opening a pick or refreshing sends ticker symbols to Market History. Your balance and trades stay here.';
  function home(note = '', bad = false) {
    cancel();
    const a = account(),
      held = Object.keys(a.holdings).sort((x, y) => F.value(a.holdings[y]) - F.value(a.holdings[x]));
    const dates = held.map((k) => a.holdings[k].date).sort();
    const range = dates.length
      ? dates[0] === dates.at(-1)
        ? dates[0]
        : 'Mixed dates · ' + dates[0] + ' to ' + dates.at(-1)
      : a.date || 'Your own long-term fund';
    const next = a.opened ? 7 - (F.age(a.opened, a.date) % 7) : 0;
    const longest = held.reduce(
      (days, t) => Math.max(days, F.age(a.holdings[t].since, a.holdings[t].date)),
      0,
    );
    const badge =
      longest >= 365
        ? 'Yearling'
        : longest >= 90
          ? 'Patient pro'
          : longest >= 30
            ? 'Steady hand'
            : 'First month';
    const goal = [30, 90, 365].find((n) => n > longest);
    const largest = held.length ? Math.round((F.value(a.holdings[held[0]]) / a.worth) * 100) : 0;
    show(
      'home',
      'My portfolio',
      `
      <div class="vault">
        <span class="label">${ic('time')} ${range}</span>
        <div class="fortune">${coin} ${money(a.worth)}</div>
        <div class="fund-stats"><span>Cash<strong>${money(a.cash)}</strong></span><span>Invested<strong>${money(a.invested)}</strong></span><span>Gain / loss<strong class="${color(a.gain)}">${movement(a.gain)}</strong></span></div>
      </div>
      ${note ? `<div role="status" class="fund-note ${bad ? 'gold' : 'lime'}">${ic(bad ? 'time' : 'check')}${note}</div>` : ''}
      ${
        held.length
          ? `<div class="fund-buttons">${button('fundFind', ic('plus') + ' Add a pick', 'main')}${button('fundRefresh', ic('reset') + ' Refresh')}</div>
      <div class="between"><strong>My picks · ${held.length}</strong>${link('fundLog', 'Activity')}</div>
      <div class="positions">${held.map((ticker) => card(ticker, a.holdings[ticker], a)).join('')}</div>
      <div class="fund-badge"><div class="between"><strong class="row gold">${ic('crown')} ${badge}</strong><span class="smalltext">${longest}${goal ? ' / ' + goal : ''} days held</span></div>
      <progress value="${Math.min(longest, 365)}" max="${goal || 365}" aria-label="Longest current holding in days"></progress></div>
      <div class="fund-note">${ic('shield')}<span>${largest}% of your coins are in ${name(held[0])}. ${a.plan ? 'Auto Pilot · ' + a.plan.ticker + ' · 100 coins on eligible refreshes.' : ''}</span></div>`
          : `<div class="preview"><span class="big-icon gold">${ic('crown')}</span><div><h3>${a.opened ? 'Ready for a new pick?' : 'Start with 5,000 coins'}</h3><p>Invest pretend coins at delayed US prices. Your picks stay here while you play other worlds.</p></div></div>
      ${button('fundFind', ic('invest') + ' Browse 100 stocks & 8 ETFs', 'main')}
      ${a.opened ? button('fundRefresh', 'Refresh weekly coins · SPY calendar') + link('fundLog', 'Activity') : ''}`
      }
      <p class="smalltext">${a.opened ? `Next 250 coins in ${next} day${next === 1 ? '' : 's'} of market time. Refresh to collect.` : 'Earn 250 more coins for each real week after your first investment.'} ${privacy}</p>
      <div class="between">${link('fundInfo', 'How it works')}${link('trips', 'Stock replays')}</div>`,
    );
  }
  function info() {
    cancel();
    show(
      'help',
      'How it works',
      `<p><b>One coin follows one US dollar.</b> You can own part of a share. This is pretend money. Nothing you do here places an order in the real world.</p>
     <p><b>Your city and fund are separate.</b> Playing more turns or restarting won’t change your portfolio. Open a holding to update it or tap Refresh to check them all. Each new seven-day period from your first price date adds 250 coins. No extra coins for repeated taps.</p>
     <p><b>Weekly Auto Pilot.</b> Choose one holding. On your next successful refresh at least seven days later, it buys 100 coins at the updated price. Even if you missed a month, it buys just once. Nothing happens while the game is closed.</p>
     <p><b>Check the date.</b> <a href="https://getmarkethistory.com/docs/bars/" rel="noreferrer" target="_blank">Market History</a> supplies delayed regular-session prices. Weekends and holidays can show an earlier date. Gains include sales and price changes. Deposits, dividends, fees, taxes and spin-off shares don’t count as gains. A sudden jump or long gap may need a split check with a grown-up.</p>
     <p class="smalltext">${privacy} Like any site you contact, the provider sees network details such as your IP address. Your progress is saved in this browser. Use Save game to move it.</p>${button('fund', 'Back to my portfolio', 'main')}`,
      'help',
    );
  }
  function log() {
    cancel();
    const a = account(),
      labels = {
        buy: 'Invested',
        sell: 'Sold all',
        half: 'Sold half',
        auto: 'Auto buy',
        plan: 'Plan on',
        stop: 'Plan off',
        split: 'Split',
      };
    show(
      'activity',
      'Activity',
      `${line('Starting coins', '5,000')}${line('Weekly coins', money(a.deposits - 500000), 'gold')}${line('Gain on sold shares', movement(a.realized), color(a.realized))}${line('Gain on current picks', movement(a.gain - a.realized), color(a.gain - a.realized))}
    ${button('fund', 'Back to my portfolio', 'sub')}
    <strong>Last 30 actions</strong>${fund()
      .orders.slice(-30)
      .reverse()
      .map(([kind, t, d, p, n]) =>
        line(
          `${labels[kind]} · ${t}<br><small>${d} · $${money(p)} per share</small>`,
          kind === 'split' ? splitLabel(n) : n ? money(n) + ' coins' : ic('time'),
        ),
      )
      .join('')}`,
      'time',
    );
  }
  function browse(reset) {
    cancel();
    if (reset) {
      filter = 'All';
      group = '';
      search = '';
    }
    const groups = [...new Set(roster.map((row) => row[2]))].filter((g) => g !== 'ETF').sort();
    show(
      'browse',
      'Find a pick',
      `<div class="between"><strong class="row gold">${coin} ${money(account().cash)} cash</strong>${link('fund', 'Portfolio')}</div>
      <div class="finder">
       <div class="searchrow"><input id="fundSearch" type="search" placeholder="Name or ticker" aria-label="Search stocks and ETFs" autocomplete="off" maxlength="50"><select id="industry" aria-label="Filter industry"><option value="">Industry</option>${groups.map((g) => '<option>' + g + '</option>').join('')}</select></div>
       <div id="fundTabs"></div>
       <div class="between smalltext"><span id="fundCount" role="status"></span><span>Tap for a delayed price</span></div>
      </div><div id="results"></div><p class="smalltext">${privacy}</p>`,
      'invest',
      'exchange',
    );
    by('fundSearch').value = search;
    by('industry').value = group;
    by('fundSearch').oninput = (e) => {
      search = e.target.value;
      list();
    };
    by('industry').onchange = (e) => {
      group = e.target.value;
      filter = 'All';
      list();
    };
    list();
  }
  const tabs = ['All', 'Stocks', 'ETFs', 'Mine'];
  function list() {
    const a = account(),
      word = search.trim().toLowerCase();
    by('fundTabs').innerHTML = tabs
      .map((tab, i) => button('fundTab:' + i, tab, filter === tab ? 'selected small' : 'small'))
      .join('');
    const matching = roster.flatMap(([t, name, sector, description], i) => {
      if (
        (group && group !== sector) ||
        (filter === 'Stocks' && sector === 'ETF') ||
        (filter === 'ETFs' && sector !== 'ETF') ||
        (filter === 'Mine' && !a.holdings[t]) ||
        !(t + ' ' + name + ' ' + description).toLowerCase().includes(word)
      )
        return [];
      return [
        `<button class="ticker" data-act="fundPick:${t}">${token(i)}<span class="company"><strong>${name}</strong><small>${t} · ${sector}</small></span>${a.holdings[t] ? '<span class="gold smalltext">Owned</span>' : ic('right')}</button>`,
      ];
    });
    by('fundCount').textContent = matching.length + ' picks';
    by('results').scrollTop = 0;
    by('results').innerHTML =
      matching.join('') ||
      '<p>No matches. Try a different name.</p>' + button('fundFind', 'Show all', 'sub');
  }
  const nav = () =>
    `<div class="between">${link('fundBack', 'All picks')}${link('fund', 'Portfolio')}</div>`;
  function loading(label) {
    show(
      'loading',
      label,
      `<div class="preview"><div class="orbit">${ic('time')}</div><div><h3 id="progress" role="status">Checking prices…</h3><p>Delayed US market · Market History</p></div></div>${button('fund', 'Cancel')}`,
      'time',
    );
  }
  function unavailable(e) {
    const h = account().holdings[selected];
    show(
      'unavailable',
      name(selected),
      `<p role="status">${message(e)}</p>
     ${h ? line('Saved · ' + h.date, '$' + money(h.price)) : ' '}
     <p class="smalltext">No trade was made. Your portfolio is safe.</p>
     ${button('fundPick:' + selected, 'Try again', 'main')}${nav()}`,
      'time',
    );
  }
  async function lookup(ticker) {
    cancel();
    selected = ticker;
    const job = (controller = new AbortController());
    loading(name(ticker));
    try {
      const rows = await TitanQuotes.get(ticker, job.signal);
      if (job !== controller) return;
      const fundNow = fund(),
        a = account();
      series = rows;
      if (F.inspect(fundNow, ticker, rows).check) {
        review();
        return;
      }
      if (a.holdings[ticker] && a.holdings[ticker].date !== rows.at(-1).date)
        commit(F.update(fundNow, ticker, rows));
      offer = account().cash >= 10000 ? 10000 : 5000;
      detail(account().deposits - a.deposits);
    } catch (e) {
      if (job === controller) unavailable(e);
    }
  }
  function review() {
    const h = account().holdings[selected],
      latest = series.at(-1);
    show(
      'review',
      'Check this move',
      `<p>${name(selected)} has a big price move or a gap in its history. Your saved shares are unchanged. Ask a grown-up to check for a stock split. If unsure or the ratio is missing, keep the saved price.</p>
     ${line(h.date, '$' + money(h.price))}${line(latest.date, '$' + fmt(latest.price))}
     <label for="ratio">Verified share change</label>
     <select id="ratio"><option value="">Choose after checking</option><option value="1">No split · use the new price</option>${F.splits.map((n) => `<option value="${n}">${splitLabel(n)}</option>`).join('')}</select>
     ${button('fundResolve', 'Confirm share change', 'warn', true)}${button('fund', 'Keep saved price', 'main')}`,
      'shield',
    );
    by('ratio').onchange = () => {
      by('sheet').querySelector('[data-act="fundResolve"]').disabled = !by('ratio').value;
    };
  }

  function trend() {
    const prices = series.slice(-21).map((row) => row.price);
    if (prices.length < 2) return '';
    const last = prices.at(-1),
      first = prices[0],
      lo = Math.min(...prices),
      hi = Math.max(...prices);
    const pts = prices
      .map(
        (p, j) =>
          5 +
          (390 * j) / (prices.length - 1) +
          ',' +
          (hi === lo ? 32 : 59 - (54 * (p - lo)) / (hi - lo)),
      )
      .join(' ');
    return `<div class="spark ${color(last - first)}"><div class="between smalltext"><span>Past ${prices.length} trading days</span><b class="${color(last - first)}">${sign(Math.round((last / first - 1) * 10000) / 100)}%</b></div>
      <svg viewBox="0 0 400 64" role="img" aria-label="Price from ${fmt(first)} to ${fmt(last)} dollars"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg></div>`;
  }
  function detail(bonus = 0) {
    const a = account(),
      h = a.holdings[selected],
      i = F.tickers.indexOf(selected);
    const [ticker, label, sector, desc] = roster[i],
      { price, date } = series.at(-1);
    const planned = a.plan?.ticker === ticker;
    show(
      'pick',
      label,
      `
      ${bonus ? `<p role="status" class="gold">+${money(bonus)} weekly coins!</p>` : ''}
      <div class="row pickhead">${token(i)}<div><span class="label">${ticker} · ${sector} · ${date}</span><h3>$${price.toLocaleString('en-US', { minimumFractionDigits: 2 })} per share</h3></div></div>
      <p class="explain">${desc}</p>
      ${trend()}
      ${h ? line(`${qty(h.shares)} shares<br><small>Since ${h.since}</small>`, money(F.value(h)) + ' coins (' + movement(F.value(h) - h.basis) + ')', color(F.value(h) - h.basis)) + line('Average price paid', '$' + money(h.basis / h.shares)) : ''}
      <div class="between"><strong>Invest coins</strong><span class="row gold">${coin} ${money(a.cash)} cash</span></div>
      <div class="choices sizes">${[5000, 10000, 25000, 50000, 100000].map((n) => button('fundAmount:' + n, money(n), n === offer ? 'selected' : '', n > a.cash)).join('')}</div>
      ${button('fundBuy', offer > a.cash ? 'Need 50 coins' : 'Invest ' + money(offer) + ' · Get ' + qty(offer / 100 / price) + ' shares', 'main', offer > a.cash)}
      ${
        h
          ? `<div class="fund-buttons">${button('fundPlan', planned ? 'Stop Auto Pilot' : a.plan ? 'Move plan here' : 'Auto Pilot', 'sub')}${button('fundSell', 'Sell shares', '', !F.value(h))}</div>
       <p class="smalltext">${planned ? 'Next buy on refresh at least 7 days after ' + a.plan.last + '.' : a.plan ? 'Your 100-coin plan is on ' + a.plan.ticker + '.' : 'Auto Pilot buys 100 coins on refresh after 7 days. One plan at a time.'}</p>`
          : ''
      }
      <p class="smalltext">Delayed US price · Market History. One pretend coin per dollar. ${h ? '' : 'Choose an amount to buy part of a share.'}</p>${nav()}`,
      'invest',
    );
  }
  function confirmSell() {
    const h = account().holdings[selected],
      amount = F.value(h),
      proceeds = amount - F.value({ ...h, shares: h.shares / 2 });
    show(
      'sell',
      'Sell ' + name(selected) + '?',
      `
       <p>${qty(h.shares)} shares at $${money(h.price)} on ${h.date}. ${account().plan?.ticker === selected ? 'Selling all stops Auto Pilot.' : ''}</p>
       ${line('Cost', money(h.basis))}${line('Current value', money(amount))}${line('Gain or loss', movement(amount - h.basis), color(amount - h.basis))}
       ${button('fundTrade:half', 'Sell half · ' + money(proceeds) + ' coins', '', amount < 2 || h.basis < 2)}${button('fundTrade:sell', 'Sell all · ' + money(amount) + ' coins', 'warn')}
       ${button('fundReturn', 'Keep shares', 'main')}`,
      'invest',
    );
  }
  function plan() {
    const a = account(),
      active = a.plan?.ticker === selected;
    show(
      'plan',
      'Weekly Auto Pilot',
      `<p>${
        active
          ? 'Stop weekly buys for ' + name(selected) + '? Your shares will stay in your portfolio.'
          : `${a.plan ? 'This will replace your ' + a.plan.ticker + ' plan. ' : ''}Invest 100 coins in ${name(selected)} when you tap Refresh after 7 or more days of market time. Missed weeks are skipped. The game never buys while closed.`
      }</p>
       ${button(active ? 'fundTrade:stop' : 'fundTrade:plan', active ? 'Stop Auto Pilot' : 'Start Auto Pilot', 'main')}${button('fundReturn', 'Cancel')}`,
      'time',
    );
  }
  function transaction(action, n = 0) {
    try {
      const result = F.update(fund(), selected, series, action, n);
      const mark = result.orders.at(-1);
      const note = {
        buy: money(n) + ' invested in ' + name(selected),
        sell: 'Sold ' + selected + ' for ' + money(mark[4]) + ' coins',
        half: 'Sold half of ' + selected + ' for ' + money(mark[4]) + ' coins',
        plan: 'Auto Pilot is set for ' + selected,
        stop: 'Auto Pilot stopped',
        split: 'Updated ' + selected + ' shares · ' + splitLabel(n),
        accept: 'Price updated · ' + selected,
      }[action];
      const extra = F.account(result).deposits - account().deposits;
      commit(result);
      chime();
      home(note + (extra ? ' · +' + money(extra) + ' weekly coins' : ''));
    } catch (e) {
      unavailable(e);
    }
  }
  async function refresh() {
    cancel();
    const job = (controller = new AbortController()),
      origin = fund(),
      a = account();
    const tickers = Object.keys(a.holdings).sort((x, y) =>
      a.holdings[x].date.localeCompare(a.holdings[y].date),
    );
    const cashOnly = !tickers.length;
    if (cashOnly) tickers.push('SPY');
    let result = origin,
      updated = 0,
      skipped = [],
      reason = '',
      buy = '';
    loading('My portfolio');
    for (const [i, ticker] of tickers.entries()) {
      by('progress').textContent = ticker + ' · ' + (i + 1) + ' / ' + tickers.length;
      try {
        const rows = await TitanQuotes.get(ticker, job.signal);
        if (job !== controller || origin !== fund()) return;
        const before = result;
        result = F.update(result, ticker, rows, cashOnly ? 'calendar' : 'refresh');
        if (result.orders.length > before.orders.length) buy = ' · Auto Pilot invested 100 in ' + ticker;
        if (rows.at(-1).date > (cashOnly ? a.date : a.holdings[ticker].date)) updated++;
      } catch (e) {
        if (job !== controller) return;
        skipped.push(ticker);
        reason = message(e);
        if (['limited', 'offline'].includes(e.message)) {
          skipped.push(...tickers.slice(i + 1));
          break;
        }
      }
    }
    if (job !== controller || origin !== fund()) return;
    const extra = F.account(result).deposits - a.deposits;
    try {
      if (updated || buy) commit(result);
    } catch (e) {
      home(message(e), true);
      return;
    }
    const note =
      (updated ? updated + ' updated' : skipped.length ? 'Kept saved prices' : 'Already up to date') +
      (extra ? ' · +' + money(extra) + ' weekly coins' : '') +
      buy;
    home(
      note +
        (skipped.length
          ? ' · Check ' +
            skipped.slice(0, 3).join(', ') +
            (skipped.length > 3 ? ' and ' + (skipped.length - 3) + ' more' : '') +
            '. ' +
            reason
          : ''),
      !!skipped.length,
    );
  }
  function act(action, x) {
    switch (action) {
      case 'fund':
        home();
        break;
      case 'fundInfo':
        info();
        break;
      case 'fundLog':
        log();
        break;
      case 'fundFind':
        browse(true);
        break;
      case 'fundBack':
        browse(false);
        break;
      case 'fundTab':
        filter = tabs[Number(x)];
        group = '';
        search = '';
        by('industry').value = '';
        by('fundSearch').value = '';
        list();
        break;
      case 'fundPick':
        lookup(x);
        break;
      case 'fundRefresh':
        refresh();
        break;
      case 'fundAmount':
        offer = Number(x);
        detail();
        break;
      case 'fundReturn':
        detail();
        break;
      case 'fundBuy':
        transaction('buy', offer);
        break;
      case 'fundSell':
        confirmSell();
        break;
      case 'fundTrade':
        transaction(x);
        break;
      case 'fundPlan':
        plan();
        break;
      case 'fundResolve': {
        const n = Number(by('ratio').value);
        if (n) transaction(n === 1 ? 'accept' : 'split', n);
        break;
      }
    }
  }
  return { act, cancel, snapshot };
};
