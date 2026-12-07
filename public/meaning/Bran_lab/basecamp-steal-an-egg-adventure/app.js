/* Egg Empire IRL. One offline interface for the browser and the bundled iPhone game. */
(() => {
  'use strict';
  const E = window.EggEngine;
  const main = document.querySelector('#main');
  const dialog = document.querySelector('#dialog');
  const by = (id) => document.getElementById(id);
  const html = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const specimenArt = {
    bramblebun: 'bolt-raptor',
    mosskip: 'vector-drake',
    glimmermoth: 'arc-mantis',
    cinderkit: 'cinder-hydra',
    kilnback: 'basalt-colossus',
    sunspoke: 'vermilion-phoenix',
    dewotter: 'rift-stalker',
    lunalotl: 'ion-leviathan',
    starwhisk: 'aegis-dragon',
  };
  const art = (name) => {
    const asset = specimenArt[name] || name;
    return window.EggAssets?.[asset] || 'art/orbit/' + asset + '.webp';
  };
  const paths = {
    camp: 'M3 19 12 4l9 15z M8 19l4-7 4 7 M9 3l6 8',
    book: 'M3 5c4-1 7-1 9 2 2-3 5-3 9-2v14c-4-1-7-1-9 2-2-3-5-3-9-2z M12 7v14',
    tool: 'm14 5 3 3 4-4c2 5-2 10-7 8L6 21l-3-3 9-8c-1-2 0-4 2-5z',
    walk: 'M14 5a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 0 0 14 5z M9 13l1-5 4-1 2 5 4 1 M6 21l5-6 2-6 M14 21l1-5-4-3 M5 12l3-1',
    sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
    mute: 'M3 9h4l5-4v14l-5-4H3z M16 9l5 6m0-6-5 6',
    help: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3 M12 17h.01',
    shell: 'M3 14C1 8 6 3 12 3s11 5 9 11l-7 5v2h-4v-2z M6 7l5 9 M12 5v11 M18 7l-5 9',
    paw: 'M5.5 11a2 2 0 1 1-1-4 2 2 0 0 1 1 4z M10 7a2 2 0 1 1-1-4 2 2 0 0 1 1 4z M16 7a2 2 0 1 1-1-4 2 2 0 0 1 1 4z M20 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z M6 18c0-2 3-4 4-6 1-2 3-2 4 0 2 3 4 4 4 6 0 4-4 2-6 2s-6 2-6-2z',
    compass: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M16 8l-3 6-5 2 2-6z',
    egg: 'M20 15c0 4-3.6 7-8 7s-8-3-8-7S9 2 12 2s8 9 8 13z M9 11l2-2m3 6h1',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    chev: 'm9 5 7 7-7 7',
    lock: 'M6 10h12v11H6z M9 10V7a3 3 0 0 1 6 0v3',
    leaf: 'M4 21c0-9 6-13 15-17 3 10-2 15-10 14 M5 19l8-8',
    map: 'm2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15m6-12v15',
    check: 'm5 12 4 4L19 6',
    close: 'M6 6l12 12M6 18 18 6',
    plus: 'M12 5v14M5 12h14',
    star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    pause: 'M8 5v14 M16 5v14',
    home: 'm2 11 10-8 10 8 M5 10v11h14V10 M10 21v-7h4v7',
    boot: 'M7 3h8v8l4 4 3 1v4H2v-5l4-3z M8 7h5M8 10h4M3 17h5m2 0h3',
    nest: 'M2 12c3 1 6 2 10 2s7-1 10-2c-1 6-4 9-10 9S3 18 2 12z M7 12C6 7 10 2 12 2s6 5 5 10 M5 16l11 4m-7 0 10-5',
    sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    heart: 'M12 21 3 12C-2 4 8-1 12 6c5-7 15-2 9 6z',
    belt: 'M3 14h15l3 2-2 4H5l-3-2z M5 17h12 M9 14l4-9h4',
    dash: 'm13 2-9 12h7l-1 8 10-13h-8z',
  };
  const icon = (key) =>
    '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[key] +
    '"/></svg>';
  const bios = [
    'Break into the launch zone. Extract an egg before the sentinel catches your rover.',
    'Cross the solar forge and recover the egg of the Vermilion Phoenix.',
    'Enter the gravity rift. The invincible Aegis Dragon lies dormant beyond its relays.',
  ];
  const biomeArt = ['vector-outpost', 'helios-forge', 'eventide-rift'];
  const rarities = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
  let chosenCourse = 0,
    launchingBelt = false,
    activeBeltId = null;
  const tabs = {
    base: ['compass', 'Command'],
    guide: ['book', 'Codex'],
    shop: ['tool', 'Hangar'],
    move: ['walk', 'Telemetry'],
  };
  const scanIcon =
    '<svg viewBox="0 0 24 24" class="ico" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8V3h5m8 0h5v5m0 8v5h-5M3 16v5h5M2 12h5l3-5 4 10 3-5h5"/></svg>';
  const KEY = 'egg-empire-irl.v1',
    BACKUP = KEY + '.backup';
  let screen = 'base',
    selected = 0,
    hunt = null,
    frame = 0,
    lastFrame = 0,
    offset = 0;
  let lastSaved = null,
    lastBackup = null,
    needsUpgrade = false,
    storageOK = true,
    protectedSave = false,
    persistentNotice = '',
    actionQueue = Promise.resolve();
  let motion = { status: 'idle', message: '' },
    lastReading = null,
    soundOn = false,
    audio = null,
    toastTimer = 0;
  let shownSignalId = null;
  let modalKind = '',
    lastMenuFocus = null;
  const clock = () => Date.now() + offset;
  const native = () => window.webkit?.messageHandlers?.eggMotion;
  function loadCamp() {
    try {
      const raw = [localStorage.getItem(KEY), localStorage.getItem(BACKUP)];
      lastBackup = raw[1];
      const parsed = raw.map((value) => {
        if (value === null || value.length > 100000) return null;
        try {
          return JSON.parse(value);
        } catch {
          return null;
        }
      });
      const future = parsed.some((value) => Number.isInteger(value?.version) && value.version > E.VERSION);
      const good = parsed.findIndex(
        (value) =>
          Number.isInteger(value?.version) &&
          value.version >= 1 &&
          value.version <= E.VERSION &&
          Array.isArray(value.flocks),
      );
      if (future) {
        protectedSave = true;
        persistentNotice = 'This camp uses a newer game version. Open it there to keep saving.';
      } else if (good < 0 && raw.some((value) => value !== null)) {
        protectedSave = true;
        persistentNotice = 'The saved camp could not be read. A fresh camp is open for this session.';
      } else if (good === 1) {
        persistentNotice = 'Your camp was recovered from its last good save.';
      }
      if (good >= 0) {
        lastSaved = good === 0 ? raw[0] : null;
        needsUpgrade = parsed[good].version < E.VERSION;
        return E.restore(parsed[good], clock());
      }
    } catch {
      storageOK = false;
    }
    return E.create(clock());
  }
  let s = loadCamp();
  function save() {
    if (!storageOK || protectedSave) return;
    try {
      const raw = JSON.stringify(s);
      if (lastSaved !== null) {
        localStorage.setItem(BACKUP, lastSaved);
        lastBackup = lastSaved;
      }
      localStorage.setItem(KEY, raw);
      lastSaved = raw;
      needsUpgrade = false;
    } catch {
      storageOK = false;
    }
    showSaveStatus();
  }
  function showSaveStatus() {
    by('saving').textContent = protectedSave
      ? 'Session only · original save preserved'
      : storageOK
        ? 'Saved on this device'
        : 'Session only · storage unavailable';
  }
  function refreshFromDisk() {
    if (!storageOK || protectedSave) return;
    try {
      const stored = localStorage.getItem(KEY);
      if (stored !== lastSaved || localStorage.getItem(BACKUP) !== lastBackup) s = loadCamp();
    } catch {
      storageOK = false;
    }
  }
  function transaction(change) {
    const job = () => {
      refreshFromDisk();
      const result = change(s, clock());
      save();
      return result;
    };
    const run = async () => {
      if (!navigator.locks?.request) return job();
      let entered = false;
      try {
        return await navigator.locks.request(KEY, () => {
          entered = true;
          return job();
        });
      } catch (error) {
        if (!entered && ['SecurityError', 'NotSupportedError'].includes(error?.name)) return job();
        throw error;
      }
    };
    const pending = actionQueue.then(run);
    actionQueue = pending.catch(() => {});
    return pending;
  }
  if ((!lastSaved || needsUpgrade) && !protectedSave) save();
  function status() {
    return E.view(s, clock());
  }
  function notice(message) {
    by('toast').textContent = message;
    by('toast').classList.add('shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => by('toast').classList.remove('shown'), 3700);
  }
  function tone(event) {
    if (!soundOn || !audio || audio.state !== 'running') return;
    const notes = {
      pickup: [523, 659],
      dash: [330, 550],
      win: [523, 659, 784],
      tag: [294, 220],
      hatch: [523, 659, 784, 1047],
      buy: [440, 587],
      feather: [740],
      rustle: [233],
      tap: [440],
    }[event] || [440];
    notes.forEach((freq, i) => {
      const at = audio.currentTime + i * 0.08,
        osc = audio.createOscillator(),
        gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.075, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.16);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(at);
      osc.stop(at + 0.17);
    });
  }
  function soundButton() {
    by('sound').innerHTML = icon(soundOn ? 'sound' : 'mute');
    by('sound').setAttribute('aria-label', soundOn ? 'Turn sound off' : 'Turn sound on');
    by('sound').setAttribute('aria-pressed', String(soundOn));
  }
  by('sound').onclick = async () => {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) {
        notice('Audio is unavailable on this browser.');
        return;
      }
      if (!audio) audio = new C();
      await audio.resume();
      soundOn = !soundOn;
      soundButton();
      tone('tap');
    } catch {
      notice('Sound is unavailable.');
    }
  };
  by('help').innerHTML = icon('help');
  soundButton();
  showSaveStatus();
  const btn = (text, action, cls = 'soft', glyph = '') =>
    '<button class="btn ' +
    cls +
    '" data-act="' +
    action +
    '">' +
    (glyph ? icon(glyph) : '') +
    text +
    '</button>';
  const link = (text, dest) =>
    '<button class="textbtn" data-nav="' + dest + '">' + text + ' ' + icon('chev') + '</button>';
  const img = (name, alt = '', cls = '') =>
    '<img class="' + cls + '" src="' + art(name) + '" alt="' + html(alt) + '" draggable="false">';
  const pageIntro = (label, name, desc, v, hud = false) =>
    '<div class="intro"><div><div class="kicker">' +
    icon('compass') +
    label +
    '</div><h1>' +
    name +
    '</h1><p class="sub">' +
    desc +
    '</p></div>' +
    (hud ? stats(v) : '') +
    '</div>';
  function stats(v) {
    return `<div class="hud"><div class="stat"><span class="stat-icon">${icon('shell')}</span><div><span class="mono">Shell balance</span><strong data-live="shells">${v.shells}</strong></div></div>
      <div class="stat"><span class="stat-icon cyan">${icon('egg')}</span><div><span class="mono">Species</span><strong>${v.collectionCount}<small> / ${E.SPECIES.length}</small></strong></div></div></div>`;
  }
  const nestProgress = (e) =>
    '<div class="progress-box"><div class="bar-line"><span>' +
    (e.ready ? 'Ready to hatch' : 'Warming up') +
    '</span><b data-seconds="' +
    e.id +
    '">' +
    (e.ready ? '✓' : e.secondsLeft + 's') +
    '</b></div><div class="bar"><span data-progress="' +
    e.id +
    '" style="width:' +
    Math.round(e.progress * 100) +
    '%"></span></div></div>';
  function incubatorStrip(v) {
    const egg = v.eggs.find((e) => e.ready) || v.eggs[0];
    return `<section class="incubator-strip">
      <div class="cradle-thumb">${img(egg ? 'core-egg' : 'cradle', egg ? 'Active incubator' : 'Empty magnetic cradle')}</div>
      <div class="incubator-meta"><span class="kicker">Reactor bay · ${v.eggs.length}/${v.capacity} loaded</span><h3>${egg ? (egg.ready ? 'Hatch sequence ready' : rarities[egg.rarity] + ' egg incubating') : 'Incubator on standby'}</h3>
      ${egg ? nestProgress(egg) : '<p>Extract an egg to bring the reactor online.</p>'}</div>
      ${egg?.ready ? btn('Hatch egg', 'hatch:' + egg.id, 'gold', 'egg') : btn('Open incubator', 'nursery', 'soft', 'chev')}</section>`;
  }
  function signalRack(v) {
    const profile = v.learning;
    return `<aside class="signal-rack"><div class="signal-kicker"><span class="kicker">${scanIcon} Research channel</span><span class="live"><i></i> Online</span></div>
      <div class="radar" aria-hidden="true"><div class="radar-rings"></div><div class="radar-beam"></div><span class="blip b1"></span><span class="blip b2"></span><span class="blip b3"></span><b>RX / 02</b></div>
      <h2>Signal lab</h2><p>Decode a transmission to boost incubation or earn 10 Shells.</p>
      <div class="lab-buttons"><button data-act="signal:math"><strong>Math</strong><span>LV ${profile.math.level} ↗</span></button><button data-act="signal:science"><strong>Science</strong><span>LV ${profile.science.level} ↗</span></button></div></aside>`;
  }
  function trialCard(v) {
    const targets = ['sunspoke', 'starwhisk']
      .map((id) => {
        const have = v.pets.some((p) => p.speciesId === id);
        return (
          '<span class="target ' +
          (have ? 'acquired' : '') +
          '">' +
          icon(have ? 'check' : 'lock') +
          ' ' +
          E.SPECIES.find((p) => p.id === id).name +
          '</span>'
        );
      })
      .join('');
    return `<section class="trial-strip"><div class="trial-crest" aria-hidden="true">⬡</div><div><span class="kicker">Apex contract</span><h3>Godspeed Trial</h3><p>${v.trialWon ? 'Trial cleared. Return to fly it again.' : v.trialUnlocked ? 'Bring the apex egg through all three relays and back to base.' : 'Hatch both apex species to unlock a three-relay extraction.'}</p><div class="target-list">${targets}</div></div>
      ${btn(v.trialUnlocked ? 'Enter trial' : 'View contract', 'trial', v.trialUnlocked ? 'gold' : 'soft', v.trialUnlocked ? 'dash' : 'lock')}</section>`;
  }
  const medalNames = ['Unranked', 'Bronze', 'Silver', 'Gold'];
  const courseTime = (ms) => (ms ? (ms / 1000).toFixed(1) + ' s' : '—');
  function circuit(v) {
    const { level, speed, courses } = v.belt;
    const course = courses[chosenCourse];
    const specimen = E.SPECIES.find((p) => p.id === course.speciesId);
    const upgrade = v.upgrades.treadmill;
    const golds = courses.filter((c) => c.medal === 3).length;
    const ticks = Array.from(
      { length: upgrade.max },
      (_, i) => '<i class="' + (i < level ? 'lit' : '') + '"></i>',
    ).join('');
    const trackButtons = courses
      .map(
        (
          c,
          i,
        ) => `<button class="route-tab rank-${c.rarity}" data-act="course:${i}" aria-pressed="${i === chosenCourse}">
        <span class="course-num">${String(i + 1).padStart(2, '0')}</span><span><strong>${html(c.name)}</strong><small>${rarities[c.rarity]} · ${c.clears ? medalNames[c.medal] : c.unlocked ? 'Open' : 'Locked'}</small></span>${icon(c.unlocked ? 'chev' : 'lock')}</button>`,
      )
      .join('');
    return (
      pageIntro(
        'Orbital Division / Drive lab',
        'Slipstream Circuit',
        'Pilot the virtual treadmill. Catch the egg courier, then carry its egg through the docking gate.',
        v,
        true,
      ) +
      (v.belt.delivery
        ? `<div class="cargo-call"><span><strong>Docked cargo</strong> · ${rarities[v.belt.delivery.rarity]} egg waiting for a bay.</span>${v.eggs.length < v.capacity ? btn('Load egg', 'belt-claim', 'gold', 'egg') : btn('Free a bay', 'nursery', 'soft', 'egg')}</div>`
        : '') +
      `<div class="drive-grid"><section class="drive-machine"><div class="machine-photo">${img('slipstream-circuit', 'Magnetic treadmill lanes inside the orbital station')}</div>
        <div class="machine-info"><div class="kicker">${icon('dash')} Virtual treadmill</div><h2>Slipstream <span>Mk ${level}</span></h2>
        <div class="drive-stats"><div><b>${speed.toFixed(2)}×</b><small>Drive speed</small></div><div><b>${v.ratePerMinute}</b><small>Shells / min from pets</small></div></div><div class="motor-ticks" aria-label="Motor upgrade ${level} of ${upgrade.max}">${ticks}</div>
        <p>${upgrade.cost === null ? 'Motor fully tuned. Race for faster times and gold medals.' : 'The next motor adds speed on the treadmill and out on a rover hunt.'}</p>
        <button class="btn gold" data-act="buy:treadmill" ${upgrade.canBuy ? '' : 'disabled'}>${icon('tool')}${upgrade.cost === null ? 'Motor maxed' : 'Upgrade motor · ' + upgrade.cost.toLocaleString() + ' Shells'}</button>
        ${upgrade.cost !== null && !upgrade.canBuy ? '<small class="drive-balance">Need <span data-live="motor-gap">' + (upgrade.cost - v.shells).toLocaleString() + '</span> more Shells</small>' : ''}</div></section>
        <section class="course-console"><div class="console-heading"><h2>Course select</h2><span class="badge">${golds} / 5 gold</span></div>
        <div class="route-list" aria-label="Treadmill courses">${trackButtons}</div><p class="crown-line">${icon('star')} ${v.belt.crownWon ? 'Circuit Crown earned' : 'Win five gold medals for the Circuit Crown · 750 Shells'}</p></section></div>
        <section class="course-brief rank-${course.rarity}"><div class="course-spec">${img(specimen.id, specimen.name)}</div><div class="course-body"><span class="kicker">${rarities[course.rarity]} egg · ${html(course.name)}</span><h2>${html(specimen.name)}</h2><p>${html(specimen.description)}</p><div class="course-facts"><span>${icon('shell')}${specimen.ratePerMinute} Shells/min once hatched</span><span>${icon('star')}Best: ${courseTime(course.bestMs)} · ${medalNames[course.medal]}</span></div><p class="course-par">Gold target · No hits, two charge strips, ${courseTime(window.EggBelt.parMs(chosenCourse))} or faster.</p>${course.unlocked ? '' : '<p class="lock-reason">' + icon('lock') + html(course.reason) + '</p>'}</div>
        <div class="course-launch"><button class="btn gold" data-act="belt-start" ${course.unlocked && !v.belt.delivery && v.eggs.length < v.capacity ? '' : 'disabled'}>${icon(course.unlocked ? 'dash' : 'lock')}${course.unlocked ? 'Race this course' : 'Course locked'}</button>
        ${v.eggs.length >= v.capacity ? btn('Open full incubator', 'nursery', 'soft', 'egg') : btn('Open incubator', 'nursery', 'soft', 'egg')}</div></section>`
    );
  }

  function circuitBanner(v) {
    const next =
      v.belt.courses.find((c) => c.unlocked && !c.clears) || v.belt.courses.filter((c) => c.unlocked).at(-1);
    return `<section class="circuit-banner">${img('slipstream-circuit', 'Virtual treadmill at the orbital station')}
      <div class="circuit-overlay"><div class="kicker">${icon('belt')} Virtual treadmill · Mk ${v.belt.level}</div><h2>Slipstream Circuit</h2>
        <p>Catch egg couriers at speed. Your pets earn the Shells that power your next motor.</p>
        <div class="banner-actions">${btn('Enter circuit', 'circuit', 'gold', 'dash')}<span>${html(next.name)} · ${v.belt.speed.toFixed(2)}× speed</span></div></div></section>`;
  }
  function base(v) {
    const atlas = E.BIOMES.map(
      (name, i) => `<button class="trail ${i === selected ? 'selected' : ''}" data-act="trail:${i}">
      <div class="trail-photo">${img(biomeArt[i])}<span class="mono">S / 0${i + 1}</span></div>
      <div class="trail-copy"><div><h3>${name}</h3><small>${i >= v.biomeCount ? 'Permit required' : i === selected ? 'Selected sector' : 'Sector open'}</small></div>${icon(i >= v.biomeCount ? 'lock' : i === selected ? 'check' : 'chev')}</div></button>`,
    ).join('');
    return (
      pageIntro(
        'Orbital Division / Pilot Bran',
        'Mission control',
        'Extract alien eggs. Build your fleet. Break through the rift.',
        v,
        true,
      ) +
      `${v.won ? circuitBanner(v) : ''}<div class="dashboard"><section class="hero">${img(biomeArt[selected], E.BIOMES[selected] + ' mission landscape')}
      <span class="flag mono"><i></i> Mission selected</span><div class="hero-content"><div class="kicker"><span class="sector-rule"></span> Sector 0${selected + 1} / 03</div>
      <h2>${E.BIOMES[selected]}</h2><p>${bios[selected]}</p><button class="btn gold" id="start-hunt" data-act="start">
      ${icon('compass')} Launch hunt ${icon('arrow')}</button></div></section>${signalRack(v)}</div>
      ${v.won ? '' : circuitBanner(v)}${incubatorStrip(v)}<div class="section-head"><h2>Sector map</h2><span class="badge">${v.biomeCount} / 3 open</span></div>
      <div class="trails">${atlas}</div>${trialCard(v)}
      <div class="camp-strip">${img('mosskip', 'Vector Drake')}<div><b>Fleet income</b><p>${v.petCount} on station · ${v.ratePerMinute} Shells per minute, including time away.</p></div>${link('Open codex', 'guide')}</div>`
    );
  }
  function guide(v) {
    const cards = E.SPECIES.map((p) => {
      const found = v.pets.find((pet) => pet.speciesId === p.id);
      return (
        '<article class="species rank-' +
        p.rarity +
        '"><div class="spec-art region' +
        p.biome +
        '">' +
        img(p.id, found ? p.name : 'Unclassified specimen', found ? '' : 'silhouette') +
        '</div><span class="mono">' +
        rarities[p.rarity] +
        ' · ' +
        E.BIOMES[p.biome] +
        '</span><h3>' +
        (found ? p.name : 'Unclassified') +
        '</h3><p>' +
        (found
          ? p.description + ' ' + found.count + ' in fleet · ' + found.totalRatePerMinute + ' Shells/min.'
          : p.rarity >= 3
            ? 'Dock its egg on ' +
              E.COURSES.find((c) => c.speciesId === p.id).name +
              ' in the Slipstream Circuit.'
            : 'Carry a ' + rarities[p.rarity].toLowerCase() + ' egg back from this sector.') +
        '</p></article>'
      );
    }).join('');
    return (
      pageIntro(
        'Orbital Division / Archive',
        'Species codex',
        v.fleetWon
          ? 'All eleven species discovered. Your Slipstream fleet is complete!'
          : v.won
            ? 'Empire Star earned. Chase the Epic and Legendary eggs in Slipstream Circuit.'
            : 'Discover the nine sector species for an Empire Star and two more on the treadmill.',
        v,
        true,
      ) +
      '<div class="section-head subhead"><h2>Specimen archive</h2><span class="badge">' +
      v.collectionCount +
      ' / ' +
      E.SPECIES.length +
      ' discovered</span></div><div class="species-grid">' +
      cards +
      '</div>'
    );
  }
  const shops = {
    treadmill: ['belt', 'Virtual treadmill', 'region2'],
    trail: ['map', 'Sector permits', 'region1'],
    habitat: ['nest', 'Incubator slots', ''],
    training: ['boot', 'Rover tuning', 'region2'],
  };
  function workshop(v) {
    const cards = Object.entries(shops)
      .map(([k, [glyph, title, color]]) => {
        const u = v.upgrades[k];
        return (
          '<article class="shop"><div class="shop-art ' +
          color +
          '">' +
          icon(glyph) +
          '</div><span class="mono">Level ' +
          u.level +
          ' / ' +
          u.max +
          '</span><h3>' +
          title +
          '</h3><p>' +
          u.description +
          '</p><button class="btn ' +
          (u.canBuy ? 'gold' : 'soft') +
          '" data-act="buy:' +
          k +
          '" ' +
          (u.canBuy ? '' : 'disabled') +
          '>' +
          icon('shell') +
          (u.cost === null
            ? 'Fully upgraded'
            : u.canBuy
              ? 'Buy · ' + u.cost + ' Shells'
              : u.cost + ' Shells · need ' + (u.cost - v.shells)) +
          '</button></article>'
        );
      })
      .join('');
    return (
      pageIntro(
        'Orbital Division / Engineering',
        'Hangar',
        'Spend your pets’ Shells on a faster treadmill, new sectors and reactor slots.',
        v,
        true,
      ) +
      '<div class="section-head"><p class="sub">' +
      v.ratePerMinute +
      ' Shells/min from your fleet</p>' +
      btn('Enter circuit', 'circuit', 'soft', 'belt') +
      '</div><div class="shops">' +
      cards +
      '</div>'
    );
  }
  function nursery(v) {
    const slots = Array.from({ length: v.capacity }, (_, i) => {
      const e = v.eggs[i];
      return (
        '<article class="nest-slot"><span class="mono">Bay 0' +
        (i + 1) +
        '</span><div>' +
        img(e ? 'core-egg' : 'cradle', '') +
        '</div><h3>' +
        (e ? rarities[e.rarity] + ' egg' : 'Empty bay') +
        '</h3><p>' +
        (e ? E.BIOMES[e.biome] : 'Ready for an extracted egg.') +
        '</p>' +
        (e ? nestProgress(e) : '') +
        (e
          ? '<button class="btn gold" data-act="hatch:' +
            e.id +
            '" ' +
            (e.ready ? '' : 'disabled') +
            '>' +
            icon('egg') +
            (e.ready ? 'Hatch egg' : 'Warming') +
            '</button>'
          : btn('Go hunting', 'start', 'soft', 'compass')) +
        '</article>'
      );
    }).join('');
    return (
      pageIntro(
        'Orbital Division / Reactor bay',
        'Incubator',
        'Eggs gain heat over time. Decode a lab signal or return with a fresh egg to accelerate incubation.',
        v,
        true,
      ) +
      '<div class="nests">' +
      slots +
      '</div><div class="section-head">' +
      link('Mission control', 'base') +
      link('Expand bays', 'shop') +
      '</div>'
    );
  }
  function movementView(v) {
    const statusNames = {
      idle: 'Disconnected',
      ready: 'Reading synced',
      waiting: 'Waiting for distance',
      unavailable: 'Unavailable',
      error: 'Sync needs attention',
    };
    const measuring = !!native(),
      linked = motion.connected ?? ['ready', 'waiting', 'error'].includes(motion.status);
    const statusText = measuring ? statusNames[motion.status] || 'Waiting' : 'Browser edition';
    const reading =
      lastReading === null
        ? ''
        : '<p>Latest Apple Health total today: <b>' +
          lastReading.toLocaleString() +
          ' m</b> since connection.</p>';
    const actions = measuring
      ? linked
        ? btn('Refresh reading', 'refresh', 'soft', 'walk') + ' ' + btn('Disconnect', 'disconnect', 'soft')
        : btn('Connect Apple Health', 'connect', 'gold', 'walk')
      : '<p>Movement sync is available in the iPhone edition. You can play every trail and hatch every species here.</p>';
    return (
      pageIntro(
        'Training log',
        'Pilot telemetry',
        'Review your extractions, research signals, and rover training.',
        v,
        true,
      ) +
      `<div class="movement"><article class="panel"><div class="kicker">${icon('map')} Mission record</div><h2>Flight log</h2><div class="metrics"><div><strong>${v.hunts}</strong><small>Eggs extracted</small></div><div><strong>${v.hatches}</strong><small>Eggs hatched</small></div></div><p>${v.trialWon ? 'Godspeed Trial cleared.' : v.trialUnlocked ? 'Godspeed Trial unlocked.' : 'Hatch the two apex species to unlock the Godspeed Trial.'}</p></article>
      <article class="panel"><div class="kicker">${scanIcon} Research channel</div><h2>Lab record</h2>
      <div class="metrics">${['math', 'science'].map((subject) => `<div><strong>Lv ${v.learning[subject].level}</strong><small>${subject === 'math' ? 'Math' : 'Science'} · ${v.learning[subject].correct}/${v.learning[subject].attempted} solved</small></div>`).join('')}</div>
      <p>Each subject adapts separately from your answers. Your baseline also grows on the anniversary of your first saved orbital mission.</p></article>
      </div><div class="section-head"><h2>Movement training</h2></div>` +
      '<div class="movement"><article class="panel panel-highlight"><div class="kicker">' +
      icon('boot') +
      ' Rover calibration</div><h2>Pilot rank ' +
      v.trainingRank +
      '</h2><p>Real distance makes your rover quicker and your incubators warmer. Walking and running earn the same credit per metre.</p><div class="metrics"><div><strong>' +
      v.walkMeters +
      ' m</strong><small>Credited distance</small></div><div><strong>+' +
      Number((v.speedBonus * 100).toFixed(1)) +
      '%</strong><small>Rover speed</small></div></div><p>' +
      (v.nextRankMeters
        ? 'Next rank at ' + v.nextRankMeters + ' m of lifetime credit.'
        : 'Highest pilot rank reached.') +
      '</p></article><article class="panel"><div class="kicker">' +
      icon('heart') +
      ' Apple Health</div><h2>' +
      statusText +
      '</h2><p>' +
      (measuring
        ? html(
            motion.message ||
              'With a grown-up, connect the iPhone that holds your own walking and running distance.',
          )
        : 'The iPhone app reads walking and running distance from your iPhone and a paired Apple Watch.') +
      '</p>' +
      reading +
      actions +
      '</article><article class="panel"><h3>Today’s movement credit</h3><div class="metrics"><div><strong>' +
      v.todayMeters +
      ' m</strong><small>Game credit today · UTC</small></div></div><p>The game counts up to ' +
      v.dailyCap +
      ' m per UTC day. Every little bit counts. There’s no streak to keep.</p></article><article class="panel"><h3>Phone away, eyes up</h3><p>Play the egg chase while sitting or standing still. The chase happens on screen. You can rest as long as you like.</p><p>The iPhone checks the last 14 UTC days when the game reopens. Your camp and its credits stay on this device.</p></article></div>'
    );
  }
  let paintedKey = '';
  function liveKey(v) {
    return [
      screen,
      selected,
      v.collectionCount,
      v.petCount,
      v.biomeCount,
      v.capacity,
      v.trainingLevel,
      v.trainingRank,
      v.walkMeters,
      v.eggs.map((e) => e.id + e.ready).join(),
      v.belt.level,
      v.belt.delivery?.runId,
      v.belt.courses.map((c) => c.clears + '/' + c.medal + '/' + c.bestMs).join(),
      chosenCourse,
      screen === 'shop' ? v.shells : '',
      v.upgrades.treadmill.canBuy,
      v.signal?.id,
      v.learning.math.level,
      v.learning.science.level,
      v.trialWon,
      motion.status,
      motion.connected,
      motion.message,
      lastReading,
    ].join('|');
  }
  function render(force = false) {
    if (screen === 'hunt' || screen === 'belt') return;
    const v = status(),
      key = liveKey(v);
    if (force || key !== paintedKey) {
      const focused = document.activeElement?.closest?.('[data-act],[data-nav]');
      const restore = main.contains(focused)
        ? [focused.dataset.act ? 'act' : 'nav', focused.dataset.act || focused.dataset.nav]
        : null;
      main.className = '';
      const view = { base, guide, shop: workshop, circuit, nursery, move: movementView }[screen];
      main.innerHTML = view(v);
      if (persistentNotice || !storageOK) {
        const banner = document.createElement('p');
        banner.className = 'persist';
        banner.textContent =
          persistentNotice ||
          'This browser cannot save your camp. Keep this window open to play this session.';
        main.prepend(banner);
      }
      paintedKey = key;
      if (restore)
        main
          .querySelector('[data-' + restore[0] + '="' + CSS.escape(restore[1]) + '"]')
          ?.focus({ preventScroll: true });
    }
    main.querySelectorAll('[data-live="shells"]').forEach((el) => (el.textContent = v.shells));
    main.querySelectorAll('[data-live="motor-gap"]').forEach((el) => {
      el.textContent = Math.max(0, v.upgrades.treadmill.cost - v.shells).toLocaleString();
    });
    for (const e of v.eggs) {
      main
        .querySelectorAll('[data-seconds="' + e.id + '"]')
        .forEach((el) => (el.textContent = e.ready ? '✓' : e.secondsLeft + 's'));
      main
        .querySelectorAll('[data-progress="' + e.id + '"]')
        .forEach((el) => (el.style.width = 100 * e.progress + '%'));
    }
    showSaveStatus();
  }
  function navBar() {
    const active = ['nursery', 'hunt', 'circuit', 'belt'].includes(screen) ? 'base' : screen;
    by('nav').innerHTML = Object.entries(tabs)
      .map(
        ([key, [glyph, title]]) =>
          '<button class="nav" data-nav="' +
          key +
          '" ' +
          (key === active ? 'aria-current="page"' : '') +
          '>' +
          icon(glyph) +
          title +
          '</button>',
      )
      .join('');
  }
  function stopHunt() {
    if (activeBeltId !== null) {
      const abandoned = activeBeltId;
      activeBeltId = null;
      transaction((camp, t) => E.cancelBelt(camp, abandoned, t)).catch(() =>
        notice('Could not close the treadmill ticket.'),
      );
    }
    if (hunt) hunt.stop();
    hunt = null;
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function go(dest) {
    closeModal();
    stopHunt();
    screen = dest;
    navBar();
    render(true);
    document.title =
      'Egg Empire IRL · ' + (tabs[dest]?.[1] || (dest === 'circuit' ? 'Slipstream Circuit' : 'Incubator'));
    window.scrollTo(0, 0);
    presentPending();
  }
  function openModal(title, body, actions = '', kind = 'info') {
    if (!dialog.open) lastMenuFocus = document.activeElement;
    modalKind = kind;
    dialog.dataset.kind = kind;
    by('dialog-body').innerHTML =
      '<div class="dialog-head"><h2 id="modal-title">' +
      title +
      '</h2><button class="close" data-act="dismiss" aria-label="Close">' +
      icon('close') +
      '</button></div>' +
      body +
      '<div class="dialog-actions">' +
      actions +
      '</div>';
    dialog.setAttribute('aria-labelledby', 'modal-title');
    if (!dialog.open) dialog.showModal();
    (
      by('dialog-body').querySelector('.dialog-actions .btn') || by('dialog-body').querySelector('button')
    ).focus({ preventScroll: true });
  }
  function closeModal() {
    if (dialog.open) dialog.close();
    modalKind = '';
  }
  function dismiss() {
    const kind = modalKind;
    if (kind === 'signal') {
      settleSignal(null).catch(() => notice('Signal could not be saved.'));
      return;
    }
    closeModal();
    if (kind === 'belt-result') {
      go('circuit');
      return;
    }
    if (kind === 'win' || kind === 'lose') {
      go('base');
      return;
    }
    if (screen === 'hunt' && hunt?.state().phase === 'paused') refreshHuntHud();
    if (lastMenuFocus?.isConnected) lastMenuFocus.focus({ preventScroll: true });
    presentPending();
  }
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    dismiss();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dismiss();
    }
  });
  function pauseForSafety() {
    if (screen === 'belt' && hunt) {
      if (['chase', 'escape'].includes(hunt.info().phase)) hunt.input('pause', true);
      return;
    }
    if (hunt && ['hunt', 'escape'].includes(hunt.state().phase)) {
      hunt.input('pause', true);
      refreshHuntHud();
    }
  }
  function help() {
    pauseForSafety();
    openModal(
      'Flight manual',
      '<ol class="help-list"><li>Launch a hunt. Tap an egg to drive to it, or steer with the arrow keys or WASD and press Space to grab it.</li><li>Return to BASE before the guardian catches you. Dash with Space or tap Dash to break free of a slow field.</li><li>Hatch eggs in the incubator. Every species earns Shells, including up to eight hours away.</li><li>Enter the Slipstream Circuit for a virtual treadmill hunt. Steer into boost pads, catch the egg courier, then reach the docking lane. Spend your fleet’s Shells on a faster motor to reach Epic and Legendary eggs.</li><li>Buy permits in the Hangar. Hatch the Vermilion Phoenix and Aegis Dragon to unlock the Godspeed Trial.</li><li>Math and science signals arrive between missions. A correct answer adds up to 60 seconds of heat to each warming egg, or pays 10 Shells if none need heat. You can skip any signal.</li></ol><p class="sub">The chase takes place on screen. Play while stationary.</p>',
      btn('Return', 'dismiss', 'gold'),
    );
  }
  by('help').onclick = help;
  function presentPending() {
    if (hunt || dialog.open) return;
    const signal = status().signal;
    if (signal) showSignal(signal);
  }
  function showSignal(q) {
    shownSignalId = q.id;
    const options = q.choices
      .map(
        (choice, i) =>
          `<button class="answer-choice" data-act="solve:${i}"><span>${String.fromCharCode(65 + i)}</span>${html(choice)}</button>`,
      )
      .join('');
    openModal(
      html(q.title),
      `<div class="signal-label">${scanIcon} ${q.origin === 'practice' ? 'Lab transmission' : 'Incoming transmission'} · ${html(q.subject)} / LV ${q.level}</div>
      <p class="question-text">${html(q.prompt)}</p><div class="answers">${options}</div><p class="signal-stakes">Solve it for reactor heat or 10 Shells. Take as long as you like.</p>`,
      btn('Skip signal', 'skip-signal', 'soft'),
      'signal',
    );
    by('dialog-body').querySelector('.answer-choice')?.focus({ preventScroll: true });
  }
  async function settleSignal(index) {
    const id = shownSignalId;
    if (!id || modalKind !== 'signal') return;
    shownSignalId = null;
    let r;
    try {
      r = await transaction((camp, t) =>
        index === null ? E.skipSignal(camp, id, t) : E.answerSignal(camp, id, index, t),
      );
    } catch {
      if (modalKind === 'signal' && dialog.open && shownSignalId === null) shownSignalId = id;
      notice('Signal response could not be saved. Try again or skip.');
      return;
    }
    closeModal();
    render(true);
    if (!r.ok) {
      notice(r.message);
      presentPending();
      return;
    }
    if (index === null) {
      notice('Signal skipped. Mission ready.');
      return;
    }
    tone(r.correct ? 'buy' : 'tap');
    openModal(
      r.correct ? 'Signal decoded' : 'Signal debrief',
      `<div class="signal-label">${scanIcon} ${r.correct ? 'Transmission verified' : 'Solution received'}</div>
      <h3 class="solution-title">${html(r.answer)}</h3><p class="explanation">${html(r.explanation)}</p>
      ${r.correct ? '<p class="reward">' + icon('dash') + ' ' + html(r.rewardText) + '</p>' : ''}`,
      btn('Continue', 'signal-done', 'gold', 'arrow'),
      'signal-result',
    );
  }
  function trialBrief() {
    const v = status();
    openModal(
      'Godspeed Trial',
      `<div class="trial-cover">${img('eventide-rift', 'Eventide Rift')}</div><span class="kicker">Eventide Rift / Apex contract</span>
      <p class="explanation">${v.trialUnlocked ? 'Extract the gold egg, power the three numbered relays in order, then reach BASE. A patrol drone cuts across the route. Each relay restores your dash.' : 'Hatch the rare Vermilion Phoenix from Helios Forge and the rare Aegis Dragon from Eventide Rift to activate this contract.'}</p>
      <p class="reward">${icon('star')} ${v.trialWon ? 'Bounty claimed · replay available' : 'First clear · 150 Shells'}</p>`,
      v.trialUnlocked
        ? btn('Launch trial', 'trial-start', 'gold', 'dash') + btn('Back', 'dismiss', 'soft')
        : btn('Open codex', 'goto:guide', 'gold', 'book') + btn('Back', 'dismiss', 'soft'),
      'trial-brief',
    );
  }
  function refreshHuntHud(data) {
    if (!hunt || screen !== 'hunt') return;
    const info = data || hunt.state(),
      phase = info.phase;
    by('hunt-hint').textContent = info.hint;
    by('trail-stage').textContent =
      phase === 'escape'
        ? 'Return to BASE'
        : phase === 'paused'
          ? 'Paused'
          : phase === 'hunt'
            ? 'Find an egg'
            : 'Trail complete';
    const pause = by('pause-game');
    pause.innerHTML = icon('pause') + (phase === 'paused' ? 'Resume' : 'Pause');
    const action = by('hunt-action');
    action.textContent = phase === 'paused' ? 'Resume' : phase === 'escape' ? 'Dash' : 'Grab egg';
    action.disabled =
      phase === 'escape'
        ? info.canDash === false || info.dashReadyIn > 0
        : phase === 'hunt'
          ? info.nearNest === null || info.nearNest === undefined
          : phase !== 'paused';
  }
  async function finishHunt(result) {
    if (screen !== 'hunt') return;
    if (result.trial && result.win) {
      const cleared = status().trialWon;
      const r = cleared ? { ok: true, reward: 0 } : await transaction((camp, t) => E.completeTrial(camp, t));
      if (!r.ok) {
        go('base');
        notice(r.message);
        return;
      }
      openModal(
        'Godspeed cleared!',
        `<div class="center">${img('starwhisk', 'Aegis Dragon', 'reward-art')}<div class="kicker">Relay circuit / 3 of 3</div><p>Apex egg extracted in ${Number(result.elapsedSeconds).toFixed(1)} seconds.</p><span class="reward">${icon('star')} ${r.reward ? '+' + r.reward + ' Shells' : 'Replay complete'}</span></div>`,
        btn('Mission control', 'back', 'gold') + btn('Fly again', 'trial-start'),
        'win',
      );
      return;
    }
    if (result.win) {
      const res = await transaction((camp, t) => E.rescue(camp, selected, result.rarity, t));
      if (!res.ok) {
        go('nursery');
        notice(res.message);
        return;
      }
      openModal(
        'Egg extracted!',
        '<div class="center">' +
          img('core-egg', 'Your extracted egg', 'reward-art') +
          '<div class="kicker" style="justify-content:center">' +
          rarities[result.rarity] +
          ' egg · ' +
          E.BIOMES[selected] +
          '</div><p>Your egg is warming in the reactor bay.</p>' +
          (res.warmedNests ? '<p>The delivery also warmed your other eggs.</p>' : '') +
          '<span class="reward">' +
          icon('shell') +
          ' +' +
          res.reward +
          ' Shells</span></div>',
        btn('Visit incubator', 'nursery', 'gold', 'egg') + btn('Mission control', 'back'),
        'win',
      );
    } else {
      openModal(
        'Signal lost',
        '<div class="center">' +
          img('mosskip', 'Vector Drake', 'reward-art') +
          '<p>Your fleet and Shells are safe. Try a different route or save a dash for the return.</p></div>',
        btn('Try again', result.trial ? 'trial-start' : 'start', 'gold', 'compass') +
          btn('Mission control', 'back'),
        'lose',
      );
    }
  }
  function refreshBeltHud(data) {
    if (screen !== 'belt' || !by('belt-hint')) return;
    const info = data || hunt?.info();
    if (!info) return;
    by('belt-hint').textContent = info.hint;
    by('belt-stage').textContent =
      {
        ready: 'On the grid',
        chase: 'Catch the courier',
        escape: 'Dock the egg',
        paused: 'Paused',
        won: 'Docked',
        lost: 'Run ended',
      }[info.phase] || '';
    by('pause-game').textContent = info.phase === 'paused' ? 'Resume' : 'Pause';
    const boost = by('belt-boost');
    if (boost) {
      boost.disabled = !info.boostReady || info.phase === 'paused';
      boost.textContent = info.boostActive ? 'Boosting' : info.boostReady ? 'Boost' : 'Charging';
    }
  }

  async function startBelt() {
    if (launchingBelt || (screen !== 'circuit' && !(screen === 'belt' && modalKind === 'belt-result')))
      return;
    launchingBelt = true;
    const course = chosenCourse;
    const launchScreen = screen;
    try {
      const ticket = await transaction((camp, t) => E.startBelt(camp, course, t));
      if (!ticket.ok) {
        notice(ticket.message);
        render(true);
        return;
      }
      if (screen !== launchScreen || chosenCourse !== course) {
        await transaction((camp, t) => E.cancelBelt(camp, ticket.runId, t));
        return;
      }
      closeModal();
      stopHunt();
      screen = 'belt';
      navBar();
      const v = status();
      const race = v.belt.courses[course];
      document.title = 'Egg Empire IRL · ' + race.name;
      main.className = 'hunt-page';
      main.innerHTML = `<div class="hunt-wrap"><div class="line hunt-title"><div><div class="kicker">Slipstream · <span id="belt-stage">On the grid</span></div><h1>${html(race.name)}</h1></div><div class="hunt-tools">${btn('Pause', 'pause', 'soft', 'pause').replace('<button', '<button id="pause-game"')}${btn('Exit', 'leave', 'soft', 'home')}</div></div>
      <div class="hunt-frame belt-frame"><canvas id="belt-track" width="900" height="520" tabindex="0" aria-label="Three-lane virtual treadmill. Steer with left and right, or tap a lane. Space boosts."></canvas></div>
      <div class="belt-bar"><div><p id="belt-hint"></p><span class="key-guide">Tap a lane or use ← → to steer. Space boosts. P pauses.</span></div><div class="belt-controls">${btn('←', 'lane:left', 'soft').replace('<button', '<button aria-label="Move left"')}${btn('Boost', 'lane:boost', 'gold').replace('<button', '<button id="belt-boost"')}${btn('→', 'lane:right', 'soft').replace('<button', '<button aria-label="Move right"')}</div></div></div>`;
      const canvas = by('belt-track');
      const run = window.EggBelt.create({
        canvas,
        course,
        speed: v.belt.speed,
        onUpdate: refreshBeltHud,
        onSound: tone,
        onFinish: (result) =>
          finishBeltRace(run, ticket, course, result).catch(() => notice('Race result could not be saved.')),
      });
      hunt = run;
      activeBeltId = ticket.runId;
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        canvas.focus({ preventScroll: true });
        run.point((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
      });
      run.start();
      canvas.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      animateRun();
    } finally {
      launchingBelt = false;
    }
  }

  async function finishBeltRace(run, ticket, course, result) {
    if (hunt !== run) return;
    if (!result.win) {
      await transaction((camp, t) => E.cancelBelt(camp, ticket.runId, t));
      if (hunt !== run) return;
      activeBeltId = null;
      openModal(
        'Courier escaped',
        '<p>Your fleet and Shells are safe. Watch the next gate and save a boost for a clear lane.</p>',
        btn('Race again', 'belt-start', 'gold', 'dash') + btn('Return to circuit', 'circuit'),
        'belt-result',
      );
      return;
    }
    const earned = await transaction((camp, t) => E.finishBelt(camp, course, ticket.runId, result, t));
    if (hunt !== run) return;
    activeBeltId = null;
    if (!earned.ok) {
      go('circuit');
      notice(earned.message);
      return;
    }
    const c = E.COURSES[course];
    openModal(
      'Cargo docked!',
      `<div class="center race-reward rank-${c.rarity}">${img('core-egg', 'Docked egg', 'reward-art')}<div class="kicker">${rarities[c.rarity]} egg · ${html(c.name)}</div><h2>${medalNames[result.medal]} · ${courseTime(result.timeMs)}</h2><p>${earned.pending ? 'Cargo is safe at the dock. Free an incubator bay, then load the egg from the circuit.' : 'Your egg is in the incubator.'}${earned.newBest ? ' New personal best!' : ''}</p>${earned.pending ? '' : '<span class="reward">' + icon('shell') + ' +' + earned.reward + ' Shells</span>'}${earned.crownNow ? '<p class="crown-line">' + icon('star') + ' Circuit Crown earned! +' + earned.crownReward + ' Shells</p>' : ''}</div>`,
      btn('Visit incubator', 'nursery', 'gold', 'egg') + btn('Return to circuit', 'circuit'),
      'belt-result',
    );
  }

  function animateRun() {
    const run = hunt;
    lastFrame = performance.now();
    const animate = (t) => {
      if (!run || hunt !== run) return;
      run.step(Math.min(0.08, Math.max(0, (t - lastFrame) / 1000)));
      run.draw();
      lastFrame = t;
      if (hunt === run) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
  }

  function startHunt(trial = false) {
    closeModal();
    const v = status();
    if (trial && !v.trialUnlocked) {
      trialBrief();
      return;
    }
    if (trial) selected = 2;
    if (!trial && v.eggs.length >= v.capacity) {
      go('nursery');
      notice('All incubators are occupied. Hatch an egg to free a slot.');
      return;
    }
    stopHunt();
    screen = 'hunt';
    navBar();
    document.title = 'Egg Empire IRL · ' + E.BIOMES[selected];
    main.className = 'hunt-page';
    main.innerHTML =
      '<div class="hunt-wrap"><div class="line hunt-title"><div><div class="kicker">' +
      icon('compass') +
      ' Sector 0' +
      (selected + 1) +
      ' · <span id="trail-stage">Find an egg</span></div><h1>' +
      (trial ? 'Godspeed Trial' : E.BIOMES[selected]) +
      '</h1></div><div class="hunt-tools"><button id="pause-game" class="btn soft" data-act="pause">' +
      icon('pause') +
      'Pause</button><button class="btn soft" data-act="leave">' +
      icon('home') +
      'Base</button></div></div><div class="hunt-frame"><canvas tabindex="0" id="trail" width="900" height="600" aria-label="Hunt map. Move with arrows or WASD. Space grabs an egg or dashes. Tap eggs and the BASE beacon to travel."></canvas></div><div class="hunt-bar"><div><p id="hunt-hint" role="status"></p><span class="key-guide">Stay still while you play. Tap to travel or use arrow keys. Space grabs or dashes.</span></div><button id="hunt-action" class="btn gold" data-act="action">Grab egg</button></div></div>';
    const canvas = by('trail');
    hunt = window.EggHunt.create({
      canvas,
      biome: selected,
      trial,
      speedBonus: v.speedBonus,
      onUpdate: refreshHuntHud,
      onFinish: finishHunt,
      onSound: tone,
    });
    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      canvas.focus({ preventScroll: true });
      hunt?.point((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    });
    hunt.start();
    canvas.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    animateRun();
  }
  function askLeave(dest) {
    const phase = screen === 'belt' ? hunt?.info().phase : hunt?.state().phase;
    if (!hunt || !['hunt', 'chase', 'escape', 'paused', 'ready'].includes(phase)) {
      go(dest);
      return;
    }
    pauseForSafety();
    openModal(
      screen === 'belt' ? 'Leave this race?' : 'Leave this hunt?',
      screen === 'belt'
        ? '<p>Your fleet is safe. Finish at the dock to keep this race’s egg and medal.</p>'
        : '<p>Your fleet is safe. Any egg still on board stays behind.</p>',
      btn(screen === 'belt' ? 'Keep racing' : 'Stay in sector', 'resume', 'gold') +
        btn(screen === 'belt' ? 'Leave race' : 'Leave hunt', 'goto:' + dest),
      'leave',
    );
  }
  const keys = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
    w: 'up',
    s: 'down',
    a: 'left',
    d: 'right',
    ' ': 'action',
    p: 'pause',
    Escape: 'pause',
  };
  document.addEventListener('keydown', (e) => {
    if (dialog.open || !hunt || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase() === 'f') {
      if (!e.repeat) {
        if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
        else main.requestFullscreen?.().catch(() => {});
      }
      return;
    }
    const key = keys[e.key] || keys[e.key.toLowerCase()];
    if (!key) return;
    if (e.key === ' ' && document.activeElement?.tagName === 'BUTTON') return;
    e.preventDefault();
    if (screen === 'belt') {
      if (!e.repeat && ['left', 'right', 'action', 'pause'].includes(key))
        hunt.input(key === 'action' ? 'boost' : key, true);
    } else if (!e.repeat || !['action', 'pause'].includes(key)) hunt.input(key, true);
  });
  document.addEventListener('keyup', (e) => {
    const key = keys[e.key] || keys[e.key.toLowerCase()];
    if (hunt && key && !dialog.open) hunt.input(screen === 'belt' && key === 'action' ? 'boost' : key, false);
  });
  function postMotion(action) {
    try {
      native()?.postMessage(action);
    } catch {
      notice('The motion connection is unavailable.');
    }
  }
  window.eggMotionUpdate = async (payload) => {
    if (
      !native() ||
      !payload ||
      !['ready', 'idle', 'waiting', 'error', 'unavailable'].includes(payload.status)
    )
      return;
    motion = {
      status: payload.status,
      connected: typeof payload.connected === 'boolean' ? payload.connected : undefined,
      message: typeof payload.message === 'string' ? payload.message.slice(0, 280) : '',
    };
    const days = Array.isArray(payload.days) ? payload.days : [];
    if (payload.status === 'ready' && payload.connected !== false && days.length) {
      const today = new Date(clock()).toISOString().slice(0, 10),
        current = days.find((d) => d?.date === today);
      lastReading = Number.isFinite(current?.meters) ? Math.max(0, Math.floor(current.meters)) : null;
      const r = await transaction((camp, t) => E.movement(camp, days, t));
      if (r.meters) notice('Walk synced · +' + r.meters + ' m' + (r.rankUp ? ' · New pilot rank!' : ''));
    } else lastReading = null;
    if (screen !== 'hunt') render(true);
  };
  async function act(name) {
    const [action, arg] = name.split(':');
    if (action === 'belt-claim') {
      const r = await transaction((camp, t) => E.claimBelt(camp, t));
      if (r.ok) {
        go('nursery');
        notice('Docked egg loaded into your incubator.');
      } else {
        render(true);
        notice(r.message);
      }
      return;
    }
    if (action === 'circuit') {
      go('circuit');
      return;
    }
    if (action === 'course') {
      const n = Number(arg);
      if (Number.isInteger(n) && E.COURSES[n]) {
        chosenCourse = n;
        render(true);
      }
      return;
    }
    if (action === 'belt-start') {
      await startBelt();
      return;
    }
    if (action === 'lane') {
      if (screen === 'belt') {
        hunt?.input(arg, true);
        hunt?.input(arg, false);
        by('belt-track')?.focus({ preventScroll: true });
      }
      return;
    }
    if (action === 'signal') {
      const r = await transaction((camp, t) => E.requestSignal(camp, arg, t));
      if (r.ok) showSignal(r.signal);
      else notice(r.message);
      return;
    }
    if (action === 'solve') {
      await settleSignal(Number(arg));
      return;
    }
    if (action === 'skip-signal') {
      await settleSignal(null);
      return;
    }
    if (action === 'signal-done') {
      dismiss();
      return;
    }
    if (action === 'trial') {
      trialBrief();
      return;
    }
    if (action === 'trial-start') {
      startHunt(true);
      return;
    }
    if (action === 'start') {
      startHunt();
      return;
    }
    if (action === 'dismiss') {
      dismiss();
      return;
    }
    if (action === 'back' || action === 'nursery') {
      go(action === 'back' ? 'base' : 'nursery');
      return;
    }
    if (action === 'goto') {
      go(arg);
      return;
    }
    if (action === 'leave') {
      askLeave(screen === 'belt' ? 'circuit' : 'base');
      return;
    }
    if (action === 'pause') {
      hunt?.input('pause', true);
      return;
    }
    if (action === 'resume') {
      closeModal();
      if ((screen === 'belt' ? hunt?.info().phase : hunt?.state().phase) === 'paused')
        hunt.input('pause', true);
      by(screen === 'belt' ? 'belt-track' : 'trail')?.focus({ preventScroll: true });
      return;
    }
    if (action === 'action') {
      if (hunt?.state().phase === 'paused') hunt.input('pause', true);
      else hunt?.input('action', true);
      by('trail')?.focus({ preventScroll: true });
      return;
    }
    if (action === 'trail') {
      const n = Number(arg),
        v = status();
      if (n >= v.biomeCount) {
        openModal(
          E.BIOMES[n],
          '<div class="center">' +
            img(biomeArt[n], E.BIOMES[n], 'reward-art') +
            '<p>' +
            (n === v.biomeCount
              ? 'A permit opens this sector for ' + v.upgrades.trail.cost + ' Shells.'
              : 'Open ' + E.BIOMES[n - 1] + ' first, then buy this sector’s permit.') +
            '</p></div>',
          btn('Visit hangar', 'goto:shop', 'gold', 'tool') + btn('Back', 'dismiss'),
        );
        return;
      }
      selected = n;
      go('base');
      return;
    }
    if (action === 'buy') {
      const r = await transaction((camp, t) => E.buy(camp, arg, t));
      tone(r.ok ? 'buy' : 'tap');
      notice(r.message);
      render(true);
      if (r.ok) presentPending();
      return;
    }
    if (action === 'hatch') {
      const r = await transaction((camp, t) => E.hatch(camp, arg, t));
      render(true);
      if (!r.ok) {
        notice(r.message);
        return;
      }
      tone('hatch');
      openModal(
        r.fleetWonNow
          ? 'Slipstream fleet complete!'
          : r.wonNow
            ? 'Empire Star earned!'
            : r.isNew
              ? 'Specimen unlocked'
              : 'New wingmate',
        '<div class="center">' +
          img(r.speciesId, r.species.name, 'reward-art') +
          '<div class="kicker" style="justify-content:center">' +
          rarities[r.species.rarity] +
          ' · ' +
          E.BIOMES[r.species.biome] +
          '</div><h2>' +
          r.species.name +
          '</h2><p>' +
          r.species.description +
          '</p><p>Earns ' +
          r.species.ratePerMinute +
          ' Shells a minute.</p><span class="reward">' +
          icon('shell') +
          ' +' +
          r.reward +
          ' Shells</span>' +
          (r.wonNow ? '<p>You discovered all nine species across the three trails.</p>' : '') +
          '</div>',
        btn('Open codex', 'goto:guide', 'gold', 'book') + btn('Mission control', 'back'),
      );
      return;
    }
    if (action === 'connect') {
      openModal(
        'Connect your movement',
        '<p>Ask a grown-up to help. Apple Health will ask to share walking and running distance. Use the iPhone that holds your own Health data.</p><p class="sub" style="margin-top:10px">The game checks recent distance when you return. A paired Watch can contribute after it syncs. Put the phone away during your walk. Play again when you’re still.</p>',
        btn('Continue to Apple Health', 'authorize', 'gold', 'heart') + btn('Later', 'dismiss'),
      );
      return;
    }
    if (action === 'authorize') {
      closeModal();
      postMotion('connect');
      return;
    }
    if (action === 'refresh' || action === 'disconnect') {
      postMotion(action);
      return;
    }
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el || el.disabled) return;
    if (el.dataset.nav) {
      if (hunt) askLeave(el.dataset.nav);
      else go(el.dataset.nav);
    } else if (el.dataset.act)
      act(el.dataset.act).catch(() => notice('That action could not be completed. Try again.'));
  });
  window.addEventListener('blur', pauseForSafety);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseForSafety();
    } else {
      refreshFromDisk();
      if (!hunt) render(true);
      if (native()) postMotion('refresh');
    }
  });
  window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === BACKUP) {
      refreshFromDisk();
      if (!hunt) render(true);
    }
  });
  // Keep elapsed income anchored for long foreground sessions. Actions always commit immediately.
  let lastCheckpoint = Date.now();
  setInterval(() => {
    if (!document.hidden) {
      if (!hunt) render();
      if (Date.now() - lastCheckpoint >= 60000) {
        lastCheckpoint = Date.now();
        transaction((camp, t) => E.tick(camp, t)).catch(() => notice('Saving is unavailable.'));
      }
    }
  }, 400);
  window.advanceTime = (ms) => {
    const n = Number(ms);
    if (!Number.isFinite(n) || n < 0) return;
    offset += n;
    if (hunt) {
      let left = Math.min(600, n / 1000);
      while (left > 0) {
        const dt = Math.min(1 / 60, left);
        hunt.step(dt);
        left -= dt;
      }
      hunt.draw();
    } else render();
  };
  window.render_game_to_text = () => {
    const v = status();
    return JSON.stringify({
      screen,
      modal: dialog.open ? by('modal-title')?.textContent : null,
      selectedBiome: E.BIOMES[selected],
      signal: v.signal,
      learning: v.learning,
      trialUnlocked: v.trialUnlocked,
      trialWon: v.trialWon,
      shells: v.shells,
      ratePerMinute: v.ratePerMinute,
      pets: v.pets.map((p) => [p.name, p.count]),
      eggs: v.eggs,
      biomeCount: v.biomeCount,
      collectionCount: v.collectionCount,
      won: v.won,
      walkMeters: v.walkMeters,
      trainingRank: v.trainingRank,
      speedBonus: v.speedBonus,
      deviceMotion: motion.status,
      persistence: protectedSave ? 'protected' : storageOK ? 'local' : 'session',
      belt: v.belt,
      beltRun: screen === 'belt' ? hunt?.info() || null : null,
      hunt: screen === 'hunt' ? hunt?.state() || null : null,
    });
  };
  navBar();
  render(true);
  presentPending();
  if (native()) postMotion('refresh');
})();
