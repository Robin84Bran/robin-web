/* The time machine. Prices come only from the current run's revealed history. */
globalThis.TitanExchange = ({ game, modal, ic, fmt, sign, coin, line, link, button }) => {
  const E = Titans,
    { universe, dates } = TitanTape;
  let filter = 'All',
    query = '',
    group = '';
  const colors = [
    '#ff896d',
    '#62dece',
    '#fe8d9d',
    '#bbf66e',
    '#8cc5ff',
    '#ffce6d',
    '#c3a3ff',
    '#84e5ff',
  ];
  const badges = [
    '<path d="m8 24 12-6 12 6-12 6z" fill="#521f36"/><path d="m8 16 12-6 12 6v8l-12-6-12 6z" fill="#fff0c6"/><path d="m8 16 12 6 12-6-12-6z" fill="#fff7e3"/><path d="m20 22 12-6v8l-12 6z" fill="#b53b42"/>',
    '<rect x="12" y="7" width="16" height="26" rx="4" fill="#113849"/><rect x="14" y="10" width="12" height="18" rx="1" fill="#bafffa"/><circle cx="20" cy="30" r="1" fill="white"/><path d="M14 22l12-8v3l-12 8z" fill="#55dfc1"/>',
    '<path d="m7 22 3-2 5-7h10l5 6 3 2v6H7z" fill="#992340"/><path d="m13 19 3-5h8l4 5" fill="#dbfcff"/><circle cx="13" cy="27" r="3" fill="#25253b"/><circle cx="27" cy="27" r="3" fill="#25253b"/><path d="M8 22h4m16 0h4" stroke="#ffe987" stroke-width="2"/>',
    '<path d="M7 15h26M7 20h26M7 25h26M15 7v26m5-26v26m5-26v26" stroke="#347045" stroke-width="2.5"/><rect x="10" y="10" width="20" height="20" rx="4" fill="#1e4637"/><rect x="15" y="15" width="10" height="10" rx="2" fill="#c7ff83"/>',
  ];
  function token(i) {
    const [ticker, , sector] = universe[i],
      etf = sector === 'ETF';
    return `<span class="token" aria-hidden="true" style="--tint:${etf ? '#ffd164' : colors[i % colors.length]}">${i < 4 ? '<svg viewBox="0 0 40 40">' + badges[i] + '</svg>' : etf ? ic('chest') : ticker.slice(0, 2)}</span>`;
  }
  const stamp = (date) =>
    ['Mar', 'Jun', 'Sep', 'Dec'][Number(date.slice(5, 7)) / 3 - 1] + ' ' + date.slice(0, 4);
  function clock(book) {
    const tiles = E.worlds
      .slice(5)
      .map(([name, blurb], j) => {
        const id = j + 5,
          [, , start, turns] = E.era({ id }),
          end = dates[dates.indexOf(start) + turns];
        const run = E.replay(id, book.slots[id]),
          best = book.records[id];
        return `<button class="era" data-act="world:${id}" style="--tint:${colors[[2, 3, 4, 6][j]]}">
        <span class="orbit">${ic(['pulse', 'bolt', 'cloud', 'crown'][j])}</span>
        <span><span class="label">${stamp(start)} → ${stamp(end)} · ${turns} turns</span><h4>${name}</h4>
        <span class="explain">${blurb}</span>${book.slots[id].length || best ? `<small>${E.done(run) ? 'Finished' : !book.slots[id].length ? 'Replay' : 'Resume · ' + run.turn + '/' + turns}${best ? ' · Best ' + best[0] + '★ · ' + fmt(best[1]) : ''}</small>` : ''}</span>${ic('right')}</button>`;
      })
      .join('');
    modal(
      'Stocks & ETFs',
      `<button data-act="fund" class="era gateway">
        <span class="orbit">${ic('chest')}</span><span><span class="label">Real prices · Delayed</span><h4>My portfolio</h4>
        <span class="explain">Hold your picks, earn dividends and race in Dividend Derby.</span></span>${ic('right')}</button>
      <div class="intro"><strong>Time Machine</strong><p>Replay history. Jump three months each turn.</p></div>
      ${tiles}
      <p class="smalltext">Each trip saves its own city. Short trips start with power and 800 coins. Prices follow past quarters. You can’t spend real money here.</p>${link('source', 'How the replays work')}`,
      'time',
      'portals',
    );
  }
  function source() {
    modal(
      'Behind the prices',
      `<p>Each slice starts at 100 game coins. If a company’s price doubles, your slice doubles too. A stock split gives you more shares in real life, so we adjust for it here.</p>
      <p>An ETF is a basket of investments you can buy in one go. Some baskets hold lots of different businesses. Others stick to one industry. Two baskets can hold the same companies.</p>
      <p>We estimated quarter-end prices from the market value and share count in public <a href="https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets" target="_blank" rel="noopener noreferrer">SEC Form 13F</a> filings. Dates are reporting dates. Between them, prices could move much more. Cash dividends and spin-off shares are left out.</p>
      <p>We picked familiar and large companies that are around today. Other companies disappeared. You’re seeing a slice of history, and the future can be different.</p>
      ${button('trips', 'Choose a trip', 'main')}`,
      'help',
    );
  }
  function lineup() {
    const s = game();
    return [...new Set([s.auto, ...s.units.flatMap((n, i) => (n ? [i] : [])), 0, 1, 2, 3, E.spy])]
      .filter((i) => i >= 0 && s.prices[i] !== null)
      .slice(0, 4);
  }
  function change(i) {
    const s = game(),
      prev = s.history.at(-2)?.[i],
      now = s.prices[i];
    if (!prev || !now) return '';
    const pct = Math.round((now / prev - 1) * 1000) / 10;
    return `<b class="${pct < 0 ? 'red' : 'lime'}">${sign(pct)}%</b>`;
  }
  function news() {
    const s = game();
    if (s.history.at(-2)[0] === null && s.prices[0] !== null)
      return 'Roblox just unlocked! Try a slice for 100 coins.';
    const baskets = universe.flatMap(([ticker, name], i) =>
      ['XLK', 'XLE', 'XLV', 'XLP'].includes(ticker) ? [{ i, name }] : [],
    );
    const ratio = ({ i }) => s.prices[i] / s.history.at(-2)[i];
    baskets.sort((a, b) => ratio(b) - ratio(a));
    return (
      'Quarter · ' +
      [baskets[0], baskets.at(-1)].map(({ i, name }) => name + ' ' + change(i)).join(' · ')
    );
  }
  function race() {
    const s = game(),
      performance = E.gain(s),
      basket = s.race.benchmark;
    return `<div class="race">
      <span class="kicker">${ic('flag')} ${performance === basket ? 'Race the basket' : (performance > basket ? 'You lead by ' : 'Pip leads by ') + fmt(Math.abs(performance - basket)) + ' coins'}</span>
      ${line('Your picks', sign(performance) + ' coins', performance < 0 ? 'red' : 'lime')}
      ${line('S&P 500 ETF · SPY', sign(basket) + ' coins', 'gold')}
      <p class="smalltext">Pip uses the same coins on the same dates, all in one ETF. Gains and losses include sold picks. City income stays out of the race.</p></div>`;
  }
  function ledger() {
    const s = game(),
      gains = s.race.gain
        .map((amount, i) => ({ amount, i }))
        .filter(({ amount, i }) => amount || s.units[i])
        .sort((a, b) => b.amount - a.amount);
    return (
      race() +
      (gains.length
        ? `<details class="ledger"><summary>See each pick’s result</summary>${gains.map(({ amount, i }) => line(universe[i][1] + (s.units[i] ? '' : ' · Sold'), sign(amount), amount < 0 ? 'red' : 'lime')).join('')}</details>`
        : '')
    );
  }
  function reset() {
    filter = 'All';
    query = '';
    group = '';
  }
  function trade(receipt = '', fresh = false) {
    if (fresh) reset();
    const s = game();
    const groups = [...new Set(universe.map((row) => row[2]))].filter((k) => k !== 'ETF').sort();
    modal(
      'Stocks & ETFs',
      `<div class="between"><strong class="row gold">${coin} ${fmt(s.cash)} coins</strong>${link('hq', 'Race the basket')}</div>
      ${receipt ? `<div class="receipt" role="status">${ic('check')} ${receipt} ${link('close', 'City')}</div>` : ''}
      <div class="finder">
        <div class="searchrow"><input id="lookup" type="search" placeholder="Name or ticker" aria-label="Search by name or ticker" maxlength="50" autocomplete="off" spellcheck="false"><select id="sector" aria-label="Filter by industry"><option value="">Industry</option>${groups.map((v) => '<option>' + v + '</option>').join('')}</select></div>
        <div id="tabs" class="choices"></div>
        <div class="between smalltext"><span id="count" role="status"></span><span>${s.date} · Coins per slice</span></div>
      </div>
      <div id="results"></div>
      <p class="smalltext">${s.lab[0] ? 'Dip means below the recent average. A price can fall further.' : 'Research the Price Scanner to spot dips.'} Returns show the last quarter.</p>${link('source', 'How prices work')}`,
      'invest',
      'exchange',
    );
    const input = document.getElementById('lookup'),
      select = document.getElementById('sector');
    input.value = query;
    select.value = group;
    input.oninput = () => {
      query = input.value;
      list();
    };
    select.onchange = () => {
      group = select.value;
      filter = 'All';
      list();
    };
    list();
  }
  function list() {
    const s = game(),
      search = query.trim().toLowerCase();
    const tabs = ['All', 'Stocks', 'ETFs', 'Mine'];
    if (s.lab[0]) tabs.push('Dips');
    document.getElementById('tabs').innerHTML = tabs
      .map((k, j) => button('filter:' + j, k, 'small ' + (filter === k ? 'selected' : '')))
      .join('');
    const entries = universe.flatMap(([code, name, sector], i) => {
      if (
        (filter === 'ETFs' && sector !== 'ETF') ||
        (filter === 'Stocks' && sector === 'ETF') ||
        (filter === 'Dips' && !E.deal(s, i)) ||
        (filter === 'Mine' && !s.units[i] && s.auto !== i) ||
        (group && sector !== group) ||
        !(name + ' ' + code + ' ' + universe[i][3]).toLowerCase().includes(search)
      )
        return [];
      const p = s.prices[i];
      return [
        `<button class="ticker" data-act="pick:${i}" ${p === null ? 'disabled' : ''}>
      ${token(i)}<span class="company"><strong>${name}</strong><small>${code} · ${sector}${s.auto === i ? ' · Auto' : ''}</small></span>
      <span class="ticker-price">${p === null ? 'Mar 2021' : `${s.lab[0] && E.deal(s, i) ? '<em>Dip</em> ' : ''}${fmt(p)}${change(i)}`}
      <small>${p === null ? 'Opens later' : s.units[i] ? 'Own ' + fmt(E.value(s, i)) : ' '}</small></span>${ic('right')}</button>`,
      ];
    });
    document.getElementById('count').textContent =
      entries.length + (entries.length === 1 ? ' pick' : ' picks');
    document.getElementById('results').scrollTop = 0;
    document.getElementById('results').innerHTML =
      entries.join('') ||
      `<p>${filter === 'Mine' && !search && !group ? 'Buy a slice to start your collection.' : filter === 'Dips' && !search ? 'No dips yet. Check after the next quarter.' : 'No matches. Try Apple or SPY.'}</p>${button('clear', 'Show all picks', 'sub')}`;
  }
  function tab(i) {
    filter = ['All', 'Stocks', 'ETFs', 'Mine', 'Dips'][i];
    group = '';
    query = '';
    document.getElementById('sector').value = '';
    document.getElementById('lookup').value = '';
    list();
  }
  function chart(i) {
    const s = game(),
      [ticker, , sector, description] = universe[i],
      p = s.prices[i];
    const series = s.history.map((row) => row[i]).filter((v) => v !== null);
    const min = Math.min(...series),
      high = Math.max(...series),
      start = series[0];
    const x = (j) => 6 + (j * 388) / Math.max(1, series.length - 1),
      y = (v) => (high === min ? 38 : 68 - ((v - min) * 60) / (high - min));
    const pts = series.map((v, j) => x(j) + ',' + y(v)).join(' ');
    const from = dates[dates.indexOf(s.date) + 1 - series.length];
    return `<div class="row pickhead">${token(i)}<div><span class="label">${ticker} · ${sector} · ${s.date}</span><h3>${fmt(p)} coins per slice</h3></div></div>
      <p class="explain">${sector === 'ETF' ? 'One ETF slice gives you a piece of a basket. ' : ''}${description}</p>
      ${
        series.length === 1
          ? '<p class="smalltext">A slice starts at 100 coins. Jump one quarter to reveal its first move.</p>'
          : `<div class="spark ${p < start ? 'red' : 'lime'}"><div class="between smalltext"><span>Since ${from.slice(0, 7)}</span><strong>${sign(p - start)}%</strong></div>
      <svg viewBox="0 0 400 76" role="img" aria-label="Quarterly slice prices in coins, ${series.map(fmt).join(', ')}"><path stroke="#ffffff40" stroke-dasharray="5 6" d="M0 ${y(start)}h400"/><polyline stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round" points="${pts}"/>${series.map((v, j) => `<circle fill="currentColor" cx="${x(j)}" cy="${y(v)}" r="${j === series.length - 1 ? 5 : 3}"/>`).join('')}</svg>
      <div class="between smalltext"><span>Low ${fmt(min)} · High ${fmt(high)}</span><span>This quarter ${change(i)}</span></div></div>`
      }`;
  }
  return { news, clock, source, trade, tab, reset, lineup, token, change, chart, ledger };
};
