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
    actions:
      'Couldn’t check dividends and splits. Saved shares and prices are safe. Try again later.',
    complex: 'Unusual share change. Kept your last price for a grown-up to check.',
    review: 'Big price move or gap. Open this pick to check it.',
    full: 'This save is full. Export a copy before making changes.',
  };
  const message = (e) => errors[e.message] || errors.offline;
  let timer = null,
    stage = 0,
    actions = null;
  let controller = null,
    view = '',
    selected = '',
    series = null,
    offer = 10000;
  let filter = 'All',
    search = '',
    group = '';
  function cancel() {
    clearInterval(timer);
    timer = null;
    actions = null;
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
      reinvest: a.reinvest,
      dividends: a.dividends / 100,
      reinvested: a.reinvested / 100,
      bonusIncome: a.bonusIncome / 100,
      race: view === 'race' ? TitanDerby.run(stage) : null,
      positions: Object.entries(a.holdings).map(([ticker, h]) => ({
        ticker,
        date: h.date,
        shares: h.shares,
        bonus: h.bonus,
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
    'Checking prices sends tickers to Market History and TigZig. Your coins and trades stay here.';
  const saveMode = (reinvest) => {
    if (account().reinvest !== reinvest) {
      try {
        commit(F.choose(fund(), reinvest));
        chime();
      } catch (error) {
        home(message(error), true);
        return;
      }
    }
    income();
  };
  function incomeCard(a) {
    return `<button class="harvest" data-act="fundIncome">
      ${coin}<span><strong>Dividends · ${money(a.dividends)}</strong>
      <small>${a.reinvest ? 'Auto reinvest' : 'Collect cash'} · Play Dividend Derby</small></span>${ic('right')}</button>`;
  }
  function eventLine(e) {
    const split =
      e.split !== 1
        ? line(`${e.ticker} · Split<br><small>${e.date}</small>`, `${qty(e.split)}× shares`, 'cyan')
        : '';
    if (!e.rate) return split;
    return (
      split +
      line(
        `${e.ticker} · ${e.close ? 'Reinvested' : 'Cash'}<br><small>${e.date} · $${qty(e.rate)} per share</small>`,
        `+${money(e.paid)} coins${e.close ? `<br><small>+${qty(e.added)} shares</small>` : ''}`,
        e.close ? 'lime' : 'gold',
      )
    );
  }
  function income() {
    cancel();
    const a = account();
    const history = a.events.slice(-30).reverse().map(eventLine).join('');
    show(
      'income',
      'Dividends',
      `
      <div class="vault">
        <div class="label">Dividends earned</div>
        <div class="fortune">${coin}${money(a.dividends)}</div>
        <div class="fund-stats">
          <span>To cash<strong>${money(a.dividends - a.reinvested)}</strong></span>
          <span>Reinvested<strong>${money(a.reinvested)}</strong></span>
          <span>From bonus shares<strong class="lime">${money(a.bonusIncome)}</strong></span>
        </div>
      </div>
      <strong>Where should the next payout go?</strong>
      <div class="fund-buttons" role="group" aria-label="Dividend choice">
        ${[false, true].map((on) => `<button class="btn ${a.reinvest === on ? 'main' : ''}" data-act="fundMode:${on ? 'auto' : 'cash'}" aria-pressed="${a.reinvest === on}">${a.reinvest === on ? ic('check') : ''}${on ? 'Auto reinvest' : 'Collect cash'}</button>`).join('')}
      </div>
      <div role="status" class="fund-note">${ic(a.reinvest ? 'invest' : 'chest')}<span>${a.reinvest ? 'Buy more of the same pick. Your bonus shares can earn dividends too!' : 'Keep each payout as coins to spend on any pick.'} Applies to all picks when you check prices.</span></div>
      <button class="harvest derby-link" data-act="fundRace">${ic('flag')}<span><strong>Dividend Derby</strong><small>Race cash vs. reinvesting for 5 years</small></span>${ic('right')}</button>
      ${button('fund', 'Back to my portfolio', 'sub')}
      <p class="smalltext">Own shares before the ex-date to earn that payout. The game pays on that date and buys at its closing price. Real cash often comes later. If an old price is missing, the coins go to cash. Some picks never pay.</p>
      ${history ? `<strong>Latest dividends &amp; splits</strong>${history}` : ''}
      `,
      'chest',
    );
  }
  function eventNote(before, after) {
    const recent = after.events.slice(before.events.length);
    const pieces = [];
    const paid = after.dividends - before.dividends;
    const invested = after.reinvested - before.reinvested;
    const splits = recent.filter((e) => e.split !== 1);
    if (paid > invested)
      pieces.push(
        '+' +
          money(paid - invested) +
          ' dividend coins' +
          (after.reinvest ? ' (old price missing)' : ''),
      );
    if (invested) pieces.push('Reinvested ' + money(invested) + ' dividend coins');
    for (const e of splits.slice(0, 3))
      pieces.push(e.ticker + ' split · ' + qty(e.split) + '× shares');
    return pieces.join(' · ');
  }
  function derby() {
    cancel();
    stage = 0;
    show(
      'race',
      'Dividend Derby',
      `
      <div class="between"><span class="label">DIA · Dow ETF</span><strong class="cyan" id="raceDate"></strong></div>
      <div id="islands" class="fund-buttons"></div>
      <div class="race-progress"><div class="between"><strong id="laps"></strong><small>5 years</small></div>
        <progress id="track" max="60" value="0" aria-label="Payouts so far"></progress></div>
      <div class="fund-buttons">${button('fundPlay', 'Start race', 'main')}${button('fundYear', '+1 year')}</div>
      <div id="raceTip" class="fund-note"></div>
      <div class="between">${link('fundIncome', 'My dividends')}${link('fund', 'Portfolio')}</div>
      <p class="smalltext">Both start with 5,000 coins. Totals include shares and cash. This practice race uses 60 real DIA payouts and State Street’s fund values on ex-dates. Prices can fall too. Your own portfolio stays safe.</p>`,
      'flag',
    );
    paintRace();
  }
  function paintRace() {
    const R = TitanDerby,
      r = R.run(stage);
    const end = stage === R.count,
      active = !!timer;
    const lane = (plant, value, shares, paid) => `<div class="lane ${plant ? 'plant' : 'chest'}">
      <strong>${plant ? 'Reinvest' : 'Cash'}</strong>
      ${R.island(plant, Math.floor(stage / 12))}
      <div class="lane-worth">${money(value)}</div>
      <small>${shares.toFixed(3)} shares</small>
      <small>${money(paid)} earned</small>
    </div>`;
    by('raceDate').textContent = r.date;
    by('islands').innerHTML =
      lane(false, r.cashValue, r.shares, r.cash) +
      lane(true, r.dripValue, r.dripShares, r.reinvested);
    by('track').value = stage;
    by('laps').textContent = stage + ' / 60 payouts';
    const play = by('sheet').querySelector('[data-act="fundPlay"]');
    play.innerHTML = active
      ? ic('pause') + ' Pause'
      : end
        ? ic('reset') + ' Race again'
        : stage
          ? 'Resume'
          : 'Start race';
    by('sheet').querySelector('[data-act="fundYear"]').disabled = end;
    const tip = end
      ? `Reinvesting finished ${money(r.dripValue - r.cashValue)} coins ahead! The extra shares earned ${money(r.reinvested - r.cash)} of their own dividends.`
      : !stage
        ? 'One team saves every payout. The other buys more shares. Which will finish ahead?'
        : `Cash earned ${money(r.base)} this round. Reinvest earned ${money(r.earned)} and now owns ${(r.dripShares - r.shares).toFixed(3)} extra shares.`;
    by('raceTip').innerHTML = ic(end ? 'crown' : 'bolt') + '<span>' + tip + '</span>';
  }
  function tick(step = 1) {
    stage = Math.min(stage + step, TitanDerby.count);
    if (stage === TitanDerby.count) {
      clearInterval(timer);
      timer = null;
      chime();
    }
    paintRace();
  }
  function toggleRace() {
    if (timer) {
      clearInterval(timer);
      timer = null;
      paintRace();
    } else {
      if (stage === TitanDerby.count) stage = 0;
      timer = setInterval(tick, 240);
      tick();
    }
  }
  function home(note = '', bad = false) {
    cancel();
    const a = account(),
      held = Object.keys(a.holdings).sort(
        (x, y) => F.value(a.holdings[y]) - F.value(a.holdings[x]),
      );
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
      ${incomeCard(a)}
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
     <p><b>Check the date.</b> <a href="https://getmarkethistory.com/docs/bars/" rel="noreferrer" target="_blank">Market History</a> supplies delayed regular-session prices. Weekends and holidays can show an earlier date. Gains include sales, price changes and dividends. Weekly coins are separate. Fees, taxes and spin-off shares are left out.</p>
     <p><b>Dividends and splits.</b> <a href="https://www.tigzig.com/apis/yahoo-finance" rel="noreferrer" target="_blank">TigZig</a> supplies events. You get paid in the game on the ex-date, often before the real payment. Prices and amounts can be delayed or rounded. Reported splits change your share count automatically. A 2-for-1 gives you twice the shares at about half the price. An unusual move or missing history can pause an update.</p>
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
      `${line('Starting coins', '5,000')}${line('Weekly coins', money(a.deposits - 500000), 'gold')}${line('Gain on sold shares', movement(a.realized), color(a.realized))}${line('Price change on current picks', movement(a.gain - a.realized - a.dividends), color(a.gain - a.realized - a.dividends))}${line('All dividends', money(a.dividends), 'gold')}
    ${button('fund', 'Back to my portfolio', 'sub')}
    <strong>Last 30 actions</strong>${fund()
      .orders.slice(-30)
      .reverse()
      .map(([kind, t, d, p, n]) =>
        kind === 'income'
          ? a.events
              .filter((e) => e.ticker === t && e.date >= n[0][0] && e.date <= n.at(-1)[0])
              .reverse()
              .map(eventLine)
              .join('')
          : line(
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
      const fundNow = fund(),
        a = account();
      const [rows, feed] = await Promise.all([
        TitanQuotes.get(ticker, job.signal),
        TitanActions.get([ticker], job.signal).catch(() => null),
      ]);
      if (job !== controller || fundNow !== fund()) return;
      actions = feed?.[ticker];
      series = rows;
      if (a.holdings[ticker] && !actions) throw Error('actions');
      const checked = F.inspect(fundNow, ticker, rows, actions);
      if (checked.check) {
        review(checked.pending || []);
        return;
      }
      if (
        a.holdings[ticker] &&
        (a.holdings[ticker].date !== rows.at(-1).date || checked.pending?.length)
      )
        commit(F.update(fundNow, ticker, rows, 'mark', 0, actions));
      const after = account();
      offer = after.cash >= 10000 ? 10000 : 5000;
      detail(after.deposits - a.deposits, eventNote(a, after));
    } catch (e) {
      if (job === controller) unavailable(e);
    }
  }
  function review(pending) {
    const hasEvents = pending.length > 0;
    const h = account().holdings[selected],
      latest = series.at(-1);
    show(
      'review',
      'Check this move',
      `<p>${name(selected)} has a big price move or a gap in its history. Your saved shares are unchanged. Ask a grown-up to check. If unsure, keep the saved price.${hasEvents ? ' Reported dividends and splits will be included automatically.' : ''}</p>
     ${line(h.date, '$' + money(h.price))}${line(latest.date, '$' + fmt(latest.price))}
     ${pending
       .filter((e) => e[1] !== 1)
       .map(([ex, multiplier]) =>
         line('Reported split · ' + ex, qty(multiplier) + '× shares', 'gold'),
       )
       .join('')}
     <label for="ratio">Verified share change</label>
     <select id="ratio"><option value="">Choose after checking</option><option value="1">${hasEvents ? 'Accept reported changes' : 'No split · use the new price'}</option>${(hasEvents ? [] : F.splits).map((n) => `<option value="${n}">${splitLabel(n)}</option>`).join('')}</select>
     ${button('fundResolve', 'Confirm share change', 'warn', true)}${button('fund', 'Keep saved price', 'main')}`,
      'shield',
    );
    by('ratio').onchange = () => {
      by('sheet').querySelector('[data-act="fundResolve"]').disabled = !by('ratio').value;
    };
  }

  function trend() {
    // Draw a continuous trend across verified splits. Orders use the actual traded price.
    const prices = series
      .slice(-21)
      .map(
        (row) =>
          row.price /
          (actions || []).reduce(
            (scale, e) =>
              e.date > row.date && e.date <= series.at(-1).date ? scale * e.split : scale,
            1,
          ),
      );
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
  function detail(bonus = 0, news = '') {
    const a = account(),
      h = a.holdings[selected],
      i = F.tickers.indexOf(selected);
    const [ticker, label, sector, desc] = roster[i],
      { price, date } = series.at(-1);
    const planned = a.plan?.ticker === ticker;
    const dividend = actions?.findLast((e) => e.date <= date && e.dividend > 0);
    const history = !actions
      ? 'Dividend history unavailable'
      : dividend
        ? 'Last dividend · $' + qty(dividend.dividend) + ' per share · ' + dividend.date
        : 'No dividend on record';
    show(
      'pick',
      label,
      `
      ${news ? `<div class="fund-note lime" role="status">${ic('star')} ${news}</div>` : ''}
      ${bonus ? `<p role="status" class="gold">+${money(bonus)} weekly coins!</p>` : ''}
      <div class="row pickhead">${token(i)}<div><span class="label">${ticker} · ${sector} · ${date}</span><h3>$${price.toLocaleString('en-US', { minimumFractionDigits: 2 })} per share</h3></div></div>
      <p class="explain">${desc}</p>
      ${trend()}
      <div class="smalltext">${history}${h?.bonus ? `<br><b class="lime">${qty(h.bonus)} shares from dividends</b>` : ''}</div>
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
      const before = account();
      const result = F.update(fund(), selected, series, action, n, actions);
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
      home(
        [note, extra ? '+' + money(extra) + ' weekly coins' : '', eventNote(before, account())]
          .filter(Boolean)
          .join(' · '),
      );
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
    let feed = {};
    if (!cashOnly) {
      by('progress').textContent = 'Checking dividends & splits…';
      try {
        feed = await TitanActions.get(tickers, job.signal);
      } catch (e) {
        if (job === controller)
          home(e.message === 'limited' ? errors.limited : errors.actions, true);
        return;
      }
      if (job !== controller || origin !== fund()) return;
    }
    for (const [i, ticker] of tickers.entries()) {
      by('progress').textContent = ticker + ' · ' + (i + 1) + ' / ' + tickers.length;
      try {
        if (!cashOnly && !feed[ticker]) throw Error('actions');
        const rows = await TitanQuotes.get(ticker, job.signal);
        if (job !== controller || origin !== fund()) return;
        const before = result;
        result = F.update(result, ticker, rows, cashOnly ? 'calendar' : 'refresh', 0, feed[ticker]);
        if (result.orders.length > before.orders.length && result.orders.at(-1)[0] === 'auto')
          buy = ' · Auto Pilot invested 100 in ' + ticker;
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
    const after = F.account(result);
    const extra = after.deposits - a.deposits;
    const news = eventNote(a, after);
    try {
      if (updated || result.orders.length !== origin.orders.length) commit(result);
    } catch (e) {
      home(message(e), true);
      return;
    }
    const note =
      (updated
        ? updated + ' updated'
        : skipped.length
          ? 'Kept saved prices'
          : 'Already up to date') +
      (extra ? ' · +' + money(extra) + ' weekly coins' : '') +
      buy +
      (news ? ' · ' + news : '');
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
      case 'fundIncome':
        income();
        break;
      case 'fundMode':
        saveMode(x === 'auto');
        break;
      case 'fundRace':
        derby();
        break;
      case 'fundPlay':
        toggleRace();
        break;
      case 'fundYear':
        clearInterval(timer);
        timer = null;
        tick(12);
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
