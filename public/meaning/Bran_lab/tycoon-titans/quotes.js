// Only the player's browser contacts Market History. Keep the regular-session
// closes here for five minutes, never the provider's full bars.
globalThis.TitanQuotes = (() => {
  'use strict';
  const roster = new Set(globalThis.TitanTape.universe.map(([ticker]) => ticker));
  const endpoint = 'https://getmarkethistory.com/api/v1/bars/stocks/us/';
  const cache = new Map();
  const nyHour = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    hourCycle: 'h23',
  });
  let nextStart = 0;
  let limitedUntil = 0;
  let queued = 0;
  let queue = Promise.resolve();

  function decode(text, ticker, count) {
    const lines = text.trim().split(/\r?\n/);
    if (lines.length > 100 || lines.length !== count) throw new Error('invalid');
    const now = Date.now();
    const rows = lines.map((line) => {
      const bar = JSON.parse(line);
      const stamp = bar.timestamp;
      const open = new Date(stamp);
      // A daily timestamp is midnight in New York, even on the far side of
      // a daylight saving change. Conservatively wait for 4pm on short days.
      if (
        bar.symbol !== ticker ||
        bar.is_gap !== false ||
        bar.gap_fill_method !== 0 ||
        !Number.isFinite(bar.close) ||
        bar.close < 0.01 ||
        bar.close > 1000000 ||
        typeof stamp !== 'string' ||
        !/^\d{4}-\d\d-\d\dT0[45]:00:00Z$/.test(stamp) ||
        stamp < '2016-01-01' ||
        open.toISOString().slice(0, 10) !== stamp.slice(0, 10) ||
        nyHour.format(open) !== '00' ||
        open.getUTCDay() === 0 ||
        open.getUTCDay() === 6 ||
        open.getTime() + 16 * 3600000 > now
      )
        throw new Error('invalid');
      return { date: stamp.slice(0, 10), price: Math.round(Number(bar.close + 'e2')) / 100 };
    });
    rows.sort((a, b) => a.date.localeCompare(b.date));
    for (let i = 1; i < rows.length; i++) {
      const days = (Date.parse(rows[i].date) - Date.parse(rows[i - 1].date)) / 86400000;
      if (days < 1 || days > 4) throw new Error('invalid');
    }
    return rows;
  }

  async function download(ticker, controller) {
    const response = await fetch(endpoint + ticker + '/1d', {
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });
    if (response.status === 429) {
      const retry = response.headers.get('Retry-After') || '';
      const now = Date.now();
      const until = /^\d+$/.test(retry) ? now + Number(retry) * 1000 : Date.parse(retry);
      limitedUntil = Number.isFinite(until) && until > now ? until : now + 60000;
      throw new Error('limited');
    }
    if (!response.ok) throw new Error('offline');
    if (response.headers.get('X-Hours') !== 'regular' || !response.body) throw new Error('invalid');
    // Bound the decoded response even if no Content-Length was sent.
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 65536) throw new Error('invalid');
      text += decoder.decode(value, { stream: true });
    }
    try {
      return decode(text + decoder.decode(), ticker, Number(response.headers.get('X-Row-Count')));
    } catch {
      throw new Error('invalid');
    }
  }

  const cached = (ticker) => {
    const entry = cache.get(ticker);
    if (entry && Date.now() < entry.expires) return entry.rows.map((row) => ({ ...row }));
  };

  async function load(ticker, controller) {
    if (controller.signal.aborted) throw new Error('offline');
    const hit = cached(ticker);
    if (hit) return hit;
    if (Date.now() < limitedUntil) throw new Error('limited');
    // The free preview permits 30 single-symbol requests per minute per IP.
    const wait = nextStart - Date.now();
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    if (controller.signal.aborted) throw new Error('offline');
    nextStart = Date.now() + 2150;
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const rows = await download(ticker, controller);
      if (controller.signal.aborted) throw new Error('offline');
      cache.set(ticker, { rows, expires: Date.now() + 300000 });
      return cached(ticker);
    } catch (error) {
      if (error?.message === 'invalid' || error?.message === 'limited') throw error;
      throw new Error('offline');
    } finally {
      clearTimeout(timer);
      controller.abort();
    }
  }

  async function get(ticker, signal) {
    if (!roster.has(ticker)) throw new Error('invalid');
    if (signal?.aborted) throw new Error('offline');
    const hit = cached(ticker);
    if (hit) return hit;
    if (queued >= roster.size) throw new Error('limited');
    queued++;
    const controller = new AbortController();
    return new Promise((resolve, reject) => {
      const cancel = () => {
        controller.abort();
        reject(new Error('offline'));
      };
      signal?.addEventListener('abort', cancel, { once: true });
      queue = queue.then(async () => {
        try {
          resolve(await load(ticker, controller));
        } catch (error) {
          reject(error);
        } finally {
          queued--;
          signal?.removeEventListener('abort', cancel);
        }
      });
    });
  }

  return { get };
})();
