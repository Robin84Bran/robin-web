// Private browser requests. Tigzig supplies ex-dates and split-adjusted
// dividends, not payment dates. Keep the provider's per-share precision.
globalThis.TitanActions = (() => {
  'use strict';
  const endpoint = 'https://yfin-h.tigzig.com/v1/get-actions/?tickers=';
  const roster = new Set(globalThis.TitanTape.universe.map(([symbol]) => symbol));
  const noHistory = new Set(['RBLX', 'SPOT', 'UBER']);
  const cache = new Map();
  const batchSize = 12;
  const record = (value) => value && typeof value === 'object' && !Array.isArray(value);
  let limitedUntil = 0;

  // Reject the entire symbol on an invalid event. Dropping one row could
  // silently erase a split, or change a dividend on a different date.
  function decode(symbol, events) {
    if (!record(events)) return;
    const dates = Object.keys(events).sort();
    if (!dates.length || dates.length > 1024) return;
    if (
      noHistory.has(symbol) &&
      dates.length === 1 &&
      events.error ===
        "No corporate actions available. Check that '" +
          symbol +
          "' is a valid Yahoo Finance symbol (e.g. AAPL, or RELIANCE.NS for India)."
    )
      return [];
    const latestYear = new Date(Date.now()).getUTCFullYear() + 2;
    const rows = [];
    for (const date of dates) {
      const event = events[date];
      const day = new Date(date);
      if (
        !/^\d{4}-\d\d-\d\d$/.test(date) ||
        !Number.isFinite(day.getTime()) ||
        day.toISOString().slice(0, 10) !== date ||
        day.getUTCFullYear() < 1950 ||
        day.getUTCFullYear() > latestYear ||
        day.getUTCDay() === 0 ||
        day.getUTCDay() === 6 ||
        !record(event) ||
        Object.keys(event).some((key) => key !== 'Dividends' && key !== 'Stock Splits')
      )
        return;
      // The feed can omit a whole column for e.g. a dividend-only ETF.
      const { Dividends: dividend = 0, 'Stock Splits': ratio = 0 } = event;
      if (
        !Number.isFinite(dividend) ||
        dividend < 0 ||
        dividend > 1000 ||
        !Number.isFinite(ratio) ||
        (ratio !== 0 && (ratio < 0.001 || ratio > 1000)) ||
        (dividend === 0 && (ratio === 0 || ratio === 1))
      )
        return;
      rows.push({ date, dividend, split: ratio || 1 });
    }
    return rows;
  }

  async function readBody(response) {
    if (!response.body) throw new Error('invalid');
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    let size = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 512 * 1024) throw new Error('invalid');
      text += decoder.decode(value, { stream: true });
    }
    try {
      const body = JSON.parse(text + decoder.decode());
      if (record(body)) return body;
    } catch {
      // Do not expose a JSON parse error containing response data.
    }
    throw new Error('invalid');
  }

  async function request(batch, signal) {
    if (Date.now() < limitedUntil) throw new Error('limited');
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener('abort', cancel, { once: true });
    // The upstream API paces itself at about one second per ticker.
    const timer = setTimeout(cancel, 25000);
    try {
      const response = await fetch(endpoint + batch.join(','), {
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'no-referrer',
        signal: controller.signal,
      });
      if (response.status === 429) {
        const retry = response.headers.get('Retry-After') || '';
        const now = Date.now();
        const until = /^\d+$/.test(retry) ? now + Number(retry) * 1000 : Date.parse(retry);
        limitedUntil = Math.max(
          limitedUntil,
          Number.isFinite(until) && until > now ? until : now + 60000,
        );
        throw new Error('limited');
      }
      if (!response.ok) throw new Error('offline');
      const body = await readBody(response);
      if (controller.signal.aborted) throw new Error('offline');
      return body;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancel);
      controller.abort();
    }
  }

  async function get(tickers, signal) {
    if (!Array.isArray(tickers) || tickers.length > roster.size) throw new Error('invalid');
    if (signal?.aborted) throw new Error('offline');
    const result = {};
    const missing = [];
    for (const symbol of new Set(tickers)) {
      if (!roster.has(symbol)) throw new Error('invalid');
      const entry = cache.get(symbol);
      if (entry && Date.now() < entry.expires) result[symbol] = entry.rows.map((row) => ({ ...row }));
      else missing.push(symbol);
    }

    let failure = 'invalid';
    for (let i = 0; i < missing.length; i += batchSize) {
      const batch = missing.slice(i, i + batchSize);
      let body;
      try {
        body = await request(batch, signal);
      } catch (error) {
        if (signal?.aborted) throw new Error('offline');
        if (error?.message === 'invalid') continue;
        failure = error?.message === 'limited' ? 'limited' : 'offline';
        break;
      }
      if (signal?.aborted) throw new Error('offline');
      for (const symbol of batch) {
        const rows = decode(symbol, body[symbol]);
        if (!rows) continue;
        // Once a company has its first event, even the old empty-history
        // notice is no longer enough evidence to clear that history.
        if (rows.length) noHistory.delete(symbol);
        cache.set(symbol, { rows, expires: Date.now() + 300000 });
        result[symbol] = rows.map((row) => ({ ...row }));
      }
    }
    if (tickers.length && !Object.keys(result).length) throw new Error(failure);
    return result;
  }

  return { get };
})();
